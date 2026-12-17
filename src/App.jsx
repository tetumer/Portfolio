
import './App.css'
import { useEffect } from 'react'

import hospitalImage from '../images/hospital.png'
import museoImage from '../images/museo.png'
import studyBuddyImage from '../images/study-buddy.png'
import taskImage from '../images/task.png'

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
              Building web applications, developer tools, and exploring
              software engineering. Interested in clean architecture,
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
                  <img
                    src={hospitalImage}
                    alt="Hospital Management System screenshot"
                    style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                  />
                </div>

                <p className="card-outcome">
                  A role-based hospital management system with patient records,
                  doctor schedules, appointment booking, prescriptions,
                  lab reports, and billing.
                </p>

                <div className="card-pills">
                  <span className="pill">React</span>
                  <span className="pill">ASP.NET Core</span>
                  <span className="pill">Entity Framework</span>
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
                  <h3 className="card-title">Museo</h3>
                  <span className="card-tag">Full-stack</span>
                </div>

                <div className="card-media">
                  <img
                    src={museoImage}
                    alt="Museo screenshot"
                    style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                  />
                </div>

                <p className="card-outcome">
                  An art-ranking platform where users vote between pairs
                  of artworks. Uses Elo ratings to rank artwork and
                  match users with similarly rated pieces.
                </p>

                <div className="card-pills">
                  <span className="pill">React</span>
                  <span className="pill">Node.js</span>
                  <span className="pill">Express</span>
                  <span className="pill">Supabase</span>
                </div>

                <div className="card-links">
                  <a
                    className="card-link"
                    href="https://github.com/tetumer/Museo"
                    target="_blank"
                    rel="noreferrer"
                  >
                    GitHub ↗
                  </a>
                  <a
                    className="card-link"
                    href="https://museo-sage-pi.vercel.app/"
                    target="_blank"
                    rel="noreferrer"
                  >
                    Live Demo ↗
                  </a>
                </div>
              </article>

              <article className="card">
                <div className="card-header">
                  <h3 className="card-title">Study-buddy</h3>
                  <span className="card-tag">PWA</span>
                </div>

                <div className="card-media">
                  <img
                    src={studyBuddyImage}
                    alt="Study-buddy screenshot"
                    style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                  />
                </div>

                <p className="card-outcome">
                  An installable study dashboard with a study timer,
                  subject tracking, daily statistics, goals, weekly
                  routines, reminders, and notes.
                </p>

                <div className="card-pills">
                  <span className="pill">HTML</span>
                  <span className="pill">CSS</span>
                  <span className="pill">JavaScript</span>
                  <span className="pill">PWA</span>
                </div>

                <div className="card-links">
                  <a
                    className="card-link"
                    href="https://github.com/tetumer/Study-buddy"
                    target="_blank"
                    rel="noreferrer"
                  >
                    GitHub ↗
                  </a>
                  <a
                    className="card-link"
                    href="https://tetumer.github.io/study-buddy/startup.html"
                    target="_blank"
                    rel="noreferrer"
                  >
                    Live Demo ↗
                  </a>
                </div>
              </article>

              <article className="card">
                <div className="card-header">
                  <h3 className="card-title">Task- (Moi)</h3>
                  <span className="card-tag">Full-stack</span>
                </div>

                <div className="card-media">
                  <img
                    src={taskImage}
                    alt="Task- screenshot"
                    style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                  />
                </div>

                <p className="card-outcome">
                  A gamified task manager with personality quizzes,
                  tasks, XP, points, a wallet, shop, and penalties
                  for unplanned free time.
                </p>

                <div className="card-pills">
                  <span className="pill">Node.js</span>
                  <span className="pill">Express</span>
                  <span className="pill">Turso</span>
                  <span className="pill">JavaScript</span>
                </div>

                <div className="card-links">
                  <a
                    className="card-link"
                    href="https://github.com/tetumer/task-"
                    target="_blank"
                    rel="noreferrer"
                  >
                    GitHub ↗
                  </a>
                  <a
                    className="card-link"
                    href="https://task-8dce.onrender.com"
                    target="_blank"
                    rel="noreferrer"
                  >
                    Live Demo ↗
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
                  <h3 className="card-title">Medicore</h3>
                  <span className="card-tag">PWA / ML</span>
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
                  A personal Telegram bot built to provide useful tools
                  and automated interactions.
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
