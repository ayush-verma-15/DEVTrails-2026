# DEVTrails-2026
# 🛡️ GigShield — AI-Powered Parametric Insurance for Gig Workers

> **DEVTrails 2026 | Phase 1 Submission**  
> Instant, fair, and fraud-resistant weather insurance for delivery partners — paid out in minutes, not months.

---

## 📌 Table of Contents

- [Problem Statement](#-problem-statement)
- [Our Solution](#-our-solution)
- [Key Features](#-key-features)
- [Tech Stack](#-tech-stack)
- [System Architecture](#-system-architecture)
- [How It Works](#-how-it-works)
- [Adversarial Defense & Anti-Spoofing Strategy](#-adversarial-defense--anti-spoofing-strategy)
- [UX & Worker Experience](#-ux--worker-experience)
- [Business Model](#-business-model)
- [Team](#-team)
- [License](#-license)

---

## 🚨 Problem Statement

India has over **15 million gig delivery workers**. When extreme weather strikes — floods, cyclones, hailstorms — these workers face an impossible choice: risk their lives for income, or stay safe and earn nothing.

Traditional insurance fails them because:
- Claims take **weeks to months** to process
- Documentation requirements are impossible to meet in the field
- Coverage is inaccessible to informal workers without formal employment records
- Premiums are unaffordable on gig-level daily incomes

**The result:** Gig workers absorb 100% of weather-related financial risk with zero safety net.

---

## 💡 Our Solution

**GigShield** is a parametric microinsurance platform that:

1. **Monitors** official weather data (IMD API, flood sensors, municipal alerts) in real time
2. **Detects** when a delivery worker is in a verified severe-weather zone
3. **Triggers** automatic payouts — no claims form, no paperwork, no waiting
4. **Pays out** directly to UPI/bank account within **8 minutes** of weather event confirmation

Parametric insurance means the payout is triggered by a verified **event** (e.g., red-alert rainfall > 80mm in Zone C), not a subjective damage assessment. This removes human delay entirely.

---

## ✨ Key Features

| Feature | Description |
|---|---|
| ⚡ Auto-Payout | UPI transfer triggered within 8 minutes of verified weather event |
| 📍 Smart Geofencing | Real-time zone mapping tied to IMD & municipal weather data |
| 🤖 AI Fraud Detection | Multi-Signal Trust Fusion (MSTF) engine prevents GPS spoofing |
| 📱 Zero-Friction UX | Workers enroll in 3 minutes; zero paperwork ever |
| 🌐 Offline-First | Grace buffer handles poor network in bad weather zones |
| 🏦 Micro-Premium | ₹5–₹15/day deducted automatically; no lump-sum burden |
| 📊 Transparent Scoring | Workers can view their trust score and appeal any flag |

---

## 🛠️ Tech Stack

### Frontend
- **React Native** — Cross-platform mobile app (Android-first for gig worker penetration)
- **Expo** — Rapid build and OTA update delivery

### Backend
- **Node.js + Express** — REST API layer
- **Python (FastAPI)** — ML inference microservice
- **PostgreSQL** — Core transactional database
- **Redis** — Real-time session state and fraud signal caching
- **Apache Kafka** — Event streaming for real-time weather triggers

### AI / ML
- **XGBoost + LightGBM** — Ensemble fraud scoring model (Multi-Signal Trust Fusion)
- **TensorFlow Lite** — On-device LSTM for behavioural biometrics (edge inference)
- **OpenCV** — Ambient photo verification (soft verification pipeline)

### Infrastructure & Integrations
- **AWS (EC2, RDS, Lambda, S3)** — Cloud infrastructure
- **IMD Weather API** — Official Indian Meteorological Department data feed
- **Razorpay / UPI** — Instant payout disbursement
- **Firebase Cloud Messaging** — Worker notifications

---

## 🏗️ System Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                        GIGSHIELD PLATFORM                       │
├──────────────┬──────────────────────────────┬───────────────────┤
│  WORKER APP  │       CORE BACKEND           │  EXTERNAL FEEDS   │
│ (React Native)│                             │                   │
│              │  ┌─────────────────────┐     │  IMD Weather API  │
│  Enrollment  │  │  Event Trigger      │◄────┤  Flood Sensors    │
│  Claim View  │  │  Engine (Kafka)     │     │  Municipal Alerts │
│  Payout Track│  └────────┬────────────┘     │  Satellite Data   │
│  Trust Score │           │                  │                   │
│              │  ┌────────▼────────────┐     └───────────────────┘
│  On-Device:  │  │  MSTF Fraud Score   │
│  IMU Telemetry  │  Engine (ML API)   │◄─── Device Telemetry
│  Behav.Biomet│  └────────┬────────────┘     Network Signals
│              │           │                  Work History Graph
│              │  ┌────────▼────────────┐     Peer Cluster DB
│              │  │  Payout Orchestrator│
│              │  │  (UPI / Razorpay)  │
│              │  └─────────────────────┘
└──────────────┴──────────────────────────────────────────────────┘
```

---

## 🔄 How It Works

### For the Worker

```
1. Download GigShield App
         │
         ▼
2. Enroll in 3 min (Aadhaar + UPI + delivery platform link)
         │
         ▼
3. Daily micro-premium auto-deducted (₹5–₹15)
         │
         ▼
4. Severe weather event detected in worker's zone
         │
         ▼
5. MSTF Trust Score calculated in real time
         │
    ┌────▼────┐
    │Score 0–35│──► Auto-approve ──► UPI payout in 8 min ✅
    └─────────┘
    ┌────▼────┐
    │Score 36–65│──► Soft verification (1-tap photo) ──► Review ──► Payout
    └─────────┘
    ┌────▼────┐
    │Score 66+│──► Human review ──► Fraud flagged or payout released
    └─────────┘
```

### For the Pool / Insurer
- Premiums collected daily → pooled in liquidity reserve
- Event triggers validated against external official data only
- Fraud engine protects pool from mass-claim exploitation

---

## 🚨 Adversarial Defense & Anti-Spoofing Strategy

> **Context:** A coordinated syndicate of 500+ delivery workers used GPS-spoofing apps and Telegram coordination to trigger mass false payouts from a rival beta platform. Simple GPS verification is obsolete. This section details our multi-layered defense architecture.

### The Core Problem with GPS-Only Systems

A GPS coordinate is just a number. It can be:
- Injected at the OS level via apps like *Fake GPS Location*
- Routed through a VPN exit node in the target zone
- Mocked via Android developer settings
- Coordinated at scale via messaging groups

Any platform that auto-approves claims based solely on GPS coordinates is trivially exploitable.

---

### 1. 🤖 Differentiation: Genuine Stranding vs. GPS Spoofing

We built the **Multi-Signal Trust Fusion (MSTF)** engine — a real-time inference pipeline using a gradient-boosted ensemble (XGBoost + LightGBM) trained on labelled delivery worker mobility data, augmented with synthetic adversarial examples.

The model synthesizes **6 independent signal layers** before producing a single Trust Score (0 = certain fraud, 100 = genuine):

#### Layer 1 — Physical Plausibility Engine
The on-device SDK streams IMU data (accelerometer, gyroscope, barometer) continuously. A genuinely stranded worker shows:
- Characteristic micro-vibration patterns from physical exposure to rain/wind
- Barometric pressure readings matching local weather API data
- Battery drain consistent with extended outdoor app usage

A GPS-spoofer at home shows:
- Flat-line IMU (no movement)
- Home-level barometric pressure (inconsistent with claimed storm zone)
- Stable WiFi charging drain pattern

#### Layer 2 — Network Triangulation
Cell tower IDs, WiFi BSSID hashes, and IP geolocation are compared against the claimed GPS position. A worker claiming Zone C (flood zone) whose device resolves to a home WiFi router 14 km away scores **immediate high fraud probability**.

#### Layer 3 — Behavioural Biometrics Module
Passive on-device signals during the claim window:
- Screen touch frequency
- App-switch patterns
- Notification response times

A distressed worker in a storm → erratic, infrequent interaction.  
A fraud actor at home → normal browsing behaviour patterns.

Processed by a lightweight on-device LSTM (edge inference, privacy-preserving — data never leaves the device raw).

#### Layer 4 — Work History Graph
Each worker has a 90-day de-identified mobility graph. Claims are cross-checked against zones the worker has never operated in. A **first-ever claim from an unfamiliar zone during a peak-fraud event** is heavily weighted as suspicious.

#### Layer 5 — Environmental Ground Truth
All claims are cross-referenced against:
- IMD API weather feeds
- Municipal flood sensor data
- Verified satellite imagery

If the system cannot confirm an **official weather event** at the claimed coordinates, the environmental weight in the trust score is zeroed out.

#### Layer 6 — Peer Clustering Detector
A real-time graph database monitors simultaneous claims. Statistically improbable clustering — e.g., **50+ claims from coordinates within a 200-metre radius in under 10 minutes** — triggers an automatic syndicate investigation hold.

This directly neutralises the Telegram-coordinated mass-claim attack vector.

---

### 2. 📊 Data Signals: Beyond Basic GPS Coordinates

| Data Category | Specific Signals | Fraud Indicator |
|---|---|---|
| **Device Telemetry** | Accelerometer, gyroscope, barometer, battery drain rate | Static sensor readings despite claimed severe weather movement |
| **Network Fingerprint** | Cell tower ID, signal strength, WiFi BSSID, IP geolocation | Home WiFi/cell tower contradicts claimed storm-zone GPS |
| **Behavioural Biometrics** | App interaction patterns, screen-on time, scroll velocity | Relaxed app usage inconsistent with distress behaviour |
| **Historical Work Graph** | Usual work zones, avg claim frequency, past route density | Claim from zone with zero delivery history |
| **Peer Clustering** | Simultaneous claims from same zone, timing patterns | 500 claims in 15 min from identical coordinates = syndicate flag |
| **Environmental Correlation** | IMD/API weather data, flood sensor feeds, official alerts | Claimed GPS zone shows no official severe weather event |
| **Platform Cross-Check** | Active delivery app session, last order timestamp | Claiming insurance while simultaneously active on delivery app |

#### Risk Score Bands & Automated Actions

| Score Band | Label | Auto Action | Human Review |
|---|---|---|---|
| 0 – 35 | ✅ Trusted | Auto-approve & payout | None required |
| 36 – 65 | 🟡 Under Review | Provisional 50% payout | Soft verification within 2 hrs |
| 66 – 85 | 🔴 High Risk | Hold payout; notify worker | Analyst review + optional video check-in |
| 86 – 100 | 🚫 Syndicate Flag | Block; freeze pool; alert ops | Immediate fraud investigation |

---

### 3. ⚖️ UX Balance: Protecting Honest Workers

> **Design Principle: "Default to worker trust; escalate with dignity."**

The greatest risk in any anti-fraud system is **false positives** — penalising genuine workers who are already under stress.

#### The Network-Drop Grace Protocol
Bad weather degrades network quality. A worker genuinely stranded in a flood zone may experience intermittent connectivity that looks suspicious (delayed GPS pings, app disconnections).

Our response:
- A **20-minute grace buffer** is applied when network degradation is detected simultaneously with severe weather alerts in the claimed zone
- During this window, a **provisional 50% payout** is released to the worker's UPI account immediately
- Once connectivity is restored, the remaining balance is released automatically if full signal validation passes
- Workers receive a plain-language SMS in their preferred language — no jargon, no blame

#### Soft Verification — The 1-Tap Photo Check
For amber-band claims (score 36–65), we request a single ambient photo of the worker's immediate surroundings (street, vehicle, weather conditions):
- Processed by a CV model to confirm environmental consistency (rain, flooding, road conditions)
- Workers who cannot comply can select **"Cannot take photo — explain why"** with no automatic penalty
- Completed in **under 30 seconds** for a worker with a functioning phone

#### The Appeals & Transparency Guarantee
Every flagged or rejected claim generates an immutable audit log. Workers receive:
- A **specific, non-technical reason** for the flag
- A **one-tap appeal button** leading to a human reviewer within 4 business hours
- A **10% goodwill credit** on top of full payout if a rejection is overturned on appeal
- **No permanent account penalty** for a single disputed flag

---

## 📱 UX & Worker Experience

### Enrollment (3 Minutes)
1. Download app → Enter mobile number (OTP)
2. Link Aadhaar (DigiLocker) → Verify UPI handle
3. Select delivery platform → Set daily premium tier
4. Done — coverage is active immediately

### During a Weather Event
- Worker receives push notification: *"🌧️ Red alert in your zone. Your coverage is active."*
- App shows real-time payout status with estimated time
- No action required for trusted workers — payout happens automatically

### Payout Notification
> *"✅ ₹250 has been credited to your account. Stay safe — GigShield has you covered."*

---

## 💼 Business Model

| Revenue Stream | Details |
|---|---|
| **Worker Premiums** | ₹5–₹15/day micro-premium; auto-deducted from earnings |
| **Platform Partnerships** | B2B SaaS fee to Swiggy/Zomato/Blinkit for bundled worker coverage |
| **Float Income** | Interest on pooled premium reserves |
| **Reinsurance Layer** | Risk transfer to reinsurance partners for catastrophic event coverage |

**Unit Economics (Target):**
- Average premium: ₹300/month per worker
- Average payout frequency: 1.8 events/year per worker
- Average payout: ₹400/event
- Target loss ratio: < 65%

---

## 👥 Team name:- Loop Troop

Member Name 1:- Ayush Verma
Member Name 2:- Rohan Daksh
Member Name 3:- Arjun
Member Name 4:- Manish Pali



---

## 📄 License

This project was built for **DEVTrails 2026** and is currently under a proprietary license during the competition period.

---

<div align="center">

**Built with ❤️ for India's 15 million gig workers**

*GigShield — Because every worker deserves a safety net.*

</div>
