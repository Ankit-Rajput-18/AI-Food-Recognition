import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  FaCamera, FaMagic, FaUtensils, FaChartBar, FaStar, 
  FaQuoteLeft, FaArrowRight, FaCheckCircle, FaPlay,
  FaHeart, FaClock, FaUsers, FaTrophy, FaRocket,
  FaShieldAlt, FaMobileAlt, FaInfinity
} from 'react-icons/fa';
import './Landing.css';

const Landing = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const features = [
    {
      icon: <FaCamera />,
      title: 'AI Food Recognition',
      description: 'Upload any food photo and get instant identification with 95% accuracy using advanced AI',
      gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      delay: '0s'
    },
    {
      icon: <FaMagic />,
      title: 'Smart Suggestions',
      description: 'Personalized food recommendations based on your mood, preferences, and dietary needs',
      gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
      delay: '0.1s'
    },
    {
      icon: <FaUtensils />,
      title: 'Step-by-Step Recipes',
      description: 'Detailed cooking instructions with video guides and adjustable serving sizes',
      gradient: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
      delay: '0.2s'
    },
    {
      icon: <FaChartBar />,
      title: 'Nutrition Tracking',
      description: 'Complete nutritional information, calorie counter, and health benefits for every dish',
      gradient: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
      delay: '0.3s'
    },
    {
      icon: <FaClock />,
      title: 'Quick Recipes',
      description: 'Filter recipes by preparation time and find dishes you can cook in minutes',
      gradient: 'linear-gradient(135deg, #30cfd0 0%, #330867 100%)',
      delay: '0.4s'
    },
    {
      icon: <FaHeart />,
      title: 'Save Favorites',
      description: 'Bookmark your favorite recipes and create custom collections for easy access',
      gradient: 'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)',
      delay: '0.5s'
    }
  ];

  const testimonials = [
    {
      name: 'Priya Sharma',
      role: 'Home Chef & Food Enthusiast',
      image: 'https://i.pravatar.cc/150?img=1',
      rating: 5,
      comment: 'This app has completely transformed my cooking experience! The AI recognition is incredibly accurate and the step-by-step recipes are so easy to follow. I\'ve discovered so many new dishes!',
      gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
    },
    {
      name: 'Rahul Verma',
      role: 'Food Blogger & Content Creator',
      image: 'https://i.pravatar.cc/150?img=3',
      rating: 5,
      comment: 'As a food blogger, I use this daily. The nutritional information feature helps me provide accurate details to my followers. The AI suggestions are spot-on every single time!',
      gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)'
    },
    {
      name: 'Anjali Patel',
      role: 'Working Professional',
      image: 'https://i.pravatar.cc/150?img=5',
      rating: 5,
      comment: 'Perfect for busy professionals like me. Quick recipe suggestions based on my mood and available time are a lifesaver! I can now cook healthy meals even on hectic days.',
      gradient: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)'
    }
  ];

  const stats = [
    { number: '50K+', label: 'Active Users', icon: <FaUsers /> },
    { number: '10K+', label: 'Recipes', icon: <FaUtensils /> },
    { number: '95%', label: 'AI Accuracy', icon: <FaTrophy /> },
    { number: '4.8★', label: 'User Rating', icon: <FaStar /> }
  ];

  const benefits = [
    { text: 'No Credit Card Required', icon: <FaCheckCircle /> },
    { text: 'Free Forever Plan', icon: <FaCheckCircle /> },
    { text: 'Cancel Anytime', icon: <FaCheckCircle /> },
    { text: '24/7 Support', icon: <FaCheckCircle /> }
  ];

  const useCases = [
    {
      title: 'For Home Cooks',
      description: 'Discover new recipes and improve your cooking skills',
      icon: <FaUtensils />,
      features: ['1000+ recipes', 'Video tutorials', 'Meal planning']
    },
    {
      title: 'For Food Bloggers',
      description: 'Get accurate nutritional data for your content',
      icon: <FaCamera />,
      features: ['AI recognition', 'Nutrition facts', 'Export data']
    },
    {
      title: 'For Busy People',
      description: 'Quick meal suggestions for your lifestyle',
      icon: <FaClock />,
      features: ['Quick recipes', 'Meal prep', 'Shopping lists']
    }
  ];

  return (
    <div className="landing-premium">
      
      {/* Hero Section */}
      <section className="hero-premium">
        <div className="hero-bg-gradient">
          <div className="gradient-orb orb-1"></div>
          <div className="gradient-orb orb-2"></div>
          <div className="gradient-orb orb-3"></div>
          <div className="gradient-orb orb-4"></div>
        </div>
        
        <div className="container-premium">
          <div className="hero-grid">
            <div className={`hero-text ${isVisible ? 'visible' : ''}`}>
              <div className="hero-badge">
                <FaRocket /> Launch Special - Get Premium Free
              </div>
              <h1 className="hero-heading">
                Your AI-Powered
                <span className="gradient-text-premium"> Cooking Companion</span>
              </h1>
              <p className="hero-subtext">
                Discover, cook, and enjoy delicious meals with the power of artificial intelligence. 
                Get instant food recognition, personalized suggestions, and step-by-step recipes 
                tailored just for you.
              </p>
              
              <div className="hero-cta">
                <Link to="/register" className="btn-premium btn-primary-premium">
                  <span>Get Started Free</span>
                  <FaArrowRight />
                </Link>
                <button className="btn-premium btn-secondary-premium">
                  <FaPlay />
                  <span>Watch Demo</span>
                </button>
              </div>

              <div className="hero-benefits">
                {benefits.map((benefit, idx) => (
                  <div className="benefit-item" key={idx}>
                    {benefit.icon}
                    <span>{benefit.text}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className={`hero-visual-premium ${isVisible ? 'visible' : ''}`}>
              <div className="floating-card card-1">
                <img src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=400" alt="Cooking" />
                <div className="card-badge">
                  <FaCheckCircle /> Recipe Found
                </div>
              </div>
              <div className="floating-card card-2">
                <img src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400" alt="Food" />
                <div className="card-stats">
                  <div className="stat-mini">
                    <FaClock /> 25 mins
                  </div>
                  <div className="stat-mini">
                    <FaStar /> 4.8
                  </div>
                </div>
              </div>
              <div className="floating-card card-3">
                <img src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400" alt="Dish" />
                <div className="card-badge">
                  <FaHeart /> Saved
                </div>
              </div>
              
              <div className="floating-stat stat-1">
                <div className="stat-icon"><FaUsers /></div>
                <div>
                  <div className="stat-num">50K+</div>
                  <div className="stat-text">Users</div>
                </div>
              </div>
              
              <div className="floating-stat stat-2">
                <div className="stat-icon"><FaTrophy /></div>
                <div>
                  <div className="stat-num">95%</div>
                  <div className="stat-text">Accuracy</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats-premium">
        <div className="container-premium">
          <div className="stats-row">
            {stats.map((stat, idx) => (
              <div className="stat-box" key={idx}>
                <div className="stat-icon-box">{stat.icon}</div>
                <div className="stat-number-premium">{stat.number}</div>
                <div className="stat-label-premium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-premium">
        <div className="container-premium">
          <div className="section-head-premium">
            <span className="section-badge">Features</span>
            <h2 className="section-title-premium">
              Everything you need to become a
              <span className="gradient-text-premium"> better chef</span>
            </h2>
            <p className="section-desc-premium">
              Powerful AI-driven features designed to enhance your cooking experience
            </p>
          </div>

          <div className="features-grid-premium">
            {features.map((feature, idx) => (
              <div 
                className="feature-box-premium" 
                key={idx}
                style={{ animationDelay: feature.delay }}
              >
                <div className="feature-icon-box" style={{ background: feature.gradient }}>
                  {feature.icon}
                </div>
                <h3 className="feature-name">{feature.title}</h3>
                <p className="feature-desc">{feature.description}</p>
                <Link to="/home" className="feature-link">
                  Learn more <FaArrowRight />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Use Cases */}
      <section className="use-cases-section">
        <div className="container-premium">
          <div className="section-head-premium">
            <span className="section-badge">Use Cases</span>
            <h2 className="section-title-premium">
              Perfect for <span className="gradient-text-premium">everyone</span>
            </h2>
          </div>

          <div className="use-cases-grid">
            {useCases.map((useCase, idx) => (
              <div className="use-case-card" key={idx}>
                <div className="use-case-icon">{useCase.icon}</div>
                <h3>{useCase.title}</h3>
                <p>{useCase.description}</p>
                <ul className="use-case-features">
                  {useCase.features.map((feature, i) => (
                    <li key={i}>
                      <FaCheckCircle /> {feature}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="testimonials-premium">
        <div className="container-premium">
          <div className="section-head-premium">
            <span className="section-badge">Testimonials</span>
            <h2 className="section-title-premium">
              Loved by <span className="gradient-text-premium">thousands</span> of users
            </h2>
            <p className="section-desc-premium">
              See what our community has to say about their experience
            </p>
          </div>

          <div className="testimonials-grid-premium">
            {testimonials.map((testimonial, idx) => (
              <div className="testimonial-box" key={idx}>
                <div className="quote-icon-premium">
                  <FaQuoteLeft />
                </div>
                <div className="stars-row">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <FaStar key={i} />
                  ))}
                </div>
                <p className="testimonial-quote">{testimonial.comment}</p>
                <div className="testimonial-footer">
                  <div className="testimonial-avatar" style={{ background: testimonial.gradient }}>
                    <img src={testimonial.image} alt={testimonial.name} />
                  </div>
                  <div className="testimonial-info">
                    <h4>{testimonial.name}</h4>
                    <p>{testimonial.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="trust-section">
        <div className="container-premium">
          <div className="trust-grid">
            <div className="trust-item">
              <FaShieldAlt />
              <h3>Secure & Private</h3>
              <p>Your data is encrypted and never shared</p>
            </div>
            <div className="trust-item">
              <FaMobileAlt />
              <h3>Works Everywhere</h3>
              <p>Access from any device, anywhere</p>
            </div>
            <div className="trust-item">
              <FaInfinity />
              <h3>Always Improving</h3>
              <p>Regular updates and new features</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-premium">
        <div className="cta-bg-pattern"></div>
        <div className="container-premium">
          <div className="cta-box">
            <div className="cta-icon-big">
              <FaRocket />
            </div>
            <h2 className="cta-heading">Ready to transform your cooking?</h2>
            <p className="cta-text">
              Join 50,000+ home cooks who are already creating amazing dishes with AI
            </p>
            <div className="cta-buttons">
              <Link to="/register" className="btn-premium btn-cta-primary">
                <span>Start Cooking Now</span>
                <FaArrowRight />
              </Link>
              <Link to="/home" className="btn-premium btn-cta-secondary">
                Explore Features
              </Link>
            </div>
            <p className="cta-note">
              <FaCheckCircle /> No credit card required • Free forever plan available
            </p>
          </div>
        </div>
      </section>

    </div>
  );
};

export default Landing;