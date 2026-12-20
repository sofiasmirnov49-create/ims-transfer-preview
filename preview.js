(()=>{
const toggle=document.querySelector('.ims-menu-toggle'),menu=document.querySelector('.ims-menu')
function expand(open){menu.classList.toggle('ims-menu-open',open);toggle.setAttribute('aria-expanded',String(open))}
toggle.onclick=()=>expand(toggle.getAttribute('aria-expanded')!=='true')
document.addEventListener('keydown',e=>{if(e.key==='Escape')expand(false)})
document.addEventListener('click',e=>{if(!toggle.contains(e.target))expand(false)})
const form=document.querySelector('#ims-quick-lead')
if(form){
 form.onsubmit=e=>e.preventDefault()
 const extra={ru:['Дополнительные пожелания (необязательно)','Пассажиры, багаж, номер рейса, детские кресла. Для экскурсии: продолжительность, язык гида и интересы.','Запросить стоимость экскурсии'],en:['Additional details (optional)','Passengers, luggage, flight number, child seats. For tours: duration, guide language and interests.','Request a tour quote'],et:['Lisainfo (valikuline)','Reisijad, pagas, lennunumber, lapseistmed. Ekskursioon: kestus, giidi keel ja huvid.','Küsi ekskursiooni pakkumist'],fi:['Lisätiedot (valinnainen)','Matkustajat, matkatavarat, lennon numero, lastenistuimet. Retki: kesto, oppaan kieli ja kiinnostuksen kohteet.','Pyydä retkitarjous']};

 const fields=form.elements
 
    const params = new URLSearchParams(location.search)
    const isTour = params.get('service')==='tour'
    if(isTour)document.querySelector('h1').textContent=extra[document.documentElement.lang][2]
    const cities = {riga:'Riga', narva:'Narva', tartu:'Tartu', parnu:'Pärnu', vilnius:'Vilnius', kuressaare:'Kuressaare', luhamaa:'Luhamaa'}
    const route = params.get('route') || ''
    const city = route.match(/^tallinn-to-([a-z]+)-transfer$/)?.[1]
    if (Object.hasOwn(cities,city)) {
      fields.pickup.value='Tallinn'
      fields.destination.value=cities[city]
    }
    if (route==='tallinn-airport-transfer') fields.pickup.value='Tallinn Airport'
    if (isTour) fields.notes.value=(params.get('tour')||'').slice(0,200)
    for (const key of ['origin','pickup','destination','vehicle','date','time']) {
      const field=fields[key==='origin'?'pickup':key]
      if (params.get(key)) field.value=params.get(key).slice(0,200)
    }
    const updateDate=()=>{
      fields.date.min=new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/Tallinn'}).format(new Date())
    }
    updateDate()
    window.addEventListener('focus',updateDate)
    
}
;
const names={"tll":["Tallinn Airport","TLL","Tallinna lennujaam","Аэропорт Таллина","Аэропорт Таллинна","Tallinnan lentoasema","Tallinn Lennujaam","Lennart Meri Tallinn Airport"],"old":["Tallinn Old Town","Vanalinn","Старый город","Старый город Таллина","Tallinna vanalinn","Old Town","Tallinnan vanhakaupunki"],"port":["Port of Tallinn","Tallinna Sadam","Порт Таллина","Tallinn Port","Tallinnan satama"],"tallinn":["Tallinn","Таллин","Таллинн","Tallinna","Таллин центр","Tallinn city centre","Tallinn city center"],"tartu":["Tartu","Тарту"],"riga":["Riga","Rīga","Riia","Рига","Riika"],"narva":["Narva","Нарва"],"parnu":["Pärnu","Parnu","Пярну"],"kuressaare":["Kuressaare","Курессааре"],"vilnius":["Vilnius","Вильнюс"],"luhamaa":["Luhamaa","Лухамаа"],"keila":["Keila","Кейла"]},prices={"tll,old,standard":{"distanceKm":4.7,"durationMinutes":15,"fareEur":20},"tll,old,business":{"distanceKm":4.7,"durationMinutes":15,"fareEur":30},"tll,old,minibus":{"distanceKm":4.7,"durationMinutes":15,"fareEur":35},"tll,old,minibusBusiness":{"distanceKm":4.7,"durationMinutes":15,"fareEur":50},"tll,port,standard":{"distanceKm":5.9,"durationMinutes":16,"fareEur":20},"tll,port,business":{"distanceKm":5.9,"durationMinutes":16,"fareEur":30},"tll,port,minibus":{"distanceKm":5.9,"durationMinutes":16,"fareEur":35},"tll,port,minibusBusiness":{"distanceKm":5.9,"durationMinutes":16,"fareEur":50},"tll,tallinn,standard":{"distanceKm":4.1,"durationMinutes":12,"fareEur":20},"tll,tallinn,business":{"distanceKm":4.1,"durationMinutes":12,"fareEur":30},"tll,tallinn,minibus":{"distanceKm":4.1,"durationMinutes":12,"fareEur":35},"tll,tallinn,minibusBusiness":{"distanceKm":4.1,"durationMinutes":12,"fareEur":50},"tll,tartu,standard":{"distanceKm":176.1,"durationMinutes":118,"fareEur":150},"tll,tartu,business":{"distanceKm":176.1,"durationMinutes":118,"fareEur":168},"tll,tartu,minibus":{"distanceKm":176.1,"durationMinutes":118,"fareEur":177},"tll,tartu,minibusBusiness":{"distanceKm":176.1,"durationMinutes":118,"fareEur":203},"tll,riga,standard":{"distanceKm":354,"durationMinutes":259,"fareEur":301},"tll,riga,business":{"distanceKm":354,"durationMinutes":259,"fareEur":337},"tll,riga,minibus":{"distanceKm":354,"durationMinutes":259,"fareEur":355},"tll,riga,minibusBusiness":{"distanceKm":354,"durationMinutes":259,"fareEur":408},"tll,narva,standard":{"distanceKm":208.9,"durationMinutes":145,"fareEur":178},"tll,narva,business":{"distanceKm":208.9,"durationMinutes":145,"fareEur":199},"tll,narva,minibus":{"distanceKm":208.9,"durationMinutes":145,"fareEur":209},"tll,narva,minibusBusiness":{"distanceKm":208.9,"durationMinutes":145,"fareEur":241},"tll,parnu,standard":{"distanceKm":177.5,"durationMinutes":123,"fareEur":151},"tll,parnu,business":{"distanceKm":177.5,"durationMinutes":123,"fareEur":169},"tll,parnu,minibus":{"distanceKm":177.5,"durationMinutes":123,"fareEur":178},"tll,parnu,minibusBusiness":{"distanceKm":177.5,"durationMinutes":123,"fareEur":205},"tll,kuressaare,standard":{"distanceKm":217.9,"durationMinutes":257,"fareEur":186},"tll,kuressaare,business":{"distanceKm":217.9,"durationMinutes":257,"fareEur":208},"tll,kuressaare,minibus":{"distanceKm":217.9,"durationMinutes":257,"fareEur":218},"tll,kuressaare,minibusBusiness":{"distanceKm":217.9,"durationMinutes":257,"fareEur":251},"tll,vilnius,standard":{"distanceKm":641.5,"durationMinutes":462,"fareEur":546},"tll,vilnius,business":{"distanceKm":641.5,"durationMinutes":462,"fareEur":610},"tll,vilnius,minibus":{"distanceKm":641.5,"durationMinutes":462,"fareEur":642},"tll,vilnius,minibusBusiness":{"distanceKm":641.5,"durationMinutes":462,"fareEur":738},"tll,keila,standard":{"distanceKm":37.5,"durationMinutes":29,"fareEur":32},"tll,keila,business":{"distanceKm":37.5,"durationMinutes":29,"fareEur":36},"tll,keila,minibus":{"distanceKm":37.5,"durationMinutes":29,"fareEur":38},"tll,keila,minibusBusiness":{"distanceKm":37.5,"durationMinutes":29,"fareEur":50},"tallinn,tartu,standard":{"distanceKm":179.3,"durationMinutes":124,"fareEur":153},"tallinn,tartu,business":{"distanceKm":179.3,"durationMinutes":124,"fareEur":171},"tallinn,tartu,minibus":{"distanceKm":179.3,"durationMinutes":124,"fareEur":180},"tallinn,tartu,minibusBusiness":{"distanceKm":179.3,"durationMinutes":124,"fareEur":207},"tallinn,riga,standard":{"distanceKm":357.2,"durationMinutes":265,"fareEur":304},"tallinn,riga,business":{"distanceKm":357.2,"durationMinutes":265,"fareEur":340},"tallinn,riga,minibus":{"distanceKm":357.2,"durationMinutes":265,"fareEur":358},"tallinn,riga,minibusBusiness":{"distanceKm":357.2,"durationMinutes":265,"fareEur":411},"tallinn,narva,standard":{"distanceKm":210.5,"durationMinutes":146,"fareEur":179},"tallinn,narva,business":{"distanceKm":210.5,"durationMinutes":146,"fareEur":200},"tallinn,narva,minibus":{"distanceKm":210.5,"durationMinutes":146,"fareEur":211},"tallinn,narva,minibusBusiness":{"distanceKm":210.5,"durationMinutes":146,"fareEur":243},"tallinn,parnu,standard":{"distanceKm":169.1,"durationMinutes":130,"fareEur":144},"tallinn,parnu,business":{"distanceKm":169.1,"durationMinutes":130,"fareEur":161},"tallinn,parnu,minibus":{"distanceKm":169.1,"durationMinutes":130,"fareEur":170},"tallinn,parnu,minibusBusiness":{"distanceKm":169.1,"durationMinutes":130,"fareEur":195},"tallinn,kuressaare,standard":{"distanceKm":216.6,"durationMinutes":259,"fareEur":185},"tallinn,kuressaare,business":{"distanceKm":216.6,"durationMinutes":259,"fareEur":206},"tallinn,kuressaare,minibus":{"distanceKm":216.6,"durationMinutes":259,"fareEur":217},"tallinn,kuressaare,minibusBusiness":{"distanceKm":216.6,"durationMinutes":259,"fareEur":250},"tallinn,vilnius,standard":{"distanceKm":644.7,"durationMinutes":468,"fareEur":548},"tallinn,vilnius,business":{"distanceKm":644.7,"durationMinutes":468,"fareEur":613},"tallinn,vilnius,minibus":{"distanceKm":644.7,"durationMinutes":468,"fareEur":645},"tallinn,vilnius,minibusBusiness":{"distanceKm":644.7,"durationMinutes":468,"fareEur":742}}
const normalize=s=>s.trim().toLowerCase().normalize('NFD').replace(/\p{M}/gu,'')
const lookup=s=>Object.keys(names).find(k=>names[k].some(v=>normalize(s)===normalize(v)))
function sample({origin,destination,vehicle}){
 const a=lookup(origin),b=lookup(destination)
 return prices[[a,b,vehicle]]||prices[[b,a,vehicle]]||{}
}
;
(()=>{'use strict';
const tools=document.querySelector('.ims-floating-tools'),details=document.querySelector('.ims-floating-contacts'),dialog=document.querySelector('#ims-floating-calculator'),form=document.querySelector('#ims-floating-quote');
if(!tools||!dialog||!form)return;
const trigger=document.querySelector('.ims-floating-calc'),close=dialog.querySelector('.ims-calculator-close'),result=dialog.querySelector('.ims-calculator-result'),next=dialog.querySelector('.ims-calculator-book'),submit=form.querySelector('button'),copy=JSON.parse(form.dataset.copy);
let sequence=0,controller;
trigger.addEventListener('click',()=>{details.open=false;dialog.showModal();});
close.addEventListener('click',()=>dialog.close());
dialog.addEventListener('close',()=>trigger.focus());
dialog.addEventListener('click',e=>{if(e.target!==dialog)return;const b=dialog.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)dialog.close();});
document.addEventListener('click',e=>{if(!details.contains(e.target))details.open=false;});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&details.open){details.open=false;details.querySelector('summary').focus();}});
form.addEventListener('input',()=>{sequence++;if(controller)controller.abort();submit.disabled=false;result.textContent='';next.hidden=true;});
form.addEventListener('submit',async e=>{e.preventDefault();if(!form.reportValidity())return;
const n=++sequence,data=Object.fromEntries(new FormData(form));controller=new AbortController();submit.disabled=true;result.textContent=copy[9];next.hidden=true;
try{const q=sample(data),response={ok:!!q.fareEur};if(n!==sequence)return;
if(!response.ok || !Number.isFinite(q.fareEur)) result.textContent=copy[14]; else
result.textContent=copy[10]+': €'+q.fareEur+' · '+copy[11]+': '+q.distanceKm+' km · '+copy[12]+': '+q.durationMinutes+' min';
if(q.mapData){const credit=document.createElement('a');credit.href='https://www.openstreetmap.org/copyright';credit.textContent=' © OpenStreetMap';credit.target='_blank';credit.rel='noopener';const edit=credit.cloneNode();edit.href='https://www.openstreetmap.org/fixthemap';edit.textContent=' · Fix the map';result.append(credit,edit);}
const url=new URL(next.dataset.booking,location.origin);for(const key of ['origin','destination','vehicle'])url.searchParams.set(key,data[key]);url.hash='ims-quick-lead';next.href=url.href;next.hidden=false;
}catch(error){if(n===sequence&&error.name!=='AbortError')result.textContent=copy[14];}finally{if(n===sequence)submit.disabled=false;}
});
})();

