import React from 'react';
import { Mail, Phone } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import './Contact.css';

const Contact = () => {
  return (
    <>
      <section id="contato" className="contact">
        <div className="container">
          <header className="contact-header">
            <h2 className="contact-headline">
              Vamos <span className="contact-headline--accent">conversar?</span>
            </h2>
            <p className="contact-subtitle">
              Sinta-se à vontade para entrar em contato comigo para oportunidades, dúvidas ou apenas para dizer um olá.
            </p>
          </header>

          <div className="contact-cta">
            <a href="mailto:felpsfelpss.dev10@gmail.com" className="contact-cta-primary">
              <Mail size={20} />
              Me mande um e-mail
            </a>
          </div>

          <div className="contact-socials">
            <a href="https://www.linkedin.com/in/felipe-soares-623abb262/" target="_blank" rel="noreferrer" className="contact-social-card is-spotlight-active">
              <FaLinkedin size={32} />
              <span>LinkedIn</span>
            </a>
            <a href="https://github.com/felpssfelpss" target="_blank" rel="noreferrer" className="contact-social-card is-spotlight-active">
              <FaGithub size={32} />
              <span>GitHub</span>
            </a>
            <a href="mailto:felpsfelpss.dev10@gmail.com" className="contact-social-card is-spotlight-active">
              <Mail size={32} />
              <span>E-mail</span>
            </a>
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="footer-copyright container">
          <p>
            Desenvolvido por <a href="https://github.com/felpssfelpss" target="_blank" rel="noreferrer">Felipe Soares</a> &copy; {new Date().getFullYear()}
          </p>
          <div className="logo">
            <p>FELIPESOARES<span className="logo-dev">DEV</span></p>
          </div>
        </div>
      </footer>
    </>
  );
};

export default Contact;
