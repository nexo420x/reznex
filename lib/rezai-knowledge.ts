import { REZAI_PAGES } from '@/lib/rezai-pages.generated';
import { BOARDS } from '@/lib/pinout-data';
import { VAULT_RESOURCES } from '@/data/vault-resources';

export const SUPPORT_GUIDES = [
  { path: '/antene', title: 'Antene și sisteme RF / Antennas', summary: 'Explore public community antenna projects and their descriptions. Search results may include published antennas. Do not invent live measurements or licensing status.' },
  { path: '/pinouts', title: 'Pinout, pini / Board pin diagrams', summary: 'Interactive pin diagrams for supported development boards. Select the exact board, inspect each pin, voltage and warning. Board revisions can differ; confirm the physical board before wiring.' },
  { path: '/dictionar', title: 'Dicționar tehnic / Technical dictionary', summary: 'Search electronics, hardware, radio and networking terminology. Explain terms at the requested level; cite the relevant learning lesson where possible.' },
  { path: '/verify', title: 'Verificare portofoliu / Portfolio verification', summary: 'Use the public verification interface for a portfolio identifier. RezAI cannot verify an arbitrary identity or certify activity by itself.' },
  { path: '/radio/repetoare', title: 'Hartă repetoare / Repeater map', summary: 'Explore the interactive repeater map and filters. Frequencies and operational status must be checked on the map; RezAI has no live repeater telemetry.' },
  { path: '/radio/licenta-ancom', title: 'Licență radioamator / Amateur radio licensing', summary: 'Platform guide to amateur radio licensing. Check current ANCOM requirements through the official resources linked on the page; never invent exam dates or legal authorization.' },
  { path: '/', title: 'Reznex', summary: 'Comunitate pentru electronică, IoT, radioamatorism și securitate defensivă. Creator: Petru Hârjabă. Reznex combines Rez (rezistor) and Nex (Nexo). Home dashboard offers shortcuts for signed-in members.' },
  { path: '/projects/wip', title: 'Proiecte în lucru / Work in progress', summary: 'Documentează prototipuri, componente, fotografii, etape, jurnal și următorul pas. Log in to view member projects. Drafts are private to their author; members visibility shares with authenticated members. Create via /projects/wip/new. Finishing a WIP does not automatically publish it as a community project. RezAI cannot read these private or member-only records.' },
  { path: '/atelier', title: 'Atelier personal / My Workshop', summary: 'Available in the installed Reznex app. Caiet cu notițe și fotografii, lecturi salvate pentru offline, explorarea secțiunilor. Saved local data is device-specific; RezAI cannot read notebooks or offline saves. Open the installed app for workshop access.' },
  { path: '/media', title: 'Media, presă, Zenith Advertising, InstaPress', summary: 'Zenith Advertising is the principal media partner: Reznex spots on a large city LED screen. Contact publicly listed: https://zenithadvertising.ro/, zenithadvertising26@gmail.com, 0727 017 116. InstaPress supports advertorial/article publishing; its listed link is an affiliate link. Reznex appearances: Vremea Nouă, Spinos, EmbeddedNerd, Webby, Fii Informat, News Iași. Do not claim independent endorsement or invent reach statistics.' },
  { path: '/parteneri', title: 'Parteneri / Partners', summary: 'Zenith Advertising, InstaPress, QX Robotics, ElectroFun, Alinutz Service. Use this page for current descriptions and contact links. Never invent commercial offers or guarantees.' },
  { path: '/api-key', title: 'Chei API / API keys', summary: 'Autentifică-te pentru chei personale și sincronizarea activității cu un portofoliu extern. Keys are secrets: never ask users to paste them. Guide users to manage or revoke exposed keys in the interface. RezAI cannot create, view or revoke keys.' },
  { path: '/vault', title: 'Vault: descărcări / downloads', summary: 'Public catalog of code, ESPHome configurations, 3D models and hardware resources. Select a resource, check hardware and instructions, then download. RezAI may explain public sample code, but cannot inspect private platform source or guarantee code was executed.' },
  { path: '/portofoliu', title: 'Portofoliu tehnic / Technical portfolio', summary: 'Build a technical portfolio from platform activity and projects. Public verification is at /verify. RezAI can explain the workflow, but cannot see personal activity, issue credentials or verify ownership on its own.' },
  { path: '/terminal', title: 'Reznex CLI terminal', summary: 'Official Reznex CLI: public hardware pinouts, radio antenna calculations, account activity synchronization. Follow current commands on /terminal. Never invent CLI flags or ask for API tokens in chat.' },
  { path: '/account', title: 'Cont, autentificare / Account support', summary: 'Use /account for profile/security settings, /login to sign in, /register to register and /forgot-password for password recovery. Do not request passwords, recovery codes, OTPs or session cookies. RezAI cannot inspect sessions, reset accounts, change roles or bypass verification. Escalate unresolved account issues through /contact.' },
  { path: '/contact', title: 'Contact, probleme / Support', summary: 'For account access problems, reporting abuse, collaborations and platform defects use /contact. Ask for the public route, steps, expected result, actual error and browser; remove personal data/secrets. Do not claim a ticket was created or a human was contacted.' },
  { path: '/privacy', title: 'Confidențialitate / Privacy', summary: 'Refer to /privacy for current privacy terms and /terms for platform rules. Do not invent retention periods, IP bans, legal guarantees or official accreditation. The assistant cannot access other users’ chats, email addresses, drafts or admin tools.' },
];

