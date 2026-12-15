import "./App.css";

type InfoPageKey = "privacy" | "cookies" | "partnerships";

const pageContent = {
  privacy: {
    number: "01",
    label: "YOUR INFORMATION",
    title: "Privacy Policy",
    intro: "Your privacy matters. This page explains how information may be handled when you visit this portfolio or contact me.",
  },
  cookies: {
    number: "02",
    label: "YOUR BROWSER",
    title: "Cookie Policy",
    intro: "A straightforward explanation of cookies and similar technologies associated with this portfolio.",
  },
  partnerships: {
    number: "03",
    label: "LET'S WORK TOGETHER",
    title: "Partnerships",
    intro: "I welcome meaningful collaborations with people and organisations who want to build useful technology and create positive impact.",
  },
};

export default function InfoPages({ page }: { page: InfoPageKey }) {
  const content = pageContent[page];

  return (
    <div className="site-shell info-page">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />
      <div className="grid-background" />

      <header className="site-header info-header">
        <a className="brand" href="/">
          <span className="brand-mark">D<span>.</span></span>
          <span>Dibakarim<span className="brand-muted">@penguin</span></span>
        </a>
        <nav className="navigation info-navigation">
          <a href="/">Home</a>
          <a href="/about">About</a>
          <a href="/projects">Projects</a>
          <a href="/contact">Contact</a>
        </nav>
      </header>

      <main className="info-main section-wrap">
        <a className="back-link" href="/">← Back to homepage</a>
        <div className="section-index">{content.number} / {content.label}</div>
        <h1>{content.title}<span className="accent">.</span></h1>
        <p className="info-intro">{content.intro}</p>

        {page === "privacy" && (
          <div className="info-content">
            <section>
              <h2>Information you provide</h2>
              <p>If you contact me by email or WhatsApp, I may receive the information you choose to share, such as your name, contact details and message. This information is used to respond to your enquiry.</p>
            </section>
            <section>
              <h2>How information is used</h2>
              <p>Information you voluntarily provide may be used to communicate with you, discuss projects, respond to requests and maintain professional correspondence.</p>
            </section>
            <section>
              <h2>Sharing and protection</h2>
              <p>I do not sell personal information. Information is not intentionally shared with unrelated third parties. However, the external services you choose to use, including email, WhatsApp and the website hosting provider, operate under their own privacy policies.</p>
            </section>
            <section>
              <h2>External links</h2>
              <p>This portfolio may link to external websites and services. Their privacy practices are outside my control, so please review their policies when visiting them.</p>
            </section>
            <section>
              <h2>Your choices</h2>
              <p>You can choose what information to share when contacting me. You may also request clarification about information you have provided by using the contact details on this website.</p>
            </section>
            <p className="policy-note">This policy may be updated as the website and its services develop.</p>
          </div>
        )}

        {page === "cookies" && (
          <div className="info-content">
            <section>
              <h2>What are cookies?</h2>
              <p>Cookies are small files that websites may store in your browser. They can support website functionality, remember preferences or help measure website usage.</p>
            </section>
            <section>
              <h2>Cookies on this portfolio</h2>
              <p>The current portfolio application does not intentionally set advertising or analytics cookies. Its interactive features may use normal browser functionality, such as temporary in-memory state.</p>
            </section>
            <section>
              <h2>Third-party services</h2>
              <p>External services linked from this website, and the hosting provider delivering the website, may process technical information under their own policies. Their practices may change independently of this portfolio.</p>
            </section>
            <section>
              <h2>Managing cookies</h2>
              <p>You can review and manage cookies through your browser settings. Blocking cookies may affect the operation of some websites and external services.</p>
            </section>
            <p className="policy-note">This page will be updated if analytics, embedded services or other cookie-based features are added.</p>
          </div>
        )}

        {page === "partnerships" && (
          <div className="info-content">
            <section>
              <h2>Who I'd like to work with</h2>
              <p>I'm interested in connecting with businesses, startups, developers, technology professionals, community organisations and people with practical ideas worth exploring.</p>
            </section>
            <section>
              <h2>Areas of collaboration</h2>
              <ul>
                <li>Website and web application development.</li>
                <li>Software engineering and digital product ideas.</li>
                <li>Cybersecurity awareness and security-focused projects.</li>
                <li>Artificial intelligence research and experimentation.</li>
                <li>Technology communities, learning and knowledge sharing.</li>
              </ul>
            </section>
            <section>
              <h2>How to start</h2>
              <p>Tell me about your organisation, your idea, the problem you want to solve and how you imagine working together. We can discuss whether there is a good opportunity to collaborate.</p>
            </section>
            <a className="button button-primary info-cta" href="/contact">Discuss a partnership ↗</a>
          </div>
        )}
      </main>

      <footer className="site-footer">
        <a className="brand" href="/"><span className="brand-mark">D<span>.</span></span>Dibakarim<span className="brand-muted">@penguin</span></a>
        <span>LEARN. BUILD. INNOVATE.</span>
        <span>© {new Date().getFullYear()} Dibakarim</span>
      </footer>
    </div>
  );
}
