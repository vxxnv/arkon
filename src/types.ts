export interface Work {
  id: string;
  title: string;
  location: string;
  vkLink?: string;
  yandexLink?: string;
  description: string;
  price: number;
  imageUrl: string;
  createdAt?: any;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  price?: number;
  icon?: string;
}

export interface Review {
  id: string;
  name: string;
  text: string;
  rating?: number;
  createdAt?: any;
}

export interface Feedback {
  id: string;
  firstName: string;
  lastName: string;
  phone: string;
  email?: string;
  comment?: string;
  consent: boolean;
  createdAt?: any;
}

export interface UserProfile {
  uid: string;
  email: string;
  role: 'admin' | 'user';
  displayName?: string;
}

export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  unit: 'шт' | 'кг' | 'т' | 'м2' | 'м3';
  amount: number;
  imageUrl: string;
  description?: string;
  createdAt?: any;
}
