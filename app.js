'use strict';
// Business contact: Egyptian mobile, normalized to international format.
const WHATSAPP_NUMBER = '201099599888';
const products = [
  {id:'EW-F06',name:'Window Seat with Storage',category:'bespoke',image:'window-retreat-3.webp',description:'A fitted cushioned window seat with three storage drawers, shown in The Window Retreat, EW-003. Dimensions, upholstery and finish are confirmed to suit your space.'},
  {id:'EW-F07',name:'Floating Console & Mirror',category:'accents',image:'window-retreat-2.webp',description:'A wall-mounted drawer console with an extended shelf and illuminated mirror, shown alongside the window seat in EW-003. Dimensions, materials, lighting and installation requirements are reviewed before quotation.'},
  {id:'EW-F05',name:'Natural Wood TV Console',category:'bespoke',image:'tv-console-2.webp',description:'A TV console with expressive wood grain, natural contours and block-style supports. Shown in project EW-002. Wood species, dimensions and finish are confirmed for each quotation.'},
  {id:'EW-F01',name:'Natural Cane Bed',category:'bedroom',image:'IMG_0123.webp',description:'A warm wooden frame and cane headboard, made to suit your bedroom. Shown in our Natural Wood Suite.'},
  {id:'EW-F02',name:'Wooden Daybed',category:'bedroom',image:'IMG_0125.webp',description:'A wood-framed daybed with upholstered cushions, shown at the foot of the bed. Dimensions and upholstery are discussed for each order.'},
  {id:'EW-F03',name:'Arched Mirror & Stool',category:'accents',image:'IMG_0131.webp',description:'An arched wood-framed mirror paired with a handcrafted stool. A thoughtful accent for bedrooms and dressing spaces.'},
  {id:'EW-F04',name:'Custom Wood Cladding',category:'bespoke',image:'IMG_0120.webp',description:'Made-to-measure wood cladding and steps, shown around a jacuzzi. Site dimensions, material suitability and installation requirements are reviewed before quoting.'}
];
const suitePhotos = [
  ['IMG_0123.webp','The bedroom','Cane headboard, wood frame and upholstered daybed.'],
  ['IMG_0126.webp','The complete space','Furniture, textures and finishing details together.'],
  ['IMG_0125.webp','A different perspective','A closer look at the bedroom and seating.'],
  ['IMG_0131.webp','Mirror & stool','Handcrafted accents for the dressing space.'],
  ['IMG_0972.webp','Finishing details','Another view of the arched mirror and stool.'],
  ['IMG_0120.webp','Custom woodwork','Jacuzzi wood cladding and integrated steps.'],
  ['IMG_3541.webp','During installation','Work in progress, before the final styling.']
];
const projectData = {
 retreat:{code:'EW-003',title:'The Window Retreat',quote:'The Window Retreat · EW-003',description:'A made-to-fit window seat with three storage drawers and cushioned seating, framed by recessed shelves. A floating drawer console, extended shelf and illuminated mirror complete the space.',photos:[
 ['window-retreat-2.webp','The complete setting','Window seat, floating drawer console and illuminated mirror together.'],
 ['window-retreat-1.webp','The window seat','Cushioned seating above three storage drawers.'],
 ['window-retreat-3.webp','Seating & storage','A closer view of the seat, cushions and drawer fronts.'],
 ['window-retreat-4.webp','Shelf & console details','Recessed shelves alongside the seat and floating drawer console.'],
 ['window-retreat-5.webp','Front perspective','The fitted seat framed by shelves on either side.'],
 ['window-retreat-6.webp','Upholstery details','Close-up of the cushions, seat upholstery and integrated storage.']
 ]},
 console:{code:'EW-002',title:'Natural Wood TV Console',quote:'Natural Wood TV Console · EW-002',description:'A standalone TV console with expressive wood texture and sculptural supports. Explore the overall setting and close-up details.',photos:[
 ['tv-console-2.webp','The complete console','Overall view of the TV console and its block-style supports.'],
 ['tv-console-4.webp','Front elevation','A front view showing the proportions of the installed console.'],
 ['tv-console-5.webp','In the living space','The console shown alongside woven seating.'],
 ['tv-console-1.webp','Natural grain','Close-up of the wood texture and supporting block.'],
 ['tv-console-3.webp','Edge & support','A closer look at the end profile and support.']
 ]},
 suite:{code:'EW-001',title:'The Natural Wood Suite',quote:'The Natural Wood Suite · EW-001',description:'Custom cane headboard, wooden daybed, mirror and stool, and jacuzzi wood cladding. Furniture by Elite Wood, in collaboration with Mohamed Yassin Designs.',photos:suitePhotos}
};
Object.assign(projectData,{
  "p4": {
    "code": "EW-004",
    "title": "The Soft Arch Bedroom",
    "category": "bedroom",
    "cover": "p04-01.webp",
    "quote": "The Soft Arch Bedroom · EW-004",
    "description": "An upholstered bed with lift-up storage, bedside drawers and fitted cabinetry with arched shelving.",
    "photos": [
      [
        "p04-01.webp",
        "The overall setting",
        "The Soft Arch Bedroom — actual project view 1."
      ],
      [
        "p04-02.webp",
        "Project detail 2",
        "The Soft Arch Bedroom — actual project view 2."
      ],
      [
        "p04-04.webp",
        "Project detail 4",
        "The Soft Arch Bedroom — actual project view 4."
      ],
      [
        "p04-05.webp",
        "Project detail 5",
        "The Soft Arch Bedroom — actual project view 5."
      ],
      [
        "p04-06.webp",
        "Project detail 6",
        "The Soft Arch Bedroom — actual project view 6."
      ],
      [
        "p04-07.webp",
        "Project detail 7",
        "The Soft Arch Bedroom — actual project view 7."
      ],
      [
        "p04-08.webp",
        "Project detail 8",
        "The Soft Arch Bedroom — actual project view 8."
      ],
      [
        "p04-09.webp",
        "Project detail 9",
        "The Soft Arch Bedroom — Lift-up bed storage."
      ]
    ]
  },
  "p5": {
    "code": "EW-005",
    "title": "The Warm Grain Kitchen",
    "category": "kitchens",
    "cover": "p05-03.webp",
    "quote": "The Warm Grain Kitchen · EW-005",
    "description": "Wood-look cabinetry, glazed upper doors and a curved, fluted peninsula bring the kitchen together.",
    "photos": [
      [
        "p05-03.webp",
        "The overall setting",
        "The Warm Grain Kitchen — Kitchen and peninsula."
      ],
      [
        "p05-01.webp",
        "Project detail 1",
        "The Warm Grain Kitchen — actual project view 1."
      ],
      [
        "p05-02.webp",
        "Project detail 2",
        "The Warm Grain Kitchen — actual project view 2."
      ],
      [
        "p05-04.webp",
        "Project detail 4",
        "The Warm Grain Kitchen — actual project view 4."
      ],
      [
        "p05-05.webp",
        "Project detail 5",
        "The Warm Grain Kitchen — actual project view 5."
      ]
    ]
  },
  "p6": {
    "code": "EW-006",
    "title": "The Open Living Edit",
    "category": "living",
    "cover": "p06-03.webp",
    "quote": "The Open Living Edit · EW-006",
    "description": "A round dining setting, floating media console and fitted shelving within an open living space.",
    "photos": [
      [
        "p06-03.webp",
        "The overall setting",
        "The Open Living Edit — actual project view 3."
      ],
      [
        "p06-01.webp",
        "Project detail 1",
        "The Open Living Edit — Round dining setting."
      ],
      [
        "p06-02.webp",
        "Project detail 2",
        "The Open Living Edit — actual project view 2."
      ],
      [
        "p06-04.webp",
        "Project detail 4",
        "The Open Living Edit — actual project view 4."
      ],
      [
        "p06-05.webp",
        "Project detail 5",
        "The Open Living Edit — actual project view 5."
      ],
      [
        "p06-06.webp",
        "Project detail 6",
        "The Open Living Edit — actual project view 6."
      ],
      [
        "p06-07.webp",
        "Project detail 7",
        "The Open Living Edit — actual project view 7."
      ]
    ]
  },
  "p7": {
    "code": "EW-007",
    "title": "The Floating Timber Bedroom",
    "category": "bedroom",
    "cover": "p07-03.webp",
    "quote": "The Floating Timber Bedroom · EW-007",
    "description": "A broad wood headboard and raised bed frame, shown during installation and in the furnished room.",
    "photos": [
      [
        "p07-03.webp",
        "The overall setting",
        "The Floating Timber Bedroom — Furnished bedroom."
      ],
      [
        "p07-01.webp",
        "During installation",
        "Bed frame and timber headboard during installation."
      ],
      [
        "p07-02.webp",
        "During installation",
        "Bed frame and timber headboard during installation."
      ]
    ]
  },
  "p8": {
    "code": "EW-008",
    "title": "The Quiet Timber Room",
    "category": "bedroom",
    "cover": "p08-04.webp",
    "quote": "The Quiet Timber Room · EW-008",
    "description": "A light bedroom setting with a timber bed, floating surfaces, mirror and slatted wardrobe.",
    "photos": [
      [
        "p08-04.webp",
        "The overall setting",
        "The Quiet Timber Room — actual project view 4."
      ],
      [
        "p08-01.webp",
        "Project detail 1",
        "The Quiet Timber Room — actual project view 1."
      ],
      [
        "p08-02.webp",
        "Project detail 2",
        "The Quiet Timber Room — actual project view 2."
      ],
      [
        "p08-03.webp",
        "Project detail 3",
        "The Quiet Timber Room — Slatted wardrobe detail."
      ]
    ]
  },
  "p9": {
    "code": "EW-009",
    "title": "The Woven Light Suite",
    "category": "bedroom",
    "cover": "p09-03.webp",
    "quote": "The Woven Light Suite · EW-009",
    "description": "Cane-front cabinetry, an upholstered bed, dressing table and mirrors with warm wood surrounds.",
    "photos": [
      [
        "p09-03.webp",
        "The overall setting",
        "The Woven Light Suite — Dressing table and stool."
      ],
      [
        "p09-01.webp",
        "Project detail 1",
        "The Woven Light Suite — actual project view 1."
      ],
      [
        "p09-02.webp",
        "Project detail 2",
        "The Woven Light Suite — actual project view 2."
      ],
      [
        "p09-04.webp",
        "Project detail 4",
        "The Woven Light Suite — actual project view 4."
      ],
      [
        "p09-05.webp",
        "Project detail 5",
        "The Woven Light Suite — actual project view 5."
      ],
      [
        "p09-06.webp",
        "Project detail 6",
        "The Woven Light Suite — actual project view 6."
      ],
      [
        "p09-07.webp",
        "Project detail 7",
        "The Woven Light Suite — actual project view 7."
      ]
    ]
  },
  "p10": {
    "code": "EW-010",
    "title": "The Everyday Media Corner",
    "category": "living",
    "cover": "p10-03.webp",
    "quote": "The Everyday Media Corner · EW-010",
    "description": "A fitted media corner combining open storage, floating shelves and a wood coffee table.",
    "photos": [
      [
        "p10-03.webp",
        "The overall setting",
        "The Everyday Media Corner — Media console and coffee table."
      ],
      [
        "p10-01.webp",
        "Project detail 1",
        "The Everyday Media Corner — actual project view 1."
      ],
      [
        "p10-04.webp",
        "Project detail 4",
        "The Everyday Media Corner — actual project view 4."
      ]
    ],
    "video": "p10-02.mp4"
  },
  "p11": {
    "code": "EW-011",
    "title": "The Soft Gathering",
    "category": "living",
    "cover": "p11-03.webp",
    "quote": "The Soft Gathering · EW-011",
    "description": "A light upholstered corner sofa, accent chairs and round wood coffee table arranged for conversation.",
    "photos": [
      [
        "p11-03.webp",
        "The overall setting",
        "The Soft Gathering — actual project view 3."
      ],
      [
        "p11-01.webp",
        "Project detail 1",
        "The Soft Gathering — Round pedestal coffee table."
      ],
      [
        "p11-02.webp",
        "Project detail 2",
        "The Soft Gathering — actual project view 2."
      ],
      [
        "p11-04.webp",
        "Project detail 4",
        "The Soft Gathering — actual project view 4."
      ],
      [
        "p11-05.webp",
        "Project detail 5",
        "The Soft Gathering — actual project view 5."
      ]
    ]
  },
  "p12": {
    "code": "EW-012",
    "title": "The Cane Dining Room",
    "category": "dining",
    "cover": "p12-04.webp",
    "quote": "The Cane Dining Room · EW-012",
    "description": "A wood dining table and cane chairs, complemented by a cane-front sideboard and arched console mirror.",
    "photos": [
      [
        "p12-04.webp",
        "The overall setting",
        "The Cane Dining Room — Dining table and cane chairs."
      ],
      [
        "p12-01.webp",
        "Project detail 1",
        "The Cane Dining Room — actual project view 1."
      ],
      [
        "p12-02.webp",
        "Project detail 2",
        "The Cane Dining Room — actual project view 2."
      ],
      [
        "p12-03.webp",
        "Project detail 3",
        "The Cane Dining Room — actual project view 3."
      ],
      [
        "p12-05.webp",
        "Project detail 5",
        "The Cane Dining Room — actual project view 5."
      ],
      [
        "p12-06.webp",
        "Project detail 6",
        "The Cane Dining Room — actual project view 6."
      ]
    ]
  },
  "p13": {
    "code": "EW-013",
    "title": "The Social Kitchen",
    "category": "kitchens",
    "cover": "p13-06.webp",
    "quote": "The Social Kitchen · EW-013",
    "description": "A breakfast bar with cane stools, illuminated shelving and a framed opening linking kitchen and living spaces.",
    "photos": [
      [
        "p13-06.webp",
        "The overall setting",
        "The Social Kitchen — Breakfast bar and cane stools."
      ],
      [
        "p13-01.webp",
        "Project detail 1",
        "The Social Kitchen — actual project view 1."
      ],
      [
        "p13-02.webp",
        "Project detail 2",
        "The Social Kitchen — actual project view 2."
      ],
      [
        "p13-03.webp",
        "Project detail 3",
        "The Social Kitchen — actual project view 3."
      ],
      [
        "p13-04.webp",
        "Project detail 4",
        "The Social Kitchen — actual project view 4."
      ],
      [
        "p13-05.webp",
        "Project detail 5",
        "The Social Kitchen — actual project view 5."
      ],
      [
        "p13-08.webp",
        "Project detail 8",
        "The Social Kitchen — actual project view 8."
      ],
      [
        "p13-09.webp",
        "Project detail 9",
        "The Social Kitchen — actual project view 9."
      ],
      [
        "p13-10.webp",
        "Project detail 10",
        "The Social Kitchen — actual project view 10."
      ],
      [
        "p13-11.webp",
        "Project detail 11",
        "The Social Kitchen — actual project view 11."
      ],
      [
        "p13-12.webp",
        "Project detail 12",
        "The Social Kitchen — actual project view 12."
      ]
    ]
  }
});
Object.assign(projectData.suite,{category:'bedroom',cover:'IMG_0126.webp'});
Object.assign(projectData.console,{category:'living',cover:'tv-console-2.webp'});
Object.assign(projectData.retreat,{category:'bespoke',cover:'window-retreat-2.webp'});
products.unshift(...[
  {
    "id": "EW-F08",
    "name": "Upholstered Storage Bed",
    "category": "bedroom",
    "image": "p04-09.webp",
    "description": "Lift-up bed storage, shown in The Soft Arch Bedroom, EW-004. Dimensions, materials, finish and installation requirements are reviewed before quotation."
  },
  {
    "id": "EW-F09",
    "name": "Bespoke Kitchen Cabinetry",
    "category": "kitchens",
    "image": "p05-03.webp",
    "description": "Kitchen and peninsula, shown in The Warm Grain Kitchen, EW-005. Dimensions, materials, finish and installation requirements are reviewed before quotation."
  },
  {
    "id": "EW-F10",
    "name": "Round Dining Table & Chairs",
    "category": "dining",
    "image": "p06-01.webp",
    "description": "Round dining setting, shown in The Open Living Edit, EW-006. Dimensions, materials, finish and installation requirements are reviewed before quotation."
  },
  {
    "id": "EW-F11",
    "name": "Floating Bed & Headboard",
    "category": "bedroom",
    "image": "p07-03.webp",
    "description": "Furnished bedroom, shown in The Floating Timber Bedroom, EW-007. Dimensions, materials, finish and installation requirements are reviewed before quotation."
  },
  {
    "id": "EW-F12",
    "name": "Slatted Wardrobe",
    "category": "bedroom",
    "image": "p08-03.webp",
    "description": "Slatted wardrobe detail, shown in The Quiet Timber Room, EW-008. Dimensions, materials, finish and installation requirements are reviewed before quotation."
  },
  {
    "id": "EW-F13",
    "name": "Dressing Table & Stool",
    "category": "accents",
    "image": "p09-03.webp",
    "description": "Dressing table and stool, shown in The Woven Light Suite, EW-009. Dimensions, materials, finish and installation requirements are reviewed before quotation."
  },
  {
    "id": "EW-F14",
    "name": "Open Media Console",
    "category": "living",
    "image": "p10-03.webp",
    "description": "Media console and coffee table, shown in The Everyday Media Corner, EW-010. Dimensions, materials, finish and installation requirements are reviewed before quotation."
  },
  {
    "id": "EW-F15",
    "name": "Round Pedestal Coffee Table",
    "category": "living",
    "image": "p11-01.webp",
    "description": "Round pedestal coffee table, shown in The Soft Gathering, EW-011. Dimensions, materials, finish and installation requirements are reviewed before quotation."
  },
  {
    "id": "EW-F16",
    "name": "Cane Dining Set",
    "category": "dining",
    "image": "p12-04.webp",
    "description": "Dining table and cane chairs, shown in The Cane Dining Room, EW-012. Dimensions, materials, finish and installation requirements are reviewed before quotation."
  },
  {
    "id": "EW-F17",
    "name": "Breakfast Bar & Cane Stools",
    "category": "kitchens",
    "image": "p13-06.webp",
    "description": "Breakfast bar and cane stools, shown in The Social Kitchen, EW-013. Dimensions, materials, finish and installation requirements are reviewed before quotation."
  }
]);
Object.assign(projectData,{
  "p14": {
    "code": "EW-014",
    "title": "The Workshop Dining Set",
    "category": "dining",
    "cover": "p14-03.webp",
    "quote": "The Workshop Dining Set · EW-014",
    "description": "A wood dining table with cane-backed armchairs and upholstered seats, photographed at the workshop.",
    "photos": [
      [
        "p14-03.webp",
        "The overall setting",
        "The Workshop Dining Set — workshop photography, view 3."
      ],
      [
        "p14-01.webp",
        "Project detail 1",
        "The Workshop Dining Set — workshop photography, view 1."
      ],
      [
        "p14-02.webp",
        "Project detail 2",
        "The Workshop Dining Set — workshop photography, view 2."
      ],
      [
        "p14-04.webp",
        "Project detail 4",
        "The Workshop Dining Set — workshop photography, view 4."
      ],
      [
        "p14-05.webp",
        "Project detail 5",
        "The Workshop Dining Set — workshop photography, view 5."
      ],
      [
        "p14-06.webp",
        "Project detail 6",
        "The Workshop Dining Set — workshop photography, view 6."
      ],
      [
        "p14-07.webp",
        "Project detail 7",
        "The Workshop Dining Set — workshop photography, view 7."
      ]
    ]
  },
  "p15": {
    "code": "EW-015",
    "title": "The Woven Home",
    "category": "living",
    "cover": "p15-03.webp",
    "quote": "The Woven Home · EW-015",
    "description": "A coordinated dining and living setting with cane-backed chairs, a cane-front sideboard, round coffee table and media unit.",
    "photos": [
      [
        "p15-03.webp",
        "The overall setting",
        "The Woven Home — project photography, view 3."
      ],
      [
        "p15-01.webp",
        "Project detail 1",
        "The Woven Home — project photography, view 1."
      ],
      [
        "p15-02.webp",
        "Project detail 2",
        "The Woven Home — project photography, view 2."
      ],
      [
        "p15-04.webp",
        "Project detail 4",
        "The Woven Home — project photography, view 4."
      ],
      [
        "p15-05.webp",
        "Project detail 5",
        "The Woven Home — project photography, view 5."
      ],
      [
        "p15-06.webp",
        "Project detail 6",
        "The Woven Home — project photography, view 6."
      ],
      [
        "p15-07.webp",
        "Project detail 7",
        "The Woven Home — project photography, view 7."
      ],
      [
        "p15-08.webp",
        "Project detail 8",
        "The Woven Home — project photography, view 8."
      ],
      [
        "p15-09.webp",
        "Project detail 9",
        "The Woven Home — project photography, view 9."
      ],
      [
        "p15-10.webp",
        "Project detail 10",
        "The Woven Home — project photography, view 10."
      ]
    ]
  },
  "p16": {
    "code": "EW-016",
    "title": "The Timber Glow Suite",
    "category": "bedroom",
    "cover": "p16-04.webp",
    "quote": "The Timber Glow Suite · EW-016",
    "description": "A bedroom with a slatted wood headboard, floating bedside drawers, glazed wardrobe doors and an illuminated dressing mirror.",
    "photos": [
      [
        "p16-04.webp",
        "The overall setting",
        "The Timber Glow Suite — project photography, view 4."
      ],
      [
        "p16-01.webp",
        "Project detail 1",
        "The Timber Glow Suite — project photography, view 1."
      ],
      [
        "p16-02.webp",
        "Project detail 2",
        "The Timber Glow Suite — project photography, view 2."
      ],
      [
        "p16-03.webp",
        "Project detail 3",
        "The Timber Glow Suite — project photography, view 3."
      ],
      [
        "p16-05.webp",
        "Project detail 5",
        "The Timber Glow Suite — project photography, view 5."
      ],
      [
        "p16-06.webp",
        "Project detail 6",
        "The Timber Glow Suite — project photography, view 6."
      ],
      [
        "p16-07.webp",
        "Project detail 7",
        "The Timber Glow Suite — project photography, view 7."
      ],
      [
        "p16-08.webp",
        "Project detail 8",
        "The Timber Glow Suite — project photography, view 8."
      ],
      [
        "p16-10.webp",
        "Project detail 10",
        "The Timber Glow Suite — project photography, view 10."
      ]
    ]
  },
  "p17": {
    "code": "EW-017",
    "title": "The Ivory Line Kitchen",
    "category": "kitchens",
    "cover": "p17-05.webp",
    "quote": "The Ivory Line Kitchen · EW-017",
    "description": "A fitted kitchen with light cabinet fronts, dark linear details, glazed upper doors and integrated appliance spaces.",
    "photos": [
      [
        "p17-05.webp",
        "The overall setting",
        "The Ivory Line Kitchen — project photography, view 5."
      ],
      [
        "p17-01.webp",
        "Project detail 1",
        "The Ivory Line Kitchen — project photography, view 1."
      ],
      [
        "p17-03.webp",
        "Project detail 3",
        "The Ivory Line Kitchen — project photography, view 3."
      ],
      [
        "p17-07.webp",
        "Project detail 7",
        "The Ivory Line Kitchen — project photography, view 7."
      ],
      [
        "p17-09.webp",
        "Project detail 9",
        "The Ivory Line Kitchen — project photography, view 9."
      ]
    ]
  }
});
products.unshift(...[
  {
    "id": "EW-F18",
    "name": "Cane Dining Armchairs",
    "category": "dining",
    "image": "p14-02.webp",
    "description": "Shown in The Workshop Dining Set, EW-014. Dimensions, materials, finish and installation requirements are confirmed during your quotation."
  },
  {
    "id": "EW-F19",
    "name": "Cane-front Sideboard",
    "category": "accents",
    "image": "p15-01.webp",
    "description": "Shown in The Woven Home, EW-015. Dimensions, materials, finish and installation requirements are confirmed during your quotation."
  },
  {
    "id": "EW-F20",
    "name": "Glazed Wardrobe",
    "category": "bedroom",
    "image": "p16-02.webp",
    "description": "Shown in The Timber Glow Suite, EW-016. Dimensions, materials, finish and installation requirements are confirmed during your quotation."
  },
  {
    "id": "EW-F21",
    "name": "Linear Kitchen Cabinetry",
    "category": "kitchens",
    "image": "p17-05.webp",
    "description": "Shown in The Ivory Line Kitchen, EW-017. Dimensions, materials, finish and installation requirements are confirmed during your quotation."
  }
]);
const roomViews={"suite":{"bedroom":{"files":["IMG_0123.webp","IMG_0125.webp","IMG_0126.webp","IMG_3541.webp"],"items":["EW-F01","EW-F02"]}},"console":{"living":{"items":["EW-F05"]}},"retreat":{"living":{"items":["EW-F06","EW-F07"]}},"p4":{"bedroom":{"items":["EW-F08"]}},"p5":{"kitchens":{"items":["EW-F09"]}},"p6":{"dining":{"indices":[1,3],"items":["EW-F10"]},"living":{"indices":[2,4,5,6,7],"items":[]}},"p7":{"bedroom":{"items":["EW-F11"]}},"p8":{"bedroom":{"items":["EW-F12"]}},"p9":{"bedroom":{"indices":[2,4],"items":["EW-F13"]}},"p10":{"living":{"items":["EW-F14"]}},"p11":{"living":{"items":["EW-F15"]}},"p12":{"dining":{"indices":[1,2,4,5],"items":["EW-F16"]}},"p13":{"kitchens":{"items":["EW-F17"]}},"p14":{"dining":{"items":["EW-F18"]}},"p15":{"dining":{"indices":[1,2,3,4,5,8],"items":["EW-F19"]},"living":{"indices":[6,7,9,10],"items":[]}},"p16":{"bedroom":{"indices":[1,2,4,5,6,8,9,10],"items":["EW-F20"]}},"p17":{"kitchens":{"items":["EW-F21"]}}};
const productSpaces={"EW-F01":["bedroom"],"EW-F02":["bedroom"],"EW-F03":["accents"],"EW-F04":["accents"],"EW-F05":["living","accents"],"EW-F06":["living"],"EW-F07":["accents"],"EW-F08":["bedroom"],"EW-F09":["kitchens"],"EW-F10":["dining"],"EW-F11":["bedroom"],"EW-F12":["bedroom"],"EW-F13":["accents"],"EW-F14":["living"],"EW-F15":["living","accents"],"EW-F16":["dining"],"EW-F17":["kitchens"],"EW-F18":["dining","accents"],"EW-F19":["dining","accents"],"EW-F20":["bedroom"],"EW-F21":["kitchens"]};
// Best photo to lead with; a project in two spaces can lead with a different photo in each.
const covers={
  kitchens:{p13:'p13-06',p17:'p17-07',p5:'p05-05'},
  bedroom:{p16:'p16-10',p9:'p09-04',p8:'p08-04',p7:'p07-03',p4:'p04-01',suite:'IMG_0123'},
  dining:{p12:'p12-01',p14:'p14-06',p15:'p15-02',p6:'p06-03'},
  living:{p11:'p11-03',retreat:'window-retreat-1',console:'tv-console-5',p6:'p06-06',p10:'p10-04',p15:'p15-07'}
};
// Photos that show each piece, best one first.
const pieceShots={'EW-F18':['p14-06','p14-02','p14-01','p14-04'],'EW-F19':['p15-01','p15-05'],'EW-F20':['p16-02','p16-08','p16-06'],'EW-F21':['p17-07','p17-01','p17-03','p17-09'],'EW-F08':['p04-01','p04-09','p04-04','p04-06'],'EW-F09':['p05-05','p05-03','p05-02','p05-01'],'EW-F10':['p06-03','p06-01'],'EW-F11':['p07-03','p07-01','p07-02'],'EW-F12':['p08-03'],'EW-F13':['p09-03','p09-06'],'EW-F14':['p10-04','p10-03','p10-01'],'EW-F15':['p11-05','p11-04','p11-01','p11-02'],'EW-F16':['p12-05','p12-01','p12-04'],'EW-F17':['p13-02','p13-12','p13-06','p13-01','p13-03'],'EW-F06':['window-retreat-1','window-retreat-3','window-retreat-4','window-retreat-6'],'EW-F07':['window-retreat-2'],'EW-F05':['tv-console-2','tv-console-1','tv-console-3','tv-console-5'],'EW-F01':['IMG_0123','IMG_0126'],'EW-F02':['IMG_0125','IMG_0123'],'EW-F03':['IMG_0131','IMG_0972'],'EW-F04':['IMG_0120']};
const colours=['Wood','Beige','White'];
const spaceNames={all:'All pieces',kitchens:'Kitchens',bedroom:'Bedrooms',dining:'Dining Rooms',living:'Living & Reception',accents:'Accent Pieces'};
const collections=[['bedroom','p08-04'],['kitchens','p13-02'],['living','p11-04'],['dining','p15-02']];
// "section" is the heading in prices.txt that holds the price, contents and offer line. "project" marks a room already made.
// "photos" gives the separate photo of a piece that is not in the catalogue, by the name typed in prices.txt.
// The first of "shots" is the cover: the poster of the whole set, shown uncropped wherever the offer appears.
const offers=[
  {id:'OFFER-LIVING-DINING',section:'ليفينج وسفرة',name:'Living & Dining',description:'A set we have already made and delivered, made again to your measurements.',shots:['set-living-dining','set-living','set-dining-room'],photos:{'ركنة':'set-sofa','ترابيزة قهوة':'set-coffee-table','ترابيزة جانبية صغيرة':'set-side-table','سفرة دائرية':'set-dining','4 كراسي':'set-chair'}},
  {id:'OFFER-BEDROOM',section:'غرفة النوم',project:'suite',name:'Complete bedroom',description:'The same bedroom we made for The Natural Wood Suite, made again to your room’s measurements.',shots:['IMG_0123','IMG_0125','IMG_0131','IMG_0126']},
  {id:'OFFER-LIVING',section:'الليفينج',project:'p11',name:'Complete living room',description:'The same living room we made for The Soft Gathering, made again to your room’s measurements.',shots:['p11-04','p11-05','p11-03','p11-01']},
  {id:'OFFER-DINING',section:'السفرة',project:'p12',name:'Complete dining room',description:'The same dining room we made for The Cane Dining Room, made again to your room’s measurements.',shots:['p12-05','p12-04','p12-01','p12-03']},
  {id:'OFFER-HOME',section:'3 غرف سوا',name:'Three rooms together',description:'Bedroom, living room and dining room in one order.',shots:['p12-04','IMG_0123','p11-04','p12-05']}
];
offers.forEach(offer=>{pieceShots[offer.id]=offer.shots;});
const spots=[['EW-F01',68.5,36],['EW-F02',26,60]];

