# KAVIQ — App Store Connect & Launch Marketing Kit

Copy-paste-ready metadata, App Review notes, screenshot upload guide, and social launch materials for **KAVIQ** (`com.kaviq.ios`) by **Rendezvous Labs**.

> All character counts below are pre-verified against Apple App Store Connect limits.

---

## 1. Core App Store Connect Metadata

| Field | Limit | Copy-Paste Value | Length |
| :--- | :--- | :--- | :--- |
| **App Name** | 30 chars | `KAVIQ: Reflex Training` *(or `KAVIQ` if available)* | 22 chars |
| **Subtitle** | 30 chars | `120Hz Reaction & Focus Drills` | 29 chars |
| **Primary Category** | — | `Sports` *(or `Health & Fitness`)* | — |
| **Secondary Category** | — | `Health & Fitness` *(or `Sports`)* | — |
| **Age Rating** | — | `4+` | — |
| **Price** | — | `Free` *(In-App Purchases for KAVIQ Pro)* | — |
| **Copyright** | — | `© 2026 Rendezvous Labs` | — |
| **Support URL** | — | `https://aroraharsh010.github.io/KAVIQ/support/` *(later: `https://kaviq.app/support`)* | — |
| **Marketing URL** | — | `https://aroraharsh010.github.io/KAVIQ/` *(later: `https://kaviq.app`)* | — |
| **Privacy Policy URL** | — | `https://aroraharsh010.github.io/KAVIQ/privacy/` *(later: `https://kaviq.app/privacy`)* | — |

### Keywords (98 / 100 characters — no spaces after commas)
```text
reaction,speed,agility,batak,blazepod,motorsport,f1,tennis,boxing,esports,athlete,watch,cns,timing
```
*(Avoids repeating words already indexed in App Name & Subtitle: `kaviq`, `reflex`, `training`, `120hz`, `focus`, `drills`.)*

---

## 2. Promotional Text (162 / 170 characters)
*Editable anytime in App Store Connect without submitting a new build.*

```text
Train reaction speed in 60 seconds a day. 120Hz ProMotion drills, 100Hz Apple Watch motion capture, peer-to-peer Virtual BlazePods & private CNS Readiness.
```

---

## 3. Full App Store Description (2,646 / 4,000 characters)

