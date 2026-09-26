#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const os = require('os');
const https = require('https');
const http = require('http');
const readline = require('readline');
const { exec, execFileSync } = require('child_process');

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
  magenta: '\x1b[35m',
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
    // Restrict the existing/empty file before placing credentials in it.
    fs.closeSync(fs.openSync(CONFIG_PATH, 'a', 0o600));
    if (process.platform === 'win32') {
      const identity = execFileSync('whoami.exe', ['/user', '/fo', 'csv', '/nh'], { encoding: 'utf8', windowsHide: true });
      const sid = identity.match(/S-1-\d+(?:-\d+)+/)?.[0];
      if (!sid) throw new Error('Cannot determine file owner');
      execFileSync('icacls.exe', [CONFIG_PATH, '/inheritance:r', '/grant:r', `${sid}:F`], { stdio: 'ignore', windowsHide: true });
    } else fs.chmodSync(CONFIG_PATH, 0o600);
    fs.writeFileSync(CONFIG_PATH, JSON.stringify({ apiKey: apiKey.trim(), savedAt: new Date().toISOString() }, null, 2), { encoding: 'utf8', mode: 0o600 });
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
    if (urlObj.protocol !== 'https:' || urlObj.username || urlObj.password) return reject(new Error('REZNEX_API_URL must use HTTPS without credentials'));
    const client = https;

    const headers = {
      'User-Agent': 'Reznex-CLI-Full/1.2.0',
      'Content-Type': 'application/json',
    };
    if (apiKey) {
      headers['Authorization'] = `Bearer ${apiKey}`;
    }

    const options = {
      hostname: urlObj.hostname,
      port: urlObj.port || (urlObj.protocol === 'http:' ? 80 : 443),
      path: urlObj.pathname + urlObj.search,
      method: 'GET',
      headers,
    };

    const req = client.request(options, (res) => {
      let data = '';
      res.on('data', (chunk) => { data += chunk; });
      res.on('end', () => {
        try {
          const parsed = JSON.parse(data);
          resolve({ status: res.statusCode, data: parsed });
        } catch {
          resolve({ status: res.statusCode, data: { success: false, raw: data } });
        }
      });
    });

    req.on('error', (err) => reject(err));
    req.setTimeout(8000, () => {
      req.destroy();
      reject(new Error('Cererea a expirat (Timeout 8s).'));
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
  ${c.dim}CLI Complet • Toată Platforma Reznex în Terminalul Tău${c.reset}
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
      data.projects.slice(0, 5).forEach((p, idx) => {
        console.log(`  ${c.dim}${idx + 1}.${c.reset} ${c.bold}${p.title}${c.reset} ${c.gray}(${p.category || 'Hardware'})${c.reset}`);
        console.log(`     ${c.cyan}${p.url}${c.reset}`);
      });
      console.log('');
    }

    if (data.antennas && data.antennas.length > 0) {
      console.log(`${c.bold}${c.gold}📻 Antene RF Înregistrate:${c.reset}`);
      data.antennas.slice(0, 5).forEach((a, idx) => {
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

  'stm32': `
${c.gold}╔══════════════════════════════════════════════════════════════╗
║             STM32F103C8T6 BLUE PILL (ARM CORTEX-M3)          ║
╚══════════════════════════════════════════════════════════════╝${c.reset}

                     ┌──────────────┐
               ${c.red}3.3V${c.reset} ───┤ 1         40 ├─── ${c.dim}GND${c.reset}
                ${c.dim}GND${c.reset} ───┤ 2         39 ├─── ${c.red}5V (USB IN)${c.reset}
           ${c.cyan}PB12/NSS${c.reset} ───┤ 3         38 ├─── ${c.blue}PA12 (USB DP)${c.reset}
           ${c.cyan}PB13/SCK${c.reset} ───┤ 4         37 ├─── ${c.blue}PA11 (USB DM)${c.reset}
          ${c.cyan}PB14/MISO${c.reset} ───┤ 5         36 ├─── ${c.blue}PA10 (UART1 RX)${c.reset}
          ${c.cyan}PB15/MOSI${c.reset} ───┤ 6         35 ├─── ${c.blue}PA9  (UART1 TX)${c.reset}
           ${c.cyan}PA8 (PWM)${c.reset} ───┤ 7         34 ├─── ${c.cyan}PA8 (MCO)${c.reset}
         ${c.blue}PA9 (TX1)${c.reset}  ───┤ 8         33 ├─── ${c.cyan}PB15 (MOSI2)${c.reset}
        ${c.cyan}PB6 (I2C1 SCL)${c.reset} ┤ 9         32 ├─── ${c.cyan}PB9 (I2C1 SDA)${c.reset}
        ${c.cyan}PB7 (I2C1 SDA)${c.reset} ┤ 10        31 ├─── ${c.cyan}PB8 (I2C1 SCL)${c.reset}
        ${c.amber}PA0 (ADC0/WKUP)${c.reset}┤ 11        30 ├─── ${c.amber}PB1 (ADC9)${c.reset}
        ${c.amber}PA1 (ADC1)${c.reset}    ───┤ 12        29 ├─── ${c.amber}PB0 (ADC8)${c.reset}
                     └──────────────┘

  ${c.dim}Notă: Conexiune SWD pini dreapta: SWDIO (PA13), SWCLK (PA14), 3.3V, GND.${c.reset}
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

  ${c.amber}ATENȚIE: Nu alimentați NICIODATĂ la 5V! Tensiunea maximă este 3.3V! Conectați antena înainte de emisie!${c.reset}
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
`,

  'nrf24l01': `
${c.gold}╔══════════════════════════════════════════════════════════════╗
║            MODUL RF 2.4GHz NRF24L01+ (TRANSCEIVER)           ║
╚══════════════════════════════════════════════════════════════╝${c.reset}

                    ┌──────────────┐
            ${c.dim}GND${c.reset}  ───┤ 1          2 ├─── ${c.red}VCC (3.3V MAX!)${c.reset}
             CE  ───┤ 3          4 ├─── ${c.cyan}CSN (SPI SS)${c.reset}
            ${c.cyan}SCK${c.reset}  ───┤ 5          6 ├─── ${c.cyan}MOSI${c.reset}
           ${c.cyan}MISO${c.reset}  ───┤ 7          8 ├─── ${c.blue}IRQ (Active Low)${c.reset}
                    └──────────────┘

  ${c.amber}Sfat:${c.reset} Adăugați un condensator de 10µF - 100µF între VCC și GND pentru stabilitate radio!
`,

  'dht22': `
${c.gold}╔══════════════════════════════════════════════════════════════╗
║          SENZOR TEMPERATURĂ & UMIDITATE DHT22 / AM2302       ║
╚══════════════════════════════════════════════════════════════╝${c.reset}

                    ┌──────────────┐
            ${c.red}VCC${c.reset}  ───┤ 1 (3.3V-5V)  │
           ${c.cyan}DATA${c.reset}  ───┤ 2 (1-Wire)   │  [DHT22 SENSOR]
             NC  ───┤ 3 (Neutiliz.)│
            ${c.dim}GND${c.reset}  ───┤ 4 (GND)      │
                    └──────────────┘

  ${c.dim}Rezistență pull-up recomandată: 4.7kΩ - 10kΩ între DATA și VCC.${c.reset}
`
};

function handlePinout(board) {
  const key = (board || '').toLowerCase().trim();
  if (!key || !PINOUTS[key]) {
    console.log(`\n${c.gold}📋 Pinouts Hardware disponibile în Reznex CLI:${c.reset}`);
    console.log(`  • ${c.cyan}esp32${c.reset}       - ESP32 DevKit V1 (30/38 pini)`);
    console.log(`  • ${c.cyan}nano${c.reset}        - Arduino Nano / Uno (ATmega328P)`);
    console.log(`  • ${c.cyan}pico${c.reset}        - Raspberry Pi Pico RP2040`);
    console.log(`  • ${c.cyan}stm32${c.reset}       - STM32 BluePill (ARM Cortex-M3)`);
    console.log(`  • ${c.cyan}sx1276${c.reset}      - Modul LoRa 868MHz / 433MHz`);
    console.log(`  • ${c.cyan}rc522${c.reset}       - Modul Cititor RFID 13.56MHz`);
    console.log(`  • ${c.cyan}nrf24l01${c.reset}    - Transceiver RF 2.4GHz`);
    console.log(`  • ${c.cyan}dht22${c.reset}       - Senzor Temperatură & Umiditate`);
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
  'QRO': 'Mărești puterea de emisie? / Emit cu putere mare.',
  'QSB': 'Semnalul tău are fading? / Semnalul are variații de intensitate.',
  'QRT': 'Te oprești din transmisie? / Închid stația radio.',
  'QRX': 'Când mă vei rechema? / Te rechem la ora [X].',
  'QRG': 'Care este frecvența mea exactă? / Frecvența ta exactă este [X] kHz.',
  'QTR': 'Care este ora exactă UTC? / Ora exactă este [X] UTC.'
};

const NATO_ALPHABET = {
  'A': 'Alfa', 'B': 'Bravo', 'C': 'Charlie', 'D': 'Delta', 'E': 'Echo',
  'F': 'Foxtrot', 'G': 'Golf', 'H': 'Hotel', 'I': 'India', 'J': 'Juliett',
  'K': 'Kilo', 'L': 'Lima', 'M': 'Mike', 'N': 'November', 'O': 'Oscar',
  'P': 'Papa', 'Q': 'Quebec', 'R': 'Romeo', 'S': 'Sierra', 'T': 'Tango',
  'U': 'Uniform', 'V': 'Victor', 'W': 'Whiskey', 'X': 'X-ray', 'Y': 'Yankee', 'Z': 'Zulu',
  '0': 'Zero', '1': 'One', '2': 'Two', '3': 'Three', '4': 'Four',
  '5': 'Five', '6': 'Six', '7': 'Seven', '8': 'Eight', '9': 'Nine'
};

function handleRadio(code) {
  if (code) {
    const upper = code.toUpperCase().trim();
    if (Q_CODES[upper]) {
      console.log(`\n${c.gold}${c.bold}Codul Q: ${upper}${c.reset}`);
      console.log(`${c.white}Semnificație: ${Q_CODES[upper]}${c.reset}\n`);
      return;
    }
    if (upper === 'NATO' || upper === 'SPELL' || upper.length > 3) {
      console.log(`\n${c.gold}🔤 Deletraj Fonetic ICAO / NATO pentru "${upper}":${c.reset}`);
      const spelled = upper.split('').map((ch) => NATO_ALPHABET[ch] || ch).join(' • ');
      console.log(`  ${c.bold}${c.cyan}${spelled}${c.reset}\n`);
      return;
    }
  }

  console.log(`\n${c.gold}📻 Coduri Q Esențiale pentru Radioamatori (ANCOM):${c.reset}\n`);
  Object.entries(Q_CODES).forEach(([k, v]) => {
    console.log(`  ${c.bold}${c.gold}${k.padEnd(6)}${c.reset} ${c.white}${v}${c.reset}`);
  });
  console.log(`\n${c.dim}Sfat: Tastează \`npx reznex radio YO3KRI\` pentru deletraj fonetic.${c.reset}`);
  console.log(`${c.gray}Simulare examen ANCOM: https://www.reznex.ro/pregatire/simulare${c.reset}\n`);
}

const REPEATERS = [
  { call: 'RO0V', band: 'VHF', tx: '145.600', rx: '145.000', shift: '-600kHz', tone: '88.5 Hz', loc: 'Vf. Coștila (Bucegi)', alt: '2498m' },
  { call: 'RO1V', band: 'VHF', tx: '145.625', rx: '145.025', shift: '-600kHz', tone: '103.5 Hz', loc: 'Muntele Mic (CS)', alt: '1800m' },
  { call: 'RO2V', band: 'VHF', tx: '145.650', rx: '145.050', shift: '-600kHz', tone: '88.5 Hz', loc: 'Vf. Ceahlău / Toaca', alt: '1904m' },
  { call: 'RO3V', band: 'VHF', tx: '145.675', rx: '145.075', shift: '-600kHz', tone: '88.5 Hz', loc: 'București (Hotel Inter)', alt: '90m' },
  { call: 'RO4V', band: 'VHF', tx: '145.700', rx: '145.100', shift: '-600kHz', tone: '94.8 Hz', loc: 'Cluj-Napoca (Feleac)', alt: '750m' },
  { call: 'RO5V', band: 'VHF', tx: '145.725', rx: '145.125', shift: '-600kHz', tone: '103.5 Hz', loc: 'Timișoara', alt: '120m' },
  { call: 'RO6V', band: 'VHF', tx: '145.750', rx: '145.150', shift: '-600kHz', tone: '88.5 Hz', loc: 'Brașov (Tâmpa)', alt: '960m' },
  { call: 'RO7V', band: 'VHF', tx: '145.775', rx: '145.175', shift: '-600kHz', tone: '88.5 Hz', loc: 'Iași (Păun)', alt: '400m' },
  { call: 'RO0U', band: 'UHF', tx: '438.600', rx: '431.000', shift: '-7.6MHz', tone: '88.5 Hz', loc: 'Vf. Coștila (Bucegi)', alt: '2498m' },
  { call: 'RO3U', band: 'UHF', tx: '438.700', rx: '431.100', shift: '-7.6MHz', tone: '88.5 Hz', loc: 'București (Sud)', alt: '110m' },
  { call: 'RO4U', band: 'UHF', tx: '438.800', rx: '431.200', shift: '-7.6MHz', tone: '94.8 Hz', loc: 'Cluj-Napoca', alt: '600m' },
  { call: 'RO6U', band: 'UHF', tx: '438.900', rx: '431.300', shift: '-7.6MHz', tone: '88.5 Hz', loc: 'Vf. Postăvaru', alt: '1799m' }
];

function handleRepeaters(filter) {
  const f = (filter || '').toUpperCase().trim();
  let list = REPEATERS;

  if (f === 'VHF') list = REPEATERS.filter((r) => r.band === 'VHF');
  else if (f === 'UHF') list = REPEATERS.filter((r) => r.band === 'UHF');
  else if (f) {
    list = REPEATERS.filter((r) => r.loc.toUpperCase().includes(f) || r.call.includes(f));
  }

  console.log(`\n${c.gold}📡 Repetoare Radioamatori România (Reteaua Națională):${c.reset}\n`);
  console.log(`${c.dim}CALL    BAND  FREQ TX    SHIFT    SUBTON   LOCATIE                ALT${c.reset}`);
  console.log(`${c.gray}────────────────────────────────────────────────────────────────────────${c.reset}`);

  list.forEach((r) => {
    const bandColor = r.band === 'VHF' ? c.cyan : c.magenta;
    console.log(`${c.bold}${r.call.padEnd(7)}${c.reset} ${bandColor}${r.band.padEnd(5)}${c.reset} ${r.tx.padEnd(10)} ${r.shift.padEnd(8)} ${r.tone.padEnd(8)} ${r.loc.padEnd(22)} ${c.gold}${r.alt}${c.reset}`);
  });

  console.log(`\n${c.dim}Filtre disponibile: \`npx reznex repeaters vhf\`, \`npx reznex repeaters uhf\`, \`npx reznex repeaters costila\`${c.reset}`);
  console.log(`${c.gray}Harta interactivă repetoare: https://www.reznex.ro/radio/repetoare${c.reset}\n`);
}

const DICTIONARY = {
  'swr': 'SWR (Standing Wave Ratio / Raport de Undă Staționară) - Măsoară adaptarea de impedanță dintre stație și antenă. O valoare de 1:1 este ideală, sub 1.5:1 este excelentă, peste 2.5:1 poate distruge etajul final al stației.',
  'pwm': 'PWM (Pulse Width Modulation) - Tehnică de control al puterii prin variația factorului de umplere (Duty Cycle) al unui semnal digital la frecvență fixă. Folosit la LED dimming și motoare DC/Servo.',
  'i2c': 'I2C (Inter-Integrated Circuit) - Magistrală serială sincronă pe 2 fire (SDA = Date, SCL = Clock). Permite conectarea a zeci de senzori pe aceiași pini prin adresare hexazecimală pe 7 biți.',
  'spi': 'SPI (Serial Peripheral Interface) - Magistrală sincronă de mare viteză pe 4 fire (MOSI, MISO, SCK, CS/SS). Ideală pentru display-uri TFT, carduri SD și module radio rapide.',
  'uart': 'UART (Universal Asynchronous Receiver-Transmitter) - Protocol serial asincron punct-la-punct pe 2 fire (TX, RX). Necesită setarea aceleiași rate baud (ex: 115200 bps).',
  'lora': 'LoRa (Long Range) - Tehnologie de modulație radio Chirp Spread Spectrum (CSS) pentru transmisiuni IoT la distanțe mari (kilometri) cu consum extrem de redus de energie.',
  'balun': 'BALUN (Balanced to Unbalanced) - Transformator RF care face trecerea între o linie asimetrică (cablu coaxial 50Ω) și o antenă simetrică (dipol 73Ω), prevenind curenții de mod comun pe tresă.',
  'ctcss': 'CTCSS (Continuous Tone-Coded Squelch System) - Subton audio sub-audibil (67-254 Hz) transmis continuu pentru deschiderea squelch-ului la repetoarele radioamatorilor.',
  'adc': 'ADC (Analog-to-Digital Converter) - Circuit care convertește o tensiune analogică continuă într-o valoare digitală binară (ex: 10 biți la Arduino = 0-1023, 12 biți la ESP32 = 0-4095).',
  'dac': 'DAC (Digital-to-Analog Converter) - Circuit care transformă date numerice binare într-o tensiune analogică reală continuă.',
  'mifare': 'MIFARE Classic - Card RFID contactless la 13.56 MHz bazat pe algoritmul proprietar Crypto-1, considerat compromis criptografic. A se folosi MIFARE DESFire EV2/EV3.',
  'badusb': 'BadUSB - Vector de atac hardware în care un microcontroller (ATmega32U4, RP2040) emulează o tastatură HID (Human Interface Device) și injectează comenzi la viteze supraumane.'
};

function handleDict(term) {
  const t = (term || '').toLowerCase().trim();
  if (t && DICTIONARY[t]) {
    console.log(`\n${c.gold}📖 Dicționar Inginerie Reznex: ${c.bold}${t.toUpperCase()}${c.reset}`);
    console.log(`\n${c.white}${DICTIONARY[t]}${c.reset}\n`);
    return;
  }

  console.log(`\n${c.gold}📖 Dicționar Tehnic & Hardware Reznex:${c.reset}\n`);
  Object.keys(DICTIONARY).forEach((key) => {
    console.log(`  • ${c.cyan}${c.bold}${key.toUpperCase().padEnd(10)}${c.reset} - ${DICTIONARY[key].slice(0, 70)}...`);
  });
  console.log(`\n${c.dim}Rulează: \`npx reznex dict swr\`, \`npx reznex dict lora\`, \`npx reznex dict badusb\`${c.reset}`);
  console.log(`${c.gray}Dicționar complet: https://www.reznex.ro/dictionar${c.reset}\n`);
}

const CYBER_TOPICS = {
  'badusb': {
    title: 'BadUSB & HID Injection Attacks',
    desc: 'Dispozitive USB programate să se declare ca tastaturi legitime HID pentru a injecta payload-uri automate în câteva milisecunde.',
    prevention: 'Blocarea dispozitivelor HID neautorizate prin politici GPO / udev rules, dezactivarea porturilor USB libere în infrastructuri critice.'
  },
  'deauth': {
    title: 'WiFi Deauthentication Frame Flooding (802.11)',
    desc: 'Trimiterea de cadre de management 802.11 necriptate (Deauth) pentru a forța deconectarea clienților dintr-o rețea WiFi și capturarea handshake-ului WPA2 4-Way.',
    prevention: 'Activarea 802.11w PMF (Protected Management Frames) și migrarea la WPA3 Enterprise/Personal.'
  },
  'mitm': {
    title: 'Man-in-the-Middle (ARP Spoofing & DNS Hijack)',
    desc: 'Otrăvirea tabelei ARP locale pentru a intercepta și inspecta traficul dintre victimă și gateway-ul de rețea.',
    prevention: 'DAI (Dynamic ARP Inspection), DHCP Snooping, utilizarea exclusivă a protocoalelor TLS 1.3 / HTTPS și DNS over HTTPS (DoH).'
  },
  'phishing': {
    title: 'Inginerie Socială & Phishing Hardware / Web',
    desc: 'Păcălirea utilizatorilor să ofere credențiale prin clone vizuale sau dispozitive rogue.',
    prevention: 'Autentificare multi-factor bazată pe hardware FIDO2 / WebAuthn (YubiKey) care este imună la phishing de sesiune.'
  }
};

function handleCyber(topic) {
  const t = (topic || '').toLowerCase().trim();
  if (t && CYBER_TOPICS[t]) {
    const item = CYBER_TOPICS[t];
    console.log(`\n${c.red}🛡️ REZNEX CYBERSECURITY: ${c.bold}${item.title}${c.reset}\n`);
    console.log(`${c.bold}Descriere Tehnică:${c.reset}\n${item.desc}\n`);
    console.log(`${c.emerald}${c.bold}Metode de Protecție & Fortificare:${c.reset}\n${item.prevention}\n`);
    console.log(`${c.gray}Ghid complet: https://www.reznex.ro/cybersecurity/${t}${c.reset}\n`);
    return;
  }

  console.log(`\n${c.gold}🛡️ Ghiduri de Cybersecurity & Securitate Hardware:${c.reset}\n`);
  Object.entries(CYBER_TOPICS).forEach(([k, v]) => {
    console.log(`  • ${c.red}${c.bold}${k.padEnd(10)}${c.reset} - ${v.title}`);
  });
  console.log(`\n${c.dim}Rulează: \`npx reznex cyber badusb\`, \`npx reznex cyber deauth\`, \`npx reznex cyber mitm\`${c.reset}`);
  console.log(`${c.gray}Toate ghidurile: https://www.reznex.ro/cybersecurity${c.reset}\n`);
}

const SMARTHOME_TOPICS = {
  'zigbee': {
    title: 'Zigbee 3.0 vs WiFi & Matter',
    desc: 'Zigbee funcționează ca rețea MESH la 2.4 GHz. Dispozitivele alimentate continuu (becuri, prize) acționează ca Routere, extinzând raza senzorilor pe baterie (End Devices).'
  },
  'homeassistant': {
    title: 'Home Assistant & Integrare Locală',
    desc: 'Platformă open-source de automatizare 100% locală, eliminând dependența de cloud-uri externe și latența asociată.'
  },
  'relee': {
    title: 'Relee Inteligente (Shelly / Sonoff / ESPHome)',
    desc: 'Montaj în doze de perete cu sau fără nul (No Neutral cu bypass). Permite controlul manual de la întrerupător și automat prin MQTT/API.'
  }
};

function handleSmarthome(topic) {
  const t = (topic || '').toLowerCase().trim();
  if (t && SMARTHOME_TOPICS[t]) {
    const item = SMARTHOME_TOPICS[t];
    console.log(`\n${c.emerald}🏡 REZNEX SMART HOME: ${c.bold}${item.title}${c.reset}\n`);
    console.log(`${c.white}${item.desc}${c.reset}\n`);
    console.log(`${c.gray}Ghid complet: https://www.reznex.ro/smarthome/${t}${c.reset}\n`);
    return;
  }

  console.log(`\n${c.gold}🏡 Ghiduri Smart Home & IoT Reznex:${c.reset}\n`);
  Object.entries(SMARTHOME_TOPICS).forEach(([k, v]) => {
    console.log(`  • ${c.emerald}${c.bold}${k.padEnd(14)}${c.reset} - ${v.title}`);
  });
  console.log(`\n${c.dim}Rulează: \`npx reznex smarthome zigbee\`, \`npx reznex smarthome homeassistant\`${c.reset}`);
  console.log(`${c.gray}Toate ghidurile: https://www.reznex.ro/smarthome${c.reset}\n`);
}

const RFID_TOPICS = {
  '125khz': 'Carduri LF (Low Frequency) - EM4100, T5577. Nu au criptare, transmit doar un UID de 32/64 biți în clar. Pot fi clonate instant cu orice dispozitiv handheld simplu.',
  'mifare': 'Carduri HF (13.56 MHz) - MIFARE Classic 1K/4K. Folosesc 16 sectoare cu chei A și B. Vulnerabile la atacuri Nested și Darkside din cauza generatorului PRNG slab.',
  'desfire': 'Carduri HF Securizate - MIFARE DESFire EV1/EV2/EV3. Criptare hardware AES-128 și 3DES, imposibil de clonat în prezent dacă cheile sunt gestionate corect.',
  'flipper': 'Flipper Zero & Proxmark3 - Unelte de cercetare și audit hardware pentru analiză de protocoale RF, Sub-GHz, NFC, RFID și infraroșu.'
};

function handleRfid(topic) {
  const t = (topic || '').toLowerCase().trim();
  if (t && RFID_TOPICS[t]) {
    console.log(`\n${c.cyan}💳 REZNEX RFID/NFC: ${c.bold}${t.toUpperCase()}${c.reset}\n`);
    console.log(`${c.white}${RFID_TOPICS[t]}${c.reset}\n`);
    console.log(`${c.gray}Ghid complet: https://www.reznex.ro/rfid${c.reset}\n`);
    return;
  }

  console.log(`\n${c.gold}💳 Ghiduri RFID & Contactless Reznex:${c.reset}\n`);
  Object.entries(RFID_TOPICS).forEach(([k, v]) => {
    console.log(`  • ${c.cyan}${c.bold}${k.padEnd(10)}${c.reset} - ${v.slice(0, 65)}...`);
  });
  console.log(`\n${c.dim}Rulează: \`npx reznex rfid 125khz\`, \`npx reznex rfid mifare\`, \`npx reznex rfid desfire\`${c.reset}`);
  console.log(`${c.gray}Toate ghidurile: https://www.reznex.ro/rfid${c.reset}\n`);
}

const QUIZ_QUESTIONS = [
  {
    q: 'Care este impedanța caracteristică standard a unui dipol semi-undă alimentat în centru în spațiu liber?',
    options: ['A) 50 Ω', 'B) 73 Ω', 'C) 300 Ω'],
    correct: 'B',
    explanation: 'Dipolul simetric semi-undă în spațiu liber are impedanța teoretică de ~73 Ω (adesea adaptat la 50 Ω prin coborârea brațelor în V inversat la 120°).'
  },
  {
    q: 'Ce înseamnă codul Q "QSL"?',
    options: ['A) Confirm primirea / recepția', 'B) Trec pe altă frecvență', 'C) Emit cu putere mică'],
    correct: 'A',
    explanation: 'QSL confirmă recepția mesajului sau a raportului de control.'
  },
  {
    q: 'Care este tensiunea maximă recomandată pe pinii GPIO ai unui microcontroler ESP32?',
    options: ['A) 5.0 V', 'B) 3.3 V', 'C) 1.8 V'],
    correct: 'B',
    explanation: 'Pinii ESP32 operează la nivel logic de 3.3V și NU sunt oficial toleranți la 5V.'
  },
  {
    q: 'Care este lățimea benzii de radioamatori de 2 metri (VHF) în Regiunea 1 IARU (România)?',
    options: ['A) 144.000 - 146.000 MHz', 'B) 144.000 - 148.000 MHz', 'C) 140.000 - 150.000 MHz'],
    correct: 'A',
    explanation: 'În Regiunea 1 (Europa / România), banda de 2m este alocată între 144.000 și 146.000 MHz.'
  },
  {
    q: 'Ce rol are un condensator de decuplare (100nF ceramic) plasat lângă pinul VCC al unui integrat?',
    options: ['A) Crește tensiunea de alimentare', 'B) Filtrează zgomotul de înaltă frecvență și paraziții tranzitorii', 'C) Măsoară curentul consumat'],
    correct: 'B',
    explanation: 'Condensatorul oferă o cale de impedanță joasă la masă pentru vârfurile de curent de înaltă frecvență.'
  }
];

async function handleQuiz() {
  console.log(`\n${c.gold}╔══════════════════════════════════════════════════════════════╗
║        SIMULATOR EXAMEN RADIOAMATOR & ELECTRONICĂ REZNEX     ║
╚══════════════════════════════════════════════════════════════╝${c.reset}\n`);

  let score = 0;

  for (let i = 0; i < QUIZ_QUESTIONS.length; i++) {
    const item = QUIZ_QUESTIONS[i];
    console.log(`${c.bold}${c.gold}Întrebarea ${i + 1}/${QUIZ_QUESTIONS.length}:${c.reset} ${c.white}${item.q}${c.reset}`);
    item.options.forEach((opt) => console.log(`  ${opt}`));

    const ans = await promptInput(`\n${c.cyan}Alege răspunsul (A/B/C): ${c.reset}`);
    const normalized = (ans || '').toUpperCase().trim();

    if (normalized === item.correct) {
      console.log(`${c.emerald}✔ Corect!${c.reset} ${c.dim}${item.explanation}${c.reset}\n`);
      score++;
    } else {
      console.log(`${c.red}✘ Greșit!${c.reset} Răspunsul corect era ${c.bold}${item.correct}${c.reset}.`);
      console.log(`${c.dim}${item.explanation}${c.reset}\n`);
    }
  }

  const percent = Math.round((score / QUIZ_QUESTIONS.length) * 100);
  console.log(`${c.gold}──────────────────────────────────────────────────────────────${c.reset}`);
  console.log(`Rezultat final: ${c.bold}${score}/${QUIZ_QUESTIONS.length}${c.reset} (${percent}%)`);
  if (percent >= 80) {
    console.log(`${c.emerald}${c.bold}🎉 Felicitări! Ai promovat simularea de examen!${c.reset}`);
  } else {
    console.log(`${c.amber}Mai ai de repetat câteva noțiuni înainte de examenul ANCOM.${c.reset}`);
  }
  console.log(`${c.gray}Simulare completă cu peste 500 de grile: https://www.reznex.ro/pregatire/simulare${c.reset}\n`);
}

function handleBands() {
  console.log(`\n${c.gold}📻 Benzi Radioamatori ANCOM / IARU Regiunea 1 (România):${c.reset}\n`);
  console.log(`${c.dim}BANDĂ    FRECVENȚĂ (MHz)       STATUT       MODURI PRINCIPALE${c.reset}`);
  console.log(`${c.gray}─────────────────────────────────────────────────────────────────${c.reset}`);
  console.log(`160m     1.810 - 2.000         Primar       CW, SSB, FT8`);
  console.log(`80m      3.500 - 3.800         Primar       CW, SSB, Digitale`);
  console.log(`40m      7.000 - 7.200         Primar       CW, SSB, RTTY, FT8`);
  console.log(`20m      14.000 - 14.350       Primar       CW, SSB, Satelit, FT8`);
  console.log(`15m      21.000 - 21.450       Primar       CW, SSB, Digitale`);
  console.log(`10m      28.000 - 29.700       Primar       CW, SSB, FM, Repetoare 29MHz`);
  console.log(`${c.cyan}2m (VHF) 144.000 - 146.000     Primar       FM, Simplex, Repetoare, SSB DX${c.reset}`);
  console.log(`${c.magenta}70cm     430.000 - 440.000     Secundar     FM, DMR, D-Star, C4FM, Sateliți${c.reset}`);
  console.log(`\n${c.gray}Ghid complet legislație ANCOM: https://www.reznex.ro/pregatire/legislatie${c.reset}\n`);
}

const CABLE_LOSS_DB_100M = {
  'rg58': { '145': 18.5, '435': 34.0, name: 'RG-58 (Standard 50Ω)' },
  'rg213': { '145': 8.5, '435': 16.5, name: 'RG-213 (Gros 10.3mm 50Ω)' },
  'h155': { '145': 9.2, '435': 16.8, name: 'H-155 (Low-Loss 5.4mm)' },
  'lmr400': { '145': 4.9, '435': 8.8, name: 'LMR-400 / CNT-400 Ultra Low Loss' }
};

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

  if (t === 'yagi') {
    const freq = parseFloat(args[0]);
    if (isNaN(freq) || freq <= 0) {
      console.log(`\n${c.amber}Utilizare:${c.reset} npx reznex calc yagi <frecventa_MHz>`);
      console.log(`Exemplu:   ${c.gold}npx reznex calc yagi 433.92${c.reset} (pentru 3 elemente UHF)\n`);
      return;
    }
    const lambda = 300 / freq;
    const reflector = (150 / freq) * 0.98;
    const driven = (143 / freq);
    const director = (138 / freq) * 0.95;
    const spacingRef = lambda * 0.2;
    const spacingDir = lambda * 0.18;

    console.log(`\n${c.gold}╔══════════════════════════════════════════════════════════════╗
║            CALCULATOR ANTENĂ YAGI-UDA (3 ELEMENTE)           ║
╚══════════════════════════════════════════════════════════════╝${c.reset}`);
    console.log(`  Frecvență:          ${c.bold}${freq} MHz${c.reset} (λ = ${(lambda * 100).toFixed(1)} cm)`);
    console.log(`  Reflector (spate):  ${c.gold}${(reflector * 100).toFixed(1)} cm${c.reset}`);
    console.log(`  Element radiant:    ${c.cyan}${(driven * 100).toFixed(1)} cm${c.reset} (Dipol)`);
    console.log(`  Director (față):    ${c.emerald}${(director * 100).toFixed(1)} cm${c.reset}`);
    console.log(`  Distanță Refl-Rad:  ${(spacingRef * 100).toFixed(1)} cm`);
    console.log(`  Distanță Rad-Dir:   ${(spacingDir * 100).toFixed(1)} cm`);
    console.log(`  Câștig estimat:     ~7.2 dBi (Impedanță ~50Ω)\n`);
    return;
  }

  if (t === 'coax') {
    const cable = (args[0] || 'rg58').toLowerCase();
    const lengthM = parseFloat(args[1] || '10');
    const freqBand = args[2] === '435' ? '435' : '145';

    if (!CABLE_LOSS_DB_100M[cable]) {
      console.log(`\n${c.amber}Cabluri disponibile:${c.reset} rg58, rg213, h155, lmr400`);
      console.log(`Exemplu: ${c.gold}npx reznex calc coax h155 15 145${c.reset} (15m la 145MHz)\n`);
      return;
    }

    const lossPer100 = CABLE_LOSS_DB_100M[cable][freqBand];
    const totalLossDb = (lossPer100 * lengthM) / 100;
    const powerEfficiency = Math.pow(10, -totalLossDb / 10) * 100;

    console.log(`\n${c.gold}╔══════════════════════════════════════════════════════════════╗
║              CALCULATOR ATENUARE CABLU COAXIAL               ║
╚══════════════════════════════════════════════════════════════╝${c.reset}`);
    console.log(`  Cablu:             ${c.bold}${CABLE_LOSS_DB_100M[cable].name}${c.reset}`);
    console.log(`  Lungime linie:     ${lengthM} metri la frecvența de ${freqBand} MHz`);
    console.log(`  Pierdere totală:   ${c.red}${totalLossDb.toFixed(2)} dB${c.reset}`);
    console.log(`  Putere livrată:    ${c.emerald}${powerEfficiency.toFixed(1)}%${c.reset} din puterea stației ajunge la antenă\n`);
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

  if (t === 'divider') {
    const vin = parseFloat(args[0]);
    const r1 = parseFloat(args[1]);
    const r2 = parseFloat(args[2]);
    if (isNaN(vin) || isNaN(r1) || isNaN(r2) || (r1 + r2) <= 0) {
      console.log(`\n${c.amber}Utilizare:${c.reset} npx reznex calc divider <Vin> <R1_ohm> <R2_ohm>`);
      console.log(`Exemplu:   ${c.gold}npx reznex calc divider 5 10000 20000${c.reset} (5V cu 10k/20k)\n`);
      return;
    }
    const vout = vin * (r2 / (r1 + r2));
    console.log(`\n${c.gold}⚡ Divizor Rezistiv de Tensiune:${c.reset}`);
    console.log(`  Tensiune intrare (Vin): ${vin} V`);
    console.log(`  Tensiune ieșire (Vout): ${c.emerald}${c.bold}${vout.toFixed(3)} V${c.reset}`);
    console.log(`  Raport de divizare:     1:${((r1 + r2) / r2).toFixed(2)}\n`);
    return;
  }

  console.log(`\n${c.gold}📐 Calculatoare Rapide în Terminal:${c.reset}`);
  console.log(`  • ${c.cyan}npx reznex calc dipole <MHz>${c.reset}               - Dimensiuni antenă dipol`);
  console.log(`  • ${c.cyan}npx reznex calc yagi <MHz>${c.reset}                 - Dimensiuni Yagi-Uda 3 elem.`);
  console.log(`  • ${c.cyan}npx reznex calc coax <tip> <m> <banda>${c.reset}     - Atenuare cablu (rg58, h155, lmr400)`);
  console.log(`  • ${c.cyan}npx reznex calc ohm <V> <A>${c.reset}                 - Legea lui Ohm & Putere`);
  console.log(`  • ${c.cyan}npx reznex calc divider <Vin> <R1> <R2>${c.reset}    - Divizor de tensiune`);
  console.log(`\n${c.gray}Calculatoare complete: https://www.reznex.ro/radio/calculator-antene${c.reset}\n`);
}

function handleDownloadGuide() {
  const guideContent = `================================================================================
                    REZNEX ENGINEERING & MAKER NETWORK
                        GHID COMPLET COMENZI TERMINAL
================================================================================

1. COMENZI PROFIL & AUTENTIFICARE
--------------------------------------------------------------------------------
npx reznex whoami               Afiseaza profilul tau, badge-urile si proiectele
npx reznex login [API_KEY]      Salveaza API Key-ul personal local (~/.reznexrc)
npx reznex logout               Sterge cheia locala din terminal

2. DIAGRAME PINOUT HARDWARE (ASCII ART)
--------------------------------------------------------------------------------
npx reznex pinout esp32         ESP32 DevKit V1 (30 & 38 pini, I2C, SPI, ADC)
npx reznex pinout nano          Arduino Nano / Uno (ATmega328P)
npx reznex pinout pico          Raspberry Pi Pico (RP2040)
npx reznex pinout stm32         STM32 BluePill (ARM Cortex-M3)
npx reznex pinout sx1276        Modul LoRa RF 868MHz / 433MHz
npx reznex pinout rc522         Modul Cititor RFID 13.56MHz
npx reznex pinout nrf24l01      Transceiver RF 2.4GHz
npx reznex pinout dht22         Senzor Temperatura & Umiditate

3. CALCULATOARE HARDWARE & RF
--------------------------------------------------------------------------------
npx reznex calc dipole <MHz>    Calculeaza lungimea totala si a fiecarui brat
npx reznex calc yagi <MHz>      Calculeaza dimensiuni Yagi-Uda 3 elemente
npx reznex calc coax <cablu> <m> [145/435]  Calculeaza atenuarea pe linie in dB
npx reznex calc ohm <V> <A>     Calculeaza rezistenta si puterea disipata
npx reznex calc divider <V> <R1> <R2>  Calculeaza tensiunea Vout divizor

4. RADIOAMATORI & PREGATIRE ANCOM
--------------------------------------------------------------------------------
npx reznex radio [COD_Q]        Dictionar coduri Q (QTH, QSL, QSO, QRM, etc.)
npx reznex radio NATO           Tabela de deletraj fonetic ICAO/NATO
npx reznex exam                 Simulator interactiv de examen radioamator
npx reznex ancom bands          Tabelul de frecvente si benzi alocate in Romania
npx reznex repeaters [filtru]   Lista completa a repetoarelor radio din Romania

5. GHIDURI TEHNICE & SECURITATE
--------------------------------------------------------------------------------
npx reznex cyber [topic]        Ghiduri BadUSB, Deauth WiFi, MitM, Phishing
npx reznex smarthome [topic]    Ghiduri Zigbee, Home Assistant, Relee doza
npx reznex rfid [topic]         Ghiduri RFID 125kHz, MIFARE Classic, DESFire
npx reznex dict [termen]        Dictionar explicativ pentru termeni tehnici

6. NAVIGARE & RESURSE WEB
--------------------------------------------------------------------------------
npx reznex open [sectiune]      Deschide pagina dorita in browserul implicit
npx reznex guide                Re-genereaza acest fisier text pe calculatorul tau

================================================================================
REZNEX ENGINEERING NETWORK • https://www.reznex.ro • contact@reznex.ro
================================================================================`;

  const targetPath = path.join(process.cwd(), 'REZNEX_TERMINAL_GUIDE.txt');
  fs.writeFileSync(targetPath, guideContent, 'utf8');
  console.log(`\n${c.emerald}✔ Fișierul a fost salvat cu succes în directorul curent:${c.reset}`);
  console.log(`${c.gold}${targetPath}${c.reset}\n`);
}

function handleOpen(dest) {
  const map = {
    'biblioteca': 'https://www.reznex.ro/biblioteca',
    'antene': 'https://www.reznex.ro/antene',
    'proiecte': 'https://www.reznex.ro/projects',
    'api-key': 'https://www.reznex.ro/api-key',
    'radio': 'https://www.reznex.ro/radio',
    'repetoare': 'https://www.reznex.ro/radio/repetoare',
    'smarthome': 'https://www.reznex.ro/smarthome',
    'cyber': 'https://www.reznex.ro/cybersecurity',
    'rfid': 'https://www.reznex.ro/rfid',
    'pinouts': 'https://www.reznex.ro/pinouts',
    'simulare': 'https://www.reznex.ro/pregatire/simulare',
    'terminal': 'https://www.reznex.ro/terminal',
    'parteneri': 'https://www.reznex.ro/parteneri',
  };
  const targetUrl = map[dest] || 'https://www.reznex.ro';
  console.log(`${c.dim}Se deschide în browser:${c.reset} ${c.gold}${targetUrl}${c.reset}`);

  const startCmd = process.platform === 'win32' ? 'start' : process.platform === 'darwin' ? 'open' : 'xdg-open';
  exec(`${startCmd} ${targetUrl}`);
}

async function handleInteractiveMenu() {
  console.log(`${c.gold}╔══════════════════════════════════════════════════════════════╗
║               MENIU PRINCIPAL REZNEX INTERACTIV              ║
╚══════════════════════════════════════════════════════════════╝${c.reset}\n`);

  console.log(`  ${c.bold}1.${c.reset} 👤 Profilul meu & Proiecte (${c.gold}whoami${c.reset})`);
  console.log(`  ${c.bold}2.${c.reset} 📋 Pinout-uri Hardware (ESP32, Nano, Pico, STM32, LoRa)`);
  console.log(`  ${c.bold}3.${c.reset} 📐 Calculatoare Antene & Circuite Electrice`);
  console.log(`  ${c.bold}4.${c.reset} 📻 Simulator Examen ANCOM & Coduri Q`);
  console.log(`  ${c.bold}5.${c.reset} 📡 Lista Repetoare Radioamatori România`);
  console.log(`  ${c.bold}6.${c.reset} 🛡️ Ghiduri Cybersecurity & Atacuri Hardware`);
  console.log(`  ${c.bold}7.${c.reset} 🏡 Ghiduri Smart Home & IoT`);
  console.log(`  ${c.bold}8.${c.reset} 💳 Ghiduri RFID & Carduri Contactless`);
  console.log(`  ${c.bold}9.${c.reset} 📖 Dicționar Tehnic & Hardware`);
  console.log(`  ${c.bold}10.${c.reset} 📄 Descarcă Ghidul de Comenzi (.TXT)`);
  console.log(`  ${c.bold}11.${c.reset} 🌐 Deschide Reznex în Browser`);
  console.log(`  ${c.bold}0.${c.reset} ❌ Ieșire\n`);

  const choice = await promptInput(`${c.cyan}${c.bold}Alege o opțiune (0-11): ${c.reset}`);

  switch (choice.trim()) {
    case '1':
      await handleWhoami();
      break;
    case '2': {
      const board = await promptInput(`${c.bold}Introdu placa (esp32/nano/pico/stm32/sx1276/rc522): ${c.reset}`);
      handlePinout(board);
      break;
    }
    case '3': {
      console.log(`Calculatoare: 1) Dipol  2) Yagi  3) Coax  4) Ohm  5) Divizor`);
      const calcChoice = await promptInput(`Alege calculator: `);
      if (calcChoice === '1') {
        const f = await promptInput(`Frecvență (MHz): `);
        handleCalc('dipole', f);
      } else if (calcChoice === '2') {
        const f = await promptInput(`Frecvență (MHz): `);
        handleCalc('yagi', f);
      } else if (calcChoice === '4') {
        const v = await promptInput(`Volți: `);
        const a = await promptInput(`Amperi: `);
        handleCalc('ohm', v, a);
      } else {
        handleCalc();
      }
      break;
    }
    case '4':
      await handleQuiz();
      break;
    case '5':
      handleRepeaters();
      break;
    case '6':
      handleCyber();
      break;
    case '7':
      handleSmarthome();
      break;
    case '8':
      handleRfid();
      break;
    case '9': {
      const term = await promptInput(`Introdu termenul (ex: swr, lora, spi, badusb): `);
      handleDict(term);
      break;
    }
    case '10':
      handleDownloadGuide();
      break;
    case '11': {
      const sec = await promptInput(`Secțiune (biblioteca, antene, proiecte, api-key, terminal): `);
      handleOpen(sec);
      break;
    }
    case '0':
    default:
      console.log(`${c.dim}La revedere! Mulțumim că folosești Reznex CLI.${c.reset}\n`);
      break;
  }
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

    case 'repeaters':
    case 'repeater':
    case 'repetoare':
      handleRepeaters(args[1]);
      break;

    case 'ancom':
    case 'exam':
    case 'quiz':
    case 'simulare':
      if (args[1] === 'bands' || args[1] === 'benzi') {
        handleBands();
      } else {
        await handleQuiz();
      }
      break;

    case 'bands':
    case 'benzi':
      handleBands();
      break;

    case 'cyber':
    case 'cybersecurity':
    case 'security':
      handleCyber(args[1]);
      break;

    case 'smarthome':
    case 'smart':
    case 'iot':
      handleSmarthome(args[1]);
      break;

    case 'rfid':
    case 'nfc':
      handleRfid(args[1]);
      break;

    case 'dict':
    case 'dictionar':
    case 'termeni':
      handleDict(args[1]);
      break;

    case 'calc':
      handleCalc(args[1], ...args.slice(2));
      break;

    case 'guide':
    case 'download':
    case 'download-guide':
      handleDownloadGuide();
      break;

    case 'open':
    case 'docs':
      handleOpen(args[1]);
      break;

    case 'menu':
    case 'interactive':
      await handleInteractiveMenu();
      break;

    case 'help':
    default:
      if (!command) {
        await handleInteractiveMenu();
        return;
      }

      console.log(`${c.bold}Toate comenzile disponibile în Reznex CLI:${c.reset}\n`);
      console.log(`  ${c.gold}npx reznex menu${c.reset}                     Meniu principal interactiv TUI`);
      console.log(`  ${c.gold}npx reznex whoami${c.reset}                   Afișează profilul tău, proiectele și antenele`);
      console.log(`  ${c.gold}npx reznex login${c.reset}                    Conectează-te cu API Key-ul tău de pe Reznex`);
      console.log(`  ${c.gold}npx reznex pinout <board>${c.reset}           Diagrame pini (esp32, nano, pico, stm32, sx1276, rc522)`);
      console.log(`  ${c.gold}npx reznex calc <tip> [valori]${c.reset}      Calculatoare RF & electronice (dipole, yagi, coax, ohm, divider)`);
      console.log(`  ${c.gold}npx reznex exam${c.reset}                     Simulator examen radioamator & electronică`);
      console.log(`  ${c.gold}npx reznex bands${c.reset}                    Benzi și frecvențe radioamatori ANCOM`);
      console.log(`  ${c.gold}npx reznex repeaters [filtru]${c.reset}        Lista completă repetoare VHF/UHF din România`);
      console.log(`  ${c.gold}npx reznex radio [cod/indicativ]${c.reset}    Dicționar coduri Q și deletraj fonetic NATO`);
      console.log(`  ${c.gold}npx reznex cyber [topic]${c.reset}              Ghiduri cybersecurity (badusb, deauth, mitm, phishing)`);
      console.log(`  ${c.gold}npx reznex smarthome [topic]${c.reset}          Ghiduri smart home (zigbee, homeassistant, relee)`);
      console.log(`  ${c.gold}npx reznex rfid [topic]${c.reset}               Ghiduri RFID & NFC (125khz, mifare, desfire, flipper)`);
      console.log(`  ${c.gold}npx reznex dict [termen]${c.reset}              Dicționar explicativ termeni hardware`);
      console.log(`  ${c.gold}npx reznex guide${c.reset}                    Descarcă ghidul complet .TXT în folderul curent`);
      console.log(`  ${c.gold}npx reznex open [sectiune]${c.reset}          Deschide secțiuni Reznex în browser`);
      console.log(`  ${c.gold}npx reznex logout${c.reset}                   Șterge cheia salvată local din ~/.reznexrc\n`);
      console.log(`${c.gray}Generează o cheie API personală: https://www.reznex.ro/api-key${c.reset}\n`);
      break;
  }
}

main().catch((err) => {
  console.error(`\n${c.red}Eroare neașteptată:${c.reset}`, err.message);
  process.exit(1);
});
