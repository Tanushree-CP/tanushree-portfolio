import { useEffect, useState } from 'react'
import { FiMapPin, FiZap, FiCode, FiAward, FiMail, FiLinkedin, FiGithub, FiArrowRight, FiArrowDown } from 'react-icons/fi'
import './Hero.css'

const avatarColors = ['#0C447C', '#185FA5', '#378ADD', '#042C53']

export default function Hero() {
  const [colorIdx, setColorIdx] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setColorIdx((i) => (i + 1) % avatarColors.length)
    }, 2500)
    return () => clearInterval(timer)
  }, [])

  return (
    <div className="hero" id="about">
      <div className="hero-circle-1" />
      <div className="hero-circle-2" />

      <div className="hero-inner">

        {/* LEFT — text */}
        <div className="hero-text">

          <div className="hero-badge">
            <span className="hero-badge-dot" />
            available for frontend roles
          </div>

          <h1 className="hero-name">
            hi, I'm<br />
            <span>Tanushree C P</span>
          </h1>

          <p className="hero-role">
            Frontend Developer · React · JavaScript · CSS
          </p>

          <div className="hero-tags">
            <span className="hero-tag">
              <FiMapPin size={12} /> Bangalore
            </span>
            <span className="hero-tag">
              <FiZap size={12} /> React.js
            </span>
            <span className="hero-tag">
              <FiCode size={12} /> CSS3
            </span>
            <span className="hero-tag">
              <FiAward size={12} /> 8.9 CGPA
            </span>
          </div>

          <div className="hero-btns">
            <a href="mailto:tanushreecp415@gmail.com" className="btn-primary">
              <FiMail size={15} /> get in touch
            </a>
            
            <a  href="https://www.linkedin.com/in/tanushree-c-p-79a49b30b"
              target="_blank"
              rel="noreferrer"
              className="btn-outline"
            >
              <FiLinkedin size={15} /> LinkedIn
            </a>
           <a href="https://github.com/Tanushree-CP"
  target="_blank"
  rel="noreferrer"
  className="btn-outline"
>
  <FiGithub size={15} /> GitHub
</a>
            <a href="#projects" className="btn-outline">
              <FiArrowRight size={15} /> view projects
            </a>
          </div>

        </div>

        {/* RIGHT — avatar */}
        <div
          className="hero-avatar"
          style={{ background: avatarColors[colorIdx] }}
        >
          TCP
        </div>

      </div>

      {/* scroll indicator */}
      <div className="hero-scroll">
        <span>scroll</span>
        <FiArrowDown size={15} color="#85B7EB" />
      </div>
    </div>
  )
}