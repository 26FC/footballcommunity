// Supabase Edge Function: stripe-webhook
// Stripe calls this after a member pays. It checks the payment really came from Stripe,
// then turns that member's membership on. Turn OFF "Enforce JWT verification" for this function.
import Stripe from "npm:stripe@17";
import { createClient } from "npm:@supabase/supabase-js@2";

const stripe = new Stripe(Deno.env.get("STRIPE_SECRET_KEY")!);
const crypto = Stripe.createSubtleCryptoProvider();
const sb = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);

Deno.serve(async (req) => {
  const sig = req.headers.get("stripe-signature");
  const body = await req.text();
  let event: Stripe.Event;
  try {
    event = await stripe.webhooks.constructEventAsync(body, sig ?? "", Deno.env.get("STRIPE_WEBHOOK_SECRET")!, undefined, crypto);
  } catch (_e) {
    return new Response("Invalid signature", { status: 400 });
  }
  if (event.type === "checkout.session.completed" || event.type === "checkout.session.async_payment_succeeded") {
    const s = event.data.object as Stripe.Checkout.Session;
    if (s.payment_status === "paid" && s.client_reference_id) {
      const { error } = await sb.rpc("kc_stripe_paid", { uid: s.client_reference_id, ref: s.id, amount: (s.amount_total ?? 0) / 100 });
      if (error) return new Response("Could not save: " + error.message, { status: 500 }); // Stripe will retry
    }
  }
  return new Response("ok", { status: 200 });
});
