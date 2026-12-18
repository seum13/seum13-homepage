/* /assets/seum-sub.js — 하위 페이지 공통 동작 (2026-12-18 리뉴얼)
   · 가−/가+ 글자 크기, 고대비, 휴대폰 메뉴(☰)
   · 홈(index.html)과 같은 저장 이름(seum-scale / seum-hc)을 써서
     홈에서 켠 설정이 하위 페이지에서도 그대로 유지된다. */
(function(){
  'use strict';
  function save(k,v){ try{ localStorage.setItem(k,v); }catch(_){} }
  function load(k){ try{ return localStorage.getItem(k); }catch(_){ return null; } }

  var scale = parseFloat(load('seum-scale')) || 1;
  function setScale(v){
    scale = Math.min(1.5, Math.max(1, Math.round(v*20)/20));
    document.documentElement.style.setProperty('--t', scale);
    save('seum-scale', scale);
  }
  setScale(scale);
  var up = document.getElementById('tUp'), down = document.getElementById('tDown');
  if (up) up.addEventListener('click', function(){ setScale(scale + .1); });
  if (down) down.addEventListener('click', function(){ setScale(scale - .1); });

  var hcBtn = document.getElementById('hcBtn');
  if (load('seum-hc') === '1'){ document.body.classList.add('hc'); if (hcBtn) hcBtn.setAttribute('aria-pressed','true'); }
  if (hcBtn) hcBtn.addEventListener('click', function(){
    var on = document.body.classList.toggle('hc');
    hcBtn.setAttribute('aria-pressed', on ? 'true' : 'false');
    save('seum-hc', on ? '1' : '0');
  });

  var hd = document.querySelector('header.s-header'), bt = document.getElementById('sMenuBtn');
  if (hd && bt){
    var set = function(o){ hd.classList.toggle('open', o); bt.setAttribute('aria-expanded', o ? 'true' : 'false'); bt.setAttribute('aria-label', o ? '메뉴 닫기' : '메뉴 열기'); };
    bt.addEventListener('click', function(){ set(!hd.classList.contains('open')); });
    hd.querySelectorAll('.menu a').forEach(function(a){ a.addEventListener('click', function(){ set(false); }); });
    document.addEventListener('keydown', function(e){ if (e.key === 'Escape' && hd.classList.contains('open')) { set(false); bt.focus(); } });
  }
})();
