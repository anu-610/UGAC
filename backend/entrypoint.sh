#!/bin/bash

# Exit immediately if a command exits with a non-zero status
set -e

# Wait for the PostgreSQL database to be ready
until pg_isready -h db -p 5432 -U ugac_user; do
  echo "Waiting for PostgreSQL..."
  sleep 2
done

# Run Alembic migrations
alembic upgrade head

# Start the FastAPI server
exec uvicorn main:app --host 0.0.0.0 --port 8000