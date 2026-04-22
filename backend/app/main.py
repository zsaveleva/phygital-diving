from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.core.database import Base, engine
from app.routers import auth, dives, cyber, stats, training
import app.models  # noqa: F401 — ensure all models are registered

Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="Фиджитал-Дайвинг API",
    description="Backend для платформы фиджитал-дайвинга",
    version="1.0.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth.router)
app.include_router(dives.router)
app.include_router(cyber.router)
app.include_router(stats.router)
app.include_router(training.router)


@app.get("/health")
def health():
    return {"status": "ok", "service": "phygital-diving-api"}
