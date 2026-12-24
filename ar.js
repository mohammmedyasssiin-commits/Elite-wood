'use strict';
// Arabic text for the site. Keys are the exact English strings; anything missing falls back to English.
const AR = {
  'Skip to content':'روح للمحتوى','Kitchens, wardrobes and furniture made to fit your home':'مطابخ ودواليب وأثاث تفصيل على مقاس بيتك','Menu':'القائمة','Close':'اقفل','Main navigation':'القائمة الرئيسية',
  'Breadcrumb':'مكانك في الموقع','Category':'القسم','All categories':'كل الأقسام','What are you looking for?':'بتدوّر على إيه؟','Search':'بحث','Contact / WhatsApp':'كلّمنا / واتساب','All pieces':'كل القطع','Kitchens':'المطابخ',
  'Bedrooms':'غرف النوم','Dining Rooms':'السفرة','Living & Reception':'الليفينج','Accent Pieces':'قطع مميزة','Finished projects':'مشاريع متنفّذة','Follow us':'تابعنا','Have an idea in mind?':'عندك فكرة؟',
  'Write it in one line and we will reply on WhatsApp.':'اكتبها في سطر وهنرد عليك على واتساب.','A kitchen, a bed, a table':'مطبخ، سرير، ترابيزة','Your idea':'فكرتك','Send':'ابعت','Open WhatsApp':'افتح واتساب','WhatsApp':'واتساب',
  'Instagram':'إنستجرام','Made to order in Egypt, in collaboration with Mohamed Yassin Designs':'أثاث تفصيل معمول في مصر، بالتعاون مع Mohamed Yassin Designs','Home':'الرئيسية','Browse the pieces':'شوف القطع',
  'Order on WhatsApp':'اطلب على واتساب','Browse by room':'اختار المكان','Room offers':'عروض الغرف','A calm room in cane and oak tones.':'أوضة هادية بالخيزران ولون الخشب.',
  'Cane headboard bed and a wooden daybed, made together so the wood and proportions match. Tap a point to see the piece.':'سرير بظهر خيزران وكنبة خشب، معمولين مع بعض عشان اللون والمقاسات يبقوا متناسقين. دوس على النقطة وشوف القطعة.',
  'View the project':'شوف المشروع','View piece':'شوف القطعة','All projects':'كل المشاريع','Search our work':'دوّر في شغلنا','Type a word and find the piece or project you are after':'اكتب كلمة وهتلاقي القطعة أو المشروع اللي عايزه',
  'Looking for something specific?':'بتدوّر على حاجة معينة؟','Choose a colour':'اختار اللون','Colour':'اللون','Wood':'خشبي','Beige':'بيج','White':'أبيض','Quantity':'العدد','Fewer':'أقل','More':'أكتر','Add to order':'ضيف للطلب',
  'Order now on WhatsApp':'اطلب دلوقتي على واتساب','View full details':'التفاصيل كاملة','EGP':'جنيه','What is in the offer':'اللي في العرض','Other offers':'عروض تانية','Order the whole set on WhatsApp':'اطلب الطقم كله على واتساب',
  'Shown in the photo but not in the offer, sold separately:':'باين في الصورة ومش جوه العرض، وبيتباع لوحده:','Not in the offer, sold separately':'مش جوه العرض، وبتتباع لوحدها','See each piece':'شوف كل قطعة لوحدها',
  'Each piece on its own':'كل قطعة لوحدها','Hello Elite Wood, I would like this offer:':'أهلًا Elite Wood، حابب العرض ده:','Categories':'الأقسام','You may also like':'ممكن يعجبك كمان','Pieces in this project':'قطع من المشروع ده',
  'Order something similar':'اطلب زي ده','Search results':'نتايج البحث',
  'Nothing matched. Try a simpler word such as bed, table or kitchen, or send us the idea on WhatsApp.':'مفيش نتيجة. جرّب كلمة أبسط زي سرير أو ترابيزة أو مطبخ، أو ابعتلنا الفكرة على واتساب.','Your order':'طلبك','Remove':'شيل',
  'No pieces yet. Open any piece and add it here.':'لسه مفيش قطع. افتح أي قطعة وضيفها هنا.','We confirm sizes, materials and price with you before we start.':'بنأكد معاك المقاسات والخامات والسعر قبل ما نبدأ.',
  'Send the order on WhatsApp':'ابعت الطلب على واتساب','Hello Elite Wood, I would like to order:':'أهلًا Elite Wood، حابب أطلب:','Hello Elite Wood, I would like something similar to:':'أهلًا Elite Wood، حابب حاجة زي:',
  'The Natural Wood Suite':'جناح الخشب الطبيعي','Furniture made by Elite Wood':'أثاث من تنفيذ Elite Wood',
  'The page did not load. Check your connection and open it again, or message us on WhatsApp.':'الصفحة مفتحتش. اتأكد من النت وافتحها تاني، أو كلّمنا على واتساب.'
};

function storedLang(){try{return localStorage.getItem('ew-lang');}catch{return null;}}
const requestedLang = new URLSearchParams(location.search).get('lang') || storedLang() || navigator.language || 'en';
let lang = requestedLang.toLowerCase().startsWith('ar') ? 'ar' : 'en';

function t(text){
  if(lang!=='ar') return text;
  return Object.hasOwn(AR,text)?AR[text]:text;
}

// Remember the English text of the static page once, before app.js renders into it.
const staticText = [];
(function collect(){
  const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
  while(walker.nextNode()){
    const node=walker.currentNode,text=node.data.trim();
    if(text&&!node.parentElement.closest('script,[data-no-translate]')) staticText.push(value=>{node.data=node.data.replace(node.data.trim(),()=>value);},text);
  }
  document.querySelectorAll('[aria-label],[placeholder],[alt]').forEach(el=>['aria-label','placeholder','alt'].forEach(name=>{
    const text=el.getAttribute(name);if(text) staticText.push(value=>el.setAttribute(name,value),text);
  }));
})();
function applyStaticText(){
  document.documentElement.lang=lang;
  document.documentElement.dir=lang==='ar'?'rtl':'ltr';
  document.title=lang==='ar'?'Elite Wood | مطابخ ودواليب وأثاث تفصيل':'Elite Wood | Kitchens, wardrobes and furniture made to measure';
  for(let i=0;i<staticText.length;i+=2) staticText[i](t(staticText[i+1]));
}
applyStaticText();
