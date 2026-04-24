# Smart Student Competency Analysis & Profile System

A highly professional, data-driven web application that evaluates student readiness for placements using academic, skill, and extracurricular data.

## 🌟 Features

- **Multi-step Competency Evaluation**: Collects comprehensive data on academics, technical skills, and extracurricular activities.
- **Smart Scoring Algorithm**: Applies a weighted scoring model to generate a normalized "out of 100" score, determines letter grades, and provides actionable suggestions.
- **Premium UI/UX**: Built with Next.js App Router, Tailwind CSS, and Framer Motion for a sleek, human-designed, dark-themed interface (glassmorphism effects).
- **Interactive Visualizations**: Includes dynamic Radar charts and Bar charts (via Recharts) and an animated SVG score ring.
- **Role-based Authentication**: Secure access using Firebase Authentication (Google & Email/Password).
- **Admin Dashboard**: Advanced filtering, searching, and analytics overview for administrators to track overall student performance.

## 🧱 Tech Stack

- **Frontend**: Next.js 15 (App Router), React 19, TypeScript
- **Styling**: Tailwind CSS v4, Lucide React (Icons), Custom ShadCN UI
- **Animations & Charts**: Framer Motion, Recharts
- **Backend/BaaS**: Firebase (Auth, Firestore)
- **Deployment**: Vercel

## 📁 Project Structure

```
smartscore/
├── src/
│   ├── app/                # Next.js App Router Pages
│   │   ├── admin/          # Admin Dashboard
│   │   ├── dashboard/      # Student Dashboard
│   │   ├── login/          # Auth Page
│   │   ├── profile/        # Multi-step Form
│   │   ├── globals.css     # Global Styles
│   │   └── layout.tsx      # Root Layout
│   ├── components/
│   │   ├── charts/         # Recharts & Custom SVGs
│   │   ├── layout/         # Sidebar, Topbar
│   │   └── ui/             # Reusable UI Components
│   ├── hooks/              # Custom Hooks (useAuth)
│   ├── lib/                # Config & Utils
│   │   ├── firebase.ts     # Firebase Config
│   │   ├── scoring.ts      # Scoring Algorithm
│   │   └── utils.ts        # CN Utility
│   └── types/              # TypeScript Interfaces
```

## 🚀 Setup & Execution

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Configure Firebase**
   - Ensure your Firebase config in `src/lib/firebase.ts` matches your actual Firebase project settings.
   - Enable "Google" and "Email/Password" sign-in methods in Firebase Auth.
   - Create a Firestore Database in test mode (or configure appropriate security rules).

3. **Run the Development Server**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) with your browser.

## ☁️ Deployment to Vercel

1. Push your repository to GitHub.
2. Go to [Vercel](https://vercel.com/) and create a new project.
3. Import your GitHub repository.
4. Add the following Environment Variables if required:
   ```
   NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
   NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_auth_domain
   NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
   NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_storage_bucket
   NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
   NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
   ```
5. Click **Deploy**. Vercel will automatically build and deploy your Next.js application.

## 🧠 Scoring Algorithm

The evaluation uses a weighted distribution:
- **40% Academics**: Combines CGPA (50%), 10th (25%), and 12th (25%) scores.
- **40% Skills**: Evaluates DSA (35%), Web Dev (30%), and Projects (35%).
- **20% Extracurriculars**: Considers Hackathons (30%), Leadership (25%), Certifications (25%), and Internships (20%).

Each metric is normalized before applying weights to output a final score out of 100, which is then mapped to a Grade (A+, A, B+, etc.) alongside automated strengths, weaknesses, and improvement suggestions.
