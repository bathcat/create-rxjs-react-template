import { useContext } from 'react';
import { ServicesContext } from '../services-context';
import type { Services } from '../services';

export const useServices = (): Services => {
  const services = useContext(ServicesContext);

  if (!services) {
    throw new Error('useServices must be used within a ServicesContext.Provider');
  }

  return services;
};

