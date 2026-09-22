import React from 'react';
import { GraduationCap, Award } from 'lucide-react';
import './Experience.css';

const educationData = [
  {
    duration: '2026 - Em andamento',
    position: 'Análise e Desenvolvimento de Sistemas',
    company: 'Estácio',
    icon: <GraduationCap size={28} />,
    tasks: ['Cursando bacharelado em Análise e Desenvolvimento de Sistemas.']
  },
  {
    duration: '2022',
    position: 'Curso Profissionalizante',
    company: 'PROA',
    icon: <Award size={28} />,
    tasks: ['Formação profissionalizante voltada para o mercado de trabalho.']
  },
  {
    duration: '2024',
    position: 'Cursos de Qualificação (Marketing & Excel)',
    company: 'Sebrae / Fundação Bradesco',
    icon: <Award size={28} />,
    tasks: [
      'Excel Intermediário - Fundação Bradesco',
      'Marketing Digital para sua Empresa - Sebrae',
      'Gestão de Loja Virtual e Marketing - Sebrae'
    ]
  }
];

const Experience = () => {
  return (
    <section id="trabalhos" className="experience">
      <div className="container">
        <header className="jobs-header">
          <span className="section-tag">TRAJETÓRIA</span>
          <h2 className="section-headline">
            Formação & <span className="section-headline--accent">Cursos</span>
          </h2>
        </header>

        <div className="timeline">
          {educationData.map((item, index) => (
            <div key={index} className="timeline-item is-spotlight-active">
              <div className="timeline-marker">
                <div className="timeline-dot"></div>
                <div className="timeline-icon">
                  {item.icon}
                </div>
              </div>
              
              <div className="timeline-content">
                <div className="timeline-meta">
                  <span className="timeline-duration">{item.duration}</span>
                  <h3 className="timeline-position">{item.position}</h3>
                  <span className="timeline-company">{item.company}</span>
                </div>
                
                <ul className="timeline-tasks">
                  {item.tasks.map((task, i) => (
                    <li key={i}>{task}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
