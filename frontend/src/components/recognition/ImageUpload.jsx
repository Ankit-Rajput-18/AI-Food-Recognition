import React, { useCallback, useState } from 'react';
import { useDropzone } from 'react-dropzone';
import { FaCloudUploadAlt, FaImage, FaCamera, FaTimes } from 'react-icons/fa';
import './ImageUpload.css';

const ImageUpload = ({ onImageSelect, onAnalyze, loading }) => {
  const [preview, setPreview] = useState(null);

  const onDrop = useCallback((acceptedFiles) => {
    if (acceptedFiles.length > 0) {
      const file = acceptedFiles[0];
      
      // Validate file size (5MB)
      if (file.size > 5000000) {
        alert('Image size should be less than 5MB');
        return;
      }

      const reader = new FileReader();
      reader.onload = () => {
        const imageData = {
          file,
          preview: reader.result
        };
        setPreview(reader.result);
        onImageSelect(imageData);
      };
      reader.readAsDataURL(file);
    }
  }, [onImageSelect]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/*': ['.jpeg', '.jpg', '.png', '.gif', '.webp']
    },
    maxFiles: 1,
    multiple: false
  });

  const handleReset = () => {
    setPreview(null);
    onImageSelect(null);
  };

  if (preview) {
    return (
      <div className="image-preview-container">
        <div className="preview-wrapper">
          <button className="preview-close-btn" onClick={handleReset}>
            <FaTimes />
          </button>
          <img src={preview} alt="Food preview" className="preview-img" />
        </div>
        
        <button 
          className="btn-analyze-premium"
          onClick={onAnalyze}
          disabled={loading}
        >
          {loading ? (
            <>
              <div className="analyzing-spinner"></div>
              <span>Analyzing with AI...</span>
            </>
          ) : (
            <>
              <FaCamera />
              <span>Recognize Food</span>
            </>
          )}
        </button>
      </div>
    );
  }

  return (
    <div className="image-upload-premium">
      <div
        {...getRootProps()}
        className={`dropzone-premium ${isDragActive ? 'active' : ''}`}
      >
        <input {...getInputProps()} />
        <div className="dropzone-content-premium">
          <div className="upload-icon-circle">
            <FaCloudUploadAlt className="upload-icon-premium" />
          </div>
          
          <h3 className="upload-title-premium">
            {isDragActive ? 'Drop your image here' : 'Drag & Drop your food image'}
          </h3>
          
          <p className="upload-subtitle-premium">or</p>
          
          <button type="button" className="btn-browse">
            <FaImage /> Browse Files
          </button>
          
          <div className="supported-formats-premium">
            <span className="format-badge">JPG</span>
            <span className="format-badge">PNG</span>
            <span className="format-badge">GIF</span>
            <span className="format-badge">WEBP</span>
            <span className="format-badge max">Max 5MB</span>
          </div>

          <div className="upload-tips">
            <p>💡 <strong>Tips:</strong> Good lighting & clear image work best</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ImageUpload;