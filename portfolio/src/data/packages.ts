import type { PackageType } from "../types/package";

const PACKAGES: PackageType[] = [
  {
    name: "mini",
    characteristics: [
      "Up to 1 hour of shooting",
      "1 outfit / 1 location",
      "20 edited photos",
      "Online gallery",
      "Delivery within 7 days",
    ],
    price: "€150",
    clue: "For short sessions and quick results",
  },
  {
    name: "classic",
    characteristics: [
      "Up to 2 hours of shooting",
      "2 outfits / 2 locations",
      "40+ edited photos",
      "Online gallery",
      "Pre-shoot consultation",
      "Posing guidance",
      "Delivery within 10 days",
    ],
    price: "€280",
    clue: "Perfect for couples, portraits, or lifestyle",
  },
  {
    name: "story",
    characteristics: [
      "Up to 4 hours of shooting",
      "3–4 outfits and locations",
      "80+ edited photos",
      "Online gallery + backup link",
      "Custom route planning",
      "Moodboard and styling help",
      "Includes breaks and travel time",
      "Delivery within 14 days",
    ],
    price: "€450",
    clue: "For when you want to capture everything",
  },
  {
    name: "wedding",
    characteristics: [
      "Up to 8 hours of shooting",
      "All key moments covered",
      "250+ artistically edited photos",
      "Custom timeline planning",
      "Online gallery + USB drive",
      "Delivery within 21 days",
      "Extras: photo album, prints",
      "Optional second-day shoot",
    ],
    price: "€900",
    clue: "Full-day or partial wedding  coverage",
  },
];

export default PACKAGES;
