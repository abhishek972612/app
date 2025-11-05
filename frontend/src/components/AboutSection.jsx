import { CheckCircle } from 'lucide-react';
import { useState, useEffect, useRef } from 'react';

export const AboutSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  return (
    <section 
      ref={sectionRef}
      id="about" 
      className={`about-section ${isVisible ? 'animate-visible' : ''}`} 
      data-testid="about-section"
    >
      <div className="section-container">
        <div className="section-header">
          <h2 className="section-title" data-testid="about-title">
            About <span className="gradient-text">ADJS DEVELOPERS</span>
          </h2>
          <p className="section-subtitle" data-testid="about-subtitle">
            Your Trusted Partner in Digital Transformation
          </p>
        </div>

        <div className="about-content">
          <div className="about-text">
            <p className="about-description" data-testid="about-description">
              ADJS DEVELOPERS is a forward-thinking software development agency specializing in 
              delivering cutting-edge solutions for education institutions, startups, and SMBs. 
              With expertise spanning software development, cloud deployment, and mobile applications, 
              we transform ideas into scalable digital products.
            </p>

            <div className="about-stats">
              <div className={`stat-card ${isVisible ? 'animate-scale-in' : ''}`} style={{ animationDelay: '0.2s' }} data-testid="stat-projects">
                <h3>100+</h3>
                <p>Projects Delivered</p>
              </div>
              <div className={`stat-card ${isVisible ? 'animate-scale-in' : ''}`} style={{ animationDelay: '0.4s' }} data-testid="stat-clients">
                <h3>50+</h3>
                <p>Happy Clients</p>
              </div>
              <div className={`stat-card ${isVisible ? 'animate-scale-in' : ''}`} style={{ animationDelay: '0.6s' }} data-testid="stat-experience">
                <h3>5+</h3>
                <p>Years Experience</p>
              </div>
            </div>
          </div>

          <div className="about-features">
            <div className="feature-item" data-testid="feature-quality">
              <CheckCircle className="feature-icon" />
              <div>
                <h4>Quality First</h4>
                <p>We maintain the highest standards in every project we deliver</p>
              </div>
            </div>
            <div className="feature-item" data-testid="feature-agile">
              <CheckCircle className="feature-icon" />
              <div>
                <h4>Agile Methodology</h4>
                <p>Fast, iterative development with continuous client collaboration</p>
              </div>
            </div>
            <div className="feature-item" data-testid="feature-support">
              <CheckCircle className="feature-icon" />
              <div>
                <h4>24/7 Support</h4>
                <p>Round-the-clock technical support and maintenance</p>
              </div>
            </div>
            <div className="feature-item" data-testid="feature-scalable">
              <CheckCircle className="feature-icon" />
              <div>
                <h4>Scalable Solutions</h4>
                <p>Built to grow with your business needs</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};