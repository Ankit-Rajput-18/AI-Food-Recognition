export const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

export const FOOD_CATEGORIES = [
  'Indian',
  'Chinese',
  'Italian',
  'Mexican',
  'Fast Food',
  'Desserts',
  'Beverages',
  'Healthy'
];

export const MOODS = [
  { value: 'happy', label: 'Happy ���' },
  { value: 'sad', label: 'Sad ���' },
  { value: 'hungry', label: 'Very Hungry ���' },
  { value: 'light', label: 'Light Meal ���' },
  { value: 'spicy', label: 'Spicy ���️' },
  { value: 'sweet', label: 'Sweet Tooth ���' }
];

export const DIETARY_PREFERENCES = [
  'Vegetarian',
  'Non-Vegetarian',
  'Vegan',
  'Gluten-Free',
  'Keto',
  'Low-Carb'
];

export const POPULAR_DISHES = [
  {
    id: 1,
    name: 'Butter Paneer',
    image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=500',
    category: 'Indian',
    rating: 4.8
  },
  {
    id: 2,
    name: 'Pizza Margherita',
    image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=500',
    category: 'Italian',
    rating: 4.7
  },
  {
    id: 3,
    name: 'Chicken Biryani',
    image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=500',
    category: 'Indian',
    rating: 4.9
  },
  {
    id: 4,
    name: 'Hakka Noodles',
    image: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?w=500',
    category: 'Chinese',
    rating: 4.6
  },
  {
    id: 5,
    name: 'Gulab Jamun',
    image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=500',
    category: 'Desserts',
    rating: 4.9
  },
  {
    id: 6,
    name: 'Burger',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500',
    category: 'Fast Food',
    rating: 4.5
  }
];

export const FEATURES = [
  {
    icon: '',
    title: 'Food Recognition',
    description: 'Upload a photo and our AI will identify the dish instantly'
  },
  {
    icon: '✨',
    title: 'AI Suggestions',
    description: 'Get personalized food recommendations based on your mood and preferences'
  },
  {
    icon: '',
    title: 'Cook With Me',
    description: 'Step-by-step cooking instructions with ingredient lists'
  },
  {
    icon: '',
    title: 'Nutritional Info',
    description: 'Detailed nutritional information for every dish'
  }
];
