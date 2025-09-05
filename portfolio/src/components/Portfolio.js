import React, { useState, useEffect } from 'react';
import { Github, Linkedin, Mail, Phone, MapPin, Download, ExternalLink, Code, Server, Database, Smartphone, ChevronDown, Menu, X, Briefcase, User, FileText, MessageSquare, Send } from 'lucide-react';
import './Portfolio.css';

const Portfolio = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'skills', 'experience', 'projects', 'contact'];
      const current = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      if (current) setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    setIsMenuOpen(false);
  };

  const skills = [
    { name: 'HTML & CSS', level: 95, icon: <Code className="skill-icon" /> },
    { name: 'JavaScript', level: 85, icon: <Code className="skill-icon" /> },
    { name: 'React.js', level: 80, icon: <Code className="skill-icon" /> },
    { name: 'Node.js', level: 80, icon: <Server className="skill-icon" /> },
    { name: 'Python', level: 70, icon: <Code className="skill-icon" /> },
    { name: 'MongoDB', level: 85, icon: <Database className="skill-icon" /> },
    { name: 'MySQL', level: 90, icon: <Database className="skill-icon" /> },
    { name: 'Git/GitHub', level: 72, icon: <Github className="skill-icon" /> },
    {name: 'DSA & Problem Soling', level: 70, icon: <Code className="skill-icon" /> },
  ];

  const experiences = [
    {
      title: "Full Stack Developer Intern",
      company: "Edunet Foundation, India",
      period: "Feb 2025 - Mar 2025",
      description: "Working on building responsive web applications using React and modern CSS. Collaborating with the design team to implement pixel-perfect UI components and integrate with backend APIs.",
      skills: ["React", "JavaScript", "CSS3", "Git", "Figma"]
    },
    {
      title: "Full Stack Developer Intern",
      company: "Levaze India",
      period: "Apr 2024 - June 2024",
      description: "Developed custom websites for small businesses and startups. Focused on creating responsive, user-friendly interfaces and optimizing website performance.",
      skills: ["HTML5", "CSS3", "JavaScript", "WordPress", "SEO"]
    },
    {
      title: "Frontend Web Developer",
      company: "IBM SKillsBuild ",
      period: "June 2024 - Aug 2024",
      description: "Collaborated with peers to build the college event management portal. Responsible for front-end implementation and user authentication system.",
      skills: ["JavaScript", "Bootstrap", "Firebase", "Team Collaboration"]
    }
  ];

  const projects = [
  {
    title: 'Stockest - Online Trading Practice Platform',
    image: 'stockest.png',
    description: 'A virtual trading simulator that allows users to practice stock investments with real-time market data. Features include portfolio tracking, performance analytics, and customizable trading strategies without financial risk.',
    tech: ['React', 'Node.js', 'MongoDB', 'Market Data API'],
    github: '#',
    live: '#'
  },
  {
    title: 'Meetup - Zoom Clone',
    image: 'meetup.png',
    description: 'A video conferencing web application with real-time communication features, screen sharing capabilities, and chat functionality. Designed for seamless virtual meetings with intuitive UI and minimal latency.',
    tech: ['React', 'Socket.io', 'WebRTC', 'Express'],
    github: '#',
    live: '#'
  },
  {
    title: 'UrbanEye - BMC Complaint Management System',
    image: 'urbaneye.png',
    description: 'A civic engagement platform for Mumbai residents to report municipal issues directly to BMC. Includes image upload capabilities, location tagging, real-time status tracking, and a public dashboard for transparency.',
    tech: ['React', 'Node.js', 'MongoDB', 'Google Maps API'],
    github: '#',
    live: '#'
  },
  {
    title: 'JobHunt - Online Job Portal',
    image: 'jobhunt.png',
    description: 'A comprehensive job search platform connecting employers and job seekers. Features include profile creation, resume builder, job recommendations based on skills, application tracking, and employer analytics dashboard.',
    tech: ['React', 'Express', 'MySQL', 'Redux'],
    github: '#',
    live: '#'
  }
];

const [isContactModalOpen, setIsContactModalOpen] = useState(false);

const openContactModal = () => {
  setIsContactModalOpen(true);
  document.body.style.overflow = 'hidden'; // Prevent scrolling when modal is open
};

