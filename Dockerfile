FROM python:3.11-slim

ENV PYTHONDONTWRITEBYTECODE=1 \
    PYTHONUNBUFFERED=1 \
    PORT=8080

WORKDIR /app

RUN groupadd --system appgroup && useradd --system --gid appgroup appuser

COPY pyproject.toml ./
RUN pip install --no-cache-dir \
    "fastapi>=0.115.0" \
    "uvicorn[standard]>=0.30.0" \
    "pydantic>=2.7.0" \
    "google-adk>=1.0.0" \
    "google-genai>=1.0.0"

COPY backend ./backend
COPY data ./data
COPY eval ./eval
COPY frontend ./frontend

RUN chown -R appuser:appgroup /app
USER appuser

EXPOSE 8080
CMD ["sh", "-c", "uvicorn backend.main:app --host 0.0.0.0 --port ${PORT:-8080}"]
