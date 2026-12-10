const LEAD_ENDPOINT = "https://leolead.ricksanchezlm7.workers.dev";

export type LeadPayload = {
  form: string;
  fields: [string, string][];
};

export async function sendLead(payload: LeadPayload): Promise<void> {
  try {
    await fetch(LEAD_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      keepalive: true,
    });
  } catch {
  }
}
