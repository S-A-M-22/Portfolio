// Starship flyby drawing (used by the opening screen)
function drawShip(hx,HW,HH,S,now,dt,big){
 if(!S.ship&&now>S.next&&!reduce){const d=Math.random()<.5?-1:1;S.next=now+(big?15000:45000);S.ship={d,t:0,y:HH*(big?.36+Math.random()*.05:.12+Math.random()*.32),x0:d<0?HW+90:-90,x1:d<0?-90:HW+90}}
 if(!S.ship)return;
 const T1=5200,T2=1100,TE=500;S.ship.t+=dt;const t=S.ship.t;let u,v=0,e=0;
 if(t<T1)u=.58*(t/T1);else if(t<T1+T2){v=(t-T1)/T2;u=.58+.42*v*v*v}else{v=1;u=1;e=(t-T1-T2)/TE}
 if(e>=1){S.ship=null;return}
 const x=S.ship.x0+(S.ship.x1-S.ship.x0)*u,y=S.ship.y+Math.sin(t*.0008)*7*(big?2:1),sz=big?Math.max(1.15,HW/760):Math.max(.6,HW/2200),st=1+v*v*18,al=cl(t/800)*(e>0?0:1-cl((v-.72)/.2));
 if(al>.01){hx.save();hx.translate(x,y);hx.scale(-S.ship.d*st*sz,sz);hx.globalAlpha=al;hx.globalCompositeOperation='source-over';
  const cap=(x0,x1,yy,h,fill)=>{hx.fillStyle=fill;hx.beginPath();hx.moveTo(x0+h/2,yy-h/2);hx.lineTo(x1-h/2,yy-h/2);hx.arc(x1-h/2,yy,h/2,-1.5708,1.5708);hx.lineTo(x0+h/2,yy+h/2);hx.arc(x0+h/2,yy,h/2,1.5708,4.7124);hx.fill()};
  let g;
  hx.fillStyle='#7d88aa';hx.beginPath();hx.moveTo(38,11);hx.lineTo(46,11);hx.lineTo(60,-2);hx.lineTo(55,-3);hx.fill();cap(33,70,-3.2,4,'#8792b5');
  hx.fillStyle='#9ba6c8';hx.beginPath();hx.moveTo(34,11);hx.lineTo(44,11);hx.lineTo(57,-6);hx.lineTo(51,-7);hx.fill();
  g=hx.createLinearGradient(0,10,0,18);g.addColorStop(0,'#d4daee');g.addColorStop(1,'#8f9ab9');hx.fillStyle=g;hx.beginPath();hx.ellipse(28,14,21,4.2,0,0,7);hx.fill();
  hx.fillStyle='#aab4d2';hx.beginPath();hx.moveTo(3,4);hx.lineTo(17,4);hx.lineTo(31,10.5);hx.lineTo(15,11);hx.fill();
  g=hx.createLinearGradient(0,-5,0,5);g.addColorStop(0,'#f1f4ff');g.addColorStop(.55,'#c4cce4');g.addColorStop(1,'#8e99b8');hx.fillStyle=g;hx.beginPath();hx.ellipse(0,0,28,5.2,0,0,7);hx.fill();
  hx.strokeStyle='rgba(110,122,160,.7)';hx.lineWidth=.5;hx.beginPath();hx.ellipse(0,-1,21,2.6,0,0,7);hx.stroke();hx.beginPath();hx.ellipse(0,-1.6,12,1.4,0,0,7);hx.stroke();
  hx.fillStyle='#eef2ff';hx.beginPath();hx.ellipse(-2,-5.2,5.6,2.3,0,0,7);hx.fill();hx.fillStyle='#c9d1ea';hx.beginPath();hx.ellipse(-2,-6.6,2.6,1.1,0,0,7);hx.fill();
  cap(28,68,-8,4.8,'#dfe4f4');cap(31,66,-6.6,1.2,'#aab4d2');
  hx.globalCompositeOperation='lighter';
  hx.fillStyle='rgba(255,226,150,.85)';for(let i=-9;i<=9;i++)hx.fillRect(i*2.4-.4,1.6+Math.abs(i)*.03,.8,.5);
  hx.fillStyle='rgba(106,208,255,.95)';hx.fillRect(36,-8.6,28,1.1);hx.fillRect(40,-3.8,26,.9);
  const rg=(cx,cy,r,c)=>{const q=hx.createRadialGradient(cx,cy,0,cx,cy,r);q.addColorStop(0,`rgba(${c},1)`);q.addColorStop(1,`rgba(${c},0)`);hx.fillStyle=q;hx.fillRect(cx-r,cy-r,r*2,r*2)};
  rg(28.6,-8,5,'255,90,70');rg(33.5,-3.2,3.6,'255,90,70');rg(9,15.5,6,'130,230,255');rg(26.5,.5,4,'255,150,80');
  hx.drawImage(GLOW,60,-19,24,24);
  hx.globalAlpha=al*(Math.sin(now*.006)>0?1:.15);hx.fillStyle='#ff4a4a';hx.fillRect(-26,.2,1.4,1.4);
  hx.restore()}
 if(big&&v===0&&e===0){hx.save();hx.globalAlpha=al*.8*cl(Math.min(t/1200,(T1-t)/900));hx.fillStyle='#bfe6ff';hx.font='500 11px "IBM Plex Mono",monospace';hx.textAlign='center';if('letterSpacing' in hx)hx.letterSpacing='3px';hx.fillText('U.S.S. ENTERPRISE · NCC-1701-D',x-S.ship.d*20*sz,y+32*sz);hx.restore()}
 const L=30+1400*v*v,tail=x-S.ship.d*L,sa=e>0?1-e:cl(t/800)*(.35+.65*v),gr=hx.createLinearGradient(x,y,tail,y);
 gr.addColorStop(0,'rgba(255,255,255,1)');gr.addColorStop(.15,'rgba(140,225,255,.7)');gr.addColorStop(1,'rgba(140,225,255,0)');
 hx.globalCompositeOperation='lighter';hx.globalAlpha=sa;hx.strokeStyle=gr;hx.lineWidth=(1.5+3*v)*(big?1.8:1);hx.lineCap='round';hx.beginPath();hx.moveTo(x,y);hx.lineTo(tail,y);hx.stroke();
 if(v>.7&&e===0){const f=(v-.7)/.3,gg=60+160*f;hx.globalAlpha=f*.9;hx.drawImage(GLOW,x-gg,y-gg,gg*2,gg*2)}
 hx.globalAlpha=1;hx.globalCompositeOperation='source-over'}
