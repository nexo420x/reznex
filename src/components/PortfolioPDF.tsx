"use client";

import React from "react";
import {
  Document,
  Page,
  Text,
  View,
  StyleSheet,
  Image,
  Font,
} from "@react-pdf/renderer";
import { translate } from "@/lib/i18n";
import type { Locale } from "@/context/LocaleContext";

// Bundle Roboto so generated PDFs render Romanian comma-below characters
// consistently and do not depend on a third-party font CDN at download time.
Font.register({
  family: "Roboto",
  fonts: [
    { src: "/portfolio-roboto-regular.ttf", fontWeight: "normal" },
    { src: "/portfolio-roboto-bold.ttf", fontWeight: "bold" },
  ],
});

/*
===============================================================================
REZNEX — SECURE TECHNICAL RECORD
===============================================================================

SECURITY IDENTIFIERS
--------------------

The document uses ONLY these two identifiers:

1. Canonical UUID

   C5428089-5955-4048-BBA4-1FEF7953D8F7

2. Approved short verification code

   RZX-C542-D8F7

NO:
- RZX-PORT-...
- random document IDs
- fake hashes
- secondary generated verification hashes

The UUID is authoritative.
The short RZX code is deterministically derived from it.

IMPORTANT SECURITY NOTE
-----------------------

Visual security elements are deterrents and authenticity indicators.

For actual document authenticity, the backend at:

    reznex.ro/verify

must resolve the canonical UUID against the authoritative Reznex
database and confirm the current status of the record.

The PDF itself must not be treated as the source of truth.

ASSETS
------

public/logo-nobg.png
public/reznex stamp.png
public/petru sign.png

===============================================================================
*/

/* ============================================================================
   HELPERS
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

const formatDate = () =>
  new Date()
    .toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    })
    .toUpperCase();

/* ============================================================================
   STYLES
============================================================================ */

