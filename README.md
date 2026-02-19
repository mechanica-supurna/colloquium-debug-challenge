# HangAuth - Setup Instructions

Follow these steps to run the gamified authentication system.

## Prerequisites
- Node.js installed
- MongoDB running locally (default: `mongodb://localhost:27017/hangauth`)

## Backend Setup
1. Open a terminal in the `backend` directory.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run the demo seeding script to create a user:
   ```bash
   node seed.js
   ```
4. Start the server:
   ```bash
   npm start
   ```
   *The server will run on http://localhost:5000*

## Frontend Setup
1. Open a new terminal in the `frontend` directory.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
   *The app will run on http://localhost:5173 (or as shown in terminal)*

## Demo Credentials
- **Username:** `warrior`
- **Hint Answers (in order):**
  1. Brendan
  2. green
  3. MERN
  4. Framer
  5. Express
  6. HangAuth

## Features to Explore
- **Gamified Login:** Watch the Hangman appear as you answer correctly.
- **Error Feedback:** Try a wrong answer to see the "shaking" red box and the gallows message.
- **Forgot Password:** Click anywhere on the Hangman side to trigger the modal.
- **Protected Routes:** Successfully log in to access the Dashboard.
