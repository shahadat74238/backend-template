# Development Guidelines

This document provides comprehensive guidelines for setting up, developing, testing, and deploying the Node.js backend project.

## Table of Contents

- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Configuration](#configuration)
- [Development](#development)
- [Testing](#testing)
- [Building](#building)
- [Docker Development](#docker-development)
- [Production Deployment](#production-deployment)
- [Code Style](#code-style)
- [Project Structure](#project-structure)
- [API Documentation](#api-documentation)
- [Troubleshooting](#troubleshooting)

## Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js**: Version 18.0.0 or higher
- **npm**: Version 8.0.0 or higher (comes with Node.js)
- **MongoDB**: Local installation or access to MongoDB Atlas
- **Redis**: For caching (optional for development, required for production)
- **Docker & Docker Compose**: For containerized development and deployment

## Installation

### 1. Clone the Repository

```bash
git clone <repository-url>
cd setup-backend
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Environment Setup

Copy the example environment file and configure your settings:

```bash
cp .env.example .env
```

Edit the `.env` file with your configuration:

```env
# Server Configuration
NODE_ENV=development
PORT=3000
HOST=localhost

# Database Configuration
MONGODB_URI=mongodb://localhost:27017/setup-backend
MONGODB_URI_TEST=mongodb://localhost:27017/setup-backend-test

# Redis Configuration (optional for development)
REDIS_URL=redis://localhost:6379
REDIS_PASSWORD=your-redis-password

# JWT Configuration
JWT_SECRET=your-super-secret-jwt-key
JWT_EXPIRES_IN=7d

# CORS Configuration
CORS_ORIGIN=http://localhost:3000

# Logging
LOG_LEVEL=info
```

## Configuration

### Environment Variables

The project supports different environment configurations:

- **Development**: `.env` file
- **Test**: Uses `MONGODB_URI_TEST` from `.env`
- **Production**: `.env.prod` file

### Database Setup

#### Local MongoDB

1. Install MongoDB locally or use Docker:
   ```bash
   docker run -d -p 27017:27017 --name mongodb mongo:latest
   ```

2. Update `MONGODB_URI` in your `.env` file

#### MongoDB Atlas (Cloud)

1. Create a free cluster at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Get your connection string
3. Update `MONGODB_URI` in your `.env` file

### Redis Setup

#### Local Redis

1. Install Redis locally or use Docker:
   ```bash
   docker run -d -p 6379:6379 --name redis redis:latest
   ```

2. Update `REDIS_URL` in your `.env` file

## Development

### Starting the Development Server

```bash
npm run dev
```

The server will start on `http://localhost:3000` by default.

### Available Scripts

- `npm run dev`: Start development server with hot reload
- `npm run build`: Build the project for production
- `npm run start`: Start the production server
- `npm test`: Run the test suite
- `npm run test:watch`: Run tests in watch mode
- `npm run lint`: Run ESLint
- `npm run lint:fix`: Fix ESLint errors automatically
- `npm run format`: Format code with Prettier

### Development Workflow

1. **Create a feature branch**:
   ```bash
   git checkout -b feature/your-feature-name
   ```

2. **Make your changes** following the coding standards

3. **Run tests**:
   ```bash
   npm test
   ```

4. **Lint and format**:
   ```bash
   npm run lint
   npm run format
   ```

5. **Build the project**:
   ```bash
   npm run build
   ```

6. **Commit and push**:
   ```bash
   git add .
   git commit -m "feat: your feature description"
   git push origin feature/your-feature-name
   ```

## Testing

### Running Tests

```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage
npm run test:coverage
```

### Writing Tests

Tests are located in the `tests/` directory. Use Jest for testing:

```typescript
import { UserService } from '../src/modules/user/service';

describe('UserService', () => {
  it('should create a user', async () => {
    // Test implementation
  });
});
```

### Test Database

The test suite uses a separate MongoDB database (`MONGODB_URI_TEST`) to avoid conflicts with development data.

## Building

### Production Build

```bash
npm run build
```

This compiles TypeScript to JavaScript in the `dist/` directory.

### Build Output

- **Source**: `src/` directory
- **Output**: `dist/` directory
- **TypeScript**: Configured in `tsconfig.json`
- **ESLint**: Configured in `.eslintrc.json`
- **Prettier**: Configured in `.prettierrc.json`

## Docker Development

### Development with Docker Compose

```bash
# Start all services (app, MongoDB, Redis)
docker-compose up

# Start in detached mode
docker-compose up -d

# View logs
docker-compose logs -f

# Stop services
docker-compose down
```

### Individual Services

```bash
# Start only MongoDB
docker-compose up mongodb

# Start only Redis
docker-compose up redis

# Start only the application
docker-compose up app
```

### Docker Commands

```bash
# Build images
docker-compose build

# View running containers
docker ps

# View container logs
docker logs <container-name>

# Execute commands in container
docker exec -it <container-name> bash
```

## Production Deployment

### Production Build

```bash
# Build for production
npm run build

# Start production server
npm start
```

### Production with Docker

```bash
# Build production images
docker-compose -f docker-compose.prod.yml build

# Start production services
docker-compose -f docker-compose.prod.yml up -d

# View production logs
docker-compose -f docker-compose.prod.yml logs -f
```

### Environment Variables for Production

Create a `.env.prod` file with production-specific configuration:

```env
NODE_ENV=production
PORT=3000
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/production-db
REDIS_URL=redis://production-redis:6379
JWT_SECRET=production-secret-key
```

### Nginx Configuration

The production setup includes Nginx as a reverse proxy. Configuration is in `nginx/nginx.prod.conf`.

## Code Style

### ESLint Configuration

The project uses ESLint with TypeScript and Prettier integration:

- **Parser**: `@typescript-eslint/parser`
- **Rules**: TypeScript-specific rules with Prettier formatting
- **Ignore Patterns**: `dist/`, `node_modules/`, `coverage/`

### Prettier Configuration

- **Semicolons**: Always
- **Quotes**: Single quotes
- **Tab Width**: 2 spaces
- **Trailing Commas**: ES5

### TypeScript Configuration

- **Target**: ES2022
- **Module**: CommonJS
- **Strict Mode**: Enabled
- **Source Maps**: Enabled for debugging

### Code Formatting

Format your code before committing:

```bash
npm run format
```

## Project Structure

```
setup-backend/
├── src/                          # Source code
│   ├── app.ts                    # Express app configuration
│   ├── server.ts                 # Server entry point
│   ├── config/                   # Configuration files
│   │   ├── database.ts          # Database connection
│   │   ├── redis.ts             # Redis connection
│   │   └── config.ts            # Environment config
│   ├── middleware/              # Express middleware
│   │   ├── errorHandler.ts      # Error handling
│   │   ├── logger.ts            # Logging middleware
│   │   └── validation.ts        # Zod validation middleware
│   ├── core/                    # Core abstractions
│   │   ├── controller.ts        # Base controller
│   │   ├── service.ts           # Base service
│   │   └── repository.ts        # Base repository
│   ├── modules/                 # Feature modules
│   │   └── user/                # User module
│   │       ├── controller.ts    # User controller
│   │       ├── service.ts       # User service
│   │       ├── repository.ts    # User repository
│   │       ├── model.ts         # User model
│   │       ├── routes.ts        # User routes
│   │       ├── validation.ts    # User validation schemas
│   │       └── index.ts         # Module exports
│   └── utils/                   # Utility functions
├── tests/                       # Test files
│   ├── user.test.ts             # User module tests
│   └── setup.ts                 # Test configuration
├── dist/                        # Compiled output
├── docker/                      # Docker configurations
├── nginx/                       # Nginx configuration
├── docs/                        # Documentation
├── package.json                 # Dependencies and scripts
├── tsconfig.json               # TypeScript configuration
├── .eslintrc.json              # ESLint configuration
├── .prettierrc.json            # Prettier configuration
├── jest.config.js              # Jest configuration
├── docker-compose.yml          # Development Docker Compose
├── docker-compose.prod.yml     # Production Docker Compose
└── README.md                   # Project README
```

## API Documentation

### User API Endpoints

#### Create User
- **POST** `/api/users`
- **Body**: `{ name, email, age }`
- **Validation**: Zod schema validation
- **Response**: Created user object

#### Get Users
- **GET** `/api/users`
- **Query Params**: `page`, `limit`, `search`
- **Response**: Array of users with pagination

#### Get User by ID
- **GET** `/api/users/:id`
- **Params**: MongoDB ObjectId
- **Response**: Single user object

#### Update User
- **PUT** `/api/users/:id`
- **Body**: Partial user object
- **Response**: Updated user object

#### Delete User
- **DELETE** `/api/users/:id`
- **Response**: Success message

### Validation Rules

- **Name**: 2-50 characters, letters and spaces only
- **Email**: Valid email format, max 100 characters
- **Age**: Integer between 0-150
- **User ID**: Valid MongoDB ObjectId format

## Troubleshooting

### Common Issues

#### MongoDB Connection Error
```bash
# Check if MongoDB is running
docker ps

# Start MongoDB
docker-compose up mongodb

# Check connection string in .env
```

#### Redis Connection Error
```bash
# Check if Redis is running
docker ps

# Start Redis
docker-compose up redis

# Check Redis URL in .env
```

#### TypeScript Compilation Errors
```bash
# Check TypeScript configuration
npx tsc --noEmit

# Fix type errors
npm run lint:fix
```

#### Port Already in Use
```bash
# Check which process is using the port
lsof -i :3000

# Kill the process
kill -9 <PID>
```

### Debug Mode

Enable debug logging:

```env
LOG_LEVEL=debug
```

### Database Issues

#### Reset Test Database
```bash
# Drop test database
mongo "mongodb://localhost:27017/setup-backend-test" --eval "db.dropDatabase()"

# Or use MongoDB Compass to manage databases
```

#### Check Database Collections
```bash
# Connect to MongoDB shell
mongo "mongodb://localhost:27017/setup-backend"

# List collections
show collections

# View documents
db.users.find().pretty()
```

### Performance Issues

#### Enable Redis Caching
Ensure Redis is running and properly configured in `.env`:

```env
REDIS_URL=redis://localhost:6379
```

#### Monitor Application Performance
```bash
# Use Node.js built-in profiler
node --prof dist/server.js

# Analyze profiler output
node --prof-process isolate-*.log > profile.txt
```

### Docker Issues

#### Permission Denied
```bash
# Fix Docker permissions
sudo usermod -aG docker $USER

# Restart Docker service
sudo systemctl restart docker
```

#### Image Build Failures
```bash
# Clean Docker images
docker system prune -a

# Rebuild images
docker-compose build --no-cache
```

## Getting Help

- **Issues**: Create a GitHub issue for bugs and feature requests
- **Documentation**: Check the `docs/` directory for detailed documentation
- **Code Examples**: Look at existing modules for patterns and examples

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests for your changes
5. Ensure all tests pass
6. Submit a pull request

For more details, see the [CONTRIBUTING.md](CONTRIBUTING.md) file.