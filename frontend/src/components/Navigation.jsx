import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';

export const Navigation = ({ onContactClick }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setMobileMenuOpen(false);
    }
  };

  return (
    <nav className={`navigation ${scrolled ? 'scrolled' : ''}`} data-testid="navigation">
      <div className="nav-container">
        <div className="nav-logo" onClick={() => scrollToSection('home')} data-testid="nav-logo">
          <span className="logo-text">ADJS</span>
          <span className="logo-accent">DEVELOPERS</span>
        </div>

        {/* Desktop Menu */}
        <div className="nav-links" data-testid="nav-links-desktop">
          <a onClick={() => scrollToSection('home')} data-testid="nav-home">Home</a>
          <a onClick={() => scrollToSection('about')} data-testid="nav-about">About</a>
          <a onClick={() => scrollToSection('services')} data-testid="nav-services">Services</a>
          <a onClick={() => scrollToSection('portfolio')} data-testid="nav-portfolio">Portfolio</a>
          <a onClick={() => scrollToSection('customers')} data-testid="nav-customers">Customers</a>
          <Button 
            className="nav-cta" 
            onClick={onContactClick}
            data-testid="nav-contact-btn"
          >
            Contact Us
          </Button>
        </div>

        {/* Mobile Menu Toggle */}
        <button 
          className="mobile-menu-toggle" 
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          data-testid="mobile-menu-toggle"
        >
          {mobileMenuOpen ? '✕' : '☰'}
        </button>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="mobile-menu" data-testid="mobile-menu">
            <a onClick={() => scrollToSection('home')} data-testid="mobile-nav-home">Home</a>
            <a onClick={() => scrollToSection('about')} data-testid="mobile-nav-about">About</a>
            <a onClick={() => scrollToSection('services')} data-testid="mobile-nav-services">Services</a>
            <a onClick={() => scrollToSection('portfolio')} data-testid="mobile-nav-portfolio">Portfolio</a>
            <a onClick={() => scrollToSection('customers')} data-testid="mobile-nav-customers">Customers</a>
            <Button 
              className="nav-cta" 
              onClick={onContactClick}
              data-testid="mobile-nav-contact-btn"
            >
              Contact Us
            </Button>
          </div>
        )}
      </div>
    </nav>
  );
};