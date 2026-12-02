# 🛡️ LadyPath - Women's Safety & Travel Companion

LadyPath is a secure, private travel companion app designed for women's safety. It features an AI-powered safety assistant (LadyBot) and a local SQLite database vault for encrypted-style message storage.

---

## 🚀 Quick Start (Windows)

The easiest way to get everything running is using the provided setup script:

1.  Open your terminal or command prompt in the project folder.
2.  Run the setup script:
    ```bash
    .\setup_and_run.bat
    ```
    *This will install all dependencies, initialize the database, and start both the Backend and Frontend.*

---

## 🛠️ Manual Setup & Run

If you prefer to run the components manually, follow these steps:

### 1. Prerequisites
*   [Node.js](https://nodejs.org/) (Version 16.x or higher recommended)
*   npm (installed with Node.js)

### 2. Install Dependencies
```bash
npm install
```

### 3. Start the Backend (API & Database)
The backend manages the SQLite database on port **5000**.
```bash
node server.js
```
*Expected Output: `Backend running on 5000`*

### 4. Start the Frontend (React UI)
The frontend runs the user interface on port **3000**.
```bash
npm start
```
*The app will automatically open at [http://localhost:3000](http://localhost:3000)*

---

## 🏗️ Architecture

*   **Frontend**: React (with Tailwind CSS for styling & Lucide icons).
*   **Backend**: Node.js & Express.
*   **Database**: SQLite3 (Local storage in `ladypath.db`).
*   **AI Integration**: Groq Cloud API (Llama 3.3 model).

---

## 📦 API Endpoints

The backend provides the following local endpoints:

| Method | Endpoint         | Description                        |
| :----- | :--------------- | :--------------------------------- |
| `GET`  | `/api/messages`  | Retrieves all stored messages      |
| `POST` | `/api/messages`  | Saves a new message to the vault   |
| `POST` | `/api/journals`  | Saves a private journal entry      |

---

## ✨ Features

*   **LadyBot AI**: A specialized AI assistant for travel safety tips and local advice.
*   **SQL Vault**: Secure storage for your messages using a local SQLite database.
*   **Live Connectivity**: Real-time status indicator showing when the database is connected.
*   **Modern UI**: Sleek, mobile-first design with a mint and lavender color palette.

---

## ⚠️ Troubleshooting

*   **Port 5000/3000 is in use**: Ensure no other server is running on these ports.
*   **Node Modules Error**: If you see missing module errors, run `npm install` again.
*   **Database Locked**: If the database throws a busy error, restart the `server.js` process.

---

*Stay Safe & Travel Boldly.* 💜
