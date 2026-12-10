// Night sky: stars, constellations, shooting stars, stardust, horizon, coordinate readout
const hc=$('#hc'),hx=hc.getContext('2d'),hud=$('#hud');
const CONS=[
 {n:'URSA MAJOR',p:[[.1,.16],[.16,.2],[.22,.22],[.28,.27],[.3,.37],[.39,.37],[.37,.27]],e:[[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,3]]},
 {n:'CASSIOPEIA',p:[[.5,.1],[.55,.2],[.61,.13],[.67,.23],[.73,.12]],e:[[0,1],[1,2],[2,3],[3,4]]},
 {n:'ORION',p:[[.78,.28],[.89,.31],[.81,.44],[.84,.45],[.87,.46],[.77,.62],[.9,.63]],e:[[0,1],[0,2],[1,4],[2,3],[3,4],[2,5],[4,6]]},
 {n:'LYRA',p:[[.5,.4],[.56,.38],[.58,.47],[.52,.5],[.55,.31]],e:[[0,1],[1,2],[2,3],[3,0],[1,4]]},
 {n:'CYGNUS',p:[[.28,1],[.28,1.2],[.28,1.46],[.16,1.14],[.4,1.1]],e:[[0,1],[1,2],[3,1],[1,4]]},
 {n:'SCORPIUS',p:[[.68,1.28],[.73,1.36],[.76,1.46],[.78,1.56],[.83,1.64],[.89,1.66],[.92,1.58],[.9,1.5]],e:[[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,7]]},
 {n:'LEO',p:[[.12,1.78],[.15,1.68],[.22,1.62],[.29,1.66],[.3,1.76],[.4,1.72],[.36,1.82]],e:[[0,1],[1,2],[2,3],[3,4],[3,5],[4,6],[5,6]]}];
let HW,HH,hd,HS=[],SH=[],PT=[],hrun=false,hlast=performance.now(),ht=0,nextSh=900,hpx=0,hpy=0,sp2=0,spT=0,sStart=0,sEnd=1,sPx=0;
const hm={x:-999,y:-999,tx:-999,ty:-999,act:0,on:false},SHIFT=()=>HH*1.4;
function hbuild(){hd=Math.min(2,devicePixelRatio||1);HW=innerWidth;HH=innerHeight;hc.width=HW*hd;hc.height=HH*hd;hx.setTransform(hd,0,0,hd,0,0);HS=[];
 [.3,.6,1].forEach(z=>{const n=Math.round(HW/18*(1+z*1.4)),ym=HH+z*SHIFT();for(let i=0;i<n;i++)HS.push({x:Math.random()*HW,y:Math.random()*ym,z,s:Math.random()*1.3+.5,ph:Math.random()*6.28})});
 CONS.forEach(c=>c.r=c.r||0)}
