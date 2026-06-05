# E-Bonding Portal

## Backend Setup

1. Install PostgreSQL
2. Create database:

CREATE DATABASE ebonding;

3. Configure .env

4. Run migrations:

alembic upgrade head

5. Start backend:

uvicorn app.main:app --reload

## Frontend Setup

npm install
npm run dev
