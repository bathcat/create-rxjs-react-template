# create-rxjs-react-template

Opinionated template for creating React + RxJS applications with best practices.

## Usage

```bash
bun x create-rxjs-react-template my-app
cd my-app
bun install
bun x husky init
git init
bun dev
```

Or with npm:

```bash
npx create-rxjs-react-template my-app
cd my-app
npm install
npx husky init
git init
npm run dev
```

## What's Included

### Core Stack
- **React 18** with TypeScript
- **RxJS 7** for reactive state management
- **@react-rxjs/core** for React integration
- **Tailwind CSS** for styling
- **Vite** for development and building
- **Vitest** for testing

### Tooling
- **ESLint** with TypeScript support
- **Prettier** for code formatting
- **Husky** for git hooks
- **lint-staged** for pre-commit linting
- **Bun** package manager support

### Patterns

The template includes several architectural patterns from [sound-mound](https://github.com/user/sound-mound):

#### Services Pattern
- Centralized dependency injection via React Context
- Hot Module Replacement (HMR) support
- Proper cleanup and disposal

#### State Management
- **PersistentSubject**: RxJS subjects with automatic localStorage persistence
- **ValueStore**: Type-safe localStorage abstraction with validation
- **bindBehavior**: Thin wrapper around react-rxjs for cleaner hooks

#### Type Safety
- **Branded types**: Domain-specific type safety
- **ClassLike**: Factory pattern for cleaner APIs

### Example Counter

The template includes a working counter that demonstrates:
- State persisted in localStorage
- RxJS subject with increment/decrement/reset
- React hooks binding observables
- Component testing with mocked services

## Architecture

```
src/
├── state/          # RxJS subjects for state management
├── hooks/          # React hooks for accessing state
├── utils/          # Utilities (PersistentSubject, ValueStore)
├── types/          # TypeScript type definitions
├── services.ts     # Dependency injection container
└── App.tsx         # React components
```

## Development

### Build the CLI

```bash
bun install
bun run build
```

### Test Locally

```bash
bun run build
bun dist/cli.js test-app
cd test-app
bun install
bun dev
```

### Publish

```bash
npm publish
```

## Philosophy

This template is **strictly opinionated**. It captures patterns that work well for single-page applications with complex state management needs. If you want different patterns, fork it and make it your own.

## Learn More

- [RxJS Documentation](https://rxjs.dev/)
- [react-rxjs](https://react-rxjs.org/)
- [Sound-mound Architecture](https://github.com/user/sound-mound/docs/architecture.md)

## License

MIT

