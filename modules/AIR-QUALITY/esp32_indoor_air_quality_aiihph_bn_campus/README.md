# ESP32 Indoor Air Quality & Thermal Stress Node (DHT22 + MQ-135)

Hardware wiring guide and setup instructions for [`esp32_indoor_air_quality_aiihph_bn_campus.ino`](./esp32_indoor_air_quality_aiihph_bn_campus.ino), which streams live temperature, humidity, heat index, and air quality telemetry to [`../indoor.html`](../indoor.html).

---

## Wiring Diagram

![ESP32 DevKit v1 — DHT22 & MQ-135 Wiring Diagram](./dht22_mq135_esp32_wiring.png)

---

## Pin Connections (ESP32 DevKit v1 — 30-Pin)

### 1. DHT22 (Temperature & Humidity Sensor)

> **3-Pin PCB Breakout vs. 4-Pin Bare Sensor:**
> - **3-Pin Breakout Module** (`+`, `OUT`, `-`): Usually includes an onboard pull-up resistor between `VCC` and `DATA` — wire directly to the ESP32.
> - **4-Pin Bare Sensor** (left-to-right facing the white grid): Pin 1 = `VCC`, Pin 2 = `DATA`, Pin 3 = `NC` (Not Connected), Pin 4 = `GND`. Connect a **4.7 kΩ – 10 kΩ** pull-up resistor between `DATA` and `3.3V`.

| DHT22 Pin | Bare 4-Pin No. | ESP32 DevKit v1 Pin | Notes |
| :--- | :--- | :--- | :--- |
| **VCC (+)** | Pin 1 | **`3V3` (3.3V)** | Keeps DATA logic at 3.3V safe for ESP32 |
| **DATA (OUT)** | Pin 2 | **`GPIO 4` (`D4`)** | Add `4.7 kΩ – 10 kΩ` pull-up to `3V3` if bare sensor |
| **NC** | Pin 3 | *Not Connected* | Leave floating on 4-pin bare DHT22 |
| **GND (-)** | Pin 4 | **`GND`** | Common ground |

---

### 2. MQ-135 (Air Quality / Gas Sensor Module)

> **Important (5V → 3.3V ADC Protection):**
> The MQ-135 internal heater requires **5V (`VIN`)**, so its analog output (`AO`) can swing up to **5V**. ESP32 GPIO pins are **3.3V only** (not 5V tolerant). Use a **1 kΩ + 2 kΩ voltage divider** between `AO` and `GPIO 34` so the ADC input stays at or below `3.33V`:
>
> $$V_{\text{GPIO34}} = V_{\text{AO}} \times \frac{2\,\text{k}\Omega}{1\,\text{k}\Omega + 2\,\text{k}\Omega} = \frac{2}{3}\,V_{\text{AO}}$$

```text
MQ-135 AO ────[ R1 = 1 kΩ ]────┬────► ESP32 GPIO 34 (D34 / ADC1_CH6)
                               │
                          [ R2 = 2 kΩ ]
                               │
                              GND
```

*(A `10 kΩ + 20 kΩ` pair with the same 1:2 ratio also works.)*

| MQ-135 Pin | ESP32 DevKit v1 Pin | Notes |
| :--- | :--- | :--- |
| **VCC** | **`VIN` (5V)** | Supplies the 5V sensor heater (via USB 5V input) |
| **GND** | **`GND`** | Common ground (shared with `R2 = 2 kΩ` divider ground) |
| **AO** | **`GPIO 34` (`D34`)** *(via 1 kΩ + 2 kΩ divider)* | `ADC1_CH6` — stays reliable while Wi-Fi is active |
| **DO** | *Not Connected* | Digital threshold output is unused by the sketch |

> **Why `GPIO 34`?** On the ESP32, `ADC2` pins cannot be read reliably when Wi-Fi is active. `GPIO 34` is an input-only `ADC1` channel (`ADC1_CH6`), which works cleanly alongside the HTTP Wi-Fi server.

