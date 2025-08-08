# JEE CBT Practice Platform

A mobile-first, responsive web application for JEE preparation with CBT-style tests, PDF upload, and progress tracking.

## Features
- **Multi-level Categorization**: Organize tests by Subject, Sheet Type, Chapter, and Sheet Name.
- **PDF Upload & Auto-Test Creation**: Upload DPPs, No-Mercy, or Manthan sheets in PDF format and convert them into CBT-style tests.
- **CBT Test Interface**: Mimics JEE Main with question palette, timer, and navigation.
- **Dashboard**: Track progress with subject-wise and chapter-wise analytics, plus motivational Hinglish messages.
- **User Authentication**: Email/password login with progress saving.
- **Performance Review**: Detailed analysis with score, time, accuracy, and weak topics.

## Tech Stack
- React + Vite + TypeScript
- Tailwind CSS for styling
- Supabase for authentication and database
- pdf.js for PDF parsing
- Zustand for state management
- Framer Motion for animations
- Chart.js for progress visualization

## Setup
1. Clone the repository.
2. Install dependencies: `npm install`
3. Create a `.env` file with Supabase credentials:
   ```
   VITE_SUPABASE_URL=your_supabase_url
   VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```
4. Run the development server: `npm run dev`

## Deployment
The project is configured for Netlify deployment via `netlify.toml`.

## Database
Supabase migrations are included in `supabase/migrations/`. Run the SQL files to set up the database schema.

## Contributing
Contributions are welcome! Please submit a pull request or open an issue for suggestions.