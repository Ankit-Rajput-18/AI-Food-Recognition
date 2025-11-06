from flask import Blueprint, request, jsonify
from werkzeug.utils import secure_filename
import os
from app.services.image_processing import process_image
from app.services.prediction import predict_food
from app.utils.helpers import allowed_file
from app.utils.data_loader import load_recipes
from app.config import Config

bp = Blueprint('recognition', __name__, url_prefix='/api')

@bp.route('/recognize', methods=['POST'])
def recognize_food():
    try:
        if 'image' not in request.files:
            return jsonify({'error': 'No image provided'}), 400
        file = request.files['image']
        if file.filename == '':
            return jsonify({'error': 'No selected file'}), 400
        if not allowed_file(file.filename):
            return jsonify({'error': 'Invalid file type'}), 400

        filename = secure_filename(file.filename)
        filepath = os.path.join(Config.UPLOAD_FOLDER, filename)
        file.save(filepath)

        img = process_image(filepath)  # RGB np array
        pred = predict_food(img, image_path=filepath)
        os.remove(filepath)

        return jsonify({
    'success': True,
    'dishName': pred['dish_name'],  # ✅ camelCase for frontend
    'confidence': pred['confidence'],
    'category': pred['category'],
    'cuisine': pred['cuisine'],
    'description': pred['description']
}), 200

    except Exception as e:
        return jsonify({'error': str(e)}), 500

@bp.route('/popular', methods=['GET'])
def popular():
    recipes, _ = load_recipes()
    popular = []
    for r in recipes[:6]:
        popular.append({
            'id': r.get('id'),
            'name': r.get('name'),
            'image': r.get('image',''),
            'category': r.get('category',''),
            'rating': r.get('rating', 4.6)
        })
    return jsonify({'success': True, 'dishes': popular}), 200
