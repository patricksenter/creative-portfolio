export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <span>© {new Date().getFullYear()} Patrick Senter</span>
        <span className="muted">Seattle, WA</span>
      </div>
    </footer>
  )
}
