import os, shutil, random
from pathlib import Path
from tqdm import tqdm

random.seed(42)

# Source Food-101 (Jahan aapke train/validation folders hain)
# Path set to D:\ai-food-recognition-app\data\raw\food-101
SRC_ROOT = Path('data/raw/food-101') 
SRC_TRAIN = SRC_ROOT / 'train'        # D:\...\data\raw\food-101\train
SRC_VAL = SRC_ROOT / 'validation'     # D:\...\data\raw\food-101\validation

# Output subset (Naya folder jise train_model.py dhoondh raha hai)
OUT_ROOT = Path('data/foods_subset_101') 
OUT_TRAIN = OUT_ROOT / 'train'
OUT_VAL = OUT_ROOT / 'val'

# Limits for Food-101 standard size
TRAIN_LIMIT = 750
VAL_LIMIT = 250

# हम अब read_split() का उपयोग नहीं करेंगे, हम सीधे फ़ोल्डर स्कैन करेंगे
def get_classes_and_files(src_dir):
    """Folders ko scan karke classes aur unki files ki list nikalta hai."""
    class_files = {}
    
    # Check karein ki source directory maujood hai
    if not src_dir.exists():
        raise FileNotFoundError(
            f"❌ Source Directory not found at: {src_dir.resolve()}\n"
            "💡 HINT: Please ensure your raw data has 'train' and 'validation' folders here."
        )

    # Har folder ko class ke roop mein padhein
    for cls in os.listdir(src_dir):
        cls_path = src_dir / cls
        if cls_path.is_dir():
            # .jpg files ki list banaayein
            images = [f.name for f in cls_path.iterdir() if f.suffix == '.jpg']
            if images:
                 class_files[cls] = images
                 
    return class_files

def copy_subset(items, src_dir_base, out_dir, limit):
    """Selected files ko copy karta hai."""
    for cls, images in tqdm(items.items(), desc=f'Copying to {out_dir.name} (Limit: {limit})'):
        src_cls = src_dir_base / cls
        dst_cls = out_dir / cls
        dst_cls.mkdir(parents=True, exist_ok=True)
        
        random.shuffle(images)
        selected = images[:limit]

        for img in selected:
            shutil.copy2(src_cls / img, dst_cls / img)

def main():
    print(f"Starting data prep from {SRC_ROOT.resolve()}")

    # Output directories banana
    OUT_TRAIN.mkdir(parents=True, exist_ok=True)
    OUT_VAL.mkdir(parents=True, exist_ok=True)

    # Data scan karna (ab yeh direct train/validation folders ko padhega)
    train_files_by_class = get_classes_and_files(SRC_TRAIN)
    val_files_by_class = get_classes_and_files(SRC_VAL)

    # Class lists ko merge karna
    all_classes = sorted(list(set(train_files_by_class.keys()) | set(val_files_by_class.keys())))
    
    if len(all_classes) < 100:
        print(f"⚠️ WARNING: Found only {len(all_classes)} classes. Expected 101.")
        print("💡 HINT: Check if your 'train' and 'validation' folders contain the 101 class folders.")
        
    # Data copy karna
    copy_subset(train_files_by_class, SRC_TRAIN, OUT_TRAIN, TRAIN_LIMIT)
    copy_subset(val_files_by_class, SRC_VAL, OUT_VAL, VAL_LIMIT)
    
    print(f'\n✅ Subset creation finished. Total classes found: {len(all_classes)}')
    print(f'   Data is ready in the folder: {OUT_ROOT.resolve()}')

if __name__ == '__main__':
    main()