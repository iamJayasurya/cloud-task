import { FitInMotion, type ReelItem } from "@/components/Home/FitinMotion";

const DEMO_REELS: ReelItem[] = [
  {
    id: "reel-01",
    label: "Reel 01",
    duration: "0:24",
    category: "420 GSM FLEECE",
    title: "Inside the Forest Hoodie",
    location: "Bengaluru Studio",
    thumbnailUrl: "/images/reel-01.jpg",
  },
  {
    id: "reel-02",
    label: "Reel 02",
    duration: "0:19",
    category: "220 GSM SUPIMA",
    title: "Everyday White Ringer Cut",
    location: "Indiranagar Rooftop",
    thumbnailUrl: "/images/reel-02.jpg",
  },
  {
    id: "reel-05",
    label: "Reel 05",
    duration: "0:22",
    category: "STRUCTURED OVERSHIRT",
    title: "The Party Edit Silhouette",
    location: "Kala Ghoda Loft",
    thumbnailUrl: "/images/reel-05.jpg",
  },
  {
    id: "reel-04",
    label: "Reel 04",
    duration: "0:27",
    category: "MERCERISED KNIT",
    title: "Golden Hour Coastal Polo",
    location: "Promenade, Chennai",
    thumbnailUrl: "/images/reel-04.jpg",
  },
  {
    id: "reel-03",
    label: "Reel 03",
    duration: "0:29",
    category: "340 GSM BRUSHED TWILL",
    title: "Winter Layers in Motion",
    location: "Concrete Courtyard, Mumbai",
    thumbnailUrl: "/images/reel-03.jpg",
    accentProgress: 26,
  },
];

export default function FitinComponents() {
  return <FitInMotion heading="Fit, in motion." reels={DEMO_REELS} initialIndex={2} />;
}