;

(()=>{
 const language=document.documentElement.lang||'en';
 const fallback={en:'Suggestions unavailable. Enter the full address.',et:'Soovitused pole saadaval. Sisestage täielik aadress.',ru:'Подсказки недоступны. Введите полный адрес.',fi:'Ehdotuksia ei ole saatavilla. Kirjoita koko osoite.'};
 
 let serial=0;
 function bind(input){
 if(input.dataset.imsSuggestions)return;input.dataset.imsSuggestions='1';input.autocomplete='off';
 const box=document.createElement('div');box.className='ims-address-options';box.hidden=true;box.id='ims-address-'+(++serial);box.setAttribute('role','listbox');input.after(box);input.setAttribute('aria-controls',box.id);input.setAttribute('aria-expanded','false');input.setAttribute('aria-autocomplete','list');
 let timer,controller,generation=0,items=[],index=-1,selecting=false;
 function hide(){box.hidden=true;input.setAttribute('aria-expanded','false');}
    function dismiss(){clearTimeout(timer);generation++;if(controller)controller.abort();hide();}
 function position(){box.style.position='relative';box.style.left='auto';box.style.top='auto';box.style.width='100%';}
 function choose(value){clearTimeout(timer);generation++;if(controller)controller.abort();input.value=value;hide();selecting=true;try{input.dispatchEvent(new Event('input',{bubbles:true}));input.dispatchEvent(new Event('change',{bubbles:true}));}finally{selecting=false;}input.focus();}
 input.addEventListener('input',()=>{
 if(selecting)return;
 clearTimeout(timer);generation++;const current=generation;if(controller)controller.abort();hide();const value=input.value.trim();if(value.length<3)return;
 timer=setTimeout(async()=>{controller=new AbortController();try{const response={ok:true},data={suggestions:Object.values(names).flat().filter(n=>normalize(n).startsWith(normalize(value))).slice(0,5)};if(current!==generation||document.activeElement!==input)return;box.replaceChildren();items=[];index=-1;
 if(!response.ok){const message=document.createElement('small');message.textContent=fallback[language]||fallback.en;box.append(message);}else{for(const text of data.suggestions||[]){const button=document.createElement('button');button.type='button';button.setAttribute('role','option');button.textContent=text;button.addEventListener('pointerdown',e=>e.preventDefault());button.addEventListener('click',()=>choose(text));box.append(button);items.push(button);}if(items.length&&data.mapData){const credit=document.createElement('a');credit.href='https://www.openstreetmap.org/copyright';credit.target='_blank';credit.rel='noopener';credit.textContent='© OpenStreetMap';box.append(credit);}}
 if(box.childNodes.length){position();box.hidden=false;input.setAttribute('aria-expanded','true');}
 }catch(error){if(error.name!=='AbortError'&&current===generation)hide();}},350);
 });
 input.addEventListener('keydown',e=>{if(e.key==='Escape'){dismiss();return;}if(box.hidden||!items.length)return;if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();index=(index+(e.key==='ArrowDown'?1:-1)+items.length)%items.length;items[index].focus();}});
 box.addEventListener('keydown',e=>{if(e.key==='Escape'){dismiss();input.focus();}if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();index=(index+(e.key==='ArrowDown'?1:-1)+items.length)%items.length;items[index].focus();}});
 document.addEventListener('pointerdown',e=>{if(e.target!==input&&!box.contains(e.target))hide();});window.addEventListener('resize',position);window.addEventListener('scroll',()=>{if(!box.hidden)position();},true);
 }
 function eligible(e){return e.tagName==='INPUT'&&/^(origin|destination|pickup|stop\d+)$/.test(e.name);}
 document.querySelectorAll('input').forEach(e=>{if(eligible(e))bind(e);});document.addEventListener('focusin',e=>{if(eligible(e.target))bind(e.target);});
})();

