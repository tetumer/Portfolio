
import './App.css'
import { useEffect } from 'react'

function App() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.1 }
    )

    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el))

    return () => observer.disconnect()
  }, [])

  return (
    <>
      <main>
        <section className="hero reveal">
          <div className="container">
            <h1>Salauddin Titumir Uday</h1>
            <p className="tagline">Computer Science & Engineering Student</p>
            <p className="intro">
              Building web applications, machine learning research models,
              and developer tools. Interested in clean architecture,
              practical problem-solving, and exploring how things work.
            </p>

            <div className="actions">
              <a className="btn-primary" href="#">View Resume</a>
              <a className="link-accent" href="#projects">View Projects ↓</a>
              <a className="link-muted" href="#contact">Contact ↗</a>
            </div>
          </div>
        </section>

        <section className="projects reveal" id="projects">
          <div className="container">
            <h2>Featured Projects</h2>

            <div className="project-grid">

              <article className="card">
                <div className="card-header">
                  <h3 className="card-title">Hospital Management System</h3>
                  <span className="card-tag">Full-stack</span>
                </div>

                <div className="card-media">
                  <span className="card-glyph" aria-hidden="true">H</span>
                </div>

                <p className="card-outcome">
                  A role-based hospital management system with patient records,
                  appointment booking, prescriptions, and conflict detection.
                </p>

                <div className="card-pills">
                  <span className="pill">React</span>
                  <span className="pill">ASP.NET Core</span>
                  <span className="pill">SQLite</span>
                </div>

                <div className="card-links">
                  <a
                    className="card-link"
                    href="https://github.com/tetumer/Hostpital-app"
                    target="_blank"
                    rel="noreferrer"
                  >
                    GitHub ↗
                  </a>
                </div>
              </article>

              <article className="card">
                <div className="card-header">
                  <h3 className="card-title">Medicore</h3>
                  <span className="card-tag">PWA / ML</span>
                </div>

                <div className="card-media">
                  <span className="card-glyph" aria-hidden="true">M</span>
                </div>

                <p className="card-outcome">
                  A pharmacy management PWA for inventory and sales,
                  with demand prediction based on sales history.
                </p>

                <div className="card-pills">
                  <span className="pill">Angular</span>
                  <span className="pill">TypeScript</span>
                  <span className="pill">Machine Learning</span>
                </div>

                <div className="card-links">
                  <a
                    className="card-link"
                    href="https://github.com/tetumer/Medicore"
                    target="_blank"
                    rel="noreferrer"
                  >
                    GitHub ↗
                  </a>
                </div>
              </article>

              <article className="card">
                <div className="card-header">
                  <h3 className="card-title">MammXAI</h3>
                  <span className="card-tag">Research</span>
                </div>

                <div className="card-media">
                  <span className="card-glyph" aria-hidden="true">X</span>
                </div>

                <p className="card-outcome">
                  Research project exploring leakage-aware breast cancer
                  detection using machine learning.
                </p>

                <div className="card-pills">
                  <span className="pill">Python</span>
                  <span className="pill">Machine Learning</span>
                  <span className="pill">Research</span>
                </div>

                <div className="card-links">
                  <a
                    className="card-link"
                    href="https://github.com/tetumer/MammXAI"
                    target="_blank"
                    rel="noreferrer"
                  >
                    GitHub ↗
                  </a>
                </div>
              </article>

              <article className="card">
                <div className="card-header">
                  <h3 className="card-title">Tools</h3>
                  <span className="card-tag">Developer Tools</span>
                </div>

                <div className="card-media">
                  <span className="card-glyph" aria-hidden="true">T</span>
                </div>

                <p className="card-outcome">
                  A collection of small utilities and experiments
                  built to solve practical problems.
                </p>

                <div className="card-pills">
                  <span className="pill">Python</span>
                  <span className="pill">C++</span>
                  <span className="pill">Automation</span>
                </div>

                <div className="card-links">
                  <a
                    className="card-link"
                    href="https://github.com/tetumer/Tools"
                    target="_blank"
                    rel="noreferrer"
                  >
                    GitHub ↗
                  </a>
                </div>
              </article>

            </div>
          </div>
        </section>

        <section className="projects reveal" id="more-projects">
          <div className="container">
            <h2>More Projects</h2>

            <div className="project-grid">

              <article className="card">
                <div className="card-header">
                  <h3 className="card-title">Story-reader</h3>
                  <span className="card-tag">C++</span>
                </div>
                <p className="card-outcome">
                  A simple application for reading and adding stories.
                </p>
                <div className="card-links">
                  <a
                    className="card-link"
                    href="https://github.com/tetumer/Story-reader"
                    target="_blank"
                    rel="noreferrer"
                  >
                    GitHub ↗
                  </a>
                </div>
              </article>

              <article className="card">
                <div className="card-header">
                  <h3 className="card-title">Study-buddy</h3>
                  <span className="card-tag">Web App</span>
                </div>
                <p className="card-outcome">
                  A project focused on study and productivity.
                </p>
                <div className="card-links">
                  <a
                    className="card-link"
                    href="https://github.com/tetumer/Study-buddy"
                    target="_blank"
                    rel="noreferrer"
                  >
                    GitHub ↗
                  </a>
                </div>
              </article>

              <article className="card">
                <div className="card-header">
                  <h3 className="card-title">Task-</h3>
                  <span className="card-tag">Web App</span>
                </div>
                <p className="card-outcome">
                  A task management application with quizzes, rewards, and user profiles.
                </p>
                <div className="card-links">
                  <a
                    className="card-link"
                    href="https://github.com/tetumer/task-"
                    target="_blank"
                    rel="noreferrer"
                  >
                    GitHub ↗
                  </a>
                </div>
              </article>

              <article className="card">
                <div className="card-header">
                  <h3 className="card-title">Snap</h3>
                  <span className="card-tag">Project</span>
                </div>
                <p className="card-outcome">
                  Another project from my collection of experiments.
                </p>
                <div className="card-links">
                  <a
                    className="card-link"
                    href="https://github.com/tetumer/Snap"
                    target="_blank"
                    rel="noreferrer"
                  >
                    GitHub ↗
                  </a>
                </div>
              </article>

              <article className="card">
                <div className="card-header">
                  <h3 className="card-title">Uday_tg_bot</h3>
                  <span className="card-tag">Telegram Bot</span>
                </div>
                <p className="card-outcome">
                  A personal Telegram bot built to provide useful tools and automated interactions.
                </p>
                <div className="card-pills">
                  <span className="pill">Python</span>
                  <span className="pill">Telegram API</span>
                </div>
                <div className="card-links">
                  <a
                    className="card-link"
                    href="https://t.me/Uday_tg_bot?start=start"
                    target="_blank"
                    rel="noreferrer"
                  >
                    Open Bot ↗
                  </a>
                </div>
              </article>

            </div>

            <div className="actions">
              <a
                className="link-accent"
                href="https://github.com/tetumer?tab=repositories"
                target="_blank"
                rel="noreferrer"
              >
                Explore all repositories ↗
              </a>
            </div>
          </div>
        </section>






        <section className="skills reveal">
          <div className="container">
            <h2>Stack</h2>

            <p className="skill-strip">
              <span className="skill-item">C</span>
              <span className="skill-item">C++</span>
              <span className="skill-item">C#</span>
              <span className="skill-item">Python</span>
              <span className="skill-item">JavaScript</span>
              <span className="skill-item">React</span>
              <span className="skill-item">Angular</span>
              <span className="skill-item">Node.js</span>
              <span className="skill-item">ASP.NET Core</span>
              <span className="skill-item">Git</span>
              <span className="skill-item">GitHub</span>
            </p>

            <p className="skill-strip skill-strip--muted">
              <span className="skill-elsewhere">elsewhere —</span>
              <span className="skill-item">Mandarin (learning)</span>
              <span className="skill-item">worldbuilding</span>
            </p>
          </div>
        </section>
      </main>

      <footer className="footer" id="contact">
        <div className="container">
          <div className="footer-inner">
            <p className="footer-name">© 2026 Salauddin Titumir Uday</p>

            <div className="footer-links">
              <a className="footer-link" href="mailto:you@example.com">Email</a>
              <a
                className="footer-link"
                href="https://github.com/tetumer"
                target="_blank"
                rel="noreferrer"
              >
                GitHub
              </a>
              <a className="footer-link" href="#">LinkedIn</a>
            </div>
          </div>
        </div>
      </footer>
    </>
  )
}

export default App