const styles = StyleSheet.create({
  /* ==========================================================================
     PAGE
  ========================================================================== */

  page: {
    paddingTop: 39,
    paddingBottom: 78,
    paddingHorizontal: 40,
    backgroundColor: "#F7F7F5",
    fontFamily: "Roboto",
    color: "#09090B",
    position: "relative",
  },

  /* ==========================================================================
     PERIMETER SECURITY FRAME
  ========================================================================== */

  topBar: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: 3,
    backgroundColor: "#09090B",
  },

  limeTopBar: {
    position: "absolute",
    top: 3,
    left: 0,
    width: 64,
    height: 2,
    backgroundColor: "#C8F044",
  },

  leftRail: {
    position: "absolute",
    top: 27,
    bottom: 31,
    left: 18,
    width: 0.7,
    backgroundColor: "#CECEC9",
  },

  rightRail: {
    position: "absolute",
    top: 27,
    bottom: 31,
    right: 18,
    width: 0.7,
    backgroundColor: "#CECEC9",
  },

  /* ==========================================================================
     CORNER MARKERS
  ========================================================================== */

  cornerTL: {
    position: "absolute",
    top: 27,
    left: 18,
    width: 20,
    height: 20,
    borderTopWidth: 1,
    borderLeftWidth: 1,
    borderColor: "#09090B",
  },

  cornerTR: {
    position: "absolute",
    top: 27,
    right: 18,
    width: 20,
    height: 20,
    borderTopWidth: 1,
    borderRightWidth: 1,
    borderColor: "#09090B",
  },

  cornerBLOuter: {
    position: "absolute",
    bottom: 31,
    left: 18,
    width: 23,
    height: 23,
    borderBottomWidth: 1,
    borderLeftWidth: 1,
    borderColor: "#09090B",
  },

  cornerBROuter: {
    position: "absolute",
    bottom: 31,
    right: 18,
    width: 20,
    height: 20,
    borderBottomWidth: 1,
    borderRightWidth: 1,
    borderColor: "#09090B",
  },

  /*
   * Special bottom-left security bite.
   *
   * It intentionally enters the document area instead of simply
   * sitting on the page edge.
   */
  securityBiteHorizontal: {
    position: "absolute",
    bottom: 31,
    left: 18,
    width: 58,
    height: 1,
    backgroundColor: "#09090B",
  },

  securityBiteVertical: {
    position: "absolute",
    bottom: 31,
    left: 18,
    width: 1,
    height: 58,
    backgroundColor: "#09090B",
  },

  securityBiteInner: {
    position: "absolute",
    bottom: 42,
    left: 29,
    width: 25,
    height: 25,
    borderLeftWidth: 0.7,
    borderBottomWidth: 0.7,
    borderColor: "#C8F044",
  },

  securityBiteCut: {
    position: "absolute",
    bottom: 54,
    left: 42,
    width: 7,
    height: 7,
    borderWidth: 0.7,
    borderColor: "#09090B",
  },

  /* ==========================================================================
     TOP / BOTTOM MICROTEXT
  ========================================================================== */

  microTopLeft: {
    position: "absolute",
    top: 16,
    left: 40,
    fontSize: 3.8,
    color: "#A3A3A0",
    letterSpacing: 0.75,
    textTransform: "uppercase",
  },

  microTopRight: {
    position: "absolute",
    top: 16,
    right: 40,
    fontSize: 3.7,
    color: "#A3A3A0",
    letterSpacing: 0.4,
  },

  microBottomLeft: {
    position: "absolute",
    bottom: 19,
    left: 40,
    fontSize: 3.7,
    color: "#A3A3A0",
    letterSpacing: 0.6,
    textTransform: "uppercase",
  },

  microBottomRight: {
    position: "absolute",
    bottom: 19,
    right: 40,
    fontSize: 3.7,
    color: "#A3A3A0",
    letterSpacing: 0.4,
  },

  /* ==========================================================================
     BACKGROUND WATERMARKS
  ========================================================================== */

  largeWatermark: {
    position: "absolute",
    top: 275,
    left: 175,
    width: 255,
    height: 255,
    objectFit: "contain",
    opacity: 0.024,
  },

  secondaryWatermark: {
    position: "absolute",
    top: 625,
    right: 50,
    width: 105,
    height: 105,
    objectFit: "contain",
    opacity: 0.017,
  },

  /*
   * Repeated watermark layer.
   * Extremely low opacity intentionally.
   */
  watermarkTextLayer: {
    position: "absolute",
    top: 410,
    left: 70,
    width: 460,
    opacity: 0.017,
    transform: "rotate(-24deg)",
    alignItems: "center",
  },

  watermarkText: {
    fontSize: 12,
    fontWeight: "bold",
    color: "#09090B",
    letterSpacing: 3.2,
    textAlign: "center",
  },

  watermarkTextSmall: {
    marginTop: 8,
    fontSize: 5,
    color: "#09090B",
    letterSpacing: 1.9,
    textAlign: "center",
  },

  /* ==========================================================================
     REGISTRATION / SECURITY MARK
  ========================================================================== */

  registrationMark: {
    position: "absolute",
    top: 101,
    right: 21,
    width: 34,
    height: 34,
  },

  registrationHorizontal: {
    position: "absolute",
    top: 17,
    left: 0,
    width: 34,
    height: 0.7,
    backgroundColor: "#C8C8C4",
  },

  registrationVertical: {
    position: "absolute",
    left: 17,
    top: 0,
    width: 0.7,
    height: 34,
    backgroundColor: "#C8C8C4",
  },

  registrationCenter: {
    position: "absolute",
    top: 14,
    left: 14,
    width: 6,
    height: 6,
    borderWidth: 0.7,
    borderColor: "#C8F044",
  },

  securityDotA: {
    position: "absolute",
    top: 149,
    right: 24,
    width: 2,
    height: 2,
    backgroundColor: "#09090B",
  },

  securityDotB: {
    position: "absolute",
    top: 153,
    right: 28,
    width: 2,
    height: 2,
    backgroundColor: "#09090B",
  },

  securityDotC: {
    position: "absolute",
    top: 157,
    right: 24,
    width: 2,
    height: 2,
    backgroundColor: "#C8F044",
  },

  /* ==========================================================================
     HEADER
  ========================================================================== */

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    paddingBottom: 16,
    marginBottom: 15,
    borderBottomWidth: 1.2,
    borderBottomColor: "#09090B",
  },

  headerLeft: {
    flex: 1,
    paddingRight: 20,
  },

  brandRow: {
    flexDirection: "row",
    alignItems: "center",
  },

  logo: {
    width: 54,
    height: 54,
    marginRight: 13,
    objectFit: "contain",
  },

  brandCopy: {
    flexDirection: "column",
  },

  brandEyebrow: {
    fontSize: 5.8,
    color: "#737373",
    fontWeight: "bold",
    letterSpacing: 1.5,
    textTransform: "uppercase",
    marginBottom: 4,
  },

  brandName: {
    fontSize: 11.2,
    color: "#09090B",
    fontWeight: "bold",
    letterSpacing: 1.8,
  },

  profileBlock: {
    marginTop: 17,
  },

  profileName: {
    fontSize: 25,
    color: "#09090B",
    fontWeight: "bold",
    letterSpacing: -0.9,
  },

  profileRole: {
    marginTop: 4,
    fontSize: 8.2,
    color: "#404040",
  },

  /* ==========================================================================
     VERIFICATION PANEL
  ========================================================================== */

  verificationPanel: {
    width: 134,
    paddingLeft: 13,
    borderLeftWidth: 1,
    borderLeftColor: "#D0D0CC",
  },

  verificationLabel: {
    fontSize: 5.5,
    color: "#737373",
    fontWeight: "bold",
    letterSpacing: 1.25,
    textTransform: "uppercase",
    marginBottom: 4,
  },

  shortCode: {
    fontSize: 8.1,
    color: "#09090B",
    fontWeight: "bold",
    letterSpacing: 0.65,
  },

  verifiedRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 12,
  },

  verifiedSquare: {
    width: 5,
    height: 5,
    backgroundColor: "#C8F044",
    marginRight: 5,
  },

  verifiedText: {
    fontSize: 5.7,
    color: "#09090B",
    fontWeight: "bold",
    letterSpacing: 0.7,
  },

  issuedText: {
    marginTop: 5,
    fontSize: 5.6,
    color: "#737373",
  },

  /* ==========================================================================
     METADATA GRID
  ========================================================================== */

  metadataGrid: {
    width: "100%",
    flexDirection: "row",
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: "#D0D0CC",
    marginBottom: 18,
  },

  metadataA: {
    width: "24%",
    paddingVertical: 9,
    paddingRight: 9,
    borderRightWidth: 1,
    borderRightColor: "#D0D0CC",
  },

  metadataB: {
    width: "21%",
    paddingVertical: 9,
    paddingHorizontal: 9,
    borderRightWidth: 1,
    borderRightColor: "#D0D0CC",
  },

  metadataC: {
    width: "33%",
    paddingVertical: 9,
    paddingHorizontal: 9,
    borderRightWidth: 1,
    borderRightColor: "#D0D0CC",
  },

  metadataD: {
    width: "22%",
    paddingVertical: 9,
    paddingLeft: 9,
  },

  metadataLabel: {
    fontSize: 5.3,
    color: "#737373",
    fontWeight: "bold",
    letterSpacing: 0.75,
    textTransform: "uppercase",
    marginBottom: 4,
  },

  metadataValue: {
    fontSize: 6.9,
    color: "#171717",
    fontWeight: "bold",
  },

  metadataUUID: {
    fontSize: 5.15,
    color: "#171717",
    fontWeight: "bold",
    letterSpacing: 0.08,
    lineHeight: 1.25,
  },

  /* ==========================================================================
     SECTIONS
  ========================================================================== */

  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-end",
    marginBottom: 7,
  },

  sectionLeft: {
    flexDirection: "row",
    alignItems: "baseline",
  },

  sectionNumber: {
    fontSize: 5.8,
    color: "#8A8A87",
    fontWeight: "bold",
    letterSpacing: 0.8,
    marginRight: 7,
  },

  sectionTitle: {
    fontSize: 9.5,
    color: "#09090B",
    fontWeight: "bold",
    letterSpacing: 0.55,
    textTransform: "uppercase",
  },

  sectionMeta: {
    fontSize: 5.4,
    color: "#858581",
    fontWeight: "bold",
    letterSpacing: 0.7,
    textTransform: "uppercase",
  },

  sectionRule: {
    height: 1,
    backgroundColor: "#09090B",
    marginBottom: 9,
  },

  /* ==========================================================================
     DOMAINS
  ========================================================================== */

  domains: {
    flexDirection: "row",
    marginBottom: 17,
  },

  domain: {
    flex: 1,
    minHeight: 39,
    padding: 7,
    backgroundColor: "#FFFFFF",
    borderTopWidth: 2,
    borderTopColor: "#09090B",
    borderRightWidth: 0.7,
    borderRightColor: "#D8D8D4",
  },

  domainLast: {
    flex: 1,
    minHeight: 39,
    padding: 7,
    backgroundColor: "#FFFFFF",
    borderTopWidth: 2,
    borderTopColor: "#C8F044",
  },

  domainNumber: {
    fontSize: 5.1,
    color: "#A0A09D",
    fontWeight: "bold",
    letterSpacing: 0.8,
    marginBottom: 4,
  },

  domainName: {
    fontSize: 6.5,
    color: "#171717",
    fontWeight: "bold",
    textTransform: "uppercase",
  },

  /* ==========================================================================
     PROJECTS
  ========================================================================== */

  projectRow: {
    flexDirection: "row",
    paddingVertical: 9,
    borderBottomWidth: 0.7,
    borderBottomColor: "#D4D4D0",
  },

  projectIndex: {
    width: 30,
    fontSize: 8,
    color: "#A0A09D",
    fontWeight: "bold",
  },

  projectBody: {
    flex: 1,
    paddingRight: 8,
  },

  projectTitleRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "baseline",
  },

  projectTitle: {
    flex: 1,
    fontSize: 8.4,
    color: "#09090B",
    fontWeight: "bold",
  },

  projectTag: {
    maxWidth: 135,
    marginLeft: 8,
    fontSize: 5.1,
    color: "#555555",
    fontWeight: "bold",
    letterSpacing: 0.45,
    textTransform: "uppercase",
  },

  projectDescription: {
    marginTop: 3,
    fontSize: 6.5,
    color: "#444444",
    lineHeight: 1.35,
  },

  techRow: {
    flexDirection: "row",
    marginTop: 4,
    paddingTop: 4,
    borderTopWidth: 0.5,
    borderTopColor: "#E1E1DD",
  },

  techLabel: {
    fontSize: 5.1,
    color: "#7A7A77",
    fontWeight: "bold",
    letterSpacing: 0.6,
    marginRight: 5,
  },

  techValue: {
    flex: 1,
    fontSize: 5.6,
    color: "#171717",
    fontWeight: "bold",
  },

  /* ==========================================================================
     AUTHENTICITY BLOCK
  ========================================================================== */

  authenticityBlock: {
    marginTop: 16,
    padding: 11,
    backgroundColor: "#ECECE8",
    borderTopWidth: 2,
    borderTopColor: "#09090B",
    flexDirection: "row",
    alignItems: "center",
  },

  authenticityContent: {
    flex: 1,
    paddingRight: 12,
  },

  authenticityHeading: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 4,
  },

  authenticityMarker: {
    width: 6,
    height: 6,
    backgroundColor: "#C8F044",
    marginRight: 6,
  },

  authenticityTitle: {
    fontSize: 8,
    color: "#09090B",
    fontWeight: "bold",
    letterSpacing: 0.6,
    textTransform: "uppercase",
  },

  authenticityDescription: {
    fontSize: 6.1,
    color: "#505050",
    lineHeight: 1.35,
  },

  verificationDataRow: {
    flexDirection: "row",
    marginTop: 8,
  },

  verificationData: {
    marginRight: 20,
  },

  verificationDataLabel: {
    fontSize: 4.8,
    color: "#7A7A77",
    fontWeight: "bold",
    letterSpacing: 0.65,
    textTransform: "uppercase",
    marginBottom: 2,
  },

  verificationDataValue: {
    fontSize: 6,
    color: "#09090B",
    fontWeight: "bold",
  },

  fullUUID: {
    fontSize: 5.25,
    color: "#09090B",
    fontWeight: "bold",
    letterSpacing: 0.08,
  },

  qrContainer: {
    alignItems: "center",
  },

  qrFrame: {
    width: 68,
    height: 68,
    padding: 5,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#09090B",
    alignItems: "center",
    justifyContent: "center",
  },

  qr: {
    width: 56,
    height: 56,
    objectFit: "contain",
  },

  qrCaption: {
    marginTop: 3,
    fontSize: 4.3,
    color: "#555555",
    fontWeight: "bold",
    letterSpacing: 0.5,
    textTransform: "uppercase",
  },

  /* ==========================================================================
     AUTHORIZATION / SIGNATURE / STAMP
  ========================================================================== */

  authorizationSection: {
    marginTop: 13,
    flexDirection: "row",
    alignItems: "flex-end",
    justifyContent: "space-between",
  },

  authorizationCopy: {
    flex: 1,
  },

  authorizationLabel: {
    fontSize: 5.2,
    color: "#737373",
    fontWeight: "bold",
    letterSpacing: 0.9,
    textTransform: "uppercase",
    marginBottom: 2,
  },

  authorizationName: {
    fontSize: 7.3,
    color: "#09090B",
    fontWeight: "bold",
  },

  authorizationRole: {
    marginTop: 2,
    fontSize: 5.7,
    color: "#555555",
  },

  signatureArea: {
    width: 230,
    height: 58,
    position: "relative",
    justifyContent: "flex-end",
  },

  signature: {
    position: "absolute",
    right: 94,
    bottom: 2,
    width: 108,
    height: 36,
    objectFit: "contain",
  },

  /*
   * Natural stamp placement:
   * slightly rotated, partially independent from the signature,
   * and not perfectly centered.
   */
  stamp: {
    position: "absolute",
    right: 5,
    bottom: 0,
    width: 82,
    height: 82,
    objectFit: "contain",
    opacity: 0.84,
    transform: "rotate(-11deg)",
  },

  /* ==========================================================================
     DISCLAIMER
  ========================================================================== */

  disclaimerBlock: {
    marginTop: 12,
    padding: 8,
    backgroundColor: "#F4F4F5",
    borderWidth: 0.5,
    borderColor: "#E4E4E7",
    borderRadius: 2,
  },

  disclaimerTitle: {
    fontFamily: "Roboto",
    fontSize: 6.5,
    fontWeight: "bold",
    color: "#09090B",
    textTransform: "uppercase",
    letterSpacing: 0.8,
    marginBottom: 4,
    borderBottomWidth: 0.5,
    borderBottomColor: "#D4D4D8",
    paddingBottom: 2,
  },

  disclaimerText: {
    fontSize: 5.5,
    color: "#52525B",
    lineHeight: 1.35,
    textAlign: "justify",
  },

  disclaimerStrong: {
    fontWeight: "bold",
    color: "#09090B",
  },

  /* ==========================================================================
     FOOTER
  ========================================================================== */

  footer: {
    position: "absolute",
    bottom: 38,
    left: 40,
    right: 40,
    paddingTop: 5,
    borderTopWidth: 0.6,
    borderTopColor: "#D0D0CC",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  footerLeft: {
    flexDirection: "row",
    alignItems: "center",
  },

  footerBrand: {
    fontSize: 5.6,
    color: "#09090B",
    fontWeight: "bold",
    letterSpacing: 0.8,
  },

  footerDivider: {
    width: 1,
    height: 7,
    backgroundColor: "#C8F044",
    marginHorizontal: 7,
  },

  footerText: {
    fontSize: 5.2,
    color: "#737373",
  },

  footerCode: {
    fontSize: 5.2,
    color: "#525252",
    fontWeight: "bold",
    letterSpacing: 0.3,
  },

  /* ==========================================================================
     EXTREMELY SUBTLE SECURITY TEXT
  ========================================================================== */

  hiddenSecurityLayer: {
    position: "absolute",
    top: 510,
    left: 56,
    width: 470,
    opacity: 0.015,
    transform: "rotate(-90deg)",
  },

  hiddenSecurityText: {
    fontSize: 4.8,
    color: "#09090B",
    letterSpacing: 1,
    textAlign: "center",
  },
});

