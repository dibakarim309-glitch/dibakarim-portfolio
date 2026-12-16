import { useEffect, useState } from "react";
import "./App.css";
import InfoPages from "./InfoPages";
import PortfolioPages from "./PortfolioPages";

const heroPhrases = [
  "WELCOME TO MY DIGITAL WORLD.",
  "I BUILD DIGITAL EXPERIENCES.",
  "TURNING IDEAS INTO REALITY.",
  "BUILDING THE FUTURE WITH CODE.",
];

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
  const [typedText, setTypedText] = useState("");
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [nameTyped, setNameTyped] = useState("");

  useEffect(() => {
    const timer = window.setInterval(() => {
      setRoleIndex((current) => (current + 1) % roles.length);
    }, 2800);

    return () => window.clearInterval(timer);
  }, []);


  useEffect(() => {
    const phrase = heroPhrases[phraseIndex];
    const typingComplete = typedText === phrase;
    const typingEmpty = typedText.length === 0;

    const delay = typingComplete ? 1500 : isDeleting ? 45 : 85;

    const timer = window.setTimeout(() => {
      if (!isDeleting && !typingComplete) {
        setTypedText(phrase.slice(0, typedText.length + 1));
      } else if (!isDeleting && typingComplete) {
        setIsDeleting(true);
      } else if (isDeleting && !typingEmpty) {
        setTypedText(phrase.slice(0, typedText.length - 1));
      } else {
        setIsDeleting(false);
        setPhraseIndex((current) => (current + 1) % heroPhrases.length);
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [typedText, phraseIndex, isDeleting]);

  useEffect(() => {
    const name = "Dibakarim";
    if (nameTyped.length >= name.length) return;

    const timer = window.setTimeout(() => {
      setNameTyped(name.slice(0, nameTyped.length + 1));
    }, 160);

    return () => window.clearTimeout(timer);
  }, [nameTyped]);

  const closeMenu = () => setMenuOpen(false);
  const currentPath = window.location.pathname.replace(/\/+$/, "");
  const infoRoutes = ["/privacy", "/cookies", "/partnerships"];

  if (infoRoutes.includes(currentPath)) {
    return <InfoPages page={currentPath.slice(1) as "privacy" | "cookies" | "partnerships"} />;
  }

  const portfolioRoutes = ["about", "services", "skills", "projects", "contact"];
  const requestedPage = currentPath.startsWith("/") ? currentPath.slice(1) : currentPath;

  if (portfolioRoutes.includes(requestedPage)) {
    return <PortfolioPages page={requestedPage} />;
  }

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
          {["Home", "About", "Services", "Skills", "Projects", "Why Choose", "FAQs", "Contact"].map((item) => {
            const pageLinks: Record<string, string> = {
              Home: "/",
              About: "/about",
              Services: "/services",
              Skills: "/skills",
              Projects: "/projects",
              Contact: "/contact",
            };
            const destination = pageLinks[item] ||
              `#${item === "Why Choose" ? "why-choose" : item.toLowerCase()}`;
            return <a key={item} href={destination} onClick={closeMenu}>{item}</a>;
          })}
          <a className="nav-contact" href="#contact" onClick={closeMenu}>Let's talk <span>↗</span></a>
        </nav>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-background-slideshow" aria-hidden="true">
            <div className="hero-background-slide slide-one" />
            <div className="hero-background-slide slide-two" />
            <div className="hero-background-slide slide-three" />
            <div className="hero-background-slide slide-four" />
            <div className="hero-background-slide slide-five" />
            <div className="hero-background-overlay" />
          </div>         
 <div className="hero-copy">
            <div className="availability">
              <span className="status-dot" />
              OPEN TO OPPORTUNITIES
            </div>

            <p className="eyebrow">HELLO, WORLD. I'M</p>
            <div className="hero-typewriter" aria-live="polite">
              <span>{typedText}</span><span className="hero-typewriter-cursor">|</span>
            </div>
            <h1>
              <span className="typed-name">
                {nameTyped}<span className="name-typing-cursor">|</span>
                {nameTyped.length === 9 && <span className="accent">.</span>}
              </span>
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

        <section className="section-wrap why-section" id="why-choose">

          <div className="section-heading">

            <span className="section-index">02 / WHY WORK WITH ME</span>

            <h2>Good ideas deserve<br /><span className="accent">thoughtful execution.</span></h2>

          </div>

          <div className="why-grid">

            <article><span>01</span><h3>Practical problem-solving</h3><p>I focus on understanding the problem first, then exploring technology that can provide a useful solution.</p></article>

            <article><span>02</span><h3>Continuous learning</h3><p>I keep developing my skills through independent study, experimentation and building real projects.</p></article>

            <article><span>03</span><h3>Curiosity and innovation</h3><p>I'm interested in exploring new ideas, from software engineering to artificial intelligence and security.</p></article>

            <article><span>04</span><h3>Open collaboration</h3><p>I value clear communication, shared learning and working with people who bring different perspectives.</p></article>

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

        <section className="section-wrap technology-section" id="technology">

          <div className="section-heading">

            <span className="section-index">05 / PEOPLE & TECHNOLOGY</span>

            <h2>Innovation happens<br /><span className="accent">together.</span></h2>

          </div>

          <p className="section-intro">Technology grows through curiosity, teamwork, shared knowledge and communities that turn ideas into reality.</p>

          <div className="technology-gallery">

            <figure className="technology-photo technology-photo-wide">

              <img src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1400&q=80" alt="A team collaborating around a table in a modern workspace" loading="lazy" />

              <figcaption>COLLABORATION / SHARED IDEAS</figcaption>

            </figure>

            <figure className="technology-photo">

              <img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1000&q=80" alt="Colleagues working together on a project" loading="lazy" />

              <figcaption>TEAMWORK / BUILDING TOGETHER</figcaption>

            </figure>

            <figure className="technology-photo">

              <img src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1000&q=80" alt="Professionals sharing ideas during a team meeting" loading="lazy" />

              <figcaption>COMMUNITY / KNOWLEDGE SHARING</figcaption>

            </figure>

          </div>

        </section>


        <section className="section-wrap faq-section" id="faqs">

          <div className="section-heading">

            <span className="section-index">06 / COMMON QUESTIONS</span>

            <h2>Questions worth<br /><span className="accent">answering.</span></h2>

          </div>

          <div className="faq-list">

            <details><summary>What kind of work do you do?</summary><p>I work across website development, web applications, software engineering and technology projects. I also explore cybersecurity and artificial intelligence.</p></details>

            <details><summary>Are you available for freelance projects?</summary><p>I'm open to discussing suitable freelance projects, collaborations and professional opportunities. Share your requirements so we can see whether it's a good fit.</p></details>

            <details><summary>Can you work with clients outside Kenya?</summary><p>Yes. I'm based in Kenya and welcome conversations about remote projects and international collaboration.</p></details>

            <details><summary>How can I discuss a project with you?</summary><p>Use the contact section to reach me through WhatsApp or email. Include a short description of your idea, goals and expected timeline.</p></details>

            <details><summary>Do you work with teams and organisations?</summary><p>Yes. I'm interested in working with developers, businesses, startups and technology communities on useful projects.</p></details>

            <details><summary>Can I propose a partnership?</summary><p>Absolutely. Visit the Partnerships page and contact me with details about your organisation and the opportunity.</p></details>

          </div>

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
        <nav className="footer-links" aria-label="Legal and partnership links">
          <a href="/privacy">Privacy</a>
          <a href="/cookies">Cookies</a>
          <a href="/partnerships">Partnerships</a>
        </nav>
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
