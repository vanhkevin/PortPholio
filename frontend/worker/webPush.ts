// Web Push with the platform's own crypto: payload encryption (RFC 8291, aes128gcm) and the
// VAPID header that proves who sends it (RFC 8292). Replaces the web-push package.

export interface PushSubscriptionRow {
  endpoint: string
  p256dh: string
  auth: string
}

interface Vapid {
  subject: string
  publicKey: string
  privateKey: string
}

type Bytes = Uint8Array<ArrayBuffer>

const RECORD_SIZE = 4096
const TOKEN_SECONDS = 12 * 60 * 60
// How long the push service keeps trying when the device is off (4 weeks, as web-push did).
const TTL_SECONDS = 28 * 24 * 60 * 60
const encoder = new TextEncoder()
const utf8 = (text: string): Bytes => new Uint8Array(encoder.encode(text))

function decodeBase64Url(text: string): Bytes {
  return Uint8Array.from(atob(text.replace(/-/g, '+').replace(/_/g, '/')), (c) => c.charCodeAt(0))
}

function encodeBase64Url(bytes: Uint8Array): string {
  return btoa(String.fromCharCode(...bytes)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')
}

function concat(...parts: Uint8Array[]): Bytes {
  const out = new Uint8Array(parts.reduce((sum, p) => sum + p.length, 0))
  let offset = 0
  for (const part of parts) {
    out.set(part, offset)
    offset += part.length
  }
  return out
}

async function deriveHkdf(salt: Bytes, secret: Bytes, info: Bytes, length: number): Promise<Bytes> {
  const key = await crypto.subtle.importKey('raw', secret, 'HKDF', false, ['deriveBits'])
  return new Uint8Array(await crypto.subtle.deriveBits({ name: 'HKDF', hash: 'SHA-256', salt, info }, key, length * 8))
}

async function encryptPayload(sub: PushSubscriptionRow, payload: string): Promise<Bytes> {
  const curve = { name: 'ECDH', namedCurve: 'P-256' }
  const deviceKey = decodeBase64Url(sub.p256dh)
  const pair = await crypto.subtle.generateKey(curve, true, ['deriveBits'])
  const serverKey = new Uint8Array(await crypto.subtle.exportKey('raw', pair.publicKey))
  const devicePublic = await crypto.subtle.importKey('raw', deviceKey, curve, false, [])
  const shared = new Uint8Array(await crypto.subtle.deriveBits({ name: 'ECDH', public: devicePublic }, pair.privateKey, 256))

  const secret = await deriveHkdf(decodeBase64Url(sub.auth), shared, concat(utf8('WebPush: info\0'), deviceKey, serverKey), 32)
  const salt = crypto.getRandomValues(new Uint8Array(16))
  const contentKey = await deriveHkdf(salt, secret, utf8('Content-Encoding: aes128gcm\0'), 16)
  const nonce = await deriveHkdf(salt, secret, utf8('Content-Encoding: nonce\0'), 12)

  const aesKey = await crypto.subtle.importKey('raw', contentKey, 'AES-GCM', false, ['encrypt'])
  // A trailing 2 marks the last (here the only) record.
  const body = await crypto.subtle.encrypt({ name: 'AES-GCM', iv: nonce }, aesKey, concat(utf8(payload), new Uint8Array([2])))

  const recordSize = new Uint8Array(4)
  new DataView(recordSize.buffer).setUint32(0, RECORD_SIZE)
  return concat(salt, recordSize, new Uint8Array([serverKey.length]), serverKey, new Uint8Array(body))
}

async function createVapidHeader(endpoint: string, vapid: Vapid): Promise<string> {
  const publicKey = decodeBase64Url(vapid.publicKey)
  const jwk = { kty: 'EC', crv: 'P-256', d: vapid.privateKey, x: encodeBase64Url(publicKey.slice(1, 33)), y: encodeBase64Url(publicKey.slice(33)) }
  const key = await crypto.subtle.importKey('jwk', jwk, { name: 'ECDSA', namedCurve: 'P-256' }, false, ['sign'])
  const encodePart = (value: object) => encodeBase64Url(utf8(JSON.stringify(value)))
  const claims = { aud: new URL(endpoint).origin, exp: Math.floor(Date.now() / 1000) + TOKEN_SECONDS, sub: vapid.subject }
  const unsigned = `${encodePart({ typ: 'JWT', alg: 'ES256' })}.${encodePart(claims)}`
  const signature = await crypto.subtle.sign({ name: 'ECDSA', hash: 'SHA-256' }, key, utf8(unsigned))
  return `vapid t=${unsigned}.${encodeBase64Url(new Uint8Array(signature))}, k=${vapid.publicKey}`
}

export async function sendPush(sub: PushSubscriptionRow, payload: string, vapid: Vapid): Promise<Response> {
  const [body, authorization] = await Promise.all([encryptPayload(sub, payload), createVapidHeader(sub.endpoint, vapid)])
  return fetch(sub.endpoint, {
    method: 'POST',
    headers: { Authorization: authorization, TTL: String(TTL_SECONDS), 'Content-Encoding': 'aes128gcm', 'Content-Type': 'application/octet-stream' },
    body,
  })
}
