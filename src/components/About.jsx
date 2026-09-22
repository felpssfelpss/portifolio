import React from 'react';
import { BookOpen, GraduationCap, MapPin, Languages } from 'lucide-react';
import './About.css';

const About = () => {
  return (
    <section id="sobre" className="about">
      <div className="container">
        <header className="about-header">
          <span className="section-tag">CONHEÇA-ME</span>
          <h2 className="section-headline">
            Sobre <span className="section-headline--accent">mim</span>
          </h2>
        </header>

        <div className="about-grid">
          <div className="about-intro">
            <p className="about-lead">
              Sou <strong>Felipe Soares Pereira</strong>, um Desenvolvedor Full Stack de 22 anos, residente em Franco da Rocha - SP, apaixonado por tecnologia e em busca da minha primeira oportunidade profissional.
            </p>
            <p>
              Atualmente cursando Análise e Desenvolvimento de Sistemas (Estácio), meu objetivo é atuar como desenvolvedor ou analista de sistemas. Sou dedicado, tenho muita vontade de aprender e estou pronto para contribuir para o crescimento da empresa que me der uma oportunidade.
            </p>
          </div>

          <div className="about-highlights">
            <div className="about-highlight-metric is-spotlight-active">
              <div className="about-highlight-number">22</div>
              <div className="about-highlight-caption">Anos de idade, focado em construir uma carreira sólida em TI.</div>
            </div>

            <div className="about-highlight-list">
              <div className="about-highlight-item is-spotlight-active">
                <span className="about-highlight-label"><MapPin size={14} style={{ display: 'inline', marginRight: 4 }} />Localização</span>
                <strong>Franco da Rocha, SP</strong>
              </div>
              <div className="about-highlight-item is-spotlight-active">
                <span className="about-highlight-label"><Languages size={14} style={{ display: 'inline', marginRight: 4 }} />Idiomas</span>
                <strong>Inglês e Espanhol Intermediários</strong>
              </div>
              <div className="about-highlight-item is-spotlight-active" style={{ gridColumn: '1 / -1' }}>
                <span className="about-highlight-label"><GraduationCap size={14} style={{ display: 'inline', marginRight: 4 }} />Formação Principal</span>
                <strong>Análise e Desenvolvimento de Sistemas - Estácio (2026)</strong>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
