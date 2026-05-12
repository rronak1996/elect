# CivicLens AI — Election Intelligence Platform

CivicLens AI is a modern, AI-powered election intelligence platform that transforms complex political data into simple, visual, and trustworthy public insights.

## Features

- **Live Dashboard**: Real-time election results, turnout tracking, and seat projections.
- **Constituency Intelligence**: Detailed analytics, demographics, and historical trends for all constituencies.
- **Candidate Profiles**: Transparent tracking of candidates, including criminal records, assets, and AI-powered sentiment analysis.
- **Manifesto Analyzer**: Compare party promises, analyze feasibility, and track categorization.
- **Speech Analyzer**: AI-driven analysis of political speeches for tone, propaganda, and emotional manipulation.
- **Fact Checker**: Misinformation detection and claim verification.
- **Coalition Lab**: Simulate party alliances and predict seat outcomes dynamically.
- **AI Voter Assistant**: Ask natural-language questions to Google Gemini regarding election data.

## Tech Stack

- **Frontend**: Next.js 15 (App Router), React 19, TypeScript
- **Styling**: Tailwind CSS v4, Framer Motion, shadcn/ui inspired
- **Charts**: Recharts
- **AI Integration**: Google Gemini (`@google/generative-ai`)
- **Icons**: Lucide React
- **State Management**: Zustand
- **Deployment**: Vercel ready

## Prerequisites

- Node.js 18.x or later
- npm or yarn

## Installation

1. **Clone the repository** (if using Git):
   ```bash
   git clone <repository-url>
   cd civiclens-ai
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Set up Environment Variables**:
   Create a `.env.local` file in the root directory and add the following:
   ```env
   # Required for AI Features (AI Assistant, Speech Analyzer, etc.)
   GEMINI_API_KEY=your_gemini_api_key_here
   ```

4. **Run the Development Server**:
   ```bash
   npm run dev
   ```

5. **Open the browser**:
   Visit [http://localhost:3000](http://localhost:3000)

## Project Structure

```
src/
├── app/                  # Next.js App Router (Pages & API Routes)
├── components/           # Reusable UI Components
│   ├── cards/            # Stat cards, Glass cards
│   ├── charts/           # Animated Recharts components
│   └── layout/           # Navbar, Footer
├── data/                 # Mock Data (Elections, Parties, Constituencies)
├── hooks/                # Custom React Hooks (useAnimatedCounter, etc.)
├── lib/                  # Utilities and Constants
├── store/                # Zustand global state
└── types/                # TypeScript Interfaces
```

## AI Integration

This platform uses the **Google Gemini API** (`gemini-2.0-flash` model) to power its intelligence features. The API routes located in `src/app/api/ai/` handle the secure communication with Gemini.

## Deployment

This project is optimized for deployment on [Vercel](https://vercel.com). Simply push your code to GitHub and import the project into your Vercel dashboard.

```bash
npm run build
npm start
```

## Development Guidelines

- **Types**: Always use TypeScript interfaces defined in `src/types/election.ts`.
- **Styling**: Utilize the global CSS variables and custom utility classes (e.g., `.glass-card`, `.gradient-text`) defined in `globals.css`.
- **Components**: Prefer using the pre-built, animated components in `src/components/` over creating new ones when possible to maintain design consistency.