export type KnowledgeSource = { path: string; title: string; summary: string; text?: string };
const normalize = (value: string) => value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const STOP = new Set('care cum este sunt pentru despre vreau unde face unui unei with this that what where how the and for din sau mai pot mea meu ajuta help please platforma reznex'.split(' '));
export function searchTerms(query: string) {
  return [...new Set(normalize(query).match(/[a-z0-9]{3,32}/g) || [])].filter(s => !STOP.has(s)).slice(0, 12);
}
export const ALL_SOURCES: KnowledgeSource[] = [
  ...SUPPORT_GUIDES, ...REZAI_PAGES,
  ...Object.values(BOARDS).map(board => ({ path: '/pinouts', title: board.name, summary: `${board.description} ${board.warningNotice}`, text: board.pins.left.concat(board.pins.right).map(pin => `${pin.label}: ${pin.description} ${pin.warning || ''}`).join('\n') })),
  ...VAULT_RESOURCES.map(resource => ({ path: '/vault', title: resource.title, summary: resource.description, text: `Hardware: ${resource.hardware.join(', ')}\n${resource.instructions}` })),
];

export function safePagePath(value: unknown): string | null {
  if (typeof value !== 'string' || value.length > 300 || !/^\/[a-zA-Z0-9/_-]*$/.test(value)) return null;
  if (ALL_SOURCES.some(s => s.path === value)) return value;
  // Private identifiers and arbitrary slugs are never put in the model context.
  for (const parent of ['/projects/wip', '/projects', '/antene', '/pinouts']) if (value.startsWith(parent + '/')) return parent;
  return null;
}

export function retrieveKnowledge(query: string, page: unknown): KnowledgeSource[] {
  const terms = searchTerms(query);
  const current = safePagePath(page);
  const scored = ALL_SOURCES.map(source => {
    const title = normalize(source.path + ' ' + source.title);
    const body = normalize(source.summary + ' ' + (source.text || ''));
    const score = (source.path === current ? 20 : 0) + terms.reduce((sum, term) => sum + (title.includes(term) ? 8 : 0) + (body.includes(term) ? 1 : 0), 0);
    const chunks = (source.text || '').split('\n').map((text, index) => ({text, index, score: terms.filter(term => normalize(text).includes(term)).length}));
    const excerpt = chunks.sort((a,b) => b.score-a.score).slice(0, 8).sort((a,b)=>a.index-b.index).map(c=>c.text).join('\n').slice(0, 3200);
    return { score, source: { ...source, text: excerpt } };
  });
  return scored.filter(s => s.score > 0).sort((a,b) => b.score-a.score).slice(0, 8).map(s=>s.source);
}

export function platformDirectory() {
  return [...new Map([...SUPPORT_GUIDES, ...REZAI_PAGES].map(s=>[s.path, `${s.path}: ${s.title}`])).values()].join('\n');
}
