"use client";

/* React-PDF Image renders PDF graphics rather than HTML images. */
/* eslint-disable jsx-a11y/alt-text */

import React from "react";
import {
  Document,
  Page,
  Text,
  View,
  StyleSheet,
  Image,
  Link,
} from "@react-pdf/renderer";
import { translate } from "@/lib/i18n";
import type { Locale } from "@/context/LocaleContext";
import { exportedSkills, projectTechnologies, type PortfolioDraft, type PortfolioProject } from "@/lib/portfolio";
import { portfolioMessages, type PortfolioMessageKey } from "@/lib/portfolio-messages";

// Fontul Roboto este înregistrat în afara acestui fișier, ca PDF-urile generate să afișeze
// corect diacriticele românești fără un CDN extern la momentul descărcării.
/*
===============================================================================
REZNEX — SECURE TECHNICAL RECORD
===============================================================================

IDENTIFICATORI (neschimbați)
----------------------------
Documentul folosește DOAR acești doi identificatori:

1. UUID canonic          C5428089-5955-4048-BBA4-1FEF7953D8F7
2. Cod scurt aprobat     RZX-C542-D8F7

NU există: RZX-PORT-..., ID-uri aleatoare, hash-uri false sau hash-uri secundare.
UUID-ul este autoritar; codul RZX este derivat determinist din el.

NOTĂ DE SECURITATE
------------------
Elementele vizuale sunt măsuri de descurajare și indicatori de autenticitate.
Autenticitatea reală se stabilește doar prin backend-ul de la reznex.ro/verify,
care rezolvă UUID-ul canonic în baza de date Reznex. PDF-ul nu e sursa de adevăr.

ASSETS
------
public/logo-nobg.png · public/reznex stamp.png · public/petru sign.png
===============================================================================
*/

/* ============================================================================
   HELPERS (neschimbate)
============================================================================ */

const normalizeUUID = (id?: string) => {
  if (!id) {
    return "00000000-0000-0000-0000-000000000000";
  }

  return id.toUpperCase();
};

const createApprovedShortCode = (uuid: string) => {
  const compact = uuid.replace(/-/g, "").toUpperCase();

  return `RZX-${compact.slice(0, 4)}-${compact.slice(-4)}`;
};

const formatDate = (locale: Locale) =>
  new Date()
    .toLocaleDateString(locale === "en" ? "en-GB" : "ro-RO", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    })
    .toUpperCase();

/* Linie de microtext: arată ca o linie fină, dar conține codul documentului.
   Lungimea e aleasă să încapă pe un singur rând A4 fără trunchiere. */
const microUnit = (code: string) => `${code} · REZNEX · VERIFIED · `;
const microLine = (code: string) => microUnit(code).repeat(7);

/* ============================================================================
   STYLES
============================================================================ */

const INK = "#1D1D1F";
const GRAY = "#6E6E73";
const SOFT = "#86868B";
const HAIR = "#D2D2D7";
const SURFACE = "#F5F5F7";
const YELLOW = "#FACC15";

