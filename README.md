# FuturePath 2035

## Project Overview

FuturePath 2035 is a digital solution that helps students and professionals explore and plan their future in the year 2035. The platform allows users to discover emerging career paths, understand the skills required for those careers, analyze the gap between their current abilities and future requirements, simulate how different life decisions affect outcomes, and build a personalized roadmap toward their goals.

## Key Features

- **Landing Page** — Futuristic animated hero section with particle effects and call-to-action
- **Profile Builder** — User profile form with interests, skills, education level, and work style preferences (saved to localStorage)
- **Future Career Explorer** — Browse 10 future career roles with detailed cards showing required skills, salary predictions, tech stacks, and education paths
- **Skill Gap Analyzer** — Radar charts and progress indicators comparing user skills against career requirements, with estimated learning times
- **Decision Simulator** — Interactive 4-step questionnaire that generates personalized 2035 future scenarios based on user choices
- **Timeline Planner** — Visual roadmap from 2025 to 2035 with animated milestones
- **Goal Planner** — Create, track, and manage long-term goals with milestones and progress tracking
- **Dashboard** — Centralized overview with pie charts (career probability), radar charts (skill analysis), progress bars, and goal tracking

## Tech Stack

- **React** (v19) — UI framework
- **Vite** — Build tool and dev server
- **React Router DOM** — Client-side routing with animated page transitions
- **Framer Motion** — Animations and page transitions
- **Recharts** — Data visualizations (radar charts, pie charts)
- **LocalStorage** — Client-side data persistence (no backend required)
- **CSS** — Custom futuristic dark theme with neon accents

## Steps to Run the Project

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd futurepath2035
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   Navigate to `http://localhost:5173/`

5. **Login with default credentials**
   - **Email:** `admin@futurepath.com`
   - **Password:** `futurepath2035`

6. **Build for production** (optional)
   ```bash
   npm run build
   ```
