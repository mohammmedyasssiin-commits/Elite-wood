'use strict';
// Arabic text for the site. Keys are the exact English strings; anything missing falls back to English.
const AR = {
  // Header and navigation
  'Skip to content':'روح للمحتوى','Elite Wood home':'الرئيسية','CRAFTING PREMIUM FURNITURE':'أثاث تفصيل بتشطيب راقي',
  'Main navigation':'القائمة الرئيسية','Mobile navigation':'قائمة الموبايل','Open navigation':'افتح القائمة','Close navigation':'اقفل القائمة',
  'Bedrooms':'غرف النوم','Dining Rooms':'السفرة','Living & Reception':'الليفينج والريسبشن','Kitchens':'المطابخ','Accent Pieces':'قطع مميزة',
  'LET’S TALK ↗':'كلّمنا ↖','Get in touch':'كلّمنا',
  // Hero
  'Bespoke Furniture · Cairo':'أثاث تفصيل · القاهرة','Furniture':'أثاث','Crafted':'متفصّل','Around You.':'على بيتك.',
  'Thoughtful designs, warm natural textures, and handcrafted furniture made for the way you live.':'تصميم مدروس، وخشب بملمس دافي، وقطع بتتنفذ في ورشتنا على مقاس بيتك وطريقة عيشتك.',
  'EXPLORE PROJECTS':'شوف شغلنا','CUSTOM ORDER':'اطلب تفصيل','Actual Elite Wood cane dining room':'أوضة سفرة خيزران من تنفيذ Elite Wood',
  // Spaces
  'Find your space':'ابدأ من المكان','Explore by Space':'اختار المكان','Start with a room, or discover a piece with a character of its own.':'ابدأ بأوضة كاملة، أو اختار قطعة واحدة ليها شخصيتها.',
  'Beds, wardrobes and complete bedroom settings.':'سراير ودواليب وغرف نوم كاملة.','Dining tables, chairs, sideboards and spaces for gathering.':'ترابيزات سفرة وكراسي وبوفيهات للّمة.',
  'Sofas, media units and comfortable spaces to unwind.':'ركن ووحدات تلفزيون وقعدة مريحة.','Fitted kitchens, breakfast bars and cabinetry.':'مطابخ على المقاس وبارات فطار ووحدات تخزين.',
  'Mirrors, occasional chairs, consoles and individual details.':'مرايات وكراسي وكونسولات وتفاصيل بتكمّل المكان.','EXPLORE →':'اتفرّج ←',
  // Projects
  'Real work · Individual stories':'شغل حقيقي · كل مشروع له حكاية','Choose a space':'اختار المكان','Find a room or piece':'دوّر على أوضة أو قطعة','Search within this space…':'ابحث في القسم ده…',
  'No projects match. Try another category or search.':'مفيش مشاريع مطابقة. جرّب قسم أو كلمة تانية.','SHOW MORE PROJECTS ↓':'مشاريع أكتر ↓','Choose a room':'اختار المشروع',
  'REQUEST A SIMILAR PROJECT →':'اطلب مشروع زي ده ←','VIEW COMPLETE PROJECT →':'شوف المشروع كامل ←','Pieces in this space':'القطع اللي في المكان ده','See the space in motion':'شوف المكان فيديو','Project video':'فيديو المشروع',
  'Project':'مشروع','EXPLORE ROOM ↗':'ادخل الأوضة ↖','STEP INSIDE →':'اتفرّج على المشروع ←','VIEW PIECE ↗':'شوف القطعة ↖','View piece →':'شوف القطعة ←','ENQUIRE ABOUT THIS PIECE →':'اسأل عن القطعة دي ←',
  'Work in progress':'أثناء التنفيذ','Project photography':'من تصوير المشروع','Complete project':'المشروع كامل',
  // Pieces
  'Made for your space':'معمول لمكانك','Pieces':'القطع','Discover the pieces in this space. Get in touch and our team will help you find the right fit for your home.':'دي القطع اللي في القسم ده. كلّمنا ونساعدك تختار المناسب لبيتك.',
  'Choose furniture space':'اختار قسم الأثاث','Search pieces':'دوّر على قطعة','Try mirror, bed, cladding…':'جرّب: مراية، سرير، تجليد…','No matching pieces. Try another search or category.':'مفيش قطع مطابقة. جرّب كلمة أو قسم تاني.',
  'MADE TO ORDER':'تفصيل حسب الطلب','Made to order':'تفصيل حسب الطلب','REQUEST THIS PIECE →':'اطلب القطعة دي ←',
  // Story
  'Behind the Craft':'ورا الشغل','Designed with Intention.':'متصمم بفكر.','Crafted with Care.':'ومتنفّذ بضمير.','Real furniture, real workshops, real installations. Explore the journey from concept and fabrication to the final piece in your home.':'أثاث حقيقي من ورشة حقيقية، متركّب في بيوت حقيقية. تابع الرحلة من الفكرة والتصنيع لحد ما القطعة توصل بيتك.','SEE OUR WORK ON INSTAGRAM':'شوف شغلنا على إنستجرام',
  // Contact
  "Let's talk about your space":'خلّينا نتكلم عن بيتك','Tell Us What':'قولّنا','You Have in Mind.':'عايز إيه.','Leave your name, phone number and a short note about what you need. Our team will contact you to discuss the details.':'سيب اسمك ورقمك وكلمتين عن اللي محتاجه، وهنكلّمك نتفق على التفاصيل.',
  'No measurements needed at this stage.':'مش محتاجين مقاسات دلوقتي.','WhatsApp · +20 109 959 9888 ↗':'واتساب · \u2066+20 109 959 9888\u2069 ↖','Prefer Instagram?':'تفضّل إنستجرام؟','Visit @elite.wood_m ↗':'صفحتنا \u2066@elite.wood_m\u2069 ↖',
  'Request a call back':'اطلب مكالمة','Your name':'الاسم','Phone / WhatsApp':'الموبايل / واتساب','What do you need?':'محتاج إيه؟','A bedroom, a kitchen, a piece you liked, or your own idea…':'غرفة نوم، مطبخ، قطعة عجبتك، أو فكرة في دماغك…',
  'Send your enquiry on WhatsApp and our team will contact you to discuss it. Nothing is sent until you press Send in WhatsApp.':'هتبعت طلبك على واتساب وهنكلّمك نتفق. مفيش حاجة بتتبعت غير لما تدوس إرسال في واتساب.',
  'CONTINUE TO WHATSAPP →':'كمّل على واتساب ←','Clear form':'امسح البيانات','Your callback request':'طلبك','OPEN WHATSAPP ↗':'افتح واتساب ↖','Copy request':'انسخ الطلب','Download .txt':'نزّله ملف',
  'Please enter your name.':'اكتب اسمك من فضلك.','Please enter a valid phone number.':'اكتب رقم موبايل صحيح.','Please tell us briefly what you need.':'قولّنا باختصار محتاج إيه.',
  'Request copied. Paste it into your conversation with Elite Wood.':'الطلب اتنسخ. الصقه في المحادثة مع Elite Wood.','Automatic copy is unavailable. The request is selected: press Ctrl+C / Cmd+C, or download it below.':'النسخ التلقائي مش متاح. الطلب متحدد: دوس Ctrl+C أو نزّله ملف.','Request downloaded. You can attach it in your conversation with Elite Wood.':'الطلب نزل عندك. تقدر تبعته في المحادثة مع Elite Wood.',
  '© 2026 Elite Wood · Crafting Premium Furniture':'© 2026 Elite Wood · أثاث تفصيل بتشطيب راقي','Furniture by Elite Wood · In collaboration with Mohamed Yassin Designs':'الأثاث من Elite Wood · بالتعاون مع Mohamed Yassin Designs',
  // Dialogs (the arrows swap because the layout is mirrored)
  'Close project gallery':'اقفل الصور','Close piece details':'اقفل التفاصيل','Previous image':'الصورة اللي قبلها','Next image':'الصورة اللي بعدها','←':'→','→':'←',
  'Dimensions':'المقاسات','Tailored to your space':'على مقاس مكانك','Materials & finish':'الخامات والتشطيب','Confirmed during your consultation':'بنأكدها معاك وقت الاتفاق','Made for you':'معمولة ليك','Our team will discuss the details and prepare a tailored proposal.':'بنتناقش في التفاصيل ونجهّز لك عرض مخصوص.',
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
  document.title=lang==='ar'?'Elite Wood | أثاث ومطابخ تفصيل في القاهرة':'Elite Wood | Furniture & Bespoke Spaces';
  for(let i=0;i<staticText.length;i+=2) staticText[i](t(staticText[i+1]));
}
applyStaticText();
