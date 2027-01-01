# App3

App3 is a Linux-friendly starter with a React and TypeScript frontend, a
TypeScript/Express API, and a local PostgreSQL database. It does not use Docker.

## Requirements

- Node.js 20.19+ and npm
- PostgreSQL installed and running on the Linux machine

On Debian or Ubuntu, install and start PostgreSQL with:

```sh
sudo apt update
sudo apt install postgresql postgresql-contrib
sudo systemctl enable --now postgresql
```

Create a local database role and database:

```sh
sudo -u postgres psql
```

Then in the PostgreSQL prompt:

```sql
CREATE ROLE app3 WITH LOGIN PASSWORD 'change-me';
CREATE DATABASE app3 OWNER app3;
\q
```

## Run locally

From the App3 directory:

```sh
npm install
cp .env.example .env
npm run dev
```

Change `DATABASE_URL` in `.env` if you chose a different PostgreSQL password.
Open the Vite URL shown in the terminal (usually `http://localhost:5173`).
The frontend checks `GET /api/health`; the API reports whether it can connect to
PostgreSQL. During development, Vite proxies `/api` requests to the API on port
3002, or to the port specified by `API_PORT`.

## Build

Run `npm run build` to type-check and build the frontend and API. Run
`npm run start:api` to start the compiled API.
