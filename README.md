# Dogga Pavan Sekhar — AI Engineer Portfolio

A premium, production-ready personal portfolio website built with Next.js 16, Tailwind CSS, and Framer Motion.

## ✨ Features

- 🌑 Dark theme with glassmorphism and animated mesh backgrounds
- ⚡ Typing animation hero with parallax effects
- 📊 Animated skill bars with scroll-reveal
- 💼 Expandable experience timeline
- 🚀 Project gallery with search, filter, and detail modals
- 🏆 Achievements & certifications sections
- 📄 Resume download section with ATS badge
- ✉️ Contact form with toast notifications
- ⌨️ Command palette (Ctrl+K)
- 📈 Reading progress bar
- 🖱️ Cursor glow effect
- 📱 Fully responsive & mobile-optimized
- 🤖 Portfolio assistant with Groq AI and no-key local profile answers
- ♿ Accessible (keyboard nav, ARIA, reduced motion)
- 🔍 SEO-optimized with OpenGraph & Twitter Cards

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
npm start
```

### Portfolio assistant

The assistant works without an API key using portfolio content and public GitHub profile/repository data. GitHub data is cached for six months before it is refreshed. LinkedIn is not synced automatically; manually curated details are maintained in `src/data/portfolio.ts`. Keep the employment status and dated past roles there accurate as they change.

To enable conversational answers locally, add a newly generated Groq API key to `.env.local` as `GROQ_API_KEY`. The key is only used by the server-side API route; never expose it with a `NEXT_PUBLIC_` variable or commit `.env.local`.

### Contact form

The contact form sends messages through Resend. Add `RESEND_API_KEY`, `RESEND_FROM_EMAIL`, and `CONTACT_EMAIL` to `.env.local` for local use. Verify the sender domain with Resend and use an allowed sender address for `RESEND_FROM_EMAIL`. These values are server-only; never expose them with `NEXT_PUBLIC_` variables or commit real credentials.

## 📁 Project Structure

```
src/
├── app/               # Next.js App Router
│   ├── layout.tsx     # Root layout with metadata
│   ├── page.tsx       # Main page
│   └── globals.css    # Global styles + design tokens
├── components/
│   ├── layout/        # Navbar, Footer
│   ├── sections/      # Page sections
│   └── ui/            # Reusable UI components
└── data/
    └── portfolio.ts   # Single source of truth for all content
```

## 🛠️ Customization

All content is in `src/data/portfolio.ts`. Update the following exports:
- `personalInfo` — name, bio, links
- `skills` — skill categories and levels
- `experience` — work history
- `projects` — project details
- `education` — educational background
- `achievements` — awards and milestones
- `certifications` — credentials

## 📦 Deployment (Vercel)

1. Push the project to GitHub. Commit `.env.example` as the variable-name reference, but never commit `.env.local` or a real API key.
2. Import the repo in [Vercel](https://vercel.com).
3. In the Vercel project, open **Settings → Environment Variables** and add `GROQ_API_KEY` with your Groq key. Select the environments where you want the assistant enabled (for example, Production).
4. Optionally add `GROQ_MODEL` with the desired model; otherwise the app uses `openai/gpt-oss-120b`.
5. To enable the contact form, add `RESEND_API_KEY`, `RESEND_FROM_EMAIL`, and `CONTACT_EMAIL`. Verify the sender domain with Resend before using its address as `RESEND_FROM_EMAIL`.
6. Redeploy so the environment variables are available to the server-side API routes.

The Groq and Resend keys must be configured in the hosting provider; pushing `.env.example` does not provide credentials. If `GROQ_API_KEY` is not set, the assistant continues to answer using local portfolio data. If the Resend settings are missing, the contact form reports that it is unavailable instead of claiming the message was sent.

## 🧰 Tech Stack

- **Framework:** Next.js 15 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Animations:** Framer Motion
- **Icons:** Lucide React
- **Notifications:** Sonner
- **Type Animation:** react-type-animation
- **Intersection Observer:** react-intersection-observer
- **Counter:** react-countup
