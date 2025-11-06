import tensorflow as tf
from tensorflow import keras
import numpy as np
import json
import os
from app.config import Config

class FoodRecognitionModel:
    def __init__(self):
        self.model = None
        self.class_indices = {}
        self.idx_to_class = {}
        self.load_class_indices()  # Load from JSON
        self.load_model()          # ✅ FIX: Load model in init
        
    def load_class_indices(self):
        """Load class indices from class_indices.json"""
        try:
            indices_path = Config.CLASS_INDICES_PATH
            print(f"📄 Loading class indices from: {indices_path}")
            
            if os.path.exists(indices_path):
                with open(indices_path, 'r') as f:
                    # Format: {"0": "apple_pie", "1": "baby_back_ribs", ...}
                    self.idx_to_class = json.load(f)
                    
                    # Convert string keys to integers
                    self.idx_to_class = {int(k): v for k, v in self.idx_to_class.items()}
                    
                    # Reverse mapping: class_name -> index
                    self.class_indices = {v: k for k, v in self.idx_to_class.items()}
                    
                print(f"✅ Loaded {len(self.idx_to_class)} classes")
                print(f"   Sample: {list(self.idx_to_class.values())[:5]}")
            else:
                print(f"❌ Class indices file not found: {indices_path}")
                
        except Exception as e:
            print(f"❌ Error loading class indices: {e}")
    
    def load_model(self):
        """Load the trained model"""
        try:
            model_path = Config.MODEL_PATH
            print(f"📦 Loading model from: {model_path}")
            
            if os.path.exists(model_path):
                self.model = keras.models.load_model(model_path)
                print("✅ Model loaded successfully!")
                print(f"   Input shape: {self.model.input_shape}")
                print(f"   Output shape: {self.model.output_shape}")
            else:
                print(f"❌ Model file not found: {model_path}")
                print("💡 Using fallback predictions")
                self.model = None
                
        except Exception as e:
            print(f"❌ Error loading model: {e}")
            import traceback
            traceback.print_exc()
            self.model = None
    
    def predict(self, image):
        """
        Predict food class from image
        Input: numpy array (H, W, 3) in RGB
        """
        if self.model is None:
            print("⚠️  Model not loaded - using fallback")
            return {
                'class_index': 76,
                'class_name': 'pizza',
                'confidence': 0.50  # 50%
            }
        
        try:
            # Preprocess image (match training: resize + normalize)
            img = tf.image.resize(image, Config.IMAGE_SIZE)
            img = img / 255.0  # Normalize [0, 1]
            img = tf.expand_dims(img, 0)  # Add batch dimension
            
            # Predict
            predictions = self.model.predict(img, verbose=0)
            class_index = int(np.argmax(predictions[0]))
            confidence = float(predictions[0][class_index])
            
            # Get class name from mapping
            class_name = self.idx_to_class.get(class_index, 'unknown')
            
            print(f"🎯 Model prediction: {class_name} (idx: {class_index}, conf: {confidence*100:.2f}%)")
            
            return {
                'class_index': class_index,
                'class_name': class_name,
                'confidence': confidence  # 0.0 to 1.0
            }
            
        except Exception as e:
            print(f"❌ Prediction error: {e}")
            import traceback
            traceback.print_exc()
            return {
                'class_index': 0,
                'class_name': 'unknown',
                'confidence': 0.0
            }

# 🌟 Global model instance - loads on import
print("\n" + "="*60)
print("🔄 INITIALIZING FOOD RECOGNITION MODEL")
print("="*60)
food_model = FoodRecognitionModel()
print("="*60 + "\n")