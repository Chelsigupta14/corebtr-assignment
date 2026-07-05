import zainabImage from './img/zainab.webp';
import raviImage from './img/ravi.webp';
import apurvImage from './img/apurv.webp';

function Mentors() {
  const mentors = [
    {
      name: 'Dr. Zainab Vora',
      role: 'Lead Mentor',
      description: 'Mentor who guides students with clear concepts, smart strategy, and constant support to help them stay focused and succeed.',
      image: zainabImage,
      accent: '#1767be',
    },
    {
      name: 'Dr. Ravi Sharma',
      role: 'Mindset Mentor',
      description: 'Bringing calm, discipline, and mental strength to keep you grounded under pressure.',
      image: raviImage,
      accent: '#1767be',
    },
    {
      name: 'Dr. Apurv Mehra',
      role: 'Strategy Mentor',
      description: 'Guiding you with resilience, focus, and real-world perspective. Because preparation is not just academic.',
      image: apurvImage,
      accent: '#1767be',
    },
  ];

  return (
    <section className="ms-section reveal">
      <div className="ms-container">
        <div className="ms-header ms-visible">
          <div className="ms-eyebrow">
            <span className="ms-eyebrow-line" />
            <span className="ms-eyebrow-text">Meet Your Mentors</span>
          </div>
          <h2 className="ms-h1">Mentorship That Keeps <span className="ms-h1-accent">You Steady</span></h2>
          <p className="ms-subhead">Guided by Dr. Zainab Vora along with Dr. Ravi Sharma and Dr. Apurv Mehra.</p>
        </div>

        <div className="ms-grid ms-visible">
          {mentors.map((mentor, index) => (
            <article className="ms-card" style={{ '--accent': mentor.accent, '--accent-light': '#eef6ff', '--delay': `${index * 80}ms` }} key={mentor.name}>
              <div className="ms-img-wrap">
                <img className="ms-img" src={mentor.image} alt={mentor.name} loading="lazy" />
                <span className="ms-tag">{mentor.role}</span>
              </div>
              <div className="ms-card-body">
                <div className="ms-card-bar" />
                <h3 className="ms-card-name">{mentor.name}</h3>
                <p className="ms-card-role">{mentor.role}</p>
                <p className="ms-card-desc">{mentor.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Mentors;
