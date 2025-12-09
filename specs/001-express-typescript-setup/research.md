# Research: Express TypeScript Setup Best Practices (Updated with Clarifications)

## TypeScript Configuration Research

### Compiler Options Analysis

- **Target ES2022**: Підтримує сучасні JavaScript можливості (optional chaining, nullish coalescing)
- **Strict Mode**: Забезпечує максимальну безпеку типів та раннє виявлення помилок
- **Path Aliases**: `@/*` mapping для чистих імпортів та легкого рефакторингу
- **Decorators Support**: Підготовка для class-validator та майбутніх метаданих

### Module Resolution Strategy

- **CommonJS**: Кращя сумісність з Node.js ecosystem
- **Node Resolution**: Стандартний підхід для серверних додатків
- **ESM Interop**: Можливість використовувати ES modules

## ESLint + TypeScript Integration

### Parser Configuration

- `@typescript-eslint/parser`: TypeScript AST parsing
- `@typescript-eslint/eslint-plugin`: TypeScript-specific правила

### Import Sorting Strategy

```typescript
// Групи імпортів (в порядку):
1. Builtin modules (fs, path, http)
2. External packages (express, lodash)
3. Internal modules (@/config, @/services)
4. Relative imports (../utils, ./types)
5. Type-only imports
```

### Critical Rules

- `explicit-function-return-type`: Вимагає явні типи повернення
- `no-explicit-any`: Заборона any типу
- `import/order`: Автоматичне сортування імпортів

## Express + TypeScript Patterns

### Class-Based Controllers

```typescript
export class BaseController {
  protected handleError = (error: Error, next: NextFunction): void => {
    next(error);
  };
}

export class HealthController extends BaseController {
  public getHealth = async (req: Request, res: Response): Promise<void> => {
    res.json({ status: "OK", timestamp: new Date().toISOString() });
  };
}
```

**Переваги**:

- Method binding через arrow functions
- Inheritance для спільної логіки
- Type safety для req/res

### Application Class Pattern

```typescript
export class Application {
  private app: Express;
  private config: AppConfig;

  constructor(config: AppConfig) {
    this.app = express();
    this.config = config;
    this.setupMiddleware();
    this.setupRoutes();
  }

  private setupMiddleware(): void {
    this.app.use(express.json());
    this.app.use(cors());
    // ...
  }
}
```

**Переваги**:

- Інкапсуляція Express setup логіки
- Dependency injection готовність
- Testability

## Development Workflow Optimization

### Hot Reload Strategy

- `ts-node-dev`: Швидший за `nodemon` + `ts-node`
- `--transpile-only`: Skip type checking для швидкості
- `--respawn`: Автоматичний restart при crash

### Build Process

- TypeScript compilation до `dist/` папки
- Source maps для debugging
- Declaration files для type exports

## Error Handling Architecture

### Custom Error Classes

```typescript
export class AppError extends Error {
  public statusCode: number;
  public isOperational: boolean;

  constructor(message: string, statusCode: number) {
    super(message);
    this.statusCode = statusCode;
    this.isOperational = true;
  }
}
```

### Global Error Handler

```typescript
export class ErrorHandler {
  public handleError = (error: Error, req: Request, res: Response, next: NextFunction): void => {
    if (error instanceof AppError) {
      res.status(error.statusCode).json({
        success: false,
        message: error.message,
      });
    } else {
      // Log unexpected errors
      res.status(500).json({
        success: false,
        message: "Internal server error",
      });
    }
  };
}
```

## Configuration Management

### Environment Variables Strategy

```typescript
export class AppConfig {
  public readonly port: number;
  public readonly nodeEnv: string;
  public readonly corsOrigin: string;

  constructor() {
    this.validateEnv();
    this.port = parseInt(process.env.PORT || "3000", 10);
    this.nodeEnv = process.env.NODE_ENV || "development";
    this.corsOrigin = process.env.CORS_ORIGIN || "*";
  }

  private validateEnv(): void {
    // Validation logic
  }
}
```

**Переваги**:

- Type-safe доступ до env vars
- Centralized конфігурація
- Validation на startup

## Future Extension Points

### Authentication Preparation

- JWT middleware slot готовий
- User context в Request type
- Role-based authorization structure

### Validation Framework

- class-validator декоратори готові
- DTO pattern підготовлений
- Custom validators extensibility

### Database Integration

- Repository pattern готовий
- Service layer абстракція
- Transaction handling планується

## Performance Considerations

### Startup Time

- Lazy loading для non-critical modules
- Minimal dependency tree для production

### Memory Management

- Proper error handling без memory leaks
- Stream processing для великих файлів
- Connection pooling готовність

### Monitoring Hooks

- Request/response timing
- Memory usage tracking
- Error rate monitoring
