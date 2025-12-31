# ZenBudget - Premium Finance Tracker

A next-level personal finance application built with React, PHP, MySQL, and Tailwind CSS.
Designed for a premium user experience with modern aesthetics and smooth interactions.

## Tech Stack
- **Frontend**: React (Vite), Tailwind CSS, Lucide Icons, Recharts
- **Backend**: PHP (Vanilla)
- **Database**: MySQL

## Prerequisites
- Node.js & npm
- PHP installed and in PATH
- MySQL Server running

## Setup & Run

1.  **Database Setup**
    - Import `database.sql` into your MySQL server.
    - Check `api/db_connect.php` and update credentials if needed (default: root, no password).

2.  **Install Frontend Dependencies**
    ```bash
    npm install
    ```

3.  **Start Backend Server**
    Open a terminal in the project root:
    ```bash
    php -S localhost:8000
    ```

4.  **Start Frontend**
    Open another terminal:
    ```bash
    npm run dev
    ```

5.  **Enjoy**
    Visit the URL shown in the frontend terminal (usually `http://localhost:5173`).
