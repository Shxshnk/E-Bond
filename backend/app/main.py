from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.utils.config import settings
from app.database.session import engine, Base
from app.models import User, Ticket  # Import to register models in Base metadata
from app.api import auth, tickets, dashboard

# Auto-create database tables if they do not exist
try:
    Base.metadata.create_all(bind=engine)
    print("Database tables created or verified successfully.")
except Exception as e:
    print(f"Error during database initialization: {e}")

app = FastAPI(
    title=settings.PROJECT_NAME,
    openapi_url="/api/openapi.json",
    docs_url="/api/docs",
    redoc_url="/api/redoc",
)

# CORS Configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.BACKEND_CORS_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Health Check Route
@app.get("/api/health")
def health_check():
    return {"status": "online"}

# Routes Registration
app.include_router(auth.router, prefix="/api/auth", tags=["Authentication"])
app.include_router(dashboard.router, prefix="/api/dashboard", tags=["Dashboard"])
app.include_router(tickets.router, prefix="/api/tickets", tags=["Tickets"])
