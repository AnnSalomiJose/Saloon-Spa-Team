
export const SPA_TIME_SLOTS = [
  "09:30 AM",
  "11:00 AM",
  "12:30 PM",
  "02:00 PM",
  "03:30 PM",
  "05:00 PM",
  "06:30 PM",
  "08:00 PM",
];

export const SEED_BRANCHES = [
  {
    id: "branch-sanctuary-downtown",
    slug: "aurelia-downtown-sanctuary",
    name: "Aurelia Flagship — Botanical Quarter",
    address: "420 Travertine Way, Botanical Quarter",
    city: "Bengaluru",
    phone: "+91 80 4120 8800",
    hours: "Daily · 9:00 AM – 9:30 PM",
  },
  {
    id: "branch-garden-pavilion",
    slug: "aurelia-garden-pavilion",
    name: "Aurelia Garden Pavilion — Indiranagar",
    address: "18 Olive Grove Lane, 100 Feet Road",
    city: "Bengaluru",
    phone: "+91 80 4120 8844",
    hours: "Daily · 9:30 AM – 9:30 PM",
  },
  {
    id: "branch-skyline-retreat",
    slug: "aurelia-skyline-retreat",
    name: "Aurelia Skyline Retreat — Sadashivanagar",
    address: "9 Cedar Terrace, Sankey Tank Road",
    city: "Bengaluru",
    phone: "+91 80 4120 8899",
    hours: "Daily · 9:00 AM – 9:00 PM",
  },
];

export const SEED_CATEGORIES = [
  {
    id: "cat-full-body",
    slug: "full-body-massage",
    name: "Full Body Massage",
    description:
      "Restorative full-body bodywork blending Swedish effleurage, warm basalt stones, and deep myofascial release.",
    imageUrl: "/images/gallery-massage-room.jpg",
    sortOrder: 1,
  },
  {
    id: "cat-head-massage",
    slug: "head-massage",
    name: "Head Massage",
    description:
      "Targeted cranial, temple, neck, and shoulder rituals infused with warm botanical hair & scalp elixirs.",
    imageUrl: "/images/treatment-head-massage.jpg",
    sortOrder: 2,
  },
  {
    id: "cat-aromatherapy",
    slug: "aromatherapy",
    name: "Aromatherapy",
    description:
      "Bespoke essential oil alchemy tailored to calm the nervous system, elevate mood, and restore cellular balance.",
    imageUrl: "/images/treatment-aromatherapy.jpg",
    sortOrder: 3,
  },
  {
    id: "cat-ayurvedic",
    slug: "ayurvedic-therapies",
    name: "Ayurvedic Therapies",
    description:
      "Time-honored Kerala wellness rituals using warm medicated herbal oils, Shirodhara, and marma point alignment.",
    imageUrl: "/images/treatment-ayurvedic.jpg",
    sortOrder: 4,
  },
  {
    id: "cat-relaxation",
    slug: "relaxation-treatments",
    name: "Relaxation Treatments",
    description:
      "Unfurling stillness rituals combining warm poultices, lymphatic drainage, and guided breathwork.",
    imageUrl: "/images/treatment-relaxation.jpg",
    sortOrder: 5,
  },
];

