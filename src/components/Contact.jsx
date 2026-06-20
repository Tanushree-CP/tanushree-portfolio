import {
  FiMail, FiPhone, FiLinkedin,
  FiGithub, FiMessageCircle
} from 'react-icons/fi'
import './Contact.css'

export default function Contact() {
  return (
    <div className="contact-wrap" id="contact">
      <div className="contact-circle-1" />
      <div className="contact-circle-2" />

      <div className="contact-inner reveal">

        <div className="contact-icon">
          <FiMessageCircle size={26} color="#378ADD" />
        </div>

        <h2 className="contact-title">
          let's build something great
        </h2>

        <div className="contact-divider" />

        <p className="contact-sub">
          Open to frontend roles, freelance projects,<br />
          and collaborations. Based in Bangalore —<br />
          available immediately.
        </p>

        <div className="contact-links">
          
           <a href="mailto:tanushreecp415@gmail.com"
            className="clink clink-main"
          >
            <FiMail size={15} />
            tanushreecp415@gmail.com
          </a>

          
           <a href="tel:+918867254715"
            className="clink clink-ghost"
          >
            <FiPhone size={15} />
            +91 88672 54715
          </a>

          
           <a href="https://www.linkedin.com/in/tanushree-c-p-79a49b30b"
            target="_blank"
            rel="noreferrer"
            className="clink clink-ghost"
          >
            <FiLinkedin size={15} />
            LinkedIn
          </a>

          
           <a href="https://github.com/Tanushree-CP"
            target="_blank"
            rel="noreferrer"
            className="clink clink-ghost"
          >
            <FiGithub size={15} />
            GitHub
          </a>
        </div>

      </div>
    </div>
  )
}