function shoot(x,y,life){const th=.25+Math.random()*.3,v=15+Math.random()*9;SH.push({x,y,vx:-Math.cos(th)*v,vy:Math.sin(th)*v,l:life||1,len:150+Math.random()*170})}
function dust(x,y,vx,vy,l){if(PT.length<260)PT.push({x,y,vx,vy,l:l||1})}
function ridge(base,amp,sd,fill,rim,par,dy){hx.beginPath();hx.moveTo(0,HH+400);for(let x=0;x<=HW+8;x+=8)hx.lineTo(x-hpx*par,HH-base+dy-amp*(.5+.3*Math.sin(x*.004+sd)+.2*Math.sin(x*.011+sd*2.3)+.1*Math.sin(x*.027+sd*.7)));hx.lineTo(HW+8,HH+400);hx.closePath();hx.fillStyle=fill;hx.fill();hx.lineWidth=1;hx.strokeStyle=rim;hx.stroke()}
function hframe(now){
 if(!hrun)return;const dt=Math.min(50,now-hlast),k=dt/16.7;hlast=now;ht+=dt*.001;sp2+=(spT-sp2)*.12;
 const ox=hm.x,oy=hm.y;hm.x+=(hm.tx-hm.x)*.22;hm.y+=(hm.ty-hm.y)*.22;hm.act+=((hm.on?1:0)-hm.act)*.08;
 const sp=Math.hypot(hm.x-ox,hm.y-oy);hpx+=((hm.on?(hm.x-HW/2)/HW:0)-hpx)*.05;hpy+=((hm.on?(hm.y-HH/2)/HH:0)-hpy)*.05;
 
 const hv=cl(1-sp2*5),ev=cl((sp2-.88)/.12),gA=Math.max(hv,ev);
 const bot=mix(mix([13,13,20],[46,21,12],hv),[40,20,12],ev),g=hx.createLinearGradient(0,0,0,HH);
 g.addColorStop(0,rgb(mix([5,5,8],[6,6,10],sp2)));g.addColorStop(.55,rgb(mix([10,10,15],[14,13,19],sp2)));g.addColorStop(1,rgb(bot));
 hx.globalCompositeOperation='source-over';hx.globalAlpha=1;hx.fillStyle=g;hx.fillRect(0,0,HW,HH);
 [[.82,.9,.55,'224,110,60',.2],[.14,.95,.5,'120,100,90',.1]].forEach(q=>{const r=q[2]*HW,gr=hx.createRadialGradient(q[0]*HW,q[1]*HH,0,q[0]*HW,q[1]*HH,r);gr.addColorStop(0,`rgba(${q[3]},${q[4]*gA})`);gr.addColorStop(1,`rgba(${q[3]},0)`);hx.fillStyle=gr;hx.fillRect(0,0,HW,HH)});
 hx.globalCompositeOperation='lighter';
 const near=[],sh=SHIFT()*sp2;
 for(const s of HS){const sx=s.x-hpx*s.z*26,sy=s.y-s.z*sh-hpy*s.z*13;if(sy<-6||sy>HH+6)continue;const nr=hm.act>.01&&Math.hypot(sx-hm.x,sy-hm.y)<150;
  hx.globalAlpha=Math.min(1,.2+.3*s.z+.25*Math.sin(ht*1.6+s.ph)+(nr?.55*hm.act:0));hx.fillStyle=s.z>.9?'#fff':'#d6d9e2';const z=s.s*(nr?1.7:1)*(.6+.5*s.z);hx.fillRect(sx,sy,z,z);if(nr)near.push(sx,sy)}
 hx.lineWidth=.8;hx.strokeStyle='#d9dce6';
 for(let i=0;i<near.length;i+=2)for(let j=i+2;j<near.length;j+=2){const d=Math.hypot(near[i]-near[j],near[i+1]-near[j+1]);if(d<120){hx.globalAlpha=(1-d/120)*.75*hm.act;hx.beginPath();hx.moveTo(near[i],near[i+1]);hx.lineTo(near[j],near[j+1]);hx.stroke()}}
 for(const c of CONS){
  const pts=c.p.map(q=>[q[0]*HW-hpx*18,q[1]*HH-.8*sh-hpy*9]);
  if(pts.every(q=>q[1]<-70||q[1]>HH+70)){c.r=0;continue}
  const on=(hm.act>.05&&pts.some(q=>Math.hypot(q[0]-hm.x,q[1]-hm.y)<160))||c.pl>0;c.pl=Math.max(0,(c.pl||0)-.008*k);
  c.r+=((on?1:0)-c.r)*(on?.05:.025);const E=c.e.length;
  hx.lineWidth=1;hx.strokeStyle='#cfe8ff';hx.globalAlpha=.07;
  hx.beginPath();c.e.forEach(e=>{hx.moveTo(pts[e[0]][0],pts[e[0]][1]);hx.lineTo(pts[e[1]][0],pts[e[1]][1])});hx.stroke();
  hx.globalAlpha=.3+.7*c.r;hx.lineWidth=1.2;
  c.e.forEach((e,i)=>{const pr=Math.max(0,Math.min(1,c.r*E*1.05-i));if(pr<=0)return;const a=pts[e[0]],b=pts[e[1]];hx.beginPath();hx.moveTo(a[0],a[1]);hx.lineTo(a[0]+(b[0]-a[0])*pr,a[1]+(b[1]-a[1])*pr);hx.stroke()});
  for(const q of pts){const gg=10+26*c.r;hx.globalAlpha=.28+.6*c.r;hx.drawImage(GLOW,q[0]-gg/2,q[1]-gg/2,gg,gg);hx.globalAlpha=.9;hx.fillStyle='#fff';hx.fillRect(q[0]-1.3,q[1]-1.3,2.6,2.6)}
  if(c.r>.03){const cx=pts.reduce((a,q)=>a+q[0],0)/pts.length,cy=Math.max(...pts.map(q=>q[1]))+24;hx.globalAlpha=c.r*.9;hx.fillStyle='#e6e1d6';hx.font='500 11px "IBM Plex Mono",monospace';hx.textAlign='center';if('letterSpacing' in hx)hx.letterSpacing='3px';hx.fillText(c.n,cx,cy)}}
 if(!reduce&&now>nextSh){shoot(HW*(.25+Math.random()*.85),-10+Math.random()*HH*.4);if(Math.random()<.3)shoot(HW*Math.random(),Math.random()*HH*.3,.8);nextSh=now+1400+Math.random()*2800}
 for(let i=SH.length-1;i>=0;i--){const s=SH[i];s.x+=s.vx*k;s.y+=s.vy*k;s.l-=.011*k;
  if(s.l<=0||s.x<-300||s.y>HH){SH.splice(i,1);continue}
  const v=Math.hypot(s.vx,s.vy),tx=s.x-s.vx/v*s.len,ty=s.y-s.vy/v*s.len,gr=hx.createLinearGradient(s.x,s.y,tx,ty);
  gr.addColorStop(0,'rgba(255,255,255,1)');gr.addColorStop(.25,'rgba(255,225,190,.5)');gr.addColorStop(1,'rgba(255,200,150,0)');
  hx.globalAlpha=Math.min(1,s.l*2.2);hx.strokeStyle=gr;hx.lineWidth=2;hx.lineCap='round';hx.beginPath();hx.moveTo(s.x,s.y);hx.lineTo(tx,ty);hx.stroke();
  hx.drawImage(GLOW,s.x-14,s.y-14,28,28);if(!reduce)dust(s.x,s.y,(Math.random()-.5)*.8,(Math.random()-.5)*.8,.7)}
 if(!reduce&&hm.act>.3&&sp>4){dust(hm.x,hm.y,(Math.random()-.5)*1.2,(Math.random()-.5)*1.2+.3);dust(hm.x,hm.y,(Math.random()-.5)*1.2,(Math.random()-.5)*1.2+.3,.8)}
 for(let i=PT.length-1;i>=0;i--){const p=PT[i];p.x+=p.vx*k;p.y+=p.vy*k;p.l-=.02*k;if(p.l<=0){PT.splice(i,1);continue}hx.globalAlpha=p.l;hx.fillStyle=p.l>.5?'#fff':'#e8dfcf';hx.fillRect(p.x,p.y,1.6,1.6)}
 hx.globalAlpha=1;hx.globalCompositeOperation='source-over';
 const dy=Math.min(cl(sPx/(HH*.7))*300,(1-ev)*300);
 ridge(166,70,1.3,'#161110','rgba(226,114,59,.28)',16,dy);ridge(130,50,4.1,'#08080a','rgba(226,114,59,.18)',34,dy);
 requestAnimationFrame(hframe)}
