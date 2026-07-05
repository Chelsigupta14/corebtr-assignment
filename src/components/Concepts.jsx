function Concepts() {
  const items = [
    'High-yield focus for NEET PG, INI-CET and FMGE',
    'System-wise structured preparation',
    'Built for retention, recall and real exam pressure',
  ];

  return (
    <section className="section concepts-section reveal">
      <div className="container narrow">
        <h2>Concepts. Clarity. Confidence.</h2>
        <p>
          With <strong>Dr. Zainab Vora</strong>, learning is not about memorizing more.
          It is about understanding better. Complex topics are simplified with integrated,
          system-wise learning across all 19 subjects.
        </p>
        <ul className="concepts-list">
          {items.map((item) => (
            <li key={item}><span className="check" aria-hidden="true" />{item}</li>
          ))}
        </ul>
        <p className="italic-line">This is not just teaching. This is the BTR approach.</p>
      </div>
    </section>
  );
}

export default Concepts;