const $=(s,root=document)=>root.querySelector(s);
const $$=(s,root=document)=>[...root.querySelectorAll(s)];
const main=$('#main');
const product=id=>products.find(p=>p.id===id);
// Markup below is built only from the fixed local catalogue; typed text is always set with textContent.
function photo(name,alt,sizes,eager){return `<img src="assets/sm/${name}.webp" srcset="assets/sm/${name}.webp 600w, assets/${name}.webp 1350w" sizes="${sizes}" alt="${alt}"${eager?'':' loading="lazy"'} decoding="async">`;}
const waLink=text=>`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
const crumbs=(...items)=>`<nav class="crumbs" aria-label="Breadcrumb"><a href="#home">${t('Home')}</a>${items.map(x=>`<span>${x}</span>`).join('')}</nav>`;

/* ---------- Prices and offers, all typed in prices.txt ---------- */
const prices={};
const liveOffer=id=>liveOffers().find(offer=>offer.id===id);
const liveOffers=()=>offers.filter(offer=>prices[offer.id]||offer.shown);
const names=list=>list.split('+').map(x=>x.trim()).filter(Boolean);
function readPrices(text){
  let offer=null,inPieces=false;
  for(const line of text.split(/\r?\n/)){
    const heading=line.match(/^\s*\[(.+)\]\s*$/)?.[1].trim();
    if(heading){inPieces=heading==='القطع';offer=offers.find(o=>o.section===heading);continue;}
    const at=line.indexOf('=');
    if(at<0)continue;
    const label=line.slice(0,at).trim(),value=line.slice(at+1).trim();
    if(inPieces){const id=label.match(/EW-F\d+/)?.[0];if(id&&value)prices[id]=value;}
    else if(offer&&label==='السعر'&&value)prices[offer.id]=value;
    else if(offer&&label==='القطع')offer.contents=names(value);
    else if(offer&&label==='مش جوه العرض')offer.apart=names(value);
    else if(offer&&label==='يظهر من غير سعر')offer.shown=/^[أاإ]يو[هة]|^نعم/.test(value);
    else if(offer&&label==='جملة العرض')offer.line=value;
    else if(offer&&value)(offer.prices??={})[label]=value;
  }
}
const safe=s=>s.replace(/[&<>"]/g,c=>`&#${c.charCodeAt(0)};`);
// Typed text is Arabic; names the site already knows are shown in the visitor's language.
const typed=s=>lang==='ar'?s:Object.keys(AR).find(key=>AR[key]===s)||s;
// No price typed: nothing at all is shown in its place.
const priceTag=(value,tag='span')=>value?`<${tag} class="price">${priceLabel(value)}</${tag}>`:'';
function priceLabel(value){
  const number=value.replace(/[,\s]/g,'');
  return /^\d+$/.test(number)?`${Number(number).toLocaleString('en-US')} ${t('EGP')}`:`<bdi>${safe(typed(value))}</bdi>`;
}
const contents=offer=>(offer.contents||[]).map(typed);
const offerLine=offer=>offer.line?`<span class="offer-line"><bdi>${safe(offer.line)}</bdi></span>`:'';

