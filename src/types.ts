export interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  longDescription: string;
  category: 'Lawn' | 'Kurti' | 'Formal' | 'Casual';
  images: string[];
  sizes: string[];
  colors: string[];
  fabric: string;
}

export interface Review {
  id: string;
  userName: string;
  rating: number;
  comment: string;
  date: string;
}
