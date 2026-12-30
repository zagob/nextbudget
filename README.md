# nextbudget

Personal finance app to track income and expenses across several bank accounts, month by month. The interface is in Brazilian Portuguese.

## Features

- Sign in with Google
- Bank accounts with a balance that follows each transaction
- Transfers between accounts
- Income and expense categories with custom colors and icons
- Dashboard with the month's income, expenses and balance, plus all-time totals
- Transactions grouped by day, or as pie and bar charts
- Export a month to `.xlsx`, and import transactions from `.xls` or `.xlsx`

## Built with

- **App:** Next.js 15 (App Router, Server Actions), React 19, TypeScript
- **UI:** Tailwind CSS 4, Radix UI, Recharts
- **Data and forms:** TanStack Query, Zustand, React Hook Form, Zod
- **Back end:** NextAuth, Prisma, PostgreSQL
- **Tests:** Vitest, Testing Library

## Running locally

You need Node.js, Docker and a [Google OAuth client](https://console.cloud.google.com/apis/credentials) with the redirect URI `http://localhost:3000/api/auth/callback/google`.

1. Clone the project and install the dependencies:

   ```bash
   git clone https://github.com/zagob/nextbudget.git
   cd nextbudget
   npm install
   ```

2. Create a `.env` file:

   ```env
   DATABASE_URL="postgresql://admin:admin@localhost:5432/nextbudget"
   NEXTAUTH_URL="http://localhost:3000"
   NEXTAUTH_SECRET="any-long-random-string"
   NEXT_GOOGLE_CLIENT_ID=""
   NEXT_GOOGLE_CLIENT_SECRET=""
   ```

3. Start the database, create the tables and run the app:

   ```bash
   docker compose up -d
   npx prisma@6 migrate deploy
   npx prisma@6 generate
   npm run dev
   ```

Open http://localhost:3000.

## Import format

The first sheet of the file needs these columns:

| Column | Value |
| --- | --- |
| `date` | Text in `dd/MM/yyyy` format |
| `type` | `INCOME` or `EXPENSE` |
| `amount` | Integer, in cents |
| `description` | Free text |
| `category` | Name of an existing category |
| `bank` | Bank code of an existing account, such as `NUBANK` or `ITAU` |

A file exported by the app already follows this format.

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the development server |
| `npm run build` | Builds for production |
| `npm test` | Runs the tests |
| `npm run coverage` | Runs the tests with a coverage report |
