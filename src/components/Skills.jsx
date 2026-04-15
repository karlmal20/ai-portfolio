import React from 'react';
import './Skills.css';

const skillsData = [
  { category: 'Languages', items: ['Python', 'C++', 'JavaScript', 'SQL'] },
  { category: 'Machine Learning', items: ['PyTorch', 'TensorFlow', 'Scikit-Learn', 'Pandas'] },
  { category: 'Tools & Technologies', items: ['Git', 'Docker', 'React', 'Linux'] }
];

const Skills = () => {
  return (
    <section id="skills" className="section skills">
      <div className="container">
        <h2 className="section-title">Technical Skills</h2>
        <div className="skills-container">
          {skillsData.map((skillGroup, idx) => (
            <div className="skill-category" key={idx}>
              <h3 className="category-title">{skillGroup.category}</h3>
              <div className="skill-tags">
                {skillGroup.items.map((item, i) => (
                  <div className="skill-item" key={i}>
                    {item}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
