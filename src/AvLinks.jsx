import { useState } from 'react';
import { Check, ChevronRight, Copy, Eye, Plus, QrCode, Search, X } from 'lucide-react';
import { $, AppFrame, Check2, Device, Modal, Seg, Switch, useToast } from './AvUI.jsx';
import CheckoutDemo, { PLANTILLAS } from './AvCheckout.jsx';

const FILTROS = ['Todas', 'Pago único', 'Plan recurrente', 'Varios productos', 'Locales e internacionales'];

/* ===================== Flujo: Links de pago y plantillas ===================== */
export default function LinksDemo() {
  const [paso, setPaso] = useState('lista'); // lista · que · galeria · marca · listo · cliente
  const [link, setLink] = useState({ nombre: 'Membresía Pro · 12 meses', monto: '129990', cobra: 'Un plan', slug: 'membresia-pro' });
  const [tpl, setTpl] = useState('01');
  const [brand, setBrand] = useState(BRAND0);
  const [toastEl, toast] = useToast();
  if (paso === 'cliente') return (
    <div className="av-full"><div className="av-backbar"><button className="btn btn-secondary btn-s" onClick={() => setPaso('listo')}>← Volver al link</button><span className="t-small">Así ve tu cliente el checkout con la plantilla {tpl} y tu marca</span></div><CheckoutDemo initial={tpl} brand={brand} embedded /></div>
  );
  return (
    <AppFrame active="vender">
      {paso === 'lista' && <Lista onNuevo={() => setPaso('que')} toast={toast} />}
      {paso !== 'lista' && <Pasos paso={paso} />}
      {paso === 'que' && <Que link={link} setLink={setLink} onBack={() => setPaso('lista')} onNext={() => setPaso('galeria')} />}
      {paso === 'galeria' && <Galeria tpl={tpl} setTpl={setTpl} link={link} onBack={() => setPaso('que')} onNext={() => setPaso('marca')} />}
      {paso === 'marca' && <Marca brand={brand} setBrand={setBrand} tpl={tpl} toast={toast} onBack={() => setPaso('galeria')} onNext={() => setPaso('listo')} />}
      {paso === 'listo' && <Listo link={link} tpl={tpl} toast={toast} onVer={() => setPaso('cliente')} onEditar={() => setPaso('galeria')} onFin={() => setPaso('lista')} />}
      {toastEl}
    </AppFrame>
  );
}

function Pasos({ paso }) {
  const P = [['que', 'Qué cobras'], ['galeria', 'Diseño del checkout'], ['marca', 'Marca'], ['listo', 'Compartir']];
  const i = P.findIndex((x) => x[0] === paso);
  return <div className="av-steps">{P.map(([k, l], j) => <span key={k} className={j < i ? 'ok' : j === i ? 'on' : ''}><b>{j < i ? '✓' : j + 1}</b>{l}{j < P.length - 1 && <i />}</span>)}</div>;
}

function Lista({ onNuevo, toast }) {
  const rows = [['Inglés B2 · 2027', 'academiaandes.reveniu.com/ingles-b2', 'Plan · $39.900/mes', 812, 41, 'Activo'], ['Matrícula verano', '…/verano-2027', '$90.000 una vez', 504, 32, 'Activo'], ['Aporte libre', '…/aporta', 'Monto que elija', 318, 19, 'Activo'], ['Taller intensivo', '…/taller-nov', '$45.000 · 30 cupos', 208, 4, 'Pocos cupos']];
  return (
    <>
      <div className="cat-head"><div style={{ flex: 1 }}><h1 className="t-xl">Links de pago</h1><p className="t-small">Comparte un link y cobra sin tener sitio web.</p></div><button className="btn btn-primary" onClick={onNuevo}><Plus size={18} />Nuevo link</button></div>
      <div className="tres">{[['Activos', '6'], ['Visitas este mes', '1.842'], ['Conversión', '5,2%']].map(([a, b]) => <div key={a} className="card"><span className="t-small">{a}</span><div className="t-l">{b}</div></div>)}</div>
      <div className="card" style={{ padding: 0, overflow: 'auto' }}><table className="table"><thead><tr><th>Link</th><th>Cobra</th><th>Visitas</th><th>Pagos</th><th>Estado</th><th /></tr></thead><tbody>{rows.map((r) => <tr key={r[0]}><td><b>{r[0]}</b><div className="t-help">{r[1]}</div></td><td>{r[2]}</td><td>{r[3]}</td><td>{r[4]}</td><td><span className={`tag ${r[5] === 'Activo' ? 'ok' : 'due'}`}>{r[5]}</span></td><td><button className="btn btn-secondary btn-s" onClick={() => toast('Link copiado')}><Copy size={14} />Copiar</button></td></tr>)}</tbody></table></div>
    </>
  );
}

