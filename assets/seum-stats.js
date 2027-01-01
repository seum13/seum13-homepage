/* /assets/seum-stats.js — 방문 통계 (Google 애널리틱스 4, 2027-01-02 설치)
   · 계정: seumcoop@gmail.com / 속성 「세움 홈페이지 seum13.com」
   · 광고용 쿠키와 맞춤 광고는 끄고, 방문 통계만 집계한다.
   · 전화·카카오톡·신청서·메일 클릭을 따로 센다.
   · /privacy/ 에서 '통계에서 빼기'를 누른 브라우저는 집계하지 않는다(직원 기기에도 사용). */
(function(){
  'use strict';
  var ID = 'G-94TMH9Y3PE', KEY = 'seum-no-stats';
  function off(){ try{ return localStorage.getItem(KEY) === '1'; }catch(_){ return false; } }

  /* 안내 페이지의 켜기/끄기 버튼 */
  var btn = document.getElementById('statsToggle'), st = document.getElementById('statsState');
  function paint(){
    if (!btn) return;
    btn.textContent = off() ? '통계에 다시 포함하기' : '이 브라우저를 통계에서 빼기';
    if (st) st.textContent = off() ? '지금 이 브라우저의 방문은 집계하지 않습니다.' : '지금 이 브라우저의 방문은 통계에 포함됩니다.';
  }
  if (btn){
    btn.hidden = false;
    btn.addEventListener('click', function(){
      try{
        if (off()) localStorage.removeItem(KEY);
        else {
          localStorage.setItem(KEY, '1');
          window['ga-disable-' + ID] = true;
          document.cookie.split(';').forEach(function(c){
            var n = c.split('=')[0].trim();
            if (/^_ga/.test(n)) ['', '; domain=seum13.com', '; domain=.seum13.com'].forEach(function(d){
              document.cookie = n + '=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/' + d;
            });
          });
        }
      }catch(_){}
      paint();
    });
    paint();
  }

  if (!/^(www\.)?seum13\.com$/.test(location.hostname) || off()) return;

  window.dataLayer = window.dataLayer || [];
  function gtag(){ window.dataLayer.push(arguments); }
  window.gtag = window.gtag || gtag;
  gtag('consent', 'default', { ad_storage:'denied', ad_user_data:'denied', ad_personalization:'denied', analytics_storage:'granted' });
  gtag('js', new Date());
  gtag('config', ID, { allow_google_signals:false, allow_ad_personalization_signals:false, cookie_expires:60*60*24*395 });
  var s = document.createElement('script');
  s.async = true; s.src = 'https://www.googletagmanager.com/gtag/js?id=' + ID;
  document.head.appendChild(s);

  /* 문의로 이어지는 클릭 */
  document.addEventListener('click', function(e){
    var a = e.target && e.target.closest ? e.target.closest('a[href]') : null;
    if (!a) return;
    var h = a.getAttribute('href') || '', n = '', t = '';
    if (/^tel:/i.test(h)){ n = 'click_phone'; t = h.replace(/^tel:/i, ''); }
    else if (/^mailto:/i.test(h)){ n = 'click_email'; t = 'email'; }
    else if (/pf\.kakao\.com/i.test(h)){ n = 'click_kakao'; t = 'kakao_channel'; }
    else if (/forms\.gle|docs\.google\.com\/forms/i.test(h)){ n = 'click_apply'; t = h.split('?')[0]; }
    else return;
    gtag('event', n, { contact_target: t, transport_type: 'beacon' });
  }, true);
})();
