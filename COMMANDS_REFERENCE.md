# Commands Reference

Quick reference for all available commands in the monorepo.

## 🚀 Development

Start your development servers:

```bash
# Start frontend (Terminal 1)
npm run dev:client              # → http://localhost:5173

# Start backend (Terminal 2)
npm run dev:server              # → http://localhost:8000
                                # → API Docs: http://localhost:8000/api-docs
``` 

## 🏗️ Build

Build your applications for production:

```bash
npm run build                   # Lint + format check + build all
npm run build:all               # Build all (skip validation)
npm run build:client            # Build frontend only
npm run build:server            # Build backend only
```

## 🎨 Code Quality

Lint and format your code:

```bash
npm run lint                    # Lint all code
npm run lint:fix                # Fix linting issues automatically
npm run lint:all                # Lint each workspace

npm run format                  # Format all code
npm run format:check            # Check formatting
npm run format:all              # Format each workspace
```

## 🧪 Testing

Run your test suites:

```bash
npm run test                    # Run all tests
npm run test:client             # Run frontend tests (Vitest)
npm run test:server             # Run backend tests (Jest)
npm run test:all                # Run all workspace tests
```

## ✅ Validation

Validate your code before committing:

```bash
npm run type-check              # TypeScript type checking
npm run validate                # Lint + format check + type-check + test
npm run precommit               # Fix lint + format + type-check + test
```

## 🧹 Maintenance

Clean up build artifacts:

```bash
npm run clean                   # Clean build artifacts
npm run clean:all               # Remove all node_modules and builds
```

## 📊 Recommended Workflows

### Daily Development

```bash
# 1. Start servers
npm run dev:client              # Terminal 1
npm run dev:server              # Terminal 2

# 2. Make changes (both auto-reload)

# 3. Before committing
npm run precommit
```

### Before Committing

```bash
npm run precommit               # Fixes lint, formats, checks types, runs tests
```

or step by step:

```bash
npm run lint:fix                # Fix linting issues
npm run format                  # Format code
npm run type-check              # Check TypeScript
npm run test                    # Run tests
```

### Complete Validation

```bash
npm run validate                # Full CI-like validation
```

This runs:

1. ✓ Lint check
2. ✓ Format check
3. ✓ TypeScript check
4. ✓ All tests

### Production Build

```bash
npm run build                   # Validates and builds
```

This runs:

1. ✓ Lint check
2. ✓ Format check
3. ✓ Build client
4. ✓ Build server

### Clean Slate

```bash
npm run clean:all               # Remove all build artifacts and dependencies
npm install                     # Fresh install
npm run dev:client              # Test client
npm run dev:server              # Test server
```

## 🎯 Quick Tips

### Speed Up Development

```bash
# Start only what you need
npm run dev:client              # Frontend only
npm run dev:server              # Backend only
```

### Fix Common Issues

```bash
# Format and lint issues
npm run lint:fix && npm run format

# TypeScript errors
npm run type-check

# Build errors
npm run clean && npm run build:all
```

### Test Specific Apps

```bash
# Client tests with UI
cd apps/client
npm run test:ui

# Server tests with coverage
cd apps/server
npm run test:cov
```

## 📦 Workspace Commands

Run commands in specific workspaces:

```bash
# Client workspace
npm run <script> --workspace=apps/client

# Server workspace
npm run <script> --workspace=apps/server
```

Example:

```bash
npm run lint --workspace=apps/client
npm run test --workspace=apps/server
```

## 🔍 Troubleshooting Commands

### Check Dependencies

```bash
npm ls --workspaces --depth=0   # List workspace dependencies
npm outdated                    # Check for outdated packages
```

### Verify Setup

```bash
node --version                  # Check Node.js version
npm --version                   # Check npm version
nest --version                  # Check NestJS CLI
echo $GITHUB_TOKEN              # Check token (macOS/Linux)
echo %GITHUB_TOKEN%             # Check token (Windows)
```

### Port Conflicts

**Windows:**

```powershell
netstat -ano | findstr :8000    # Find process on port 8000
taskkill /PID <PID> /F          # Kill process
```

**macOS/Linux:**

```bash
lsof -ti:8000 | xargs kill -9   # Kill process on port 8000
lsof -ti:5173 | xargs kill -9   # Kill process on port 5173
```

## 📚 Learn More

- [GETTING_STARTED.md](./GETTING_STARTED.md) - Complete setup guide
- [README.md](./README.md) - Project overview
- [API_DOCUMENTATION.md](./API_DOCUMENTATION.md) - API docs guide

---

**Pro Tip**: Create aliases for frequently used commands in your shell profile!

```bash
# ~/.bashrc or ~/.zshrc
alias dev-client="npm run dev:client"
alias dev-server="npm run dev:server"
alias validate="npm run validate"
alias fix="npm run lint:fix && npm run format"
```
