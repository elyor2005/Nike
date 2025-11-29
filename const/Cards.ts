import { StaticImageData } from "next/image";
import img1 from "@/public/product-img.png";
import img2 from "@/public/product-img (1).png";
import img3 from "@/public/product-img (2).png";

export interface CardType {
  id: number;
  img: StaticImageData;
  name: string;
  type: string;
  number_of_colour: string;
  price: string;
}
export const Cards: CardType[] = [
  {
    id: 1,
    img: img1,
    name: "Nike Force 1 Mid '07",
    type: "Men's Shoes",
    number_of_colour: "6 Colour",
    price: "98.30",
  },
  {
    id: 2,
    img: img2,
    name: "Nike Court Vision Low Next Nature",
    type: "Men's Shoes",
    number_of_colour: "4 Colour",
    price: "98.30",
  },
  {
    id: 3,
    img: img3,
    name: "Nike Dunk Low Retro",
    type: "Men's Shoes",
    number_of_colour: "6 Colour",
    price: "98.30",
  },
];