;
(()=>{
const lang=(document.documentElement.lang||'en').slice(0,2);
 if(!['en','et','ru','fi'].includes(lang))return;
 document.querySelectorAll('a[href="#tour-email"]').forEach(link=>{
  const destination=new URL('/ims-transfer-preview/'+lang+'/request-transfer/',location.origin);
  destination.searchParams.set('service','tour');
  const title=link.closest('article')?.querySelector('h3')?.textContent?.trim();
  if(title)destination.searchParams.set('tour',title.slice(0,200));
  link.href=destination.href;
  link.removeAttribute('data-mailto');
  link.classList.remove('tour-quote');
  link.setAttribute('data-ims-tour-link','');
 });

 // Keep campaign identifiers in same-site navigation, including a later consent
 // choice on the enquiry page. No cookies or browser storage are used here.
 const campaignKeys=['gclid','gbraid','wbraid','utm_source','utm_medium','utm_campaign','utm_id','utm_content','utm_term'];
 const incoming=new URLSearchParams(location.search);
 const campaign=campaignKeys.map(key=>[key,incoming.get(key)]).filter(([,value])=>value&&value.length<=256);
 if(!campaign.length)return;
 const preserveCampaign=link=>{
  const href=link.getAttribute('href');
  if(!href||href.startsWith('#')||link.hasAttribute('download'))return;
  try{
   const destination=new URL(href,location.href);
   if(destination.origin!==location.origin||!['http:','https:'].includes(destination.protocol))return;
   for(const [key,value] of campaign)if(!destination.searchParams.has(key))destination.searchParams.set(key,value);
   link.href=destination.href;
  }catch{}
 };
 document.querySelectorAll('a[href]').forEach(preserveCampaign);
 for(const eventName of ['pointerdown','click','auxclick'])document.addEventListener(eventName,event=>{
  const link=event.target instanceof Element?event.target.closest('a[href]'):null;
  if(link)preserveCampaign(link);
 },true);
})();

