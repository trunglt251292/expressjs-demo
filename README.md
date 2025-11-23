# Express TypeScript API

API server được xây dựng với Express.js và TypeScript, sử dụng Bun runtime, MongoDB với Mongoose

## 🚀 Tính năng

- ✅ TypeScript với strict mode
- ✅ Express.js với middleware bảo mật (Helmet, CORS)
- ✅ MongoDB với Mongoose ODM
- ✅ Error handling và 404 handler
- ✅ Cấu trúc MVC (Controllers, Services, Routes)
- ✅ DTO (Data Transfer Objects) và Models
- ✅ Logger utility
- ✅ ESLint và Prettier
- ✅ Health check endpoint
- ✅ Environment configuration
- ✅ Makefile với các commands tiện lợi

## 📁 Cấu trúc thư mục

```
express-demo/
├── src/
│   ├── index.ts              # Entry point
│   ├── app.ts                 # Express app configuration
│   ├── config/                # Configuration
│   │   ├── index.ts          # App config
│   │   └── database.ts       # MongoDB connection
│   ├── routes/               # API routes
│   │   ├── index.ts
│   │   ├── auth/
│   │   └── validation/
│   ├── controllers/          # Controllers
│   │   └── example.controller.ts
│   ├── services/             # Business logic
│   │   └── example.service.ts
│   ├── dto/                  # Data Transfer Objects
│   │   ├── example.dto.ts
│   │   └── index.ts
│   ├── models/               # Mongoose models
│   │   ├── example.model.ts
│   │   └── index.ts
│   ├── middleware/           # Custom middleware
│   │   ├── errorHandler.ts
│   │   └── notFoundHandler.ts
│   ├── types/                # TypeScript types
│   │   └── index.ts
│   └── utils/                # Utilities
│       └── logger/
│           └── logger.ts
├── package.json
├── tsconfig.json
├── Makefile                  # Make commands
├── .gitignore
├── .env.example
├── .prettierrc
└── .eslintrc.json
```

## 🛠️ Cài đặt

### Yêu cầu

