import { ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/button';

export const PortfolioSection = () => {
  const projects = [
    {
      title: 'EduTech Learning Platform',
      category: 'Education',
      description: 'Comprehensive learning management system for a leading educational institution with 10,000+ students.',
      tech: ['React', 'Node.js', 'MongoDB', 'AWS'],
      image: 'https://images.unsplash.com/photo-1501504905252-473c47e087f8?w=600&h=400&fit=crop'
    },
    {
      title: 'FinTech Mobile App',
      category: 'Startup',
      description: 'Secure mobile banking application with real-time transactions and analytics dashboard.',
      tech: ['React Native', 'Python', 'PostgreSQL', 'Azure'],
      image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=600&h=400&fit=crop'
    },
    {
      title: 'E-Commerce Platform',
      category: 'SMB',
      description: 'Scalable e-commerce solution with inventory management and payment gateway integration.',
      tech: ['Next.js', 'FastAPI', 'Redis', 'Stripe'],
      image: 'https://images.unsplash.com/photo-1557821552-17105176677c?w=600&h=400&fit=crop'
    },
    {
      title: 'Healthcare Management System',
      category: 'Enterprise',
      description: 'HIPAA-compliant patient management system with telemedicine capabilities.',
      tech: ['Angular', 'Java', 'MySQL', 'Docker'],
      image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=600&h=400&fit=crop'
    }
  ];

  return (
    <section id="portfolio" className="portfolio-section" data-testid="portfolio-section">
      <div className="section-container">
        <div className="section-header">
          <h2 className="section-title" data-testid="portfolio-title">
            Our <span className="gradient-text">Portfolio</span>
          </h2>
          <p className="section-subtitle" data-testid="portfolio-subtitle">
            Showcasing Excellence in Every Project
          </p>
        </div>

        <div className="portfolio-grid">
          {projects.map((project, index) => (
            <div 
              key={index} 
              className="portfolio-card" 
              data-testid={`portfolio-card-${index}`}
            >
              <div className="portfolio-image">
                <img src={project.image} alt={project.title} />
                <div className="portfolio-overlay">
                  <Button variant="ghost" className="view-project-btn">
                    <ExternalLink size={20} />
                    View Project
                  </Button>
                </div>
              </div>
              <div className="portfolio-content">
                <span className="portfolio-category">{project.category}</span>
                <h3 className="portfolio-title">{project.title}</h3>
                <p className="portfolio-description">{project.description}</p>
                <div className="portfolio-tech">
                  {project.tech.map((tech, idx) => (
                    <span key={idx} className="tech-tag">{tech}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};