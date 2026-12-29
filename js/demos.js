// Small working demos shown on project pages.
// Each one takes an empty element, fills it, and returns nothing.
// They are simplified illustrations with made-up data.

const demos = (() => {
  // Creates an element: el('button', { class: 'outline', onclick: fn }, 'Text', child)
  function el(tag, props = {}, ...children) {
    const node = document.createElement(tag);
    for (const [key, value] of Object.entries(props)) {
      if (key.startsWith('on')) node.addEventListener(key.slice(2), value);
      else if (value !== undefined && value !== null) node.setAttribute(key, value);
    }
    node.append(...children.filter((child) => child !== null && child !== undefined));
    return node;
  }

  const reducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ---- SWIFT reply parser ----

  const ACCEPTED = '{1:F21SAMPLE}{4:{177:2612291430}{451:0}}';
  const REJECTED = '{1:F21SAMPLE}{4:{177:2612291430}{451:1}{405:T52}}';

  // Walks the text once, tracking how many braces are open at each character.
  function parseReply(text) {
    let depth = 0;
    let closedTooEarly = false;
    const characters = [...text].map((character) => {
      if (character === '{') depth += 1;
      const at = depth;
      if (character === '}') depth -= 1;
      if (depth < 0) {
        closedTooEarly = true;
        depth = 0;
      }
      return { character, depth: at };
    });

    let result;
    const status = text.match(/\{451:([01])\}/);
    if (closedTooEarly) {
      result = ['warn', 'A brace closes before it opens. The message cannot be read.'];
    } else if (depth > 0) {
      result = ['warn', `${depth} ${depth === 1 ? 'brace is' : 'braces are'} never closed. The message cannot be read.`];
    } else if (!status) {
      result = ['warn', 'Balanced, but there is no 451 field to say accepted or rejected.'];
    } else if (status[1] === '0') {
      result = ['ok', 'ACK: SWIFT accepted the message.'];
    } else {
      const error = text.match(/\{405:([^{}]+)\}/);
      result = ['bad', `NAK: SWIFT rejected the message${error ? `, error ${error[1]}` : ''}.`];
    }
    return { characters, kind: result[0], message: result[1] };
  }

  function parser(root) {
    const colours = ['#c9c9cf', '#9aa8ff', '#3d5bff', '#12151c'];
    const input = el('input', { id: 'reply', type: 'text', maxlength: 64, spellcheck: 'false', autocomplete: 'off', oninput: draw });
    const chart = el('div', { class: 'depth', 'aria-hidden': 'true' });
    const result = el('p', { 'aria-live': 'polite' });
    const sample = (label, text) => el('button', { type: 'button', class: 'outline', onclick: () => { input.value = text; draw(); } }, label);

    function draw() {
      const reply = parseReply(input.value);
      chart.replaceChildren(...reply.characters.map(({ character, depth }) => {
        const level = Math.min(depth, 3);
        return el('span', {}, el('i', { style: `height:${6 + level * 40}px;background:${colours[level]}` }), character);
      }));
      result.className = `result ${reply.kind}`;
      result.textContent = reply.message;
    }

    root.className = 'demo';
    root.append(
      el('div', { class: 'demo-buttons' },
        sample('Accepted reply', ACCEPTED), sample('Rejected reply', REJECTED), sample('Missing brace', ACCEPTED.slice(0, -1))),
      el('label', { for: 'reply' }, 'SWIFT reply. Edit it and watch the depth change.'),
      input, el('div', { class: 'scroller' }, chart), result);
    input.value = ACCEPTED;
    draw();
  }

  // ---- Service startup ordering ----

  function startup(root) {
    const groups = [0, 0, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3];
    const grid = el('div', { class: 'services' });
    const note = el('p', { class: 'demo-note', 'aria-live': 'polite' });
    let timer;

    function draw(inOrder, tick) {
      grid.replaceChildren(...groups.map((group, index) => {
        let state = 'Starting';
        if (inOrder) state = tick > group ? 'Ready' : 'Waiting';
        else if (tick >= 1 && group === 0) state = 'Ready';
        else if (tick >= 2) state = 'Failed';
        return el('div', { class: state.toLowerCase() }, el('b', {}, String(index + 1)), state);
      }));
    }

    function run(inOrder) {
      clearInterval(timer);
      const end = inOrder ? 4 : 2;
      const finish = () => {
        note.textContent = inOrder ? 'Every service is ready.' : 'Only the two with no dependencies came up.';
      };
      if (reducedMotion()) {
        draw(inOrder, end);
        finish();
        return;
      }
      let tick = 0;
      draw(inOrder, tick);
      note.textContent = inOrder ? 'Each group waits for the one before it.' : 'Everything starts at the same moment.';
      timer = setInterval(() => {
        tick += 1;
        draw(inOrder, tick);
        if (tick >= end || !root.isConnected) {
          clearInterval(timer);
          finish();
        }
      }, 700);
    }

    root.className = 'demo soft';
    root.append(
      el('div', { class: 'demo-buttons' },
        el('button', { type: 'button', class: 'outline', onclick: () => run(true) }, 'Start in order'),
        el('button', { type: 'button', class: 'outline', onclick: () => run(false) }, 'Start all at once')),
      grid, note);
    draw(true, 4);
    note.textContent = 'Try both ways of starting these twelve example services.';
  }

  // ---- Kafka partitions ----

  function kafka(root) {
    let stored = 5;
    const row = el('div');
    const thread = el('div', { 'aria-live': 'polite' });

    function draw(blocked) {
      row.replaceChildren(...Array.from({ length: stored }, () => el('i')));
      thread.className = blocked ? 'thread blocked' : 'thread';
      thread.replaceChildren(
        el('b', {}, blocked ? 'Thread blocked' : 'Thread free'),
        blocked
          ? 'It waits for partition 1 until the send times out. Nothing else gets read.'
          : 'The message is stored straight away and the next one can be read.');
    }

    root.className = 'demo dark';
    root.append(el('div', { class: 'kafka' },
      el('div', { class: 'send' },
        el('p', {}, 'Send a message to'),
        el('button', { type: 'button', onclick: () => { stored = stored >= 10 ? 1 : stored + 1; draw(false); } }, 'Partition 0'),
        el('button', { type: 'button', onclick: () => draw(true) }, 'Partition 1')),
      el('div', {},
        el('div', { class: 'partition' }, 'Partition 0', row),
        el('div', { class: 'partition' }, 'Partition 1: does not exist on this topic')),
      thread));
    draw(false);
  }

  // ---- Corporate action messages ----

  function corporateActions(root) {
    const messages = [
      ['MT564', 'Notification', '→', 'The bank tells the investor that an event is coming, with its dates and options.'],
      ['MT565', 'Instruction', '←', 'If there is a choice to make, the investor replies with a decision.'],
      ['MT567', 'Status', '→', 'The bank confirms whether the instruction was accepted, is pending or was rejected.'],
      ['MT566', 'Confirmation', '→', 'The bank confirms the cash or securities that have been posted.'],
    ];
    const arrow = el('span', { 'aria-hidden': 'true' });
    const text = el('p', { 'aria-live': 'polite' });
    const buttons = messages.map(([code, name], index) =>
      el('button', { type: 'button', onclick: () => select(index) }, el('b', {}, code), name));

    function select(index) {
      buttons.forEach((button, i) => button.setAttribute('aria-pressed', String(i === index)));
      arrow.textContent = messages[index][2];
      text.textContent = messages[index][3];
    }

    root.className = 'demo dark';
    root.append(
      el('div', { class: 'messages' }, ...buttons),
      el('div', { class: 'exchange' },
        el('div', { class: 'parties' }, el('b', {}, 'Bank'), arrow, el('b', {}, 'Investor')), text));
    select(0);
  }

  return { el, parseReply, parser, startup, kafka, corporateActions };
})();
