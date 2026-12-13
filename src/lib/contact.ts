export type ContactPayload = { name: string; email: string; subject: string; message: string }
export type ContactResult = { ok: true } | { ok: false; reason: 'not_configured' | 'network' | 'rejected' }

const endpoint = import.meta.env.VITE_CONTACT_ENDPOINT as string | undefined
const sbUrl = (import.meta.env.VITE_SUPABASE_URL as string | undefined)?.replace(/\/$/, '')
const sbKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined

export const contactConfigured = Boolean(endpoint || (sbUrl && sbKey))

/** Sends the message for real. Transport is chosen from env (see .env.example). Never fakes success. */
export async function sendContact(p: ContactPayload): Promise<ContactResult> {
  try {
    if (endpoint) {
      const r = await fetch(endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(p) })
      return r.ok ? { ok: true } : { ok: false, reason: 'rejected' }
    }
    if (sbUrl && sbKey) {
      const r = await fetch(`${sbUrl}/rest/v1/contact_messages`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', apikey: sbKey, Authorization: `Bearer ${sbKey}`, Prefer: 'return=minimal' },
        body: JSON.stringify(p),
      })
      return r.ok ? { ok: true } : { ok: false, reason: 'rejected' }
    }
    return { ok: false, reason: 'not_configured' }
  } catch {
    return { ok: false, reason: 'network' }
  }
}
