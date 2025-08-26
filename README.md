# SRE Microservices with Shared Database

This project consists of three microservices that share a PostgreSQL database:

## Services

1. **Auth Service** (Go) - Port 8080
   - User authentication and registration
   - JWT token generation
   - User management

2. **API Service** (Node.js) - Port 3000
   - Protected API endpoints
   - User profile management
   - Image metadata retrieval

3. **Image Service** (Python/FastAPI) - Port 8000
   - Image upload and download
   - File storage management
   - Image metadata storage

## Database Schema

The shared PostgreSQL database contains:

- **users** - User accounts with hashed passwords
- **images** - Image metadata linked to users
- **user_sessions** - Active user sessions

## Quick Start

### Prerequisites

- Docker and Docker Compose
- Make sure ports 3000, 8000, 8080, and 5432 are available

### Running the Services

1. **Start all services with database:**
   ```bash
   docker-compose up --build
   ```

2. **Or start services individually:**
   ```bash
   # Start database first
   docker-compose up postgres -d
   
   # Then start services
   docker-compose up auth-service api-service image-service
   ```

### API Endpoints

#### Auth Service (http://localhost:8080)

- `POST /login` - User login
  ```json
  {
    "username": "alice",
    "password": "password123"
  }
  ```

- `POST /register` - User registration
  ```json
  {
    "username": "newuser",
    "password": "password123",
    "email": "user@example.com"
  }
  ```

#### API Service (http://localhost:3000)

- `GET /users` - Get user profile (requires JWT token)
- `GET /users/images` - Get user's images (requires JWT token)

#### Image Service (http://localhost:8000)

- `POST /upload/` - Upload image (requires JWT token)
- `GET /download/{filename}` - Download image (requires JWT token)

### Testing the Services

1. **Register a new user:**
   ```bash
   curl -X POST http://localhost:8080/register \
     -H "Content-Type: application/json" \
     -d '{"username":"testuser","password":"password123","email":"test@example.com"}'
   ```

2. **Login to get JWT token:**
   ```bash
   curl -X POST http://localhost:8080/login \
     -H "Content-Type: application/json" \
     -d '{"username":"testuser","password":"password123"}'
   ```

3. **Use the token to access protected endpoints:**
   ```bash
   curl -X GET http://localhost:3000/users \
     -H "Authorization: Bearer YOUR_JWT_TOKEN"
   ```

4. **Upload an image:**
   ```bash
   curl -X POST http://localhost:8000/upload/ \
     -H "Authorization: Bearer YOUR_JWT_TOKEN" \
     -F "file=@/path/to/your/image.jpg"
   ```

### Database Connection

All services connect to the same PostgreSQL database with these credentials:
- Host: `postgres` (when using Docker) or `localhost` (local development)
- Port: `5432`
- Database: `sre_app`
- Username: `sre_user`
- Password: `sre_password`

### Development

#### Local Development (without Docker)

1. **Start PostgreSQL locally:**
   ```bash
   # Install PostgreSQL and create database
   createdb sre_app
   psql sre_app < database/init.sql
   ```

2. **Set environment variables:**
   ```bash
   export DB_HOST=localhost
   export DB_PORT=5432
   export DB_NAME=sre_app
   export DB_USER=sre_user
   export DB_PASSWORD=sre_password
   ```

3. **Run services individually:**
   ```bash
   # Auth service
   cd auth-service && go run .

   # API service
   cd api-service && npm install && npm start

   # Image service
   cd image-service && pip install -r requirements.txt && uvicorn main:app --reload
   ```

### Troubleshooting

1. **Database connection issues:**
   - Ensure PostgreSQL is running
   - Check environment variables
   - Verify database credentials

2. **JWT token issues:**
   - RSA keys are auto-generated in Docker
   - For local development, generate keys manually:
     ```bash
     openssl genrsa -out auth-service/keys/private.key 2048
     openssl rsa -in auth-service/keys/private.key -pubout -out auth-service/keys/public.key
     ```

3. **Port conflicts:**
   - Change ports in `docker-compose.yml` if needed
   - Update service URLs accordingly

### Architecture

```
┌─────────────┐    ┌─────────────┐    ┌─────────────┐
│ Auth Service│    │ API Service │    │Image Service│
│   (Go)      │    │ (Node.js)   │    │ (Python)    │
└──────┬──────┘    └──────┬──────┘    └──────┬──────┘
       │                  │                  │
       └──────────────────┼──────────────────┘
                          │
                    ┌─────▼─────┐
                    │PostgreSQL │
                    │ Database  │
                    └───────────┘
```

All services share the same database schema and can access each other's data through the database, enabling seamless integration while maintaining service independence. 