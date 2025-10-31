import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { ServicesContext } from './services-context';
import type { Services } from './services';
import { BehaviorSubject } from 'rxjs';
import App from './App';

describe('App', () => {
  it('renders counter and responds to interactions', () => {
    const subject = new BehaviorSubject(5);
    const mockIncrement = vi.fn(() => subject.next(subject.getValue() + 1));
    const mockDecrement = vi.fn(() => subject.next(subject.getValue() - 1));
    const mockReset = vi.fn(() => subject.next(0));

    const mockServices: Services = {
      counterSubject: {
        value$: subject.asObservable(),
        next: subject.next.bind(subject),
        getValue: subject.getValue.bind(subject),
        dispose: vi.fn(),
        increment: mockIncrement,
        decrement: mockDecrement,
        reset: mockReset,
      },
      dispose: vi.fn(),
    };

    render(
      <ServicesContext.Provider value={mockServices}>
        <App />
      </ServicesContext.Provider>
    );

    expect(screen.getByText('5')).toBeInTheDocument();

    fireEvent.click(screen.getByText('+1'));
    expect(mockIncrement).toHaveBeenCalled();

    fireEvent.click(screen.getByText('-1'));
    expect(mockDecrement).toHaveBeenCalled();

    fireEvent.click(screen.getByText('Reset'));
    expect(mockReset).toHaveBeenCalled();
  });
});

