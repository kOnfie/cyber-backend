# Quickstart: Express TypeScript Basic Setup

## Prerequisites

- Node.js 18+
- npm 8+
- VS Code (рекомендовано)

## Installation

1. **Clone and setup:**

   ```bash
   git clone <repository>
   cd cyber-backend
   git checkout 001-express-typescript-setup
   npm install
   ```

2. **Environment setup:**

   ```bash
   cp .env.example .env
   # Редагуйте .env файл за потребою
   ```

3. **Development start:**

   ```bash
   npm run dev
   ```

4. **Перевірка:**
   ```bash
   curl http://localhost:3000/health
   # Повинно повернути: {"status":"OK","uptime":...,"timestamp":"..."}
   ```

## Available Scripts

```bash
npm run dev          # Development server з hot reload
npm run build        # TypeScript compilation
npm run start        # Production server (потребує build)
npm run lint         # ESLint перевірка
npm run lint:fix     # ESLint з автофіксами
npm run format       # Prettier форматування
npm run type-check   # TypeScript перевірка без compilation
npm run clean        # Очистка dist/ папки
```

## Project Structure Overview

```
src/
├── config/
│   └── AppConfig.ts      # Конфігурація додатку
├── controllers/
│   ├── BaseController.ts # Базовий клас для контролерів
│   └── HealthController.ts # Health check endpoint
├── middleware/
│   ├── ErrorHandler.ts   # Global error handling
│   └── RequestLogger.ts  # HTTP request logging
├── routes/
│   ├── AppRouter.ts      # Головний роутер
│   └── HealthRoutes.ts   # Health check маршрути
├── services/
│   └── LoggerService.ts  # Logging сервіс
├── types/
│   └── index.ts          # TypeScript типи та інтерфейси
├── utils/
│   └── ResponseBuilder.ts # Стандартизовані API відповіді
├── app.ts                # Express додаток (Application клас)
└── server.ts             # Точка входу
```

## Core Components

### 1. Application Class (`src/app.ts`)

Головний клас що налаштовує Express сервер:

```typescript
export class Application {
  private app: Express;
  private config: AppConfig;

  constructor(config: AppConfig) {
    this.app = express();
    this.config = config;
    this.setupMiddleware();
    this.setupRoutes();
    this.setupErrorHandling();
  }

  public getApp(): Express {
    return this.app;
  }
}
```

### 2. Configuration (`src/config/AppConfig.ts`)

Type-safe конфігурація з environment variables:

```typescript
export class AppConfig {
  public readonly port: number;
  public readonly nodeEnv: string;
  public readonly corsOrigin: string;

  constructor() {
    this.port = parseInt(process.env.PORT || "3000", 10);
    this.nodeEnv = process.env.NODE_ENV || "development";
    this.corsOrigin = process.env.CORS_ORIGIN || "*";
  }
}
```

### 3. Base Controller (`src/controllers/BaseController.ts`)

Базовий клас для всіх контролерів з helper методами:

```typescript
export abstract class BaseController {
  protected sendSuccess<T>(res: Response, data: T, message: string = "Success"): void {
    res.json({
      success: true,
      message,
      data,
      timestamp: new Date().toISOString(),
    });
  }
}
```

### 4. Error Handling (`src/middleware/ErrorHandler.ts`)

Централізована обробка помилок:

```typescript
export class ErrorHandler {
  public handleError = (error: Error, req: Request, res: Response, next: NextFunction): void => {
    // Error handling logic
  };
}
```

## API Endpoints

### Health Check

- **GET** `/health` - Перевірка статусу сервера

**Response:**

```json
{
  "status": "OK",
  "uptime": 123.456,
  "timestamp": "2025-12-09T10:00:00.000Z",
  "version": "1.0.0",
  "environment": "development"
}
```

## Development Workflow

### 1. Code Style

- **ESLint**: Автоматична перевірка коду
- **Prettier**: Автоматичне форматування
- **Import sorting**: Автоматичне сортування імпортів

### 2. Hot Reload

Сервер автоматично перезапускається при змінах:

```bash
npm run dev
# [INFO] Server running on port 3000
# [INFO] Watching for changes...
```

### 3. Type Checking

```bash
npm run type-check
# Перевірить TypeScript без компіляції
```

### 4. Linting and Formatting

```bash
npm run lint:fix    # Виправить автоматично все що можна
npm run format      # Відформатує код за Prettier правилами
```

## Environment Variables

### Required (мінімальні)

```env
NODE_ENV=development
PORT=3000
```

### Optional (з defaults)

```env
CORS_ORIGIN=*                    # CORS налаштування
LOG_LEVEL=debug                  # Рівень логування
```

### Future Variables (підготовка)

```env
# JWT_SECRET=your-secret-key
# DB_HOST=localhost
# DB_PORT=5432
```

## Testing the Setup

### 1. Health Check

```bash
curl -X GET http://localhost:3000/health
```

### 2. CORS Check

```bash
curl -X OPTIONS http://localhost:3000/health \
  -H "Origin: http://localhost:3001" \
  -H "Access-Control-Request-Method: GET"
```

### 3. Error Handling

```bash
curl -X GET http://localhost:3000/nonexistent
# Повинно повернути 404 з proper JSON response
```

## IDE Setup (VS Code)

### Рекомендовані розширення:

- TypeScript and JavaScript Language Features
- ESLint
- Prettier - Code formatter
- TypeScript Auto Import - ES6, TS, JSX, TSX
- Path Intellisense

### Workspace Settings (`.vscode/settings.json`):

```json
{
  "typescript.preferences.includePackageJsonAutoImports": "auto",
  "editor.formatOnSave": true,
  "editor.codeActionsOnSave": {
    "source.fixAll.eslint": true,
    "source.organizeImports": true
  },
  "eslint.validate": ["typescript"]
}
```

## Next Steps

Цей setup готовий для розширення:

1. **Authentication**: Додавання JWT middleware
2. **Validation**: Інтеграція class-validator
3. **Database**: Repository pattern готовий
4. **Testing**: Структура підготовлена для unit/integration тестів
5. **Logging**: Structured logging готовий

## Troubleshooting

### Common Issues:

**Port already in use:**

```bash
lsof -ti:3000 | xargs kill -9
```

**TypeScript compilation errors:**

```bash
npm run type-check
# Покаже всі TypeScript помилки
```

**ESLint errors:**

```bash
npm run lint:fix
# Спробує виправити автоматично
```

**Import path errors:**
Перевірте що `baseUrl` та `paths` в `tsconfig.json` налаштовані правильно.
