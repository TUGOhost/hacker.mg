type Props = {
  onPrimary: () => void;
  onSecondary: () => void;
};

const Hero = ({ onPrimary, onSecondary }: Props) => (
  <section id="home" data-section className="section hero">
    <div className="hero__bg" aria-hidden />
    <div className="hero__content">
      <p className="eyebrow">hacker.mg</p>
      <h1>
        MG193_7
        <span className="hero__title-accent">/安全倡导者 & 设计型工程师</span>
      </h1>
      <p className="hero__tagline">
        「构建可信的数字防线」— Building calm, resilient, and ethical security experiences.
      </p>
      <div className="hero__cta">
        <button type="button" onClick={onPrimary} className="btn btn-primary">
          查看传记
        </button>
        <button type="button" onClick={onSecondary} className="btn btn-ghost">
          查看作品
        </button>
      </div>
      <div className="hero__chips" aria-label="Key focuses">
        <span>合规安全</span>
        <span>供应链可信</span>
        <span>教育倡导</span>
        <span>设计驱动</span>
      </div>
    </div>
    <div className="hero__orbit" aria-hidden>
      <div className="hero__orbit-dot" />
      <div className="hero__orbit-glow" />
    </div>
  </section>
);

export default Hero;
