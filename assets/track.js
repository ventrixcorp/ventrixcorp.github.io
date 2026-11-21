/* 벤트릭스 문의 클릭 측정: 카카오톡·전화·메일 링크 클릭 → GA4 이벤트 (문서 위임, 하단 바 포함) */
(function(){
var d=document;
window.dataLayer=window.dataLayer||[];
if(typeof window.gtag!=='function'){window.gtag=function(){dataLayer.push(arguments)}}
function kind(h){if(!h)return '';if(h.indexOf('open.kakao.com')>-1)return 'contact_kakao';if(h.indexOf('tel:')===0)return 'contact_tel';if(h.indexOf('mailto:')===0)return 'contact_mail';return ''}
function where(a){if(a.closest('.mbar'))return 'bottom_bar';if(a.closest('nav.top')||a.closest('.mnav'))return 'header';if(a.closest('footer'))return 'footer';if(a.closest('#contact'))return 'contact';return 'body'}
d.addEventListener('click',function(e){
 var t=e.target;if(!t||!t.closest)return;
 var a=t.closest('a[href]');if(!a)return;
 var n=kind(a.getAttribute('href'));if(!n)return;
 gtag('event',n,{page_path:location.pathname,link_location:where(a),link_url:a.href,transport_type:'beacon'});
},true);
})();
