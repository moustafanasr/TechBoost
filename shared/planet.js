(()=>{'use strict';
const stage=document.querySelector('.planet-stage');if(!stage)return;
const canvas=stage.querySelector('canvas'),ctx=canvas.getContext('2d',{alpha:true});if(!ctx)return;
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const S=320,TW=1024,TH=512,TAU=Math.PI*2;
const texture=new Uint8Array(TW*TH*3);
// Seamless longitude texture with turbulent, stratified mineral bands.
for(let y=0;y<TH;y++){const v=y/(TH-1);for(let x=0;x<TW;x++){
 const a=x/TW*TAU, w=Math.sin(a*3+v*19)*.055+Math.sin(a*7-v*31)*.02+Math.sin(a*13+v*52)*.008;
 const q=v+w, f=.5+.5*Math.sin(q*78+Math.sin(q*24)*1.8), g=Math.pow(Math.max(0,Math.sin(q*37+1.5*Math.sin(a*2))),5);
 const fine=.5+.5*Math.sin(a*35+q*132)*Math.cos(a*17-q*160);const grain=(fine-.5)*13;
 const purple=[58+f*64,30+f*52,92+f*86], gold=[225,177,95], mix=Math.min(.78,g*.85);
 const i=(y*TW+x)*3;for(let c=0;c<3;c++)texture[i+c]=Math.max(0,Math.min(255,purple[c]*(1-mix)+gold[c]*mix+grain));
}}
const temp=document.createElement('canvas');temp.width=temp.height=S;const tc=temp.getContext('2d');const img=tc.createImageData(S,S),pixels=img.data;const map=[];
const tilt=.17,cs=Math.cos(tilt),sn=Math.sin(tilt);
for(let y=0;y<S;y++)for(let x=0;x<S;x++){
 const nx=(x+.5-S/2)/(S/2-1),ny=(S/2-y-.5)/(S/2-1),r2=nx*nx+ny*ny;if(r2>1)continue;const nz=Math.sqrt(1-r2),xx=nx*cs+ny*sn,yy=-nx*sn+ny*cs;
 const u=(Math.atan2(xx,nz)/TAU+.5)*TW,v=Math.floor((.5-Math.asin(yy)/Math.PI)*(TH-1));
 const lit=Math.max(0,nx*-.56+ny*.52+nz*.65),shade=.19+lit*.91, rim=Math.pow(1-nz,3)*(.35+lit*.65), spec=Math.pow(Math.max(0,nx*-.30+ny*.29+nz*.91),24)*.16;
 map.push([(y*S+x)*4,Math.floor(u),v*TW*3,shade,rim,spec,Math.min(255,Math.max(0,(1-Math.sqrt(r2))*(S/2)*255))]);
}
let motionPaused=false,width=0,height=0,visible=true,frame=0,last=0,angle=.12,px=0,py=0,tx=0,ty=0;
function size(){const rect=stage.getBoundingClientRect();if(!rect.width||!rect.height)return;const dpr=Math.min(devicePixelRatio||1,1.6);width=rect.width;height=rect.height;canvas.width=Math.round(width*dpr);canvas.height=Math.round(height*dpr);ctx.setTransform(dpr,0,0,dpr,0,0);draw();}
function rings(cx,cy,r,front){ctx.save();ctx.translate(cx,cy);ctx.rotate(-.27+px*.07);const colors=['#a98ad1','#f3dba0','#bd8e44','#f5ddad','#7b569f','#e8b86b'];for(let j=0;j<17;j++){const rad=r*(1.15+j*.034);ctx.beginPath();ctx.ellipse(0,0,rad,rad*(.32+py*.025),0,front?0:Math.PI,front?Math.PI:TAU);ctx.lineWidth=r*(j%4===0?.027:.009);ctx.globalAlpha=(j%4===0?.62:.32)*(front?1:.7);ctx.strokeStyle=colors[j%colors.length];ctx.stroke();}ctx.restore();}
function draw(){if(!width||!height)return;const cx=width*.5,cy=height*.49,r=Math.min(width,height)*.29;ctx.clearRect(0,0,width,height);
 const halo=ctx.createRadialGradient(cx,cy,r*.74,cx,cy,r*1.7);halo.addColorStop(0,'rgba(155,100,230,.23)');halo.addColorStop(.5,'rgba(140,92,220,.13)');halo.addColorStop(1,'rgba(140,92,220,0)');ctx.fillStyle=halo;ctx.fillRect(0,0,width,height);
 rings(cx,cy,r,false);
 const shift=Math.floor(angle*TW+px*60);
 for(const m of map){const [i,u,v,shade,rim,spec,alpha]=m;const k=v+(((u+shift)%TW+TW)%TW)*3;pixels[i]=Math.min(255,texture[k]*shade+rim*97+spec*255);pixels[i+1]=Math.min(255,texture[k+1]*shade+rim*70+spec*216);pixels[i+2]=Math.min(255,texture[k+2]*shade+rim*160+spec*210);pixels[i+3]=alpha;}
 tc.putImageData(img,0,0);ctx.drawImage(temp,cx-r,cy-r,r*2,r*2);rings(cx,cy,r,true);stage.classList.add('is-live');
}
function tick(now){frame=0;if(!visible||document.hidden||reduced.matches||motionPaused)return;if(now-last>=40){const dt=last?Math.min(now-last,100):40;last=now;angle=(angle+dt*.000027)%1;px+=(tx-px)*.1;py+=(ty-py)*.1;draw();}frame=requestAnimationFrame(tick);}
function sync(){if(frame){cancelAnimationFrame(frame);frame=0;}last=0;if(visible&&!document.hidden&&!reduced.matches&&!motionPaused)frame=requestAnimationFrame(tick);else if(visible)draw();}
if('ResizeObserver'in window)new ResizeObserver(size).observe(stage);else window.addEventListener('resize',size);if('IntersectionObserver'in window)new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;sync();},{rootMargin:'80px'}).observe(stage);
stage.addEventListener('pointermove',e=>{if(reduced.matches||e.pointerType==='touch')return;const b=stage.getBoundingClientRect();tx=(e.clientX-b.left)/b.width*2-1;ty=(e.clientY-b.top)/b.height*2-1;});stage.addEventListener('pointerleave',()=>{tx=ty=0;});document.addEventListener('visibilitychange',sync);if(reduced.addEventListener)reduced.addEventListener('change',sync);document.addEventListener('tb:hero-motion',e=>{motionPaused=!e.detail.playing;sync();});size();sync();
})();
