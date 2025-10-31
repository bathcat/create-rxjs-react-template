import { useServices } from './use-services';
import { useMemo } from 'react';
import { bind } from '@react-rxjs/core';

export const useCounter = () => {
  const services = useServices();
  const subject = services.counterSubject;
  
  const [useCountInternal] = useMemo(
    () => bind(subject.value$, subject.getValue()),
    [subject]
  );
  
  const count = useCountInternal();

  return {
    count,
    increment: subject.increment,
    decrement: subject.decrement,
    reset: subject.reset,
  };
};