/* ---------- Order list ---------- */
let order=[];
function loadOrder(){try{order=(JSON.parse(localStorage.getItem('ew-order'))||[]).filter(line=>product(line.id)&&colours.includes(line.colour)&&line.qty>0);}catch{/* No saved order, or storage is blocked. */}}
function lineText(line){return `${line.qty} × ${t(product(line.id).name)} (${line.id})، ${t('Colour')}: ${t(line.colour)}`.replace('،',lang==='ar'?'،':',');}
function orderMessage(lines){return `${t('Hello Elite Wood, I would like to order:')}\n${lines.map(lineText).join('\n')}`;}
function saveOrder(){try{localStorage.setItem('ew-order',JSON.stringify(order));}catch{/* The order lasts for this visit only. */}renderOrder();}
function renderOrder(){
  const count=order.reduce((sum,line)=>sum+line.qty,0);
  $('#order-count').hidden=!count;$('#order-count').textContent=count;
  $('#order-items').innerHTML=order.length?order.map((line,i)=>`<div class="line">${photo(pieceShots[line.id][0],'','80px')}<div><strong>${t(product(line.id).name)}</strong><span>${t(line.colour)}</span>${priceTag(prices[line.id])}${quantity(line.qty,`data-line="${i}"`)}<button type="button" class="link" data-remove="${i}">${t('Remove')}</button></div></div>`).join(''):`<p>${t('No pieces yet. Open any piece and add it here.')}</p>`;
  $('#order-send').hidden=!order.length;
  $('#order-send a').href=waLink(orderMessage(order));
}
function quantity(n,attrs=''){return `<div class="qty" ${attrs}><button type="button" data-step="-1" aria-label="${t('Fewer')}">−</button><output>${n}</output><button type="button" data-step="1" aria-label="${t('More')}">+</button></div>`;}

