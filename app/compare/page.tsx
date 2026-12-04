"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { MotionConfig, motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowLeftRight, Check, ChevronDown, Plus, RotateCcw, Search, X } from "lucide-react";
import Navbar from "@/src/components/Navbar";
import Footer from "@/components/Footer";
import DiscordModal from "@/src/components/DiscordModal";
import CompareBoardIllustration from "@/components/CompareBoardIllustration";
import { useTranslations } from "@/context/LocaleContext";
import { BOARDS_DATABASE, type Microcontroller } from "@/lib/compare-boards";
import styles from "./compare.module.css";

const DEFAULT_SELECTION = ["esp32-wroom", "pico-rp2040", "arduino-uno-r3"];
type SpecKey = Exclude<keyof Microcontroller, "id" | "name" | "family">;
const GROUPS: { key: string; label: string; rows: { key: SpecKey; label: string }[] }[] = [
  { key: "performance", label: "Procesor și memorie", rows: [
    { key: "architecture", label: "Arhitectură" }, { key: "clockSpeed", label: "Frecvență" },
    { key: "flash", label: "Memorie Flash" }, { key: "ram", label: "Memorie RAM" },
  ] },
  { key: "connectivity", label: "Conectivitate", rows: [
    { key: "wifi", label: "Wi-Fi" }, { key: "bluetooth", label: "Bluetooth" }, { key: "usbNative", label: "USB nativ" },
  ] },
  { key: "hardware", label: "Pini și interfețe", rows: [
    { key: "gpio", label: "Pini GPIO" }, { key: "adcResolution", label: "Intrări analogice · ADC" },
    { key: "dac", label: "Ieșiri analogice · DAC" }, { key: "interfaces", label: "Interfețe" },
  ] },
  { key: "project", label: "În proiectul tău", rows: [
    { key: "voltage", label: "Tensiune logică" }, { key: "powerConsumption", label: "Consum" },
    { key: "priceEstimate", label: "Preț estimativ" }, { key: "recommendedFor", label: "Potrivită pentru" },
  ] },
];

