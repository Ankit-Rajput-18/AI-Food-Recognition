import React, { useState } from 'react';
import { toast } from 'react-toastify';
import { FaCamera, FaRocket } from 'react-icons/fa';
import ImageUpload from '../components/recognition/ImageUpload';
import RecognitionResult from '../components/recognition/RecognitionResult';
import { recognizeFood } from '../services/api';
import './FoodRecognition.css';

const FoodRecognition = () => {
  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const handleImageSelect = (imageData) => {
    setImage(imageData);
    setResult(null);
  };

  const handleAnalyze = async () => {
    if (!image) {
      toast.error('Please upload an image first!');
      return;
    }

    setLoading(true);
    try {
      const response = await recognizeFood(image.file);
      
      if (response?.success) {
        const mapped = {
          foodName: response.dishName,
          category: response.category,
          cuisine: response.cuisine,
          confidence: Math.round(response.confidence),
          description: response.description,
          cookingTime: '30 mins',
          calories: 450,
          nutrients: { protein: 25, carbs: 45, fat: 15 }
        };
        
        setResult(mapped);
        const displayName = mapped.foodName.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
        toast.success(`🎉 Recognized: ${displayName}`);
      } else {
        throw new Error(response?.error || 'Recognition failed');
      }
    } catch (error) {
      console.error('Recognition error:', error);
      toast.error('Failed to recognize food');
      setResult(null);
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setImage(null);
    setResult(null);
  };

  return (
    <div className="food-recognition-page">
      <div className="container">
        {/* Header */}
        <div className="page-header-recognition">
          <div className="header-badge">
            <FaRocket /> Powered by AI
          </div>
          <div className="header-icon-recognition">🍽️</div>
          <h1>
            AI Food <span className="gradient-text-premium">Recognition</span>
          </h1>
          <p>Upload any food image and get instant AI-powered identification</p>
        </div>

        {/* Main Content */}
        <div className="recognition-wrapper">
          {!result ? (
            <ImageUpload 
              onImageSelect={handleImageSelect}
              onAnalyze={handleAnalyze}
              loading={loading}
            />
          ) : (
            <>
              <RecognitionResult 
                result={result}
                imagePreview={image?.preview}
              />
              <div className="recognition-actions">
                <button className="btn-try-another" onClick={handleReset}>
                  <FaCamera /> Try Another Image
                </button>
              </div>
            </>
          )}
        </div>

        {/* Tips - Only when no result */}
        {!result && (
          <div className="tips-container-recognition">
            <h3>💡 Tips for Best Results</h3>
            <div className="tips-grid-recognition">
              <div className="tip-item-recognition">
                <div className="tip-emoji">📸</div>
                <p>Use good lighting for clarity</p>
              </div>
              <div className="tip-item-recognition">
                <div className="tip-emoji">🎯</div>
                <p>Focus on single dish</p>
              </div>
              <div className="tip-item-recognition">
                <div className="tip-emoji">🚫</div>
                <p>Avoid filters & blur</p>
              </div>
              <div className="tip-item-recognition">
                <div className="tip-emoji">✂️</div>
                <p>Crop closely to food</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default FoodRecognition;