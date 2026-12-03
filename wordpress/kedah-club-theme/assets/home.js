(function(){
  /* Hero carousel */
  var hero=document.querySelector('[data-hero]');
  if(hero){
    var slides=[].slice.call(hero.querySelectorAll('.kh-slide')),tabs=[].slice.call(hero.querySelectorAll('[data-go]')),cur=0,t=null,D=7000;
    var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
    hero.style.setProperty('--kh-d',D+'ms');
    var show=function(i){cur=(i+slides.length)%slides.length;slides.forEach(function(s,k){s.classList.toggle('on',k===cur);s.setAttribute('aria-hidden',k===cur?'false':'true')});
      tabs.forEach(function(b,k){b.classList.remove('on');b.setAttribute('aria-selected',k===cur?'true':'false')});if(tabs[cur]){void tabs[cur].offsetWidth;tabs[cur].classList.add('on')}};
    var play=function(){clearInterval(t);if(slides.length>1&&!reduce)t=setInterval(function(){show(cur+1)},D)};
    tabs.forEach(function(b){b.addEventListener('click',function(){show(+b.dataset.go);play()})});
    hero.addEventListener('mouseenter',function(){clearInterval(t);hero.classList.add('paused')});
    hero.addEventListener('mouseleave',function(){hero.classList.remove('paused');play()});
    var x0=null;hero.addEventListener('touchstart',function(e){x0=e.touches[0].clientX},{passive:true});
    hero.addEventListener('touchend',function(e){if(x0===null)return;var dx=e.changedTouches[0].clientX-x0;if(Math.abs(dx)>40){show(cur+(dx<0?1:-1));play()}x0=null});
    play();
  }
  /* Countdown */
  var c=document.querySelector('[data-count]');
  if(c){var end=+c.dataset.count*1000,u={};['d','h','m','s'].forEach(function(k){u[k]=c.querySelector('[data-u="'+k+'"]')});
    var tick=function(){var s=Math.max(0,Math.floor((end-Date.now())/1000));u.d.textContent=Math.floor(s/86400);u.h.textContent=('0'+Math.floor(s%86400/3600)).slice(-2);u.m.textContent=('0'+Math.floor(s%3600/60)).slice(-2);u.s.textContent=('0'+s%60).slice(-2);if(!s){clearInterval(ti);c.outerHTML='<div class="kh-live">Live now</div>'}};
    var ti=setInterval(tick,1000);tick()}
})();
