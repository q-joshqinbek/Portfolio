import React, { useState, useEffect } from 'react';
import { projectService } from '../services/api';

const Home = () => {
  const [featuredProjects, setFeaturedProjects] = useState([]);

  useEffect(() => {
    projectService.getFeatured().then(response => {
      setFeaturedProjects(response.data);
    }).catch(error => console.error(error));
  }, []);

  return (
    <main className="container">
      <section className="hero">
        <h1>Welcome to My Portfolio</h1>
        <p>I'm a passionate developer creating amazing digital experiences</p>
        <button className="btn" onClick={() => window.location.href = '/portfolio'}>
          View My Work
        </button>
      </section>

      <section className="featured-projects">
        <h2>Featured Projects</h2>
        <div className="projects-grid">
          {featuredProjects.map(project => (
            <div key={project._id} className="project-card">
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <div className="tech-stack">
                {project.technologies?.map(tech => (
                  <span key={tech} className="tech-badge">{tech}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
};

export default Home;
