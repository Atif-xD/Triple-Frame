const io=new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle('in',e.isIntersecting)),{threshold:.15,rootMargin:'0px 0px -6% 0px'});
document.querySelectorAll('.card').forEach(c=>io.observe(c));
document.querySelectorAll('.show').forEach(s=>{const a=[...s.children];if(a.length<2)return;let i=0,t;const go=d=>{a[i].classList.remove('on');i=(i+d+a.length)%a.length;a[i].classList.add('on')},run=()=>{clearInterval(t);t=setInterval(()=>go(1),3500)};run();s._go=d=>{go(d);run()}});
document.querySelectorAll('.tw').forEach(w=>{const b=[...w.querySelectorAll('.tabs button')],p=[...w.querySelectorAll('.panel')];b.forEach((x,i)=>x.onclick=()=>{b.forEach(y=>y.classList.remove('on'));p.forEach(y=>y.classList.remove('on'));x.classList.add('on');p[i].classList.add('on')})});
function snd(){try{const c=new(window.AudioContext||window.webkitAudioContext)(),o=c.createOscillator(),g=c.createGain();o.type='square';o.frequency.value=1700;g.gain.setValueAtTime(.05,c.currentTime);g.gain.exponentialRampToValueAtTime(.001,c.currentTime+.06);o.connect(g);g.connect(c.destination);o.start();o.stop(c.currentTime+.07)}catch(e){}}
document.querySelectorAll('.cam').forEach(c=>{const s=c.querySelector('.show');if(!s||!s._go)return;
const l=c.querySelector('.lcd'),sh=c.querySelector('.shut'),w=c.querySelector('.wheel'),m=c.querySelector('.mdial');let ang=0,off=0,a0=null,acc=0,moved=0;
const turn=d=>{ang+=d*30;w.style.transform='rotate('+ang+'deg)';off+=d*7;m.style.backgroundPosition=off+'px 0';s._go(d)};
sh.addEventListener('click',()=>{l.classList.remove('fl');void l.offsetWidth;l.classList.add('fl');snd();s._go(1)});
m.addEventListener('click',()=>turn(1));
w.addEventListener('wheel',e=>{e.preventDefault();turn(e.deltaY>0?1:-1)},{passive:false});
w.addEventListener('keydown',e=>{const k=e.key;if(k==='ArrowRight'||k==='ArrowDown'){e.preventDefault();turn(1)}else if(k==='ArrowLeft'||k==='ArrowUp'){e.preventDefault();turn(-1)}});
const pa=e=>{const r=w.getBoundingClientRect();return Math.atan2(e.clientY-r.top-r.height/2,e.clientX-r.left-r.width/2)*180/Math.PI};
w.addEventListener('pointerdown',e=>{a0=pa(e);acc=0;moved=0;w.setPointerCapture(e.pointerId)});
w.addEventListener('pointermove',e=>{if(a0===null)return;const a=pa(e);let d=a-a0;if(d>180)d-=360;if(d<-180)d+=360;a0=a;acc+=d;if(Math.abs(d)>1)moved=1;while(acc>=30){acc-=30;turn(1)}while(acc<=-30){acc+=30;turn(-1)}});
w.addEventListener('pointerup',()=>{a0=null});w.addEventListener('pointercancel',()=>{a0=null});
w.addEventListener('click',e=>{if(moved){moved=0;return}const r=w.getBoundingClientRect();turn(e.clientX<r.left+r.width/2?-1:1)})});
