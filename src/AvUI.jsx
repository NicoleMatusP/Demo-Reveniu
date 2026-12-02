import { useEffect, useState } from 'react';
import { BarChart3, Bot, Building2, Check, CircleDollarSign, House, Package, Settings, X } from 'lucide-react';
import { Modal, Panel, Seg, Switch } from './Planes.jsx';

export { Modal, Panel, Seg, Switch };

export const $ = (n) => '$' + Math.round(n).toLocaleString('es-CL');

export function useToast() {
  const [toast, setToast] = useState(null);
  useEffect(() => { if (!toast) return; const t = setTimeout(() => setToast(null), 3400); return () => clearTimeout(t); }, [toast]);
  const el = toast ? <div className="toast pop" style={{ display: 'flex', gap: 10, alignItems: 'center' }}><Check size={16} />{toast}</div> : null;
  return [el, setToast];
}

const NAV = [
  ['inicio', 'Inicio', House],
  ['agentes', 'Agentes', Bot],
  ['cobrar', 'Cobrar', CircleDollarSign],
  ['vender', 'Vender', Package],
  ['recibir', 'Recibir', Building2],
  ['entender', 'Entender', BarChart3],
];

/* Marco de la app del comercio: barra lateral, barra superior y franja de modo prueba. */
export function AppFrame({ active, children, onNav }) {
  return (
    <div className="app-inicio av-app">
      <aside className="app-side av-side">
        <span className="logo-mark" style={{ width: 28, height: 28, borderRadius: 8 }} />
        <span className="avatar" style={{ background: 'var(--suave)', color: 'var(--texto)' }}>AA</span>
        {NAV.map(([k, l, I]) => (
          <button key={k} className={`av-nav${active === k ? ' on' : ''}`} onClick={() => onNav?.(k)}><I size={18} /><span>{l}</span></button>
        ))}
        <span style={{ flex: 1 }} />
        <button className="av-nav"><Settings size={18} /><span>Ajustes</span></button>
      </aside>
      <div className="app-main" style={{ overflow: 'auto' }}>
        <div className="app-topbar"><span className="logo-mark" style={{ width: 28, height: 28, borderRadius: 8 }} /><input className="input av-search" placeholder="Buscar clientes, cobros o planes" /><span className="spacer" /><span className="tag neutral">Modo prueba</span><span className="avatar" style={{ background: 'var(--suave)', color: 'var(--texto)' }}>CR</span></div>
        <div className="app-content fade-in av-content">{children}</div>
      </div>
    </div>
  );
}

/* Marco de dispositivo para lo que ve el cliente final. */
export function Device({ mobile, children, bg = '#f6f7f9' }) {
  return mobile
    ? <div className="av-phone"><div className="av-phone-screen" style={{ background: bg }}>{children}</div></div>
    : <div className="av-desk" style={{ background: bg }}>{children}</div>;
}

export function Tabs({ tabs, value, onChange }) {
  return <div className="cat-tabs">{tabs.map((t) => { const [k, l] = Array.isArray(t) ? t : [t, t]; return <button key={k} className={value === k ? 'on' : ''} onClick={() => onChange(k)}>{l}</button>; })}</div>;
}

export function Check2({ on, onChange, children, sub }) {
  return (
    <button type="button" className="av-check" onClick={() => onChange(!on)} aria-pressed={on}>
      <span className={`av-box${on ? ' on' : ''}`}>{on && <Check size={12} strokeWidth={3} />}</span>
      <span style={{ textAlign: 'left' }}><span className="t-label" style={{ display: 'block', fontWeight: 500 }}>{children}</span>{sub && <span className="t-help">{sub}</span>}</span>
    </button>
  );
}

export function Radio({ on, onClick, children, sub, right }) {
  return (
    <button type="button" className={`av-radio${on ? ' on' : ''}`} onClick={onClick}>
      <span className={`av-dot${on ? ' on' : ''}`} />
      <span style={{ flex: 1, textAlign: 'left' }}><span className="t-label" style={{ display: 'block' }}>{children}</span>{sub && <span className="t-help">{sub}</span>}</span>
      {right}
    </button>
  );
}

export function Close({ onClick }) { return <button className="icon-btn" aria-label="Cerrar" onClick={onClick}><X size={18} /></button>; }

export function Row({ a, b, strong }) {
  return <div className="av-row"><span className="t-small">{a}</span><span className={strong ? 't-label' : 't-small'} style={{ color: 'var(--texto)', fontWeight: strong ? 600 : 500 }}>{b}</span></div>;
}
