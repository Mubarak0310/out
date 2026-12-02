# Stigler Diet Engine Local Setup

This project is a React Application bundled with Vite and powered by Express.js as the backend. Due to local setup complexities, SQLite was chosen as the easiest driver to run locally since it requires zero setup or external services.

## Prerequisites
- Node.js (v20+)
- npm

## Setup & Run Local environment

1. Open your terminal in the application's root directory:
```bash



cd Stigler-Diet-Engine
```

2. Install modules and the local driver. Note that SQLite driver commands are built into the setup for easy operations on Windows environments.
```bash
npm install
```

3. Configure your local Database schema with SQLite.
```bash
npm run db:push
```

4. Run the Dev server! The server is bound to port `5000` and `localhost` by default.
```bash
npm run dev
```

The server should output `serving on port 5000` once initialization is complete.
Wait a moment while Vite compiles the files, then access the app going to `http://localhost:5000` on your Browser!
