import "./App.css"
import { useState } from "react"
import { motion } from "framer-motion"

function App() {
  const [dark, setDark] = useState(true)

  const skills = [
    { name: "Python", level: "90%" },
    { name: "Machine Learning", level: "95%" },
    { name: "Deep Learning", level: "94%" },
    { name: "Data Analysis", level: "96%" },
    { name: "SQL & Databases", level: "94%" },
    { name: "API Integration", level: "88%" },
    { name: "AI Automation", level: "90%" },
  ]

  const projects = [
    {
      title: "AI Companion App",
      desc: "An intelligent chatbot with emotion detection, contextual memory, and a smooth conversational experience.",
      tech: ["Python", "NLP", "AI"],
    },
    {
      title: "Android Malware Detection",
      desc: "A hybrid deep learning system that detects malicious Android applications using intelligent classification.",
      tech: ["Deep Learning", "Security", "Python"],
    },
    {
      title: "Data Analysis Projects",
      desc: "Insightful dashboards and analysis workflows using Python, Pandas, Matplotlib, and real-world datasets.",
      tech: ["Pandas", "Visualization", "Analytics"],
    },
  ]

  return (
    <div className={dark ? "app dark" : "app light"}>
      <div className="bg-orb orb1"></div>
      <div className="bg-orb orb2"></div>
      <div className="bg-orb orb3"></div>
      <div className="grid-overlay"></div>

      <nav className="navbar">
        <div className="logo">Shahmul</div>

        <ul className="nav-links">
          <li><a href="#about">About</a></li>
          <li><a href="#skills">Skills</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>

        <button className="toggle" onClick={() => setDark(!dark)}>
          {dark ? "Light" : "Dark"}
        </button>
      </nav>

      <section className="hero">
        <div className="hero-text">
          <motion.p
            className="hero-badge"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            Final Year CSE Student • Data Science • Artificial Intelligence • Machine Learning • Deep Learning
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9 }}
          >
            Hi, I’m <span>Shahmul Islam</span>
          </motion.h1>

          <motion.h2
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.9 }}
          >
            I design intelligent digital solutions with AI, data, and automation.
          </motion.h2>

          <motion.p
            className="hero-description"
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.9 }}
          >
            I work on Machine Learning, Deep Learning, Data Analysis, API Integration,
            and AI-powered workflows to build useful, modern, and impactful systems.
          </motion.p>

          <motion.div
            className="hero-buttons"
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.9 }}
          >
            <a href="#projects" className="btn primary">View Projects</a>
            <a href="#contact" className="btn secondary">Let’s Connect</a>
          </motion.div>

          <motion.div
            className="hero-stats"
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.9 }}
          >
            <div className="stat-card">
              <h3>7+</h3>
              <p>Core Skills</p>
            </div>
            <div className="stat-card">
              <h3>3+</h3>
              <p>Featured Projects</p>
            </div>
            <div className="stat-card">
              <h3>2026</h3>
              <p>Portfolio Edition</p>
            </div>
          </motion.div>
        </div>

        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
        >
          <div className="visual-card main-card">
            <p className="mini-title">Focus Areas</p>
            <div className="chip-wrap">
              <span>Machine Learning</span>
              <span>Deep Learning</span>
              <span>AI Automation</span>
              <span>Python</span>
              <span>APIs</span>
              <span>Data Analysis</span>
            </div>
          </div>

          <div className="floating-card card-a">Creative</div>
          <div className="floating-card card-b">Dynamic</div>
          <div className="floating-card card-c">Professional</div>
        </motion.div>
      </section>

      <section className="section" id="about">
        <motion.div
          className="section-box"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <p className="section-tag">About Me</p>
          <h2>Turning ideas into practical AI-driven solutions</h2>
          <p className="section-text">
            I am a final-year CSE student at East West University with a strong interest in
            Data Science, Artificial Intelligence, and intelligent software systems. I enjoy
            solving real-world problems through Machine Learning, Deep Learning, automation,
            and data-driven decision making. My goal is to create projects that are not only
            technically strong but also visually polished and useful in real life.
          </p>
        </motion.div>
      </section>

      <section className="section" id="skills">
        <p className="section-tag center">Technical Skills</p>
        <h2 className="section-heading center">What I work with</h2>

        <div className="skills-grid">
          {skills.map((skill, i) => (
            <motion.div
              key={i}
              className="skill-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -8, scale: 1.02 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
            >
              <div className="skill-top">
                <h3>{skill.name}</h3>
                <span>{skill.level}</span>
              </div>
              <div className="skill-bar">
                <motion.div
                  className="skill-fill"
                  initial={{ width: 0 }}
                  whileInView={{ width: skill.level }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.2, delay: i * 0.08 }}
                ></motion.div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="section" id="projects">
        <p className="section-tag center">Projects</p>
        <h2 className="section-heading center">Featured work</h2>

        <div className="projects-grid">
          {projects.map((proj, i) => (
            <motion.div
              className="project-card"
              key={i}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -10 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <div className="project-glow"></div>
              <h3>{proj.title}</h3>
              <p>{proj.desc}</p>

              <div className="tech-stack">
                {proj.tech.map((item, idx) => (
                  <span key={idx}>{item}</span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="section" id="contact">
        <motion.div
          className="contact-box"
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <p className="section-tag">Contact</p>
          <h2>Let’s build something impactful</h2>
          <p className="section-text">
            I’m open to internships, collaborations, research opportunities, and exciting
            AI or data-focused projects.
          </p>

          <div className="contact-grid">
            <div className="contact-item">
              <span>Email</span>
              <p>shahmulislam055@gmail.com</p>
            </div>
            <div className="contact-item">
              <span>Phone</span>
              <p>+8801781386324</p>
            </div>
            <div className="contact-item">
              <span>Location</span>
              <p>Bangladesh</p>
            </div>
          </div>
        </motion.div>
      </section>

      <footer>
        <p>© 2026 Shahmul Islam • Portfolio</p>
      </footer>
    </div>
  )
}

export default App