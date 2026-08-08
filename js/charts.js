const ChartKit = (() => {
  const palette = ["#5b5ce2","#079455","#d92d20","#dc6803","#7f56d9","#1570ef","#0e9384","#667085","#f04438","#12b76a"];
  function setup(canvas){
    const ratio = window.devicePixelRatio || 1, rect=canvas.getBoundingClientRect();
    const w=Math.max(rect.width,260), h=Math.max(rect.height,220);
    canvas.width=w*ratio; canvas.height=h*ratio;
    const ctx=canvas.getContext("2d"); ctx.setTransform(ratio,0,0,ratio,0,0); return {ctx,w,h};
  }
  function text(ctx,t,x,y,size=11,color="#667085",align="left"){ctx.font=`${size}px Inter, Arial`;ctx.fillStyle=color;ctx.textAlign=align;ctx.fillText(t,x,y)}
  function lineChart(canvas,labels,series){
    const {ctx,w,h}=setup(canvas), p={l:42,r:12,t:15,b:30}, iw=w-p.l-p.r, ih=h-p.t-p.b;
    ctx.clearRect(0,0,w,h);
    const max=Math.max(1,...series.flatMap(s=>s.values))*1.15;
    ctx.strokeStyle=getComputedStyle(document.documentElement).getPropertyValue("--line").trim()||"#e4e7ec";
    ctx.lineWidth=1;
    for(let i=0;i<5;i++){const y=p.t+ih*i/4;ctx.beginPath();ctx.moveTo(p.l,y);ctx.lineTo(w-p.r,y);ctx.stroke();text(ctx,Math.round(max*(1-i/4)).toLocaleString(),p.l-8,y+4,9,getComputedStyle(document.documentElement).getPropertyValue("--muted").trim()||"#667085","right")}
    series.forEach((s,si)=>{
      ctx.strokeStyle=palette[si];ctx.lineWidth=2.5;ctx.beginPath();
      s.values.forEach((v,i)=>{const x=p.l+(labels.length===1?0:i*iw/(labels.length-1)),y=p.t+ih-(v/max)*ih;i?ctx.lineTo(x,y):ctx.moveTo(x,y)});
      ctx.stroke();
      s.values.forEach((v,i)=>{const x=p.l+(labels.length===1?iw/2:i*iw/(labels.length-1)),y=p.t+ih-(v/max)*ih;ctx.fillStyle=palette[si];ctx.beginPath();ctx.arc(x,y,3,0,Math.PI*2);ctx.fill()});
    });
    labels.forEach((l,i)=>text(ctx,l,p.l+(labels.length===1?iw/2:i*iw/(labels.length-1)),h-8,9,"#667085","center"));
  }
  function donut(canvas,items){
    const {ctx,w,h}=setup(canvas);ctx.clearRect(0,0,w,h);
    const total=items.reduce((a,b)=>a+b.value,0), cx=w/2,cy=h/2,r=Math.min(w,h)*.32,ri=r*.62;
    if(!total){text(ctx,"No expenses yet",cx,cy,13,"#667085","center");return;}
    let angle=-Math.PI/2;
    items.forEach((item,i)=>{const end=angle+item.value/total*Math.PI*2;ctx.beginPath();ctx.moveTo(cx,cy);ctx.arc(cx,cy,r,angle,end);ctx.closePath();ctx.fillStyle=palette[i%palette.length];ctx.fill();angle=end});
    ctx.globalCompositeOperation="destination-out";ctx.beginPath();ctx.arc(cx,cy,ri,0,Math.PI*2);ctx.fill();ctx.globalCompositeOperation="source-over";
    text(ctx,"Total",cx,cy-3,10,"#667085","center");text(ctx,"₹"+Math.round(total).toLocaleString("en-IN"),cx,cy+16,15,getComputedStyle(document.documentElement).getPropertyValue("--text").trim(),"center");
  }
  return {lineChart,donut,palette};
})();