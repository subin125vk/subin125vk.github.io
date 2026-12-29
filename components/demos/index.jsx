// Small working demos shown on project pages.
// They are simplified illustrations with made-up data.
import CorporateActions from './CorporateActions';
import Kafka from './Kafka';
import Parser from './Parser';
import Startup from './Startup';

const demos = { corporateActions: CorporateActions, kafka: Kafka, parser: Parser, startup: Startup };

export default function Demo({ name }) {
  const Component = demos[name];
  if (!Component) throw new Error(`Unknown demo: ${name}`);
  return <Component />;
}
