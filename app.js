const DRIVE={
  id(u){u=String(u||'').trim();const m=u.match(/\/d\/([\w-]+)|[?&]id=([\w-]+)/);return m?(m[1]||m[2]):/^[\w-]{20,}$/.test(u)?u:null},
  thumb:id=>`https://drive.google.com/thumbnail?id=${id}&sz=w1000`,
  preview:id=>`https://drive.google.com/file/d/${id}/preview`,
  open:id=>`https://drive.google.com/file/d/${id}/view`
};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
async function loadVideos(base=''){try{const r=await fetch(base+'videos.json?t='+Date.now());return r.ok?await r.json():[]}catch(e){return[]}}
function card(v,i){
  return `<button class="card glass" data-i="${i}" aria-label="Play ${esc(v.title)}">
  <div class="thumb"><img src="${DRIVE.thumb(v.driveId)}" alt="" loading="lazy" referrerpolicy="no-referrer" onerror="this.remove()"><span class="play glass"></span></div>
  <div class="meta"><h3>${esc(v.title)}</h3>${v.category?`<small>${esc(v.category)}</small>`:''}</div></button>`;
}
function mount(el,list){
  if(!list.length){el.innerHTML='<div class="empty glass">No videos yet. Add some from the admin page.</div>';return}
  el.innerHTML=list.map(card).join('');
  el.querySelectorAll('.card').forEach(b=>b.onclick=()=>openModal(list[b.dataset.i]));
}
let modal;
function openModal(v){
  if(!modal){
    modal=document.createElement('div');modal.className='modal';
    modal.innerHTML='<div class="box glass" role="dialog" aria-modal="true"><iframe allow="autoplay; fullscreen" allowfullscreen title="Video player"></iframe><div class="bar"><strong></strong><span><a class="glass" target="_blank" rel="noopener">Open in Drive</a> <button class="glass">Close</button></span></div></div>';
    document.body.append(modal);
    modal.onclick=e=>{if(e.target===modal||e.target.tagName==='BUTTON')closeModal()};
    addEventListener('keydown',e=>e.key==='Escape'&&closeModal());
  }
  modal.querySelector('iframe').src=DRIVE.preview(v.driveId);
  modal.querySelector('strong').textContent=v.title;
  modal.querySelector('a').href=DRIVE.open(v.driveId);
  requestAnimationFrame(()=>modal.classList.add('open'));
}
function closeModal(){if(!modal)return;modal.classList.remove('open');setTimeout(()=>modal.querySelector('iframe').src='about:blank',450)}
/* liquid lens cursor */
(function(){
  const l=document.querySelector('.lens');if(!l||matchMedia('(hover:none)').matches)return;
  let x=innerWidth/2,y=innerHeight/2,cx=x,cy=y;
  addEventListener('pointermove',e=>{x=e.clientX;y=e.clientY;l.classList.toggle('big',!!e.target.closest('a,button,.card'))});
  (function loop(){cx+=(x-cx)*.14;cy+=(y-cy)*.14;l.style.transform=`translate(${cx}px,${cy}px)`;requestAnimationFrame(loop)})();
})();
