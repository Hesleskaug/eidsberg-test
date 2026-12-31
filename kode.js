// Delt mellom pakking i Node og opplåsing i nettleseren.
const utf8 = new TextEncoder();
export function normaliser(kode) {
  return kode.toUpperCase().replace(/[\s-]/g, '');
}
export async function nokkel(kode) {
  const base = await crypto.subtle.importKey('raw', utf8.encode(normaliser(kode)), 'PBKDF2', false, ['deriveKey']);
  return crypto.subtle.deriveKey({
    name: 'PBKDF2', salt: utf8.encode('hesleskaug.github.io/eidsberg-test/v1'),
    hash: 'SHA-256', iterations: 600000,
  }, base, { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']);
}

export async function aapne(key, path, bytes) {
  return crypto.subtle.decrypt({
    name: 'AES-GCM', iv: bytes.subarray(0, 12), additionalData: utf8.encode(path),
  }, key, bytes.subarray(12));
}
