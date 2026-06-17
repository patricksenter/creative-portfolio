export default function About() {
  return (
    <section className="about" id="about">
      <div className="wrap about__grid">
        <div>
          <span className="tag tag--accent">About</span>
          <p className="about__quote">
            Strong type, high contrast, <em>nothing wasted</em>. Printed black
            on white.
          </p>
        </div>
        <div className="about__body">
          <p>
            I&apos;m Patrick, a Seattle-based web technologist and branding
            specialist. This is the home for my creative side. Gig posters,
            promo art for podcasts and shows, and branding strategies for small
            businesses.
          </p>
          <p>
            All of this is built using the Adobe Suite. Photoshop and
            Illustrator to be more specific.
          </p>
          <ul className="about__list">
            <li>
              <span>Disciplines</span>
              <span>Promo · Design · Branding</span>
            </li>
            <li>
              <span>Tools</span>
              <span>Photoshop · Illustrator</span>
            </li>
            <li>
              <span>Based</span>
              <span>Seattle, WA</span>
            </li>
            <li>
              <span>Status</span>
              <span>Open to side quests</span>
            </li>
          </ul>
        </div>
      </div>
    </section>
  )
}
