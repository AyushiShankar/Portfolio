import { useState } from "react";

const projects = [
  {
    number: "01 — LIVE GAME",
    kind: "React · interactive game",
    title: "Match Pair Game",
    description:
      "A live matching game built with React. Flip cards, find matching pairs, and track your moves as you play.",
    tags: ["React", "JavaScript", "Game UI"],
    href: "https://react-practice-qsz9.vercel.app/",
    art: "memory",
    featured: true,
  },
  {
    number: "02 — IN PROGRESS",
    kind: "Full stack · booking platform",
    title: "PVR Cinema Booking Platform",
    description:
      "Movie discovery and seat selection powered by a microservices backend. Built API Gateway, authentication, and movie services, with JWT / Google login and a containerized delivery workflow.",
    tags: ["React", "TypeScript", "Spring Boot", "PostgreSQL", "Docker"],
    art: "cinema",
    href: "https://github.com/AyushiShankar/PVRClone",
  },
  {
    number: "03 — IN PROGRESS",
    kind: "Backend · API design",
    title: "Tiny URL Shortener",
    description:
      "A focused URL service with persistent mappings, expiration timestamps, validation, and compact Base62 code generation.",
    tags: ["Java", "Spring Boot", "Spring Data JPA"],
    art: "shortener",
    href:""
  },
  {
    number: "04 — ENGINEERING",
    kind: "Enterprise · banking",
    title: "Banking application delivery",
    description:
      "Delivered full stack features and batch processing for banking workflows, pairing Oracle SQL optimization with reusable Java and React components.",
    tags: ["Java", "Oracle SQL", "React", "Jenkins"],
    art: "banking",
  },
];

const roles = [
  {
    title: "Software Engineer",
    company: "INADEV India Limited · TATA AIG",
    date: "AUG 2024 — PRESENT",
    impact: "~30%",
    impactNote: "fewer production defects",
    bullets: [
      "Built reusable React components, optimized UI state, and integrated REST APIs for enterprise insurance workflows.",
      "Developed Playwright end-to-end and regression automation to improve release confidence and reduce manual testing.",
      "Resolved production UI/API integration defects with backend teams, contributing to an approximately 30% reduction in defects.",
      "Delivered 5+ features per sprint while supporting application reliability and performance.",
    ],
  },
  {
    title: "Software Engineer",
    company: "Tata Consultancy Services · Banking",
    date: "AUG 2021 — AUG 2024",
    impact: "30–40%",
    impactNote: "faster deployments through CI/CD improvements",
    bullets: [
      "Delivered 15+ full stack features using Java, Spring Boot, React, and REST APIs for banking applications.",
      "Optimized Oracle SQL and Spring JDBC processing by approximately 30%; built Unix batch jobs handling 1,000+ records per run.",
      "Created reusable components and utilities that reduced development effort by approximately 25%.",
      "Maintained Jenkins CI/CD pipelines, cutting deployment time by 30–40%; helped reduce recurring defects by approximately 20%.",
      "Led sprint planning, delivery coordination, troubleshooting, and production support for a small team.",
    ],
  },
];

const skills = [
  [
    "01 / Server",
    "Backend development",
    "Java 8 / 17 / 25 · Spring Boot · Spring MVC · Node.js · REST APIs · Microservices · Spring JDBC · JPA / Hibernate · Spring Security · JWT · Kafka",
  ],
  [
    "02 / Interface",
    "Frontend development",
    "React.js · Next.js · TypeScript · JavaScript ES6+ · Redux Toolkit · HTML5 · CSS3 · Playwright · Storybook · Tailwind CSS · Material UI",
  ],
  [
    "03 / Platform",
    "Data & delivery",
    "Oracle SQL · PostgreSQL · Docker · Jenkins · GitHub Actions · Git · Maven · Unix",
  ],
  [
    "04 / Quality",
    "Testing & practice",
    "JUnit · Mockito · Postman · Agile / Scrum · CI/CD · Production debugging · Regression automation",
  ],
  [
    "05 / Exploration",
    "Generative AI",
    "Generative AI concepts · Retrieval-Augmented Generation · LLM concepts · Ollama local exploration · Spring AI · LangChain · OpenAI API · Prompt engineering",
  ],
  [
    "06 / Approach",
    "How I work",
    "Collaborative delivery · Reusable design · Root cause analysis · Performance tuning · Clear communication",
  ],
];

function SectionHeading({ label, title, note }) {
  return (
    <div className="section-head">
      <div>
        <div className="section-label">{label}</div>
        <h2 className="section-title">{title}</h2>
      </div>
      {note && <p className="section-note">{note}</p>}
    </div>
  );
}