/* ---------- Building blocks ---------- */
function panel(id,full){
  const p=product(id),shots=pieceShots[id],name=t(p.name);
  return `<article class="panel" data-panel="${id}">
    <div class="thumbs">${shots.map((s,i)=>`<button type="button" data-shot="${s}" aria-label="${name} ${i+1}" aria-pressed="${i===0}">${photo(s,'','64px')}</button>`).join('')}</div>
    <div class="shot">${photo(shots[0],name,'(max-width:760px) 90vw, 580px',full)}</div>
    <div class="buy">
      ${full?`<h1>${name}</h1>`:`<h2><a href="#item-${id}">${name}</a></h2>`}
      ${priceTag(prices[id],'p')}
      ${full?`<p class="about">${t(p.description)}</p>`:''}
      <fieldset><legend>${t('Choose a colour')}</legend>${colours.map((c,i)=>`<label><input type="radio" name="colour-${id}" value="${c}"${i===0?' checked':''}><span>${t(c)}</span></label>`).join('')}</fieldset>
      <strong class="qty-label">${t('Quantity')}</strong>
      <div class="buy-row">${quantity(1)}<button type="button" class="btn" data-add="${id}">${t('Add to order')}</button></div>
      <a class="btn wa wide" data-buy="${id}" target="_blank" rel="noopener" href="${waLink(orderMessage([{id,colour:colours[0],qty:1}]))}">${t('Order now on WhatsApp')}</a>
      ${full?'':`<a class="link" href="#item-${id}">${t('View full details')}</a>`}
    </div>
  </article>`;
}
function pieceCard(p){return `<a class="card" href="#item-${p.id}">${photo(pieceShots[p.id][0],t(p.name),'(max-width:760px) 45vw, 25vw')}${priceTag(prices[p.id])}<strong>${t(p.name)}</strong></a>`;}
function offerCard(o){return `<a href="#item-${o.id}">${photo(o.shots[0],t(o.name),'(max-width:760px) 95vw, 25vw')}<strong>${t(o.name)}</strong><span>${safe(contents(o).join(lang==='ar'?'، ':', '))}</span>${priceTag(prices[o.id],'b')}${offerLine(o)}</a>`;}
const offerCards=()=>`<div class="promo posters">${liveOffers().map(offerCard).join('')}</div>`;
const projectCover=key=>Object.values(covers).map(set=>set[key]).find(Boolean);
function projectCard(key){return `<a class="card" href="#project-${key}">${photo(projectCover(key),t(projectData[key].title),'(max-width:760px) 45vw, 25vw')}<strong>${t(projectData[key].title)}</strong></a>`;}
function searchForm(){return `<form class="search" role="search" data-search><input name="q" type="search" placeholder="${t('Looking for something specific?')}" aria-label="${t('Search')}"><button type="submit" aria-label="${t('Search')}">${$('.bar .search button').innerHTML}</button></form>`;}

