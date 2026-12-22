const $ = s => document.querySelector(s), app = $("#app");
const esc = s => String(s).replace(/[&<>"]/g, c => `&#${c.charCodeAt(0)};`);
const TYPES = {yearly:"Yearlies", topical:"Topicals", worksheet:"Worksheets", notes:"Notes"};
let files = [], board = "O Level", type = "yearly", ticks = [], failed = false;

function csv(text){
  const rows=[[""]]; let q=false;
  for(let i=0;i<text.length;i++){const c=text[i], r=rows.at(-1);
    if(q){ if(c=='"'){ if(text[i+1]=='"'){r[r.length-1]+='"';i++} else q=false } else r[r.length-1]+=c }
    else if(c=='"') q=true; else if(c==",") r.push(""); else if(c=="\n") rows.push([""]); else if(c!="\r") r[r.length-1]+=c }
  const head=rows.shift().map(h=>h.trim().toLowerCase());
  return rows.map(r=>Object.fromEntries(head.map((h,i)=>[h,(r[i]||"").trim()])));
}
const list = b => BOARDS[b].map(s=>{const [name,code,p]=s.split("|");
  return {name,code,papers:p.split(";").map(x=>x.split(":"))}}).sort((a,b)=>a.name.localeCompare(b.name));
const mins = m => m<60 ? m+" min" : Math.floor(m/60)+" h"+(m%60?" "+m%60+" min":"");
const clock = s => [s/3600,s/60%60,s%60].map(n=>String(Math.floor(n)).padStart(2,"0")).join(":");

function nav(){
  $("#boards").innerHTML = Object.keys(BOARDS).map(b=>`<button data-board="${b}" aria-pressed="${b==board}">${b}</button>`).join("")
    + SOON.map(b=>`<button disabled>${b}: Coming soon</button>`).join("");
}
function home(){
  app.innerHTML = `<h1>Revise smarter with LogicEd™</h1>
  <p>Past papers, topical questions, worksheets and notes for O Level, IGCSE and A Level students, in one place. Pick your subject, practise, then time yourself like it’s the real exam.</p>
  <h2>${board} subjects</h2><input id="find" type="search" placeholder="Search by subject or code" aria-label="Search subjects">
  <div class="grid">${list(board).map(s=>`<a class="card" href="#${s.code}"><b>${s.name}</b><br>${s.code}</a>`).join("")}</div>
  <h2>How it works</h2><div class="grid"><div class="card"><b>Learn</b><br>Read the notes for a topic.</div><div class="card"><b>Practise</b><br>Work through topicals and worksheets.</div><div class="card"><b>Test</b><br>Sit a yearly paper against the timer.</div></div>`;
  $("#find").oninput = e => document.querySelectorAll("a.card").forEach(c=>c.hidden=!c.textContent.toLowerCase().includes(e.target.value.toLowerCase()));
}
function subject(s){
  const mine = files.filter(f=>f.code.padStart(4,"0")==s.code && f.type.toLowerCase()==type);
  app.innerHTML = `<p><a href="#">Back to all subjects</a></p><h1>${s.name} ${s.code}</h1>
  <div class="intro"><p>Cambridge ${board} ${s.name}. Which papers you sit depends on your entry option.</p>
  <ul>${s.papers.map(([n,m])=>`<li>Paper ${n}: ${mins(+m)}</li>`).join("")}</ul></div>
  <div class="row">${Object.entries(TYPES).map(([k,v])=>`<button data-type="${k}" aria-pressed="${k==type}">${v}</button>`).join("")}</div>
  <div class="grid">${mine.map(f=>{
    const p = s.papers.find(([n])=>n[0]==f.paper[0]);
    return `<div class="card"><b>${esc(f.title)}</b><p>${/^https:\/\//.test(f.link)?`<a class="btn" target="_blank" rel="noopener" href="${esc(f.link)}">Open file</a>`:"Link coming soon"}</p>
    ${type=="yearly"&&p?`<div class="time">${clock(p[1]*60)}</div><div class="row" data-secs="${p[1]*60}"><button data-go>Start timer</button><button data-reset>Reset</button></div>`:""}</div>`
  }).join("") || `<p>${failed?"Files could not load. Refresh to try again.":`No ${TYPES[type].toLowerCase()} uploaded yet. Check back soon.`}</p>`}</div>`;
}
function render(){
  ticks.forEach(clearInterval); ticks=[];
  const code = location.hash.slice(1);
  const found = Object.keys(BOARDS).find(b=>list(b).some(s=>s.code==code));
  if(found) board=found;
  nav(); found ? subject(list(found).find(s=>s.code==code)) : home();
}
document.addEventListener("click", e=>{
  const t=e.target, d=t.dataset;
  if(d.board){board=d.board; location.hash ? location.hash="" : render()}
  if(d.type){type=d.type; render()}
  if("go" in d || "reset" in d){
    const row=t.parentElement, out=row.previousElementSibling, go=row.querySelector("[data-go]");
    clearInterval(row.timer);
    if("reset" in d){row.left=+row.dataset.secs; row.running=false; go.textContent="Start timer"}
    else if(row.running){row.running=false; go.textContent="Resume"}
    else {
      const end=Date.now()+(row.left||+row.dataset.secs)*1000; row.running=true; go.textContent="Pause";
      row.timer=setInterval(()=>{row.left=Math.max(0,Math.ceil((end-Date.now())/1000)); out.textContent=clock(row.left);
        if(!row.left){clearInterval(row.timer); row.running=false; out.textContent="Time’s up"; go.textContent="Start again"}},250);
      ticks.push(row.timer); return;
    }
    out.textContent=clock(row.left||+row.dataset.secs);
  }
});
addEventListener("hashchange", render); render();
if(SHEET_CSV) fetch(SHEET_CSV).then(r=>{if(!r.ok) throw 0; return r.text()})
  .then(t=>{files=csv(t).filter(f=>f.code&&f.type); render()}).catch(()=>{failed=true; render()});
