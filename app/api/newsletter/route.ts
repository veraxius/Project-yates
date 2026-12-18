import { addSubscriber, newsletterEnabled } from "../../../lib/newsletter";
import { overAddressLimit, overTotalLimit, visitorAddress } from "../../../lib/rate-limit";
import { hasJsonContentType, isSameSiteRequest, parseJsonObject, readBody } from "../../../lib/request-guard";

// The one-email newsletter box at the bottom of the home page. Hands a valid
// address to n8n flow 8, which stores it in Zoho CRM (tag "Newsletter") and
// emails the team. This only collects subscribers: it never sends anything to
// them.
//
// Needs:  N8N_NEWSLETTER_URL   address of the n8n webhook
//         N8N_NEWSLETTER_KEY   sent as the X-Webhook-Secret header
// Without BOTH, every submission answers "couldn't sign you up".

const SCOPE = "newsletter";
const WINDOW_MS = 60 * 60_000;
const ADDRESS_LIMIT = 5;
const TOTAL_LIMIT = 200;
const MAX_BODY_BYTES = 4_000;
const EMAIL = /^[^\s@]{1,64}@[^\s@]{1,255}\.[^\s@]{2,}$/;

function reply(status: number, error: string): Response {
  return Response.json({ error }, { status });
}

export async function POST(req: Request) {
  if (!hasJsonContentType(req)) return reply(415, "Unsupported content type.");
  if (!isSameSiteRequest(req)) return reply(403, "This form can only be sent from this website.");

  const raw = await readBody(req, MAX_BODY_BYTES);
  if (raw === null) return reply(413, "Invalid request.");

  const body = parseJsonObject(raw);
  if (!body) return reply(400, "Invalid request.");

  // Hidden field people never see; automated fillers complete it.
  if (typeof body.company === "string" && body.company.trim() !== "") {
    return Response.json({ ok: true });
  }

  const email = String(body.email ?? "").trim().toLowerCase().slice(0, 254);
  if (!EMAIL.test(email)) return reply(400, "Please enter a valid email address.");

  const busy = "Too many attempts. Please try again in a little while.";
  if (overAddressLimit(SCOPE, visitorAddress(req), ADDRESS_LIMIT, WINDOW_MS)) return reply(429, busy);
  if (overTotalLimit(SCOPE, TOTAL_LIMIT, WINDOW_MS)) return reply(429, busy);

  if (!newsletterEnabled()) return reply(503, "We couldn't sign you up right now. Please try again later.");

  const landingPage = typeof body.landing_page === "string" && body.landing_page.startsWith("/")
    ? body.landing_page.slice(0, 200)
    : "/";

  const ok = await addSubscriber(email, landingPage);
  if (!ok) return reply(502, "We couldn't sign you up right now. Please try again later.");

  return Response.json({ ok: true });
}