- [Bun](https://bun.sh) >= 1.0.0
- MongoDB >= 4.4 (hoặc MongoDB Atlas)

### Quick Start với Makefile

```bash
# Setup project (install dependencies + tạo .env)
make setup

# Chạy development server
make dev
```

### Cài đặt thủ công

#### Bước 1: Cài đặt Bun

```bash
# macOS/Linux
curl -fsSL https://bun.sh/install | bash

# Hoặc sử dụng npm
npm install -g bun
```

#### Bước 2: Cài đặt dependencies

```bash
bun install
# hoặc
npm install
```

#### Bước 3: Cấu hình environment variables

Copy file `.env.example` thành `.env` và cập nhật các giá trị:

```bash
cp .env.example .env
```

Cập nhật file `.env`:

```env
NODE_ENV=development
PORT=3000
CORS_ORIGIN=*
MONGO_URI=mongodb://localhost:27017/express-demo
```

#### Bước 4: Chạy development server

```bash
# Sử dụng Makefile
make dev

# Hoặc sử dụng Bun trực tiếp
bun run dev
```

Server sẽ chạy tại `http://localhost:3000`

## 📜 Scripts

### Development

- `bun run dev` - Chạy development server với hot reload
- `bun run start` - Chạy server (development mode)

### Production

- `bun run build` - Build project thành JavaScript (minified)
- `bun run build:tsc` - Build project với TypeScript compiler
- `bun run start:prod` - Chạy production server từ dist folder

### Code Quality

- `bun run type-check` - Kiểm tra TypeScript types (không emit files)
- `bun run lint` - Kiểm tra lỗi code với ESLint
- `bun run lint:fix` - Tự động fix lỗi ESLint
- `bun run format` - Format code với Prettier
- `bun run format:check` - Kiểm tra format code (không format)

### Utilities

- `bun run clean` - Xóa thư mục dist

## 🎯 Makefile Commands

Sử dụng Makefile để chạy các commands một cách dễ dàng:

```bash
# Xem tất cả commands
make help

# Setup project
make setup

# Development
make dev
make start

# Production
make build
make start-prod

# Code quality
make lint
make lint-fix
make format
make format-check
make type-check

# Utilities
make clean
make install
```

## 🔌 API Endpoints

### Health Check

```
GET /health
```

Response:
```json
{
  "status": "OK",
  "timestamp": "2024-01-01T00:00:00.000Z",
  "environment": "development"
}
```

### API Root

```
GET /api
```

Response:
```json
{
  "message": "Welcome to Express TypeScript API",
  "version": "1.0.0"
}
```

## 🏗️ Cấu trúc code

### DTOs (Data Transfer Objects)

Định nghĩa cấu trúc dữ liệu cho request/response trong `src/dto/`:

```typescript
// example.dto.ts
export interface CreateExampleDto {
  name: string;
  description?: string;
  status?: string;
}

export interface ExampleResponseDto {
  id: string;
  name: string;
  description?: string;
  status: string;
  createdAt: Date;
  updatedAt: Date;
}
```

### Models (Mongoose Schemas)

Định nghĩa database schemas trong `src/models/`:

```typescript
// example.model.ts
import mongoose, { Schema, Document } from 'mongoose';

export interface ExampleDocument extends Document {
  name: string;
  description?: string;
  status: string;
  createdAt: Date;
  updatedAt: Date;
}

const ExampleSchema = new Schema({
  name: { type: String, required: true },
  description: { type: String },
  status: { type: String, enum: ['active', 'inactive'], default: 'active' }
}, { timestamps: true });

export const Example = mongoose.model<ExampleDocument>('Example', ExampleSchema);
```

### Routes

Định nghĩa routes trong `src/routes/`:

```typescript
import { Router } from 'express';
import { ExampleController } from '../controllers/example.controller';

const router = Router();

router.get('/', ExampleController.getAll);
router.get('/:id', ExampleController.getById);
router.post('/', ExampleController.create);
router.put('/:id', ExampleController.update);
router.delete('/:id', ExampleController.delete);

export default router;
```

### Controllers

Controllers xử lý HTTP requests và responses trong `src/controllers/`:

```typescript
import { Request, Response, NextFunction } from 'express';
import { ExampleService } from '../services/example.service';
import { CreateExampleDto } from '../dto';

export class ExampleController {
  static create = async (
    req: Request<{}, {}, CreateExampleDto>,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const createDto: CreateExampleDto = req.body;
      const data = await ExampleService.create(createDto);
      res.status(201).json({
        success: true,
        data,
        message: 'Example created',
      });
    } catch (error) {
      next(error);
    }
  };
}
```

### Services

Services chứa business logic trong `src/services/`:

```typescript
import { Example, ExampleDocument } from '../models';
import { CreateExampleDto, ExampleResponseDto } from '../dto';

export class ExampleService {
  static async create(
    createDto: CreateExampleDto
  ): Promise<ExampleResponseDto> {
    const example = new Example({
      name: createDto.name,
      description: createDto.description,
      status: createDto.status || 'active',
    });
    
    const savedExample = await example.save();
    return this.mapToResponseDto(savedExample.toObject());
  }
  
  private static mapToResponseDto(doc: ExampleDocument): ExampleResponseDto {
    return {
      id: doc._id.toString(),
      name: doc.name,
      description: doc.description,
      status: doc.status,
      createdAt: doc.createdAt,
      updatedAt: doc.updatedAt,
    };
  }
}
```

## 🗄️ Database

### MongoDB Connection

Database được kết nối tự động khi server khởi động. Cấu hình trong `src/config/database.ts`:

```typescript
import mongoose from 'mongoose';
import { config } from './index';

export const connectDatabase = async (): Promise<void> => {
  try {
    await mongoose.connect(config.mongoUri);
    console.log('✅ Connected to MongoDB');
  } catch (error) {
    console.error('❌ MongoDB connection error:', error);
    process.exit(1);
  }
};
```

### Environment Variables

Cấu hình MongoDB URI trong file `.env`:

```env
MONGO_URI=mongodb://localhost:27017/express-demo
# Hoặc MongoDB Atlas
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/dbname
```

## 🔒 Security

- **Helmet**: Bảo vệ ứng dụng khỏi các lỗ hổng bảo mật phổ biến
- **CORS**: Cấu hình Cross-Origin Resource Sharing
- **Environment variables**: Quản lý cấu hình nhạy cảm
- **Input validation**: Sử dụng DTOs để validate dữ liệu

## 📝 Code Style

Project sử dụng:
- **ESLint**: Code linting với TypeScript rules
- **Prettier**: Code formatting

Chạy format code:
```bash
make format
# hoặc
bun run format
```

## 🐛 Error Handling

Tất cả errors được xử lý bởi `errorHandler` middleware. Format response:

```json
{
  "success": false,
  "error": {
    "message": "Error message"
  }
}
```

## 📦 Dependencies

### Production

- `express` - Web framework
- `mongoose` - MongoDB ODM
- `dotenv` - Environment variables
- `cors` - CORS middleware
- `helmet` - Security middleware
- `morgan` - HTTP request logger

### Development

- `typescript` - TypeScript compiler
- `bun` - Runtime và package manager (thay thế Node.js)
- `eslint` - Code linting
- `prettier` - Code formatting

## 🚀 Deployment

### Build cho production

```bash
make build
# hoặc
bun run build
```

### Chạy production server

```bash
make start-prod
# hoặc
bun run start:prod
```
