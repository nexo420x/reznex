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
import { useTranslations } from "@/context/LocaleContext";

// Înregistrăm fontul Roboto cu suport Latin Extended (diacritice românești کامل: ă, â, î, ș, ț, Ș, Ț)
Font.register({
  family: "Roboto",
  fonts: [
    {
      src: "https://cdnjs.cloudflare.com/ajax/libs/pdfmake/0.1.66/fonts/Roboto/Roboto-Regular.ttf",
      fontWeight: "normal",
    },
    {
      src: "https://cdnjs.cloudflare.com/ajax/libs/pdfmake/0.1.66/fonts/Roboto/Roboto-Medium.ttf",
      fontWeight: "bold",
    },
  ],
});

export interface SpecItemData {
  id: string;
  slug?: string;
  title: string;
  type: "project" | "antenna";
  description?: string;
  authorName?: string;
  authorUsername?: string;
  category?: string;
  location?: string;
  frequency?: string;
  band?: string;
  antennaType?: string;
  difficulty?: string;
  duration?: string;
  materials?: string[];
  tools?: string[];
  components?: string[];
  imageUrl?: string;
  createdAt?: string;
}

interface TechnicalSpecPDFProps {
  item: SpecItemData;
  qrCodeUrl?: string;
  securityHash?: string;
}

const styles = StyleSheet.create({
  page: {
    padding: 32,
    fontSize: 9,
    fontFamily: "Roboto",
    backgroundColor: "#FFFFFF",
    color: "#0F172A",
  },
  headerContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderBottomWidth: 2,
    borderBottomColor: "#E2E8F0",
    borderBottomStyle: "solid",
    paddingBottom: 14,
    marginBottom: 16,
  },
  brandBox: {
    flexDirection: "column",
  },
  logoText: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#0F172A",
    letterSpacing: -0.5,
  },
  accentDot: {
    color: "#D97706",
  },
  subtitleText: {
    fontSize: 8,
    color: "#64748B",
    marginTop: 2,
    textTransform: "uppercase",
    letterSpacing: 1,
  },
  docTypeBadge: {
    backgroundColor: "#FEF3C7",
    borderWidth: 1,
    borderColor: "#FCD34D",
    borderRadius: 6,
    paddingHorizontal: 10,
    paddingVertical: 5,
    alignItems: "flex-end",
  },
  docTypeTitle: {
    fontSize: 8,
    fontWeight: "bold",
    color: "#78350F",
    textTransform: "uppercase",
  },
  docIdText: {
    fontSize: 7,
    color: "#92400E",
    marginTop: 2,
  },

  // Main Banner
  titleSection: {
    marginBottom: 16,
    backgroundColor: "#F8FAFC",
    borderRadius: 8,
    padding: 14,
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
  categoryBadge: {
    fontSize: 8,
    fontWeight: "bold",
    color: "#D97706",
    textTransform: "uppercase",
    marginBottom: 4,
  },
  itemTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#0F172A",
    marginBottom: 6,
  },
  metaRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  metaItem: {
    fontSize: 8,
    color: "#475569",
  },
  metaBold: {
    fontWeight: "bold",
    color: "#0F172A",
  },

  // Layout Columns
  bodyGrid: {
    flexDirection: "row",
    gap: 16,
  },
  colLeft: {
    flex: 1.4,
  },
  colRight: {
    flex: 1,
  },

  // Section Box
  sectionBox: {
    marginBottom: 14,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    borderRadius: 8,
    padding: 12,
    backgroundColor: "#FFFFFF",
  },
  sectionHeading: {
    fontSize: 10,
    fontWeight: "bold",
    color: "#0F172A",
    borderBottomWidth: 1,
    borderBottomColor: "#F1F5F9",
    paddingBottom: 6,
    marginBottom: 8,
    textTransform: "uppercase",
  },

  // Spec Table
  tableRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    paddingVertical: 4,
    borderBottomWidth: 1,
    borderBottomColor: "#F1F5F9",
    minHeight: 18,
  },
  tableLabel: {
    width: "38%",
    fontSize: 7.5,
    color: "#64748B",
    paddingRight: 4,
  },
  tableValue: {
    width: "62%",
    fontSize: 7.5,
    fontWeight: "bold",
    color: "#0F172A",
    textAlign: "right",
    lineHeight: 1.3,
  },

  // Description text
  descText: {
    fontSize: 8,
    lineHeight: 1.4,
    color: "#334155",
  },

  // Cover Image
  imageContainer: {
    width: "100%",
    height: 160,
    borderRadius: 8,
    marginBottom: 14,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "#CBD5E1",
  },
  coverImage: {
    width: "100%",
    height: "100%",
    objectFit: "cover",
  },

  // Chips
  chipContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 4,
    marginTop: 4,
  },
  chip: {
    backgroundColor: "#F1F5F9",
    borderWidth: 1,
    borderColor: "#E2E8F0",
    borderRadius: 4,
    paddingHorizontal: 6,
    paddingVertical: 3,
    fontSize: 7.5,
    color: "#334155",
  },

  // Verification & Footer Section
  footerBox: {
    marginTop: "auto",
    borderTopWidth: 1,
    borderTopColor: "#E2E8F0",
    paddingTop: 12,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  qrContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  qrImage: {
    width: 48,
    height: 48,
    borderRadius: 4,
  },
  qrTextGroup: {
    flexDirection: "column",
  },
  qrTitle: {
    fontSize: 8,
    fontWeight: "bold",
    color: "#0F172A",
  },
  qrSubtitle: {
    fontSize: 7,
    color: "#64748B",
    marginTop: 1,
  },
  footerRight: {
    alignItems: "flex-end",
  },
  footerStamp: {
    fontSize: 7.5,
    fontWeight: "bold",
    color: "#D97706",
    textTransform: "uppercase",
  },
  footerNotice: {
    fontSize: 6.5,
    color: "#94A3B8",
    marginTop: 2,
  },
});