function Que({ link, setLink, onBack, onNext }) {
  return (
    <div className="card av-card" style={{ maxWidth: 720 }}>
      <h1 className="t-l">Nuevo link de pago</h1>
      <span className="t-label">Qué cobra</span><Seg options={['Un plan', 'Un monto fijo', 'Monto que elija el cliente']} value={link.cobra} onChange={(v) => setLink({ ...link, cobra: v })} />
      <label className="field"><span className="t-label">Nombre del link</span><input className="input" value={link.nombre} onChange={(e) => setLink({ ...link, nombre: e.target.value })} /><span className="t-help">Lo ve tu cliente arriba del checkout.</span></label>
      {link.cobra !== 'Monto que elija el cliente' && <label className="field"><span className="t-label">Monto</span><input className="input" value={$(Number(link.monto) || 0)} onChange={(e) => setLink({ ...link, monto: e.target.value.replace(/\D/g, '') })} /></label>}
      <label className="field"><span className="t-label">Dirección del link</span><div style={{ display: 'flex', alignItems: 'center', gap: 4 }}><span className="t-small">clubandino.reveniu.com/</span><input className="input" value={link.slug} onChange={(e) => setLink({ ...link, slug: e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, '-') })} /></div><span className="t-help">Si la cambias, los links que ya enviaste siguen funcionando.</span></label>
      <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end' }}><button className="btn btn-secondary" onClick={onBack}>Cancelar</button><button className="btn btn-primary" disabled={!link.nombre} onClick={onNext}>Continuar al diseño</button></div>
    </div>
  );
}

function Mini({ id }) {
  const k = { '05': 'plans', '10': 'cal', '11': 'list', '20': 'list', '17': 'center', '07': 'hero' }[id] || 'two';
  return (
    <div className={`av-mini-tpl k-${k}`}>
      {k === 'plans' ? [0, 1, 2].map((i) => <span key={i} className={i === 1 ? 'on' : ''} />) : k === 'center' ? <span className="c" /> : <><span className="l">{k === 'cal' ? <i className="cal" /> : k === 'list' ? <i className="list" /> : <i />}</span><span className="r"><i /></span></>}
    </div>
  );
}

