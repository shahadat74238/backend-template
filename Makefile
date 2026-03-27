# Makefile for Setup Backend

.PHONY: help install build clean test lint format docker-build docker-up docker-down docker-logs

# Default target
help:
	@echo "Available commands:"
	@echo "  install     Install dependencies"
	@echo "  build       Build the project"
	@echo "  clean       Clean build artifacts"
	@echo "  test        Run tests"
	@echo "  lint        Run linter"
	@echo "  format      Format code"
	@echo "  docker-build Build Docker images"
	@echo "  docker-up    Start Docker containers"
	@echo "  docker-down  Stop Docker containers"
	@echo "  docker-logs  Show Docker logs"

# Install dependencies
install:
	npm install

# Build the project
build:
	npm run build

# Clean build artifacts
clean:
	rm -rf dist/
	rm -rf coverage/

# Run tests
test:
	npm test

# Run linter
lint:
	npm run lint

# Format code
format:
	npm run format

# Docker commands
docker-build:
	docker-compose build

docker-up:
	docker-compose up -d

docker-down:
	docker-compose down

docker-logs:
	docker-compose logs -f

# Development commands
dev:
	npm run dev

start:
	npm start

# Production commands
build-prod:
	npm run build:prod

start-prod:
	npm run start:prod