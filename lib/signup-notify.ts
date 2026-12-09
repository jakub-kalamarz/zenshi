import { getCloudflareContext } from "@opennextjs/cloudflare"
import { postChat, signupChatText } from "@/lib/chat-webhook"

/** Tells the team's chat (SIGNUP_WEBHOOK_URL) about a new account, after the response; unset = off. */
export async function notifySignup(env: CloudflareEnv, user: { name: string | null; email: string | null }) {
  // Optional secret, absent from the generated env types until a deploy sets it.
  const hook = (env as { SIGNUP_WEBHOOK_URL?: string }).SIGNUP_WEBHOOK_URL
  if (!hook) return
  const text = signupChatText(hook, "Zenshi", { name: user.name, email: user.email ?? "(no e-mail shared)" })
  const { ctx } = await getCloudflareContext({ async: true })
  ctx.waitUntil(postChat(hook, text))
}
