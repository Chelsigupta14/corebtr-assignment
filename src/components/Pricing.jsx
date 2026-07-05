function Pricing() {
  const programs = [
    {
      name: 'Program 1',
      className: 'program1',
      subtitle: 'Live Classes + Personal Cubicle with Desktop for CBT / self study',
      price: 'Rs 37,000',
      items: [
        'Subject wise computer based test followed by live discussion',
        'Grand Tests (every 15 days) followed by live discussion',
        'Weekly doubt solving sessions',
        'Daily Mini Tests on CBT Desktop',
        'Personal Desktop access for self study',
      ],
    },
    {
      name: 'Program 2',
      className: 'program2',
      subtitle: 'Relay Classes + Personal Cubicle for self study (No desktop)',
      price: 'Rs 32,000',
      items: [
        'Subject wise computer based test on Desktop followed by discussion through relay',
        'GT (every 15 days) followed by discussion through relay',
        'Weekly doubt solving sessions through relay',
        'Daily Mini Tests on own device',
        'Personal cubicle space for self study (No desktop)',
      ],
    },
  ];

  return (
    <section id="courses" className="corebtr-programs-container reveal">
      <div className="corebtr-programs-header">
        <h2>Core<span>BTR</span> NEET PG T&amp;D Bootcamp at Vidya Jeevan</h2>
        <h3>Starts From 28th May till 30th Aug 2026</h3>
        <h3>3 Months offline Test &amp; Discussion Program</h3>
        <p className="corebtr-programs-lead">An intensive, high-impact offline program for serious NEET PG aspirants.</p>
        <p className="corebtr-programs-lead">Designed for focused learning, disciplined preparation, and a completely distraction-free environment.</p>
      </div>

      <div className="corebtr-programs-grid">
        {programs.map((program) => (
          <article className={`corebtr-programs-card ${program.className}`} key={program.name}>
            <h3 className="corebtr-programs-title">{program.name}</h3>
            <p className="corebtr-programs-subtitle">{program.subtitle}</p>
            <ul className="corebtr-programs-list">
              {program.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <div className="corebtr-programs-fees">
              <p className="corebtr-programs-fees-label">Fees:</p>
              <p className="corebtr-programs-fees-amount">{program.price}</p>
            </div>
            <button className="corebtr-programs-enroll-btn" type="button">Registration Closed</button>
          </article>
        ))}
      </div>

      <div className="corebtr-programs-registration-box">
        <h3>Registrations will be on First come-first serve basis</h3>
        <p className="corebtr-programs-registration-time">Registration may close anytime without prior notice<br />No refund / No transfer after registration</p>
      </div>
    </section>
  );
}

export default Pricing;
