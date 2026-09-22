import React, { useState } from 'react';
import { Code, Menu, X } from 'lucide-react';
import './Header.css';

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="header">
      <div className="navbar container">
        <div className="logo">
          <Code className="logo-icon" size={24} />
          <a href="/">FELIPESOARES<span className="logo-dev">DEV</span></a>
        </div>
        
        <nav className={`nav-links ${isOpen ? 'open' : ''}`}>
          <button className="close-btn" onClick={() => setIsOpen(false)}>
            <X size={24} />
          </button>
          <ul>
            <li><a href="#perfil" onClick={() => setIsOpen(false)}>Perfil</a></li>
            <li><a href="#sobre" onClick={() => setIsOpen(false)}>Sobre mim</a></li>
            <li><a href="#habilidades" onClick={() => setIsOpen(false)}>Habilidades</a></li>
            <li><a href="#trabalhos" onClick={() => setIsOpen(false)}>Trabalhos</a></li>
            <li><a href="#projetos" onClick={() => setIsOpen(false)}>Projetos</a></li>
            <li><a href="#contato" onClick={() => setIsOpen(false)}>Contato</a></li>
          </ul>
        </nav>
        
        <button className="menu-btn" onClick={() => setIsOpen(true)}>
          <Menu size={24} />
        </button>
      </div>
    </header>
  );
};

export default Header;
