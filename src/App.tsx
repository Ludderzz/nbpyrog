import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { useState, useEffect } from 'react';
import Home from './views/Home';
import Showcase from './views/Showcase';

// Using a wrapper component to access useLocation within the Router context
const AppContent = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Transparent logic only applies to the Home page ('/')
  const isHomePage = location.pathname === '/';

  return (
    <div className="app-wrapper">
      {/* The navbar now has three states:
        1. Base: Solid white (for Gallery)
        2. .transparent: Clear with white text (for Home Hero)
        3. .scrolled: White/Blurry (when you scroll down on either page)
      */}
      <nav className={`navbar ${isScrolled ? 'scrolled' : ''} ${isHomePage ? 'transparent' : ''}`}>
        <div className="nav-container">
          <Link to="/" className="nav-logo">
            <span className="fire-icon">🔥</span>
            <div className="logo-text">
              <span className="logo-main">NINA'S</span>
              <span className="logo-sub">PYROGRAPHY</span>
            </div>
          </Link>
          
          <div className="nav-links">
            <Link to="/" className="nav-item">Home</Link>
            <Link to="/showcase" className="nav-item">Gallery</Link>
          </div>
        </div>
      </nav>

      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/showcase" element={<Showcase />} />
        </Routes>
      </main>

      <footer className="footer">
        <div className="footer-content">
          <div className="footer-logo">🔥</div>
          <p className="footer-copyright">
            &copy; {new Date().getFullYear()} Handcrafted with Fire & Patience
          </p>
          <div className="footer-socials">
            <span>Follow Nina's Work</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;