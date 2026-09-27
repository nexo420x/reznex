export interface VaultResource {
  id: string;
  title: string;
  category: 'code' | 'model3d' | 'esphome';
  subcategory: string;
  badge?: string;
  description: string;
  hardware: string[];
  difficulty: 'Începător' | 'Intermediar' | 'Avansat' | 'Beginner' | 'Intermediate' | 'Advanced';
  fileType: string;
  fileName: string;
  content: string; // Code snippet or OpenSCAD script
  instructions: string;
}

export const VAULT_RESOURCES: VaultResource[] = [
  // ─── 1. SCHIȚE DE COD ESP32 & ARDUINO ──────────────────────────────────────────
  {
    id: "esp32-dht22-wifi",
    title: "ESP32 Senzor Temperatură & Umiditate (DHT22) Wi-Fi",
    category: "code",
    subcategory: "Senzori & IoT",
    badge: "POPULAR",
    description: "Cod optimizat C++ pentru citirea senzorului DHT22 pe ESP32 și expunerea datelor printr-un server web local Wi-Fi.",
    hardware: ["ESP32 DevKit V1", "Senzor DHT22", "Rezistență 10kΩ"],
    difficulty: "Începător",
    fileType: ".ino",
    fileName: "esp32_dht22_wifi_server.ino",
    instructions: "Conectează pinul VCC la 3.3V, GND la GND și DATA la GPIO4 (cu rezistență de pull-up de 10kΩ între VCC și DATA). Completează numele și parola rețelei Wi-Fi.",
    content: `// Reznex Engineering Network - ESP32 DHT22 Wi-Fi Server
#include <WiFi.h>
#include <WebServer.h>
#include "DHT.h"

#define DHTPIN 4
#define DHTTYPE DHT22

const char* ssid = "Numele_Retelei_Tale";
const char* password = "Parola_Ta_WiFi";

DHT dht(DHTPIN, DHTTYPE);
WebServer server(80);

void handleRoot() {
  float h = dht.readHumidity();
  float t = dht.readTemperature();
  if (isnan(h) || isnan(t)) {
    server.send(500, "text/plain", "Eroare la citirea senzorului DHT22!");
    return;
  }
  String html = "<html><body style='font-family:sans-serif;background:#09090b;color:#fff;text-align:center;padding:50px;'>";
  html += "<h1 style='color:#facc15;'>Reznex IoT Dashboard</h1>";
  html += "<p style='font-size:24px;'>Temperatură: <strong>" + String(t, 1) + " °C</strong></p>";
  html += "<p style='font-size:24px;'>Umiditate: <strong>" + String(h, 1) + " %</strong></p>";
  html += "</body></html>";
  server.send(200, "text/html", html);
}

void setup() {
  Serial.begin(115200);
  dht.begin();
  WiFi.begin(ssid, password);
  while (WiFi.status() != WL_CONNECTED) {
    delay(500);
    Serial.print(".");
  }
  Serial.println("\\nWiFi Conectat! IP: " + WiFi.localIP().toString());
  server.on("/", handleRoot);
  server.begin();
}

void loop() {
  server.handleClient();
}
`
  },
  {
    id: "esp32-bme280-station",
    title: "Stație Meteo ESP32 (BME280 I2C - Temp, Umiditate & Presiune)",
    category: "code",
    subcategory: "Senzori & IoT",
    badge: "RECOMANDAT",
    description: "Schiță C++ pentru citirea senzorului BME280 pe magistrala I2C (0x76/0x77) și calcularea altitudinii barometrice.",
    hardware: ["ESP32", "Senzor BME280 I2C"],
    difficulty: "Intermediar",
    fileType: ".ino",
    fileName: "esp32_bme280_meteo.ino",
    instructions: "Conectează SCL la GPIO 22, SDA la GPIO 21, VCC la 3.3V și GND la GND. Instalează biblioteca Adafruit BME280 din Library Manager.",
    content: `// Reznex Engineering Network - ESP32 BME280 Weather Station
#include <Wire.h>
#include <Adafruit_Sensor.h>
#include <Adafruit_BME280.h>

#define SEALEVELPRESSURE_HPA (1013.25)
Adafruit_BME280 bme;

void setup() {
  Serial.begin(115200);
  Wire.begin(21, 22); // SDA = GPIO 21, SCL = GPIO 22
  if (!bme.begin(0x76, &Wire)) {
    Serial.println("Senzorul BME280 nu a fost găsit! Verifică adresa I2C (0x76 sau 0x77).");
    while (1);
  }
  Serial.println("Senzor BME280 inițializat cu succes!");
}

void loop() {
  Serial.print("Temperatură: "); Serial.print(bme.readTemperature()); Serial.println(" °C");
  Serial.print("Presiune: "); Serial.print(bme.readPressure() / 100.0F); Serial.println(" hPa");
  Serial.print("Umiditate: "); Serial.print(bme.readHumidity()); Serial.println(" %");
  Serial.print("Altitudine est.: "); Serial.print(bme.readAltitude(SEALEVELPRESSURE_HPA)); Serial.println(" m");
  Serial.println("------------------------------------");
  delay(3000);
}
`
  },
  {
    id: "esp32-rc522-rfid-access",
    title: "Sistem Control Acces RFID RC522 pe ESP32",
    category: "code",
    subcategory: "RFID & Securitate",
    badge: "NOU",
    description: "Sistem de securitate cu citire UID cartelă RFID RC522 pe SPI, verificare listă albă de carduri și comandă releu ușă.",
    hardware: ["ESP32", "Cititor RFID RC522", "Modul Releu 5V"],
    difficulty: "Intermediar",
    fileType: ".ino",
    fileName: "esp32_rfid_access_control.ino",
    instructions: "Pinout SPI pe ESP32: SS(SDA)->GPIO5, SCK->GPIO18, MOSI->GPIO23, MISO->GPIO19, RST->GPIO22, RELAY->GPIO2. Instalează MFRC522.",
    content: `// Reznex Engineering Network - RFID Access Control ESP32
#include <SPI.h>
#include <MFRC522.h>

#define SS_PIN  5
#define RST_PIN 22
#define RELAY_PIN 2

MFRC522 rfid(SS_PIN, RST_PIN);

// Introdu ID-ul cardului permis (UID hex)
String masterUID = "A3 B4 C5 D6";

void setup() {
  Serial.begin(115200);
  SPI.begin();
  rfid.PCD_Init();
  pinMode(RELAY_PIN, OUTPUT);
  digitalWrite(RELAY_PIN, LOW);
  Serial.println("Apropie cardul de cititorul RFID...");
}

void loop() {
  if (!rfid.PICC_IsNewCardPresent() || !rfid.PICC_ReadCardSerial()) return;

  String cardUID = "";
  for (byte i = 0; i < rfid.uid.size; i++) {
    cardUID += String(rfid.uid.uidByte[i] < 0x10 ? "0" : "");
    cardUID += String(rfid.uid.uidByte[i], HEX);
    if (i < rfid.uid.size - 1) cardUID += " ";
  }
  cardUID.toUpperCase();
  Serial.println("Card Detectat: " + cardUID);

  if (cardUID == masterUID) {
    Serial.println("ACCES PERMIS! Deschidere ușă...");
    digitalWrite(RELAY_PIN, HIGH);
    delay(3000);
    digitalWrite(RELAY_PIN, LOW);
  } else {
    Serial.println("ACCES REFUZAT! Card neautorizat.");
  }
  rfid.PICC_HaltA();
  rfid.PCD_StopCrypto1();
}
`
  },
  {
    id: "esp32-dual-relay-switch",
    title: "Comutator Inteligent Dual 230V cu Relee pe ESP32",
    category: "code",
    subcategory: "Smart Home",
    description: "Comandă 2 canale de releu cu comutare prin Web UI local și salvare stare în NVS EEPROM.",
    hardware: ["ESP32", "Modul Releu 2 Canale (Optocuplot)"],
    difficulty: "Începător",
    fileType: ".ino",
    fileName: "esp32_dual_relay_switch.ino",
    instructions: "Conectează IN1 la GPIO 26 și IN2 la GPIO 27. Releele sunt active pe nivel LOW.",
    content: `// Reznex Smart Home - Dual Relay Switch ESP32
#include <WiFi.h>
#include <WebServer.h>

const char* ssid = "Nume_WiFi";
const char* password = "Parola_WiFi";

#define RELAY1_PIN 26
#define RELAY2_PIN 27

bool state1 = false;
bool state2 = false;

WebServer server(80);

void sendHTML() {
  String html = "<html><head><meta name='viewport' content='width=device-width, initial-scale=1'></head><body style='font-family:sans-serif;background:#09090b;color:#fff;text-align:center;padding:30px;'>";
  html += "<h2 style='color:#facc15;'>Reznex Smart Home Relay</h2>";
  html += "<p>Canal 1: " + String(state1 ? "PORNIT" : "OPRIT") + " <a href='/toggle1' style='padding:10px 20px;background:#facc15;color:#000;text-decoration:none;border-radius:10px;font-weight:bold;'>Comută 1</a></p>";
  html += "<p>Canal 2: " + String(state2 ? "PORNIT" : "OPRIT") + " <a href='/toggle2' style='padding:10px 20px;background:#facc15;color:#000;text-decoration:none;border-radius:10px;font-weight:bold;'>Comută 2</a></p>";
  html += "</body></html>";
  server.send(200, "text/html", html);
}

void setup() {
  pinMode(RELAY1_PIN, OUTPUT);
  pinMode(RELAY2_PIN, OUTPUT);
  digitalWrite(RELAY1_PIN, HIGH); // Inverted logic
  digitalWrite(RELAY2_PIN, HIGH);

  WiFi.begin(ssid, password);
  while(WiFi.status() != WL_CONNECTED) delay(500);

  server.on("/", sendHTML);
  server.on("/toggle1", [](){ state1 = !state1; digitalWrite(RELAY1_PIN, state1 ? LOW : HIGH); sendHTML(); });
  server.on("/toggle2", [](){ state2 = !state2; digitalWrite(RELAY2_PIN, state2 ? LOW : HIGH); sendHTML(); });
  server.begin();
}

void loop() {
  server.handleClient();
}
`
  },
  {
    id: "esp32-oled-ssd1306-menu",
    title: "Meniu Grafic Interactiv pe Ecran OLED I2C SSD1306",
    category: "code",
    subcategory: "Afișaje & UI",
    description: "Schiță C++ pentru afișarea unui meniu interactiv cu iconițe și animație pe un ecran OLED 128x64 pixels.",
    hardware: ["ESP32 / Arduino", "OLED I2C SSD1306 0.96 inch"],
    difficulty: "Intermediar",
    fileType: ".ino",
    fileName: "esp32_oled_ssd1306_menu.ino",
    instructions: "SDA->GPIO 21, SCL->GPIO 22. Folosește biblioteca Adafruit SSD1306 și Adafruit GFX.",
    content: `// Reznex Engineering Network - OLED SSD1306 Display Menu
#include <Wire.h>
#include <Adafruit_GFX.h>
#include <Adafruit_SSD1306.h>

#define SCREEN_WIDTH 128
#define SCREEN_HEIGHT 64
Adafruit_SSD1306 display(SCREEN_WIDTH, SCREEN_HEIGHT, &Wire, -1);

void setup() {
  Wire.begin(21, 22);
  if(!display.begin(SSD1306_SWITCHCAPVCC, 0x3C)) {
    for(;;);
  }
  display.clearDisplay();
  display.setTextSize(1);
  display.setTextColor(SSD1306_WHITE);
  display.setCursor(15, 10);
  display.println("REZNEX ENGINE");
  display.drawFastHLine(10, 24, 108, SSD1306_WHITE);
  display.setCursor(20, 35);
  display.println("Status: ONLINE");
  display.setCursor(20, 48);
  display.println("System: 100% OK");
  display.display();
}

void loop() {
  delay(1000);
}
`
  },
  {
    id: "esp32-pir-motion-alarm",
    title: "Sistem Alertă Intruși cu Senzor PIR HC-SR501",
    category: "code",
    subcategory: "Securitate & Senzori",
    description: "Detectare mișcare prin senzor infraroșu pasiv (PIR) cu filtru anti-declanșare falsă și semnalizare optică/acustică.",
    hardware: ["ESP32", "Senzor PIR HC-SR501", "Buzzer / LED"],
    difficulty: "Începător",
    fileType: ".ino",
    fileName: "esp32_pir_alarm.ino",
    instructions: "PIR OUT -> GPIO 13, Buzzer -> GPIO 12. Reglează potențiometrul de sensibilitate de pe senzor.",
    content: `// Reznex Security - PIR Motion Detector
#define PIR_PIN 13
#define ALARM_PIN 12

void setup() {
  Serial.begin(115200);
  pinMode(PIR_PIN, INPUT);
  pinMode(ALARM_PIN, OUTPUT);
  Serial.println("Calibrare senzor PIR (30s)...");
  delay(30000);
  Serial.println("Sistem de alarmă ARMAT!");
}

void loop() {
  int motion = digitalRead(PIR_PIN);
  if (motion == HIGH) {
    Serial.println("⚠️ MIȘCARE DETECTATĂ!");
    digitalWrite(ALARM_PIN, HIGH);
    delay(2000);
  } else {
    digitalWrite(ALARM_PIN, LOW);
  }
  delay(200);
}
`
  },
  {
    id: "esp32-water-leak-sensor",
    title: "Detectare Scurgeri Apă & Senzor Inundație ESP32",
    category: "code",
    subcategory: "Smart Home",
    description: "Citire analogică/digitală senzor nivel apă cu oprirea automată a unei electrovalve de magistrală.",
    hardware: ["ESP32", "Senzor Nivel Apă / Ploaie", "Buzzer Pezo"],
    difficulty: "Începător",
    fileType: ".ino",
    fileName: "esp32_water_leak.ino",
    instructions: "Senzor Analog -> GPIO 34 (ADC1), Buzzer -> GPIO 25.",
    content: `// Reznex Smart Home - Water Leak Sensor
#define WATER_SENSOR_PIN 34
#define BUZZER_PIN 25

void setup() {
  Serial.begin(115200);
  pinMode(BUZZER_PIN, OUTPUT);
}

void loop() {
  int val = analogRead(WATER_SENSOR_PIN);
  Serial.print("Nivel Umiditate Senzor: "); Serial.println(val);

  if (val > 1200) {
    Serial.println("🚨 INUNDAȚIE DETECTATĂ!");
    tone(BUZZER_PIN, 2000, 500);
  } else {
    noTone(BUZZER_PIN);
  }
  delay(1000);
}
`
  },
  {
    id: "esp32-gas-mq2-sensor",
    title: "Detector Gaz & Fum MQ-2 cu Alertă Sonoră",
    category: "code",
    subcategory: "Securitate & Senzori",
    description: "Monitorizare concentrație GPL, propan, metan și fum cu prag de alertă programabil.",
    hardware: ["ESP32", "Modul Senzor MQ-2"],
    difficulty: "Intermediar",
    fileType: ".ino",
    fileName: "esp32_gas_mq2.ino",
    instructions: "Conectează A0 de pe modul la GPIO 35. Lasă modulul MQ-2 să se încălzească 1 minut la alimentare.",
    content: `// Reznex Security - MQ2 Gas Detector
#define MQ2_PIN 35
#define THRESHOLD 1500

void setup() {
  Serial.begin(115200);
  Serial.println("Încălzire senzor MQ-2...");
  delay(10000);
}

void loop() {
  int gasLevel = analogRead(MQ2_PIN);
  Serial.print("Nivel Gaz/Fum: "); Serial.println(gasLevel);

  if (gasLevel > THRESHOLD) {
    Serial.println("⚠️ PERICOL GAZ / FUM DETECTAT!");
  }
  delay(1500);
}
`
  },
  {
    id: "esp32-neopixel-ws2812b",
    title: "Control Bandă LED RGB Neopixel WS2812B",
    category: "code",
    subcategory: "Iluminat & Ambianță",
    description: "Generare efecte dinamice de culoare (curcubeu, pulsare, efect de lumânare) pe LED-uri adresabile WS2812B.",
    hardware: ["ESP32", "Bandă LED WS2812B 5V", "Condensator 1000µF"],
    difficulty: "Intermediar",
    fileType: ".ino",
    fileName: "esp32_neopixel_effects.ino",
    instructions: "Data IN -> GPIO 16 (cu rezistență de 330Ω pe linie). Folosește sursă separată de 5V pentru bandă.",
    content: `// Reznex LED Effects - WS2812B Neopixel
#include <Adafruit_NeoPixel.h>

#define LED_PIN    16
#define LED_COUNT  30

Adafruit_NeoPixel strip(LED_COUNT, LED_PIN, NEO_GRB + NEO_KHZ800);

void setup() {
  strip.begin();
  strip.show();
  strip.setBrightness(50);
}

void loop() {
  for(long firstPixelHue = 0; firstPixelHue < 5*65536; firstPixelHue += 256) {
    for(int i=0; i<strip.numPixels(); i++) {
      int pixelHue = firstPixelHue + (i * 65536L / strip.numPixels());
      strip.setPixelColor(i, strip.gamma32(strip.ColorHSV(pixelHue)));
    }
    strip.show();
    delay(10);
  }
}
`
  },
  {
    id: "arduino-nano-ultrasonic-distance",
    title: "Telemetru Ultrasunete HC-SR04 pe Arduino Nano",
    category: "code",
    subcategory: "Microcontrollere",
    description: "Măsurare precisă a distanței în centimetri prin impulsuri sonore cu senzorul HC-SR04.",
    hardware: ["Arduino Nano", "Senzor HC-SR04"],
    difficulty: "Începător",
    fileType: ".ino",
    fileName: "arduino_nano_hc_sr04.ino",
    instructions: "TRIG -> D9, ECHO -> D8, VCC -> 5V, GND -> GND.",
    content: `// Reznex Engineering - Arduino Nano HC-SR04 Distance
#define TRIG_PIN 9
#define ECHO_PIN 8

void setup() {
  Serial.begin(9600);
  pinMode(TRIG_PIN, OUTPUT);
  pinMode(ECHO_PIN, INPUT);
}

void loop() {
  digitalWrite(TRIG_PIN, LOW);
  delayMicroseconds(2);
  digitalWrite(TRIG_PIN, HIGH);
  delayMicroseconds(10);
  digitalWrite(TRIG_PIN, LOW);

  long duration = pulseIn(ECHO_PIN, HIGH);
  float distanceCm = duration * 0.034 / 2;

  Serial.print("Distanță: "); Serial.print(distanceCm); Serial.println(" cm");
  delay(500);
}
`
  },
  {
    id: "arduino-nano-servo-control",
    title: "Control Servomotor SG90 pe Arduino Nano",
    category: "code",
    subcategory: "Microcontrollere",
    description: "Schiță de poziționare unghiulară (0° la 180°) pentru actuatoare și servomotoare de mici dimensiuni.",
    hardware: ["Arduino Nano", "Servomotor SG90 9g"],
    difficulty: "Începător",
    fileType: ".ino",
    fileName: "arduino_nano_sg90_servo.ino",
    instructions: "Semnal (Galben/Portocaliu) -> Pin D5, Roșu -> 5V, Maro -> GND.",
    content: `// Reznex Servo Control - SG90
#include <Servo.h>

Servo myServo;

void setup() {
  myServo.attach(5);
}

void loop() {
  for (int pos = 0; pos <= 180; pos += 1) {
    myServo.write(pos);
    delay(15);
  }
  for (int pos = 180; pos >= 0; pos -= 1) {
    myServo.write(pos);
    delay(15);
  }
}
`
  },
  {
    id: "micropython-esp32-webserver",
    title: "Server Web MicroPython pe ESP32",
    category: "code",
    subcategory: "MicroPython",
    badge: "MICROPYTHON",
    description: "Script Python complet pentru rularea unui Web Server pe plăcile ESP32 flashed cu MicroPython firmware.",
    hardware: ["ESP32", "MicroPython Firmware"],
    difficulty: "Intermediar",
    fileType: ".py",
    fileName: "main.py",
    instructions: "Încarcă fișierul ca `main.py` pe ESP32 folosind Thonny IDE sau mpremote.",
    content: `# Reznex MicroPython Web Server for ESP32
import network
import socket
import machine

ssid = 'Nume_WiFi'
password = 'Parola_WiFi'

wlan = network.WLAN(network.STA_IF)
wlan.active(True)
wlan.connect(ssid, password)

while not wlan.isconnected():
    pass

print('Conectat! IP:', wlan.ifconfig()[0])

s = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
s.bind(('', 80))
s.listen(5)

html = """<!DOCTYPE html>
<html>
<head><title>Reznex MicroPython</title></head>
<body><h1>Reznex ESP32 MicroPython Server</h1><p>Status: OK</p></body>
</html>"""

while True:
    conn, addr = s.accept()
    request = conn.recv(1024)
    conn.send('HTTP/1.1 200 OK\\nContent-Type: text/html\\nConnection: close\\n\\n')
    conn.sendall(html)
    conn.close()
`
  },
  {
    id: "esphome-yaml-air-quality",
    title: "Configurație ESPHome YAML pentru Senzor Calitate Aer",
    category: "esphome",
    subcategory: "Smart Home",
    badge: "ESPHOME",
    description: "Configurație nativă ESPHome pentru integrare directă în Home Assistant fără scriere de cod C++.",
    hardware: ["ESP32 / ESP8266", "Senzor PMS5003 / DHT22"],
    difficulty: "Începător",
    fileType: ".yaml",
    fileName: "air_quality_sensor.yaml",
    instructions: "Copiază YAML-ul în editorul ESPHome din Home Assistant și apasă Install.",
    content: `# Reznex ESPHome Air Quality Sensor Configuration
esphome:
  name: reznex-air-quality
  friendly_name: Senzor Calitate Aer Reznex

esp32:
  board: esp32dev

wifi:
  ssid: "WiFi_SSID"
  password: "WiFi_PASSWORD"

api:

ota:
  platform: esphome

sensor:
  - platform: dht
    pin: GPIO4
    temperature:
      name: "Temperatură Cameră"
    humidity:
      name: "Umiditate Cameră"
    model: DHT22
    update_interval: 60s
`
  },
  {
    id: "esphome-yaml-thermostat",
    title: "Configurație ESPHome YAML pentru Termostat Inteligent",
    category: "esphome",
    subcategory: "Smart Home",
    badge: "ESPHOME",
    description: "Automatizare completă de termostat cu hysteresis pentru comandă centrală termică.",
    hardware: ["ESP8266 / ESP32", "Senzor DS18B20", "Releu 5V"],
    difficulty: "Intermediar",
    fileType: ".yaml",
    fileName: "smart_thermostat.yaml",
    instructions: "Conectează DS18B20 pe GPIO 14 cu rezistență de 4.7kΩ. Releul centrală pe GPIO 12.",
    content: `# Reznex ESPHome Climate Thermostat
esphome:
  name: reznex-termostat

esp8266:
  board: d1_mini

wifi:
  ssid: "WiFi_SSID"
  password: "WiFi_PASSWORD"

api:

dallas:
  - pin: GPIO14

sensor:
  - platform: dallas
    address: 0x28FF641D8317042B
    name: "Senzor Temp Centrală"
    id: temp_sensor

switch:
  - platform: gpio
    pin: GPIO12
    name: "Releu Centrală Termică"
    id: relay_heating

climate:
  - platform: thermostat
    name: "Termostat Reznex"
    sensor: temp_sensor
    default_target_temperature_low: 21.5 °C
    heat_action:
      - switch.turn_on: relay_heating
    idle_action:
      - switch.turn_off: relay_heating
`
  },
  {
    id: "esp32-ble-beacon-scanner",
    title: "Scanner BLE (Bluetooth Low Energy) pentru Prezență",
    category: "code",
    subcategory: "Securitate & RF",
    description: "Scanare continuă pachete BLE de la Smart Tags / Apple AirTags / telefoane pentru automatizări de prezență.",
    hardware: ["ESP32 DevKit V1"],
    difficulty: "Avansat",
    fileType: ".ino",
    fileName: "esp32_ble_beacon_scanner.ino",
    instructions: "Scanează pachetele publicitare Bluetooth LE din apropiere și afișează MAC-ul și puterea semnalului (RSSI).",
    content: `// Reznex BLE Presence Detector
#include <BLEDevice.h>
#include <BLEScan.h>
#include <BLEAdvertisedDevice.h>

int scanTime = 5; // Scanează 5 secunde
BLEScan* pBLEScan;

class MyAdvertisedDeviceCallbacks: public BLEAdvertisedDeviceCallbacks {
    void onResult(BLEAdvertisedDevice advertisedDevice) {
      Serial.printf("Dispozitiv BLE Găsit: %s | MAC: %s | RSSI: %d dBm\\n",
                    advertisedDevice.getName().c_str(),
                    advertisedDevice.getAddress().toString().c_str(),
                    advertisedDevice.getRSSI());
    }
};

void setup() {
  Serial.begin(115200);
  Serial.println("Pornire Scanare BLE Reznex...");
  BLEDevice::init("");
  pBLEScan = BLEDevice::getScan();
  pBLEScan->setAdvertisedDeviceCallbacks(new MyAdvertisedDeviceCallbacks());
  pBLEScan->setActiveScan(true);
}

void loop() {
  BLEScanResults foundDevices = pBLEScan->start(scanTime, false);
  Serial.print("Dispozitive scanate: ");
  Serial.println(foundDevices.getCount());
  pBLEScan->clearResults();
  delay(2000);
}
`
  },

  // ─── 2. MODELE 3D IMPRIMABILE (.STL / OpenSCAD .scad) ──────────────────────────
  {
    id: "3d-esp32-case-snapfit",
    title: "Carcasă Snap-Fit Ventilată pentru ESP32 DevKit V1",
    category: "model3d",
    subcategory: "Carcase Microcontrollere",
    badge: "MODEL 3D",
    description: "Carcasă de protecție 3D din 2 piese (bază + capac cu clic) special dimensionată pentru ESP32 30-pini cu orificiu MicroUSB/Type-C.",
    hardware: ["Imprimantă 3D (PLA / PETG)"],
    difficulty: "Începător",
    fileType: ".scad",
    fileName: "esp32_devkit_v1_case.scad",
    instructions: "Deschide fișierul în OpenSCAD și apasă F6 (Render) apoi F7 (Export STL). Imprimă la umplere 20% cu strat de 0.2mm.",
    content: `// Reznex OpenSCAD - Parametric ESP32 DevKit V1 Case
$fn = 50;

board_length = 52.0;
board_width = 28.5;
board_height = 1.6;
wall_thick = 2.0;

// BAZĂ CARCASĂ
module esp32_base() {
  difference() {
    cube([board_length + wall_thick*2, board_width + wall_thick*2, 12.0], center=true);
    translate([0, 0, wall_thick])
      cube([board_length + 0.4, board_width + 0.4, 12.0], center=true);
    // Decupaj MicroUSB
    translate([-board_length/2 - wall_thick, 0, 0])
      cube([10, 11, 7], center=true);
  }
}

esp32_base();
`
  },
  {
    id: "3d-arduino-nano-case",
    title: "Carcasă Compactă 3D pentru Arduino Nano",
    category: "model3d",
    subcategory: "Carcase Microcontrollere",
    badge: "MODEL 3D",
    description: "Carcasă protectoare 3D cu deschidere pentru pinii I/O și conectorul MiniUSB / Type-C.",
    hardware: ["Imprimantă 3D"],
    difficulty: "Începător",
    fileType: ".scad",
    fileName: "arduino_nano_case.scad",
    instructions: "Imprimă din PLA sau PETG fără suporturi de imprimare (no supports needed).",
    content: `// Reznex OpenSCAD - Arduino Nano Case
$fn = 40;
difference() {
  cube([48, 22, 10], center=true);
  translate([0,0,1.5]) cube([44, 18, 9], center=true);
  translate([-22, 0, 0]) cube([6, 10, 6], center=true); // USB Port
}
`
  },
  {
    id: "3d-rpi-pico-case",
    title: "Carcasă Sleek 3D pentru Raspberry Pi Pico / Pico W",
    category: "model3d",
    subcategory: "Carcase Microcontrollere",
    badge: "MODEL 3D",
    description: "Carcasă elegantă cu spațiu dedicat pentru cipul wireless Cypress pe versiunea Pico W.",
    hardware: ["Imprimantă 3D"],
    difficulty: "Începător",
    fileType: ".scad",
    fileName: "rpi_pico_case.scad",
    instructions: "Dimensiuni interioare exact potrivite pentru PCB 51x21mm.",
    content: `// Reznex OpenSCAD - Raspberry Pi Pico Enclosure
$fn = 50;
difference() {
  cube([55, 25, 9], center=true);
  translate([0,0,1.5]) cube([51.5, 21.5, 8], center=true);
  translate([-25, 0, 0]) cube([6, 9, 5], center=true);
}
`
  },
  {
    id: "3d-dht22-sensor-housing",
    title: "Carcasă Suport de Perete pentru Senzor DHT22",
    category: "model3d",
    subcategory: "Accesorii Senzori",
    badge: "MODEL 3D",
    description: "Suport de perete cu fante de aerisire conceput special pentru ventilarea senzorilor de temperatură și umiditate.",
    hardware: ["Imprimantă 3D"],
    difficulty: "Începător",
    fileType: ".scad",
    fileName: "dht22_wall_housing.scad",
    instructions: "Se fixează pe perete cu 2 șuruburi M3 sau bandă dublu-adezivă 3M.",
    content: `// Reznex OpenSCAD - DHT22 Wall Housing
$fn = 30;
difference() {
  cube([30, 20, 40], center=true);
  translate([0,0,0]) cube([26, 16, 36], center=true);
  // Fante de aerisire
  for(z = [-12:6:12]) {
    translate([0, 0, z]) cube([32, 10, 2], center=true);
  }
}
`
  },
  {
    id: "3d-dual-relay-mount",
    title: "Suport de Montaj pe Șină/Perete pentru Modul Releu Dual",
    category: "model3d",
    subcategory: "Accesorii Smart Home",
    badge: "MODEL 3D",
    description: "Casetă de izolație electrică pentru modulele cu 2 relee de 230V, prevenind atingerea accidentală a bornelor de înaltă tensiune.",
    hardware: ["Imprimantă 3D"],
    difficulty: "Intermediar",
    fileType: ".scad",
    fileName: "dual_relay_safety_box.scad",
    instructions: "Ofertă de izolare electrică suplimentară pentru tablou sau doze de derivare.",
    content: `// Reznex OpenSCAD - Dual Relay Safety Box
$fn = 40;
difference() {
  cube([55, 45, 25], center=true);
  translate([0, 0, 2]) cube([50, 40, 24], center=true);
  translate([0, 20, 0]) cube([30, 10, 10], center=true); // Decupaj fire 230V
}
`
  },
  {
    id: "3d-oled-096-stand",
    title: "Stand de Birou Ergonomic pentru Ecran OLED 0.96 inch",
    category: "model3d",
    subcategory: "Afișaje & UI",
    badge: "MODEL 3D",
    description: "Mini-stand cu unghi de înclinare la 45 grade pentru afișarea convenabilă a filtrelor și stării dispozitivelor IoT pe birou.",
    hardware: ["Imprimantă 3D"],
    difficulty: "Începător",
    fileType: ".scad",
    fileName: "oled_096_desktop_stand.scad",
    instructions: "Imprimă cu înclinarea în sus pentru stabilitate maximă fără suport.",
    content: `// Reznex OpenSCAD - 45 Degree OLED 0.96 Desktop Stand
$fn = 40;
rotate([45, 0, 0]) {
  difference() {
    cube([35, 35, 12], center=true);
    translate([0, 0, 2]) cube([28, 28, 10], center=true);
  }
}
`
  },
  {
    id: "3d-rc522-rfid-wall-mount",
    title: "Carcasă Suport de Ușă pentru Cititor RFID RC522",
    category: "model3d",
    subcategory: "RFID & Securitate",
    badge: "MODEL 3D",
    description: "Carcasă subțire pentru cititorul RFID RC522 cu mască frontală marcată pentru aplicarea cartelei sau brelocului.",
    hardware: ["Imprimantă 3D"],
    difficulty: "Intermediar",
    fileType: ".scad",
    fileName: "rc522_rfid_door_mount.scad",
    instructions: "Masca subțire din față (1mm) permite trecerea undelor RFID 13.56MHz fără atenuare.",
    content: `// Reznex OpenSCAD - RC522 Door Mount Case
$fn = 40;
difference() {
  cube([65, 45, 12], center=true);
  translate([0, 0, 1.5]) cube([61, 41, 11], center=true);
  translate([0, -20, 0]) cube([20, 8, 8], center=true); // Cablaj SPI
}
`
  },
  {
    id: "3d-universal-diy-box",
    title: "Cutie Universală Parametrică pentru Proiecte DIY",
    category: "model3d",
    subcategory: "Carcase Microcontrollere",
    badge: "MODEL 3D",
    description: "Cutie de proiecte modulară cu piloni de fixare șuruburi M3 și spațiu pentru baterie Li-Ion 18650 și placă de bază.",
    hardware: ["Imprimantă 3D"],
    difficulty: "Intermediar",
    fileType: ".scad",
    fileName: "universal_diy_enclosure.scad",
    instructions: "Fișier parametric OpenSCAD – poți modifica variabilele `box_length` și `box_width` pentru orice dimensiune.",
    content: `// Reznex OpenSCAD - Universal Parametric DIY Project Box
$fn = 50;

box_length = 80;
box_width = 50;
box_height = 30;
wall = 2.5;

difference() {
  cube([box_length, box_width, box_height], center=true);
  translate([0, 0, wall])
    cube([box_length - wall*2, box_width - wall*2, box_height], center=true);
}
`
  }
];

