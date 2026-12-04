// Product catalogue, reels, bundles and reviews (demo data).
// In a real build this would come from the MySQL/Node API.
const PRODUCTS = [
  {
    id: 1, name: "Velvet Matte Lipstick", brand: "Rosé Atelier", category: "Lips",
    skin: "All", price: 2850, oldPrice: 3500, rating: 4.8, reviews: 124, badge: "Bestseller",
    description: "A long-wearing, transfer-proof matte lipstick with a velvety finish and rich pigment. Enriched with vitamin E to keep lips soft.",
    stock: 42,
    shades: [
      { name: "Nude Blush", color: "#C98F84", img: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=800", stock: 14 },
      { name: "Classic Red", color: "#B3122E", img: "https://images.unsplash.com/photo-1631214500115-598fc2cb8d2d?w=800", stock: 12 },
      { name: "Berry Plum", color: "#581C3E", img: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=800", stock: 16 }
    ]
  },
  {
    id: 2, name: "Luminous Skin Foundation", brand: "Glow Lab", category: "Face",
    skin: "Dry", price: 5400, oldPrice: 6200, rating: 4.7, reviews: 89, badge: "New",
    description: "A medium-to-full coverage foundation with a radiant, dewy finish. Hydrating formula suitable for dry and combination skin.",
    stock: 30,
    shades: [
      { name: "Porcelain 10", color: "#F3D5BC", img: "https://images.unsplash.com/photo-1631730486572-226d1f595b68?w=800", stock: 10 },
      { name: "Honey 30", color: "#D9A77C", img: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=800", stock: 8 },
      { name: "Caramel 45", color: "#A5693E", img: "https://images.unsplash.com/photo-1599733589046-10c005739ec1?w=800", stock: 2 }
    ]
  },
  {
    id: 3, name: "Champagne Nude Eyeshadow Palette", brand: "Luxe Muse", category: "Eyes",
    skin: "All", price: 4200, oldPrice: 4900, rating: 4.9, reviews: 210, badge: "Hot",
    description: "12 buttery eyeshadows in warm champagne, bronze and mocha tones. Blendable, pigmented and crease-friendly.",
    stock: 25,
    shades: [
      { name: "Champagne Nude", color: "#E8CBA7", img: "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=800", stock: 13 },
      { name: "Smoky Mocha", color: "#6B4A3A", img: "https://images.unsplash.com/photo-1583241800698-9d6e8f9b1c02?w=800", stock: 12 }
    ]
  },
  {
    id: 4, name: "Vitamin C Brightening Serum", brand: "Glow Lab", category: "Skincare",
    skin: "Oily", price: 3100, oldPrice: 3800, rating: 4.6, reviews: 156, badge: "Glow",
    description: "A lightweight serum with 15% vitamin C and niacinamide to brighten dull skin and even out tone.",
    stock: 4,
    shades: [
      { name: "30 ml", color: "#F6C453", img: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=800", stock: 4 }
    ]
  },
  {
    id: 5, name: "Rose Gold Blush Duo", brand: "Rosé Atelier", category: "Face",
    skin: "Combination", price: 1990, oldPrice: 2400, rating: 4.5, reviews: 67, badge: "",
    description: "A silky powder blush and highlighter duo that adds a soft flush and a rose-gold shimmer.",
    stock: 38,
    shades: [
      { name: "Peach Glow", color: "#F4A896", img: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=800", stock: 18 },
      { name: "Rose Shimmer", color: "#B76E79", img: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=800", stock: 20 }
    ]
  },
  {
    id: 6, name: "Pro Blending Brush Set", brand: "Luxe Muse", category: "Brushes",
    skin: "All", price: 3600, oldPrice: 4200, rating: 4.8, reviews: 98, badge: "",
    description: "A 10-piece vegan brush set with soft, dense bristles for flawless blending of foundation, contour and eyeshadow.",
    stock: 20,
    shades: [
      { name: "Rose Gold Set", color: "#B76E79", img: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=800", stock: 20 }
    ]
  },
  {
    id: 7, name: "Gel Nail Polish Trio", brand: "Nail Muse", category: "Nails",
    skin: "All", price: 1500, oldPrice: 1900, rating: 4.4, reviews: 45, badge: "",
    description: "Three long-lasting gel-effect nail polishes in wearable shades for everyday and bridal looks.",
    stock: 15,
    shades: [
      { name: "Blush Trio", color: "#E9A3B6", img: "https://images.unsplash.com/photo-1604654894610-df63bc536371?w=800", stock: 15 }
    ]
  },
  {
    id: 8, name: "Hydrating Night Cream", brand: "Glow Lab", category: "Skincare",
    skin: "Dry", price: 2700, oldPrice: 3200, rating: 4.7, reviews: 133, badge: "",
    description: "A rich overnight cream with ceramides and shea butter that restores moisture while you sleep.",
    stock: 22,
    shades: [
      { name: "50 ml", color: "#F5EBE0", img: "https://images.unsplash.com/photo-1608248593802-7a1b1a1b6c31?w=800", stock: 22 }
    ]
  }
];

const REELS = [
  { id: 1, title: "Soft glam in 60 seconds", src: "", productIds: [1, 5] },
  { id: 2, title: "Bridal nude eye tutorial", src: "", productIds: [3, 6] },
  { id: 3, title: "Dewy skin routine", src: "", productIds: [2, 4] },
  { id: 4, title: "Long-wear lip test", src: "", productIds: [1] }
];

const VIDEOS = [
  { id: 1, title: "Full Bridal Makeup Tutorial", desc: "Step-by-step bridal look for a long, photogenic day.", duration: "18:24", src: "", productIds: [2, 3, 6] },
  { id: 2, title: "Honest Review: Luminous Foundation", desc: "Wear test on dry, combination and oily skin.", duration: "9:10", src: "", productIds: [2] },
  { id: 3, title: "Everyday Glow Look", desc: "A 5-minute look for work and daily errands.", duration: "6:45", src: "", productIds: [5, 1] }
];

const BUNDLES = [
  { id: "b1", name: "Bridal Kit", items: ["Velvet Matte Lipstick", "Luminous Skin Foundation", "Champagne Nude Palette", "Pro Blending Brush Set"], price: 12900, oldPrice: 16200, featured: true, productIds: [1, 2, 3, 6] },
  { id: "b2", name: "Everyday Look Combo", items: ["Rose Gold Blush Duo", "Velvet Matte Lipstick", "Gel Nail Polish Trio"], price: 5200, oldPrice: 6300, featured: false, productIds: [5, 1, 7] },
  { id: "b3", name: "Skin Glow Ritual", items: ["Vitamin C Serum", "Hydrating Night Cream"], price: 5000, oldPrice: 6900, featured: false, productIds: [4, 8] }
];

const REVIEWS = [
  { name: "Sana Ahmed", text: "The matte lipstick lasts the whole day, no transfer at all. Shade matched perfectly!", initial: "S" },
  { name: "Hira Khan", text: "Ordered the bridal kit for my wedding. Fast delivery and the glow was amazing in photos.", initial: "H" },
  { name: "Amna Raza", text: "The foundation feels like a second skin. Lightweight and hydrating. Will reorder.", initial: "A" }
];

const COUPONS = {
  GLOW20: { type: "percent", value: 20, label: "20% off" },
  LUXE500: { type: "flat", value: 500, label: "Rs. 500 off" }
};

const SHIPPING_FEE = 250;
const FREE_SHIPPING_ABOVE = 5000;
const WHATSAPP_NUMBER = "923001234567";