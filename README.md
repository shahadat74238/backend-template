# Setup Backend

A modern, scalable Node.js backend API built with TypeScript, Express, MongoDB, and Redis. This project follows clean architecture principles with modular design, comprehensive testing, and Docker support.

## Features

- **TypeScript**: Full TypeScript support with strict type checking
- **Clean Architecture**: Modular design with separation of concerns
- **MongoDB**: Document database with Mongoose ODM
- **Redis**: In-memory caching and session storage
- **Express.js**: Robust web framework
- **JWT Authentication**: Secure token-based authentication
- **Docker Support**: Complete containerization with development and production setups
- **Testing**: Comprehensive test suite with Jest and MongoDB Memory Server
- **Linting & Formatting**: ESLint and Prettier for code quality
- **Production Ready**: Multi-stage Docker builds, health checks, and monitoring

## Tech Stack

### Core Technologies

- **Node.js** (v22+)
- **TypeScript** (v5+)
- **Express.js** (v4+)

### Database & Caching

- **MongoDB** (v7.0+) with Mongoose ODM
- **Redis** (v7.2+) for caching and sessions

### Development Tools

- **Jest** for testing
- **ESLint** for linting
- **Prettier** for code formatting
- **Nodemon** for development

### Containerization

- **Docker** with multi-stage builds
- **Docker Compose** for orchestration

## Project Structure

```
setup-backend/
├── src/                          # Source code
│   ├── app.ts                    # Express application setup
│   ├── server.ts                 # Server entry point
│   ├── config/                   # Configuration files
│   │   ├── config.ts            # Environment configuration
│   │   ├── database.ts          # MongoDB connection
│   │   └── redis.ts             # Redis connection
│   ├── core/                     # Core interfaces and base classes
│   │   ├── controller.ts        # Base controller
│   │   ├── repository.ts        # Base repository
│   │   └── service.ts           # Base service
│   ├── middleware/              # Express middleware
│   │   ├── errorHandler.ts      # Error handling
│   │   └── logger.ts            # Request logging
│   └── modules/                 # Feature modules
│       └── user/                # User module example
│           ├── controller.ts    # User controller
│           ├── model.ts         # User model
│           ├── repository.ts    # User repository
│           ├── routes.ts        # User routes
│           ├── service.ts       # User service
│           └── index.ts         # Module exports
├── tests/                       # Test files
│   ├── setup.ts                 # Test configuration
│   └── user.test.ts             # User module tests
├── scripts/                     # Database scripts
│   └── mongo-init.js           # MongoDB initialization
├── nginx/                       # Nginx configuration
│   ├── nginx.conf              # Development config
│   └── nginx.prod.conf         # Production config
├── docker/                      # Docker configurations
├── dist/                        # Compiled output (generated)
├── coverage/                    # Test coverage (generated)
├── package.json
├── tsconfig.json
├── .env.example
├── .env.prod.example
├── Dockerfile
├── Dockerfile.prod
├── docker-compose.yml
├── docker-compose.prod.yml
└── Makefile
```

## Quick Start

### Prerequisites

- Node.js v22+
- Docker & Docker Compose
- MongoDB (optional, can use Docker)

### Installation

1. **Clone the repository:**

   ```bash
   git clone <repository-url>
   cd setup-backend
   ```

2. **Install dependencies:**

   ```bash
   npm install
   ```

3. **Environment setup:**

   ```bash
   cp .env.example .env
   # Edit .env with your configuration
   ```

4. **Start with Docker (recommended):**

   ```bash
   make docker-up
   ```

5. **Or start locally:**
   ```bash
   npm run dev
   ```

### Using Make Commands

The project includes a Makefile with common commands:

```bash
# Development
make install     # Install dependencies
make dev         # Start development server
make build       # Build the project
make test        # Run tests
make lint        # Run linter
make format      # Format code

# Docker
make docker-build # Build Docker images
make docker-up    # Start containers
make docker-down  # Stop containers
make docker-logs  # View logs

# Production
make build-prod   # Build for production
make start-prod   # Start production server
```

