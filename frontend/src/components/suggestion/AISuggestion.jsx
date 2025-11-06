import React, { useState } from 'react';
import { FaMagic, FaRedo, FaSpinner } from 'react-icons/fa';
import { toast } from 'react-toastify';
import { getSuggestion } from '../../services/api';
import { getFoodImage } from '../../utils/foodImages';
import SuggestionCard from './SuggestionCard';
import './AISuggestion.css';

const AISuggestion = () => {
  const [mood, setMood] = useState('happy');
  const [diet, setDiet] = useState('any');
  const [maxTime, setMaxTime] = useState(45);
  const [loading, setLoading] = useState(false);
  const [suggestions, setSuggestions] = useState([]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      // ✅ Correct payload matching backend
      const payload = {
        mood: mood,
        dietary: diet, // Backend expects 'dietary'
        cuisines: [],  // Empty for now
        types: [],     // Empty for now
        maxTime: maxTime
      };

      console.log('🚀 Submitting:', payload);
      
      const response = await getSuggestion(payload);
      
      console.log('✅ Response:', response);

      if (response.success && response.suggestions) {
        // Add images using getFoodImage
        const enhanced = response.suggestions.map(s => ({
          ...s,
          image: s.image || getFoodImage(s.name)
        }));
        
        setSuggestions(enhanced);
        toast.success(`Found ${enhanced.length} delicious suggestions!`);
      } else {
        toast.error('No suggestions found. Try different preferences.');
        setSuggestions([]);
      }
    } catch (error) {
      console.error('❌ Error:', error);
      toast.error('Failed to get suggestions. Please try again.');
      setSuggestions([]);
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setMood('happy');
    setDiet('any');
    setMaxTime(45);
    setSuggestions([]);
  };

  return (
    <div className="ai-suggestion-premium">
      <div className="container">
        {/* Header */}
        <div className="suggestion-header">
          <div className="suggestion-icon-circle">
            <FaMagic />
          </div>
          <h1 className="suggestion-title">
            AI <span className="gradient-text-premium">Suggestions</span>
          </h1>
          <p className="suggestion-subtitle">
            Tell us your mood and we'll suggest perfect dishes for you
          </p>
        </div>

        {/* Simplified Filters Form */}
        <form className="filters-simple" onSubmit={handleSubmit}>
          
          {/* Mood Selection */}
          <div className="filter-section-simple">
            <label className="filter-label-simple">How are you feeling today?</label>
            <div className="mood-grid">
              {[
                { value: 'happy', emoji: '😊', label: 'Happy', desc: 'Light & cheerful' },
                { value: 'sad', emoji: '😢', label: 'Comfort', desc: 'Soul food' },
                { value: 'hungry', emoji: '🤤', label: 'Hungry', desc: 'Heavy meals' },
                { value: 'excited', emoji: '🤩', label: 'Excited', desc: 'Bold flavors' }
              ].map(m => (
                <button
                  type="button"
                  key={m.value}
                  className={`mood-card ${mood === m.value ? 'active' : ''}`}
                  onClick={() => setMood(m.value)}
                >
                  <span className="mood-emoji-big">{m.emoji}</span>
                  <span className="mood-name">{m.label}</span>
                  <span className="mood-desc">{m.desc}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Diet & Time Row */}
          <div className="options-row">
            <div className="option-group">
              <label className="filter-label-simple">Dietary Preference</label>
              <div className="button-group">
                {[
                  { v: 'any', l: '🍽️ Any' },
                  { v: 'veg', l: '🥗 Vegetarian' },
                  { v: 'non-veg', l: '🍗 Non-Veg' }
                ].map(d => (
                  <button
                    type="button"
                    key={d.v}
                    className={`option-btn ${diet === d.v ? 'active' : ''}`}
                    onClick={() => setDiet(d.v)}
                  >
                    {d.l}
                  </button>
                ))}
              </div>
            </div>

            <div className="option-group">
              <label className="filter-label-simple">Max Cooking Time</label>
              <select 
                className="time-dropdown" 
                value={maxTime} 
                onChange={e => setMaxTime(Number(e.target.value))}
              >
                <option value={15}>15 minutes (Quick)</option>
                <option value={30}>30 minutes (Normal)</option>
                <option value={45}>45 minutes (Moderate)</option>
                <option value={60}>60 minutes (Patient)</option>
                <option value={90}>90+ minutes (Gourmet)</option>
              </select>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="form-actions">
            <button 
              type="button" 
              className="btn-reset-simple" 
              onClick={handleReset}
              disabled={loading}
            >
              <FaRedo /> Reset
            </button>
            <button 
              type="submit" 
              className="btn-suggest-simple" 
              disabled={loading}
            >
              {loading ? (
                <>
                  <FaSpinner className="spinner" />
                  Finding Dishes...
                </>
              ) : (
                <>
                  <FaMagic />
                  Get Suggestions
                </>
              )}
            </button>
          </div>
        </form>

        {/* Results */}
        {suggestions.length > 0 && (
          <div className="suggestions-results">
            <div className="results-header">
              <h2 className="results-title">
                Perfect <span className="gradient-text-premium">For You</span>
              </h2>
              <p className="results-count">Found {suggestions.length} delicious options</p>
            </div>
            <div className="suggestions-grid">
              {suggestions.map((s, i) => (
                <SuggestionCard key={i} suggestion={s} />
              ))}
            </div>
          </div>
        )}

        {/* Empty State */}
        {!loading && suggestions.length === 0 && (
          <div className="empty-state">
            <div className="empty-icon">🍽️</div>
            <h3>Ready to Discover?</h3>
            <p>Select your mood and preferences above to get personalized dish recommendations</p>
          </div>
        )}

        {/* Loading State */}
        {loading && (
          <div className="loading-state">
            <FaSpinner className="loading-spinner" />
            <p>Finding perfect dishes for you...</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default AISuggestion;