/* ============================================================================
   TYPES
============================================================================ */

export interface Project {
  id: string;
  title: string;
  description: string;
  category?: string;
  difficulty?: string;
  tools?: string[];
  languages?: string[];
  libraries?: string[];
}

export interface UserProfile {
  id: string;
  full_name?: string;
  username?: string;
  role?: string;
}

interface PortfolioPDFProps {
  user: UserProfile;
  projects: Project[];
  qrCodeUrl?: string;

  /*
   * Kept for backwards compatibility with existing callers.
   *
   * We intentionally do not use this to generate another hash.
   * The only identifiers rendered by the document are:
   *
   *   full UUID
   *   RZX short code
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
}: PortfolioPDFProps) {
  // React-PDF renders through its own reconciler, outside the app's context
  // providers. Resolve translations from the explicit locale instead of a hook.
  const t = (key: string, fallback: string) => translate(locale, key, fallback);
  const displayName =
    user?.full_name ||
    user?.username ||
    "Utilizator Reznex";

  const displayRole =
    user?.role ||
    "Hardware Engineer · Systems · Electronics";
  const logoAsset = assets?.logo || `${assetBaseUrl}/logo-nobg.png`;
  const signatureAsset = assets?.signature || `${assetBaseUrl}/petru%20sign.png`;
  const stampAsset = assets?.stamp || `${assetBaseUrl}/reznex%20stamp.png`;

  /*
   * CANONICAL IDENTITY
   */
  const fullUUID = normalizeUUID(user?.id);

