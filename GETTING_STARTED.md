# Getting Started Guide

This guide will help you set up and run the MavsAI Monorepo Template on **Windows** or **macOS**.

## 📋 Table of Contents

- [Prerequisites](#prerequisites)
- [Initial Setup](#initial-setup)
- [Running the Project](#running-the-project)
- [Available Commands](#available-commands)
- [API Documentation](#api-documentation)
- [Project Structure](#project-structure)
- [Troubleshooting](#troubleshooting)

---

## 📦 Prerequisites

Before you begin, ensure you have the following installed:

### Required Software

1. **Node.js** (v18 or higher)
   - **Windows**: Download from [nodejs.org](https://nodejs.org/)
   - **macOS**:

     ```bash
     # Using Homebrew
     brew install node

     # Or download from nodejs.org
     ```

2. **npm** (comes with Node.js) or **yarn**

3. **NestJS CLI** (installed globally)

   ```bash
   npm install -g @nestjs/cli
   ```

4. **Git**
   - **Windows**: Download from [git-scm.com](https://git-scm.com/)
   - **macOS**:
     ```bash
     brew install git
     ```

### GitHub Token Setup (Required for @mavsai-ai packages)

You need to configure a GitHub Personal Access Token to access the private `@mavsai-ai` packages.

#### Windows Setup

1. **Create a GitHub Personal Access Token:**
   - Go to GitHub → Settings → Developer settings → Personal access tokens → Tokens (classic)
   - Click "Generate new token (classic)"
   - Select scopes: `read:packages`
   - Copy the token

2. **Set Environment Variable:**

   **Option A: PowerShell (Permanent)**

   ```powershell
   [System.Environment]::SetEnvironmentVariable('GITHUB_TOKEN', 'your_token_here', 'User')
   ```

   **Option B: Command Prompt (Current session only)**

   ```cmd
   set GITHUB_TOKEN=your_token_here
   ```

   **Option C: System Properties**
   - Right-click "This PC" → Properties → Advanced system settings
   - Environment Variables → New (under User variables)
   - Variable name: `GITHUB_TOKEN`
   - Variable value: `your_token_here`

3. **Restart your terminal** for changes to take effect.

#### macOS/Linux Setup

1. **Create a GitHub Personal Access Token** (same as Windows step 1)

2. **Set Environment Variable:**

   Add to your shell profile (`~/.bashrc`, `~/.zshrc`, or `~/.bash_profile`):

   ```bash
   export GITHUB_TOKEN=your_token_here
   ```

3. **Reload your shell:**
   ```bash
   source ~/.bashrc  # or ~/.zshrc
   ```

### Verify Setup

Check your Node.js and npm versions:

```bash
node --version  # Should be v18+
npm --version
nest --version
echo $GITHUB_TOKEN  # macOS/Linux
echo %GITHUB_TOKEN%  # Windows CMD
```

---

## 🚀 Initial Setup

### 1. Clone the Repository

```bash
git clone <repository-url>
cd Monorepo_FullStack_Template
```

### 2. Install Dependencies

```bash
npm install
```

This command will:

- Install root dependencies
- Install dependencies for both client and server (workspaces)
- Download all `@mavsai-ai` packages

**Note**: The server uses `@nestjs/swagger` which may show peer dependency warnings with NestJS 11.
This is expected and the package works correctly.

**If you encounter authentication errors**, verify your `GITHUB_TOKEN` is set correctly.

### 3. Verify Installation

Check that everything installed correctly:

```bash
# Check workspaces
npm ls --workspaces --depth=0

# Verify client dependencies
cd apps/client && npm ls react

# Verify server dependencies
cd ../server && npm ls @nestjs/core

# Return to root
cd ../..
```

---

## 🏃 Running the Project

You'll need **two terminal windows** (or tabs) to run both the client and server simultaneously.

### Terminal 1: Start the Client (Frontend)

```bash
npm run dev:client
```

The client will start at: **http://localhost:5173**

### Terminal 2: Start the Server (Backend)

```bash
npm run dev:server
```

The server will start at: **http://localhost:8000**

### What You Should See

- **Client**: A beautiful purple gradient page with "MavsAI Template" header
- **API Call**: The frontend automatically fetches and displays "Hi" from the backend
- **Console**: Server logs showing it's running and API docs location

---

## 🛠️ Available Commands

### Development Commands

| Command              | Description                         |
| -------------------- | ----------------------------------- |
| `npm run dev:client` | Start client dev server (port 5173) |
| `npm run dev:server` | Start server dev server (port 8000) |

### Build Commands

| Command                | Description                            |
| ---------------------- | -------------------------------------- |
| `npm run build`        | Lint, format check, and build all apps |
| `npm run build:client` | Build client only                      |
| `npm run build:server` | Build server only                      |
| `npm run build:all`    | Build all without validation           |

### Code Quality Commands

| Command                | Description                      |
| ---------------------- | -------------------------------- |
| `npm run lint`         | Lint all code in the monorepo    |
| `npm run lint:fix`     | Auto-fix linting issues          |
| `npm run lint:all`     | Lint all workspaces individually |
| `npm run format`       | Format all code with Prettier    |
| `npm run format:check` | Check if code is formatted       |
| `npm run format:all`   | Format all workspaces            |

### Testing Commands

| Command               | Description               |
| --------------------- | ------------------------- |
| `npm run test`        | Run all tests             |
| `npm run test:client` | Run client tests (Vitest) |
| `npm run test:server` | Run server tests (Jest)   |
| `npm run test:all`    | Run all workspace tests   |

### Validation Commands

| Command              | Description                                              |
| -------------------- | -------------------------------------------------------- |
| `npm run type-check` | Run TypeScript type checking                             |
| `npm run validate`   | Complete validation (lint + format + type-check + test)  |
| `npm run precommit`  | Pre-commit check (fix lint + format + type-check + test) |

### Maintenance Commands

| Command             | Description                                     |
| ------------------- | ----------------------------------------------- |
| `npm run clean`     | Clean build artifacts                           |
| `npm run clean:all` | Deep clean (remove all node_modules and builds) |

---

## 📚 API Documentation

The project includes **Swagger/OpenAPI** documentation for the backend API.

### Access API Documentation

1. Start the server:

   ```bash
   npm run dev:server
   ```

2. Open your browser:
   ```
   http://localhost:8000/api-docs
   ```

### Features

- **Interactive UI**: Test API endpoints directly from the browser
- **Auto-generated**: Updates automatically when you add new endpoints
- **Complete Documentation**: All endpoints, parameters, and responses

### Current Endpoints

- **GET /** - Returns "Hi" message

To add more endpoints, simply create controllers with `@Api` decorators, and they'll appear in the
documentation automatically.

---

## 📁 Project Structure

```
Monorepo_FullStack_Template/
├── apps/
│   ├── client/                 # React Frontend
│   │   ├── src/
│   │   │   ├── App.tsx        # Main component
│   │   │   ├── App.test.tsx   # Test file
│   │   │   ├── App.css        # Styles
│   │   │   └── main.tsx       # Entry point
│   │   ├── index.html         # HTML template
│   │   ├── vite.config.ts     # Vite configuration
│   │   └── package.json       # Client dependencies
│   │
│   └── server/                # NestJS Backend
│       ├── src/
│       │   ├── app.controller.ts      # API controller
│       │   ├── app.controller.spec.ts # Controller tests
│       │   ├── app.service.ts         # Business logic
│       │   ├── app.module.ts          # Root module
│       │   └── main.ts                # Entry point & Swagger config
│       ├── test/
│       │   └── app.e2e-spec.ts       # E2E tests
│       └── package.json              # Server dependencies
│
├── node_modules/              # Shared dependencies
├── package.json              # Root package & scripts
├── tsconfig.json             # Root TypeScript config
├── eslint.config.cjs         # ESLint config (@mavsai-ai)
├── .prettierrc.js            # Prettier config (@mavsai-ai)
├── .gitignore                # Git ignore rules
├── .npmrc                    # npm configuration (GitHub token)
├── README.md                 # Project overview
└── GETTING_STARTED.md        # This file
```

---

## 🔧 Troubleshooting

### Common Issues

#### 1. "Cannot find module '@mavsai-ai/...'"

**Solution**: Set up your GitHub token (see
[GitHub Token Setup](#github-token-setup-required-for-mavsai-ai-packages))

```bash
# Verify token is set
echo $GITHUB_TOKEN  # macOS/Linux
echo %GITHUB_TOKEN%  # Windows

# Re-install dependencies
npm install
```

#### 2. Port Already in Use

**Error**: `Port 8000 (or 5173) is already in use`

**Solution**:

**Windows:**

```powershell
# Find process using port 8000
netstat -ano | findstr :8000

# Kill process (replace PID with actual number)
taskkill /PID <PID> /F
```

**macOS/Linux:**

```bash
# Find and kill process using port 8000
lsof -ti:8000 | xargs kill -9

# Or for port 5173
lsof -ti:5173 | xargs kill -9
```

#### 3. Build Errors

**Error**: TypeScript or ESLint errors during build

**Solution**:

```bash
# Run type check
npm run type-check

# Fix linting issues
npm run lint:fix

# Format code
npm run format

# Try building again
npm run build
```

#### 4. React Import Errors

**Error**: `'React' refers to a UMD global`

**Solution**: Ensure you're using the correct import style:

```typescript
import * as React from 'react';
```

This is required by the `@mavsai-ai/tsconfig` configuration.

#### 5. npm Install Fails on Windows

**Error**: Permission errors or path too long

**Solution**:

```powershell
# Run PowerShell as Administrator
# Enable long paths
New-ItemProperty -Path "HKLM:\SYSTEM\CurrentControlSet\Control\FileSystem" -Name "LongPathsEnabled" -Value 1 -PropertyType DWORD -Force

# Or install dependencies with --legacy-peer-deps
npm install --legacy-peer-deps
```

#### 6. CORS Errors in Browser

**Error**: `Access-Control-Allow-Origin` error

**Solution**: The server is configured for `http://localhost:5173`. If you're using a different
port, update `apps/server/src/main.ts`:

```typescript
app.enableCors({
  origin: ['http://localhost:YOUR_PORT'],
  // ...
});
```

---

## 🎯 Next Steps

### Adding Your First Feature

1. **Backend**: Add a new endpoint in `apps/server/src/app.controller.ts`
2. **Frontend**: Add a component in `apps/client/src/`
3. **Test**: Add tests for your new features
4. **Validate**: Run `npm run validate` before committing

### Recommended Development Flow

```bash
# 1. Start development servers
npm run dev:client   # Terminal 1
npm run dev:server   # Terminal 2

# 2. Make your changes

# 3. Before committing
npm run precommit

# 4. Build for production
npm run build
```

### Learning Resources

- [NestJS Documentation](https://docs.nestjs.com/)
- [React Documentation](https://react.dev/)
- [Vite Documentation](https://vitejs.dev/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)

---

## 💡 Tips

### Windows-Specific Tips

- Use **PowerShell** or **Windows Terminal** for the best experience
- Consider installing **Windows Terminal** from Microsoft Store
- Use `Ctrl+C` to stop servers

### macOS-Specific Tips

- Use **iTerm2** for enhanced terminal experience
- Use `Cmd+C` to stop servers
- Consider using **nvm** (Node Version Manager) for managing Node versions

### General Tips

- Keep both servers running while developing
- The client has **hot reload** - changes appear instantly
- The server has **watch mode** - restarts on file changes
- Check the **Swagger docs** at http://localhost:8000/api-docs
- Run `npm run validate` before pushing code

---

## 📞 Support

If you encounter issues:

1. Check this troubleshooting guide
2. Review the [README.md](./README.md)
3. Check console logs for error messages
4. Verify all prerequisites are installed
5. Ensure GitHub token is configured correctly

---

**Happy Coding! 🚀**
