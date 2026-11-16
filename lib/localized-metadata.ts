import type { Metadata } from "next";
import { cookies } from "next/headers";

type EnglishMetadata = {
  title: string;
  description: string;
  keywords: string[];
};

const ENGLISH_METADATA: Record<string, EnglishMetadata> = {
  "/radio/licenta-ancom": { title: "Amateur Radio School & ANCOM Exam Practice | Reznex", description: "Discover amateur radio with lessons, explained practice questions, and Class III and IV exam simulators. Find your starting point with Reznex.", keywords: ["amateur radio", "ANCOM exam preparation", "radio lessons", "Class IV practice exam", "Class III practice exam"] },
  "/media": { title: "Media & Press | Reznex", description: "Meet Reznex media partners Zenith Advertising and InstaPress, and explore coverage of the platform in the press and technology publications.", keywords: ["Reznex media", "Reznex press", "Zenith Advertising", "media partners"] },
  "/projects/wip": { title: "Work in Progress: Prototypes & Build Journals | Reznex", description: "Document your hardware, ESP32, Arduino, and IoT builds in progress. Share photos, components, and updates, and get help from Reznex members.", keywords: ["work in progress", "hardware prototypes", "ESP32 projects", "Arduino projects", "build journal", "maker community"] },
  "/learn": {
    title: "Electronics Lessons | Learn Electronics with Reznex",
    description: "Explore practical electronics lessons, from essential components to complete projects.",
    keywords: ["electronics lessons", "learn electronics", "electronics projects", "microcontroller tutorials"],
  },
  "/cybersecurity": {
    title: "Cybersecurity and Networking | Reznex",
    description: "Learn cybersecurity, networking, and hardware fundamentals through practical guides to Wi-Fi security, MITM, DDoS, phishing, and ESP32.",
    keywords: ["cybersecurity", "networking", "Wi-Fi security", "ESP32 security", "phishing prevention"],
  },
  "/cybersecurity/badusb": {
    title: "BadUSB Explained: Rubber Ducky and USB Security | Reznex",
    description: "Learn how BadUSB attacks use devices that impersonate keyboards, why unknown USB devices are risky, and how to protect your computer.",
    keywords: ["BadUSB", "Rubber Ducky", "USB security", "keyboard injection"],
  },
  "/cybersecurity/ddos": {
    title: "DDoS Attacks Explained | Reznex",
    description: "Understand denial-of-service attacks, botnets, how they overwhelm servers, and the defenses used to keep services available.",
    keywords: ["DDoS", "denial of service", "botnet", "server security"],
  },
  "/cybersecurity/deauth": {
    title: "Wi-Fi Deauthentication and ESP32 Security | Reznex",
    description: "Learn why some Wi-Fi networks are vulnerable to deauthentication and how ESP32 boards are used in authorized security testing.",
    keywords: ["Wi-Fi deauthentication", "ESP32 security", "wireless security", "authorized security testing"],
  },
  "/cybersecurity/dns-http": {
    title: "How DNS, HTTP, and HTTPS Work | Reznex",
    description: "Follow what happens when you visit a website, understand DNS and HTTP, and learn how HTTPS helps protect your connection.",
    keywords: ["DNS explained", "HTTP vs HTTPS", "web security", "how the internet works"],
  },
  "/cybersecurity/ghid-fortificare": {
    title: "Secure Your Home Network: A Practical Guide | Reznex",
    description: "A step-by-step guide to replacing default passwords, configuring your router, and reducing unauthorized access to your home network.",
    keywords: ["secure home network", "router security", "Wi-Fi security guide", "network hardening"],
  },
  "/cybersecurity/mitm": {
    title: "Man-in-the-Middle Attacks Explained | Reznex",
    description: "Learn how attackers can intercept data on insecure public Wi-Fi and how encryption and safer browsing habits reduce the risk.",
    keywords: ["man-in-the-middle attack", "MITM", "public Wi-Fi security", "data interception"],
  },
  "/cybersecurity/phishing": {
    title: "Phishing: How to Spot Scams and Social Engineering | Reznex",
    description: "Learn to recognize fake links and emails, understand common phishing tactics, and protect your accounts from social engineering.",
    keywords: ["phishing", "spot fake emails", "social engineering", "online scam prevention"],
  },
  "/cybersecurity/radio-signal": {
    title: "Garage Door and Gate Radio Signals | Reznex",
    description: "Understand radio-frequency signals, the difference between fixed and rolling codes, and how remotes for cars and gates communicate.",
    keywords: ["radio frequency", "rolling code", "garage remote security", "gate remote"],
  },
  "/cybersecurity/mfa-passkeys": { title: "MFA, Passkeys, and Account Takeovers | Reznex", description: "Learn how multi-factor authentication and passkeys protect accounts and how to respond to account takeover attempts.", keywords: ["MFA", "passkeys", "account security", "account takeover"] },
  "/cybersecurity/ransomware-backups": { title: "Ransomware and Backup Protection | Reznex", description: "Understand ransomware, the 3-2-1 backup rule, and how to prepare for safe data recovery.", keywords: ["ransomware", "backup protection", "3-2-1 backup", "data recovery"] },
  "/cybersecurity/web-app-security": { title: "Web Application Security: Injection and Access Control | Reznex", description: "Learn the basics of injection flaws, authentication, and access control through defensive web security examples.", keywords: ["web application security", "SQL injection", "access control", "OWASP"] },
  "/cybersecurity/smart-home-iot": { title: "Smart Home and IoT Security | Reznex", description: "Learn how to reduce risks from connected cameras, sensors, and smart home devices with practical security steps.", keywords: ["IoT security", "smart home security", "network segmentation", "connected devices"] },
  "/cybersecurity/password-managers": { title: "Compromised Passwords and Password Managers | Reznex", description: "Learn how password exposure happens and how password managers help you use unique credentials.", keywords: ["compromised passwords", "password manager", "credential stuffing", "account security"] },
  "/cybersecurity/sim-swap": { title: "SIM Swap Attacks and Phone Number Security | Reznex", description: "Understand SIM swap attacks, warning signs, and steps to protect accounts tied to your phone number.", keywords: ["SIM swap", "phone number security", "SMS authentication", "account protection"] },
  "/cybersecurity/software-supply-chain": { title: "Software Supply Chain Security | Reznex", description: "Explore software dependency risks, SBOMs, update integrity, and practical supply chain security measures.", keywords: ["software supply chain", "software dependencies", "SBOM", "software security"] },
  "/cybersecurity/wifi-router": {
    title: "How Wi-Fi and Routers Work | Reznex",
    description: "Understand IP and MAC addresses and how Wi-Fi uses radio waves to connect devices to your network.",
    keywords: ["how Wi-Fi works", "router explained", "IP address", "MAC address"],
  },
  "/rfid": {
    title: "RFID and NFC Security Course | Reznex",
    description: "A practical course covering RFID and NFC, radio signals, security testing, and cryptographic protocols.",
    keywords: ["RFID course", "NFC security", "RFID protocols", "hardware security"],
  },
  "/rfid/clonare-interfon-125khz": {
    title: "125 kHz Access Fobs: EM4100 and T5577 | Reznex",
    description: "Learn how unencrypted 125 kHz access fobs work and understand the security limitations of rewritable T5577 tags.",
    keywords: ["125 kHz RFID", "EM4100", "T5577", "access fob security"],
  },
  "/rfid/cum-functioneaza-tagurile": {
    title: "How RFID Tags Work | Reznex",
    description: "Explore the parts of an RFID tag, including its antenna and chip, and learn about load modulation and inductive power.",
    keywords: ["how RFID tags work", "RFID antenna", "load modulation", "RFID basics"],
  },
  "/rfid/desfire-ultralight-securitate": {
    title: "MIFARE DESFire and Ultralight Security | Reznex",
    description: "An introduction to secure access systems using AES-128, 3DES, and MIFARE DESFire EV2 and EV3 protocols.",
    keywords: ["MIFARE DESFire", "MIFARE Ultralight", "AES-128", "RFID access security"],
  },
  "/rfid/flipper-zero-rfid": {
    title: "Flipper Zero for RFID and NFC Security Testing | Reznex",
    description: "Learn how Flipper Zero can support authorized hardware audits and the analysis of 125 kHz and 13.56 MHz radio signals.",
    keywords: ["Flipper Zero RFID", "NFC testing", "RFID audit", "radio signal analysis"],
  },
  "/rfid/ghid-protectie-rfid": {
    title: "RFID Protection: Practical Safety Guide | Reznex",
    description: "Learn practical ways to reduce RFID skimming risks and understand the limits of blocking cards and protective accessories.",
    keywords: ["RFID protection", "RFID skimming", "contactless card safety", "RFID security"],
  },
  "/rfid/introducere-rfid-nfc": {
    title: "RFID and NFC: An Introduction | Reznex",
    description: "Learn what RFID and NFC mean, how 125 kHz and 13.56 MHz differ, and how contactless radio communication works.",
    keywords: ["RFID vs NFC", "RFID basics", "NFC basics", "125 kHz", "13.56 MHz"],
  },
  "/rfid/mifare-classic-vulnerabilitati": {
    title: "MIFARE Classic and Crypto1 Security | Reznex",
    description: "A defensive overview of Crypto1 security weaknesses in MIFARE Classic cards and the history of Nested and Darkside attacks.",
    keywords: ["MIFARE Classic", "Crypto1", "RFID vulnerabilities", "Nested attack"],
  },
  "/rfid/nfc-plati-telefon": {
    title: "How Secure Are NFC Phone Payments? | Reznex",
    description: "Learn how Apple Pay and Google Pay use tokenization and why payment credentials are not simply copied like ordinary card data.",
    keywords: ["NFC payment security", "Apple Pay security", "Google Pay tokenization", "contactless payments"],
  },
  "/rfid/relay-attack-automotive": {
    title: "Relay Attacks and Keyless Car Security | Reznex",
    description: "Understand relay attacks against keyless entry systems and learn practical steps that can help protect your vehicle.",
    keywords: ["relay attack", "keyless car security", "keyless entry", "Faraday pouch"],
  },
  "/smarthome": {
    title: "Smart Home Course and Practical Guides | Reznex",
    description: "Learn how to build a smart home with practical guides to automation, hubs, lighting, sensors, and security.",
    keywords: ["smart home course", "home automation", "smart home guides", "smart home security"],
  },
  "/smarthome/asistenti-vocali-si-rutine": {
    title: "Voice Assistants and Smart Home Routines | Reznex",
    description: "Set up voice commands and useful automations with routines for Siri, Alexa, and Google Home.",
    keywords: ["voice assistants", "Alexa routines", "Google Home automation", "Siri shortcuts"],
  },
  "/smarthome/ecosisteme-si-hub-uri": {
    title: "Smart Home Hubs and Ecosystems Compared | Reznex",
    description: "Compare Home Assistant, Apple Home, Google Home, Alexa, and Tuya to choose a smart home setup that fits your needs.",
    keywords: ["smart home hubs", "Home Assistant", "Apple Home", "Google Home", "Tuya"],
  },
  "/smarthome/iluminat-inteligent": {
    title: "Smart Lighting: Bulbs, LED Strips, and Switches | Reznex",
    description: "Plan smart lighting scenes and learn how smart bulbs, switches with or without a neutral wire, and relay modules work.",
    keywords: ["smart lighting", "smart bulbs", "smart switches", "LED strips", "neutral wire"],
  },
  "/smarthome/introducere": {
    title: "Smart Home Basics: A Beginner’s Guide | Reznex",
    description: "Learn the essentials of a smart home, how automations and communication protocols work, and where to begin.",
    keywords: ["smart home basics", "beginner smart home guide", "home automation", "smart home protocols"],
  },
  "/smarthome/prize-si-aparate-clasice": {
    title: "Smart Plugs and Energy Monitoring | Reznex",
    description: "Make traditional appliances smarter with connected plugs and relays, and learn how to monitor their energy use.",
    keywords: ["smart plugs", "energy monitoring", "smart relays", "home energy use"],
  },
  "/smarthome/securitate-smart-home": {
    title: "Smart Home Security: Cameras, Locks, and Alarms | Reznex",
    description: "Explore smart locks, intrusion sensors, and IP cameras with local storage to make your home more secure.",
    keywords: ["smart home security", "smart locks", "IP cameras", "intrusion sensors"],
  },
  "/smarthome/senzori-de-miscare": {
    title: "Motion and Presence Sensors: PIR and mmWave | Reznex",
    description: "Compare PIR motion sensors and mmWave presence sensors, then use them to automate lighting and security.",
    keywords: ["PIR sensor", "mmWave presence sensor", "motion sensor", "smart lighting automation"],
  },
  "/smarthome/siguranta": {
    title: "Smart Safety Sensors for Water, Gas, and Smoke | Reznex",
    description: "Learn how leak detectors, gas sensors, smoke alarms, and smart shutoff valves can help prevent household emergencies.",
    keywords: ["smart safety sensors", "water leak detector", "gas sensor", "smoke alarm"],
  },
  "/smarthome/termostate-si-climatizare": {
    title: "Smart Thermostats and Home Climate Control | Reznex",
    description: "Control your home's temperature and explore smart thermostats and radiator valves that can help manage energy use.",
    keywords: ["smart thermostat", "home climate control", "thermostatic radiator valve", "energy saving"],
  },
  "/smarthome/wifi-zigbee": {
    title: "How to Set Up Zigbee in Home Assistant: ZHA Guide | Reznex",
    description: "Set up a local Zigbee network in Home Assistant with ZHA: choose a compatible coordinator, detect the adapter, and pair sensors. Compare Zigbee with Wi-Fi and Matter.",
    keywords: ["set up Zigbee Home Assistant", "Home Assistant ZHA", "Zigbee coordinator setup", "Wi-Fi vs Zigbee", "Matter"],
  },
  "/account": { title: "My Account | Reznex", description: "Manage your Reznex account settings, profile, and security.", keywords: ["Reznex account", "profile settings", "account security"] },
  "/api-key": { title: "API Keys and Portfolio Activity Sync | Reznex", description: "Create a secure personal API key and connect your electronics projects, radio antennas, and Reznex profile to your portfolio or website.", keywords: ["Reznex API key", "portfolio sync", "project API"] },
  "/articole": { title: "Technical Articles | Reznex", description: "Explore practical articles on home automation, the Internet of Things, robotics, and hands-on engineering projects.", keywords: ["electronics articles", "IoT guides", "robotics projects", "home automation"] },
  "/biblioteca": { title: "Technical Library | Reznex", description: "Browse technical documentation, datasheets, electronics books, IoT manuals, and practical resources for your projects.", keywords: ["technical library", "electronics datasheets", "IoT manuals", "engineering resources"] },
  "/compare": { title: "Development Board Comparison: ESP32, Arduino, STM32 | Reznex", description: "Compare the specifications, power use, performance, and price of popular boards, including Arduino, ESP32, Raspberry Pi Pico, and STM32.", keywords: ["development board comparison", "ESP32 vs Arduino", "STM32 comparison", "microcontroller boards"] },
  "/contact": { title: "Contact Reznex", description: "Get in touch about collaborations, suggestions, or questions. Help us grow the hardware and maker community.", keywords: ["contact Reznex", "maker community", "hardware collaboration"] },
  "/despre": { title: "Petru Hârjabă – Founder of Reznex and creator of Tellnex", description: "Meet Petru Hârjabă, Romanian developer, founder of the Reznex platform and creator of Tellnex.", keywords: ["Petru Hârjabă", "Reznex founder", "Tellnex creator"] },
  "/forgot-password": { title: "Reset Your Password | Reznex", description: "Forgot your password? Enter your email address to receive a secure password-reset link.", keywords: ["reset password", "account recovery", "Reznex login"] },
  "/invite": { title: "Invite a Friend to Reznex", description: "Invite makers, electronics enthusiasts, and radio amateurs to join the Reznex technical community.", keywords: ["invite a friend", "maker community", "Reznex invite"] },
  "/login": { title: "Sign In | Reznex", description: "Sign in to your Reznex account to access the platform.", keywords: ["Reznex sign in", "maker account", "account login"] },
  "/memes": { title: "Electronics and Tech Memes | Reznex Community", description: "Enjoy community-made humor about electronics, microcontrollers, programming, and amateur radio. Not safe for work content is not allowed.", keywords: ["electronics memes", "programming memes", "maker humor", "radio amateur memes"] },
  "/parteneri": { title: "Official Partners | Reznex", description: "Meet Reznex partners and trusted collaborators working with us to support the technical community.", keywords: ["Reznex partners", "technical partners", "maker community"] },
  "/portofoliu": { title: "Portfolio Studio · Skills & Projects | Reznex", description: "Build a portfolio of selected projects, evidence-backed skills, contributions and outcomes. Customize and export a PDF with Reznex identity and a QR code.", keywords: ["technical portfolio", "engineering portfolio", "project evidence", "portfolio PDF"] },
  "/privacy": { title: "Privacy Policy | Reznex", description: "Learn how Reznex collects, uses, and protects your personal data under applicable privacy rules, including the GDPR.", keywords: ["Reznex privacy policy", "personal data", "GDPR"] },
  "/projects": { title: "DIY Hardware and Electronics Projects | Reznex", description: "Explore community projects, robots, weather stations, IoT devices, and home automations—or share a project of your own.", keywords: ["electronics projects", "DIY hardware", "IoT projects", "maker projects"] },
  "/projects/new": { title: "Share a Project | Reznex", description: "Publish your electronics or hardware project to the Reznex maker community.", keywords: ["share electronics project", "publish hardware project", "maker community"] },
  "/radio/calculator-antene": { title: "Dipole Antenna Calculator for 144 MHz and Other Bands | Reznex", description: "Calculate starting lengths for half-wave dipoles, Yagi, Slim Jim, and J-Pole antennas. Enter a frequency such as 144 MHz and choose a conductor to get practical dimensions.", keywords: ["144 MHz dipole calculator", "2 meter dipole antenna length", "dipole antenna calculator", "VHF antenna dimensions", "antenna calculator"] },
  "/radio/proiecte-esp32": { title: "ESP32 Radio and Electronics Projects | Reznex Community", description: "Explore community-built ESP32 controllers, TNCs, APRS nodes, and other practical radio and hardware projects.", keywords: ["ESP32 projects", "APRS node", "TNC project", "amateur radio electronics"] },
  "/radio/rtl-sdr": { title: "RTL-SDR and Software-Defined Radio Guide | Reznex", description: "Get started with an RTL-SDR receiver, setup guides, software such as SDR# and GQRX, and radio-signal reception.", keywords: ["RTL-SDR guide", "software-defined radio", "SDR#", "GQRX"] },
  "/pregatire/cod-q": { title: "Q Code and Radio Phonetic Alphabet | Reznex", description: "Practice common Q codes such as QTH, QSL, QRM, and QRN, along with the ICAO phonetic alphabet for your amateur-radio exam.", keywords: ["Q code", "radio phonetic alphabet", "ICAO alphabet", "amateur radio exam"] },
  "/pregatire/ghid-ancom": { title: "Romanian Amateur Radio Exam Registration Guide | Reznex", description: "Learn how to apply for the Romanian amateur radio exam, prepare the required documents, and find official information from ANCOM. Use Reznex topic quizzes to practice exam subjects.", keywords: ["Romanian amateur radio exam registration", "ANCOM exam documents", "amateur radio license", "radio exam guide"] },
  "/pregatire/grile-pe-capitole": { title: "Romanian Amateur Radio Exam Topics 2026: ANCOM Practice Questions | Reznex", description: "Review Romanian amateur radio exam topics through questions on regulations, operating procedures, radio technology, and safety. Practice with explanations and check ANCOM for the current official syllabus and schedule.", keywords: ["Romanian amateur radio exam topics 2026", "ANCOM exam questions", "amateur radio practice test", "radio exam topics"] },
  "/pregatire/legislatie": { title: "Amateur Radio Regulations Practice Test | Reznex", description: "Practice questions on the regulations covered in the amateur-radio licensing exam.", keywords: ["amateur radio regulations", "radio law quiz", "ANCOM exam practice"] },
  "/pregatire/radiotehnica": { title: "Radio Technology and Electronics Practice Questions | Reznex", description: "Review radio technology, circuits, antennas, and electronics for the amateur-radio exam.", keywords: ["radio technology quiz", "electronics exam", "antenna questions"] },
  "/pregatire/siguranta": { title: "Workshop Safety and RF Safety | Reznex", description: "Review electrical safety, safe working practices, and RF exposure guidance for amateur-radio stations.", keywords: ["electrical safety", "RF safety", "amateur radio safety"] },
  "/pregatire/simulare": { title: "Amateur Radio Exam Simulator | Reznex", description: "Test your knowledge with a timed practice exam, scoring, and automatic results by topic.", keywords: ["amateur radio exam simulator", "radio exam practice", "timed quiz"] },
  "/pregatire/simulare/clasa-4": { title: "Class IV Beginner Exam Practice | Reznex", description: "Prepare for the Class IV amateur-radio exam with practice questions on regulations, operating procedures, and safety.", keywords: ["Class IV radio exam", "beginner amateur radio", "radio exam practice"] },
  "/radio": { title: "Amateur Radio Guides, Antenna Tools and ANCOM Practice | Reznex", description: "Explore practical amateur-radio resources: an antenna calculator, Romanian repeater directory, RTL-SDR guide, ESP32 projects, and ANCOM exam practice.", keywords: ["amateur radio Romania", "ANCOM exam practice", "antenna calculator", "radio repeater map", "RTL-SDR"] },
  "/radio/propagare": { title: "Radio Propagation Course: HF, VHF, UHF, Antennas & Repeaters | Reznex", description: "Learn HF, VHF, and UHF propagation, antennas, decibels, squelch, tones, repeaters, and link planning through 15 practical lessons with exercises and technical sources.", keywords: ["radio propagation course", "VHF UHF propagation", "HF propagation", "squelch CTCSS", "radio antennas"] },
  "/radio/propagare/undele-radio-pe-inteles": { title: "Radio Waves, Explained Simply | Reznex", description: "Learn what radio waves are, how frequency relates to wavelength, and how antennas transmit and receive signals.", keywords: ["radio waves explained", "frequency and wavelength", "radio antenna basics"] },
  "/radio/propagare/benzi-hf-vhf-uhf": { title: "HF, VHF and UHF: What Changes? | Reznex", description: "Understand the HF, VHF, and UHF bands, how frequency affects wavelength, and why bands are different from transmission modes.", keywords: ["HF VHF UHF explained", "radio frequency bands", "amateur radio bands"] },
  "/radio/propagare/cum-ajunge-semnalu-la-receptor": { title: "How Radio Signals Reach a Receiver | Reznex", description: "Explore direct paths, ground wave, ionospheric refraction, obstacles, reflections, and radio propagation.", keywords: ["radio propagation basics", "ground wave", "ionospheric refraction"] },
  "/radio/propagare/propagare-vhf-uhf": { title: "VHF and UHF Propagation in Real Terrain | Reznex", description: "Learn about radio horizon, Fresnel zones, diffraction, tropospheric scattering, and ducting for VHF and UHF links.", keywords: ["VHF propagation", "UHF propagation", "radio horizon", "tropospheric ducting"] },
  "/radio/propagare/ionosfera-si-hf": { title: "The Ionosphere and HF Radio Propagation | Reznex", description: "Understand ionospheric regions, HF refraction, MUF, LUF, hops, and skip zones in plain language.", keywords: ["HF propagation", "ionosphere radio", "MUF LUF", "skip zone"] },
  "/radio/propagare/antene-polarizare-si-directivitate": { title: "Radio Antennas: Direction, Polarization and Gain | Reznex", description: "Learn radiation patterns, antenna polarization, directional gain, dBi, and dBd.", keywords: ["radio antenna gain", "antenna polarization", "radiation pattern"] },
  "/radio/propagare/cablu-pierderi-si-swr": { title: "Feed Lines, Matching and SWR Explained | Reznex", description: "Understand coaxial feed-line losses, impedance matching, SWR, and practical measurement limits.", keywords: ["SWR explained", "coax cable loss", "antenna impedance matching"] },
  "/radio/propagare/db-si-bugetul-legaturii": { title: "Decibels and Radio Link Budgets | Reznex", description: "Learn dB, dBm, dBi, free-space path loss, and how to estimate a radio link budget.", keywords: ["radio link budget", "free space path loss", "dB dBm dBi"] },
  "/radio/propagare/propagari-speciale-vhf-uhf": { title: "Ducting, Sporadic E and VHF/UHF Propagation | Reznex", description: "Understand tropospheric ducting, sporadic E, meteor scatter, and other temporary VHF/UHF propagation paths.", keywords: ["VHF propagation modes", "sporadic E", "tropospheric ducting", "meteor scatter"] },
  "/radio/propagare/planificarea-unei-legaturi-radio": { title: "How to Plan a Radio Link | Reznex", description: "Plan a radio link using terrain, antennas, feed-line losses, free-space path loss, receiver performance, and field observations.", keywords: ["radio link planning", "radio link budget", "Fresnel zone", "radio coverage"] },
  "/radio/propagare/squelch-ctcss-dcs": { title: "Squelch, CTCSS and DCS Explained | Reznex", description: "Learn how receiver squelch and tone/code squelch work, and why CTCSS and DCS do not provide privacy or extra range.", keywords: ["squelch explained", "CTCSS DCS", "tone squelch"] },
  "/radio/propagare/cum-functioneaza-un-repetor": { title: "How Amateur Radio Repeaters Work | Reznex", description: "Understand repeater input and output frequencies, offsets, access tones, and how to program a handheld radio.", keywords: ["radio repeater explained", "repeater offset", "repeater CTCSS"] },
  "/radio/propagare/receptie-zgomot-si-sensibilitate": { title: "Radio Reception, Noise and Receiver Sensitivity | Reznex", description: "Understand signal-to-noise ratio, receiver sensitivity and selectivity, and what an S meter can tell you.", keywords: ["radio receiver sensitivity", "signal to noise ratio", "S meter"] },
  "/radio/propagare/diagnosticarea-unei-legaturi-slabe": { title: "Troubleshooting a Weak Radio Link | Reznex", description: "Follow a practical checklist for radio settings, antennas, feed lines, propagation paths, and reception tests.", keywords: ["weak radio signal troubleshooting", "radio antenna problems", "radio link test"] },
  "/radio/propagare/termeni-esentiali-de-radio": { title: "Radio Propagation Glossary | Reznex", description: "Look up key radio propagation, antenna, receiver, and repeater terms in a concise bilingual glossary.", keywords: ["radio propagation glossary", "radio terminology", "amateur radio terms"] },
  "/pinouts": { title: "ESP32 Pinout and Wiring Diagrams: GPIO, ADC, I2C, SPI | Reznex", description: "Use interactive pinout diagrams for ESP32, Arduino, and Raspberry Pi Pico. Check GPIO functions, power and ground pins, ADC, PWM, I2C, SPI, UART, and boot-pin cautions before wiring a project.", keywords: ["ESP32 pinout", "ESP32 pinout diagram", "ESP32 wiring diagram", "Arduino pinout", "GPIO pinout", "I2C SPI pins"] },
  "/resurse": { title: "Maker Resources | Reznex", description: "Find electronics diagrams, useful libraries, source code, and setup guides for Arduino, ESP32, and Raspberry Pi.", keywords: ["maker resources", "Arduino code", "ESP32 guides", "electronics libraries"] },
  "/register": { title: "Create an Account | Reznex", description: "Join the Reznex maker community for free, publish hardware projects, and connect with other builders.", keywords: ["create Reznex account", "maker community", "electronics projects"] },
  "/sugestii": { title: "Suggestions and Platform Feedback | Reznex", description: "Suggest a feature, report a bug, or share an idea that could improve the Reznex platform.", keywords: ["Reznex feedback", "feature request", "report a bug"] },
  "/terminal": { title: "Reznex CLI: Hardware Tools in Your Terminal", description: "Use the official Reznex CLI to look up ESP32, Arduino, and Pico pinouts, calculate antennas, and sync your account.", keywords: ["Reznex CLI", "npx reznex", "ESP32 pinout", "antenna calculator CLI"] },
  "/terms": { title: "Terms and Conditions | Reznex", description: "Read the rules and conditions for using Reznex and learn about your rights and responsibilities as a community member.", keywords: ["Reznex terms", "terms and conditions", "platform rules"] },
  "/vault": { title: "Reznex Vault: Open-Source Hardware Resources", description: "Download open-source resources, ESP32 and Arduino code, ESPHome configurations, and 3D enclosure models for your projects.", keywords: ["open-source hardware", "ESP32 code", "ESPHome YAML", "3D models"] },
};

export async function localizedMetadata(path: string, romanian: Metadata): Promise<Metadata> {
  const metadata: Metadata = {
    ...romanian,
    alternates: { ...romanian.alternates, canonical: new URL(path, "https://www.reznex.ro").href },
  };
  const locale = (await cookies()).get("NEXT_LOCALE")?.value;
  const english = ENGLISH_METADATA[path];
  if (locale !== "en" || !english) return metadata;

  const openGraph = romanian.openGraph ?? {};
  const twitter = romanian.twitter ?? {};
  return {
    ...metadata,
    title: english.title,
    description: english.description,
    keywords: english.keywords,
    openGraph: { ...openGraph, title: english.title, description: english.description, locale: "en_US" },
    twitter: { ...twitter, title: english.title, description: english.description },
  };
}
