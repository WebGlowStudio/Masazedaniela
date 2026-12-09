(function(){
  var d=document,root=d.documentElement;
  root.classList.add('js');

  /* header: solid after scroll */
  var hd=d.getElementById('hd');
  function onScroll(){hd.classList.toggle('solid',window.scrollY>24)}
  onScroll();window.addEventListener('scroll',onScroll,{passive:true});

  /* floating DM: hidden while the hero is in view, so it never covers the hero photo */
  var dm=d.querySelector('.dm'),hero=d.querySelector('.hero');
  if(dm&&hero){
    var zones=[hero,d.querySelector('.zak-panel'),d.querySelector('.prijava')].filter(Boolean);
    function dmCheck(){var r=dm.getBoundingClientRect(),hide=false;
      zones.forEach(function(z){var q=z.getBoundingClientRect();if(q.bottom>r.top-12&&q.top<r.bottom+12&&q.right>r.left-12&&q.left<r.right+12)hide=true});
      dm.classList.toggle('dm-hide',hide)}
    dmCheck();window.addEventListener('scroll',dmCheck,{passive:true});window.addEventListener('resize',dmCheck);
  }

  /* mobile menu */
  var b=d.getElementById('burger'),nav=d.getElementById('nav');
  function setMenu(o){nav.classList.toggle('open',o);b.setAttribute('aria-expanded',o);b.setAttribute('aria-label',o?b.getAttribute('data-close'):b.getAttribute('data-open'));hd.classList.toggle('menu-open',o)}
  b.addEventListener('click',function(){setMenu(!nav.classList.contains('open'))});
  nav.addEventListener('click',function(e){if(e.target.closest('a'))setMenu(false)});
  d.addEventListener('keydown',function(e){if(e.key==='Escape')setMenu(false)});

  /* reveal: one style, only for elements still below the fold */
  var items=[].slice.call(d.querySelectorAll('.rv'));
  var vh=window.innerHeight;
  var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if('IntersectionObserver' in window&&!reduce){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');e.target.classList.remove('pre');io.unobserve(e.target)}})},{rootMargin:'0px 0px -8% 0px',threshold:.05});
    items.forEach(function(el){
      if(el.getBoundingClientRect().top>vh*0.92){el.classList.add('pre');io.observe(el)}else{el.classList.add('in')}
    });
  }else{items.forEach(function(el){el.classList.add('in')})}

  /* demo booking form: no data leaves the page */
  var f=d.getElementById('prform');
  if(f){
    var dt=f.querySelector('input[type=date]');
    if(dt){var n=new Date(),p=function(x){return x<10?'0'+x:''+x};dt.min=n.getFullYear()+'-'+p(n.getMonth()+1)+'-'+p(n.getDate())}
    f.addEventListener('submit',function(e){
      e.preventDefault();
      var ok=d.getElementById('prok');
      ok.hidden=false;
      ok.scrollIntoView({behavior:reduce?'auto':'smooth',block:'nearest'});
      var s=f.querySelector('button[type=submit]');if(s){s.disabled=true;s.style.opacity='.55';s.style.cursor='default'}
    });
  }
})();
(function(){
  var d=document,k='wg-cookie-ok',b=d.getElementById('cookie');
  if(!b)return;
  try{if(localStorage.getItem(k)){b.remove();return}}catch(e){}
  b.hidden=false;
  d.getElementById('cookie-ok').addEventListener('click',function(){try{localStorage.setItem(k,'1')}catch(e){}b.remove()});
})();
