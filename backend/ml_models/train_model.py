import tensorflow as tf
from tensorflow import keras
from tensorflow.keras import layers
from tensorflow.keras.applications import MobileNetV2
import json
import os
import numpy as np
from pathlib import Path
from datetime import datetime # 1. FIX: datetime import added

def create_model(num_classes=15, input_shape=(224, 224, 3)):
    """
    Improved food recognition model with better architecture
    """
    # Load pre-trained MobileNetV2
    base_model = MobileNetV2(
        input_shape=input_shape,
        include_top=False,
        weights='imagenet'
    )
    
    # Freeze base model initially
    base_model.trainable = False
    
    # Create improved model
    inputs = keras.Input(shape=input_shape)
    x = base_model(inputs, training=False)
    # 💥 FIX: GlobalAverageAveragePooling2D ko GlobalAveragePooling2D se badla
    x = layers.GlobalAveragePooling2D()(x) 
    x = layers.BatchNormalization()(x)
    x = layers.Dense(512, activation='relu')(x)
    x = layers.Dropout(0.5)(x)
    x = layers.BatchNormalization()(x)
    x = layers.Dense(256, activation='relu')(x)
    x = layers.Dropout(0.3)(x)
    x = layers.Dense(128, activation='relu')(x)
    x = layers.Dropout(0.2)(x)
    outputs = layers.Dense(num_classes, activation='softmax')(x)
    
    model = keras.Model(inputs, outputs)
    
    return model, base_model

def compile_model(model, learning_rate=0.001):
    """
    Compile the model with optimizer
    """
    model.compile(
        optimizer=keras.optimizers.Adam(learning_rate=learning_rate),
        loss='categorical_crossentropy',
        metrics=['accuracy', 
                 keras.metrics.TopKCategoricalAccuracy(k=3, name='top_3_accuracy'),
                 keras.metrics.Precision(name='precision'),
                 keras.metrics.Recall(name='recall')]
    )
    return model

def create_data_generators(train_dir, val_dir, batch_size=32, img_size=(224, 224)):
    """
    Enhanced data generators with better augmentation
    """
    # Training data augmentation - jyada variations ke liye
    train_datagen = keras.preprocessing.image.ImageDataGenerator(
        rescale=1./255,
        rotation_range=30,
        width_shift_range=0.2,
        height_shift_range=0.2,
        shear_range=0.2,
        zoom_range=0.3,
        horizontal_flip=True,
        brightness_range=[0.8, 1.2],
        fill_mode='nearest'
    )
    
    # Validation data - sirf rescaling
    val_datagen = keras.preprocessing.image.ImageDataGenerator(
        rescale=1./255
    )
    
    train_generator = train_datagen.flow_from_directory(
        train_dir,
        target_size=img_size,
        batch_size=batch_size,
        class_mode='categorical',
        shuffle=True
    )
    
    val_generator = val_datagen.flow_from_directory(
        val_dir,
        target_size=img_size,
        batch_size=batch_size,
        class_mode='categorical',
        shuffle=False
    )
    
    return train_generator, val_generator


def train_model(model, train_gen, val_gen, epochs=50, model_save_path='ml_models', initial_epoch=0):
    """
    Train the model with enhanced callbacks and logging
    """
    # Ensure save path exists
    model_save_path = Path(model_save_path)
    model_save_path.mkdir(parents=True, exist_ok=True)

    # Timestamped log folder for TensorBoard
    log_dir = model_save_path / 'logs' / datetime.now().strftime("%Y%m%d-%H%M%S")

    print("\n🚀 Training Started...")
    print(f"📦 Saving best model to: {model_save_path / 'food_model_best.h5'}")
    print(f"📊 TensorBoard logs at: {log_dir}")

    callbacks = [
        # FIX: Path object ko string (str) mein convert kiya gaya
        keras.callbacks.ModelCheckpoint(
            filepath=str(model_save_path / 'food_model_best.h5'),
            save_best_only=True,
            monitor='val_accuracy',
            mode='max',
            verbose=1
        ),
        keras.callbacks.EarlyStopping(
            monitor='val_loss',
            patience=15,
            restore_best_weights=True,
            verbose=1
        ),
        keras.callbacks.ReduceLROnPlateau(
            monitor='val_loss',
            factor=0.5,
            patience=5,
            min_lr=1e-6,
            verbose=1
        ),
        # FIX: Path object ko string (str) mein convert kiya gaya
        keras.callbacks.TensorBoard(
            log_dir=str(log_dir),
            histogram_freq=1
        )
    ]

    history = model.fit(
        train_gen,
        validation_data=val_gen,
        epochs=epochs,
        initial_epoch=initial_epoch,
        callbacks=callbacks,
        verbose=1
    )

    print("\n✅ Training completed.")
    return history

