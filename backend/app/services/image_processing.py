from PIL import Image
import numpy as np
from app.config import Config

def process_image(image_path):
    """
    Process uploaded image - return RGB numpy array
    """
    try:
        # Load image
        img = Image.open(image_path)
        
        # Convert to RGB if needed
        if img.mode != 'RGB':
            img = img.convert('RGB')
        
        # ✅ NO RESIZE HERE - model will handle it
        # Convert to numpy array (float32 for TensorFlow)
        img_array = np.array(img, dtype=np.float32)
        
        print(f"✅ Image loaded: {img_array.shape}, dtype: {img_array.dtype}")
        return img_array
        
    except Exception as e:
        raise Exception(f"Error processing image: {str(e)}")

# Remove unused functions (not needed anymore)