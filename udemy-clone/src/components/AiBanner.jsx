import "./AiBanner.css";
import { aiBanner } from "../data";

function AiBanner() {
  return (
    <section className="ai-banner">
      <div className="ai-text">
        <h2>{aiBanner.title}</h2>
        <p>{aiBanner.description}</p>

        <ul>
          {aiBanner.bullets.map((b, index) => (
            <li key={index}>{b}</li>
          ))}
        </ul>

        <button className="ai-btn">{aiBanner.buttonText}</button>
        <p className="ai-price">{aiBanner.priceNote}</p>
      </div>

      <div className="ai-visual">
        <div className="ai-card big" />
        <div className="ai-card tall" />
        <div className="ai-card small" />
      </div>
    </section>
  );
}

export default AiBanner;
