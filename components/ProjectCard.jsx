import Link from 'next/link';

export default function ProjectCard({ project }) {
  const badge = project.demo ? 'Try it live' : project.repo && 'Code on GitHub';

  return (
    <Link className="card" href={`/projects/${project.id}`}>
      <div className={project.tall ? 'card-art tall' : 'card-art'} style={{ background: project.colour }}>
        <img src={`/images/projects/${project.id}.svg`} alt="" width={560} height={320} loading="lazy" />
      </div>
      <div className="card-head">
        <h3>{project.name}</h3>
        {badge && <span className="tag">{badge}</span>}
      </div>
      <p className="tech">{project.tech.join(', ')}</p>
    </Link>
  );
}
