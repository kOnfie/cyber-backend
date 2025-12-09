# TypeScript Interfaces Contract

## Core Application Interfaces

### Configuration Interface

```typescript
export interface IAppConfig {
  readonly port: number;
  readonly nodeEnv: "development" | "production" | "test";
  readonly corsOrigin: string;
  readonly logLevel: "error" | "warn" | "info" | "debug";

  // Methods
  isDevelopment(): boolean;
  isProduction(): boolean;
  isTest(): boolean;
}
```

### Application Interface

```typescript
export interface IApplication {
  getApp(): Express;
  start(): Promise<void>;
  stop(): Promise<void>;
}
```

## HTTP Interfaces

### Base Controller Interface

```typescript
export interface IController {
  // Marker interface for all controllers
}

export abstract class BaseController implements IController {
  protected sendSuccess<T>(res: Response, data: T, message?: string, statusCode?: number): void;

  protected sendError(res: Response, message: string, statusCode?: number, error?: string): void;
}
```

### Request/Response Types

```typescript
// Standard API Response
export interface IApiResponse<T = any> {
  success: true;
  message: string;
  data: T;
  timestamp: string;
}

// Error Response
export interface IErrorResponse {
  success: false;
  message: string;
  error?: string;
  timestamp: string;
}

// Health Check Response
export interface IHealthResponse {
  status: "OK" | "ERROR";
  uptime: number;
  timestamp: string;
  version: string;
  environment: string;
}
```

## Error Handling Interfaces

### Custom Error Interface

```typescript
export interface IAppError {
  name: string;
  message: string;
  statusCode: number;
  isOperational: boolean;
  stack?: string;
}

export enum ErrorType {
  VALIDATION = "VALIDATION_ERROR",
  NOT_FOUND = "NOT_FOUND",
  UNAUTHORIZED = "UNAUTHORIZED",
  FORBIDDEN = "FORBIDDEN",
  INTERNAL = "INTERNAL_ERROR",
  BAD_REQUEST = "BAD_REQUEST",
}
```

### Error Handler Interface

```typescript
export interface IErrorHandler {
  handleError(error: Error, req: Request, res: Response, next: NextFunction): void;

  handleNotFound(req: Request, res: Response, next: NextFunction): void;
}
```

## Logging Interfaces

### Logger Interface

```typescript
export interface ILogger {
  error(message: string, meta?: Record<string, any>): void;
  warn(message: string, meta?: Record<string, any>): void;
  info(message: string, meta?: Record<string, any>): void;
  debug(message: string, meta?: Record<string, any>): void;
}

export interface ILogEntry {
  level: "error" | "warn" | "info" | "debug";
  message: string;
  timestamp: string;
  requestId?: string;
  metadata?: Record<string, any>;
}
```

## Utility Interfaces

### Response Builder Interface

```typescript
export interface IResponseBuilder {
  success<T>(data: T, message?: string): IApiResponse<T>;
  error(message: string, statusCode?: number, error?: string): IErrorResponse;
  notFound(resource?: string): IErrorResponse;
  health(status: "OK" | "ERROR", uptime: number): IHealthResponse;
}
```

### Router Interface

```typescript
export interface IRouterConfig {
  prefix?: string;
  middlewares?: RequestHandler[];
}

export interface IRouter {
  setupRoutes(): void;
  getRouter(): Router;
}
```

## Middleware Interfaces

### Base Middleware Interface

```typescript
export interface IMiddleware {
  handle: RequestHandler;
}

export interface IErrorMiddleware {
  handle: ErrorRequestHandler;
}
```

### Request Extensions

```typescript
declare global {
  namespace Express {
    interface Request {
      startTime?: number;
      requestId?: string;
      // Future auth extensions:
      // user?: IUser;
      // permissions?: IPermission[];
    }
  }
}
```

## Service Interfaces (Future Preparation)

### Base Service Interface

```typescript
export interface IService {
  // Marker interface for all services
}

// Future auth services
export interface IAuthService extends IService {
  // register(userData: IRegisterRequest): Promise<IUser>;
  // login(credentials: ILoginRequest): Promise<IAuthResponse>;
  // validateToken(token: string): Promise<IUser>;
}

export interface IUserService extends IService {
  // findById(id: string): Promise<IUser | null>;
  // create(userData: ICreateUserRequest): Promise<IUser>;
  // update(id: string, userData: IUpdateUserRequest): Promise<IUser>;
  // delete(id: string): Promise<void>;
}
```

## Validation Interfaces (Future)

```typescript
export interface IValidator<T> {
  validate(data: unknown): Promise<T>;
  validatePartial(data: unknown): Promise<Partial<T>>;
}

export interface IValidationError {
  field: string;
  message: string;
  value: any;
}

export interface IValidationResult<T> {
  isValid: boolean;
  data?: T;
  errors: IValidationError[];
}
```

## Repository Interfaces (Future)

```typescript
export interface IRepository<T, ID = string> {
  findById(id: ID): Promise<T | null>;
  findAll(): Promise<T[]>;
  create(data: Omit<T, "id">): Promise<T>;
  update(id: ID, data: Partial<T>): Promise<T>;
  delete(id: ID): Promise<void>;
}

export interface IUserRepository extends IRepository<IUser> {
  // findByEmail(email: string): Promise<IUser | null>;
}
```

## Type Guards

```typescript
export const isAppError = (error: any): error is IAppError => {
  return error && typeof error.statusCode === "number" && typeof error.isOperational === "boolean";
};

export const isApiResponse = <T>(obj: any): obj is IApiResponse<T> => {
  return obj && typeof obj.success === "boolean" && obj.success === true && typeof obj.message === "string";
};

export const isErrorResponse = (obj: any): obj is IErrorResponse => {
  return obj && typeof obj.success === "boolean" && obj.success === false && typeof obj.message === "string";
};
```

## Generic Utility Types

```typescript
// API Response wrapper
export type ApiResult<T> = IApiResponse<T> | IErrorResponse;

// Async function result
export type AsyncResult<T, E = Error> = Promise<T | E>;

// Partial update type
export type UpdateData<T> = Partial<Omit<T, "id" | "createdAt" | "updatedAt">>;

// Environment configuration
export type Environment = "development" | "production" | "test";

// HTTP Methods
export type HttpMethod = "GET" | "POST" | "PUT" | "DELETE" | "PATCH" | "OPTIONS";
```

## Module Export Structure

```typescript
// src/types/index.ts
export * from "./api.types";
export * from "./config.types";
export * from "./error.types";
export * from "./logger.types";
export * from "./response.types";
export * from "./service.types";
export * from "./validation.types";
export * from "./repository.types";

// Type guards
export * from "./guards";

// Utility types
export * from "./utils.types";
```
