import { HubLauncher } from "./hub-launcher";

export default function HomePage() {
  return (
    <main className="hub-main">
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-copy">
          <p className="hero-badge"><span className="status-dot" /> ONE CONNECTED ECOSYSTEM</p>
          <h1 id="hero-title"><span className="hero-title-first">One HUB</span><br />For All Your<br /><span>Innovations</span></h1>
          <p className="hero-description">
            One hub for all your innovation. Explore CGT applications for teams,
            technology, and learning — all from one place.
          </p>
          <div className="hero-actions">
            <a className="hero-link hero-link-primary" href="#applications">Explore applications <span aria-hidden="true">→</span></a>
            <a className="hero-link hero-link-secondary" href="https://auth.cubiz.space">Administrator sign in</a>
          </div>
        </div>
        <div className="hero-art" aria-hidden="true">
          <div className="earth-glow" />
          <div className="earth-orbit earth-orbit-one"><span /></div>
          <div className="earth-orbit earth-orbit-two"><span /></div>
          <img className="earth-image" src="/earth.png" alt="" />
          <span className="orbit-point point-one" />
          <span className="orbit-point point-two" />
          <span className="orbit-point point-three" />
          <div className="earth-caption"><span className="status-dot" /> CONNECTED BY CUBIZ</div>
        </div>
      </section>
      <HubLauncher />
    </main>
  );
}