export const SEED_MASSAGE_TYPES = [
  {
    id: "mt-hot-stone",
    slug: "warm-basalt-hot-stone",
    name: "Warm Basalt Hot Stone",
    description:
      "Thermotherapy using smooth hand-shaped volcanic basalt stones to melt fascia and muscle tension.",
    pressureLevel: "Gentle to Medium",
    recommendedDuration: 75,
    benefits: [
      "Deep thermal muscle relaxation",
      "Improved micro-circulation",
      "Restorative nervous system calm",
    ],
    isActive: true,
  },
  {
    id: "mt-deep-tissue",
    slug: "deep-tissue-myofascial",
    name: "Deep Tissue & Myofascial",
    description:
      "Slow, calibrated structural strokes targeting deeper muscle layers, postural knots, and athletic recovery.",
    pressureLevel: "Firm to Deep",
    recommendedDuration: 90,
    benefits: [
      "Chronic knot & tension release",
      "Postural alignment support",
      "Enhanced athletic mobility",
    ],
    isActive: true,
  },
  {
    id: "mt-cranial-champi",
    slug: "traditional-champi-cranial",
    name: "Traditional Champi & Cranial",
    description:
      "Rhythmic scalp, temple, cervical, and upper trapezius bodywork paired with warm herbal scalp oils.",
    pressureLevel: "Light to Medium",
    recommendedDuration: 45,
    benefits: [
      "Headache & migraine relief",
      "Scalp & follicle nourishment",
      "Mental clarity & deep calm",
    ],
    isActive: true,
  },
  {
    id: "mt-lymphatic-aroma",
    slug: "lymphatic-aromatherapy-flow",
    name: "Lymphatic Aromatherapy Flow",
    description:
      "Feather-light rhythmic sweeping combined with bespoke organic essential oil synergies.",
    pressureLevel: "Light",
    recommendedDuration: 60,
    benefits: [
      "Gentle lymphatic detoxification",
      "Cortisol & stress reduction",
      "Radiant, hydrated skin",
    ],
    isActive: true,
  },
  {
    id: "mt-ayurvedic-marma",
    slug: "ayurvedic-abhyanga-shirodhara",
    name: "Ayurvedic Marma & Dhara",
    description:
      "Dosha-tailored warm herbal oil rituals focusing on marma energy points and third-eye oil flow.",
    pressureLevel: "Gentle Rhythmic",
    recommendedDuration: 75,
    benefits: [
      "Dosha equilibrium",
      "Deep meditative sleep support",
      "Holistic prana revitalization",
    ],
    isActive: true,
  },
];

