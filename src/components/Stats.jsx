import "../styles/Stats.css";

function Stats() {
  return (
    <section className="stats">
      <div className="container">
        <div className="stats-card">

          <div className="stat">
            <h3>25+</h3>
            <p>Years Experience</p>
          </div>

          <div className="stat">
            <h3>500K+</h3>
            <p>Attendees Inspired</p>
          </div>

          <div className="stat">
            <h3>100+</h3>
            <p>Global Events</p>
          </div>

          <div className="stat">
            <h3>50+</h3>
            <p>Countries Reached</p>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Stats;