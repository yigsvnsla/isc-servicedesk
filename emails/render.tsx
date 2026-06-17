import * as React from "react";
import { render, pretty } from 'react-email';

import MainTemplate from './templates/main';
import ConversationAssigned from './templates/conversation-assigned';
import CSATRequest from './templates/csat-request';
import SLABreachWarning from './templates/sla-breach-warning';
import SLABreached from './templates/sla-breached';
import Mentioned from './templates/mentioned';

const templateName = Bun.argv[2] || 'main';

const templates: Record<string, () => React.JSX.Element> = {
  main: MainTemplate,
  'conversation-assigned': ConversationAssigned,
  'csat-request': CSATRequest,
  'sla-breach-warning': SLABreachWarning,
  'sla-breached': SLABreached,
  'mentioned': Mentioned,
};

const Component = templates[templateName];
if (!Component) {
  console.error(`Unknown template: ${templateName}`);
  console.error(`Available: ${Object.keys(templates).join(', ')}`);
  process.exit(1);
}

const html = await pretty(await render(<Component />));
console.log(html);
