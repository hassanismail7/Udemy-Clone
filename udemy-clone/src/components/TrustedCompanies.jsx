import "./TrustedCompanies.css";
import { trustedCompanies } from "../data";

function TrustedCompanies() {
  return (
    <section className="trusted">
      <p className="trusted-text">
        Trusted by over 17,000 companies and millions of learners around the world
      </p>

      <div className="trusted-logos">
        {trustedCompanies.map(company => (
          <div key={company.id} className="trusted-logo">
            {company.name}
          </div>
        ))}
      </div>
    </section>
  );
}

export default TrustedCompanies;
