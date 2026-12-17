// Nav icon and theme toggle: tonight's moon in the dark theme, a sun in the light theme
function drawIcon(){
 const c=$('#mn'),x=c.getContext('2d'),d=devicePixelRatio||1,fg=getComputedStyle(c).color,day=document.documentElement.dataset.theme==='day',C=12;
 c.width=c.height=24*d;x.scale(d,d);x.fillStyle=x.strokeStyle=fg;
 const syn=29.530588853,p=(((Date.now()-Date.UTC(2000,0,6,18,14))/864e5)%syn+syn)%syn/syn,k=Math.cos(p*2*PI);
 if(day){
  x.beginPath();x.arc(C,C,4.6,0,7);x.fill();x.lineWidth=1.6;x.lineCap='round';
  for(let i=0;i<8;i++){const a=i*PI/4,ca=Math.cos(a),sa=Math.sin(a);x.beginPath();x.moveTo(C+ca*7.6,C+sa*7.6);x.lineTo(C+ca*10,C+sa*10);x.stroke()}
 }else{
  x.globalAlpha=.28;x.beginPath();x.arc(C,C,10,0,7);x.fill();x.globalAlpha=1;
  x.save();if(p>=.5){x.translate(2*C,0);x.scale(-1,1)}
  x.beginPath();x.arc(C,C,10,-PI/2,PI/2,false);x.ellipse(C,C,Math.abs(k)*10,10,0,PI/2,-PI/2,k>0);x.fill();x.restore();
 }
 const n=['New moon','Waxing crescent','First quarter','Waxing gibbous','Full moon','Waning gibbous','Last quarter','Waning crescent'],b=$('#theme');
 if(b)b.title=(day?'Switch to dark theme':'Switch to light theme')+' (moon tonight: '+n[Math.round(p*8)%8]+', '+Math.round((1-k)/2*100)+'% lit)';
}
drawIcon();