## API Documentation

### Base URL

```
http://localhost:5000
```

### Health Check

```
GET /health
```

### User Module (Example)

```
POST   /api/users          # Create user
GET    /api/users          # Get all users
GET    /api/users/:id      # Get user by ID
PUT    /api/users/:id      # Update user
DELETE /api/users/:id      # Delete user
```

## Configuration

### Environment Variables

Copy `.env.example` to `.env` and configure:

```env
# Application
NODE_ENV=development
PORT=5000

# Database
MONGODB_URI=mongodb://localhost:27017/setup-backend
MONGODB_URI_TEST=mongodb://localhost:27017/setup-backend-test

# Redis
REDIS_HOST=localhost
REDIS_PORT=6379
REDIS_DB=0
REDIS_PASSWORD=
REDIS_CONNECT_TIMEOUT_MS=5000
REDIS_KEEP_ALIVE_MS=30000
REDIS_COMMAND_TIMEOUT_MS=2000

# JWT
JWT_SECRET=your-secret-key
JWT_EXPIRES_IN=7d

# CORS
CORS_ORIGIN=http://localhost:3000
```

### Production Configuration

For production, use `.env.prod.example` as a template and set secure values:

```bash
cp .env.prod.example .env.prod
# Edit with production values
```

## Docker Setup

### Development Environment

```bash
# Start all services
docker-compose up -d

# View logs
docker-compose logs -f

# Stop services
docker-compose down
```

### Production Environment

```bash
# Build and start production services
docker-compose -f docker-compose.prod.yml up -d

# Monitor health
docker-compose -f docker-compose.prod.yml ps
```

## Testing

### Run Tests

```bash
# Run all tests
npm test

# Run tests with coverage
npm run test:coverage

# Run specific test file
npm test -- tests/user.test.ts

# Watch mode for development
npm run test:watch
```

### Test Structure

- Tests use MongoDB Memory Server for isolated testing
- Each module should have corresponding test files
- Tests follow Jest conventions with async/await

## Development

### Code Style

The project uses ESLint and Prettier for consistent code style:

```bash
# Check linting
npm run lint

# Fix linting issues
npm run lint:fix

# Format code
npm run format
```

### Adding New Modules

1. Create module directory in `src/modules/`
2. Implement model, repository, service, and controller
3. Create routes and module index
4. Add to main application in `src/app.ts`
5. Write tests in `tests/`

### Architecture Guidelines

- **Models**: Define data structures and validation
- **Repositories**: Handle database operations
- **Services**: Business logic and data processing
- **Controllers**: HTTP request/response handling
- **Routes**: Define API endpoints and middleware

## Production Deployment

### Build Process

```bash
# Build for production
npm run build:prod

# Start production server
npm run start:prod
```

### Docker Production

```bash
# Build production images
docker-compose -f docker-compose.prod.yml build

# Start production stack
docker-compose -f docker-compose.prod.yml up -d

# Monitor services
docker-compose -f docker-compose.prod.yml logs -f
```

### Security Considerations

- Use strong JWT secrets
- Enable HTTPS in production
- Configure proper CORS settings
- Set up rate limiting
- Use non-root Docker containers
- Regular security updates

## Monitoring

### Health Checks

The application includes health check endpoints:

- `/health` - Application health
- Docker health checks for all services

### Logging

- Structured logging with Winston
- Different log levels for development/production
- Request/response logging middleware

## Troubleshooting

### Common Issues

1. **Port conflicts**: Check if ports 5000, 27017, 6379 are available
2. **Docker permissions**: Ensure Docker daemon is running
3. **Environment variables**: Verify `.env` file configuration
4. **Dependencies**: Run `npm install` after pulling changes

### Debug Mode

```bash
# Enable debug logging
DEBUG=setup-backend:* npm run dev

# Check Docker container logs
docker-compose logs app
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make changes with tests
4. Run linting and formatting
5. Submit pull request

## License

[Add your license information here]

## Support

For support and questions:

- Create an issue in the repository
- Check the documentation
- Review existing tests for examples