```text
Every sport is decided in milliseconds — reading a 120 mph serve, slipping a jab, exploding off the starting blocks, nailing a race start, or reacting first in esports.

KAVIQ turns your iPhone, iPad, and Apple Watch into a pro-grade neuro-athletic reaction lab — with zero ads, zero login screens, and a crisp 60-second daily training loop.

PRECISION BUILT FOR APPLE HARDWARE
• 120Hz ProMotion Frame-Sync: Stimuli lock directly to CADisplayLink and capture hardware touch timestamps (UITouch.timestamp) for millisecond-accurate measurement.
• OLED Dark & Crisp Light Modes: Train comfortably anywhere while active arenas stay high-contrast dark for fair visual stimulus visibility.
• Zero-Backend Privacy: No accounts, no tracking SDKs, no ads. Your history syncs privately through your personal iCloud container.

8 MULTI-SPORT REFLEX DRILLS
• Reflex Wall (Free): Rapid-fire 3×3 iPhone and 4×3 two-handed iPad peripheral bursts inspired by pro Batak walls.
• Start Lights (Free): Five-signal launch timing with Tap and Clutch Release modes plus false-start detection.
• Feint Filter (Free): Go/No-Go inhibitory restraint — strike Mint targets instantly, freeze on Coral fakes.
• Split Decision (Pro): Dual-thumb directional choice with optional Stroop color-word decoys.
• Starter Gun (Pro): Eyes-closed auditory sprint starts with low-latency audio and automatic Bluetooth lag detection.
• Haptic Pulse (Pro): Screen-free tactile reflex training using custom CoreHaptics and Apple Watch wrist pulses.
• Target Intercept (Pro): Coincidence-anticipation timing with a 120Hz moving puck and Blind Tunnel gate.
• Focus Overload (Pro): Dual-task endurance under fatigue with sudden peripheral corner hazards.

APPLE WATCH 100HZ MOTION & VIRTUAL BLAZEPODS
• Physical Motion + Tabletop Stand: Prop your iPhone as a full-bleed cue display and wear your Apple Watch to measure real punches, swings, and sprints at 100Hz with NTP clock-offset sync.
• Virtual BlazePods (2–6 Devices): Link nearby iPhones and iPads peer-to-peer over Apple MultipeerConnectivity — zero Wi-Fi router or extra hardware needed.
• 1v1 Flat-Table Face-Off: Lay your iPad or foldable device flat for Best-of-5 split-screen reaction duels.

CNS READINESS & PRIVATE APPLE HEALTH INSIGHTS
Connect Apple Health (optional, 100% on-device) to see how overnight Sleep and HRV affect your reaction speed and discover your peak training window. Your health data never leaves your device.

SUBSCRIPTIONS & PRICING
Start free with unlimited Reflex Wall, Start Lights, Feint Filter, Daily Warm-Up, and Game Center leaderboards. Upgrade to KAVIQ Pro ($4.99/mo, $29.99/yr with 7-day free trial, or $79.99 Founder Lifetime) to unlock all 8 drills, Apple Watch motion, iPad 4×3 Wall, Virtual Pods, and CNS Readiness across all your Apple devices.

Subscriptions auto-renew unless canceled at least 24 hours before the end of the current period in Apple Account Settings.
Privacy Policy: https://aroraharsh010.github.io/KAVIQ/privacy/
Terms of Use: https://aroraharsh010.github.io/KAVIQ/terms/
```

---

## 4. What's New in Version 1.0

```text
Welcome to KAVIQ 1.0 — Train Your Reflexes in Milliseconds!
• 8 multi-sport neuro-athletic drills powered by 120Hz ProMotion frame-sync
• Full Apple ecosystem support: iPhone, iPad 4×3 Two-Handed Wall & Apple Watch 100Hz CoreMotion
• Peer-to-peer Virtual BlazePods (2–6 devices) & 1v1 Flat-Table Face-Off duels
• On-device Apple Health Sleep & HRV CNS Readiness insights with private iCloud sync
• Deterministic Ghost Seed Challenge links, Home/Lock Screen Widgets & Game Center leaderboards
```

---

## 5. In-App Purchase Copy (StoreKit 2)

| Product ID | Type | Price | Display Name (≤30 chars) | Description (≤45 chars) |
| :--- | :--- | :--- | :--- | :--- |
| `com.kaviq.pro.monthly` | Auto-Renewable | $4.99 / mo | `KAVIQ Pro Monthly` | `All 8 drills, Watch 100Hz & Virtual Pods.` |
| `com.kaviq.pro.annual` | Auto-Renewable | $29.99 / yr *(7d free trial)* | `KAVIQ Pro Annual` | `Save 50% + 7-day free trial on all devices.` |
| `com.kaviq.pro.lifetime` | Non-Consumable | $79.99 once | `KAVIQ Founder Lifetime` | `Pay once. Keep KAVIQ Pro forever.` |

---

## 6. App Clip Experience Card (`com.kaviq.ios.Clip`)

- **Invocation URL**: `https://kaviq.app/c`
- **Header Title** (≤ 30 chars): `KAVIQ Seed Challenge` *(20 chars)*
- **Subtitle** (≤ 56 chars): `Race your friend's exact 120Hz reflex sequence instantly` *(56 chars)*
- **Action Button**: `Play`

---

## 7. App Store Connect Screenshot Upload Map

All screenshots are pre-rendered in this repository at Apple's exact pixel specifications with **no alpha channel (`hasAlpha: no`)**:

