export interface FoodCategory {
  id: string;
  name: string;
  image: string;
}

export interface FoodItem {
  id: string;
  categoryId: string;
  name: string;
  price: number;
  image: string;
  description?: string;
}

export interface CartItem extends FoodItem {
  quantity: number;
}
