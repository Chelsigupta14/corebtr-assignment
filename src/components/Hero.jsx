import headerImage from './img/header.webp';

function Hero() {
  return (
    <>
      <section id="home" className="bch bch--expand">
        <div className="bch__base" />
        <div className="bch__img-wrap">
          <img className="bch__img" src={headerImage} alt="Dr. Zainab Vora" />
          <span className="bch__img-fade bch__img-fade--top" />
          <span className="bch__img-fade bch__img-fade--left" />
          <span className="bch__img-fade bch__img-fade--right" />
          <span className="bch__img-fade bch__img-fade--bottom" />
        </div>

        <div className="bch__left-title">
          <span className="bch__left-title-text">CoreBTR</span>
          <span className="bch__left-title-text">BOOTCAMP</span>
          <span className="bch__r-place">AT VIDYA JEEVAN, GREATER NOIDA</span>
        </div>

        <div className="bch__right">
          <span className="bch__r-by">by</span>
          <span className="bch__r-name">Dr. Zainab Vora</span>
          <span className="bch__r-cta">When Concepts Click<br />Everything Changes</span>
          <span className="bch__r-cta2">Registration Closed For<br />NEET PG Bootcamp</span>
        </div>

        <div className="bch__mob-top">
          <span className="bch__mob-top-text">CoreBTR</span>
          <span className="bch__mob-top-text">BOOTCAMP</span>
        </div>
        <div className="bch__mob-bottom">
          <span className="bch__mob-bottom-sub">by</span>
          <span className="bch__mob-bottom-name">Dr. Zainab Vora</span>
          <span className="bch__mob-cta">When Concepts Click Everything Changes</span>
        </div>

        <a className="bch__interest-pill" href="#courses">Interested in CoreBTR ?</a>
        <a className="bch__chat-pill" href="#contact">
          <span aria-hidden="true" />
          Ask Me Anything
        </a>
      </section>
      <a className="bootcamp-side-button" href="#courses">
        <span className="bootcamp-side-chevron" aria-hidden="true">‹</span>
        <span className="bootcamp-side-phone" aria-hidden="true">▯</span>
        <span className="bootcamp-side-label">GET THE APP</span>
      </a>
    </>
  );
}

export default Hero;
