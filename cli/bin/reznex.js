#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const os = require('os');
const https = require('https');
const http = require('http');
const readline = require('readline');
const { exec } = require('child_process');

const c = {
  reset: '\x1b[0m',
  bold: '\x1b[1m',
  dim: '\x1b[2m',
  gold: '\x1b[38;2;250;204;21m',
  goldBg: '\x1b[48;2;250;204;21m\x1b[30m\x1b[1m',
  black: '\x1b[30m',
  gray: '\x1b[90m',
  white: '\x1b[37m',
  green: '\x1b[32m',
  emerald: '\x1b[38;2;52;211;153m',
  cyan: '\x1b[36m',
  red: '\x1b[31m',
  amber: '\x1b[33m',
  blue: '\x1b[34m',
};

const CONFIG_PATH = path.join(os.homedir(), '.reznexrc');
const API_BASE = process.env.REZNEX_API_URL || 'https://www.reznex.ro';

function getStoredApiKey() {
  if (process.env.REZNEX_API_KEY) return process.env.REZNEX_API_KEY.trim();
  if (fs.existsSync(CONFIG_PATH)) {
    try {
      const data = JSON.parse(fs.readFileSync(CONFIG_PATH, 'utf8'));
      return (data.apiKey || '').trim();
    } catch {
      return null;
    }
  }
  return null;
}

function saveApiKey(apiKey) {
  try {
    fs.writeFileSync(CONFIG_PATH, JSON.stringify({ apiKey: apiKey.trim(), savedAt: new Date().toISOString() }, null, 2), 'utf8');
    return true;
  } catch {
    return false;
  }
}

function removeApiKey() {
  if (fs.existsSync(CONFIG_PATH)) {
    try {
      fs.unlinkSync(CONFIG_PATH);
      return true;
    } catch {
      return false;
    }
  }
  return true;
}

