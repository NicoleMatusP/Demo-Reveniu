import { useState } from 'react';
import { AlertTriangle, ArrowRight, Bot, Building2, Info, RefreshCw, Wallet } from 'lucide-react';
import { $, AppFrame, Modal, Panel, Row, Seg, Switch, useToast } from './AvUI.jsx';

/* ===================== Flujo: Inicio 2.0 ===================== */
const PEND0 = [
  { id: 't1', tipo: 'transf', t: 'Transferencia sin asignar', d: '$129.990 de «M. Fuentes» · Banco de Chile · hoy 09:12', monto: 129990 },
  { id: 'f1', tipo: 'fallo', t: '3 cobros rechazados por el banco', d: 'Fondos insuficientes · total $119.700', monto: 119700 },
  { id: 'v1', tipo: 'verif', t: 'Falta la cuenta bancaria para recibir pagos', d: 'Sin ella no podemos depositarte lo cobrado', monto: 0 },
];

export default function InicioDemo() {
  const [pend, setPend] = useState(PEND0);
  const [modal, setModal] = useState(null);
  const [panel, setPanel] = useState(null);
  const [periodo, setPeriodo] = useState('Este mes');
  const [toastEl, toast] = useToast();
  const quitar = (id, msg) => { setPend((p) => p.filter((x) => x.id !== id)); setModal(null); toast(msg); };
  return (
    <AppFrame active="inicio">
      <div className="cat-head"><div style={{ flex: 1 }}><h1 className="t-xl">Hola, Camila</h1><p className="t-small">Martes 1 de diciembre · Academia Andes</p></div><Seg options={['Hoy', 'Esta semana', 'Este mes']} value={periodo} onChange={setPeriodo} /></div>

      <div className="tres">
        <button className="card av-card av-kpi" onClick={() => setPanel('saldo')}><span className="t-small"><Wallet size={14} /> Saldo por depositar</span><div className="t-l">$2.384.120</div><span className="t-help">Próximo depósito: jueves 3 · ver detalle <ArrowRight size={12} /></span></button>
        <button className="card av-card av-kpi" onClick={() => setPanel('def')}><span className="t-small">Cobrado {periodo.toLowerCase()} <Info size={12} /></span><div className="t-l">{periodo === 'Hoy' ? '$412.300' : periodo === 'Esta semana' ? '$1.918.400' : '$8.742.900'}</div><span className="t-help" style={{ color: 'var(--ok-texto)' }}>▲ 12% vs. periodo anterior</span></button>
        <button className="card av-card av-kpi" onClick={() => setPanel('def')}><span className="t-small">Tasa de cobro exitoso <Info size={12} /></span><div className="t-l">94,1%</div><span className="t-help">De cada 100 cobros, 94 se pagan al primer intento</span></button>
      </div>

      <div className="card av-card">
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}><div className="t-m" style={{ flex: 1, fontSize: 18 }}>Para resolver hoy</div><span className="tag naranja">{pend.length} pendientes</span></div>
        {!pend.length && <div className="aviso ok"><span className="t-small">¡Todo al día! No tienes nada pendiente.</span></div>}
        {pend.map((p) => (
          <div key={p.id} className="av-line av-pend">
            <span className={`av-ico ${p.tipo}`}>{p.tipo === 'transf' ? <Building2 size={16} /> : p.tipo === 'fallo' ? <AlertTriangle size={16} /> : <Info size={16} />}</span>
            <span style={{ flex: 1 }}><span className="t-label" style={{ display: 'block' }}>{p.t}</span><span className="t-help">{p.d}</span></span>
            {p.tipo === 'transf' && <button className="btn btn-primary btn-s" onClick={() => setModal({ k: 'asignar', p })}>Asignar</button>}
            {p.tipo === 'fallo' && <button className="btn btn-secondary btn-s" onClick={() => setModal({ k: 'reintentar', p })}><RefreshCw size={14} />Reintentar ahora</button>}
            {p.tipo === 'verif' && <button className="btn btn-secondary btn-s" onClick={() => quitar(p.id, 'Cuenta bancaria agregada')}>Agregar cuenta</button>}
          </div>
        ))}
      </div>

      <div className="dos av-inicio-grid">
        <div className="card av-card">
          <div style={{ display: 'flex', alignItems: 'center' }}><div className="t-m" style={{ flex: 1, fontSize: 18 }}>A dónde va tu cobro</div><button className="flink" onClick={() => setPanel('modelo')}>Cómo cobramos</button></div>
          <span className="t-help">De cada $100.000 que cobras este mes</span>
          <Flujo />
        </div>
        <div className="card av-card">
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}><Bot size={18} color="#7C3AED" /><div className="t-m" style={{ flex: 1, fontSize: 18 }}>Tus agentes</div><span className="tag agent">2 activos</span></div>
          <AgenteRow n="Agente de cobranza" d="Recuperó $312.400 este mes · 18 recordatorios enviados" on />
          <AgenteRow n="Agente de conciliación" d="Asignó 41 transferencias solo · 1 necesita tu ayuda" on />
          <AgenteRow n="Agente de bienvenida" d="Saluda a clientes nuevos por WhatsApp" />
          <button className="btn btn-secondary btn-s" style={{ alignSelf: 'flex-start' }} onClick={() => setPanel('resumen')}>Ver resumen diario</button>
        </div>
      </div>

      {modal?.k === 'asignar' && <Asignar p={modal.p} onClose={() => setModal(null)} onOk={(c) => quitar(modal.p.id, `Transferencia asignada a ${c}`)} />}
      {modal?.k === 'reintentar' && <Modal title="Reintentar 3 cobros ahora" sub="Volvemos a intentar el cargo en el mismo medio de pago. Si vuelve a fallar, el agente de cobranza les escribe." primary="Reintentar ahora" onClose={() => setModal(null)} onPrimary={() => quitar(modal.p.id, '2 de 3 cobros se pagaron · 1 sigue pendiente')}>
        {[['Tomás Rojas', 'Inglés B2', 39900], ['Valentina Soto', 'Inglés B2', 39900], ['Diego Muñoz', 'Matrícula verano', 39900]].map(([n, pl, m]) => <Row key={n} a={`${n} · ${pl}`} b={$(m)} />)}
        <span className="t-help">El banco no cobra por reintentar. Recomendamos no hacerlo más de 3 veces por semana.</span>
      </Modal>}
      {panel === 'saldo' && <Panel title="Saldo por depositar" sub="Lo que ya cobraste y aún no llega a tu cuenta" onClose={() => setPanel(null)} foot={<button className="btn btn-secondary btn-block" onClick={() => setPanel(null)}>Cerrar</button>}>
        {[['Jueves 3 dic', '$1.204.300', 'Cuenta corriente •••• 4417'], ['Viernes 4 dic', '$812.020', ''], ['Lunes 7 dic', '$367.800', '']].map(([a, b, c]) => <div key={a} className="av-line"><span style={{ flex: 1 }}><span className="t-label" style={{ display: 'block' }}>{a}</span>{c && <span className="t-help">{c}</span>}</span><b>{b}</b></div>)}
        <span className="t-help">Los pagos con tarjeta llegan en 2 días hábiles; los de transferencia y banco, al día siguiente.</span>
      </Panel>}
      {panel === 'def' && <Panel title="Qué significa cada número" onClose={() => setPanel(null)} foot={<button className="btn btn-secondary btn-block" onClick={() => setPanel(null)}>Entendido</button>}>
        {[['Cobrado', 'Todo lo que tus clientes pagaron en el periodo, antes de comisiones.'], ['Saldo por depositar', 'Lo cobrado que todavía no llega a tu banco.'], ['Tasa de cobro exitoso', 'Cobros pagados al primer intento divididos por todos los cobros del periodo.'], ['Rechazado', 'El banco del cliente no autorizó el cargo. No es un error tuyo.']].map(([a, b]) => <div key={a}><div className="t-label">{a}</div><p className="t-small">{b}</p></div>)}
      </Panel>}
      {panel === 'modelo' && <Panel title="Cómo cobramos" sub="Sin mensualidad. Solo pagas cuando cobras." onClose={() => setPanel(null)} foot={<button className="btn btn-secondary btn-block" onClick={() => setPanel(null)}>Cerrar</button>}>
        {[['Tarjeta', '2,9% + IVA'], ['Paga con tu banco', '1,2% + IVA'], ['Transferencia a cuenta única', '0,8% + IVA'], ['Agentes', 'Incluidos en tu plan']].map(([a, b]) => <Row key={a} a={a} b={b} />)}
      </Panel>}
      {panel === 'resumen' && <Panel title="Resumen diario" sub="Lo que hicieron tus agentes ayer" onClose={() => setPanel(null)} foot={<button className="btn btn-secondary btn-block" onClick={() => setPanel(null)}>Cerrar</button>}>
        {['Envié 6 recordatorios de pago por WhatsApp; 4 clientes pagaron ($159.600).', 'Asigné 7 transferencias a sus clientes sin que tuvieras que revisarlas.', 'Una transferencia de «M. Fuentes» no calza con ningún cobro: te la dejé en «Para resolver hoy».'].map((x) => <div key={x} className="aviso agent-aviso"><Bot size={16} color="#7C3AED" /><span className="t-small">{x}</span></div>)}
      </Panel>}
      {toastEl}
    </AppFrame>
  );
}

