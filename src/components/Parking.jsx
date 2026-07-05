function Parking() {
  return (
    <section className="section parking-section reveal">
      <div className="container">
        <div className="parking-card">
          <span className="parking-icon" aria-hidden="true">!</span>
          <div>
            <h2>Parking Information</h2>
            <h3>No On-Campus Parking</h3>
            <p>Parking facilities are not available within the Vidya Jeevan premises.</p>
            <h3>Parking at Your Own Risk</h3>
            <p>
              Vehicles parked outside the premises are solely the responsibility of their owners.
              Vidya Jeevan, its management, and staff shall not be liable for any loss, theft,
              damage, or other incidents involving parked vehicles.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Parking;