export const SEED_TREATMENTS = [
  {
    id: "trt-warm-basalt-full-body",
    slug: "warm-basalt-full-body-ritual",
    name: "Warm Basalt Full Body Ritual",
    shortDescription:
      "Heated volcanic basalt stones glide over tense muscles with cold-pressed sweet almond and vetiver oil.",
    description:
      "Our signature full-body therapy pairs slow, rhythmic Swedish strokes with hand-polished volcanic stones heated to therapeutic warmth. Tension dissolves layer by layer from shoulders to calves while earthy vetiver grounds the senses.",
    benefits: [
      "Releases deep muscular knots",
      "Improves peripheral circulation",
      "Promotes restorative sleep",
    ],
    price: 145,
    duration: 75,
    imageUrl: "/images/gallery-massage-room.jpg",
    isFeatured: true,
    isActive: true,
    categoryId: "cat-full-body",
    category: {
      id: "cat-full-body",
      slug: "full-body-massage",
      name: "Full Body Massage",
    },
    massageTypeId: "mt-hot-stone",
    massageType: {
      id: "mt-hot-stone",
      slug: "warm-basalt-hot-stone",
      name: "Warm Basalt Hot Stone",
    },
  },
  {
    id: "trt-deep-tissue-restoration",
    slug: "deep-tissue-myofascial-massage",
    name: "Deep Tissue Myofascial Release",
    shortDescription:
      "Focused therapeutic pressure targeting chronic postural stiffness, athletic fatigue, and fascia adhesions.",
    description:
      "Designed for guests carrying persistent tension in the neck, lower back, or hamstrings. Your therapist applies calibrated forearm and thumb pressure along muscle fibers paired with warm arnica balm.",
    benefits: [
      "Relieves chronic back & neck strain",
      "Restores joint mobility",
      "Accelerates muscle recovery",
    ],
    price: 165,
    duration: 90,
    imageUrl: "/images/package-day-spa.jpg",
    isFeatured: true,
    isActive: true,
    categoryId: "cat-full-body",
    category: {
      id: "cat-full-body",
      slug: "full-body-massage",
      name: "Full Body Massage",
    },
    massageTypeId: "mt-deep-tissue",
    massageType: {
      id: "mt-deep-tissue",
      slug: "deep-tissue-myofascial",
      name: "Deep Tissue & Myofascial",
    },
  },
  {
    id: "trt-royal-champi-head-massage",
    slug: "royal-champi-head-scalp-massage",
    name: "Royal Champi Head & Scalp Therapy",
    shortDescription:
      "Traditional Indian cranial massage with warm brahmi, rosemary, and hibiscus oils to melt mental fatigue.",
    description:
      "Rooted in centuries-old Indian scalp artistry, this deeply calming ritual works across the crown, temples, jaw, and upper trapezius to quiet racing thoughts and nourish hair follicles.",
    benefits: [
      "Alleviates tension headaches",
      "Nourishes scalp & hair roots",
      "Clears mental fog",
    ],
    price: 85,
    duration: 45,
    imageUrl: "/images/treatment-head-massage.jpg",
    isFeatured: false,
    isActive: true,
    categoryId: "cat-head-massage",
    category: {
      id: "cat-head-massage",
      slug: "head-massage",
      name: "Head Massage",
    },
    massageTypeId: "mt-cranial-champi",
    massageType: {
      id: "mt-cranial-champi",
      slug: "traditional-champi-cranial",
      name: "Traditional Champi & Cranial",
    },
  },
  {
    id: "trt-cranial-temple-unwind",
    slug: "cranial-neck-unwind-ritual",
    name: "Cranial, Neck & Shoulder Unwind",
    shortDescription:
      "Focused upper-body decompression with warm magnesium mist, acupressure, and gentle cervical stretching.",
    description:
      "Tailored for screen fatigue and stiff shoulders, combining lymphatic facial sweeping, occipital release, and rhythmic scalp kneading for immediate lightness.",
    benefits: [
      "Eases desk & travel stiffness",
      "Softens jaw & brow tension",
      "Improves mental clarity",
    ],
    price: 95,
    duration: 50,
    imageUrl: "/images/gallery-relaxation-area.jpg",
    isFeatured: false,
    isActive: true,
    categoryId: "cat-head-massage",
    category: {
      id: "cat-head-massage",
      slug: "head-massage",
      name: "Head Massage",
    },
    massageTypeId: "mt-cranial-champi",
    massageType: {
      id: "mt-cranial-champi",
      slug: "traditional-champi-cranial",
      name: "Traditional Champi & Cranial",
    },
  },
  {
    id: "trt-botanical-aromatherapy",
    slug: "bespoke-botanical-aromatherapy",
    name: "Bespoke Botanical Aromatherapy",
    shortDescription:
      "Custom-blended organic essential oils of neroli, sandalwood, and bergamot paired with slow lymphatic flow.",
    description:
      "Begin with an olfactory consultation to choose your personalized botanical blend—calming, grounding, or uplifting—followed by feather-light yet enveloping strokes from crown to toe.",
    benefits: [
      "Balances mood & cortisol levels",
      "Hydrates & illuminates skin",
      "Stimulates lymphatic drainage",
    ],
    price: 135,
    duration: 60,
    imageUrl: "/images/treatment-aromatherapy.jpg",
    isFeatured: true,
    isActive: true,
    categoryId: "cat-aromatherapy",
    category: {
      id: "cat-aromatherapy",
      slug: "aromatherapy",
      name: "Aromatherapy",
    },
    massageTypeId: "mt-lymphatic-aroma",
    massageType: {
      id: "mt-lymphatic-aroma",
      slug: "lymphatic-aromatherapy-flow",
      name: "Lymphatic Aromatherapy Flow",
    },
  },
  {
    id: "trt-lavender-eucalyptus-mist",
    slug: "lavender-eucalyptus-sensory-ritual",
    name: "Lavender & Eucalyptus Sensory Ritual",
    shortDescription:
      "Warm herbal steam inhalation followed by slow aromatherapy massage for deep respiratory and nervous ease.",
    description:
      "A sensory sanctuary experience opening with eucalyptus steam towels to clear breathing pathways, transitioning into soothing lavender-infused body bodywork.",
    benefits: [
      "Opens respiratory pathways",
      "Calms nervous exhaustion",
      "Leaves skin velvety soft",
    ],
    price: 150,
    duration: 75,
    imageUrl: "/images/gallery-treatment-env.jpg",
    isFeatured: false,
    isActive: true,
    categoryId: "cat-aromatherapy",
    category: {
      id: "cat-aromatherapy",
      slug: "aromatherapy",
      name: "Aromatherapy",
    },
    massageTypeId: "mt-lymphatic-aroma",
    massageType: {
      id: "mt-lymphatic-aroma",
      slug: "lymphatic-aromatherapy-flow",
      name: "Lymphatic Aromatherapy Flow",
    },
  },
  {
    id: "trt-ayurvedic-shirodhara",
    slug: "traditional-ayurvedic-shirodhara",
    name: "Traditional Ayurvedic Shirodhara",
    shortDescription:
      "A continuous, warm stream of herbal sesame oil flows gently across the third eye to induce meditative stillness.",
    description:
      "Performed on a carved teak table with a traditional hammered brass dhara vessel, Shirodhara synchronizes brain waves into a profound theta state of rest, concluded with a soothing foot massage.",
    benefits: [
      "Deeply calms the central nervous system",
      "Supports insomnia & anxiety relief",
      "Restores doshic equilibrium",
    ],
    price: 175,
    duration: 75,
    imageUrl: "/images/treatment-ayurvedic.jpg",
    isFeatured: true,
    isActive: true,
    categoryId: "cat-ayurvedic",
    category: {
      id: "cat-ayurvedic",
      slug: "ayurvedic-therapies",
      name: "Ayurvedic Therapies",
    },
    massageTypeId: "mt-ayurvedic-marma",
    massageType: {
      id: "mt-ayurvedic-marma",
      slug: "ayurvedic-abhyanga-shirodhara",
      name: "Ayurvedic Marma & Dhara",
    },
  },
  {
    id: "trt-abhyanga-dosha-ritual",
    slug: "abhyanga-four-hand-ritual",
    name: "Abhyanga Warm Herbal Oil Ritual",
    shortDescription:
      "Synchronized warm herbal oil application nourishing tissues, balancing doshas, and revitalizing vital energy.",
    description:
      "Generous pours of dosha-specific warm Ayurvedic oils infused with ashwagandha and bala root are worked rhythmically along energy channels to detoxify and deeply nourish.",
    benefits: [
      "Detoxifies lymphatic pathways",
      "Lubricates joints & muscles",
      "Restores luminous vitality",
    ],
    price: 160,
    duration: 75,
    imageUrl: "/images/gallery-spa-interior.jpg",
    isFeatured: false,
    isActive: true,
    categoryId: "cat-ayurvedic",
    category: {
      id: "cat-ayurvedic",
      slug: "ayurvedic-therapies",
      name: "Ayurvedic Therapies",
    },
    massageTypeId: "mt-ayurvedic-marma",
    massageType: {
      id: "mt-ayurvedic-marma",
      slug: "ayurvedic-abhyanga-shirodhara",
      name: "Ayurvedic Marma & Dhara",
    },
  },
  {
    id: "trt-candlelight-poultice",
    slug: "warm-herbal-poultice-relaxation",
    name: "Warm Herbal Poultice Relaxation",
    shortDescription:
      "Steamed linen bundles filled with lemongrass, chamomile, and ginger pressed along tired meridians.",
    description:
      "Designed purely for unhurried surrender. Steamed botanical compresses release gentle aromatic heat into tight muscles before enveloping body strokes.",
    benefits: [
      "Soothes aches with moist herbal heat",
      "Reduces stress & inflammation",
      "Induces serene tranquility",
    ],
    price: 140,
    duration: 60,
    imageUrl: "/images/treatment-relaxation.jpg",
    isFeatured: false,
    isActive: true,
    categoryId: "cat-relaxation",
    category: {
      id: "cat-relaxation",
      slug: "relaxation-treatments",
      name: "Relaxation Treatments",
    },
    massageTypeId: "mt-lymphatic-aroma",
    massageType: {
      id: "mt-lymphatic-aroma",
      slug: "lymphatic-aromatherapy-flow",
      name: "Lymphatic Aromatherapy Flow",
    },
  },
  {
    id: "trt-tranquil-reflexology-cocoon",
    slug: "tranquil-foot-body-cocoon",
    name: "Tranquil Reflexology & Body Cocoon",
    shortDescription:
      "Warm mineral wrap paired with restorative foot reflexology and soothing facial acupressure.",
    description:
      "Envelop yourself in a warm botanical linen wrap while your therapist stimulates grounding reflex points across the feet and gently massages the face and temples.",
    benefits: [
      "Grounds tired feet & legs",
      "Deeply hydrates dry skin",
      "Promotes whole-body stillness",
    ],
    price: 130,
    duration: 60,
    imageUrl: "/images/package-couple.jpg",
    isFeatured: false,
    isActive: true,
    categoryId: "cat-relaxation",
    category: {
      id: "cat-relaxation",
      slug: "relaxation-treatments",
      name: "Relaxation Treatments",
    },
    massageTypeId: "mt-lymphatic-aroma",
    massageType: {
      id: "mt-lymphatic-aroma",
      slug: "lymphatic-aromatherapy-flow",
      name: "Lymphatic Aromatherapy Flow",
    },
  },
];

