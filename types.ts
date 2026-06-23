export type Availability = "Available" | "Reserved" | "Sold";

export type Artwork = {
  id: string;
  title: string;
  size: string;
  medium: string;
  price: number;
  availability: Availability;
  image: string;
  accent: string;
};

export type PrintProduct = {
  id: string;
  slug: string;
  title: string;
  category: "Canvas Prints" | "Framed Prints" | "Poster Prints" | "Limited Edition Prints";
  description: string;
  price: number;
  images: string[];
  sizes: string[];
  frames: string[];
};

export type CartItem = {
  productId: string;
  title: string;
  price: number;
  image: string;
  size: string;
  frame: string;
  quantity: number;
};
