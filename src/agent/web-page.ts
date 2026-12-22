export const WEB_PAGE = String.raw`<!doctype html>
<html lang="en"><head><meta charset="utf-8"><title>Enterprise Knowledge Agent: Chart Review &amp; Archives</title>
<meta name="viewport" content="width=device-width,initial-scale=1">
<style>
:root{--bg:#f4f6fb;--card:#fff;--ink:#172033;--mute:#6b7488;--line:#e3e7f0;--brand:#0f766e;--bad:#b42318;--badbg:#fdeceb;--ok:#15803d}
@media(prefers-color-scheme:dark){:root{--bg:#0e1320;--card:#171e30;--ink:#e8ecf6;--mute:#93a0ba;--line:#273049;--brand:#2dd4bf;--bad:#f87171;--badbg:#3a1614;--ok:#4ade80}}
*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--ink);font:15px/1.5 system-ui,sans-serif}
header{background:var(--brand);color:#fff;padding:12px 24px;display:flex;gap:12px;align-items:center;flex-wrap:wrap}header h1{margin:0;font-size:19px}
#mode{margin-left:auto;font-size:12px;padding:3px 10px;border-radius:99px;background:rgba(255,255,255,.2)}
main{max-width:1000px;margin:0 auto;padding:16px;display:grid;grid-template-columns:300px 1fr;gap:16px}
@media(max-width:800px){main{display:block}}
.card{background:var(--card);border:1px solid var(--line);border-radius:12px;padding:14px;margin-bottom:14px}
h2{margin:0 0 10px;font-size:12px;letter-spacing:.08em;text-transform:uppercase;color:var(--mute)}
select,textarea,button{font:inherit;width:100%;padding:8px;border-radius:8px;border:1px solid var(--line);background:var(--bg);color:var(--ink)}
button{background:var(--brand);color:#fff;border:0;cursor:pointer;margin-top:8px}button.sec{background:var(--bg);color:var(--ink);border:1px solid var(--line)}
label{font-size:13px;color:var(--mute);display:block;margin:8px 0 3px}
.doc{font-size:13px;padding:5px 0;border-bottom:1px solid var(--line);display:flex;justify-content:space-between;gap:8px}.doc a{color:var(--brand);cursor:pointer}
.tag{font-size:11px;padding:1px 7px;border-radius:99px;border:1px solid var(--line);color:var(--mute);white-space:nowrap}
.ans{white-space:pre-wrap}.abs{background:var(--badbg);border-left:4px solid var(--bad);padding:10px 12px;border-radius:6px}.abs.warn{background:#fef6e0;border-color:#d4a017;color:#3b2f06}.abs.warn .mut{color:#6b5a1e}@media(prefers-color-scheme:dark){.abs.warn{background:#33290d;color:#f3e3b0}.abs.warn .mut{color:#d9c58a}}.abt{font-weight:650;margin-bottom:3px}
.cite{font-size:13px;border-left:3px solid var(--brand);padding:2px 10px;margin:8px 0;color:var(--mute)}.cite b{color:var(--ink)}
.src{border:1px solid var(--line);border-radius:8px;padding:8px 10px;margin:8px 0}.mut{font-size:12px;color:var(--mute)}.pas{font-size:13px;background:var(--bg);border-radius:6px;padding:8px;margin:6px 0;white-space:pre-wrap}details summary{cursor:pointer;font-size:13px;margin-top:5px}mark{background:#fde68a;color:#172033;border-radius:3px}
.chips button{width:auto;display:inline-block;margin:3px 4px 0 0;font-size:12.5px;padding:4px 9px}
</style></head><body>
<header><div><h1>Enterprise Knowledge Agent</h1><div id="sub" style="font-size:13px;opacity:.9"></div></div><span id="mode"></span></header>
<main>
<div>
 <div class="card"><h2>Context</h2>
  <label>Knowledge base</label><select id="dom"><option value="hss">HSS: Tristate Chronic Care</option><option value="ess">ESS: World Archives</option></select>
  <label>Signed in as</label><select id="usr"></select></div>
 <div class="card"><h2 id="acch">Patients you can access</h2><div id="acc"></div></div>
 <div class="card" id="mxc" style="display:none"><h2>Access matrix (auditor view)</h2><div id="mx"></div></div>
 <div class="card"><h2>Documents you can read</h2><div id="docs"></div></div>
</div>
<div>
 <div class="card"><h2>Ask</h2><textarea id="q" rows="3" placeholder="Ask a question about the documents"></textarea>
  <div id="scope" class="mut" style="margin-top:6px"></div><button id="go">Ask</button><div class="chips" id="chips"></div></div>
 <div class="card" id="hist" style="display:none"></div>
 <div class="card" id="out" style="display:none"></div>
</div></main>
<script>
const $=id=>document.getElementById(id);let sid=null,users=[],status={};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const hdr=()=>({'content-type':'application/json','x-user-id':$('usr').value});
async function init(){status=await (await fetch('status')).json();$('mode').textContent='engine: '+status.mode;users=await (await fetch('users')).json();
 $('usr').innerHTML=users.map(u=>'<option value="'+u.id+'">'+esc(u.name)+' ['+u.role+']</option>').join('');refresh();}
async function loadAccess(){const a=await (await fetch('access',{headers:hdr()})).json(),hss=$('dom').value==='hss';
 $('acch').textContent=hss?'Patients you can access':'Projects you can access';
 const L=hss?a.patients:a.projects;
 $('acc').innerHTML=L.length?L.map(x=>'<div class="doc"><span><b>'+esc(x.name)+'</b> <span class="mut">'+esc(x.id)+'</span><br><span class="mut">'+esc(x.condition||x.description)+'</span></span><span style="text-align:right"><span class="tag">'+x.readableDocuments+' docs</span>'+(hss?'<br><a class="hv" data-pid="'+x.id+'" style="font-size:12px;color:var(--brand);cursor:pointer">View history</a>':'')+'</span></div>').join(''):'<i>None. '+(hss?'This user is not on any patient care team.':'This user is not on any project.')+'</i>';
 document.querySelectorAll('a.hv').forEach(e=>e.onclick=()=>history_(e.dataset.pid));
 const m=a.matrix;$('mxc').style.display=m?'block':'none';
 if(m){const R=hss?m.patients:m.projects,k=hss?'careTeam':'members';
  $('mx').innerHTML=R.map(x=>'<div class="doc" style="display:block"><b>'+esc(x.name)+'</b> <span class="mut">'+esc(x.id)+'</span><br><span class="mut">'+(hss?'Care team':'Members')+':</span> '+(x[k].map(u=>esc(u.name)).join(', ')||'<i>none</i>')+'<br><span class="mut">Also via role:</span> '+x.alsoCanRead.map(u=>esc(u.name)).join(', ')+'</div>').join('');}}
const SUB={hss:'Tristate Chronic Care chart review: cited, access-controlled answers from patient records',ess:'World Archives: cited, access-controlled answers from archive and project records'};
let scope=null;
function setScope(p){scope=p;$('scope').innerHTML=p?'Scoped to patient <b>'+esc(p.name)+'</b> ('+p.id+') <a id="clr" style="color:var(--brand);cursor:pointer">clear</a>':'';if(p)$('clr').onclick=()=>setScope(null);}
function spark(pts){if(pts.length<2)return '';const v=pts.map(p=>p.value),lo=Math.min(...v),hi=Math.max(...v),w=110,h=28;
 const xy=pts.map((p,i)=>[(i*(w-6)/(pts.length-1))+3,h-3-((p.value-lo)/((hi-lo)||1))*(h-6)]);
 return '<svg width="'+w+'" height="'+h+'" style="vertical-align:middle"><polyline fill="none" stroke="currentColor" stroke-width="1.6" points="'+xy.map(a=>a.join(',')).join(' ')+'"/>'+xy.map(a=>'<circle cx="'+a[0]+'" cy="'+a[1]+'" r="2.2" fill="currentColor"/>').join('')+'</svg>';}
async function history_(pid){const h=$('hist');h.style.display='block';h.innerHTML='Loading...';
 const r=await fetch('patients/'+pid+'/history',{headers:hdr()}),j=await r.json().catch(()=>({}));
 if(!r.ok){h.innerHTML='<div class="abs"><div class="abt">\u{1F512} Access restricted</div>'+esc(j.message||'Not available')+'</div>';return;}
 let t='<div style="display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap"><div><h2 style="margin:0">Patient history</h2><b style="font-size:17px">'+esc(j.patient.name)+'</b> <span class="mut">'+j.patient.id+' &middot; '+esc(j.patient.condition)+' &middot; '+j.documents+' document(s) you can read</span></div><div style="width:auto"><button id="sc" style="width:auto;margin:0 6px 0 0">Ask about this patient</button><button class="sec" id="cl" style="width:auto;margin:0">Close</button></div></div>';
 const names=Object.keys(j.series);
 if(names.length){t+='<h2 style="margin-top:14px">Trends</h2>';names.forEach(n=>{const s=j.series[n],f=s.points[0],l=s.points[s.points.length-1],d=l.value-f.value,ar=s.points.length<2?'':(d>0?'\u2191':d<0?'\u2193':'\u2192');
  t+='<div class="doc" style="display:block"><b>'+esc(n)+'</b> <span class="mut">'+esc(s.unit)+'</span> <span style="float:right">'+spark(s.points)+' <b>'+l.value+'</b> '+ar+(s.points.length>1?' <span class="mut">('+(d>0?'+':'')+(Math.round(d*100)/100)+' since '+f.date+')</span>':'')+'</span><div class="mut">'+s.points.map(p=>p.date+': '+p.value).join(' &nbsp;&middot;&nbsp; ')+'</div></div>';});}
 t+='<h2 style="margin-top:14px">Timeline (newest first)</h2>'+j.timeline.map(x=>'<details><summary><b>'+x.date+'</b> <span class="tag">'+esc(x.kind)+'</span> '+esc(x.title)+'</summary><div class="pas">'+esc(x.text)+'<div class="mut">'+x.docId+' &middot; '+x.classification+'</div></div></details>').join('');
 h.innerHTML=t;$('cl').onclick=()=>{h.style.display='none'};$('sc').onclick=()=>{setScope(j.patient);$('q').focus();};}
async function refresh(){setScope(null);$('hist').style.display='none';$('sub').textContent=SUB[$('dom').value];sid=null;$('out').style.display='none';
 await loadAccess();
 const d=await (await fetch('documents?domain='+$('dom').value,{headers:hdr()})).json();
 $('docs').innerHTML=d.length?d.map(x=>'<div class="doc"><span>'+esc(x.title)+'</span><span><span class="tag">'+x.classification+'</span> <a data-id="'+x.id+'">summarise</a></span></div>').join(''):'<i>None. This role has no access here.</i>';
 document.querySelectorAll('.doc a').forEach(a=>a.onclick=()=>summ(a.dataset.id));
 $('chips').innerHTML=status.domains[$('dom').value].sampleQuestions.map(s=>'<button class="sec">'+esc(s)+'</button>').join('');
 document.querySelectorAll('.chips button').forEach(b=>b.onclick=()=>{$('q').value=b.textContent;ask();});}
function show(r){const o=$('out');o.style.display='block';sid=r.sessionId;
 const M={no_evidence:['\u{1F50D}','Information not available','warn','Nothing in the documents you can access answers this, so the agent will not guess. Try rephrasing, name the patient or project, or check with the record owner if you expect it to exist.'],
  access_restricted:['\u{1F512}','Access restricted','lock','This may exist, but your role or assignment does not permit you to read it. Request access from the data owner or care team lead. No restricted content was shown to the assistant.'],
  access_denied:['\u26D4','Access denied','lock','Your role has no access to this knowledge base. Switch user or knowledge base.'],
  model_abstained:['\u{1F50D}','Information not available','warn','Relevant documents were found, but they do not contain the answer.'],
  no_valid_citation:['\u26A0','Could not verify an answer','warn','The assistant could not back its answer with an exact quote from the sources, so nothing is stated.']};
 let h;
 if(r.outcome==='answered')h='<h2>Answer</h2><div class="ans">'+esc(r.answer)+'</div>';
 else{const m=M[r.reason]||['\u26A0','Not answered','warn',''];
  h='<div class="abs '+m[2]+'"><div class="abt">'+m[0]+' '+m[1]+'</div><div>'+esc(r.answer)+'</div><div class="mut" style="margin-top:6px">'+m[3]+'</div>'+(r.searchedDocuments!=null&&m[2]==='warn'?'<div class="mut">Searched '+r.searchedDocuments+' document(s) available to '+esc(r.user.id)+'.</div>':'')+'</div>';}
 if((r.sources||[]).length){h+='<h2 style="margin-top:16px">Sources ('+r.sources.length+')</h2>';
  r.sources.forEach(s=>{h+='<div class="src"><b>'+esc(s.title)+'</b> <span class="tag">'+esc(s.kind)+'</span> <span class="tag">'+esc(s.date)+'</span> <span class="tag">'+s.classification+'</span><div class="mut">cited as ['+s.cited.join('], [')+'] &middot; '+esc(s.docId)+'</div>';
   r.citations.filter(c=>c.docId===s.docId).forEach(c=>{const p=esc(c.passage),q=esc(c.quote);const hl=p.includes(q)?p.replace(q,'<mark>'+q+'</mark>'):p;
    h+='<details><summary>['+c.n+'] &ldquo;'+esc(c.quote.length>90?c.quote.slice(0,90)+'...':c.quote)+'&rdquo;</summary><div class="pas">'+hl+'<div class="mut">passage '+c.chunkId+'</div></div></details>';});
   h+='</div>';});}
 o.innerHTML=h+'<div style="font-size:12px;color:var(--mute);margin-top:8px">'+esc(r.user.id)+' ('+r.user.role+') &middot; '+r.mode+'</div>';}
async function post(url,body){const r=await fetch(url,{method:'POST',headers:hdr(),body:JSON.stringify(body)});const j=await r.json().catch(()=>({}));if(!r.ok){const o=$('out');o.style.display='block';o.innerHTML='<div class="abs"><div class="abt">\u26A0 Request failed ('+r.status+')</div>'+esc([].concat(j.message||'Something went wrong').join(', '))+'</div>';if(r.status===403)sid=null;return;}show(j);}
function ask(){post('ask',{question:$('q').value,domain:$('dom').value,sessionId:sid||undefined,patientId:scope?scope.id:undefined});}
function summ(id){post('summarise',{docId:id,domain:$('dom').value});}
$('go').onclick=ask;$('dom').onchange=refresh;$('usr').onchange=refresh;init();
</script></body></html>`;
