import { rulers } from './data.js';

const root = document.getElementById('app');
let activeFilter = 'Все';
let query = '';

function renderHome(){
 const found = rulers.filter(r=>{
  const text = (r.name+' '+r.nickname+' '+r.events.map(e=>e.title+' '+e.description).join(' ')).toLowerCase();
  return (activeFilter==='Все'||r.type===activeFilter) && text.includes(query.toLowerCase());
 });
 root.innerHTML = `
 <section class="hero">
  <div class="hero-label">ИСТОРИЯ В ЛИЦАХ И СОБЫТИЯХ</div>
  <h1>Сквозь века.<br><span>История России.</span></h1>
  <p>Путь великих правителей, судьбоносных решений и событий, изменивших страну.</p>
  <div class="hero-line"></div>
  <div class="hero-bottom">ОТ ДРЕВНЕЙ РУСИ ДО НАШИХ ДНЕЙ</div>
 </section>
 <section class="search-wrap"><span>⌕</span><input id="search" placeholder="Найти правителя или событие..." value="${escapeHtml(query)}"></section>
 <div class="section-heading"><div><div class="eyebrow">ИСТОРИЧЕСКАЯ ГАЛЕРЕЯ</div><h2>Правители России</h2></div><span class="count">${found.length} персон</span></div>
 <div class="filters">
 ${['Все','Князья','Цари','Императоры'].map(f=>`<button class="filter ${activeFilter===f?'active':''}" data-filter="${f}">${f}</button>`).join('')}
 </div>
 <div class="rulers">
 ${found.map(r=>`
 <article class="ruler" data-id="${r.id}">
  <div class="portrait"><span class="period">${r.reign}</span><span class="initial">${r.initial}</span></div>
  <div class="ruler-info"><h3>${r.name}</h3><p>${r.nickname}</p><div class="more">СМОТРЕТЬ СОБЫТИЯ →</div></div>
 </article>`).join('')}
 ${found.length?'':'<div class="empty">Ничего не найдено. Попробуй другой запрос.</div>'}
 </div>
 <div class="footer">СОХРАНЯЯ ПАМЯТЬ ПОКОЛЕНИЙ <span>✦</span></div>`;

 root.querySelector('#search').addEventListener('input',e=>{query=e.target.value;const pos=e.target.selectionStart;renderHome();const input=root.querySelector('#search');input.focus();input.setSelectionRange(pos,pos)});
 root.querySelectorAll('.filter').forEach(b=>b.addEventListener('click',()=>{activeFilter=b.dataset.filter;renderHome()}));
 root.querySelectorAll('.ruler').forEach(c=>c.addEventListener('click',()=>renderDetail(c.dataset.id)));
}

function renderDetail(id){
 const r=rulers.find(x=>x.id===id);
 if(!r)return;
 root.innerHTML=`
 <section class="detail">
 <button class="back" id="back">← Назад к правителям</button>
 <div class="detail-hero">
  <div class="eyebrow">${r.type.toUpperCase()}</div>
  <div class="initial">${r.initial}</div>
  <h1>${r.name}</h1>
  <p>${r.nickname} · ${r.years}</p>
  <p>Период правления: ${r.reign}</p>
 </div>
 <p class="detail-description">${r.description}</p>
 <div class="eyebrow">ПУТЬ ЧЕРЕЗ ИСТОРИЮ</div>
 <h2 class="timeline-title">Все события</h2>
 <div class="timeline">
 ${r.events.map(e=>`
 <article class="event">
  <div class="event-date">${e.date}</div>
  <h3>${e.title}</h3>
  <p>${e.description}</p>
  <span class="event-tag">${e.tag}</span>
 </article>`).join('')}
 </div>
 <div class="footer">КОНЕЦ ХРОНОЛОГИИ <span>✦</span></div>
 </section>`;
 document.getElementById('back').addEventListener('click',renderHome);
 window.scrollTo({top:0,behavior:'smooth'});
}

function escapeHtml(s){
 return s.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
}
renderHome();
