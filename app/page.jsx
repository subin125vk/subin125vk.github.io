import Hero from '@/components/Hero';
import Method from '@/components/Method';
import ProjectCard from '@/components/ProjectCard';
import ProjectRow from '@/components/ProjectRow';
import Stack from '@/components/Stack';
import { projects } from '@/data/projects';

export default function Home() {
  const selected = projects.filter((project) => !project.platform);
  const platform = projects.filter((project) => project.platform);
  // Two staggered columns: even-numbered cards on the left, odd on the right.
  const columns = [0, 1].map((side) => selected.filter((_, index) => index % 2 === side));

  return (
    <>
      <Hero />

      <section id="work" className="wrap section">
        <h2>Selected work</h2>
        <div className="cards">
          {columns.map((column, side) => (
            <div className="column" key={side}>
              {column.map((project) => <ProjectCard key={project.id} project={project} />)}
            </div>
          ))}
        </div>
        <h3 className="list-title">Platform work</h3>
        {platform.map((project) => <ProjectRow key={project.id} project={project} />)}
      </section>

      <Stack />
      <Method />
    </>
  );
}
