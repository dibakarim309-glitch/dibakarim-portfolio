import { useState } from "react";
import type { ReactNode } from "react";
import "./App.css";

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

const skills = [
  "Python", "JavaScript", "HTML", "CSS",
  "Flask", "Linux", "Git & GitHub", "Cloudflare",
];

const navItems = [
  ["Home", "/"],
  ["About", "/about"],
  ["Services", "/services"],
  ["Skills", "/skills"],
  ["Projects", "/projects"],
  ["Contact", "/contact"],
];

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="site-header">
      <a className="brand" href="/">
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
        {navItems.map(([label, path]) => (
          <a key={path} href={path} onClick={() => setMenuOpen(false)}>{label}</a>
        ))}
        <a className="nav-contact" href="/contact" onClick={() => setMenuOpen(false)}>Let's talk ↗</a>
      </nav>
    </header>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <a className="brand" href="/">
        <span className="brand-mark">D<span>.</span></span>
        Dibakarim<span className="brand-muted">@penguin</span>
      </a>
      <span>LEARN. BUILD. INNOVATE.</span>
      <span>© {new Date().getFullYear()} Dibakarim</span>
      <nav className="footer-links">
        <a href="/privacy">Privacy</a>
        <a href="/cookies">Cookies</a>
        <a href="/partnerships">Partnerships</a>
      </nav>
    </footer>
  );
}

function Layout({ children, background = "" }: {
  children: ReactNode;
  background?: string;
}) {
  return (
    <div className={`site-shell portfolio-page ${background}`}>
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />
      <div className="grid-background" />
      <Header />
      <main>{children}</main>
      <Footer />
      <a className="floating-whatsapp"
        href="https://wa.me/254708393430"
        target="_blank" rel="noreferrer"
        aria-label="Chat on WhatsApp">◉</a>
    </div>
  );
}

function PageHero({ label, title, description }: {
  label: string; title: string; description: string;
}) {
  return (
    <section className="page-hero section-wrap">
      <span className="section-index">{label}</span>
      <h1>{title}<span className="accent">.</span></h1>
      <p>{description}</p>
    </section>
  );
}

function Home() {
  return (
    <Layout background="home-background">
      <section className="hero section-wrap" id="home">
        <div className="hero-copy">
          <div className="availability">
            <span className="status-dot" /> OPEN TO OPPORTUNITIES
          </div>
          <p className="eyebrow">HELLO, WORLD. I'M</p>
          <h1>Dibakarim<span className="accent">.</span><br />
            <span className="outline-text">Building the future</span>
          </h1>
          <div className="role-line">
            <span className="role-prefix">I AM A</span>
            <span className="role-value">Software Engineer</span>
            <span className="cursor">|</span>
          </div>
          <p className="hero-description">
            Building technology. Solving problems. Creating possibilities.
            I turn ideas into practical digital solutions through continuous
            learning, experimentation and software development.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="/projects">Explore my work ↗</a>
            <a className="button button-secondary" href="/contact">Get in touch</a>
          </div>
          <div className="hero-location">⌖ Kenya / Working globally</div>
        </div>
        <div className="hero-visual">
          <div className="orbit orbit-large" />
          <div className="orbit orbit-small" />
          <div className="visual-core">
            <div className="core-ring" />
            <div className="core-letter">D<span>.</span></div>
            <div className="core-caption">DIGITAL MINDSET</div>
          </div>
          <div className="floating-chip chip-top">CODE / CREATE</div>
          <div className="floating-chip chip-bottom">SYSTEMS ONLINE ●</div>
        </div>
        <a className="scroll-indicator" href="#discover">
          <span className="scroll-line" /> DISCOVER
        </a>
      </section>

      <section className="section-wrap home-discover" id="discover">
        <div className="section-heading">
          <span className="section-index">01 / EXPLORE</span>
          <h2>Ideas become<br /><span className="accent">possibilities.</span></h2>
        </div>
        <div className="why-grid">
          <a href="/about"><span>01</span><h3>About me ↗</h3>
            <p>Discover my journey, approach and passion for technology.</p></a>
          <a href="/services"><span>02</span><h3>My services ↗</h3>
            <p>Explore the digital solutions and services I work on.</p></a>
          <a href="/skills"><span>03</span><h3>My skills ↗</h3>
            <p>Explore the tools and technologies I have been learning.</p></a>
          <a href="/projects"><span>04</span><h3>My projects ↗</h3>
            <p>See selected projects and work in progress.</p></a>
        </div>
      </section>

      <section className="section-wrap home-feature">
        <span className="section-index">02 / FEATURED PROJECT</span>
        <h2>Building useful<br /><span className="accent">technology.</span></h2>
        <p>Explore Red Owl, a cybersecurity project focused on phishing detection and digital protection.</p>
        <a className="button button-primary" href="/projects">View projects ↗</a>
      </section>

      <section className="section-wrap faq-section">
        <div className="section-heading">
          <span className="section-index">03 / COMMON QUESTIONS</span>
          <h2>Questions worth<br /><span className="accent">answering.</span></h2>
        </div>
        <div className="faq-list">
          <details><summary>What kind of work do you do?</summary>
            <p>I work across website development, web applications, software engineering and technology projects. I also explore cybersecurity and artificial intelligence.</p></details>
          <details><summary>Are you available for freelance projects?</summary>
            <p>I'm open to discussing suitable freelance projects, collaborations and professional opportunities.</p></details>
          <details><summary>Can you work with clients outside Kenya?</summary>
            <p>Yes. I'm based in Kenya and welcome conversations about remote projects and international collaboration.</p></details>
          <details><summary>How can I discuss a project with you?</summary>
            <p>Use the contact page to reach me through WhatsApp or email.</p></details>
        </div>
      </section>
    </Layout>
  );
}

