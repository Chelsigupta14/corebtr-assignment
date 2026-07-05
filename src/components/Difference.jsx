function Difference() {
  const items = [
    {
      icon: '01',
      label: 'Not Just Lectures',
      title: 'A Complete System',
      text: 'Bootcamp ensures daily testing, analysis, and revision.',
    },
    {
      icon: '02',
      label: 'Specific Focus',
      title: 'Exam-Specific Focus',
      text: 'Designed exclusively for NEET PG, INI-CET and FMGE, not as a generic crash course.',
    },
    {
      icon: '03',
      label: 'Structured Day By Day Schedule',
      title: 'Accountability & Discipline',
      text: 'Keeps procrastination away and ensures course completion.',
    },
    {
      icon: '04',
      label: 'Unlike Traditional Classes',
      title: 'Mentorship-Driven Learning',
      text: 'Emphasizes strategy, consistency and mental conditioning along with academics.',
    },
    {
      icon: '05',
      label: 'From Concepts To Practice',
      title: 'End-to-End Prep',
      text: 'From concepts to practice, PYQs, GTs and rapid revision, everything is covered under one roof.',
    },
  ];

  return (
    <section className="section difference-section reveal">
      <div className="container">
        <div className="section-heading left">
          <p className="eyebrow">What's Inside</p>
          <h2>What Makes It <span>Different</span><br />From Other Offline Classes</h2>
        </div>

        <div className="difference-grid">
          {items.map((item) => (
            <article className="diff-card" key={item.title}>
              <div className="diff-icon">{item.icon}</div>
              <p className="diff-label">{item.label}</p>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
        <div className="support-line">At CoreBTR Bootcamp, we guide you all the way until you achieve your goal.</div>
      </div>
    </section>
  );
}

export default Difference;
