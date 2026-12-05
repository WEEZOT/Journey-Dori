const $=s=>document.querySelector(s);
const esc=s=>s.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const fmt=d=>new Date(d).toLocaleDateString('id-ID',{day:'numeric',month:'long',year:'numeric'});
$('#y').textContent=new Date().getFullYear();
// tema
const root=document.documentElement;
try{const t=localStorage.getItem('theme');if(t)root.dataset.theme=t}catch(e){}
$('#theme').onclick=()=>{const d=root.dataset.theme==='dark'||(!root.dataset.theme&&matchMedia('(prefers-color-scheme:dark)').matches);root.dataset.theme=d?'light':'dark';try{localStorage.setItem('theme',root.dataset.theme)}catch(e){}};
// markdown mini
function md(src){
  const inline=t=>esc(t).replace(/!\[([^\]]*)\]\(([^)]+)\)/g,'<img alt="$1" src="$2">').replace(/\[([^\]]+)\]\(([^)]+)\)/g,'<a href="$2">$1</a>').replace(/\*\*([^*]+)\*\*/g,'<b>$1</b>').replace(/\*([^*]+)\*/g,'<i>$1</i>');
  return src.trim().split(/\n{2,}/).map(b=>{
    if(/^#{1,3} /.test(b)){const n=b.match(/^#+/)[0].length+1;return `<h${n}>${inline(b.replace(/^#+ /,''))}</h${n}>`}
    if(/^> /.test(b))return `<blockquote>${inline(b.replace(/^> ?/gm,''))}</blockquote>`;
    if(/^[-*] /.test(b))return '<ul>'+b.split('\n').map(l=>`<li>${inline(l.replace(/^[-*] /,''))}</li>`).join('')+'</ul>';
    return `<p>${inline(b).replace(/\n/g,'<br>')}</p>`}).join('\n');
}
async function load(){
  const r=await fetch('posts/index.json');const posts=(await r.json()).sort((a,b)=>b.date.localeCompare(a.date));return posts}
async function home(){
  const posts=await load();let tag=null;
  const tags=[...new Set(posts.flatMap(p=>p.tags||[]))];
  const draw=()=>{
    $('#filters').innerHTML=['Semua',...tags].map(t=>`<button class="chip ${(t==='Semua'&&!tag)||t===tag?'on':''}" data-t="${t}">${esc(t)}</button>`).join('');
    $('#timeline').innerHTML=posts.filter(p=>!tag||(p.tags||[]).includes(tag)).map(p=>`<li><a class="card" href="post.html?p=${encodeURIComponent(p.slug)}"><span class="meta">${fmt(p.date)}${p.tags?' · '+p.tags.map(esc).join(', '):''}</span><h2>${esc(p.title)}</h2><p>${esc(p.summary||'')}</p></a></li>`).join('');
    document.querySelectorAll('.chip').forEach(c=>c.onclick=()=>{tag=c.dataset.t==='Semua'?null:c.dataset.t;draw()})};
  draw();
}
async function postPage(){
  const slug=new URLSearchParams(location.search).get('p');
  const posts=await load();const p=posts.find(x=>x.slug===slug);
  if(!p){$('#post').innerHTML='<h1>Cerita tidak ditemukan</h1>';return}
  const text=await (await fetch(`posts/${encodeURIComponent(p.slug)}.md`)).text();
  document.title=p.title+' · Journey Dori';
  $('#post').innerHTML=`<p class="meta">${fmt(p.date)}</p><h1>${esc(p.title)}</h1>${md(text)}`;
}
(async()=>{try{$('#timeline')?await home():await postPage()}catch(e){const t=$('#timeline')||$('#post');t.innerHTML='<p>Gagal memuat. Jalankan lewat server lokal (mis. <code>python3 -m http.server</code>), bukan membuka file langsung.</p>'}})();