const styles = StyleSheet.create({
  /* PAGE */
  page: {
    paddingTop: 52,
    paddingBottom: 82,
    paddingHorizontal: 44,
    backgroundColor: "#FFFFFF",
    fontFamily: "Roboto",
    color: INK,
    position: "relative",
  },

  /* PERIMETER SECURITY FRAME */
  topBar: { position: "absolute", top: 0, left: 0, right: 0, height: 3, backgroundColor: INK },
  yellowTopBar: { position: "absolute", top: 3, left: 0, width: 64, height: 2, backgroundColor: YELLOW },
  leftRail: { position: "absolute", top: 27, bottom: 31, left: 18, width: 0.7, backgroundColor: "#E1E1E6" },
  rightRail: { position: "absolute", top: 27, bottom: 31, right: 18, width: 0.7, backgroundColor: "#E1E1E6" },

  /* CORNER MARKERS */
  cornerTL: { position: "absolute", top: 27, left: 18, width: 18, height: 18, borderTopWidth: 1, borderLeftWidth: 1, borderColor: INK },
  cornerTR: { position: "absolute", top: 27, right: 18, width: 18, height: 18, borderTopWidth: 1, borderRightWidth: 1, borderColor: INK },
  cornerBLOuter: { position: "absolute", bottom: 31, left: 18, width: 18, height: 18, borderBottomWidth: 1, borderLeftWidth: 1, borderColor: INK },
  cornerBROuter: { position: "absolute", bottom: 31, right: 18, width: 18, height: 18, borderBottomWidth: 1, borderRightWidth: 1, borderColor: INK },

  /* Detaliu de securitate stânga-jos: două pătrate mici, greu de imitat la fel */
  securityBiteInner: { position: "absolute", bottom: 40, left: 27, width: 14, height: 14, borderLeftWidth: 0.7, borderBottomWidth: 0.7, borderColor: YELLOW },
  securityBiteCut: { position: "absolute", bottom: 49, left: 36, width: 5, height: 5, borderWidth: 0.7, borderColor: INK },

  /* MICROTEXT */
  microLineTop: { position: "absolute", top: 14, left: 44, fontSize: 2.8, color: "#B4B4B9", letterSpacing: 0.45 },
  microLineBottom: { position: "absolute", bottom: 12, left: 44, fontSize: 2.8, color: "#B4B4B9", letterSpacing: 0.45 },
  microTopLeft: { position: "absolute", top: 20, left: 44, fontSize: 3.8, color: "#A1A1A6", letterSpacing: 0.75, textTransform: "uppercase" },
  microTopRight: { position: "absolute", top: 20, right: 44, fontSize: 3.7, color: "#A1A1A6", letterSpacing: 0.4 },
  microBottomLeft: { position: "absolute", bottom: 19, left: 44, fontSize: 3.7, color: "#A1A1A6", letterSpacing: 0.6, textTransform: "uppercase" },
  microBottomRight: { position: "absolute", bottom: 19, right: 44, fontSize: 3.7, color: "#A1A1A6", letterSpacing: 0.4 },

  /* WATERMARKS */
  largeWatermark: { position: "absolute", top: 275, left: 175, width: 255, height: 255, objectFit: "contain", opacity: 0.03 },
  secondaryWatermark: { position: "absolute", top: 625, right: 50, width: 105, height: 105, objectFit: "contain", opacity: 0.02 },

  /* Filigran țesut: rânduri diagonale cu codul și UUID-ul, la opacitate foarte mică */
  watermarkTextLayer: { position: "absolute", top: 330, left: 40, width: 520, opacity: 0.04, transform: "rotate(-24deg)", alignItems: "center" },
  watermarkText: { fontSize: 11, fontWeight: "bold", color: INK, letterSpacing: 3, textAlign: "center" },
  watermarkTextSmall: { marginTop: 7, marginBottom: 28, fontSize: 5, color: INK, letterSpacing: 1.9, textAlign: "center" },

  /* REGISTRATION / SECURITY MARK */
  registrationMark: { position: "absolute", top: 96, right: 21, width: 34, height: 34 },
  registrationHorizontal: { position: "absolute", top: 17, left: 0, width: 34, height: 0.7, backgroundColor: "#D6D6DB" },
  registrationVertical: { position: "absolute", left: 17, top: 0, width: 0.7, height: 34, backgroundColor: "#D6D6DB" },
  registrationCenter: { position: "absolute", top: 14, left: 14, width: 6, height: 6, borderWidth: 0.7, borderColor: YELLOW },
  securityDotA: { position: "absolute", top: 144, right: 24, width: 2, height: 2, backgroundColor: INK },
  securityDotB: { position: "absolute", top: 148, right: 28, width: 2, height: 2, backgroundColor: INK },
  securityDotC: { position: "absolute", top: 152, right: 24, width: 2, height: 2, backgroundColor: YELLOW },

  /* HEADER */
  header: { flexDirection: "row", justifyContent: "space-between", alignItems: "flex-start", paddingBottom: 18, marginBottom: 16 },
  headerLeft: { flex: 1, paddingRight: 20 },
  brandRow: { flexDirection: "row", alignItems: "center" },
  logo: { width: 44, height: 44, marginRight: 11, objectFit: "contain" },
  brandCopy: { flexDirection: "column" },
  brandEyebrow: { fontSize: 6.5, color: SOFT, fontWeight: "bold", marginBottom: 3 },
  brandName: { fontSize: 12, color: INK, fontWeight: "bold", letterSpacing: 0.4 },
  profileBlock: { marginTop: 22 },
  profileName: { fontSize: 34, color: INK, fontWeight: "bold", letterSpacing: -1.3 },
  profileRole: { marginTop: 6, fontSize: 10.5, color: GRAY },

  /* VERIFICATION PANEL */
  verificationPanel: { width: 150, padding: 13, backgroundColor: SURFACE, borderRadius: 12 },
  verificationLabel: { fontSize: 6.3, color: SOFT, fontWeight: "bold", marginBottom: 5 },
  shortCode: { fontSize: 12, color: INK, fontWeight: "bold", letterSpacing: 0.5 },
  verifiedRow: { flexDirection: "row", alignItems: "center", marginTop: 11 },
  verifiedSquare: { width: 6, height: 6, borderRadius: 3, backgroundColor: YELLOW, marginRight: 6 },
  verifiedText: { fontSize: 6.5, color: INK, fontWeight: "bold", letterSpacing: 0.5 },
  issuedText: { marginTop: 5, fontSize: 6, color: GRAY },

  /* METADATA GRID */
  metadataGrid: { width: "100%", flexDirection: "row", backgroundColor: SURFACE, borderRadius: 12, marginBottom: 24 },
  metadataA: { width: "24%", paddingVertical: 11, paddingHorizontal: 11, borderRightWidth: 0.7, borderRightColor: "#E1E1E6" },
  metadataB: { width: "21%", paddingVertical: 11, paddingHorizontal: 11, borderRightWidth: 0.7, borderRightColor: "#E1E1E6" },
  metadataC: { width: "33%", paddingVertical: 11, paddingHorizontal: 11, borderRightWidth: 0.7, borderRightColor: "#E1E1E6" },
  metadataD: { width: "22%", paddingVertical: 11, paddingHorizontal: 11 },
  metadataLabel: { fontSize: 6, color: SOFT, fontWeight: "bold", marginBottom: 4 },
  metadataValue: { fontSize: 7.6, color: INK, fontWeight: "bold" },
  metadataUUID: { fontSize: 5.15, color: INK, fontWeight: "bold", letterSpacing: 0.08, lineHeight: 1.25 },

  /* SECTIONS */
  sectionHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 7 },
  sectionLeft: { flexDirection: "row", alignItems: "baseline" },
  sectionNumber: { fontSize: 7.5, color: SOFT, fontWeight: "bold", marginRight: 8 },
  sectionTitle: { fontSize: 16, color: INK, fontWeight: "bold", letterSpacing: -0.45 },
  sectionMeta: { fontSize: 6.5, color: SOFT, fontWeight: "bold" },
  sectionRule: { height: 0.7, backgroundColor: HAIR, marginBottom: 11 },

  /* DOMAINS */
  domains: { flexDirection: "row", marginBottom: 24 },
  domain: { flex: 1, minHeight: 44, padding: 9, marginRight: 6, backgroundColor: SURFACE, borderRadius: 10 },
  domainLast: { flex: 1, minHeight: 44, padding: 9, backgroundColor: SURFACE, borderRadius: 10, borderBottomWidth: 2, borderBottomColor: YELLOW },
  domainNumber: { fontSize: 5.8, color: SOFT, fontWeight: "bold", marginBottom: 6 },
  domainName: { fontSize: 8, color: INK, fontWeight: "bold" },

  /* PROJECTS */
  projectRow: { flexDirection: "row", paddingVertical: 10, borderBottomWidth: 0.7, borderBottomColor: "#E1E1E6" },
  projectIndex: { width: 28, fontSize: 8.5, color: SOFT, fontWeight: "bold" },
  projectBody: { flex: 1, paddingRight: 8 },
  projectTitleRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "baseline" },
  projectTitle: { flex: 1, fontSize: 11, color: INK, fontWeight: "bold", letterSpacing: -0.2 },
  projectTag: { maxWidth: 140, marginLeft: 8, fontSize: 5.8, color: GRAY, fontWeight: "bold" },
  projectDescription: { marginTop: 4, fontSize: 8, color: GRAY, lineHeight: 1.45 },
  techRow: { flexDirection: "row", marginTop: 5, paddingTop: 5, borderTopWidth: 0.5, borderTopColor: "#E8E8EC" },
  techLabel: { fontSize: 5.6, color: SOFT, fontWeight: "bold", letterSpacing: 0.5, marginRight: 6 },
  techValue: { flex: 1, fontSize: 6.6, color: INK, fontWeight: "bold" },

  /* AUTHENTICITY BLOCK (conținutul, hash-ul și QR-ul rămân ca înainte) */
  authenticityBlock: { marginTop: 18, padding: 13, backgroundColor: SURFACE, borderRadius: 14, flexDirection: "row", alignItems: "center" },
  authenticityContent: { flex: 1, paddingRight: 12 },
  authenticityHeading: { flexDirection: "row", alignItems: "center", marginBottom: 4 },
  authenticityMarker: { width: 6, height: 6, borderRadius: 3, backgroundColor: YELLOW, marginRight: 6 },
  authenticityTitle: { fontSize: 9, color: INK, fontWeight: "bold" },
  authenticityDescription: { fontSize: 6.3, color: GRAY, lineHeight: 1.4 },
  verificationDataRow: { flexDirection: "row", marginTop: 8 },
  verificationData: { marginRight: 20 },
  verificationDataLabel: { fontSize: 5, color: SOFT, fontWeight: "bold", marginBottom: 2 },
  verificationDataValue: { fontSize: 6.3, color: INK, fontWeight: "bold" },
  fullUUID: { fontSize: 5.25, color: INK, fontWeight: "bold", letterSpacing: 0.08 },
  qrContainer: { alignItems: "center" },
  qrFrame: { width: 68, height: 68, padding: 5, backgroundColor: "#FFFFFF", borderWidth: 1, borderColor: INK, alignItems: "center", justifyContent: "center" },
  qr: { width: 56, height: 56, objectFit: "contain" },
  qrCaption: { marginTop: 3, fontSize: 4.3, color: GRAY, fontWeight: "bold", letterSpacing: 0.5, textTransform: "uppercase" },

  /* AUTHORIZATION / SIGNATURE / STAMP */
  authorizationSection: { marginTop: 14, flexDirection: "row", alignItems: "flex-end", justifyContent: "space-between" },
  authorizationCopy: { flex: 1 },
  authorizationLabel: { fontSize: 5.8, color: SOFT, fontWeight: "bold", marginBottom: 3 },
  authorizationName: { fontSize: 7.8, color: INK, fontWeight: "bold" },
  authorizationRole: { marginTop: 2, fontSize: 6, color: GRAY },
  signatureArea: { width: 230, height: 58, position: "relative", justifyContent: "flex-end" },
  signature: { position: "absolute", right: 94, bottom: 2, width: 108, height: 36, objectFit: "contain" },
  /* Ștampilă ușor rotită și independentă de semnătură, pentru aspect natural */
  stamp: { position: "absolute", right: 5, bottom: 0, width: 82, height: 82, objectFit: "contain", opacity: 0.84, transform: "rotate(-11deg)" },

  /* DISCLAIMER */
  disclaimerBlock: { marginTop: 12, paddingTop: 9, borderTopWidth: 0.7, borderTopColor: HAIR },
  disclaimerTitle: { fontFamily: "Roboto", fontSize: 6.2, fontWeight: "bold", color: INK, textTransform: "uppercase", letterSpacing: 0.6, marginBottom: 4 },
  disclaimerText: { fontSize: 5.5, color: GRAY, lineHeight: 1.35, textAlign: "justify" },

  /* FOOTER */
  footer: { position: "absolute", bottom: 36, left: 44, right: 44, paddingTop: 6, borderTopWidth: 0.6, borderTopColor: HAIR, flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  footerLeft: { flexDirection: "row", alignItems: "center" },
  footerBrand: { fontSize: 6, color: INK, fontWeight: "bold", letterSpacing: 0.4 },
  footerDivider: { width: 3, height: 3, borderRadius: 1.5, backgroundColor: YELLOW, marginHorizontal: 7 },
  footerText: { fontSize: 5.4, color: SOFT },
  footerCode: { fontSize: 5.2, color: GRAY, fontWeight: "bold", letterSpacing: 0.3 },

  /* EXTREMELY SUBTLE SECURITY TEXT */
  hiddenSecurityLayer: { position: "absolute", top: 510, left: 56, width: 470, opacity: 0.02, transform: "rotate(-90deg)" },
  hiddenSecurityText: { fontSize: 4.8, color: INK, letterSpacing: 1, textAlign: "center" },
});

