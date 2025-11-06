import os
from pathlib import Path
from dotenv import load_dotenv

load_dotenv()

# Base directories
BASE_DIR = Path(__file__).resolve().parent.parent.parent  # Project root
BACKEND_DIR = BASE_DIR / 'backend'
ML_MODELS_DIR = BACKEND_DIR / 'ml_models'  # 🎯 Backend ke andar

class Config:
    SECRET_KEY = os.getenv('SECRET_KEY', 'dev-secret-key')
    MONGODB_URI = os.getenv('MONGODB_URI', 'mongodb://localhost:27017/')
    DATABASE_NAME = os.getenv('DATABASE_NAME', 'ai_food_db')
    
    # Upload folder - backend/uploads
    UPLOAD_FOLDER = BACKEND_DIR / 'uploads'
    os.makedirs(UPLOAD_FOLDER, exist_ok=True)
    
    MAX_CONTENT_LENGTH = 16 * 1024 * 1024  # 16MB
    
    # 🎯 MODEL PATHS - BACKEND/ml_models/
    MODEL_PATH = ML_MODELS_DIR / 'food_model_best.h5'
    CLASS_INDICES_PATH = ML_MODELS_DIR / 'class_indices.json'
    MODEL_CONFIG_PATH = ML_MODELS_DIR / 'model_config.json'
    
    # Data directory - backend/data/
    DATA_DIR = BACKEND_DIR / 'data'
    FILE_FOOD_CLASSES = DATA_DIR / 'food_classes.json'
    FILE_INGREDIENTS = DATA_DIR / 'ingredients.json'
    FILE_RECIPES = DATA_DIR / 'recipes.json'

    # Image settings
    ALLOWED_EXTENSIONS = {'png', 'jpg', 'jpeg', 'gif', 'webp'}
    IMAGE_SIZE = (224, 224)
    BATCH_SIZE = 32

class DevelopmentConfig(Config):
    DEBUG = True

class ProductionConfig(Config):
    DEBUG = False

config = {
    'development': DevelopmentConfig,
    'production': ProductionConfig,
    'default': DevelopmentConfig
}