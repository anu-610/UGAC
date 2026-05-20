import os
import secrets
from fastapi import APIRouter, Header, HTTPException
from pydantic import BaseModel
from typing import List

router = APIRouter()

# In-memory storage for simplicity
pages = [
    {"id": 1, "title": "History", "content": "This is the history page content."},
    {"id": 2, "title": "Curriculum", "content": "This is the curriculum page content."},
    {"id": 3, "title": "Team", "content": "This is the team page content."},
    {"id": 4, "title": "Opportunities", "content": "This is the opportunities page content."},
    {"id": 5, "title": "Flowcharts", "content": "This is the flowcharts page content."}
]
active_tokens: set[str] = set()

ADMIN_USERNAME = os.getenv("UGAC_ADMIN_USERNAME", "admin")
ADMIN_PASSWORD = os.getenv("UGAC_ADMIN_PASSWORD", "admin123")

class Page(BaseModel):
    id: int
    title: str
    content: str

class LoginRequest(BaseModel):
    username: str
    password: str

class LoginResponse(BaseModel):
    token: str

def require_auth(authorization: str | None):
    if not authorization or not authorization.startswith("Bearer "):
        raise HTTPException(status_code=401, detail="Missing or invalid authorization header.")
    token = authorization.replace("Bearer ", "", 1).strip()
    if token not in active_tokens:
        raise HTTPException(status_code=401, detail="Invalid or expired token.")

@router.post("/auth/login", response_model=LoginResponse)
def login(payload: LoginRequest):
    if payload.username != ADMIN_USERNAME or payload.password != ADMIN_PASSWORD:
        raise HTTPException(status_code=401, detail="Invalid credentials.")
    token = secrets.token_urlsafe(32)
    active_tokens.add(token)
    return {"token": token}

@router.get("/pages", response_model=List[Page])
def get_pages():
    return pages

@router.post("/pages", response_model=Page)
def create_page(page: Page, authorization: str | None = Header(default=None)):
    require_auth(authorization)
    if any(p.id == page.id for p in pages):
        raise HTTPException(status_code=400, detail="Page with this ID already exists.")
    pages.append(page)
    return page

@router.put("/pages/{page_id}", response_model=Page)
def update_page(page_id: int, updated_page: Page, authorization: str | None = Header(default=None)):
    require_auth(authorization)
    for i, page in enumerate(pages):
        if page.id == page_id:
            pages[i] = updated_page
            return updated_page
    raise HTTPException(status_code=404, detail="Page not found.")

@router.delete("/pages/{page_id}")
def delete_page(page_id: int, authorization: str | None = Header(default=None)):
    require_auth(authorization)
    global pages
    pages = [page for page in pages if page.id != page_id]
    return {"message": "Page deleted successfully."}
