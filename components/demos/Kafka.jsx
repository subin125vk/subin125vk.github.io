'use client';

import { useState } from 'react';

export default function Kafka() {
  const [stored, setStored] = useState(5);
  const [blocked, setBlocked] = useState(false);

  function sendToZero() {
    setStored(stored >= 10 ? 1 : stored + 1);
    setBlocked(false);
  }

  return (
    <div className="demo dark">
      <div className="kafka">
        <div className="send">
          <p>Send a message to</p>
          <button type="button" onClick={sendToZero}>Partition 0</button>
          <button type="button" onClick={() => setBlocked(true)}>Partition 1</button>
        </div>
        <div>
          <div className="partition">
            Partition 0
            <div>{Array.from({ length: stored }, (_, index) => <i key={index} />)}</div>
          </div>
          <div className="partition">Partition 1: does not exist on this topic</div>
        </div>
        <div className={blocked ? 'thread blocked' : 'thread'} aria-live="polite">
          <b>{blocked ? 'Thread blocked' : 'Thread free'}</b>
          {blocked
            ? 'It waits for partition 1 until the send times out. Nothing else gets read.'
            : 'The message is stored straight away and the next one can be read.'}
        </div>
      </div>
    </div>
  );
}
