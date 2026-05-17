# GAC Infinity Hub — Tracking Matrix Core

GAC Infinity Hub is a decoupled full-stack task management system built with **React**, **Vite**, **Material UI**, and **Laravel**. It supports enterprise task tracking, employee delegation, profile management, and avatar/media storage.

---

## Tech Stack

**Backend:** Laravel, PHP, MySQL, Laravel Herd  
**Frontend:** React, Vite, Material UI, Node.js, npm  
**Local Tools:** Laravel Herd (PHP/Nginx), DBngin (MySQL), TablePlus (DB GUI)

---

## Prerequisites

Install these tools before setup:

- Laravel Herd
- DBngin
- TablePlus
- Composer
- Node.js & npm
- Git

---

## Local Setup Instructions

### 1. Start MySQL Server (DBngin)

1. Open **DBngin** and click **+ New Server**.
2. Select **MySQL** (version 8.x or 5.7), set port to `3306`.
3. Name it (e.g. `gac-db`) and click **Start**.

### 2. Create Database (TablePlus)

1. Open **TablePlus** and connect to your DBngin MySQL server:
    - Host: `127.0.0.1`
    - User: `root`
    - Password: *(leave blank unless set)*
    - Port: `3306`
2. Click **Create a new database** and name it: `gac_infinity_db`.

### 3. Backend Setup

1. Ensure the backend folder is inside your Herd projects directory (e.g. `~/Herd/gac-task-manager/backend`).
2. Open a terminal and run:
    ```sh
    cd backend
    composer install
    cp .env.example .env
    php artisan key:generate
    ```

### 4. Configure Backend Environment

Edit `.env` in `backend/` and set:

```
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=gac_infinity_db
DB_USERNAME=root
DB_PASSWORD=
```

Ensure the database name matches what you created in TablePlus.

### 5. Run Migrations & Seeders

```sh
php artisan migrate --seed
```

### 6. Create Storage Link

```sh
php artisan storage:link
```
This allows uploaded files (e.g. avatars) to be accessible by the frontend at `public/storage`.

### 7. Frontend Setup

1. Open a new terminal:
    ```sh
    cd frontend
    npm install
    ```

### 8. Configure Frontend API URL

Edit `frontend/src/api.js` and set the API base URL to your Herd-served backend:

```js
const API_BASE_URL = "http://backend.test/api";
// or
const API_BASE_URL = "http://gac-task-manager.test/api";
```
Use the `.test` domain provided by Herd. **Do not use `php artisan serve` if using Herd.**

---

## Running the Project (Daily Workflow)

1. **Start DBngin** — ensure MySQL is running on port 3306.
2. **Start Laravel Herd** — Herd serves your backend at a `.test` domain.
3. **Start Frontend Dev Server:**
    ```sh
    cd frontend
    npm run dev
    ```
    Open the URL shown (usually `http://localhost:5173`).

---

## Common Commands

### Backend

- Install PHP dependencies: `composer install`
- Generate app key: `php artisan key:generate`
- Run migrations: `php artisan migrate`
- Run migrations & seeders: `php artisan migrate --seed`
- Reset DB & seed: `php artisan migrate:fresh --seed`
- Create storage link: `php artisan storage:link`
- Clear cache: `php artisan optimize:clear`

### Frontend

- Install dependencies: `npm install`
- Start dev server: `npm run dev`
- Build for production: `npm run build`
- Preview production build: `npm run preview`

---

## Project Structure

```
gac-task-manager/
├── backend/
│   ├── app/
│   ├── bootstrap/
│   ├── config/
│   ├── database/
│   ├── public/
│   ├── resources/
│   ├── routes/
│   ├── storage/
│   ├── tests/
│   ├── .env
│   ├── artisan
│   └── composer.json
└── frontend/
    ├── public/
    ├── src/
    ├── package.json
    ├── vite.config.js
    └── index.html
```

---

## Avatar & Media Storage

Uploaded avatars are stored in `storage/app/public` and made public via `php artisan storage:link` (symlink to `public/storage`). The frontend displays images using the path returned by the backend API.

---

## Troubleshooting

### Database Connection Error
- DBngin is running
- MySQL is on port 3306
- Database `gac_infinity_db` exists
- `.env` credentials are correct
- Username is `root`, password is blank (unless set)

### Frontend Cannot Connect to Backend
- Check API base URL in `frontend/src/api.js`
- Ensure Herd is running and backend is accessible at `.test` domain

### Uploaded Images Not Displaying
- Run `php artisan storage:link` in backend
- Confirm image path from backend API is correct

### Laravel Changes Not Reflecting
- Run `php artisan optimize:clear`

### Vite Dev Server Not Running
- In `frontend/`, run `npm run dev`
- Open the local URL shown (usually `http://localhost:5173`)

---

## Daily Checklist

- Start DBngin (MySQL)
- Start Laravel Herd
- Start frontend dev server (`cd frontend && npm run dev`)
- Open frontend URL from Vite
- Confirm frontend connects to backend API

---

## Application URLs

- Frontend: [http://localhost:5173](http://localhost:5173)
- Backend API: [http://backend.test/api](http://backend.test/api) or [http://gac-task-manager.test/api](http://gac-task-manager.test/api)

---

## Architecture Notes

**Backend (Laravel):**
- API routes
- Database operations
- Authentication
- User profile management
- Avatar uploads & file storage
- Business logic

**Frontend (React):**
- User interface
- Page rendering
- Form interactions
- API requests
- Task management views
- Profile update screens

The frontend communicates with the backend via API requests.

---

**Note:**
When using Laravel Herd, do **not** run `php artisan serve`. Herd automatically serves the backend. Only the frontend needs to be started manually with `npm run dev`.