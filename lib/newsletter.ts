// Newsletter sign-ups. Server-side only.
//
// The site hands the email to n8n flow 8, which saves it in Zoho CRM (tag
// "Newsletter") and emails the team. Nothing is kept here. This collects
// subscribers only: no email is ever sent to them from this flow.

import { automationTarget } from "./request-guard";

/** Name sent to n8n, so every website that shares the flow is told apart in Zoho. */
export const NEWSLETTER_SITE = "YB University";

/** False until N8N_NEWSLETTER_URL and N8N_NEWSLETTER_KEY are both set. */
export function newsletterEnabled(): boolean {
  return Boolean(automationTarget(process.env.N8N_NEWSLETTER_URL, process.env.N8N_NEWSLETTER_KEY));
}

/** True when n8n confirmed it saved the sign-up. */
export async function addSubscriber(email: string, landingPage: string): Promise<boolean> {
  const target = automationTarget(process.env.N8N_NEWSLETTER_URL, process.env.N8N_NEWSLETTER_KEY);
  if (!target) return false;
  try {
    const res = await fetch(target.url, {
      method: "POST",
      headers: { "Content-Type": "application/json", "X-Webhook-Secret": target.secret },
      body: JSON.stringify({ email, site: NEWSLETTER_SITE, landing_page: landingPage }),
      cache: "no-store",
      signal: AbortSignal.timeout(20_000),
    });
    if (!res.ok) console.error("[newsletter] n8n answered with status", res.status);
    return res.ok;
  } catch (error) {
    console.error("[newsletter] could not reach n8n:", (error as Error).name);
    return false;
  }
}
