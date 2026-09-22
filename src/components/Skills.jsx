import React from 'react';
import { Database, FileCode2, Layout, Server, Terminal } from 'lucide-react';
import './Skills.css';

const skillsList = [
  { name: 'PHP', icon: <Terminal size={24} /> },
  { name: 'Laravel', icon: <Server size={24} /> },
  { name: 'JavaScript', icon: <FileCode2 size={24} /> },
  { name: 'Node.js', icon: <Server size={24} /> },
  { name: 'APIs REST', icon: <Layout size={24} /> },
  { name: 'MySQL', icon: <Database size={24} /> },
  { name: 'HTML5', icon: <FileCode2 size={24} /> },
  { name: 'CSS3', icon: <Layout size={24} /> },
  { name: 'Git & GitHub', icon: <Terminal size={24} /> }
];

const Skills = () => {
  return (
    <section id="habilidades" className="skills">
      <div className="container">
        <header className="skills-header">
          <span className="section-tag">TECNOLOGIAS</span>
          <h2 className="section-headline">
            Minhas <span className="section-headline--accent">Habilidades</span>
          </h2>
        </header>
      </div>

      <div className="skills-marquee">
        <div className="skills-marquee-track">
          <div className="skills-marquee-group">
            {skillsList.map((skill, index) => (
              <div key={`g1-${index}`} className="skills-marquee-item">
                {skill.icon} {skill.name}
              </div>
            ))}
          </div>
          <div className="skills-marquee-group" aria-hidden="true">
            {skillsList.map((skill, index) => (
              <div key={`g2-${index}`} className="skills-marquee-item">
                {skill.icon} {skill.name}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="container">
        <div className="skills-grid">
          {skillsList.map((skill, index) => (
            <div key={index} className="skill-card is-spotlight-active">
              <div className="skill-card-icon">
                {skill.icon}
              </div>
              <span className="skill-card-name">{skill.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
