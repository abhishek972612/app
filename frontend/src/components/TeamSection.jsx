import { Linkedin, Github, Mail } from 'lucide-react';

export const TeamSection = () => {
  const team = [
    {
      name: 'Alex Johnson',
      role: 'Chief Technology Officer',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop',
      bio: '15+ years in software architecture'
    },
    {
      name: 'Sarah Williams',
      role: 'Lead Full-Stack Developer',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop',
      bio: 'Expert in React, Node.js & Cloud'
    },
    {
      name: 'Michael Chen',
      role: 'Mobile Development Lead',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop',
      bio: 'Specialized in React Native & Flutter'
    },
    {
      name: 'Emily Rodriguez',
      role: 'DevOps Engineer',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop',
      bio: 'Cloud infrastructure & automation expert'
    }
  ];

  return (
    <section id="team" className="team-section" data-testid="team-section">
      <div className="section-container">
        <div className="section-header">
          <h2 className="section-title" data-testid="team-title">
            Meet Our <span className="gradient-text">Team</span>
          </h2>
          <p className="section-subtitle" data-testid="team-subtitle">
            Talented Professionals Driving Innovation
          </p>
        </div>

        <div className="team-grid">
          {team.map((member, index) => (
            <div 
              key={index} 
              className="team-card" 
              data-testid={`team-card-${index}`}
            >
              <div className="team-image-wrapper">
                <img src={member.image} alt={member.name} className="team-image" />
              </div>
              <div className="team-info">
                <h3 className="team-name">{member.name}</h3>
                <p className="team-role">{member.role}</p>
                <p className="team-bio">{member.bio}</p>
                <div className="team-social">
                  <a href="#" className="social-link" data-testid={`linkedin-${index}`}>
                    <Linkedin size={18} />
                  </a>
                  <a href="#" className="social-link" data-testid={`github-${index}`}>
                    <Github size={18} />
                  </a>
                  <a href="#" className="social-link" data-testid={`email-${index}`}>
                    <Mail size={18} />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};