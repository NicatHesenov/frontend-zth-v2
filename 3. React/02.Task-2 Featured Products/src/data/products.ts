import iphone from "../assets/iphone.jpg";
import mouse from "../assets/mouse.jpg";
import playstation from "../assets/playstation.jpg";

export interface Product {
  id: number;
  name: string;
  price: number;
  discountPrice: number | null;
  isStock: boolean;
  imageUrl: string;
}

export const products: Product[] = [
  {
    id: 1,
    name: "iPhone 15 Pro",
    price: 2500,
    discountPrice: 2400, // Endirim var
    isStock: true,
    imageUrl: iphone,
  },
  {
    id: 2,
    name: "PlayStation 5",
    price: 1200,
    discountPrice: null, // Endirim yoxdur
    isStock: false, // Bitib
    imageUrl: playstation,
  },
  {
    id: 3,
    name: "Logitech Mouse",
    price: 100,
    discountPrice: 80,
    isStock: true,
    imageUrl: mouse,
  },
];
