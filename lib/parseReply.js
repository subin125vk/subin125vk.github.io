// Walks a SWIFT reply once, tracking how many braces are open at each character,
// then reports whether the message was accepted (ACK), rejected (NAK) or unreadable.
export function parseReply(text) {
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

  const result = (kind, message) => ({ characters, kind, message });

  if (closedTooEarly) return result('warn', 'A brace closes before it opens. The message cannot be read.');
  if (depth > 0) {
    return result('warn', `${depth} ${depth === 1 ? 'brace is' : 'braces are'} never closed. The message cannot be read.`);
  }

  const status = text.match(/\{451:([01])\}/);
  if (!status) return result('warn', 'Balanced, but there is no 451 field to say accepted or rejected.');
  if (status[1] === '0') return result('ok', 'ACK: SWIFT accepted the message.');

  const error = text.match(/\{405:([^{}]+)\}/);
  return result('bad', `NAK: SWIFT rejected the message${error ? `, error ${error[1]}` : ''}.`);
}
