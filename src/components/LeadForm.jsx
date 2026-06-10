import "../styles/LeadForm.css";

function LeadForm() {
  return (
    <section className="lead-form-section">
      <div className="container">

        <div className="lead-form-box">

          <h2>Let's Work Together</h2>

          <p>
            Ready to inspire your audience? Fill out the
            form below and let's discuss your event.
          </p>

          <form className="lead-form">

            <input
              type="text"
              placeholder="Full Name"
              required
            />

            <input
              type="email"
              placeholder="Email Address"
              required
            />

            <input
              type="text"
              placeholder="Company / Organization"
            />

            <input
              type="tel"
              placeholder="Phone Number"
            />

            <textarea
              placeholder="Tell us about your event"
            ></textarea>

            <button type="submit">
              BOOK A SPEAKING EVENT →
            </button>

          </form>

        </div>

      </div>
    </section>
  );
}

export default LeadForm;