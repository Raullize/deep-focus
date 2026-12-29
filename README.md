<h1 align="center">DeepFocus</h1>

<p align="center">
<img src="public/logos/logo.svg" alt="DeepFocus logo" width="72" height="72" />
</p>

<p align="center">
<img src="https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB"/>
<img src="https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=nextdotjs&logoColor=white"/>
<img src="https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white"/>
<img src="https://img.shields.io/badge/Framer_Motion-0055FF?style=for-the-badge&logo=framer&logoColor=white"/>
</p>

## Description

DeepFocus is a Pomodoro timer for focused work sessions. It organizes time into focus blocks and breaks, keeps settings and daily activity on the device, and offers a quiet interface with Portuguese and English support.

## Features

- **Pomodoro cycles** with configurable focus, short break, long break, and cycles per round.
- **Manual mode switching** between focus, short break, and long break.
- **Daily activity panel** with completed sessions, focused minutes, and a seven-day chart stored locally.
- **Focus intention** saved per session and shown on the timer.
- **Focus mode** that hides everything except the timer and the current task.
- **Fullscreen mode** and keyboard shortcuts for the main actions.
- **Notifications** with twelve selectable sounds, Web Audio API playback, and an HTML audio fallback.
- **Internationalization** with Portuguese (`pt`) and English (`en`).
- **Responsive layout** for desktop and mobile, with accessible dialogs and reduced-motion support.

## Technologies

- Next.js 13 (App Router)
- React 18
- Tailwind CSS 3
- Framer Motion
- Lucide React
- Custom i18n implementation

## Getting Started

### Prerequisites

- Node.js 18+
- npm

### Installation

```bash
git clone https://github.com/Raullize/deep-focus.git
cd deep-focus
npm install
```

### Running locally

```bash
npm run dev
```

The application will be available at `http://localhost:3000`.

### Build and production

```bash
npm run build
npm run start
```

### Linting

```bash
npm run lint
```

## Keyboard shortcuts

| Key | Action |
|---|---|
| `Space` | Start or pause the timer |
| `R` | Reset the current cycle |
| `N` | Skip to the next cycle |
| `S` | Open settings |
| `F` | Enter or exit fullscreen |
| `M` | Enter or exit focus mode |
| `H` | Open the tutorial |
| `Esc` | Close dialogs, settings, onboarding or focus mode |

Shortcuts are ignored while typing in an input and can be hidden in settings.

## Project Structure

```text
src/
  app/            # App Router layout, page, global styles and icon
  components/     # Page-level components
  components/ui/  # Timer, controls, panels, dialogs and loading screen
  hooks/          # Timer, focus statistics and language state
  i18n/           # pt and en translations
  lib/            # Timer constants and helpers
public/
  logos/          # Flat DeepFocus mark
  notifications/  # Notification sounds
.agents/          # Rules and skills for AI assistants
AGENTS.md         # Entry point for AI assistants
```

## Configuration

DeepFocus is a client-side application and has no backend. Data stays in the browser:

- `pomodoroSettings`: focus, short break, long break, cycles per round, sound and behavior preferences.
- `deepfocus:intention`: current focus intention.
- `deepfocus:activity`: completed sessions and focused minutes per day (last 30 days kept).
- `hasSeenOnboarding`: whether the first-run tutorial was dismissed.
- `mobileWarningSeen`: timestamp of the last mobile notice dismissal.
- `language`: selected interface language (`pt` or `en`).

Default timing and limits live in `src/lib/timer.js`. Settings can be changed in the in-app settings panel; restoring defaults does not clear session history.

## Author

- **Raul Lize**
- Email: [raullizeteixeira@gmail.com](mailto:raullizeteixeira@gmail.com)
- LinkedIn: [linkedin.com/in/raullizeteixeira](https://www.linkedin.com/in/raullizeteixeira/)
- GitHub: [github.com/Raullize](https://github.com/Raullize)
- Portfolio: [raul-lize-portfolio.vercel.app](https://raul-lize-portfolio.vercel.app)
