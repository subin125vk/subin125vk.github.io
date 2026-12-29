'use client';

import { useState } from 'react';
import { parseReply } from '@/lib/parseReply';

const accepted = '{1:F21SAMPLE}{4:{177:2612291430}{451:0}}';
const samples = [
  ['Accepted reply', accepted],
  ['Rejected reply', '{1:F21SAMPLE}{4:{177:2612291430}{451:1}{405:T52}}'],
  ['Missing brace', accepted.slice(0, -1)],
];
const colours = ['#c9c9cf', '#9aa8ff', '#3d5bff', '#12151c'];

export default function Parser() {
  const [text, setText] = useState(accepted);
  const { characters, kind, message } = parseReply(text);

  return (
    <div className="demo">
      <div className="demo-buttons">
        {samples.map(([label, sample]) => (
          <button type="button" className="outline" key={label} onClick={() => setText(sample)}>{label}</button>
        ))}
      </div>
      <label htmlFor="reply">SWIFT reply. Edit it and watch the depth change.</label>
      <input
        id="reply"
        type="text"
        maxLength={64}
        spellCheck={false}
        autoComplete="off"
        value={text}
        onChange={(event) => setText(event.target.value)}
      />
      <div className="scroller">
        <div className="depth" aria-hidden="true">
          {characters.map(({ character, depth }, index) => {
            const level = Math.min(depth, 3);
            return (
              <span key={index}>
                <i style={{ height: 6 + level * 40, background: colours[level] }} />
                {character}
              </span>
            );
          })}
        </div>
      </div>
      <p className={`result ${kind}`} aria-live="polite">{message}</p>
    </div>
  );
}
