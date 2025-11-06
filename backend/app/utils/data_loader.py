import os, json, re
from functools import lru_cache
from app.config import Config
from app.utils.extended_recipes import generate_extended_recipes

def _read_json(path):
    if not os.path.exists(path):
        return None
    try:
        with open(path, 'r', encoding='utf-8') as f:
            return json.load(f)
    except Exception as e:
        print(f"⚠️  Error reading {path}: {e}")
        return None

def normalize_name(name: str) -> str:
    s = (name or '').strip().lower()
    s = re.sub(r'[^a-z0-9\s-]+', '', s)
    s = re.sub(r'\s+', ' ', s)
    return s

@lru_cache(maxsize=1)
def load_food_classes():
    data = _read_json(Config.FILE_FOOD_CLASSES)
    if isinstance(data, dict):
        classes = data.get('classes', [])
    else:
        classes = data or []
    by_name = {normalize_name(c.get('name', '')): c for c in classes}
    by_id = {c.get('id'): c for c in classes if 'id' in c}
    return classes, by_name, by_id

@lru_cache(maxsize=1)
def load_ingredients_master():
    data = _read_json(Config.FILE_INGREDIENTS)
    if isinstance(data, dict):
        ings = data.get('ingredients', [])
    else:
        ings = data or []
    by_name = {normalize_name(i.get('name', '')): i for i in ings}
    return ings, by_name

@lru_cache(maxsize=1)
def load_recipes():
    """Load recipes from JSON + generate extended recipes"""
    recipes = []
    
    # 1. Load from recipes.json (original 20 recipes)
    data = _read_json(Config.FILE_RECIPES)
    if data:
        if isinstance(data, dict):
            recipes = data.get('recipes', [])
        else:
            recipes = data or []
    
    print(f"✅ Loaded {len(recipes)} recipes from recipes.json")
    
    # 2. Generate extended recipes (1000+ variations)
    extended = generate_extended_recipes(count=1000)
    print(f"✅ Generated {len(extended)} extended recipes")
    
    # 3. Combine both (avoid duplicates)
    existing_names = {normalize_name(r.get('name', '')) for r in recipes}
    for ext in extended:
        if normalize_name(ext.get('name', '')) not in existing_names:
            recipes.append(ext)
    
    print(f"✅ Total recipes available: {len(recipes)}")
    
    # Build lookup
    by_name = {normalize_name(r.get('name', '')): r for r in recipes}
    
    return recipes, by_name

def search_recipes(query: str, limit=100):
    """Search recipes by name, cuisine, or category"""
    recipes, _ = load_recipes()
    
    if not query:
        return recipes[:limit]
    
    q = normalize_name(query)
    results = []
    
    for r in recipes:
        name = normalize_name(r.get('name', ''))
        category = normalize_name(r.get('category', ''))
        cuisine = normalize_name(r.get('cuisine', ''))
        
        if q in name or q in category or q in cuisine:
            results.append(r)
    
    return results[:limit]