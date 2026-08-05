export interface Repeater {
  id: string;
  callsign: string;   // Indicativ (ex: YO3A)
  city: string;       // Oraș / Vârf munte
  county: string;     // Județ
  freqRx: string;     // Frecvență Recepție (MHz)
  freqTx: string;     // Frecvență Emisie (MHz)
  shift: string;      // Offset (ex: -0.600 MHz)
  ctcss: string;      // Subton (ex: 88.5 Hz)
  type: "RoLink" | "DMR" | "Analog" | "Tetra" | "C4FM";
  status: "active" | "maintenance";
}

export const RomanianRepeaters: Repeater[] = [
  // --- BUCUREȘTI & ILFOV ---
  { id: "1", callsign: "YO3A", city: "București (Vf. Vlădeasa)", county: "București", freqRx: "145.600", freqTx: "145.000", shift: "-0.600", ctcss: "88.5", type: "RoLink", status: "active" },
  { id: "2", callsign: "YO3B", city: "București (Palat Parl.)", county: "București", freqRx: "438.800", freqTx: "431.200", shift: "-7.600", ctcss: "88.5", type: "RoLink", status: "active" },
  { id: "3", callsign: "YO3C", city: "București (Titan)", county: "București", freqRx: "439.000", freqTx: "429.600", shift: "-9.400", ctcss: "103.5", type: "DMR", status: "active" },
  
  // --- PRAHOVA, BRAȘOV & ZONA MONTANĂ ---
  { id: "4", callsign: "YO9C", city: "Vf. Coștila (Bucegi - 2490m)", county: "Prahova", freqRx: "438.800", freqTx: "431.200", shift: "-7.600", ctcss: "88.5", type: "RoLink", status: "active" },
  { id: "5", callsign: "YO6A", city: "Brașov (Vf. Tâmpa)", county: "Brașov", freqRx: "438.950", freqTx: "431.350", shift: "-7.600", ctcss: "88.5", type: "RoLink", status: "active" },
  { id: "6", callsign: "YO6B", city: "Poiana Brașov (Vf. Postăvaru)", county: "Brașov", freqRx: "145.725", freqTx: "145.125", shift: "-0.600", ctcss: "88.5", type: "Analog", status: "active" },
  { id: "7", callsign: "YO9A", city: "Ploiești", county: "Prahova", freqRx: "145.675", freqTx: "145.075", shift: "-0.600", ctcss: "88.5", type: "RoLink", status: "active" },

  // --- MOLDOVA ---
  { id: "8", callsign: "YO8A", city: "Ceahlău (Vf. Toaca - 1900m)", county: "Neamț", freqRx: "439.000", freqTx: "429.600", shift: "-9.400", ctcss: "103.5", type: "DMR", status: "active" },
  { id: "9", callsign: "YO8B", city: "Iași (Bucium)", county: "Iași", freqRx: "145.625", freqTx: "145.025", shift: "-0.600", ctcss: "103.5", type: "RoLink", status: "active" },
  { id: "10", callsign: "YO8C", city: "Suceava (Rarău)", county: "Suceava", freqRx: "145.700", freqTx: "145.100", shift: "-0.600", ctcss: "103.5", type: "Analog", status: "active" },
  { id: "11", callsign: "YO8D", city: "Bacău", county: "Bacău", freqRx: "438.900", freqTx: "431.300", shift: "-7.600", ctcss: "103.5", type: "RoLink", status: "active" },

  // --- TRANSILVANIA, BANAT & MARAMUREȘ ---
  { id: "12", callsign: "YO5B", city: "Cluj-Napoca (Feleac)", county: "Cluj", freqRx: "145.750", freqTx: "145.150", shift: "-0.600", ctcss: "77.0", type: "Analog", status: "active" },
  { id: "13", callsign: "YO5C", city: "Oradea", county: "Bihor", freqRx: "439.100", freqTx: "431.500", shift: "-7.600", ctcss: "103.5", type: "DMR", status: "active" },
  { id: "14", callsign: "YO5D", city: "Sibiu (Păltiniș)", county: "Sibiu", freqRx: "145.650", freqTx: "145.050", shift: "-0.600", ctcss: "77.0", type: "RoLink", status: "active" },
  { id: "15", callsign: "YO2D", city: "Timișoara", county: "Timiș", freqRx: "145.625", freqTx: "145.025", shift: "-0.600", ctcss: "88.5", type: "Analog", status: "active" },
  { id: "16", callsign: "YO2A", city: "Arad", county: "Arad", freqRx: "438.850", freqTx: "431.250", shift: "-7.600", ctcss: "88.5", type: "RoLink", status: "active" },
  { id: "17", callsign: "YO5E", city: "Baia Mare (MOGOȘA)", county: "Maramureș", freqRx: "438.875", freqTx: "431.275", shift: "-7.600", ctcss: "77.0", type: "RoLink", status: "active" },

  // --- OLTENIA, MUNTENIA & DOBROGEA ---
  { id: "18", callsign: "YO7A", city: "Craiova", county: "Dolj", freqRx: "145.650", freqTx: "145.050", shift: "-0.600", ctcss: "88.5", type: "RoLink", status: "active" },
  { id: "19", callsign: "YO7B", city: "Pitești", county: "Argeș", freqRx: "145.7375", freqTx: "145.1375", shift: "-0.600", ctcss: "88.5", type: "Analog", status: "active" },
  { id: "20", callsign: "YO4A", city: "Constanța", county: "Constanța", freqRx: "145.700", freqTx: "145.100", shift: "-0.600", ctcss: "88.5", type: "Analog", status: "active" },
  { id: "21", callsign: "YO4B", city: "Galați", county: "Galați", freqRx: "438.925", freqTx: "431.325", shift: "-7.600", ctcss: "88.5", type: "RoLink", status: "active" },
  { id: "22", callsign: "YO4C", city: "Tulcea (Topolog)", county: "Tulcea", freqRx: "145.625", freqTx: "145.025", shift: "-0.600", ctcss: "88.5", type: "RoLink", status: "active" }
];