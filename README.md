# AarogyaQ — Multi-Doctor Live Clinic Queue

Multi-doctor real-time OPD queue platform with strictly isolated Patient and Doctor shells, Firebase Cloud Firestore sync (free Spark plan compatible — no Firebase Storage required), auto-seeded verified demo clinics, GPS sorting, 3-language Patient UI, Emergency queue priority, Clinic Break status, Reception QR, and turn alerts.

## Files

- `index.html` — Three isolated top-level shells (`#landingRoleScreen`, `#patientAppShell`, `#doctorAppShell`) with no shared navbar or switch-role controls
- `style.css` — Card/toast animations, AI scanner sweep animation, and custom queue scrollbar
- `script.js` — Strict `aq_role` session lock, `?clinic=<doctor_id>` routing, `EN | ગુજ | हिं` i18n (`aq_lang`), auto-seeding of 6 demo doctors with SVG portraits, canvas `120x120` JPEG resizing, Haversine GPS sorting, simulated SMS OTP, AI Degree Verification scanner, Web Audio + Vibration turn alert, and transactional Firestore operations

## Clinical & UX Features

1. **Patient 3-Language Support (`EN | ગુજ | हिं`):**
   - Header language switcher persists `aq_lang` (`"en"`, `"gu"`, `"hi"`) in `localStorage` and translates Search, Book Token, Serving Now, Patients Ahead, Est. Waiting, Turn Arrived Alert, and Doctor Break Banner dynamically.
2. **Emergency Priority & Clinic Break Toggle:**
   - Doctor Dashboard header button toggles `🟢 Clinic Open` vs `🟡 On Break (15m)` (`doctors.is_on_break`), immediately showing the translated break banner on the Patient screen.
   - `+ Emergency` inserts an emergency patient at `current_serving + 1`, atomically shifting existing waiting tokens by `+1` and incrementing `last_token`, displaying a red `🚨 EMERGENCY` badge.
3. **Built-in Clinic Reception QR Code:**
   - Displays a scannable reception QR (`api.qrserver.com`) pointing to `?clinic=<doctor_id>` plus **Copy Patient Link**.
4. **Patient Turn Chime & Vibration Alert:**
   - When `serving === myToken` triggers for the first time (`hasAlertedTurn`), plays a two-tone Web Audio API chime and calls `navigator.vibrate([200, 100, 200])` when supported.
5. **Doctor Daily Clinic Stats Bar:**
   - Live metrics for **Total Patients Today** (`last_token`), **Online vs Walk-in**, and **Est. Consultation Value** (`₹last_token * fees`).

## Quick Start

Serve over HTTP so ES modules (`type="module"`) work:

```powershell
python -m http.server 8080
```

Then open `http://localhost:8080/index.html`.
