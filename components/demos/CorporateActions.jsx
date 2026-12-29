'use client';

import { useState } from 'react';

const messages = [
  { code: 'MT564', name: 'Notification', arrow: '→', text: 'The bank tells the investor that an event is coming, with its dates and options.' },
  { code: 'MT565', name: 'Instruction', arrow: '←', text: 'If there is a choice to make, the investor replies with a decision.' },
  { code: 'MT567', name: 'Status', arrow: '→', text: 'The bank confirms whether the instruction was accepted, is pending or was rejected.' },
  { code: 'MT566', name: 'Confirmation', arrow: '→', text: 'The bank confirms the cash or securities that have been posted.' },
];

export default function CorporateActions() {
  const [selected, setSelected] = useState(0);
  const { arrow, text } = messages[selected];

  return (
    <div className="demo dark">
      <div className="messages">
        {messages.map(({ code, name }, index) => (
          <button type="button" key={code} aria-pressed={index === selected} onClick={() => setSelected(index)}>
            <b>{code}</b>{name}
          </button>
        ))}
      </div>
      <div className="exchange">
        <div className="parties"><b>Bank</b><span aria-hidden="true">{arrow}</span><b>Investor</b></div>
        <p aria-live="polite">{text}</p>
      </div>
    </div>
  );
}
