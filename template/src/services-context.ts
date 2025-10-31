import { createContext } from 'react';
import type { Services as ServicesType } from './services';

export const ServicesContext = createContext<ServicesType | null>(null);