function AgenteRow({ n, d, on: on0 }) {
  const [on, setOn] = useState(!!on0);
  return <Switch on={on} onChange={setOn} label={n} desc={d} />;
}

/* Gráfico de barra apilada: a dónde va cada $100.000 cobrados */
function Flujo() {
  const P = [['Llega a tu cuenta', 96180, '#12805C'], ['Comisión Reveniu', 2210, '#FF5B2E'], ['IVA de la comisión', 420, '#FFB59E'], ['Devoluciones', 1190, '#9AA0AA']];
  const [h, setH] = useState(null);
  return (
    <div className="av-col" style={{ gap: 12 }}>
      <div className="av-stack" role="img" aria-label="Distribución del cobro">{P.map(([n, v, c], i) => <span key={n} style={{ width: `${Math.max(v / 1000, 2.5)}%`, background: c, opacity: h === null || h === i ? 1 : .35 }} onMouseEnter={() => setH(i)} onMouseLeave={() => setH(null)} />)}</div>
      {P.map(([n, v, c], i) => <div key={n} className="av-row" onMouseEnter={() => setH(i)} onMouseLeave={() => setH(null)} style={{ opacity: h === null || h === i ? 1 : .5 }}><span className="t-small" style={{ display: 'flex', gap: 8, alignItems: 'center' }}><i style={{ width: 10, height: 10, borderRadius: 3, background: c, display: 'inline-block' }} />{n}</span><span className="t-label">{$(v)}</span></div>)}
    </div>
  );
}

