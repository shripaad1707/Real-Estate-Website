export interface ResidenceSlide {
  main: string;
  thumb: string;
  label: string;
  area: number;
  areaText: string;
}

export interface Residence {
  id: number;
  title: string;
  description: string;
  shortDescription: string;
  image: string;
  slides: ResidenceSlide[];
}

export interface Belief {
  id: number;
  title: string;
  description: string;
}

export interface Amenity {
  id: number;
  title: string;
  description: string;
  bigImage: string;
  smallImage: string;
}

export interface FaqItem {
  id: number;
  question: string;
  answer: string;
}
