import { useEffect, useState } from 'react'
import { FiUser } from 'react-icons/fi'
import './Navbar.css'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>

      <a href="#about" className="nav-logo">
        tanushree<span>.dev</span>
      </a>

      <ul className="nav-links">
        <li><a href="#about">about</a></li>
        <li><a href="#skills">skills</a></li>
        <li><a href="#projects">projects</a></li>
        <li><a href="#experience">experience</a></li>
        <li><a href="#contact">contact</a></li>
      </ul>

      <a href="#contact" className="nav-hire">
        <FiUser size={14} style={{ marginRight: '5px', verticalAlign: 'middle' }} />
        hire me
      </a>

    </nav>
  )
}