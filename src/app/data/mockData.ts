export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: string;
  rating: number;
  reviews: number;
  trending: boolean;
  trendingRank?: number;
  searchGrowth: number;
  badge?: "Hot in USA" | "Most Searched" | "Trending";
  description: string;
  features: string[];
  affiliateLink: string;
}

export interface TrendData {
  date: string;
  searches: number;
  clicks: number;
  conversions: number;
}

export const products: Product[] = [
  {
    id: "1",
    name: "Apple MacBook Air M3 15-inch",
    price: 1299,
    originalPrice: 1499,
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800&q=80",
    category: "Electronics",
    rating: 4.9,
    reviews: 2847,
    trending: true,
    trendingRank: 1,
    searchGrowth: 145,
    badge: "Most Searched",
    description: "The new MacBook Air M3 brings incredible performance and battery life in an ultra-thin design. Perfect for professionals and students alike.",
    features: [
      "Apple M3 chip with 8-core CPU",
      "15.3-inch Liquid Retina display",
      "Up to 18 hours battery life",
      "1080p FaceTime HD camera",
      "MagSafe charging port"
    ],
    affiliateLink: "https://www.amazon.com/dp/B0CX23V2ZK?tag=peakly-20"
  },
  {
    id: "2",
    name: "Sony WH-1000XM5 Wireless Headphones",
    price: 349,
    originalPrice: 399,
    image: "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=800&q=80",
    category: "Audio",
    rating: 4.8,
    reviews: 1923,
    trending: true,
    trendingRank: 2,
    searchGrowth: 128,
    badge: "Hot in USA",
    description: "Industry-leading noise cancellation with premium sound quality. Perfect for travel, work, and everyday listening.",
    features: [
      "Industry-leading noise cancellation",
      "30-hour battery life",
      "Multipoint connection",
      "Speak-to-Chat technology",
      "Premium comfort design"
    ],
    affiliateLink: "https://www.amazon.com/dp/B09XS7JWHH?tag=peakly-20"
  },
  {
    id: "3",
    name: "iPhone 15 Pro Max",
    price: 1199,
    image: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=800&q=80",
    category: "Electronics",
    rating: 4.9,
    reviews: 3456,
    trending: true,
    trendingRank: 3,
    searchGrowth: 112,
    badge: "Trending",
    description: "The ultimate iPhone with titanium design, A17 Pro chip, and advanced camera system.",
    features: [
      "A17 Pro chip",
      "Titanium design",
      "48MP main camera",
      "Action button",
      "USB-C connectivity"
    ],
    affiliateLink: "https://www.amazon.com/dp/B0CHX2F5QT?tag=peakly-20"
  },
  {
    id: "4",
    name: "Samsung 65\" QLED 4K Smart TV",
    price: 899,
    originalPrice: 1299,
    image: "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=800&q=80",
    category: "Electronics",
    rating: 4.7,
    reviews: 1456,
    trending: true,
    trendingRank: 4,
    searchGrowth: 98,
    badge: "Hot in USA",
    description: "Stunning 4K QLED display with quantum dot technology. Smart TV features with all your favorite streaming apps.",
    features: [
      "4K QLED display",
      "Quantum HDR",
      "Object Tracking Sound",
      "Gaming Hub",
      "Alexa built-in"
    ],
    affiliateLink: "https://www.amazon.com/dp/B0BVXKQL55?tag=peakly-20"
  },
  {
    id: "5",
    name: "Dyson V15 Detect Cordless Vacuum",
    price: 649,
    originalPrice: 749,
    image: "https://images.unsplash.com/photo-1558317374-067fb5f30001?w=800&q=80",
    category: "Home",
    rating: 4.8,
    reviews: 987,
    trending: true,
    trendingRank: 5,
    searchGrowth: 87,
    badge: "Trending",
    description: "Advanced laser detection reveals invisible dust. Powerful suction with intelligent cleaning modes.",
    features: [
      "Laser dust detection",
      "60 minutes runtime",
      "LCD screen displays particle count",
      "Advanced filtration",
      "Converts to handheld"
    ],
    affiliateLink: "https://www.amazon.com/dp/B09PNWNB8N?tag=peakly-20"
  },
  {
    id: "6",
    name: "Nintendo Switch OLED",
    price: 349,
    image: "https://images.unsplash.com/photo-1578303512597-81e6cc155b3e?w=800&q=80",
    category: "Gaming",
    rating: 4.9,
    reviews: 2134,
    trending: true,
    trendingRank: 6,
    searchGrowth: 76,
    badge: "Most Searched",
    description: "Enhanced OLED screen delivers vibrant colors. Play at home or on the go with this versatile gaming console.",
    features: [
      "7-inch OLED screen",
      "Enhanced audio",
      "64 GB storage",
      "Adjustable stand",
      "Dock with LAN port"
    ],
    affiliateLink: "https://www.amazon.com/dp/B098RL6SBJ?tag=peakly-20"
  },
  {
    id: "7",
    name: "Apple AirPods Pro (2nd Gen)",
    price: 249,
    originalPrice: 279,
    image: "https://images.unsplash.com/photo-1606841837239-c5a1a4a07af7?w=800&q=80",
    category: "Audio",
    rating: 4.8,
    reviews: 3892,
    trending: true,
    trendingRank: 7,
    searchGrowth: 68,
    badge: "Hot in USA",
    description: "Advanced active noise cancellation and adaptive audio. Personalized spatial audio for immersive sound.",
    features: [
      "Active Noise Cancellation",
      "Adaptive Audio",
      "Up to 6 hours listening time",
      "MagSafe charging case",
      "Sweat and water resistant"
    ],
    affiliateLink: "https://www.amazon.com/dp/B0BDHWDR12?tag=peakly-20"
  },
  {
    id: "8",
    name: "Instant Pot Duo Plus 9-in-1",
    price: 119,
    originalPrice: 149,
    image: "https://images.unsplash.com/photo-1585515320310-259814833e62?w=800&q=80",
    category: "Kitchen",
    rating: 4.7,
    reviews: 4567,
    trending: true,
    trendingRank: 8,
    searchGrowth: 54,
    badge: "Trending",
    description: "Multi-functional pressure cooker that does it all. Pressure cook, slow cook, sauté, and more.",
    features: [
      "9-in-1 functionality",
      "6-quart capacity",
      "15 Smart Programs",
      "Stainless steel inner pot",
      "Easy to clean"
    ],
    affiliateLink: "https://www.amazon.com/dp/B07T9PVPKG?tag=peakly-20"
  }
];

