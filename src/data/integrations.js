// Source: Website Content and Build Spec v1, sections 2, 5.7 and 6.7.
// Neutral labels only: no "Connected" or "Connect" states, and no Slack unless it is live.
export const platforms = ["Salesforce", "HubSpot", "Zoho CRM", "Google Calendar", "Outlook Calendar", "API and webhooks"];

export const integrationGroups = [
  // CONFIRM: whether it also reads records.
  { id: "crm", name: "Salesforce, HubSpot and Zoho CRM", text: "Writes structured call details and outcomes to your records." },
  { id: "calendars", name: "Google Calendar and Outlook Calendar", text: "Checks availability and books appointments." },
  { id: "api", name: "API and webhooks", text: "Connects to any system that offers them, such as order, hospital, loan, dealer or property-management systems." },
];

// What happens during a call (spec section 6.7).
export const duringCall = ["The caller speaks", "Aurlynn checks the calendar", "Books the slot", "Writes fields to the CRM", "Sends the summary to your team"];