---

## Bill of Materials

- **1 ×** ESP32 DevKit v1 (30-pin `ESP-WROOM-32`)
- **1 ×** DHT22 (AM2302) Temperature & Humidity sensor
- **1 ×** MQ-135 Gas / Air Quality sensor module
- **1 ×** `1 kΩ` resistor & **1 ×** `2 kΩ` resistor (voltage divider for MQ-135 `AO`)
- **1 ×** `4.7 kΩ` or `10 kΩ` resistor *(only required for bare 4-pin DHT22)*
- Breadboard & jumper wires + USB data/power cable (5V)

---

## Firmware Setup & Calibration

1. **Install Arduino Libraries** (via Arduino IDE Library Manager):
   - **DHT sensor library** by Adafruit
   - **Adafruit Unified Sensor** by Adafruit
   - Built-in ESP32 Arduino Core libraries: `WiFi`, `WebServer`, `ESPmDNS`, `DNSServer`, `Preferences`

2. **Wi-Fi Setup (No Reflashing Needed When Switching Networks):**
   - Optional default credentials (`DEFAULT_WIFI_SSID` / `DEFAULT_WIFI_PASS`) can be set in [`esp32_indoor_air_quality_aiihph_bn_campus.ino`](./esp32_indoor_air_quality_aiihph_bn_campus.ino), or left as `"YOUR_WIFI_SSID"`.
   - If the saved Wi-Fi is unreachable within 12 s, the ESP32 automatically starts standalone AP **`AIOHS-AIIHPH`** (password `ai_ohs_lab_123`).
   - Connect your computer/phone to **`AIOHS-AIIHPH`**, open **`http://aiohs-aiihph.local/wifi`** (or **`http://192.168.4.1/wifi`**), select your new Wi-Fi network, enter its password, and click **Save & Connect**. Credentials are saved persistently in ESP32 flash (`Preferences`) across reboots.
   - You can also switch Wi-Fi networks anytime while connected by visiting **`http://aiohs-aiihph.local/wifi`**.

3. **MQ-135 Burn-in, Voltage Divider & Calibration**:
   - Allow **24 hours of continuous pre-heating (burn-in)** in clean outdoor air for stable ppm readings.
   - Set `#define MQ135_USE_DIVIDER true` if using the recommended `1 kΩ + 2 kΩ` voltage divider (`false` if `AO` is wired directly to `GPIO 34`).
   - The sketch auto-calibrates its clean-air baseline (`415 ppm`) 10 seconds after boot, and exposes **`/calibrate`** (or the **Calibrate Clean Air** button on `http://aiohs-aiihph.local/`) to re-zero anytime.

---

## Endpoints & Telemetry Payload

- **Fixed Text URL (Both Wi-Fi STA & Standalone SoftAP):**
  - `http://aiohs-aiihph.local/data` (JSON telemetry)
  - `http://aiohs-aiihph.local/` (Built-in live dashboard + clean-air calibration button)
  - `http://aiohs-aiihph.local/wifi` (Wi-Fi scanner & network setup portal)
  - `http://aiohs-aiihph.local/calibrate` (Re-zero MQ-135 clean-air baseline to `415 ppm`)
- **Standalone SoftAP Fallback** (starts automatically if saved Wi-Fi is unavailable):
  - SSID: **`AIOHS-AIIHPH`** | Password: **`ai_ohs_lab_123`**
  - Endpoints: `http://aiohs-aiihph.local/data` or `http://192.168.4.1/wifi`

Example JSON response from `/data` (CORS & Private Network Access enabled):

```json
{
  "temperature": 28.6,
  "humidity": 66.0,
  "heatIndex": 32.1,
  "mq135": 415,
  "raw": 24,
  "mv": 152.4,
  "r0": 50.41,
  "calibrated": true,
  "dht_ok": true,
  "uptime_s": 124
}
```
