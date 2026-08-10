"use client";

import { Document, Page, Text, View, StyleSheet, Image } from "@react-pdf/renderer";

const styles = StyleSheet.create({
  page: { 
    paddingTop: 35, 
    paddingBottom: 40, 
    paddingHorizontal: 40, 
    backgroundColor: "#FFFFFF", 
    fontFamily: "Helvetica" 
  },
  
  // Header oficial
  header: { 
    flexDirection: "row", 
    justifyContent: "space-between", 
    alignItems: "flex-end",
    borderBottomWidth: 1.5, 
    borderBottomColor: "#111111", 
    paddingBottom: 10, 
    marginBottom: 15 
  },
  title: { fontSize: 18, fontWeight: "bold", color: "#111111", textTransform: "uppercase", letterSpacing: 0.5 },
  subtitle: { fontSize: 8.5, color: "#555555", marginTop: 2 },
  badge: { 
    borderWidth: 1, 
    borderColor: "#111111", 
    paddingHorizontal: 6, 
    paddingVertical: 3, 
    fontSize: 7, 
    color: "#111111", 
    fontWeight: "bold", 
    textTransform: "uppercase"
  },

  // Casetă metadate
  metaGrid: { 
    flexDirection: "row", 
    justifyContent: "space-between", 
    backgroundColor: "#F8F9FA", 
    borderWidth: 1, 
    borderColor: "#E2E8F0", 
    padding: 8, 
    marginBottom: 15 
  },
  metaItem: { fontSize: 8, color: "#64748B" },
  metaVal: { fontWeight: "bold", color: "#0F172A" },

  // Sectiune Portofoliu
  sectionHeading: { 
    fontSize: 9.5, 
    fontWeight: "bold", 
    color: "#0F172A", 
    textTransform: "uppercase", 
    letterSpacing: 1, 
    marginBottom: 10,
    borderBottomWidth: 0.5,
    borderBottomColor: "#CBD5E1",
    paddingBottom: 4
  },
  
  // Card Proiect
  projectCard: { 
    marginBottom: 10, 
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

  // BLOC SEMNATURA & STAMPILA (Pozitionat Curat Pe Mijloc Jos)
  authSection: {
    marginTop: 25,
    alignItems: "center",
    justifyContent: "center",
    width: "100%",
  },
  signatureBox: {
    width: 260,
    alignItems: "center",
    justifyContent: "center",
  },
  visualsRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: -8,
  },
  signatureImg: {
    width: 100,
    height: 45,
    objectFit: "contain",
  },
  stampImg: {
    width: 65,
    height: 65,
    marginLeft: -15,
    objectFit: "contain",
  },
  authLine: {
    width: 220,
    borderTopWidth: 1,
    borderTopColor: "#0F172A",
    marginTop: 2,
    marginBottom: 4,
  },
  authTitle: { fontSize: 8, fontWeight: "bold", color: "#0F172A", textTransform: "uppercase", textAlign: "center" },
  authSubtitle: { fontSize: 7, color: "#64748B", marginTop: 1, textAlign: "center" },

  // Footer
  footer: { 
    position: "absolute", 
    bottom: 20, 
    left: 40, 
    right: 40, 
    borderTopWidth: 0.5, 
    borderTopColor: "#E2E8F0", 
    paddingTop: 6, 
    flexDirection: "row", 
    justifyContent: "space-between", 
    alignItems: "center" 
  },
  footerText: { fontSize: 6.5, color: "#94A3B8" },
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
  full_name: string;
  role?: string;
}

interface PortfolioPDFProps {
  user: UserProfile;
  projects: Project[];
  qrCodeUrl?: string;
  securityHash?: string;
}

export default function PortfolioPDF({ user, projects = [], qrCodeUrl, securityHash }: PortfolioPDFProps) {
  return (
    <Document>
      <Page size="A4" style={styles.page}>
        
        {/* Antet */}
        <View style={styles.header}>
          <View>
            <Text style={styles.title}>{user?.full_name || "Utilizator Reznex"}</Text>
            <Text style={styles.subtitle}>{user?.role || "Inginer / Maker Reznex"}</Text>
          </View>
          <View style={{ alignItems: "flex-end" }}>
            <Text style={styles.badge}>DOCUMENT OFICIAL REZNEX</Text>
            <Text style={{ fontSize: 7, color: "#64748B", marginTop: 4 }}>
              ID: {user?.id ? user.id.toUpperCase() : "N/A"}
            </Text>
          </View>
        </View>

        {/* Casetă Statistica */}
        <View style={styles.metaGrid}>
          <Text style={styles.metaItem}>Proiecte Verificate: <Text style={styles.metaVal}>{projects?.length || 0}</Text></Text>
          <Text style={styles.metaItem}>Status: <Text style={styles.metaVal}>Aprobat si Autentificat</Text></Text>
          <Text style={styles.metaItem}>Emitent: <Text style={styles.metaVal}>Reznex Network</Text></Text>
        </View>

        {/* Portofoliu */}
        <Text style={styles.sectionHeading}>Portofoliu Tehnic de Proiecte</Text>

        {projects && projects.length > 0 ? (
          projects.map((proj) => (
            <View key={proj.id} style={styles.projectCard} wrap={false}>
              <View style={styles.projectHeader}>
                <Text style={styles.projectTitle}>{proj.title || "Fara Titlu"}</Text>
                {(proj.category || proj.difficulty) && (
                  <Text style={styles.projectTag}>
                    {[proj.category, proj.difficulty].filter(Boolean).join(" | ")}
                  </Text>
                )}
              </View>

              <Text style={styles.projectDesc}>{proj.description || "Fara descriere furnizata."}</Text>

              {(proj.languages?.length || proj.tools?.length || proj.libraries?.length) ? (
                <Text style={styles.techRow}>
                  <Text style={styles.techBold}>Tehnologii Utilizate: </Text>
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
            <Text style={styles.projectDesc}>Nu exista proiecte inregistrate in acest portofoliu.</Text>
          </View>
        )}

        {/* Zona Semnatura & Stampila pe Centru */}
        <View style={styles.authSection} wrap={false}>
          <View style={styles.signatureBox}>
            <View style={styles.visualsRow}>
              {/* Asigura-te ca imaginea semnaturii este convertita in PNG sau JPG */}
              <Image src="/petru sign.png" style={styles.signatureImg} />
              <Image src="/reznex stamp.png" style={styles.stampImg} />
            </View>
            <View style={styles.authLine} />
            <Text style={styles.authTitle}>PETRU — FONDATOR REZNEX</Text>
            <Text style={styles.authSubtitle}>Semnatura Autorizata & Stampila Oficiala</Text>
          </View>
        </View>

        {/* Footer Jos */}
        <View style={styles.footer}>
          <View>
            <Text style={styles.brandFooter}>REZNEX • HARDWARE & ENGINEERING NETWORK</Text>
            <Text style={styles.footerText}>
              Verificabil digital. HASH: {securityHash || "SECURE-KEY-VERIFIED"}
            </Text>
          </View>
          {qrCodeUrl && <Image src={qrCodeUrl} style={{ width: 26, height: 26 }} />}
        </View>

      </Page>
    </Document>
  );
}