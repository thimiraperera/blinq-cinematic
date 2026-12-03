/* Integrations page only. Loads after common.js ($, $$, menus and popups).
   The search box and the category buttons filter the integration cards together; the "Popular" chips
   fill in the search, and integrations.html?q=xero arrives already searched. */
(function(){
 const q=$('#int-q'),cards=$$('.int-card'),cats=$$('.int-cats button'),count=$('#int-count'),empty=$('.int-empty');
 if(!q||!cards.length)return;
 let cat='all';
 const norm=s=>s.toLowerCase().replace(/\s+/g,' ').trim();
 cards.forEach(c=>c.dataset.text=norm(c.textContent+' '+(c.dataset.keywords||'')));
 const apply=()=>{
  const words=norm(q.value).split(' ').filter(Boolean);let n=0;
  cards.forEach(c=>{
   const show=(cat==='all'||c.dataset.cat===cat)&&words.every(w=>c.dataset.text.includes(w));
   c.hidden=!show;if(show)n++;
  });
  count.textContent=n===1?'1 integration':n+' integrations';
  empty.hidden=n>0;
  if(!n)empty.querySelector('span').textContent=q.value.trim();
 };
 const pick=b=>{cat=b.dataset.cat;cats.forEach(x=>x.setAttribute('aria-pressed',String(x===b)))};
 q.addEventListener('input',apply);
 cats.forEach(b=>b.addEventListener('click',()=>{pick(b);apply()}));
 $$('[data-q]').forEach(b=>b.addEventListener('click',()=>{
  q.value=b.dataset.q;pick(cats[0]);apply();
  $('.int-directory').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});
 }));
 const pre=new URLSearchParams(location.search).get('q');
 if(pre){q.value=pre;apply()}
})();

/* "Become an app partner": a popup with a short form. Sending opens the visitor's email app with the
   details filled in, like the contact popup; nothing is stored here. */
(function(){
 const dialog=$('#partner-dialog');if(!dialog)return;
 const form=dialog.querySelector('.contact-form'),done=dialog.querySelector('.contact-done');
 const sent=on=>{form.hidden=on;done.hidden=!on};
 document.addEventListener('click',e=>{
  if(!e.target.closest('[data-partner]')||e.ctrlKey||e.metaKey||e.shiftKey||e.button)return;
  e.preventDefault();closeMenus();
  $$('dialog[open]').forEach(d=>{if(d!==dialog)d.close()});
  sent(false);dialog.showModal();document.body.classList.add('modal-open');form.elements.name.focus();
 });
 form.addEventListener('submit',e=>{
  e.preventDefault();
  const f=Object.fromEntries(new FormData(form)),mail=document.createElement('a');
  const body=['App: '+f.app,'Website: '+f.website,'',f.message,'',f.name,f.email,f.company].join('\n');
  mail.href='mailto:support@blinq.com.au?subject='+encodeURIComponent('App partner: '+f.app)+'&body='+encodeURIComponent(body);
  mail.click();form.reset();sent(true);done.querySelector('.booking-finish').focus();
 });
 dialog.querySelector('.booking-close').addEventListener('click',()=>dialog.close());
 done.querySelector('.booking-finish').addEventListener('click',()=>dialog.close());
 dialog.addEventListener('close',()=>document.body.classList.remove('modal-open'));
 dialog.addEventListener('click',e=>{
  if(e.target!==dialog)return;
  const r=dialog.getBoundingClientRect();
  if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();
 });
})();
