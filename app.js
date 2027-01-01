'use strict';
const $=id=>document.getElementById(id), all=s=>[...document.querySelectorAll(s)];
const cats=['Data visualization','Data cleaning','Poster design','Bioinformatics'],links=['data-visualization','data-cleansing','poster-design','bioinformatics'],rates=[25,27.5,20,25],money=x=>'$'+(Math.round(x*100)/100).toFixed(2).replace(/\.00$/,'');
const offers=[
['Scientific figures','One graph from a clean table. Get a high-resolution PNG, a vector PDF and the Python or R script to update it.',0,1,3,'M6 6V43H44 M11 32L20 19L29 25L41 9 M11 37L21 31L31 36L41 25'],
['Data cleaning','One spreadsheet of up to 100 rows and 10 columns. Receive a cleaned CSV, a log of changes and one summary chart.',1,1,3,'M6 6H43V27M26 41H6V6M6 16H43M6 26H27M17 6V41M29 35L35 41L45 28'],
['Posters & slides','One conference poster or up to five slides from your final content. Includes editable PowerPoint and print-ready PDF files.',2,2,3,'M5 6H43V35H5ZM24 35V44M16 44H32M12 14H29M12 20H21M12 26H21M27 27V22M32 27V18M37 27V15'],
['Bulk RNA-seq report','One comparison from an existing count matrix. Includes quality checks, expression tables, figures, documented code and a short report.',3,10,5,'M7 6C7 24 41 24 41 43M41 6C41 24 7 24 7 43M9 12H39M15 18H33M15 31H33M9 37H39'],
['Single-cell analysis','Explore an existing expression dataset. Review quality metrics, cell clusters, annotations and marker tables with reproducible code.',3,20,7,'M22 6A16 16 0 1 0 22 38A16 16 0 1 0 22 6M22 15A7 7 0 1 0 22 29A7 7 0 1 0 22 15M36 28A8 8 0 1 1 29 36'],
['Cross-study analysis','Compare results across public studies. Get harmonized tables, comparison plots and an evidence summary with limitations.',3,25,10,'M4 14L24 4L44 14L24 24ZM4 24L24 34L44 24M4 34L24 44L44 34']
];
const price=i=>money(rates[offers[i][2]]*.92*offers[i][3]);
offers.forEach(([name,body,cat,h,d,path],i)=>{
 $('offers').insertAdjacentHTML('beforeend',`<article><svg viewBox="0 0 48 48" aria-hidden="true"><path d="${path}"/></svg><h3>${name}</h3><p>${body}</p><div class="row"><div><strong>${price(i)}</strong><small>${d} days · ${h}h estimate</small></div><button data-open="${i}" aria-label="Order ${name}">Order ↗</button></div></article>`)
});
cats.forEach((c,i)=>{$('specialty').add(new Option(c+' · '+money(rates[i]*.92)+'/hour',i));$('rates').insertAdjacentHTML('beforeend',`<div><a href="https://www.freelancer.com/hire/${links[i]}">${c} ↗</a> · Median ${money(rates[i])}/hr · Our rate ${money(rates[i]*.92)}/hr</div>`)});
all('.tabs button').forEach((b,i)=>b.onclick=()=>{all('.tabs button').forEach(x=>x.setAttribute('aria-pressed',x===b));all('#offers article').forEach((x,j)=>x.hidden=i===1?j>=3:i===2?j<3:false)});
const faq=[
['How do I place an order?','Choose Order on any service and send a short brief. I’ll review the scope, confirm the price and agree on a start date with you. The request itself is free.'],
['Can we talk before I order?','Yes. Request a free 10-minute Google Meet in your local time. I’ll confirm availability or suggest another time by email and send a meeting link.'],
['Can you sign my institution’s NDA?','Yes, subject to review. Select the NDA option and wait for a reply before sending documents. We can use an institutional agreement or adapt the printable draft.'],
['What should I send first?','A general goal, the kind of file you have, approximate size and deadline. Keep personal identifiers, unpublished findings, patient information and credentials out of the request.'],
['How will we exchange confidential files?','We agree on an institution-approved transfer channel, who has access, retention and deletion before work begins. Never send sensitive data through this page.'],
['Can I order a custom service?','Choose a specialty and estimate the hours in the custom calculator. If you’re unsure, use the free call. The written proposal confirms the final fee before work begins.'],
['What does the price include?','Each card describes the deliverables for its estimated scope. Figure, cleaning and design packages include one revision. Analysis packages include two. New tasks need an agreed quote.'],
['When does delivery start?','The timeline starts once we agree on scope, have the required files and confirm the initial payment. The time listed is an estimate in calendar days.'],
['How do I pay?','Prices are in USD. We agree on an invoice and payment method by email. The usual split is 50% to start and 50% after review. This website does not collect payment details.'],
['Can I cancel or change the scope?','Contact me as early as possible. We agree on cancellation terms in the proposal. I confirm any changes to costs and timing before doing additional work.'],
['Will I receive source files?','Yes, figure packages include scripts and scientific design includes editable PowerPoint. Analysis projects include code and a methods summary. Third-party data may have redistribution restrictions.'],
['Can you guarantee significant results?','No. I report findings, uncertainty and limitations even when the results do not support the initial hypothesis.'],
['Do you provide medical or academic writing services?','No clinical advice, diagnoses, fabricated results or completion of assessed coursework. Poster design uses your own finished research content.'],
['Can you work with international teams?','Yes. I work remotely from Lahore, Pakistan (UTC+5), and communicate in English. Include your deadline and time zone in the request.']
];faq.forEach(([q,a])=>$('questions').insertAdjacentHTML('beforeend',`<details><summary>${q}</summary><p>${a}</p></details>`));
let mode,sequence=0;const modal=$('modal'),email='evagenesis.bio@gmail.com';
function total(){let n=$('hours').valueAsNumber,r=rates[$('specialty').selectedIndex]*.92;$('total').textContent=$('hours').checkValidity()?money(r*n)+' estimated · '+n+' h × '+money(r):'Choose 1–200 whole hours'}
$('hours').oninput=$('specialty').onchange=total;
function openForm(k){
 sequence++;mode=k;$('alternative').open=false;
 $('hours').disabled=k!=='custom';$('start').disabled=k!=='meet';
 $('brief').required=k!=='meet';$('brief').placeholder=k==='meet'?'Optional topic for the call':'Your goal, file types and preferred deadline. No sensitive details.';$('order').reset();$('status').replaceChildren();$('brief').setCustomValidity('');$('start').setCustomValidity('');
 $('policyText').hidden=k!=='privacy';$('order').hidden=k==='privacy';$('estimate').hidden=k!=='custom';$('meeting').hidden=k!=='meet';$('start').required=k==='meet';$('sign').checked=$('sign').disabled=k==='nda';
 $('heading').textContent=({meet:'Free 10-minute call',custom:'Custom quote',nda:'Request an NDA',privacy:'Privacy notice'})[k]||offers[k][0];
 $('scope').textContent=offers[k]?price(k)+' · '+offers[k][4]+' days · '+offers[k][1]:({meet:'Propose a time for a 10-minute Google Meet.',nda:'Tell me whether you prefer your institutional form or the Evagenesis draft. No confidential details yet.'})[k]||'';
 $('zone').textContent=Intl.DateTimeFormat().resolvedOptions().timeZone+' · Subject to confirmation';total();modal.showModal();modal.scrollTop=0
}
all('[data-open]').forEach(b=>b.onclick=()=>openForm(b.dataset.open));$('policy').onclick=()=>openForm('privacy');$('close').onclick=()=>modal.close();modal.onclick=e=>{if(e.target===modal&&e.clientX<modal.getBoundingClientRect().left)modal.close()};
$('menu').onclick=()=>$('menu').setAttribute('aria-expanded',$('nav').classList.toggle('open'));$('nav').onclick=()=>{$('nav').classList.remove('open');$('menu').setAttribute('aria-expanded','false')};
$('start').oninput=()=>$('start').setCustomValidity('');$('brief').oninput=()=>$('brief').setCustomValidity('');
$('calendar').onclick=()=>{
 const start=new Date($('start').value);
 if(!(start.getTime()>Date.now())){$('start').setCustomValidity('Choose a future time.');$('start').reportValidity();return}
 const stamp=d=>d.toISOString().replace(/[-:]/g,'').slice(0,15)+'Z';
 const params=new URLSearchParams({action:'TEMPLATE',text:'Evagenesis Biosciences · 10-minute consultation',dates:stamp(start)+'/'+stamp(new Date(start.getTime()+600000)),add:email,details:'Proposed consultation. Please confirm availability and send a Google Meet link.'});
 open('https://calendar.google.com/calendar/render?'+params,'_blank','noopener,noreferrer');
};
$('order').onsubmit=async e=>{
 e.preventDefault();const date=new Date($('start').value);
 if(mode==='meet'&&!(date.getTime()>Date.now())){$('start').setCustomValidity('Choose a future time.');$('start').reportValidity();return}
 if(mode!=='meet'&&!$('brief').value.trim()){$('brief').setCustomValidity('Please describe your request.');$('brief').reportValidity();return}
 let subject='Evagenesis | '+(offers[mode]?'Order request | ':'')+$('heading').textContent;
 let body=[$('person').value.trim(),$('email').value,$('heading').textContent,$('scope').textContent,mode==='meet'?$('start').value+' '+$('zone').textContent+' / '+date.toISOString():'',mode==='custom'?cats[$('specialty').selectedIndex]+' · '+$('total').textContent:'',$('sign').checked?'NDA required before sharing data':'',$('brief').value.trim()].filter(Boolean).join('\n\n');
 const seq=++sequence;let status=$('status');status.replaceChildren();
 const url='mailto:'+email+'?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body);
 if($('website').value)return;
 const method=e.submitter?.id||'submit';
 function showDraft(message){
  const copy=document.createElement('textarea');copy.readOnly=true;copy.setAttribute('aria-label','Copy your request');copy.value=subject+'\n\n'+body;
  status.replaceChildren(message,copy);status.scrollIntoView({block:'nearest'});return copy
 }
 if(method==='submit'){
  open('https://mail.google.com/mail/?'+new URLSearchParams({view:'cm',fs:'1',to:email,su:subject,body}),'_blank','noopener,noreferrer');
  showDraft('Press Send in Gmail to finish. If Gmail didn’t open, copy this request and email it to '+email+'.');return
 }
 if(method==='other'){showDraft('Press Send in your email app. If it didn’t open, copy the request below.');location.href=url;return}
 if(method==='copy'){
  const copy=showDraft('Select and copy the request below.');copy.select();
  try{await navigator.clipboard.writeText(copy.value);status.firstChild.textContent='Copied. Paste into an email to '+email+' and press Send.'}catch{}return
 }
 const send=$('automatic');
 if(send.disabled)return;
 send.disabled=true;status.textContent='Sending your request…';
 const ctrl=new AbortController(),timer=setTimeout(()=>ctrl.abort(),8000);
 const payload={name:$('person').value.trim(),email:$('email').value.trim(),message:body,_subject:subject,_template:'table',_honey:''};
 try{
  const response=await fetch('https://formsubmit.co/ajax/'+email,{method:'POST',headers:{Accept:'application/json','Content-Type':'application/json'},body:JSON.stringify(payload),credentials:'omit',signal:ctrl.signal});
  const result=await response.json();
  if(sequence!==seq)return;
  if(!response.ok||String(result.success)!=='true'||/activat|confirm your email/i.test(result.message||''))throw Error('Unconfirmed');
  status.textContent='FormSubmit accepted your request. I’ll follow up by email to confirm the details. No payment or booking has been made.';

 }catch{
  if(sequence!==seq)return;
  const a=document.createElement('a');a.href=url;a.textContent='Send this request by email';
  const copy=document.createElement('textarea');copy.readOnly=true;copy.setAttribute('aria-label','Copy your request');copy.value=subject+'\n\n'+body;
  status.replaceChildren('Delivery could not be confirmed. ',a,' or copy the details below to '+email+'.',copy)
 }finally{clearTimeout(timer);send.disabled=false;if(sequence===seq)status.scrollIntoView({block:'nearest'})}
};
for(let id of ['scatter','heat']){
 let shapes='',n=21,r=()=>((n=n*16807%2147483647)/2147483647);
 for(let i=0;i<680;i++){let x=r()*540-270,y=226-Math.pow(Math.abs(x)/270,1.5)*r()*210;
 shapes+=id==='scatter'?`<circle cx="${x+300}" cy="${y-r()*27}" r="${r()*3+1}" opacity="${r()*.7+.25}" fill="${y>160?'#779096':x<0?'#77abff':'#75f1cd'}"/>`:`<rect x="${26+i%34*16.2}" y="${20+Math.floor(i/34)*10.5}" width="14" height="9" opacity="${r()*.8+.15}" fill="${Math.sin(i%34/4+i/245+r()*2)>0?'#78f6cf':'#5789e1'}"/>`}
 $(id).innerHTML='<svg aria-hidden="true" viewBox="0 0 600 250"><rect width="600" height="250" fill="#102d34"/>'+shapes+'</svg>'
}
