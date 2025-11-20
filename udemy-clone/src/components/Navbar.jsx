import "./Navbar.css";
import {
  topBannerOffer,
  navbarLinks
} from "../data";

function Navbar() {
  return (
    <header className="navbar-wrapper">
      <div className="top-offer">
        <span className="offer-main">{topBannerOffer.message}</span>
        <span className="offer-countdown">{topBannerOffer.countdownText}</span>
        <button className="offer-btn">{topBannerOffer.ctaText}</button>
      </div>

      <nav className="navbar">
        <div className="navbar-left">
          <div className="navbar-logo">Udemy</div>

          {navbarLinks.map(link => (
            <button key={link.id} className="navbar-link">
              {link.label}
            </button>
          ))}
        </div>

        <div className="navbar-center">
          <input
            className="navbar-search"
            type="text"
            placeholder="Search for anything"
          />
        </div>

        <div className="navbar-right">
          <button className="navbar-btn ghost">Log in</button>
          <button className="navbar-btn solid">Sign up</button>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
