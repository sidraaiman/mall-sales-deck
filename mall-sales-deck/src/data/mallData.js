export const navItems = [
  { id: "hero", label: "Overview" },
  { id: "why-property", label: "Why This Property" },
  { id: "retail", label: "Retail" },
  { id: "luxury", label: "Luxury" },
  { id: "dining-lifestyle", label: "Dining & Lifestyle" },
  { id: "attractions-entertainment", label: "Attractions" },
  { id: "events-platform", label: "Events Platform" },
  { id: "call-to-action", label: "Partner" },
];

export const heroData = {
  headline: "The Dubai Mall",
  subheadline:
    "Where the world meets retail, entertainment, and opportunity.",
  kicker: "Luxury Interactive Sales Tool",
  ctaPrimary: "Book Premium Space",
  ctaSecondary: "View Leasing Deck",
  video: "/videos/mall-hero.mp4",
};

export const propertyStats = [
  { value: "100M+", label: "Annual Visitors" },
  { value: "1,200+", label: "Retail Outlets" },
  { value: "200+", label: "Dining Concepts" },
  { value: "150+", label: "Nationalities Reached Daily" },
];

export const whyProperty = {
  id: "why-property",
  eyebrow: "Why This Property",
  title: "A market-scale platform, not a single-site location.",
  subtitle:
    "Designed for regional influence with high-frequency visitors, premium buying power, and world-class accessibility.",
  image: "/images/why-property.jpg",
  stats: [
    { value: "4.6M sq ft", label: "Gross Leasable Area" },
    { value: "71%", label: "Tourist + High-Income Mix" },
    { value: "365 Days", label: "Always-On Destination" },
    { value: "40 Min", label: "Average Visit Duration" },
  ],
  cards: [
    {
      title: "Prime Location",
      description:
        "Connected to Downtown Dubai, hotels, offices, and airports with strong inbound and local flow.",
    },
    {
      title: "High Intent Footfall",
      description:
        "Visitors arrive for shopping, dining, events, and attractions, driving longer dwell time and conversion.",
    },
    {
      title: "Regional Reach",
      description:
        "Serves GCC residents, global tourists, and high-spending segments through one physical platform.",
    },
  ],
};

export const sectionData = [
  {
    id: "retail",
    eyebrow: "Retail",
    title: "A proven commerce engine built for velocity and scale.",
    subtitle:
      "Category depth and anchor brands convert traffic into repeat spending.",
    image: "/images/retail.jpg",
    stats: [
      { value: "65%", label: "Fashion & Lifestyle Mix" },
      { value: "18%", label: "YoY Tenant Sales Growth" },
      { value: "94%", label: "Average Occupancy" },
    ],
    cards: [
      { title: "Anchor Brands", description: "Zara, Apple, Nike, Adidas." },
      {
        title: "Category Coverage",
        description: "Fashion, electronics, beauty, sports, kids, and home.",
      },
      {
        title: "Performance",
        description: "High-frequency traffic with premium basket profiles.",
      },
    ],
  },
  {
    id: "luxury",
    eyebrow: "Luxury",
    title: "An elite ecosystem for premium brands and clientele.",
    subtitle:
      "High-net-worth audiences, curated storefronts, and VIP-first service standards.",
    image: "/images/luxury.jpg",
    stats: [
      { value: "80+", label: "Luxury Boutiques" },
      { value: "3x", label: "Premium Basket Uplift" },
      { value: "24/7", label: "Concierge Support" },
    ],
    cards: [
      {
        title: "Heritage Houses",
        description: "Louis Vuitton, Gucci, Cartier, Rolex and more.",
      },
      {
        title: "VIP Services",
        description: "Private lounge access, valet, and tailored shopping journeys.",
      },
      {
        title: "Brand Elevation",
        description: "Environment engineered for desirability and status signaling.",
      },
    ],
  },
  {
    id: "dining-lifestyle",
    eyebrow: "Dining & Lifestyle",
    title: "A full-day destination that extends dwell time and spend.",
    subtitle:
      "From fine dining to quick formats, every guest profile finds a reason to stay longer.",
    image: "/images/dining.jpg",
    stats: [
      { value: "200+", label: "Food & Beverage Outlets" },
      { value: "52", label: "Global Cuisines" },
      { value: "31%", label: "Night Traffic Share" },
    ],
    cards: [
      {
        title: "Dining Spectrum",
        description: "Chef-led concepts, family brands, cafes, and food halls.",
      },
      {
        title: "Lifestyle Stack",
        description: "Wellness, salons, premium services, and social experiences.",
      },
      {
        title: "Always Active",
        description: "Balanced daypart programming from morning to late night.",
      },
    ],
  },
  {
    id: "attractions-entertainment",
    eyebrow: "Attractions & Entertainment",
    title: "Signature experiences that competitors cannot replicate.",
    subtitle:
      "Destination attractions amplify visitation, media value, and repeat frequency.",
    image: "/images/attractions.jpg",
    stats: [
      { value: "5+", label: "Iconic Attractions" },
      { value: "2.4x", label: "Family Repeat Visits" },
      { value: "48%", label: "Cross-Sell to Retail" },
    ],
    cards: [
      {
        title: "Dubai Aquarium",
        description: "Global draw that strengthens tourist and family attendance.",
      },
      {
        title: "VR Park + Gaming",
        description: "Future-forward entertainment for youth and tech segments.",
      },
      {
        title: "Ice Rink + Cinema",
        description: "Year-round attractions that sustain evening and weekend flow.",
      },
    ],
  },
];

export const eventsPlatform = {
  id: "events-platform",
  eyebrow: "Events & Platform",
  title: "A modular revenue platform for brands, sponsors, and organizers.",
  subtitle:
    "Built for activations, launches, and recurring event formats with measurable commercial impact.",
  image: "/images/events.jpg",
  modules: [
    {
      id: "events",
      name: "Events Module",
      detail:
        "Run fashion shows, concerts, and cultural programs with configurable capacities and premium staging zones.",
      bullets: ["Past event analytics", "Venue capacity matrix", "Fast booking workflow"],
    },
    {
      id: "sponsorship",
      name: "Sponsorship Module",
      detail:
        "Offer multi-tier sponsorship packages tied to footfall, impressions, and in-mall engagement data.",
      bullets: ["Audience and reach data", "Tiered sponsorship inventory", "Brand visibility reporting"],
    },
    {
      id: "leasing",
      name: "Leasing Module",
      detail:
        "Present available retail categories, floor inventory, and inquiry actions in a conversion-ready format.",
      bullets: ["Live availability by zone", "Category-fit recommendations", "Leasing inquiry form"],
    },
  ],
};

export const ctaData = {
  id: "call-to-action",
  title: "Start Your Partnership Today",
  subtitle:
    "Book space, launch an activation, or build a flagship presence in the region's most influential mall ecosystem.",
  actions: [
    "Book a Space",
    "Become a Sponsor",
    "Schedule Sales Meeting",
    "Download Investment Brief",
  ],
  contact: {
    email: "partnerships@dubaimall-opportunity.com",
    phone: "+971 4 000 0000",
  },
};
