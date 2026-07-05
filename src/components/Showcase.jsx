import sabrImage from './img/sabr.webp';
import cbtImage from './img/cbt.webp';

function Showcase() {
  return (
    <section className="bootcamp-highlights-sections reveal">
      <div className="bootcamp-highlights">
        <div className="bootcamp-highlights-image">
          <img src={sabrImage} alt="Sabr Auditorium" loading="lazy" />
          <h3 className="bootcamp-highlights-subtitle-top">
            Learn the BTR Way : <span className="bootcamp-highlights-yellow">19 Subjects | System-Wise | High-Yield</span>
          </h3>
        </div>

        <div className="bootcamp-highlights-content">
          <h2 className="bootcamp-highlights-title">Concepts. Clarity. Confidence.</h2>
          <p className="bootcamp-highlights-description">
            With <strong>Dr. Zainab Vora</strong>, learning is not about memorizing more,
            it is about understanding better. Complex topics are simplified with integrated,
            system-wise learning across all 19 subjects.
          </p>
          <ul className="bootcamp-highlights-points">
            <li>High-yield focus for NEET PG, INI-CET and FMGE</li>
            <li>System-wise structured preparation</li>
            <li>Built for retention, recall and real exam pressure</li>
          </ul>
          <p className="bootcamp-highlights-tagline">This is not just teaching. <span>This is the BTR approach.</span></p>
        </div>

        <div className="bootcamp-highlights-image">
          <img src={cbtImage} alt="CBT Rooms" loading="lazy" />
          <h3 className="bootcamp-highlights-subtitle-top">
            <span className="bootcamp-highlights-yellow">Real Exam Environment. Real Preparation.</span>
          </h3>
        </div>

        <div className="bootcamp-highlights-content">
          <h2 className="bootcamp-highlights-title">Consistent Testing. Real Progress.</h2>
          <p className="bootcamp-highlights-description">
            <strong>After completing each subject</strong>, you will take structured tests to assess your
            understanding and identify gaps. On non-class days, daily mini tests ensure you stay
            in the habit of solving MCQs.
          </p>
          <p className="bootcamp-highlights-tagline">So practice becomes <span>consistent, not occasional.</span></p>
        </div>
      </div>
    </section>
  );
}

export default Showcase;
