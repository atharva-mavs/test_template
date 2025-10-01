# MavsAI Monorepo Template

A minimal fullstack starter template built with NestJS and React, following MavsAI company standards
and best practices.

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Terminal 1: Start client
npm run dev:client

# Terminal 2: Start server
npm run dev:server
```

- **Client**: http://localhost:5173
- **Server**: http://localhost:8000
- **API Docs**: http://localhost:8000/api-docs

📖 **For detailed setup instructions**, see [GETTING_STARTED.md](./GETTING_STARTED.md)

---

## 🎯 Features

- **Monorepo Structure**: Organized workspace with separate client and server applications
- **Company Standards**: Integrated `@mavsai-ai/tsconfig`, `@mavsai-ai/eslint-config`, and
  `@mavsai-ai/prettier-config`
- **TypeScript**: Full TypeScript support with strict type checking
- **Modern Stack**:
  - Backend: NestJS with Express
  - Frontend: React 19 with Vite
  - Styling: Modern CSS with responsive design
- **API Documentation**: Swagger/OpenAPI documentation at `/api-docs`
- **Minimal Setup**: One API endpoint and one component to get you started
- **Code Quality**: ESLint, Prettier, and TypeScript configurations enforced
- **Testing**: Vitest for client, Jest for server

---

## 📁 Project Structure

```
monorepo-template/
├── apps/
│   ├── client/          # React frontend application
│   │   ├── src/
│   │   │   ├── App.tsx     # Main application component
│   │   │   ├── App.test.tsx # Single test file
│   │   │   ├── App.css      # Styles
│   │   │   └── main.tsx    # Application entry point
│   │   └── tsconfig.json  # TypeScript configuration
│   └── server/           # NestJS backend application
│       ├── src/
│       │   ├── app.controller.ts      # Single controller
│       │   ├── app.controller.spec.ts # Single test file
│       │   ├── app.service.ts         # Service layer
│       │   ├── app.module.ts          # Root module
│       │   └── main.ts                # Entry + Swagger config
│       └── tsconfig.json  # TypeScript configuration
├── package.json          # Root package.json with workspaces
├── tsconfig.json         # Root TypeScript configuration
├── README.md             # This file
└── GETTING_STARTED.md    # Detailed setup guide
```

---

## 🛠️ Available Commands

### Development

| Command              | Description                         |
| -------------------- | ----------------------------------- |
| `npm run dev:client` | Start client dev server (port 5173) |
| `npm run dev:server` | Start server dev server (port 8000) |

### Build

| Command                | Description                            |
| ---------------------- | -------------------------------------- |
| `npm run build`        | Lint, format check, and build all apps |
| `npm run build:client` | Build client only                      |
| `npm run build:server` | Build server only                      |
| `npm run build:all`    | Build all without validation           |

### Code Quality

| Command                | Description                   |
| ---------------------- | ----------------------------- |
| `npm run lint`         | Lint all code                 |
| `npm run lint:fix`     | Auto-fix linting issues       |
| `npm run format`       | Format all code with Prettier |
| `npm run format:check` | Check code formatting         |

### Testing

| Command               | Description               |
| --------------------- | ------------------------- |
| `npm run test`        | Run all tests             |
| `npm run test:client` | Run client tests (Vitest) |
| `npm run test:server` | Run server tests (Jest)   |

### Validation

| Command              | Description                             |
| -------------------- | --------------------------------------- |
| `npm run type-check` | Run TypeScript type checking            |
| `npm run validate`   | Lint + format check + type-check + test |
| `npm run precommit`  | Fix lint + format + type-check + test   |

### Maintenance

| Command             | Description                          |
| ------------------- | ------------------------------------ |
| `npm run clean`     | Clean build artifacts                |
| `npm run clean:all` | Deep clean (remove all node_modules) |

---

## 📡 API Documentation

The project includes **Swagger/OpenAPI** documentation:

1. Start the server: `npm run dev:server`
2. Open: http://localhost:8000/api-docs

### Current Endpoints

- **GET /** - Returns "Hi" message

The Swagger UI provides:

- Interactive API testing
- Automatic documentation
- Request/response schemas

---

## 🎨 Frontend Features

The client application demonstrates:

- **Simple API Call**: Fetches message from backend on load
- **Modern React**: Functional components with hooks
- **TypeScript Integration**: Full type safety
- **Responsive Design**: Clean and minimal UI
- **Error Handling**: Loading states and error messages

---

## 🧪 Testing

The template includes one test per application:

```bash
# Run all tests
npm run test

# Run client tests (Vitest)
npm run test:client

# Run server tests (Jest)
npm run test:server
```

---

## 📝 Code Quality

The template enforces code quality through:

1. **ESLint**: Linting rules from `@mavsai-ai/eslint-config`
2. **Prettier**: Code formatting from `@mavsai-ai/prettier-config`
3. **TypeScript**: Strict type checking from `@mavsai-ai/tsconfig`

### Before Committing

Run the precommit check to ensure code quality:

```bash
npm run precommit
```

This will:

1. Fix linting issues
2. Format code
3. Check types
4. Run all tests

---

## 🚀 Deployment

### Build for Production

```bash
npm run build
```

This will:

1. Lint all code
2. Check formatting
3. Run type checking
4. Build both client and server

### Individual Builds

```bash
# Build client
npm run build:client

# Build server
npm run build:server
```

### Start Production Server

```bash
cd apps/server
npm run start:prod
```

---

## 📚 Documentation

- **[GETTING_STARTED.md](./GETTING_STARTED.md)** - Complete setup guide for Windows and macOS
  - Prerequisites and GitHub token setup
  - Installation instructions
  - Running the project
  - Troubleshooting guide
- **[API_DOCUMENTATION.md](./API_DOCUMENTATION.md)** - API documentation guide
  - Using Swagger/OpenAPI
  - Adding new endpoints
  - Best practices for API docs
- **[COMMANDS_REFERENCE.md](./COMMANDS_REFERENCE.md)** - Quick reference for all commands
  - Development workflows
  - Code quality commands
  - Testing and validation

---

## 🔧 Configuration

### Company Standards Integration

This template uses MavsAI's configuration packages:

- **`@mavsai-ai/tsconfig`**: TypeScript configuration with strict settings
- **`@mavsai-ai/eslint-config`**: ESLint rules for code quality
- **`@mavsai-ai/prettier-config`**: Code formatting standards

### Environment Setup

You need a GitHub Personal Access Token to access `@mavsai-ai` packages:

1. Create token at: GitHub → Settings → Developer settings → Personal access tokens
2. Select scope: `read:packages`
3. Set environment variable:
   - **Windows**: `set GITHUB_TOKEN=your_token`
   - **macOS/Linux**: `export GITHUB_TOKEN=your_token`

See [GETTING_STARTED.md](./GETTING_STARTED.md) for detailed instructions.

---

## 🤝 Contributing

1. Follow the established code style (enforced by ESLint/Prettier)
2. Write TypeScript with strict typing
3. Add tests for new features
4. Run `npm run precommit` before committing
5. Update documentation as needed

---

## 📄 License

This template follows MavsAI company standards and is intended for internal use.

---

**Built with ❤️ by MavsAI Team**
