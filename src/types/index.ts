export interface Review {
  id: string;
  userName: string;
  rating: number;
  comment: string;
  date: string;
}

export interface Product {
  id: string;
  name: string;
  price: number;
  rating: number;
  image: string;
  category: string;
  description: string;
  soldCount?: number;
  location?: string;
  reviews?: Review[];
}

export interface CartItem extends Product {
  quantity: number;
}

export interface Banner {
  id: string;
  image: string;
  title: string;
}
