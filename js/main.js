// Builds the page from js/projects.js and opens projects from the address,
// for example index.html#ims-gateway.

(() => {
  const { el } = demos;
  const home = document.getElementById('home');
  const page = document.getElementById('project');
  const homeTitle = document.title;

  const label = (project) => (project.demo ? 'Try it live' : project.repo ? 'Code on GitHub' : null);

  function card(project) {
    const badge = label(project);
    return el('a', { class: 'card', href: `#${project.id}` },
      el('div', { class: project.tall ? 'card-art tall' : 'card-art', style: `background:${project.colour}` },
        el('img', { src: `images/projects/${project.id}.svg`, alt: '', width: 560, height: 320, loading: 'lazy' })),
      el('div', { class: 'card-head' }, el('h3', {}, project.name), badge && el('span', { class: 'tag' }, badge)),
      el('p', { class: 'tech' }, project.tech.join(', ')));
  }

  function row(project) {
    return el('a', { class: 'row', href: `#${project.id}` },
      el('h3', {}, project.name),
      el('p', { class: 'tech' }, project.tech.join(', ')),
      el('span', { class: 'tag' }, label(project) || 'Read more'));
  }

  function layer({ name, tech }, index) {
    const users = projects.filter((project) => project.tech.some((item) => tech.includes(item)));
    const panel = el('div', { class: 'used', id: `layer-${index}`, hidden: '' },
      el('span', {}, 'Used in'),
      ...users.map((project) => el('a', { class: 'outline', href: `#${project.id}` }, project.name)));
    const button = el('button', { type: 'button', 'aria-expanded': 'false', 'aria-controls': panel.id },
      el('span', { class: 'layer-name' }, name), el('span', { class: 'layer-tech' }, tech.join(', ')));
    button.addEventListener('click', () => {
      panel.hidden = !panel.hidden;
      button.setAttribute('aria-expanded', String(!panel.hidden));
    });
    return el('div', { class: 'layer' }, el('h3', {}, button), panel);
  }

  function renderHome() {
    const selected = projects.filter((project) => !project.platform);
    const column = (side) => el('div', { class: 'column' }, ...selected.filter((_, i) => i % 2 === side).map(card));
    document.getElementById('cards').append(column(0), column(1));
    document.getElementById('platform').append(...projects.filter((project) => project.platform).map(row));
    document.getElementById('stack-list').append(...stack.map(layer));
  }

  function renderProject(project) {
    const next = projects[(projects.indexOf(project) + 1) % projects.length];
    const stage = el('div');
    if (project.demo) {
      demos[project.demo](stage);
    } else {
      stage.className = 'stage';
      stage.style.background = project.colour;
      stage.append(el('img', { src: `images/projects/${project.id}.svg`, alt: '', width: 560, height: 320 }));
    }
    const heading = el('h1', { tabindex: '-1' }, project.name);
    page.replaceChildren(
      el('nav', { class: 'project-nav', 'aria-label': 'Projects' },
        el('a', { class: 'outline', href: '#work' }, '← All work'),
        el('a', { class: 'outline', href: `#${next.id}` }, 'Next project →')),
      el('header', {}, heading, el('p', { class: 'role' }, project.role),
        project.repo && el('a', { class: 'button', href: project.repo }, 'View the code on GitHub')),
      stage,
      el('div', { class: 'story' },
        el('section', {}, el('h2', {}, 'The problem'), el('p', {}, project.problem)),
        el('section', {}, el('h2', {}, 'What I did'), el('p', {}, project.work))),
      el('dl', { class: 'parts' }, ...project.parts.map(([name, text]) => el('div', {}, el('dt', {}, name), el('dd', {}, text)))),
      el('p', { class: 'tech' }, project.tech.join(', ')));
    return heading;
  }

  function route() {
    const id = decodeURIComponent(location.hash.slice(1));
    const project = projects.find((item) => item.id === id);
    const wasOpen = !page.hidden;
    if (id === 'contact' && wasOpen) return; // The footer is on both views.

    home.hidden = Boolean(project);
    page.hidden = !project;
    if (project) {
      const heading = renderProject(project);
      document.title = `${project.name}, Subin Kurian Varghese`;
      window.scrollTo({ top: 0, behavior: 'instant' });
      heading.focus({ preventScroll: true });
      return;
    }
    page.replaceChildren();
    document.title = homeTitle;
    if (wasOpen) {
      const target = id && document.getElementById(id);
      if (target) target.scrollIntoView({ behavior: 'instant' });
      else window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }

  renderHome();
  window.addEventListener('hashchange', route);
  route();
})();
