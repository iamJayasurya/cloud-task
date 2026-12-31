"use client";

import PickADrop, { type DropItem } from "@/components/Home/PickADrop";

const DROPS: DropItem[] = [
  {
    id: "forest-fleece",
    name: ["FOREST", "FLEECE"],
    fabric: "420 GSM Heavy Cotton",
    price: 1699,
    bgColor: "#1b4332",
    imageUrl: "/images/pick1.png",
    description: "Heavyweight brushed fleece hoodie with drop shoulders and double-lined hood.",
  },
  {
    id: "ringer-core",
    name: ["RINGER", "CORE"],
    fabric: "220 GSM Supima Jersey",
    price: 699,
    bgColor: "rgb(30, 46, 79)",
    imageUrl: "/images/pick2.png",
    description: "Breathable everyday ringer tee cut from long-staple Supima cotton.",
  },
  {
    id: "twill-shirt",
    name: ["TWILL", "SHIRT"],
    fabric: "300 GSM Washed Twill",
    price: 1499,
    bgColor: "#3a322e",
    imageUrl: "/images/pick3.png",
    description: "Structured overshirt with twin chest pockets and a garment-washed matte finish.",
  },
  {
    id: "coast-polo",
    name: ["COAST", "POLO"],
    fabric: "Mercerised Knit Pique",
    price: 1199,
    bgColor: "#6d1d2b",
    imageUrl: "/images/pick4.png",
    description: "Color-blocked knit polo spun from soft mercerised cotton pique.",
  },
];

export default function PickADropComponents() {
  return (
    <PickADrop
      drops={DROPS}
      onAddToBag={(item, size) => console.log("Added", item.id, size)}
      onToggleWishlist={(id, saved) => console.log("Wishlist", id, saved)}
    />
  );
}