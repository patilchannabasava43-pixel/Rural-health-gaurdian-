const $=id=>document.getElementById(id),links=[...document.querySelectorAll('nav a')],pages=[...document.querySelectorAll('section')];
let current=0,ms=0,start=0,frame=0;
const range=document.querySelector('input'),play=$('play');
function seek(t){
 ms=Math.min(12000,Math.max(0,t));range.value=ms;
 document.querySelector('output').textContent='00:'+String(Math.floor(ms/1000)).padStart(2,'0');
 const f=ms/12000;
 $('sunset').setAttribute('transform','translate(0 '+158*f+')');
 $('scene').style.filter='brightness('+(1-.47*f)+') saturate('+(1+.45*f)+')';
 $('scene').style.transform='scale('+(1+.13*f)+')';
}
function pause(){cancelAnimationFrame(frame);frame=0;play.classList.remove('active');play.setAttribute('aria-label','Play animation')}
function tick(t){seek(t-start);if(ms>=12000)pause();else frame=requestAnimationFrame(tick)}
function run(){if(ms>=12000)seek(0);start=performance.now()-ms;play.classList.add('active');play.setAttribute('aria-label','Pause animation');frame=requestAnimationFrame(tick)}
play.onclick=()=>frame?pause():run();
$('reset').onclick=()=>{pause();seek(0)};
range.oninput=()=>{seek(+range.value);start=performance.now()-ms};
function menu(open){$('menu').classList.toggle('open',open);$('toggle').setAttribute('aria-expanded',open);$('toggle').textContent=open?'×':'☰'}
$('toggle').onclick=()=>menu(!$('menu').classList.contains('open'));
document.addEventListener('click',e=>{if(!e.target.closest('#toggle'))menu(false)});
links.forEach(l=>{const dot=document.createElement('a');dot.href=l.hash;dot.setAttribute('aria-label',l.textContent);$('dots').append(dot)});
function view(){
 pause();menu(false);current=Math.max(0,links.findIndex(a=>a.hash===location.hash));
 pages.forEach((p,i)=>{p.hidden=i!==current;for(let a of [links[i],$('dots').children[i]]){if(i===current)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')}});
 for(let [id,index,label] of [['prev',(current+4)%5,'Back'],['next',(current+1)%5,'Next']]){
 $(id).href=links[index].hash;$(id).textContent=label+' · '+links[index].textContent}
 document.title='Akash M R | '+(current?links[current].textContent:'Video Editor & Graphic Designer');
 window.scrollTo(0,0);
}
addEventListener('hashchange',view);view();
addEventListener('keydown',e=>{if(e.key==='Escape')menu(false);if(e.target===range||e.altKey||e.ctrlKey||e.metaKey)return;if(e.key==='ArrowRight')$('next').click();if(e.key==='ArrowLeft')$('prev').click()});
let x,y;document.querySelector('main').addEventListener('touchstart',e=>{x=e.target.closest('.player')?null:e.touches[0].clientX;y=e.touches[0].clientY},{passive:true});
document.querySelector('main').addEventListener('touchend',e=>{const dx=e.changedTouches[0].clientX-x;if(x!==null&&Math.abs(dx)>75&&Math.abs(e.changedTouches[0].clientY-y)<45)$(dx<0?'next':'prev').click()});
$('copy').onclick=async()=>{try{await navigator.clipboard.writeText('akashgowdar.m@gmail.com');$('copy').textContent='Copied!'}catch{$('copy').textContent='Select the email to copy'}setTimeout(()=>$('copy').textContent='Copy email',2400)};
