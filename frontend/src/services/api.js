import axios from 'axios';

export const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: { 'Content-Type': 'application/json' },
});

// Food Recognition
export const recognizeFood = async (imageFile) => {
  const formData = new FormData();
  formData.append('image', imageFile);
  const { data } = await api.post('/recognize', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return data;
};

// ✅ AI Suggestion - FIXED
export const getSuggestion = async (payload) => {
  try {
    console.log('📤 Sending to backend:', payload);
    const { data } = await api.post('/suggest', payload);
    console.log('📥 Backend response:', data);
    return data;
  } catch (error) {
    console.error('❌ API Error:', error);
    throw error;
  }
};

// Recipe by name + servings
export const getRecipe = async (dishName, servings) => {
  const { data } = await api.post('/recipe', { dish_name: dishName, servings });
  return data;
};

// List recipes
export const getAllRecipes = async (params = {}) => {
  const { data } = await api.get('/recipes', { params });
  return data;
};

// Popular dishes
export const getPopularDishes = async () => {
  const { data } = await api.get('/popular');
  return data;
};

// Search
export const searchFood = async (query) => {
  const { data } = await api.get(`/search?q=${encodeURIComponent(query)}`);
  return data;
};

export default api;