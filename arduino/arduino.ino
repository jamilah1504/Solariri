#include "DHT.h"

// --- DEFINISI PIN SENSOR ---
#define DHTPIN 13           // Pin data DHT22
#define MOISTURE1_PIN 35    // Analog Moisture 1
#define MOISTURE2_PIN 36    // Analog Moisture 2
#define RAINDROP_AO_PIN 34  // Analog Raindrop (Intensitas)
#define RAINDROP_DO_PIN 14  // Digital Raindrop (Status Basah/Kering)

// --- PILIH JENIS SENSOR DHT ---
#define DHTTYPE DHT22       // AM2302 (DHT putih)

// Inisialisasi sensor DHT
DHT dht(DHTPIN, DHTTYPE);

void setup() {
  Serial.begin(115200);
  Serial.println(F("=================================================="));
  Serial.println(F("Sistem Aktif: Membaca DHT, 2 Moisture, & Raindrop"));
  Serial.println(F("=================================================="));

  dht.begin();

  // Mengatur mode pin sensor
  pinMode(MOISTURE1_PIN, INPUT);
  pinMode(MOISTURE2_PIN, INPUT);
  pinMode(RAINDROP_AO_PIN, INPUT);
  pinMode(RAINDROP_DO_PIN, INPUT);
}

void loop() {
  // Jeda 2 detik (batas maksimal kecepatan baca DHT)
  delay(2000);

  // --- 1. BACA SENSOR DHT ---
  float h = dht.readHumidity();
  float t = dht.readTemperature();

  // --- 2. BACA SENSOR KELEMBABAN TANAH ---
  int moist1_val = analogRead(MOISTURE1_PIN);
  int moist2_val = analogRead(MOISTURE2_PIN);

  // --- 3. BACA SENSOR RAINDROP ---
  int rain_analog = analogRead(RAINDROP_AO_PIN);
  int rain_digital = digitalRead(RAINDROP_DO_PIN);

  // --- 4. CETAK KE SERIAL MONITOR ---
  
  // Cek DHT
  if (isnan(h) || isnan(t)) {
    Serial.print(F("DHT Error!\t"));
  } else {
    Serial.print(F("Suhu: "));
    Serial.print(t);
    Serial.print(F("°C  Udara: "));
    Serial.print(h);
    Serial.print(F("%  |  "));
  }

  // Cetak Moisture
  Serial.print(F("Tanah1: "));
  Serial.print(moist1_val);
  Serial.print(F("  Tanah2: "));
  Serial.print(moist2_val);
  Serial.print(F("  |  "));

  // Cetak Raindrop Analog
  Serial.print(F("Hujan AO: "));
  Serial.print(rain_analog);
  
  // Cetak Raindrop Digital diterjemahkan ke teks
  Serial.print(F("  Hujan DO: "));
  if (rain_digital == HIGH) {
    Serial.println(F("Tidak Hujan (1)"));
  } else {
    Serial.println(F("Hujan! (0)"));
  }
}