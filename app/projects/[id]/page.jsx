import Link from 'next/link';
import { notFound } from 'next/navigation';
import Demo from '@/components/demos';
import { projects } from '@/data/projects';

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ id }) => ({ id }));
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const project = projects.find((item) => item.id === id);
  return project ? { title: project.name, description: project.work } : {};
}

export default async function ProjectPage({ params }) {
  const { id } = await params;
  const index = projects.findIndex((item) => item.id === id);
  if (index === -1) notFound();

  const project = projects[index];
  const next = projects[(index + 1) % projects.length];

  return (
    <article className="wrap project">
      <nav className="project-nav" aria-label="Projects">
        <Link className="outline" href="/#work">← All work</Link>
        <Link className="outline" href={`/projects/${next.id}`}>Next project →</Link>
      </nav>

      <header>
        <h1>{project.name}</h1>
        <p className="role">{project.role}</p>
        {project.repo && <a className="button" href={project.repo}>View the code on GitHub</a>}
      </header>

      {project.demo ? (
        <Demo name={project.demo} />
      ) : (
        <div className="stage" style={{ background: project.colour }}>
          <img src={`/images/projects/${project.id}.svg`} alt="" width={560} height={320} />
        </div>
      )}

      <div className="story">
        <section><h2>The problem</h2><p>{project.problem}</p></section>
        <section><h2>What I did</h2><p>{project.work}</p></section>
      </div>

      <dl className="parts">
        {project.parts.map(([name, text]) => (
          <div key={name}><dt>{name}</dt><dd>{text}</dd></div>
        ))}
      </dl>

      <p className="tech">{project.tech.join(', ')}</p>
    </article>
  );
}
