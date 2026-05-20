# UGAC

UG Academic Council website with:
- `frontend/` (Next.js)
- `backend/` (FastAPI)

## Default Login

- Username: `admin`
- Password: `admin123`


## Run with Docker (Recommended)

From project root:

```bash
docker compose up --build
```

Services:
- Frontend: `http://localhost:3000`
- Backend API: `http://127.0.0.1:8000`

## Run Locally (Without Docker)

### 1) Run backend

```bash
cd backend
pip install -r requirements.txt
uvicorn main:app --host 0.0.0.0 --port 8000 --reload
```

### 2) Run frontend

```bash
cd frontend
npm install
npm run dev
```

Frontend runs at:
- `http://localhost:3000`

## Frontend API Base URL

Create `frontend/.env.local`:

```env
NEXT_PUBLIC_API_BASE_URL=http://127.0.0.1:8000
```

Then restart frontend dev server.

## Login and Content Update Flow

1. Open `http://localhost:3000/login`
2. Login with the credentials above
3. Go to `/admin` to edit page content
4. Save changes; content updates on frontend pages

## Notes

- Current CMS page data is in-memory in backend (`backend/cms.py`), so content resets when backend restarts.
# UGAC
