import crypto from 'crypto';

/**
 * Prefix standard pentru toate cheile API generate pe Reznex.
 */
export const API_KEY_PREFIX = 'rzx_live_';

/**
 * Generează un API Key criptografic sigur de forma `rzx_live_<32_hex_chars>`.
 */
export function generateRawApiKey(): string {
  const randomBytes = crypto.randomBytes(24).toString('hex'); // 48 caractere hex
  return `${API_KEY_PREFIX}${randomBytes}`;
}

/**
 * Calculează hash-ul SHA-256 al unei chei API pentru stocare securizată în baza de date.
 * Astfel, în baza de date nu se salvează niciodată cheia în clar (plain text).
 */
export function hashApiKey(rawKey: string): string {
  return crypto.createHash('sha256').update(rawKey.trim()).digest('hex');
}

/**
 * Returnează prefixul trunchiat pentru afișare sigură în UI (ex: `rzx_live_9f83a8...4e6a`).
 */
export function formatKeyMasked(rawKey: string): string {
  if (!rawKey || rawKey.length < 18) return 'rzx_live_...';
  const prefix = rawKey.substring(0, 15);
  const suffix = rawKey.substring(rawKey.length - 4);
  return `${prefix}...${suffix}`;
}

/**
 * Scopes (Permisiuni) valide pentru API Key-urile Reznex.
 */
export const VALID_SCOPES = ['projects', 'antennas', 'profile'] as const;
export type ApiScope = typeof VALID_SCOPES[number];

export const SCOPE_LABELS: Record<ApiScope, { label: string; desc: string }> = {
  projects: {
    label: 'Proiecte Hardware & Robotică',
    desc: 'Permite citirea proiectelor de electronică, componente, scheme și cod sursă publicate de tine.',
  },
  antennas: {
    label: 'Antene & Echipamente RF',
    desc: 'Permite sincronizarea antenelor postate, frecvențelor, imaginilor și specificațiilor tehnice.',
  },
  profile: {
    label: 'Informații Profil & Social Links',
    desc: 'Expune datele publice ale profilului: nume, avatar, biografie, callsign, locație, skills și link-uri.',
  },
};

