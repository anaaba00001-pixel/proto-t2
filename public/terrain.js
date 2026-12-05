function drawTerrain(canvas,layers,angle){
 const w=canvas.clientWidth,h=canvas.clientHeight;
 if(!w||!h)return;
 const d=Math.min(window.devicePixelRatio||1,1.6);
 if(canvas.width!==Math.round(w*d)||canvas.height!==Math.round(h*d)){canvas.width=Math.round(w*d);canvas.height=Math.round(h*d)}
 const ctx=canvas.getContext('2d');if(!ctx)return;
 ctx.setTransform(d,0,0,d,0,0);ctx.clearRect(0,0,w,h);
 const scale=Math.min(w*.34,h*.52),cs=Math.cos(angle),sn=Math.sin(angle);
 function project([x,y],z){return [w*.5+scale*(x*cs-y*sn),h*.66+scale*((x*sn+y*cs)*.46-z*.97)]}
 function fill(loop,z,color,edge){
 ctx.beginPath();loop.forEach((p,j)=>{const [x,y]=project(p,z);if(j)ctx.lineTo(x,y);else ctx.moveTo(x,y)});ctx.closePath();ctx.fillStyle=color;ctx.fill();
 if(edge){ctx.lineWidth=.75;ctx.strokeStyle=edge;ctx.stroke()}
 }
 layers.forEach(({loops,height},i)=>{
 const t=i/(layers.length-1);
 loops.forEach(loop=>{
 fill(loop,height-.032,'hsl(146,18%,'+(20+t*36)+'%)');
 fill(loop,height,'hsl('+(148-t*63)+','+(18+t*26)+'%,'+(28+t*49)+'%)','rgba(222,248,181,.72)');
 })
 });
}
function startTerrain(layers){
 const c=document.querySelector('#terrain');if(!c)return;
 let frame=0;const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 function paint(){frame=0;drawTerrain(c,layers,.44+(reduced.matches?0:Math.min(scrollY/Math.max(500,innerHeight),1)*.82));if(c.getContext('2d'))document.querySelector('#poster').hidden=true}
 function schedule(){if(!frame)frame=requestAnimationFrame(paint)}
 addEventListener('scroll',schedule,{passive:true});new ResizeObserver(schedule).observe(c);schedule();
}
