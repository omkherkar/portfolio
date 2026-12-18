import React from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowDownRight, ArrowUpRight, Github, Linkedin, Mail, Menu, X,
  Code2, Database, Layers3, Globe2, Terminal, Sparkles
} from "lucide-react";
import "./styles.css";

const profile = {
  name: "Om Kherkar",
  role: "Full-Stack Developer",
  location: "India",
  email: "your.email@example.com",
  github: "https://github.com/YOUR_GITHUB_USERNAME",
  linkedin: "https://www.linkedin.com/in/YOUR_LINKEDIN_USERNAME/",
  resume: "/resume.pdf"
};

const projects = [
  {
    number: "01",
    name: "Two-Sided Recruitment System",
    type: "NLP · Machine Learning · Web Application",
    description: "A recruitment platform that compares candidate resumes with job descriptions, highlights missing skills, and helps recruiters discover relevant candidates.",
    stack: ["Python", "NLP", "Machine Learning", "React"],
    link: "https://github.com/YOUR_GITHUB_USERNAME/REPOSITORY_NAME"
  },
  {
    number: "02",
    name: "Booking Management System",
    type: "Full-Stack Web Application",
    description: "A role-based booking management application with separate user and admin workflows, backed by a relational database.",
    stack: ["Laravel", "PHP", "MySQL", "Bootstrap"],
    link: "https://github.com/YOUR_GITHUB_USERNAME/REPOSITORY_NAME"
  },
  {
    number: "03",
    name: "Blogging System",
    type: "Backend · Database · Web Development",
    description: "A content management application for creating and managing blog posts, with database-backed operations and a straightforward user experience.",
    stack: ["PHP", "MySQL", "JavaScript", "HTML/CSS"],
    link: "https://github.com/YOUR_GITHUB_USERNAME/REPOSITORY_NAME"
  }
];

const skillGroups = [
  { icon: Code2, title: "Frontend", items: ["React.js", "JavaScript", "HTML5", "CSS3", "Tailwind CSS", "Vite", "Three.js"] },
  { icon: Terminal, title: "Backend", items: ["Node.js", "Express.js", "REST APIs", "Python"] },
  { icon: Database, title: "Databases", items: ["MongoDB", "SQL", "MySQL", "PostgreSQL"] },
  { icon: Layers3, title: "Tools & Concepts", items: ["Git", "GitHub", "Postman", "Authentication", "API Integration"] }
];

