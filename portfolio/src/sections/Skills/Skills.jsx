import './Skills.css'
import { getSkills } from '../../services/skillService'

export default function Skills() {
  const skills = getSkills()

  return (
    <section className="skills section" id="skills">
      <div className="container skills__inner">
        <div className="skills__header">
          <span className="section-kicker">Skills</span>
          <h2 className="section-title">Skills</h2>
        </div>

        <div className="skills__grid">
          {skills.map((group) => (
            <div className="skills__group" key={group.category}>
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