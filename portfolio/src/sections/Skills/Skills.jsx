import './Skills.css'
import { getSkills } from '../../services/skillService'
import { useScrollReveal } from '../../hooks/useScrollReveal'

export default function Skills() {
  const skills = getSkills()
  const { revealRef, revealClassName } = useScrollReveal({ once: false })

  return (
    <section
      ref={revealRef}
      className={`skills section reveal ${revealClassName}`}
      id="skills"
    >
      <div className="container skills__inner">
        <div className="skills__header">
          <span className="section-kicker">Skills</span>
          <h2 className="section-title">Skills</h2>
        </div>

        <div className={`skills__grid stagger-group ${revealClassName}`}>
          {skills.map((group) => (
            <div className="skills__group stagger-item" key={group.category}>
              <h3 className="skills__category">{group.category}</h3>

              <ul className="skills__list">
                {group.items.map((item) => (
                  <li className="skills__item" key={item}>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}