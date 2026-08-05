/* Shared between the proxy gate (src/proxy.ts) and the unlock server action.
   The password itself lives only in the unlock action (server-side) — this
   module holds just the cookie name and the opaque "granted" token, so the
   password never ends up in a value the browser or client bundle can read. */
export const UNLOCK_COOKIE = "cs_unlock";
export const UNLOCK_TOKEN = "granted";
