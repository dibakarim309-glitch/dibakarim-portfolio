import { useEffect, useState } from "react";
import "./App.css";

const roles = [
  "Software Engineer",
  "Web Developer",
  "Cybersecurity Enthusiast",
  "AI Developer",
];

const skills = [
  "Python", "JavaScript", "HTML", "CSS",
  "Flask", "Linux", "Git & GitHub", "Cloudflare",
];

const services = [
  ["01", "Website Development", "Responsive websites designed for real-world needs."],
  ["02", "Web Applications", "Interactive applications and digital products."],
  ["03", "Cybersecurity", "Security-focused tools and digital protection."],
  ["04", "AI Development", "Exploring intelligent systems and practical AI."],
  ["05", "Software Engineering", "Building useful software through problem-solving."],
  ["06", "Cloud & Servers", "Server setup, deployment and management."],
  ["07", "Mobile Applications", "Ideas and solutions for mobile platforms."],
  ["08", "Website Maintenance", "Keeping websites updated and reliable."],
];

function App() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setRoleIndex((current) => (current + 1) % roles.length);
    }, 2800);

    return () => window.clearInterval(timer);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="site-shell">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />
      <div className="grid-background" />

      <header className="site-header">
        <a className="brand" href="#home" onClick={closeMenu}>
          <span className="brand-mark">D<span>.</span></span>
          <span>Dibakarim<span className="brand-muted">@penguin</span></span>
        </a>

        <button
          className="menu-toggle"
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? "✕" : "☰"}
        </button>

        <nav className={menuOpen ? "navigation navigation-open" : "navigation"}>
          {["Home", "About", "Services", "Skills", "Projects", "Contact"].map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} onClick={closeMenu}>
              {item}
            </a>
          ))}
          <a className="nav-contact" href="#contact" onClick={closeMenu}>Let's talk <span>↗</span></a>
        </nav>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <div className="availability">
              <span className="status-dot" />
              OPEN TO OPPORTUNITIES
            </div>

            <p className="eyebrow">HELLO, WORLD. I'M</p>
            <h1>
              Dibakarim<span className="accent">.</span>
              <br />
              <span className="outline-text">Building the future</span>
            </h1>

            <div className="role-line">
              <span className="role-prefix">I AM A</span>
              <span className="role-value" key={roleIndex}>{roles[roleIndex]}</span>
              <span className="cursor">|</span>
            </div>

            <p className="hero-description">
              Building technology. Solving problems. Creating possibilities.
              I turn ideas into practical digital solutions through continuous
              learning, experimentation and software development.
            </p>

            <div className="hero-actions">
              <a className="button button-primary" href="#projects">Explore my work <span>↗</span></a>
              <a className="button button-secondary" href="#contact">Get in touch</a>
            </div>

            <div className="hero-location">
              <span>⌖</span> Kenya <span className="location-divider">/</span> Working globally
            </div>
          </div>

          <div className="hero-visual" aria-label="Abstract digital technology illustration">
            <div className="orbit orbit-large" />
            <div className="orbit orbit-small" />
            <div className="visual-cross cross-one">+</div>
            <div className="visual-cross cross-two">+</div>
            <div className="visual-core">
              <div className="core-ring" />
              <div className="core-letter">D<span>.</span></div>
              <div className="core-caption">DIGITAL MINDSET</div>
            </div>
            <div className="floating-chip chip-top"><span className="chip-dot" /> CODE / CREATE</div>
            <div className="floating-chip chip-bottom">SYSTEMS ONLINE <span>●</span></div>
            <div className="visual-coordinates">01 / 04<br />TECHNOLOGY<br />INNOVATION</div>
          </div>

          <a className="scroll-indicator" href="#about">
            <span className="scroll-line" /> SCROLL TO EXPLORE
          </a>
        </section>

        <section className="section-wrap about-section" id="about">
          <div className="section-heading">
            <span className="section-index">01 / ABOUT</span>
            <h2>Curiosity drives.<br /><span className="accent">Creation defines.</span></h2>
          </div>
          <div className="about-content">
            <p className="large-copy">
              I'm a self-taught software engineer passionate about technology,
              software development and innovation.
            </p>
            <p>
              My journey began through online classes, independent learning and
              hands-on experimentation. I grow by building real projects,
              exploring new technologies and solving practical problems.
            </p>
            <p>
              I welcome opportunities to collaborate with businesses, employers,
              developers and technology partners in Kenya and internationally.
            </p>
            <div className="principles">
              <span>LEARN CONTINUOUSLY</span>
              <span>BUILD INTELLIGENTLY</span>
              <span>INNOVATE FEARLESSLY</span>
            </div>
          </div>
        </section>

        <section className="section-wrap services-section" id="services">
          <div className="section-heading">
            <span className="section-index">02 / WHAT I DO</span>
            <h2>Technology into<br /><span className="accent">solutions.</span></h2>
          </div>
          <div className="services-grid">
            {services.map(([number, title, description]) => (
              <article className="service-card" key={number}>
                <span className="service-number">{number}</span>
                <h3>{title}</h3>
                <p>{description}</p>
                <span className="service-arrow">↗</span>
              </article>
            ))}
          </div>
        </section>

        <section className="section-wrap skills-section" id="skills">
          <div className="section-heading">
            <span className="section-index">03 / TOOLKIT</span>
            <h2>Tools I work <span className="accent">with.</span></h2>
          </div>
          <p className="section-intro">
            Technologies I've explored through independent learning and practical projects.
          </p>
          <div className="skills-grid">
            {skills.map((skill, index) => (
              <div className="skill-item" key={skill}>
                <span className="skill-number">0{index + 1}</span>
                <span>{skill}</span>
                <span className="skill-symbol">✳</span>
              </div>
            ))}
          </div>
        </section>

        <section className="section-wrap projects-section" id="projects">
          <div className="section-heading">
            <span className="section-index">04 / SELECTED WORK</span>
            <h2>Ideas made <span className="accent">real.</span></h2>
          </div>

          <article className="project-card">
            <div className="project-art">
              <div className="project-window">
                <div className="window-bar"><i /><i /><i /><span>RED OWL / SECURITY CENTRE</span></div>
                <div className="owl-mark">R<span>O</span></div>
                <div className="project-art-title">PERSONAL<br />CYBERSECURITY<br /><strong>CENTRE</strong></div>
                <div className="project-art-footer">DEFEND YOUR DIGITAL WORLD_</div>
                <div className="project-scan" />
              </div>
            </div>
            <div className="project-info">
              <div className="project-meta"><span>FEATURED PROJECT</span><span className="live-indicator">● LIVE WEBSITE</span></div>
              <h3>Red Owl<span className="accent">.</span></h3>
              <p className="project-category">Cybersecurity / Web Application</p>
              <p>
                A cybersecurity project focused on phishing detection and
                digital protection. Explore the live application and its
                security-focused tools.
              </p>
              <div className="project-tags">
                <span>CYBERSECURITY</span><span>WEB APP</span><span>CLOUDFLARE</span>
              </div>
              <a
                className="button button-primary project-button"
                href="https://red-owl.dibakarim309.workers.dev/"
                target="_blank"
                rel="noreferrer"
              >
                Visit Red Owl <span>↗</span>
              </a>
            </div>
          </article>
          <p className="project-note">More projects will be added as they are ready to share.</p>
        </section>

        <section className="contact-section" id="contact">
          <div className="section-wrap contact-inner">
            <span className="section-index">05 / GET IN TOUCH</span>
            <h2>Have an idea?<br /><span className="accent">Let's build it.</span></h2>
            <p>Have a project, opportunity or collaboration in mind? Let's start a conversation.</p>
            <div className="contact-actions">
              <a
                className="button button-whatsapp"
                href="https://wa.me/254708393430?text=Hello%2C%20I%20visited%20your%20portfolio%20and%20would%20like%20to%20discuss%20a%20project."
                target="_blank"
                rel="noreferrer"
              >
                <span>◉</span> Chat on WhatsApp ↗
              </a>
              <a className="button button-secondary" href="mailto:dibakarim309@gmail.com">
                Send an email ↗
              </a>
            </div>
            <div className="contact-details">
              <a href="mailto:dibakarim309@gmail.com">dibakarim309@gmail.com</a>
              <a href="https://wa.me/254708393430" target="_blank" rel="noreferrer">+254 708 393 430</a>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <a className="brand" href="#home"><span className="brand-mark">D<span>.</span></span>Dibakarim<span className="brand-muted">@penguin</span></a>
        <span>LEARN. BUILD. INNOVATE.</span>
        <span>© {new Date().getFullYear()} Dibakarim</span>
      </footer>

      <a
        className="floating-whatsapp"
        href="https://wa.me/254708393430?text=Hello%2C%20I%20visited%20your%20portfolio."
        target="_blank"
        rel="noreferrer"
        aria-label="Chat with me on WhatsApp"
        title="Chat on WhatsApp"
      >
        <span>◉</span>
      </a>
    </div>
  );
}

export default App;
