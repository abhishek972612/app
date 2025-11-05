import { Code, Cloud, Smartphone, Server, Layers, Globe } from 'lucide-react';

export const ServicesSection = () => {
  const services = [
    {
      icon: Code,
      title: 'Software Development',
      description: 'Custom software solutions tailored to your business needs with modern technologies and best practices.',
      features: ['Custom Applications', 'API Development', 'System Integration']
    },
    {
      icon: Globe,
      title: 'Web Development',
      description: 'Responsive, fast, and SEO-optimized websites that deliver exceptional user experiences.',
      features: ['React & Next.js', 'E-commerce', 'CMS Solutions']
    },
    {
      icon: Smartphone,
      title: 'Mobile App Development',
      description: 'Native and cross-platform mobile applications for iOS and Android with seamless performance.',
      features: ['React Native', 'iOS & Android', 'Cross-Platform']
    },
    {
      icon: Cloud,
      title: 'Cloud Solutions',
      description: 'Scalable cloud infrastructure and migration services for optimal performance and cost efficiency.',
      features: ['AWS & Azure', 'Cloud Migration', 'Infrastructure Setup']
    },
    {
      icon: Server,
      title: 'Software Deployment',
      description: 'Automated CI/CD pipelines and deployment strategies for reliable software releases.',
      features: ['CI/CD Pipeline', 'DevOps', 'Automated Testing']
    },
    {
      icon: Layers,
      title: 'Cloud Deployment',
      description: 'Expert deployment and management of applications on leading cloud platforms.',
      features: ['Kubernetes', 'Docker', 'Serverless']
    }
  ];

  return (
    <section id="services" className="services-section" data-testid="services-section">
      <div className="section-container">
        <div className="section-header">
          <h2 className="section-title" data-testid="services-title">
            Our <span className="gradient-text">Services</span>
          </h2>
          <p className="section-subtitle" data-testid="services-subtitle">
            Comprehensive Solutions for Your Digital Journey
          </p>
        </div>

        <div className="services-grid">
          {services.map((service, index) => {
            const IconComponent = service.icon;
            return (
              <div 
                key={index} 
                className="service-card" 
                data-testid={`service-card-${index}`}
              >
                <div className="service-icon">
                  <IconComponent size={32} />
                </div>
                <h3 className="service-title">{service.title}</h3>
                <p className="service-description">{service.description}</p>
                <ul className="service-features">
                  {service.features.map((feature, idx) => (
                    <li key={idx}>{feature}</li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};