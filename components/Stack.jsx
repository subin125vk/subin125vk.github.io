'use client';

import Link from 'next/link';
import { useState } from 'react';
import { projects, stack } from '@/data/projects';

export default function Stack() {
  const [open, setOpen] = useState(null);

  return (
    <section id="stack" className="band-light">
      <div className="wrap section">
        <h2>The stack</h2>
        <div className="layers">
          {stack.map(({ name, tech }, index) => {
            const isOpen = open === index;
            const users = projects.filter((project) => project.tech.some((item) => tech.includes(item)));
            return (
              <div className="layer" key={name}>
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`layer-${index}`}
                    onClick={() => setOpen(isOpen ? null : index)}
                  >
                    <span className="layer-name">{name}</span>
                    <span className="layer-tech">{tech.join(', ')}</span>
                  </button>
                </h3>
                <div className="used" id={`layer-${index}`} hidden={!isOpen}>
                  <span>Used in</span>
                  {users.map((project) => (
                    <Link className="outline" href={`/projects/${project.id}`} key={project.id}>{project.name}</Link>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
