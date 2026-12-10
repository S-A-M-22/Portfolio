// Moon phase icon in the nav
(function(){const c=$('#mn'),x=c.getContext('2d'),d=devicePixelRatio||1;c.width=c.height=24*d;x.scale(d,d);
 const syn=29.530588853,p=(((Date.now()-Date.UTC(2000,0,6,18,14))/864e5)%syn+syn)%syn/syn,k=Math.cos(p*2*PI),R=10,C=12;
 x.fillStyle='#3a3a40';x.beginPath();x.arc(C,C,R,0,7);x.fill();x.save();if(p>=.5){x.translate(2*C,0);x.scale(-1,1)}
 x.fillStyle='#e9e2d0';x.beginPath();x.arc(C,C,R,-PI/2,PI/2,false);x.ellipse(C,C,Math.abs(k)*R,R,0,PI/2,-PI/2,k>0);x.fill();x.restore();
 const n=['New moon','Waxing crescent','First quarter','Waxing gibbous','Full moon','Waning gibbous','Last quarter','Waning crescent'];
 $('.mo').title='Moon tonight: '+n[Math.round(p*8)%8]+', '+Math.round((1-k)/2*100)+'% lit'})();
