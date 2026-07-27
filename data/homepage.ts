import {
  Feature,
  HeroSlide,
  PromoBanner,
} from "@/types";

export const heroSlides: HeroSlide[] = [
  {
    id: "1",
    image: "/hero/hero-1.jpg",
    headline: "Beautiful Spaces.\nThoughtfully Curated.",
    description:
      "Premium products designed to elevate every room, every workspace and every moment.",
    ctaText: "Shop Collection",
    ctaLink: "/shop",
    secondaryCtaText: "Explore New Arrivals",
    secondaryCtaLink: "/new-arrivals",
  },
];

export const heroProductStripSlugs = [
  "sculptural-table-lamp",
  "ceramic-pour-over-set",
  "cashmere-throw-blanket",
  "noise-cancelling-headphones",
] as const;

export const features: Feature[] = [
  {
    id: "1",
    icon: "truck",
    title: "Fast Delivery",
    description: "Free shipping on orders over $75. Most orders arrive in 3–5 business days.",
  },
  {
    id: "2",
    icon: "star",
    title: "Premium Products",
    description: "Every product is carefully selected for design, performance, and lasting value.",
  },
  {
    id: "3",
    icon: "shield",
    title: "Secure Checkout",
    description: "Your payment details are protected with industry-standard encryption.",
  },
  {
    id: "4",
    icon: "rotate",
    title: "Easy Returns",
    description: "Hassle-free 30-day returns on most items. We make it simple.",
  },
];

export const featuredCollections = [
  {
    id: "1",
    title: "Modern Living",
    subtitle: "Refined pieces for elevated interiors",
    label: "Home",
    href: "/categories/home-kitchen",
    image: "/categories/home-kitchen.jpg",
  },
  {
    id: "2",
    title: "Home Office",
    subtitle: "Calm, considered workspace essentials",
    label: "Office",
    href: "/categories/office-supplies",
    image: "/categories/office-supplies.jpg",
  },
  {
    id: "3",
    title: "Kitchen Favorites",
    subtitle: "Tools and tableware for daily rituals",
    label: "Kitchen",
    href: "/shop?sort=featured",
    image: "/banners/featured.jpg",
  },
  {
    id: "4",
    title: "Outdoor Collection",
    subtitle: "Gear for movement and open air",
    label: "Outdoor",
    href: "/categories/sports-outdoors",
    image: "/categories/sports-outdoors.jpg",
  },
];

export const lifestyleBlocks = [
  {
    id: "1",
    label: "At Home",
    title: "Designed Around Everyday Moments.",
    description:
      "From morning light in the living room to quiet evenings at the table, our edits are built around how you actually live — warm materials, thoughtful forms, and pieces that earn their place.",
    ctaText: "Discover More",
    ctaLink: "/shop",
    image: "/banners/lifestyle.jpg",
    reverse: false,
  },
  {
    id: "2",
    label: "At Work",
    title: "Spaces That Work As Beautifully As You Do.",
    description:
      "Create a desk that feels intentional. Soft lighting, refined organizers, and tech that disappears into the room — so focus comes easier and the day feels more composed.",
    ctaText: "Discover More",
    ctaLink: "/categories/office-supplies",
    image: "/banners/about.jpg",
    reverse: true,
  },
];

export const shopByCategoryCards = [
  {
    id: "1",
    name: "Home",
    href: "/categories/home-kitchen",
    image: "/categories/home-kitchen.jpg",
  },
  {
    id: "2",
    name: "Kitchen",
    href: "/categories/home-kitchen",
    image: "/banners/featured.jpg",
  },
  {
    id: "3",
    name: "Technology",
    href: "/categories/electronics",
    image: "/categories/electronics.jpg",
  },
  {
    id: "4",
    name: "Office",
    href: "/categories/office-supplies",
    image: "/categories/office-supplies.jpg",
  },
  {
    id: "5",
    name: "Beauty",
    href: "/categories/beauty",
    image: "/categories/beauty.jpg",
  },
  {
    id: "6",
    name: "Travel",
    href: "/categories/fashion-accessories",
    image: "/categories/fashion-accessories.jpg",
  },
];

export const instagramGallery = [
  { id: "1", image: "/instagram/1.jpg", href: "/shop", alt: "Curated living room vignette" },
  { id: "2", image: "/instagram/2.jpg", href: "/shop", alt: "Morning kitchen styling" },
  { id: "3", image: "/instagram/3.jpg", href: "/new-arrivals", alt: "Workspace with soft light" },
  { id: "4", image: "/instagram/4.jpg", href: "/categories/beauty", alt: "Beauty ritual flatlay" },
  { id: "5", image: "/instagram/5.jpg", href: "/categories/home-kitchen", alt: "Dining table setting" },
  { id: "6", image: "/instagram/6.jpg", href: "/shop?sort=featured", alt: "Weekend lifestyle moment" },
];

