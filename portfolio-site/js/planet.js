// Opening screen: red planet renderer, intro fade-in, starship timing, ticker reveal
const wel=$('#top'),ec=$('#ec'),ex=ec.getContext('2d'),nav=$('.nav'),ints=[...document.querySelectorAll('.intro>*')],hintS=$('#hintS');
const TW=2048,TH=1024,CW=1536;
const WS={ship:null,next:Infinity};
let DAY,CLD,LGT,WAT,ready=0,readyT=0,erun=false,elast=performance.now(),sp=0,ps=0,rot=0,crot=0,lastPix=0;
let EW,EH,eR,ecx,ecy,rs,lw,lh,lc,lctx,img,glo,pos,lonT,rowI,rowF,dif,hzA,alp,nhA,ES=[];
function loadTex(src,w,h,gray){return new Promise(res=>{const i=new Image();i.onload=()=>{const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');g.drawImage(i,0,0,w,h);const d=g.getImageData(0,0,w,h).data;if(!gray)return res(d);const o=new Uint8Array(w*h);for(let k=0;k<o.length;k++)o[k]=d[k*4];res(o)};i.src=src})}
function ebuild(){EW=ec.clientWidth;EH=ec.clientHeight;ec.width=EW;ec.height=EH;
 const s=.3*EH,a=Math.max(EW*.5,EH*.55);eR=(a*a+s*s)/(2*s);ecx=EW/2;ecy=s-eR;rs=EW>1300?.4:.5;
 lw=Math.ceil(EW*rs);lh=Math.ceil((s+4)*rs);lc=lc||document.createElement('canvas');lc.width=lw;lc.height=lh;lctx=lc.getContext('2d');img=lctx.createImageData(lw,lh);
 const L=[.6,-.3,.1],ln=Math.hypot(...L),Lx=L[0]/ln,Ly=L[1]/ln,Lz=L[2]/ln,hv=[Lx,Ly,Lz+1],hl=Math.hypot(...hv),cb=Math.cos(1.2),sb=Math.sin(1.2),A=[],B=[],C=[],F=[],D=[],E=[],G=[],N=[];
 for(let py=0;py<lh;py++)for(let px=0;px<lw;px++){const dx=px/rs-ecx,dy=py/rs-ecy,r2=dx*dx+dy*dy;if(r2>=eR*eR)continue;
  const nx=dx/eR,ny=-dy/eR,nz=Math.sqrt(Math.max(0,1-nx*nx-ny*ny)),ny2=ny*cb+nz*sb,nz2=-ny*sb+nz*cb,lat=Math.asin(cl(ny2,-1,1)),lon=Math.atan2(nx,nz2),ty=cl(.5-lat/PI)*(TH-1);
  A.push((py*lw+px)*4);B.push((lon/(2*PI)+.5)*TW);C.push(ty|0);F.push(ty-(ty|0));D.push(nx*Lx+ny*Ly+nz*Lz);E.push(Math.pow(1-nz,2.4));G.push(cl((eR-Math.sqrt(r2))*rs/1.3)*255);N.push(Math.pow(Math.max(0,(nx*hv[0]+ny*hv[1]+nz*hv[2])/hl),14))}
 pos=Int32Array.from(A);lonT=Float32Array.from(B);rowI=Int32Array.from(C);rowF=Float32Array.from(F);dif=Float32Array.from(D);hzA=Float32Array.from(E);alp=Uint8Array.from(G);nhA=Float32Array.from(N);
 glo=glo||document.createElement('canvas');glo.width=EW;glo.height=Math.ceil(s+160);const g=glo.getContext('2d'),gr=g.createLinearGradient(0,0,EW,0);
 gr.addColorStop(0,'rgba(255,90,40,.35)');gr.addColorStop(.65,'rgba(255,125,60,.9)');gr.addColorStop(1,'rgba(255,200,150,.95)');
 g.strokeStyle=gr;g.shadowColor='rgba(255,100,40,1)';g.shadowBlur=70;g.lineWidth=5;g.beginPath();g.arc(ecx,ecy,eR+2,0,PI*2);g.stroke();
 g.shadowBlur=10;g.lineWidth=2;g.strokeStyle='rgba(255,200,160,.85)';g.stroke();
 ES=Array.from({length:Math.round(EW/9)},()=>({x:Math.random()*EW,y:Math.random()*EH,s:Math.random()*1.3+.3,z:Math.random(),ph:Math.random()*6.28}))}
function shadePlanet(){
 const d=img.data,n=pos.length;
 for(let i=0;i<n;i++){
  let x=lonT[i]-rot;if(x<0)x+=TW;const x0=x|0,fx=x-x0,x1=x0+1===TW?0:x0+1,y0=rowI[i],fy=rowF[i],y1=y0+1<TH?y0+1:y0;
  const a=(y0*TW+x0)<<2,b=(y0*TW+x1)<<2,c2=(y1*TW+x0)<<2,d2=(y1*TW+x1)<<2,w1=(1-fx)*(1-fy),w2=fx*(1-fy),w3=(1-fx)*fy,w4=fx*fy;
  const r=DAY[a]*w1+DAY[b]*w2+DAY[c2]*w3+DAY[d2]*w4,g=DAY[a+1]*w1+DAY[b+1]*w2+DAY[c2+1]*w3+DAY[d2+1]*w4,bl=DAY[a+2]*w1+DAY[b+2]*w2+DAY[c2+2]*w3+DAY[d2+2]*w4;
  let xc=lonT[i]-crot;if(xc<0)xc+=TW;const rc=((y0*.75)|0)*CW,ci=rc+((xc*.75)|0),cs=rc+(((xc+5)%TW*.75)|0);
  const c=cl((CLD[ci]/255-.05)*1.9),sh=cl((CLD[cs]/255-.05)*1.9),dd=cl(dif[i]*1.3+.18),lit=.08+.92*dd,hz=hzA[i],k=c*.9,sd=1-.35*sh*dd;
  const lum=(.3*r+.59*g+.11*bl)/255,oc=cl((bl-r)/60)*.85,tt=cl((lum-.12)/.45),sn=cl((lum-.62)/.2);
  let lr,lg,lb;if(tt<.5){const u=tt*2;lr=98+98*u;lg=38+54*u;lb=22+22*u}else{const u=(tt-.5)*2;lr=196+44*u;lg=92+92*u;lb=44+84*u}
  lr+=(246-lr)*sn;lg+=(228-lg)*sn;lb+=(205-lb)*sn;
  const br=(lr+((54+lum*210)-lr)*oc)*sd,bg=(lg+((40+lum*150)-lg)*oc)*sd,bb=(lb+((58+lum*130)-lb)*oc)*sd;
  let R=(br*(1-k)+240*k)*lit+6,G=(bg*(1-k)+222*k)*lit+3,B=(bb*(1-k)+205*k)*lit+4;
  const hh=hz*(.3+.9*dd)*.9;R+=255*hh;G+=125*hh;B+=60*hh;
  const t2=(dd-.2)/.12,tw=Math.exp(-t2*t2)*hz*.3;R+=255*tw;G+=110*tw;B+=70*tw;
  const o=pos[i];d[o]=R;d[o+1]=G;d[o+2]=B;d[o+3]=alp[i]}
 lctx.putImageData(img,0,0)}
function eframe(now){
 if(!erun)return;const dt=Math.min(50,now-elast);elast=now;
 const diff=sp-ps;ps+=diff*.1;const vel=Math.abs(diff)*60,sc=reduce?.3:1;
 rot=(rot+dt*.001*(2.4+vel*22)*sc)%TW;crot=(crot+dt*.001*(3.4+vel*28)*sc)%TW;
 ex.clearRect(0,0,EW,EH);ex.globalCompositeOperation='lighter';
 for(const s of ES){ex.globalAlpha=.25+.45*s.z+.25*Math.sin(now*.0016+s.ph);ex.fillStyle=s.z>.8?'#fff':'#b8ccff';ex.fillRect(s.x,s.y-ps*s.z*50,s.s,s.s)}
 ex.globalAlpha=1;ex.globalCompositeOperation='source-over';
 if(ready){
  if(now-lastPix>26){lastPix=now;shadePlanet()}
  const fade=cl((now-readyT)/1100);ex.globalAlpha=fade;ex.drawImage(glo,0,0);ex.drawImage(lc,0,0,lw,lh,0,0,lw/rs,lh/rs);
  const sx=EW*.7,sy=ecy+Math.sqrt(Math.max(0,eR*eR-(sx-ecx)*(sx-ecx))),pu=1+.06*Math.sin(now*.002),W2=EW*.12*pu;
  ex.globalCompositeOperation='lighter';let g=ex.createRadialGradient(sx,sy,0,sx,sy,W2);
  g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.12,'rgba(255,225,190,.7)');g.addColorStop(.4,'rgba(255,140,70,.22)');g.addColorStop(1,'rgba(255,140,70,0)');ex.fillStyle=g;ex.fillRect(sx-W2,sy-W2,W2*2,W2*2);
  ex.save();ex.translate(sx,sy);ex.scale(1,.05);g=ex.createRadialGradient(0,0,0,0,0,EW*.3);g.addColorStop(0,'rgba(255,220,190,.5)');g.addColorStop(1,'rgba(255,220,190,0)');ex.fillStyle=g;ex.beginPath();ex.arc(0,0,EW*.3,0,PI*2);ex.fill();ex.restore();
  ex.globalAlpha=fade*cl(1-(ps-.06)/.2);ex.strokeStyle='rgba(120,200,255,.3)';ex.lineWidth=3;ex.beginPath();ex.arc(sx,sy+EH*.05,EW*.085,0,PI*2);ex.stroke();
  const sh=ps*EW*.08;[[sx-EW*.155+sh,sy+EH*.2,EW*.02,'rgba(120,200,255,.14)'],[sx-EW*.3+sh*1.6,sy+EH*.42,EW*.045,'rgba(110,130,255,.07)']].forEach(q=>{ex.fillStyle=q[3];ex.beginPath();ex.arc(q[0],q[1],q[2],0,PI*2);ex.fill()});
  ex.globalCompositeOperation='source-over';ex.globalAlpha=1}
 if(WS.ship||ps<.5)drawShip(ex,EW,EH,WS,now,dt,true);
 const sh=!!WS.ship;if(WS.prev&&!sh)WS.done=1;WS.prev=sh;
 if(reduce&&ready&&now>readyT+2500)WS.done=1;
 if(WS.done)wtEl.classList.add('on');
 const q=cl(ps*1.4);ec.style.transform=`translateY(${-q*14}vh) scale(${1+q*.08})`;ec.style.opacity=cl(1-q*1.1);
 const T=ready?now-readyT:0;
 ints.forEach((el,i)=>{let pr=cl((T-600-i*350)/900);pr=pr*pr*(3-2*pr);el.style.opacity=pr;el.style.transform=`translateY(${reduce?0:(1-pr)*40}px)`;if(el.classList.contains('acts'))el.style.pointerEvents=pr>.8?'auto':'none'});
 hintS.style.opacity=cl(1-ps*14)*(ready?cl((T-1800)/800):0);
 requestAnimationFrame(eframe)}