export default function ComparePage() {
  const t = useTranslations();
  const reducedMotion = useReducedMotion();
  const [selectedIds, setSelectedIds] = useState(DEFAULT_SELECTION);
  const [differencesOnly, setDifferencesOnly] = useState(false);
  const [pickerOpen, setPickerOpen] = useState(false);
  const [query, setQuery] = useState("");
  const dialog = useRef<HTMLDialogElement>(null);
  const tableRegion = useRef<HTMLDivElement>(null);
  const addButton = useRef<HTMLButtonElement>(null);
  const selectedBoards = selectedIds.map(id => BOARDS_DATABASE.find(board => board.id === id)!);
  const available = BOARDS_DATABASE.filter(board => !selectedIds.includes(board.id));
  const filtered = available.filter(board => `${board.name} ${board.family}`.toLowerCase().includes(query.trim().toLowerCase()));
  const groups = GROUPS.map(group => ({ ...group, rows: group.rows.filter(row =>
    !differencesOnly || new Set(selectedBoards.map(board => JSON.stringify(board[row.key]))).size > 1
  ) })).filter(group => group.rows.length > 0);
  const selectionLabel = t("compare.selection", "{count} din 4 plăci selectate").replace("{count}", String(selectedIds.length));

  useEffect(() => {
    const element = dialog.current;
    if (!element) return;
    if (pickerOpen && !element.open) element.showModal();
    if (!pickerOpen && element.open) element.close();
  }, [pickerOpen]);

  function addBoard(id: string) {
    setSelectedIds(current => current.length < 4 && !current.includes(id) ? [...current, id] : current);
    setPickerOpen(false);
    requestAnimationFrame(() => tableRegion.current?.focus({ preventScroll: true }));
  }

  function removeBoard(id: string) {
    setSelectedIds(current => current.length > 1 ? current.filter(value => value !== id) : current);
    requestAnimationFrame(() => addButton.current?.focus({ preventScroll: true }));
  }

  function localValue(board: Microcontroller, key: SpecKey): string {
    const value = board[key];
    if (key === "wifi") return value ? t("compare.wifiYes", "Da · 2,4 GHz") : t("compare.no", "Nu");
    if (key === "dac") return value ? t("compare.dacYes", "Da · 2 canale, 8-bit") : t("compare.no", "Nu");
    if (key === "usbNative") return value ? t("compare.yes", "Da") : t("compare.usbExternal", "Cip USB–UART extern");
    if (key === "bluetooth" && value === "Nu") return t("compare.no", "Nu");
    if (key === "gpio" && board.id === "esp32-wroom") return t("compare.board.esp32-wroom.gpio", "26 pini GPIO utilizabili (GPIO6–11 legați la flash)");
    if (key === "gpio") return String(value);
    if (key === "priceEstimate") return String(value).replace("lei", t("compare.currency", "lei"));
    if (Array.isArray(value)) return value.map(item => {
      if (item === "PIO (8 stări)") return t("compare.pio", "PIO (8 stări)");
      if (item === "SPI (2 utilizabile)") return t("compare.spiUsable", "SPI (2 utilizabile)");
      if (item === "TWAI (necesită transceiver CAN extern)") return t("compare.twaiTransceiver", "TWAI (necesită transceiver CAN extern)");
      return item;
    }).join(" · ");
    return t(`compare.board.${board.id}.${key}`, String(value));
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className={styles.page}>
        <Navbar />
        <main className={styles.main}>
          <Link href="/resurse" className={styles.back}><ArrowLeft size={16} aria-hidden="true" />{t("compare.resources", "Resurse")}</Link>
          <motion.header className={styles.hero} initial={{ opacity: 0, y: reducedMotion ? 0 : 12 }} animate={{ opacity: 1, y: 0 }} transition={{ type: "spring", stiffness: 180, damping: 28 }}>
            <p className={styles.eyebrow}><span aria-hidden="true" />{t("compare.eyebrow", "Comparator de microcontrolere")}</p>
            <h1>{t("compare.heading", "Compară plăcile.")}<span>{t("compare.headingAccent", "Alege pentru proiectul tău.")}</span></h1>
            <p className={styles.intro}>{t("compare.intro", "De la prima idee la următorul prototip. Pune până la patru plăci alături și vezi ce le diferențiază.")}</p>
            <a href="#comparison" className={styles.heroLink}>{t("compare.explore", "Explorează diferențele")}<ChevronDown size={16} aria-hidden="true" /></a>
          </motion.header>

          <section id="comparison" className={styles.comparison} aria-label={t("compare.tableLabel", "Comparația plăcilor selectate")}>
            <div className={styles.toolbar}>
              <div className={styles.selectionInfo}><h2>{t("compare.yourSelection", "Selecția ta")}</h2><p role="status" aria-live="polite">{selectionLabel}</p></div>
              <div className={styles.controls}>
                <label className={styles.toggle}>
                  <input type="checkbox" role="switch" checked={differencesOnly} onChange={event => setDifferencesOnly(event.target.checked)} />
                  <span className={styles.switchTrack} aria-hidden="true"><span /></span>
                  {t("compare.onlyDifferences", "Doar diferențele")}
                </label>
                <button type="button" className={styles.reset} onClick={() => { setSelectedIds(DEFAULT_SELECTION); setDifferencesOnly(false); }} aria-label={t("compare.reset", "Resetează selecția")} title={t("compare.reset", "Resetează selecția")}><RotateCcw size={17} aria-hidden="true" /></button>
                <button ref={addButton} type="button" className={styles.add} disabled={selectedIds.length === 4} onClick={() => { setQuery(""); setPickerOpen(true); }}>
                  <Plus size={17} aria-hidden="true" />{t(selectedIds.length === 4 ? "compare.full" : "compare.add", selectedIds.length === 4 ? "4 plăci selectate" : "Adaugă o placă")}
                </button>
              </div>
            </div>
            <p className={styles.scrollHint}><ArrowLeftRight size={15} aria-hidden="true" />{t("compare.scrollHint", "Glisează tabelul pentru a vedea toate plăcile.")}</p>
            <div ref={tableRegion} className={styles.tableRegion} tabIndex={0} role="region" aria-label={t("compare.tableLabel", "Comparația plăcilor selectate")}>
              <table className={styles.table} style={{ minWidth: `calc(var(--label-width) + ${selectedBoards.length} * var(--board-width))` }}>
                <caption className="sr-only">{t("compare.tableCaption", "Specificații tehnice, conectivitate și aplicații pentru plăcile selectate.")}</caption>
                <colgroup><col style={{ width: "var(--label-width)" }} />{selectedBoards.map(board => <col key={board.id} />)}</colgroup>
                <thead>
                  <tr>
                    <td className={styles.corner}><span>{t("compare.sideBySide", "Fiecare detaliu.\nAlături.")}</span><p>{t("compare.changeHint", "Poți schimba placa din selector.")}</p></td>
                    {selectedBoards.map(board => <th key={board.id} scope="col" className={styles.product}>
                      <div className={styles.productTop}><span className={styles.family}>{board.family}</span>
                        <button type="button" disabled={selectedIds.length === 1} onClick={() => removeBoard(board.id)} className={styles.remove} aria-label={t("compare.remove", "Elimină {name}").replace("{name}", board.name)}><X size={15} aria-hidden="true" /></button>
                      </div>
                      <div className={styles.boardArt}><CompareBoardIllustration family={board.family} boardId={board.id} /></div>
                      <span className={styles.boardName}>{board.name}</span>
                      <label className={styles.selectWrap}><span className="sr-only">{t("compare.replace", "Schimbă {name}").replace("{name}", board.name)}</span>
                        <select value={board.id} onChange={event => {
                          const nextId = event.target.value;
                          setSelectedIds(current => current.includes(nextId) ? current : current.map(id => id === board.id ? nextId : id));
                        }}>{BOARDS_DATABASE.map(option => <option key={option.id} value={option.id} disabled={option.id !== board.id && selectedIds.includes(option.id)}>{option.name}</option>)}</select>
                        <ChevronDown size={14} aria-hidden="true" />
                      </label>
                    </th>)}
                  </tr>
                </thead>
                  {groups.map(group => <tbody key={group.key}>
                    <tr className={styles.sectionRow}><th scope="rowgroup" colSpan={selectedBoards.length + 1}><span>{t(`compare.group.${group.key}`, group.label)}</span></th></tr>
                    {group.rows.map(row => <tr key={row.key} className={styles.specRow}>
                      <th scope="row">{t(`compare.spec.${row.key}`, row.label)}</th>
                      {selectedBoards.map(board => <td key={board.id} className={row.key === "clockSpeed" || row.key === "priceEstimate" ? styles.emphasis : undefined}>
                        {typeof board[row.key] === "boolean" && board[row.key] === true
                          ? <span className={styles.supported}><Check size={16} aria-hidden="true" />{localValue(board, row.key)}</span>
                          : localValue(board, row.key)}
                      </td>)}
                    </tr>)}
                  </tbody>)}
              </table>
            </div>
            {groups.length === 0 && <div className={styles.empty} role="status"><h3>{t("compare.noDifferences", "Mai adaugă o placă pentru a vedea diferențele.")}</h3><button type="button" onClick={() => setDifferencesOnly(false)}>{t("compare.showAll", "Arată toate specificațiile")}</button></div>}
            <div className={styles.bottomNote}><span>{t("compare.catalogCount", "6 plăci. Un singur loc pentru comparație.")}</span><Link href="/learn">{t("compare.learn", "Învață să le folosești")}<ArrowLeftRight size={15} aria-hidden="true" /></Link></div>
          </section>
        </main>
        <Footer />
        <DiscordModal />

        <dialog ref={dialog} className={styles.dialog} aria-labelledby="board-picker-title" onClose={() => setPickerOpen(false)} onCancel={() => setPickerOpen(false)}
          onKeyDown={event => { if (event.key === "Escape") { event.preventDefault(); event.stopPropagation(); setPickerOpen(false); } }}
          onClick={event => { if (event.target === event.currentTarget) setPickerOpen(false); }}>
          <motion.div className={styles.picker} initial={false} animate={{ opacity: pickerOpen ? 1 : 0, y: reducedMotion || pickerOpen ? 0 : 8 }} transition={{ type: "spring", stiffness: 340, damping: 36 }}>
            <div className={styles.pickerHeading}><div><p>{t("compare.pickerEyebrow", "Plăci disponibile")}</p><h2 id="board-picker-title">{t("compare.add", "Adaugă o placă")}</h2></div><button type="button" className={styles.close} onClick={() => setPickerOpen(false)} aria-label={t("compare.close", "Închide selectorul")}><X size={20} aria-hidden="true" /></button></div>
            <label className={styles.search}><Search size={18} aria-hidden="true" /><span className="sr-only">{t("compare.searchLabel", "Caută o placă")}</span><input type="search" value={query} onChange={event => setQuery(event.target.value)} placeholder={t("compare.searchPlaceholder", "Nume sau familie de procesoare")} /></label>
            <div className={styles.options}>
              {filtered.map(board => <button type="button" key={board.id} className={styles.option} onClick={() => addBoard(board.id)}>
                <span className={styles.optionArt}><CompareBoardIllustration family={board.family} boardId={board.id} /></span>
                <span className={styles.optionText}><strong>{board.name}</strong><span>{board.family} · {board.clockSpeed} · {board.flash} Flash</span></span>
                <Plus size={19} aria-hidden="true" />
              </button>)}
              {filtered.length === 0 && <div className={styles.pickerEmpty} role="status"><p>{t("compare.noResults", "Nicio placă nu corespunde căutării.")}</p><button type="button" onClick={() => setQuery("")}>{t("compare.clearSearch", "Șterge căutarea")}</button></div>}
            </div>
          </motion.div>
        </dialog>
      </div>
    </MotionConfig>
  );
}
