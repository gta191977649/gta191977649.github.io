/* Drawing routines for the sound study and the six portfolio covers.
   These are illustrative prints. The project pages report the experimental results. */
(() => {
  const PI=Math.PI, {sin,cos,exp,pow,sqrt}=Math;
  const rng=seed=>()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  const bell=x=>exp(-x*x);
  const clamp=(n,lo=0,hi=1)=>Math.min(hi,Math.max(lo,n));
  const field=document.getElementById('field'), ctx=field.getContext('2d');
  const audio=document.getElementById('audio');
  const reduce=matchMedia('(prefers-reduced-motion: reduce)');
  let w=0,h=0,ratio=1,phase=0,hover=0,target=0,raf=0,previous=0,lastPaint=0;
  // A ribbon sampled in depth, with a light scattering of points outside its folds.
  function draw(t,shift,strength) {
    const random=rng(19278);
    ctx.clearRect(0,0,w,h);
    const k=clamp(w/900,.75,1.5);
    const grains=Math.ceil(clamp(w*.65,370,710)), rows=136, depth=76;
    const cols=250, stride=cols+1;
    const y=new Float32Array((rows+1)*stride);
    const wave=t*.63+shift*1.2;
    for(let j=0;j<=rows;j++){
      const u=j/rows,v=u-.5;
      const v1=sin(u*PI*2+wave),v2=cos(u*PI*2.2-wave*.7);
      const crest=.633+.201*v+.045*v2+.036*sin(wave);
      const amp=.21+.17*cos(v*PI*1.55+wave*.62)+strength*.039;
      const lip=.38+.072*v+.045*v1;
      const dip=.51-.105*v+.036*cos(1.3*wave);
      const tilt=.08*sin(PI*2*u+wave*.8);
      for(let i=0;i<=cols;i++){
        const x=i/cols;
        const ff=clamp(x*3-.17);
        const g1=bell((x-crest)/(.105+.037*u));
        const g2=bell((x-lip)/(.089+.025*v));
        const g3=bell((x-dip)/.15);
        const g4=bell((x-.876-.14*v)/.16);
        const tail=.068*sin(16*x+v*2.9+wave*.6);
        const ripple=.021*sin(28*x+u*6.6+wave*2)+.009*cos(x*42-u*7+wave*.85);
        const z=.508+.018*cos(x*6+wave)+.16*v+tilt*ff+
          tail-amp*g1-(.143+.061*v2)*g2+(.10+.18*v)*g3+(.09-.07*v2)*g4
          +ff*ripple-.21*bell((x-1.11+.23*v)/.138);
        y[j*stride+i]=(.47+(z-.47)*(.28+.72*ff))*h;
      }
    }
    // Fine continuous filaments under a screen of independently weighted particles.
    ctx.globalAlpha=1;
    const grad=ctx.createLinearGradient(0,0,w,0);
    for(const [p,a] of [[0,0],[.105,0],[.21,.09],[.39,.29],[.67,.44],[1,.36]])grad.addColorStop(p,'rgba(20,60,255,'+a+')');
    ctx.strokeStyle=grad;
    for(let j=0;j<=rows;j++){
      const off=j*stride;
      ctx.lineWidth=(j%8===0?.88:.38)*k;
      ctx.beginPath();
      for(let i=0;i<=cols;i++) ctx.lineTo(w*i/cols,y[off+i]);
      ctx.stroke();
    }
    for(let j=0;j<=rows;j++){
      const u=j/rows,off=j*stride;
      ctx.fillStyle=j%5===0?'#1228e6':j%4===0?'#446bff':'#153cfa';
      const opacity=.77+.22*sin(16*u+1);
      for(let i=0;i<grains;i++){
        let x=(i+random()*.85)/grains;
        let idx=x*cols,n=idx|0;
        const s=random(),diff=(random()+random()+random()-1.5);
        const width=.5+pow(s,8)*depth;
        let py=y[off+n]+(idx-n)*(y[off+n+1]-y[off+n])+diff*width*k;
        const sz=(.59+1.02*random()+(i%151===0?.84:0))*k;
        const f=clamp((x-.08)*3.1);
        if(x<.076)continue;
        ctx.globalAlpha=opacity*f*(.82-.4*s);
        ctx.fillRect(x*w,py,sz,sz);
      }
    }
    ctx.globalAlpha=1;
    // Dust along the outer edges.
    for(let i=0;i<6300;i++){
      const j=(random()*rows)|0,x=random(),n=(x*cols)|0,off=j*stride;
      const spread=(random()+random()+random()-1.5);
      const px=x*w,py=y[off+n]+spread*h*(.11+.23*random());
      const size=(.26+.83*random()+.58*pow(random(),8))*k;
      ctx.globalAlpha=pow(clamp((x-.02)*2.65),1.2)*(.22+.7*random())*clamp((h-py)/h*5)*clamp(py/h*9);
      ctx.beginPath();ctx.arc(px,py,size,0,2*PI);ctx.fill();
    }
    ctx.globalAlpha=1;
  }
  function resize(){
    const box=field.getBoundingClientRect();
    if(w===box.width&&h===box.height)return;
    w=box.width;h=box.height;ratio=Math.min(window.devicePixelRatio||1,2);
    field.width=Math.round(w*ratio);field.height=Math.round(h*ratio);
    ctx.setTransform(ratio,0,0,ratio,0,0);draw(phase,hover,0);
  }
  function schedule(){if(!raf&&!reduce.matches&&!document.hidden)raf=requestAnimationFrame(frame)}
  function frame(now){
    raf=0;
    if(now-lastPaint<40){schedule();return}
    const dt=Math.min(.09,(now-previous)/1000);
    previous=lastPaint=now;
    const playing=!audio.paused&&!audio.ended;
    hover+=.15*(target-hover);
    if(playing)phase=audio.currentTime*.8;
    const breath=playing?exp(-2.3*(audio.currentTime%2)):0;
    draw(phase,hover,breath);
    if(playing||Math.abs(hover-target)>.008)schedule();
  }
  field.addEventListener('pointermove',e=>{
    if(e.pointerType!=='mouse')return;
    const box=field.getBoundingClientRect();
    target=(e.clientX-box.left)/box.width-.5+((e.clientY-box.top)/box.height-.5)*.35;
    schedule();
  });
  field.addEventListener('pointerleave',()=>{target=0;schedule()});
  audio.addEventListener('playing',schedule);
  audio.addEventListener('ended',()=>{phase=0;draw(0,hover,0)});
  document.addEventListener('visibilitychange',()=>{if(!audio.paused)schedule()});
  resize(); new ResizeObserver(resize).observe(field);
  // Series of prints inspired by the computational methods in each project.
  function cover(canvas) {
    const random=rng(8112);
    const c=canvas.getContext('2d'),W=960,H=555;
    canvas.width=W;canvas.height=H;
    const fill=(v)=>{c.fillStyle=v;c.fillRect(0,0,W,H)};
    const normal=()=>sqrt(-2*Math.log(Math.max(.00001,random())))*cos(PI*2*random());
    const dot=(x,y,r)=>{c.beginPath();c.arc(x,y,r,0,2*PI);c.fill()};
    const line=(x,y,x2,y2)=>{c.beginPath();c.moveTo(x,y);c.lineTo(x2,y2);c.stroke()};
    const art=canvas.dataset.art;
    if(art==='outliers'){
      fill('#dce4fa');
      c.strokeStyle='#233d921d';c.lineWidth=1;
      for(let x=0;x<W;x+=60)line(x,0,x,H);
      for(let y=0;y<H;y+=60)line(0,y,W,y);
      const clouds=[[118,385,143,40,-.66],[310,305,126,58,-.23],[472,207,91,45,-.4],[466,425,165,54,.45],[772,410,114,48,-.78],[333,35,112,30,.28],[78,50,68,34,-.83]];
      for(const [x,y,sx,sy,t] of clouds){
        for(let i=0;i<1100;i++){
          const a=normal()*sx,b=normal()*sy+.0016*a*a;
          c.fillStyle=random()<.5?'#2146ff':'#1234b6';
          c.globalAlpha=.32+random()*.66;
          dot(x+a*cos(t)-b*sin(t),y+a*sin(t)+b*cos(t),.86+pow(random(),3)*3.55);
        }
      }
      c.globalAlpha=1;c.strokeStyle='#142d95aa';c.lineWidth=1.5;
      c.setLineDash([6,6]);line(730,0,730,555);line(0,135,960,135);c.setLineDash([]);
      c.beginPath();c.arc(730,135,40,0,2*PI);c.stroke();
      c.fillStyle='#183bef';dot(730,135,13);
    }else if(art==='voice'){
      fill('#070e26');c.globalCompositeOperation='lighter';
      for(let x=0;x<W;x+=1.65){
        const a=x/W,p=1.7*sin(a*7)+1.1*cos(a*15)+.45*sin(87*a);
        let fundamental=18+p*1.9+11*bell((a-.71)/.077)+2*bell((a-.23)/.09);
        const env=(.55+.45*sin(a*20-1))*(.77+.15*random()+.14*sin(a*47))+.18;
        const q=.66+.64*random();
        for(let n=1;n<34;n++){
          const y=H+8-n*fundamental,mag=q*env*(.42+.58*pow(cos(n*.55+p*.1),2))*exp(-n*.045);
          if(y< -60)break;
          c.fillStyle='rgba(15,48,230,'+.35*mag+')';
          c.fillRect(x,y-fundamental*.47,1.44,fundamental*.94);
          for(let k=0;k<16;k++){
            c.fillStyle=k<4?'rgba(142,205,255,'+.49*mag+')':'rgba(18,88,255,'+.4*mag+')';
            c.fillRect(x,y+normal()*(k<4?1.3:7),1.6,1+random()*4);
          }
        }
      }
      c.globalCompositeOperation='source-over';
      c.strokeStyle='#d8eaff55';c.lineWidth=.9;
      for(let y=55;y<H;y+=110)line(0,y,W,y);
      for(let x=48;x<W;x+=96)line(x,0,x,H);
    }else if(art==='raku'){
      fill('#1028c6');c.fillStyle='#4057e0';
      for(let x=0;x<W;x+=15)for(let y=0;y<H;y+=15)c.fillRect(x,y,2,2);
      c.save();c.translate(-80,112);c.rotate(-.09);
      for(let y=0;y<11;y++){c.strokeStyle='#b1bfff39';c.lineWidth=1.5;line(0,y*51,1200,y*51)}
      const steps=[6,6,5,4,4,4,3,5,5,4,4,2,2,2,3,3,3,4,7,7,6,6,6,5,5,4,5];
      c.lineWidth=27;c.lineCap='round';
      let start=0;
      steps.forEach((s,i)=>{
        if(s===steps[i+1])return;
        c.strokeStyle=i<14?'#f5f7ff':'#8ba6ff';
        line(48*start+14,s*51,48*i+28,s*51);start=i+1;
      });
      c.strokeStyle='#9cf5f1';c.lineWidth=5;c.beginPath();
      for(let i=0;i<=775;i++){
        const s=i/48,m=s|0,v=clamp((s-m-.84)*5.3);
        c.lineTo(i,51*(steps[m]*(1-v)+steps[m+1]*v)+8*sin(s*3.6)+6*cos(s*6.6)+12*sin(s*1.6));
      }c.stroke();c.restore();
    }else if(art==='emotion'){
      fill('#e3e4e2');
      c.translate(W*.5,H*.54);c.rotate(-.44);
      for(let j=0;j<82;j++){
        c.strokeStyle=j%9===0?'#0b0c0f':'#1e222aad';c.lineWidth=j%9===0?2.3:1.45;
        c.beginPath();
        for(let i=0;i<=540;i++){
          const t=i*2*PI/540,d=j/82;
          const r=115+360*d+43*sin(5*t+4*d)+31*cos(3*t-d*9)+18*cos(2*t);
          c.lineTo(1.1*r*cos(t),.63*r*sin(t));
        }
        c.closePath();c.stroke();
      }
    }else if(art==='harmony'){
      fill('#d2e0fa');c.translate(-98,150);c.rotate(-.195);
      c.lineWidth=1.8;
      for(let y=-120;y<690;y+=24){
        c.strokeStyle='#6982d955';line(0,y,1230,y);
      }
      for(let x=0;x<1250;x+=58){c.strokeStyle='#6982d955';line(x,-200,x,700)}
      const chords=[[53,57,60,65,41],[52,55,60,64,40],[55,59,62,67,43],[52,56,59,64,40],[52,57,60,64,45]];
      chords.forEach((notes,i)=>notes.forEach((n,j)=>{
        c.fillStyle=i===3?'#071436':'#2048f9';
        c.fillRect(42+i*232,(67-n)*24,207,21);
        c.fillStyle='#ffffff90';c.fillRect(45+i*232,(67-n)*24+3,3,15);
      }));
    }
  }
  const ob=new IntersectionObserver(items=>items.forEach(({target,isIntersecting})=>{
    if(isIntersecting){cover(target);ob.unobserve(target)}
  }),{rootMargin:'450px'});
  document.querySelectorAll('[data-art]').forEach(el=>ob.observe(el));
})();
