import random

# Base recipe templates
NORTH_INDIAN_CURRIES = [
    "Butter {}", "Kadai {}", "Shahi {}", "Malai {}", "Tikka Masala {}",
    "Korma {}", "Makhani {}", "Jalfrezi {}", "Vindaloo {}", "Bhuna {}"
]

SOUTH_INDIAN_DISHES = [
    "Masala {}", "Rava {}", "Onion {}", "Mysore {}", "Set {}",
    "Ghee {}", "Podi {}", "Chettinad {}", "Andhra {}", "Kerala {}"
]

ITALIAN_DISHES = [
    "Margherita {}", "Pepperoni {}", "Veggie {}", "BBQ {}", "Hawaiian {}",
    "Alfredo {}", "Pesto {}", "Arrabiata {}", "Carbonara {}", "Marinara {}"
]

CHINESE_DISHES = [
    "Szechuan {}", "Manchurian {}", "Chilli {}", "Garlic {}", "Ginger {}",
    "Sweet & Sour {}", "Kung Pao {}", "Hot & Sour {}", "Spring {}", "Fried {}"
]

BASE_ITEMS = {
    'veg': ['Paneer', 'Mushroom', 'Mix Veg', 'Potato', 'Cauliflower', 'Spinach', 
            'Corn', 'Capsicum', 'Broccoli', 'Tofu', 'Soya', 'Eggplant'],
    'non-veg': ['Chicken', 'Mutton', 'Fish', 'Prawn', 'Egg', 'Lamb', 'Turkey'],
    'rice': ['Biryani', 'Pulao', 'Fried Rice', 'Jeera Rice', 'Khichdi'],
    'bread': ['Naan', 'Roti', 'Paratha', 'Kulcha', 'Puri', 'Bhatura'],
    'south': ['Dosa', 'Idli', 'Vada', 'Uttapam', 'Appam', 'Pongal'],
    'pasta': ['Penne', 'Spaghetti', 'Fusilli', 'Macaroni', 'Lasagna'],
    'pizza': ['Pizza', 'Calzone', 'Flatbread'],
    'noodles': ['Noodles', 'Chow Mein', 'Lo Mein', 'Ramen', 'Maggi'],
    'snacks': ['Samosa', 'Pakora', 'Tikki', 'Cutlet', 'Roll', 'Wrap'],
    'desserts': ['Halwa', 'Kheer', 'Barfi', 'Ladoo', 'Cake', 'Pudding']
}

DIFFICULTIES = ['Easy', 'Medium', 'Hard']

def get_image_url(name):
    """Get appropriate image based on dish name - FIXED VERSION"""
    name_lower = name.lower()
    
    # Priority 1: Direct keyword matching (most specific first)
    if 'paneer' in name_lower:
        return 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=600'
    elif 'chicken' in name_lower:
        return 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=600'
    elif 'mutton' in name_lower or 'lamb' in name_lower:
        return 'https://images.unsplash.com/photo-1603496987351-f84a3ba5ec85?w=600'
    elif 'fish' in name_lower:
        return 'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?w=600'
    elif 'prawn' in name_lower or 'shrimp' in name_lower:
        return 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=600'
    elif 'egg' in name_lower:
        return 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=600'
    
    # Priority 2: Specific dishes
    elif 'biryani' in name_lower:
        return 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=600'
    elif 'pulao' in name_lower or 'pilaf' in name_lower:
        return 'https://images.unsplash.com/photo-1596560548464-f010549b84d7?w=600'
    elif 'fried rice' in name_lower:
        return 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=600'
    elif 'jeera rice' in name_lower:
        return 'https://images.unsplash.com/photo-1596560548464-f010549b84d7?w=600'
    
    # Priority 3: South Indian
    elif 'dosa' in name_lower:
        return 'https://images.unsplash.com/photo-1630383249896-424e482df921?w=600'
    elif 'idli' in name_lower:
        return 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=600'
    elif 'vada' in name_lower:
        return 'https://images.unsplash.com/photo-1626776876729-bab4eda331b4?w=600'
    elif 'uttapam' in name_lower:
        return 'https://images.unsplash.com/photo-1567337710282-00832b415979?w=600'
    elif 'pongal' in name_lower:
        return 'https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=600'
    
    # Priority 4: Italian
    elif 'pizza' in name_lower:
        return 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=600'
    elif 'pasta' in name_lower or 'penne' in name_lower or 'spaghetti' in name_lower or 'macaroni' in name_lower:
        return 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=600'
    elif 'lasagna' in name_lower:
        return 'https://images.unsplash.com/photo-1574894709920-11b28e7367e3?w=600'
    
    # Priority 5: Chinese/Noodles
    elif 'noodles' in name_lower or 'chow mein' in name_lower or 'hakka' in name_lower or 'maggi' in name_lower:
        return 'https://images.unsplash.com/photo-1612929633738-8fe44f7ec841?w=600'
    elif 'manchurian' in name_lower:
        return 'https://images.unsplash.com/photo-1626074353765-517a681e40be?w=600'
    
    # Priority 6: Bread
    elif 'naan' in name_lower or 'roti' in name_lower or 'paratha' in name_lower:
        return 'https://images.unsplash.com/photo-1600326034296-61615838c5f6?w=600'
    
    # Priority 7: Snacks
    elif 'samosa' in name_lower:
        return 'https://images.unsplash.com/photo-1601050690117-d6c5f1b0e1ed?w=600'
    elif 'pakora' in name_lower:
        return 'https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=600'
    elif 'vada pav' in name_lower:
        return 'https://images.unsplash.com/photo-1626776876729-bab4eda331b4?w=600'
    elif 'pav bhaji' in name_lower:
        return 'https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=600'
    
    # Priority 8: Dal
    elif 'dal' in name_lower or 'lentil' in name_lower:
        return 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=600'
    
    # Priority 9: Desserts
    elif 'halwa' in name_lower:
        return 'https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=600'
    elif 'kheer' in name_lower:
        return 'https://images.unsplash.com/photo-1589301773859-cb58f29e39a6?w=600'
    elif 'gulab jamun' in name_lower:
        return 'https://images.unsplash.com/photo-1601638399423-d04c2d832a97?w=600'
    elif 'barfi' in name_lower or 'ladoo' in name_lower:
        return 'https://images.unsplash.com/photo-1606491956391-bf4710d9d6d1?w=600'
    
    # Priority 10: Vegetables
    elif 'mushroom' in name_lower:
        return 'https://images.unsplash.com/photo-1585937421612-70e008a09a50?w=600'
    elif 'potato' in name_lower or 'aloo' in name_lower:
        return 'https://images.unsplash.com/photo-1585937421612-70e008a09a50?w=600'
    elif 'spinach' in name_lower or 'palak' in name_lower:
        return 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=600'
    
    # Default fallback
    else:
        return 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600'

