const cv=document.querySelector('canvas'),ctx=cv.getContext('2d'),motion=matchMedia('(prefers-reduced-motion: reduce)'),pause=document.querySelector('#pause');
let seed=49,rand=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296),norm=()=>rand()+rand()+rand()-1.5;
let cloud=[],dust=[];
for(let i=0;i<13500;i++){
 let a=rand()*1900-950,r=i%2?-1:1,j=i%10===0?85:24;
 cloud.push([a,r*164+norm()*j,norm()*j,rand()**3*2+.55,i%2])
}
for(let i=-22;i<=22;i++)for(let k=0;k<130;k++){
 let y=rand()*317-158;cloud.push([i*42+norm()*5,y,norm()*6,rand()*1.35+.4,y<0?1:0])
}
for(let i=0;i<1450;i++)dust.push([rand()*1300,rand()*1010,rand()**6*3+.45,rand()*6]);
let stops=['#ff77af','#818aff'],angle=.6,playing=!motion.matches,visible=true,last=0;
function render(){
 let d=cv.width/1100;ctx.setTransform(d,0,0,d,0,0);ctx.clearRect(0,0,1100,1000);
 ctx.globalCompositeOperation='lighter';
 for(let [x,y,s,j] of dust){
 ctx.globalAlpha=.15+.12*Math.sin(j+angle*5);ctx.fillStyle=stops[+(j>3)];ctx.beginPath();ctx.arc(x-80+15*Math.sin(angle+j),y,s,0,7);ctx.fill()}
 ctx.save();ctx.translate(580,491);ctx.rotate(-.87);
 for(let [a,r,b,s,i] of cloud){
 let t=a/126+angle,c=Math.cos(t),u=Math.sin(t),z=(r*u+b*c)/190,x=a+z*33,y=r*c-b*u+42*Math.sin(a/198);
 let light=(.55+.42*z)*Math.min(1,(960-Math.abs(a))/320);
 ctx.fillStyle=stops[i];ctx.globalAlpha=Math.min(.95,Math.max(.04,light*.93));ctx.beginPath();ctx.arc(x,y,s*(1+.34*z),0,7);ctx.fill();
 if(s>2.15){ctx.globalAlpha=.044;ctx.beginPath();ctx.arc(x,y,s*3,0,7);ctx.fill()}
 }
 ctx.restore();ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over'
}
function resize(){cv.width=Math.min(1800,Math.ceil(cv.clientWidth*devicePixelRatio));cv.height=cv.width*10/11;render()}
function frame(now){if(!playing||!visible)return;if(!document.querySelector("dialog[open]")&&now-last>47){angle+=Math.min(80,now-last)*.00012;last=now;render()}requestAnimationFrame(frame)}
function sync(){pause.textContent=playing?'Ⅱ':'▶';pause.setAttribute('aria-label',playing?'Pause DNA animation':'Play DNA animation');if(playing&&visible)requestAnimationFrame(frame)}
pause.onclick=()=>{playing=!playing;sync()};motion.onchange=()=>{playing=!motion.matches;sync()};addEventListener('resize',resize);resize();new IntersectionObserver(([e])=>{visible=e.isIntersecting;sync()}).observe(cv)
