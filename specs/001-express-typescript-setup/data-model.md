# Data Model: Express TypeScript Basic Setup

## Core Types

### Configuration Types

```typescript
export interface IAppConfig {
  port: number;
  nodeEnv: string;
  corsOrigin: string;
  logLevel: string;
}

export interface IServerOptions {
  gracefulShutdown: boolean;
  shutdownTimeout: number;
}
```

### HTTP Response Types

```typescript
export interface IApiResponse<T = any> {
  success: boolean;
  message: string;
  data?: T;
  timestamp: string;
}

export interface IErrorResponse {
  success: false;
  message: string;
  error?: string;
  stack?: string; // Only in development
  timestamp: string;
}

export interface IHealthResponse {
  status: "OK" | "ERROR";
  uptime: number;
  timestamp: string;
  version: string;
  environment: string;
}
```

### Request/Response Extensions

```typescript
// Розширення Express типів для майбутнього
declare global {
  namespace Express {
    interface Request {
      // Підготовка для майбутніх розширень
      startTime?: number;
      requestId?: string;
      // user?: IUser; // Для майбутньої авторизації
    }
  }
}
```

## Application Architecture Types

### Base Controller Interface

```typescript
export interface IController {
  // Базовий інтерфейс для всіх контролерів
}

export abstract class BaseController implements IController {
  protected sendSuccess<T>(res: Response, data: T, message: string = "Success", statusCode: number = 200): void;

  protected sendError(res: Response, message: string, statusCode: number = 500): void;
}
```

### Application Class Structure

```typescript
export interface IApplication {
  start(): Promise<void>;
  stop(): Promise<void>;
  getExpressApp(): Express;
}

export interface IMiddlewareSetup {
  setupGlobalMiddleware(): void;
  setupRoutes(): void;
  setupErrorHandling(): void;
}
```

### Router Configuration

```typescript
export interface IRouterConfig {
  prefix?: string;
  middlewares?: RequestHandler[];
  version?: string;
}

export interface IRoute {
  method: "GET" | "POST" | "PUT" | "DELETE" | "PATCH";
  path: string;
  handler: RequestHandler;
  middlewares?: RequestHandler[];
}
```

## Error Handling Types

### Custom Error Classes

```typescript
export enum ErrorType {
  VALIDATION = "VALIDATION_ERROR",
  NOT_FOUND = "NOT_FOUND",
  UNAUTHORIZED = "UNAUTHORIZED",
  FORBIDDEN = "FORBIDDEN",
  INTERNAL = "INTERNAL_ERROR",
  BAD_REQUEST = "BAD_REQUEST",
}

export interface IAppError {
  type: ErrorType;
  message: string;
  statusCode: number;
  isOperational: boolean;
  stack?: string;
}

export class AppError extends Error implements IAppError {
  public type: ErrorType;
  public statusCode: number;
  public isOperational: boolean;

  constructor(message: string, type: ErrorType = ErrorType.INTERNAL, statusCode: number = 500);
}
```

### Error Handler Interface

```typescript
export interface IErrorHandler {
  handleError(error: Error, req: Request, res: Response, next: NextFunction): void;
  handleNotFound(req: Request, res: Response, next: NextFunction): void;
}
```

## Logging Types

### Logger Interface

```typescript
export enum LogLevel {
  ERROR = "error",
  WARN = "warn",
  INFO = "info",
  DEBUG = "debug",
}

export interface ILogEntry {
  level: LogLevel;
  message: string;
  timestamp: string;
  requestId?: string;
  userId?: string; // Для майбутньої авторизації
  metadata?: Record<string, any>;
}

export interface ILogger {
  error(message: string, meta?: Record<string, any>): void;
  warn(message: string, meta?: Record<string, any>): void;
  info(message: string, meta?: Record<string, any>): void;
  debug(message: string, meta?: Record<string, any>): void;
}
```

## Utility Types

### Response Builder

```typescript
export interface IResponseBuilder {
  success<T>(data: T, message?: string): IApiResponse<T>;
  error(message: string, error?: string): IErrorResponse;
  notFound(resource?: string): IErrorResponse;
  validation(errors: ValidationError[]): IErrorResponse;
}
```

### Environment Variables

```typescript
export interface IEnvironmentConfig {
  NODE_ENV: "development" | "production" | "test";
  PORT: number;
  CORS_ORIGIN: string;
  LOG_LEVEL: LogLevel;

  // Підготовка для майбутніх змінних
  // JWT_SECRET?: string;
  // DB_HOST?: string;
  // DB_PORT?: number;
}
```

## Validation Types (Підготовка)

```typescript
// Для майбутнього використання з class-validator
export interface IValidationError {
  field: string;
  message: string;
  value: any;
}

export interface IValidationResult {
  isValid: boolean;
  errors: IValidationError[];
}
```

## Server Lifecycle Types

```typescript
export interface IServerLifecycle {
  onStartup(): Promise<void>;
  onShutdown(): Promise<void>;
  onError(error: Error): void;
}

export interface IGracefulShutdown {
  enableGracefulShutdown(): void;
  shutdown(signal: string): Promise<void>;
}
```

## Extension Points for Future Features

### Authentication Types (Підготовка)

```typescript
// export interface IUser {
//   id: string;
//   email: string;
//   name: string;
//   role: UserRole;
// }

// export interface IJwtPayload {
//   userId: string;
//   email: string;
//   role: UserRole;
// }
```

### Database Types (Підготовка)

```typescript
// export interface IRepository<T> {
//   findById(id: string): Promise<T | null>;
//   create(data: Partial<T>): Promise<T>;
//   update(id: string, data: Partial<T>): Promise<T>;
//   delete(id: string): Promise<void>;
// }
```

## Type Guards

```typescript
export const isAppError = (error: any): error is AppError => {
  return error instanceof AppError;
};

export const isValidationError = (error: any): error is ValidationError => {
  return error.name === "ValidationError";
};
```

## Module Exports Structure

```typescript
// src/types/index.ts
export * from "./api.types";
export * from "./config.types";
export * from "./error.types";
export * from "./logger.types";
export * from "./response.types";
export * from "./validation.types";
```

Ця data model забезпечує міцний фундамент для розширення з повною типобезпекою та чіткими інтерфейсами для всіх майбутніх компонентів системи.