### iPhone 6.9" Display (`1320 × 2868 px`) — `app-store-connect/iphone-6.9/`
Upload to the **iPhone 6.9" Display** slot (App Store Connect automatically scales down for 6.7", 6.5", and 6.1" displays):
1. `01-hero-dashboard.png` — *Train in Milliseconds (Home Cockpit & Reflex Score)*
2. `02-start-lights.png` — *Pro-Grade Start Lights (120Hz ProMotion & Ghost Target)*
3. `03-reflex-wall.png` — *Sharpen Peripheral Speed (3×3 Reflex Wall)*
4. `04-watch-motion.png` — *Measure Real Motion (Tabletop Stand + Apple Watch 100Hz)*
5. `05-virtual-pods.png` — *Virtual Pods & 1v1 Duels (Peer-to-Peer AWDL)*
6. `06-insights-privacy.png` — *CNS Readiness. 100% Private (HealthKit & Latency Chart)*

### iPad 13" Display (`2752 × 2064 px` Landscape) — `app-store-connect/ipad-13/`
Upload to the **iPad 13" Display** slot:
1. `01-ipad-reflex-wall.png` — *Portable Two-Handed 4×3 Reflex Wall*
2. `02-ipad-dashboard.png` — *Your Daily Athletic Cockpit*
3. `03-ipad-faceoff.png` — *1v1 Flat-Table Face-Off Duels*
4. `04-ipad-insights.png` — *Pro Telemetry. Zero Servers.*

### Apple Watch (`416 × 496 px`, Pure Full-Screen watchOS UI) — `app-store-connect/apple-watch/`
Upload to the **Apple Watch Series 10 / 11 / 12** slot *(pure app screens without outer bezels, per Apple Watch submission guidelines)*:
1. `01-watch-pulse.png` — *Wrist Pulse tactile quick-drill*
2. `02-watch-motion.png` — *100Hz CoreMotion physical onset tracker*
3. `03-watch-readiness.png` — *Reflex Score, CNS Readiness & Streak glance*

---

## 8. App Privacy Questionnaire & App Review Notes

### App Privacy Nutrition Label Answers
- **Do you or your third-party partners collect data from this app?** → **No, we do not collect data from this app.**
  - *Why*: Local SwiftData + private CloudKit DB (`CKDatabase.Scope.private`) is owned exclusively by the user's Apple ID; Apple HealthKit calculations run 100% on-device and never leave the device; StoreKit 2 and Game Center are Apple first-party services; zero third-party analytics or ad SDKs exist.

### App Review Notes (Paste into App Review Information → Notes)
```text
Thank you for reviewing KAVIQ!

• No Account Required: KAVIQ opens directly into onboarding and training with zero sign-up. All user data persists locally via SwiftData and syncs privately through the user's own iCloud container.
• HealthKit (Opt-In, On-Device Only): Under Insights -> "Connect Apple Health", KAVIQ optionally reads overnight Sleep Analysis and HRV solely to calculate local CNS Readiness correlations on-device. No HealthKit data is ever transmitted off-device.
• Apple Watch 100Hz CoreMotion: Open "Physical Motion + Tabletop Stand" on iPhone alongside the watchOS app ("100Hz Motion") to test real-time wrist onset detection. On iOS Simulator or when no Watch is paired, a built-in test helper allows reviewing the flow.
• Local Network (MultipeerConnectivity): Used strictly inside "Virtual Pods" to link 2–6 nearby Apple devices peer-to-peer for multi-device agility drills.
• StoreKit 2 Subscriptions: KAVIQ Pro Monthly ($4.99/mo), Annual ($29.99/yr with 7-day free trial), and Founder Lifetime ($79.99 one-time) are accessible from the top-right PRO button and include Restore Purchases, Privacy Policy, and Terms of Use links.
```

