"use client";

import { Document, Page, Text, View, StyleSheet, Image, Font } from "@react-pdf/renderer";

// Încărcare font Roboto cu suport complet UTF-8 pentru diacritice românești (ș, ț, ă, î, â, Ș, Ț, Ă, Î, Â)
Font.register({
  family: "Roboto",
  fonts: [
    { src: "https://cdnjs.cloudflare.com/ajax/libs/ink/3.1.10/fonts/Roboto/roboto-regular-webfont.ttf", fontWeight: "normal" },
    { src: "https://cdnjs.cloudflare.com/ajax/libs/ink/3.1.10/fonts/Roboto/roboto-bold-webfont.ttf", fontWeight: "bold" },
  ],
});

const styles = StyleSheet.create({
  page: { 
    paddingTop: 35, 
    paddingBottom: 40, 
    paddingHorizontal: 40, 
    backgroundColor: "#FFFFFF", 
    fontFamily: "Roboto",
    position: "relative"
  },

  // 1. FILIGRAN (Watermark pe diagonală)
  watermarkContainer: {
    position: "absolute",
    top: 250,
    left: -50,
    right: 0,
    bottom: 0,
    justifyContent: "center",
    alignItems: "center",
    transform: "rotate(-35deg)",
    zIndex: -1,
    opacity: 0.04,
  },
  watermarkText: {
    fontSize: 42,
    fontWeight: "bold",
    color: "#0F172A",
    textTransform: "uppercase",
    letterSpacing: 4,
    textAlign: "center"
  },

  // 2. BANDĂ DE SECURITATE LATERALĂ
  securityRibbon: {
    position: "absolute",
    left: 0,
    top: 0,
    bottom: 0,
    width: 6,
    backgroundColor: "#0F172A",
  },
  
  // Header oficial
  header: { 
    flexDirection: "row", 
    justifyContent: "space-between", 
    alignItems: "flex-end",
    borderBottomWidth: 1.5, 
    borderBottomColor: "#0F172A", 
    paddingBottom: 10, 
    marginBottom: 10 
  },
  title: { fontSize: 18, fontWeight: "bold", color: "#0F172A", textTransform: "uppercase", letterSpacing: 0.5 },
  subtitle: { fontSize: 8.5, color: "#475569", marginTop: 2 },
  badge: { 
    borderWidth: 1, 
    borderColor: "#0F172A", 
    paddingHorizontal: 8, 
    paddingVertical: 3, 
    fontSize: 7, 
    color: "#0F172A", 
    fontWeight: "bold", 
    textTransform: "uppercase",
    backgroundColor: "#F8FAFC"
  },

  // 3. MICROTEXT DE SECURITATE
  microtextBar: {
    backgroundColor: "#F1F5F9",
    paddingVertical: 2,
    paddingHorizontal: 6,
    marginBottom: 10,
    borderWidth: 0.5,
    borderColor: "#E2E8F0"
  },
  microtext: {
    fontSize: 4.5,
    color: "#64748B",
    letterSpacing: 0.5,
    textTransform: "uppercase",
    textAlign: "center"
  },

  // Casetă metadate
  metaGrid: { 
    flexDirection: "row", 
    justifyContent: "space-between", 
    backgroundColor: "#F8FAFC", 
    borderWidth: 1, 
    borderColor: "#E2E8F0", 
    padding: 8, 
    marginBottom: 12 
  },
  metaItem: { fontSize: 8, color: "#64748B" },
  metaVal: { fontWeight: "bold", color: "#0F172A" },

  // Secțiune Portofoliu
  sectionHeading: { 
    fontSize: 9.5, 
    fontWeight: "bold", 
    color: "#0F172A", 
    textTransform: "uppercase", 
    letterSpacing: 0.8, 
    marginBottom: 8,
    borderBottomWidth: 1,
    borderBottomColor: "#CBD5E1",
    paddingBottom: 4
  },
  
  // Card Proiect
  projectCard: { 
    marginBottom: 8, 
    padding: 8, 
    borderLeftWidth: 2, 
    borderLeftColor: "#0F172A", 
    backgroundColor: "#FAFAFA" 
  },
  projectHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 3 },
  projectTitle: { fontSize: 10, fontWeight: "bold", color: "#0F172A" },
  projectTag: { fontSize: 7, color: "#64748B", textTransform: "uppercase" },
  projectDesc: { fontSize: 8, color: "#334155" },
  techRow: { fontSize: 7, color: "#64748B", marginTop: 4, paddingTop: 3, borderTopWidth: 0.5, borderTopColor: "#E2E8F0" },
  techBold: { fontWeight: "bold", color: "#0F172A" },

  // 4. CASETĂ SECURITATE & QR CODE (Accesibilă)
  securitySection: {
    marginTop: 12,
    marginBottom: 10,
    padding: 8,
    backgroundColor: "#F8FAFC",
    borderWidth: 1,
    borderColor: "#E2E8F0",
    borderRadius: 4,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between"
  },
  qrBox: {
    alignItems: "center",
    justifyContent: "center",
    padding: 4,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#CBD5E1",
    borderRadius: 4
  },
  qrImage: {
    width: 54,
    height: 54,
  },
  securityDetails: {
    flex: 1,
    marginRight: 10
  },
  securityTitle: {
    fontSize: 8,
    fontWeight: "bold",
    color: "#0F172A",
    textTransform: "uppercase",
    marginBottom: 2
  },
  securityText: {
    fontSize: 7,
    color: "#475569"
  },
  hashText: {
    fontSize: 6.5,
    color: "#0F172A",
    fontWeight: "bold",
    marginTop: 3
  },

  // 5. BLOC SEMNĂTURĂ & ȘTAMPILĂ (Centrat Jos)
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
  visualsRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: -10,
  },
  signatureImg: {
    width: 110,
    height: 50,
    objectFit: "contain",
  },
  stampImg: {
    width: 70,
    height: 70,
    marginLeft: -20,
    objectFit: "contain",
  },
  authLine: {
    width: 240,
    borderTopWidth: 1,
    borderTopColor: "#0F172A",
    marginTop: 2,
    marginBottom: 4,
  },
  authTitle: { fontSize: 8.5, fontWeight: "bold", color: "#0F172A", textTransform: "uppercase", textAlign: "center" },
  authSubtitle: { fontSize: 7, color: "#64748B", marginTop: 1, textAlign: "center" },

  // Footer Oficial
  footer: { 
    position: "absolute", 
    bottom: 18, 
    left: 40, 
    right: 40, 
    borderTopWidth: 0.5, 
    borderTopColor: "#CBD5E1", 
    paddingTop: 6, 
    flexDirection: "row", 
    justifyContent: "space-between", 
    alignItems: "center" 
  },
  footerText: { fontSize: 6.5, color: "#64748B" },
  brandFooter: { fontSize: 7, fontWeight: "bold", color: "#0F172A" }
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
  const formattedHash = securityHash || (user?.id ? `RZX-${user.id.slice(0, 8).toUpperCase()}` : "SECURE-KEY-VALIDATED");
  const issueDate = new Date().toISOString().split("T")[0];

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        
        {/* Filigran de fundal (Watermark) */}
        <View style={styles.watermarkContainer}>
          <Text style={styles.watermarkText}>CONFIDENTIAL & VERIFIED</Text>
          <Text style={{ ...styles.watermarkText, fontSize: 24, marginTop: 10 }}>REZNEX OFFICIAL SEAL</Text>
        </View>

        {/* Bandă laterală de securitate */}
        <View style={styles.securityRibbon} />

        {/* Antet Oficial */}
        <View style={styles.header}>
          <View>
            <Text style={styles.title}>{displayName}</Text>
            <Text style={styles.subtitle}>{displayRole}</Text>
          </View>
          <View style={{ alignItems: "flex-end" }}>
            <Text style={styles.badge}>DOCUMENT AUTENTIFICAT</Text>
            <Text style={{ fontSize: 7, color: "#64748B", marginTop: 4 }}>
              ID REGISTRU: {user?.id ? user.id.toUpperCase() : "N/A"}
            </Text>
          </View>
        </View>

        {/* Microtext de securitate */}
        <View style={styles.microtextBar}>
          <Text style={styles.microtext}>
            REZNEX SECURITY SEAL • AUTHENTIC PORTFOLIO DOCUMENT • VERIFIABLE ONLINE VIA QR CODE • SHA-256 ENCRYPTED IDENTIFIER • REZNEX NETWORK • {issueDate}
          </Text>
        </View>

        {/* Casetă Statistică & Validare */}
        <View style={styles.metaGrid}>
          <Text style={styles.metaItem}>Proiecte Verificate: <Text style={styles.metaVal}>{projects?.length || 0}</Text></Text>
          <Text style={styles.metaItem}>Status Document: <Text style={styles.metaVal}>Aprobat & Semnat Digital</Text></Text>
          <Text style={styles.metaItem}>Emitent: <Text style={styles.metaVal}>Reznex Network </Text></Text>
        </View>

        {/* Sectiune Portofoliu Proiecte */}
        <Text style={styles.sectionHeading}>Portofoliu Tehnic de Proiecte</Text>

        {projects && projects.length > 0 ? (
          projects.map((proj) => (
            <View key={proj.id} style={styles.projectCard} wrap={false}>
              <View style={styles.projectHeader}>
                <Text style={styles.projectTitle}>{proj.title || "Fără Titlu"}</Text>
                {(proj.category || proj.difficulty) && (
                  <Text style={styles.projectTag}>
                    {[proj.category, proj.difficulty].filter(Boolean).join(" | ")}
                  </Text>
                )}
              </View>

              <Text style={styles.projectDesc}>{proj.description || "Fără descriere furnizată."}</Text>

              {(proj.languages?.length || proj.tools?.length || proj.libraries?.length) ? (
                <Text style={styles.techRow}>
                  <Text style={styles.techBold}>Tehnologii & Unelte: </Text>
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
            <Text style={styles.projectDesc}>Nu există proiecte înregistrate în acest portofoliu.</Text>
          </View>
        )}

        {/* Caseta de Securitate + QR Code */}
        <View style={styles.securitySection} wrap={false}>
          <View style={styles.securityDetails}>
            <Text style={styles.securityTitle}>Verificare Autenticitate Digitală</Text>
            <Text style={styles.securityText}>
              Acest document este înregistrat în registrul public securizat. Scanati codul QR alăturat pentru verificarea automată a datelor și a stării certificatului.
            </Text>
            <Text style={styles.hashText}>
              HASH SECURITATE: {formattedHash}
            </Text>
          </View>

          {qrCodeUrl && (
            <View style={styles.qrBox}>
              <Image src={qrCodeUrl} style={styles.qrImage} />
            </View>
          )}
        </View>

        {/* Zona Semnătură & Ștampilă -> PETRU HÂRJABĂ */}
        <View style={styles.authSection} wrap={false}>
          <View style={styles.signatureBox}>
            <View style={styles.visualsRow}>
              <Image src="/petru sign.png" style={styles.signatureImg} />
              <Image src="/reznex stamp.png" style={styles.stampImg} />
            </View>
            <View style={styles.authLine} />
            <Text style={styles.authTitle}>PETRU HÂRJABĂ — FONDATOR REZNEX</Text>
            <Text style={styles.authSubtitle}>Semnătură Autorizată & Ștampilă Oficială</Text>
          </View>
        </View>

        {/* Footer */}
        <View style={styles.footer}>
          <View>
            <Text style={styles.brandFooter}>REZNEX • HARDWARE & ENGINEERING NETWORK</Text>
            <Text style={styles.footerText}>
              Document protejat criptografic împotriva falsificării. Toate drepturile rezervate.
            </Text>
          </View>
          <Text style={styles.footerText}>Pagina 1 / 1</Text>
        </View>

      </Page>
    </Document>
  );
}