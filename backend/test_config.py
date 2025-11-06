import sys
import os
sys.path.insert(0, os.path.abspath('.'))

from app.config import Config

print("="*60)
print("📋 CONFIG PATH VERIFICATION")
print("="*60)

print(f"\n🗂️  Project Root:")
print(f"   {os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))}")

print(f"\n📦 Model Path:")
print(f"   {Config.MODEL_PATH}")
print(f"   Exists: {os.path.exists(Config.MODEL_PATH)}")

print(f"\n📄 Class Indices Path:")
print(f"   {Config.CLASS_INDICES_PATH}")
print(f"   Exists: {os.path.exists(Config.CLASS_INDICES_PATH)}")

print(f"\n📊 Model Config Path:")
print(f"   {Config.MODEL_CONFIG_PATH}")
print(f"   Exists: {os.path.exists(Config.MODEL_CONFIG_PATH)}")

print(f"\n📁 Upload Folder:")
print(f"   {Config.UPLOAD_FOLDER}")
print(f"   Exists: {os.path.exists(Config.UPLOAD_FOLDER)}")

print(f"\n📂 Data Files:")
print(f"   Recipes: {os.path.exists(Config.FILE_RECIPES)}")
print(f"   Classes: {os.path.exists(Config.FILE_FOOD_CLASSES)}")
print(f"   Ingredients: {os.path.exists(Config.FILE_INGREDIENTS)}")

print("\n" + "="*60)