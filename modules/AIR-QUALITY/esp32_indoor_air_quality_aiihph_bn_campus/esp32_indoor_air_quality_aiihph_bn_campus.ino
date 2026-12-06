/*
 * AI OHS Innovation Lab — Indoor Air Quality & Thermal Stress Monitor
 * Module 04B: ESP32 Local HTTP Server (DHT22 + MQ-135)
 *
 * Compatible with: modules/AIR-QUALITY/indoor.html
 *
 * Wiring (ESP32 DevKit v1):
 *   DHT22:
 *     - VCC  -> 3.3V
 *     - GND  -> GND
 *     - DATA -> GPIO 4 (with 4.7k - 10k pull-up resistor to 3.3V if bare sensor)
 *
 *   MQ-135:
 *     - VCC  -> 5V (VIN) for heater
 *     - GND  -> GND
 *     - AO   -> GPIO 34 (ADC1_CH6; safe with Wi-Fi active)
 *       * Recommended: Use a 1k + 2k resistor voltage divider on AO -> GPIO 34
 *         so analog voltage never exceeds 3.3V.
 *
 * Required Arduino Libraries:
 *   - "DHT sensor library" by Adafruit
 *   - "Adafruit Unified Sensor" by Adafruit
 *   - Built-in ESP32 Core libraries: WiFi, WebServer, ESPmDNS
 *
 * Endpoints:
 *   - http://<ESP32_IP>/data   (JSON telemetry with CORS enabled)
 *   - http://esp32-iaq.local/data
 *   - Fallback Wi-Fi AP (if STA Wi-Fi fails): SSID "AI_OHS_ESP32_IAQ" -> http://192.168.4.1/data
 */

#include <WiFi.h>
#include <WebServer.h>
#include <ESPmDNS.h>
#include <DHT.h>
#include <math.h>

// -------------------- Wi-Fi Configuration --------------------
const char* WIFI_SSID = "YOUR_WIFI_SSID";
const char* WIFI_PASS = "YOUR_WIFI_PASSWORD";

// Fallback Access Point credentials (active if router Wi-Fi cannot connect)
const char* AP_SSID = "AI_OHS_ESP32_IAQ";
const char* AP_PASS = "ai_ohs_lab_123";

// -------------------- Sensor Configuration -------------------
#define DHTPIN     4
#define DHTTYPE    DHT22
#define MQ135_PIN  34   // ADC1 pin (GPIO 34) - works reliably alongside Wi-Fi

// MQ-135 calibration constants (adjust RZERO after 24h burn-in in clean outdoor air)
const float MQ135_RLOAD = 10.0f;         // Load resistor in kOhms
const float MQ135_RZERO = 76.63f;        // Baseline clean-air R0 in kOhms
const float MQ135_PARA  = 116.6020682f;  // Curve parameter A
const float MQ135_PARB  = 2.769034857f;  // Curve exponent B

// -------------------- Globals --------------------------------
DHT dht(DHTPIN, DHTTYPE);
WebServer server(80);

unsigned long lastReadMs = 0;
const unsigned long SAMPLE_INTERVAL_MS = 2000;

float currentTempC     = 25.0f;
float currentHumidity  = 60.0f;
float currentHeatIndex = 25.2f;
int   currentMq135Ppm  = 410;
int   currentMq135Raw  = 650;
bool  dhtValid         = false;

// -------------------- Helper Functions -----------------------
void sendCorsHeaders() {
  server.sendHeader("Access-Control-Allow-Origin", "*");
  server.sendHeader("Access-Control-Allow-Methods", "GET, OPTIONS");
  server.sendHeader("Access-Control-Allow-Headers", "Content-Type");
  server.sendHeader("Cache-Control", "no-store");
}

int readAveragedAdc(int pin, int samples = 10) {
  long sum = 0;
  for (int i = 0; i < samples; i++) {
    sum += analogRead(pin);
    delay(5);
  }
  return (int)(sum / samples);
}

int estimateMq135Ppm(int rawAdc) {
  // Clamp ADC reading to avoid division by zero
  int clamped = rawAdc;
  if (clamped < 10) clamped = 10;
  if (clamped > 4085) clamped = 4085;

  float rs = ((4095.0f / (float)clamped) - 1.0f) * MQ135_RLOAD;
  if (rs <= 0.01f) rs = 0.01f;

  float ratio = rs / MQ135_RZERO;
  float ppm = MQ135_PARA * powf(ratio, -MQ135_PARB);

  if (isnan(ppm) || isinf(ppm)) return 400;
  if (ppm < 350.0f) ppm = 350.0f;
  if (ppm > 10000.0f) ppm = 10000.0f;
  return (int)roundf(ppm);
}

