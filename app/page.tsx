export default function Home() {
  return (
    <div className="site-container">
      {/* Navigation */}
      <nav>
        <ul>
          <li><a href="#focus">Focus</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#writing">Writing</a></li>
          <li><a href="#links">Links</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </nav>

      {/* Hero */}
      <section id="hero">
        <h1>Yoav Lurie</h1>
        <p className="subline">Building and investing in durable systems.</p>
        <p className="thesis">
          Focused on the infrastructure layer — energy systems, physical
          networks, data center power, and the control software that sits
          between capital and hardware. Operator background. Selective investor.
          Drawn to businesses where defensibility compounds over time.
        </p>
      </section>

      {/* Current Focus */}
      <section id="focus">
        <h2>Current Focus</h2>
        <ul className="focus-list">
          <li>Energy market infrastructure and grid-edge systems</li>
          <li>Data center power and thermal management</li>
          <li>EV charging infrastructure and fleet platforms</li>
          <li>Capital allocation in durable, asset-backed businesses</li>
          <li>Select software experiments</li>
        </ul>
      </section>

      {/* Selected Projects */}
      <section id="projects">
        <h2>Selected Projects</h2>
        <div className="projects-list">
          <a href="#" className="project-link">
            <div className="project-item">
              <span className="project-name">Project 01</span>
              <span className="project-desc">
                One-sentence description placeholder.
              </span>
            </div>
          </a>
          <a href="#" className="project-link">
            <div className="project-item">
              <span className="project-name">Project 02</span>
              <span className="project-desc">
                One-sentence description placeholder.
              </span>
            </div>
          </a>
          <a href="#" className="project-link">
            <div className="project-item">
              <span className="project-name">Project 03</span>
              <span className="project-desc">
                One-sentence description placeholder.
              </span>
            </div>
          </a>
          <a href="#" className="project-link">
            <div className="project-item">
              <span className="project-name">Project 04</span>
              <span className="project-desc">
                One-sentence description placeholder.
              </span>
            </div>
          </a>
          <a href="#" className="project-link">
            <div className="project-item">
              <span className="project-name">Project 05</span>
              <span className="project-desc">
                One-sentence description placeholder.
              </span>
            </div>
          </a>
        </div>
      </section>

      {/* Writing / Thinking */}
      <section id="writing">
        <h2>Writing</h2>
        <p className="writing-intro">
          Occasional notes on infrastructure, capital allocation, and physical
          systems.
        </p>
        <ul className="writing-list">
          <li><a href="#">Essay Title One</a></li>
          <li><a href="#">Essay Title Two</a></li>
          <li><a href="#">Essay Title Three</a></li>
        </ul>
      </section>

      {/* Links */}
      <section id="links">
        <h2>Links</h2>
        <div className="links-row">
          <a href="#" target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a href="#" target="_blank" rel="noopener noreferrer">X</a>
          <a href="#" target="_blank" rel="noopener noreferrer">GitHub</a>
        </div>
      </section>

      {/* Contact */}
      <section id="contact">
        <h2>Contact</h2>
        <p className="contact-line">
          Reach me at{" "}
          <a href="mailto:yoav@yourdomain.com">yoav@yourdomain.com</a>
        </p>
      </section>

      {/* Footer */}
      <footer>
        <p>&copy; {new Date().getFullYear()} Yoav Lurie</p>
      </footer>
    </div>
  );
}
