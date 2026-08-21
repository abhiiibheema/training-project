# Use an image that has both Python and Node.js pre-installed
FROM nikolaik/python-nodejs:python3.10-nodejs20-slim

WORKDIR /app

# Install poetry
RUN pip install poetry
RUN poetry config virtualenvs.create false

# Copy backend dependency files and install
COPY backend/pyproject.toml backend/poetry.lock* ./backend/
WORKDIR /app/backend
RUN poetry install --no-root --no-interaction --no-ansi

# Copy frontend dependency files and install
WORKDIR /app
COPY frontend/package*.json ./frontend/
WORKDIR /app/frontend
RUN npm install

# Copy the rest of the application code
WORKDIR /app
COPY . .

# Make start script executable
RUN chmod +x ./start.sh

# Expose both backend and frontend ports
EXPOSE 8000
EXPOSE 5173

# Run the start script to launch both servers
CMD ["./start.sh"]
