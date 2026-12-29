'use client';

import { useEffect, useRef, useState } from 'react';

// The group each example service belongs to. A group depends on the one before it.
const groups = [0, 0, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3];
const lastTick = { ordered: 4, together: 2 };

function stateOf(group, mode, tick) {
  if (mode === 'ordered') return tick > group ? 'Ready' : 'Waiting';
  if (group === 0 && tick >= 1) return 'Ready';
  return tick >= 2 ? 'Failed' : 'Starting';
}

function noteFor(mode, tick) {
  const finished = tick >= lastTick[mode];
  if (mode === 'ordered') return finished ? 'Every service is ready.' : 'Each group waits for the one before it.';
  return finished ? 'Only the two with no dependencies came up.' : 'Everything starts at the same moment.';
}

export default function Startup() {
  const [{ mode, tick }, setRun] = useState({ mode: 'ordered', tick: lastTick.ordered });
  const timer = useRef(null);

  useEffect(() => () => clearInterval(timer.current), []);

  function start(nextMode) {
    clearInterval(timer.current);
    const end = lastTick[nextMode];
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setRun({ mode: nextMode, tick: end });
      return;
    }
    let count = 0;
    setRun({ mode: nextMode, tick: count });
    timer.current = setInterval(() => {
      count += 1;
      setRun({ mode: nextMode, tick: count });
      if (count >= end) clearInterval(timer.current);
    }, 700);
  }

  return (
    <div className="demo soft">
      <div className="demo-buttons">
        <button type="button" className="outline" onClick={() => start('ordered')}>Start in order</button>
        <button type="button" className="outline" onClick={() => start('together')}>Start all at once</button>
      </div>
      <div className="services">
        {groups.map((group, index) => {
          const state = stateOf(group, mode, tick);
          return <div className={state.toLowerCase()} key={index}><b>{index + 1}</b>{state}</div>;
        })}
      </div>
      <p className="demo-note" aria-live="polite">{noteFor(mode, tick)}</p>
    </div>
  );
}
