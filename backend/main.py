from fastapi import FastAPI
from cms import router as cms_router
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://127.0.0.1:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
# Include CMS routes
app.include_router(cms_router, prefix="/cms")

@app.get("/")
def read_root():
    return {"message": "Welcome to the UGAC Backend!"}
