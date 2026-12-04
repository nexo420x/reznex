import Image from "next/image";

const BOARD_ARTWORK: Record<string, { src: string; width: number; height: number }> = {
  "esp32-wroom": { src: "/esp32.svg", width: 787, height: 388 },
  "arduino-uno-r3": { src: "/Arduino.svg", width: 285, height: 209 },
};

/** Decorative PCB illustration, not a product photograph or pinout. */
export default function CompareBoardIllustration({ family, boardId }: { family: string; boardId: string }) {
  if (boardId === "pico-rp2040") {
    return (
      <svg aria-hidden="true" focusable="false" viewBox="1065 195 375 925">
        <use href="/Raspberry-Pi-Pico.svg#Picoboard_Icon" />
      </svg>
    );
  }

  const artwork = BOARD_ARTWORK[boardId];

  if (artwork) {
    return <Image src={artwork.src} width={artwork.width} height={artwork.height} alt="" unoptimized />;
  }

  const narrow = family === "RP2040" || family === "STM32";
  const width = narrow ? 62 : 90;
  const left = (160 - width) / 2;
  const color = family === "RP2040" ? "#25775b" : family === "AVR" ? "#247f94" : family === "STM32" ? "#385e96" : "#30363b";
  return (
    <svg aria-hidden="true" focusable="false" viewBox="0 0 160 180" fill="none">
      <ellipse cx="80" cy="166" rx={width / 2 + 7} ry="5" fill="black" opacity=".09" />
      <rect x={left} y="15" width={width} height="144" rx="8" fill={color} stroke="#ffffff" strokeOpacity=".2" />
      <rect x={left + 3} y="18" width={width - 6} height="138" rx="6" stroke="white" strokeOpacity=".12" />
      {Array.from({ length: 12 }, (_, i) => <g key={i}>
        <rect x={left - 4} y={30 + i * 10} width="8" height="4" rx="1" fill="#d3ba7b" />
        <rect x={left + width - 4} y={30 + i * 10} width="8" height="4" rx="1" fill="#d3ba7b" />
        <path d={`M${left + 8} ${32 + i * 10}H${65 - i % 3 * 3}M${left + width - 8} ${32 + i * 10}H${95 + i % 3 * 3}`} stroke="#d1e6d4" strokeOpacity=".22" strokeWidth=".8" />
      </g>)}
      <rect x="68" y="11" width="24" height="18" rx="3" fill="#c8cdd0" stroke="#e9edef" />
      <rect x="72" y="12" width="16" height="6" rx="2" fill="#363b41" />
      {family === "ESP32" ? <>
        <rect x="57" y="38" width="46" height="58" rx="3" fill="#b8bcbf" stroke="#d8dddf" />
        <path d="M63 48H97M63 53H88M63 83H97M63 87H90" stroke="#747d83" strokeWidth="1.5" />
        <rect x="68" y="60" width="24" height="15" rx="1" stroke="#838b91" />
      </> : <>
        <rect x="62" y="61" width="36" height="36" rx="3" fill="#20272b" stroke="#657277" />
        <circle cx="69" cy="68" r="2" fill="#84918e" />
        <path d="M70 78H90M70 83H85" stroke="#a1aba7" strokeWidth="1.5" />
      </>}
      <rect x="68" y="112" width="11" height="18" rx="2" fill="#252c2e" stroke="#8c9692" strokeWidth=".7" />
      <rect x="86" y="116" width="9" height="6" rx="1" fill="#c3c6bb" />
      <rect x="69" y="139" width="22" height="10" rx="2" fill="#b6bdbe" />
      <rect x="75" y="140" width="10" height="8" rx="2" fill="#525b60" />
      <circle cx={left + width - 12} cy="104" r="2.5" fill="#e8cb6a" />
      <circle cx={left + 9} cy="23" r="2" fill="#12251e" stroke="#b1ae82" />
      <circle cx={left + width - 9} cy="151" r="2" fill="#12251e" stroke="#b1ae82" />
    </svg>
  );
}
