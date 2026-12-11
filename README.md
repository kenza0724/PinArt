# PinArt

> An artwork discovery and collection platform built as a full-stack learning project.

## Current Milestone

**v0.8 - Artwork pinning**

PinArt is inspired by Pinterest and focuses on discovering artwork, viewing artwork details, uploading original work, and organizing pieces into personal galleries.

The project currently has a React frontend connected to a Django REST API backed by a local PostgreSQL database. TanStack Query manages artwork, gallery, authentication, and pin server state, including caching, loading states, error states, and query invalidation after mutations.

## Features

### Frontend

- Responsive Home, Explore, Galleries, and Upload pages
- Artwork feed loaded from the Django API
- Artwork detail pages loaded from the Django API
- User registration, login, logout, and protected actions
- Gallery list loaded from the Django API
- Create, edit, and delete gallery functionality
- Save artwork to a personal gallery
- View pinned artwork inside a gallery
- Remove artwork from a gallery
- Loading, error, and empty states
- Gallery detail pages
- Artwork uploads with image preview and client-side validation
- Responsive navigation, dialogs, and dropdown menus
- TanStack Query for artwork and gallery server-state management
- Query invalidation after gallery, artwork, and pin mutations

### Backend API

- Custom User model
- Artwork, Gallery, and Pin database models
- Django Admin management interface
- Artwork listing, detail, and multipart upload endpoints
- Gallery CRUD endpoints
- Session authentication with CSRF protection
- Gallery ownership and pin permissions
- Pin creation, deletion, and gallery pin listing endpoints
- Cloudinary image storage
- PostgreSQL database configuration
- Automated API tests for artwork and gallery endpoints


## Tech Stack

### Frontend

- React
- TypeScript
- Vite
- Tailwind CSS
- shadcn/ui
- Radix UI
- React Router
- ESLint
- TanStack Query

### Backend

- Python
- Django
- Django REST Framework
- PostgreSQL
- Psycopg
- python-dotenv
- Django ORM
- Cloudinary
- Pillow

## Getting Started

### Frontend

```bash
cd frontend
npm install
npm run dev
```

### Backend

Create your local environment file from the safe template:

```powershell
cd backend
Copy-Item .env.example .env
```

Open `.env` and replace the PostgreSQL placeholders with your local database values. Add your Cloudinary cloud name, API key, and API secret. Adjust `POSTGRES_BIN_PATH` if PostgreSQL is installed in a different location.

Then install dependencies and run the backend:

```powershell
..\.venv\Scripts\Activate.ps1
python -m pip install -r requirements.txt
python manage.py migrate
python manage.py runserver
```

## Testing

### Frontend

```powershell
cd frontend
npm run lint
npx tsc --noEmit -p tsconfig.app.json
```

From `backend`:

```powershell
python manage.py test
python manage.py check
```

## Roadmap

- v0.1: Static React frontend prototype
- v0.2: Django REST API
- v0.3: PostgreSQL configuration
- v0.4: Connect React to the backend API
- v0.5: TanStack Query 
- v0.6: Authentication and authorization
- v0.7: Real artwork uploads
- v0.8: Artwork pinning
- v0.9: Paginated artwork feed, lazy image loading, and improved feed states
