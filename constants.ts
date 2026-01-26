import { MealPlan, MessStats, DeliveryBoy, User } from './types';

export const APP_NAME = "VaProN";
export const TAGLINE = "Planned meals, Zero Waste";

export const MEAL_PLANS: MealPlan[] = [
  { id: 'basic', name: 'Essential Plan', priceFull: 2200, priceOne: 1100, description: 'Home-style roti, dal, rice, seasonal veg.', color: 'from-blue-500 to-cyan-400' },
  { id: 'standard', name: 'Standard Plan', priceFull: 2500, priceOne: 1250, description: 'Includes paneer twice a week, sweet dish.', color: 'from-purple-500 to-pink-400' },
  { id: 'premium', name: 'Premium Feast', priceFull: 3000, priceOne: 1500, description: 'Special meals daily, salad, raita, sweet.', color: 'from-amber-500 to-orange-400' },
];

export interface ExtendedMessStats extends MessStats {
  rating: number;
  revenueHistory: { month: string; revenue: number }[];
}

export const MOCK_MESS_STATS: ExtendedMessStats[] = [
  { 
    id: 'E-31', 
    name: 'Annapurna Mess', 
    todayMeals: 45, 
    monthMeals: 1200, 
    ratePerMeal: 35, 
    payout: 42000,
    rating: 4.5,
    revenueHistory: [
      { month: 'Jan', revenue: 38000 },
      { month: 'Feb', revenue: 40500 },
      { month: 'Mar', revenue: 42000 }
    ]
  },
  { 
    id: 'L-12', 
    name: 'Leaf Mess', 
    todayMeals: 62, 
    monthMeals: 1850, 
    ratePerMeal: 40, 
    payout: 74000,
    rating: 4.8,
    revenueHistory: [
      { month: 'Jan', revenue: 68000 },
      { month: 'Feb', revenue: 71000 },
      { month: 'Mar', revenue: 74000 }
    ]
  },
  { 
    id: 'P-05', 
    name: 'Prince Mess', 
    todayMeals: 30, 
    monthMeals: 800, 
    ratePerMeal: 50, 
    payout: 40000,
    rating: 4.2,
    revenueHistory: [
      { month: 'Jan', revenue: 35000 },
      { month: 'Feb', revenue: 32000 },
      { month: 'Mar', revenue: 40000 }
    ]
  },
];

export const DELIVERY_BOYS: DeliveryBoy[] = [
  { name: 'Sourabh Sahu', status: 'Active', currentOrders: 12 },
  { name: 'Rahul Dew', status: 'Inactive', currentOrders: 0 },
  { name: 'Shivam Shrivastava', status: 'Active', currentOrders: 8 },
];

// This list is used for the Delivery Dashboard view
export const DELIVERY_CUSTOMERS = [
  { name: 'Vikalp Bordekar', location: 'E-30', plan: 'Standard', meal: 'Lunch' },
  { name: 'Praveen Jha', location: 'Block A', plan: 'Premium', meal: 'Lunch' },
  { name: 'Ishan Patel', location: 'Hostel 4', plan: 'Basic', meal: 'Lunch' },
  { name: 'Prathamesh Dandekar', location: 'Main Gate', plan: 'Standard', meal: 'Lunch' },
  { name: 'Shashank Singh', location: 'E-31', plan: 'Basic', meal: 'Lunch' },
];

// Predefined Credentials - Synchronized with Delivery Data
export const PREDEFINED_USERS: { 
  CUSTOMER: User[], 
  MESS: User, 
  DELIVERY: User, 
  ADMIN: User 
} = {
  CUSTOMER: [
    { 
      id: 'kirti', 
      name: 'Praveen Jha', 
      role: 'CUSTOMER', 
      location: 'Block A',
      phone: '9876543210',
      subscription: { planId: 'premium', type: 'FULL', daysLeft: 24 } 
    },
    { 
      id: 'santiago', 
      name: 'Vikalp Bordekar', 
      role: 'CUSTOMER', 
      location: 'E-30',
      phone: '9876543211',
      subscription: { planId: 'standard', type: 'ONE', mealPreference: 'LUNCH', daysLeft: 12 } 
    },
    { 
      id: 'ishan', 
      name: 'Ishan Patel', 
      role: 'CUSTOMER', 
      location: 'Hostel 4',
      phone: '9876543212',
      subscription: { planId: 'basic', type: 'FULL', daysLeft: 18 } 
    },
    { 
      id: 'pratham', 
      name: 'Prathamesh Dandekar', 
      role: 'CUSTOMER', 
      location: 'Main Gate',
      phone: '9876543213',
      subscription: { planId: 'standard', type: 'ONE', mealPreference: 'DINNER', daysLeft: 5 } 
    },
    { 
      id: 'shashank', 
      name: 'Shashank Singh', 
      role: 'CUSTOMER', 
      location: 'E-31',
      phone: '9876543214',
      subscription: { planId: 'basic', type: 'FULL', daysLeft: 28 } 
    }
  ],
  MESS: { id: 'E-31', name: 'Annapurna Mess', role: 'MESS' },
  DELIVERY: { id: 'KS', name: 'Shivam Shrivastava', role: 'DELIVERY' },
  ADMIN: { id: 'VPNIKHIL180327', name: 'Nikhil Singh', role: 'ADMIN' }
};