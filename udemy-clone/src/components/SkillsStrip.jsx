import "./SkillsStrip.css";
import { skillCards } from "../data";

function SkillsStrip() {
  return (
    <section className="skills-strip">
      <div className="skills-text">
        <h2>Learn essential career and life skills</h2>
        <p>
          Udemy helps you build in-demand skills fast and advance your career in
          a changing job market.
        </p>
      </div>

      <div className="skills-cards">
        {skillCards.map(card => (
          <div key={card.id} className="skill-card">
            <div className="skill-image" />
            <div className="skill-body">
              <span className="skill-badge">{card.badge} learners</span>
              <h3>{card.title}</h3>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default SkillsStrip;
