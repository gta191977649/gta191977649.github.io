const samples={"triad":[79,100,86,83,65,61,58,63,50,53,55,53,43,36,32,33,26,26,24,21,24,24,21,18,18,19,18,18,21,21,19,16,13,13,14,14,15,14,11,10,10,10,10,10,9,9,9,10,11,8,8,7,8,8,8,7,5,4,3,2,86,91,94,93,86,62,67,57,66,61,44,55,42,35,39,31,31,27,35,23,31,24,25,19,18,15,17,13,17,13,15,14,14,14,14,14,15,14,16,13,14,12,11,12,11,11,8,8,9,8,8,9,8,7,7,6,3,3,2,1,60,72,72,68,71,61,58,58,61,61,51,41,36,32,37,32,30,24,22,25,26,27,22,19,21,23,23,22,19,14,11,12,12,11,12,11,11,8,9,8,8,10,10,10,9,9,9,8,7,7,7,8,7,7,7,6,4,3,2,1,85,86,85,88,84,63,58,56,53,49,42,41,37,33,27,27,29,30,31,28,27,25,27,25,25,22,18,17,16,15,15,15,16,15,14,12,14,15,16,16,12,10,10,11,11,11,10,9,9,9,10,9,8,8,7,6,5,3,2,1,62,68,69,63,80,65,69,71,54,53,45,49,45,41,40,36,32,26,28,24,21,19,21,18,17,16,15,14,12,13,13,13,11,15,14,15,13,14,13,13,12,12,12,12,13,12,11,12,10,10,8,9,7,6,7,5,3,2,2,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],"arpeggio":[65,83,73,70,55,50,50,51,41,44,46,44,36,29,27,27,22,21,19,17,20,19,18,15,15,16,15,15,17,18,16,14,11,10,11,11,12,11,9,8,8,8,8,8,8,8,7,9,9,7,7,6,6,7,6,5,4,3,3,1,73,73,78,76,68,51,58,45,54,48,37,44,33,28,30,26,25,23,28,20,25,19,20,16,16,14,14,11,14,11,13,11,12,12,11,11,12,11,13,10,11,10,9,9,9,9,7,6,7,6,6,7,6,5,5,5,3,2,1,1,49,65,62,58,59,49,49,49,51,49,41,33,32,29,31,27,25,20,18,20,22,22,18,15,17,19,19,18,15,11,9,10,10,9,10,9,9,7,7,7,7,8,8,8,7,7,7,6,6,6,6,7,6,6,5,5,3,2,2,1,67,81,100,97,87,68,61,55,53,50,46,43,32,55,53,50,48,39,40,27,32,27,23,21,21,20,15,59,56,46,35,30,28,22,20,18,17,18,15,15,55,51,45,37,32,27,26,18,13,11,10,11,7,7,6,5,4,3,2,1,54,58,58,51,65,53,54,60,43,41,37,42,38,35,32,29,26,20,23,20,17,16,17,17,14,14,13,12,10,11,10,11,9,12,11,12,11,11,10,11,10,10,10,10,11,9,9,10,8,8,7,7,6,5,6,4,3,2,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],"seventh":[71,88,84,81,62,56,56,58,45,50,51,50,40,32,30,30,24,22,22,19,22,22,20,17,17,17,17,16,19,20,18,15,12,11,13,13,14,12,10,9,9,9,9,9,8,8,8,10,10,8,7,7,7,7,7,6,4,3,3,1,81,81,85,84,78,56,65,53,59,54,37,49,39,30,35,28,29,25,31,20,27,21,22,17,17,15,15,13,16,12,15,13,13,13,13,13,14,12,14,11,13,11,10,11,10,8,8,7,8,7,7,8,7,6,6,5,3,3,2,1,55,70,67,64,62,56,56,53,55,55,45,38,35,32,34,30,28,22,22,24,24,25,20,17,19,21,20,20,17,12,10,11,11,10,11,10,9,8,8,8,8,9,9,9,9,8,8,7,7,7,7,7,7,6,6,5,3,2,2,1,78,84,89,100,97,59,62,61,61,49,46,48,45,37,36,32,34,31,31,34,27,25,24,26,24,24,19,17,17,15,14,15,15,12,12,12,13,15,15,15,11,10,9,9,9,8,10,10,9,8,8,7,7,7,8,7,5,3,2,1,59,63,64,56,74,60,63,61,48,49,40,46,40,38,36,33,28,25,25,22,18,17,19,15,16,15,14,13,11,12,12,12,10,14,12,14,13,13,12,12,11,11,11,11,12,10,10,11,9,10,8,8,7,6,6,5,3,2,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]};
(() => {
 const $=s=>document.querySelector(s), all=s=>Array.from(document.querySelectorAll(s));
 const menu=$('.menu'),nav=$('#nav');
 function setMenu(open){
   menu.setAttribute('aria-expanded',String(open));nav.classList.toggle('open',open);
 }
 menu.onclick=()=>setMenu(!nav.classList.contains('open'));
 document.addEventListener('click',e=>{if(!menu.contains(e.target))setMenu(false)});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){setMenu(false);menu.focus()}});
 const filters=all('[data-filter]');
 const work=all('#work article');
 filters.forEach(b=>b.onclick=()=>{
   filters.forEach(x=>x.setAttribute('aria-pressed',String(x===b)));
   work.forEach(x=>x.hidden=b.dataset.filter!=='all'&&b.dataset.filter!==x.dataset.kind);
   $('#filtered').textContent=work.filter(x=>!x.hidden).length+' projects shown.';
 });
 $('.copy').onclick=async()=>{
   const address=$('.email').textContent;
   const el=$('.copy-status');
   try{await navigator.clipboard.writeText(address);el.textContent='Email copied'}
   catch{
     const selection=window.getSelection(),range=document.createRange();
     range.selectNodeContents($('.email'));selection.removeAllRanges();selection.addRange(range);
     try{el.textContent=document.execCommand('copy')?'Email copied':'Select and copy the address'}catch{el.textContent='Select and copy the address'}
   }
   setTimeout(()=>el.textContent='',3000);
 };
 const audio=$('#audio');
 const takes={
   triad:['E','The E major triad introduces G sharp. Listen for how that note leads up to A.'],
   seventh:['E7','The added D turns E major into E7. Listen for an extra pull towards A minor.'],
   arpeggio:['E','The notes of E major now arrive one at a time. The harmony stays the same, but the rhythm changes.']
 };
 const duration=11.2;
 let take='triad',seekTarget=null;
 function wave(canvas,time){
   const c=canvas.getContext('2d');
   const w=canvas.width,h=canvas.height,peaks=samples[take];
   const n=canvas.closest('.mini-player')?44:112;
   c.clearRect(0,0,w,h);
   for(let i=0;i<n;i++){
     let height=0;
     for(let j=(i*peaks.length/n)|0;j<(i+1)*peaks.length/n;j++)height=Math.max(height,peaks[j]||0);
     const size=(.045+.74*Math.pow(height/100,.77))*h;
     c.fillStyle=i/n<time/duration?'#2147f8':'#62656e';
     c.fillRect(w*i/n,h*.5-size*.5,Math.max(1,w/n*.49),size);
   }
 }
 function sync(){
   const active=!audio.paused&&!audio.ended;
   const time=seekTarget??(audio.ended?0:audio.currentTime);
   all('.wave').forEach(c=>wave(c,time));
   all('[data-seek]').forEach(r=>{
     r.value=time;
     r.setAttribute('aria-valuetext',time.toFixed(1)+' seconds of 11.2 seconds');
   });
   all('.clock').forEach(c=>{c.textContent='0:'+String(Math.floor(!active&&time<.01?duration:time)).padStart(2,'0')});
   all('[data-toggle]').forEach(b=>{
     b.setAttribute('aria-label',(active?'Pause':'Play')+' harmonic study');
     b.classList.toggle('playing',active);
     b.querySelector('use').setAttribute('href',active?'#pause':'#play');
   });
   all('.chords span').forEach((el,i)=>el.classList.toggle('current',(time>0||active)&&Math.floor(time/2)===i));
 }
 function notifyError(){
   const el=$('.study-info')||$('.toast');
   el.textContent='This audio could not play. Please try again.';
   setTimeout(()=>el.textContent=el.matches('.study-info')?takes[take][1]:'',4000);
 }
 function play(){audio.play().catch(e=>{if(e.name!=='AbortError')notifyError()})}
 function initPlayer(parent){
   parent.querySelector('[data-toggle]').onclick=()=>{
     if(audio.paused||audio.ended){if(audio.ended)audio.currentTime=0;play()}else{audio.pause()}
   };
   parent.querySelector('[data-seek]').oninput=e=>{
     const value=Number(e.target.value);
     if(audio.readyState>=1)audio.currentTime=value;
     else seekTarget=value;
     sync();
   };
 }
 function updateStudy(){
   all('[data-take]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.take===take)));
   all('[data-row]').forEach(row=>row.classList.toggle('selected',row.dataset.row===take));
   $('.study-info').textContent=takes[take][1];
   $('.chords span:nth-child(4)').textContent=takes[take][0];
   sync();
 }
 function initStudy(){
   initPlayer($('.study'));
   all('[data-take]').forEach(b=>b.onclick=()=>{
     if(take===b.dataset.take)return;
     const playing=!audio.paused;
     const time=seekTarget??(audio.ended?0:audio.currentTime);
     audio.pause();
     take=b.dataset.take;
     seekTarget=time;
     audio.src=''+take+'.mp3';
     audio.load();
     if(playing)play();
     updateStudy();
   });
   $('.jump').onclick=()=>{
     if(audio.readyState>=1)audio.currentTime=5.96;
     else seekTarget=5.96;
     play();
   };
   updateStudy();
 }
 initPlayer($('.mini-player'));
 audio.addEventListener('loadedmetadata',()=>{
   if(seekTarget!==null){audio.currentTime=seekTarget;seekTarget=null}sync();
 });
 ['play','pause','ended','timeupdate','seeking'].forEach(e=>audio.addEventListener(e,sync));
 sync();
 const modal=$('#detail'),section=$('#detail-content');
 let current='',opener=null;
 const projects=new Map(all('.project').map(el=>[el.hash.slice(1),el]));
 function display(slug){
   const source=projects.get(slug);
   if(!source){
     if(modal.open)modal.close();
     return;
   }
   if(slug===current&&modal.open)return;
   current=slug;
   if(slug!=='harmony'&&!audio.paused)audio.pause();
   $('#detail-type').textContent=source.querySelector('.category').textContent;
   $('#detail-heading').textContent=source.querySelector('h3').textContent;
   section.replaceChildren($('#info-'+slug).content.cloneNode(true));
   section.querySelectorAll('a:not([download])').forEach(el=>{el.target='_blank';el.rel='noopener'});
   if(slug==='harmony')initStudy();
   if(!modal.open)modal.showModal();
   modal.scrollTop=0;
 }
 function dismiss(){
   if(history.state?.project===current){
     if(window.self===window.top)history.back();
     else {history.replaceState(null,'',history.state.previous);modal.close()}
     return;
   }
   history.replaceState(null,'',location.pathname+location.search+'#work');
   modal.close();$('#work').scrollIntoView();
 }
 function restore(){display(location.hash.slice(1))}
 function openProject(e){
   if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||e.defaultPrevented||e.button!==0)return;
   const id=e.currentTarget.hash.slice(1);
   e.preventDefault();
   opener=e.currentTarget;
   history.pushState({project:id,previous:location.href},'',e.currentTarget.hash);
   display(id);
 }
 [...projects.values(),$('.sound-title')].forEach(a=>a.onclick=openProject);
 $('.close').onclick=dismiss;
 modal.addEventListener('cancel',e=>{e.preventDefault();dismiss()});
 modal.addEventListener('click',e=>{if(e.target===modal)dismiss()});
 modal.addEventListener('close',()=>{
   if(current==='harmony')audio.pause();
   section.replaceChildren();current='';
   if(opener){opener.focus({preventScroll:true});opener=null}
 });
 window.addEventListener('popstate',restore);
 window.addEventListener('hashchange',restore);
 restore();
})();
