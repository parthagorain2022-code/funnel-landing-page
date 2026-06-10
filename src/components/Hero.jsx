import "../styles/Hero.css";

function Hero() {
  return (
    <section className="hero">
      <div className="container">
        <div className="hero-content">

          <div className="hero-text">
            <h1>
              Discover Your
              <span> Fashion Style</span>
            </h1>

            <p>
              Explore the latest trends and premium collections
              designed to elevate your everyday look.
            </p>

            <a href="#" className="hero-btn">
              Shop Now
            </a>
          </div>

          <div className="hero-image">
            <img
              src="https://picsum.photos/300/350?9999"
              alt="Fashion Model"
            />
          </div>

        </div>
      </div>
    </section>
  );
}

export default Hero;