function ProjectArt({ art }) {
  if (art === "memory")
    return (
      <div className="project-art">
        <div className="memory-preview" aria-label="Cards in a matching game">
          <span>✳</span>
          <span>◒</span>
          <span>✳</span>
          <span>✿</span>
        </div>
      </div>
    );
  if (art === "cinema")
    return (
      <div className="project-art">
        <div className="cinema-ui">
          <div className="ui-top">
            <span className="ui-brand">PVR CINEMAS</span>
            <span>NOW SHOWING　⌕</span>
          </div>
          <div className="movie-row">
            <div className="poster">
              THE LAST
              <br />
              HORIZON
            </div>
            <div className="poster">
              GOLDEN
              <br />
              HOUR
            </div>
            <div className="poster">
              DARK
              <br />
              MATTER
            </div>
          </div>
          <div className="ui-top">
            <span>SELECT YOUR SEATS</span>
            <span>SCREEN 02</span>
          </div>
          {[0, 1].map((row) => (
            <div className="seat-map" key={row}>
              {Array.from({ length: 18 }, (_, i) => (
                <i className="seat" key={i} />
              ))}
            </div>
          ))}
        </div>
      </div>
    );
  if (art === "shortener")
    return (
      <div className="project-art">
        <div className="shortener-art">
          <div className="url-box">https://your-long-url.com/...</div>
          <div className="url-button">Shorten ↗</div>
        </div>
      </div>
    );
  if (art === "banking")
    return (
      <div className="project-art">
        <div className="banking-stat">
          15<span>+</span>
          <small>FEATURES SHIPPED</small>
        </div>
      </div>
    );
  return null;
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);
  return (
    <div className="site-shell">
      <header className="profile-panel">
        <a className="profile-name" href="#home">
          Ayushi Mishra<span>.</span>
        </a>
        <div className="profile-role">Java Full Stack Developer</div>
        <p className="profile-summary">
          I build reliable web applications across Java, Spring Boot, React, and
          TypeScript.
        </p>
        <button
          className="menu-button"
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? "×" : "☰"}
        </button>
        <nav
          className={`nav${menuOpen ? " open" : ""}`}
          aria-label="Main navigation"
        >
          <a href="#about" onClick={closeMenu}>
            <i />
            About
          </a>
          <a href="#experience" onClick={closeMenu}>
            <i />
            Experience
          </a>
          <a href="#work" onClick={closeMenu}>
            <i />
            Projects
          </a>
          <a href="#skills" onClick={closeMenu}>
            <i />
            Skills
          </a>
        </nav>
        <div className="sidebar-links">
          <a
            href="https://github.com/AyushiShankar"
            target="_blank"
            rel="noreferrer"
          >
            GitHub ↗
          </a>
          <a
            href="https://www.linkedin.com/in/ayushi-mishra-fe101"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn ↗
          </a>
          <a href="mailto:mishrayu1998@gmail.com">Email ↗</a>
        </div>
        <a
          className="sidebar-resume"
          href="/Ayushi-Mishra-Resume.pdf"
          target="_blank"
          rel="noreferrer"
        >
          View résumé ↗
        </a>
      </header>
      <div className="right-column">
        <main className="main-content">
          <div className="wrap" id="home">
            <div className="intro-kicker">
              JAVA · SPRING BOOT · REACT · TYPESCRIPT · MICROSERVICES
            </div>
            <h1 className="main-heading">
              Building useful things,
              <br />
              <em>end to end.</em>
            </h1>
            <p className="main-intro">
              I’m a full stack engineer with 5+ years of experience building
              dependable applications for banking and insurance, working across
              services, interfaces, and the systems that connect them.
            </p>
            <div className="metrics" aria-label="Career highlights">
              <div className="metric">
                <strong>5+ yrs</strong>
                <span>Professional experience</span>
              </div>
              <div className="metric">
                <strong>15+</strong>
                <span>Full stack features</span>
              </div>
              <div className="metric">
                <strong>~30%</strong>
                <span>Faster data processing</span>
              </div>
              <div className="metric">
                <strong>30–40%</strong>
                <span>Less deployment time</span>
              </div>
            </div>
          </div>
          <section className="content-section" id="about">
            <div className="wrap about-row">
              <div>
                <div className="section-label">01 / A little about me</div>
                <h2 className="section-title">
                  Engineer by craft.
                  <br />
                  Curious by nature.
                </h2>
                <p className="about-copy" style={{ marginTop: 22 }}>
                  I enjoy connecting the details that make a product feel
                  complete: a clear interface, a dependable API, and a release
                  process people can trust. My background is in mechanical
                  engineering, and I bring that same systems mindset to building
                  software.
                </p>
              </div>
              <div className="about-details">
                {[
                  ["Education", "B.Tech, Mechanical Engineering"],
                  ["University", "SRMCEM, Lucknow · 2017–2021"],
                  ["Academic result", "CGPA 8.85"],
                  ["Recognition", "Star of the Month, TCS · 2022–2024"],
                  ["Certification", "HackerRank React Developer"],
                ].map(([label, value]) => (
                  <div className="detail" key={label}>
                    <span>{label}</span>
                    <strong>{value}</strong>
                  </div>
                ))}
              </div>
            </div>
          </section>
          <section
            className="content-section experience-section"
            id="experience"
          >
            <div className="wrap">
              <SectionHeading
                label="02 / Experience"
                title={
                  <>
                    Making systems work
                    <br />
                    better for people.
                  </>
                }
                note="Enterprise software experience across insurance and banking, with a focus on shipping well and keeping things reliable."
              />
              <div className="timeline">
                {roles.map((role) => (
                  <article className="role" key={role.company}>
                    <div>
                      <div className="role-meta">
                        <div>
                          <h3>{role.title}</h3>
                          <div className="role-company">{role.company}</div>
                        </div>
                        <div className="role-date">{role.date}</div>
                      </div>
                      <ul>
                        {role.bullets.map((bullet) => (
                          <li key={bullet}>{bullet}</li>
                        ))}
                      </ul>
                    </div>
                    <div className="role-impact">
                      <strong>{role.impact}</strong>
                      <span>{role.impactNote}</span>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>
          <section className="content-section" id="work">
            <div className="wrap">
              <SectionHeading
                label="03 / Selected work"
                title="Projects with purpose."
                note="A look at the products and systems I’ve been building, from booking flows to everyday developer tools."
              />
              <div className="projects">
                {projects.map((project) => (
                  <article
                    className={`project${project.featured ? " featured" : ""}`}
                    key={project.title}
                  >
                    <div className="project-top">
                      <span className="project-number">{project.number}</span>
                      <a
                        className="arrow"
                        href={
                          project.href || "https://github.com/AyushiShankar"
                        }
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`Open ${project.title}`}
                      >
                        ↗
                      </a>
                    </div>
                    <ProjectArt art={project.art} />
                    <div>
                      <div className="mono">{project.kind}</div>
                      <h3>{project.title}</h3>
                      <p>{project.description}</p>
                      <div className="chips">
                        {project.tags.map((tag) => (
                          <span className="chip" key={tag}>
                            {tag}
                          </span>
                        ))}
                      </div>
                      {project.href && (
                        <a
                          className="text-link project-link"
                          href={project.href}
                          target="_blank"
                          rel="noreferrer"
                        >
                          Play game ↗
                        </a>
                      )}
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>
          <section className="content-section" id="skills">
            <div className="wrap">
              <SectionHeading
                label="04 / Toolkit"
                title="A practical toolkit."
                note="The technologies I use to design, build, test, and ship software."
              />
              <div className="skills-grid">
                {skills.map(([label, title, detail]) => (
                  <div className="skill" key={title}>
                    <span className="mono">{label}</span>
                    <h3>{title}</h3>
                    <p>{detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>
          <section className="contact" id="contact">
            <div className="wrap contact-inner">
              <div>
                <div className="section-label">05 / Get in touch</div>
                <h2>
                  Have a good problem
                  <br />
                  to solve?
                </h2>
              </div>
              <div className="contact-links">
                <a href="mailto:mishrayu1998@gmail.com">
                  mishrayu1998@gmail.com ↗
                </a>
                <a href="tel:+916392274244">+91 63922 74244 ↗</a>
                <a
                  href="https://www.linkedin.com/in/ayushi-mishra-fe101"
                  target="_blank"
                  rel="noreferrer"
                >
                  LinkedIn ↗
                </a>
              </div>
            </div>
          </section>
        </main>
        <footer className="wrap footer">
          <span>
            © {new Date().getFullYear()} Ayushi Mishra · Built with care
          </span>
          <div className="footer-links">
            <a
              href="https://github.com/AyushiShankar"
              target="_blank"
              rel="noreferrer"
            >
              GitHub ↗
            </a>
            <a
              href="https://www.linkedin.com/in/ayushi-mishra-fe101"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn ↗
            </a>
            <a href="#home">Back to top ↑</a>
          </div>
        </footer>
      </div>
    </div>
  );
}

export default App;