export const trendingKeywords = [
  { keyword: "MacBook Air M3", searches: 450000, growth: 145, category: "Electronics" },
  { keyword: "Sony headphones", searches: 380000, growth: 128, category: "Audio" },
  { keyword: "iPhone 15 Pro", searches: 520000, growth: 112, category: "Electronics" },
  { keyword: "QLED TV", searches: 290000, growth: 98, category: "Electronics" },
  { keyword: "Dyson vacuum", searches: 340000, growth: 87, category: "Home" },
  { keyword: "Nintendo Switch", searches: 410000, growth: 76, category: "Gaming" },
  { keyword: "AirPods Pro", searches: 390000, growth: 68, category: "Audio" },
  { keyword: "Instant Pot", searches: 270000, growth: 54, category: "Kitchen" },
];

export const chartData: TrendData[] = [
  { date: "May 1", searches: 12400, clicks: 3200, conversions: 245 },
  { date: "May 3", searches: 14200, clicks: 3600, conversions: 289 },
  { date: "May 5", searches: 16800, clicks: 4100, conversions: 312 },
  { date: "May 7", searches: 19200, clicks: 4800, conversions: 367 },
  { date: "May 9", searches: 22100, clicks: 5500, conversions: 421 },
  { date: "May 11", searches: 25400, clicks: 6300, conversions: 486 },
  { date: "May 13", searches: 28900, clicks: 7200, conversions: 542 },
  { date: "May 14", searches: 31500, clicks: 7800, conversions: 598 },
];

export const categories = [
  "All Categories",
  "Electronics",
  "Audio",
  "Gaming",
  "Home",
  "Kitchen",
  "Sports",
  "Fashion"
];
