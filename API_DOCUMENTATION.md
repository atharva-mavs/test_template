# API Documentation Guide

This document explains how to use and extend the API documentation in this project.

## 📚 Overview

The backend API uses **Swagger/OpenAPI** for automatic documentation generation. This provides an
interactive interface where you can explore and test all API endpoints.

## 🚀 Accessing the API Documentation

### 1. Start the Server

```bash
npm run dev:server
```

### 2. Open the Swagger UI

Navigate to: **http://localhost:8000/api-docs**

You'll see an interactive API documentation interface with:

- All available endpoints
- Request/response schemas
- Interactive "Try it out" buttons
- Example responses

## 📖 Current Endpoints

### GET /

**Description**: Returns a simple greeting message

**Response**: `Hi` (plain text)

**Example**:

```bash
curl http://localhost:8000
# Response: Hi
```

## 🛠️ Adding New Endpoints

### Step 1: Create/Update Controller

```typescript
// apps/server/src/app.controller.ts
import { Controller, Get, Post, Body } from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiTags, ApiBody } from '@nestjs/swagger';

@ApiTags('app') // Groups endpoints in Swagger UI
@Controller()
export class AppController {
  @Get()
  @ApiOperation({ summary: 'Get welcome message' })
  @ApiResponse({ status: 200, description: 'Returns a simple greeting' })
  getHello(): string {
    return 'Hi';
  }

  // Example: Add a new endpoint
  @Post('echo')
  @ApiOperation({ summary: 'Echo back the input' })
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        message: { type: 'string' },
      },
    },
  })
  @ApiResponse({ status: 200, description: 'Returns the echoed message' })
  echo(@Body() body: { message: string }): { echo: string } {
    return { echo: body.message };
  }
}
```

### Step 2: Test in Swagger UI

1. Restart the server (or it will auto-restart in watch mode)
2. Refresh the Swagger UI
3. Your new endpoint will appear automatically
4. Click "Try it out" to test it

## 🎨 Swagger Configuration

The Swagger configuration is in `apps/server/src/main.ts`:

```typescript
// Swagger/OpenAPI Configuration
const config = new DocumentBuilder()
  .setTitle('MavsAI Template API')
  .setDescription('A minimal fullstack starter template API')
  .setVersion('1.0')
  .addTag('app')
  .build();

const document = SwaggerModule.createDocument(app, config);
SwaggerModule.setup('api-docs', app, document);
```

### Customizing Swagger

You can customize the documentation by:

**Adding Authentication**:

```typescript
.addBearerAuth()
```

**Adding Server URLs**:

```typescript
.addServer('http://localhost:8000', 'Development')
.addServer('https://api.mycompany.com', 'Production')
```

**Adding Contact Info**:

```typescript
.setContact('MavsAI Team', 'https://mavsai.com', 'support@mavsai.com')
```

## 📝 Swagger Decorators

### Controller-level Decorators

```typescript
@ApiTags('users') // Groups endpoints in Swagger
@Controller('users')
export class UsersController {}
```

### Method-level Decorators

```typescript
@ApiOperation({ summary: 'Description of what this endpoint does' })
@ApiResponse({ status: 200, description: 'Success response description' })
@ApiResponse({ status: 404, description: 'Not found' })
@Get(':id')
getUser(@Param('id') id: string) {}
```

### Parameter Decorators

```typescript
@ApiParam({ name: 'id', description: 'User ID' })
@ApiQuery({ name: 'limit', required: false, type: Number })
@ApiBody({ type: CreateUserDto })
```

## 🔍 Advanced: Using DTOs for Better Documentation

Create Data Transfer Objects (DTOs) for better schema documentation:

```typescript
// apps/server/src/dtos/user.dto.ts
import { ApiProperty } from '@nestjs/swagger';

export class CreateUserDto {
  @ApiProperty({ description: 'User name', example: 'John Doe' })
  name: string;

  @ApiProperty({ description: 'User email', example: 'john@example.com' })
  email: string;

  @ApiProperty({ description: 'User age', minimum: 0, maximum: 150 })
  age: number;
}

// Use in controller
@Post()
@ApiBody({ type: CreateUserDto })
createUser(@Body() dto: CreateUserDto) {
  return dto;
}
```

## 📊 Response Schema Examples

### Simple Response

```typescript
@ApiResponse({
  status: 200,
  description: 'Success',
  schema: {
    type: 'object',
    properties: {
      message: { type: 'string' },
      timestamp: { type: 'number' }
    }
  }
})
```

### Array Response

```typescript
@ApiResponse({
  status: 200,
  description: 'List of users',
  schema: {
    type: 'array',
    items: {
      type: 'object',
      properties: {
        id: { type: 'number' },
        name: { type: 'string' }
      }
    }
  }
})
```

## 🌐 Testing Endpoints

### From Swagger UI

1. Click on an endpoint to expand it
2. Click "Try it out"
3. Fill in parameters/body
4. Click "Execute"
5. See the response below

### From Command Line (curl)

```bash
# GET request
curl http://localhost:8000/

# POST request with JSON
curl -X POST http://localhost:8000/echo \
  -H "Content-Type: application/json" \
  -d '{"message":"Hello"}'
```

### From Frontend

```typescript
// apps/client/src/App.tsx
const response = await fetch('http://localhost:8000');
const data = await response.text();
```

## 📦 Exporting API Documentation

### Export OpenAPI JSON

Access the raw OpenAPI specification at:

```
http://localhost:8000/api-docs-json
```

This can be used with:

- API testing tools (Postman, Insomnia)
- API gateways
- Code generators
- Documentation generators

### Save OpenAPI Spec

```bash
curl http://localhost:8000/api-docs-json > openapi.json
```

## 🔒 Securing API Documentation

For production, you might want to protect the Swagger UI:

```typescript
// apps/server/src/main.ts
if (process.env.NODE_ENV !== 'production') {
  // Only enable Swagger in development
  SwaggerModule.setup('api-docs', app, document);
}
```

Or add authentication:

```typescript
import { basicAuth } from 'express-basic-auth';

if (process.env.NODE_ENV === 'production') {
  app.use(
    '/api-docs',
    basicAuth({
      users: { admin: 'secret' },
      challenge: true,
    }),
  );
}
```

## 📖 Resources

- [NestJS Swagger Documentation](https://docs.nestjs.com/openapi/introduction)
- [OpenAPI Specification](https://swagger.io/specification/)
- [Swagger UI Documentation](https://swagger.io/docs/open-source-tools/swagger-ui/usage/configuration/)

## 💡 Best Practices

1. **Always add `@ApiOperation`** to describe what the endpoint does
2. **Document all responses** including error cases
3. **Use DTOs** for complex request/response bodies
4. **Add examples** to make the API easier to understand
5. **Group related endpoints** using `@ApiTags`
6. **Keep descriptions clear** and concise
7. **Update documentation** when changing endpoints

## 🎯 Quick Checklist

When adding a new endpoint:

- [ ] Add `@ApiOperation` with clear summary
- [ ] Add `@ApiResponse` for success case
- [ ] Add `@ApiResponse` for error cases
- [ ] Document parameters with `@ApiParam`, `@ApiQuery`, or `@ApiBody`
- [ ] Add `@ApiTags` to group the endpoint
- [ ] Test in Swagger UI
- [ ] Update this documentation if adding new features

---

**Happy API Building! 🚀**
