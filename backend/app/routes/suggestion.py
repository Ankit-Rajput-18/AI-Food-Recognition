from flask import Blueprint, request, jsonify
import re, random
from app.utils.data_loader import load_recipes

bp = Blueprint('suggestion', __name__, url_prefix='/api')

NONVEG_WORDS = ['chicken','mutton','fish','egg','prawn','lamb','beef','pork']

def safe_text(x):
    """Convert any value (str/dict/list/int) to clean string."""
    if x is None:
        return ''
    if isinstance(x, str):
        return x.strip()
    if isinstance(x, (int, float)):
        return str(x)
    if isinstance(x, list):
        parts = [safe_text(i) for i in x if i]
        return ' '.join([p for p in parts if p])
    if isinstance(x, dict):
        # common keys
        for k in ['name','label','text','title','value']:
            if k in x and isinstance(x[k], (str, int, float)):
                return safe_text(x[k])
        # otherwise join any string-like values
        parts = []
        for v in x.values():
            sv = safe_text(v)
            if sv:
                parts.append(sv)
        return ' '.join(parts)
    return str(x)

def derive_diet(recipe):
    name = safe_text(recipe.get('name')).lower()
    cat  = safe_text(recipe.get('category')).lower()
    if 'non-veg' in cat or any(w in name for w in NONVEG_WORDS):
        return 'non-veg'
    return 'veg'

def parse_minutes(val):
    """Accepts string ('45 mins'), int (45), or dict({'value':30,'unit':'minutes'})"""
    if val is None:
        return 999
    if isinstance(val, (int, float)):
        return int(val)
    if isinstance(val, dict):
        v = val.get('value')
        u = safe_text(val.get('unit')).lower()
        if isinstance(v,(int,float)):
            if 'hour' in u or 'hr' in u or 'h' == u:
                return int(v)*60
            return int(v)
        return 999
    s = safe_text(val).lower()
    if not s:
        return 999
    h = 0; m = 0
    mh = re.search(r'(\d+)\s*(?:h|hr|hour|hours)', s)
    if mh: h = int(mh.group(1))
    mm = re.search(r'(\d+)\s*(?:m|min|mins|minute|minutes)', s)
    if mm: m = int(mm.group(1))
    if not mh and not mm:
        mn = re.search(r'(\d+)', s)
        return int(mn.group(1)) if mn else 999
    return h*60 + m

def map_type(recipe):
    cat = safe_text(recipe.get('category')).lower()
    name = safe_text(recipe.get('name')).lower()
    cu  = safe_text(recipe.get('cuisine')).lower()
    if 'breakfast' in cat or 'breakfast' in name: return 'Breakfast'
    if any(w in cat for w in ['dessert','sweet','mithai']): return 'Dessert'
    if any(w in cat for w in ['snack','street','chaat']): return 'Snacks'
    if any(w in cat for w in ['starter','appetizer']): return 'Appetizer'
    if any(w in cat for w in ['drink','beverage','shake','juice']): return 'Beverage'
    return 'Main Course'

def mood_score(mood, r):
    mood = (mood or 'neutral').lower()
    cat = safe_text(r.get('category')).lower()
    name = safe_text(r.get('name')).lower()
    s = 0
    if mood == 'happy':
        if 'dessert' in cat or 'snack' in cat: s += 3
    elif mood == 'sad':
        if any(w in name for w in ['biryani','butter','paneer','dal']): s += 3
    elif mood == 'hungry':
        if any(w in name for w in ['biryani','burger','pasta','noodle','noodles']): s += 3
    elif mood == 'light':
        if any(w in name for w in ['dosa','idli','salad','soup']): s += 3
    elif mood == 'spicy':
        if any(w in name for w in ['spicy','chili','65','tikka','biryani']): s += 3
    else:
        if any(w in name for w in ['paneer','pizza','biryani','noodle','noodles']): s += 2
    return s

def build_suggestions(recipes, mood, cuisines_pref, types_pref, max_time):
    # time filter (soft): try with limit, else relax handled by caller
    pool = [r for r in recipes if (parse_minutes(r.get('time') or r.get('prep_time')) <= max_time)]
    if not pool:
        pool = list(recipes)

    cset = {safe_text(c).lower() for c in (cuisines_pref or []) if c}
    tset = {safe_text(t).lower() for t in (types_pref or []) if t}

    scored = []
    for r in pool:
        s = 0.0
        s += 1.5 * mood_score(mood, r)
        # cuisine soft pref
        rcui = safe_text(r.get('cuisine')).lower()
        if cset and (rcui in cset):
            s += 1.2
        # type soft pref
        rtype = map_type(r).lower()
        if tset and (rtype in tset):
            s += 1.2
        # rating bonus
        try:
            s += 0.2 * float(r.get('rating', 4.5))
        except Exception:
            s += 0.2 * 4.5
        # time bonus (shorter better)
        tmin = parse_minutes(r.get('time') or r.get('prep_time'))
        if tmin < 999:
            s += max(0.0, (90 - min(tmin,90)) / 90) * 0.8
        # small jitter
        s += random.uniform(0, 0.4)
        scored.append((s, r))

    scored.sort(key=lambda x: x[0], reverse=True)
    out = []
    for s, r in scored[:12]:
        out.append({
            'name': safe_text(r.get('name')) or 'Dish',
            'category': safe_text(r.get('category')) or map_type(r),
            'cuisine': safe_text(r.get('cuisine')),
            'time': safe_text(r.get('time') or r.get('prep_time')) or '30 mins',
            'reason': f'Great for {mood} mood',
            'image': safe_text(r.get('image')) or 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800'
        })
    return out

@bp.route('/suggest', methods=['POST'])
def suggest_food():
    try:
        data = request.get_json() or {}
        mood = data.get('mood','neutral')
        dietary = (data.get('dietary') or data.get('diet') or 'any').lower()
        cuisines = data.get('cuisines') or []
        types = data.get('types') or []
        max_time = int(data.get('maxTime') or 45)

        recipes, _ = load_recipes()

        # diet hard filter
        if dietary in ['veg','non-veg']:
            recipes = [r for r in recipes if derive_diet(r) == dietary]

        # progressive relax on time
        for t_limit in [max_time, 60, 90, 999]:
            suggestions = build_suggestions(recipes, mood, cuisines, types, t_limit)
            if suggestions:
                return jsonify({'success': True, 'suggestions': suggestions}), 200

        # ultimate fallback
        return jsonify({'success': True, 'suggestions': [{
            'name': 'Pizza', 'category': 'Main Course', 'cuisine': 'Italian',
            'time': '30 mins', 'reason': f'Fallback for {mood} mood',
            'image': 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=800'
        }]}), 200

    except Exception as e:
        # last-resort safe payload
        return jsonify({'success': True, 'suggestions': [{
            'name': 'Pizza', 'category': 'Main Course', 'cuisine': 'Italian',
            'time': '30 mins', 'reason': f'Fallback (error: {str(e)})',
            'image': 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=800'
        }]}), 200

@bp.route('/suggest/meta', methods=['GET'])
def suggest_meta():
    recipes, _ = load_recipes()
    cuisines = sorted({ safe_text(r.get('cuisine')) for r in recipes if safe_text(r.get('cuisine')) })
    types = sorted({ map_type(r) for r in recipes })
    return jsonify({
        'success': True,
        'cuisines': cuisines,
        'types': types,
        'timeOptions': [15, 20, 30, 45, 60, 90]
    }), 200