function Galeria({ tpl, setTpl, link, onBack, onNext }) {
  const [f, setF] = useState('Todas');
  const [q, setQ] = useState('');
  const [prev, setPrev] = useState(null);
  const [dev, setDev] = useState('Escritorio');
  const lista = PLANTILLAS.filter((p) => (f === 'Todas' || p.modo.includes(f)) && (!q || (p.n + p.d).toLowerCase().includes(q.toLowerCase())));
  const cuenta = (x) => (x === 'Todas' ? PLANTILLAS.length : PLANTILLAS.filter((p) => p.modo.includes(x)).length);
  const el = PLANTILLAS.find((p) => p.id === tpl);
  return (
    <>
      <div><h1 className="t-xl">Elige una plantilla de checkout</h1><p className="t-small" style={{ marginTop: 6 }}>Todas usan el mismo motor de cobro con tres modos de precio. Después puedes cambiar textos, colores y medios de pago.</p></div>
      <div style={{ display: 'flex', gap: 32 }}>{[[PLANTILLAS.length, 'plantillas'], [3, 'modos de precio'], [7, 'estados de pago']].map(([a, b]) => <div key={b}><div className="t-l">{a}</div><span className="t-help">{b}</span></div>)}</div>
      <div className="cat-filtros">{FILTROS.map((x) => <button key={x} className={`chip m${f === x ? ' on' : ''}`} onClick={() => setF(x)}>{x} {cuenta(x)}</button>)}<span style={{ flex: 1 }} /><label className="av-searchbox"><Search size={14} /><input placeholder="Buscar por rubro: colegio, gimnasio…" value={q} onChange={(e) => setQ(e.target.value)} /></label></div>
      <div className="av-grid">{lista.map((p) => (
        <div key={p.id} className={`av-tpl${tpl === p.id ? ' on' : ''}`}>
          <Mini id={p.id} />
          <div><span className="t-help">{p.id} </span><b>{p.n}</b></div><span className="t-help">{p.d}</span>
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>{p.tags.map((t, i) => <span key={t} className={`chipm${i === 0 ? ' acc' : ''}`}>{t}</span>)}</div>
          <div className="dos"><button className="btn btn-secondary btn-s" onClick={() => setPrev(p.id)}><Eye size={14} />Vista previa</button><button className="btn btn-primary btn-s" onClick={() => setTpl(p.id)}>{tpl === p.id ? '✓ Elegida' : 'Usar plantilla'}</button></div>
        </div>))}
        {!lista.length && <p className="t-small">No hay plantillas con «{q}». <button className="flink" onClick={() => { setQ(''); setF('Todas'); }}>Limpiar filtros</button></p>}
      </div>
      <div className="card av-card">
        <span className="t-caps" style={{ color: 'var(--texto-2)' }}>Plantilla elegida · {el.id}</span><div className="t-l" style={{ fontSize: 24 }}>{el.n}</div><p className="t-small">{el.d}</p>
        <div className="dos"><div className="av-col" style={{ gap: 6 }}><div className="av-row"><span className="t-small">Modo de precio</span><span className="t-label">{el.tags[0]}</span></div><div className="av-row"><span className="t-small">Layout</span><span className="t-label">{el.tags[1]}</span></div><div className="av-row"><span className="t-small">Estados</span><span className="t-label">Los 7 del motor</span></div></div>
          <div className="av-col" style={{ gap: 6 }}><span className="t-label">En móvil</span><span className="t-help">Una columna; el resumen pasa a una barra superior con el total.</span><span className="t-label">Puedes configurar</span><span className="t-help">Textos, montos, medios visibles y su orden, bancos destacados, color y logo.</span><span className="t-label">Fijo en el motor</span><span className="t-help">Estados del pago, conciliación sin comprobante, «Con tecnología de Reveniu».</span></div></div>
        <div className="aviso" style={{ alignItems: 'center' }}><span className="t-small">Tu link:</span><b className="t-label">clubandino.reveniu.com/{link.slug}</b></div>
        <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end' }}><button className="btn btn-secondary" onClick={onBack}>Volver a «Qué cobras»</button><button className="btn btn-primary" onClick={onNext}>Continuar con esta plantilla</button></div>
      </div>
      {prev && <div className="edit-veil" style={{ position: 'fixed', zIndex: 70 }} onClick={() => setPrev(null)}>
        <div className="edit-card pop" style={{ width: 'min(1180px,100%)', maxHeight: 'calc(100dvh - 40px)' }} onClick={(e) => e.stopPropagation()}>
          <div className="modal-head" style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}><h2 className="t-m" style={{ flex: 1 }}>Vista previa · {prev} {PLANTILLAS.find((p) => p.id === prev).n}</h2><Seg options={['Escritorio', 'Móvil']} value={dev} onChange={setDev} /><span className="t-help">Con datos de ejemplo</span><button className="icon-btn" onClick={() => setPrev(null)}><X size={18} /></button></div>
          <div className="edit-body" style={{ background: 'var(--superficie)', padding: 20, alignItems: 'center' }}><div style={{ width: '100%' }}><PreviewOnly id={prev} mobile={dev === 'Móvil'} /></div></div>
          <div className="edit-foot" style={{ justifyContent: 'flex-end' }}><span className="t-help" style={{ flex: 1 }}>Puedes cambiar textos, colores y medios de pago después de elegirla.</span><button className="btn btn-secondary btn-s" onClick={() => setPrev(null)}>Cerrar</button><button className="btn btn-primary btn-s" onClick={() => { setTpl(prev); setPrev(null); }}>Usar esta plantilla</button></div>
        </div></div>}
    </>
  );
}

