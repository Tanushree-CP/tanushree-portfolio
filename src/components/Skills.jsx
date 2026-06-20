import { useEffect, useRef } from 'react'
import {
  SiJavascript, SiReact, SiHtml5, SiTailwindcss,
  SiBootstrap, SiGithub
} from 'react-icons/si'
import {
  FiTool, FiMonitor, FiPackage, FiLayout,
  FiUsers, FiClock, FiCpu
} from 'react-icons/fi'
import './Skills.css'

const skills = [
  { icon: <SiJavascript size={22} color="#F7DF1E" />, name: 'JavaScript (ES6+)', pct: 90 },
  { icon: <SiReact size={22} color="#61DAFB" />,      name: 'React.js',           pct: 85 },
  { icon: <SiHtml5 size={22} color="#E34F26" />,      name: 'HTML5 / CSS3',       pct: 95 },
  { icon: <SiTailwindcss size={22} color="#38BDF8" />,name: 'Tailwind CSS',       pct: 88 },
  { icon: <SiBootstrap size={22} color="#7952B3" />,  name: 'Bootstrap',          pct: 85 },
  { icon: <SiGithub size={22} color="#E6F1FB" />,     name: 'Git / GitHub',       pct: 82 },
]

const tools = [
  { icon: <FiCpu size={13} />,     label: 'Vite' },
  { icon: <FiMonitor size={13} />, label: 'VS Code' },
  { icon: <FiPackage size={13} />, label: 'npm' },
  { icon: <FiLayout size={13} />,  label: 'Responsive Design' },
  { icon: <FiUsers size={13} />,   label: 'Teamwork' },
  { icon: <FiClock size={13} />,   label: 'Time Management' },
  { icon: <FiTool size={13} />,    label: 'Problem-Solving' },
]

export default function Skills() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          document.querySelectorAll('.bar-fill').forEach((b) => {
            b.style.width = b.dataset.w + '%'
          })
          observer.unobserve(entry.target)
        }
      },
      { threshold: 0.3 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <div className="skills-wrap" id="skills">
      <div className="skills-section" ref={sectionRef}>

        <p className="sec-eyebrow reveal">what I know</p>
        <h2 className="sec-title reveal">
          skills & <span>tech stack</span>
        </h2>

        <div className="skills-grid">
          {skills.map((s, i) => (
            <div className="skill-card reveal" key={i}>
              <div className="skill-icon-box">{s.icon}</div>
              <div className="skill-name">{s.name}</div>
              <div className="bar-bg">
                <div className="bar-fill" data-w={s.pct} />
              </div>
              <div className="skill-pct">{s.pct}% proficiency</div>
            </div>
          ))}
        </div>

        <div className="tools-row reveal">
          {tools.map((t, i) => (
            <span className="tool-tag" key={i}>
              {t.icon} {t.label}
            </span>
          ))}
        </div>

      </div>
    </div>
  )
}