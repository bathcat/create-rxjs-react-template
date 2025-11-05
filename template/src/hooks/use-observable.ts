import { useMemo } from 'react';
import { bind } from '@react-rxjs/core';
import type { Observable } from 'rxjs';

export const useObservable = <T>(
  observable$: Observable<T>,
  defaultValue: T
): T => {
  const [useInternal] = useMemo(
    () => bind(observable$, defaultValue),
    [observable$, defaultValue]
  );

  return useInternal();
};

