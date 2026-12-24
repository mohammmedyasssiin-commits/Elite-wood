'use strict';
// Arabic text for the site. Keys are the exact English strings; anything missing falls back to English.
const AR = {
  // Page frame
  'Skip to content':'روح للمحتوى','Kitchens, wardrobes and furniture made to fit your home':'مطابخ ودواليب وأثاث تفصيل على مقاس بيتك','Menu':'القائمة','Close':'اقفل','Main navigation':'القائمة الرئيسية','Breadcrumb':'مكانك في الموقع',
  'Category':'القسم','All categories':'كل الأقسام','What are you looking for?':'بتدوّر على إيه؟','Search':'بحث','Contact / WhatsApp':'كلّمنا / واتساب',
  'All pieces':'كل القطع','Kitchens':'المطابخ','Bedrooms':'غرف النوم','Dining Rooms':'السفرة','Living & Reception':'الليفينج','Accent Pieces':'قطع مميزة','Finished projects':'مشاريع متنفّذة',
  'Follow us':'تابعنا','Have an idea in mind?':'عندك فكرة؟','Write it in one line and we will reply on WhatsApp.':'اكتبها في سطر وهنرد عليك على واتساب.','A kitchen, a bed, a table':'مطبخ، سرير، ترابيزة','Your idea':'فكرتك','Send':'ابعت','Open WhatsApp':'افتح واتساب','WhatsApp':'واتساب','Instagram':'إنستجرام',
  'Made to order in Egypt, in collaboration with Mohamed Yassin Designs':'أثاث تفصيل معمول في مصر، بالتعاون مع Mohamed Yassin Designs',
  // Home
  'Home':'الرئيسية','Oak coffee table and cream corner sofa made by Elite Wood':'ترابيزة قهوة خشب وركنة فاتحة من تنفيذ Elite Wood','Browse the pieces':'شوف القطع','Order on WhatsApp':'اطلب على واتساب','Browse by room':'اختار المكان','Room offers':'عروض الغرف',
  'A calm room in cane and oak tones.':'أوضة هادية بالخيزران ولون الخشب.','Cane headboard bed and a wooden daybed, made together so the wood and proportions match. Tap a point to see the piece.':'سرير بظهر خيزران وكنبة خشب، معمولين مع بعض عشان اللون والمقاسات يبقوا متناسقين. دوس على النقطة وشوف القطعة.','View the project':'شوف المشروع','View piece':'شوف القطعة','All projects':'كل المشاريع',
  'Search our work':'دوّر في شغلنا','Type a word and find the piece or project you are after':'اكتب كلمة وهتلاقي القطعة أو المشروع اللي عايزه','Looking for something specific?':'بتدوّر على حاجة معينة؟',
  // Pieces and order
  'Priced to your size':'السعر حسب المقاس','Choose a colour':'اختار اللون','Colour':'اللون','Wood':'خشبي','Beige':'بيج','White':'أبيض','Quantity':'العدد','Fewer':'أقل','More':'أكتر','Add to order':'ضيف للطلب','Order now on WhatsApp':'اطلب دلوقتي على واتساب','View full details':'التفاصيل كاملة',
  'EGP':'جنيه','What is in the offer':'اللي في العرض','Other offers':'عروض تانية',
  'Living & Dining':'ليفينج وسفرة','A set we have already made and delivered, made again to your measurements.':'طقم نفّذناه وسلّمناه قبل كده، وبنعمله على مقاس بيتك.','Coffee table':'ترابيزة قهوة','Round dining table':'سفرة دائرية','4 chairs':'4 كراسي','Price on WhatsApp':'السعر على واتساب',
  'Order the whole set on WhatsApp':'اطلب الطقم كله على واتساب','Shown in the photo but not in the offer, sold separately:':'باين في الصورة ومش جوه العرض، وبيتباع لوحده:','Not in the offer, sold separately':'مش جوه العرض، وبتتباع لوحدها','See each piece':'شوف كل قطعة لوحدها','Each piece on its own':'كل قطعة لوحدها','Hello Elite Wood, I would like this offer:':'أهلًا Elite Wood، حابب العرض ده:',
  'Complete bedroom':'غرفة نوم كاملة','Complete living room':'ليفينج كامل','Complete dining room':'سفرة كاملة','Three rooms together':'الـ3 غرف سوا',
  'Corner sofa':'ركنة','Two armchairs':'2 فوتيه','Small side table':'ترابيزة جانبية صغيرة','Round mirror':'مراية دائرية','Console and arched mirror':'كونسول ومراية مقوّسة',
  'The same bedroom we made for The Natural Wood Suite, made again to your room’s measurements.':'نفس الأوضة اللي نفّذناها في مشروع جناح الخشب الطبيعي، بنعملها على مقاس أوضتك.','The same living room we made for The Soft Gathering, made again to your room’s measurements.':'نفس الليفينج اللي نفّذناه في مشروع قعدة اللمّة، بنعمله على مقاس بيتك.','The same dining room we made for The Cane Dining Room, made again to your room’s measurements.':'نفس السفرة اللي نفّذناها في مشروع سفرة الخيزران، بنعملها على مقاس بيتك.','Bedroom, living room and dining room in one order.':'غرفة النوم والليفينج والسفرة في طلب واحد.',
  'Categories':'الأقسام','You may also like':'ممكن يعجبك كمان','Pieces in this project':'قطع من المشروع ده','Order something similar':'اطلب زي ده','Search results':'نتايج البحث','Nothing matched. Try a simpler word such as bed, table or kitchen, or send us the idea on WhatsApp.':'مفيش نتيجة. جرّب كلمة أبسط زي سرير أو ترابيزة أو مطبخ، أو ابعتلنا الفكرة على واتساب.',
  'Your order':'طلبك','Remove':'شيل','No pieces yet. Open any piece and add it here.':'لسه مفيش قطع. افتح أي قطعة وضيفها هنا.','We confirm sizes, materials and price with you before we start.':'بنأكد معاك المقاسات والخامات والسعر قبل ما نبدأ.','Send the order on WhatsApp':'ابعت الطلب على واتساب',
  'Hello Elite Wood, I would like to order:':'أهلًا Elite Wood، حابب أطلب:','Hello Elite Wood, I would like something similar to:':'أهلًا Elite Wood، حابب حاجة زي:',
  // Project descriptions
  'A made-to-fit window seat with three storage drawers and cushioned seating, framed by recessed shelves. A floating drawer console, extended shelf and illuminated mirror complete the space.':'قعدة شباك على المقاس وتحتها 3 أدراج، وحواليها أرفف غاطسة، ومعاها كونسول معلّق ومراية بإضاءة.',
  'A standalone TV console with expressive wood texture and sculptural supports. Explore the overall setting and close-up details.':'كونسول تلفزيون من خشب بتجزيعة واضحة وقواعد كأنها منحوتة.',
  'Custom cane headboard, wooden daybed, mirror and stool, and jacuzzi wood cladding. Furniture by Elite Wood, in collaboration with Mohamed Yassin Designs.':'سرير بظهر خيزران وكنبة خشب ومراية وستول وتجليد جاكوزي. الأثاث من Elite Wood بالتعاون مع Mohamed Yassin Designs.',
  'An upholstered bed with lift-up storage, bedside drawers and fitted cabinetry with arched shelving.':'سرير منجّد بتخزين بيترفع، وكومودينات بأدراج، ودولاب بأرفف مقوّسة.',
  'Wood-look cabinetry, glazed upper doors and a curved, fluted peninsula bring the kitchen together.':'وحدات بلون الخشب، وضلف علوية زجاج، وبنينسولا مقوّسة بشرايح.',
  'A round dining setting, floating media console and fitted shelving within an open living space.':'سفرة دائرية ووحدة تلفزيون معلّقة وأرفف على المقاس في ليفينج مفتوح.',
  'A broad wood headboard and raised bed frame, shown during installation and in the furnished room.':'ظهر خشب عريض وسرير مرفوع بإضاءة من تحته، وقت التركيب وبعد الفرش.',
  'A light bedroom setting with a timber bed, floating surfaces, mirror and slatted wardrobe.':'سرير خشب وأسطح معلّقة ومراية ودولاب شرايح.',
  'Cane-front cabinetry, an upholstered bed, dressing table and mirrors with warm wood surrounds.':'دولاب بضلف خيزران وسرير منجّد وتسريحة ومرايات بإطار خشب.',
  'A fitted media corner combining open storage, floating shelves and a wood coffee table.':'وحدة تلفزيون بتخزين مفتوح وأرفف معلّقة وترابيزة قهوة خشب.',
  'A light upholstered corner sofa, accent chairs and round wood coffee table arranged for conversation.':'ركنة منجّدة فاتحة وكراسي وترابيزة قهوة خشب دائرية.',
  'A wood dining table and cane chairs, complemented by a cane-front sideboard and arched console mirror.':'سفرة خشب وكراسي خيزران، ومعاهم بوفيه خيزران وكونسول بمراية مقوّسة.',
  'A breakfast bar with cane stools, illuminated shelving and a framed opening linking kitchen and living spaces.':'بار فطار بكراسي خيزران وأرفف بإضاءة، وإطار خشب بيربط المطبخ بالليفينج.',
  'A wood dining table with cane-backed armchairs and upholstered seats, photographed at the workshop.':'سفرة خشب بكراسي ظهرها خيزران وقعدة منجّدة، متصوّرة في الورشة.',
  'A coordinated dining and living setting with cane-backed chairs, a cane-front sideboard, round coffee table and media unit.':'سفرة وليفينج طقم واحد: كراسي وبوفيه خيزران وترابيزة قهوة دائرية ووحدة تلفزيون.',
  'A bedroom with a slatted wood headboard, floating bedside drawers, glazed wardrobe doors and an illuminated dressing mirror.':'ظهر سرير شرايح خشب وكومودينات معلّقة ودولاب زجاج وتسريحة بمراية منوّرة.',
  'A fitted kitchen with light cabinet fronts, dark linear details, glazed upper doors and integrated appliance spaces.':'مطبخ بضلف فاتحة وخطوط غامقة وعلوي زجاج وأماكن للأجهزة على المقاس.',
  // Project names
  'The Window Retreat':'ركن الشباك','Natural Wood TV Console':'كونسول تلفزيون خشب طبيعي','The Natural Wood Suite':'جناح الخشب الطبيعي','The Soft Arch Bedroom':'غرفة القوس الناعم','The Warm Grain Kitchen':'مطبخ الخشب الدافي','The Open Living Edit':'الليفينج المفتوح','The Floating Timber Bedroom':'غرفة السرير الطاير','The Quiet Timber Room':'غرفة الخشب الهادية','The Woven Light Suite':'جناح الخيزران','The Everyday Media Corner':'ركن التلفزيون','The Soft Gathering':'قعدة اللمّة','The Cane Dining Room':'سفرة الخيزران','The Social Kitchen':'مطبخ اللمّة','The Workshop Dining Set':'سفرة من الورشة','The Woven Home':'بيت الخيزران','The Timber Glow Suite':'جناح الخشب المضيء','The Ivory Line Kitchen':'المطبخ العاجي',
  // Piece names
  'Window Seat with Storage':'قعدة شباك بتخزين','Floating Console & Mirror':'كونسول طاير ومراية','Natural Cane Bed':'سرير خيزران','Wooden Daybed':'كنبة سرير خشب','Arched Mirror & Stool':'مراية مقوّسة وستول','Custom Wood Cladding':'تجليد خشب تفصيل','Cane Dining Armchairs':'كراسي سفرة خيزران','Cane-front Sideboard':'بوفيه بواجهة خيزران','Glazed Wardrobe':'دولاب بضلف زجاج','Linear Kitchen Cabinetry':'وحدات مطبخ بخطوط','Upholstered Storage Bed':'سرير منجّد بتخزين','Bespoke Kitchen Cabinetry':'وحدات مطبخ تفصيل','Round Dining Table & Chairs':'سفرة دائرية وكراسي','Floating Bed & Headboard':'سرير طاير وظهر خشب','Slatted Wardrobe':'دولاب شرايح خشب','Dressing Table & Stool':'تسريحة وستول','Open Media Console':'وحدة تلفزيون مفتوحة','Round Pedestal Coffee Table':'ترابيزة قهوة دائرية','Cane Dining Set':'طقم سفرة خيزران','Breakfast Bar & Cane Stools':'بار فطار وكراسي خيزران',
  // Piece descriptions
  'A fitted cushioned window seat with three storage drawers, shown in The Window Retreat, EW-003. Dimensions, upholstery and finish are confirmed to suit your space.':'قعدة شباك منجّدة على المقاس وتحتها 3 أدراج تخزين، من مشروع ركن الشباك EW-003. المقاسات والتنجيد والتشطيب بنأكدهم حسب مكانك.',
  'A wall-mounted drawer console with an extended shelf and illuminated mirror, shown alongside the window seat in EW-003. Dimensions, materials, lighting and installation requirements are reviewed before quotation.':'كونسول معلّق بأدراج ورف ممتد ومراية بإضاءة، جنب قعدة الشباك في مشروع EW-003. بنراجع المقاسات والخامات والإضاءة والتركيب قبل عرض السعر.',
  'A TV console with expressive wood grain, natural contours and block-style supports. Shown in project EW-002. Wood species, dimensions and finish are confirmed for each quotation.':'كونسول تلفزيون بتجزيعة خشب واضحة وحواف طبيعية وقواعد بلوك، من مشروع EW-002. نوع الخشب والمقاسات والتشطيب بيتأكدوا في كل عرض سعر.',
  'A warm wooden frame and cane headboard, made to suit your bedroom. Shown in our Natural Wood Suite.':'سرير بإطار خشب دافي وظهر خيزران، بيتعمل على مقاس أوضتك. من مشروع جناح الخشب الطبيعي.',
  'A wood-framed daybed with upholstered cushions, shown at the foot of the bed. Dimensions and upholstery are discussed for each order.':'كنبة سرير بإطار خشب ومراتب منجّدة، قدام السرير. المقاسات والتنجيد بنتفق عليهم في كل طلب.',
  'An arched wood-framed mirror paired with a handcrafted stool. A thoughtful accent for bedrooms and dressing spaces.':'مراية مقوّسة بإطار خشب ومعاها ستول شغل يدوي. لمسة حلوة لغرفة النوم أو الدريسنج.',
  'Made-to-measure wood cladding and steps, shown around a jacuzzi. Site dimensions, material suitability and installation requirements are reviewed before quoting.':'تجليد وسلالم خشب على المقاس حوالين جاكوزي. بنراجع مقاسات الموقع والخامة المناسبة والتركيب قبل عرض السعر.',
  // Photo captions
  'The overall setting':'المنظر العام','The complete setting':'المكان كامل','Window seat, floating drawer console and illuminated mirror together.':'قعدة الشباك والكونسول الطاير والمراية بإضاءتها مع بعض.','The window seat':'قعدة الشباك','Cushioned seating above three storage drawers.':'قعدة منجّدة فوق 3 أدراج تخزين.','Seating & storage':'قعدة وتخزين','A closer view of the seat, cushions and drawer fronts.':'لقطة أقرب للقعدة والمخدات ووشوش الأدراج.','Shelf & console details':'تفاصيل الأرفف والكونسول','Recessed shelves alongside the seat and floating drawer console.':'أرفف غاطسة جنب القعدة والكونسول الطاير.','Front perspective':'من قدام','The fitted seat framed by shelves on either side.':'القعدة على المقاس وعلى جنبيها الأرفف.','Upholstery details':'تفاصيل التنجيد','Close-up of the cushions, seat upholstery and integrated storage.':'لقطة قريبة للمخدات والتنجيد والتخزين.',
  'The complete console':'الكونسول كامل','Overall view of the TV console and its block-style supports.':'منظر عام للكونسول وقواعده البلوك.','Front elevation':'الواجهة','A front view showing the proportions of the installed console.':'لقطة من قدام بتبيّن نسب الكونسول بعد التركيب.','In the living space':'في الليفينج','The console shown alongside woven seating.':'الكونسول جنب قعدة منسوجة.','Natural grain':'تجزيعة الخشب','Close-up of the wood texture and supporting block.':'لقطة قريبة لملمس الخشب والقاعدة.','Edge & support':'الحافة والقاعدة','A closer look at the end profile and support.':'لقطة أقرب لطرف الكونسول والقاعدة.',
  'The bedroom':'غرفة النوم','Cane headboard, wood frame and upholstered daybed.':'ظهر خيزران وإطار خشب وكنبة سرير منجّدة.','The complete space':'المكان كامل','Furniture, textures and finishing details together.':'الأثاث والخامات والتشطيب مع بعض.','A different perspective':'من زاوية تانية','A closer look at the bedroom and seating.':'لقطة أقرب للأوضة والقعدة.','Mirror & stool':'المراية والستول','Handcrafted accents for the dressing space.':'قطع شغل يدوي لركن اللبس.','Finishing details':'تفاصيل التشطيب','Another view of the arched mirror and stool.':'لقطة تانية للمراية المقوّسة والستول.','Custom woodwork':'شغل خشب تفصيل','Jacuzzi wood cladding and integrated steps.':'تجليد خشب للجاكوزي بسلالمه.','During installation':'أثناء التركيب','Work in progress, before the final styling.':'الشغل لسه شغال قبل الفرش النهائي.',
  'Bed frame and timber headboard during installation.':'إطار السرير والظهر الخشب أثناء التركيب.','Lift-up bed storage':'تخزين تحت السرير','Kitchen and peninsula':'المطبخ والبنينسولا','Round dining setting':'سفرة دائرية','Furnished bedroom':'الأوضة بعد الفرش','Slatted wardrobe detail':'تفصيلة الدولاب الشرايح','Dressing table and stool':'التسريحة والستول','Media console and coffee table':'وحدة التلفزيون وترابيزة القهوة','Round pedestal coffee table':'ترابيزة القهوة الدائرية','Dining table and cane chairs':'السفرة والكراسي الخيزران','Breakfast bar and cane stools':'بار الفطار والكراسي الخيزران'
};
// Repeated sentence shapes, so every project does not need its own copy.
const AR_PATTERNS = [
  [/^Project detail (\d+)$/, (m) => `تفصيلة ${m[1]}`],
  [/^(.+) — actual project view (\d+)\.$/, (m) => `${t(m[1])} — من المشروع نفسه، صورة ${m[2]}.`],
  [/^(.+) — project photography, view (\d+)\.$/, (m) => `${t(m[1])} — من تصوير المشروع، صورة ${m[2]}.`],
  [/^(.+) — workshop photography, view (\d+)\.$/, (m) => `${t(m[1])} — تصوير من الورشة، صورة ${m[2]}.`],
  [/^(.+) — (.+)\.$/, (m) => `${t(m[1])} — ${t(m[2])}.`],
  [/^Shown in (.+), (EW-\d+)\. Dimensions, .+$/, (m) => `من مشروع ${t(m[1])} ${m[2]}. المقاسات والخامات والتشطيب والتركيب بنأكدهم معاك وقت عرض السعر.`],
  [/^(.+), shown in (.+), (EW-\d+)\. Dimensions, .+$/, (m) => `${t(m[1])}، من مشروع ${t(m[2])} ${m[3]}. بنراجع المقاسات والخامات والتشطيب والتركيب قبل عرض السعر.`]
];

function storedLang(){try{return localStorage.getItem('ew-lang');}catch{return null;}}
const requestedLang = new URLSearchParams(location.search).get('lang') || storedLang() || navigator.language || 'en';
let lang = requestedLang.toLowerCase().startsWith('ar') ? 'ar' : 'en';

function t(text){
  if(lang!=='ar') return text;
  if(Object.hasOwn(AR,text)) return AR[text];
  for(const [pattern,build] of AR_PATTERNS){const match=text.match(pattern);if(match) return build(match);}
  return text;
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
