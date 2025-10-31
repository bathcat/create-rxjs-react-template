import { createRoot } from 'react-dom/client';
import { ServicesContext } from './services-context';
import { useServicesProvider } from './hooks/use-services-provider';
import App from './App';
import './index.css';

function Root() {
  const { services, buildServices } = useServicesProvider();
  
  if (!services) {
    buildServices();
    return null;
  }
  
  return (
    <ServicesContext.Provider value={services}>
      <App />
    </ServicesContext.Provider>
  );
}

createRoot(document.getElementById('root')!).render(
  <Root />
);

