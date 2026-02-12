# Docker Deployment Guide for Paytm Clone

## Prerequisites

1. **Docker** installed ([Download Docker Desktop](https://www.docker.com/products/docker-desktop))
2. **Docker Compose** (comes with Docker Desktop)
3. **MongoDB Atlas** account (or MongoDB URI)

## Step-by-Step Deployment

### Step 1: Prepare Environment Variables

1. **Backend `.env` file** (already exists at `backend/.env`):
   ```env
   MONGODB_URI=your-mongodb-atlas-connection-string
   JWT_SECRET=your-strong-jwt-secret-key
   PORT=3000
   ```

2. **Frontend `.env` file** (create at `frontend/.env`):
   ```env
   VITE_BACKEND_URL=http://localhost:3000
   ```
   
   **Note:** For production, change `localhost` to your backend server's IP/domain.

### Step 2: Build and Run with Docker Compose

1. **Open terminal** in the project root directory:
   ```bash
   cd "c:\doc material\project folder\Paytm-clone-main\Paytm-clone-main"
   ```

2. **Build and start all containers**:
   ```bash
   docker-compose up --build
   ```
   
   Or run in detached mode (background):
   ```bash
   docker-compose up -d --build
   ```

3. **Check if containers are running**:
   ```bash
   docker-compose ps
   ```

### Step 3: Access Your Application

- **Frontend**: http://localhost (port 80)
- **Backend API**: http://localhost:3000

### Step 4: View Logs

```bash
# All services
docker-compose logs

# Specific service
docker-compose logs backend
docker-compose logs frontend

# Follow logs (live)
docker-compose logs -f
```

### Step 5: Stop Containers

```bash
# Stop containers
docker-compose stop

# Stop and remove containers
docker-compose down

# Stop, remove containers, and remove volumes
docker-compose down -v
```

## Individual Container Commands

### Build Individual Services

```bash
# Build backend only
docker-compose build backend

# Build frontend only
docker-compose build frontend
```

### Run Individual Services

```bash
# Run backend only
docker-compose up backend

# Run frontend only
docker-compose up frontend
```

## Production Deployment

### For Production (AWS EC2 / Any Server)

1. **Update `docker-compose.yml`**:
   - Change `VITE_BACKEND_URL` to your server's public IP/domain
   - Example: `VITE_BACKEND_URL=http://your-server-ip:3000`

2. **Update frontend `.env`**:
   ```env
   VITE_BACKEND_URL=http://your-server-ip:3000
   ```

3. **Rebuild and deploy**:
   ```bash
   docker-compose up -d --build
   ```

### Using Docker Hub (Optional)

1. **Tag images**:
   ```bash
   docker tag paytm-backend your-dockerhub-username/paytm-backend:latest
   docker tag paytm-frontend your-dockerhub-username/paytm-frontend:latest
   ```

2. **Push to Docker Hub**:
   ```bash
   docker push your-dockerhub-username/paytm-backend:latest
   docker push your-dockerhub-username/paytm-frontend:latest
   ```

3. **Pull on server**:
   ```bash
   docker pull your-dockerhub-username/paytm-backend:latest
   docker pull your-dockerhub-username/paytm-frontend:latest
   ```

## Troubleshooting

### Container won't start
```bash
# Check logs
docker-compose logs

# Rebuild without cache
docker-compose build --no-cache
```

### Port already in use
- Change ports in `docker-compose.yml`:
  ```yaml
  ports:
    - "8080:3000"  # Use port 8080 instead of 3000
  ```

### Environment variables not working
- Ensure `.env` files exist in correct locations
- Check `docker-compose.yml` has correct `env_file` paths
- Restart containers: `docker-compose restart`

### Frontend can't connect to backend
- Verify `VITE_BACKEND_URL` in `frontend/.env`
- Check backend is running: `docker-compose ps`
- Check backend logs: `docker-compose logs backend`

## File Structure

```
Paytm-clone-main/
├── backend/
│   ├── Dockerfile
│   ├── .dockerignore
│   ├── .env
│   └── ...
├── frontend/
│   ├── Dockerfile
│   ├── .dockerignore
│   ├── .env
│   └── ...
└── docker-compose.yml
```

## Quick Commands Reference

```bash
# Start everything
docker-compose up -d --build

# Stop everything
docker-compose down

# View logs
docker-compose logs -f

# Restart a service
docker-compose restart backend

# Remove everything (including volumes)
docker-compose down -v --rmi all
```
