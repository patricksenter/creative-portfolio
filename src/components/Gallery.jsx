import projects from '../data/projects'
import PosterCard from './PosterCard'

export default function Gallery() {
  return (
    <section className="work" id="work">
      <div className="wrap">
        <div className="section-head">
          <h2>The Work</h2>
          <span className="tag">{projects.length} pieces — tap to open on Behance</span>
        </div>
        <div className="grid">
          {projects.map((project, i) => (
            <PosterCard key={project.id} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
