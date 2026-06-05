from pydantic_settings import BaseSettings
from typing import List
import os

class Settings(BaseSettings):
    PROJECT_NAME: str = "E-Bonding Portal"
    DATABASE_URL: str = "postgresql://postgres:postgres@localhost:5432/ebonding"
    SECRET_KEY: str = "7df19d08e5e8e895782782b61ff68f121d5c2e1713d33ea21cb8b77a06a6c4df"
    ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 11520

    # CORS configurations
    BACKEND_CORS_ORIGINS: List[str] = ["*"]

    class Config:
        env_file = ".env"
        case_sensitive = True

settings = Settings()
