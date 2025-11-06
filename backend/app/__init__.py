import os
from flask import Flask
from flask_cors import CORS
from dotenv import load_dotenv

load_dotenv()

def create_app():
    app = Flask(__name__)

    from app.config import Config
    app.config['SECRET_KEY'] = Config.SECRET_KEY
    app.config['UPLOAD_FOLDER'] = Config.UPLOAD_FOLDER
    app.config['MAX_CONTENT_LENGTH'] = Config.MAX_CONTENT_LENGTH

    os.makedirs(app.config['UPLOAD_FOLDER'], exist_ok=True)
    CORS(app, resources={r"/api/*": {"origins": "*"}})

    from app.routes.recognition import bp as recognition_bp
    from app.routes.suggestion import bp as suggestion_bp
    from app.routes.recipe import bp as recipe_bp

    app.register_blueprint(recognition_bp)
    app.register_blueprint(suggestion_bp)
    app.register_blueprint(recipe_bp)

    @app.route('/')
    def index():
        return {'message': 'AI Food Recognition API', 'version': '1.0.0', 'status': 'running'}

    @app.route('/health')
    def health():
        return {'status': 'healthy'}

    return app