export default function TechnicalSpecPDF({
  item,
  qrCodeUrl,
  securityHash = "RZX-SPEC-8821",
}: TechnicalSpecPDFProps) {
  const t = useTranslations();
  const formattedDate = item.createdAt
    ? new Date(item.createdAt).toLocaleDateString("ro-RO", {
        day: "numeric",
        month: "long",
        year: "numeric",
      })
    : new Date().toLocaleDateString("ro-RO");

  const itemSlug = item.slug || item.id || "";
  const pagePath = item.type === "antenna" ? `antene/${itemSlug}` : `projects/${itemSlug}`;
  const fullPageUrl = `https://reznex.ro/${pagePath}`;

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        {/* HEADER */}
        <View style={styles.headerContainer}>
          <View style={styles.brandBox}>
            <Text style={styles.logoText}>
              REZNEX ENGINEERING NETWORK<Text style={styles.accentDot}></Text>
            </Text>
            <Text style={styles.subtitleText}>
              {t("pdf.makerPlatform", "Platforma Makerilor & Radioamatorilor din România")}
            </Text>
          </View>

          <View style={styles.docTypeBadge}>
            <Text style={styles.docTypeTitle}>
              {t("pdf.officialSpec", "Fișă Tehnică Oficială")} — {item.type === "antenna" ? t("pdf.rfStation", "Stație RF") : t("pdf.project", "Proiect")}
            </Text>
            <Text style={styles.docIdText}>{t("pdf.securityCode", "COD SIGURANȚĂ")}: {securityHash}</Text>
          </View>
        </View>

        {/* TITLU PROIECT / ANTENĂ */}
        <View style={styles.titleSection}>
          <Text style={styles.categoryBadge}>
            {item.type === "antenna"
              ? `${t("pdf.antennaRf", "Antenă & Stație RF")} — ${item.antennaType || t("pdf.radioSystem", "Sistem Radio")}`
              : `${t("pdf.hardwareProject", "Proiect Hardware")} — ${item.category || t("pdf.general", "General")}`}
          </Text>
          <Text style={styles.itemTitle}>{item.title}</Text>
          <View style={styles.metaRow}>
            <Text style={styles.metaItem}>
              {t("pdf.author", "Autor")}: <Text style={styles.metaBold}>{item.authorName || t("pdf.member", "Membru Reznex")}</Text>
            </Text>
            <Text style={styles.metaItem}>
              {t("pdf.published", "Publicat")}: <Text style={styles.metaBold}>{formattedDate}</Text>
            </Text>
            {item.location && (
              <Text style={styles.metaItem}>
                {t("pdf.location", "Amplasare")}: <Text style={styles.metaBold}>{item.location}</Text>
              </Text>
            )}
          </View>
        </View>

        {/* CORP PRINCIPAL — 2 COLOANE */}
        <View style={styles.bodyGrid}>
          {/* COLOANA STÂNGA: DESCRIERE & POZĂ */}
          <View style={styles.colLeft}>
            {item.imageUrl && (
              <View style={styles.imageContainer}>
                <Image src={item.imageUrl} style={styles.coverImage} />
              </View>
            )}

            <View style={styles.sectionBox}>
              <Text style={styles.sectionHeading}>{t("pdf.descriptionDetails", "Descriere Tehnică & Detalii Operare")}</Text>
              <Text style={styles.descText}>
                {item.description || t("pdf.noDescription", "Nicio descriere tehnică adăugată.")}
              </Text>
            </View>
          </View>

          {/* COLOANA DREAPTA: SPECIFICAȚII TEHNICE */}
          <View style={styles.colRight}>
            <View style={styles.sectionBox}>
              <Text style={styles.sectionHeading}>{t("pdf.technicalParameters", "Parametri Tehnici")}</Text>

              {item.type === "antenna" ? (
                <>
                  {item.antennaType && (
                    <View style={styles.tableRow}>
                      <Text style={styles.tableLabel}>{t("pdf.antennaType", "Tip Antenă")}:</Text>
                      <Text style={styles.tableValue}>{item.antennaType}</Text>
                    </View>
                  )}
                  {item.frequency && (
                    <View style={styles.tableRow}>
                      <Text style={styles.tableLabel}>{t("pdf.operatingFrequency", "Frecvență Operare")}:</Text>
                      <Text style={styles.tableValue}>{item.frequency}</Text>
                    </View>
                  )}
                  {item.band && (
                    <View style={styles.tableRow}>
                      <Text style={styles.tableLabel}>{t("pdf.rfBand", "Bandă RF")}:</Text>
                      <Text style={styles.tableValue}>{item.band}</Text>
                    </View>
                  )}
                  {item.location && (
                    <View style={styles.tableRow}>
                      <Text style={styles.tableLabel}>{t("pdf.location", "Amplasare / Locație")}:</Text>
                      <Text style={styles.tableValue}>{item.location}</Text>
                    </View>
                  )}
                </>
              ) : (
                <>
                  {item.category && (
                    <View style={styles.tableRow}>
                      <Text style={styles.tableLabel}>{t("pdf.category", "Categorie")}:</Text>
                      <Text style={styles.tableValue}>{item.category}</Text>
                    </View>
                  )}
                  {item.difficulty && (
                    <View style={styles.tableRow}>
                      <Text style={styles.tableLabel}>{t("pdf.difficulty", "Dificultate")}:</Text>
                      <Text style={styles.tableValue}>{item.difficulty}</Text>
                    </View>
                  )}
                  {item.duration && (
                    <View style={styles.tableRow}>
                      <Text style={styles.tableLabel}>{t("pdf.estimatedTime", "Timp Estimat")}:</Text>
                      <Text style={styles.tableValue}>{item.duration}</Text>
                    </View>
                  )}
                </>
              )}
            </View>

            {/* MATERIALE / UNELTE / COMPONENTE DACA EXISTA */}
            {Array.isArray(item.materials) && item.materials.length > 0 && (
              <View style={styles.sectionBox}>
                <Text style={styles.sectionHeading}>{t("pdf.materialsTools", "Materiale & Ustensile")}</Text>
                <View style={styles.chipContainer}>
                  {item.materials.map((m, idx) => (
                    <Text key={idx} style={styles.chip}>
                      {m}
                    </Text>
                  ))}
                </View>
              </View>
            )}

            {Array.isArray(item.tools) && item.tools.length > 0 && (
              <View style={styles.sectionBox}>
                <Text style={styles.sectionHeading}>{t("pdf.requiredTools", "Unelte Necesare")}</Text>
                <View style={styles.chipContainer}>
                  {item.tools.map((t, idx) => (
                    <Text key={idx} style={styles.chip}>
                      {t}
                    </Text>
                  ))}
                </View>
              </View>
            )}
          </View>
        </View>

        {/* FOOTER & COD QR PAGINĂ ANTENĂ / PROIECT */}
        <View style={styles.footerBox}>
          <View style={styles.qrContainer}>
            {qrCodeUrl && <Image src={qrCodeUrl} style={styles.qrImage} />}
            <View style={styles.qrTextGroup}>
              <Text style={styles.qrTitle}>
                {item.type === "antenna" ? t("pdf.antennaPage", "Pagina Antenei pe Reznex.ro") : t("pdf.projectPage", "Pagina Proiectului pe Reznex.ro")}
              </Text>
              <Text style={styles.qrSubtitle}>{t("pdf.scanQr", "Scanează codul QR pentru a accesa pagina oficială")}</Text>
              <Text style={styles.qrSubtitle}>{fullPageUrl}</Text>
            </View>
          </View>

          <View style={styles.footerRight}>
            <Text style={styles.footerStamp}>{t("pdf.verifiedDocument", "DOCUMENT VERIFICAT — REZNEX PLATFORM")}</Text>
            <Text style={styles.footerNotice}>
              REZNEX ENGINEERING NETWORK © {new Date().getFullYear()}
            </Text>
          </View>
        </View>
      </Page>
    </Document>
  );
}
