const steps = [
  ['Read the rules first', 'Message standards leave little room for guessing, so I start with the specification.'],
  ['Draw the flow', 'I design how a message travels, and what happens when it fails, before writing code.'],
  ['Build it plainly', 'Simple models, versioned databases and services that can be deployed again and again.'],
  ['Chase the cause', 'When something breaks, I look for why it broke, not just a way around it.'],
];

export default function Method() {
  return (
    <section id="method" className="band-dark">
      <div className="wrap section">
        <h2>How I work</h2>
        <ol className="steps">
          {steps.map(([name, text]) => <li key={name}><h3>{name}</h3><p>{text}</p></li>)}
        </ol>
      </div>
    </section>
  );
}