def generate_ingredients(main_item, is_veg):
    """Generate realistic ingredients list"""
    base = [
        f"{random.choice([250, 500, 750])}g {main_item}",
        "2 onions chopped",
        "3 tomatoes",
        "1 tbsp ginger-garlic paste",
        "2 tsp red chili powder",
        "1 tsp turmeric",
        "1 tsp garam masala",
        "Salt to taste",
        "2 tbsp oil"
    ]
    
    if is_veg:
        base.extend(["1 cup yogurt", "1/2 cup cream", "Fresh coriander"])
    else:
        base.extend(["1 cup yogurt", "Whole spices", "Lemon juice"])
    
    return base

def generate_steps(name):
    """Generate realistic cooking steps"""
    return [
        f"Prepare all ingredients for {name}",
        "Heat oil in a pan, add spices",
        "Add onions and cook until golden",
        "Add tomatoes and cook until soft",
        "Add main ingredient and mix well",
        "Add spices and cook for 10-15 minutes",
        "Garnish and serve hot"
    ]

def generate_extended_recipes(count=1000):
    """Generate variations of recipes programmatically"""
    recipes = []
    recipe_id = 100
    
    # North Indian variations
    for template in NORTH_INDIAN_CURRIES:
        for item in BASE_ITEMS['veg'] + BASE_ITEMS['non-veg']:
            if recipe_id > count + 100:
                break
            name = template.format(item)
            is_veg = item in BASE_ITEMS['veg']
            
            recipes.append({
                'id': recipe_id,
                'name': name,
                'category': 'Veg' if is_veg else 'Non-Veg',
                'cuisine': 'North Indian',
                'image': get_image_url(name),
                'time': f"{random.choice([30, 40, 45, 60])} mins",
                'difficulty': random.choice(DIFFICULTIES),
                'rating': round(random.uniform(4.2, 4.9), 1),
                'servings': random.choice([2, 4, 6]),
                'description': f"Delicious {name} with authentic Indian spices",
                'ingredients': generate_ingredients(item, is_veg),
                'steps': generate_steps(name)
            })
            recipe_id += 1
    
    # South Indian variations
    for template in SOUTH_INDIAN_DISHES:
        for item in BASE_ITEMS['south']:
            if recipe_id > count + 100:
                break
            name = template.format(item)
            
            recipes.append({
                'id': recipe_id,
                'name': name,
                'category': 'Veg',
                'cuisine': 'South Indian',
                'image': get_image_url(name),
                'time': f"{random.choice([20, 25, 30, 35])} mins",
                'difficulty': random.choice(['Easy', 'Medium']),
                'rating': round(random.uniform(4.3, 4.8), 1),
                'servings': random.choice([2, 4]),
                'description': f"Authentic {name} from South India",
                'ingredients': generate_ingredients(item, True),
                'steps': generate_steps(name)
            })
            recipe_id += 1
    
    # Italian variations
    for template in ITALIAN_DISHES:
        for item in BASE_ITEMS['pasta'] + BASE_ITEMS['pizza']:
            if recipe_id > count + 100:
                break
            name = template.format(item)
            
            recipes.append({
                'id': recipe_id,
                'name': name,
                'category': 'Veg',
                'cuisine': 'Italian',
                'image': get_image_url(name),
                'time': f"{random.choice([25, 30, 40])} mins",
                'difficulty': random.choice(['Easy', 'Medium']),
                'rating': round(random.uniform(4.4, 4.9), 1),
                'servings': random.choice([2, 4]),
                'description': f"Classic Italian {name}",
                'ingredients': generate_ingredients(item, True),
                'steps': generate_steps(name)
            })
            recipe_id += 1
    
    # Chinese variations
    for template in CHINESE_DISHES:
        for item in BASE_ITEMS['veg'] + BASE_ITEMS['non-veg'] + BASE_ITEMS['noodles']:
            if recipe_id > count + 100:
                break
            name = template.format(item)
            is_veg = item in BASE_ITEMS['veg'] or item in BASE_ITEMS['noodles']
            
            recipes.append({
                'id': recipe_id,
                'name': name,
                'category': 'Veg' if is_veg else 'Non-Veg',
                'cuisine': 'Chinese',
                'image': get_image_url(name),
                'time': f"{random.choice([20, 25, 30])} mins",
                'difficulty': random.choice(['Easy', 'Medium']),
                'rating': round(random.uniform(4.2, 4.7), 1),
                'servings': random.choice([2, 4]),
                'description': f"Spicy and flavorful {name}",
                'ingredients': generate_ingredients(item, is_veg),
                'steps': generate_steps(name)
            })
            recipe_id += 1
    
    # Rice dishes
    for rice_type in BASE_ITEMS['rice']:
        for protein in ['Veg', 'Chicken', 'Mutton', 'Prawn', 'Egg', 'Paneer']:
            if recipe_id > count + 100:
                break
            name = f"{protein} {rice_type}"
            is_veg = protein in ['Veg', 'Paneer']
            
            recipes.append({
                'id': recipe_id,
                'name': name,
                'category': 'Veg' if is_veg else 'Non-Veg',
                'cuisine': 'Indian',
                'image': get_image_url(name),
                'time': f"{random.choice([45, 60, 90])} mins",
                'difficulty': random.choice(['Medium', 'Hard']),
                'rating': round(random.uniform(4.5, 4.9), 1),
                'servings': random.choice([4, 6]),
                'description': f"Aromatic {name} with authentic spices",
                'ingredients': generate_ingredients(protein, is_veg),
                'steps': generate_steps(name)
            })
            recipe_id += 1
    
    # Snacks variations
    for snack in BASE_ITEMS['snacks']:
        for flavor in ['Cheese', 'Spicy', 'Tandoori', 'Masala', 'Plain']:
            if recipe_id > count + 100:
                break
            name = f"{flavor} {snack}"
            
            recipes.append({
                'id': recipe_id,
                'name': name,
                'category': 'Snacks',
                'cuisine': 'Indian',
                'image': get_image_url(name),
                'time': f"{random.choice([20, 30, 40])} mins",
                'difficulty': random.choice(['Easy', 'Medium']),
                'rating': round(random.uniform(4.3, 4.8), 1),
                'servings': random.choice([2, 4, 6]),
                'description': f"Crispy and delicious {name}",
                'ingredients': generate_ingredients(snack, True),
                'steps': generate_steps(name)
            })
            recipe_id += 1
    
    # Desserts
    for dessert in BASE_ITEMS['desserts']:
        for flavor in ['Chocolate', 'Vanilla', 'Mango', 'Rose', 'Kesar']:
            if recipe_id > count + 100:
                break
            name = f"{flavor} {dessert}"
            
            recipes.append({
                'id': recipe_id,
                'name': name,
                'category': 'Dessert',
                'cuisine': 'Indian',
                'image': get_image_url(name),
                'time': f"{random.choice([30, 45, 60])} mins",
                'difficulty': random.choice(['Easy', 'Medium', 'Hard']),
                'rating': round(random.uniform(4.4, 4.9), 1),
                'servings': random.choice([4, 6, 8]),
                'description': f"Sweet and delightful {name}",
                'ingredients': generate_ingredients(dessert, True),
                'steps': generate_steps(name)
            })
            recipe_id += 1
    
    return recipes[:count]