/* Kedah Club: connects the app to WordPress.
 * Gives the app the same small API it used before (db, user, sample),
 * backed by the plugin's REST routes, with live updates by polling. */
(function () {
  'use strict';
  var C = window.KC_WP || {};

  function api(method, route, body, signal) {
    var h = { 'Content-Type': 'application/json' };
    if (C.nonce) h['X-WP-Nonce'] = C.nonce;
    var url = C.rest + route;
    return fetch(url, {
      method: method, credentials: 'same-origin', headers: h, signal: signal,
      body: body === undefined ? undefined : JSON.stringify(body)
    }).then(function (r) {
      return r.json().catch(function () { return null; }).then(function (j) {
        if (!r.ok) {
          var e = new Error((j && j.message) || 'Request failed');
          e.code = (j && j.code) || ('http_' + r.status);
          if (r.status === 403 && e.code === 'rest_cookie_invalid_nonce') e.code = 'session_expired';
          throw e;
        }
        return j;
      });
    });
  }

  var copy = function (v) { return v === undefined ? undefined : JSON.parse(JSON.stringify(v)); };
  function docSnap(path, res) {
    return { id: path.split('/').pop(), exists: !!(res && res.exists),
      data: function () { return res && res.exists ? copy(res.data) : undefined; },
      metadata: { fromCache: false, hasPendingWrites: false } };
  }
  function collSnap(res) {
    var docs = ((res && res.docs) || []).map(function (d) {
      return { id: d.id, exists: true, data: function () { return copy(d.data); } };
    });
    return { docs: docs, size: docs.length, empty: !docs.length, metadata: { fromCache: false } };
  }

  /* ---- live subscriptions ---- */
  var subs = {}, timer = null, busy = false, again = false;
  function schedule(ms) { clearTimeout(timer); timer = setTimeout(poll, ms); }
  function deliver(s) {
    var snap = s.type === 'doc' ? docSnap(s.path, s.last) : collSnap(s.last);
    s.cbs.slice().forEach(function (o) { try { o.cb(snap); } catch (e) { console.error(e); } });
  }
  function poll() {
    if (busy) { again = true; return; }
    var list = Object.keys(subs).filter(function (k) { return subs[k].cbs.length; });
    if (!list.length) return;
    busy = true;
    api('POST', 'poll', { subs: list.map(function (k) { var s = subs[k]; return { k: k, type: s.type, path: s.path, v: s.v }; }) })
      .then(function (r) {
        var items = (r && r.items) || {};
        Object.keys(items).forEach(function (k) {
          var s = subs[k], res = items[k];
          if (!s) return;
          if (res.error) { s.cbs.forEach(function (o) { if (o.err) o.err(res.error); }); return; }
          s.v = res.v; s.last = res; deliver(s);
        });
      })
      .catch(function (e) {
        if (e && e.code === 'session_expired') { try { location.reload(); } catch (x) {} }
      })
      .then(function () {
        busy = false;
        if (again) { again = false; schedule(30); return; }
        schedule(document.hidden ? Math.max(30000, C.poll || 5000) : (C.poll || 5000));
      });
  }
  document.addEventListener('visibilitychange', function () { if (!document.hidden) schedule(50); });

  function subscribe(type, path, cb, err) {
    var k = type + ':' + path, s = subs[k];
    if (!s) s = subs[k] = { type: type, path: path, v: -1, cbs: [], last: null };
    var o = { cb: cb, err: err };
    s.cbs.push(o);
    if (s.last) setTimeout(function () { if (s.cbs.indexOf(o) >= 0) o.cb(s.type === 'doc' ? docSnap(path, s.last) : collSnap(s.last)); }, 0);
    schedule(20);
    return function () { s.cbs = s.cbs.filter(function (x) { return x !== o; }); };
  }

  function afterWrite(path, data, deleted) {
    // Update open views straight away, then confirm with the server.
    var coll = path.split('/')[0];
    var ds = subs['doc:' + path];
    if (ds && ds.last !== null) { ds.last = deleted ? { exists: false } : { exists: true, data: copy(data) }; deliver(ds); }
    var cs = subs['coll:' + coll];
    if (cs && cs.last && path.split('/').length === 2) {
      var id = path.split('/')[1], docs = (cs.last.docs || []).filter(function (d) { return d.id !== id; });
      if (!deleted) docs.push({ id: id, data: copy(data) });
      cs.last = { v: cs.last.v, docs: docs }; deliver(cs);
    }
    schedule(250);
  }

  function docRef(path) {
    return {
      id: path.split('/').pop(), path: path,
      get: function () { return api('GET', 'doc?path=' + encodeURIComponent(path)).then(function (r) { return docSnap(path, r); }); },
      set: function (data) {
        if (!C.loggedIn) { var e = new Error('Log in first'); e.code = 'unauthenticated'; return Promise.reject(e); }
        var d = copy(data);
        return api('POST', 'doc', { path: path, data: d }).then(function () { afterWrite(path, d, false); });
      },
      delete: function () {
        if (!C.loggedIn) { var e = new Error('Log in first'); e.code = 'unauthenticated'; return Promise.reject(e); }
        return api('DELETE', 'doc?path=' + encodeURIComponent(path)).then(function () { afterWrite(path, null, true); });
      },
      onSnapshot: function (cb, err) { return subscribe('doc', path, cb, err); }
    };
  }
  function collRef(name) {
    return {
      id: name, path: name,
      doc: function (id) { return docRef(name + '/' + id); },
      onSnapshot: function (cb, err) { return subscribe('coll', name, cb, err); },
      get: function () {
        return api('POST', 'poll', { subs: [{ k: 'c', type: 'coll', path: name, v: -1 }] }).then(function (r) {
          var it = r && r.items && r.items.c;
          if (it && it.error) { var e = new Error('Not allowed'); e.code = it.error.code; throw e; }
          return collSnap(it);
        });
      }
    };
  }

  var db = { doc: docRef, collection: collRef };
  var user = {
    id: function () { return Promise.resolve(C.userId || null); },
    canEdit: function () { return Promise.resolve(!!C.isAdmin); },
    profiles: function (ids) { return C.isAdmin ? api('POST', 'profiles', { ids: ids }) : Promise.resolve({}); }
  };
  var sample = {
    json: function (prompt, opts) {
      opts = opts || {};
      if (!C.ai) { var e = new Error('The AI agent is not set up on this site.'); e.code = 'not_granted'; return Promise.reject(e); }
      if (!C.loggedIn) { var e2 = new Error('Log in first'); e2.code = 'not_granted'; return Promise.reject(e2); }
      return api('POST', 'ai', { prompt: String(prompt), tier: opts.modelTier || '' }, opts.signal).then(function (r) { return r.result; });
    }
  };

  window.claude = {
    use: function (name) {
      if (name === 'db') return Promise.resolve(db);
      if (name === 'user') return Promise.resolve(user);
      if (name === 'sample') return C.ai ? Promise.resolve(sample) : Promise.reject(new Error('AI off'));
      return Promise.reject(new Error('Not available: ' + name));
    }
  };
})();
