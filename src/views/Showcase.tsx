import React from 'react';
// Import your projects data
import { projects } from '../data/projects';

const Showcase: React.FC = () => {
  return (
    <div className="showcase-container">
      <header className="showcase-intro">
        <span className="section-tag">Gallery</span>
        <h1>Hand-Burned Collection</h1>
        <p>A portfolio of custom pyrography pieces, from wildlife to personalized portraits.</p>
      </header>

      <div className="gallery-grid">
        {projects.map((project) => (
          <div key={project.id} className="project-card">
            <div className="image-container">
              <img src={project.image} alt={project.title} loading="lazy" />
              {/* If you had an 'e' error here in an onClick, it is now removed */}
              <div className="art-overlay">
                <span className="view-details">View Piece</span>
              </div>
            </div>
            <div className="project-info">
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <span className="art-category">{project.category}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Showcase;