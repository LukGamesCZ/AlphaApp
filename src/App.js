import React from 'react';
import { HashRouter as Router, Routes, Route, NavLink } from 'react-router-dom';
import './App.css';

const projects = [
  {
    title: 'Pulse Dashboard',
    description: 'Desktopový produktový cockpit pro sledování KPI, roadmapy a týmových cílů.',
    tags: ['React', 'Design System', 'Analytics'],
    href: '/projects/pulse-dashboard',
  },
  {
    title: 'Atlas Workspace',
    description: 'Pracovní prostředí pro distribuované týmy se sdílenými znalostmi a tasky.',
    tags: ['Collaboration', 'UX', 'Performance'],
    href: '/projects/atlas-workspace',
  },
  {
    title: 'Nova Finance',
    description: 'Desktopová fintech aplikace pro plánování cash flow a scénářů.',
    tags: ['Fintech', 'Data viz', 'Security'],
    href: '/projects/nova-finance',
  },
];

const highlights = [
  {
    label: 'Zkušenosti',
    value: '6+ let',
  },
  {
    label: 'Dodané projekty',
    value: '32',
  },
  {
    label: 'Spolupráce',
    value: 'EU & US',
  },
];

const services = [
  {
    title: 'Produktový design',
    description: 'Průzkum, wireframy a prototypy zaměřené na desktopové workflow.',
    href: '/services/product-design',
  },
  {
    title: 'React vývoj',
    description: 'Škálovatelná architektura, komponenty a výkon pro komplexní aplikace.',
    href: '/services/react-development',
  },
  {
    title: 'Growth & data',
    description: 'Metriky, onboarding a experimenty, které zvyšují adoptování produktu.',
    href: '/services/growth-data',
  },
];

const contact = [
  {
    label: 'Email',
    value: 'alpha@alphaluk.dev',
    link: 'mailto:alpha@alphaluk.dev',
  },
  {
    label: 'LinkedIn',
    value: 'linkedin.com/in/alphaluk',
    link: 'https://linkedin.com/in/alphaluk',
  },
  {
    label: 'Calendly',
    value: 'calendly.com/alphaluk',
    link: 'https://calendly.com/alphaluk',
  },
];

function Layout({ children }) {
  return (
    <div className="portfolio">
      <header className="topbar">
        <div className="topbar-brand">
          <span className="logo">AlphaLuk</span>
          <span className="subtitle">Desktop Product Studio</span>
        </div>
        <nav className="topbar-nav">
          <NavLink to="/" className="nav-link">
            Domů
          </NavLink>
          <NavLink to="/about" className="nav-link">
            O mně
          </NavLink>
          <NavLink to="/projects" className="nav-link">
            Projekty
          </NavLink>
          <NavLink to="/services" className="nav-link">
            Služby
          </NavLink>
          <NavLink to="/contact" className="nav-link">
            Kontakt
          </NavLink>
        </nav>
        <NavLink className="cta" to="/contact">
          Domluvit call
        </NavLink>
      </header>
      <main>{children}</main>
      <footer className="footer">
        <div>
          <strong>AlphaLuk</strong>
          <p>Desktopové produkty, které mají jasný business impact.</p>
        </div>
        <div className="footer-links">
          <NavLink to="/projects">Projekty</NavLink>
          <NavLink to="/services">Služby</NavLink>
          <NavLink to="/contact">Kontakt</NavLink>
        </div>
        <span className="footer-note">© 2024 AlphaLuk Studio</span>
      </footer>
    </div>
  );
}

function Home() {
  return (
    <Layout>
      <section className="hero">
        <div>
          <p className="eyebrow">Desktopová aplikace, ne jen landing page</p>
          <h1>Navrhuji a stavím desktopové produkty, které se používají každý den.</h1>
          <p className="lead">
            Specializuji se na B2B nástroje, analytiku a interní systémy. Dávám důraz na rychlé
            workflow, čistý UI a klikatelné prototypy.
          </p>
          <div className="hero-actions">
            <NavLink className="button primary" to="/projects">
              Zobrazit projekty
            </NavLink>
            <NavLink className="button ghost" to="/contact">
              Rezervovat konzultaci
            </NavLink>
          </div>
        </div>
        <div className="hero-panel">
          <div className="panel-card">
            <h3>Aktuálně otevřený slot</h3>
            <p>Prosinec 2024 · 2 týdny discovery a prototype sprint.</p>
            <NavLink to="/contact" className="panel-link">
              Zjistit dostupnost →
            </NavLink>
          </div>
          <div className="panel-card">
            <h3>Reference</h3>
            <p>Fintech, SaaS a data produkty pro týmy do 300 lidí.</p>
            <NavLink to="/projects" className="panel-link">
              Prohlédnout reference →
            </NavLink>
          </div>
        </div>
      </section>

      <section className="stats">
        {highlights.map((item) => (
          <NavLink key={item.label} className="stat-card" to="/about">
            <span className="stat-value">{item.value}</span>
            <span className="stat-label">{item.label}</span>
          </NavLink>
        ))}
      </section>

      <section className="section">
        <div className="section-header">
          <h2>Jak pracuji</h2>
          <p>Každý výstup je kliknutelný a připravený pro testování se stakeholdery.</p>
        </div>
        <div className="grid">
          {services.map((service) => (
            <NavLink key={service.title} className="card" to={service.href}>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <span className="card-link">Zobrazit detail →</span>
            </NavLink>
          ))}
        </div>
      </section>
    </Layout>
  );
}

