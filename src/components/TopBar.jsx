// Sticky editorial masthead — replaces the punk ticker.
export default function TopBar() {
  return (
    <header className="topbar">
      <div className="wrap topbar__inner">
        <a href="#top" className="topbar__brand">
          Patrick Senter
        </a>
        <nav className="topbar__nav">
          <a href="#work">Work</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>
        <span className="topbar__loc">Seattle, WA</span>
      </div>
    </header>
  )
}
