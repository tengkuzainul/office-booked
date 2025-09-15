import { officeSpaces } from "@/features/offices/data/officeSpaces.mock";
import { City } from "../types/city.types";

const cityNames = [
  "Riau",
  "Jakarta Pusat",
  "Bandung",
  "Surabaya",
  "Yogyakarta",
  "Bali",
  "Medan",
  "Semarang",
  "Makassar",
  "Palembang",
  "Balikpapan",
];

export const cities: City[] = cityNames.map((name, i) => {
  const officeCount = officeSpaces.filter(
    (space) => space.location === name
  ).length;

  return {
    id: i + 1,
    name,
    officeCount: officeCount,
    imageUrl: `/assets/images/thumbnails/thumbnails-${(i % 5) + 1}.png`,
    slug: name.toLowerCase().replace(/\s+/g, "-"),
  };
});
