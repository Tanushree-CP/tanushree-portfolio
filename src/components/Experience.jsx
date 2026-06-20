import {
  FiBriefcase, FiBook, FiMapPin,
  FiCalendar, FiStar
} from 'react-icons/fi'
import './Experience.css'

const items = [
  {
    icon: <FiBriefcase size={16} color="#378ADD" />,
    role: 'Executive – IT',
    company: 'KNS Infrastructure Private Limited',
    location: 'Bengaluru, Karnataka',
    period: 'Dec 2025 – Present',
    desc: 'Frontend development using JavaScript and React.js. Building responsive, high-performance user interfaces for internal tools and client-facing applications.',
    badge: 'Full Time',
  },
  {
    icon: <FiBook size={16} color="#378ADD" />,
    role: 'B.E. Computer Science Engineering',
    company: 'Jnana Vikas Institute of Technology',
    location: 'Bangalore',
    period: 'Dec 2021 – Jun 2025',
    desc: 'Graduated with a CGPA of 8.9 / 10. Focused on web technologies, data structures, and software engineering fundamentals.',
    badge: '8.9 CGPA',
  },
]

export default function Experience() {
  return (
    <div className="exp-wrap" id="experience">
      <div className="exp-section">

        <p className="sec-eyebrow reveal">my journey</p>
        <h2 className="sec-title reveal">
          experience & <span>education</span>
        </h2>

        <div className="timeline">
          {items.map((item, i) => (
            <div className="timeline-item reveal" key={i}>

              {/* dot + line */}
              <div className="tl-left">
                <div className="tl-dot" />
                <div className="tl-line" />
              </div>

              {/* card */}
              <div className="tl-card">
                <div className="tl-role">
                  {item.icon} {item.role}
                </div>

                <div className="tl-company">
                  <FiMapPin size={13} />
                  {item.company} · {item.location}
                </div>

                <div className="tl-period">
                  <FiCalendar size={11} />
                  {item.period}
                </div>

                <div className="tl-desc">{item.desc}</div>

                <div className="tl-badge">
                  <FiStar size={11} />
                  {item.badge}
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </div>
  )
}