import { useEffect, useState } from 'react'
import { FiExternalLink, FiGithub, FiDollarSign, FiClipboard, FiGlobe } from 'react-icons/fi'
import './Projects.css'

const thumbColors = [
  ['#042C53', '#0C447C', '#185FA5'],
  ['#0C447C', '#185FA5', '#042C53'],
  ['#185FA5', '#042C53', '#0C447C'],
]

const projects = [
  {
    icon: <FiDollarSign size={52} color="#B5D4F4" />,
    title: 'BudgetWise App',
    desc: 'A smart personal budget tracking app built with React.js. Add income and expenses, visualise spending categories, and track monthly balance in real time.',
    tags: ['React.js', 'CSS3', 'State Management', 'Data Viz'],
    demo: 'https://budget-planner-app-two.vercel.app',
    code: 'https://github.com/Tanushree-CP/BudgetPlannerApp',
  },
  {
    icon: <FiClipboard size={52} color="#B5D4F4" />,
    title: 'Job Application Tracker',
    desc: 'A Kanban-style job application management tool. Track applications across Applied, Interview, Offer, and Rejected stages with status filters and local storage.',
    tags: ['React.js', 'Bootstrap', 'Kanban', 'Local Storage'],
    demo: 'https://job-application-tracker-five-chi.vercel.app/',
    code: 'https://github.com/Tanushree-CP/job-application-tracker',
  },
  {
    icon: <FiGlobe size={52} color="#B5D4F4" />,
    title: 'Personal Portfolio',
    desc: 'Clean, modern portfolio website built with React.js. Fully responsive with smooth scroll navigation, animated skill bars, and project showcase sections.',
    tags: ['React.js', 'CSS3', 'Responsive', 'Animations'],
    demo: '#',
    code: 'https://github.com/Tanushree-CP/tanushree-portfolio',
  },
]

export default function Projects() {
  const [colorIdx, setColorIdx] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setColorIdx((i) => (i + 1) % thumbColors.length)
    }, 2500)
    return () => clearInterval(timer)
  }, [])

  return (
    <div className="projects-wrap" id="projects">
      <div className="projects-section">

        <p className="sec-eyebrow reveal">what I've built</p>
        <h2 className="sec-title reveal">
          featured <span>projects</span>
        </h2>

        <div className="projects-grid">
          {projects.map((p, i) => (
            <div className="proj-card reveal" key={i}>

              <div
                className="proj-thumb"
                style={{ background: thumbColors[colorIdx][i] }}
              >
                {p.icon}
              </div>

              <div className="proj-body">
                <div className="proj-title">{p.title}</div>
                <div className="proj-desc">{p.desc}</div>

                <div className="proj-tags">
                  {p.tags.map((t, j) => (
                    <span className="ptag" key={j}>{t}</span>
                  ))}
                </div>

                <div className="proj-links">
  
   <a href={p.demo}
    target="_blank"
    rel="noreferrer"
    className="plink plink-primary"
  >
    <FiExternalLink size={13} /> live demo
  </a>
  
    <a href={p.code}
    target="_blank"
    rel="noreferrer"
    className="plink plink-sec"
  >
    <FiGithub size={13} /> view code
  </a>
</div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </div>
  )
}