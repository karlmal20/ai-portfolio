import React from 'react';
import './About.css';

const About = () => {
  return (
    <section id="about" className="section about">
      <div className="container about-content">
        <div className="about-text">
          <h2 className="section-title">About Me</h2>
          <p>
            I am a Computer Science student with a deep fascination for Artificial Intelligence and how it can be leveraged to solve complex, real-world problems. 
            My academic journey has focused heavily on algorithms, data structures, and the mathematical foundations of machine learning.
          </p>
          <p>
            When I'm not studying or training models, you can find me analyzing datasets, building personal projects, or reading up on the latest iterations of Transformer architecture.
          </p>
        </div>
        <div className="about-visual">
          <div className="neural-network-animation">
            <div className="node n1"></div>
            <div className="node n2"></div>
            <div className="node n3"></div>
            <div className="connection c1"></div>
            <div className="connection c2"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