function Asignar({ p, onClose, onOk }) {
  const [c, setC] = useState('María José Fuentes');
  const [nota, setNota] = useState('');
  return (
    <Modal title="Asignar transferencia" sub={p.d} primary="Asignar" onClose={onClose} onPrimary={() => onOk(c)}>
      <span className="t-label">¿A qué cobro corresponde?</span>
      {[['María José Fuentes', 'Membresía Pro · vence hoy · $129.990', 'Coincide el monto'], ['Manuel Fuentes', 'Inglés B2 · $39.900', ''], ['Otro cliente…', 'Buscar por nombre o RUT', '']].map(([n, d, m]) => (
        <button key={n} className={`av-radio${c === n ? ' on' : ''}`} onClick={() => setC(n)}><span className={`av-dot${c === n ? ' on' : ''}`} /><span style={{ flex: 1, textAlign: 'left' }}><span className="t-label" style={{ display: 'block' }}>{n}</span><span className="t-help">{d}</span></span>{m && <span className="tag ok">{m}</span>}</button>
      ))}
      <label className="field"><span className="t-label">Nota (opcional)</span><textarea className="textarea" rows={2} value={nota} placeholder="Ej: pagó su hermano desde otra cuenta" onChange={(e) => setNota(e.target.value)} /><span className="t-help">Solo la ves tú y tu equipo.</span></label>
    </Modal>
  );
}
