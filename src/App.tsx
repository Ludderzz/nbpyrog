import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { useState, useEffect } from 'react';
import Home from './views/Home';
import Showcase from './views/Showcase';

const AppContent = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false); // Mobile menu state
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu when switching pages
  useEffect(() => {
    setMenuOpen(false);
  }, [location]);

  const isHomePage = location.pathname === '/';

  return (
    <div className="app-wrapper">
      <nav className={`navbar ${isScrolled ? 'scrolled' : ''} ${isHomePage ? 'transparent' : ''} ${menuOpen ? 'menu-active' : ''}`}>
        <div className="nav-container">
          <Link to="/" className="nav-logo">
            <span className="fire-icon">🔥</span>
            <div className="logo-text">
              <span className="logo-main">NINA'S</span>
              <span className="logo-sub">PYROGRAPHY</span>
            </div>
          </Link>

          {/* Hamburger Icon */}
          <button className="mobile-menu-btn" onClick={() => setMenuOpen(!menuOpen)}>
            <div className={`bar ${menuOpen ? 'open' : ''}`}></div>
            <div className={`bar ${menuOpen ? 'open' : ''}`}></div>
            <div className={`bar ${menuOpen ? 'open' : ''}`}></div>
          </button>
          
          <div className={`nav-links ${menuOpen ? 'open' : ''}`}>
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