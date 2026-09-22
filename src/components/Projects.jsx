import React from 'react';
import { ExternalLink } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import './Projects.css';

const projectsData = [
  {
    title: 'GRXFUT',
    subtitle: 'SISTEMA PARA ORGANIZAÇÃO DE JOGOS SEMANAIS',
    description: 'Desenvolvimento de aplicação web no modelo spec-driven-development, utilizando práticas para aumentar produtividade aliado a ferramentas de IA visando assertividade e economia de tokens. Estruturação da lógica de back-end com operações completas de CRUD e integração com banco de dados relacional. Construção da interface com foco em responsividade, organização de componentes e facilidade de navegação.',
    tech: ['React', 'Vite', 'NeonDB', 'WSL', 'Antigravity'],
    featured: true
  }
];

const Projects = () => {
  return (
    <section id="projetos" className="projects">
      <div className="container">
        <header className="projects-header">
          <span className="section-tag">PORTFÓLIO</span>
          <h2 className="section-headline">
            Projetos em <span className="section-headline--accent">Destaque</span>
          </h2>
        </header>

        <div className="projects-grid">
          {projectsData.map((project, index) => (
            <div key={index} className={`project-card is-spotlight-active ${project.featured ? 'project-card--featured' : ''}`}>
              <div className="project-card-head">
                <span className="project-card-index">0{index + 1}</span>
                <span className="project-card-subtitle">{project.subtitle}</span>
              </div>
              <h3 className="project-card-title">{project.title}</h3>
              <p className="project-card-description">{project.description}</p>
              
              <div className="project-card-stack">
                {project.tech.map((tech, i) => (
                  <span key={i} className="project-card-tech-badge">{tech}</span>
                ))}
              </div>
              
              <div className="project-card-links">
                <a href="https://github.com/felpssfelpss" target="_blank" rel="noreferrer" className="project-card-link">
                  <FaGithub size={16} /> Ver no GitHub
                </a>
              </div>
            </div>
          ))}

          <div className="project-card project-card--placeholder">
            <h3 className="project-card-title">Em Breve</h3>
            <p className="project-card-description">Mais projetos incríveis estão sendo desenvolvidos.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
