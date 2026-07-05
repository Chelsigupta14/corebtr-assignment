import { useEffect, useState } from 'react';
import classroomImage from './img/1.webp';
import cbtImage from './img/2..webp';
import vidyaImage from './img/vidya.webp';

function WhyStudents() {
  const slides = [
    {
      title: 'A System That Keeps You on Track',
      text: 'Even the best teaching needs the right structure. That is where the bootcamp system supports you.',
      image: classroomImage,
    },
    {
      title: 'An Environment Built for Focus',
      text: 'At Vidya Jeevan Experience Centre, everything is designed to help you study distraction-free.',
      image: vidyaImage,
    },
    {
      title: 'Structured, Disciplined Preparation',
      text: 'A clear plan, regular testing, and continuous feedback so you always know where you stand.',
      image: cbtImage,
    },
  ];

  const [activeIndex, setActiveIndex] = useState(0);
  const activeSlide = slides[activeIndex];

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveIndex((index) => (index + 1) % slides.length);
    }, 2500);

    return () => window.clearInterval(timer);
  }, [slides.length]);

  return (
    <section id="results" className="bootcamp-features-container reveal">
      <div className="bootcamp-features-sections">
        <div className="bootcamp-features-what-you-get">
          <div className="bfc-header bfc-visible">
            <div className="bootcamp-features-eyebrow">
              <span className="bootcamp-features-eyebrow-line" />
              <span className="bootcamp-features-eyebrow-text">What's Inside</span>
            </div>
            <h2 className="bootcamp-features-section-heading">Why Students Prefer Core<span>BTR</span> Bootcamp</h2>
            <p className="bootcamp-features-lead">
              Great preparation is built on both the right learning and the right environment.
              At CoreBTR Bootcamp, structured teaching goes hand in hand with discipline,
              guidance, and a system designed to keep you consistent.
            </p>
          </div>

          <div className="bfc-split-panel bfc-visible">
            <div className="bfc-pointers">
              {slides.map((slide, index) => (
                <button
                  className={`bfc-pointer-item ${index === activeIndex ? 'bfc-pointer-active' : ''}`}
                  key={slide.title}
                  type="button"
                  onClick={() => setActiveIndex(index)}
                >
                  <span className="bfc-pointer-chip"><span className="bfc-pointer-num">{String(index + 1).padStart(2, '0')}</span></span>
                  <span className="bfc-pointer-content">
                    <span className="bfc-pointer-title-row">
                      <span className="bfc-pointer-title">{slide.title}</span>
                      <span className={`bfc-pointer-arrow ${index === activeIndex ? 'bfc-arrow-active' : ''}`}>+</span>
                    </span>
                    <span className="bfc-pointer-body">{slide.text}</span>
                  </span>
                </button>
              ))}
            </div>

            <div className="bfc-image-panel">
              <div className="bfc-image-inner">
                <img className="bfc-fade-img" src={activeSlide.image} alt={activeSlide.title} loading="lazy" />
                <div className="bfc-image-badge">
                  <span className="bfc-badge-num">{String(activeIndex + 1).padStart(2, '0')}</span>
                  <span className="bfc-badge-label">{activeSlide.title}</span>
                </div>
              </div>
              <div className="bfc-dots">
                {slides.map((slide, index) => (
                  <button
                    className={`bfc-dot ${index === activeIndex ? 'bfc-dot-active' : ''}`}
                    type="button"
                    aria-label={`Slide ${index + 1}`}
                    onClick={() => setActiveIndex(index)}
                    key={slide.title}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default WhyStudents;
