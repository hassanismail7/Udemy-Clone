import "./HeroBanner.css";
import { heroSection } from "../data";

function HeroBanner() {
  return (
    <section className="hero">
      <div className="hero-card">
        <h1>{heroSection.title}</h1>
        <p>{heroSection.description}</p>
        <button className="hero-btn">{heroSection.buttonText}</button>
      </div>

      <div className="hero-illustration">
        {/* simple colored box as a placeholder for the illustration */}
        <div className="hero-blob" />
      </div>
    </section>
  );
}

export default HeroBanner;
