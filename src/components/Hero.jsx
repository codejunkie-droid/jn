import './Hero.css';

export default function Hero() {
  return (
    <section className="hero-section container">
      <div className="hero-banner">
        {/* Placeholder for the main promotional image */}
        <div className="hero-content">
          <div className="badge">UP TO<br/>30%<br/>OFF</div>
          <div className="hero-text-content">
            <h1>Easter sale</h1>
            <p>Crack open huge discounts<br/>on the latest tech</p>
            <button className="btn hero-btn">Shop sale ↗</button>
          </div>
        </div>
      </div>
    </section>
  );
}
