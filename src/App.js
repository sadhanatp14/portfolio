import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
        }
      });
    }, observerOptions);

    const sections = document.querySelectorAll('section');
    sections.forEach((section) => {
      observer.observe(section);
    });

    return () => {
      sections.forEach((section) => {
        observer.unobserve(section);
      });
    };
  }, []);

  const scrollToSection = (section) => {
    setActiveSection(section);
    document.getElementById(section)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="App">
      {/* Navigation */}
      <nav className="navbar">
        <div className="nav-container">
          <div className="nav-logo">
            <span className="logo-text">Sadhana T P</span>
          </div>
          <ul className="nav-menu">
            <li className="nav-item">
              <button onClick={() => scrollToSection('home')} className={activeSection === 'home' ? 'active' : ''}>Home</button>
            </li>
            <li className="nav-item">
              <button onClick={() => scrollToSection('about')} className={activeSection === 'about' ? 'active' : ''}>About</button>
            </li>
            <li className="nav-item">
              <button onClick={() => scrollToSection('education')} className={activeSection === 'education' ? 'active' : ''}>Education</button>
            </li>
            <li className="nav-item">
              <button onClick={() => scrollToSection('experience')} className={activeSection === 'experience' ? 'active' : ''}>Experience</button>
            </li>
            <li className="nav-item">
              <button onClick={() => scrollToSection('projects')} className={activeSection === 'projects' ? 'active' : ''}>Projects</button>
            </li>
            <li className="nav-item">
              <button onClick={() => scrollToSection('publications')} className={activeSection === 'publications' ? 'active' : ''}>Publications</button>
            </li>
            <li className="nav-item">
              <button onClick={() => scrollToSection('skills')} className={activeSection === 'skills' ? 'active' : ''}>Skills</button>
            </li>
          </ul>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="hero">
        <div className="hero-content">
          <h1>Sadhana T P</h1>
          <p className="hero-subtitle">AI/ML Engineer | Full Stack Developer</p>
          <p className="hero-description">Building intelligent solutions with a passion for innovation and excellence</p>
          <div className="hero-links">
            <a href="mailto:sadhana.aquaris@gmail.com" className="btn btn-primary">Get in Touch</a>
            <a href="https://github.com/sadhanatp14" target="_blank" rel="noopener noreferrer" className="btn btn-secondary">GitHub</a>
            <a href="https://www.linkedin.com/in/sadhana-t-p-05756234a" target="_blank" rel="noopener noreferrer" className="btn btn-secondary">LinkedIn</a>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="about section animate-fadeInUp">
        <div className="container">
          <h2 className="section-title">About Me</h2>
          <div className="about-content">
            <div className="flip-card">
              <div className="flip-card-inner">
                <div className="flip-card-front">
                  <h3>Academic Journey</h3>
                </div>
                <div className="flip-card-back">
                  <p>
                    I'm a B.Tech student in Computer Science and Engineering at Amrita Vishwa Vidyapeetham, Coimbatore, with a CGPA of 9.29. 
                    With a strong foundation in core computer science concepts including data structures, algorithms, and advanced databases, 
                    I've developed expertise in AI/ML, web development, and embedded systems.
                  </p>
                </div>
              </div>
            </div>
            
            <div className="flip-card">
              <div className="flip-card-inner">
                <div className="flip-card-front">
                  <h3>Achievements & Recognition</h3>
                </div>
                <div className="flip-card-back">
                  <p>
                    Recognized as a District & State Level Player in Silambam (Martial Art), I've developed exceptional discipline and focus. 
                    Served as Sports Team Captain, leading school sports teams in intra-school competitions. My dedication to excellence extends 
                    beyond academics—I've demonstrated leadership, determination, and sportsmanship in all endeavors.
                  </p>
                </div>
              </div>
            </div>

            <div className="flip-card">
              <div className="flip-card-inner">
                <div className="flip-card-front">
                  <h3>Organizational Involvement</h3>
                </div>
                <div className="flip-card-back">
                  <p>
                    Currently serving as an R&D member in the Tensor AI Club (07/2025 - Present), contributing to cutting-edge AI research and development. 
                    Previously volunteered as a Community Volunteer with the National Service Scheme (NSS) from 06/2024 - 06/2025, demonstrating commitment 
                    to social responsibility and community development.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section id="education" className="education section animate-slideInLeft">
        <div className="container">
          <h2 className="section-title">Education</h2>
          <div className="timeline">
            <div className="timeline-item">
              <div className="timeline-marker"></div>
              <div className="timeline-content">
                <h3>B.Tech in Computer Science and Engineering</h3>
                <p className="institution">Amrita Vishwa Vidyapeetham, Coimbatore</p>
                <p className="year">2023 - Present</p>
                <p className="details"><strong>CGPA:</strong> 9.29 | <strong>Roll No.:</strong> CB.SC.U4CSE23441</p>
              </div>
            </div>

            <div className="timeline-item">
              <div className="timeline-marker"></div>
              <div className="timeline-content">
                <h3>Senior Secondary Education (CBSE)</h3>
                <p className="institution">Nava Bharath Rank School</p>
                <p className="year">2021 - 2023</p>
                <p className="details"><strong>Percentage:</strong> 96.2%</p>
              </div>
            </div>

            <div className="timeline-item">
              <div className="timeline-marker"></div>
              <div className="timeline-content">
                <h3>Secondary Education (CBSE)</h3>
                <p className="institution">Nava Bharath Rank School</p>
                <p className="year">2021</p>
                <p className="details"><strong>Percentage:</strong> 98.4%</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="experience section animate-slideInRight">
        <div className="container">
          <h2 className="section-title">Experience</h2>
          <div className="experience-grid">
            <div className="experience-card">
              <div className="experience-header">
                <h3>Project Intern</h3>
                <span className="date">08/2025 – 10/2025</span>
              </div>
              <p className="company">Infosys Springboard</p>
              <ul className="experience-description">
                <li>Worked on OpenDeepResearcher, an AI research assistant leveraging LLMs and agentic workflows</li>
                <li>Contributed to Planner, Searcher, and Writer agents for structured, citation-aware summaries</li>
                <li>Implemented web search integration for comprehensive research synthesis</li>
              </ul>
            </div>

            <div className="experience-card">
              <div className="experience-header">
                <h3>Virtual Intern – AI/ML</h3>
                <span className="date">07/2025</span>
              </div>
              <p className="company">Education New Zealand | DESTRO</p>
              <ul className="experience-description">
                <li>Collaborated with a global team on real-world business challenge solutions</li>
                <li>Applied NLP and Machine Learning for AI-driven problem solving</li>
                <li>Designed client-focused solutions for New Zealand experiential marketing firm</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="projects section animate-zoomIn">
        <div className="container">
          <h2 className="section-title">Projects</h2>
          <div className="carousel-wrapper">
            <div className="carousel-track">
              <div className="project-card">
                <h3>CowKin</h3>
                <p className="project-subtitle">Smart Cattle Behavior Monitoring</p>
                <p className="project-description">
                  Sony-funded research team project. Developed and deployed a quantized CNN-LSTM model on the Sony Spresense for real-time IMU-based cow behavior classification and early anomaly detection. Implemented an end-to-end pipeline including sensor data preprocessing, sliding-window inference, and majority-voting for robust, low-latency predictions in resource-constrained environments.
                </p>
                <div className="project-tech">
                  <span>Python</span>
                  <span>TensorFlow/Keras</span>
                  <span>Numpy</span>
                  <span>Pandas</span>
                  <span>C/C++</span>
                  <span>Sony Spresense</span>
                </div>
                <div className="project-nda">NDA – Confidential</div>
              </div>

              <div className="project-card">
                <h3>PillPal</h3>
                <p className="project-subtitle">AI-Powered Pharmacist's Assistant</p>
                <p className="project-description">
                  Developed an AI-powered pharmacist assistant that automates prescription processing using OCR and language models, verifies medicine stock, and recommends alternatives when prescribed drugs are unavailable.
                </p>
                <div className="project-tech">
                  <span>Python</span>
                  <span>Flask</span>
                  <span>Gemini LLM API</span>
                  <span>Google Cloud Vision OCR</span>
                  <span>NLP</span>
                </div>
                <a href="https://github.com/sadhanatp14/PillPal_PharmacistAssistant" target="_blank" rel="noopener noreferrer" className="project-link">
                  <i className="github-icon">GitHub</i>
                </a>
              </div>

              <div className="project-card">
                <h3>VeraChat</h3>
                <p className="project-subtitle">AI-Powered Fact Verification Chatbot</p>
                <p className="project-description">
                  VeraChat is an intelligent web-based chatbot that verifies the authenticity of claims using Google Gemini 2.5 Pro for real-time AI fact-checking, with an offline fallback powered by BART-Large-MNLI zero-shot classification. It provides users with a label (Real/Fake), a rationale, and a trust score to explain the reasoning behind each decision.
                </p>
                <div className="project-tech">
                  <span>Flask</span>
                  <span>JavaScript</span>
                  <span>Transformers</span>
                  <span>torch</span>
                  <span>google-generativeai</span>
                </div>
                <a href="https://github.com/sadhanatp14/VeraChat" target="_blank" rel="noopener noreferrer" className="project-link">
                  <i className="github-icon">GitHub</i>
                </a>
              </div>

              <div className="project-card">
                <h3>InvenTrack</h3>
                <p className="project-subtitle">Shelf Restock Prediction System</p>
                <p className="project-description">
                  Built a machine learning–based web app to predict inventory restocking needs using sales trends and inventory data. Implemented time-based features and a demand forecasting model to flag restock alerts, with a focus on reducing waste and enabling future integration of real-time signals like weather and Google Trends.
                </p>
                <div className="project-tech">
                  <span>Python</span>
                  <span>Pandas</span>
                  <span>NumPy</span>
                  <span>Scikit-learn</span>
                  <span>Streamlit</span>
                  <span>Matplotlib</span>
                </div>
                <a href="https://github.com/sadhanatp14" target="_blank" rel="noopener noreferrer" className="project-link">
                  <i className="github-icon">GitHub</i>
                </a>
              </div>

              <div className="project-card">
                <h3>SakhiCircle</h3>
                <p className="project-subtitle">AI-Powered FinTech Dashboard for Rural SHGs</p>
                <p className="project-description">
                  Developed a credit scoring platform for Self-Help Groups using FastAPI and React, featuring a Random Forest model with SHAP Explainable AI to provide transparent risk assessments. Integrated role-based governance, MongoDB data persistence, and voice-input support to bridge the gap between informal rural savings groups and formal banking institutions.
                </p>
                <div className="project-tech">
                  <span>React</span>
                  <span>Tailwind CSS</span>
                  <span>SHAP</span>
                  <span>Python FastAPI</span>
                  <span>MongoDB</span>
                  <span>Scikit-Learn</span>
                  <span>JWT-based Auth</span>
                </div>
                <a href="https://github.com/Kokul24/TheHackHub" target="_blank" rel="noopener noreferrer" className="project-link">
                  <i className="github-icon">GitHub</i>
                </a>
              </div>

              <div className="project-card">
                <h3>FairWatt</h3>
                <p className="project-subtitle">IoT-Enabled Smart Energy Tracker for Equitable Billing</p>
                <p className="project-description">
                  Developed an STM32-based embedded system to monitor real-time electricity consumption (V, I, P) in shared living spaces. Implemented an automated billing engine in Embedded C with I2C-LCD visualization to ensure transparent, usage-based cost distribution.
                </p>
                <div className="project-tech">
                  <span>STM32F401RE (Cortex-M4)</span>
                  <span>ACS712 and ZMPT101B Sensors</span>
                  <span>I2C</span>
                  <span>Embedded C</span>
                  <span>Keil µVision</span>
                </div>
                <a href="https://github.com/ReenuLK/Smart_Electricity_Usage_Tracker_for_Shared_Living_Spaces" target="_blank" rel="noopener noreferrer" className="project-link">
                  <i className="github-icon">GitHub</i>
                </a>
              </div>
              
            </div>
          </div>
        </div>
      </section>

      {/* Publications Section */}
      <section id="publications" className="publications section animate-slideInLeft">
        <div className="container">
          <h2 className="section-title">Publications</h2>
          <div className="publications-grid">
            <div className="publication-card">
              <h3>ATM Interface for Kids</h3>
              <p className="isbn"><strong>ISBN:</strong> 978-93-5996-406-5</p>
              <p className="publication-description">
                Designed a child-friendly ATM interface to enhance financial literacy among children aged 7-12. 
                Presented at the National Level Conference on Emerging Technologies in Engineering and Medicine (INNOVISTA'23).
              </p>
              <div className="conference-badge">National Level Conference - INNOVISTA'23</div>
            </div>

            <div className="publication-card">
              <h3>EcoTile: Modular Smart Tiles</h3>
              <p className="isbn"><strong>ISBN:</strong> 978-93-342-2480-1</p>
              <p className="publication-description">
                EcoTile is a smart energy solution that converts footsteps into electricity using piezoelectric technology 
                for efficient power management. Presented at the National Conference on Innovations in Sustainable Materials (NCISM - 2025).
              </p>
              <div className="conference-badge">National Conference - NCISM 2025</div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="skills section animate-slideInRight">
        <div className="container">
          <h2 className="section-title">Technical Skills</h2>
          <div className="skills-grid">
            <div className="skill-category">
              <h3>Programming Languages</h3>
              <div className="skill-list">
                <span className="skill-tag">Java</span>
                <span className="skill-tag">Python</span>
                <span className="skill-tag">C/C++</span>
                <span className="skill-tag">MySQL</span>
                <span className="skill-tag">Haskell</span>
              </div>
            </div>

            <div className="skill-category">
              <h3>Frameworks & Libraries</h3>
              <div className="skill-list">
                <span className="skill-tag">TensorFlow</span>
                <span className="skill-tag">PyTorch</span>
                <span className="skill-tag">NumPy</span>
                <span className="skill-tag">Pandas</span>
                <span className="skill-tag">Scikit-learn</span>
                <span className="skill-tag">OpenCV</span>
              </div>
            </div>

            <div className="skill-category">
              <h3>Core Competencies</h3>
              <div className="skill-list">
                <span className="skill-tag">Data Structures</span>
                <span className="skill-tag">Algorithms</span>
                <span className="skill-tag">DBMS</span>
                <span className="skill-tag">OOP</span>
                <span className="skill-tag">Operating Systems</span>
              </div>
            </div>

            <div className="skill-category">
              <h3>Web Development</h3>
              <div className="skill-list">
                <span className="skill-tag">HTML</span>
                <span className="skill-tag">CSS</span>
                <span className="skill-tag">JavaScript</span>
              </div>
            </div>

            <div className="skill-category">
              <h3>AI & Machine Learning</h3>
              <div className="skill-list">
                <span className="skill-tag">Natural Language Processing</span>
                <span className="skill-tag">Computer Vision</span>
                <span className="skill-tag">RAG</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="contact section animate-fadeInUp">
        <div className="container">
          <h2 className="section-title">Get In Touch</h2>
          <div className="contact-content">
            <p>I'm always interested in hearing about new opportunities and interesting projects.</p>
            <div className="contact-links">
              <a href="mailto:sadhana.aquaris@gmail.com" className="contact-link">
                <span className="label">Email:</span> sadhana.aquaris@gmail.com
              </a>
              <a href="tel:+919345987025" className="contact-link">
                <span className="label">Phone:</span> +91-9345987025
              </a>
              <a href="https://github.com/sadhanatp14" target="_blank" rel="noopener noreferrer" className="contact-link">
                <span className="label">GitHub:</span> sadhanatp14
              </a>
              <a href="https://www.linkedin.com/in/sadhana-t-p-05756234a" target="_blank" rel="noopener noreferrer" className="contact-link">
                <span className="label">LinkedIn:</span> sadhana-t-p
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>&copy; 2025 Sadhana T P. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