/* ============================================================================
   TYPES (neschimbate)
============================================================================ */

export type Project = PortfolioProject;

export interface UserProfile {
  id: string;
  full_name?: string;
  username?: string;
  role?: string;
}

interface PortfolioPDFProps {
  user: UserProfile;
  projects: Project[];
  draft?: PortfolioDraft;
  qrCodeUrl?: string;

  /*
   * Păstrat pentru compatibilitate cu apelanții existenți.
   * Intenționat nu îl folosim pentru un alt hash: singurii identificatori
   * afișați sunt UUID-ul complet și codul scurt RZX.
   */
  securityHash?: string;
  locale: Locale;
  assetBaseUrl: string;
  assets?: {
    logo: string;
    signature: string;
    stamp: string;
  };
}

/* ============================================================================
   COMPONENT
============================================================================ */

export default function PortfolioPDF({
  user,
  projects = [],
  qrCodeUrl,
  locale,
  assetBaseUrl,
  assets,
  draft,
}: PortfolioPDFProps) {
  // React-PDF randează prin propriul reconciler, în afara provider-elor aplicației.
  // Traducerile se rezolvă din locale-ul explicit, nu printr-un hook.
  const t = (key: string, fallback: string) => translate(locale, key, fallback);
  const p = (key: PortfolioMessageKey) => t(`portfolioStudio.${key}`, portfolioMessages[key][0]);
  const displayName = user?.full_name || user?.username || p("member");

  const displayRole = draft?.headline || user?.role || p("technicalProfile");
  const logoAsset = assets?.logo || `${assetBaseUrl}/logo-nobg.png`;
  const signatureAsset = assets?.signature || `${assetBaseUrl}/petru%20sign.png`;
  const stampAsset = assets?.stamp || `${assetBaseUrl}/reznex%20stamp.png`;

  /* IDENTITATE CANONICĂ */
  const fullUUID = normalizeUUID(user?.id);

  /* SINGURUL COD SCURT APROBAT */
  const shortCode = createApprovedShortCode(fullUUID);

  const issueDate = formatDate(locale);
  const skills = draft ? exportedSkills(draft) : [];

  /* Domenii tehnice din proiectele existente */
  const technologies = projects.flatMap(projectTechnologies);

  const uniqueTechnologies = Array.from(new Set(technologies));

  const domains =
    uniqueTechnologies.length > 0
      ? uniqueTechnologies.slice(0, 5)
      : [];

  return (
    <Document
      title={`${displayName} - Reznex`}
      author="Reznex"
      subject={p("documentTitle")}
      creator="Reznex"
      producer="Reznex"
    >
      <Page size="A4" style={styles.page}>
        {/* CADRU DE SECURITATE FIX (se repetă pe fiecare pagină) */}
        <View fixed style={styles.topBar} />
        <View fixed style={styles.yellowTopBar} />
        <View fixed style={styles.leftRail} />
        <View fixed style={styles.rightRail} />

        <View fixed style={styles.cornerTL} />
        <View fixed style={styles.cornerTR} />
        <View fixed style={styles.cornerBLOuter} />
        <View fixed style={styles.cornerBROuter} />

        <View fixed style={styles.securityBiteInner} />
        <View fixed style={styles.securityBiteCut} />

        {/* MICROTEXT */}
        <Text fixed style={styles.microLineTop}>
          {microLine(shortCode)}
        </Text>

        <Text fixed style={styles.microLineBottom}>
          {microLine(shortCode)}
        </Text>

        <Text fixed style={styles.microTopLeft}>
          {`REZNEX // IDENTITY RECORD // ${shortCode}`}
        </Text>

        <Text fixed style={styles.microTopRight}>
          {fullUUID}
        </Text>

        <Text fixed style={styles.microBottomLeft}>
          {`AUTHENTICITY // ${shortCode} // ${fullUUID}`}
        </Text>

        <Text fixed style={styles.microBottomRight}>
          {`REZNEX // ${shortCode} // IDENTITY`}
        </Text>

        {/* FILIGRANE */}
        <Image fixed src={logoAsset} style={styles.largeWatermark} />

        <Image fixed src={logoAsset} style={styles.secondaryWatermark} />

        <View fixed style={styles.watermarkTextLayer}>
          <Text style={styles.watermarkText}>REZNEX · {shortCode} · VERIFIED</Text>

          <Text style={styles.watermarkTextSmall}>{fullUUID} · REZNEX · AUTHENTICITY</Text>

          <Text style={styles.watermarkText}>REZNEX · {shortCode} · VERIFIED</Text>

          <Text style={styles.watermarkTextSmall}>{fullUUID} · REZNEX · AUTHENTICITY</Text>

          <Text style={styles.watermarkText}>REZNEX · {shortCode} · VERIFIED</Text>
        </View>

        {/* MARCAJ DE ÎNREGISTRARE */}
        <View fixed style={styles.registrationMark}>
          <View style={styles.registrationHorizontal} />
          <View style={styles.registrationVertical} />
          <View style={styles.registrationCenter} />
        </View>

        <View fixed style={styles.securityDotA} />
        <View fixed style={styles.securityDotB} />
        <View fixed style={styles.securityDotC} />

        {/* ANTET */}
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <View style={styles.brandRow}>
              <Image src={logoAsset} style={styles.logo} />

              <View style={styles.brandCopy}>
                <Text style={styles.brandEyebrow}>Engineering Network</Text>

                <Text style={styles.brandName}>REZNEX</Text>
              </View>
            </View>

            <View style={styles.profileBlock}>
              <Text style={styles.profileName}>{displayName}</Text>

              <Text style={styles.profileRole}>{displayRole}</Text>
            </View>
          </View>

          {/* Panou de verificare: fără "PORT", fără ID generat */}
          <View style={styles.verificationPanel}>
            <Text style={styles.verificationLabel}>{p("verification")}</Text>

            <Text style={styles.shortCode}>{shortCode}</Text>

            <View style={styles.verifiedRow}>
              <View style={styles.verifiedSquare} />

              <Text style={styles.verifiedText}>REZNEX ID</Text>
            </View>

            <Text style={styles.issuedText}>{p("issued")} {issueDate}</Text>
          </View>
        </View>

        {/* METADATE */}
        <View style={styles.metadataGrid}>
          <View style={styles.metadataA}>
            <Text style={styles.metadataLabel}>{p("documentTitle")}</Text>

            <Text style={styles.metadataValue}>{projects.length} {p("projectCount")}</Text>
          </View>

          <View style={styles.metadataB}>
            <Text style={styles.metadataLabel}>{p("skills")}</Text>

            <Text style={styles.metadataValue}>{skills.length}</Text>
          </View>

          <View style={styles.metadataC}>
            <Text style={styles.metadataLabel}>{p("identity")}</Text>

            <Text style={styles.metadataUUID} wrap={false}>
              {fullUUID}
            </Text>
          </View>

          <View style={styles.metadataD}>
            <Text style={styles.metadataLabel}>{p("code")}</Text>

            <Text style={styles.metadataValue}>{shortCode}</Text>
          </View>
        </View>

        {draft?.summary && <Text style={[styles.projectDescription, { fontSize: 10, lineHeight: 1.6, marginBottom: 12 }]}>{draft.summary}</Text>}
        {draft?.contact && <Text style={[styles.projectDescription, { color: INK, marginBottom: 18 }]}>{draft.contact}</Text>}
        {skills.length > 0 && <View style={{ marginBottom: 22 }}>
          <View style={styles.sectionHeader} minPresenceAhead={80}>
            <Text style={styles.sectionTitle}>{p("skills")}</Text>
          </View>
          <Text style={[styles.projectDescription, { marginBottom: 10 }]}>{p("authorConfirmed")}</Text>
          <View style={styles.sectionRule} />
          {skills.map(skill => <View key={skill.id} style={{ marginBottom: 10, padding: 10, backgroundColor: SURFACE, borderLeftWidth: 2, borderLeftColor: YELLOW }}>
            <Text minPresenceAhead={25} style={{ fontSize: 10, fontWeight: "bold", lineHeight: 1.4 }}>{skill.text}</Text>
            <Text style={[styles.projectDescription, { fontSize: 7 }]}>{p("projectReference")}: {skill.projectIds.map(id => { const index = projects.findIndex(project => project.id === id); return index >= 0 ? `[${String(index + 1).padStart(2, "0")}] ${projects[index].title}` : ""; }).filter(Boolean).join(" · ")}</Text>
          </View>)}
        </View>}

        {/* SECȚIUNEA 01 */}
        {(draft?.showStack ?? true) && domains.length > 0 && <View>
        <View style={styles.sectionHeader}>
          <View style={styles.sectionLeft}>
            <Text style={styles.sectionNumber}>01</Text>

            <Text style={styles.sectionTitle}>{p("technologies")}</Text>
          </View>

          <Text style={styles.sectionMeta}>REZNEX</Text>
        </View>

        <View style={styles.sectionRule} />

        <View style={styles.domains}>
          {domains.map((domain, index) => {
            const isLast = index === domains.length - 1;

            return (
              <View key={`${domain}-${index}`} style={isLast ? styles.domainLast : styles.domain}>
                <Text style={styles.domainNumber}>{String(index + 1).padStart(2, "0")}</Text>

                <Text style={styles.domainName}>{domain}</Text>
              </View>
            );
          })}
        </View>

        </View>}

        {/* SECȚIUNEA 02 */}
        <View style={styles.sectionHeader} minPresenceAhead={80}>
          <View style={styles.sectionLeft}>
            <Text style={styles.sectionNumber}>02</Text>

            <Text style={styles.sectionTitle}>{p("selectedWork")}</Text>
          </View>

          <Text style={styles.sectionMeta}>{String(projects.length).padStart(2, "0")}</Text>
        </View>

        <View style={styles.sectionRule} />

        {projects.length > 0 ? (
          projects.map((project, index) => {
            const technologies = projectTechnologies(project);
            const note = draft?.notes[project.id];

            return (
              <View key={project.id} style={styles.projectRow}>
                <Text style={styles.projectIndex}>{String(index + 1).padStart(2, "0")}</Text>

                <View style={styles.projectBody}>
                  <View style={styles.projectTitleRow} minPresenceAhead={50}>
                    <Text style={styles.projectTitle}>{project.title || p("untitled")}</Text>

                    {(project.category || project.difficulty) && (
                      <Text style={styles.projectTag}>
                        {[project.category, project.difficulty].filter(Boolean).join(" · ")}
                      </Text>
                    )}
                  </View>

                  {(draft?.showDescriptions ?? true) && <Text style={styles.projectDescription}>
                    {project.description || p("noDescription")}
                  </Text>}
                  {note?.contribution && <View style={{ marginTop: 8 }}><Text minPresenceAhead={25} style={{ fontSize: 7, fontWeight: "bold" }}>{p("contribution")}</Text><Text style={styles.projectDescription}>{note.contribution}</Text></View>}
                  {note?.outcome && <View style={{ marginTop: 8 }}><Text minPresenceAhead={25} style={{ fontSize: 7, fontWeight: "bold" }}>{p("outcome")}</Text><Text style={styles.projectDescription}>{note.outcome}</Text></View>}

                  {(draft?.showStack ?? true) && technologies.length > 0 && (
                    <View style={styles.techRow}>
                      <Text style={styles.techLabel}>{p("technologies")}</Text>
                      <Text style={styles.techValue}>{technologies.join(" · ")}</Text>
                    </View>
                  )}
                  {(draft?.showLinks ?? true) && project.slug && <Link src={`https://reznex.ro/projects/${encodeURIComponent(project.slug)}`} style={{ marginTop: 8, fontSize: 7, color: INK }}>{p("source")} ↗</Link>}
                </View>
              </View>
            );
          })
        ) : (
          <View style={styles.projectRow} wrap={false}>
            <Text style={styles.projectIndex}>00</Text>

            <View style={{ flex: 1, flexDirection: "column" }}>
              <Text style={{ fontSize: 11, color: INK, fontWeight: "bold", marginBottom: 3 }}>
                {p("empty")}
              </Text>

              <Text style={{ fontSize: 8, color: GRAY, lineHeight: 1.45 }}>
                {p("noSelection")}
              </Text>
            </View>
          </View>
        )}

        {/* AUTENTICITATE (logică, hash și QR neschimbate) */}
        <View style={styles.authenticityBlock} wrap={false}>
          <View style={styles.authenticityContent}>
            <View style={styles.authenticityHeading}>
              <View style={styles.authenticityMarker} />

              <Text style={styles.authenticityTitle}>
                {t("portfolio.authenticityVerification", "Verificarea autenticității")}
              </Text>
            </View>

            <Text style={styles.authenticityDescription}>{p("securityNote")}</Text>

            <View style={styles.verificationDataRow}>
              <View style={styles.verificationData}>
                <Text style={styles.verificationDataLabel}>{t("portfolio.verificationCode", "Cod de verificare")}</Text>

                <Text style={styles.verificationDataValue}>{shortCode}</Text>
              </View>

              <View style={styles.verificationData}>
                <Text style={styles.verificationDataLabel}>{t("portfolio.canonicalIdentity", "Identitate canonică")}</Text>

                <Text style={styles.fullUUID}>{fullUUID}</Text>
              </View>
            </View>

            <View style={styles.verificationDataRow}>
              <View style={styles.verificationData}>
                <Text style={styles.verificationDataLabel}>{t("portfolio.verification", "Verificare")}</Text>

                <Text style={styles.verificationDataValue}>reznex.ro/verify</Text>
              </View>
            </View>
          </View>

          {qrCodeUrl && (
            <View style={styles.qrContainer}>
              <View style={styles.qrFrame}>
                <Image src={qrCodeUrl} style={styles.qr} />
              </View>

              <Text style={styles.qrCaption}>{t("portfolio.scanToVerify", "Scanează pentru verificare")}</Text>
            </View>
          )}
        </View>

        {/* AUTORIZARE / SEMNĂTURĂ / ȘTAMPILĂ */}
        <View style={styles.authorizationSection} wrap={false}>
          <View style={styles.authorizationCopy}>
            <Text style={styles.authorizationLabel}>{t("portfolio.authorizedBy", "Autorizat de")}</Text>

            <Text style={styles.authorizationName}>PETRU HÂRJABĂ · FOUNDER, REZNEX</Text>

            <Text style={styles.authorizationRole}>
              {t("portfolio.authorizationRole", "Autorizare specifică documentului · Reznex")}
            </Text>
          </View>

          <View style={styles.signatureArea}>
            <Image src={signatureAsset} style={styles.signature} />

            <Image src={stampAsset} style={styles.stamp} />
          </View>
        </View>

        {/* NOTIFICARE LEGALĂ */}
        <View style={styles.disclaimerBlock} wrap={false}>
          <Text style={styles.disclaimerTitle}>
            {t("portfolio.documentNotice", "NOTIFICARE DOCUMENT · DECLINARE LEGALĂ ȘI NOTIFICARE STATUTARĂ")}
          </Text>

          <Text style={styles.disclaimerText}>
            {t(
              "portfolio.legalNature",
              "1. NATURA JURIDICĂ A DOCUMENTULUI: Prezentul document este un dosar tehnic de prezentare emis exclusiv în cadrul rețelei Reznex. Prezentul PDF nu constituie un certificat oficial emis de o autoritate publică, un act administrativ sau o certificare de competență profesională reglementată. În sensul Regulamentului (UE) nr. 910/2014 (eIDAS) și al Legii nr. 214/2024, reprezentarea grafică a semnăturii nu constituie o semnătură electronică calificată sau avansată. Autenticitatea datelor este garantată exclusiv prin identificatorul canonic transmis și validat prin serviciul oficial de verificare reznex.ro/verify. În caz de neconcordanță între acest fișier și registrul digital, datele din serviciul online Reznex prevalează."
            )}
          </Text>

          <Text style={[styles.disclaimerText, { marginTop: 3 }]}>
            {t(
              "portfolio.intellectualProperty",
              "2. PROPRIETATE INTELECTUALĂ ȘI MĂRCI: Denumirea Reznex, identitatea vizuală, marcajele de securitate și structura tehnică a prezentului dosar sunt protejate de Legea nr. 8/1996 privind dreptul de autor și drepturile conexe, precum și de Legea nr. 84/1998 privind mărcile și indicațiile geografice. Reproducerea, extragerea, modificarea, decuparea sau aplicarea neautorizată a elementelor grafice pe alte înscrisuri pentru a crea o aparență falsă de afiliere sau autorizare este strict interzisă și atrage răspunderea civilă și penală."
            )}
          </Text>

          <Text style={[styles.disclaimerText, { marginTop: 3 }]}>
            {t(
              "portfolio.signatureProtection",
              "3. PROTECȚIA SEMNĂTURII ȘI INTERDICȚIA DE REUTILIZARE: Reprezentarea grafică a semnăturii (Petru Hârjabă) este incorporată exclusiv pentru contextul și scopul prezentului document. Extragerea, copierea, vectorizarea sau reutilizarea acestei imagini grafice pe contracte, oferte, certificate, comunicări comerciale sau orice alte înscrisuri este fără valoare juridică, neautorizată și nulă de drept. Utilizarea neautorizată a imaginii semnăturii sau a elementelor de identificare ale emitentului constituie fals în înscrisuri sub semnătură privată (Art. 322 Cod Penal) sau uz de fals (Art. 323 Cod Penal) și va fi sancționată conform legii."
            )}
          </Text>

          <Text style={[styles.disclaimerText, { marginTop: 3 }]}>
            {t(
              "portfolio.dataProtection",
              "4. PROTECȚIA DATELOR ȘI DREPTURI REZERVATE: Prelucrarea datelor tehnice și a identificatorilor din acest document respectă Regulamentul (UE) 2016/679 (GDPR). Prezentul aviz nu limitează remediile juridice disponibile titularului drepturilor în baza legislației privind concurența neloială (Legea nr. 11/1991), protecția identității și remediile de drept comun potrivit Codului Civil Român."
            )}
          </Text>
        </View>

        {/* STRAT DE SECURITATE ASCUNS */}
        <View fixed style={styles.hiddenSecurityLayer}>
          <Text style={styles.hiddenSecurityText}>
            {shortCode} · {fullUUID} · REZNEX · VERIFIED · {shortCode} · {fullUUID}
          </Text>
        </View>

        {/* SUBSOL */}
        <View fixed style={styles.footer}>
          <View style={styles.footerLeft}>
            <Text style={styles.footerBrand}>REZNEX</Text>

            <View style={styles.footerDivider} />

            <Text style={styles.footerText}>HARDWARE & ENGINEERING NETWORK</Text>
          </View>

          <Text style={styles.footerCode} render={({ pageNumber, totalPages }) => `${shortCode} · ${pageNumber} / ${totalPages}`} />
        </View>
      </Page>
    </Document>
  );
}
