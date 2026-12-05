(()=>{
const buttons=[...document.querySelectorAll('[data-region]')], cards=[...document.querySelectorAll('[data-area]')];
function filter(region){
 buttons.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.region===region)));
 cards.forEach(c=>c.hidden=region!=='الكل'&&c.dataset.area!==region);
 document.querySelector('#count').textContent='الوجهات المعروضة · '+cards.filter(c=>!c.hidden).length.toLocaleString('ar-SA');
}
buttons.forEach(b=>b.onclick=()=>filter(b.dataset.region));
filter('الكل');
function select(region){
 const box=document.querySelector('#mapInfo');
 box.replaceChildren();
 const title=document.createElement('h3'); title.textContent=region;box.append(title);
 cards.filter(c=>c.dataset.area===region).forEach(c=>{
 const a=c.querySelector('.maplink').cloneNode(true);a.textContent=c.querySelector('h3').textContent+' ↗';box.append(a);
 });
 document.querySelectorAll('[data-map]').forEach(p=>p.setAttribute('aria-pressed',String(p.dataset.map===region)));
}
document.querySelectorAll('[data-map]').forEach(p=>{p.onclick=()=>select(p.dataset.map);p.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();select(p.dataset.map)}}});
select('الرياض');
})();
