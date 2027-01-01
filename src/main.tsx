import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { registerSW } from 'virtual:pwa-register';
import { App } from './App';
import '@fontsource-variable/gabarito';
import '@fontsource-variable/figtree';
import './styles.css';
import './comfort.css';
import './valise.css';
import { keepStorage } from './engine/network';
import { clearReminders } from './engine/reminders';
import { initTheme } from './engine/theme';

initTheme();
keepStorage();
registerSW({ immediate: true });
void clearReminders();
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'visible') void clearReminders();
});

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
