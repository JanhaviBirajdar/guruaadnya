# Guru Aadnya Charitable Trust — MERN Application

Official web application for **Guru Aadnya Charitable Trust**, parent organisation of **DOG'G** (*Door Open for Goodwork, GuruAadnya*) and **HumBha** (*Hum Bhartiya*).

## Architecture (MERN Stack)

- **MongoDB + Mongoose** (`server/src/models/`): Schemas for `TrustProfile`, `Story`, `Volunteer`, `AnimalReport`, `AdoptionEnquiry`, `ContactMessage`, and `DonationPledge`.
- **Express + Node.js** (`server/src/`): REST API under `/api/*` (`health`, `trust`, `stories`, `volunteers`, `reports`, `adoptions`, `contact`, `donations`) with graceful local JSON fallback when a local `mongod` instance is not running.
- **React + Vite + React Router** (`client/src/`): Heritage editorial interface styled in warm archival parchment, deep forest green, and burnished brass typography.

## Getting Started

1. **Install dependencies** (from the repository root):
   ```bash
   npm run install:all
   ```
2. **Configure environment** (optional):
   Copy `.env.example` to `.env` (or `server/.env`) and set `MONGODB_URI` if using MongoDB Atlas or a custom host.
3. **Start MongoDB** (optional for local dev; Docker Compose included):
   ```bash
   docker compose up -d
   npm run seed
   ```
4. **Run development servers** (API on `http://localhost:5000`, React on `http://localhost:5173`):
   ```bash
   npm run dev
   ```
5. **Production build**:
   ```bash
   npm run build
   npm start
   ```
