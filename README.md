# π Pi & Pixels — Academy of Computer Science

Official web platform, open Study Hub, and closed Student Portal for **Pi & Pixels** ([piandpixels.in](https://piandpixels.in/)), founded by **Subhasis Das** (Shyamnagar, West Bengal). Built for ICSE/ISC (Classes VI–XII), CBSE (Classes IX–XII), and Degree/Specialized CS learners (B.Tech, BCA, MCA, B.Sc CS, AI & Data Science).

![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-Build-646CFF?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-06B6D4?logo=tailwindcss&logoColor=white)
![Firebase](https://img.shields.io/badge/Firebase-Auth_%26_Firestore-FFCA28?logo=firebase&logoColor=black)

---

## Key Features

### 1. Public Academy Website (`#home`)
- **Dynamic Mathematical UI:** 60fps HTML5 Canvas hero (`HeroMathCanvas`) with harmonic curves, interactive pixel-graph nodes, and drifting CS/math glyphs, paired with non-repeating organic section backdrops (`OrganicMathBackdrop`) and a custom SVG `PiLogoMark`.
- **Programs & Board Results:** Dedicated tracks for ICSE/ISC, CBSE, and University CS/AI/Data Science, plus an interactive ICSE Batch Results showcase (2026 & 2025).
- **Admissions & Inquiry Funnel:** Firebase-backed enrollment inquiry form (`inquiries` collection), session-gated `WelcomeModal`, and a dedicated `/school.html` ad landing page modal (`EnrollModal`).

### 2. Open Study Hub (`#/notes`)
- Chapter-wise ICSE & ISC Computer Science notes (Classes 8–12) featuring interactive Q&A toggles, SVG logic circuits & K-Maps, LaTeX formulas, and solved mock papers.

### 3. Student Portal (`#/portal`)
- **Authentication & Onboarding:** One-click Google Sign-In with automatic redirect fallback for strict/in-app browsers, animated `MathMotionBackdrop`, custom `PiLoader` screen, and a one-time onboarding flow (class, board, phone, and 12 preset avatars).
- **Student Dashboard:** Daily login streaks, XP & Level progression, Recharts mastery/accuracy graphs, recent activity feed, and one-click **Mistake Bank** launch.
- **MCQ Practice Arena:** Topic-wise untimed practice (349+ Class 10 MCQs across 9 topics), instant explanations, retry & bookmarking, Mistake Bank mode, question flagging, and a scrollable question palette.
- **Timed Digital Test Engine:** Strict exam mode with live countdown timer, auto-submit on timeout, tab-switch warning counter, scrollable exam palette, and full post-test solution review.
- **Content & Videos Hub:** Class-filtered video lessons (automatic inline YouTube & Google Drive embeds), downloadable PDFs, and class announcements.
- **Community & Dual Leaderboards:**
  - **Local Rank** (filtered to the student's class) and **Global Rank** (all students across the platform).
  - Top-3 podium, Rising Contenders (<20 MCQs solved), sortable by 1st-Try Accuracy, XP, or Total Solved, and clickable public student profile modals (privacy-isolated—no email/phone exposed).
- **Profile, Badges & Support Desk:** Editable student profile, unlockable achievement badges, and a Help & Requests desk with pre-filled question flagging and live ticket status updates.

### 4. Unified Admin Command Center (`#/portal` → Admin Center & `#/admin`)
Restricted strictly to the configured admin email (`piandpixels@gmail.com`):
- **Students Directory & Analytics:** Search/filter by class and export student records to CSV.
- **Digital Test Builder & Scoreboards:**
  - **Bulk AI JSON Paste:** Paste a structured JSON block to auto-fill test metadata and questions in one click.
  - **Quick-Fill from MCQ Bank:** Randomly pick unique questions from all topics or a specific chapter.
  - **Custom Question Editor:** Add individual questions, preview/remove draft items, toggle publish visibility, and view live student scoreboards (including tab-switch counts).
- **Content & Video Publisher:** Publish or delete class-scoped videos, PDFs, and notices.
- **Support Inbox:** Filter, reply to, and resolve student tickets and flagged questions.

---

## Tech Stack

| Layer | Technology |
| :--- | :--- |
| **Frontend** | React, Vite, Tailwind CSS v3 |
| **Charts & Icons** | Recharts, Lucide React, Custom SVG (`PiLogoMark`) |
| **Authentication** | Firebase Authentication (Google OAuth) |
| **Database** | Cloud Firestore (with privacy-isolated Security Rules) |
| **Hosting** | GitHub Pages (`piandpixels.in` via `public/CNAME`) |

---

## Project Structure

```text
pi-and-pixels/
├── public/
│   ├── CNAME                              # Custom domain (piandpixels.in)
│   └── favicon.png
├── src/
│   ├── components/
│   │   ├── PiLogoMark.jsx                 # Unified Pi + Pixels SVG emblem
│   │   ├── WelcomeModal.jsx
│   │   ├── EnrollModal.jsx
│   │   └── portal/
│   │       ├── MathMotionBackdrop.jsx     # 60fps canvas backdrop for Login Gate
│   │       ├── PiLoader.jsx               # Branded Pi animated loader
│   │       ├── PortalAuthOnboarding.jsx   # Google Sign-In + Onboarding Form
│   │       ├── PortalDashboard.jsx        # Analytics, streaks & mastery charts
│   │       ├── PortalPracticeArena.jsx    # Topic MCQs, Mistake Bank & Palette
│   │       ├── PortalDigitalTests.jsx     # Timed exam engine & review mode
│   │       ├── PortalContentHub.jsx       # Videos, PDFs & announcements
│   │       ├── PortalCommunity.jsx        # Local & Global leaderboards
│   │       ├── PortalProfileBadges.jsx    # Profile editor & achievements
│   │       ├── PortalSupportDesk.jsx      # Help tickets & question flagging
│   │       └── PortalAdminCenter.jsx      # Unified admin management suite
│   ├── data/
│   │   └── portalConfig.js                # Classes, avatars, XP/badges & MCQ banks
│   ├── pages/
│   │   ├── PortalPage.jsx                 # Main Student Portal shell
│   │   ├── NotesPage.jsx                  # Open Study Hub
│   │   ├── AdminPage.jsx                  # Website Inquiries admin panel
│   │   └── PracticeAnalyticsPage.jsx      # Legacy practice analytics
│   ├── firebase.js                        # Firebase app, Auth & Firestore init
│   ├── App.jsx                            # Landing page & hash router
│   └── index.css                          # Tailwind directives
└── package.json
```

---

## Firestore Collections

| Collection | Access Policy | Purpose |
| :--- | :--- | :--- |
| `inquiries` | Public create; Admin read/write | Website & `school.html` admission leads |
| `users` | Owner & Admin only | Private student accounts (phone, email, plan, streak) |
| `public_profiles` | Signed-in read; Owner/Admin write | Safe public leaderboard & profile cards (no PII) |
| `practice_progress` | Owner & Admin only | Saved MCQ answers, bookmarks, and activity logs |
| `digital_tests` | Signed-in read; Admin write | Published timed exams and question snapshots |
| `test_attempts` | Owner create/read; Admin full | Student exam submissions, scores, and tab-switch logs |
| `portal_content` | Signed-in read; Admin write | Class-filtered videos, PDFs, and notices |
| `support_tickets` | Owner create/read; Admin full | Flagged questions, doubts, and support requests |

---

## Getting Started

### 1. Clone & Install
```bash
git clone [https://github.com/](https://github.com/)<your-username>/<your-repo-name>.git
cd <your-repo-name>
npm install
```

### 2. Configure Firebase
1. Create a project in the [Firebase Console](https://console.firebase.google.com/).
2. Enable **Authentication → Sign-in method → Google** and add `localhost` and your live domain under **Authorized domains**.
3. Create a **Cloud Firestore** database and publish your security rules (ensuring admin checks match `ADMIN_EMAIL` in `src/data/portalConfig.js`).
4. Add your Firebase web config credentials in `src/firebase.js`.

### 3. Run Locally
```bash
npm run dev
```
Open `http://localhost:5173` in your browser (`http://localhost:5173/#/portal` for the Student Portal).

### 4. Build & Deploy
```bash
npm run build
npm run deploy
```

---

## Bulk Digital Test JSON Format (Admin Center)

Admins can paste JSON directly into **Admin Center → Digital Tests → Bulk Paste Test / Questions** to generate a new timed test:

```json
{
  "title": "Unit Test 1 — Java Arrays",
  "classId": "class-10",
  "durationMinutes": 20,
  "description": "Covers 1D arrays, linear search, and bubble sort.",
  "questions": [
    {
      "question": "What is the index of the last element in an array of length 10?",
      "options": ["10", "9", "8", "0"],
      "correctIndex": 1,
      "explanation": "Java arrays are 0-indexed, so the last index is length - 1 = 9."
    }
  ]
}
```

---

## Contact

- **Founder & Instructor:** Subhasis Das
- **Website:** [https://piandpixels.in/](https://piandpixels.in/)
- **Email:** piandpixels@gmail.com
- **Location:** Indradeep, Pincol, Shyamnagar, West Bengal
- **Social:** [Instagram (@piandpixelscs)](https://www.instagram.com/piandpixelscs/) • [Facebook (/piandpixels)](https://www.facebook.com/piandpixels)