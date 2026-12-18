import React from 'react';
import { ChevronRight, Download } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import './Hero.css';

// TODO: Replace with actual generated avatar image path
import avatarSrc from '../assets/profile.jpg';

const Hero = () => {
  return (
    <section id="perfil" className="hero">
      <div className="hero-orb hero-orb--top"></div>
      <div className="hero-orb hero-orb--bottom"></div>
      
      <div className="container profile">
        <div className="hero-avatar-wrap">
          <div className="hero-avatar-deco hero-avatar-deco--ring"></div>
          <div className="hero-avatar-deco hero-avatar-deco--grid"></div>
          <div className="avatar image-load-shell--loaded">
            <img src={avatarSrc} alt="Felipe Soares" />
          </div>
          <div className="hero-avatar-badge">
            <span className="hero-avatar-badge-dot"></span>
            DISPONÍVEL
          </div>
        </div>
        
        <div className="intro">
          <div className="welcome">
            <div className="hero-eyebrow">
              <span className="hero-eyebrow-dot"></span>
              <span className="hero-eyebrow-text">Bem-vindo(a) ao meu portfólio</span>
              <span className="hero-eyebrow-cursor">_</span>
            </div>
            
            <h1 className="hero-name">
              <span className="hero-name-line">Felipe</span>
              <span className="hero-name-line hero-name-line--accent">Soares<span className="hero-name-dot">.</span></span>
            </h1>
            
            <h2 className="hero-role">
              &lt; Desenvolvedor Full Stack /&gt;
            </h2>
            
            <p className="hero-tagline">
              Busco minha primeira oportunidade de emprego como <strong>desenvolvedor</strong>, 
              visando desenvolver habilidades profissionais e contribuir com dedicação 
              para o crescimento da empresa.
            </p>
          </div>
          
          <div className="actions">
            <a href="https://www.linkedin.com/in/felipe-soares-623abb262/" target="_blank" rel="noopener noreferrer" id="linkedin">
              <FaLinkedin size={20} />
              LinkedIn
              <ChevronRight className="action-arrow" size={16} />
            </a>
            <a href="https://github.com/felpssfelpss" target="_blank" rel="noopener noreferrer" id="github">
              <FaGithub size={20} />
              GitHub
              <ChevronRight className="action-arrow" size={16} />
            </a>
            <a
              href="/curriculo-felipe-soares-pereira.pdf"
              download="Currículo - Felipe Soares Pereira.pdf"
              id="curriculo"
            >
              <Download className="action-download" size={18} />
              Currículo
            </a>
          </div>
        </div>
      </div>
      
      <a href="#sobre" className="hero-scroll-hint">
        <span className="hero-scroll-line"></span>
        SCROLL
      </a>
    </section>
  );
};

export default Hero;
