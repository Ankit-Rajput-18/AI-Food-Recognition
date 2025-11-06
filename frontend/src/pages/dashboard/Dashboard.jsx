import React, { useContext, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../../context/AuthContext';
import { getFoodImage } from '../../utils/foodImages';
import {
  FaUtensils, FaCamera, FaMagic, FaBookmark, FaChartLine, FaCompass,
  FaFire, FaTrophy, FaClock, FaStar, FaArrowRight, FaPlay, FaHeart
} from 'react-icons/fa';
import './Dashboard.css';

const Dashboard = () => {
  const { user } = useContext(AuthContext);
  const avatar = user?.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(user?.name || 'User')}&background=FF6B35&color=fff`;

  const stats = [
    { 
      label: 'Recipes Cooked', 
      value: 24, 
      icon: <FaUtensils />, 
      gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      change: '+12%',
      trend: 'up'
    },
    { 
      label: 'AI Recognitions', 
      value: 47, 
      icon: <FaCamera />, 
      gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
      change: '+23%',
      trend: 'up'
    },
    { 
      label: 'Saved Recipes', 
      value: 15, 
      icon: <FaBookmark />, 
      gradient: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
      change: '+8%',
      trend: 'up'
    },
    { 
      label: 'Day Streak', 
      value: 7, 
      icon: <FaFire />, 
      gradient: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
      change: 'Record!',
      trend: 'fire'
    }
  ];

  const continueCooking = [
    { 
      name: 'Butter Chicken', 
      step: 'Step 3 of 6', 
      progress: 50,
      time: '25 mins left',
      image: 'butter-chicken',
      difficulty: 'Medium'
    },
    { 
      name: 'Paneer Tikka', 
      step: 'Step 2 of 5', 
      progress: 35,
      time: '35 mins left',
      image: 'paneer-tikka',
      difficulty: 'Easy'
    },
    { 
      name: 'Masala Dosa', 
      step: 'Step 4 of 6', 
      progress: 65,
      time: '15 mins left',
      image: 'dosa',
      difficulty: 'Medium'
    }
  ];

  const recommended = [
    { 
      name: 'Biryani', 
      time: '60 mins', 
      cuisine: 'Indian',
      rating: 4.8,
      calories: 450,
      difficulty: 'Hard'
    },
    { 
      name: 'Pav Bhaji', 
      time: '35 mins', 
      cuisine: 'Street Food',
      rating: 4.6,
      calories: 380,
      difficulty: 'Medium'
    },
    { 
      name: 'Dal Makhani', 
      time: '45 mins', 
      cuisine: 'North Indian',
      rating: 4.9,
      calories: 320,
      difficulty: 'Easy'
    },
    { 
      name: 'Idli Sambar', 
      time: '20 mins', 
      cuisine: 'South Indian',
      rating: 4.7,
      calories: 250,
      difficulty: 'Easy'
    },
  ];

  const activityData = [12, 18, 22, 17, 25, 28, 24, 30, 35, 32, 38, 42];
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

  const achievements = [
    { title: '🏆 First Recipe', desc: 'Completed your first recipe' },
    { title: '🔥 7 Day Streak', desc: 'Cooked for 7 days straight' },
    { title: '⭐ Top Chef', desc: 'Earned 5-star rating' },
  ];

  return (
    <div className="dashboard-pro">
      <div className="dash-container">

        {/* Hero Section */}
        <section className="dash-hero">
          <div className="hero-content">
            <div className="hero-welcome">
              <div className="welcome-text">
                <h1>Welcome back, <span className="gradient-text">{user?.name || 'Chef'}</span> 👨‍🍳</h1>
                <p>Ready to create something delicious today?</p>
              </div>
              <img src={avatar} alt={user?.name} className="hero-avatar-pro" />
            </div>
            
            <div className="quick-actions-hero">
              <Link to="/recognize" className="action-btn action-primary">
                <FaCamera />
                <span>Recognize Food</span>
              </Link>
              <Link to="/suggest" className="action-btn action-secondary">
                <FaMagic />
                <span>AI Suggest</span>
              </Link>
              <Link to="/cook-with-me" className="action-btn action-accent">
                <FaUtensils />
                <span>Start Cooking</span>
              </Link>
              <Link to="/home" className="action-btn action-explore">
                <FaCompass />
                <span>Explore</span>
              </Link>
            </div>
          </div>
        </section>

        {/* Stats Grid */}
        <section className="stats-grid">
          {stats.map((stat, idx) => (
            <div className="stat-card" key={idx}>
              <div className="stat-icon" style={{ background: stat.gradient }}>
                {stat.icon}
              </div>
              <div className="stat-content">
                <p className="stat-label">{stat.label}</p>
                <h3 className="stat-value">{stat.value}</h3>
                <div className="stat-change">
                  <span className={`change-badge ${stat.trend}`}>
                    {stat.change}
                  </span>
                </div>
              </div>
              <div className="stat-bg-icon">{stat.icon}</div>
            </div>
          ))}
        </section>

        {/* Main Content Grid */}
        <div className="content-grid">
          
          {/* Left Column */}
          <div className="content-left">
            
            {/* Activity Chart */}
            <div className="pro-card chart-card">
              <div className="card-header">
                <div>
                  <h2>Weekly Activity</h2>
                  <p>Your cooking journey this week</p>
                </div>
                <div className="header-badge">
                  <FaChartLine />
                  <span>+15% vs last week</span>
                </div>
              </div>
              <div className="activity-chart">
                {activityData.slice(0, 7).map((value, idx) => (
                  <div className="chart-bar" key={idx}>
                    <div 
                      className="bar-fill" 
                      style={{ height: `${(value / 42) * 100}%` }}
                    >
                      <span className="bar-value">{value}</span>
                    </div>
                    <span className="bar-label">{days[idx]}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Continue Cooking */}
            <div className="pro-card">
              <div className="card-header">
                <div>
                  <h2>Continue Cooking</h2>
                  <p>Pick up where you left off</p>
                </div>
                <Link to="/cook-with-me" className="view-all">
                  View All <FaArrowRight />
                </Link>
              </div>
              <div className="cooking-list">
                {continueCooking.map((item, idx) => (
                  <div className="cooking-item" key={idx}>
                    <div className="cooking-img">
                      <img src={getFoodImage(item.image)} alt={item.name} />
                      <div className="play-overlay">
                        <FaPlay />
                      </div>
                    </div>
                    <div className="cooking-details">
                      <div className="cooking-top">
                        <h4>{item.name}</h4>
                        <span className={`difficulty-badge ${item.difficulty.toLowerCase()}`}>
                          {item.difficulty}
                        </span>
                      </div>
                      <p className="cooking-step">{item.step}</p>
                      <div className="progress-bar">
                        <div className="progress-fill" style={{ width: `${item.progress}%` }}>
                          <span className="progress-text">{item.progress}%</span>
                        </div>
                      </div>
                      <div className="cooking-footer">
                        <span className="time-left">
                          <FaClock /> {item.time}
                        </span>
                        <Link to="/cook-with-me" className="resume-btn">
                          Resume <FaArrowRight />
                        </Link>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Right Column */}
          <div className="content-right">
            
            {/* Recommended Recipes */}
            <div className="pro-card">
              <div className="card-header">
                <div>
                  <h2>Recommended For You</h2>
                  <p>Based on your preferences</p>
                </div>
              </div>
              <div className="recipe-grid">
                {recommended.map((recipe, idx) => (
                  <div className="recipe-card" key={idx}>
                    <div className="recipe-img">
                      <img src={getFoodImage(recipe.name)} alt={recipe.name} />
                      <button className="fav-btn">
                        <FaHeart />
                      </button>
                      <div className="recipe-rating">
                        <FaStar /> {recipe.rating}
                      </div>
                    </div>
                    <div className="recipe-info">
                      <h4>{recipe.name}</h4>
                      <p className="recipe-cuisine">{recipe.cuisine}</p>
                      <div className="recipe-meta">
                        <span><FaClock /> {recipe.time}</span>
                        <span>🔥 {recipe.calories} cal</span>
                      </div>
                      <Link to="/cook-with-me" className="cook-btn">
                        Start Cooking <FaArrowRight />
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Achievements */}
            <div className="pro-card achievements-card">
              <div className="card-header">
                <div>
                  <h2>Recent Achievements</h2>
                  <p>Keep up the great work!</p>
                </div>
              </div>
              <div className="achievements-list">
                {achievements.map((achievement, idx) => (
                  <div className="achievement-item" key={idx}>
                    <span className="achievement-icon">{achievement.title.split(' ')[0]}</span>
                    <div className="achievement-text">
                      <h4>{achievement.title.substring(2)}</h4>
                      <p>{achievement.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
};

export default Dashboard;