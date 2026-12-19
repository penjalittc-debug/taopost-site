/* eslint-disable @typescript-eslint/ban-ts-comment, prefer-const -- дословная копия функций рисования из макета */
// @ts-nocheck
/* Рисование зимнего режима — дословно из макета A7 Ready (source/winter.js, winterStudio):
   снег, гирлянда и полёт Тоби в санях на canvas. Логика запуска — в A7Season.tsx. */
export function winterStudio(){
 const TAU=2*Math.PI, clamp=x=>Math.min(1,Math.max(0,x)),smooth=x=>clamp(x)**2*(3-2*clamp(x));
 function random(seed){return ()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)}
 function dot(c,x,y,r,fill){c.fillStyle=fill;c.beginPath();c.arc(x,y,r,0,TAU);c.fill()}
 function glow(c,x,y,r,col){const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,col);g.addColorStop(1,'rgba(255,248,212,0)');dot(c,x,y,r,g)}
 function star(c,x,y,r,a){
 c.save();c.globalAlpha*=a;c.translate(x,y);c.beginPath();c.moveTo(0,-r);c.quadraticCurveTo(0,0,.74*r,0);c.quadraticCurveTo(0,0,0,r);c.quadraticCurveTo(0,0,-.74*r,0);c.quadraticCurveTo(0,0,0,-r);c.fillStyle='#fffefa';c.fill();c.restore()
 }
 function lights(c,w,h,t){
 const groups=Math.max(2,Math.round(w/211)),gap=w/groups,s=h/42;
 c.save();c.lineCap='round';
 for(let j=0;j<groups;j++){
 const x=j*gap; c.beginPath();c.moveTo(x,-1);c.quadraticCurveTo(x+.5*gap,31*s,x+gap,-1);c.lineWidth=1.45*s;c.strokeStyle='#1b5648';c.stroke();
 for(let i=0;i<5;i++){
 let p=(i+.5)/5,idx=j*5+i,ang=Math.sin(idx*1.37+t*1.1)*.045;
 const cols=[['#fff8a7','#ffbe34','#bf6809'],['#ffcea4','#ff6048','#ac220a'],['#fffde1','#ffe7a0','#d69840'],['#afffe2','#0cb986','#02614b']];
 const palette=cols[idx%4],k=.5+.5*Math.sin(1.9*t+idx*1.72);
 c.save();c.translate(x+gap*p,62*s*p*(1-p));c.rotate((.5-p)*.49+ang);c.scale(s,s);
 c.fillStyle='#154539';c.fillRect(-2.2,-1.8,4.4,6);c.fillStyle='#b99c56';c.fillRect(-2.8,2.3,5.6,2);
 c.globalAlpha=.22+.55*k;glow(c,0,11,16,palette[1]);c.globalAlpha=1;
 const glass=c.createRadialGradient(-1.7,7,0,0,10,8);glass.addColorStop(0,'#fff');glass.addColorStop(.24,palette[0]);glass.addColorStop(.67,palette[1]);glass.addColorStop(1,palette[2]);
 c.fillStyle=glass;c.beginPath();c.moveTo(-2.4,4);c.bezierCurveTo(-9,10,-1,19,0,19);c.bezierCurveTo(1,19,9,10,2.4,4);c.closePath();c.fill();c.globalAlpha=k*.84;dot(c,-1,8,1.65,'white');c.restore()
 }
 }
 c.restore()
 }
 function snow(c,w,h,t,amount=1){
 const rand=random(72),count=Math.min(235,Math.max(62,Math.floor(w*h/5850)))*amount;
 c.save();
 for(let i=0;i<count;i++){
 const z=rand()**2,r=1.12+z*(w<600?2.7:4.4),phase=rand()*TAU,dx=rand()*w,y=(rand()*(h+30)+t*(16+44*z))%(h+30)-15,x=dx+(9+z*13)*Math.sin(phase+t*(.52+z*.29));
 c.globalAlpha=.52+rand()*.4;
 if(i%13===0)star(c,x,y,r*2.45,.95);
 else {if(z>.59){dot(c,x+.4,y+1.1,r+.55,'rgba(36,115,93,.13)');dot(c,x,y,r+1.1,'rgba(255,255,255,.31)')}dot(c,x,y,r,'#fff')}
 }
 c.restore()
 }
 function plane(t,depart=8){
 // Управляем направлением и скоростью всей упряжки, не деформируя персонажей.
 let x=0,y=0,s=1,tilt=0;
 if(t<3.5){let u=clamp(t/3.5),f=1-(1-u)**3;
 x=-.97*(1-f);y=.28*(1-f)-.135*Math.sin(Math.PI*u*1.65)*(1-u);s=.33+.67*smooth(u*1.28);tilt=-.28*(1-f)+.073*Math.sin(2*Math.PI*u)*(1-u);
 }else if(t>depart){let u=clamp((t-depart)/2.3);x=u*u*1.26;y=-.57*u*u+.08*Math.sin(Math.PI*u);tilt=-.38*smooth(u);s=1-.43*smooth(u)}
 const bob=Math.sin(t*2.13),sway=Math.sin(t*1.47);
 return {x:x+.007*sway,y:y+.014*bob,s:s*.92,angle:tilt+.016*sway}
 }
 function actor(c,w,h,t,img,depart=8){
 const p=plane(t,depart),d=Math.min(w,h),cx=w*.5+p.x*d,cy=h*.5+p.y*d,rand=random(284);
 c.save();
 for(let i=0;i<92;i++){
 const age=(rand()*1.15+t)%1.15,f=age/1.15,trail=plane(Math.max(0,t-age),depart),sz=trail.s*d;
 const x=w/2+trail.x*d-sz*(.37+f*.25)+d*(rand()-.5)*.1;
 const y=h/2+trail.y*d+sz*(.09+rand()*.14)+d*(.22*f*f-.11*f+Math.sin(9*f+i)*.033);
 const a=(1-f)**1.5;
 c.globalAlpha=a*.92;
 if(i%5===0){glow(c,x,y,13,'#ffce56');star(c,x,y,3+rand()*5,1)}
 else dot(c,x,y,.5+rand()*1.75,i%3?'#fffcda':'#f0a22c')
 }
 c.restore();
 c.save();c.translate(cx,cy);c.rotate(p.angle);const size=d*p.s;
 c.drawImage(img,-size*.5,-size*.5,size,size);
 c.restore();
 for(let i=0;i<8;i++){
 const a=clamp(Math.sin(2.4*t+i*4.712))**4;
 star(c,w*(.07+.86*rand()),h*(.04+.92*rand()),(4+rand()*7)*a,a)
 }
 }
 return {snow,lights,actor};
}
