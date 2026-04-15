import React from 'react';
import './Projects.css';
import aiMlImg from '../assets/ai_ml.png';
import dataStructuresImg from '../assets/data_structures.png';

const projectsData = [
  {
    title: 'Machine Learning Models',
    course: 'CS 450 - Intro to AI',
    description: 'Developed and trained multiple neural networks using PyTorch to solve classification and regression problems as part of coursework.',
    image: aiMlImg,
    tech: ['Python', 'PyTorch', 'NumPy']
  },
  {
    title: 'Custom Search Algorithm',
    course: 'CS 320 - Data Structures',
    description: 'Implemented advanced graph traversal and indexing algorithms to optimize search query speeds over large dummy datasets.',
    image: dataStructuresImg,
    tech: ['C++', 'Algorithms', 'Data Structures']
  }
];

const Projects = () => {
  return (
    <section id="projects" className="section projects">
      <div className="container">
        <h2 className="section-title">Class Work</h2>
        <div className="projects-grid">
          {projectsData.map((project, index) => (
            <div className="project-card" key={index}>
              <div className="project-image-wrapper">
                <img src={project.image} alt={project.title} className="project-image" />
              </div>
              <div className="project-info">
                <span className="project-course">{project.course}</span>
                <h3 className="project-title">{project.title}</h3>
                <p className="project-desc">{project.description}</p>
                <div className="project-tech">
                  {project.tech.map((t, i) => (
                    <span key={i} className="tech-tag">{t}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