// An offer is one photo of the whole set, what is in it, and one button. Its pieces follow, each on its own.
function offerPanel(o,full){
  const name=t(o.name),message=`${t('Hello Elite Wood, I would like this offer:')} ${name}\n${contents(o).join(' + ')}`;
  return `<article class="panel offer" data-panel="${o.id}">
    <div class="thumbs">${o.shots.map((s,i)=>`<button type="button" data-shot="${s}" aria-label="${name} ${i+1}" aria-pressed="${i===0}">${photo(s,'','64px')}</button>`).join('')}</div>
    <div class="shot">${photo(o.shots[0],name,'(max-width:760px) 90vw, 580px',full)}</div>
    <div class="buy">
      ${full?`<h1>${name}</h1>`:`<h2><a href="#item-${o.id}">${name}</a></h2>`}
      ${priceTag(prices[o.id],'p')}${offerLine(o)}
      <p class="about">${t(o.description)}${o.project?` <a class="link" href="#project-${o.project}">${t('View the project')}</a>`:''}</p>
      <ul class="includes" aria-label="${t('What is in the offer')}">${contents(o).map(x=>`<li>${safe(x)}</li>`).join('')}</ul>
      ${o.apart?.length?`<p class="apart">${t('Shown in the photo but not in the offer, sold separately:')} ${safe(o.apart.map(typed).join(lang==='ar'?'، ':', '))}</p>`:''}
      <a class="btn wa wide" target="_blank" rel="noopener" href="${waLink(message)}">${t('Order the whole set on WhatsApp')}</a>
      ${full?'':`<a class="link" href="#item-${o.id}">${t('See each piece')}</a>`}
    </div>
  </article>`;
}
function offerPieces(o,list){
  return (list||[]).map(name=>{
    const piece=products.find(p=>AR[p.name]===name),room=liveOffers().find(x=>AR[x.name]===name);
    if(room)return `<a class="card" href="#item-${room.id}">${photo(room.shots[0],'','(max-width:760px) 45vw, 25vw')}${priceTag(prices[room.id])}<strong>${t(room.name)}</strong></a>`;
    if(piece)return pieceCard(piece);
    const shot=o.photos?.[name];
    return shot?`<a class="card" target="_blank" rel="noopener" href="${waLink(`${t('Hello Elite Wood, I would like to order:')}\n${typed(name)}`)}">${photo(shot,safe(typed(name)),'(max-width:760px) 45vw, 25vw')}${priceTag(o.prices?.[name])}<strong>${safe(typed(name))}</strong><span class="link">${t('Order on WhatsApp')}</span></a>`:'';
  }).join('');
}

