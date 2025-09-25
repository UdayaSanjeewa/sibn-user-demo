export interface Pack {
  id: number;
  size: number;
  price: number;
}

export interface Product {
  id: number;
  name: string;
  description: string;
  image: string[] | string;
  sold: number;
  ingredients: string;
  medicalValues: string;
  rating: number;
  category: string;
  packs: Pack[];
}
