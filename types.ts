export type Role = 'CUSTOMER' | 'MESS' | 'DELIVERY' | 'ADMIN' | 'NONE';

export interface User {
  name: string;
  id: string;
  role: Role;
  phone?: string;
  location?: string;
  subscription?: {
    planId: string;
    type: 'ONE' | 'FULL';
    daysLeft: number;
    mealPreference?: 'LUNCH' | 'DINNER'; // For One Meal plan
  };
}

export interface MealPlan {
  id: string;
  name: string;
  priceFull: number;
  priceOne: number;
  description: string;
  color: string;
}

export interface MessStats {
  id: string;
  name: string;
  todayMeals: number;
  monthMeals: number;
  ratePerMeal: number;
  payout: number;
}

export interface DeliveryBoy {
  name: string;
  status: 'Active' | 'Inactive';
  currentOrders: number;
}

export interface ChatMessage {
  sender: 'user' | 'system' | 'delivery';
  text: string;
  timestamp: number;
}