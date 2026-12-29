export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-text">
        <nav aria-label="Main">
          <a href="#work">Work</a>
          <a href="#stack">Stack</a>
          <a href="#method">Method</a>
          <a href="#contact">Contact</a>
        </nav>
        <h1>Subin<br />Kurian<br />Varghese</h1>
        <div className="hero-intro">
          <p>Senior software engineer. I design and build the systems that carry messages between banks.</p>
          <a className="button" href="#work">See the work</a>
        </div>
      </div>
      {/* To use a photo, add public/images/portrait.jpg, change src, and set alt to "Portrait of Subin Kurian Varghese". */}
      <div className="hero-portrait"><img src="/images/portrait.svg" alt="" /></div>
    </section>
  );
}