function App() {
  const [menuOpen, setMenuOpen] = React.useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />
      <header className="nav-wrap">
        <nav className="nav container">
          <a className="brand" href="#home" onClick={closeMenu}><span>O</span>K.</a>
          <button className="menu-toggle" aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
          <div className={`nav-links ${menuOpen ? "open" : ""}`}>
            {["About", "Skills", "Projects", "Experience", "Contact"].map(item =>
              <a key={item} href={`#${item.toLowerCase()}`} onClick={closeMenu}>{item}</a>
            )}
            <a className="nav-cta" href={profile.github} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={15} /></a>
          </div>
        </nav>
      </header>

      <main>
        <section className="hero container" id="home">
          <div className="hero-copy">
            <div className="eyebrow"><span className="status-dot" /> AVAILABLE FOR OPPORTUNITIES</div>
            <h1>Building useful<br /><span className="gradient-text">things for the web.</span></h1>
            <p className="hero-lead">
              Hey, I'm <strong>{profile.name}</strong> — a developer who enjoys turning ideas into
              reliable, thoughtful digital experiences.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">Explore my work <ArrowUpRight size={17} /></a>
              <a className="button button-ghost" href="#contact">Let's connect <ArrowDownRight size={17} /></a>
            </div>
            <div className="social-row">
              <a href={profile.github} target="_blank" rel="noreferrer"><Github size={17} /> GitHub</a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={17} /> LinkedIn</a>
              <span><Globe2 size={16} /> {profile.location}</span>
            </div>
          </div>
          <div className="hero-visual" aria-label="Developer code illustration">
            <div className="orbit orbit-a" /><div className="orbit orbit-b" />
            <div className="code-window">
              <div className="window-top"><div className="window-dots"><i /><i /><i /></div><span>developer.js</span><span className="window-lock">●</span></div>
              <div className="code-body">
                <div><span className="line-no">01</span><span className="syntax-purple">const</span> developer = {"{"}</div>
                <div><span className="line-no">02</span>  name: <span className="syntax-green">'Om Kherkar'</span>,</div>
                <div><span className="line-no">03</span>  focus: <span className="syntax-green">'Full-stack'</span>,</div>
                <div><span className="line-no">04</span>  build: [</div>
                <div><span className="line-no">05</span>    <span className="syntax-blue">'Web apps'</span>,</div>
                <div><span className="line-no">06</span>    <span className="syntax-blue">'APIs'</span>,</div>
                <div><span className="line-no">07</span>    <span className="syntax-blue">'Creative ideas'</span></div>
                <div><span className="line-no">08</span>  ]</div>
                <div><span className="line-no">09</span>{"};"}</div>
                <div className="code-cursor"><span className="line-no">10</span><span className="cursor" /></div>
              </div>
              <div className="window-footer"><span><span className="status-dot" /> Ready to build</span><span>UTF-8&nbsp; · &nbsp;JavaScript</span></div>
            </div>
            <div className="floating-chip chip-top"><Sparkles size={15} /> Curious by nature</div>
            <div className="floating-chip chip-bottom"><Code2 size={15} /> Learn · Build · Improve</div>
          </div>
          <a className="scroll-cue" href="#about">SCROLL TO EXPLORE <span /></a>
        </section>

        <section className="section container" id="about">
          <div className="section-kicker">01 / ABOUT</div>
          <div className="about-grid">
            <h2>Developer mindset.<br /><span className="muted">Problem-solving first.</span></h2>
            <div className="about-text">
              <p>I'm a B.Tech CSE/IT student interested in full-stack development, backend engineering, and emerging web technologies. I enjoy understanding how systems work — from clean interfaces to APIs and databases.</p>
              <p>I've worked with web technologies through internships and projects, and I'm continuously strengthening my fundamentals in software development, data structures, and databases.</p>
              <div className="stat-row">
                <div><strong>Full-stack</strong><span>Development focus</span></div>
                <div><strong>3+</strong><span>Project experiences</span></div>
                <div><strong>Always</strong><span>Learning mindset</span></div>
              </div>
            </div>
          </div>
        </section>

        <section className="section container" id="skills">
          <div className="section-kicker">02 / TOOLKIT</div>
          <div className="section-heading"><h2>Technologies I work with.</h2><p>A practical toolkit that keeps growing with every project.</p></div>
          <div className="skills-grid">
            {skillGroups.map(({icon: Icon, title, items}) => <article className="skill-card" key={title}>
              <div className="skill-icon"><Icon size={20} /></div><h3>{title}</h3>
              <div className="tags">{items.map(item => <span key={item}>{item}</span>)}</div>
            </article>)}
          </div>
        </section>

        <section className="section container" id="projects">
          <div className="section-kicker">03 / SELECTED WORK</div>
          <div className="section-heading projects-heading"><div><h2>Things I've built.</h2><p>A selection of projects across web development and machine learning.</p></div><a className="text-link" href={profile.github} target="_blank" rel="noreferrer">More on GitHub <ArrowUpRight size={16} /></a></div>
          <div className="projects-list">
            {projects.map(project => <article className="project-card" key={project.number}>
              <div className="project-number">{project.number}</div>
              <div className="project-content"><div className="project-type">{project.type}</div><h3>{project.name}</h3><p>{project.description}</p><div className="tags">{project.stack.map(s => <span key={s}>{s}</span>)}</div></div>
              <a className="project-link" href={project.link} target="_blank" rel="noreferrer" aria-label={`View ${project.name} on GitHub`}><ArrowUpRight size={21} /></a>
            </article>)}
          </div>
          <p className="edit-note">Project links are placeholders — replace them with your actual repository URLs before publishing.</p>
        </section>

        <section className="section container" id="experience">
          <div className="section-kicker">04 / EXPERIENCE</div>
          <div className="section-heading"><h2>Learning by doing.</h2><p>Hands-on experience building and improving web applications.</p></div>
          <div className="timeline">
            <article className="timeline-item"><div className="timeline-marker" /><div className="timeline-meta">INTERNSHIP · 1STOP.AI <span>JUN — AUG 2025</span></div><h3>Full Stack Developer Intern</h3><p>Worked with frontend and backend web technologies, including JavaScript, PHP, Laravel, Vite, and Tailwind CSS. Practiced debugging, implementation, and improving application workflows.</p></article>
            <article className="timeline-item"><div className="timeline-marker" /><div className="timeline-meta">INTERNSHIP · WORSIGO</div><h3>Web Development Intern</h3><p>Gained practical experience with PHP, SQL, XAMPP, and Laravel while contributing to web application projects.</p></article>
            <article className="timeline-item"><div className="timeline-marker" /><div className="timeline-meta">RESEARCH PROJECT</div><h3>Two-Sided Recruitment System</h3><p>Presented a project exploring NLP and machine learning for matching resumes with job descriptions and supporting recruiter workflows.</p></article>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="container contact-inner">
            <div className="section-kicker">05 / GET IN TOUCH</div>
            <h2>Have an idea?<br /><span className="gradient-text">Let's build it.</span></h2>
            <p>I'm open to discussing software development opportunities, interesting projects, and collaborations.</p>
            <a className="button button-primary" href={`mailto:${profile.email}`}>Say hello <Mail size={17} /></a>
            <div className="contact-links"><a href={profile.github} target="_blank" rel="noreferrer"><Github size={17} /> GitHub</a><a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={17} /> LinkedIn</a><a href={`mailto:${profile.email}`}><Mail size={17} /> Email</a></div>
          </div>
        </section>
      </main>
      <footer className="footer container"><a className="brand" href="#home"><span>O</span>K.</a><span>Designed & built by {profile.name} · {new Date().getFullYear()}</span><a href="#home">Back to top ↑</a></footer>
    </>
  );
}

createRoot(document.getElementById("root")).render(<App />);
