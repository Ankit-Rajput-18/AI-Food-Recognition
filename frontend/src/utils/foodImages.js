/**
 * Get appropriate food image based on dish name
 * PRIORITY-BASED MATCHING - Most specific first
 */
export const getFoodImage = (dishName, category = '') => {
  if (!dishName) {
    return 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600';
  }
  
  const name = dishName.toLowerCase().trim();
  
  // Priority 1: Protein-based dishes (most specific)
  if (name.includes('paneer')) {
    return 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=600';
  }
  if (name.includes('chicken')) {
    return 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=600';
  }
  if (name.includes('mutton') || name.includes('lamb')) {
    return 'https://images.unsplash.com/photo-1603496987351-f84a3ba5ec85?w=600';
  }
  if (name.includes('fish')) {
    return 'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?w=600';
  }
  if (name.includes('prawn') || name.includes('shrimp')) {
    return 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=600';
  }
  if (name.includes('egg')) {
    return 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=600';
  }
  
  // Priority 2: Rice dishes
  if (name.includes('biryani')) {
    return 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=600';
  }
  if (name.includes('pulao') || name.includes('pilaf')) {
    return 'https://images.unsplash.com/photo-1596560548464-f010549b84d7?w=600';
  }
  if (name.includes('fried rice')) {
    return 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=600';
  }
  if (name.includes('jeera rice')) {
    return 'https://images.unsplash.com/photo-1596560548464-f010549b84d7?w=600';
  }
  
  // Priority 3: South Indian
  if (name.includes('dosa')) {
    return 'https://images.unsplash.com/photo-1630383249896-424e482df921?w=600';
  }
  if (name.includes('idli')) {
    return 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=600';
  }
  if (name.includes('vada')) {
    return 'https://images.unsplash.com/photo-1626776876729-bab4eda331b4?w=600';
  }
  if (name.includes('uttapam')) {
    return 'https://images.unsplash.com/photo-1567337710282-00832b415979?w=600';
  }
  if (name.includes('pongal')) {
    return 'https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=600';
  }
  
  // Priority 4: Italian
  if (name.includes('pizza')) {
    return 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=600';
  }
  if (name.includes('pasta') || name.includes('penne') || name.includes('spaghetti') || name.includes('macaroni')) {
    return 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=600';
  }
  if (name.includes('lasagna')) {
    return 'https://images.unsplash.com/photo-1574894709920-11b28e7367e3?w=600';
  }
  
  // Priority 5: Chinese/Noodles
  if (name.includes('noodle') || name.includes('chow mein') || name.includes('hakka') || name.includes('maggi')) {
    return 'https://images.unsplash.com/photo-1612929633738-8fe44f7ec841?w=600';
  }
  if (name.includes('manchurian')) {
    return 'https://images.unsplash.com/photo-1626074353765-517a681e40be?w=600';
  }
  
  // Priority 6: Bread
  if (name.includes('naan') || name.includes('roti') || name.includes('paratha')) {
    return 'https://images.unsplash.com/photo-1600326034296-61615838c5f6?w=600';
  }
  
  // Priority 7: Snacks
  if (name.includes('samosa')) {
    return 'https://images.unsplash.com/photo-1601050690117-d6c5f1b0e1ed?w=600';
  }
  if (name.includes('pakora')) {
    return 'https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=600';
  }
  if (name.includes('vada pav')) {
    return 'https://images.unsplash.com/photo-1626776876729-bab4eda331b4?w=600';
  }
  if (name.includes('pav bhaji')) {
    return 'https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=600';
  }
  
  // Priority 8: Dal
  if (name.includes('dal') || name.includes('lentil')) {
    return 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=600';
  }
  
  // Priority 9: Desserts
  if (name.includes('halwa')) {
    return 'https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=600';
  }
  if (name.includes('kheer')) {
    return 'https://images.unsplash.com/photo-1589301773859-cb58f29e39a6?w=600';
  }
  if (name.includes('gulab jamun')) {
    return 'https://images.unsplash.com/photo-1601638399423-d04c2d832a97?w=600';
  }
  if (name.includes('barfi') || name.includes('ladoo')) {
    return 'https://images.unsplash.com/photo-1606491956391-bf4710d9d6d1?w=600';
  }
  
  // Priority 10: Vegetables
  if (name.includes('mushroom')) {
    return 'https://images.unsplash.com/photo-1585937421612-70e008a09a50?w=600';
  }
  if (name.includes('potato') || name.includes('aloo')) {
    return 'https://images.unsplash.com/photo-1585937421612-70e008a09a50?w=600';
  }
  if (name.includes('spinach') || name.includes('palak')) {
    return 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=600';
  }
  
  // Default fallback
  return 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600';
};

export default getFoodImage;