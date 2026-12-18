import React from 'react';
import { ExternalLink } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import './Projects.css';

const projectsData = [
  {
    title: 'GOAT CLUBS',
    subtitle: 'CENTRAL DE CONHECIMENTO E GESTÃO — EA SPORTS FC 27',
    description: 'Central de conhecimento, organização e gestão voltada ao modo Clubs do EA Sports FC 27, combinando blog moderno, editor em blocos estilo Notion (TipTap) e estrutura de Wiki. Desenvolvido com Spec-Driven Development (SDD), conta com módulos de builds, maestrias com calculadora interativa, prancheta tática com drag-and-drop, biblioteca de prints, autenticação com Better Auth, painel administrativo com RBAC e leitura assistida de prints com IA.',
    tech: ['Next.js', 'TypeScript', 'Tailwind CSS', 'NeonDB', 'Drizzle ORM', 'Better Auth', 'TipTap', 'Vercel'],
    githubUrl: 'https://github.com/felpssfelpss/goatclubs',
    liveUrl: 'https://goatclubs.vercel.app/',
    badge: 'Mais recente',
    featured: true
  },
  {
    title: 'GRXFUT',
    subtitle: 'SISTEMA PARA ORGANIZAÇÃO DE JOGOS SEMANAIS',
    description: 'Desenvolvimento de aplicação web no modelo spec-driven-development, utilizando práticas para aumentar produtividade aliado a ferramentas de IA visando assertividade e economia de tokens. Estruturação da lógica de back-end com operações completas de CRUD e integração com banco de dados relacional. Construção da interface com foco em responsividade, organização de componentes e facilidade de navegação.',
    tech: ['React', 'Vite', 'NeonDB', 'WSL', 'Antigravity'],
    githubUrl: 'https://github.com/felpssfelpss',
    wide: true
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
            <div
              key={project.title}
              className={`project-card is-spotlight-active ${project.featured ? 'project-card--featured' : ''} ${project.wide ? 'project-card--wide' : ''}`}
            >
              <div className="project-card-head">
                <span className="project-card-index">0{index + 1}</span>
                <span className="project-card-subtitle">{project.subtitle}</span>
                {project.badge && (
                  <span className="project-card-badge">
                    <span className="project-card-badge-dot"></span>
                    {project.badge}
                  </span>
                )}
              </div>
              <h3 className="project-card-title">{project.title}</h3>
              <p className="project-card-description">{project.description}</p>
              
              <div className="project-card-stack">
                {project.tech.map((tech, i) => (
                  <span key={i} className="project-card-tech-badge">{tech}</span>
                ))}
              </div>
              
              <div className="project-card-links">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-card-link project-card-link--primary"
                  >
                    <ExternalLink size={16} /> Acessar Projeto
                  </a>
                )}
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-card-link"
                >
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