const closeContactModal = () => {
  setIsContactModalOpen(false);
  document.body.style.overflow = 'auto'; // Re-enable scrolling
};

  const downloadCV = (detailed = false) => {
    // Define the filename based on whether it's detailed or basic CV
    const cvFileName = detailed ? "Nikhil_Pawar_Detailed_CV.pdf" : "Nikhil_Pawar_Resume.pdf";
    
    // Create a link element to trigger the download
    const link = document.createElement('a');
    link.href = `/${cvFileName}`; // Path relative to the public folder
    link.download = cvFileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="portfolio">
      {/* Navigation */}
      <nav className="navbar">
        <div className="nav-container">
          <div className="nav-content">
            <div className="logo">
              Nikhil Pawar
            </div>
            
            {/* Desktop Menu */}
            <div className="nav-menu desktop-menu">
              {['home', 'about', 'skills', 'experience', 'projects', 'contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item)}
                  className={`nav-link ${activeSection === item ? 'active' : ''}`}
                >
                  {item.charAt(0).toUpperCase() + item.slice(1)}
                </button>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <button
              className="mobile-menu-btn"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="menu-icon" /> : <Menu className="menu-icon" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="mobile-menu">
            <div className="mobile-menu-content">
              {['home', 'about', 'skills', 'experience', 'projects', 'contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item)}
                  className="mobile-nav-link"
                >
                  {item.charAt(0).toUpperCase() + item.slice(1)}
                </button>
              ))}
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="hero-section">
        <div className="hero-content">
          <div className="profile-image-container">
            <div className="profile-image-wrapper">
              <img 
                src="nikhil.jpeg" 
                alt="Nikhil Pawar" 
                className="profile-image"
              />
            </div>
          </div>
          
          <h1 className="hero-title">
            Nikhil Pawar
          </h1>
          
          <p className="hero-subtitle">
                IT Engineering Student
          </p>
          
          <p className="hero-description">
            Passionate about web development and emerging technologies. 
            Building innovative solutions with modern tech stack.
          </p>
          
          <div className="hero-buttons">
            <button
              onClick={() => scrollToSection('projects')}
              className="btn btn-primary"
            >
              View My Work
            </button>
            <button
              onClick={() => downloadCV(false)}
              className="btn btn-secondary"
            >
              <Download className="btn-icon" />
              Download CV
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className="btn btn-outline"
            >
              Get In Touch
            </button>
            <button
    onClick={openContactModal}
    className="btn btn-talk"
  >
    <MessageSquare className="btn-icon" />
    Let's Talk
  </button>
          </div>
          
            <div className="social-links">
              <a href="https://github.com/nik4912" 
                className="social-link" 
                target="_blank" 
                rel="noopener noreferrer">
                 <Github className="social-icon" />
             </a>
  <a href="https://www.linkedin.com/in/nikhil-pawar-a3a754259" 
     className="social-link" 
     target="_blank" 
     rel="noopener noreferrer">
    <Linkedin className="social-icon" />
  </a>
  <a href="mailto:np777781@gmail.com" 
     className="social-link">
    <Mail className="social-icon" />
  </a>
</div>
 </div>       
      </section>

      {/* About Section */}
      <section id="about" className="about-section">
        <div className="container">
          <h2 className="section-title">
            About Me
          </h2>
          
          <div className="about-content">
            <div className="about-text">
              <h3 className="about-subtitle">
                Hello! I'm Nikhil Pawar
              </h3>
              <p className="about-paragraph">
                I'm a third-year Information Technology Engineering student with a passion for 
                creating innovative web and mobile applications. My journey in tech started with 
                curiosity about how websites work, and it has evolved into a deep love for 
                problem-solving through code.
              </p>
              <p className="about-paragraph">
                I specialize in full-stack development using modern technologies like React, 
                Node.js, and various databases. I'm always eager to learn new technologies 
                and tackle challenging projects that push my boundaries.
              </p>
              <p className="about-paragraph">
                When I'm not coding, you can find me exploring new tech trends, contributing 
                to open-source projects, or working on personal projects that solve real-world problems.
              </p>
              
              <div className="contact-info">
                <div className="contact-item">
                  <MapPin className="contact-icon" />
                  <span>Mumbai, Maharashtra</span>
                </div>
                <div className="contact-item">
                  <Mail className="contact-icon" />
                  <span>np777781@example.com</span>
                </div>
              </div>
            </div>
            
            <div className="education-card">
              <div className="education-header">
                <h4 className="education-title">Education</h4>
                <button
                  onClick={() => downloadCV(true)}
                  className="btn btn-success btn-small"
                >
                  <Download className="btn-icon-small" />
                  Download Full CV
                </button>
              </div>
              <div className="education-content">
                <div className="education-item">
                  <h5 className="education-degree">Bachelor of Engineering - Information Technology</h5>
                  <p className="education-status">Padmabhushan Vasantdada Patil Pratishthan College of Engineering.</p>
                  <p className="education-status">Currently in Fourth Year</p>
                  <p className="education-status">CGPA : 7.9 </p>
                  <p className="education-period">2022 - 2026 (Expected)</p>
                </div>
              </div>
              <div className="education-content">
                <div className="education-item">
                  <h5 className="education-degree">HSC - 12th </h5>
                  <p className="education-status">Sharadashram Vidyamandir Jr. College.</p>
                  <p className="education-status">Percentage : 75.00 %</p>
                  <p className="education-period">2020 - 2022 </p>
                </div>
              </div>
              <div className="education-content">
                <div className="education-item">
                  <h5 className="education-degree">SSC - 10th</h5>
                  <p className="education-status">SSM Shivaji Vidyalaya</p>
                  <p className="education-status">Percentage : 91.60 %</p>
                  <p className="education-period">2020</p>
                </div>
              </div>
              
              <h4 className="interests-title">Interests</h4>
              <div className="interests-list">
                {['Web Development', 'AI/ML','Devops', 'Open Source', 'Git & Github'].map((interest) => (
                  <span key={interest} className="interest-tag">
                    {interest}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="skills-section">
        <div className="container">
          <h2 className="section-title">
            Skills & Technologies
          </h2>
          
          <div className="skills-grid">
            {skills.map((skill, index) => (
              <div key={skill.name} className="skill-card">
                <div className="skill-header">
                  <div className="skill-info">
                    <div className="skill-icon-wrapper">{skill.icon}</div>
                    <span className="skill-name">{skill.name}</span>
                  </div>
                  <span className="skill-percentage">{skill.level}%</span>
                </div>
                <div className="skill-bar">
                  <div 
                    className="skill-progress"
                    style={{ width: `${skill.level}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Work Experience Section */}
      <section id="experience" className="experience-section">
        <div className="container">
          <h2 className="section-title">
            Work Experience
          </h2>
          
          <div className="experience-timeline">
            {experiences.map((experience, index) => (
              <div key={index} className="experience-item">
                <div className="experience-card">
                  <div className="experience-header">
                    <h3 className="experience-title">{experience.title}</h3>
                    <p className="experience-company">{experience.company}</p>
                    <p className="experience-period">{experience.period}</p>
                  </div>
                  <p className="experience-description">
                    {experience.description}
                  </p>
                  <div className="experience-skills">
                    {experience.skills.map((skill, skillIndex) => (
                      <span key={skillIndex} className="tech-tag">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="projects-section">
        <div className="container">
          <h2 className="section-title">
            Featured Projects
          </h2>
          
          <div className="projects-grid">
            {projects.map((project, index) => (
              <div key={index} className="project-card">
                {/* Project Image */}
                <div className="project-image-container">
                  <img 
                    src={project.image} 
                    alt={project.title} 
                    className="project-image"
                  />
                  <div className="project-image-overlay"></div>
                </div>
                
                <h3 className="project-title">{project.title}</h3>
                <p className="project-description">{project.description}</p>
                
                <div className="tech-tags">
                  {project.tech.map((tech, techIndex) => (
                    <span key={techIndex} className="tech-tag">
                      {tech}
                    </span>
                  ))}
                </div>
                
                <div className="project-links">
                  <a 
                    href={project.github}
                    className="project-link project-link-secondary"
                  >
                    <Github className="project-link-icon" />
                    <span>Code</span>
                  </a>
                  <a 
                    href={project.live}
                    className="project-link project-link-primary"
                  >
                    <ExternalLink className="project-link-icon" />
                    <span>Live Demo</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
<section id="contact" className="contact-section">
  <div className="container contact-container">
    <h2 className="section-title">
      Let's Connect
    </h2>
    
    <p className="contact-description">
      I'm always interested in new opportunities and collaborations. 
      Feel free to reach out if you'd like to work together!
    </p>
    
    <div className="contact-grid">
      <div className="contact-card clickable" onClick={() => window.location.href = 'mailto:np777781@gmail.com'}>
        <Mail className="contact-card-icon" />
        <h3 className="contact-card-title">Email</h3>
        <p className="contact-card-text">np777781@gmail.com</p>
        <span className="contact-card-action">Click to send an email</span>
      </div>
      
      <div className="contact-card">
        <Phone className="contact-card-icon" />
        <h3 className="contact-card-title">Phone</h3>
        <p className="contact-card-text">+91 93215 27640</p>
        <span className="contact-card-action">Available weekdays 9am-5pm</span>
      </div>
      
      <div className="contact-card">
        <MapPin className="contact-card-icon" />
        <h3 className="contact-card-title">Location</h3>
        <p className="contact-card-text">Mumbai, Maharashtra</p>
        <span className="contact-card-action">Open to remote & local work</span>
      </div>
    </div>
    
    {/* Contact Form Modal */}
{isContactModalOpen && (
  <div className="contact-modal-overlay" onClick={closeContactModal}>
    <div className="contact-modal" onClick={(e) => e.stopPropagation()}>
      <button className="modal-close-btn" onClick={closeContactModal}>
        <X className="modal-close-icon" />
      </button>
      
      <h3 className="contact-form-title">Send Me a Message</h3>
      <form className="contact-form">
        <div className="form-group">
          <User className="form-icon" />
          <input type="text" placeholder="Your Name" className="form-input" required />
        </div>
        <div className="form-group">
          <Mail className="form-icon" />
          <input type="email" placeholder="Your Email" className="form-input" required />
        </div>
        <div className="form-group">
          <FileText className="form-icon" />
          <input type="text" placeholder="Subject" className="form-input" required />
        </div>
        <div className="form-group">
          <MessageSquare className="form-icon" />
          <textarea placeholder="Your Message" className="form-textarea" rows="5" required></textarea>
        </div>
        <button type="submit" className="form-submit">
          <Send className="form-submit-icon" />
          Send Message
        </button>
      </form>
    </div>
  </div>
)}
    <div className="contact-social">
      <a href="https://github.com/nik4912" 
         className="contact-social-link" 
         target="_blank" 
         rel="noopener noreferrer">
        <Github className="contact-social-icon" />
      </a>
      <a href="https://www.linkedin.com/in/nikhil-pawar-a3a754259" 
         className="contact-social-link" 
         target="_blank" 
         rel="noopener noreferrer">
        <Linkedin className="contact-social-icon" />
      </a>
      <a href="mailto:np777781@gmail.com" 
         className="contact-social-link">
        <Mail className="contact-social-icon" />
      </a>
    </div>
  </div>
</section>

      {/* Footer */}
     {/* Footer - Enhanced */}
<footer className="footer">
  <div className="footer-container">
    <div className="footer-main">
      <div className="footer-brand">
        <div className="footer-logo">Nikhil Pawar</div>
        <p className="footer-tagline">
          Building innovative web solutions with modern technologies
        </p>
        <div className="footer-social">
          <a 
            href="https://github.com/nik4912" 
            className="footer-social-link" 
            target="_blank" 
            rel="noopener noreferrer">
            <Github className="footer-social-icon" />
          </a>
          <a 
            href="https://www.linkedin.com/in/nikhil-pawar-a3a754259" 
            className="footer-social-link" 
            target="_blank" 
            rel="noopener noreferrer">
            <Linkedin className="footer-social-icon" />
          </a>
          <a 
            href="mailto:np777781@gmail.com" 
            className="footer-social-link">
            <Mail className="footer-social-icon" />
          </a>
        </div>
      </div>

      <div className="footer-links-container">
        <div className="footer-links-column">
          <h4 className="footer-links-title">Navigation</h4>
          <div className="footer-links">
            <a href="#home" className="footer-link">Home</a>
            <a href="#about" className="footer-link">About</a>
            <a href="#skills" className="footer-link">Skills</a>
            <a href="#experience" className="footer-link">Experience</a>
            <a href="#projects" className="footer-link">Projects</a>
            <a href="#contact" className="footer-link">Contact</a>
          </div>
        </div>
        
        <div className="footer-links-column">
          <h4 className="footer-links-title">Contact</h4>
          <div className="footer-contact-info">
            <div className="footer-contact-item">
              <Mail className="footer-contact-icon" />
              <span>np777781@gmail.com</span>
            </div>
            <div className="footer-contact-item">
              <Phone className="footer-contact-icon" />
              <span>+91 93215 27640</span>
            </div>
            <div className="footer-contact-item">
              <MapPin className="footer-contact-icon" />
              <span>Mumbai, Maharashtra</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div className="footer-divider"></div>
    
    <div className="footer-bottom">
      <p className="footer-copyright">
        © {new Date().getFullYear()} Nikhil Pawar. All rights reserved.
      </p>
      <div className="footer-signature">
        <span>Built with</span>
        <span className="footer-tech">React</span>
        <span>&</span>
        <span className="footer-tech">CSS3</span>
      </div>
    </div>
  </div>
</footer>
    </div>
  );
};

export default Portfolio;