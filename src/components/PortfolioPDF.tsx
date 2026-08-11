"use client";

import { Document, Page, Text, View, StyleSheet, Image, Font } from "@react-pdf/renderer";

// Încărcare font Roboto cu suport complet UTF-8 pentru diacritice românești (ș, ț, ă, î, â)
Font.register({
  family: "Roboto",
  fonts: [
    { src: "https://cdnjs.cloudflare.com/ajax/libs/ink/3.1.10/fonts/Roboto/roboto-regular-webfont.ttf", fontWeight: "normal" },
    { src: "https://cdnjs.cloudflare.com/ajax/libs/ink/3.1.10/fonts/Roboto/roboto-bold-webfont.ttf", fontWeight: "bold" },
  ],
});

const styles = StyleSheet.create({
  page: {
    paddingTop: 28,
    paddingBottom: 36,
    paddingHorizontal: 34,
    backgroundColor: "#FCFCFD",
    fontFamily: "Roboto",
    position: "relative",
  },

  // 1. STRIP-URI & ACCENTE DE SECURITATE HIGH-END
  topBrandBar: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: 5,
    backgroundColor: "#18181B",
  },
  accentLine: {
    position: "absolute",
    top: 5,
    left: 0,
    right: 0,
    height: 2,
    backgroundColor: "#C8F044", // Accent Electric Lime Reznex
  },
  securityRibbon: {
    position: "absolute",
    left: 0,
    top: 0,
    bottom: 0,
    width: 4,
    backgroundColor: "#18181B",
  },

  // 2. FILIGRAN OFICIAL DUBLU-STRAT
  watermarkContainer: {
    position: "absolute",
    top: 220,
    left: 10,
    right: 10,
    justifyContent: "center",
    alignItems: "center",
    transform: "rotate(-28deg)",
    zIndex: -1,
    opacity: 0.035,
  },
  watermarkTextMain: {
    fontSize: 42,
    fontWeight: "bold",
    color: "#09090B",
    letterSpacing: 6,
    textAlign: "center",
  },
  watermarkTextSub: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#09090B",
    letterSpacing: 8,
    marginTop: 6,
    textAlign: "center",
  },

  // 3. ANTET OFICIAL PREMIUM
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    borderBottomWidth: 1.5,
    borderBottomColor: "#18181B",
    paddingBottom: 10,
    marginBottom: 8,
  },
  headerLeft: {
    flexDirection: "column",
  },
  orgTitle: {
    fontSize: 7.5,
    fontWeight: "bold",
    color: "#71717A",
    letterSpacing: 1.5,
    marginBottom: 3,
    textTransform: "uppercase",
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#09090B",
    letterSpacing: -0.5,
  },
  subtitle: {
    fontSize: 9,
    color: "#3F3F46",
    marginTop: 2,
    fontWeight: "normal",
  },
  badgeContainer: {
    alignItems: "flex-end",
  },
  badge: {
    borderWidth: 1,
    borderColor: "#09090B",
    paddingHorizontal: 8,
    paddingVertical: 3.5,
    fontSize: 7,
    color: "#09090B",
    fontWeight: "bold",
    letterSpacing: 0.8,
    backgroundColor: "#F4F4F5",
    borderRadius: 2,
  },
  idText: {
    fontSize: 6.5,
    color: "#52525B",
    marginTop: 4,
    fontWeight: "bold",
  },

  // 4. BANDA MICROTEXT DE SECURITATE
  microtextBar: {
    backgroundColor: "#F4F4F5",
    paddingVertical: 3,
    paddingHorizontal: 8,
    marginBottom: 10,
    borderWidth: 0.5,
    borderColor: "#D4D4D8",
    borderRadius: 2,
  },
  microtext: {
    fontSize: 4.2,
    color: "#52525B",
    letterSpacing: 0.7,
    textTransform: "uppercase",
    textAlign: "center",
  },

  // 5. CASETĂ METADATE / STATISTICI
  metaGrid: {
    flexDirection: "row",
    justifyContent: "space-between",
    backgroundColor: "#FAFAFA",
    borderWidth: 1,
    borderColor: "#E4E4E7",
    paddingVertical: 7,
    paddingHorizontal: 10,
    borderRadius: 3,
    marginBottom: 12,
  },
  metaItem: {
    fontSize: 7.8,
    color: "#52525B",
  },
  metaVal: {
    fontWeight: "bold",
    color: "#09090B",
  },

  // 6. TITLU SECȚIUNE CU INDICATOR DE SECURITATE
  sectionHeadingRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderBottomWidth: 1,
    borderBottomColor: "#18181B",
    paddingBottom: 4,
    marginBottom: 8,
  },
  sectionHeading: {
    fontSize: 9.5,
    fontWeight: "bold",
    color: "#09090B",
    textTransform: "uppercase",
    letterSpacing: 0.8,
  },
  sectionTag: {
    fontSize: 6.5,
    color: "#71717A",
    textTransform: "uppercase",
  },

  // 7. CARD PROIECT
  projectCard: {
    marginBottom: 8,
    padding: 9,
    borderLeftWidth: 3,
    borderLeftColor: "#18181B",
    backgroundColor: "#FFFFFF",
    borderWidth: 0.5,
    borderColor: "#E4E4E7",
    borderRadius: 3,
  },
  projectHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 4,
  },
  projectTitle: {
    fontSize: 9.5,
    fontWeight: "bold",
    color: "#09090B",
  },
  projectTag: {
    fontSize: 6.5,
    color: "#52525B",
    textTransform: "uppercase",
    fontWeight: "bold",
    backgroundColor: "#F4F4F5",
    paddingHorizontal: 5,
    paddingVertical: 1.5,
    borderRadius: 2,
  },
  projectDesc: {
    fontSize: 7.8,
    color: "#27272A",
    lineHeight: 1.35,
  },
  techRow: {
    fontSize: 6.8,
    color: "#52525B",
    marginTop: 5,
    paddingTop: 4,
    borderTopWidth: 0.5,
    borderTopColor: "#F4F4F5",
  },
  techBold: {
    fontWeight: "bold",
    color: "#09090B",
  },

  // 8. CASETĂ VERIFICARE AUTENTICITATE & QR & DIREKT LINK REZNEX.RO/VERIFY
  securitySection: {
    marginTop: 10,
    marginBottom: 8,
    padding: 8.5,
    backgroundColor: "#FAFAFA",
    borderWidth: 1,
    borderColor: "#D4D4D8",
    borderRadius: 4,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  securityDetails: {
    flex: 1,
    marginRight: 10,
  },
  securityTitle: {
    fontSize: 8.5,
    fontWeight: "bold",
    color: "#09090B",
    textTransform: "uppercase",
    marginBottom: 2.5,
    letterSpacing: 0.3,
  },
  securityText: {
    fontSize: 6.8,
    color: "#52525B",
    lineHeight: 1.3,
  },
  verifyLinkContainer: {
    marginTop: 4,
    paddingTop: 3,
    borderTopWidth: 0.5,
    borderTopColor: "#E4E4E7",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  hashText: {
    fontSize: 6.5,
    color: "#09090B",
    fontWeight: "bold",
  },
  verifyUrl: {
    fontSize: 6.5,
    color: "#09090B",
    fontWeight: "bold",
  },
  qrBox: {
    alignItems: "center",
    justifyContent: "center",
    padding: 3,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#18181B",
    borderRadius: 3,
  },
  qrImage: {
    width: 48,
    height: 48,
  },

  // 9. BLOC SEMNĂTURĂ & ȘTAMPILĂ (EFECT SUPRAPUS, INCLINAT, JERPELIT / AUTENTIC)
  authSection: {
    marginTop: 8,
    alignItems: "center",
    justifyContent: "center",
    width: "100%",
  },
  signatureBox: {
    width: 280,
    alignItems: "center",
    justifyContent: "center",
  },
  visualsContainer: {
    width: "100%",
    height: 72,
    position: "relative",
    alignItems: "center",
    justifyContent: "center",
  },
  signatureImg: {
    width: 130,
    height: 58,
    position: "absolute",
    left: 35,
    bottom: 6,
    zIndex: 1,
    objectFit: "contain",
    transform: "rotate(-4deg)",
  },
  stampImg: {
    width: 82,
    height: 82,
    position: "absolute",
    right: 35,
    bottom: -10,
    zIndex: 2,
    objectFit: "contain",
    opacity: 0.88,
    transform: "rotate(12deg)",
  },
  authLine: {
    width: 240,
    borderTopWidth: 1,
    borderTopColor: "#18181B",
    marginTop: 2,
    marginBottom: 4,
  },
  authTitle: {
    fontSize: 8,
    fontWeight: "bold",
    color: "#09090B",
    textTransform: "uppercase",
    letterSpacing: 0.5,
    textAlign: "center",
  },
  authSubtitle: {
    fontSize: 6.5,
    color: "#52525B",
    marginTop: 1,
    textAlign: "center",
  },

  // 10. FOOTER DE SECURITATE
  footer: {
    position: "absolute",
    bottom: 14,
    left: 34,
    right: 34,
    borderTopWidth: 0.5,
    borderTopColor: "#D4D4D8",
    paddingTop: 5,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  footerText: {
    fontSize: 6,
    color: "#71717A",
  },
  brandFooter: {
    fontSize: 6.5,
    fontWeight: "bold",
    color: "#09090B",
    letterSpacing: 0.3,
  },
});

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
  securityHash?: string;
}

