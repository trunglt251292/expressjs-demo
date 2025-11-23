.PHONY: help install dev build start start-prod clean lint format type-check test

# Default target
.DEFAULT_GOAL := help

# Variables
BUN := bun
NPM := npm

## help: Hiển thị danh sách các commands có sẵn
help:
	@echo "Available commands:"
	@echo "  make install      - Cài đặt dependencies"
	@echo "  make dev          - Chạy development server với hot reload"
	@echo "  make build        - Build project"
	@echo "  make start        - Chạy server (development)"
	@echo "  make start-prod   - Chạy production server"
	@echo "  make clean        - Xóa thư mục dist"
	@echo "  make lint         - Kiểm tra lỗi code với ESLint"
	@echo "  make lint-fix     - Tự động fix lỗi ESLint"
	@echo "  make format       - Format code với Prettier"
	@echo "  make format-check - Kiểm tra format code"
	@echo "  make type-check   - Kiểm tra TypeScript types"
	@echo "  make test         - Chạy tests"
	@echo "  make setup        - Setup project (install + copy .env.example)"

## install: Cài đặt dependencies
install:
	@echo "📦 Installing dependencies..."
	$(BUN) install

## dev: Chạy development server với hot reload
dev:
	@echo "🚀 Starting development server..."
	$(BUN) run dev

## build: Build project
build:
	@echo "🔨 Building project..."
	$(BUN) run build

## start: Chạy server (development)
start:
	@echo "▶️  Starting server..."
	$(BUN) run start

## start-prod: Chạy production server
start-prod:
	@echo "🚀 Starting production server..."
	$(BUN) run start:prod

## clean: Xóa thư mục dist
clean:
	@echo "🧹 Cleaning dist folder..."
	$(BUN) run clean

## lint: Kiểm tra lỗi code với ESLint
lint:
	@echo "🔍 Running ESLint..."
	$(BUN) run lint

## lint-fix: Tự động fix lỗi ESLint
lint-fix:
	@echo "🔧 Fixing ESLint errors..."
	$(BUN) run lint:fix

## format: Format code với Prettier
format:
	@echo "✨ Formatting code..."
	$(BUN) run format

## format-check: Kiểm tra format code
format-check:
	@echo "🔍 Checking code format..."
	$(BUN) run format:check

## type-check: Kiểm tra TypeScript types
type-check:
	@echo "🔍 Type checking..."
	$(BUN) run type-check

## test: Chạy tests
test:
	@echo "🧪 Running tests..."
	$(BUN) test src/tests

## test-watch: Chạy tests với watch mode
test-watch:
	@echo "🧪 Running tests in watch mode..."
	$(BUN) test --watch src/tests

## setup: Setup project (install + copy .env.example)
setup: install
	@echo "⚙️  Setting up project..."
	@if [ ! -f .env ]; then \
		echo "📝 Creating .env file from .env.example..."; \
		cp .env.example .env; \
		echo "✅ .env file created. Please update it with your configuration."; \
	else \
		echo "ℹ️  .env file already exists."; \
	fi