const sdate=()=>{const y=new Date().getFullYear(),a=Date.UTC(y,0,1),b=Date.UTC(y+1,0,1);return(1000*(y-2000)+1000*(Date.now()-a)/(b-a)).toFixed(1)};
let coord='RA 12h 00m · DEC +00° 00′';const hudT=()=>{hud.textContent='STARDATE '+sdate()+'\n'+coord};setInterval(hudT,5000);hudT();
function hpt(e){hm.tx=e.clientX;hm.ty=e.clientY;hm.on=true;if(hm.x<-900){hm.x=hm.tx;hm.y=hm.ty}
 const ra=hm.tx/HW*24,h=Math.floor(ra),mi=Math.floor((ra-h)*60),dc=(.5-hm.ty/HH)*120,dd=Math.floor(Math.abs(dc)),dm=Math.floor((Math.abs(dc)-dd)*60),z=n=>String(n).padStart(2,'0');
 coord=`RA ${z(h)}h ${z(mi)}m · DEC ${dc<0?'−':'+'}${z(dd)}° ${z(dm)}′`;hudT()}
addEventListener('pointermove',hpt);
addEventListener('pointerdown',e=>{hpt(e);if(!hrun||e.target.closest('a,button'))return;shoot(hm.tx,hm.ty,.9);for(let i=0;i<16;i++){const a=Math.random()*6.28,v=.6+Math.random()*2.2;dust(hm.tx,hm.ty,Math.cos(a)*v,Math.sin(a)*v,1)}});
document.documentElement.addEventListener('pointerleave',()=>hm.on=false);
addEventListener('pointerup',e=>{if(e.pointerType!=='mouse')hm.on=false});
