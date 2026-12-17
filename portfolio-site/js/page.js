// Scroll handling, observers, start-up and the day/night toggle
$(".intro .k").textContent="Captain’s log, stardate "+sdate();
const stg=$(".stage"),wtw=$("#wt"),wtEl=$("#wt .tick"),skh=$("#skyhint");let skyHinted=0;

function onScroll(){nav.classList.toggle('solid',scrollY>40);const os=scrollY<innerHeight-70;if(os!==nav.classList.contains('onspace')){nav.classList.toggle('onspace',os);drawIcon()}const r=wel.getBoundingClientRect();sp=cl(scrollY/innerHeight);
 sStart=wel.offsetTop+wel.offsetHeight-innerHeight;sEnd=document.documentElement.scrollHeight-innerHeight;sPx=Math.max(0,scrollY-sStart);spT=cl((scrollY-sStart)/Math.max(1,sEnd-sStart));
 const on=scrollY>8&&document.documentElement.dataset.theme!=='day';if(on&&!hrun){hrun=true;hlast=performance.now();requestAnimationFrame(hframe)}else if(!on)hrun=false;hud.style.opacity=cl(scrollY/(innerHeight*.5));hc.style.opacity=on?1:0;if(on&&!skyHinted){skyHinted=1;if(skh){skh.classList.add('on');setTimeout(()=>skh.classList.remove('on'),7000)}}}
function popIn(){CONS.slice(0,4).forEach((c,i)=>setTimeout(()=>c.pl=1,500+i*450));[0,350,800].forEach((d,i)=>setTimeout(()=>shoot(HW*(.5+i*.2),-10+i*30,1),300+d))}
addEventListener('scroll',onScroll,{passive:true});
new IntersectionObserver(([e])=>{if(e.isIntersecting&&!erun){erun=true;elast=performance.now();requestAnimationFrame(eframe)}else if(!e.isIntersecting)erun=false}).observe(wel);
new IntersectionObserver(([e],o)=>{if(e.isIntersecting){popIn();o.disconnect()}},{threshold:0}).observe($('#projects'));
addEventListener('resize',()=>{hbuild();ebuild();onScroll()});hbuild();ebuild();onScroll();
Promise.all([loadTex(TXD,TW,TH,false),loadTex(TXC,CW,768,true),loadTex(TXL,TW,TH,true),loadTex(TXW,1024,512,true)]).then(t=>{[DAY,CLD,LGT,WAT]=t;ready=1;readyT=performance.now();WS.next=readyT+1200});
const tb=$('#theme');
if(tb){
const sync=()=>{tb.setAttribute('aria-label',document.documentElement.dataset.theme==='day'?'Switch to dark theme':'Switch to light theme');drawIcon()};
sync();
tb.addEventListener('click',()=>{const t=document.documentElement.dataset.theme==='day'?'night':'day';document.documentElement.dataset.theme=t;sync();try{localStorage.setItem('theme',t)}catch(e){}onScroll()});
}
