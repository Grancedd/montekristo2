const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],R=document.documentElement,nav=$('nav'),m=$('#m'),
rm=matchMedia('(prefers-reduced-motion:reduce)').matches;let tk=0;R.classList.add('js');
function f(){tk=0;const y=scrollY,d=Math.min(1,y/Math.max(1,R.scrollHeight-innerHeight));R.style.setProperty('--d',d.toFixed(3));m.textContent=Math.round(d*40);nav.classList.toggle('s',y>60);
if(!rm&&y<innerHeight*1.3)$$('[data-p]').forEach(e=>e.style.transform=`translate3d(0,${y*e.dataset.p}px,0)`)}
addEventListener('scroll',()=>{tk||(tk=1,requestAnimationFrame(f))},{passive:true});f();
const io=new IntersectionObserver(e=>e.forEach(x=>x.isIntersecting&&(x.target.classList.add('in'),io.unobserve(x.target))),{threshold:.3});$$('h2').forEach(h=>io.observe(h));
$('.mb').onclick=()=>{const o=nav.classList.toggle('open');$('.mb').setAttribute('aria-expanded',o)};
$$('.ln a').forEach(a=>a.onclick=()=>nav.classList.remove('open'));
const ps=$$('.pn article'),on=p=>{ps.forEach(x=>x.classList.toggle('on',x===p))};
ps.forEach(p=>{p.onmouseenter=()=>matchMedia('(min-width:861px)').matches&&on(p);p.onclick=p.onfocus=()=>on(p)});
const dg=$('dialog');$$('.rail button').forEach(b=>b.onclick=()=>{const i=b.querySelector('img');dg.querySelector('img').src=i.src;dg.querySelector('img').alt=i.alt;dg.querySelector('p').textContent=b.querySelector('figcaption').textContent;dg.showModal()});
dg.onclick=()=>dg.close();
$('form').onsubmit=e=>{e.preventDefault();const f=e.target;location.href='mailto:interoko.69@mail.ru?subject='+encodeURIComponent('Запись в «Монте Кристо»: '+f.n.value)+'&body='+encodeURIComponent(f.t.value+'\n\n'+f.n.value+'\n'+f.c.value)};
