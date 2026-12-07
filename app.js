async function loadBirthdayContent(){
 let data;
 try{const r=await fetch('content.json',{cache:'no-store'});if(!r.ok)throw Error();data=await r.json();}
 catch(e){document.getElementById('main-subtitle').textContent='Please upload content.json beside index.html.';return;}
 const txt=(id,v)=>{const e=document.getElementById(id);if(e&&v!==undefined)e.textContent=v;};
 const img=(id,src)=>{const e=document.getElementById(id);if(e&&src){e.src=src;e.onerror=()=>e.style.visibility='hidden';}};
 txt('main-title',data.title);txt('main-subtitle',data.subtitle);img('hero-image',data.heroImage);
 txt('thought-heading',data.thoughts?.heading);txt('thought-text',data.thoughts?.text);
 img('thought-top',data.thoughts?.imageTopRight);img('thought-bottom',data.thoughts?.imageBottomLeft);
 txt('video-caption',data.video?.caption);
 const v=document.getElementById('birthday-video'),ph=document.getElementById('video-placeholder');
 if(data.video?.src){v.src=data.video.src;v.addEventListener('loadeddata',()=>ph.style.display='none',{once:true});}
 (data.points||[]).forEach(t=>{const d=document.createElement('div');d.className='point';d.textContent=t;document.getElementById('points-list').appendChild(d);});
 txt('thanks-heading',data.thankYou?.heading);txt('thanks-text',data.thankYou?.text);
 document.querySelectorAll('button.next').forEach(b=>{if(b.id!=='restart')b.textContent=data.nextButtonText||'Next →';});
 document.getElementById('restart').textContent=data.lastButtonText||'Start again ↻';
 const a=document.getElementById('bgm');if(data.backgroundMusic){a.src=data.backgroundMusic;a.load();tryPlay();}
}
let current=0,started=false;const pages=[...document.querySelectorAll('.page')],audio=document.getElementById('bgm');
function show(n){current=(n+pages.length)%pages.length;pages.forEach((p,i)=>p.classList.toggle('active',i===current));document.getElementById('page-count').textContent=(current+1)+' / 5';window.scrollTo(0,0);}
function tryPlay(){audio.volume=.65;const p=audio.play();if(p?.then)p.then(()=>started=true).catch(()=>{});}
function startMusic(){if(!started)tryPlay();}
document.querySelectorAll('button.next').forEach(b=>b.addEventListener('click',()=>{show(b.id==='restart'?0:current+1);startMusic();}));
['pointerdown','touchstart','keydown'].forEach(e=>document.addEventListener(e,startMusic,{once:true,passive:true}));
loadBirthdayContent();
