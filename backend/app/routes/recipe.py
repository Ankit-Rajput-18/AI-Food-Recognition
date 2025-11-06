from flask import Blueprint, request, jsonify
from app.services.recipe_service import get_recipe_details
from app.utils.data_loader import search_recipes, load_recipes

bp = Blueprint('recipe', __name__, url_prefix='/api')

@bp.route('/recipe', methods=['POST'])
def get_recipe():
    data = request.get_json() or {}
    dish_name = data.get('dish_name', '')
    servings = int(data.get('servings', 2))
    
    if not dish_name:
        return jsonify({'error': True, 'message': 'Dish name is required'}), 400
    
    r = get_recipe_details(dish_name, servings)
    
    # Return with error flag
    return jsonify(r), 200

@bp.route('/recipes', methods=['GET'])
def get_all_recipes():
    """Get paginated recipes with search"""
    limit = int(request.args.get('limit', 50))
    offset = int(request.args.get('offset', 0))
    search = request.args.get('search', '')
    
    if search:
        # Search mode
        all_recipes = search_recipes(search, limit=1000)
    else:
        # Get all
        all_recipes, _ = load_recipes()
    
    # Paginate
    total = len(all_recipes)
    sliced = all_recipes[offset: offset + limit]
    
    results = []
    for r in sliced:
        results.append({
            'id': r.get('id'),
            'name': r.get('name'),
            'image': r.get('image', ''),
            'category': r.get('category', ''),
            'cuisine': r.get('cuisine', ''),
            'time': r.get('time', '30 mins'),
            'difficulty': r.get('difficulty', 'Medium'),
            'rating': r.get('rating', 4.5),
            'servings': r.get('servings', 2)
        })
    
    return jsonify({
        'success': True,
        'results': results,
        'total': total,
        'limit': limit,
        'offset': offset
    }), 200