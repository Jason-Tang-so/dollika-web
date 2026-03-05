export type CatStatus = "Breeding" | "Future" | "Retired";

export type Cat = {
  slug: string;
  name: string;
  colour: string;
  sex: "Male" | "Female";
  status: CatStatus;
  shortDescription: string;
  temperament: string;
  highlights: string[];
  heroImage: string;
  gallery: string[];
};

