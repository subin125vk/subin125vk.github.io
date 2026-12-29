import Link from 'next/link';

export default function ProjectRow({ project }) {
  return (
    <Link className="row" href={`/projects/${project.id}`}>
      <h3>{project.name}</h3>
      <p className="tech">{project.tech.join(', ')}</p>
      <span className="tag">{project.demo ? 'Try it live' : 'Read more'}</span>
    </Link>
  );
}
