from sqlalchemy import create_engine
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker
import os
from dotenv import load_dotenv

load_dotenv()

DATABASE_URL = os.getenv("DATABASE_URL", "postgresql://postgres:postgres@localhost:5432/ebonding")

engine = create_engine(
    DATABASE_URL,
    pool_pre_ping=True,  # checks connection health before executing queries
)
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

Base = declarative_base()

# Dependency to get db session helper
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