export const SEED_PACKAGES = [
  {
    id: "pkg-romantic-couple-massage",
    slug: "romantic-couple-massage",
    name: "Romantic Couple Massage",
    packageType: "COUPLE",
    subtitle: "Private Candlelit Sanctuary for Two",
    description:
      "Share unhurried stillness in our private rose-petal suite with synchronized aromatherapy massages and warm herbal tea service.",
    includedServices: [
      "60-min Synchronized Aromatherapy Massage for Two",
      "Warm Rose & Sandalwood Foot Soak",
      "Private Candlelit Suite with Fresh Rose Petals",
      "Artisanal Hibiscus Tea & Dark Cacao Truffles",
    ],
    price: 295,
    originalPrice: 340,
    duration: 90,
    guests: 2,
    imageUrl: "/images/package-couple.jpg",
    badge: "Most Loved",
    isActive: true,
  },
  {
    id: "pkg-couple-relaxation-therapy",
    slug: "couple-relaxation-therapy",
    name: "Couple Relaxation Therapy",
    packageType: "COUPLE",
    subtitle: "Restorative Bodywork & Hydrothermal Soak",
    description:
      "Designed for partners seeking deep physical renewal through warm basalt stones, scalp therapy, and a private travertine bath.",
    includedServices: [
      "75-min Warm Basalt Full Body Massage for Two",
      "20-min Royal Champi Scalp & Neck Massage",
      "Private Travertine Soaking Tub with Botanical Salts",
      "Complimentary Eucalyptus Steam Access",
    ],
    price: 380,
    originalPrice: 435,
    duration: 135,
    guests: 2,
    imageUrl: "/images/treatment-relaxation.jpg",
    badge: "Couple Favorite",
    isActive: true,
  },
  {
    id: "pkg-premium-couple-spa-experience",
    slug: "premium-couple-spa-experience",
    name: "Premium Couple Spa Experience",
    packageType: "COUPLE",
    subtitle: "The Ultimate Half-Day Private Retreat",
    description:
      "Three hours of exclusive suite luxury combining body polishing, Ayurvedic rituals, radiance facials, and gourmet wellness dining.",
    includedServices: [
      "30-min Organic Himalayan Salt & Jasmine Body Polish",
      "90-min Bespoke Couple Abhyanga or Deep Tissue Massage",
      "45-min Botanical Glow Facial for Both Guests",
      "Private Travertine Soak & Wellness Bento Lunch",
    ],
    price: 540,
    originalPrice: 620,
    duration: 180,
    guests: 2,
    imageUrl: "/images/gallery-massage-room.jpg",
    badge: "Signature Suite",
    isActive: true,
  },
  {
    id: "pkg-half-day-relaxation",
    slug: "half-day-relaxation-package",
    name: "Half-Day Relaxation Package",
    packageType: "SPA_DAY",
    subtitle: "3 Hours of Unhurried Renewal",
    description:
      "Step away from the city pace for a curated half-day sanctuary ritual balancing hydrotherapy, full-body massage, and quiet lounge time.",
    includedServices: [
      "45-min Cedar Sauna & Hydrothermal Vitality Circuit",
      "75-min Warm Basalt Full Body Ritual",
      "45-min Royal Champi Head & Scalp Therapy",
      "Herbal Tea Ritual in the Relaxation Conservatory",
    ],
    price: 265,
    originalPrice: 310,
    duration: 180,
    guests: 1,
    imageUrl: "/images/package-day-spa.jpg",
    badge: "Half-Day Escape",
    isActive: true,
  },
  {
    id: "pkg-full-day-wellness",
    slug: "full-day-wellness-package",
    name: "Full-Day Wellness Package",
    packageType: "SPA_DAY",
    subtitle: "5 Hours of Holistic Restoration",
    description:
      "A complete head-to-toe immersion pairing Ayurvedic Shirodhara, deep bodywork, botanical facial care, and nourishing spa cuisine.",
    includedServices: [
      "60-min Cedar Sauna, Steam & Cold Plunge Ritual",
      "75-min Traditional Ayurvedic Shirodhara",
      "60-min Bespoke Botanical Aromatherapy Massage",
      "45-min Restorative Jade Facial & Reflexology",
      "Chef-Curated Organic Wellness Lunch & Elixirs",
    ],
    price: 425,
    originalPrice: 495,
    duration: 300,
    guests: 1,
    imageUrl: "/images/gallery-relaxation-area.jpg",
    badge: "Best Value",
    isActive: true,
  },
  {
    id: "pkg-premium-rejuvenation",
    slug: "premium-rejuvenation-package",
    name: "Premium Rejuvenation Package",
    packageType: "SPA_DAY",
    subtitle: "6 Hours of Private Sanctuary Luxury",
    description:
      "Our pinnacle single-guest retreat featuring private suite access, personalized wellness consultation, four-hand therapies, and take-home apothecary oils.",
    includedServices: [
      "Private Wellness Consultation & Dosha Assessment",
      "90-min Deep Tissue & Warm Herbal Poultice Ritual",
      "75-min Abhyanga & Shirodhara Mind-Body Reset",
      "60-min Cellular Botanical Facial & Foot Cocoon",
      "Gourmet Spa Dining + 50ml Bespoke Apothecary Oil",
    ],
    price: 590,
    originalPrice: 680,
    duration: 360,
    guests: 1,
    imageUrl: "/images/gallery-spa-interior.jpg",
    badge: "VIP Sanctuary",
    isActive: true,
  },
];

