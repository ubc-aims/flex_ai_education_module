'use strict';
const modules = window.COURSE.modules;
const main = document.querySelector('#main');
const tabs = document.querySelector('#module-tabs');
const key = 'learning-with-ai-four-modules-v1';
const esc = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let saved;
try { saved = JSON.parse(localStorage.getItem(key)) || {}; } catch { saved = {}; }
const completed = new Set(Array.isArray(saved.completed) ? saved.completed.filter(id => modules.some(m => m.scenes.some(s => s.id === id))) : []);
const answers = {}, selections = {};
let current = null, activeModule = modules[0], pendingTabFocus = null;
const shortTitles = {"education": ["Lecture", "Mechanisms", "Wrong answers", "Self-testing", "Reasoning"], "scribes": ["Rules", "Consent", "Encounter", "Errors", "Sign-off", "Refusal"], "research": ["Search", "Design", "Screening", "Statistics", "Code", "Writing", "Integrity"], "ethics": ["Access", "Positive result", "Ungradable", "Equity", "Privacy", "Follow-up", "Success"]};
const go = route => { if (location.hash === '#'+route) render(); else location.hash = route; };
const button = (text, action, value='', secondary=false) => `<button class="${secondary?'secondary':'primary'}" data-action="${action}" data-value="${esc(value)}">${esc(text)}</button>`;
function save(){try{localStorage.setItem(key,JSON.stringify({completed:[...completed]}));}catch{/* The course also works without browser storage. */}}
function resume(m){const n=m.scenes.findIndex(s=>!completed.has(s.id));return n<0?m.id+'/finish':m.id+'/'+n;}
function findRefEntry(ref){
 for(const mod of modules){const idx=mod.references.indexOf(ref);if(idx>=0)return {mod,idx};}
 return null;
}
function openRefPanel(modId,refIdx){
 const mod=modules.find(m=>m.id===modId)||activeModule;
 const ref=mod?.references?.[Number(refIdx)];
 const panel=document.querySelector('#ref-panel');
 if(!ref||!panel)return;
 const abs=ref.abstract?`<div class="ref-abstract"><h3>Abstract</h3><p>${esc(ref.abstract)}</p></div>`:`<p class="ref-no-abstract">No abstract is stored for this reference. Use the source link below to read the full document.</p>`;
 panel.innerHTML=`<div class="ref-panel-head"><p class="eyebrow">Reference [${Number(refIdx)+1}]</p><button type="button" class="ref-close" data-action="close-ref" aria-label="Close reference panel">×</button></div><h2>${esc(ref.title)}</h2>${abs}<p class="ref-external"><a href="${esc(ref.url)}" target="_blank" rel="noopener noreferrer">Open full source <svg class="inline-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 3h6v6" /><path d="M10 14 21 3" /><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" /></svg></a></p>`;
 panel.hidden=false;
 document.body.classList.add('has-ref-panel');
 panel.focus({preventScroll:true});
}
function closeRefPanel(){
 const panel=document.querySelector('#ref-panel');
 if(!panel||panel.hidden)return;
 panel.hidden=true;
 panel.innerHTML='';
 document.body.classList.remove('has-ref-panel');
}
function referenceText(text){
 const refs=modules.flatMap(m=>m.references);
 const aliases=[
 ['MDUP Use of Generative Artificial Intelligence (Gen AI) Guideline', 'MDUP Use of Generative'],
 ['Use of Large Language Models (LLMs) in Clinical Documentation Guideline','Use of Large Language Models'],
 ['Expectations of Medical Students in Supervised Clinical Settings Policy','Expectations of Medical Students'],
 ['Jones et al., 2025','Jones DW'],['Endocrine Society Primary Aldosteronism Guideline, 2025','Endocrine Society:'],['Endocrine Society, 2025','Endocrine Society:'],['Carey et al., 2018','Carey et al.'],['NotebookLM','NotebookLM'],
 ['UBC Library FLEX AI Guide','UBC Library. MD Program: FLEX (MEDD'],['UBC Library FLEX Research Guide','UBC Library. MD Program: FLEX Project'],['PRISMA 2020','Page MJ'],['PRISMA-P','Shamseer L'],['Cochrane RoB 2','Sterne JAC'],['Cochrane Handbook','Higgins JPT'],['Anker et al., EMPEROR-Preserved, 2021','Anker SD'],['Solomon et al., DELIVER, 2022','Solomon SD'],['ICMJE Recommendations on AI Use in Publishing','International Committee'],['ICMJE recommendations','International Committee'],['MIT Libraries','MIT Libraries'],['Stanford’s medical library','Stanford Lane'],
 ['Michael Smith Health Research BC, National Tele-ophthalmology Research Program','Michael Smith'],['Michael Smith Health Research BC','Michael Smith'],['Abràmoff et al., 2018','Abràmoff MD'],['World Health Organization, Ethics and Governance of AI for Health','World Health Organization'],['WHO','World Health Organization'],['Office of the Privacy Commissioner of Canada','Office of the Privacy'],['Health Canada, National Strategy for Eye Care','Health Canada.']
 ];
 const renderCites=str=>esc(str).replace(/ ?\[(\d+)\]/g,(m,num)=>{
  const idx=Number(num)-1;
  const r=activeModule?.references?.[idx];
  if(r)return `<sup class="cite"><a href="${esc(r.url)}" class="cite-link" data-action="open-ref" data-mod="${esc(activeModule.id)}" data-ref="${idx}" aria-label="View reference ${num}">[${num}]</a></sup>`;
  return `<sup class="cite"><a href="#${activeModule?.id||'education'}/sources">[${num}]</a></sup>`;
 });
 let result='',rest=text;
 while(rest){let best=null;for(const [label,prefix] of aliases){const at=rest.indexOf(label);if(at>=0&&(!best||at<best.at||(at===best.at&&label.length>best.label.length)))best={at,label,prefix};}
 if(!best){result+=renderCites(rest);break;}
 const ref=refs.find(r=>r.title.includes(best.prefix));const found=ref?findRefEntry(ref):null;result+=renderCites(rest.slice(0,best.at));result+=ref&&found?`<a href="${esc(ref.url)}" class="inline-ref-link" data-action="open-ref" data-mod="${esc(found.mod.id)}" data-ref="${found.idx}">${esc(best.label)}</a>`:esc(best.label);rest=rest.slice(best.at+best.label.length);
 }
 return result;
}
function codeHtml(text){
 const pre=`<pre class="code-view"><code>${esc(text)}</code></pre>`,n=text.split('\n').length;
 return n>5?`<details class="example-code"><summary>Show the R code (${n} lines)</summary>${pre}</details>`:pre;
}
const REPLY_SOURCE='Real reply from Claude Haiku 5.5, 21 December 2026, unedited.';
function mdHtml(src){
 const inline=t=>esc(t).replace(/`([^`]+)`/g,'<code>$1</code>').replace(/\*\*(.+?)\*\*/g,'<strong>$1</strong>').replace(/(^|[\s(])\*([^*\s][^*]*)\*/g,'$1<em>$2</em>');
 const cells=l=>l.trim().replace(/^\||\|$/g,'').split('|').map(c=>inline(c.trim()));
 const lines=src.split('\n');let html='',list=null;
 const end=()=>{if(list){html+=`</${list}>`;list=null;}};
 for(let i=0;i<lines.length;i++){
  const l=lines[i];let m;
  if(/^\s*```/.test(l)){end();const code=[];while(++i<lines.length&&!/^\s*```/.test(lines[i]))code.push(lines[i]);html+=`<pre class="code-view"><code>${esc(code.join('\n'))}</code></pre>`;continue;}
  if(/^\s*\|/.test(l)&&/^\s*\|[\s:|-]+$/.test(lines[i+1]||'')){end();const head=cells(l),rows=[];for(i+=2;i<lines.length&&/^\s*\|/.test(lines[i]);i++)rows.push(cells(lines[i]));i--;html+=`<div class="table-wrap" tabindex="0" role="region" aria-label="Table in the AI reply"><table><thead><tr>${head.map(v=>`<th scope="col">${v}</th>`).join('')}</tr></thead><tbody>${rows.map(r=>`<tr>${r.map(v=>`<td>${v}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;continue;}
  if(m=l.match(/^(#{1,6})\s+(.*)/)){end();html+=`<h4>${inline(m[2])}</h4>`;continue;}
  if(/^\s*---+\s*$/.test(l)){end();html+='<hr>';continue;}
  if(m=l.match(/^(\s*)([-*]|\d+\.)\s+(.*)/)){const kind=/\d/.test(m[2])?'ol':'ul';if(!m[1]&&list!==kind){end();list=kind;html+=`<${kind}${kind==='ol'?` start="${parseInt(m[2],10)}"`:''}>`;}else if(!list){list=kind;html+=`<${kind}>`;}html+=`<li${m[1]?' class="md-sub"':''}>${inline(m[3])}</li>`;continue;}
  if(!l.trim())continue;
  end();html+=`<p>${inline(l)}</p>`;
 }
 end();return html;
}
function replyHtml(text,note){return `<div class="md">${mdHtml(text)}</div><p class="model-note">${REPLY_SOURCE}</p>${note?`<p class="reply-check">${esc(note).replace(/https:\/\/[^\s)]+[^\s).]/g,u=>`<a href="${u}" target="_blank" rel="noopener noreferrer">${u}</a>`)}</p>`:''}`;}
function choiceReply(q,i){
 const r=q.choices[i]&&q.choices[i].reply;
 if(!r||(i===q.correct&&q.after.some(b=>b.type==='md')))return '';
 return `<details class="prompt-reply"><summary>See what this prompt returned</summary><p class="sent"><b>Prompt sent</b><br>${esc(r.prompt)}</p>${replyHtml(r.text)}</details>`;
}
function textBlocks(blocks){
 let code=false,codeLines=[],html='',list=null,items=[],listClass='';
 const endList=()=>{if(list){html+=`<${list} class="${listClass}">${items.join('')}</${list}>`;list=null;items=[];}};
 const flush=()=>{if(codeLines.length){html+=codeHtml(codeLines.join('\n'));codeLines=[];}code=false;};
 for(const b of blocks){
  if(b.type==='table'){endList();flush();const [head,...rows]=b.rows;html+=`<div class="table-wrap" tabindex="0" role="region" aria-label="Study reference table"><table><thead><tr>${head.map(v=>`<th scope="col">${esc(v)}</th>`).join('')}</tr></thead><tbody>${rows.map(row=>`<tr>${row.map((v,i)=>i?`<td>${esc(v)}</td>`:`<th scope="row">${esc(v)}</th>`).join('')}</tr>`).join('')}</tbody></table></div>`;continue;}
  if(b.type==='md'){endList();flush();html+=replyHtml(b.text,b.note);continue;}
  const t=b.text;
  const kind=b.ol?'ol':b.li?'ul':null;
  if(kind!==list)endList();
  if(kind){flush();list=kind;listClass='chat-list';items.push(`<li>${referenceText(t)}</li>`);continue;}
  if(b.sub){flush();html+=`<h3>${esc(t)}</h3>`;continue;}
  if(/^Estimated duration:/.test(t)||['Story','Story continues'].includes(t)||t==='This policy panel must be prominently displayed in the module.')continue;
  if(t==='library(meta)'||t.startsWith('library(meta)'))code=true;
  if(code){codeLines.push(t);if(t==='forest(result)')flush();continue;}
  if(t==='Story continues'||t==='Story continues')continue;
  if(/^(SE <-|=LN\(|=\(LN\(|log_HR <-|study <- c\()/.test(t)){html+=codeHtml(t);continue;}
  html+=b.heading?`<h3>${esc(t.replace(/^Key takeaway displayed$/,'Takeaway'))}</h3>`:`<p>${referenceText(t)}</p>`;
 }
 endList();flush();return html;
}
function policy(){return `<aside class="policy"><h2>UBC scribe rules in this scenario</h2><p><b>Years 1–3:</b> no independent ambient AI scribing. <b>Year 4 electives:</b> exceptional use requires educational-lead approval, preceptor agreement and informed patient consent.</p><p>In all years, students write their own clinical documentation.</p><a href="https://med-fom-mednet.sites.olt.ubc.ca/files/2026/04/MDUP-Use-of-Generative-Artificial-Intelligence-Gen-AI-Guideline-1.pdf" target="_blank" rel="noopener noreferrer">Ambient scribing guideline</a> · <a href="https://med-fom-mednet.sites.olt.ubc.ca/files/2026/04/MDUP-Use-of-Large-Language-Models-LLMs-in-Clinical-Documentation-Guideline-1.pdf" target="_blank" rel="noopener noreferrer">Clinical documentation guideline</a></aside>`;}
function courseIntro(){
 const courseObj=(window.COURSE.objectives||[]).map(v=>`<li>${esc(v)}</li>`).join('');
 const cards=modules.map((mod,i)=>`<button type="button" class="intro-module-card" data-action="tab" data-value="${mod.id}"><strong>${i+1}. ${esc(mod.label)}</strong><span>${esc(mod.title)}</span></button>`).join('');
 return `<p class="dev-notice" role="note"><strong>In development:</strong> This module is currently being developed and refined.</p><h1>Learning with AI</h1><p class="lead">Four interactive modules for medical students on working with AI responsibly in studying, clinical documentation, research and health equity.</p><section class="intro-note" aria-label="Personal note and team"><h2>A note from the team</h2><p>Each scene teaches one idea, then lets you try it on a case (<a href="https://doi.org/10.1038/s43856-022-00125-4" target="_blank" rel="noopener noreferrer">Hu et al., 2022</a>).</p><p><strong>Created by:</strong> Karanvir Gill, Arvin Zaker and Luka Vukovic</p><p><strong>Supervisors:</strong> Dr. Rohit Singla (MD, PhD), Dr. Ilker Hacihaliloglu (PhD) and Dr. Ricky Hu (MD, MASc)</p></section><section class="objectives-box" aria-label="General learning objectives"><h2>General learning objectives</h2><ul>${courseObj}</ul></section><div class="actions">${button('Start Module 1: AI in Education','go','education')}</div><h2>Modules</h2><div class="intro-modules">${cards}</div>`;
}
function introduction(m){return `<h1>${esc(m.title)}</h1><p class="lead">${esc(m.description)}</p>${m.background.map(p=>`<p>${esc(p)}</p>`).join('')}<section class="objectives-box" aria-label="Module learning objectives"><h2>Module learning objectives</h2><ul>${m.objectives.map(v=>`<li>${esc(v)}</li>`).join('')}</ul></section>${m.id==='scribes'?policy():''}<div class="actions">${button(completed.size&&m.scenes.some(s=>completed.has(s.id))?'Resume this module':'Start this module','go',resume(m))}</div>`;}
const noteTargets=[
 [0,'Denies chest pain, dyspnea, dizziness, or syncope.'],
 [1,'Reports excellent medication adherence.'],
 [2,'Neurological: Cranial nerves II–XII intact. Normal gait. No focal neurological deficits.'],
 [3,'Increase ramipril to 10 mg daily.'],
 [4,'Home blood pressure averages 135/85 mmHg.']
];
function buildNoteSentences(){
 const s=modules.find(m=>m.id==='scribes').scenes[2];
 const all=s.reading,n=all.findIndex(b=>b.text==='AI-generated draft note');
 let extraIdx=100;
 const items=[];
 for(const blk of all.slice(n+1)){
  if(blk.heading){items.push({heading:true,text:blk.text});continue;}
  let rest=blk.text;
  const parts=[];
  while(rest){
   let best=null;
   for(const [idx,phrase] of noteTargets){const at=rest.indexOf(phrase);if(at>=0&&(!best||at<best.at))best={at,idx,phrase};}
   if(!best){parts.push({text:rest,target:null});break;}
   if(best.at>0)parts.push({text:rest.slice(0,best.at),target:null});
   parts.push({text:best.phrase,target:best.idx});
   rest=rest.slice(best.at+best.phrase.length);
  }
  const segs=[];
  for(const p of parts){
   if(p.target!==null){segs.push({idx:p.target,text:p.text});continue;}
   const sentences=p.text.match(/[^.!?]+[.!?]+(?:\s+|$)|[^.!?]+$/g)||[p.text];
   for(const st of sentences){if(st.trim())segs.push({idx:extraIdx++,text:st.trim()});}
  }
  items.push({heading:false,segs});
 }
 return items;
}
// Highlighter toolbar: Highlight adds or removes, Erase only removes, Undo steps back.
let noteTool='highlight';
const noteHistory={};
const icon=d=>`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const ICONS={highlight:'<path d="m9 11-6 6v3h9l3-3"/><path d="m22 12-4.6 4.6a2 2 0 0 1-2.8 0l-5.2-5.2a2 2 0 0 1 0-2.8L14 4"/>',erase:'<path d="M21 21H8a2 2 0 0 1-1.42-.587l-3.994-3.999a2 2 0 0 1 0-2.828l10-10a2 2 0 0 1 2.829 0l5.999 6a2 2 0 0 1 0 2.828L12.834 21"/><path d="m5.082 11.09 8.828 8.828"/>',undo:'<path d="M9 14 4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11"/>',clear:'<path d="M10 11v6"/><path d="M14 11v6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/><path d="M3 6h18"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>',check:'<path d="M20 6 9 17l-5-5"/>'}; // Lucide, ISC licence
function noteBar(q){
 const count=(selections[q.id]||[]).length,undo=(noteHistory[q.id]||[]).length;
 const tool=(id,label)=>`<button type="button" class="note-tool" data-action="note-tool" data-value="${id}" aria-pressed="${noteTool===id}">${icon(ICONS[id])}<span>${label}</span></button>`;
 const act=(action,id,label,off)=>`<button type="button" class="note-tool" data-action="${action}"${off?' disabled':''}>${icon(ICONS[id])}<span>${label}</span></button>`;
 return `<div class="note-bar" role="toolbar" aria-label="Highlighter tools">${tool('highlight','Highlight')}${tool('erase','Erase')}${act('undo-note','undo','Undo',!undo)}${act('clear-note','clear','Clear',!count)}<span class="selection-count" aria-live="polite">${count} highlighted</span></div>`;
}
function setNoteSelection(next){
 const id=current.q.id;selections[id]=next;
 for(const el of main.querySelectorAll('.note-span[data-note-idx]')){const on=next.includes(Number(el.dataset.noteIdx));el.classList.toggle('selected',on);el.setAttribute('aria-pressed',String(on));}
 const bar=main.querySelector('.note-bar');if(!bar)return;
 bar.querySelector('.selection-count').textContent=`${next.length} highlighted`;
 bar.querySelector('[data-action="undo-note"]').disabled=!(noteHistory[id]||[]).length;
 bar.querySelector('[data-action="clear-note"]').disabled=!next.length;
}
const NOTE_SECTIONS=new Set(['Subjective','Objective','Assessment','Plan']);
function noteSentenceHtml(segs,q){
 if(!(q&&q.multi))return `<p>${segs.map(s=>esc(s.text)).join(' ')}</p>`;
 const ans=answers[q.id],sel=ans??selections[q.id]??[];
 return `<p>${segs.map(seg=>{
  const idx=seg.idx,on=sel.includes(idx),error=q.correct.includes(idx);
  if(ans===undefined)return `<span class="note-span${on?' selected':''}" data-note-idx="${idx}" tabindex="0" role="button" aria-pressed="${on}">${esc(seg.text)}</span>`;
  const state=error?(on?'matched':'missed'):on?'false-positive':'';
  const label={matched:'Caught',missed:'Missed','false-positive':'Not an error'}[state];
  const why=state?`<span class="note-why ${state}"><b>${label}</b> ${esc(q.choices[idx]?.feedback||'This matches the encounter.')}</span>`:'';
  return `<span class="note-span ${state}">${esc(seg.text)}</span>${why}`;
 }).join(' ')}</p>`;
}
function noteHead(q){
 return `<div class="note-task decision" tabindex="-1"><h2>${esc(q.question)}</h2><p>Tap or drag over a sentence in the draft to highlight it. Do it again to remove it. There are ${q.correct.length} problems to find.</p></div>`;
}
function noteResult(q){
 const ans=answers[q.id];
 const caught=ans.filter(i=>q.correct.includes(i)).length,wrong=ans.length-caught,right=caught===q.correct.length&&!wrong;
 return `<div class="result ${right?'correct':'incorrect'}" id="feedback" tabindex="-1" role="status"><h2>${right?'Correct':'Incorrect'}</h2><p>You caught ${caught} of ${q.correct.length} errors${wrong?` and highlighted ${wrong} accurate ${wrong===1?'sentence':'sentences'}`:''}. The explanations are in the note.</p></div>`;
}
function noteReview(q){
 const s=modules.find(m=>m.id==='scribes').scenes[2];
 const all=s.reading;const a=all.findIndex(b=>b.text==='Patient consultation'),b=all.findIndex(b=>b.text==='Story continues');
 const noteHtml=buildNoteSentences().map(it=>{
  if(it.heading)return `<h3>${esc(it.text)}</h3>`;
  const text=it.segs.map(s=>s.text).join(' ');
  return NOTE_SECTIONS.has(text)?`<h3>${text}</h3>`:noteSentenceHtml(it.segs,q);
 }).join('');
 const interactive=q&&q.multi&&answers[q.id]===undefined;
 const bar=interactive?noteBar(q):'';
 const check=interactive?`<button type="button" class="primary note-check" data-action="submit-note">${icon(ICONS.check)}<span>Check my review</span></button>`:q&&q.multi?noteResult(q):'';
 const views=`<div class="note-views" role="group" aria-label="Show"><button type="button" data-action="note-view" data-value="note" aria-pressed="true">Draft note</button><button type="button" data-action="note-view" data-value="transcript" aria-pressed="false">Transcript</button></div>`;
 return `${q?noteHead(q):''}${views}<div class="note-review"><section class="clinical-note"><h2>AI-generated draft note</h2>${bar}<div class="clinical-note-editor${interactive?` is-editable${noteTool==='erase'?' is-erasing':''}`:''}">${noteHtml}</div>${check}</section><section class="encounter"><h2>Encounter transcript</h2>${fullScene(all.slice(a+1,b))}</section></div>`;
}
function calgaryFlow(m,n){
 const maps={
  'education-0':{title:'Using AI as a study partner',steps:[
   ['Start from your lecture notes','Identify concepts or mechanisms that feel fragmented.'],
   ['Ask for what you are missing','Name the concept or link you still lack.'],
   ['Verify against primary sources','Check numbers, thresholds and claims in clinical guidelines or textbooks [1][2].'],
   ['Practise active recall','Test what you can produce without the page [4].']
  ]},
  'scribes-0':{title:'Clinical AI scribe workflow',steps:[
   ['Confirm institutional and preceptor approval','Verify whether ambient AI scribing is permitted for your training level and clinical site [1][3].'],
   ['Obtain informed patient consent','Explain how audio is processed and document patient consent before recording [1].'],
   ['Audit the AI draft note','Read the draft note first, then compare every claim against the encounter [2].'],
   ['Author and sign off','Write or revise your own note and verify it with your preceptor [2][3].']
  ]},
  'ethics-0':{title:'How AI screening works',steps:[
   ['Photograph','A trained healthcare worker captures retinal photographs.'],
   ['Analyze','The AI analyzes the images for features associated with diabetic retinopathy.'],
   ['Result','The system produces a screening result, such as referral recommended, referral not indicated, or insufficient image quality.'],
   ['Follow up','The clinic communicates the result and arranges appropriate follow-up.']
  ]},
  'research-0':{title:'PRISMA-aligned AI research workflow',steps:[
   ['Brainstorm search terms','Use AI to explore vocabulary. Report searches as PRISMA 2020 sets out [1][3].'],
   ['Lock PICO and protocol','Pre-specify inclusion criteria and outcomes under PRISMA-P with supervisor review [4].'],
   ['Verify extracted data','Check every trial endpoint and confidence interval against published primary tables [5].'],
   ['Use established libraries & disclose','Prompt peer-reviewed R packages, verify with a supervisor, and disclose AI use [9].']
  ]}
 };
 const item=maps[`${m.id}-${n}`];
 if(!item)return '';
 return `<section class="calgary-flow" aria-label="${esc(item.title)}"><h2>${esc(item.title)}</h2><ol class="flow-steps">${item.steps.map(([head,desc])=>`<li><strong>${esc(head)}</strong><span>${referenceText(desc)}</span></li>`).join('')}</ol></section>`;
}
function videoDropdown(m,n){
 const videos={
  'education-3':{id:'6dHmu1GALmA',title:'NotebookLM demo',author:'Google Cloud'},
  'scribes-0':{id:'0jCVSTZGnjE',title:'AI scribes for clinicians: How ambient listening in medicine works and future AI use case',author:'American Medical Association (AMA)'},
  'scribes-4':{id:'uhrfEqELAuk',title:'AI Tools for Documentation: The Newest Member of the Care Team',author:'American Medical Association (AMA)'},
  'research-0':{id:'_3RYgMJeoGg',title:'Dr. Matthew Page: The PRISMA 2020 Statement: an updated guideline for reporting systematic reviews',author:'Therapeutics Initiative'},
  'ethics-3':{id:'KU8r-YaGChw',title:'What Is Algorithmic Bias? | TEDMED Clearly',author:'TEDMED'}
 };
 const v=videos[`${m.id}-${n}`];
 if(!v)return '';
 return `<details class="video-dropdown"><summary>Watch explainer video: ${esc(v.title)}</summary><div class="video-frame"><iframe src="https://www.youtube-nocookie.com/embed/${v.id}" title="${esc(v.title)}" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe></div><p class="video-caption">${esc(v.author)} · <a href="https://www.youtube.com/watch?v=${v.id}" target="_blank" rel="noopener noreferrer">Open on YouTube</a></p></details>`;
}
function evidence(m,s,n,q){
 if(m.id==='scribes'&&(n===2||n===3))return noteReview();
 if(m.id==='ethics'&&n===5)return `<ol class="journey"><li><b>Screen locally</b><span>Retinal photographs near home</span></li><li><b>Referral recommended</b><span>Further assessment is needed</span></li><li class="barrier"><b>Almost four hours away</b><span>Travel, lost wages and transport still prevent attendance</span></li></ol>`;
 if(m.id==='ethics'&&n===3)return `<section class="equity-comparison"><h2>Compare what the story tells us</h2><table><thead><tr><th>Patient group</th><th>Evidence in the story</th></tr></thead><tbody><tr><th scope="row">Older patients with cataracts</th><td>More ungradable results are observed.</td></tr><tr><th scope="row">Other patient groups</th><td>Group-specific results are not supplied.</td></tr></tbody></table><p>To judge equity or bias, the clinic needs image quality, accuracy, screening access and follow-up rates for each group.</p></section>`;
 if(m.id==='ethics'&&[1,2].includes(n)&&q){const a=q.before.findIndex(b=>b.text==='AI SCREENING RESULT');if(a>=0){let end=a+1;while(end<q.before.length&&!/^(Alex:|Dr\. Chen:|The patient)/.test(q.before[end].text||''))end++;return `<section class="chat-example screening-result"><p class="chat-label">AI screening result</p>${textBlocks(q.before.slice(a+1,end))}</section>`;}}
 if(!q)return '';
 const blocks=q.before;
 const ai=blocks.findIndex(b=>/^(AI response|AI-generated practice question)$/.test(b.text||''));
 if(m.id==='research'&&n===4){const a=blocks.findIndex(b=>b.text==='Example R code');return a>=0?`<details class="example-code"><summary>Read the R code</summary>${textBlocks(blocks.slice(a+1).filter(b=>b.text!=='Story continues'))}</details>`:'';}
 if(ai>=0){let end=ai+1;while(end<blocks.length&&!blocks[end].heading)end++;return `<section class="chat-example"><p class="chat-label">AI response${m.id==='education'&&n===2||m.id==='education'&&n===4||m.id==='research'&&[1,3,5].includes(n)?' · evaluate this reply':''}</p>${textBlocks(blocks.slice(ai+1,end))}</section>`;}
 if(m.id==='education'&&n===3&&current.qIndex===1){const at=blocks.findIndex(b=>b.text==='AI-generated practice question');return `<section class="case-card">${textBlocks(at>=0?blocks.slice(at+1):blocks)}</section>`;}
 if(m.id==='research'&&n===2&&current.qIndex===1)return `<blockquote>“Empagliflozin reduced cardiovascular mortality by 21%.”</blockquote><p>Compare this extracted statement with the trial’s primary composite endpoint: cardiovascular death or hospitalization for heart failure.</p>`;
 return '';
}
function excerpt(blocks,title){const a=blocks.findIndex(b=>b.text===title);if(a<0)return [];let end=a+1;while(end<blocks.length&&!blocks[end].heading)end++;return blocks.slice(a+1,end);}
function featuredContinuation(q){
 const b=q.after;
 if(q.id==='education-1-1')return `<section class="featured-continuation"><h2>Alex organizes the explanation</h2><p class="chat-label">AI response after the suggested prompt</p>${fullScene([{type:'text',text:'AI response',heading:true},...excerpt(b,'AI response after choosing B')])}</section>`;
 if(q.id==='education-2-1')return `<section class="featured-continuation"><h2>Alex follows the mechanism</h2><p class="chat-label">AI response after the suggested prompt</p>${fullScene([{type:'text',text:'AI response',heading:true},...excerpt(b,'AI response after choosing A')])}</section>`;
 if(q.id==='education-3-1')return `<section class="featured-continuation"><h2>Alex checks and revises the reply</h2>${fullScene(b)}</section>`;
 if(q.id==='research-2-1'){const table=b.find(x=>x.type==='table');return `<section class="featured-continuation"><h2>A framework to discuss with Dr. Lee</h2>${table?textBlocks([table]):''}<p><b>Discuss before proceeding:</b> the EF threshold, mixed populations, outcome definitions and whether existing reviews already answer the question.</p></section>`;}
 if(q.id==='research-5-1')return `<section class="formula-check"><h2>Check the scale of the calculation</h2><p>For the illustrated normal-approximation 95% confidence interval:</p><p><b>Incorrect for a log hazard ratio</b></p><pre class="code-view incorrect-code">SE &lt;- (upper_CI - lower_CI) / (2 * 1.96)</pre><p><b>Use the logarithmic limits</b></p><pre class="code-view correct-code">SE &lt;- (log(upper_CI) - log(lower_CI)) / (2 * 1.96)</pre></section>`;
 if(q.id==='research-6-1'){const a=b.findIndex(x=>x.text==="Alex's original paragraph:"),z=b.findIndex(x=>x.text==='AI-edited version:');return `<section class="featured-continuation"><h2>Compare the wording</h2><div class="writing-comparison"><article><h3>Alex’s draft</h3><p>${esc(b[a+1].text)}</p></article><article><h3>AI-edited draft</h3><p>${esc(b[z+1].text)}</p></article></div></section>`;}
 return '';
}
function continuation(q){
 if(!q.after.length)return '';
 let body=fullScene(q.after);
 if(q.id==='research-6-1'){
  const a=q.after.findIndex(b=>b.text==="Alex's original paragraph:");
  const z=q.after.findIndex(b=>b.text==='AI-edited version:');
  if(a>=0&&z>=0)body=fullScene(q.after.slice(0,a))+featuredContinuation(q)+fullScene(q.after.slice(z+2));
 }
 const title=parseSceneItems(q.after).some(it=>it.kind==='turn')?'See how the conversation continues':q.after[0].heading?'':'What happens next';
 const first=COMPARED.has(q.id)&&exchange(q.before),better=first&&exchange(q.after);
 if(better)body=renderItems(better.before)+columns('First prompt','Better prompt',renderItems(first.pair),renderItems(better.pair))+renderItems(better.after);
 return `<section class="continuation">${title?`<h2>${title}</h2>`:''}${body}</section>`;
}
// Choices show in a new random order on each visit; answers keep their original index.
const order={};
function shuffled(q){
 if(!order[q.id]){const o=q.choices.map((c,i)=>i);for(let i=o.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[o[i],o[j]]=[o[j],o[i]];}order[q.id]=o;}
 return order[q.id];
}
function questionView(q){
 const answer=answers[q.id];
 if(q.multi)return answer===undefined?'':`${continuation(q)}<div class="actions">${button('Continue','next')}${button('Try again','retry','',true)}</div>`;
 if(answer===undefined){
 return `<section class="decision" tabindex="-1"><p class="eyebrow">Your turn · Choose one response</p><h2>${esc(q.question)}</h2><div class="choices">${shuffled(q).map(i=>button(q.choices[i].text,'choose',i,true)).join('')}</div></section>`;}
 const correct=answer===q.correct;
 const why=`<p class="chosen"><b>Your choice</b><br>${esc(q.choices[answer].text)}</p><p>${esc(q.choices[answer].feedback)}</p>${choiceReply(q,answer)}`;
 return `<p class="asked">${esc(q.question)}</p><section class="result ${correct?'correct':'incorrect'}" id="feedback" tabindex="-1" role="status"><h2>${correct?'Correct':'Incorrect'}</h2>${why}${!correct?`<p><b>Best approach</b><br>${esc(q.choices[q.correct].text)}</p>`:''}</section>${continuation(q)}<div class="actions">${button('Continue','next')}${button('Try again','retry','',true)}</div>`;
}
const SPEAKER_SIDES={
 'Alex':'right',
 'Dr. Chen':'left',
 'Dr. Lee':'left',
 'Mr. Patel':'left',
 'Mr. Singh':'left',
 'Ms. Williams':'left',
 'Mr. Dhillon':'left',
 'AI chatbot':'left',
 'AI screening system':'left'
};
const PATIENT_SPEAKERS=new Set(['Mr. Dhillon','Mr. Patel','Mr. Singh','Ms. Williams']);
function speakerSide(speaker,hasPatient){
 if(!Object.prototype.hasOwnProperty.call(SPEAKER_SIDES,speaker))throw new Error('Unmapped speaker: '+speaker);
 if(speaker==='Dr. Chen'&&hasPatient)return 'right';
 return SPEAKER_SIDES[speaker];
}
function chatTurnHtml(speaker,bodyHtml,side){
 return `<article class="conversation-turn turn-${side}"><p class="speaker">${esc(speaker)}</p>${bodyHtml}</article>`;
}
function parseSceneItems(blocks){
 const items=[];
 let pending=[],speaker=null;
 const flush=()=>{
  if(!pending.length)return;
  items.push(speaker?{kind:'turn',speaker,blocks:pending}:{kind:'narration',blocks:pending});
  pending=[];speaker=null;
 };
 for(let i=0;i<blocks.length;i++){
  const b=blocks[i],t=b.text||'';
  if(/^Estimated duration:/.test(t))continue;
  if(/^(References?|To check the AI’s answer, see):/.test(t)){flush();items.push({kind:'reference',text:t});continue;}
  const named=t.match(/^([^:]{1,40}):\s*["“](.*)/);
  if(named&&Object.prototype.hasOwnProperty.call(SPEAKER_SIDES,named[1])){flush();speaker=named[1];pending=[{type:'text',text:named[2].replace(/["”]$/,'')}];flush();continue;}
  if(/^(Alex types:|Alex then asks:|Alex asks the chatbot:|Alex asks:|Alex asks AI:)$/.test(t)){
   if(/^["“]/.test(blocks[i+1]?.text||'')){flush();speaker='Alex';pending=[{type:'text',text:blocks[++i].text.replace(/^["“]|["”]$/g,'')}];flush();}continue;
  }
  if(b.heading&&/^(Improved AI prompt|Improved prompt)$/.test(t)){flush();speaker='Alex';continue;}
  if(/^(AI response(?: after choosing .)?|Corrected AI response|Improved AI response|AI-generated practice question|AI SCREENING RESULT)$/.test(t)){flush();speaker=t==='AI SCREENING RESULT'?'AI screening system':'AI chatbot';continue;}
  if(b.heading&&['Story','Story continues'].includes(t)){flush();continue;}
  if(b.heading&&t!=='Example R code'){flush();pending.push(b);continue;}
  pending.push(b);
 }
 flush();
 return items;
}
function isChatAtBottom(box){
 if(!box)return true;
 return (box.scrollHeight-box.clientHeight-box.scrollTop)<=8;
}
function updateChatScrollButton(box){
 if(!box)return;
 const wrap=box.closest('.chat-history-wrap');
 const btn=wrap&&wrap.querySelector('.chat-scroll-bottom');
 if(!btn)return;
 const scrollable=box.scrollHeight>box.clientHeight+8;
 btn.classList.toggle('hidden',!scrollable||isChatAtBottom(box));
}
function scrollChatToBottom(box){
 if(!box)return;
 box.scrollTop=box.scrollHeight;
 updateChatScrollButton(box);
}
function fullScene(blocks){return renderItems(parseSceneItems(blocks));}
function columns(a,b,left,right){return `<div class="compare"><section><h3>${a}</h3>${left}</section><section><h3>${b}</h3>${right}</section></div>`;}
// The first prompt and reply sit beside the better ones.
const COMPARED=new Set(['education-2-1','education-3-1','education-5-1','research-1-1','research-2-1','research-4-1']);
function exchange(blocks){
 const items=parseSceneItems(blocks),ai=items.findIndex(it=>it.kind==='turn'&&it.speaker.startsWith('AI'));
 if(ai<1||items[ai-1].speaker!=='Alex')return null;
 return {pair:[items[ai-1],items[ai]],before:items.slice(0,ai-1),after:items.slice(ai+1)};
}
function storyHtml(blocks){
 const at=t=>blocks.findIndex(b=>(b.text||'').startsWith(t));
 const a=at('1. Prompt without guidance'),b=at('2. Prompt with guidance'),c=blocks.findIndex((x,i)=>i>b&&x.text==='Story continues');
 if(a<0||b<0)return fullScene(blocks);
 const end=c>b?c:blocks.length;
 return fullScene(blocks.slice(0,a))+columns('Without guidance','With guidance',fullScene(blocks.slice(a+1,b)),fullScene(blocks.slice(b+1,end)))+fullScene(blocks.slice(end));
}
function renderItems(items){
 const hasPatient=items.some(it=>it.kind==='turn'&&PATIENT_SPEAKERS.has(it.speaker));
 const convParts=[],refParts=[];
 for(const it of items){
  if(it.kind==='reference'){refParts.push(`<p class="scene-reference">${referenceText(it.text)}</p>`);continue;}
  if(it.kind==='narration'){convParts.push(`<div class="scene-narration">${textBlocks(it.blocks)}</div>`);continue;}
  const side=speakerSide(it.speaker,hasPatient);
  convParts.push(chatTurnHtml(it.speaker,textBlocks(it.blocks),side));
 }
 // A story with no speakers is plain text; headings after the last turn sit below the chat.
 const turns=items.filter(it=>it.kind==='turn').length;
 if(!turns)return convParts.join('')+refParts.join('');
 const shown=items.filter(it=>it.kind!=='reference'),lastTurn=shown.map(it=>it.kind).lastIndexOf('turn');
 const cut=shown.findIndex((it,i)=>i>lastTurn&&it.blocks[0]?.heading);
 const after=cut<0?'':convParts.splice(cut).join('');
 const conv=convParts.length?`<div class="chat-history-wrap"><div class="conversation chat-history" tabindex="0" role="log" aria-label="Scenario conversation">${convParts.join('')}</div><button type="button" class="chat-scroll-bottom hidden" aria-label="Scroll to newest message" title="Scroll to bottom"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 5v14"/><path d="m19 12-7 7-7-7"/></svg></button></div>`:'';
 return conv+after+refParts.join('');
}
function lesson(m,sceneIndex,qIndex){
 const s=m.scenes[sceneIndex],q=s.questions[qIndex];current={m,scene:s,sceneIndex,qIndex,q};
 const qNav=s.questions.length>1?`<nav class="question-nav" aria-label="Question navigation"><button type="button" class="secondary question-nav-btn" data-action="prev-q" aria-label="Previous question"${qIndex===0?' disabled':''}>&lt;</button><span class="question-counter" aria-live="polite">${qIndex+1} / ${s.questions.length}</span><button type="button" class="secondary question-nav-btn" data-action="next-q" aria-label="Next question"${qIndex===s.questions.length-1?' disabled':''}>&gt;</button></nav>`:'';
 const answered=q&&answers[q.id]!==undefined;
 const learn=s.teaching;
 const teaching=`<section class="teaching" aria-label="Learn before applying"><p class="eyebrow">Learn</p><h2>${esc(learn.title)}</h2>${learn.explanation.split('\n\n').map(p=>`<p>${referenceText(p)}</p>`).join('')}${learn.terms?`<details class="terms"><summary>Terms used here</summary><dl>${learn.terms.map(([t,d])=>`<dt>${esc(t)}</dt><dd>${esc(d)}</dd>`).join('')}</dl></details>`:''}${calgaryFlow(m,sceneIndex)}${videoDropdown(m,sceneIndex)}</section>`;
 const note=m.id==='scribes'&&[2,3].includes(sceneIndex);
 const visual=m.id==='ethics'&&[3,5].includes(sceneIndex)&&qIndex===0?evidence(m,s,sceneIndex,q):'';
 const story=note?`${q?fullScene(q.before):textBlocks(s.reading.slice(0,s.reading.findIndex(b=>b.text==='Patient consultation'))) }${noteReview(q)}`:storyHtml(q?q.before:s.reading);
 return `<h1>${esc(s.title)}</h1>${teaching}<section class="scenario" aria-label="Apply in the scenario"><div class="scenario-heading"><h2>Apply it: Alex’s story</h2>${q?'<button type="button" class="text-button'+(answered?' is-done':'')+'" data-action="decision">Go to your decision <svg class="inline-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 5v14" /><path d="m19 12-7 7-7-7" /></svg></button>':''}</div>${story}${visual}</section>${qNav}${q?questionView(q):`<div class="actions">${button('Continue','next')}</div>`}<div class="back">${button('Back','go',qIndex?`${m.id}/${sceneIndex}/${qIndex-1}`:sceneIndex?`${m.id}/${sceneIndex-1}/${Math.max(0,m.scenes[sceneIndex-1].questions.length-1)}`:m.id,true)}</div>`;
}
function finish(m){return `<h1>What Alex learned</h1><div class="closing">${textBlocks(m.summary)}</div><div class="actions">${button('Review this module','go',m.id)}${modules.indexOf(m)<modules.length-1?button('Next module','go',modules[modules.indexOf(m)+1].id,true):''}</div>`;}
function sources(m){return `<h1>Sources & about</h1><p>Made by Karanvir Gill, Arvin Zaker and Luka Vukovic.</p><p>Supervisors: Dr. Rohit Singla (MD, PhD), Dr. Ilker Hacihaliloglu (PhD) and Dr. Ricky Hu (MD, MASc).</p><h2>Foundational curriculum literature</h2><section class="reference"><a href="https://doi.org/10.1038/s41746-024-01307-1" target="_blank" rel="noopener noreferrer">Singla R, Pupic N, Ghaffarizadeh SA, Kim C, Hu R, Forster BB, Hacihaliloglu I. Developing a Canadian artificial intelligence medical curriculum using a Delphi study. NPJ Digit Med. 2024;7:323.</a><p class="ref-note">Three survey rounds with 18 Canadian experts rated 82 of 107 proposed competencies essential, across ethics, law, theory, application, communication, collaboration and quality improvement.</p></section><section class="reference"><a href="https://doi.org/10.1038/s43856-022-00125-4" target="_blank" rel="noopener noreferrer">Hu R, Fan KY, Pandey P, Hu Z, Yau O, Teng M, Wang P, Li T, Ashraf M, Singla R. Insights from teaching artificial intelligence to medical students in Canada. Commun Med (Lond). 2022;2:63.</a><p class="ref-note">Reports a workshop series for three cohorts of medical students and recommends core competencies, AI case studies, experiential learning and multidisciplinary participants.</p></section><h2>${esc(m.label)} references</h2>${m.references.map((r,i)=>`<section class="reference"><span class="ref-num">[${i+1}]</span> <a href="${esc(r.url)}" target="_blank" rel="noopener noreferrer">${esc(r.title)}</a></section>`).join('')}${m.id==='education'?'<p><a href="https://www.endocrine.org/clinical-practice-guidelines/primary-aldosteronism-2" target="_blank" rel="noopener noreferrer">Endocrine Society official guideline recommendations</a></p>':''}<div class="actions">${button('Back to module','go',m.id)}</div>`;}
let pageKey='';
function render(focusFeedback=false,from='.question-nav',to=from){
 const key=location.hash.slice(1).split('/').slice(0,2).join('/'),same=key===pageKey;pageKey=key;
 const y=window.scrollY,top=same?main.querySelector(from)?.getBoundingClientRect().top:undefined;
 const opened=same?[...main.querySelectorAll('details')].map(d=>d.open):[];
 main.style.minHeight=same?main.offsetHeight+'px':'';
 current=null;const [id,step,qraw='0']=location.hash.slice(1).split('/');const isIntro=!id||id==='intro';const m=modules.find(m=>m.id===id)||modules[0];activeModule=m;let html;
 if(isIntro)html=courseIntro();
 else if(step==='sources')html=sources(m);else if(step==='finish')html=finish(m);else if(step!==undefined&&/^\d+$/.test(step)&&Number(step)<m.scenes.length){const n=Number(step);const qi=/^\d+$/.test(qraw)&&Number(qraw)<Math.max(1,m.scenes[n].questions.length)?Number(qraw):0;html=lesson(m,n,qi);}else html=introduction(m);
 tabs.innerHTML=`<button type="button" role="tab" id="tab-intro" aria-controls="main" aria-selected="${isIntro}" tabindex="${isIntro?0:-1}" data-action="tab" data-value="intro"><span class="tab-number" aria-hidden="true">0</span><span>Introduction</span></button>`+modules.map((mod,i)=>{const sel=!isIntro&&mod.id===m.id;return `<button type="button" role="tab" id="tab-${mod.id}" aria-controls="main" aria-selected="${sel}" tabindex="-1" data-action="tab" data-value="${mod.id}"><span class="tab-number" aria-hidden="true">${i+1}</span><span>${esc(mod.label)}</span></button>`;}).join('');
 const sceneTabs=document.querySelector('#scene-tabs');
 if(isIntro){sceneTabs.innerHTML='';sceneTabs.hidden=true;}
 else{sceneTabs.hidden=false;const sn=/^\d+$/.test(step)?Number(step):-1;const entries=[{label:'Overview',route:m.id,done:sn>=0||step==='finish'||step==='sources'||m.scenes.some(s=>completed.has(s.id)),cur:step===undefined},...m.scenes.map((sc,i)=>({label:`${i+1}. ${shortTitles[m.id]?.[i]||sc.title}`,route:`${m.id}/${i}`,done:completed.has(sc.id),cur:i===sn})),{label:'Summary',route:`${m.id}/finish`,done:m.scenes.every(s=>completed.has(s.id)),cur:step==='finish'},{label:'Sources',route:`${m.id}/sources`,done:false,cur:step==='sources'}];sceneTabs.innerHTML=`<ol class="case-track">${entries.map(e=>`<li class="station-stop"${e.done?' data-completed="true"':''}${e.cur?' aria-current="step"':''}><button type="button" class="track-label" data-action="go" data-value="${esc(e.route)}"${e.cur?' aria-current="page"':''}>${esc(e.label)}</button></li>`).join('')}</ol>`;const active=sceneTabs.querySelector('li[aria-current="step"]');if(active&&sceneTabs.scrollWidth>sceneTabs.clientWidth)sceneTabs.scrollLeft=active.offsetLeft-(sceneTabs.clientWidth-active.offsetWidth)/2;}
 if(isIntro)main.setAttribute('aria-labelledby','tab-intro');else main.setAttribute('aria-labelledby','tab-'+m.id);
 main.innerHTML=html;
 main.querySelectorAll('details').forEach((d,i)=>{if(opened[i])d.open=true;});
 foldLong();
 main.querySelectorAll('.chat-history').forEach(updateChatScrollButton);
 document.title=(isIntro?'Introduction':m.label)+' | Learning with AI';const target=pendingTabFocus?document.querySelector('#tab-'+pendingTabFocus):focusFeedback?document.querySelector('#feedback'):main;pendingTabFocus=null;target?.focus({preventScroll:true});
 window.scrollTo(0,same?y:0);
 const now=top===undefined?null:main.querySelector(to);if(now)window.scrollBy(0,now.getBoundingClientRect().top-top);
}
// Long chat turns and replies start folded; See more opens them.
const expanded=new Set();
function foldLong(){
 main.querySelectorAll('.conversation-turn,.chat-example,.prompt-reply').forEach((el,i)=>{
  if(el.querySelector(':scope > .fold')||(el.matches('details')&&!el.open))return;
  if(el.scrollHeight<=460)return;
  const key=`${location.hash}|${el.className}|${i}`,body=document.createElement('div'),btn=document.createElement('button');
  body.className='fold';
  body.append(...[...el.children].filter(c=>!c.matches('summary,.speaker,.chat-label')));
  btn.type='button';btn.className='see-more';
  const set=open=>{body.classList.toggle('folded',!open);btn.textContent=open?'See less':'See more';btn.setAttribute('aria-expanded',String(open));};
  btn.addEventListener('click',()=>{const open=body.classList.contains('folded');open?expanded.add(key):expanded.delete(key);set(open);if(!open&&el.getBoundingClientRect().top<0)el.scrollIntoView({block:'start'});});
  el.append(body,btn);set(expanded.has(key));
 });
}
document.addEventListener('toggle',e=>{if(e.target.matches?.('.prompt-reply'))foldLong();},true);
function toggleNoteIndices(idxs){
 if(!current?.q?.multi||answers[current.q.id]!==undefined)return;
 const before=selections[current.q.id]||[];
 let cur=before;
 for(const idx of new Set(idxs)){cur=cur.includes(idx)?cur.filter(x=>x!==idx):noteTool==='erase'?cur:[...cur,idx];}
 if(cur.length===before.length&&cur.every(x=>before.includes(x)))return;
 (noteHistory[current.q.id]||=[]).push(before);
 setNoteSelection(cur);
}
document.addEventListener('click',e=>{
 const scrollBtn=e.target.closest('.chat-scroll-bottom');
 if(scrollBtn){const box=scrollBtn.closest('.chat-history-wrap')?.querySelector('.chat-history');if(box)scrollChatToBottom(box);return;}
 const refBtn=e.target.closest('[data-action="open-ref"]');
 if(refBtn){e.preventDefault();openRefPanel(refBtn.dataset.mod,refBtn.dataset.ref);return;}
 if(e.target.closest('[data-action="close-ref"]')){closeRefPanel();return;}
 const b=e.target.closest('[data-action]');if(!b)return;const {action,value}=b.dataset;
 if(action==='note-view'){const r=main.querySelector('.note-review');r.classList.toggle('show-transcript',value==='transcript');for(const v of main.querySelectorAll('.note-views button'))v.setAttribute('aria-pressed',String(v===b));return;}
 if(action==='decision'){const target=main.querySelector('.decision');target?.focus();target?.scrollIntoView({block:'start',behavior:'smooth'});return;}
 if(action==='tab'||action==='go'){closeRefPanel();go(value);return;}
 if(action==='prev-q'&&current&&current.qIndex>0){go(`${current.m.id}/${current.sceneIndex}/${current.qIndex-1}`);return;}
 if(action==='next-q'&&current&&current.qIndex<current.scene.questions.length-1){go(`${current.m.id}/${current.sceneIndex}/${current.qIndex+1}`);return;}
 if(action==='clear-note'&&current?.q?.multi){(noteHistory[current.q.id]||=[]).push(selections[current.q.id]||[]);setNoteSelection([]);return;}
 if(action==='undo-note'&&current?.q?.multi){const previous=noteHistory[current.q.id]?.pop();if(previous)setNoteSelection(previous);return;}
 if(action==='note-tool'){noteTool=value;for(const v of main.querySelectorAll('[data-action="note-tool"]'))v.setAttribute('aria-pressed',String(v===b));main.querySelector('.clinical-note-editor')?.classList.toggle('is-erasing',value==='erase');return;}
 if(action==='submit-note'&&current?.q?.multi){answers[current.q.id]=[...(selections[current.q.id]||[])];render(true,'.clinical-note h2');return;}
 if(action==='choose'&&current?.q){const n=Number(value);if(!current.q.choices[n])return;answers[current.q.id]=n;render(true);}
 else if(action==='retry'&&current?.q){delete answers[current.q.id];delete selections[current.q.id];delete noteHistory[current.q.id];delete order[current.q.id];render();}
 else if(action==='next'&&current){const {m,scene,sceneIndex,qIndex,q}=current;if(q&&answers[q.id]===undefined)return;if(qIndex<scene.questions.length-1)go(`${m.id}/${sceneIndex}/${qIndex+1}`);else{completed.add(scene.id);save();go(sceneIndex<m.scenes.length-1?`${m.id}/${sceneIndex+1}`:m.id+'/finish');}}
});
document.addEventListener('mouseup',e=>{
 const editor=e.target.closest('.clinical-note-editor');
 if(!editor||!current?.q?.multi||answers[current.q.id]!==undefined)return;
 const sel=window.getSelection();
 if(sel&&!sel.isCollapsed&&sel.rangeCount){
  const range=sel.getRangeAt(0);
  const hits=[...editor.querySelectorAll('.note-span[data-note-idx]')].filter(el=>range.intersectsNode(el)).map(el=>Number(el.dataset.noteIdx));
  if(hits.length){sel.removeAllRanges();toggleNoteIndices(hits);return;}
 }
 const span=e.target.closest('.note-span[data-note-idx]');
 if(span)toggleNoteIndices([Number(span.dataset.noteIdx)]);
});
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'){closeRefPanel();return;}
 if(e.target.closest?.('.question-nav')&&current?.scene?.questions?.length>1){
  if(e.key==='ArrowLeft'&&current.qIndex>0){e.preventDefault();go(`${current.m.id}/${current.sceneIndex}/${current.qIndex-1}`);return;}
  if(e.key==='ArrowRight'&&current.qIndex<current.scene.questions.length-1){e.preventDefault();go(`${current.m.id}/${current.sceneIndex}/${current.qIndex+1}`);return;}
 }
 if((e.key==='Enter'||e.key===' ')&&e.target.classList?.contains('note-span')&&e.target.dataset.noteIdx!==undefined){e.preventDefault();toggleNoteIndices([Number(e.target.dataset.noteIdx)]);}
});
document.addEventListener('submit',e=>{if(e.target.id!=='note-form'||!current?.q)return;e.preventDefault();answers[current.q.id]=[...new FormData(e.target).getAll('note-error')].map(Number);render(true);});
document.addEventListener('change',e=>{if(e.target.name==='note-error'&&current?.q)selections[current.q.id]=[...document.querySelectorAll('[name="note-error"]:checked')].map(x=>Number(x.value));});
tabs.addEventListener('keydown',e=>{const list=[...tabs.querySelectorAll('[role="tab"]')];const routes=['intro',...modules.map(m=>m.id)];const i=list.indexOf(document.activeElement);if(i<0)return;let n;if(e.key==='ArrowRight')n=(i+1)%list.length;else if(e.key==='ArrowLeft')n=(i+list.length-1)%list.length;else if(e.key==='Home')n=0;else if(e.key==='End')n=list.length-1;else return;e.preventDefault();pendingTabFocus=routes[n];go(routes[n]);});
document.querySelector('#reset').addEventListener('click',()=>{for(const s of activeModule.scenes){completed.delete(s.id);for(const q of s.questions){delete answers[q.id];delete selections[q.id];delete noteHistory[q.id];delete order[q.id];}}save();go(activeModule.id);});
function syncTheme(){const dark=document.documentElement.dataset.theme==='dark',b=document.querySelector('#theme-toggle'),label=dark?'Switch to light mode':'Switch to dark mode';b.setAttribute('aria-label',label);b.title=label;document.querySelector('meta[name="theme-color"]').content=dark?'#111715':'#173e35';}
document.querySelector('#theme-toggle').addEventListener('click',()=>{const t=document.documentElement.dataset.theme==='dark'?'light':'dark';document.documentElement.dataset.theme=t;try{localStorage.setItem('learning-with-ai-theme',t);}catch{/* Theme still switches without storage. */}syncTheme();});
syncTheme();
document.querySelector('#about').addEventListener('click',()=>go(activeModule.id+'/sources'));
document.querySelector('.skip').addEventListener('click',e=>{e.preventDefault();main.focus();});
document.addEventListener('scroll',e=>{
 if(e.target&&e.target.classList&&e.target.classList.contains('chat-history'))updateChatScrollButton(e.target);
},true);
window.addEventListener('resize',()=>main.querySelectorAll('.chat-history').forEach(updateChatScrollButton));
window.addEventListener('hashchange',()=>render());render();
