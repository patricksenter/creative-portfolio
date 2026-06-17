export default function Hero() {
  return (
    <section className="hero">
      <div className="wrap">
        <div className="hero__top">
          <div className="hero__kick">
            <span className="tag tag--accent">Selected Creative Work</span>
            <span className="hero__avail">
              <i className="dot" />Open to side quests
            </span>
          </div>
          <p className="hero__where">
            Seattle, WA
            <br />
            Promo · Design · Branding
          </p>
        </div>

        <h1 className="hero__name">
          <span>Patrick</span>
          <span>Senter</span>
        </h1>

        <div className="hero__bar">
          <p className="hero__roles">
            Web technologist <span>&amp;</span> creative with a knack for making
            cool stuff.
          </p>
        </div>

        <p className="hero__intro">
          Show posters, promotional art and web design work for artists and
          small businesses around town. Strong type, high contrast, nothing
          wasted.
        </p>
      </div>
    </section>
  )
}