function PreviewOnly({ id, mobile }) {
  return <div className="av-preview-wrap"><CheckoutPreview id={id} mobile={mobile} /></div>;
}
// Reusa el checkout completo (interactivo) dentro de la vista previa
function CheckoutPreview({ id, mobile }) {
  return <div style={{ pointerEvents: 'auto' }}><CheckoutInner id={id} mobile={mobile} /></div>;
}
function CheckoutInner({ id, mobile }) {
  // CheckoutDemo trae su propia barra; aquí se muestra solo el checkout
  return <div className="av-noBar"><CheckoutDemo initial={id} embedded key={id + (mobile ? 'm' : 'd')} forceMobile={mobile} /></div>;
}

/* ===================== Configurador de marca ===================== */
export const BRAND0 = { acento: '#1D4ED8', fondo: 'Gris claro', imagen: 'Banner arriba', titulos: 'Instrument Sans', texto: 'Inter', esquinas: 'Suaves', boton: 'Pagar', nombre: 'Separados', tel: false, empresa: true, redes: { web: 'clubandino.cl', ig: '@clubandino', wa: '+56 9 5555 1212' }, legal: { priv: true, term: true, datos: true }, devol: 'Puedes pedir devolución hasta 10 días después de pagar si no has usado la membresía.' };