export const SEED_THERAPISTS = [
  {
    id: "thp-ananya-sharma",
    name: "Ananya Sharma",
    title: "Lead Ayurvedic Practitioner",
    experienceYears: 11,
    specialisation: "Ayurvedic Therapies & Shirodhara",
    bio: "Trained in traditional Kerala Ayurveda and holistic marma point alignment, Ananya curates deeply grounding nervous-system resets.",
    photoUrl: "/images/therapist-1.jpg",
    isAvailable: true,
    branchId: "branch-sanctuary-downtown",
  },
  {
    id: "thp-marcus-vance",
    name: "Marcus Vance",
    title: "Master Bodywork Specialist",
    experienceYears: 9,
    specialisation: "Full Body & Deep Tissue Massage",
    bio: "Specializing in myofascial release, warm basalt stone therapy, and postural recovery for athletes and frequent travelers.",
    photoUrl: "/images/therapist-2.svg",
    isAvailable: true,
    branchId: "branch-sanctuary-downtown",
  },
  {
    id: "thp-elena-rostova",
    name: "Elena Rostova",
    title: "Senior Aromatherapist",
    experienceYears: 8,
    specialisation: "Aromatherapy & Botanical Facials",
    bio: "Certified clinical aromatherapist crafting custom organic essential oil synergies for emotional balance and lymphatic glow.",
    photoUrl: "/images/therapist-3.svg",
    isAvailable: true,
    branchId: "branch-garden-pavilion",
  },
  {
    id: "thp-mei-lin",
    name: "Mei Lin Chen",
    title: "Holistic Relaxation Specialist",
    experienceYears: 7,
    specialisation: "Head Massage & Relaxation Rituals",
    bio: "Known for meditative cranial-sacral work, herbal poultice therapy, and restorative foot reflexology.",
    photoUrl: "/images/therapist-4.svg",
    isAvailable: false,
    branchId: "branch-skyline-retreat",
  },
];