export default function PortfolioPDF({ user, projects = [], qrCodeUrl, securityHash }: PortfolioPDFProps) {
  const displayName = user?.full_name || user?.username || "Utilizator Reznex";
  const displayRole = user?.role || "Inginer / Maker Reznex";
  const formattedHash = securityHash || (user?.id ? `RZX-${user.id.slice(0, 4).toUpperCase()}-${user.id.slice(-4).toUpperCase()}` : "RZX-0000-0000");
  const issueDate = new Date().toISOString().split("T")[0];

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        
        {/* Accente grafice de securitate */}
        <View style={styles.topBrandBar} />
        <View style={styles.accentLine} />
        <View style={styles.securityRibbon} />

        {/* Filigran dublu-strat de fundal */}
        <View style={styles.watermarkContainer}>
          <Text style={styles.watermarkTextMain}>REZNEX VERIFIED</Text>
          <Text style={styles.watermarkTextSub}>OFFICIAL TECHNICAL PORTFOLIO</Text>
        </View>

        {/* Antet Oficial */}
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <Text style={styles.orgTitle}>REZNEX ENGINEERING NETWORK</Text>
            <Text style={styles.title}>{displayName}</Text>
            <Text style={styles.subtitle}>{displayRole}</Text>
          </View>
          <View style={styles.badgeContainer}>
            <Text style={styles.badge}>PORTOFOLIU ATESTAT</Text>
            <Text style={styles.idText}>
              ID: {user?.id ? user.id.toUpperCase() : "N/A"}
            </Text>
          </View>
        </View>

        {/* Microtext de securitate dens */}
        <View style={styles.microtextBar}>
          <Text style={styles.microtext}>
            REZNEX VERIFICATION SEAL • OFFICIAL TECHNICAL PORTFOLIO • VERIFIABLE AT REZNEX.RO/VERIFY • HASH: {formattedHash} • ISSUED: {issueDate} • SECURED DOCUMENT
          </Text>
        </View>

        {/* Casetă Statistica / Metadate */}
        <View style={styles.metaGrid}>
          <Text style={styles.metaItem}>Proiecte Înregistrate: <Text style={styles.metaVal}>{projects?.length || 0}</Text></Text>
          <Text style={styles.metaItem}>Status Document: <Text style={styles.metaVal}>Validat Digital & Atestat</Text></Text>
          <Text style={styles.metaItem}>Platformă: <Text style={styles.metaVal}>Reznex Network</Text></Text>
        </View>

        {/* Secțiune Proiecte */}
        <View style={styles.sectionHeadingRow}>
          <Text style={styles.sectionHeading}>Proiecte & Activitate Tehnică</Text>
          <Text style={styles.sectionTag}>Atestare Proiecte v2.1</Text>
        </View>

        {projects && projects.length > 0 ? (
          projects.map((proj) => (
            <View key={proj.id} style={styles.projectCard} wrap={false}>
              <View style={styles.projectHeader}>
                <Text style={styles.projectTitle}>{proj.title || "Proiect Fără Titlu"}</Text>
                {(proj.category || proj.difficulty) && (
                  <Text style={styles.projectTag}>
                    {[proj.category, proj.difficulty].filter(Boolean).join(" • ")}
                  </Text>
                )}
              </View>

              <Text style={styles.projectDesc}>{proj.description || "Fără descriere furnizată."}</Text>

              {(proj.languages?.length || proj.tools?.length || proj.libraries?.length) ? (
                <Text style={styles.techRow}>
                  <Text style={styles.techBold}>Tehnologii / Unelte: </Text>
                  {[
                    ...(proj.languages || []),
                    ...(proj.tools || []),
                    ...(proj.libraries || [])
                  ].join(" • ")}
                </Text>
              ) : null}
            </View>
          ))
        ) : (
          <View style={styles.projectCard}>
            <Text style={styles.projectDesc}>Nu există proiecte publice înregistrate în acest portofoliu.</Text>
          </View>
        )}

        {/* Casetă Verificare Autenticitate & Link reznex.ro/verify */}
        <View style={styles.securitySection} wrap={false}>
          <View style={styles.securityDetails}>
            <Text style={styles.securityTitle}>Verificare Autenticitate Document</Text>
            <Text style={styles.securityText}>
              Acest document este emis oficial și înregistrat în baza de date Reznex. Pentru confirmarea veridicității datelor, accesați reznex.ro/verify și introduceți codul de verificare de mai jos sau scanați codul QR.
            </Text>
            <View style={styles.verifyLinkContainer}>
              <Text style={styles.hashText}>
                COD HASH: {formattedHash}
              </Text>
              <Text style={styles.verifyUrl}>
                URL: reznex.ro/verify
              </Text>
            </View>
          </View>

          {qrCodeUrl && (
            <View style={styles.qrBox}>
              <Image src={qrCodeUrl} style={styles.qrImage} />
            </View>
          )}
        </View>

        {/* Bloc Semnătură & Ștampilă (Suprapuse, Înclinate & Aspect Autentic) */}
        <View style={styles.authSection} wrap={false}>
          <View style={styles.signatureBox}>
            <View style={styles.visualsContainer}>
              <Image src="/petru sign.png" style={styles.signatureImg} />
              <Image src="/reznex stamp.png" style={styles.stampImg} />
            </View>
            <View style={styles.authLine} />
            <Text style={styles.authTitle}>PETRU HÂRJABĂ — FONDATOR REZNEX</Text>
            <Text style={styles.authSubtitle}>Atestare Digitală & Confirmare Portofoliu Tehnic</Text>
          </View>
        </View>

        {/* Subsol oficial */}
        <View style={styles.footer}>
          <View>
            <Text style={styles.brandFooter}>REZNEX • HARDWARE & ENGINEERING NETWORK</Text>
            <Text style={styles.footerText}>
              Verificare rapidă și securizată a autenticității pe reznex.ro/verify
            </Text>
          </View>
          <Text style={styles.footerText}>Pagina 1 / 1</Text>
        </View>

      </Page>
    </Document>
  );
}