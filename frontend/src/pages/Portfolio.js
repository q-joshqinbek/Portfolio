import React, { useState, useEffect } from 'react';
import { projectService } from '../services/api';

const Portfolio = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    projectService.getAll()
      .then(response => {
        setProjects(response.data);
        setLoading(false);
      })
      .catch(error => {
        console.error(error);
        setLoading(false);
      });
  }, []);

  if (loading) return <div className="container">Loading...</div>;

  return (
    <main className="container">
      <h1>Portfolio</h1>
      <div className="projects-grid">
        {projects.map(project => (
          <div key={project._id} className="project-card">
            {project.imageUrl && <img src={project.imageUrl} alt={project.title} />}
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <div className="tech-stack">
              {project.technologies?.map(tech => (
                <span key={tech} className="tech-badge">{tech}</span>
              ))}
            </div>
            <div className="project-links">
              {project.projectUrl && (
                <a href={project.projectUrl} target="_blank" rel="noopener noreferrer">
                  View Project
                </a>
              )}
              {project.githubUrl && (
                <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                  GitHub
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
    </main>
  );
};

export default Portfolio;