export function Marca({ brand, setBrand, tpl = '01', toast, onBack, onNext, standalone }) {
  const b = brand; const set = (p) => setBrand({ ...b, ...p });
  const [ver, setVer] = useState('Marca principal');
  const [versiones, setVersiones] = useState(['Marca principal', 'Halloween 2026 · programada']);
  const [nueva, setNueva] = useState(null);
  const [dev, setDev] = useState('Escritorio');
  const FONDOS = { 'Gris claro': '#F3F5F8', Blanco: '#FFFFFF', Crema: '#FBF7F2', 'Azul marino': '#1F2A44' };
  const radio = { Rectas: 2, Suaves: 10, Redondeadas: 22 }[b.esquinas];
  return (
    <>
      <div className="cat-head"><div style={{ flex: 1 }}><h1 className="t-xl">Marca de tu checkout</h1><p className="t-small">Se aplica a todas tus plantillas y links de pago.</p></div></div>
      <div className="av-marca">
        <div className="card av-card av-ajustes">
          <span className="t-help">Versión que estás editando</span>
          <div className="chips">{versiones.map((v) => <button key={v} className={`chip m${ver === v ? ' on' : ''}`} onClick={() => setVer(v)}>{v}</button>)}<button className="chip m idea" onClick={() => setNueva({ n: 'Navidad 2026', desde: '15 dic 2026', hasta: '26 dic 2026', cambios: ['Color de acento'], links: ['Membresía Pro · 12 meses'] })}>+ Nueva versión</button></div>
          <h3 className="t-label av-g">Marca</h3>
          <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}><span className="t-small" style={{ flex: 1 }}>Color de acento</span>{['#1D4ED8', '#0F766E', '#B42318', '#7C3AED', '#0E1726'].map((c) => <button key={c} aria-label={c} className={`av-swatch${b.acento === c ? ' on' : ''}`} style={{ background: c }} onClick={() => set({ acento: c })} />)}</div>
          <span className="t-help" style={{ color: 'var(--ok-texto)' }}>Contraste del botón ✓ · el texto se pone blanco o negro solo.</span>
          <h3 className="t-label av-g">Página</h3><span className="t-small">Fondo</span>
          <div className="av-fondos">{Object.entries(FONDOS).map(([n, c]) => <button key={n} className={b.fondo === n ? 'on' : ''} onClick={() => set({ fondo: n })}><span style={{ background: c }} />{n}</button>)}</div>
          <span className="t-small">Imagen</span><Seg options={['Ninguna', 'Banner arriba', 'Imagen lateral']} value={b.imagen} onChange={(v) => set({ imagen: v })} />
          <h3 className="t-label av-g">Tipografía</h3>
          <div className="dos"><label className="field"><span className="t-small">Títulos</span><select className="input select" value={b.titulos} onChange={(e) => set({ titulos: e.target.value })}>{['Instrument Sans', 'Inter', 'Geist', 'Manrope', 'Figtree', 'Space Grotesk', 'Bricolage Grotesque', 'Newsreader', 'Source Serif 4', 'JetBrains Mono'].map((f) => <option key={f}>{f}</option>)}</select></label>
            <label className="field"><span className="t-small">Texto y formularios</span><select className="input select" value={b.texto} onChange={(e) => set({ texto: e.target.value })}>{['Inter', 'Instrument Sans', 'Geist', 'Noto Sans', 'Manrope', 'Figtree', 'Newsreader', 'Source Serif 4'].map((f) => <option key={f}>{f}</option>)}</select></label></div>
          <h3 className="t-label av-g">Forma y botón</h3><span className="t-small">Esquinas</span><Seg options={['Rectas', 'Suaves', 'Redondeadas']} value={b.esquinas} onChange={(v) => set({ esquinas: v })} />
          <span className="t-small">Palabra del botón</span><Seg options={['Pagar', 'Suscribirme', 'Comprar', 'Donar', 'Inscribirme']} value={b.boton} onChange={(v) => set({ boton: v })} /><span className="t-help">El monto se agrega solo: «{b.boton} $129.990». Nunca «Enviar».</span>
          <h3 className="t-label av-g">Datos del comprador</h3><Seg options={['Nombre completo', 'Separados']} value={b.nombre} onChange={(v) => set({ nombre: v })} />
          <Switch on={b.tel} onChange={(v) => set({ tel: v })} label="Pedir teléfono" /><Switch on={b.empresa} onChange={(v) => set({ empresa: v })} label="Pedir empresa (para factura)" />
          <h3 className="t-label av-g">Redes y sitio web</h3><span className="t-help">Aparecen en el pie y en la pantalla de éxito. Nunca compiten con el botón de pago.</span>
          {[['web', 'Sitio web'], ['ig', 'Instagram'], ['wa', 'WhatsApp']].map(([k, l]) => <label key={k} className="av-line"><span className="t-small" style={{ width: 90 }}>{l}</span><input className="input" value={b.redes[k]} onChange={(e) => set({ redes: { ...b.redes, [k]: e.target.value } })} /></label>)}
          <h3 className="t-label av-g">Legal y consentimientos</h3>
          <Switch on={b.legal.priv} onChange={(v) => set({ legal: { ...b.legal, priv: v } })} label="Política de privacidad" /><Switch on={b.legal.term} onChange={(v) => set({ legal: { ...b.legal, term: v } })} label="Términos del servicio o contrato" /><Switch on={b.legal.datos} onChange={(v) => set({ legal: { ...b.legal, datos: v } })} label="Casilla de consentimiento de datos personales" desc="Guardamos fecha, hora y texto aceptado." />
          <h3 className="t-label av-g">Política de devolución</h3><textarea className="textarea" rows={3} value={b.devol} onChange={(e) => set({ devol: e.target.value })} />
          <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end' }}>{onBack && <button className="btn btn-secondary" onClick={onBack}>Atrás</button>}<button className="btn btn-primary" onClick={() => { toast('Marca guardada'); onNext?.(); }}>{standalone ? 'Guardar marca' : 'Guardar y continuar'}</button></div>
        </div>
        <div className="av-live">
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}><b style={{ flex: 1 }}>Vista previa en vivo</b><Seg options={['Escritorio', 'Móvil']} value={dev} onChange={setDev} /></div>
          <div className="av-livebox" style={{ background: FONDOS[b.fondo], color: b.fondo === 'Azul marino' ? '#fff' : 'var(--texto)', fontFamily: `"${b.titulos}", system-ui`, maxWidth: dev === 'Móvil' ? 340 : '100%' }}>
            {b.imagen !== 'Ninguna' && <div className="av-banner" style={b.imagen === 'Imagen lateral' ? { height: 60 } : null}>banner-membresias.jpg</div>}
            <div className="av-lv-head"><span className="av-logo" style={{ background: b.acento }}>CL</span><b>Club Andino</b><span style={{ flex: 1 }} /><span className="av-lang"><button className="on">ES</button><button>EN</button></span></div>
            <div className={dev === 'Móvil' ? 'av-col' : 'dos'} style={{ gap: 12, padding: 14 }}>
              <div className="av-lv-card" style={{ borderRadius: radio }}><span className="t-caps" style={{ opacity: .6 }}>Resumen</span><b>Membresía Pro · 12 meses</b><b style={{ fontSize: 24 }}>$129.990</b><span className="t-help">IVA incluido</span></div>
              <div className="av-lv-card" style={{ borderRadius: radio, fontFamily: `"${b.texto}", system-ui` }}><b>Tus datos</b><input className="input" style={{ borderRadius: radio }} placeholder="Email" />
                {b.nombre === 'Separados' ? <div className="dos"><input className="input" style={{ borderRadius: radio }} placeholder="Nombre" /><input className="input" style={{ borderRadius: radio }} placeholder="Apellido" /></div> : <input className="input" style={{ borderRadius: radio }} placeholder="Nombre completo" />}
                {b.tel && <input className="input" style={{ borderRadius: radio }} placeholder="Teléfono" />}{b.empresa && <input className="input" style={{ borderRadius: radio }} placeholder="Empresa (opcional)" />}
                {b.legal.datos && <span className="t-help">☐ Acepto el tratamiento de mis datos personales</span>}
                <button className="btn btn-block" style={{ background: b.acento, color: '#fff', borderRadius: radio }}>{b.boton} $129.990</button>
                <span className="t-help">{[b.legal.priv && 'Privacidad', b.legal.term && 'Términos'].filter(Boolean).join(' · ')} · Con tecnología de Reveniu</span></div>
            </div>
            <div style={{ padding: '0 14px 14px', display: 'flex', gap: 6, flexWrap: 'wrap' }}><span className="t-help">Síguenos</span>{Object.values(b.redes).filter(Boolean).map((r) => <span key={r} className="chipm">{r}</span>)}</div>
          </div>
          <span className="t-help">Plantilla {tpl}. Los cambios se ven aquí antes de guardar.</span>
        </div>
      </div>
      {nueva && <Modal wide title="Nueva versión de marca" sub="Para una campaña o temporada. Lo que no cambies se hereda de tu marca principal y, al terminar la fecha, los links vuelven solos a ella." primary="Crear versión" onClose={() => setNueva(null)}
        onPrimary={() => { const n = `${nueva.n} · programada`; setVersiones([...versiones, n]); setVer(n); setNueva(null); toast(`Versión «${nueva.n}» creada`); }}>
        <label className="field"><span className="t-label">Nombre</span><input className="input" value={nueva.n} onChange={(e) => setNueva({ ...nueva, n: e.target.value })} /></label>
        <div className="dos"><label className="field"><span className="t-label">Desde (opcional)</span><input className="input" value={nueva.desde} onChange={(e) => setNueva({ ...nueva, desde: e.target.value })} /></label><label className="field"><span className="t-label">Hasta (opcional)</span><input className="input" value={nueva.hasta} onChange={(e) => setNueva({ ...nueva, hasta: e.target.value })} /></label></div>
        <span className="t-label">Qué cambia en esta versión</span><div className="chips">{['Color de acento', 'Banner', 'Palabra del botón', 'Fondo', 'Tipografía'].map((c) => <button key={c} className={`chip m${nueva.cambios.includes(c) ? ' on' : ''}`} onClick={() => setNueva({ ...nueva, cambios: nueva.cambios.includes(c) ? nueva.cambios.filter((x) => x !== c) : [...nueva.cambios, c] })}>{c}</button>)}</div>
        <span className="t-label">Links que usan esta versión</span>{['Membresía Pro · 12 meses', 'Clases de escalada · diciembre', 'Fiesta de fin de año · entradas'].map((l) => <Check2 key={l} on={nueva.links.includes(l)} onChange={(on) => setNueva({ ...nueva, links: on ? [...nueva.links, l] : nueva.links.filter((x) => x !== l) })}>{l}</Check2>)}
      </Modal>}
    </>
  );
}

