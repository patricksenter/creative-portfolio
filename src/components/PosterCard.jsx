export default function PosterCard({ project }) {
  const spanClass =
    project.span === 'wide'
      ? 'card--wide'
      : project.span === 'tall'
        ? 'card--tall'
        : ''

  return (
    <a
      className={`card ${spanClass}`}
      href={project.behanceUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${project.title} — view on Behance`}
    >
      <div className="card__frame">
        <img
          className="card__img"
          src={import.meta.env.BASE_URL + project.image}
          alt={`${project.title} — ${project.subject}`}
          loading="lazy"
        />
      </div>
      <div className="card__kicker">{project.category}</div>
      <h3 className="card__title">{project.title}</h3>
      <div className="card__meta">
        {project.subject} · {project.year}
      </div>
    </a>
  )
}
