import { Star, Quote } from 'lucide-react';
import { useState, useEffect, useRef } from 'react';

export const TrustedCustomers = () => {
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

  const clients = [
    {
      name: 'TechEdu University',
      logo: 'https://images.unsplash.com/photo-1599305445671-ac291c95aaa9?w=200&h=80&fit=crop',
      category: 'Education'
    },
    {
      name: 'StartupHub Inc',
      logo: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=200&h=80&fit=crop',
      category: 'Startup'
    },
    {
      name: 'CloudFirst Solutions',
      logo: 'https://images.unsplash.com/photo-1614064641938-3bbee52942c7?w=200&h=80&fit=crop',
      category: 'SMB'
    },
    {
      name: 'Global Learning Academy',
      logo: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=200&h=80&fit=crop',
      category: 'Education'
    },
    {
      name: 'InnovateTech',
      logo: 'https://images.unsplash.com/photo-1620288650929-51351b3c4f52?w=200&h=80&fit=crop',
      category: 'Startup'
    },
    {
      name: 'RetailPro Systems',
      logo: 'https://images.unsplash.com/photo-1626785774573-4b799315345d?w=200&h=80&fit=crop',
      category: 'SMB'
    }
  ];

  const testimonials = [
    {
      name: 'Dr. Sarah Mitchell',
      position: 'Dean of Technology',
      company: 'TechEdu University',
      rating: 5,
      text: 'ADJS DEVELOPERS transformed our learning management system. Their expertise in educational technology is unmatched. The platform now serves 10,000+ students seamlessly.',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop'
    },
    {
      name: 'James Anderson',
      position: 'CTO',
      company: 'StartupHub Inc',
      rating: 5,
      text: 'Working with ADJS was a game-changer for our startup. They delivered a robust, scalable platform ahead of schedule. Their cloud deployment expertise saved us significant costs.',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop'
    },
    {
      name: 'Lisa Chen',
      position: 'Operations Director',
      company: 'RetailPro Systems',
      rating: 5,
      text: 'The e-commerce solution ADJS developed has increased our sales by 300%. Their attention to detail and ongoing support is exceptional. Highly recommend!',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop'
    }
  ];

  return (
    <section 
      ref={sectionRef}
      id="customers" 
      className={`trusted-customers-section ${isVisible ? 'fade-in' : ''}`} 
      data-testid="customers-section"
    >
      <div className="section-container">
        <div className="section-header">
          <h2 className="section-title" data-testid="customers-title">
            Our <span className="gradient-text">Trusted Customers</span>
          </h2>
          <p className="section-subtitle" data-testid="customers-subtitle">
            Trusted by Leading Organizations Worldwide
          </p>
        </div>

        {/* Client Logos */}
        <div className="clients-logo-section">
          <div className="clients-grid">
            {clients.map((client, index) => (
              <div 
                key={index} 
                className={`client-logo-card animate-slide-up`}
                style={{ animationDelay: `${index * 0.1}s` }}
                data-testid={`client-logo-${index}`}
              >
                <div className="client-logo-wrapper">
                  <img src={client.logo} alt={client.name} />
                  <div className="client-overlay">
                    <span className="client-name">{client.name}</span>
                    <span className="client-category">{client.category}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Testimonials */}
        <div className="testimonials-section">
          <h3 className="testimonials-heading" data-testid="testimonials-heading">
            What Our Clients Say
          </h3>
          <div className="testimonials-grid">
            {testimonials.map((testimonial, index) => (
              <div 
                key={index} 
                className={`testimonial-card animate-fade-in`}
                style={{ animationDelay: `${index * 0.2}s` }}
                data-testid={`testimonial-card-${index}`}
              >
                <Quote className="quote-icon" />
                <div className="testimonial-stars">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} size={16} fill="#00d1ff" color="#00d1ff" />
                  ))}
                </div>
                <p className="testimonial-text">{testimonial.text}</p>
                <div className="testimonial-author">
                  <img src={testimonial.avatar} alt={testimonial.name} className="author-avatar" />
                  <div className="author-info">
                    <h4 className="author-name">{testimonial.name}</h4>
                    <p className="author-position">{testimonial.position}</p>
                    <p className="author-company">{testimonial.company}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
