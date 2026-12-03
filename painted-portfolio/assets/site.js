document.documentElement.classList.replace('no-js','js');
const nav=document.querySelector('.site-nav');
const toggle=document.querySelector('.menu-toggle');
function setMenu(open){nav?.setAttribute('data-open',String(open));toggle?.setAttribute('aria-expanded',String(open));}
toggle?.addEventListener('click',()=>setMenu(toggle.getAttribute('aria-expanded')!=='true'));
document.addEventListener('keydown',event=>{if(event.key==='Escape'&&toggle?.getAttribute('aria-expanded')==='true'){setMenu(false);toggle.focus();}});
document.addEventListener('click',event=>{if(nav&&!nav.contains(event.target))setMenu(false);});
const dialog=document.querySelector('.art-dialog');
const openArt=document.querySelectorAll('[data-open-art]');
let lastArtTrigger;
for(const trigger of openArt){trigger.addEventListener('click',()=>{lastArtTrigger=trigger;dialog?.showModal();});}
dialog?.querySelector('[data-close-art]')?.addEventListener('click',()=>dialog.close());
dialog?.addEventListener('click',event=>{if(event.target===dialog){const r=dialog.getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)dialog.close();}});
dialog?.addEventListener('close',()=>lastArtTrigger?.focus());
const copy=document.querySelector('[data-copy-email]');
copy?.addEventListener('click',async()=>{const status=document.querySelector('#copy-status');try{await navigator.clipboard.writeText(copy.dataset.copyEmail);status.textContent='Email address copied.';copy.querySelector('span').textContent='Copied';setTimeout(()=>{copy.querySelector('span').textContent='Copy email';},2500);}catch{status.textContent='Please select the email address above to copy it, or open your email app using the link.';}});