;
(() => {
  if (!window.IntersectionObserver || !Element.prototype.animate) return
  const motion = matchMedia('(prefers-reduced-motion: reduce)')
  const cards = '.car-choice,.tour-card,.route-card,.vehicle-card,.about-card,.service-item,.faq-item,.review-card,.ims-route-card,.mini-grid>div,.ims-panemune-prices>div>div,.related-links>a'
  const targets = document.querySelectorAll([
    cards, '.hero-bottom>span', '.section-heading>*', '.split>div:first-child',
    '.split>.prose>p', '.check-list>li', '.contact-lines>*',
    '.route-detail>:is(div,aside)>:is(h2,h3,p,.eyebrow,.detail-row,.button)',
    '.section>.wrap>:is(.tour-note,.fleet-selection-notes,.price-disclaimer,.fine-print)',
    '.ims-section>.ims-wrap>:is(.ims-eyebrow,h2,h3,p,figure,blockquote,table,ul:not(.check-list),ol)',
    '.ims-blog-pagination', '.ims-panemune-prices>:is(h3,p)',
    '.ims-form-grid>*', '.ims-request-form>:is(label,button)',
    '.section>.wrap>:is(h2,p,.eyebrow,.button,.text-link)',
    '.article-body>:is(img,h2,h3,h4,figure,p,ul,ol,table,blockquote,a,.wp-block-image)', '.cta-inner>div', '.ims-footer-grid>div'
  ].join(','))
  const active = new Map()
  const pending = new WeakSet()
  const panel = document.querySelector('.hero-grid .hero-panel, main .route-hero>.wrap, main .ims-route-hero>.ims-wrap')
  const home = panel?.classList.contains('hero-panel')
  let frame = 0

  function stop(el) {
    active.get(el)?.cancel()
    active.delete(el)
  }
  function show(el, index) {
    if (motion.matches || el.matches(':focus-within,:target')) return
    const card = el.matches(cards)
    const reading = el.matches('p,li,label,.ims-form-grid>*,.article-body>:is(ul,ol)')
    const rise = card ? 38 : reading ? 16 : 25
    const effect = el.animate([
      { opacity:0, translate:'0 '+rise+'px', scale:card ? '.975':'1' },
      { opacity:1, translate:'0 0', scale:'1' }
    ], {
      id:'ims-appear', duration:card ? 780 : reading ? 520 : 690,
      delay: reading ? Math.min(index,2)*50 : Math.min(index,3)*105, easing:'cubic-bezier(.18,.72,.24,1)', fill:'backwards'
    })
    active.set(el,effect)
    effect.onfinish = () => { if(active.get(el)===effect)active.delete(el) }
  }
  const observer = new IntersectionObserver(entries=>{
    const groups = new Map()
    for(const entry of entries){
      const el=entry.target
      if(!entry.isIntersecting){
        stop(el)
        // Re-arm only below the viewport, so scrolling up stays quiet.
        if(entry.boundingClientRect.top >= innerHeight-1)pending.add(el)
        continue
      }
      if(!pending.delete(el) || entry.boundingClientRect.top < 0)continue
      const group=el.parentNode
      const index=groups.get(group)||0
      show(el,index)
      groups.set(group,index+1)
    }
  })
  function updatePanel(){
    frame=0
    if(!panel || motion.matches || innerWidth<1000 || scrollY<=0){
      panel?.style.removeProperty('translate')
      return
    }
    panel.style.translate='0 '+Math.min(home ? 32 : 16,scrollY*.09)+'px'
  }
  function schedule(){
    if(!frame)frame=requestAnimationFrame(updatePanel)
  }
  function configure(){
    observer.disconnect()
    for(const el of active.keys())stop(el)
    window.removeEventListener('scroll',schedule)
    window.removeEventListener('resize',schedule)
    updatePanel()
    if(motion.matches)return
    for(const el of targets){
      if(el.getBoundingClientRect().top>=innerHeight)pending.add(el)
      else pending.delete(el)
      observer.observe(el)
    }
    if(panel){
      window.addEventListener('scroll',schedule,{passive:true})
      window.addEventListener('resize',schedule)
    }
  }
  document.addEventListener('focusin',event=>{
    for(const el of active.keys())if(el.contains(event.target))stop(el)
  })
  motion.addEventListener('change',configure)
  configure()
})()

