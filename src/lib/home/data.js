// Sample data for the Home Page APIs.
// Each list is shaped like a future database table, using the PRD's names (§16):
//   branches → Branch      services → Service
//
// Control fields (for the backend tasks):
//   isPublished              → fetch only published content
//   isFeatured / isPopular   → which home section an item appears in
//   displayOrder             → 1 shows first
//   branchIds                → which branches offer it (PRD: "branch-wise availability")
//   createdAt / updatedAt    → every table has these (PRD §16)

// ---------- Branch ----------
export const branches = [
  {
    id: "nedumangad",
    name: "Glow Luxe · Nedumangad",
    isActive: true,
    createdAt: "2026-12-10",
    updatedAt: "2026-12-10",
  },
];

// ---------- Service ----------
export const services = [
  // ---- Featured services (home page cards) ----
  {
    id: 1,
    name: "Skin & facials",
    categoryId: "skin-facial",
    description: "Cleansing, masks and facial massage for every skin type.",
    priceFrom: 1200,
    durationMins: 60,
    rating: 4.9,
    image: "/images/skin.jpg",
    isFeatured: true, // shows in "Featured services"
    isPopular: false, // shows in "Popular treatments"
    displayOrder: 1, // 1 shows first
    isPublished: true, // false = hidden
    branchIds: ["nedumangad"], // branches that offer this service
    createdAt: "2026-12-10",
    updatedAt: "2026-12-10",
  },
  {
    id: 2,
    name: "Hair styling & colour",
    categoryId: "hair",
    description: "Colour, hair spa rituals, cuts and blow-outs.",
    priceFrom: 800,
    durationMins: 45,
    rating: 4.9,
    image: "/images/hair.jpg",
    isFeatured: true,
    isPopular: false,
    displayOrder: 2,
    isPublished: true,
    branchIds: ["nedumangad"],
    createdAt: "2026-12-10",
    updatedAt: "2026-12-10",
  },
  {
    id: 3,
    name: "Spa & wellness",
    categoryId: "massage-spa",
    description: "Massage, aromatherapy and Ayurvedic-inspired therapies.",
    priceFrom: 1500,
    durationMins: 60,
    rating: 4.9,
    image: "/images/massage.jpg",
    isFeatured: true,
    isPopular: false,
    displayOrder: 3,
    isPublished: true,
    branchIds: ["nedumangad"],
    createdAt: "2026-12-10",
    updatedAt: "2026-12-10",
  },

  // ---- Popular treatments (home page list) ----
  {
    id: 10,
    name: "Hair color",
    categoryId: "hair",
    description: "Fresh shade or root touch-up.",
    priceFrom: 1500,
    durationMins: 90,
    rating: 4.8,
    image: "/images/hair.jpg",
    isFeatured: false,
    isPopular: true,
    displayOrder: 1,
    isPublished: true,
    branchIds: ["nedumangad"],
    createdAt: "2026-12-10",
    updatedAt: "2026-12-10",
  },
  {
    id: 11,
    name: "Facial",
    categoryId: "skin-facial",
    description: "Cleanse, mask and facial massage.",
    priceFrom: 1200,
    durationMins: 60,
    rating: 4.9,
    image: "/images/skin.jpg",
    isFeatured: false,
    isPopular: true,
    displayOrder: 2,
    isPublished: true,
    branchIds: ["nedumangad"],
    createdAt: "2026-12-10",
    updatedAt: "2026-12-10",
  },
  {
    id: 12,
    name: "Manicure",
    categoryId: "nails",
    description: "Shaping, cuticle care and polish.",
    priceFrom: 500,
    durationMins: 40,
    rating: 4.7,
    image: "/images/skin.jpg",
    isFeatured: false,
    isPopular: true,
    displayOrder: 3,
    isPublished: false, // ← hidden on purpose, to test the "published only" filter
    branchIds: ["nedumangad"],
    createdAt: "2026-12-10",
    updatedAt: "2026-12-10",
  },
];
