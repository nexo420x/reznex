export type DictionaryTranslation = {
  term: string;
  simpleDefinition: string;
  technicalDetails: string;
  example: string;
};

export const DICTIONARY_EN: Record<string, DictionaryTranslation> = {
  "1": {
    term: "Air gap",
    simpleDefinition: "Completely disconnecting a computer or network from the internet and other equipment.",
    technicalDetails: "A security measure that removes network interfaces such as Wi-Fi, Ethernet, and Bluetooth to prevent data from being accessed remotely.",
    example: "Nuclear plant control systems may be kept air-gapped to reduce the risk of internet-based attacks.",
  },
  "2": {
    term: "IP address",
    simpleDefinition: "A unique address assigned to each device connected to a network.",
    technicalDetails: "A numeric identifier used to route data packets across IP networks. IPv4 addresses are 32 bits; IPv6 addresses are 128 bits.",
    example: "When you open a website, your router sends data packets to the IP address of its server.",
  },
  "3": {
    term: "MAC address",
    simpleDefinition: "A unique identifier assigned to a device’s network interface.",
    technicalDetails: "A 48-bit hardware address at OSI Layer 2, used to identify devices on a local area network (LAN).",
    example: "Your router can use a MAC address to identify your laptop when it connects to Wi-Fi.",
  },
  "4": {
    term: "BadUSB",
    simpleDefinition: "A modified USB device that tricks a computer into treating it like a keyboard.",
    technicalDetails: "A device that reprograms a USB controller to emulate a Human Interface Device (HID) and send automated input.",
    example: "A USB device left unattended could open a command line and run a script when plugged in.",
  },
  "5": {
    term: "Botnet",
    simpleDefinition: "A group of infected computers and smart devices remotely controlled by an attacker.",
    technicalDetails: "A network of malware-compromised devices, often called zombies, directed by a command-and-control (C2) server to carry out coordinated attacks.",
    example: "A botnet made up of 100,000 infected routers could be directed to overwhelm a bank’s website.",
  },
  "6": {
    term: "Brute-force attack",
    simpleDefinition: "Trying every possible password combination until one works.",
    technicalDetails: "An exhaustive search across a defined set of possible values. Its feasibility depends on computing power and password complexity.",
    example: "A program could try every four-digit code from 0000 to 9999 until it finds the right PIN.",
  },
  "7": {
    term: "Deauthentication (deauth attack)",
    simpleDefinition: "An attack that forcibly disconnects devices from a Wi-Fi network without knowing its password.",
    technicalDetails: "It forges or injects unencrypted 802.11 deauthentication management frames, often spoofing the router’s MAC address.",
    example: "A device sends wireless frames that make a phone believe its router has ended the connection.",
  },
  "8": {
    term: "DDoS (distributed denial of service)",
    simpleDefinition: "Overwhelming a website with fake traffic until it becomes unavailable.",
    technicalDetails: "A distributed attack that uses many sources, often a botnet, to exhaust a target server’s bandwidth or CPU and memory resources.",
    example: "It is like thousands of people entering a small shop at once just to ask questions, leaving no room for customers.",
  },
  "9": {
    term: "DNS (Domain Name System)",
    simpleDefinition: "The internet’s address book: it matches website names to IP addresses.",
    technicalDetails: "A distributed naming system that resolves domain names, such as google.com, to IP addresses.",
    example: "When you enter facebook.com, your browser asks DNS which IP address to connect to.",
  },
  "10": {
    term: "EDR (Endpoint Detection and Response)",
    simpleDefinition: "Security software that monitors company computers in real time and responds to threats.",
    technicalDetails: "A security solution that continuously collects endpoint activity to detect complex threats and support an investigation or response.",
    example: "An EDR tool might notice Word launching a hidden script and block the suspicious process.",
  },
  "11": {
    term: "ESP32 / ESP8266",
    simpleDefinition: "Low-cost microcontrollers with Wi-Fi and Bluetooth, used in connected projects and security testing.",
    technicalDetails: "Wi-Fi microcontrollers from Espressif Systems that can, among other things, operate in promiscuous mode and work with 802.11 frames.",
    example: "An ESP32 can be configured as a lab tool for analyzing your own wireless network.",
  },
  "12": {
    term: "Exploit",
    simpleDefinition: "Code or a technique that takes advantage of a security flaw.",
    technicalDetails: "A sequence of code or commands that uses a software vulnerability to trigger unintended behavior, such as a buffer overflow.",
    example: "An attacker might use an exploit to bypass the login screen of a vulnerable application.",
  },
  "13": {
    term: "Firewall",
    simpleDefinition: "A security gate that checks data moving into or out of a network.",
    technicalDetails: "Hardware or software that filters network traffic according to security rules, such as source IP addresses, ports, and connection state.",
    example: "A firewall can block unauthorized internet connections to a computer’s administration port.",
  },
  "14": {
    term: "Flipper Zero",
    simpleDefinition: "A portable multi-tool for experimenting with radio, RFID, NFC, and sub-GHz signals.",
    technicalDetails: "A handheld hardware tool with sub-GHz radios, RFID and NFC readers, an infrared transmitter, and GPIO pins.",
    example: "Testing a barrier by reading and cloning the radio signal from its remote control.",
  },
  "15": {
    term: "Handshake (four-way handshake)",
    simpleDefinition: "The exchange that lets a Wi-Fi device and router establish the keys used to protect a WPA connection.",
    technicalDetails: "A four-message cryptographic exchange between a client and an access point that derives encryption keys without sending the password in plain text.",
    example: "Attackers capture handshake packets transmitted over the air and try to crack them later on powerful computers.",
  },
  "16": {
    term: "HTTP / HTTPS",
    simpleDefinition: "The protocols browsers use to communicate with websites. HTTPS adds encryption and server authentication.",
    technicalDetails: "HTTP sends application data without transport encryption. HTTPS protects the connection with TLS.",
    example: "When you enter card details on an HTTPS website, TLS protects them while they travel between your browser and the site.",
  },
  "17": {
    term: "Keylogger",
    simpleDefinition: "Software or hardware that records the keys a person presses.",
    technicalDetails: "A malicious program or intermediary device that captures keystrokes and may send them to an attacker.",
    example: "A keylogger could record passwords as someone types them into a browser.",
  },
  "18": {
    term: "Man-in-the-middle (MITM)",
    simpleDefinition: "An attack in which someone secretly places themselves between you and a service you are using.",
    technicalDetails: "Intercepting, and sometimes altering, network traffic between two parties without their knowledge. One possible technique is ARP spoofing.",
    example: "On an unencrypted public Wi-Fi network, an attacker may be able to read traffic passing through their device.",
  },
  "19": {
    term: "MFA / 2FA (multifactor authentication)",
    simpleDefinition: "A sign-in check that asks for another proof of identity in addition to your password.",
    technicalDetails: "An authentication method that combines at least two different factors: something you know, something you have, or something you are.",
    example: "After entering your password, you approve a sign-in request in an authenticator app.",
  },
  "20": {
    term: "Payload",
    simpleDefinition: "The part of an exploit or attack that carries out its intended action.",
    technicalDetails: "The component that performs the final action, such as opening a reverse shell, installing malware, or encrypting data.",
    example: "A malicious document might contain a payload that runs when the file is opened.",
  },
  "21": {
    term: "Phishing",
    simpleDefinition: "Using fake emails or messages to trick people into sharing passwords or other sensitive information.",
    technicalDetails: "A social-engineering attack that impersonates a trusted organization to obtain confidential information.",
    example: "A fake bank email might send you to a fraudulent website designed to look like the real one.",
  },
  "22": {
    term: "Port scanning (e.g., Nmap)",
    simpleDefinition: "Checking a computer’s network ports to see which ones are open.",
    technicalDetails: "Sending probe packets to an IP address’s TCP or UDP ports to identify active services and operating-system versions.",
    example: "A scan shows that a server has outdated services listening on ports 80 (web) and 22 (SSH).",
  },
  "23": {
    term: "Ransomware",
    simpleDefinition: "Malware that locks or encrypts files and demands payment for their recovery.",
    technicalDetails: "Malware that encrypts a victim’s data, often using a combination of symmetric and public-key cryptography, and may also target backups before demanding a ransom.",
    example: "A computer’s documents may become inaccessible while a ransom note appears on screen.",
  },
  "24": {
    term: "Reverse shell",
    simpleDefinition: "A connection in which a target computer initiates a command-line session back to another machine.",
    technicalDetails: "A technique where a target system connects to a listening port on another host, which can bypass some inbound firewall rules. Use only in an authorized lab.",
    example: "Running an infected file opens a command line on the attacker’s laptop.",
  },
  "25": {
    term: "Rubber Ducky",
    simpleDefinition: "A USB keystroke-injection device developed by Hak5 that can type very quickly.",
    technicalDetails: "A hardware device used for HID keystroke-injection testing with the Ducky Script language. Use only on systems you own or are authorized to test.",
    example: "It can automatically type 50 lines of commands in under a second on an unlocked computer.",
  },
  "26": {
    term: "SOC (Security Operations Center)",
    simpleDefinition: "A team and operations center that monitors an organization’s security around the clock.",
    technicalDetails: "An operational function responsible for reviewing security alerts, investigating incidents, and coordinating threat response.",
    example: "A SOC analyst might spot unusual overnight traffic and isolate the affected server for investigation.",
  },
  "27": {
    term: "SQL injection (SQLi)",
    simpleDefinition: "A vulnerability that can let crafted input interfere with a website’s database queries.",
    technicalDetails: "A web vulnerability caused when user input is inserted into SQL queries without safe parameterization.",
    example: "Entering the string `' OR '1'='1` in a password field to sign in without knowing the password.",
  },
  "28": {
    term: "VPN (virtual private network)",
    simpleDefinition: "An encrypted connection to a VPN service that can protect traffic on an untrusted network.",
    technicalDetails: "A networking technology, such as WireGuard or OpenVPN, that encapsulates and encrypts traffic between a client and a VPN server.",
    example: "A VPN can protect traffic between your device and the VPN server when you use public Wi-Fi, though it does not make you anonymous.",
  },
  "29": {
    term: "Zero-day (0-day)",
    simpleDefinition: "A vulnerability that is unknown to the vendor or has no available fix when it is discovered or exploited.",
    technicalDetails: "A software vulnerability for which no official patch is available to users at the time of discovery or exploitation.",
    example: "An attacker may exploit a newly discovered Windows flaw before Microsoft has released an update.",
  },
  "30": {
    term: "XSS (cross-site scripting)",
    simpleDefinition: "A web vulnerability that lets an attacker run untrusted JavaScript in another user’s browser.",
    technicalDetails: "Injecting a script into a trusted web page so that it executes in visitors’ browsers, often because input or output is not handled safely.",
    example: "A vulnerable comment feature might execute a script for readers instead of displaying the submitted text safely.",
  },
};

export const DICTIONARY_CATEGORY_EN: Record<string, string> = {
  fundamente: "Networking fundamentals",
  atacuri: "Threats & attacks",
  defensiva: "Defensive security",
  hardware: "Hardware & IoT",
};
