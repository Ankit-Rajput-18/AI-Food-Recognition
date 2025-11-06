import re
from difflib import get_close_matches
from app.utils.data_loader import load_recipes, normalize_name

# Patterns
FRACTIONS = {'½':'0.5', '¼':'0.25', '¾':'0.75', '⅓':'0.33', '⅔':'0.67'}
TO_TASTE_WORDS = ['to taste', 'as needed', 'as required', 'optional', 'pinch', 'few', 'dash']

TRAIL_QTY = re.compile(r'(?i)\s*([0-9]+(?:\.[0-9]+)?(?:/[0-9]+)?\s*[a-zA-Z]+)\s*$')

def _normalize_fraction_text(s: str) -> str:
    if not s: return ''
    out = s
    for k,v in FRACTIONS.items():
        out = out.replace(k, v)
    return out

def _clean_spaces(s: str) -> str:
    return re.sub(r'\s+', ' ', (s or '').strip())

def parse_quantity(qty_str: str):
    """Parse quantity string into (value, unit)"""
    if not qty_str:
        return None, ''
    s = _normalize_fraction_text(qty_str.lower().strip())
    for word in TO_TASTE_WORDS:
        if word in s:
            return None, 'to taste'

    m = re.match(r'^([0-9]+(?:\.[0-9]+)?(?:/[0-9]+)?)\s*([a-zA-Z]+)$', s.replace(' ', ''))
    if m:
        m2 = re.match(r'^([0-9]+(?:\.[0-9]+)?(?:/[0-9]+)?)\s*([a-zA-Z]+)$', s)
        if m2:
            num = m2.group(1); unit = m2.group(2)
        else:
            num = m.group(1); unit = m.group(2)
        if '/' in num:
            n, d = num.split('/')
            val = float(n) / float(d)
        else:
            val = float(num)
        return val, unit

    m3 = re.match(r'^([0-9]+(?:\.[0-9]+)?(?:/[0-9]+)?)\s+([a-zA-Z]+)$', s)
    if m3:
        num = m3.group(1); unit = m3.group(2)
        if '/' in num:
            n, d = num.split('/')
            val = float(n) / float(d)
        else:
            val = float(num)
        return val, unit

    for word in TO_TASTE_WORDS:
        if word in s:
            return None, 'to taste'

    return None, s

def format_quantity(val, unit):
    if unit == 'to taste':
        return 'to taste'
    if val is None:
        return unit or ''
    if abs(val - round(val)) < 1e-6:
        return f"{int(round(val))} {unit}".strip()
    return f"{round(val,1)} {unit}".strip()

def split_qty_from_text(text: str):
    """Split 'Paneer 250 g' into (name, qty)"""
    if not text:
        return '', ''
    s = _clean_spaces(_normalize_fraction_text(text))
    s_low = s.lower()

    for word in TO_TASTE_WORDS:
        if s_low.endswith(word):
            name = _clean_spaces(s[:len(s_low)-len(word)].strip(' -,:'))
            return name, 'to taste'

    m = TRAIL_QTY.search(s)
    if m:
        qty = _clean_spaces(m.group(1))
        name = _clean_spaces(TRAIL_QTY.sub('', s).strip(' -,:'))
        return name, qty

    m2 = re.match(r'(?i)^\s*([0-9]+(?:\.[0-9]+)?(?:/[0-9]+)?\s*[a-zA-Z]+)\s+(.*)$', s)
    if m2:
        qty = _clean_spaces(m2.group(1))
        name = _clean_spaces(m2.group(2))
        return name, qty

    return s, ''

def normalize_ingredient_item(ing):
    """Accepts dict or string, returns (name, qty_string)"""
    if isinstance(ing, dict):
        name = ing.get('name') or ing.get('ingredient') or ing.get('item') or ing.get('text') or ''
        qty  = ing.get('quantity') or ing.get('qty') or ing.get('amount') or ''
        name = _clean_spaces(name)
        qty  = _clean_spaces(qty)
        if not qty:
            n2, q2 = split_qty_from_text(name)
            if q2:
                name, qty = n2, q2
        return name, qty

    if isinstance(ing, str):
        name, qty = split_qty_from_text(ing)
        return name, qty

    return '', ''

def normalize_steps(steps):
    """Accepts list of strings or objects"""
    out = []
    for s in steps or []:
        if isinstance(s, str):
            out.append(s)
        elif isinstance(s, dict):
            out.append(s.get('instruction') or s.get('step') or s.get('text') or '')
        else:
            out.append(str(s))
    return [x for x in out if x]

def scale_ingredients(ingredients, base_servings, target_servings):
    if not base_servings or base_servings <= 0:
        base_servings = target_servings or 2
    factor = (target_servings or base_servings) / base_servings

    out = []
    for raw in ingredients or []:
        name, qty = normalize_ingredient_item(raw)
        if not name and not qty:
            continue
        val, unit = parse_quantity(qty)
        if unit == 'to taste':
            out.append({'name': name or 'Ingredient', 'quantity': 'to taste'})
            continue
        sval = None if val is None else (val * factor)
        out.append({'name': name or 'Ingredient', 'quantity': format_quantity(sval, unit)})
    return out

def get_recipe_details(dish_name: str, servings: int = 2):
    """Get recipe with proper error handling"""
    recipes, by_name = load_recipes()
    key = normalize_name(dish_name)
    r = by_name.get(key)

    # Fuzzy match if exact not found
    if not r:
        candidates = list(by_name.keys())
        matches = get_close_matches(key, candidates, n=1, cutoff=0.7)
        if matches:
            r = by_name.get(matches[0])

    # ❌ If still not found, return error
    if not r:
        return {
            'error': True,
            'message': f'Recipe for "{dish_name}" not found in our database.',
            'suggestion': 'Try searching for popular dishes like Biryani, Paneer Tikka, Pasta, or Maggi.',
            'dish_name': dish_name,
            'servings': servings,
            'prep_time': 'N/A',
            'difficulty': 'N/A',
            'ingredients': [],
            'steps': []
        }

    base_servings = r.get('servings', 2)
    ingredients = r.get('ingredients', [])
    steps = normalize_steps(r.get('steps', []))

    scaled = scale_ingredients(ingredients, base_servings, servings)

    prep_time = r.get('prep_time') or r.get('time') or '30 mins'
    difficulty = r.get('difficulty') or r.get('level') or 'Medium'

    return {
        'error': False,
        'dish_name': r.get('name', dish_name),
        'servings': servings,
        'prep_time': prep_time,
        'difficulty': difficulty,
        'ingredients': scaled,
        'steps': steps
    }