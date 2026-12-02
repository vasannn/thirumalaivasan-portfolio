import { useEffect } from 'react'
import portrait from './assets/about/portrait.jpg'
import resume from './assets/resume.pdf'
import introduction from './assets/hero video/Developer_introduces_self_and_sk…_202606051918.mp4'
import { projects } from './projects'
import { experiences } from './experiences'
import { skillCategories } from './skillCategories'
import { education } from './education'

const email = 'mailto:thirumalaivasank.13@gmail.com'

function Tags({ values }) {
  return <ul className="tags">{values.map(value => <li key={value}>{value}</li>)}</ul>
}

function App() {
  useEffect(() => {
    const fragment = window.location.hash.slice(1)
    if (fragment) {
      document.getElementById(fragment)?.scrollIntoView({ behavior: 'instant' })
    }
  }, [])

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <header className="header" id="top">
        <div className="wrap nav">
          <a className="brand" href="#top" aria-label="Thirumalaivasan Kannan home">TK<span>.</span></a>
          <nav aria-label="Main navigation">
            <a href="#projects">Work</a>
            <a href="#experience">Experience</a>
            <a href="#about">About</a>
          </nav>
          <a className="button small" href="#contact">Contact</a>
        </div>
      </header>

      <main id="main">
        <section className="wrap hero" aria-labelledby="intro">
          <div>
            <p className="eyebrow">Software engineer</p>
            <h1 id="intro">Thirumalaivasan <em>Kannan.</em></h1>
            <p className="intro">I build backend systems and full-stack applications for fintech, SaaS, enterprise, and government teams.</p>
            <div className="actions">
              <a className="button primary" href="#projects">Explore my work</a>
              <a className="button" href={resume}>View résumé</a>
            </div>
          </div>
          <figure className="portrait">
            <img src={portrait} alt="Thirumalaivasan Kannan" />
          </figure>
        </section>

        <section className="wrap section" id="projects" aria-labelledby="work-title">
          <h2 id="work-title">Selected work</h2>
          <div className="projects">
            {projects.map(project => (
              <article className="project" key={project.title}>
                <p className="eyebrow">{project.subtitle}</p>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <Tags values={project.stack} />
                <details>
                  <summary>Project highlights</summary>
                  <ul>{project.features.map(feature => <li key={feature}>{feature}</li>)}</ul>
                </details>
                {project.title === 'Project & Task Management System' &&
                  <a className="text-link" href="https://github.com/vasannn/Project-and-Task-Manager">View repository</a>}
              </article>
            ))}
          </div>
        </section>

        <section className="wrap section split" id="experience" aria-labelledby="experience-title">
          <h2 id="experience-title">Experience</h2>
          <div className="timeline">
            {experiences.map(job => (
              <details key={job.company}>
                <summary><span><strong>{job.company}</strong><span className="role">{job.role}</span></span><span className="date">{job.duration}</span></summary>
                <ul>{job.achievements.map(item => <li key={item}>{item}</li>)}</ul>
                <Tags values={job.tech} />
              </details>
            ))}
          </div>
        </section>

        <section className="wrap section split" id="about" aria-labelledby="about-title">
          <h2 id="about-title">About me</h2>
          <div>
            <p className="intro">I work across APIs, databases, and deployment, with hands-on experience in Ruby on Rails, Django, React, PostgreSQL, and Docker.</p>
            <details className="video">
              <summary>Watch my introduction</summary>
              <video controls playsInline preload="none" src={introduction} />
            </details>
            <h3 id="skills">Technical skills</h3>
            <div className="skills">
              {skillCategories.map(group => (
                <div key={group.title}><h4>{group.title}</h4><Tags values={group.skills} /></div>
              ))}
            </div>
            <h3 id="education">Education</h3>
            {education.map(item => (
              <div className="school" key={item.institution}>
                <strong>{item.degree}</strong>
                <p>{item.institution} · {item.location} · {item.duration}</p>
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer id="contact">
        <div className="wrap contact">
          <div><h2>Let’s talk.</h2><p>Open to software engineering opportunities.</p></div>
          <div className="actions">
            <a className="button primary" href={email}>Email me</a>
            <a className="button" href="https://linkedin.com/in/thirumalaivasan-kannan">LinkedIn</a>
            <a className="button" href="https://github.com/vasannn">GitHub</a>
            <a className="button" href="https://leetcode.com/vasannn">LeetCode</a>
          </div>
        </div>
      </footer>
    </>
  )
}

export default App
