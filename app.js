const MEDIA={
  parse(u){u=String(u||'').trim();let m;if(/instagram\.com\/share\//i.test(u))return null;
    if(m=u.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:.*&)?v=|shorts\/|embed\/|live\/))([\w-]{11})/))return{type:'youtube',id:m[1]};
    if(m=u.match(/instagram\.com\/(?:[\w.]+\/)?(reel|reels|p|tv)\/([\w-]+)/))return{type:'instagram',id:(m[1]==='p'?'p':'reel')+'/'+m[2]};
    if(m=u.match(/\/d\/([\w-]+)|drive\.google\.com\/.*[?&]id=([\w-]+)/))return{type:'drive',id:m[1]||m[2]};
    return null},
  thumb:v=>v.type==='youtube'?`https://img.youtube.com/vi/${v.id}/hqdefault.jpg`:v.type==='drive'?`https://drive.google.com/thumbnail?id=${v.id}&sz=w1000`:'',
  embed:v=>v.type==='youtube'?`https://www.youtube.com/embed/${v.id}?rel=0`:v.type==='instagram'?`https://www.instagram.com/${v.id}/embed/`:`https://drive.google.com/file/d/${v.id}/preview`,
  open:v=>v.type==='youtube'?`https://www.youtube.com/watch?v=${v.id}`:v.type==='instagram'?`https://www.instagram.com/${v.id}/`:`https://drive.google.com/file/d/${v.id}/view`,
  label:v=>({youtube:'YouTube',instagram:'Instagram',drive:'Drive'}[v.type]),
  norm:v=>({...v,type:v.type||'drive',id:v.id||v.driveId})
};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
async function loadVideos(base=''){try{const r=await fetch(base+'videos.json?t='+Date.now());return r.ok?(await r.json()).map(MEDIA.norm):[]}catch(e){return[]}}
function card(v,i){
  const t=MEDIA.thumb(v);
  return `<button class="card glass tilt" data-i="${i}" aria-label="Play ${esc(v.title)}">
  <div class="thumb">${t?`<img src="${t}" alt="" loading="lazy" referrerpolicy="no-referrer" onerror="this.remove()">`:''}<span class="tag glass">${MEDIA.label(v)}</span><span class="play glass"></span></div>
  <div class="meta"><h3>${esc(v.title)}</h3>${v.category?`<small>${esc(v.category)}</small>`:''}</div></button>`;
}
function mount(el,list){
  if(!list.length){el.innerHTML='<div class="empty glass">No videos here yet. Check back soon.</div>';return}
  el.innerHTML=list.map(card).join('');
  el.querySelectorAll('.card').forEach(b=>b.onclick=()=>openModal(list[b.dataset.i]));
}
let modal;
function openModal(v){
  if(!modal){
    modal=document.createElement('div');modal.className='modal';
    modal.innerHTML='<div class="box glass" role="dialog" aria-modal="true"><iframe allow="autoplay; fullscreen; encrypted-media" allowfullscreen title="Video player"></iframe><div class="bar"><strong></strong><span><a class="glass" target="_blank" rel="noopener"></a> <button class="glass">Close</button></span></div></div>';
    document.body.append(modal);
    modal.onclick=e=>{if(e.target===modal||e.target.tagName==='BUTTON')closeModal()};
    addEventListener('keydown',e=>e.key==='Escape'&&closeModal());
  }
  modal.querySelector('.box').classList.toggle('vert',v.type==='instagram');
  modal.querySelector('iframe').src=MEDIA.embed(v);
  modal.querySelector('strong').textContent=v.title;
  const a=modal.querySelector('a');a.href=MEDIA.open(v);a.textContent='Open on '+MEDIA.label(v);
  requestAnimationFrame(()=>modal.classList.add('open'));
}
function closeModal(){if(!modal)return;modal.classList.remove('open');setTimeout(()=>modal.querySelector('iframe').src='about:blank',450)}
/* liquid lens cursor */
(function(){
  const l=document.querySelector('.lens');if(l&&/\/admin/.test(location.pathname)){l.remove();return}if(!l||matchMedia('(hover:none)').matches)return;
  let x=innerWidth/2,y=innerHeight/2,cx=x,cy=y;
  addEventListener('pointermove',e=>{x=e.clientX;y=e.clientY;l.classList.toggle('big',!!e.target.closest('a,button,.card'))});
  (function loop(){cx+=(x-cx)*.14;cy+=(y-cy)*.14;l.style.transform=`translate(${cx}px,${cy}px)`;requestAnimationFrame(loop)})();
})();

/* 3D tilt */
(function(){let cur;addEventListener('pointermove',e=>{const t=e.target.closest&&e.target.closest('.tilt');if(cur&&cur!==t)cur.style.transform='';cur=t;if(!t||e.pointerType==='touch')return;const b=t.getBoundingClientRect(),x=(e.clientX-b.left)/b.width,y=(e.clientY-b.top)/b.height;t.style.transform=`perspective(900px) rotateX(${(.5-y)*12}deg) rotateY(${(x-.5)*14}deg) scale(1.03)`;t.style.setProperty('--mx',x*100+'%');t.style.setProperty('--my',y*100+'%')})})();
/* scroll word reveal */
(function(){const el=document.querySelector('.reveal');if(!el)return;el.innerHTML=el.textContent.trim().split(/\s+/).map(w=>`<span>${w}</span>`).join(' ');const s=[...el.children];
function f(){const r=el.getBoundingClientRect(),p=Math.min(1,Math.max(0,(innerHeight*.85-r.top)/(r.height+innerHeight*.3)));s.forEach((n,i)=>n.style.opacity=.18+.82*Math.min(1,Math.max(0,p*s.length*1.15-i)))}
addEventListener('scroll',f,{passive:true});f()})();
/* hero text 3D parallax */
(function(){const h=document.querySelector('.hero');if(!h||matchMedia('(hover:none)').matches)return;
addEventListener('pointermove',e=>{h.style.setProperty('--ry',((e.clientX/innerWidth-.5)*9).toFixed(2)+'deg');h.style.setProperty('--rx',((.5-e.clientY/innerHeight)*7).toFixed(2)+'deg')})})();
/* magnetic buttons */
(function(){if(matchMedia('(hover:none)').matches)return;const els=[...document.querySelectorAll('.btn,.social a,nav .call')];els.forEach(e=>e.classList.add('mag'));
addEventListener('pointermove',ev=>{els.forEach(el=>{const b=el.getBoundingClientRect(),dx=ev.clientX-(b.left+b.width/2),dy=ev.clientY-(b.top+b.height/2);
if(Math.hypot(dx,dy)<b.width/2+50)el.style.transform=`translate(${dx*.28}px,${dy*.28}px) scale(1.08)`;else if(el.style.transform)el.style.transform=''})})})();
