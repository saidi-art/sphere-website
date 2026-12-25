/* Shared behaviour for the Wallet pages: strings, theme, icons, cards. */
(function(){
const S=window.STR||{};
const t=(k,v)=>{let s=S[k]||k;if(v)for(const x in v)s=s.split('{'+x+'}').join(v[x]);return s};
window.t=t;

/* Language and direction. Production: the site picks the language and sets <html lang dir>.
   Test only: add ?dir=rtl to preview the right-to-left layout. */
const q=new URLSearchParams(location.search);
if(q.get('dir')==='rtl'){document.documentElement.dir='rtl'}

/* Theme: follows the device, a manual choice is remembered. */
const root=document.documentElement;
let saved=null;try{saved=localStorage.getItem('sphere-theme')}catch(e){}
const sys=matchMedia('(prefers-color-scheme: dark)').matches?'night':'day';
root.dataset.theme=q.get('theme')||saved||sys;
window.toggleTheme=function(){root.dataset.theme=/night|dark/.test(root.dataset.theme)?'day':'night';try{localStorage.setItem('sphere-theme',root.dataset.theme)}catch(e){}};

/* Sphere stroke icons */
const P={
wallet:'<rect x="3" y="6" width="18" height="13" rx="3"/><path d="M3 10h18M16 14.5h2"/><path d="M6 6l9-2.5 2 2.5"/>',
card:'<rect x="6" y="3" width="12" height="18" rx="2.5"/><circle cx="12" cy="10" r="2.6"/><path d="M9 16h6"/>',
share:'<circle cx="18" cy="5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="19" r="2.5"/><path d="M8.2 10.9l7.6-4.6M8.2 13.1l7.6 4.6"/>',
link:'<path d="M10 14a4 4 0 0 0 5.66 0l3-3a4 4 0 0 0-5.66-5.66l-1 1"/><path d="M14 10a4 4 0 0 0-5.66 0l-3 3a4 4 0 0 0 5.66 5.66l1-1"/>',
download:'<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>',
person:'<circle cx="12" cy="8" r="4"/><path d="M4 20.5c1.5-4 4.5-6 8-6s6.5 2 8 6"/>',
gift:'<rect x="3.5" y="9" width="17" height="11.5" rx="2"/><path d="M3.5 13h17M12 9v11.5"/><path d="M12 9c-1.5-3.5-6-4-6-1.5S9 9 12 9zM12 9c1.5-3.5 6-4 6-1.5S15 9 12 9z"/>',
check:'<path d="M5 12.5l4.5 4.5L19 7"/>',
once:'<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5v5l3 2"/>',
self:'<circle cx="12" cy="12" r="8.5"/><path d="M6 6l12 12"/>',
plus:'<circle cx="12" cy="12" r="8.5"/><path d="M12 8v8M8 12h8"/>',
cal:'<rect x="3.5" y="5" width="17" height="15" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
stack:'<rect x="6" y="3" width="12" height="9" rx="2"/><rect x="4" y="7" width="16" height="9" rx="2"/><rect x="2.5" y="11" width="19" height="10" rx="2.5"/>',
shield:'<path d="M12 3l7 3v5c0 5-3 8.5-7 10-4-1.5-7-5-7-10V6z"/>',
eye:'<path d="M2 12s3.6-6.5 10-6.5S22 12 22 12s-3.6 6.5-10 6.5S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
trash:'<path d="M4 7h16M9 7V4.5h6V7M6.5 7l1 13h9l1-13"/>',
copy:'<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>',
open:'<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>',
phone:'<rect x="6.5" y="2.5" width="11" height="19" rx="2.5"/><path d="M10.5 18.5h3"/>',
info:'<circle cx="12" cy="12" r="8.5"/><path d="M12 11v5"/><circle cx="12" cy="8" r=".6" fill="currentColor"/>',
sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4"/>',
moon:'<path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/>',
arrow:'<path d="M5 12h14M13 6l6 6-6 6"/>',
};
window.icon=(n,sw=1.9)=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[n]}</svg>`;

window.DESIGNS=['Emerald','Brass','Dawn','Lagoon','Dusk'];
/* A card element. opts: {code, given:'12 JAN'} */
window.makeCard=function(design,opts={}){
  const d=document.createElement('div');d.innerHTML=window.SPHERE_CARDS[design];const c=d.firstElementChild;
  c.classList.add('card');
  const n=DESIGNS.indexOf(design)+1;
  c.setAttribute('role','img');c.setAttribute('aria-label',t('card_alt',{n,design:t('design_'+design)}));
  if(opts.code){const k=c.querySelector('.wc-code');if(k)k.textContent=opts.code}
  if(opts.given){const k=c.querySelector('.wc-code');if(k)k.classList.add('given');
    const seal=document.createElement('div');seal.className='seal';seal.textContent=t('card_given',{date:opts.given});
    const m=(k.getAttribute('style')||'').match(/inset 0 0 0 1px (#[0-9A-Fa-f]{6})/);seal.style.color=m?m[1]:getComputedStyle(c).color;c.appendChild(seal)}
  return c;
};
window.applyStrings=function(scope=document){
  scope.querySelectorAll('[data-s]').forEach(e=>{const n=e.dataset.n;e.textContent=t(e.dataset.s,n?{n}:null)});
  scope.querySelectorAll('[data-sa]').forEach(e=>{const [attr,k]=e.dataset.sa.split(':');e.setAttribute(attr,t(k))});
  scope.querySelectorAll('[data-i]').forEach(e=>{e.innerHTML=icon(e.dataset.i)});
};
document.addEventListener('DOMContentLoaded',()=>{
  const tg=document.querySelector('.tgl');
  const paint=()=>{if(tg)tg.innerHTML=icon(/night|dark/.test(root.dataset.theme)?'sun':'moon')};
  if(tg){tg.addEventListener('click',()=>{toggleTheme();paint()});paint()}
});
})();