void sampleSensors() {
  float h = dht.readHumidity();
  float t = dht.readTemperature(); // Celsius

  if (!isnan(t) && !isnan(h) && t > -40.0f && t < 85.0f && h >= 0.0f && h <= 100.0f) {
    currentTempC = t;
    currentHumidity = h;
    float hi = dht.computeHeatIndex(t, h, false); // false = Celsius
    currentHeatIndex = isnan(hi) ? t : hi;
    dhtValid = true;
  } else {
    dhtValid = false;
    Serial.println("[WARN] Failed to read from DHT22 sensor; retaining last valid values.");
  }

  currentMq135Raw = readAveragedAdc(MQ135_PIN, 10);
  currentMq135Ppm = estimateMq135Ppm(currentMq135Raw);
}

void handleData() {
  sendCorsHeaders();

  char json[256];
  snprintf(
    json,
    sizeof(json),
    "{\"temperature\":%.1f,\"humidity\":%.1f,\"heatIndex\":%.1f,\"mq135\":%d,\"raw\":%d,\"dht_ok\":%s,\"uptime_s\":%lu}",
    currentTempC,
    currentHumidity,
    currentHeatIndex,
    currentMq135Ppm,
    currentMq135Raw,
    dhtValid ? "true" : "false",
    millis() / 1000UL
  );

  server.send(200, "application/json", json);
}

void handleOptions() {
  sendCorsHeaders();
  server.send(204, "text/plain", "");
}

void handleRoot() {
  sendCorsHeaders();
  String html = "<!DOCTYPE html><html><head><meta charset='utf-8'><title>ESP32 IAQ Node</title></head><body>";
  html += "<h2>AI OHS Lab — ESP32 Indoor Air Quality Node</h2>";
  html += "<p>JSON Telemetry Endpoint: <a href='/data'>/data</a></p>";
  html += "<p>Temperature: " + String(currentTempC, 1) + " &deg;C | Humidity: " + String(currentHumidity, 1) + " %</p>";
  html += "<p>Heat Index: " + String(currentHeatIndex, 1) + " &deg;C | MQ-135: " + String(currentMq135Ppm) + " ppm (raw " + String(currentMq135Raw) + ")</p>";
  html += "</body></html>";
  server.send(200, "text/html", html);
}

void connectWifiOrFallbackAp() {
  WiFi.mode(WIFI_STA);
  WiFi.begin(WIFI_SSID, WIFI_PASS);
  Serial.print("Connecting to Wi-Fi");

  unsigned long startWait = millis();
  while (WiFi.status() != WL_CONNECTED && (millis() - startWait) < 15000UL) {
    delay(500);
    Serial.print(".");
  }
  Serial.println();

  if (WiFi.status() == WL_CONNECTED) {
    Serial.print("Wi-Fi connected! Local IP: ");
    Serial.println(WiFi.localIP());
    if (MDNS.begin("esp32-iaq")) {
      Serial.println("mDNS active: http://esp32-iaq.local/data");
    }
  } else {
    Serial.println("Wi-Fi STA timeout. Starting SoftAP fallback...");
    WiFi.mode(WIFI_AP);
    WiFi.softAP(AP_SSID, AP_PASS);
    Serial.print("SoftAP SSID: ");
    Serial.println(AP_SSID);
    Serial.print("SoftAP IP: ");
    Serial.println(WiFi.softAPIP());
    Serial.println("Endpoint: http://192.168.4.1/data");
  }
}

// -------------------- Arduino Entry Points -------------------
void setup() {
  Serial.begin(115200);
  delay(200);

  analogReadResolution(12);
  analogSetPinAttenuation(MQ135_PIN, ADC_11db); // Full ~0-3.3V ADC range

  dht.begin();
  sampleSensors();

  connectWifiOrFallbackAp();

  server.on("/", HTTP_GET, handleRoot);
  server.on("/data", HTTP_GET, handleData);
  server.on("/data", HTTP_OPTIONS, handleOptions);
  server.begin();

  Serial.println("HTTP server started on port 80 (/data).");
}

void loop() {
  server.handleClient();

  unsigned long now = millis();
  if (now - lastReadMs >= SAMPLE_INTERVAL_MS) {
    lastReadMs = now;
    sampleSensors();
  }
}
