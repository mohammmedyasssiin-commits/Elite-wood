"use strict";
// All names, prices, offers and photos live in content.json, which the control page (tools/manage.html) edits.
const WHATSAPP_NUMBER='201099599888';
const colours=['Wood','Beige','White'];
const spaceNames={all:'All pieces',kitchens:'Kitchens',bedroom:'Bedrooms',dining:'Dining Rooms',living:'Living & Reception',accents:'Accent Pieces'};
const spots=[['EW-F01',68.5,36],['EW-F02',26,60]];
let site={hero:'',rooms:{},featured:[],homeProjects:[],look:false,pieces:[],offers:[],projects:[]};

const $=(s,root=document)=>root.querySelector(s);
const $$=(s,root=document)=>[...root.querySelectorAll(s)];
const main=$('#main');
const product=id=>site.pieces.find(p=>p.id===id);
const project=id=>site.projects.find(p=>p.id===id);
// Everything typed in content.json goes through safe() or say() before it becomes markup.
const safe=s=>String(s??'').replace(/[&<>"']/g,c=>`&#${c.charCodeAt(0)};`);
const raw=text=>(lang==='ar'?text?.ar||text?.en:text?.en||text?.ar)||'';
const say=text=>safe(raw(text));
// A name with an extension is a photo added from the control page: one file, exactly as it was uploaded, always shown whole.
// The control page's preview passes photos that are not uploaded yet in EW_FILES.
function photo(name,alt,sizes,eager){
  if(!name)return '';
  const rest=`alt="${alt}"${eager?'':' loading="lazy"'} decoding="async"`;
  if(name.includes('.'))return `<img class="whole" src="${safe(photoFile(name))}" ${rest}>`;
  const n=safe(name);
  return `<img src="assets/sm/${n}.webp" srcset="assets/sm/${n}.webp 600w, assets/${n}.webp 1350w" sizes="${sizes}" ${rest}>`;
}
const photoFile=name=>window.EW_FILES?.[name]||`assets/${name.includes('.')?name:name+'.webp'}`;
const waLink=text=>`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
const crumbs=(...items)=>`<nav class="crumbs" aria-label="Breadcrumb"><a href="#home">${t('Home')}</a>${items.map(x=>`<span>${x}</span>`).join('')}</nav>`;

/* ---------- Prices and offers ---------- */
const liveOffers=()=>site.offers.filter(offer=>offer.visible);
const liveOffer=id=>liveOffers().find(offer=>offer.id===id);
// No price typed: nothing at all is shown in its place.
const priceTag=(value,tag='span')=>value?`<${tag} class="price">${priceLabel(value)}</${tag}>`:'';
// A plain number, or a range such as 28000-35000, gets separators and the currency. Anything else shows as typed.
function priceLabel(value){
  const plain=value.replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/[,٬\s]/g,'');
  if(!/^\d+([-–—]\d+)?$/.test(plain))return `<bdi>${safe(value)}</bdi>`;
  // Kept left to right in Arabic too, so the lower number stays where it was typed.
  return `<bdi dir="ltr">${plain.split(/[-–—]/).map(n=>Number(n).toLocaleString('en-US')).join(' - ')}</bdi> ${t('EGP')}`;
}
// An offer holds catalogue pieces, whole rooms (other offers) and pieces that exist only in it.
const itemName=item=>raw(item.piece?product(item.piece)?.name:item.offer?site.offers.find(o=>o.id===item.offer)?.name:item.name);
const listNames=items=>items.map(itemName).filter(Boolean);
const comma=()=>lang==='ar'?'، ':', ';
const offerLine=offer=>offer.line?`<span class="offer-line"><bdi>${safe(offer.line)}</bdi></span>`:'';

/* ---------- Order list ---------- */
let order=[];
function loadOrder(){try{order=(JSON.parse(localStorage.getItem('ew-order'))||[]).filter(line=>product(line.id)&&colours.includes(line.colour)&&line.qty>0);}catch{/* No saved order, or storage is blocked. */}}
function lineText(line){return `${line.qty} × ${raw(product(line.id).name)} (${line.id})، ${t('Colour')}: ${t(line.colour)}`.replace('،',lang==='ar'?'،':',');}
function orderMessage(lines){return `${t('Hello Elite Wood, I would like to order:')}\n${lines.map(lineText).join('\n')}`;}
function saveOrder(){try{localStorage.setItem('ew-order',JSON.stringify(order));}catch{/* The order lasts for this visit only. */}renderOrder();}
function renderOrder(){
  const count=order.reduce((sum,line)=>sum+line.qty,0);
  $('#order-count').hidden=!count;$('#order-count').textContent=count;
  $('#order-items').innerHTML=order.length?order.map((line,i)=>`<div class="line">${photo(product(line.id).photos[0],'','80px')}<div><strong>${say(product(line.id).name)}</strong><span>${t(line.colour)}</span>${priceTag(product(line.id).price)}${quantity(line.qty,`data-line="${i}"`)}<button type="button" class="link" data-remove="${i}">${t('Remove')}</button></div></div>`).join(''):`<p>${t('No pieces yet. Open any piece and add it here.')}</p>`;
  $('#order-send').hidden=!order.length;
  $('#order-send a').href=waLink(orderMessage(order));
}
function quantity(n,attrs=''){return `<div class="qty" ${attrs}><button type="button" data-step="-1" aria-label="${t('Fewer')}">−</button><output>${n}</output><button type="button" data-step="1" aria-label="${t('More')}">+</button></div>`;}

/* ---------- Building blocks ---------- */
function panel(id,full){
  const p=product(id),shots=p.photos,name=say(p.name);
  return `<article class="panel" data-panel="${id}">
    <div class="thumbs">${shots.map((s,i)=>`<button type="button" data-shot="${safe(s)}" aria-label="${name} ${i+1}" aria-pressed="${i===0}">${photo(s,'','64px')}</button>`).join('')}</div>
    <div class="shot">${photo(shots[0],name,'(max-width:760px) 90vw, 580px',full)}</div>
    <div class="buy">
      ${full?`<h1>${name}</h1>`:`<h2><a href="#item-${id}">${name}</a></h2>`}
      ${priceTag(p.price,'p')}
      ${full?`<p class="about">${say(p.about)}</p>`:''}
      <fieldset><legend>${t('Choose a colour')}</legend>${colours.map((c,i)=>`<label><input type="radio" name="colour-${id}" value="${c}"${i===0?' checked':''}><span>${t(c)}</span></label>`).join('')}</fieldset>
      <strong class="qty-label">${t('Quantity')}</strong>
      <div class="buy-row">${quantity(1)}<button type="button" class="btn" data-add="${id}">${t('Add to order')}</button></div>
      <a class="btn wa wide" data-buy="${id}" target="_blank" rel="noopener" href="${waLink(orderMessage([{id,colour:colours[0],qty:1}]))}">${t('Order now on WhatsApp')}</a>
      ${full?'':`<a class="link" href="#item-${id}">${t('View full details')}</a>`}
    </div>
  </article>`;
}
function pieceCard(p){return `<a class="card" href="#item-${p.id}">${photo(p.photos[0],say(p.name),'(max-width:760px) 45vw, 25vw')}${priceTag(p.price)}<strong>${say(p.name)}</strong></a>`;}
function offerCard(o){return `<a href="#item-${o.id}">${photo(o.photos[0],say(o.name),'(max-width:760px) 95vw, 25vw')}<strong>${say(o.name)}</strong><span>${safe(listNames(o.items).join(comma()))}</span>${priceTag(o.price,'b')}${offerLine(o)}</a>`;}
const offerCards=()=>`<div class="promo posters">${liveOffers().map(offerCard).join('')}</div>`;
function projectCard(p){return `<a class="card" href="#project-${p.id}">${photo(p.photos[0],say(p.name),'(max-width:760px) 45vw, 25vw')}<strong>${say(p.name)}</strong></a>`;}
function searchForm(){return `<form class="search" role="search" data-search><input name="q" type="search" placeholder="${t('Looking for something specific?')}" aria-label="${t('Search')}"><button type="submit" aria-label="${t('Search')}">${$('.bar .search button').innerHTML}</button></form>`;}

// An offer is one photo of the whole set, what is in it, and one button. Its pieces follow, each on its own.
function offerPanel(o,full){
  const name=say(o.name),message=`${t('Hello Elite Wood, I would like this offer:')} ${raw(o.name)}\n${listNames(o.items).join(' + ')}`;
  return `<article class="panel offer" data-panel="${o.id}">
    <div class="thumbs">${o.photos.map((s,i)=>`<button type="button" data-shot="${safe(s)}" aria-label="${name} ${i+1}" aria-pressed="${i===0}">${photo(s,'','64px')}</button>`).join('')}</div>
    <div class="shot">${photo(o.photos[0],name,'(max-width:760px) 90vw, 580px',full)}</div>
    <div class="buy">
      ${full?`<h1>${name}</h1>`:`<h2><a href="#item-${o.id}">${name}</a></h2>`}
      ${priceTag(o.price,'p')}${offerLine(o)}
      <p class="about">${say(o.about)}${project(o.project)?` <a class="link" href="#project-${o.project}">${t('View the project')}</a>`:''}</p>
      ${o.items.length?`<ul class="includes" aria-label="${t('What is in the offer')}">${listNames(o.items).map(x=>`<li>${safe(x)}</li>`).join('')}</ul>`:''}
      ${o.apart.length?`<p class="apart">${t('Shown in the photo but not in the offer, sold separately:')} ${safe(listNames(o.apart).join(comma()))}</p>`:''}
      <a class="btn wa wide" target="_blank" rel="noopener" href="${waLink(message)}">${t('Order the whole set on WhatsApp')}</a>
      ${full?'':`<a class="link" href="#item-${o.id}">${t('See each piece')}</a>`}
    </div>
  </article>`;
}
function offerPieces(items){
  return items.map(item=>{
    const piece=product(item.piece),room=item.offer&&liveOffer(item.offer),name=safe(itemName(item));
    if(room)return `<a class="card" href="#item-${room.id}">${photo(room.photos[0],'','(max-width:760px) 45vw, 25vw')}${priceTag(room.price)}<strong>${name}</strong></a>`;
    if(piece)return pieceCard(piece);
    // A piece with neither a photo nor a price is already named in the list of contents.
    return item.photo||item.price?`<a class="card" target="_blank" rel="noopener" href="${waLink(`${t('Hello Elite Wood, I would like to order:')}\n${itemName(item)}`)}">${photo(item.photo,name,'(max-width:760px) 45vw, 25vw')}${priceTag(item.price)}<strong>${name}</strong><span class="link">${t('Order on WhatsApp')}</span></a>`:'';
  }).join('');
}

/* ---------- Pages ---------- */
const pages={
  home(){return `
    <section class="hero">${photo(site.hero,t('Furniture made by Elite Wood'),'100vw',true)}<div><a class="btn" href="#shop-all">${t('Browse the pieces')}</a><a class="btn wa" href="https://wa.me/${WHATSAPP_NUMBER}" target="_blank" rel="noopener">${t('Order on WhatsApp')}</a></div></section>
    <section class="block"><h2 class="plain">${t('Browse by room')}</h2><div class="promo">${Object.entries(site.rooms).filter(([k,s])=>spaceNames[k]&&s).map(([k,s])=>`<a href="#shop-${k}">${photo(s,'','(max-width:760px) 95vw, 25vw')}<strong>${t(spaceNames[k])}</strong></a>`).join('')}</div></section>
    ${liveOffers().length?`<section class="block"><h2 class="plain">${t('Room offers')}</h2>${liveOffers().length>1?offerCards():offerPanel(liveOffers()[0])}</section>`:''}
    ${site.featured.some(product)?`<section class="block">${site.featured.filter(product).map(id=>panel(id)).join('')}</section>`:''}
    ${site.look&&project('suite')?`<section class="block look"><div class="look-text"><h2>${t('The Natural Wood Suite')}</h2><strong>${t('A calm room in cane and oak tones.')}</strong><p>${t('Cane headboard bed and a wooden daybed, made together so the wood and proportions match. Tap a point to see the piece.')}</p><a class="btn" href="#project-suite">${t('View the project')}</a></div>
      <div class="look-photo">${photo('suite-look',t('The Natural Wood Suite'),'(max-width:760px) 95vw, 900px')}${spots.filter(([id])=>product(id)).map(([id,x,y])=>`<button type="button" class="spot" style="left:${x}%;top:${y}%" aria-expanded="false" aria-label="${say(product(id).name)}"></button><a class="tip" hidden style="left:${x}%;top:${y}%" href="#item-${id}">${photo(product(id).photos[0],'','80px')}<span><b>${say(product(id).name)}</b><i>${t('View piece')}</i></span></a>`).join('')}</div></section>`:''}
    <section class="block"><h2 class="plain">${t('Finished projects')}</h2><div class="cards">${site.homeProjects.map(project).filter(Boolean).map(projectCard).join('')}</div><p class="center"><a class="btn" href="#projects">${t('All projects')}</a></p></section>
    <section class="block find"><h2>${t('Search our work')}</h2><p>${t('Type a word and find the piece or project you are after')}</p>${searchForm()}</section>`;},
  shop(space){
    const inSpace=k=>site.pieces.filter(p=>k==='all'||p.rooms.includes(k)),list=inSpace(space);
    const done=site.projects.filter(p=>p.rooms.includes(space));
    return `<section class="block page">${crumbs(t(spaceNames[space]))}<h1>${t(spaceNames[space])}</h1><div class="shop"><aside><h2>${t('Categories')}</h2>${Object.entries(spaceNames).map(([k,n])=>`<a href="#shop-${k}"${k===space?' aria-current="page"':''}>${t(n)} (${inSpace(k).length})</a>`).join('')}</aside><div><div class="cards">${list.map(pieceCard).join('')}</div>${done.length?`<h2 class="sub">${t('Finished projects')}</h2><div class="cards">${done.map(projectCard).join('')}</div>`:''}</div></div></section>`;},
  offers(){return `<section class="block page">${crumbs(t('Room offers'))}<h1>${t('Room offers')}</h1>${offerCards()}</section>`;},
  item(id){
    const offer=liveOffer(id),p=product(id);
    if(offer){
      const others=liveOffers().filter(o=>o!==offer),grid=(title,html)=>html?`<h2 class="sub">${t(title)}</h2><div class="cards set">${html}</div>`:'';
      return `<section class="block page">${crumbs(`<a href="#offers">${t('Room offers')}</a>`,say(offer.name))}${offerPanel(offer,true)}${grid('Each piece on its own',offerPieces(offer.items))}${grid('Not in the offer, sold separately',offerPieces(offer.apart))}${others.length?`<h2 class="sub">${t('Other offers')}</h2><div class="promo posters">${others.map(offerCard).join('')}</div>`:''}</section>`;
    }
    const more=site.pieces.filter(x=>x.id!==id&&x.rooms.some(s=>p.rooms.includes(s))).slice(0,4);
    return `<section class="block page">${crumbs(`<a href="#shop-${p.rooms[0]}">${t(spaceNames[p.rooms[0]])}</a>`,say(p.name))}${panel(id,true)}${more.length?`<h2 class="sub">${t('You may also like')}</h2><div class="cards">${more.map(pieceCard).join('')}</div>`:''}</section>`;},
  projects(){return `<section class="block page">${crumbs(t('Finished projects'))}<h1>${t('Finished projects')}</h1><div class="cards">${site.projects.map(projectCard).join('')}</div></section>`;},
  project(id){
    const p=project(id),items=p.pieces.map(product).filter(Boolean),name=say(p.name);
    return `<section class="block page">${crumbs(`<a href="#projects">${t('Finished projects')}</a>`,name)}<div class="project-head"><div><h1>${name}</h1><p>${say(p.about)}</p></div><a class="btn wa" target="_blank" rel="noopener" href="${waLink(`${t('Hello Elite Wood, I would like something similar to:')} ${raw(p.name)} (${p.code})`)}">${t('Order something similar')}</a></div><div class="album">${p.photos.map((s,i)=>photo(s,`${name} ${i+1}`,'(max-width:760px) 95vw, 45vw')).join('')}${p.video?`<video src="assets/${safe(p.video)}" controls controlslist="nodownload" playsinline preload="none" poster="${safe(photoFile(p.photos[0]))}" aria-label="${name}"></video>`:''}</div>${items.length?`<h2 class="sub">${t('Pieces in this project')}</h2><div class="cards">${items.map(pieceCard).join('')}</div>`:''}</section>`;},
  search(){
    const words=query.q.toLowerCase().split(/\s+/).filter(Boolean),space=query.cat;
    // Match the English text and the Arabic one, whichever language is on screen.
    const inSpace=x=>space==='all'||x.rooms.includes(space),both=x=>[x.ar,x.en];
    const hit=(...parts)=>{const text=parts.join(' ').toLowerCase();return words.every(w=>text.includes(w));};
    const list=site.pieces.filter(p=>inSpace(p)&&hit(p.id,...both(p.name),...both(p.about),...p.rooms.flatMap(s=>[spaceNames[s],AR[spaceNames[s]]])));
    const done=site.projects.filter(p=>inSpace(p)&&hit(p.code,...both(p.name),...both(p.about)));
    const rooms=liveOffers().filter(o=>space==='all'&&hit(...both(o.name),...both(o.about),...listNames(o.items)));
    return `<section class="block page">${crumbs(t('Search'))}<h1>${t('Search results')}</h1><p class="term"></p>${list.length?`<div class="cards">${list.map(pieceCard).join('')}</div>`:''}${rooms.length?`<h2 class="sub">${t('Room offers')}</h2><div class="promo posters">${rooms.map(offerCard).join('')}</div>`:''}${done.length?`<h2 class="sub">${t('Finished projects')}</h2><div class="cards">${done.map(projectCard).join('')}</div>`:''}${list.length||rooms.length||done.length?'':`<p>${t('Nothing matched. Try a simpler word such as bed, table or kitchen, or send us the idea on WhatsApp.')}</p>${searchForm()}`}</section>`;}
};
let query={q:'',cat:'all'};
function route(){
  const [name,...rest]=location.hash.slice(1).split('-'),arg=rest.join('-');
  if(name==='shop'&&spaceNames[arg])return ['shop',arg];
  if(name==='item'&&(product(arg)||liveOffer(arg)))return ['item',arg];
  if(name==='project'&&project(arg))return ['project',arg];
  if(name==='offers'&&liveOffers().length)return [name];
  if(name==='projects'||name==='search')return [name];
  return ['home'];
}
function render(){
  const [name,arg]=route();
  main.innerHTML=pages[name](arg);main.className='view-'+name;
  if(name==='search')$('.term').textContent=query.q;
  renderOrder();
}
addEventListener('hashchange',()=>{
  if(location.hash==='#main')return;
  $$('dialog[open]').forEach(d=>d.close());
  render();scrollTo({top:0,behavior:'instant'});
});

/* ---------- Interaction ---------- */
function panelLine(root){return {id:root.dataset.panel,colour:$('input:checked',root).value,qty:Number($('output',root).textContent)};}
function refreshBuy(root){$('[data-buy]',root).href=waLink(orderMessage([panelLine(root)]));}
document.addEventListener('change',e=>{const root=e.target.closest('[data-panel]');if(root)refreshBuy(root);});
document.addEventListener('click',e=>{
  const hit=s=>e.target.closest(s);let el;
  if(el=hit('[data-shot]')){const root=el.closest('[data-panel]');$('.shot',root).innerHTML=photo(el.dataset.shot,say((product(root.dataset.panel)||liveOffer(root.dataset.panel)).name),'(max-width:760px) 90vw, 580px',true);$$('[data-shot]',root).forEach(b=>b.setAttribute('aria-pressed',String(b===el)));}
  else if(el=hit('[data-step]')){
    const box=el.closest('.qty'),step=Number(el.dataset.step);
    if(box.dataset.line){const line=order[box.dataset.line];line.qty=Math.max(1,line.qty+step);saveOrder();}
    else{const out=$('output',box);out.textContent=Math.max(1,Number(out.textContent)+step);refreshBuy(box.closest('[data-panel]'));}
  }
  else if(el=hit('[data-add]')){
    const line=panelLine(el.closest('[data-panel]')),same=order.find(x=>x.id===line.id&&x.colour===line.colour);
    if(same)same.qty+=line.qty;else order.push(line);
    saveOrder();$('#order').showModal();
  }
  else if(el=hit('[data-remove]')){order.splice(Number(el.dataset.remove),1);saveOrder();}
  else if(hit('#order-open'))$('#order').showModal();
  else if(hit('#menu-open'))$('#menu').showModal();
  else if((el=hit('[data-close]')))el.closest('dialog').close();
  else if(e.target.matches('dialog'))e.target.close();
  else if(hit('#menu a'))$('#menu').close();
  const spot=hit('.spot');
  $$('.spot').forEach(s=>{const open=s===spot&&s.getAttribute('aria-expanded')!=='true';s.setAttribute('aria-expanded',String(open));s.nextElementSibling.hidden=!open;});
});
document.addEventListener('submit',e=>{
  const form=e.target;e.preventDefault();
  if(form.matches('[data-search]')){
    query={q:form.elements.q.value.trim(),cat:form.elements.cat?.value||'all'};
    if(!query.q){location.hash='shop-'+query.cat;return;}
    if(location.hash==='#search'){render();scrollTo({top:0,behavior:'instant'});}else location.hash='search';
  }else if(form.id==='idea-form'){
    const url=waLink(`${t('Hello Elite Wood, I would like to order:')}\n${form.elements.idea.value.trim()}`);
    $('#idea-done').hidden=false;$('#idea-done a').href=url;window.open(url,'_blank','noopener');
  }
});

// Makes saving a photo less easy: no right-click menu and no dragging. It cannot stop screenshots.
for(const type of ['contextmenu','dragstart'])document.addEventListener(type,e=>{if(e.target.closest?.('img,video')||(type==='dragstart'&&e.target.querySelector?.('img')))e.preventDefault();});

const langToggle=$('#lang-toggle');
function labelLangToggle(){langToggle.textContent=lang==='ar'?'English':'عربي';langToggle.lang=lang==='ar'?'en':'ar';}
langToggle.addEventListener('click',()=>{
  lang=lang==='ar'?'en':'ar';
  try{localStorage.setItem('ew-lang',lang);}catch{/* Private browsing: the choice lasts for this visit only. */}
  applyStaticText();labelLangToggle();render();
});
// Once the links scroll away, the menu button takes their place.
new IntersectionObserver(([entry])=>$('.bar').classList.toggle('stuck',!entry.isIntersecting),{rootMargin:'-90px 0px 0px 0px'}).observe($('#links'));
labelLangToggle();
fetch('content.json',{cache:'no-cache'}).then(r=>r.ok?r.json():Promise.reject(r.status)).then(content=>{
  site=content;loadOrder();
  $$('a[href="#offers"]').forEach(link=>{link.hidden=!liveOffers().length;});
  render();
}).catch(error=>{
  console.error(error);
  main.innerHTML=`<section class="block page"><p>${t('The page did not load. Check your connection and open it again, or message us on WhatsApp.')}</p></section>`;
});
