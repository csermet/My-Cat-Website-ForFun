from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from pathlib import Path

app = FastAPI(
    title="Nico Cat Gallery API",
    description="Cat photo gallery backend",
    version="1.0.0"
)

# Static files
STATIC_DIR = Path(__file__).parent / "static"
STATIC_DIR.mkdir(exist_ok=True)
app.mount("/static", StaticFiles(directory=STATIC_DIR), name="static")

# CORS configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
async def root():
    return {
        "message": "Nico Cat Gallery API",
        "version": "1.0.0",
        "status": "healthy"
    }

@app.get("/health")
async def health_check():
    return {
        "status": "healthy",
        "service": "nico-backend"
    }

@app.get("/api/cats")
async def get_cat_photos():
    """Get list of all cat photos"""
    cats_dir = STATIC_DIR / "cats"
    if not cats_dir.exists():
        return []

    supported_extensions = {".jpg", ".jpeg", ".png", ".gif", ".webp"}
    cat_photos = []

    for file_path in sorted(cats_dir.iterdir()):
        if file_path.suffix.lower() in supported_extensions:
            cat_photos.append({
                "id": file_path.stem,
                "filename": file_path.name,
                "url": f"/static/cats/{file_path.name}",
                "title": file_path.stem.replace("_", " ").replace("-", " ").title()
            })

    return cat_photos

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
