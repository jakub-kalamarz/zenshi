/** A new sign-up as a Slack-compatible chat message (`{"text"}`): Work Inbox chat or Slack. Pure, so it is tested. */
export function signupChatText(
  webhookUrl: string,
  product: string,
  u: { name: string | null; email: string; signupReferrer?: string | null; signupUtmSource?: string | null; signupUtmCampaign?: string | null },
): string {
  const source = [u.signupUtmSource, u.signupUtmCampaign, u.signupReferrer].filter(Boolean).join(" · ");
  const lines = [[`🆕 New sign-up`, product, u.name || null, u.email].filter(Boolean).join(" · ")];
  if (source) lines.push(`From: ${source}`);
  // Only Work Inbox opens a mail from a link; Slack keeps the bare address.
  const url = new URL(webhookUrl);
  if (url.pathname.startsWith("/api/hooks/chat/")) lines.push(`Write to them: ${url.origin}/app/mail?compose=1&to=${encodeURIComponent(u.email)}`);
  return lines.join("\n");
}

/** POSTs the text; never throws, so a chat outage can't fail the sign-up job. */
export async function postChat(webhookUrl: string, text: string): Promise<void> {
  try {
    const res = await fetch(webhookUrl, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ text }), signal: AbortSignal.timeout(10_000) });
    if (!res.ok) console.error("[notify] chat webhook", res.status);
  } catch (e) {
    console.error("[notify] chat webhook", e);
  }
}
