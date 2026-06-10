import "../styles/VideoSection.css";

function VideoSection() {
  return (
    <section className="video-section">
      <div className="container">

        <div className="video-box">
          <img
            src="https://images.unsplash.com/photo-1511578314322-379afb476865?w=1200"
            alt="Event"
          />

          <div className="play-btn">
            ▶
          </div>
        </div>

      </div>
    </section>
  );
}

export default VideoSection;