function About() {
  return (
    <Layout>
      <section className="section">
        <div className="section-header">
          <h2>O mně</h2>
          <p>
            Pomáhám týmům dostat desktopové produkty z chaosu do jasných a klikatelných workflow.
          </p>
        </div>
        <div className="grid">
          <div className="card">
            <h3>Strategie</h3>
            <p>Definuji roadmapu, metriky úspěchu a prioritizaci funkcí.</p>
            <NavLink className="card-link" to="/services/product-strategy">
              Zobrazit framework →
            </NavLink>
          </div>
          <div className="card">
            <h3>Design systém</h3>
            <p>Udržitelné komponenty a dokumentace pro interní i externí týmy.</p>
            <NavLink className="card-link" to="/services/design-system">
              Stáhnout guideline →
            </NavLink>
          </div>
          <div className="card">
            <h3>Engineering</h3>
            <p>React + TypeScript stack, CI/CD a doručení do produkce.</p>
            <NavLink className="card-link" to="/services/engineering">
              Prohlédnout stack →
            </NavLink>
          </div>
        </div>
      </section>
    </Layout>
  );
}

function Projects() {
  return (
    <Layout>
      <section className="section">
        <div className="section-header">
          <h2>Desktopové projekty</h2>
          <p>Každý projekt má detailní případovou studii a klikatelný demo režim.</p>
        </div>
        <div className="grid">
          {projects.map((project) => (
            <NavLink key={project.title} className="card" to={project.href}>
              <div>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
              </div>
              <div className="tag-row">
                {project.tags.map((tag) => (
                  <span key={tag} className="tag">
                    {tag}
                  </span>
                ))}
              </div>
              <span className="card-link">Otevřít detail →</span>
            </NavLink>
          ))}
        </div>
      </section>
    </Layout>
  );
}

function Services() {
  return (
    <Layout>
      <section className="section">
        <div className="section-header">
          <h2>Služby</h2>
          <p>Průběh spolupráce je modulární a snadno klikací pro stakeholdery.</p>
        </div>
        <div className="grid">
          {services.map((service) => (
            <NavLink key={service.title} className="card" to={service.href}>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <span className="card-link">Detail služby →</span>
            </NavLink>
          ))}
        </div>
      </section>
    </Layout>
  );
}

function Contact() {
  return (
    <Layout>
      <section className="section">
        <div className="section-header">
          <h2>Kontakt</h2>
          <p>Pojďme si dát call a projít vaše desktopové workflow.</p>
        </div>
        <div className="grid">
          {contact.map((item) => (
            <a key={item.label} className="card" href={item.link}>
              <h3>{item.label}</h3>
              <p>{item.value}</p>
              <span className="card-link">Otevřít →</span>
            </a>
          ))}
        </div>
      </section>
    </Layout>
  );
}

function PlaceholderPage({ title, subtitle }) {
  return (
    <Layout>
      <section className="section">
        <div className="section-header">
          <h2>{title}</h2>
          <p>{subtitle}</p>
        </div>
        <div className="grid">
          <div className="card">
            <h3>Preview</h3>
            <p>Detailní obsah této stránky bude doplněn podle potřeb projektu.</p>
            <NavLink className="card-link" to="/contact">
              Chci tento detail →
            </NavLink>
          </div>
          <div className="card">
            <h3>Ukázka</h3>
            <p>Interaktivní demo a video walkthrough jsou připravené na vyžádání.</p>
            <NavLink className="card-link" to="/projects">
              Zpět na projekty →
            </NavLink>
          </div>
        </div>
      </section>
    </Layout>
  );
}

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/projects/:slug" element={<PlaceholderPage title="Detail projektu" subtitle="Klikatelný detail projektu" />} />
        <Route path="/services" element={<Services />} />
        <Route path="/services/:slug" element={<PlaceholderPage title="Detail služby" subtitle="Klikatelný detail služby" />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </Router>
  );
}

export default App;
