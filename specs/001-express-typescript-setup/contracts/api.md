# API Contracts: Express TypeScript Basic Setup

## Base API Contract

All API responses follow this structure:

```typescript
interface IApiResponse<T = any> {
  success: boolean;
  message: string;
  data?: T;
  timestamp: string;
}

interface IErrorResponse {
  success: false;
  message: string;
  error?: string;
  timestamp: string;
}
```

## Health Check API

### GET /health

**Description**: Server health status check

**Request**: No parameters required

**Response**:

```typescript
interface IHealthResponse {
  status: "OK" | "ERROR";
  uptime: number;
  timestamp: string;
  version: string;
  environment: string;
}
```

**Example Response**:

```json
{
  "status": "OK",
  "uptime": 123.456,
  "timestamp": "2025-12-09T10:00:00.000Z",
  "version": "1.0.0",
  "environment": "development"
}
```

**Status Codes**:

- `200 OK` - Server is healthy
- `500 Internal Server Error` - Server has issues

## Error Handling Contract

### Standard Error Response

All errors follow this format:

```json
{
  "success": false,
  "message": "Human readable error message",
  "error": "Technical error details (development only)",
  "timestamp": "2025-12-09T10:00:00.000Z"
}
```

### HTTP Status Codes

- `200 OK` - Success
- `400 Bad Request` - Client error (validation, malformed request)
- `404 Not Found` - Resource not found
- `500 Internal Server Error` - Server error

### 404 Not Found

**Request**: Any non-existent endpoint

**Response**:

```json
{
  "success": false,
  "message": "Route not found: /nonexistent-endpoint",
  "timestamp": "2025-12-09T10:00:00.000Z"
}
```

## CORS Policy

**Allowed Origins**: Configurable via `CORS_ORIGIN` environment variable
**Allowed Methods**: `GET, POST, PUT, DELETE, OPTIONS`
**Allowed Headers**: `Content-Type, Authorization`
**Credentials**: Supported for future authentication

## Content-Type

**Request**: `application/json`
**Response**: `application/json; charset=utf-8`

## Future API Contracts (Preparation)

### Authentication Endpoints (Planned)

```typescript
// POST /auth/register
interface RegisterRequest {
  name: string;
  email: string;
  password: string;
  avatar?: string;
}

interface AuthResponse {
  user: IUserPublic;
  tokens: {
    accessToken: string;
    refreshToken: string;
  };
}

// POST /auth/login
interface LoginRequest {
  email: string;
  password: string;
}
```

### User Management (Planned)

```typescript
// GET /users/:id
interface UserResponse {
  id: string;
  name: string;
  email: string;
  avatar: string | null;
  createdAt: string;
}

// PUT /users/:id
interface UpdateUserRequest {
  name?: string;
  email?: string;
  avatar?: string;
}
```

## Request/Response Examples

### Successful Health Check

**Request**:

```http
GET /health HTTP/1.1
Host: localhost:3000
Accept: application/json
```

**Response**:

```http
HTTP/1.1 200 OK
Content-Type: application/json; charset=utf-8
Access-Control-Allow-Origin: *

{
  "status": "OK",
  "uptime": 456.789,
  "timestamp": "2025-12-09T10:05:30.123Z",
  "version": "1.0.0",
  "environment": "development"
}
```

### 404 Error Example

**Request**:

```http
GET /nonexistent HTTP/1.1
Host: localhost:3000
Accept: application/json
```

**Response**:

```http
HTTP/1.1 404 Not Found
Content-Type: application/json; charset=utf-8

{
  "success": false,
  "message": "Route not found: /nonexistent",
  "timestamp": "2025-12-09T10:05:30.123Z"
}
```

## Validation Contract (Future)

When validation is added, error responses will include:

```typescript
interface IValidationErrorResponse extends IErrorResponse {
  validationErrors: Array<{
    field: string;
    message: string;
    value: any;
  }>;
}
```

Example:

```json
{
  "success": false,
  "message": "Validation failed",
  "validationErrors": [
    {
      "field": "email",
      "message": "Email must be valid",
      "value": "invalid-email"
    }
  ],
  "timestamp": "2025-12-09T10:05:30.123Z"
}
```
