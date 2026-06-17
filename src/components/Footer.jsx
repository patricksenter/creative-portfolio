export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <span>© {new Date().getFullYear()} Patrick Senter</span>
        <span className="muted">Black ink / white paper / Seattle WA</span>
        <span className="muted">Built loud</span>
      </div>
    </footer>
  )
}