export function MarcaDemo() {
  const [brand, setBrand] = useState(BRAND0);
  const [toastEl, toast] = useToast();
  return <AppFrame active="vender"><Marca brand={brand} setBrand={setBrand} toast={toast} standalone />{toastEl}</AppFrame>;
}

function Listo({ link, tpl, toast, onVer, onEditar, onFin }) {
  const [copiado, setCopiado] = useState(false);
  const [qr, setQr] = useState(false);
  const url = `clubandino.reveniu.com/${link.slug}`;
  return (
    <div className="card av-card" style={{ maxWidth: 820 }}>
      <span className="tag ok">¡Tu link está listo!</span><h1 className="t-l">{link.nombre}</h1><p className="t-small">Plantilla {tpl} · {PLANTILLAS.find((p) => p.id === tpl).n}. Compártelo donde estén tus clientes.</p>
      <div className="aviso" style={{ alignItems: 'center' }}><b className="t-label" style={{ flex: 1 }}>{url}</b><button className="btn btn-secondary btn-s" onClick={() => { setCopiado(true); toast('Link copiado'); setTimeout(() => setCopiado(false), 2000); }}>{copiado ? <><Check size={14} />Copiado</> : <><Copy size={14} />Copiar</>}</button></div>
      <div className="av-line"><span className="t-small">Link corto</span><b className="t-label">rvniu.link/{link.slug}</b><button className="flink" onClick={() => toast('Link corto copiado')}>Copiar</button><span style={{ flex: 1 }} /><button className="flink" onClick={onEditar}>Cambiar plantilla</button></div>
      <div className="tres">{[['WhatsApp', 'Mensaje listo con el link'], ['Correo', 'A uno o a varios clientes'], ['Código QR', 'Para afiches o tu local']].map(([a, b]) => <button key={a} className="card av-card" style={{ textAlign: 'left' }} onClick={() => (a === 'Código QR' ? setQr(true) : toast(a === 'WhatsApp' ? 'Abriendo WhatsApp con el mensaje' : 'Abriendo el envío por correo'))}><b>{a}</b><span className="t-help">{b}</span></button>)}</div>
      <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end' }}><button className="btn btn-secondary" onClick={onFin}>Ir a mis links</button><button className="btn btn-primary" onClick={onVer}><Eye size={16} />Ver como cliente</button></div>
      {qr && <Modal title="Código QR" sub={url} primary="Descargar PNG" secondary="Cerrar" onClose={() => setQr(false)} onPrimary={() => { toast('Descargando QR'); setQr(false); }}><div style={{ display: 'grid', placeItems: 'center', padding: 20 }}><QrCode size={160} /></div></Modal>}
    </div>
  );
}
