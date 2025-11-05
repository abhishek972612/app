import { Mail, Phone, MapPin, Linkedin, Github, Twitter } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="footer" data-testid="footer">
      <div className="footer-container">
        <div className="footer-grid">
          {/* Company Info */}
          <div className="footer-column">
            <h3 className="footer-logo" data-testid="footer-logo">
              ADJS <span className="logo-accent">DEVELOPERS</span>
            </h3>
            <p className="footer-description">
              Building scalable digital solutions for education institutions, startups, and SMBs.
            </p>
            <div className="footer-social">
              <a href="#" className="social-icon" data-testid="footer-linkedin">
                <Linkedin size={20} />
              </a>
              <a href="#" className="social-icon" data-testid="footer-github">
                <Github size={20} />
              </a>
              <a href="#" className="social-icon" data-testid="footer-twitter">
                <Twitter size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="footer-column">
            <h4 className="footer-heading">Quick Links</h4>
            <ul className="footer-links">
              <li><a href="#home" data-testid="footer-link-home">Home</a></li>
              <li><a href="#about" data-testid="footer-link-about">About Us</a></li>
              <li><a href="#services" data-testid="footer-link-services">Services</a></li>
              <li><a href="#portfolio" data-testid="footer-link-portfolio">Portfolio</a></li>
              <li><a href="#team" data-testid="footer-link-team">Team</a></li>
            </ul>
          </div>

          {/* Services */}
          <div className="footer-column">
            <h4 className="footer-heading">Services</h4>
            <ul className="footer-links">
              <li><a href="#services">Software Development</a></li>
              <li><a href="#services">Web Development</a></li>
              <li><a href="#services">Mobile Apps</a></li>
              <li><a href="#services">Cloud Solutions</a></li>
              <li><a href="#services">Deployment</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="footer-column">
            <h4 className="footer-heading">Contact</h4>
            <ul className="footer-contact">
              <li>
                <Mail size={16} />
                <a href="mailto:info@adjsdevelopers.com" data-testid="footer-email">
                  info@adjsdevelopers.com
                </a>
              </li>
              <li>
                <Phone size={16} />
                <a href="tel:+1234567890" data-testid="footer-phone">
                  +1 (234) 567-890
                </a>
              </li>
              <li>
                <MapPin size={16} />
                <span>San Francisco, CA</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p data-testid="footer-copyright">
            &copy; {new Date().getFullYear()} ADJS DEVELOPERS. All rights reserved.
          </p>
          <div className="footer-legal">
            <a href="#" data-testid="footer-privacy">Privacy Policy</a>
            <a href="#" data-testid="footer-terms">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};