# Mistri Bhai (मिस्त्री भाई) 🛠️
> **On-Demand Local Home Services Platform (India)**  
> Live Production URL: [https://mistribhai.live](https://mistribhai.live)

Mistri Bhai is an ultra-minimalist, high-contrast, zero-commission on-demand home service marketplace connecting discerning home patrons with verified guild craftspeople (Electricians, Plumbers, Carpenters, Sanitization specialists, and Masons) across Bengaluru and Indian metropolitan hubs.

---

## 📁 Standard Project Structure

```
Mistribhai/
├── CNAME                              # Custom GitHub Pages domain (mistribhai.live)
├── index.html                         # Unified Single-Page Application (SPA) entrypoint
├── README.md                          # Project documentation and architectural overview
│
├── src/                               # Application source code
│   ├── css/
│   │   └── app.css                    # Base styling, safe-area insets, and screen layout rules
│   │
│   ├── js/
│   │   ├── tailwind-config.js         # Monochrome Atelier Tailwind design theme tokens
│   │   ├── router.js                  # Client-side hash router with active tab highlighting
│   │   └── app.js                     # Global state engine, modal controller, and data models
│   │
│   └── assets/                        # Static production assets
│       ├── brand/
│       │   ├── emblem.png             # Mistri Bhai vector roof & wrench emblem
│       │   └── worker-badge.png       # Verified technician illustration badge
│       └── images/                    # UI screen reference previews (01 to 08)
│
└── docs/                              # Project documentation & raw design sources
    ├── design-system/                 # Full design system specifications (DESIGN.md)
    │   ├── monochrome-atelier/
    │   └── monochrome-atelier-v2/
    │
    └── stitch-exports/                # Raw Stitch exports archived for reference
        ├── 01-welcome/
        ├── 02-login/
        ├── 03-home/
        ├── 04-services/
        ├── 05-bookings/
        ├── 06-profile/
        ├── 07-settings/
        ├── 08-registration/
        ├── brand-emblem/
        └── worker-badge/
```

---

## 📱 Screen Navigation & Flow

The application operates as a single-page app utilizing hash-based routing:

| Route | Screen | Description |
|---|---|---|
| `#welcome` | Welcome / Landing | Value propositions, commission-free guarantee, and CTA |
| `#login` | Customer Login | Email/Password with show/hide toggle and sign up routing |
| `#home` | Dashboard / Home | Greeting, location bar, on-demand service grid, top artisans |
| `#services` | Services Catalog | Live search, trade category filter chips, active craftspeople |
| `#bookings` | Booking Dossier | Active / Completed / Cancelled tabs, live transit tracking |
| `#profile` | Customer Profile | Verified status, service stats, saved addresses, edit actions |
| `#settings` | Settings & System | Regional settings, language switch, notification toggles |
| `#register` | Partner Onboarding | 3-step technician registration dossier with document upload |

---

## ⚡ Interactive Engine & Modals

All interactive components operate in pure vanilla JavaScript without bulky frameworks:

- **Location Switcher**: Live area picker (*Indiranagar, Koramangala, HSR Layout, Whitefield, Jayanagar*) with GPS auto-detection.
- **Service Scheduler**: Day selector, 4 time-slot windows, notes, and zero-brokerage direct booking.
- **Artisan Profile Dossier**: Experience metrics, verified credentials, direct calling (`tel:`), and dispatch requests.
- **Appointment Management**: One-click rescheduling, booking cancellation with reason selection, and live order receipts.
- **Live Search & Filter**: Real-time artisan search by keyword and category pills.
- **Document Uploader**: Real file picker for trade license and insurance documentation on partner onboarding.
- **Toast Engine**: Floating status alert layer for instant feedback on user actions.

---

## 🎨 Design System: *Monochrome Atelier*

- **Visual Tenet**: High-Contrast Modernism with structural 1px boundaries (`#27272A`, `#3F3F46`).
- **Surface Elevation**: `#131313` (canvas base) → `#1C1B1B` (level 1 cards) → `#201F1F` (level 2 elevated) → `#2A2A2A` (hover).
- **Typography**: Powered exclusively by [Geist](https://vercel.com/font) for grotesque editorial precision.
- **Iconography**: Google Material Symbols Outlined (`20..48`, `wght 100..700`).

---

## 🚀 Running the Project

Open `index.html` in any modern web browser or mobile emulator:

```bash
# Using Python built-in HTTP server:
python -m http.server 8000
```

Then visit `http://localhost:8000` in your browser.
