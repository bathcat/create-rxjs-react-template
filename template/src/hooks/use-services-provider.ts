import { useEffect, useState, useRef, useCallback } from 'react';
import { buildServices as buildServicesImpl } from '../services';
import type { Services } from '../services';

interface UseServicesProvider {
  services: Services | null;
  buildServices: () => void;
}

export const useServicesProvider = (): UseServicesProvider => {
  const [services, setServices] = useState<Services | null>(null);
  const servicesRef = useRef<Services | null>(null);

  const buildServices = useCallback(() => {
    const newServices = buildServicesImpl();
    servicesRef.current = newServices;
    setServices(newServices);
  }, []);

  useEffect(() => {
    return () => {
      if (servicesRef.current) {
        servicesRef.current.dispose();
        servicesRef.current = null;
      }
    };
  }, []);

  useEffect(() => {
    if (import.meta.hot && services) {
      const handleHMRDispose = () => {
        if (servicesRef.current) {
          servicesRef.current.dispose();
          servicesRef.current = null;
        }
      };

      const handleHMRAccept = () => {
        buildServices();
      };

      import.meta.hot.dispose(handleHMRDispose);
      import.meta.hot.accept(handleHMRAccept);
    }
  }, [services, buildServices]);

  return {
    services,
    buildServices,
  };
};

