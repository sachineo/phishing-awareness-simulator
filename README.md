# Phishing Awareness Simulator

![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=111827)
![Vite](https://img.shields.io/badge/Vite-7-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-38BDF8?style=for-the-badge&logo=tailwindcss&logoColor=white)
![Defensive Only](https://img.shields.io/badge/Defensive-Only-A3E635?style=for-the-badge)

A premium cyberpunk cybersecurity awareness platform that teaches users how to identify phishing emails through safe mock examples, local rule-based analysis, quizzes, dashboard analytics, and IOC case tracking.

## Live Demo

[Open Phishing Awareness Simulator](https://sachineo.github.io/phishing-awareness-simulator/)

## Safety Disclaimer

This project is for cybersecurity awareness and defensive training only. It does not send emails, collect credentials, create fake login pages, track victims, use tracking pixels, deliver payloads, or perform phishing. All samples are mock training data, and all analysis runs locally in the browser.

## Features

- Cyberpunk command-center UI with neon panels and glassmorphism cards.
- Safe mock phishing email examples with educational analysis.
- Advanced local phishing detector for sender, subject, body, URLs, fake headers, attachment lures, urgency, credential requests, shortened links, and suspicious domains.
- IOC extraction for senders, domains, URLs, keywords, and suspicious patterns.
- Local IOC case tracker using browser `localStorage`.
- Case status workflow: `New`, `Reviewing`, `Confirmed Phishing`, `False Positive`, `Training Example`.
- Case filtering by status, risk level, domain, and keyword.
- Case export as JSON or CSV.
- Interactive phishing-vs-safe quiz with score, explanations, progress, and final badge.
- Mock trainer dashboard with charts and analytics.
- Fully responsive navigation for desktop, tablet, and mobile.

## Tech Stack

- React
- Vite
- Tailwind CSS
- lucide-react
- Recharts
- Browser localStorage

## Screenshots

Add screenshots after running the app:

```md
![Home](./screenshots/home.png)
![Detector](./screenshots/detector.png)
![Case Tracker](./screenshots/case-tracker.png)
```

## Installation

```bash
npm install
npm run dev
```

Then open:

```text
http://127.0.0.1:5173
```

## Windows Double-Click Run

Double-click:

```text
Run Phishing Awareness Simulator.bat
```

This starts the app at:

```text
http://127.0.0.1:5174
```

## Build

```bash
npm run build
```

## Advanced Detector Output

The local analyzer returns:

```js
{
  score,
  level,
  verdict,
  flags,
  advice,
  indicators: {
    senders,
    domains,
    urls,
    keywords,
    suspiciousPatterns
  }
}
```

Risk mapping:

- `0-25`: Low
- `26-50`: Medium
- `51-75`: High
- `76-100`: Critical

## Future Improvements

- Add downloadable PDF awareness reports.
- Add more mock industry-specific scenarios.
- Add optional imported `.eml` text parsing for headers.
- Add unit tests for analyzer rules.
- Add a screenshot or GIF demo for portfolio use.

## Author

Developed by Sachin Thilak  
Portfolio: [sachinthilak.online](https://sachinthilak.online)
