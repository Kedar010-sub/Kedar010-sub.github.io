import { useState } from "react";
import {
  MdArrowOutward,
  MdClose,
  MdDownload,
  MdEmail,
  MdLocationOn,
  MdMenu,
} from "react-icons/md";
import { FaGithub, FaLinkedinIn } from "react-icons/fa6";
import {
  career,
  coursework,
  profile,
  projects,
  services,
  skillGroups,
} from "./data/portfolio";
import "./App.css";

const App = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="site-shell">
      <header className="site-header">
        <a className="brand" href="#top" onClick={closeMenu}>
          <span>{profile.initials}</span>
          <strong>{profile.firstName} {profile.lastName}</strong>
        </a>
        <button
          className="menu-button"
          type="button"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <MdClose /> : <MdMenu />}
        </button>
        <nav className={menuOpen ? "site-nav site-nav-open" : "site-nav"}>
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#experience" onClick={closeMenu}>Experience</a>
          <a href="#projects" onClick={closeMenu}>Projects</a>
          <a href="#skills" onClick={closeMenu}>Skills</a>
          <a href="#contact" onClick={closeMenu}>Contact</a>
        </nav>
      </header>

      <main>
        <section className="hero section-wrap" id="top">
          <div className="hero-copy">
            <p className="eyebrow">Data strategy · Analytics · AI</p>
            <h1>{profile.firstName} {profile.lastName}</h1>
            <h2>{profile.headline}</h2>
            <p className="hero-summary">{profile.summary}</p>
            <div className="hero-meta">
              <span><MdLocationOn /> {profile.location}</span>
              <a href={`mailto:${profile.email}`}><MdEmail /> {profile.email}</a>
            </div>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">
                View projects <MdArrowOutward />
              </a>
              <a className="button button-secondary" href={profile.resume} target="_blank" rel="noreferrer">
                Resume <MdDownload />
              </a>
            </div>
          </div>

          <div className="hero-visual" aria-label="Analytics highlights">
            <div className="signal-header">
              <span>Impact dashboard</span>
              <span className="status"><i /> Available</span>
            </div>
            <div className="signal-kpis">
              <div><strong>60%</strong><span>less manual processing</span></div>
              <div><strong>25%</strong><span>forecast accuracy gain</span></div>
              <div><strong>$2M+</strong><span>incremental revenue</span></div>
              <div><strong>1K+</strong><span>monthly records unified</span></div>
            </div>
            <div className="signal-chart">
              {[42, 55, 48, 68, 74, 86, 92].map((height, index) => (
                <span key={index} style={{ height: `${height}%` }} />
              ))}
            </div>
            <div className="signal-footer">
              <span>SQL</span><span>Python</span><span>Power BI</span><span>Tableau</span>
            </div>
          </div>
        </section>

        <section className="impact-strip" aria-label="Career impact">
          <div className="section-wrap impact-grid">
            <div><strong>15+</strong><span>legacy SQL queries refactored</span></div>
            <div><strong>25+</strong><span>years of data analyzed</span></div>
            <div><strong>40%</strong><span>revenue growth influenced</span></div>
            <div><strong>20%</strong><span>marketing spend reduced</span></div>
          </div>
        </section>

        <section className="about section-wrap" id="about">
          <div className="section-heading">
            <p className="eyebrow">Profile</p>
            <h2>Turning complex data into decisions people can act on.</h2>
          </div>
          <div className="service-grid">
            {services.map((service, index) => (
              <article className="service-item" key={service.title}>
                <span className="item-index">0{index + 1}</span>
                <h3>{service.title}</h3>
                <h4>{service.subtitle}</h4>
                <p>{service.description}</p>
                <div className="tag-row">
                  {service.skills.map((skill) => <span key={skill}>{skill}</span>)}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="experience-section" id="experience">
          <div className="section-wrap">
            <div className="section-heading compact">
              <p className="eyebrow">Experience</p>
              <h2>Career history</h2>
            </div>
            <div className="timeline">
              {career.map((item) => (
                <article className="timeline-item" key={`${item.role}-${item.period}`}>
                  <div className="timeline-meta">
                    <span>{item.period}</span>
                    <h3>{item.role}</h3>
                    <h4>{item.company}</h4>
                  </div>
                  <ul>
                    {item.description.map((point) => <li key={point}>{point}</li>)}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="projects-section section-wrap" id="projects">
          <div className="section-heading compact">
            <p className="eyebrow">Selected work</p>
            <h2>Projects</h2>
          </div>
          <div className="project-grid">
            {projects.map((project, index) => (
              <article className="project-card" key={project.title}>
                <div className="project-topline">
                  <span>0{index + 1}</span>
                  <span>{project.period}</span>
                </div>
                <p className="project-category">{project.category}</p>
                <h3>{project.title}</h3>
                <p className="project-tools">{project.tools}</p>
                <ul>
                  {project.description.map((point) => <li key={point}>{point}</li>)}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="skills-section" id="skills">
          <div className="section-wrap">
            <div className="section-heading compact">
              <p className="eyebrow">Toolkit</p>
              <h2>Skills & expertise</h2>
            </div>
            <div className="skills-grid">
              {skillGroups.map((group) => (
                <div className="skill-group" key={group.title}>
                  <h3>{group.title}</h3>
                  <div className="tag-row">
                    {group.items.map((item) => <span key={item}>{item}</span>)}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="education section-wrap">
          <div className="education-main">
            <p className="eyebrow">Education</p>
            <h2>Business perspective. Technical depth.</h2>
            {profile.education.map((item) => <p className="education-item" key={item}>{item}</p>)}
          </div>
          <div className="coursework">
            <h3>Relevant coursework</h3>
            <div className="tag-row">
              {coursework.map((item) => <span key={item}>{item}</span>)}
            </div>
          </div>
        </section>

        <section className="contact-section-new" id="contact">
          <div className="section-wrap contact-layout">
            <div>
              <p className="eyebrow">Contact</p>
              <h2>Let’s turn your data into a clear next move.</h2>
            </div>
            <div className="contact-actions">
              <a href={`mailto:${profile.email}`}><MdEmail /> {profile.email}</a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer"><FaLinkedinIn /> LinkedIn <MdArrowOutward /></a>
              <a href={profile.github} target="_blank" rel="noreferrer"><FaGithub /> GitHub <MdArrowOutward /></a>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer section-wrap">
        <span>© 2026 {profile.firstName} {profile.lastName}</span>
        <a href="#top">Back to top</a>
      </footer>
    </div>
  );
};

export default App;
