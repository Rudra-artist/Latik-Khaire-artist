import type { Artwork, PrintProduct } from "@/types";

export const originals: Artwork[] = [
  {
    id: "op-001",
    title: "Golden Ganesh",
    size: "24 x 30 in",
    medium: "Acrylic on canvas",
    price: 42000,
    availability: "Available",
    image: "/artworks/golden-ganesh.svg",
    accent: "gold"
  },
  {
    id: "op-002",
    title: "Monsoon Memory",
    size: "30 x 40 in",
    medium: "Oil and acrylic",
    price: 58000,
    availability: "Reserved",
    image: "/artworks/monsoon-memory.svg",
    accent: "teal"
  },
  {
    id: "op-003",
    title: "Devotion in Red",
    size: "18 x 24 in",
    medium: "Mixed media",
    price: 31000,
    availability: "Available",
    image: "/artworks/devotion-red.svg",
    accent: "clay"
  }
];

export const prints: PrintProduct[] = [
  {
    id: "pp-001",
    slug: "golden-ganesh-canvas-print",
    title: "Golden Ganesh Canvas Print",
    category: "Canvas Prints",
    description: "Museum-grade canvas print with warm gold detailing and a clean gallery wrap.",
    price: 3999,
    images: ["/artworks/golden-ganesh.svg", "/artworks/detail-gold.svg"],
    sizes: ["12 x 16 in", "18 x 24 in", "24 x 30 in"],
    frames: ["No frame", "Black floating frame", "Walnut floating frame"]
  },
  {
    id: "pp-002",
    slug: "monsoon-memory-framed-print",
    title: "Monsoon Memory Framed Print",
    category: "Framed Prints",
    description: "Premium archival print in a slim gallery frame, made for modern interiors.",
    price: 5499,
    images: ["/artworks/monsoon-memory.svg", "/artworks/detail-teal.svg"],
    sizes: ["12 x 18 in", "16 x 24 in", "20 x 30 in"],
    frames: ["Matte black", "Natural wood", "Antique gold"]
  },
  {
    id: "pp-003",
    slug: "devotion-red-poster-print",
    title: "Devotion in Red Poster Print",
    category: "Poster Prints",
    description: "A vivid poster print for collectors who want accessible, expressive artwork.",
    price: 1499,
    images: ["/artworks/devotion-red.svg", "/artworks/detail-clay.svg"],
    sizes: ["A3", "A2", "18 x 24 in"],
    frames: ["No frame", "Black frame"]
  },
  {
    id: "pp-004",
    slug: "limited-edition-gold-study",
    title: "Limited Edition Gold Study",
    category: "Limited Edition Prints",
    description: "Numbered print with artist authentication, limited to 50 editions.",
    price: 8999,
    images: ["/artworks/detail-gold.svg", "/artworks/golden-ganesh.svg"],
    sizes: ["18 x 24 in", "24 x 30 in"],
    frames: ["No frame", "Walnut floating frame", "Antique gold"]
  }
];

export const formatPrice = (price: number) =>
  new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(price);
