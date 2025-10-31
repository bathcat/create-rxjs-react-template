# {{PROJECT_NAME}}

A React + RxJS application with opinionated patterns for state management.

## Features

- **React 18** with TypeScript
- **RxJS** for reactive state management
- **@react-rxjs/core** for seamless React integration
- **Tailwind CSS** for styling
- **Vite** for fast development and building
- **Vitest** for testing
- **ESLint + Prettier** for code quality
- **Husky + lint-staged** for pre-commit hooks
- **PersistentSubject** pattern for localStorage integration

## Getting Started

```bash
bun install
bun dev
```

Open [http://localhost:5173](http://localhost:5173) to view it in the browser.

## Available Scripts

- `bun dev` - Start development server
- `bun build` - Build for production
- `bun preview` - Preview production build
- `bun test` - Run tests
- `bun lint` - Lint code
- `bun format` - Format code with Prettier

## Architecture Patterns

### State Management

This template follows the **Subject + Services** pattern from sound-mound:

1. **Subjects**: RxJS `BehaviorSubject` or `PersistentSubject` for state
2. **Services**: Factory function that builds and wires all subjects
3. **Hooks**: React hooks that bind observables to components
4. **Context**: React Context provides services to the component tree

### Counter Example

The included counter demonstrates:

- `PersistentSubject` for localStorage persistence
- `bind()` from `@react-rxjs/core` with `useMemo` for optimal subscriptions
- Services pattern for dependency injection
- Hot Module Replacement (HMR) support

**Note on StrictMode**: This template disables React's StrictMode to avoid subscription timing issues. In development, StrictMode deliberately double-mounts components, which can cause subscription setup/teardown cycles that interfere with the `bind()` pattern.

### Adding New State

1. Create a new subject in `src/state/`:

```typescript
import { BehaviorSubject, Observable } from 'rxjs';

export interface MySubject {
  value$: Observable<MyValue>;
  setValue: (value: MyValue) => void;
}

export const MySubject = (): MySubject => {
  const subject = new BehaviorSubject<MyValue>(initialValue);

  return {
    value$: subject.asObservable(),
    setValue: (value) => subject.next(value),
  };
};
```

2. Add to `services.ts`:

```typescript
export interface Services {
  // ... existing
  mySubject: MySubjectType;
}

export const buildServices = (): Services => {
  const mySubject = MySubject();

  return {
    // ... existing
    mySubject,
    dispose: () => {
      // ... existing
      // Add disposal if needed
    },
  };
};
```

3. Create a hook in `src/hooks/`:

```typescript
import { useServices } from './use-services';
import { useMemo } from 'react';
import { bind } from '@react-rxjs/core';

export const useMyValue = () => {
  const services = useServices();
  const subject = services.mySubject;

  const [useValueInternal] = useMemo(
    () => bind(subject.value$, subject.getValue()),
    [subject]
  );

  const value = useValueInternal();

  return {
    value,
    setValue: subject.setValue,
  };
};
```

**Pattern Explanation**: Using `bind()` with `useMemo` ensures that each subject gets its own shared subscription that's created once and reused. The `useMemo` dependency on `subject` means the binding is stable as long as the subject instance doesn't change (which it shouldn't, since services are singletons).

## Styling with Tailwind & Shadcn

This template includes Tailwind CSS. For rich component libraries, consider adding [shadcn/ui](https://ui.shadcn.com/):

```bash
bunx shadcn-ui@latest init
```

## Testing

Tests use Vitest with `@testing-library/react`. See `src/App.test.tsx` for an example of testing components with mocked services.

```bash
bun test
```

## Learn More

- [RxJS Documentation](https://rxjs.dev/)
- [react-rxjs](https://react-rxjs.org/)
- [React Documentation](https://react.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Vite](https://vitejs.dev/)

## License

MIT
