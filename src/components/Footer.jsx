const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-container">

        {/* Nom / Brand */}
        <div className="footer-brand">
          <h3>IN</h3>
          <p>Développeur Web & Créateur d'expériences digitales</p>
        </div>

        {/* Navigation rapide */}
        <div className="footer-links">
          <a href="#about">À propos</a>
          <a href="#skills">Compétences</a>
          <a href="#projects">Projets</a>
          <a href="#contact">Contact</a>
        </div>

        {/* Réseaux sociaux */}
        <div className="footer-socials">
          <a href="https://www.linkedin.com/in/ibrahima-ndoye-56aa2225a/" target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
          <a href="https://github.com/iboupapi" target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
          <a href="mailto:iboupapi95@gmail.com">
            Email
          </a>
        </div>

      </div>

      <div className="footer-bottom">
        <p>© {year} IN — Tous droits réservés</p>
      </div>
    </footer>
  );
};

export default Footer;