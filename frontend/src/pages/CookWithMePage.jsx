import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { toast } from 'react-toastify';
import { FaSearch, FaUtensils, FaSpinner } from 'react-icons/fa';
import CookWithMe from '../components/recipe/CookWithMe';
import RecipeCard from '../components/recipe/RecipeCard';
import Loader from '../components/common/Loader';
import { getRecipe, getAllRecipes } from '../services/api';
import { getFoodImage } from '../utils/foodImages';
import './CookWithMePage.css';

const CookWithMePage = () => {
  const location = useLocation();
  const [recipe, setRecipe] = useState(null);
  const [loading, setLoading] = useState(false);
  const [initialDishName, setInitialDishName] = useState('');
  const [allRecipes, setAllRecipes] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [totalRecipes, setTotalRecipes] = useState(0);
  const [loadingMore, setLoadingMore] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const [searchTimeout, setSearchTimeout] = useState(null);

  useEffect(() => {
    if (location.state?.dishName) {
      setInitialDishName(location.state.dishName);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [location.state]);

  useEffect(() => {
    fetchRecipes();
  }, []);

  // Search with debounce
  useEffect(() => {
    if (searchTimeout) {
      clearTimeout(searchTimeout);
    }

    const timeout = setTimeout(() => {
      if (searchQuery) {
        handleSearch();
      } else {
        fetchRecipes();
      }
    }, 500); // Wait 500ms after user stops typing

    setSearchTimeout(timeout);

    return () => clearTimeout(timeout);
  }, [searchQuery]);

  const fetchRecipes = async (offset = 0, append = false) => {
  try {
    setLoadingMore(offset > 0);
    const res = await getAllRecipes({ limit: 50, offset });
    
    if (res?.success) {
      // ✅ FIXED: Properly use backend image first, then getFoodImage
      const enhanced = (res.results || []).map(r => ({
        ...r,
        image: r.image || getFoodImage(r.name, r.category)  // Pass both name and category
      }));
      
      if (append) {
        setAllRecipes(prev => [...prev, ...enhanced]);
      } else {
        setAllRecipes(enhanced);
      }
      
      setTotalRecipes(res.total || 0);
      setHasMore((offset + 50) < (res.total || 0));
    }
  } catch (err) {
    console.error('Error fetching recipes:', err);
    toast.error('Failed to load recipes');
  } finally {
    setLoadingMore(false);
  }
};
  const handleSearch = async () => {
    try {
      setLoadingMore(true);
      const res = await getAllRecipes({ limit: 100, offset: 0, search: searchQuery });
      
      if (res?.success) {
        const enhanced = (res.results || []).map(r => ({
          ...r,
          image: r.image || getFoodImage(r.name)
        }));
        
        setAllRecipes(enhanced);
        setTotalRecipes(res.total || enhanced.length);
        setHasMore(false); // No pagination in search mode
        
        if (enhanced.length === 0) {
          toast.info(`No recipes found for "${searchQuery}"`);
        }
      }
    } catch (err) {
      console.error('Search error:', err);
      toast.error('Search failed');
    } finally {
      setLoadingMore(false);
    }
  };

  const handleLoadMore = () => {
    fetchRecipes(allRecipes.length, true);
  };

 const handleGetRecipe = async (data) => {
  setLoading(true);
  setRecipe(null);

  try {
    const response = await getRecipe(data.dishName, data.servings);
    
    // ✅ Check if recipe has error
    if (response.error) {
      toast.error(response.message || 'Recipe not found!');
      
      // Show error state instead of recipe
      setRecipe({
        notFound: true,
        dishName: data.dishName,
        message: response.message,
        suggestion: response.suggestion
      });
    } else {
      setRecipe(response);
      toast.success('Recipe loaded successfully!');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  } catch (error) {
    console.error('Recipe error:', error);
    toast.error('Failed to fetch recipe. Please try again.');
    setRecipe({
      notFound: true,
      dishName: data.dishName,
      message: 'Could not connect to server. Please try again later.',
      suggestion: 'Check your internet connection and try again.'
    });
  } finally {
    setLoading(false);
  }
};
  const handleSelectRecipe = (dish) => {
    setRecipe(null);
    setInitialDishName(dish.name);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleReset = () => {
    setRecipe(null);
    setInitialDishName('');
  };

  const handleClearSearch = () => {
    setSearchQuery('');
    fetchRecipes();
  };

  return (
    <div className="cook-with-me-page">
      <div className="container">
        {/* Page Header */}
        <div className="page-header-cook">
          <h1 className="page-title-cook">
            Cook With <span className="gradient-text-premium">Me</span>
          </h1>
          <p className="page-subtitle-cook">
            Choose from {totalRecipes}+ recipes and get step-by-step instructions
          </p>
        </div>

        {/* Form Section */}
        {!recipe && (
          <CookWithMe onGetRecipe={handleGetRecipe} initialDishName={initialDishName} />
        )}

        {/* Loading */}
        {loading && <Loader text="Preparing your recipe..." />}

        {/* Recipe Display */}
        {recipe && (
          <>
            <RecipeCard recipe={recipe} />
            <div className="action-buttons-cook">
              <button onClick={handleReset} className="btn-reset-cook">
                <FaUtensils /> Cook Another Dish
              </button>
            </div>
          </>
        )}

        {/* Browse Recipes Section */}
        {!recipe && (
          <section className="browse-section">
            <div className="browse-header">
              <h2 className="browse-title">
                Browse <span className="gradient-text-premium">Recipes</span>
              </h2>
              
              <div className="search-wrapper-cook">
                <div className="search-box-cook">
                  <FaSearch className="search-icon-cook" />
                  <input
                    type="text"
                    className="search-input-cook"
                    placeholder="Search recipes (e.g., Maggi, Biryani, Pasta)..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                  {searchQuery && (
                    <button className="clear-search-btn" onClick={handleClearSearch}>
                      ✕
                    </button>
                  )}
                </div>
                {searchQuery && (
                  <p className="search-results-text">
                    {loadingMore ? 'Searching...' : `Found ${allRecipes.length} results for "${searchQuery}"`}
                  </p>
                )}
              </div>
            </div>

            {loadingMore && allRecipes.length === 0 ? (
              <div className="loading-recipes">
                <FaSpinner className="spinner-large" />
                <p>Searching recipes...</p>
              </div>
            ) : allRecipes.length > 0 ? (
              <>
                <div className="recipes-grid-cook">
                  {allRecipes.map((r, idx) => (
                    <div 
                      key={r.id || idx} 
                      className="recipe-card-browse"
                      onClick={() => handleSelectRecipe(r)}
                    >
                      <div className="recipe-img-wrap">
                        <img src={r.image} alt={r.name} className="recipe-img-browse" />
                        <div className="recipe-badge-category">{r.category || 'Recipe'}</div>
                      </div>
                      <div className="recipe-content-browse">
                        <h3 className="recipe-name-browse">{r.name}</h3>
                        <p className="recipe-cuisine-browse">{r.cuisine}</p>
                        <div className="recipe-meta-browse">
                          <span className="meta-item-browse">
                            ⏱ {r.time || '30 mins'}
                          </span>
                          <span className="meta-item-browse">
                            🔥 {r.difficulty || 'Medium'}
                          </span>
                          <span className="meta-item-browse">
                            ⭐ {r.rating || '4.5'}
                          </span>
                        </div>
                        <button className="btn-cook-browse">
                          <FaUtensils /> Cook This
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                {!searchQuery && hasMore && (
                  <div className="load-more-section">
                    <button 
                      className="btn-load-more" 
                      onClick={handleLoadMore}
                      disabled={loadingMore}
                    >
                      {loadingMore ? (
                        <>
                          <FaSpinner className="spinner" />
                          Loading More...
                        </>
                      ) : (
                        <>Load More Recipes</>
                      )}
                    </button>
                  </div>
                )}
              </>
            ) : (
              <div className="no-results-cook">
                <div className="no-results-icon">🔍</div>
                <h3>No Recipes Found</h3>
                <p>We couldn't find any recipes matching "{searchQuery}"</p>
                <button className="btn-reset-search" onClick={handleClearSearch}>
                  Browse All Recipes
                </button>
              </div>
            )}
          </section>
        )}
      </div>
    </div>
  );
};

export default CookWithMePage;