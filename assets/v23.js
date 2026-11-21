(function(){
var d=document,rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
window.mb=d.createElement('div');mb.className='mbar';mb.innerHTML='<a class="k" href="https://open.kakao.com/o/soXPYcFi" target="_blank" rel="noopener">카카오톡 상담</a><a class="t" href="tel:01020606861">전화 상담</a>';d.body.appendChild(mb);
var n=d.getElementById('nav');
var pg=d.createElement('div');pg.className='prog';d.body.appendChild(pg);
function sc(){if(window.mb)mb.classList.toggle('on',scrollY>500);if(n)n.classList.toggle('s',scrollY>20);var h=d.documentElement.scrollHeight-innerHeight;pg.style.transform='scaleX('+(h>0?scrollY/h:0)+')'}
sc();addEventListener('scroll',sc,{passive:true});
var lp=location.pathname;d.querySelectorAll('nav.top ul a,.mnav a').forEach(function(a){var h=a.getAttribute('href');if(h&&h.charAt(0)=='/'&&h.indexOf('#')<0&&h.length>1&&lp.indexOf(h)===0)a.classList.add('cur')});
var b=d.getElementById('burger'),m=d.getElementById('mnav');
if(b&&m){var t=function(o){m.classList.toggle('on',o);b.setAttribute('aria-expanded',o);d.body.style.overflow=o?'hidden':''};
b.addEventListener('click',function(){t(!m.classList.contains('on'))});m.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){t(false)})})}

d.querySelectorAll('.pl,.sv,.ind,.rs,.steps,.pr,.plat,.stack,.proof,.kpis,.two,.band .wrap,.fl').forEach(function(g){Array.prototype.forEach.call(g.children,function(c,i){c.style.setProperty('--dl',(i*110)+'ms');c.classList.add('stg')})});

d.querySelectorAll('.phero h1').forEach(function(h){h.classList.add('wd')});

var tp=d.getElementById('tp');
if(tp&&!rm){var lines=tp.innerHTML.split('\n');tp.innerHTML=lines.map(function(l){return '<span class="ln">'+(l||'&nbsp;')+'</span>'}).join('\n')}

function cu(el){var to=parseFloat(el.dataset.cu),dg=(el.dataset.cu.split('.')[1]||'').length,st=null;if(rm)return;
function f(ti){if(!st)st=ti;var p=Math.min((ti-st)/1400,1),v=to*(1-Math.pow(1-p,3));el.firstChild.nodeValue=v.toLocaleString('ko-KR',{minimumFractionDigits:dg,maximumFractionDigits:dg});if(p<1)requestAnimationFrame(f)}requestAnimationFrame(f)}
var els=d.querySelectorAll('.rv,.stg,[data-cu],#tp,.pr,.gbar,.ba,.bars');
if(!('IntersectionObserver' in window)){els.forEach(function(e){e.classList.add('in')});return}
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;var el=e.target;el.classList.add('in');io.unobserve(el);
 if(el.dataset&&el.dataset.cu)cu(el);
 if(el.id==='tp'){el.querySelectorAll('.ln').forEach(function(l,i){setTimeout(function(){l.classList.add('on')},i*120)})}
})},{rootMargin:'0px 0px -8% 0px'});
els.forEach(function(e){io.observe(e)});

if(!rm&&matchMedia('(hover:hover)').matches){d.querySelectorAll('.card').forEach(function(c){c.addEventListener('mousemove',function(ev){var r=c.getBoundingClientRect(),x=(ev.clientX-r.left)/r.width-.5,y=(ev.clientY-r.top)/r.height-.5;c.style.setProperty('--rx',(-y*4)+'deg');c.style.setProperty('--ry',(x*5)+'deg');c.style.setProperty('--mx',(x+.5)*100+'%');c.style.setProperty('--my',(y+.5)*100+'%')});c.addEventListener('mouseleave',function(){c.style.setProperty('--rx','0deg');c.style.setProperty('--ry','0deg')})})}
})();
