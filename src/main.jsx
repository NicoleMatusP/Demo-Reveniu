import { StrictMode, useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { House } from 'lucide-react';
import './index.css';
import App from './App.jsx';

/* Botón flotante para volver al inicio de la demo desde cualquier flujo */
function HomeFab() {
  const [hash, setHash] = useState(location.hash);
  useEffect(() => { const on = () => setHash(location.hash); window.addEventListener('hashchange', on); return () => window.removeEventListener('hashchange', on); }, []);
  if (!hash || hash === '#') return null;
  return <button className="av-fab" onClick={() => { location.hash = ''; location.reload(); }}><House size={16} />Inicio de la demo</button>;
}

createRoot(document.getElementById('root')).render(<StrictMode><App /><HomeFab /></StrictMode>);
