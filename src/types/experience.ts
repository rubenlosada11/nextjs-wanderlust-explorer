export type Category = "Adventure" | "Culture" | "Food" | "Wellness" | "Nature";

export interface Review {
  id: string;
  author: string;
  rating: number;
  date: string;
  comment: string;
}

export interface Experience {
  id: string;
  title: string;
  description: string;
  category: Category;
  destination: string;
  price: number;
  rating: number;
  imageUrl: string;
  duration: string;
  reviewSnippet: string;
  imageCaption: string;
  reviews: Review[];
}

export interface Coordinates {
  lat: number;
  lng: number;
}
