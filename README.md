# OpsFlow

A full-stack operations platform for service businesses, built during the CareOps 2026 hackathon.

OpsFlow brings leads, bookings, forms, inventory, conversations and operational dashboard data into one application.

## Core features

- Lead and inquiry management
- Service booking workflows
- Form and submission tracking
- Inventory thresholds and low-stock automation
- Unified customer conversations
- AI-assisted reply drafting with Google Gemini when configured
- Dashboard analytics backed by PostgreSQL data
- Email/SMS integrations through configured providers

## Technology

**Frontend:** Next.js 16, React 19, TypeScript, Tailwind CSS, Zustand  
**Backend:** Node.js, Express, Socket.IO  
**Database:** PostgreSQL with Prisma ORM  
**AI:** Google Gemini  
**Communication:** SMTP/Nodemailer and Twilio when configured

## Project structure

```text
opsflow-platform/
├── backend/    Express API, Prisma schema and automation services
├── frontend/   Next.js application
└── docs/       Project documentation
```

## Local setup

### Backend

```bash
cd backend
npm install
cp .env.example .env
npx prisma generate
npx prisma db push
npm run dev
```

Configure `DATABASE_URL` and `JWT_SECRET` before starting the API. Optional integrations use `GEMINI_API_KEY`, SMTP variables and Twilio variables documented in `backend/.env.example`.

### Frontend

Set `NEXT_PUBLIC_API_URL` to the backend URL, then:

```bash
cd frontend
npm install
npm run dev
```

The default local frontend runs on port 3000 and the backend defaults to port 5000.

## Reliability notes

Communication records only report successful delivery when the configured provider confirms the send. Without a configured SMS provider, SMS delivery fails explicitly instead of being reported as simulated success.

Public booking validates that the selected service belongs to the business in the booking URL. Authenticated conversation and AI-draft operations are scoped to the signed-in business.

## CI

GitHub Actions validates the Prisma schema, syntax-checks backend JavaScript, runs frontend linting, and performs a production Next.js build.

## Scope

OpsFlow is a hackathon/portfolio application. External integrations require valid credentials and production deployment requires normal operational hardening such as managed secrets, monitoring, rate limiting, provider webhook verification and database migration practices.

## Author

Spandan Gowda B C
