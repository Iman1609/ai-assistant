import { Link } from 'react-router-dom';

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <p className="text-pastel-gradient-end">© 2025 Sparkly. All rights reserved. ✨</p>
        <div className="footer-links">
          <Link to="/" className="footer-link">Home</Link>
          <Link to="/dashboard" className="footer-link">Dashboard</Link>
          <Link to="/contact" className="footer-link">Contact</Link>
        </div>
      </div>
    </footer>
  );
}

export default Footer;