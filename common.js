 d.innerHTML=`<div class="tape"></div><img loading="lazy" src="${esc(e.image)}" alt="${esc(e.title||'memory')}"><div class="date">${esc(fmtDate(e.date))}</div>${e.title?`<h3>${esc(e.title)}</h3>`:''}<p>${esc(e.text||'')}</p>${/^https:\/\//.test(e.clip||'')?`<a class="clip" href="${esc(e.clip)}" target="_blank" rel="noopener">▶ Watch clip</a>`:''}`;const COLS=['#e4572e','#f3a712','#29335c','#669bbc','#a8c686','#9146ff','#db3a34','#2a9d8f'];
function rainbow(t){return [...t].map((ch,i)=>ch===' '?'<span>&nbsp;</span>':`<span style="color:${COLS[i%COLS.length]};transform:rotate(${(i%3-1)*5}deg) translateY(${(i%2)*4}px)">${esc(ch)}</span>`).join('')}
function esc(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function fmtDate(d){try{return new Date(d+'T12:00:00').toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric'})}catch(e){return d}}
function cover(){document.getElementById('t1').innerHTML=rainbow("texhnoper's");document.getElementById('t2').innerHTML=rainbow('Adventure Log')}
function card(e,i,onDel){
 const rot=((i*37)%7-3)*1.2;
 const d=document.createElement('div');d.className='mem';d.style.transform=`rotate(${rot}deg)`;
 d.innerHTML=`<div class="tape"></div><img loading="lazy" src="${esc(e.image)}" alt="${esc(e.title||'memory')}"><div class="date">${esc(fmtDate(e.date))}</div>${e.title?`<h3>${esc(e.title)}</h3>`:''}<p>${esc(e.text||'')}</p>`;
 d.querySelector('img').onclick=()=>{const z=document.getElementById('zoom');z.querySelector('img').src=e.image;z.style.display='flex'};
 if(onDel){const b=document.createElement('button');b.className='del';b.textContent='Delete';b.onclick=()=>onDel(e);d.appendChild(b)}
 return d}
function render(list,onDel){const g=document.getElementById('grid');g.innerHTML='';
 const s=[...list].sort((a,b)=>(b.date||'').localeCompare(a.date||'')||(b.id||0)-(a.id||0));
 if(!s.length){g.innerHTML='<div class="empty">No memories yet... the adventure is just beginning 🧭</div>';return}
 s.forEach((e,i)=>g.appendChild(card(e,i,onDel)))}