def fine_tune_model(model, base_model, train_gen, val_gen, epochs=30):
    """
    Fine-tuning - Base model ki last layers ko bhi train karo
    """
    print("\n🔧 Fine-tuning started...")
    
    # Unfreeze base model ki last 50 layers
    base_model.trainable = True
    for layer in base_model.layers[:-50]:
        layer.trainable = False
    
    # Lower learning rate se compile karo
    model.compile(
        optimizer=keras.optimizers.Adam(learning_rate=0.0001),
        loss='categorical_crossentropy',
        metrics=['accuracy', 
                 keras.metrics.TopKCategoricalAccuracy(k=3, name='top_3_accuracy')]
    )
    
    callbacks = [
        keras.callbacks.ModelCheckpoint(
            'ml_models/food_model_finetuned.h5',
            save_best_only=True,
            monitor='val_accuracy',
            mode='max'
        ),
        keras.callbacks.EarlyStopping(
            monitor='val_loss',
            patience=10,
            restore_best_weights=True
        )
    ]
    
    history = model.fit(
        train_gen,
        validation_data=val_gen,
        epochs=epochs,
        callbacks=callbacks
    )
    
    return history

def save_class_indices(generator, save_path=None):
    """
    Class indices ko save karo - inference ke time use hoga
    """
    class_indices = generator.class_indices
    indices_to_class = {v: k for k, v in class_indices.items()}

    # Use correct path relative to the script
    if save_path is None:
        save_path = Path(__file__).parent / 'class_indices.json'
    else:
        save_path = Path(save_path)

    # Ensure folder exists
    save_path.parent.mkdir(parents=True, exist_ok=True)

    with open(save_path, 'w') as f:
        json.dump(indices_to_class, f, indent=2)

    print(f"\n✅ Class indices saved to {save_path}")
    return indices_to_class

if __name__ == '__main__':
    print("="*60)
    print("🍕 FOOD RECOGNITION MODEL TRAINING")
    print("="*60)
    
    # Paths setup
    BASE_DIR = Path(__file__).parent.parent  # backend folder
    # 💥 FIX: Naye 101-class data folder ko point karein
    DATA_DIR = BASE_DIR.parent / 'data' / 'foods_subset_101' 
    TRAIN_DIR = DATA_DIR / 'train'
    VAL_DIR = DATA_DIR / 'val'
    
    print(f"\n📁 Train Directory: {TRAIN_DIR}")
    print(f"📁 Val Directory: {VAL_DIR}")
    
    # Check if directories exist
    if not TRAIN_DIR.exists():
        print(f"❌ Error: {TRAIN_DIR} not found!")
        print("💡 Solution: Please run 'python ../scripts/make_food101_subset.py' first to create this folder.")
        exit(1)
    if not VAL_DIR.exists():
        print(f"❌ Error: {VAL_DIR} not found!")
        exit(1)
        
    # Load config
    config_path = Path(__file__).parent / 'model_config.json'
    with open(config_path, 'r') as f:
        config = json.load(f)
    
    print(f"\n📊 Configuration loaded:")
    print(f"    - Classes: {config['num_classes']}")
    print(f"    - Epochs: {config['training_params']['epochs']}")
    print(f"    - Batch Size: {config['training_params']['batch_size']}")
    
    # Create data generators
    print("\n📸 Creating data generators...")
    train_gen, val_gen = create_data_generators(
        str(TRAIN_DIR), 
        str(VAL_DIR),
        batch_size=config['training_params']['batch_size']
    )
    
    print(f"    - Training samples: {train_gen.samples}")
    print(f"    - Validation samples: {val_gen.samples}")
    print(f"    - Classes found: {len(train_gen.class_indices)}")
    print(f"    - Class names: {list(train_gen.class_indices.keys())}")
    
    # Save class indices
    save_class_indices(train_gen, save_path=BASE_DIR / 'ml_models' / 'class_indices.json')
    
    # Create model
    print("\n🏗️  Creating model...")
    model, base_model = create_model(num_classes=config['num_classes'])
    model = compile_model(model, learning_rate=config['training_params']['learning_rate'])
    
    print("\n📋 Model Summary:")
    model.summary()
    
    # Train model - Phase 1
    print("\n" + "="*60)
    print("PHASE 1: Initial Training (Base model frozen)")
    print("="*60)
    history1 = train_model(
        model, 
        train_gen, 
        val_gen, 
        epochs=config['training_params']['epochs']
    )
    
    # Save initial model
    model.save('ml_models/food_model_initial.h5')
    print("\n✅ Initial model saved!")
    
    # Train model - Phase 2 (Fine-tuning)
    print("\n" + "="*60)
    print("PHASE 2: Fine-tuning (Unfreezing last layers)")
    print("="*60)
    response = input("Do you want to fine-tune? (y/n): ")
    
    if response.lower() == 'y':
        history2 = fine_tune_model(model, base_model, train_gen, val_gen, epochs=30)
        model.save('ml_models/food_model_final.h5')
        print("\n✅ Final fine-tuned model saved!")
    
    # Evaluation
    print("\n" + "="*60)
    print("📊 FINAL EVALUATION")
    print("="*60)
    
    results = model.evaluate(val_gen)
    print(f"\n🎯 Validation Accuracy: {results[1]*100:.2f}%")
    print(f"🎯 Top-3 Accuracy: {results[2]*100:.2f}%")
    
    print("\n" + "="*60)
    print("✅ TRAINING COMPLETED SUCCESSFULLY!")
    print("="*60)
    print("\n📦 Generated Files:")
    print("    - ml_models/food_model_best.h5 (Best model)")
    print("    - ml_models/food_model_initial.h5 (Initial trained)")
    print("    - ml_models/food_model_finetuned.h5 (Final fine-tuned) - if fine-tuned")
    print("    - ml_models/class_indices.json (Class mapping)")