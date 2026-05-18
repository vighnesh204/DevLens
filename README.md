# DevLens — AI Code Reviewer

> A world-class, production-ready AI code reviewer powered by **Gemini 2.0 Flash**.

![DevLens](https://img.shields.io/badge/AI-Gemini_2.0_Flash-violet?style=flat-square)
![React](https://img.shields.io/badge/React-19-blue?style=flat-square)
![Vite](https://img.shields.io/badge/Vite-8-orange?style=flat-square)

## ✨ Features

- **Deep Code Analysis** — Bug detection, security audits, performance profiling, style review
- **Streaming AI** — Responses stream in real-time for a live analysis feel
- **Monaco Editor** — Full IDE-grade editor with a custom DevLens dark theme
- **15 Languages** — JS, TS, Python, Go, Rust, Java, C++, and more
- **Score System** — 0–100 quality score with an animated ring visualization
- **Glassmorphic UI** — Linear-meets-Apple dark zinc aesthetic with Framer Motion

## 🚀 Getting Started

### 1. Clone & Install

```bash
cd d:/Projects/DevLens
npm install
```

### 2. Add your API Key

```bash
cp .env.example .env
```

Edit `.env`:
```
VITE_GEMINI_API_KEY=your_key_here
```

Get a free key at [aistudio.google.com/app/apikey](https://aistudio.google.com/app/apikey)

### 3. Run

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

## 📁 Project Structure

```
src/
├── animations/     # Framer Motion variants (centralized)
├── components/
│   ├── editor/     # Monaco + LanguageSelector
│   ├── feedback/   # FeedbackPanel, IssueCard, StreamingText
│   ├── loader/     # Cinematic AnalysisLoader
│   ├── navigation/ # Navbar, StatusBar
│   └── ui/         # Button, Badge, GlassCard, Separator
├── context/        # ReviewContext (useReducer global state)
├── hooks/          # useReview, useLenis
├── layouts/        # AppLayout
├── sections/       # HeroSection, EditorSection, ResultsSection
├── services/       # geminiService (streaming + JSON parser)
└── utils/          # cn, languages, promptBuilder
```

## 🛠 Tech Stack

| Layer | Technology |
|---|---|
| Framework | React 19 + Vite 8 |
| Styling | Tailwind CSS v3 |
| Motion | Framer Motion 12 |
| Editor | Monaco Editor |
| Scroll | Lenis |
| Icons | Lucide React |
| AI | Gemini 2.0 Flash |