### TestFlight "What to Test" Notes
```text
Thanks for testing the KAVIQ beta! Please try:
1. Run the 60-second Daily Warm-Up (Start Lights, Reflex Wall, Feint Filter) and check touch responsiveness on 120Hz ProMotion displays.
2. Toggle Light & Dark Mode from the top-right header icon.
3. If you have an Apple Watch, test Wrist Pulse standalone and paired 100Hz Physical Motion + Tabletop Stand.
4. Try linking 2 nearby iPhones/iPads in Virtual Pods or playing a Best-of-5 1v1 Table Face-Off on iPad.
5. Share feedback or bug reports anytime to support@kaviq.app!
```

---

## 9. Social & Launch Marketing Materials

### Product Hunt Tagline (≤ 60 chars)
```text
120Hz reaction training for iPhone, iPad & Apple Watch
```

### X / Twitter Launch Thread

**Tweet 1 (Hook + Visual: attach `01-hero-dashboard.png` or `assets/og-card.png`)**
> Most reaction-time apps feel like ad-cluttered web pages from 2012.
>
> So I built **KAVIQ** — a native 120Hz reaction & reflex lab for iPhone, iPad, and Apple Watch.
>
> 8 multi-sport drills. 100Hz Watch physical motion sensing. Peer-to-peer Virtual BlazePods. Zero ads. Zero login.
>
> Here's what's inside 🧵👇

**Tweet 2 (Hardware Precision — attach `02-start-lights.png`)**
> 1/ True millisecond accuracy matters.
>
> KAVIQ locks visual stimuli directly to `CADisplayLink` at 120Hz ProMotion and reads hardware `UITouch.timestamp` in UIKit — plus pre-warmed audio with automatic Bluetooth latency detection so AirPods don't skew your sprint starts.

**Tweet 3 (Watch + Virtual Pods — attach `04-watch-motion.png` & `05-virtual-pods.png`)**
> 2/ Way beyond tapping a screen.
>
> • Prop your iPhone & wear Apple Watch to time real punches, swings, and sprints at 100Hz CoreMotion (with NTP clock sync).
> • Link 2–6 nearby iPhones/iPads into peer-to-peer **Virtual BlazePods** — no $400 hardware kit or Wi-Fi router needed.

**Tweet 4 (Privacy — attach `06-insights-privacy.png`)**
> 3/ Zero custom backend servers.
>
> • Private iCloud sync across iPhone, iPad & Watch
> • On-device Apple Health Sleep & HRV correlations ("you react 26ms faster after 7.5h+ sleep")
> • Deterministic Seed URLs so friends race your exact target sequence

**Tweet 5 (CTA)**
> 4/ KAVIQ is in TestFlight beta right now!
>
> Try the live browser mini-demo (Start Lights + 3×3 Reflex Wall) and request beta access here:
> https://aroraharsh010.github.io/KAVIQ/

---

### LinkedIn / Indie Dev Launch Post
> Excited to share what I've been building under Rendezvous Labs: **KAVIQ** — a native multi-sport reaction and neuro-athletic reflex trainer for iPhone, iPad, and Apple Watch.
>
> Athletes across tennis, boxing, basketball, motorsport, track, and esports know that 30–50 milliseconds changes outcomes — yet existing reflex hardware walls and light pods cost $400 to $10,000+.
>
> With KAVIQ, I focused on pushing native Apple hardware to its full potential with a **zero-backend, privacy-first architecture**:
> - **120Hz ProMotion** frame-synced stimuli across 8 drills (Reflex Wall, Start Lights, Feint Filter, Split Decision, Starter Gun, Haptic Pulse, Target Intercept, Focus Overload)
> - **100Hz Apple Watch CoreMotion** paired with Tabletop Stand mode to measure physical punches, swings, and sprints
> - **Virtual BlazePods** using Apple `MultipeerConnectivity` (AWDL) to link 2–6 nearby iPhones/iPads with zero internet required
> - **On-device CNS Readiness** correlating reaction latency with Apple Health Sleep & HRV without health data ever leaving the phone
>
> You can try a live interactive preview of Start Lights & Reflex Wall right on the website and join the TestFlight beta:
> https://aroraharsh010.github.io/KAVIQ/