// Older browsers can fade in the new content without intercepting link clicks.
;(() => {
  if ('onpagereveal' in window || !Element.prototype.animate) return
  const main = document.querySelector('main')
  function enter() {
    if (!main || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    main.animate([{ opacity: .25, translate: '0 9px' }, { opacity: 1, translate: '0 0' }],
      { duration: 330, easing: 'cubic-bezier(.22,.68,.26,1)', id: 'ims-page-in' })
  }
  const nav = performance.getEntriesByType('navigation')[0]
  if (nav?.type === 'back_forward' ||
      (nav?.type === 'navigate' && document.referrer.startsWith(location.origin + '/'))) enter()
  window.addEventListener('pageshow', event => { if (event.persisted) enter() })
})()

})();

// Fetch only this archive
;(()=>{
  if(!document.querySelector('.ims-blog-pagination'))return
  const lang=document.documentElement.lang
  const script=document.createElement('script')
  script.src=new URL('js/blog-'+lang+'.js',document.currentScript.src)
  document.head.appendChild(script)
})()

// Pass the draft in a fragment so addresses stay out of request logs.
;(()=>{
 const panel=document.querySelector('form.hero-panel')
 if(panel){
  const {pickup,destination}=panel.elements
  pickup.addEventListener('keydown',event=>{
   if(event.key==='Enter'&&!event.isComposing){
    event.preventDefault()
    destination.focus()
   }
  })
  panel.addEventListener('submit',event=>{
   event.preventDefault()
   const next=new URL(panel.action)
   const draft=new URLSearchParams()
   for(const input of [pickup,destination]){
    if(input.value.trim())draft.set(input.name,input.value.trim())
   }
   if(draft.size)next.hash='journey?'+draft
   for(const [key,value] of new URLSearchParams(location.search)){
    if(/^(gclid|gbraid|wbraid|utm_(source|medium|campaign|id|content|term))$/.test(key)&&value.length<=256)next.searchParams.set(key,value)
   }
   location.assign(next.href)
  })
  panel.addEventListener('focusout',event=>{
   const field=event.target.closest('.journey-field')
   if(!field||field.contains(event.relatedTarget))return
   const list=field.querySelector('.ims-address-options')
   if(list)list.hidden=true
   field.querySelector('input').setAttribute('aria-expanded','false')
  })
 }
 const form=document.querySelector('#ims-quick-lead')
 if(form&&location.hash.startsWith('#journey?')){
  const draft=new URLSearchParams(location.hash.slice(9))
  for(const key of ['pickup','destination']){
   if(draft.has(key))form.elements[key].value=draft.get(key).slice(0,200)
  }
  history.replaceState(history.state,'',location.pathname+location.search)
 }
})()