function About() {
  return (
    <Layout background="about-background">
      <PageHero label="01 / ABOUT ME" title="Curiosity drives. Creation defines"
        description="A little about my journey, what motivates me and how I approach technology." />
      <section className="section-wrap page-content about-content">
        <p className="large-copy">I'm a self-taught software engineer passionate about technology, software development and innovation.</p>
        <p>My journey began through online classes, independent learning and hands-on experimentation. I grow by building real projects, exploring new technologies and solving practical problems.</p>
        <p>I welcome opportunities to collaborate with businesses, employers, developers and technology partners in Kenya and internationally.</p>
        <div className="principles">
          <span>LEARN CONTINUOUSLY</span>
          <span>BUILD INTELLIGENTLY</span>
          <span>INNOVATE FEARLESSLY</span>
        </div>
      </section>
      <section className="section-wrap page-content">
        <div className="section-heading">
          <span className="section-index">02 / MY APPROACH</span>
          <h2>Thoughtful work.<br /><span className="accent">Practical results.</span></h2>
        </div>
        <div className="why-grid">
          <article><span>01</span><h3>Problem-solving</h3><p>I focus on understanding the problem before exploring possible solutions.</p></article>
          <article><span>02</span><h3>Continuous learning</h3><p>I develop my skills through study, experimentation and practical projects.</p></article>
          <article><span>03</span><h3>Innovation</h3><p>I'm curious about software, artificial intelligence and cybersecurity.</p></article>
          <article><span>04</span><h3>Collaboration</h3><p>I value communication, shared learning and different perspectives.</p></article>
        </div>
      </section>
    </Layout>
  );
}

function Services() {
  return (
    <Layout background="services-background">
      <PageHero label="02 / WHAT I DO" title="Technology into solutions"
        description="Explore the services and areas of technology I work with. Let's discuss what your project needs." />
      <section className="section-wrap page-content">
        <div className="services-grid">
          {services.map(([number, title, description]) => (
            <article className="service-card" key={number}>
              <span className="service-number">{number}</span>
              <h3>{title}</h3>
              <p>{description}</p>
              <a className="service-arrow" href="/contact" aria-label={`Enquire about ${title}`}>↗</a>
            </article>
          ))}
        </div>
        <div className="page-cta">
          <h2>Have a project in mind?</h2>
          <a className="button button-primary" href="/contact">Discuss your project ↗</a>
        </div>
      </section>
    </Layout>
  );
}

function Skills() {
  return (
    <Layout background="skills-background">
      <PageHero label="03 / MY TOOLKIT" title="Tools I work with"
        description="Technologies I've explored through independent learning and practical projects." />
      <section className="section-wrap page-content">
        <div className="skills-grid">
          {skills.map((skill, index) => (
            <div className="skill-item" key={skill}>
              <span className="skill-number">0{index + 1}</span>
              <span>{skill}</span>
              <span className="skill-symbol">✳</span>
            </div>
          ))}
        </div>
        <div className="page-cta">
          <h2>Always learning. Always building.</h2>
          <p>My toolkit continues to grow as I explore new technologies and build practical solutions.</p>
          <a className="button button-primary" href="/projects">See my projects ↗</a>
        </div>
      </section>
    </Layout>
  );
}

function Projects() {
  return (
    <Layout background="projects-background">
      <PageHero label="04 / SELECTED WORK" title="Ideas made real"
        description="A selection of projects and experiments exploring software, security and useful technology." />
      <section className="section-wrap page-content">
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
            <p>A cybersecurity project focused on phishing detection and digital protection. Explore the live application and its security-focused tools.</p>
            <div className="project-tags"><span>CYBERSECURITY</span><span>WEB APP</span><span>CLOUDFLARE</span></div>
            <a className="button button-primary project-button"
              href="https://red-owl.dibakarim309.workers.dev/"
              target="_blank" rel="noreferrer">Visit Red Owl ↗</a>
          </div>
        </article>
        <p className="project-note">More projects will be added as they are ready to share.</p>
      </section>
    </Layout>
  );
}

function Contact() {
  return (
    <Layout background="contact-background">
      <PageHero label="05 / GET IN TOUCH" title="Let's build something"
        description="Have a project, opportunity or collaboration in mind? Let's start a conversation." />
      <section className="section-wrap page-content contact-inner">
        <div className="contact-actions">
          <a className="button button-whatsapp"
            href="https://wa.me/254708393430?text=Hello%2C%20I%20visited%20your%20portfolio%20and%20would%20like%20to%20discuss%20a%20project."
            target="_blank" rel="noreferrer">Chat on WhatsApp ↗</a>
          <a className="button button-secondary" href="mailto:dibakarim309@gmail.com">Send an email ↗</a>
        </div>
        <div className="contact-details">
          <a href="mailto:dibakarim309@gmail.com">dibakarim309@gmail.com</a>
          <a href="https://wa.me/254708393430" target="_blank" rel="noreferrer">+254 708 393 430</a>
        </div>
      </section>
    </Layout>
  );
}

export default function PortfolioPages({ page }: { page: string }) {
  switch (page) {
    case "about": return <About />;
    case "services": return <Services />;
    case "skills": return <Skills />;
    case "projects": return <Projects />;
    case "contact": return <Contact />;
    default: return <Home />;
  }
}
