export interface BadgeDefinition {
  id: string;
  title: string;
  category: "Pionier" | "Radio" | "Proiecte" | "Open Source" | "Securitate";
  description: string;
  unlockHint: string;
  iconName: "award" | "radio" | "cpu" | "layers" | "github" | "globe" | "shield";
  colorClass: {
    bg: string;
    border: string;
    text: string;
    glow: string;
    iconColor: string;
  };
}

export interface UserBadgeState {
  badge: BadgeDefinition;
  isUnlocked: boolean;
}

export const ALL_BADGES: BadgeDefinition[] = [
  {
    id: "pioneer",
    title: "Pionier Reznex",
    category: "Pionier",
    description: "Membru fondator din prima vală a comunității Reznex.",
    unlockHint: "Acordat primilor membri fondatori ai comunității.",
    iconName: "award",
    colorClass: {
      bg: "bg-amber-500/10",
      border: "border-amber-500/30",
      text: "text-amber-950",
      glow: "bg-amber-500/20",
      iconColor: "text-amber-500",
    },
  },
  {
    id: "radio_op",
    title: "Radioamator Certificat",
    category: "Radio",
    description: "Operator autorizat de radiocomunicații cu indicativ validat.",
    unlockHint: "Adaugă un indicativ radio (Callsign) în Setările Contului.",
    iconName: "radio",
    colorClass: {
      bg: "bg-orange-500/10",
      border: "border-orange-500/30",
      text: "text-orange-950",
      glow: "bg-orange-500/20",
      iconColor: "text-orange-500",
    },
  },
  {
    id: "maker_pro",
    title: "Maker Activ",
    category: "Proiecte",
    description: "A publicat cel puțin 1 proiect tehnic pe Reznex.",
    unlockHint: "Publică un proiect în comunitatea Reznex.",
    iconName: "cpu",
    colorClass: {
      bg: "bg-emerald-500/10",
      border: "border-emerald-500/30",
      text: "text-emerald-950",
      glow: "bg-emerald-500/20",
      iconColor: "text-emerald-500",
    },
  },
  {
    id: "maker_elite",
    title: "Maker Prolific",
    category: "Proiecte",
    description: "Contributor de elită cu 3+ proiecte tehnice publicate.",
    unlockHint: "Publică cel puțin 3 proiecte pe Reznex.",
    iconName: "layers",
    colorClass: {
      bg: "bg-indigo-500/10",
      border: "border-indigo-500/30",
      text: "text-indigo-950",
      glow: "bg-indigo-500/20",
      iconColor: "text-indigo-500",
    },
  },
  {
    id: "github_linked",
    title: "Open Source Contributor",
    category: "Open Source",
    description: "Pasionat de cod liber și profil GitHub conectat.",
    unlockHint: "Adaugă link-ul profilului tău de GitHub în Setările Contului.",
    iconName: "github",
    colorClass: {
      bg: "bg-zinc-900/10",
      border: "border-zinc-900/30",
      text: "text-zinc-950",
      glow: "bg-zinc-900/20",
      iconColor: "text-zinc-900",
    },
  },
  {
    id: "website_linked",
    title: "Web Contributor",
    category: "Open Source",
    description: "Deține un site sau blog personal de tehnologie.",
    unlockHint: "Adaugă link-ul spre site-ul tău personal în Setările Contului.",
    iconName: "globe",
    colorClass: {
      bg: "bg-sky-500/10",
      border: "border-sky-500/30",
      text: "text-sky-950",
      glow: "bg-sky-500/20",
      iconColor: "text-sky-500",
    },
  },
  {
    id: "security_first",
    title: "Security Minded",
    category: "Securitate",
    description: "Biografie și locație complet configurate și protejate.",
    unlockHint: "Completează biografia și locația în Setările Contului.",
    iconName: "shield",
    colorClass: {
      bg: "bg-teal-500/10",
      border: "border-teal-500/30",
      text: "text-teal-950",
      glow: "bg-teal-500/20",
      iconColor: "text-teal-500",
    },
  },
];

export function computeUserBadges(profile: any, projectCount: number = 0): UserBadgeState[] {
  if (!profile) return ALL_BADGES.map((b) => ({ badge: b, isUnlocked: false }));

  const hasCallsign = Boolean(profile.callsign && profile.callsign.trim().length > 0);
  const hasGithub = Boolean(profile.github_url && profile.github_url.trim().length > 0);
  const hasWebsite = Boolean(profile.website_url && profile.website_url.trim().length > 0);
  const hasBio = Boolean(profile.bio && profile.bio.trim().length > 0);
  const hasLocation = Boolean(profile.location && profile.location.trim().length > 0);

  const isPioneer = true; // Primii membri Reznex primesc distincția de fondator

  return ALL_BADGES.map((badge) => {
    let unlocked = false;

    switch (badge.id) {
      case "pioneer":
        unlocked = isPioneer;
        break;
      case "radio_op":
        unlocked = hasCallsign;
        break;
      case "maker_pro":
        unlocked = projectCount >= 1;
        break;
      case "maker_elite":
        unlocked = projectCount >= 3;
        break;
      case "github_linked":
        unlocked = hasGithub;
        break;
      case "website_linked":
        unlocked = hasWebsite;
        break;
      case "security_first":
        unlocked = hasBio && hasLocation;
        break;
      default:
        unlocked = false;
    }

    return {
      badge,
      isUnlocked: unlocked,
    };
  });
}