export const floatingPromos = [
  {
    id: "1",
    title: "Weekend Deals",
    subtitle: "Limited-time savings on bestsellers and new drops.",
    href: "/shop?sort=sale",
    image: "/banners/promo-weekend.jpg",
    cta: "Shop Deals",
  },
  {
    id: "2",
    title: "Editor's Picks",
    subtitle: "Curated favorites chosen for quality and design.",
    href: "/shop?sort=featured",
    image: "/banners/promo-editors.jpg",
    cta: "View Picks",
  },
  {
    id: "3",
    title: "Trending Now",
    subtitle: "What shoppers are loving this season.",
    href: "/best-sellers",
    image: "/banners/promo-trending.jpg",
    cta: "See Trends",
  },
];

export const editorialBanner = {
  title: "Designed Around Everyday Moments.",
  description:
    "Explore products that simplify work, home and everyday life.",
  ctaText: "Discover More",
  ctaLink: "/shop",
  image: "/banners/lifestyle.jpg",
};

export const dealsEndTime = new Date(Date.now() + 1000 * 60 * 60 * 18).toISOString();

export const homepageDealsSlugs = [
  "noise-cancelling-headphones",
  "compact-espresso-maker",
  "sculptural-table-lamp",
  "cashmere-throw-blanket",
  "gaming-headset",
  "silk-pillowcase-duo",
] as const;

export const homepageTrendingSlugs = [
  "noise-cancelling-headphones",
  "modular-desk-organizer",
  "aluminum-laptop-stand",
  "linen-duvet-cover",
  "ceramic-pour-over-set",
  "yoga-mat",
  "bluetooth-speaker",
  "ambient-desk-diffuser",
] as const;

export const homepageBestsellerSlugs = [
  "wireless-earbuds",
  "matte-cookware-set",
  "electric-kettle",
  "travel-weekender-bag",
  "gaming-headset",
  "bath-towel-set",
  "aluminum-laptop-stand",
  "dog-bed",
] as const;

export const homepageFeaturedSlugs = [
  "sculptural-table-lamp",
  "ceramic-pour-over-set",
  "silk-pillowcase-duo",
  "modular-desk-organizer",
  "cashmere-throw-blanket",
  "linen-duvet-cover",
  "brass-wall-mirror",
  "wireless-earbuds",
  "travel-weekender-bag",
  "scented-candle-trio",
  "marble-serving-board",
  "noise-cancelling-headphones",
] as const;

export const homepageNewArrivalSlugs = [
  "sculptural-table-lamp",
  "cashmere-throw-blanket",
  "ceramic-dinnerware-set",
  "brass-wall-mirror",
  "wireless-charging-tray",
  "scented-candle-trio",
  "sage-plant-pot-set",
  "rosewood-cutting-board",
] as const;

export const promotionalBanner: PromoBanner = {
  id: "1",
  title: "Curated Without Compromise",
  description:
    "Thoughtful design. Premium materials. Products chosen to elevate everyday living.",
  buttonText: "Browse Products",
  buttonLink: "/shop",
  image: "/banners/featured.jpg",
};

export const featuredCollection = {
  title: "Featured Products",
  description:
    "Hand-selected pieces across electronics, home, beauty, and more — curated for modern living.",
  bannerImage: "/banners/featured.jpg",
  categorySlug: "electronics",
};

export const bestSellerTabs = [
  { label: "All", slug: "all" },
  { label: "Electronics", slug: "electronics" },
  { label: "Home", slug: "home-kitchen" },
  { label: "Beauty", slug: "beauty" },
  { label: "Sports", slug: "sports-outdoors" },
];

export const newsletter = {
  title: "Join The Community.",
  description:
    "Receive curated collections, seasonal launches and exclusive offers.",
  placeholder: "Enter your email address",
  buttonText: "Subscribe",
};

export const sortOptions = [
  { value: "featured", label: "Featured" },
  { value: "newest", label: "Newest" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "rating", label: "Top Rated" },
];

export const aboutSection = {
  title: "Designed Around Everyday Moments.",
  description:
    "KAB17 HOLDINGS LLC exists for people who want a boutique department store experience online — curated electronics, home tools, beauty, fashion, and lifestyle pieces that balance warmth, performance, and elegance.",
  checklist: [
    "Premium curation across every category",
    "Quality-first selection over endless inventory",
    "Products designed for clarity, comfort, and style",
    "A shopping experience built around modern living",
  ],
  buttonText: "Discover More",
  buttonLink: "/shop",
  image: "/banners/about.jpg",
};