export const SEED_ROOMS = [
  {
    id: "room-amber-suite",
    name: "Amber Sanctuary Suite",
    roomType: "Private Single Suite",
    capacity: 1,
    amenities: ["Heated Massage Bed", "Private Rain Shower", "Sound Therapy"],
    isActive: true,
    imageUrl: "/images/gallery-massage-room.jpg",
    branchId: "branch-sanctuary-downtown",
  },
  {
    id: "room-travertine-couple",
    name: "Travertine Couple Villa",
    roomType: "Couple Suite with Soaking Tub",
    capacity: 2,
    amenities: [
      "Dual Heated Beds",
      "Travertine Soaking Tub",
      "Private Tea Alcove",
    ],
    isActive: true,
    imageUrl: "/images/package-couple.jpg",
    branchId: "branch-sanctuary-downtown",
  },
  {
    id: "room-olive-pavilion",
    name: "Olive Grove Treatment Room",
    roomType: "Botanical Suite",
    capacity: 2,
    amenities: ["Courtyard View", "Aromatherapy Diffuser", "Herbal Steam"],
    isActive: true,
    imageUrl: "/images/gallery-massage-room.jpg",
    branchId: "branch-garden-pavilion",
  },
  {
    id: "room-cedar-retreat",
    name: "Cedar Skyline Suite",
    roomType: "Hydrothermal Suite",
    capacity: 2,
    amenities: ["Cedar Sauna", "Vitality Plunge", "Heated Loungers"],
    isActive: true,
    imageUrl: "/images/package-day-spa.jpg",
    branchId: "branch-skyline-retreat",
  },
];

