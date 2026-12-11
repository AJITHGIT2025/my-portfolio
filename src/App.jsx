
import { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import "./App.css";

const skills = [
  {
    title: "Programming",
    subtitle: "Systems & algorithmic languages",
    icon: "bi-code-square",
    items: [["C++", 90], ["Python", 85], ["Java", 80], ["JavaScript", 80]],
    tags: ["C++", "Python", "Java", "JavaScript"],
  },
  {
    title: "Web Development",
    subtitle: "Frontend & backend technologies",
    icon: "bi-window",
    items: [["HTML5", 95], ["CSS3", 90], ["React", 80], ["Node.js", 75]],
    tags: ["HTML", "CSS", "React", "Node.js"],
  },
  {
    title: "Database",
    subtitle: "Data storage & management",
    icon: "bi-database",
    items: [["MySQL", 85], ["PostgreSQL", 75], ["MongoDB", 70]],
    tags: ["MySQL", "PostgreSQL", "MongoDB"],
  },
  {
    title: "Tools & Platforms",
    subtitle: "Development workflow",
    icon: "bi-tools",
    items: [["Git", 90], ["GitHub", 90], ["VS Code", 95]],
    tags: ["Git", "GitHub", "VS Code"],
  },
];

const projects = [
  {
    id: "code-arena",
    category: "Full-Stack Web",
    title: "CODE ARENA – Online Programming Practice Platform",
    description:
      "Interactive coding practice web platform with curated algorithmic problem sets, automated test-case validation, submission history tracking, and performance leaderboards.",
    image: "project-code-arena.svg",
    technologies: ["React", "TypeScript", "Node.js", "Prisma", "Judge0"],
    github: "https://github.com/ajithc-dev/code-arena",
    details:
      "A programming practice platform that supports C, C++, Java and Python. It includes student accounts, an admin dashboard, sample and hidden test cases, and code submission evaluation.",
  },
  {
    id: "traffic-ai",
    category: "AI & Computer Vision",
    title: "Intelligent Urban Traffic Analytics",
    description:
      "Computer-vision traffic management system that detects lane-wise vehicle density and dynamically optimizes traffic signal timings to reduce congestion.",
    image: "project-traffic-ai.svg",
    technologies: ["Python", "OpenCV", "YOLO", "SUMO", "TraCI"],
    github:
      "https://github.com/ajithc-dev/intelligent-urban-traffic-analytics",
    details:
      "An adaptive traffic signal simulation that uses vehicle-density information to adjust signal phases. The prototype uses SUMO and Python-based traffic control.",
  },
  {
    id: "hevc-system",
    category: "Multimedia Systems",
    title: "HEVC-Based Video Compression and Quality Analysis",
    description:
      "Video encoding and benchmarking system analyzing H.265/HEVC bitrate reduction against objective quality metrics such as PSNR and SSIM.",
    image: "project-hevc.svg",
    technologies: ["C++", "Python", "H.265", "FFmpeg"],
    github: "https://github.com/ajithc-dev/hevc-video-quality-analysis",
    details:
      "A multimedia engineering project for comparing video compression performance using bitrate and quality measurements across encoding configurations.",
  },
];

const certifications = [
  {
    icon: "bi-diagram-2-fill",
    provider: "NPTEL / Coursera • 2025",
    title: "Data Structures & Algorithms in C++",
    description:
      "Graphs, dynamic programming, trees, and asymptotic complexity analysis.",
    id: "CERT-DSA-2025",
  },
  {
    icon: "bi-database-check",
    provider: "Oracle Academy / HackerRank • 2025",
    title: "Database Design & SQL Programming",
    description:
      "Relational modeling, normalization, subqueries, indexing, and transactions.",
    id: "CERT-SQL-2025",
  },
  {
    icon: "bi-code-slash",
    provider: "freeCodeCamp • 2024",
    title: "Responsive Web Design & JavaScript",
    description:
      "Semantic HTML, modern CSS, accessibility, and JavaScript applications.",
    id: "CERT-WEB-2024",
  },
];

const achievements = [
  {
    icon: "bi-award-fill",
    title: "National Hackathon Finalist",
    description:
      "Shortlisted among teams for building an adaptive urban traffic optimization prototype.",
  },
  {
    icon: "bi-lightning-charge-fill",
    title: "500+ Coding Problems Solved",
    description:
      "Algorithmic challenges across coding platforms using C++ and Python.",
  },
  {
    icon: "bi-stars",
    title: "Academic Excellence",
    description:
      "Academic performance and consistent progress in Computer Science studies.",
  },
];

function SectionHeading({ number, label, title, subtitle }) {
  return (
    <div className="section-header">
      <span className="section-tag">
        {number}. {label}
      </span>
      <h2 className="section-title">{title}</h2>
      {subtitle && <p className="section-subtitle">{subtitle}</p>}
    </div>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [formMessage, setFormMessage] = useState("");

  const closeMenu = () => setMenuOpen(false);

  const handleContactSubmit = (event) => {
    event.preventDefault();

    const form = event.currentTarget;
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    const data = new FormData(form);
    const name = data.get("name");
    const email = data.get("email");
    const subject = data.get("subject");
    const message = data.get("message");

    const mailto = `mailto:YOUR_EMAIL@example.com?subject=${encodeURIComponent(
      subject || "Portfolio enquiry"
    )}&body=${encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\n${message}`
    )}`;

    window.location.href = mailto;
    setFormMessage("Your email application should open with the message.");
    form.reset();
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText("YOUR_EMAIL@example.com");
      setFormMessage("Email address copied.");
    } catch {
      setFormMessage("Unable to copy. Please copy the email manually.");
    }
  };

  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>

      {/* Navigation */}
      <header className="site-header sticky-top">
        <nav className="navbar navbar-expand-lg navbar-dark">
          <div className="container">
            <a className="navbar-brand d-flex align-items-center gap-2" href="#home">
              <span className="brand-mark">AC</span>
              <span className="brand-text">Ajith C</span>
            </a>

            <button
              className="navbar-toggler"
              type="button"
              aria-label="Toggle navigation"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen(!menuOpen)}
            >
              <span className="navbar-toggler-icon" />
            </button>

            <div className={`collapse navbar-collapse ${menuOpen ? "show" : ""}`}>
              <ul className="navbar-nav ms-auto align-items-lg-center gap-lg-1">
                {["Home", "About", "Education", "Skills", "Projects", "Certifications", "Contact"].map(
                  (item) => (
                    <li className="nav-item" key={item}>
                      <a
                        className="nav-link"
                        href={`#${item.toLowerCase()}`}
                        onClick={closeMenu}
                      >
                        {item}
                      </a>
                    </li>
                  )
                )}
              </ul>

              <a
                href="/assets/resume.pdf"
                download="Ajith_C_Resume.pdf"
                className="btn btn-sky btn-sm ms-lg-3 mt-3 mt-lg-0"
              >
                <i className="bi bi-download me-2" />
                Download Resume
              </a>
            </div>
          </div>
        </nav>
      </header>

      <main id="main-content">
        {/* Hero */}
        <section id="home" className="hero-section">
          <div className="hero-glow" />
          <div className="container position-relative">
            <div className="row align-items-center gy-5">
              <div className="col-lg-7">
                <div className="hero-badge">
                  <span className="status-dot" />
                  Available for Software Engineering Internships
                </div>

                <p className="hero-greeting">Hello, I'm</p>
                <h1 className="hero-name">Ajith C</h1>
                <h2 className="hero-title">
                  B.Tech Computer Science Student
                </h2>

                <p className="hero-summary">
                  Passionate about designing efficient software systems,
                  solving complex algorithmic challenges, and building clean,
                  responsive web applications that create real-world impact.
                </p>

                <div className="d-flex flex-wrap gap-3 mb-4">
                  <a href="#projects" className="btn btn-sky btn-lg">
                    View My Projects <i className="bi bi-arrow-right ms-2" />
                  </a>
                  <a href="#contact" className="btn btn-outline-sky btn-lg">
                    <i className="bi bi-envelope me-2" />
                    Contact Me
                  </a>
                </div>

                <div className="hero-socials">
                  <span className="social-label">Connect:</span>
                  <a href="https://github.com/ajithc-dev" target="_blank" rel="noreferrer" aria-label="GitHub">
                    <i className="bi bi-github" />
                  </a>
                  <a href="https://www.linkedin.com/in/ajithc-dev" target="_blank" rel="noreferrer" aria-label="LinkedIn">
                    <i className="bi bi-linkedin" />
                  </a>
                  <a href="mailto:YOUR_EMAIL@example.com" aria-label="Email">
                    <i className="bi bi-envelope-fill" />
                  </a>
                </div>
              </div>

              <div className="col-lg-5 text-center">
                <div className="profile-frame">
                  <img
                    src="/assets/images/profile-avatar.svg"
                    alt="Ajith C profile"
                    className="profile-img"
                    onError={(e) => {
                      e.currentTarget.style.display = "none";
                    }}
                  />
                  <div className="profile-fallback">AC</div>
                  <div className="profile-chip profile-chip-top">
                    <i className="bi bi-code-slash" /> Full-Stack & AI
                  </div>
                  <div className="profile-chip profile-chip-bottom">
                    <i className="bi bi-mortarboard-fill" /> CSE '27
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* About */}
        <section id="about" className="section-padding section-light">
          <div className="container">
            <SectionHeading
              number="01"
              label="About Me"
              title="Engineering Solutions with Clarity & Purpose"
            />

            <div className="row g-4">
              <div className="col-lg-7">
                <div className="surface-card h-100 p-4 p-lg-5">
                  <h3 className="card-heading">Professional Summary</h3>
                  <p>
                    I am a dedicated <strong>B.Tech Computer Science and Engineering</strong>{" "}
                    undergraduate with a foundation in software development,
                    data structures, algorithms, and database systems. I enjoy
                    translating technical problems into reliable code.
                  </p>
                  <p>
                    My interests include <strong>full-stack web engineering</strong>,
                    problem-solving in C++ and Python, and applying AI and
                    systems optimization to practical domains.
                  </p>

                  <div className="d-flex flex-wrap gap-2 mt-4">
                    {[
                      "Software Development",
                      "Problem Solving",
                      "Applied AI & Systems",
                      "Clean Architecture",
                    ].map((tag) => (
                      <span className="interest-pill" key={tag}>{tag}</span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="col-lg-5">
                <div className="surface-card h-100 p-4 p-lg-5">
                  <h3 className="card-heading mb-4">Quick Profile</h3>
                  <ul className="info-list">
                    <li>
                      <i className="bi bi-geo-alt-fill" />
                      <div><span>Location</span><strong>Update your location</strong></div>
                    </li>
                    <li>
                      <i className="bi bi-mortarboard-fill" />
                      <div><span>Degree</span><strong>B.Tech Computer Science & Engineering</strong></div>
                    </li>
                    <li>
                      <i className="bi bi-envelope-fill" />
                      <div><span>Email</span><strong>YOUR_EMAIL@example.com</strong></div>
                    </li>
                    <li>
                      <i className="bi bi-briefcase-fill" />
                      <div><span>Focus</span><strong>Software Engineering & Full-Stack Web</strong></div>
                    </li>
                  </ul>
                  <a href="#contact" className="btn btn-navy w-100 mt-3">
                    Let's Collaborate <i className="bi bi-arrow-up-right ms-2" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Education */}
        <section id="education" className="section-padding section-soft">
          <div className="container">
            <SectionHeading
              number="02"
              label="Education"
              title="Academic Background"
              subtitle="My academic journey and educational qualifications."
            />

            <div className="row g-4">
              <div className="col-lg-6">
                <article className="edu-card edu-featured h-100">
                  <span className="edu-year">2023 – 2027 (Pursuing)</span>
                  <h3>Bachelor of Technology (B.Tech)</h3>
                  <h4>Computer Science & Engineering</h4>
                  <p className="edu-institution">Your College / University Name</p>
                  <p>
                    Core coursework in Data Structures & Algorithms,
                    Object-Oriented Programming, DBMS, Operating Systems,
                    Computer Networks, and Software Engineering.
                  </p>
                  <div className="tag-list">
                    {["DSA", "DBMS", "OS", "Computer Networks"].map((x) => <span key={x}>{x}</span>)}
                  </div>
                </article>
              </div>

              <div className="col-lg-6 d-flex flex-column gap-4">
                <article className="edu-card">
                  <span className="edu-year">Update years</span>
                  <h3>Higher Secondary Education</h3>
                  <h4>Class XII – Science</h4>
                  <p className="edu-institution">Your School Name</p>
                  <p>Update this section with your school, subjects, and percentage.</p>
                </article>
                <article className="edu-card">
                  <span className="edu-year">Update years</span>
                  <h3>Secondary School Certificate</h3>
                  <h4>Class X</h4>
                  <p className="edu-institution">Your School Name</p>
                  <p>Update this section with your school and academic score.</p>
                </article>
              </div>
            </div>
          </div>
        </section>

        {/* Skills */}
        <section id="skills" className="section-padding section-light">
          <div className="container">
            <SectionHeading
              number="03"
              label="Technical Skills"
              title="Languages, Frameworks & Tools"
              subtitle="Technologies and tools used in my development work."
            />

            <div className="row g-4">
              {skills.map((group) => (
                <div className="col-md-6" key={group.title}>
                  <div className="skill-card h-100">
                    <div className="skill-card-header">
                      <span className="skill-icon"><i className={`bi ${group.icon}`} /></span>
                      <div>
                        <h3>{group.title}</h3>
                        <p>{group.subtitle}</p>
                      </div>
                    </div>

                    {group.items.map(([name, percent]) => (
                      <div className="skill-meter" key={name}>
                        <div className="d-flex justify-content-between mb-2">
                          <span>{name}</span><span>{percent}%</span>
                        </div>
                        <div className="skill-track">
                          <div className="skill-fill" style={{ width: `${percent}%` }} />
                        </div>
                      </div>
                    ))}

                    <div className="tag-list mt-4">
                      {group.tags.map((tag) => <span key={tag}>{tag}</span>)}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Projects */}
        <section id="projects" className="section-padding section-soft">
          <div className="container">
            <SectionHeading
              number="04"
              label="Featured Projects"
              title="Engineering & Research Work"
              subtitle="Selected software, AI, and multimedia engineering projects."
            />

            <div className="row g-4">
              {projects.map((project) => (
                <div className="col-lg-4 col-md-6" key={project.id}>
                  <article className="project-card h-100">
                    <div className="project-media">
                      <img
                        src={`/assets/images/${project.image}`}
                        alt=""
                        onError={(e) => {
                          e.currentTarget.style.display = "none";
                        }}
                      />
                      <span>{project.category}</span>
                    </div>
                    <div className="project-body">
                      <h3>{project.title}</h3>
                      <p>{project.description}</p>
                      <div className="tag-list mb-4">
                        {project.technologies.map((tech) => <span key={tech}>{tech}</span>)}
                      </div>
                      <div className="d-flex gap-2 mt-auto">
                        <a href={project.github} target="_blank" rel="noreferrer" className="btn btn-outline-navy flex-fill">
                          <i className="bi bi-github me-1" /> GitHub
                        </a>
                        <button
                          className="btn btn-navy flex-fill"
                          onClick={() => setSelectedProject(project)}
                        >
                          <i className="bi bi-eye me-1" /> Details
                        </button>
                      </div>
                    </div>
                  </article>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Certifications */}
        <section id="certifications" className="section-padding section-light">
          <div className="container">
            <SectionHeading
              number="05"
              label="Certifications & Achievements"
              title="Credentials & Milestones"
              subtitle="Certifications, learning milestones, and achievements."
            />

            <h3 className="subsection-title">
              <i className="bi bi-patch-check-fill" /> Certifications
            </h3>
            <div className="row g-4 mb-5">
              {certifications.map((cert) => (
                <div className="col-lg-4 col-md-6" key={cert.id}>
                  <article className="cert-card h-100">
                    <div className="cert-icon"><i className={`bi ${cert.icon}`} /></div>
                    <span>{cert.provider}</span>
                    <h3>{cert.title}</h3>
                    <p>{cert.description}</p>
                    <small>Credential ID: {cert.id}</small>
                  </article>
                </div>
              ))}
            </div>

            <h3 className="subsection-title">
              <i className="bi bi-trophy-fill" /> Achievements
            </h3>
            <div className="row g-4">
              {achievements.map((item) => (
                <div className="col-lg-4 col-md-6" key={item.title}>
                  <article className="achievement-card h-100">
                    <span><i className={`bi ${item.icon}`} /></span>
                    <div>
                      <h3>{item.title}</h3>
                      <p>{item.description}</p>
                    </div>
                  </article>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="section-padding section-soft">
          <div className="container">
            <SectionHeading
              number="06"
              label="Contact"
              title="Get In Touch"
              subtitle="Interested in internships, software projects, or technical collaborations? Send a message."
            />

            <div className="row g-4">
              <div className="col-lg-5">
                <div className="contact-panel h-100">
                  <h3>Contact Information</h3>
                  <p>Feel free to reach out by email or connect through GitHub and LinkedIn.</p>

                  <div className="contact-item">
                    <i className="bi bi-envelope-fill" />
                    <div>
                      <span>Email</span>
                      <a href="mailto:YOUR_EMAIL@example.com">YOUR_EMAIL@example.com</a>
                    </div>
                    <button onClick={copyEmail} aria-label="Copy email">
                      <i className="bi bi-clipboard" />
                    </button>
                  </div>
                  <div className="contact-item">
                    <i className="bi bi-linkedin" />
                    <div>
                      <span>LinkedIn</span>
                      <a href="https://www.linkedin.com/in/ajithc-dev" target="_blank" rel="noreferrer">
                        linkedin.com/in/ajithc-dev
                      </a>
                    </div>
                  </div>
                  <div className="contact-item">
                    <i className="bi bi-github" />
                    <div>
                      <span>GitHub</span>
                      <a href="https://github.com/ajithc-dev" target="_blank" rel="noreferrer">
                        github.com/ajithc-dev
                      </a>
                    </div>
                  </div>

                  <div className="availability-note">
                    <i className="bi bi-check-circle-fill" />
                    Open to internships and collaborative projects
                  </div>
                </div>
              </div>

              <div className="col-lg-7">
                <div className="surface-card p-4 p-lg-5 h-100">
                  <form onSubmit={handleContactSubmit}>
                    <div className="row g-3">
                      <div className="col-md-6">
                        <label className="form-label" htmlFor="contactName">Full Name *</label>
                        <input className="form-control custom-input" id="contactName" name="name" required />
                      </div>
                      <div className="col-md-6">
                        <label className="form-label" htmlFor="contactEmail">Email Address *</label>
                        <input className="form-control custom-input" id="contactEmail" name="email" type="email" required />
                      </div>
                      <div className="col-12">
                        <label className="form-label" htmlFor="contactSubject">Subject</label>
                        <input className="form-control custom-input" id="contactSubject" name="subject" />
                      </div>
                      <div className="col-12">
                        <label className="form-label" htmlFor="contactMessage">Message *</label>
                        <textarea className="form-control custom-input" id="contactMessage" name="message" rows="5" required />
                      </div>
                      <div className="col-12">
                        <button className="btn btn-sky btn-lg w-100" type="submit">
                          Send Message <i className="bi bi-send ms-2" />
                        </button>
                        {formMessage && <p className="form-message mt-3">{formMessage}</p>}
                      </div>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="site-footer">
        <div className="container d-flex flex-column flex-md-row justify-content-between align-items-center gap-3">
          <p className="mb-0">© {new Date().getFullYear()} Ajith C. All rights reserved.</p>
          <div className="footer-links">
            <a href="#home">Back to Top <i className="bi bi-arrow-up" /></a>
            <a href="https://github.com/ajithc-dev" target="_blank" rel="noreferrer">GitHub</a>
            <a href="https://www.linkedin.com/in/ajithc-dev" target="_blank" rel="noreferrer">LinkedIn</a>
          </div>
        </div>
      </footer>

      {/* Project details modal */}
      {selectedProject && (
        <div className="modal-backdrop-custom" onClick={() => setSelectedProject(null)}>
          <div
            className="project-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="projectModalTitle"
            onClick={(event) => event.stopPropagation()}
          >
            <button className="modal-close" onClick={() => setSelectedProject(null)} aria-label="Close">
              <i className="bi bi-x-lg" />
            </button>
            <span className="section-tag">{selectedProject.category}</span>
            <h2 id="projectModalTitle">{selectedProject.title}</h2>
            <p>{selectedProject.details}</p>
            <a href={selectedProject.github} target="_blank" rel="noreferrer" className="btn btn-sky">
              <i className="bi bi-github me-2" /> View GitHub
            </a>
          </div>
        </div>
      )}
    </>
  );
}

export default App;
