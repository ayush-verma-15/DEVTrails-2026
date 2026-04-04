FROM python:3.9-slim

WORKDIR /app

# Install system dependencies
RUN apt-get update && apt-get install -y \
    build-essential \
    && rm -rf /var/lib/apt/lists/*

# Copy requirements if they exist (or just install known list)
# I'll create a requirements.txt if it doesn't exist
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

# Copy backend code
COPY . .

# Copy ML models from parent directory (requires context from root)
# Actually, it's better to mount or copy them during build from root context.
# But if building inside /backend, we need to handle models differently.

EXPOSE 8000

CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]
