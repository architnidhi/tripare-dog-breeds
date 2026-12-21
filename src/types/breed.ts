export interface BreedImage {
  id: string;
  url: string;
  thumbUrl: string;
  mediumUrl: string;
  largeUrl: string;
  attribution: {
    author: string;
    license: string;
    source: string;
  };
}

export interface BreedAttributes {
  name: string;
  description: string;
  life: { min: number; max: number };
  male_weight: { min: number; max: number };
  female_weight: { min: number; max: number };
  male_height: { min: number; max: number };
  female_height: { min: number; max: number };
  hypoallergenic: boolean;
  energy: number;
  barking: number;
  drooling: number;
  grooming: number;
  shedding: number;
  trainability: number;
  good_with_dogs: number;
  exercise_minutes: number;
  apartment_friendly: number;
  good_with_children: number;
  good_with_strangers: number;
  temperament: string[];
  other_names: string[];
  origin: {
    era: string;
    region: string;
    country: string;
  };
  coat: {
    length: string;
    type: string;
  };
  size: string;
}

export interface Breed {
  id: string;
  type: string;
  attributes: BreedAttributes;
  relationships: {
    group?: { data?: { id: string; type: string } };
  };
  images: BreedImage[];
  updatedAt: number;
}

export interface BreedGroup {
  id: string;
  name: string;
}