function fetchApi(endpoint, apiKey) {
  return new Promise((resolve, reject) => {
    const urlObj = new URL(endpoint.startsWith('http') ? endpoint : `${API_BASE}${endpoint}`);
    const client = urlObj.protocol === 'http:' ? http : https;

    const options = {
      hostname: urlObj.hostname,
      port: urlObj.port || (urlObj.protocol === 'http:' ? 80 : 443),
      path: urlObj.pathname + urlObj.search,
      method: 'GET',
      headers: {
        'User-Agent': 'Reznex-CLI',
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
    };

    const req = client.request(options, (res) => {
      let data = '';
      res.on('data', (chunk) => { data += chunk; });
      res.on('end', () => {
        try {
          const parsed = JSON.parse(data);
          resolve({ status: res.statusCode, data: parsed });
        } catch {
          resolve({ status: res.statusCode, data: { success: false, error: data } });
        }
      });
    });

    req.on('error', (err) => reject(err));
    req.setTimeout(10000, () => {
      req.destroy();
      reject(new Error('Cererea a expirat (Timeout 10s).'));
    });
    req.end();
  });
}

function promptInput(question) {
  const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
  return new Promise((resolve) => {
    rl.question(question, (answer) => {
      rl.close();
      resolve(answer.trim());
    });
  });
}

function printBanner() {
  console.log(`
${c.gold}  ██████╗ ███████╗███████╗███╗   ██╗███████╗██╗  ██╗
  ██╔══██╗██╔════╝╚══███╔╝████╗  ██║██╔════╝╚██╗██╔╝
  ██████╔╝█████╗    ███╔╝ ██╔██╗ ██║█████╗   ╚███╔╝ 
  ██╔══██╗██╔══╝   ███╔╝  ██║╚██╗██║██╔══╝   ██╔██╗ 
  ██║  ██║███████╗███████╗██║ ╚████║███████╗██╔╝ ██╗
  ╚═╝  ╚═╝╚══════╝╚══════╝╚═╝  ╚═══╝╚══════╝╚═╝  ╚═╝${c.reset}
  ${c.dim}CLI Oficial • Comunitatea Makerilor & Electroniștilor din România${c.reset}
  ${c.gray}https://www.reznex.ro${c.reset}
`);
}

async function handleWhoami() {
  let apiKey = getStoredApiKey();

  if (!apiKey) {
    console.log(`\n${c.amber}⚡ Nu ești conectat cu un API Key Reznex.${c.reset}`);
    console.log(`${c.gray}Generează o cheie gratuită la:${c.reset} ${c.gold}https://www.reznex.ro/api-key${c.reset}\n`);
    const input = await promptInput(`${c.bold}Introdu API Key-ul tău (rzx_live_...): ${c.reset}`);
    if (!input) {
      console.log(`${c.red}Operațiune anulată.${c.reset}`);
      return;
    }
    apiKey = input;
    saveApiKey(apiKey);
    console.log(`${c.emerald}✔ Cheia a fost salvată local în ~/.reznexrc!${c.reset}\n`);
  }

  console.log(`${c.dim}Se preiau datele de pe Reznex...${c.reset}`);

  try {
    const res = await fetchApi('/api/v1/activity', apiKey);
    if (!res.data || !res.data.success) {
      console.log(`\n${c.red}❌ Autentificare eșuată:${c.reset} ${res.data?.error || 'Cheie invalidă'}`);
      console.log(`${c.gray}Rulează \`npx reznex login\` pentru a introduce o cheie nouă.${c.reset}\n`);
      return;
    }

    const { user, stats, data } = res.data;

    console.log(`
${c.gold}┌──────────────────────────────────────────────────────────────┐${c.reset}
${c.gold}│${c.reset}  ${c.bold}PROFIL MAKER REZNEX${c.reset}                                         ${c.gold}│${c.reset}
${c.gold}├──────────────────────────────────────────────────────────────┤${c.reset}
${c.gold}│${c.reset}  ${c.bold}Nume:${c.reset}        ${(user.full_name || 'Nespecificat').padEnd(45)} ${c.gold}│${c.reset}
${c.gold}│${c.reset}  ${c.bold}Username:${c.reset}    ${('@' + user.username).padEnd(45)} ${c.gold}│${c.reset}
${c.gold}│${c.reset}  ${c.bold}Rol:${c.reset}         ${(user.community_role || 'Maker').padEnd(45)} ${c.gold}│${c.reset}
${c.gold}│${c.reset}  ${c.bold}Callsign:${c.reset}    ${(user.callsign || 'Fără indicativ radio').padEnd(45)} ${c.gold}│${c.reset}
${c.gold}│${c.reset}  ${c.bold}Locație:${c.reset}     ${(user.location || 'România').padEnd(45)} ${c.gold}│${c.reset}
${c.gold}├──────────────────────────────────────────────────────────────┤${c.reset}
${c.gold}│${c.reset}  ${c.bold}Proiecte Hardware:${c.reset}   ${String(stats.total_projects).padEnd(39)} ${c.gold}│${c.reset}
${c.gold}│${c.reset}  ${c.bold}Antene & RF:${c.reset}         ${String(stats.total_antennas).padEnd(39)} ${c.gold}│${c.reset}
${c.gold}│${c.reset}  ${c.bold}Profil Public:${c.reset}       ${user.profile_url.padEnd(39)} ${c.gold}│${c.reset}
${c.gold}└──────────────────────────────────────────────────────────────┘${c.reset}
`);

    if (data.projects && data.projects.length > 0) {
      console.log(`${c.bold}${c.gold}🚀 Ultimele Proiecte Publicate:${c.reset}`);
      data.projects.slice(0, 3).forEach((p, idx) => {
        console.log(`  ${c.dim}${idx + 1}.${c.reset} ${c.bold}${p.title}${c.reset} ${c.gray}(${p.category || 'Hardware'})${c.reset}`);
        console.log(`     ${c.cyan}${p.url}${c.reset}`);
      });
      console.log('');
    }

    if (data.antennas && data.antennas.length > 0) {
      console.log(`${c.bold}${c.gold}📻 Antene RF Înregistrate:${c.reset}`);
      data.antennas.slice(0, 3).forEach((a, idx) => {
        console.log(`  ${c.dim}${idx + 1}.${c.reset} ${c.bold}${a.title}${c.reset} ${c.gray}(${a.frequency || a.band || 'RF'})${c.reset}`);
        console.log(`     ${c.cyan}${a.url}${c.reset}`);
      });
      console.log('');
    }
  } catch (err) {
    console.log(`\n${c.red}Eroare de conexiune la serverul Reznex:${c.reset} ${err.message}\n`);
  }
}

async function handleLogin(argKey) {
  let key = argKey;
  if (!key) {
    console.log(`\n${c.gold}🔑 Autentificare Reznex CLI${c.reset}`);
    console.log(`${c.gray}Obține cheia ta din dashboard:${c.reset} ${c.cyan}https://www.reznex.ro/api-key${c.reset}\n`);
    key = await promptInput(`${c.bold}Lipește API Key-ul (rzx_live_...): ${c.reset}`);
  }

  if (!key || !key.startsWith('rzx_live_')) {
    console.log(`\n${c.red}Format invalid de cheie. O cheie Reznex începe cu \`rzx_live_\`.${c.reset}\n`);
    return;
  }

  saveApiKey(key);
  console.log(`\n${c.emerald}✔ API Key-ul a fost salvat cu succes în ~/.reznexrc!${c.reset}`);
  console.log(`${c.gray}Rulează \`npx reznex whoami\` pentru a testa conexiunea.${c.reset}\n`);
}

function handleLogout() {
  removeApiKey();
  console.log(`\n${c.emerald}✔ Te-ai deconectat. Cheia locală a fost ștearsă.${c.reset}\n`);
}

const PINOUTS = {
  'esp32': `
${c.gold}╔══════════════════════════════════════════════════════════════╗
║               ESP32 DEVKIT V1 (30 / 38 PINS)                 ║
╚══════════════════════════════════════════════════════════════╝${c.reset}

                     ┌──────────────┐
              ${c.red}3V3${c.reset} ───┤ 1         30 ├─── ${c.dim}GND${c.reset}
               EN ───┤ 2         29 ├─── ${c.cyan}GPIO23 (VSPI MOSI)${c.reset}
      ${c.amber}GPIO36 (VP)${c.reset} ───┤ 3         28 ├─── ${c.cyan}GPIO22 (I2C SCL)${c.reset}
      ${c.amber}GPIO39 (VN)${c.reset} ───┤ 4         27 ├─── ${c.blue}GPIO1  (TX0)${c.reset}
     ${c.amber}GPIO34 (IN)${c.reset} ───┤ 5         26 ├─── ${c.blue}GPIO3  (RX0)${c.reset}
     ${c.amber}GPIO35 (IN)${c.reset} ───┤ 6         25 ├─── ${c.cyan}GPIO21 (I2C SDA)${c.reset}
           GPIO32 ───┤ 7         24 ├─── ${c.cyan}GPIO19 (VSPI MISO)${c.reset}
           GPIO33 ───┤ 8         23 ├─── ${c.cyan}GPIO18 (VSPI SCK)${c.reset}
           GPIO25 ───┤ 9         22 ├─── ${c.cyan}GPIO5  (VSPI SS)${c.reset}
           GPIO26 ───┤ 10        21 ├─── GPIO17 (UART2 TX)
           GPIO27 ───┤ 11        20 ├─── GPIO16 (UART2 RX)
           GPIO14 ───┤ 12        19 ├─── GPIO4
           GPIO12 ───┤ 13        18 ├─── GPIO0 (BOOT)
           GPIO13 ───┤ 14        17 ├─── GPIO2 (LED ONBOARD)
              ${c.dim}GND${c.reset} ───┤ 15        16 ├─── GPIO15
                     └──────────────┘

  ${c.dim}Legendă:${c.reset} ${c.red}3V3 / VIN (Alimentare)${c.reset} • ${c.cyan}I2C / SPI Bus${c.reset} • ${c.blue}UART Serial${c.reset} • ${c.amber}ADC Analog Only${c.reset}
  ${c.gray}Ghid complet: https://www.reznex.ro/learn/esp32${c.reset}
`,

  'nano': `
${c.gold}╔══════════════════════════════════════════════════════════════╗
║                    ARDUINO NANO (ATmega328P)                 ║
╚══════════════════════════════════════════════════════════════╝${c.reset}

                     ┌──────────────┐
        ${c.blue}D1/TX${c.reset} ───────┤ 1         30 ├─────── ${c.red}VIN (7-12V)${c.reset}
        ${c.blue}D0/RX${c.reset} ───────┤ 2         29 ├─────── ${c.dim}GND${c.reset}
        RESET ───────┤ 3         28 ├─────── RESET
          ${c.dim}GND${c.reset} ───────┤ 4         27 ├─────── ${c.red}+5V${c.reset}
           D2 ───────┤ 5         26 ├─────── ${c.amber}A7 (Analog In)${c.reset}
       D3~PWM ───────┤ 6         25 ├─────── ${c.amber}A6 (Analog In)${c.reset}
           D4 ───────┤ 7         24 ├─────── ${c.cyan}A5 (I2C SCL)${c.reset}
       D5~PWM ───────┤ 8         23 ├─────── ${c.cyan}A4 (I2C SDA)${c.reset}
       D6~PWM ───────┤ 9         22 ├─────── ${c.amber}A3${c.reset}
           D7 ───────┤ 10        21 ├─────── ${c.amber}A2${c.reset}
           D8 ───────┤ 11        20 ├─────── ${c.amber}A1${c.reset}
       D9~PWM ───────┤ 12        19 ├─────── ${c.amber}A0${c.reset}
      D10~PWM ───────┤ 13        18 ├─────── AREF
     ${c.cyan}D11/MOSI${c.reset} ───────┤ 14        17 ├─────── ${c.red}3V3${c.reset}
     ${c.cyan}D12/MISO${c.reset} ───────┤ 15        16 ├─────── ${c.cyan}D13/SCK (LED)${c.reset}
                     └──────────────┘

  ${c.gray}Ghid complet: https://www.reznex.ro/pinouts${c.reset}
`,

  'pico': `
${c.gold}╔══════════════════════════════════════════════════════════════╗
║               RASPBERRY PI PICO (RP2040)                     ║
╚══════════════════════════════════════════════════════════════╝${c.reset}

                     ┌──────────────┐
        ${c.blue}GP0 (UART0 TX)${c.reset} ┤ 1         40 ├ ${c.red}VBUS (5V USB)${c.reset}
        ${c.blue}GP1 (UART0 RX)${c.reset} ┤ 2         39 ├ ${c.red}VSYS (1.8V-5.5V)${c.reset}
                  ${c.dim}GND${c.reset}  ┤ 3         38 ├ ${c.dim}GND${c.reset}
        ${c.cyan}GP2 (I2C1 SDA)${c.reset} ┤ 4         37 ├ 3V3_EN
        ${c.cyan}GP3 (I2C1 SCL)${c.reset} ┤ 5         36 ├ ${c.red}3V3 OUT${c.reset}
        ${c.cyan}GP4 (I2C0 SDA)${c.reset} ┤ 6         35 ├ ${c.amber}ADC_VREF${c.reset}
        ${c.cyan}GP5 (I2C0 SCL)${c.reset} ┤ 7         34 ├ ${c.amber}GP28 (ADC2)${c.reset}
                  ${c.dim}GND${c.reset}  ┤ 8         33 ├ ${c.dim}AGND${c.reset}
        ${c.cyan}GP6 (SPI0 SCK)${c.reset} ┤ 9         32 ├ ${c.amber}GP27 (ADC1)${c.reset}
        ${c.cyan}GP7 (SPI0 TX)${c.reset}  ┤ 10        31 ├ ${c.amber}GP26 (ADC0)${c.reset}
                     └──────────────┘
`,

  'sx1276': `
${c.gold}╔══════════════════════════════════════════════════════════════╗
║               MODUL LORA SX1276 / SX1278 (868/433MHz)        ║
╚══════════════════════════════════════════════════════════════╝${c.reset}

                 ┌───────────────┐
         ${c.dim}GND${c.reset} ───┤ 1           8 ├─── ${c.blue}DIO0 (Interrupt / RX Done)${c.reset}
         ${c.red}3V3${c.reset} ───┤ 2   [SX1276] 7 ├─── ${c.cyan}NSS / CS (Chip Select)${c.reset}
       RESET ───┤ 3    LoRa RF   6 ├─── ${c.cyan}SCK (SPI Clock)${c.reset}
        DIO1 ───┤ 4    868MHz    5 ├─── ${c.cyan}MOSI (SPI Data In)${c.reset}
                 └───────────────┘
                     ${c.cyan}MISO (SPI Data Out)${c.reset}
  ${c.amber}ATENȚIE: Nu alimentați NICIODATĂ la 5V! Tensiunea maximă este 3.3V!${c.reset}
`,

  'rc522': `
${c.gold}╔══════════════════════════════════════════════════════════════╗
║                  MODUL RFID RC522 (13.56 MHz)                ║
╚══════════════════════════════════════════════════════════════╝${c.reset}

       PIN RC522       ARDUINO UNO/NANO      ESP32 DEVKIT
       ─────────────────────────────────────────────────────
       ${c.red}VCC (3.3V)${c.reset}       3.3V                  3.3V
       RST              D9                    GPIO22
       ${c.dim}GND${c.reset}              GND                   GND
       ${c.cyan}MISO${c.reset}             D12                   GPIO19
       ${c.cyan}MOSI${c.reset}             D11                   GPIO23
       ${c.cyan}SCK${c.reset}              D13                   GPIO18
       ${c.cyan}SDA / SS${c.reset}         D10                   GPIO5

  ${c.gray}Ghid RFID/NFC: https://www.reznex.ro/rfid${c.reset}
`
};

function handlePinout(board) {
  const key = (board || '').toLowerCase().trim();
  if (!key || !PINOUTS[key]) {
    console.log(`\n${c.gold}📋 Pinouts Hardware disponibile în Reznex CLI:${c.reset}`);
    console.log(`  • ${c.cyan}esp32${c.reset}       - ESP32 DevKit V1 (30/38 pini)`);
    console.log(`  • ${c.cyan}nano${c.reset}        - Arduino Nano / Uno`);
    console.log(`  • ${c.cyan}pico${c.reset}        - Raspberry Pi Pico RP2040`);
    console.log(`  • ${c.cyan}sx1276${c.reset}      - Modul LoRa 868MHz / 433MHz`);
    console.log(`  • ${c.cyan}rc522${c.reset}       - Modul Cititor RFID 13.56MHz`);
    console.log(`\n${c.dim}Exemplu de rulare:${c.reset} ${c.gold}npx reznex pinout esp32${c.reset}\n`);
    return;
  }
  console.log(PINOUTS[key]);
}

const Q_CODES = {
  'QTH': 'Care este locația ta? / Locația mea este...',
  'QSL': 'Confirmi recepția? / Confirm primirea semnalului.',
  'QSO': 'Poți comunica direct? / Legătură radio directă.',
  'QRM': 'Ești deranjat de alte semnale artificiale? / Am interferențe.',
  'QRN': 'Ești deranjat de zgomot atmosferic / static? / Am descărcări statice.',
  'QRZ': 'Cine mă cheamă? / Te cheamă stația [indicativ].',
  'QSY': 'Schimbăm frecvența de lucru? / Trec pe frecvența de [X] kHz.',
  'QRP': 'Lucrezi cu putere redusă? / Emit cu putere mică (sub 5W).',
  'QSB': 'Semnalul tău are fading? / Semnalul are variații de intensitate.',
  'QRT': 'Te oprești din transmisie? / Închid stația radio.',
};

function handleRadio(code) {
  if (code) {
    const upper = code.toUpperCase().trim();
    if (Q_CODES[upper]) {
      console.log(`\n${c.gold}${c.bold}Codul Q: ${upper}${c.reset}`);
      console.log(`${c.white}Semnificație: ${Q_CODES[upper]}${c.reset}\n`);
      return;
    }
  }

  console.log(`\n${c.gold}📻 Coduri Q Esențiale pentru Radioamatori (ANCOM):${c.reset}\n`);
  Object.entries(Q_CODES).forEach(([k, v]) => {
    console.log(`  ${c.bold}${c.gold}${k.padEnd(6)}${c.reset} ${c.white}${v}${c.reset}`);
  });
  console.log(`\n${c.gray}Simulare examen ANCOM: https://www.reznex.ro/pregatire/simulare${c.reset}\n`);
}

function handleCalc(type, ...args) {
  const t = (type || '').toLowerCase();

  if (t === 'dipole') {
    const freq = parseFloat(args[0]);
    if (isNaN(freq) || freq <= 0) {
      console.log(`\n${c.amber}Utilizare:${c.reset} npx reznex calc dipole <frecventa_MHz>`);
      console.log(`Exemplu:   ${c.gold}npx reznex calc dipole 145.5${c.reset} (pentru banda 2m VHF)\n`);
      return;
    }
    const totalLength = 142.5 / freq;
    const legLength = totalLength / 2;
    console.log(`\n${c.gold}╔══════════════════════════════════════════════════════════════╗
║          CALCULATOR ANTENĂ DIPOL SEMI-UNDĂ (λ/2)             ║
╚══════════════════════════════════════════════════════════════╝${c.reset}`);
    console.log(`  Frecvență de calcul:  ${c.bold}${freq} MHz${c.reset}`);
    console.log(`  Lungime totală dipol: ${c.gold}${c.bold}${totalLength.toFixed(3)} metri${c.reset} (${(totalLength * 100).toFixed(1)} cm)`);
    console.log(`  Fiecare braț (λ/4):   ${c.cyan}${c.bold}${legLength.toFixed(3)} metri${c.reset} (${(legLength * 100).toFixed(1)} cm)`);
    console.log(`  ${c.dim}Calculat cu factor de velocitate k=0.95 pentru conductor de cupru.${c.reset}\n`);
    return;
  }

  if (t === 'ohm') {
    const v = parseFloat(args[0]);
    const i = parseFloat(args[1]);
    if (isNaN(v) || isNaN(i) || i <= 0) {
      console.log(`\n${c.amber}Utilizare:${c.reset} npx reznex calc ohm <volți> <amperi>`);
      console.log(`Exemplu:   ${c.gold}npx reznex calc ohm 5 0.02${c.reset} (Rezistență pentru LED 20mA la 5V)\n`);
      return;
    }
    const r = v / i;
    const p = v * i;
    console.log(`\n${c.gold}⚡ Legea lui Ohm (R = V / I):${c.reset}`);
    console.log(`  Rezistență necesară: ${c.bold}${c.gold}${r.toFixed(2)} Ω${c.reset}`);
    console.log(`  Putere disipată:     ${c.cyan}${p.toFixed(3)} W${c.reset} (${(p * 1000).toFixed(1)} mW)\n`);
    return;
  }

  console.log(`\n${c.gold}📐 Calculatoare Rapide în Terminal:${c.reset}`);
  console.log(`  • ${c.cyan}npx reznex calc dipole <frecventa_MHz>${c.reset} - Dimensiuni antenă dipol`);
  console.log(`  • ${c.cyan}npx reznex calc ohm <volti> <amperi>${c.reset}    - Legea lui Ohm (R & Putere)`);
  console.log(`\n${c.gray}Calculatoare complete: https://www.reznex.ro/radio/calculator-antene${c.reset}\n`);
}

function handleOpen(dest) {
  const map = {
    'biblioteca': 'https://www.reznex.ro/biblioteca',
    'antene': 'https://www.reznex.ro/antene',
    'proiecte': 'https://www.reznex.ro/projects',
    'api-key': 'https://www.reznex.ro/api-key',
    'radio': 'https://www.reznex.ro/radio',
    'smarthome': 'https://www.reznex.ro/smarthome',
    'cyber': 'https://www.reznex.ro/cybersecurity',
    'terminal': 'https://www.reznex.ro/terminal',
  };
  const targetUrl = map[dest] || 'https://www.reznex.ro';
  console.log(`${c.dim}Se deschide în browser:${c.reset} ${c.gold}${targetUrl}${c.reset}`);

  const startCmd = process.platform === 'win32' ? 'start' : process.platform === 'darwin' ? 'open' : 'xdg-open';
  exec(`${startCmd} ${targetUrl}`);
}

async function main() {
  const args = process.argv.slice(2);
  const command = (args[0] || '').toLowerCase();

  printBanner();

  switch (command) {
    case 'whoami':
    case 'me':
    case 'profile':
      await handleWhoami();
      break;

    case 'login':
      await handleLogin(args[1]);
      break;

    case 'logout':
      handleLogout();
      break;

    case 'pinout':
    case 'pin':
      handlePinout(args[1]);
      break;

    case 'radio':
    case 'qcode':
    case 'q-codes':
      handleRadio(args[1]);
      break;

    case 'calc':
      handleCalc(args[1], ...args.slice(2));
      break;

    case 'open':
    case 'docs':
      handleOpen(args[1]);
      break;

    case 'help':
    default:
      console.log(`${c.bold}Comenzi disponibile în Reznex CLI:${c.reset}\n`);
      console.log(`  ${c.gold}npx reznex whoami${c.reset}            Afișează profilul tău, proiectele și antenele`);
      console.log(`  ${c.gold}npx reznex login${c.reset}             Conectează-te cu API Key-ul tău de pe Reznex`);
      console.log(`  ${c.gold}npx reznex pinout <board>${c.reset}    Diagrame pini (esp32, nano, pico, sx1276, rc522)`);
      console.log(`  ${c.gold}npx reznex calc dipole <MHz>${c.reset} Calculator lungime antenă dipol radio`);
      console.log(`  ${c.gold}npx reznex calc ohm <V> <A>${c.reset}   Calculator Legea lui Ohm & disipare putere`);
      console.log(`  ${c.gold}npx reznex radio [cod]${c.reset}       Dicționar coduri Q radioamatori (ANCOM)`);
      console.log(`  ${c.gold}npx reznex open [sectiune]${c.reset}   Deschide Reznex în browser (biblioteca, antene, etc.)`);
      console.log(`  ${c.gold}npx reznex logout${c.reset}            Șterge cheia salvată local din ~/.reznexrc\n`);
      console.log(`${c.gray}Generează o cheie API personală: https://www.reznex.ro/api-key${c.reset}\n`);
      break;
  }
}

main().catch((err) => {
  console.error(`\n${c.red}Eroare neașteptată:${c.reset}`, err.message);
  process.exit(1);
});
