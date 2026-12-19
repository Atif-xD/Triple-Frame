const io=new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle('in',e.isIntersecting)),{threshold:.15,rootMargin:'0px 0px -6% 0px'});
document.querySelectorAll('.card').forEach(c=>io.observe(c));
document.querySelectorAll('.show').forEach(s=>{const a=[...s.children];if(a.length<2)return;let i=0;setInterval(()=>{a[i].classList.remove('on');i=(i+1)%a.length;a[i].classList.add('on')},3500)});
document.querySelectorAll('.tw').forEach(w=>{const b=[...w.querySelectorAll('.tabs button')],p=[...w.querySelectorAll('.panel')];b.forEach((x,i)=>x.onclick=()=>{b.forEach(y=>y.classList.remove('on'));p.forEach(y=>y.classList.remove('on'));x.classList.add('on');p[i].classList.add('on')})});
