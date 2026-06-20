import { FiHeart, FiCode } from 'react-icons/fi'
import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      <FiCode size={13} color="#378ADD" />
      <span className="footer-text">
        built with
      </span>
      <FiHeart size={13} color="#378ADD" className="footer-heart" />
      <span className="footer-text">
        by <strong>Tanushree C P</strong>
      </span>
      <div className="footer-dot" />
      <span className="footer-text">Frontend Developer</span>
      <div className="footer-dot" />
      <span className="footer-text">Bangalore</span>
    </footer>
  )
}