export const SEED_GALLERY = [
  {
    id: "gal-massage-room-1",
    title: "Private Oak & Linen Treatment Suite",
    category: "MASSAGE_ROOMS",
    caption:
      "Acoustic oak paneling, heated treatment beds, and soft courtyard garden views.",
    imageUrl: "/images/gallery-massage-room.jpg",
    sortOrder: 1,
  },
  {
    id: "gal-massage-room-2",
    title: "Candlelit Couple Sanctuary",
    category: "MASSAGE_ROOMS",
    caption:
      "Side-by-side massage beds overlooking a private travertine soaking tub.",
    imageUrl: "/images/package-couple.jpg",
    sortOrder: 2,
  },
  {
    id: "gal-relaxation-area-1",
    title: "Quiet Tea & Bouclé Conservatory",
    category: "RELAXATION_AREAS",
    caption:
      "Rest before and after treatments with organic herbal infusions and cashmere throws.",
    imageUrl: "/images/gallery-relaxation-area.jpg",
    sortOrder: 3,
  },
  {
    id: "gal-relaxation-area-2",
    title: "Heated Limestone Day Loungers",
    category: "RELAXATION_AREAS",
    caption:
      "Ergonomic thermal stone loungers bathed in dappled Mediterranean courtyard light.",
    imageUrl: "/images/package-day-spa.jpg",
    sortOrder: 4,
  },
  {
    id: "gal-spa-interior-1",
    title: "Travertine Reflection Corridor",
    category: "SPA_INTERIORS",
    caption:
      "Honed limestone walls, carved basalt water basin, and glowing alabaster sconces.",
    imageUrl: "/images/gallery-spa-interior.jpg",
    sortOrder: 5,
  },
  {
    id: "gal-spa-interior-2",
    title: "Travertine Bath & Fluted Timber Alcove",
    category: "SPA_INTERIORS",
    caption:
      "Warm indirect cove lighting designed to slow breathing the moment you arrive.",
    imageUrl: "/images/treatment-relaxation.jpg",
    sortOrder: 6,
  },
  {
    id: "gal-treatment-env-1",
    title: "Apothecary Oil & Botanical Bar",
    category: "TREATMENT_ENVIRONMENT",
    caption:
      "Small-batch cold-pressed botanicals and hand-thrown stoneware prepared fresh per ritual.",
    imageUrl: "/images/treatment-aromatherapy.jpg",
    sortOrder: 7,
  },
  {
    id: "gal-treatment-env-2",
    title: "Alabaster Tea & Sensory Alcove",
    category: "TREATMENT_ENVIRONMENT",
    caption:
      "Warm amber glow, stoneware vessels, and quiet botanical rituals.",
    imageUrl: "/images/gallery-treatment-env.jpg",
    sortOrder: 8,
  },
];
