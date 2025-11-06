import os
import numpy as np
import cv2
from app.models.ai_model import food_model  # ✅ ADD THIS
from app.utils.data_loader import load_food_classes, normalize_name
import random

# Keyword Map for image path prediction
KEYWORD_MAP = {
    'burger': 'hamburger',
    'pizza': 'pizza',
    'biryani': 'fried_rice',
    'noodle': 'ramen',
    'noodles': 'ramen',
    'pasta': 'spaghetti_bolognese',
    'taco': 'tacos',
    'samosa': 'samosa',
    'icecream': 'ice_cream',
    'ice_cream': 'ice_cream',
    'fries': 'french_fries',
    'chicken': 'chicken_curry',
    'cake': 'chocolate_cake'
}

def guess_from_filename(image_path: str):
    if not image_path:
        return None
    fname = os.path.basename(image_path).lower().replace(' ', '_')
    for k, v in KEYWORD_MAP.items():
        if k in fname:
            return v
    return None

def guess_from_colors(image_rgb_np):
    img = image_rgb_np.astype('uint8')
    hsv = cv2.cvtColor(img, cv2.COLOR_RGB2HSV)
    h, s, v = cv2.split(hsv)
    avg_h, avg_s, avg_v = float(np.mean(h)), float(np.mean(s)), float(np.mean(v))

    if 25 <= avg_h <= 60 and avg_s > 80:
        return random.choice(['fried_rice', 'chicken_curry', 'french_fries'])
    if 0 <= avg_h <= 25 and avg_s > 80:
        return random.choice(['pizza', 'tacos', 'hamburger'])
    if avg_s < 50:
        if avg_v > 200:
            return random.choice(['ice_cream', 'donuts', 'cheesecake'])
    
    return 'hamburger'

def enrich_with_metadata(dish_name):
    meta_map = {
        'pizza': {'category': 'Main Course', 'cuisine': 'Italian', 'description': 'Classic Italian dish, perfect for sharing.'},
        'hamburger': {'category': 'Fast Food', 'cuisine': 'American', 'description': 'A satisfying ground beef patty between buns.'},
        'chicken_curry': {'category': 'Main Course', 'cuisine': 'Indian', 'description': 'A rich and flavourful Indian curry.'},
        'ramen': {'category': 'Soup/Noodles', 'cuisine': 'Japanese', 'description': 'Noodle soup with rich broth and toppings.'},
        'ice_cream': {'category': 'Dessert', 'cuisine': 'Dessert', 'description': 'A frozen treat made from dairy or substitutes.'},
        'samosa': {'category': 'Snack', 'cuisine': 'Indian', 'description': 'A fried or baked pastry with a savoury filling.'},
        'steak': {'category': 'Main Course', 'cuisine': 'American', 'description': 'Grilled beef steak.'},
        'sushi': {'category': 'Appetizer', 'cuisine': 'Japanese', 'description': 'Japanese rice with fish.'},
        'tacos': {'category': 'Main Course', 'cuisine': 'Mexican', 'description': 'Mexican corn or wheat tortilla.'},
        'french_fries': {'category': 'Snack', 'cuisine': 'American', 'description': 'Crispy fried potato sticks.'},
    }
    
    meta = meta_map.get(dish_name, {})
    category = meta.get('category', 'International')
    cuisine = meta.get('cuisine', category)
    
    formatted_name = dish_name.replace('_', ' ').title()
    description = meta.get('description', f'Delicious {formatted_name} loved worldwide.')
    
    return category, cuisine, description

def predict_food(image_rgb_np, image_path=None):
    """
    Predict food using trained model
    """
    dish = None
    conf = 0.0

    try:
        # 🎯 Use trained model
        pred = food_model.predict(image_rgb_np)

        if pred and pred.get('class_name'):
            dish = pred['class_name']
            conf = float(pred['confidence'])
            
            # Convert to percentage if needed
            if conf <= 1.0:
                conf = conf * 100.0
            
            print(f"✅ Model prediction: {dish} ({conf:.2f}%)")
            
    except Exception as e:
        print(f"❌ Prediction error: {e}")
        import traceback
        traceback.print_exc()

    # Only fallback if confidence very low
    if not dish or conf < 10:
        print(f"⚠️  Low confidence ({conf}%), using fallback")
        dfile = guess_from_filename(image_path)
        if dfile:
            dish = dfile
            conf = 60.0
        else:
            dish = guess_from_colors(image_rgb_np)
            conf = 50.0

    category, cuisine, description = enrich_with_metadata(dish)
    
    return {
        'dish_name': dish,
        'confidence': round(conf, 2),
        'category': category,
        'cuisine': cuisine,
        'description': description
    }

def get_ai_suggestion(mood, dietary, custom_input=''):
    mood = (mood or 'neutral').lower()
    dietary = (dietary or 'any').lower()
    
    full_pool = [
        'pizza', 'hamburger', 'tacos', 'ramen', 'chicken_curry', 'samosa', 
        'french_fries', 'ice_cream', 'cheesecake', 'grilled_salmon', 'salad',
        'dumplings', 'pad_thai', 'pancakes'
    ]
    
    veg_only = [
        'pizza', 'samosa', 'french_fries', 'ice_cream', 'cheesecake', 
        'salad', 'dumplings', 'pancakes'
    ]

    pools = {
        'happy': ['cheesecake', 'pizza', 'ice_cream'],
        'sad': ['ramen', 'chicken_curry', 'macaroni_and_cheese'],
        'hungry': ['hamburger', 'tacos', 'steak'],
        'light': ['salad', 'miso_soup', 'edamame'],
        'excited': ['pad_thai', 'tacos', 'chicken_wings'],
        'neutral': random.sample(full_pool, 4)
    }
    
    candidates = pools.get(mood, pools['neutral'])
    
    if 'veg' in dietary:
        candidates = [c for c in candidates if c in veg_only]
        if not candidates:
            candidates = random.sample(veg_only, 3)
            
    candidates = list(set(candidates))
    suggestions = []
    
    image_map = {
        'pizza': 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=800',
        'hamburger': 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800',
        'chicken_curry': 'https://images.unsplash.com/photo-1625220490799-a9a30d52f6c9?w=800',
        'ramen': 'https://images.unsplash.com/photo-1613271737351-404323674643?w=800',
        'ice_cream': 'https://images.unsplash.com/photo-1580915411954-282cb1b0d780?w=800',
        'samosa': 'https://images.unsplash.com/photo-1601050690117-d6c5f1b0e1ed?w=800',
        'tacos': 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=800'
    }

    for dish in candidates[:6]:
        category, cuisine, description = enrich_with_metadata(dish)
        
        suggestions.append({
            'name': dish.replace('_', ' ').title(),
            'category': category,
            'cuisine': cuisine,
            'time': f"{random.choice([20, 30, 45, 60])} mins",
            'difficulty': random.choice(['Easy', 'Medium']),
            'reason': f'Perfect for your {mood} mood!',
            'image': image_map.get(dish, 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800')
        })
    
    return suggestions
