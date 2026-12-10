export const services = [
  {
    id: 1,
    slug: "haircut-and-styling",
    name: "Haircut & Styling",
    description: "A personalised haircut and styling session.",
    price: 500,
    durationMinutes: 45,
    images: [
      { src: "/images/services/haircut.jpg", alt: "Haircut and styling service" },
    ],
    benefits: [
      "Get a haircut tailored to your hair type and preferred style.",
      "Leave with a blow-dry and styling that show how the cut sits.",
      "Get practical tips for styling your haircut at home.",
    ],
    process: [
      "Discuss your preferred length, style, and daily hair routine.",
      "Wash and prepare the hair for cutting.",
      "Cut and shape the hair based on the agreed style.",
      "Blow-dry, style, and review the finished look together.",
    ],
    professionals: [
      { id: "haircut-demo-1", name: "Sample Stylist", role: "Hair Stylist" },
    ],
    faqs: [
      {
        question: "How long does Haircut & Styling take?",
        answer: "Allow about 45 minutes for the appointment.",
      },
      {
        question: "Can I bring a reference photo?",
        answer: "Yes. Your stylist can use it to discuss how the cut would work with your hair.",
      },
      {
        question: "Can I ask for a trim?",
        answer: "Yes. Tell your stylist how much length you want to keep before the cut begins.",
      },
    ],
    reviews: [
      {
        id: "haircut-demo-review-1",
        author: "Sample review",
        rating: 5,
        comment: "The stylist checked the length with me first and showed me how to style the cut at home.",
      },
    ],
  },
  {
    id: 2,
    slug: "hair-spa",
    name: "Hair Spa",
    description: "A relaxing hair treatment with conditioning and scalp care.",
    price: 1500,
    durationMinutes: 60,
    images: [
      { src: "/images/services/hair-spa.jpg", alt: "Hair spa treatment" },
    ],
    benefits: [
      "Leaves hair feeling softer and easier to comb.",
      "Includes a relaxing scalp massage.",
      "The stylist selects a conditioning treatment based on your hair type.",
    ],
    process: [
      "Discuss your hair type, preferences, and any product sensitivities.",
      "Wash the hair and apply a conditioning mask.",
      "Massage the scalp while the treatment sets.",
      "Rinse the mask and finish with a blow-dry.",
    ],
    professionals: [
      {
        id: "hair-spa-demo-1",
        name: "Sample Stylist",
        role: "Hair Spa Specialist",
      },
    ],
    faqs: [
      {
        question: "How long does Hair Spa take?",
        answer: "Allow about 60 minutes for the appointment.",
      },
      {
        question: "Do I need to wash my hair before coming?",
        answer: "Hair washing is included in the session.",
      },
      {
        question: "Can I book if my hair is coloured?",
        answer: "Tell your stylist about your colour treatment so they can choose suitable products.",
      },
    ],
    reviews: [
      {
        id: "hair-spa-demo-review-1",
        author: "Sample review",
        rating: 5,
        comment: "The scalp massage was relaxing, and my hair felt softer after the session.",
      },
    ],
  },
  {
    id: 3,
    slug: "facial-treatment",
    name: "Facial Treatment",
    description: "A facial with gentle cleansing, a face mask, and moisturiser.",
    price: 1200,
    durationMinutes: 60,
    images: [
      { src: "/images/services/facial.jpg", alt: "Facial treatment session" },
    ],
    benefits: [
      "Removes surface oil and makeup through gentle cleansing.",
      "Leaves skin feeling clean and moisturised.",
      "The professional can select products based on your skin preferences.",
    ],
    process: [
      "Discuss your skin preferences and any product sensitivities.",
      "Gently cleanse the face.",
      "Apply a selected face mask.",
      "Remove the mask and finish with moisturiser.",
    ],
    professionals: [
      {
        id: "facial-demo-1",
        name: "Sample Esthetician",
        role: "Facial Specialist",
      },
    ],
    faqs: [
      {
        question: "How long does the facial take?",
        answer: "Allow about 60 minutes for the appointment.",
      },
      {
        question: "Should I mention product sensitivities?",
        answer: "Yes. Tell your professional before they select any products.",
      },
      {
        question: "Can I come in wearing makeup?",
        answer: "Yes. Gentle cleansing is included at the start of the session.",
      },
    ],
    reviews: [
      {
        id: "facial-demo-review-1",
        author: "Sample review",
        rating: 5,
        comment: "The facial felt gentle, and my skin felt clean and moisturised afterwards.",
      },
    ],
  },
  {
    id: 4,
    slug: "bridal-makeup",
    name: "Bridal Makeup",
    description: "A personalised bridal makeup look matched to your outfit and wedding style.",
    price: 15000,
    durationMinutes: 180,
    images: [
      { src: "/images/services/bridal-makeup.jpg", alt: "Finished bridal makeup look" },
    ],
    benefits: [
      "Choose a makeup look that complements your outfit and jewellery.",
      "Discuss your preferred coverage, colours, and finish with the artist.",
      "Review the finished look and get touch-up tips.",
    ],
    process: [
      "Share your outfit details, wedding schedule, and reference photos.",
      "Discuss any product sensitivities and agree on the look.",
      "Prepare the skin and apply face, eye, and lip makeup.",
      "Review the finished look and make any final adjustments.",
    ],
    professionals: [
      {
        id: "bridal-demo-1",
        name: "Sample Makeup Artist",
        role: "Bridal Makeup Artist",
      },
    ],
    faqs: [
      {
        question: "How long does bridal makeup take?",
        answer: "Allow about 180 minutes for the appointment.",
      },
      {
        question: "Can I bring reference photos?",
        answer: "Yes. Photos of your outfit and preferred makeup looks help the artist plan your look.",
      },
      {
        question: "Is hairstyling included?",
        answer: "Check with the salon when booking to confirm what your package includes.",
      },
    ],
    relatedSlugs: ["party-makeup"],
    reviews: [
      {
        id: "bridal-demo-review-1",
        author: "Sample review",
        rating: 5,
        comment: "The artist matched the makeup to my outfit and checked that I was happy with the finish.",
      },
    ],
  },
  {
    id: 5,
    slug: "party-makeup",
    name: "Party Makeup",
    description: "Makeup for parties, celebrations, and special occasions, tailored to your outfit and preferred finish.",
    price: 3500,
    durationMinutes: 90,
    images: [
      { src: "/images/services/party-makeup.jpg", alt: "Finished party makeup look" },
    ],
    benefits: [
      "Choose a subtle or bold look for your event.",
      "Coordinate your makeup colours with your outfit and accessories.",
      "Get simple touch-up tips for the rest of the event.",
    ],
    process: [
      "Discuss your event, outfit, and preferred makeup style.",
      "Tell the artist about any product sensitivities.",
      "Prepare the skin and apply face, eye, and lip makeup.",
      "Review the finished look and make any final adjustments.",
    ],
    professionals: [
      {
        id: "party-makeup-demo-1",
        name: "Sample Makeup Artist",
        role: "Makeup Artist",
      },
    ],
    faqs: [
      {
        question: "How long does Party Makeup take?",
        answer: "Allow about 90 minutes for the appointment.",
      },
      {
        question: "Can I bring a reference photo?",
        answer: "Yes. Bring a photo of your outfit or a makeup look you like.",
      },
      {
        question: "Can I request a natural look?",
        answer: "Yes. Tell the artist your preferred coverage and finish at the start.",
      },
    ],
    relatedSlugs: ["bridal-makeup"],
    reviews: [
      {
        id: "party-makeup-demo-review-1",
        author: "Sample review",
        rating: 5,
        comment: "The artist matched the colours to my outfit and gave me the soft finish I asked for.",
      },
    ],
  },
  {
    id: 6,
    slug: "nail-art",
    name: "Nail Art",
    description: "Custom nail designs with your choice of colour and finish.",
    price: 799,
    durationMinutes: 45,
    images: [
      { src: "/images/services/nail-art/nail-art.jpg", alt: "Finished nail art design" },
    ],
    benefits: [
      "Choose colours and patterns that match your style.",
      "Get a clean, polished finish for everyday wear or special occasions.",
    ],
    process: [
      "Choose a design and nail colour with the nail artist.",
      "Shape and prepare the nails.",
      "Apply the design and finish with a top coat.",
    ],
    faqs: [
      {
        question: "Can I bring my own design?",
        answer: "Yes. Bring a reference photo to discuss with your nail artist.",
      },
      {
        question: "How long does the appointment take?",
        answer: "Allow about 45 minutes. Detailed designs may take longer.",
      },
    ],
    professionals: [
      { id: "demo-1", name: "Anjali", role: "Nail Artist" },
      { id: "demo-2", name: "Meera", role: "Nail Technician" },
    ],
    reviews: [
      {
        id: "demo-review-1",
        author: "Sample customer",
        rating: 5,
        comment: "I liked the design and the polished finish.",
      },
    ],
  },
  {
    id: 7,
    slug: "eyebrow-shaping",
    name: "Eyebrow Shaping",
    description: "Precise eyebrow shaping tailored to your natural face shape.",
    price: 300,
    durationMinutes: 30,
    images: [
      { src: "/images/services/eyebrow.jpg", alt: "Eyebrow shaping" },
    ],
    benefits: [
      "Create a balanced shape that complements your features.",
      "Finish with a clean, polished brow line.",
    ],
    process: [
      "Discuss your preferred brow shape and thickness.",
      "Shape the brows and review the result.",
    ],
    faqs: [
      {
        question: "How long should I allow for the appointment?",
        answer: "The catalogue lists 30 minutes for this service.",
      },
    ],
    professionals: [
      {
        id: "eyebrow-shaping-demo-1",
        name: "Sample Brow Specialist",
        role: "Brow Specialist",
      },
    ],
    reviews: [
      {
        id: "eyebrow-shaping-demo-review-1",
        author: "Sample review",
        rating: 5,
        comment: "The specialist checked my preferred brow shape first and kept the finish natural.",
      },
    ],
  },
  {
    id: 8,
    slug: "waxing",
    name: "Waxing",
    description: "Professional waxing with careful preparation and aftercare.",
    price: 800,
    durationMinutes: 45,
    images: [
      { src: "/images/services/waxing.jpg", alt: "Professional waxing" },
    ],
    benefits: [
      "Hair removal with an option for different body areas.",
      "A smooth finish with advice for ongoing aftercare.",
    ],
    process: [
      "Discuss the area and any product sensitivities.",
      "Prepare the skin, complete the waxing, and apply soothing aftercare.",
    ],
    faqs: [
      {
        question: "How long should I allow for the appointment?",
        answer: "The catalogue lists 45 minutes for this service.",
      },
    ],
    professionals: [
      {
        id: "full-body-waxing-demo-1",
        name: "Sample Waxing Specialist",
        role: "Waxing Specialist",
      },
    ],
    reviews: [
      {
        id: "full-body-waxing-demo-review-1",
        author: "Sample review",
        rating: 5,
        comment: "The specialist explained each step and checked that I was comfortable throughout.",
      },
    ],
  },
  {
    id: 9,
    slug: "body-scrub",
    name: "Body Scrub",
    description: "A rejuvenating body scrub to exfoliate and refresh your skin.",
    price: 1800,
    durationMinutes: 60,
    images: [
      { src: "/images/services/body-scrub.jpg", alt: "Body Scrub" },
    ],
    benefits: ["Leaves skin feeling smooth and refreshed."],
    process: [
      "Discuss your preferences and any product sensitivities.",
      "Apply the scrub, rinse, and finish with moisturiser.",
    ],
    faqs: [
      {
        question: "How long should I allow for the appointment?",
        answer: "The catalogue lists 60 minutes for this service.",
      },
    ],
    professionals: [
      {
        id: "body-scrub-demo-1",
        name: "Sample Spa Therapist",
        role: "Body Treatment Specialist",
      },
    ],
    reviews: [
      {
        id: "body-scrub-demo-review-1",
        author: "Sample review",
        rating: 5,
        comment: "The therapist used gentle pressure, and my skin felt smooth after the session.",
      },
    ],
    relatedSlugs: ["wellness-therapy"],
  },
  {
    id: 10,
    slug: "relaxation-massage",
    name: "Relaxation Massage",
    description: "A calming massage experience to help you relax and unwind.",
    price: 2000,
    durationMinutes: 60,
    images: [
      { src: "/images/services/massage.jpg", alt: "Relaxation Massage" },
    ],
    benefits: ["Time to unwind with pressure adjusted to your preferences."],
    process: [
      "Discuss your comfort and preferred pressure.",
      "Begin the massage, with adjustments as needed during the session.",
    ],
    faqs: [
      {
        question: "How long should I allow for the appointment?",
        answer: "The catalogue lists 60 minutes for this service.",
      },
    ],
    professionals: [
      {
        id: "relaxation-massage-demo-1",
        name: "Sample Massage Therapist",
        role: "Massage Therapist",
      },
    ],
    reviews: [
      {
        id: "relaxation-massage-demo-review-1",
        author: "Sample review",
        rating: 5,
        comment: "The therapist adjusted the pressure when I asked, and the session felt relaxing.",
      },
    ],
    relatedSlugs: ["wellness-therapy"],
  },
  {
    id: 11,
    slug: "laser-hair-removal",
    name: "Laser Hair Removal",
    description: "A professional hair removal treatment with personalized consultation.",
    price: 3000,
    durationMinutes: 45,
    images: [
      { src: "/images/services/hair-removal.jpg", alt: "Laser Hair Removal" },
    ],
    benefits: [
      "Discuss treatment suitability and realistic expectations with a qualified provider.",
    ],
    process: [
      "Start with a consultation about the area and your preferences.",
      "Review suitability, risks, and aftercare before deciding whether to proceed.",
    ],
    faqs: [
      {
        question: "How long should I allow for the appointment?",
        answer: "The catalogue lists 45 minutes for this service.",
      },
    ],
    professionals: [
      {
        id: "laser-hair-removal-demo-1",
        name: "Sample Laser Specialist",
        role: "Laser Hair Removal Specialist",
      },
    ],
    reviews: [
      {
        id: "laser-hair-removal-demo-review-1",
        author: "Sample review",
        rating: 5,
        comment: "The specialist explained what to expect and answered my questions during the consultation.",
      },
    ],
  },
  {
    id: 12,
    slug: "mens-haircut",
    name: "Men's Haircut",
    description: "Modern men's haircut and grooming by experienced professionals.",
    price: 400,
    durationMinutes: 30,
    images: [
      { src: "/images/services/mens-haircut.jpg", alt: "Men's Haircut" },
    ],
    benefits: ["Choose a cut that suits your style and grooming routine."],
    process: [
      "Discuss your preferred cut and length.",
      "Cut and style the hair, then review the finish.",
    ],
    faqs: [
      {
        question: "How long should I allow for the appointment?",
        answer: "The catalogue lists 30 minutes for this service.",
      },
    ],
    professionals: [
      { id: "mens-haircut-demo-1", name: "Sample Barber", role: "Barber" },
    ],
    reviews: [
      {
        id: "mens-haircut-demo-review-1",
        author: "Sample review",
        rating: 5,
        comment: "The barber checked how much length I wanted to keep and showed me how to style the cut at home.",
      },
    ],
    relatedSlugs: ["haircut-and-styling"],
  },
  {
    id: 13,
    slug: "wellness-therapy",
    name: "Wellness Therapy",
    description: "A peaceful wellness experience focused on relaxation and comfort.",
    price: 2500,
    durationMinutes: 60,
    images: [
      { src: "/images/services/wellness.jpg", alt: "Wellness therapy session" },
    ],
    benefits: [
      "Take a quiet break from your daily routine.",
      "Choose a comfortable pace with guidance from your therapist.",
      "Learn simple ways to continue your relaxation routine at home.",
    ],
    process: [
      "Discuss your preferences and comfort level with the therapist.",
      "Settle into the treatment space and begin with guided breathing.",
      "Continue with a gentle relaxation session at your preferred pace.",
      "Finish with a short rest and practical aftercare suggestions.",
    ],
    faqs: [
      {
        question: "How long does the session take?",
        answer: "Allow about 60 minutes for the full session.",
      },
      {
        question: "Do I need any experience?",
        answer: "No. Your therapist will guide you through each step.",
      },
      {
        question: "What should I wear?",
        answer: "Wear loose, comfortable clothing so you can relax easily.",
      },
    ],
    professionals: [
      {
        id: "wellness-demo-1",
        name: "Sample Therapist",
        role: "Wellness Therapist",
      },
    ],
    reviews: [
      {
        id: "wellness-demo-review-1",
        author: "Sample customer",
        rating: 5,
        comment: "The therapist explained each step and gave me time to settle in.",
      },
    ],
  },
  {
    id: 14,
    slug: "luxury-manicure",
    name: "Luxury Manicure",
    description: "A relaxing manicure with professional nail care.",
    price: 950,
    durationMinutes: 50,
    images: [
      { src: "/images/luxury-manicure.jpg", alt: "Luxury manicure treatment" },
    ],
    benefits: [
      "Shape and tidy the nails for a neat finish.",
      "Choose a polish colour that suits your preference.",
    ],
    process: [
      "Discuss your preferred nail shape and polish.",
      "File and prepare the nails.",
      "Apply the chosen finish and review the result.",
    ],
    professionals: [ { id: "manicure-demo-1", name: "Sample Nail Technician", role: "Nail Technician" },],
    faqs: [
      {
        question: "How long does the manicure take?",
        answer: "Allow about 50 minutes for the appointment.",
      },
    ],
    reviews: [{
    id: "manicure-demo-review-1",
    author: "Sample review",
    rating: 5,
    comment: "The technician helped me choose a nail shape and polish colour.",
  },],
  },
  {
    id: 15,
    slug: "full-face-threading",
    name: "Full Face Threading",
    description: "Gentle and precise full-face threading service.",
    price: 450,
    durationMinutes: 30,
    images: [
      { src: "/images/face-threading.jpg", alt: "Full face threading treatment" },
    ],
    benefits: [
      "Remove unwanted facial hair from the areas agreed during the consultation.",
    ],
    process: [
      "Discuss which areas you want threaded.",
      "Prepare the skin and thread the agreed areas.",
      "Review the result and discuss aftercare.",
    ],
    professionals: [{ id: "threading-demo-1", name: "Sample Threading Specialist", role: "Threading Specialist" },],
    faqs: [
      {
        question: "How long does full face threading take?",
        answer: "Allow about 30 minutes for the appointment.",
      },
    ],
    reviews: [ {
    id: "threading-demo-review-1",
    author: "Sample review",
    rating: 5,
    comment: "The specialist checked which areas I wanted threaded before starting.",
  },],
  },
  {
    id: 16,
    slug: "mens-grooming-package",
    name: "Men's Grooming Package",
    description: "A complete grooming experience for men.",
    price: 1500,
    durationMinutes: 60,
    status: "Inactive",
    images: [
      { src: "/images/mens-grooming.jpg", alt: "Men's grooming service" },
    ],
    benefits: [
      "Discuss a grooming routine that suits your preferences.",
    ],
    process: [
      "Discuss the look you want with the stylist.",
      "Confirm the grooming services included in the appointment.",
      "Review the finished look with the stylist.",
    ],
    professionals: [{ id: "grooming-demo-1", name: "Sample Grooming Stylist", role: "Grooming Stylist" },],
    faqs: [
      {
        question: "How long is the grooming appointment?",
        answer: "The listed duration is 60 minutes.",
      },
    ],
    reviews: [{
    id: "grooming-demo-review-1",
    author: "Sample review",
    rating: 5,
    comment: "The stylist explained the package and discussed my preferred look.",
  },],
  },
]