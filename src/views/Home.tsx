import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const Home: React.FC = () => {
  // 1. Define which images you want in the "Process" slideshow
  const slideImages = ['/gallery/name2.jpg', '/gallery/name5.jpg', '/gallery/name8.jpg'];
  const [currentIndex, setCurrentIndex] = useState(0);

  // 2. Timer logic to switch images
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % slideImages.length);
    }, 3000); // Changes every 3 seconds
    return () => clearInterval(timer);
  }, [slideImages.length]);

  const heroStyle = {
    backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.6)), url('/gallery/name14.jpg')`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
  };

  return (
    <div className="home-container">
      <section className="hero" style={heroStyle}>
        <div className="hero-content">
          <span className="subtitle">Handcrafted in Wood</span>
          <h1>Artistry in Charcoal & Grain</h1>
          <p>The delicate dance of fire and patience by Nina.</p>
          <Link to="/showcase" className="btn-primary">Explore the Collection</Link>
        </div>
      </section>

      <section className="about-section">
        <div className="container">
          <div className="about-grid">
            
            {/* --- SLIDESHOW SECTION --- */}
            <div className="about-image">
              <div className="slideshow-wrapper">
                {/* Background "Ghost" Image - creates a layered look */}
                <div 
                  className="image-accent-layer" 
                  style={{ backgroundImage: `url(${slideImages[(currentIndex + 1) % slideImages.length]})` }}
                ></div>
                
                {/* Main Foreground Image */}
                <div className="image-card">
                  <img 
                    src={slideImages[currentIndex]} 
                    alt="Wood burning process" 
                    key={currentIndex} // Key triggers the fade animation
                    className="fade-in"
                  />
                </div>

                {/* Optional: Simple Dots Indicator */}
                <div className="slide-dots">
                  {slideImages.map((_, i) => (
                    <div key={i} className={`dot ${i === currentIndex ? 'active' : ''}`}></div>
                  ))}
                </div>
              </div>
            </div>

            <div className="about-text">
              <span className="section-tag">The Process</span>
              <h2>The Smolder & The Skill</h2>
              <p>
                Every piece begins with a raw slice of wood and a vision. 
                Using heat and precision, I bring nature to life.
              </p>
              <p>
                No paints, no inks—just the organic transformation of wood.
              </p>
              <div className="signature">Nina</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;