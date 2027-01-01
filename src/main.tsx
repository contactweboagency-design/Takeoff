import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { registerSW } from 'virtual:pwa-register';
import { App } from './App';
import '@fontsource-variable/bricolage-grotesque';
import '@fontsource/instrument-sans/400.css';
import '@fontsource/instrument-sans/500.css';
import '@fontsource/instrument-sans/600.css';
import '@fontsource/instrument-sans/700.css';
import './styles.css';
import './comfort.css';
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
