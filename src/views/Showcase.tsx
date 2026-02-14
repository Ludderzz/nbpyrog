import React from 'react';
import { projects } from '../data/projects';
import type { Project } from '../data/projects';

const Showcase: React.FC = () => {
  return (
    <div className="showcase-container">
      <header className="showcase-intro">
        <h1>The Wood-Burned Collection</h1>
        <p>A gallery of {projects.length} hand-crafted pieces, etched by fire.</p>
      </header>

      <div className="gallery-grid">
        {projects.map((project: Project) => (
          <div key={project.id} className="project-card">
            <div className="image-container">
              <img 
                src={project.image} 
                alt={project.title} 
                loading="lazy" 
                className="art-image"
                // This will help you find broken links in the console
                onError={(e) => console.error(`Failed to load: ${project.image}`)}
              />
              <div className="art-overlay">
                <span className="art-category">{project.category}</span>
              </div>
            </div>
            <div className="project-info">
              <h3>{project.title}</h3>
              <p>{project.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Showcase;