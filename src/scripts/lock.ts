// Opens the encrypted Consultation in the browser. Nothing is sent anywhere.
import enc from '../data/consultation.enc.json';

export interface Remedy { title: string; blocks: { kind: 'p' | 'li' | 'li2' | 'sub'; text: string }[] }
export interface Consultation { groups: Remedy[]; weekdays: Record<string, string[]> }

const KEY = 'sp:consultation-key';
const bytes = (b64: string) => Uint8Array.from(atob(b64), (c) => c.charCodeAt(0));
const b64 = (u: Uint8Array) => btoa(String.fromCharCode(...u));

async function open(raw: Uint8Array): Promise<Consultation | null> {
  try {
    const key = await crypto.subtle.importKey('raw', raw, 'AES-GCM', false, ['decrypt']);
    const plain = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: bytes(enc.iv) }, key, bytes(enc.ct));
    return JSON.parse(new TextDecoder().decode(plain));
  } catch { return null; }
}

/** Try the key remembered on this device. */
export async function openRemembered(): Promise<Consultation | null> {
  let saved: string | null = null;
  try { saved = localStorage.getItem(KEY); } catch {}
  if (!saved) return null;
  const [salt, raw] = saved.split('.');
  if (salt !== enc.salt) return null; // re-encrypted since: ask again
  return open(bytes(raw));
}

export async function openWith(passphrase: string, remember: boolean): Promise<Consultation | null> {
  const material = await crypto.subtle.importKey('raw', new TextEncoder().encode(passphrase.trim()), 'PBKDF2', false, ['deriveBits']);
  const bits = await crypto.subtle.deriveBits({ name: 'PBKDF2', salt: bytes(enc.salt), iterations: enc.iterations, hash: 'SHA-256' }, material, 256);
  const raw = new Uint8Array(bits);
  const data = await open(raw);
  if (data && remember) { try { localStorage.setItem(KEY, `${enc.salt}.${b64(raw)}`); } catch {} }
  return data;
}

export function forget() { try { localStorage.removeItem(KEY); } catch {} }
