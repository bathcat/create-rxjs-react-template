import { useServices } from './use-services';
import { useObservable } from './use-observable';

export const useCounter = () => {
  const services = useServices();
  const subject = services.counterSubject;

  const count = useObservable(subject.value$, subject.getValue());

  return {
    count,
    increment: subject.increment,
    decrement: subject.decrement,
    reset: subject.reset,
  };
};

