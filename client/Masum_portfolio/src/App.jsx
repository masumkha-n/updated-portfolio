import { useEffect, useState } from "react";
import "./index.css";
const API_URL = import.meta.env.VITE_API_URL;
function App() {
  const [projects, setProjects] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });

  useEffect(() => {
    // Replace with your actual API endpoint if needed
    fetch(`${API_URL}/projects`)
      .then((res) => res.json())
      .then((data) => {
        setProjects(data);
        setIsLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setIsLoading(false);
      });
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch(`${API_URL}/contact`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(formData)
      });

      const data = await response.json();
      alert(data.message || data.error);

      if (response.ok) {
        setFormData({ name: "", email: "", message: "" });
      }
    } catch (err) {
      alert("Something went wrong. Please try again.");
    }
  };

  return (
    <>
      {/* 3D Floating CSE Background Layer */}
      <div className="bg-floats">
        <div className="float-icon icon-1">💻</div>
        <div className="float-icon icon-2">🎧</div>
        <div className="float-icon icon-3">⌨️</div>
        <div className="float-icon icon-4">🖱️</div>
        <div className="float-icon icon-5">👓</div>
        <div className="float-icon icon-6">📓</div>
        <div className="float-icon icon-7">🖊️</div>
        <div className="float-icon icon-8">🖥️</div>
        <div className="float-icon icon-9">☕</div>
      </div>

      <div className="container">
        {/* Navigation */}
        <nav className="navbar">
          <h2 style={{ color: 'var(--text-h)', margin: 0 }}>MK.</h2>
          <div className="nav-links">
            <a href="#about">About</a>
            <a href="#skills">Skills</a>
            <a href="#projects">Projects</a>
            <a href="#research">Research</a>
            <a href="#experience">Experience</a>
            <a href="#achievements">Achievements</a>
            <a href="#contact">Contact</a>
          </div>
        </nav>

        {/* Main Hero & Decorative Center */}
        <div id="center">
          <section className="hero">
            <div className="counter">
              LAUNCHED PROJECTS: {isLoading ? "..." : projects.length}
            </div>
            
            <h1>Masum Khan</h1>
            <p style={{ letterSpacing: '2px', textTransform: 'uppercase', color: 'var(--accent-cyan)' }}>
              Creative Technologist | Problem Solver
            </p>
          </section>

          {/* Glassmorphic Card Grouping */}
          <div id="next-steps">
            <div id="docs">
              <h3 style={{ color: 'var(--text-h)', marginBottom: '16px' }}>About Me</h3>
              <p>
                I am a computer science student specializing in software development, 
                building scalable applications, and engineering digital experiences that bridge design and complex code.
              </p>
            </div>
            
            <div>
              <h3 style={{ color: 'var(--text-h)', marginBottom: '16px' }}>Tech Stack</h3>
              <ul className="skills-list">
                <li>JavaScript</li>
                <li>React</li>
                <li>Express</li>
                <li>Node.js</li>
                <li>HTML5 / CSS3</li>
              </ul>
            </div>
          </div>
        </div>

        <div id="spacer">
          <div className="ticks"></div>
        </div>

        {/* Projects Grid */}
        <section id="projects" className="section-spacing">
          <h2 className="section-title">Featured Work</h2>
          
          {isLoading ? (
            <div style={{ textAlign: 'center', color: 'var(--accent-cyan)' }}>Initializing projects...</div>
          ) : (
            <div className="projects-grid">
              {projects.map((project) => (
                <div className="project-card" key={project.id}>
                  <h3 style={{ color: 'var(--text-h)', marginTop: 0 }}>{project.title}</h3>
                  <p>{project.description}</p>
                  <div style={{ margin: '20px 0', fontSize: '14px', color: 'var(--accent-magenta)' }}>
                    <strong>Tech:</strong> {project.tech?.join(", ") || "N/A"}
                  </div>
                  
                  <div style={{ display: 'flex', gap: '10px', marginTop: 'auto' }}>
                    <a 
                      href={project.github} 
                      target="_blank" 
                      rel="noreferrer"
                      className="card-btn btn-outline"
                    >
                      GitHub
                    </a>
                    <a 
                      href={project.demo} 
                      target="_blank" 
                      rel="noreferrer"
                      className="card-btn btn-solid"
                    >
                      Live Demo
                    </a>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* --- NEW: Research Section --- */}
        <section id="research" className="section-spacing">
          <h2 className="section-title">Research & Exploration</h2>
          <p style={{ textAlign: 'center', marginBottom: '40px' }}>
            Focused on AI, learning systems, and responsible innovation.
          </p>
          <div className="info-grid">
            <div className="glass-card">
              <h3 className="card-title">Research Interests</h3>
              <ul className="neon-list">
                <li>Computer Vision & Image Processing</li>
                <li>Machine Learning & Deep Learning</li>
                <li>Human-Computer Interaction</li>
                <li>Responsible AI & Ethics</li>
              </ul>
            </div>
            <div className="glass-card">
              <h3 className="card-title">Current Learning</h3>
              <ul className="neon-list">
                <li>Advanced Neural Network Architectures</li>
                <li>System Design & Scalability</li>
                <li>Cloud Deployment Workflows</li>
              </ul>
            </div>
            <div className="glass-card">
              <h3 className="card-title">Future Goals</h3>
              <ul className="neon-list">
                <li>Contribute to open-source software</li>
                <li>Build impactful intelligent systems</li>
                <li>Pursue advanced graduate studies</li>
              </ul>
            </div>
          </div>
        </section>

        {/* --- NEW: Experience Section --- */}
        <section id="experience" className="section-spacing">
          <h2 className="section-title">Experience Journey</h2>
          <div className="glass-card experience-card">
            <div className="timeline-item">
              <div className="timeline-badge badge-magenta">PRESENT</div>
              <h3 className="timeline-title">Research & Development Focus</h3>
              <p>Exploring computer vision and applied machine learning through intensive project-based learning and experimentation.</p>
            </div>
            
            <div className="timeline-item">
              <div className="timeline-badge badge-cyan">ONGOING</div>
              <h3 className="timeline-title">Teaching & Mentorship</h3>
              <p>Supporting peers through knowledge sharing, collaborative problem solving, and moderating technical discussions on campus.</p>
            </div>

            <div className="timeline-item">
              <div className="timeline-badge badge-cyan">ONGOING</div>
              <h3 className="timeline-title">Volunteer Activities</h3>
              <p>Contributing to community learning by helping others grow through accessible technology resources and coding bootcamps.</p>
            </div>
          </div>
        </section>

        {/* --- NEW: Achievements Section --- */}
        <section id="achievements" className="section-spacing">
          <h2 className="section-title">Achievements</h2>
          <div className="info-grid">
            <div className="glass-card achievement-card">
              <div className="achievement-icon">🏆</div>
              <h3 className="card-title">Hackathon Excellence</h3>
              <p>Ranked in the top tiers at regional coding competitions for building innovative, AI-driven accessibility tools.</p>
            </div>
            <div className="glass-card achievement-card">
              <div className="achievement-icon">📜</div>
              <h3 className="card-title">Certifications</h3>
              <p>Completed industry-standard professional certifications in Front-End Web Development and Cloud Computing foundations.</p>
            </div>
            <div className="glass-card achievement-card">
              <div className="achievement-icon">⭐</div>
              <h3 className="card-title">Academic Milestones</h3>
              <p>Maintained a track record of academic excellence with multiple project showcases and departmental honors.</p>
            </div>
          </div>
        </section>

        {/* Contact Form Section */}
        <section id="contact" className="section-spacing" style={{ paddingBottom: '80px' }}>
          <h2 className="section-title">Initiate Contact</h2>
          <form className="contact-form" onSubmit={handleSubmit}>
            
            {/* Holographic Cat */}
            <div className="cat-container">
              <div className="cat-tail"></div>
              <div className="cat-body"></div>
              <div className="cat-head">
                <div className="cat-face">
                  <div className="cat-eyes"></div>
                </div>
              </div>
            </div>

            <input
              type="text"
              name="name"
              placeholder="System Alias (Your Name)"
              value={formData.name}
              onChange={handleChange}
              required
            />
            <input
              type="email"
              name="email"
              placeholder="Secure Comm Link (Your Email)"
              value={formData.email}
              onChange={handleChange}
              required
            />
            <textarea
              name="message"
              placeholder="Transmit your message here..."
              rows="5"
              value={formData.message}
              onChange={handleChange}
              required
            />
            <button type="submit">TRANSMIT DATA</button>
          </form>
        </section>
        
      </div>
    </>
  );
}

export default App;