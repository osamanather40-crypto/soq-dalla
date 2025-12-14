export enum Category {
  Fruits = 'فواكه وخضروات',
  Dairy = 'ألبان وأجبان',
  Bakery = 'مخابز',
  Beverages = 'مشروبات',
  Pantry = 'المونة',
  Meat = 'لحوم',
  Snacks = 'تسالي وحلويات',
  Cleaning = 'منظفات',
  Personal = 'عناية شخصية'
}

export interface Product {
  id: number;
  name: string;
  price: number;
  category: Category;
  image: string;
  description: string;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}