  /*
   * ONLY APPROVED SHORT CODE
   */
  const shortCode = createApprovedShortCode(fullUUID);

  const issueDate = formatDate();

  /*
   * Technical domains from the user's existing projects.
   */
  const technologies = projects
    .flatMap((project) => [
      ...(project.languages || []),
      ...(project.tools || []),
      ...(project.libraries || []),
    ])
    .filter(Boolean);

  const uniqueTechnologies = Array.from(
    new Set(technologies)
  );

  const domains =
    uniqueTechnologies.length > 0
      ? uniqueTechnologies.slice(0, 5)
      : [
          "Hardware",
          "Embedded",
          "Electronics",
          "Prototyping",
          "Engineering",
        ];

  return (
    <Document
      title={`${displayName} — Reznex`}
      author="Reznex"
      subject="Verified Reznex Technical Record"
      creator="Reznex"
      producer="Reznex"
    >
      <Page
        size="A4"
        style={styles.page}
      >
        {/* ==================================================================
            FIXED SECURITY FRAME
            These elements repeat on every rendered page.
        ================================================================== */}

        <View
          fixed
          style={styles.topBar}
        />

        <View
          fixed
          style={styles.limeTopBar}
        />

        <View
          fixed
          style={styles.leftRail}
        />

        <View
          fixed
          style={styles.rightRail}
        />

        <View
          fixed
          style={styles.cornerTL}
        />

        <View
          fixed
          style={styles.cornerTR}
        />

        <View
          fixed
          style={styles.cornerBLOuter}
        />

        <View
          fixed
          style={styles.cornerBROuter}
        />

        {/* Special bottom-left "bite" */}
        <View
          fixed
          style={styles.securityBiteHorizontal}
        />

        <View
          fixed
          style={styles.securityBiteVertical}
        />

        <View
          fixed
          style={styles.securityBiteInner}
        />

        <View
          fixed
          style={styles.securityBiteCut}
        />

        {/* ==================================================================
            MICRO SECURITY MARKERS
        ================================================================== */}

        <Text
          fixed
          style={styles.microTopLeft}
        >
          REZNEX // VERIFIED TECHNICAL RECORD // {shortCode}
        </Text>

        <Text
          fixed
          style={styles.microTopRight}
        >
          {fullUUID}
        </Text>

        <Text
          fixed
          style={styles.microBottomLeft}
        >
          AUTHENTICITY // {shortCode} // {fullUUID}
        </Text>

        <Text
          fixed
          style={styles.microBottomRight}
        >
          REZNEX // {shortCode} // VERIFIED
        </Text>

        {/* ==================================================================
            WATERMARKS
        ================================================================== */}

        <Image
          fixed
          src={logoAsset}
          style={styles.largeWatermark}
        />

        <Image
          fixed
          src={logoAsset}
          style={styles.secondaryWatermark}
        />

        <View
          fixed
          style={styles.watermarkTextLayer}
        >
          <Text style={styles.watermarkText}>
            REZNEX · {shortCode} · VERIFIED
          </Text>

          <Text style={styles.watermarkTextSmall}>
            {fullUUID} · REZNEX · AUTHENTICITY · VERIFIED · REZNEX
          </Text>
        </View>

        {/* ==================================================================
            REGISTRATION MARK
        ================================================================== */}

        <View
          fixed
          style={styles.registrationMark}
        >
          <View style={styles.registrationHorizontal} />
          <View style={styles.registrationVertical} />
          <View style={styles.registrationCenter} />
        </View>

        <View
          fixed
          style={styles.securityDotA}
        />

        <View
          fixed
          style={styles.securityDotB}
        />

        <View
          fixed
          style={styles.securityDotC}
        />

        {/* ==================================================================
            HEADER
        ================================================================== */}

        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <View style={styles.brandRow}>
              <Image
                src={logoAsset}
                style={styles.logo}
              />

              <View style={styles.brandCopy}>
                <Text style={styles.brandEyebrow}>
                  Engineering Network
                </Text>

                <Text style={styles.brandName}>
                  REZNEX
                </Text>
              </View>
            </View>

            <View style={styles.profileBlock}>
              <Text style={styles.profileName}>
                {displayName}
              </Text>

              <Text style={styles.profileRole}>
                {displayRole}
              </Text>
            </View>
          </View>

          {/* ================================================================
              VERIFICATION PANEL

              NO "PORT"
              NO GENERATED DOCUMENT ID
          ================================================================= */}

          <View style={styles.verificationPanel}>
            <Text style={styles.verificationLabel}>
              Verification
            </Text>

            <Text style={styles.shortCode}>
              {shortCode}
            </Text>

            <View style={styles.verifiedRow}>
              <View style={styles.verifiedSquare} />

              <Text style={styles.verifiedText}>
                VERIFIED RECORD
              </Text>
            </View>

            <Text style={styles.issuedText}>
              ISSUED {issueDate}
            </Text>
          </View>
        </View>

        {/* ==================================================================
            METADATA GRID
        ================================================================== */}

        <View style={styles.metadataGrid}>
          <View style={styles.metadataA}>
            <Text style={styles.metadataLabel}>
              Technical Record
            </Text>

            <Text style={styles.metadataValue}>
              {projects.length} registered projects
            </Text>
          </View>

          <View style={styles.metadataB}>
            <Text style={styles.metadataLabel}>
              Network Status
            </Text>

            <Text style={styles.metadataValue}>
              Active / Verified
            </Text>
          </View>

          <View style={styles.metadataC}>
            <Text style={styles.metadataLabel}>
              Canonical Identity
            </Text>

            <Text
              style={styles.metadataUUID}
              wrap={false}
            >
              {fullUUID}
            </Text>
          </View>

          <View style={styles.metadataD}>
            <Text style={styles.metadataLabel}>
              Verification Code
            </Text>

            <Text style={styles.metadataValue}>
              {shortCode}
            </Text>
          </View>
        </View>

        {/* ==================================================================
            SECTION 01
        ================================================================== */}

        <View style={styles.sectionHeader}>
          <View style={styles.sectionLeft}>
            <Text style={styles.sectionNumber}>
              01
            </Text>

            <Text style={styles.sectionTitle}>
              Technical Profile
            </Text>
          </View>

          <Text style={styles.sectionMeta}>
            Core domains
          </Text>
        </View>

        <View style={styles.sectionRule} />

        <View style={styles.domains}>
          {domains.map((domain, index) => {
            const isLast =
              index === domains.length - 1;

            return (
              <View
                key={`${domain}-${index}`}
                style={
                  isLast
                    ? styles.domainLast
                    : styles.domain
                }
              >
                <Text style={styles.domainNumber}>
                  {String(index + 1).padStart(2, "0")}
                </Text>

                <Text style={styles.domainName}>
                  {domain}
                </Text>
              </View>
            );
          })}
        </View>

        {/* ==================================================================
            SECTION 02
        ================================================================== */}

        <View style={styles.sectionHeader}>
          <View style={styles.sectionLeft}>
            <Text style={styles.sectionNumber}>
              02
            </Text>

            <Text style={styles.sectionTitle}>
              Project Register
            </Text>
          </View>

          <Text style={styles.sectionMeta}>
            {String(projects.length).padStart(2, "0")} records
          </Text>
        </View>

        <View style={styles.sectionRule} />

       {projects.length > 0 ? (
  projects.map((project, index) => {
    const projectTechnologies = [
      ...(project.languages || []),
      ...(project.tools || []),
      ...(project.libraries || []),
    ];

    return (
      <View
        key={project.id}
        style={styles.projectRow}
        wrap={false}
      >
        <Text style={styles.projectIndex}>
          {String(index + 1).padStart(2, "0")}
        </Text>

        <View style={styles.projectBody}>
          <View style={styles.projectTitleRow}>
            <Text style={styles.projectTitle}>
              {project.title || "Untitled Technical Project"}
            </Text>

            {(project.category || project.difficulty) && (
              <Text style={styles.projectTag}>
                {[project.category, project.difficulty]
                  .filter(Boolean)
                  .join(" · ")}
              </Text>
            )}
          </View>

          <Text style={styles.projectDescription}>
            {project.description || "No description supplied."}
          </Text>

          {projectTechnologies.length > 0 && (
            <View style={styles.techRow}>
              <Text style={styles.techLabel}>STACK</Text>
              <Text style={styles.techValue}>
                {projectTechnologies.join(" · ")}
              </Text>
            </View>
          )}
        </View>
      </View>
    );
  })
) : (
  /* ==================================================================
     FALLBACK FIX (FĂRĂ FLEX: 1 PE TEXT)
  ================================================================== */
  <View style={styles.projectRow} wrap={false}>
    <Text style={styles.projectIndex}>00</Text>

    <View style={{ flex: 1, flexDirection: "column" }}>
      <Text
        style={{
          fontSize: 8.4,
          color: "#09090B",
          fontWeight: "bold",
          marginBottom: 3,
        }}
      >
        No public projects registered
      </Text>

      <Text
        style={{
          fontSize: 6.5,
          color: "#444444",
          lineHeight: 1.35,
        }}
      >
        This technical record currently contains no public project entries.
      </Text>
    </View>
  </View>
)}

        {/* ==================================================================
            AUTHENTICITY
        ================================================================== */}

        <View
          style={styles.authenticityBlock}
          wrap={false}
        >
          <View style={styles.authenticityContent}>
            <View style={styles.authenticityHeading}>
              <View style={styles.authenticityMarker} />

              <Text style={styles.authenticityTitle}>
                        {t("portfolio.authenticityVerification", "Verificarea autenticității")}
              </Text>
            </View>

            <Text style={styles.authenticityDescription}>
              {t("portfolio.authenticityDescription", "Acest document este emis prin rețeaua de verificare Reznex. Identitatea canonică de mai jos trebuie verificată în serviciul oficial Reznex înainte de a te baza pe acest document.")}
            </Text>

            <View style={styles.verificationDataRow}>
              <View style={styles.verificationData}>
                <Text style={styles.verificationDataLabel}>
                  {t("portfolio.verificationCode", "Cod de verificare")}
                </Text>

                <Text style={styles.verificationDataValue}>
                  {shortCode}
                </Text>
              </View>

              <View style={styles.verificationData}>
                <Text style={styles.verificationDataLabel}>
                  {t("portfolio.canonicalIdentity", "Identitate canonică")}
                </Text>

                <Text style={styles.fullUUID}>
                  {fullUUID}
                </Text>
              </View>
            </View>

            <View style={styles.verificationDataRow}>
              <View style={styles.verificationData}>
                <Text style={styles.verificationDataLabel}>
                  {t("portfolio.verification", "Verificare")}
                </Text>

                <Text style={styles.verificationDataValue}>
                  reznex.ro/verify
                </Text>
              </View>
            </View>
          </View>

          {qrCodeUrl && (
            <View style={styles.qrContainer}>
              <View style={styles.qrFrame}>
                <Image
                  src={qrCodeUrl}
                  style={styles.qr}
                />
              </View>

              <Text style={styles.qrCaption}>
                {t("portfolio.scanToVerify", "Scanează pentru verificare")}
              </Text>
            </View>
          )}
        </View>

        {/* ==================================================================
            AUTHORIZATION / SIGNATURE / STAMP
        ================================================================== */}

        <View
          style={styles.authorizationSection}
          wrap={false}
        >
          <View style={styles.authorizationCopy}>
            <Text style={styles.authorizationLabel}>
              {t("portfolio.authorizedBy", "Autorizat de")}
            </Text>

            <Text style={styles.authorizationName}>
              PETRU HÂRJABĂ · FOUNDER, REZNEX
            </Text>

            <Text style={styles.authorizationRole}>
              {t("portfolio.authorizationRole", "Autorizare specifică documentului · Reznex")}
            </Text>
          </View>

          <View style={styles.signatureArea}>
            {/* Handwritten signature representation */}
            <Image
              src={signatureAsset}
              style={styles.signature}
            />

            {/* Official Reznex stamp */}
            <Image
              src={stampAsset}
              style={styles.stamp}
            />
          </View>
        </View>

        {/* ==================================================================
            LEGAL / USAGE DISCLAIMER & COMPLIANCE
        ================================================================== */}

        <View style={styles.disclaimerBlock} wrap={false}>
          <Text style={styles.disclaimerTitle}>
            {t("portfolio.documentNotice", "NOTIFICARE DOCUMENT · DECLINARE LEGALĂ ȘI NOTIFICARE STATUTARĂ")}
          </Text>

          {/* 1. Statutul Legal & Serviciul de Verificare */}
          <Text style={styles.disclaimerText}>
            {t("portfolio.legalNature", "1. NATURA JURIDICĂ A DOCUMENTULUI: Prezentul document este un dosar tehnic de prezentare emis exclusiv în cadrul rețelei Reznex. Prezentul PDF nu constituie un certificat oficial emis de o autoritate publică, un act administrativ sau o certificare de competență profesională reglementată. În sensul Regulamentului (UE) nr. 910/2014 (eIDAS) și al Legii nr. 214/2024, reprezentarea grafică a semnăturii nu constituie o semnătură electronică calificată sau avansată. Autenticitatea datelor este garantată exclusiv prin identificatorul canonic transmis și validat prin serviciul oficial de verificare reznex.ro/verify. În caz de neconcordanță între acest fișier și registrul digital, datele din serviciul online Reznex prevalează.")}
          </Text>

          {/* 2. Proprietate Intelectuală & Protecția Identității Vizuale */}
          <Text style={[styles.disclaimerText, { marginTop: 3 }]}>
            {t("portfolio.intellectualProperty", "2. PROPRIETATE INTELECTUALĂ ȘI MĂRCI: Denumirea Reznex, identitatea vizuală, marcajele de securitate și structura tehnică a prezentului dosar sunt protejate de Legea nr. 8/1996 privind dreptul de autor și drepturile conexe, precum și de Legea nr. 84/1998 privind mărcile și indicațiile geografice. Reproducerea, extragerea, modificarea, decuparea sau aplicarea neautorizată a elementelor grafice pe alte înscrisuri pentru a crea o aparență falsă de afiliere sau autorizare este strict interzisă și atrage răspunderea civilă și penală.")}
          </Text>

          {/* 3. Protecția Semnăturii & Nulitatea Extragerei Grafice */}
          <Text style={[styles.disclaimerText, { marginTop: 3 }]}>
            {t("portfolio.signatureProtection", "3. PROTECȚIA SEMNĂTURII ȘI INTERDICȚIA DE REUTILIZARE: Reprezentarea grafică a semnăturii (Petru Hârjabă) este incorporată exclusiv pentru contextul și scopul prezentului document. Extragerea, copierea, vectorizarea sau reutilizarea acestei imagini grafice pe contracte, oferte, certificate, comunicări comerciale sau orice alte înscrisuri este fără valoare juridică, neautorizată și nulă de drept. Utilizarea neautorizată a imaginii semnăturii sau a elementelor de identificare ale emitentului constituie fals în înscrisuri sub semnătură privată (Art. 322 Cod Penal) sau uz de fals (Art. 323 Cod Penal) și va fi sancționată conform legii.")}
          </Text>

          {/* 4. Protecția Datelor & Drepturi Rezervate */}
          <Text style={[styles.disclaimerText, { marginTop: 3 }]}>
            <Text style={styles.disclaimerStrong}>4. CADRU LEGAL APLICABIL:</Text>{" "}
            {t("portfolio.dataProtection", "4. PROTECȚIA DATELOR ȘI DREPTURI REZERVATE: Prelucrarea datelor tehnice și a identificatorilor din acest document respectă Regulamentul (UE) 2016/679 (GDPR). Prezentul aviz nu limitează remediile juridice disponibile titularului drepturilor în baza legislației privind concurența neloială (Legea nr. 11/1991), protecția identității și remediile de drept comun potrivit Codului Civil Român.")}
          </Text>
        </View>

        {/* ==================================================================
            SUBTLE HIDDEN SECURITY LAYER
        ================================================================== */}

        <View
          fixed
          style={styles.hiddenSecurityLayer}
        >
          <Text style={styles.hiddenSecurityText}>
            {shortCode} · {fullUUID} · REZNEX · VERIFIED ·{" "}
            {shortCode} · {fullUUID}
          </Text>
        </View>

        {/* ==================================================================
            FOOTER
        ================================================================== */}

        <View
          fixed
          style={styles.footer}
        >
          <View style={styles.footerLeft}>
            <Text style={styles.footerBrand}>
              REZNEX
            </Text>

            <View style={styles.footerDivider} />

            <Text style={styles.footerText}>
              HARDWARE & ENGINEERING NETWORK
            </Text>
          </View>

          <Text style={styles.footerCode}>
            {shortCode} · {fullUUID}
          </Text>
        </View>
      </Page>
    </Document>
  );
}
