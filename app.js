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
const spaceNames={kitchens:'Kitchens',bedroom:'Bedrooms',dining:'Dining Rooms',living:'Living & Reception',accents:'Accent Pieces'};
const $=s=>document.querySelector(s);
const $$=s=>[...document.querySelectorAll(s)];
const calm=window.matchMedia('(prefers-reduced-motion: reduce)');
const scrollTo_=el=>el.scrollIntoView({behavior:calm.matches?'instant':'smooth',block:'start'});
let currentSpace='kitchens';

// Text below comes only from the fixed local catalogue.
function photo(file,alt,sizes){return `<img src="assets/sm/${file}" srcset="assets/sm/${file} 600w, assets/${file} 1350w" sizes="${sizes}" alt="${alt}" loading="lazy" decoding="async">`;}

function renderSpace(){
  $$('[data-space]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.space===currentSpace)));
  $('#space-heading').textContent=t(spaceNames[currentSpace]);
  const keys=Object.keys(covers[currentSpace]||{});
  const rest=keys.length-1;
  $('#project-list').innerHTML=keys.map((key,i)=>{
    const p=projectData[key];
    // The last row holds two or three projects, never one alone.
    const wide=i>0&&((rest%3===2&&i>rest-2)||(rest%3===1&&i>rest-4));
    const size=i===0?'(max-width:900px) 100vw, 62vw':'(max-width:700px) 100vw, 45vw';
    return `<button type="button" class="project${i===0?' lead':wide?' wide':''}" data-project="${key}">${photo(covers[currentSpace][key]+'.webp',t(p.title),size)}<span class="project-text"><strong>${t(p.title)}</strong><span>${t(p.description)}</span><em>${countText(p.photos.length)}</em></span></button>`;
  }).join('');
  const pieces=products.filter(p=>productSpaces[p.id].includes(currentSpace));
  $('#pieces-heading').hidden=currentSpace==='accents';
  $('#pieces').className=currentSpace==='accents'?'pieces pieces-grid':'pieces';
  $('#pieces').innerHTML=pieces.map(p=>`<button type="button" class="piece" data-product="${p.id}">${photo(p.image,t(p.name),'320px')}<strong>${t(p.name)}</strong></button>`).join('');
}
function countText(n){return lang==='ar'?(n>=3&&n<=10?`${n} صور`:`${n} صورة`):`${n} photos`;}
function selectSpace(key){currentSpace=key;renderSpace();}

$$('.door').forEach(door=>door.addEventListener('click',()=>{selectSpace(door.dataset.space);scrollTo_($('#projects'));}));
$$('.tabs button').forEach(tab=>tab.addEventListener('click',()=>selectSpace(tab.dataset.space)));

// Full-screen viewer, used for projects and single pieces.
const viewer=$('#viewer'),strip=$('#viewer-strip');
let viewerIndex=0,viewerQuote='';
function openViewer({title,text,quote,files,video}){
  viewerQuote=quote;
  $('#viewer-title').textContent=title;$('#viewer-text').textContent=text;
  strip.innerHTML=files.map(([file,,alt])=>`<figure>${photo(file,t(alt),'100vw')}</figure>`).join('')+(video?`<figure><video src="assets/${video}" controls playsinline preload="none" poster="assets/${files[0][0]}"></video></figure>`:'');
  viewer.showModal();document.body.classList.add('locked');
  strip.scrollTo({left:0,behavior:'instant'});viewerIndex=0;updateCount();
}
function updateCount(){
  const total=strip.children.length;
  $('#viewer-count').textContent=`${viewerIndex+1} / ${total}`;
  $('.viewer-nav').hidden=total<2;
  $('#viewer-prev').disabled=viewerIndex===0;$('#viewer-next').disabled=viewerIndex===total-1;
}
function goTo(i){const slide=strip.children[i];if(slide)strip.scrollTo({left:slide.offsetLeft-strip.offsetLeft,behavior:calm.matches?'instant':'smooth'});}
strip.addEventListener('scroll',()=>{const i=Math.round(Math.abs(strip.scrollLeft)/strip.clientWidth);if(i!==viewerIndex){strip.children[viewerIndex]?.querySelector('video')?.pause();viewerIndex=i;updateCount();}},{passive:true});
$('#viewer-prev').addEventListener('click',()=>goTo(viewerIndex-1));
$('#viewer-next').addEventListener('click',()=>goTo(viewerIndex+1));
viewer.addEventListener('keydown',e=>{const step={ArrowLeft:-1,ArrowRight:1}[e.key];if(step&&e.target.tagName!=='VIDEO'){e.preventDefault();goTo(viewerIndex+(lang==='ar'?-step:step));}});
$('#viewer-close').addEventListener('click',()=>viewer.close());
viewer.addEventListener('close',()=>{document.body.classList.remove('locked');strip.replaceChildren();});
$('#viewer-order').addEventListener('click',()=>{viewer.close();$('#quote-piece').value=viewerQuote;scrollTo_($('#contact'));$('#q-name').focus({preventScroll:true});});

document.addEventListener('click',e=>{
  const project=e.target.closest('[data-project]');
  if(project){
    const key=project.dataset.project,p=projectData[key],cover=covers[currentSpace][key]+'.webp',view=roomViews[key]?.[currentSpace];
    const inSpace=([file])=>!view||(view.files?view.files.includes(file):view.indices?view.indices.includes(Number(file.match(/-(\d+)\./)?.[1])):true);
    // Cover first, then the photos of this space, then the rest; the one tilted shot goes last.
    const rank=f=>f[0]===cover?0:f[0]==='p16-01.webp'?3:inSpace(f)?1:2;
    openViewer({title:t(p.title),text:t(p.description),quote:`${t(p.title)} (${p.code})`,files:[...p.photos].sort((x,y)=>rank(x)-rank(y)),video:p.video});
    return;
  }
  const piece=e.target.closest('[data-product]');
  if(piece){const p=products.find(x=>x.id===piece.dataset.product);openViewer({title:t(p.name),text:t(p.description),quote:`${t(p.name)} (${p.id})`,files:[[p.image,'',p.name]]});}
});

const form=$('#quote-form');
form.addEventListener('submit',e=>{
  e.preventDefault();
  const get=name=>form.elements[name].value.trim();
  const problem=!get('name')?['name','Please enter your name.']:get('phone').replace(/\D/g,'').length<7?['phone','Please enter a valid phone number.']:!get('need')?['need','Please tell us briefly what you need.']:null;
  [...form.elements].forEach(el=>el.removeAttribute('aria-invalid'));
  $('#form-error').hidden=!problem;$('#form-done').hidden=true;
  if(problem){$('#form-error').textContent=t(problem[1]);const field=form.elements[problem[0]];field.setAttribute('aria-invalid','true');field.focus();return;}
  const message=lang==='ar'?`أهلًا Elite Wood، حابب أطلب:\n${get('need')}\n\nالاسم: ${get('name')}\nالموبايل: ${get('phone')}`:`Hello Elite Wood, I would like to order:\n${get('need')}\n\nName: ${get('name')}\nPhone: ${get('phone')}`;
  const url=`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  $('#whatsapp-send').href=url;$('#form-done').hidden=false;
  window.open(url,'_blank','noopener');
});
form.addEventListener('input',()=>{$('#form-error').hidden=true;$('#form-done').hidden=true;});

const langToggle=$('#lang-toggle');
function labelLangToggle(){langToggle.textContent=lang==='ar'?'English':'عربي';langToggle.lang=lang==='ar'?'en':'ar';}
langToggle.addEventListener('click',()=>{
  lang=lang==='ar'?'en':'ar';
  try{localStorage.setItem('ew-lang',lang);}catch{/* Private browsing: the choice lasts for this visit only. */}
  applyStaticText();labelLangToggle();renderSpace();
});

// The order button at the bottom of phones steps aside while the form is on screen.
new IntersectionObserver(([entry])=>$('.whatsapp-bar').classList.toggle('away',entry.isIntersecting)).observe($('#contact'));

labelLangToggle();
renderSpace();
// One opening moment: the doors start closed, then the first one opens.
requestAnimationFrame(()=>setTimeout(()=>$('.doors').classList.add('ready'),calm.matches?0:350));