/* ---------- Pages ---------- */
const projectKeys=Object.keys(projectData).sort((a,b)=>projectData[b].code.localeCompare(projectData[a].code));
const pages={
  home(){return `
    <section class="hero">${photo('p11-01',t('Oak coffee table and cream corner sofa made by Elite Wood'),'100vw',true)}<div><a class="btn" href="#shop-all">${t('Browse the pieces')}</a><a class="btn wa" href="https://wa.me/${WHATSAPP_NUMBER}" target="_blank" rel="noopener">${t('Order on WhatsApp')}</a></div></section>
    <section class="block"><h2 class="plain">${t('Browse by room')}</h2><div class="promo">${collections.map(([k,s])=>`<a href="#shop-${k}">${photo(s,'','(max-width:760px) 95vw, 25vw')}<strong>${t(spaceNames[k])}</strong></a>`).join('')}</div></section>
    ${liveOffers().length?`<section class="block"><h2 class="plain">${t('Room offers')}</h2>${liveOffers().length>1?offerCards():offerPanel(liveOffers()[0])}</section>`:''}
    <section class="block">${panel('EW-F15')}${panel('EW-F13')}</section>
    <section class="block look"><div class="look-text"><h2>${t('The Natural Wood Suite')}</h2><strong>${t('A calm room in cane and oak tones.')}</strong><p>${t('Cane headboard bed and a wooden daybed, made together so the wood and proportions match. Tap a point to see the piece.')}</p><a class="btn" href="#project-suite">${t('View the project')}</a></div>
      <div class="look-photo">${photo('suite-look',t('The Natural Wood Suite'),'(max-width:760px) 95vw, 900px')}${spots.map(([id,x,y])=>`<button type="button" class="spot" style="left:${x}%;top:${y}%" aria-expanded="false" aria-label="${t(product(id).name)}"></button><a class="tip" hidden style="left:${x}%;top:${y}%" href="#item-${id}">${photo(pieceShots[id][0],'','80px')}<span><b>${t(product(id).name)}</b><i>${t('View piece')}</i></span></a>`).join('')}</div></section>
    <section class="block"><h2 class="plain">${t('Finished projects')}</h2><div class="cards">${['p13','p16','p12','p17'].map(projectCard).join('')}</div><p class="center"><a class="btn" href="#projects">${t('All projects')}</a></p></section>
    <section class="block find"><h2>${t('Search our work')}</h2><p>${t('Type a word and find the piece or project you are after')}</p>${searchForm()}</section>`;},
  shop(space){
    const list=products.filter(p=>space==='all'||productSpaces[p.id].includes(space));
    const keys=space==='all'?[]:Object.keys(covers[space]||{});
    return `<section class="block page">${crumbs(t(spaceNames[space]))}<h1>${t(spaceNames[space])}</h1><div class="shop"><aside><h2>${t('Categories')}</h2>${Object.entries(spaceNames).map(([k,n])=>`<a href="#shop-${k}"${k===space?' aria-current="page"':''}>${t(n)} (${k==='all'?products.length:products.filter(p=>productSpaces[p.id].includes(k)).length})</a>`).join('')}</aside><div><div class="cards">${list.map(pieceCard).join('')}</div>${keys.length?`<h2 class="sub">${t('Finished projects')}</h2><div class="cards">${keys.map(projectCard).join('')}</div>`:''}</div></div></section>`;},
  offers(){return `<section class="block page">${crumbs(t('Room offers'))}<h1>${t('Room offers')}</h1>${offerCards()}</section>`;},
  item(id){
    const offer=liveOffer(id),p=product(id);
    if(offer){
      const others=liveOffers().filter(o=>o!==offer),grid=(title,html)=>html?`<h2 class="sub">${t(title)}</h2><div class="cards set">${html}</div>`:'';
      return `<section class="block page">${crumbs(`<a href="#offers">${t('Room offers')}</a>`,t(offer.name))}${offerPanel(offer,true)}${grid('Each piece on its own',offerPieces(offer,offer.contents))}${grid('Not in the offer, sold separately',offerPieces(offer,offer.apart))}${others.length?`<h2 class="sub">${t('Other offers')}</h2><div class="promo posters">${others.map(offerCard).join('')}</div>`:''}</section>`;
    }
    const more=products.filter(x=>x.id!==id&&productSpaces[x.id].some(s=>productSpaces[id].includes(s))).slice(0,4);
    return `<section class="block page">${crumbs(`<a href="#shop-${productSpaces[id][0]}">${t(spaceNames[productSpaces[id][0]])}</a>`,t(p.name))}${panel(id,true)}${more.length?`<h2 class="sub">${t('You may also like')}</h2><div class="cards">${more.map(pieceCard).join('')}</div>`:''}</section>`;},
  projects(){return `<section class="block page">${crumbs(t('Finished projects'))}<h1>${t('Finished projects')}</h1><div class="cards">${projectKeys.map(projectCard).join('')}</div></section>`;},
  project(key){
    const p=projectData[key],items=[...new Set(Object.values(roomViews[key]||{}).flatMap(v=>v.items||[]))].filter(product),first=projectCover(key);
    const shots=[...p.photos].map(f=>[f[0].replace('.webp',''),f[2]]).sort((a,b)=>(b[0]===first)-(a[0]===first)||(a[0]==='p16-01')-(b[0]==='p16-01'));
    return `<section class="block page">${crumbs(`<a href="#projects">${t('Finished projects')}</a>`,t(p.title))}<div class="project-head"><div><h1>${t(p.title)}</h1><p>${t(p.description)}</p></div><a class="btn wa" target="_blank" rel="noopener" href="${waLink(`${t('Hello Elite Wood, I would like something similar to:')} ${t(p.title)} (${p.code})`)}">${t('Order something similar')}</a></div><div class="album">${shots.map(([s,alt])=>photo(s,t(alt),'(max-width:760px) 95vw, 45vw')).join('')}${p.video?`<video src="assets/${p.video}" controls playsinline preload="none" poster="assets/${first}.webp" aria-label="${t(p.title)}"></video>`:''}</div>${items.length?`<h2 class="sub">${t('Pieces in this project')}</h2><div class="cards">${items.map(id=>pieceCard(product(id))).join('')}</div>`:''}</section>`;},
  search(){
    const words=query.q.toLowerCase().split(/\s+/).filter(Boolean),space=query.cat;
    // Match the English text and the Arabic one, whichever language is on screen.
    const hit=(...parts)=>{const text=parts.flatMap(x=>[x,AR[x]||'',t(x)]).join(' ').toLowerCase();return words.every(w=>text.includes(w));};
    const list=products.filter(p=>(space==='all'||productSpaces[p.id].includes(space))&&hit(p.name,p.id,p.description,...productSpaces[p.id].map(s=>spaceNames[s])));
    const keys=projectKeys.filter(k=>(space==='all'||covers[space]?.[k])&&hit(projectData[k].title,projectData[k].description,projectData[k].code));
    const rooms=liveOffers().filter(o=>space==='all'&&hit(o.name,o.description,...contents(o)));
    return `<section class="block page">${crumbs(t('Search'))}<h1>${t('Search results')}</h1><p class="term"></p>${list.length?`<div class="cards">${list.map(pieceCard).join('')}</div>`:''}${rooms.length?`<h2 class="sub">${t('Room offers')}</h2><div class="promo posters">${rooms.map(offerCard).join('')}</div>`:''}${keys.length?`<h2 class="sub">${t('Finished projects')}</h2><div class="cards">${keys.map(projectCard).join('')}</div>`:''}${list.length||rooms.length||keys.length?'':`<p>${t('Nothing matched. Try a simpler word such as bed, table or kitchen, or send us the idea on WhatsApp.')}</p>${searchForm()}`}</section>`;}
};
let query={q:'',cat:'all'};
function route(){
  const [name,...rest]=location.hash.slice(1).split('-'),arg=rest.join('-');
  if(name==='shop'&&spaceNames[arg])return ['shop',arg];
  if(name==='item'&&(product(arg)||liveOffer(arg)))return ['item',arg];
  if(name==='project'&&projectData[arg])return ['project',arg];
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
  if(el=hit('[data-shot]')){const root=el.closest('[data-panel]');$('.shot',root).innerHTML=photo(el.dataset.shot,t((product(root.dataset.panel)||liveOffer(root.dataset.panel)).name),'(max-width:760px) 90vw, 580px',true);$$('[data-shot]',root).forEach(b=>b.setAttribute('aria-pressed',String(b===el)));}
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
// The page waits for the prices, but never for long, and still opens without them.
const priceFile=fetch('prices.txt',{cache:'no-cache',signal:AbortSignal.timeout(3000)}).then(r=>r.ok?r.text():'').catch(()=>'');
priceFile.then(text=>{
  readPrices(text);loadOrder();
  $$('a[href="#offers"]').forEach(link=>{link.hidden=!liveOffers().length;});
  render();
});
