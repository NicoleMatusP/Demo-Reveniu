import { useState } from 'react';
import { ArrowLeft, Columns3, Download, FileText, Mail, MessageCircle, Search, Send, Upload } from 'lucide-react';
import { $, AppFrame, Check2, Modal, Row, Tabs, useToast } from './AvUI.jsx';

const CLIENTES = [
  { id: 1, n: 'María José Fuentes', e: 'mj.fuentes@gmail.com', plan: 'Membresía Pro', estado: 'Al día', desde: '2 años 3 meses', pagado: 3119760, comp: 1559880, prox: '1 ene 2027' },
  { id: 2, n: 'Tomás Rojas', e: 'trojas@correo.cl', plan: 'Inglés B2', estado: 'Atrasado', desde: '8 meses', pagado: 319200, comp: 159600, prox: 'Vencido 28 nov' },
  { id: 3, n: 'Valentina Soto', e: 'vsoto@outlook.com', plan: 'Inglés B2', estado: 'Al día', desde: '1 año 1 mes', pagado: 518700, comp: 478800, prox: '5 dic 2026' },
  { id: 4, n: 'Diego Muñoz', e: 'dmunoz@empresa.cl', plan: 'Matrícula verano', estado: 'Pausado', desde: '3 meses', pagado: 90000, comp: 0, prox: '—' },
  { id: 5, n: 'Fernanda Lagos', e: 'flagos@gmail.com', plan: 'Membresía Pro', estado: 'Al día', desde: '5 meses', pagado: 649950, comp: 909930, prox: '12 dic 2026' },
];
const COLS = [['plan', 'Plan'], ['estado', 'Estado'], ['prox', 'Próximo cobro'], ['desde', 'Cliente desde'], ['pagado', 'Pagado a la fecha'], ['comp', 'Comprometido']];

export default function ClientesDemo() {
  const [sel, setSel] = useState(null);
  const [toastEl, toast] = useToast();
  return (
    <AppFrame active="cobrar">
      {sel ? <Ficha c={sel} onBack={() => setSel(null)} toast={toast} /> : <Lista onOpen={setSel} />}
      {toastEl}
    </AppFrame>
  );
}

function Lista({ onOpen }) {
  const [cols, setCols] = useState(['plan', 'estado', 'prox']);
  const [chooser, setChooser] = useState(false);
  const [q, setQ] = useState('');
  const [f, setF] = useState('Todos');
  const rows = CLIENTES.filter((c) => (f === 'Todos' || c.estado === f) && (!q || c.n.toLowerCase().includes(q.toLowerCase())));
  const cell = (c, k) => (k === 'estado' ? <span className={`tag ${c.estado === 'Al día' ? 'ok' : c.estado === 'Atrasado' ? 'due' : 'pausado'}`}>{c.estado}</span> : ['pagado', 'comp'].includes(k) ? $(c[k]) : c[k]);
  return (
    <>
      <div className="cat-head"><div style={{ flex: 1 }}><h1 className="t-xl">Clientes</h1><p className="t-small">{CLIENTES.length} clientes · haz clic en uno para ver su ficha</p></div></div>
      <div className="cat-filtros">{['Todos', 'Al día', 'Atrasado', 'Pausado'].map((x) => <button key={x} className={`chip m${f === x ? ' on' : ''}`} onClick={() => setF(x)}>{x}</button>)}<span style={{ flex: 1 }} />
        <label className="av-searchbox"><Search size={14} /><input placeholder="Buscar cliente" value={q} onChange={(e) => setQ(e.target.value)} /></label>
        <div style={{ position: 'relative' }}><button className="btn btn-secondary btn-s" onClick={() => setChooser(!chooser)}><Columns3 size={14} />Columnas</button>
          {chooser && <div className="av-pop pop"><span className="t-help">Elige qué columnas ver</span>{COLS.map(([k, l]) => <Check2 key={k} on={cols.includes(k)} onChange={(on) => setCols(on ? COLS.map((x) => x[0]).filter((x) => x === k || cols.includes(x)) : cols.filter((x) => x !== k))}>{l}</Check2>)}<button className="btn btn-primary btn-s" onClick={() => setChooser(false)}>Listo</button></div>}</div></div>
      <div className="card" style={{ padding: 0, overflow: 'auto' }}><table className="table"><thead><tr><th>Cliente</th>{COLS.filter(([k]) => cols.includes(k)).map(([k, l]) => <th key={k}>{l}</th>)}</tr></thead>
        <tbody>{rows.map((c) => <tr key={c.id} className="av-click" onClick={() => onOpen(c)}><td><b>{c.n}</b><div className="t-help">{c.e}</div></td>{COLS.filter(([k]) => cols.includes(k)).map(([k]) => <td key={k}>{cell(c, k)}</td>)}</tr>)}</tbody></table>
        {!rows.length && <p className="t-small" style={{ padding: 20 }}>No hay clientes con ese filtro.</p>}</div>
    </>
  );
}

function Ficha({ c, onBack, toast }) {
  const [tab, setTab] = useState('resumen');
  const [pedir, setPedir] = useState(false);
  const [comp, setComp] = useState(c.estado === 'Atrasado' ? 'nada' : 'no'); // nada · pedido · subido · aprobado
  const [revisar, setRevisar] = useState(false);
  const [msgs, setMsgs] = useState([
    { de: 'agente', canal: 'WhatsApp', t: 'Hola Tomás, tu pago de Inglés B2 ($39.900) no se pudo procesar. ¿Quieres pagar con transferencia?', f: '28 nov · 10:02' },
    { de: 'cliente', canal: 'WhatsApp', t: 'Hola, sí. Mi papá me va a transferir desde su cuenta.', f: '28 nov · 10:15' },
    { de: 'yo', canal: 'Correo', t: 'Recordatorio de pago · Inglés B2 diciembre', f: '25 nov · 09:00' },
  ]);
  const [txt, setTxt] = useState('');
  const [canal, setCanal] = useState('WhatsApp');
  return (
    <>
      <button className="flink" style={{ display: 'inline-flex', gap: 4, alignItems: 'center', alignSelf: 'flex-start' }} onClick={onBack}><ArrowLeft size={14} />Clientes</button>
      <div className="cat-head"><span className="avatar" style={{ width: 48, height: 48, fontSize: 18 }}>{c.n.split(' ').map((x) => x[0]).slice(0, 2).join('')}</span><div style={{ flex: 1 }}><h1 className="t-l">{c.n}</h1><p className="t-small">{c.e} · cliente hace {c.desde}</p></div><span className={`tag ${c.estado === 'Al día' ? 'ok' : c.estado === 'Atrasado' ? 'due' : 'pausado'}`}>{comp === 'aprobado' ? 'Al día' : c.estado}</span></div>
      <Tabs tabs={[['resumen', 'Resumen'], ['cobros', 'Cobros'], ['docs', 'Documentos'], ['msg', 'Conversaciones']]} value={tab} onChange={setTab} />
      {tab === 'resumen' && <>
        <div className="tres">{[['Pagado a la fecha', $(c.pagado)], ['Comprometido por pagar', $(c.comp)], ['Próximo cobro', c.prox]].map(([a, b]) => <div key={a} className="card"><span className="t-small">{a}</span><div className="t-l" style={{ fontSize: 24 }}>{b}</div></div>)}</div>
        {c.estado === 'Atrasado' && comp !== 'aprobado' && <div className="card av-card" style={{ borderColor: '#F5DFA8' }}>
          <div className="t-m" style={{ fontSize: 17 }}>Cobro de diciembre atrasado · $39.900</div>
          {comp === 'nada' && <><p className="t-small">El cargo a su tarjeta fue rechazado. Puedes pedirle que pague por transferencia o, si ya pagó otra persona, que suba el comprobante a su portal de pagos.</p><button className="btn btn-primary btn-s" style={{ alignSelf: 'flex-start' }} onClick={() => setPedir(true)}><Send size={14} />Pedir transferencia o comprobante</button></>}
          {comp === 'pedido' && <><div className="aviso"><Mail size={16} /><span className="t-small" style={{ flex: 1 }}>Mensaje enviado por WhatsApp. Esperando que pague o suba el comprobante al portal.</span></div><button className="flink" style={{ alignSelf: 'flex-start' }} onClick={() => { setComp('subido'); toast('Tomás subió un comprobante al portal'); }}>Simular: el cliente sube el comprobante</button></>}
          {comp === 'subido' && <><div className="aviso" style={{ background: 'var(--naranja-suave)' }}><Upload size={16} /><span className="t-small" style={{ flex: 1 }}>Tomás subió un comprobante: pagó un tercero (Jorge Rojas).</span><button className="btn btn-primary btn-s" onClick={() => setRevisar(true)}>Revisar comprobante</button></div></>}
        </div>}
        {comp === 'aprobado' && <div className="aviso ok"><span className="t-small">Comprobante aprobado. El cobro de diciembre quedó pagado y le enviamos el recibo.</span></div>}
        <div className="card av-card"><div className="t-m" style={{ fontSize: 17 }}>Suscripción</div><Row a="Plan" b={c.plan} /><Row a="Medio de pago" b="Visa •••• 4242" /><Row a="Cliente desde" b={c.desde} /></div>
      </>}
      {tab === 'cobros' && <div className="card" style={{ padding: 0, overflow: 'auto' }}><table className="table"><thead><tr><th>Fecha</th><th>Concepto</th><th>Monto</th><th>Estado</th></tr></thead><tbody>
        {[['1 dic 2026', 'Mensualidad diciembre', comp === 'aprobado' ? 'Pagado' : c.estado === 'Atrasado' ? 'Rechazado' : 'Pagado'], ['1 nov 2026', 'Mensualidad noviembre', 'Pagado'], ['1 oct 2026', 'Mensualidad octubre', 'Pagado'], ['1 sep 2026', 'Mensualidad septiembre', 'Pagado']].map(([a, b, e]) => <tr key={a}><td>{a}</td><td>{b}</td><td>{$(39900)}</td><td><span className={`tag ${e === 'Pagado' ? 'ok' : 'due'}`}>{e}</span></td></tr>)}</tbody></table></div>}
      {tab === 'docs' && <div className="card av-card">{[['Boleta N° 40.118', 'Noviembre 2026 · $39.900'], ['Boleta N° 39.802', 'Octubre 2026 · $39.900'], ['Contrato de servicio.pdf', 'Firmado el 3 abr 2026'], ...(comp === 'aprobado' || comp === 'subido' ? [['Comprobante transferencia (tercero).jpg', 'Subido por el cliente al portal']] : [])].map(([a, b]) => <div key={a} className="av-line"><FileText size={18} color="var(--texto-2)" /><span style={{ flex: 1 }}><span className="t-label" style={{ display: 'block' }}>{a}</span><span className="t-help">{b}</span></span><button className="btn btn-secondary btn-s" onClick={() => toast(`Descargando ${a}`)}><Download size={14} />Descargar</button></div>)}</div>}
      {tab === 'msg' && <div className="card av-card">
        {msgs.map((m, i) => <div key={i} className={`av-msg ${m.de}`}><span className="t-help">{m.de === 'agente' ? 'Agente de cobranza' : m.de === 'cliente' ? c.n.split(' ')[0] : 'Tú'} · {m.canal} · {m.f}</span><span className="t-small" style={{ color: 'var(--texto)' }}>{m.t}</span></div>)}
        <div className="av-composer"><select className="input select" style={{ width: 140 }} value={canal} onChange={(e) => setCanal(e.target.value)}><option>WhatsApp</option><option>Correo</option><option>SMS</option></select><input className="input" placeholder="Escribe un mensaje" value={txt} onChange={(e) => setTxt(e.target.value)} onKeyDown={(e) => { if (e.key === 'Enter' && txt) { setMsgs([...msgs, { de: 'yo', canal, t: txt, f: 'ahora' }]); setTxt(''); } }} /><button className="btn btn-primary btn-s" disabled={!txt} onClick={() => { setMsgs([...msgs, { de: 'yo', canal, t: txt, f: 'ahora' }]); setTxt(''); toast(`Mensaje enviado por ${canal}`); }}><MessageCircle size={14} />Enviar</button></div>
      </div>}
      {pedir && <Pedir c={c} onClose={() => setPedir(false)} onOk={() => { setPedir(false); setComp('pedido'); setMsgs((m) => [...m, { de: 'yo', canal: 'WhatsApp', t: 'Hola Tomás, puedes pagar por transferencia o, si pagó otra persona, subir el comprobante en tu portal: academiaandes.reveniu.com/portal', f: 'ahora' }]); toast('Mensaje enviado'); }} />}
      {revisar && <Modal title="Revisar comprobante" sub="Subido por Tomás Rojas en su portal de pagos" primary="Aprobar y marcar pagado" onClose={() => setRevisar(false)} onPrimary={() => { setRevisar(false); setComp('aprobado'); toast('Cobro marcado como pagado'); }}>
        <div className="av-recibo">comprobante-transferencia.jpg</div>
        <Row a="Pagó" b="Jorge Rojas (tercero) · padre" /><Row a="Banco" b="BancoEstado" /><Row a="Monto" b="$39.900" strong /><Row a="Fecha" b="29 nov 2026" />
        <span className="t-help">Si no calza con tu cartola, puedes rechazarlo y le avisamos al cliente.</span>
      </Modal>}
    </>
  );
}

function Pedir({ c, onClose, onOk }) {
  const [canal, setCanal] = useState(['WhatsApp']);
  return (
    <Modal wide title="Pedir transferencia o comprobante" sub={`A ${c.n} · cobro de $39.900`} primary="Enviar mensaje" disabled={!canal.length} onClose={onClose} onPrimary={onOk}>
      <span className="t-label">Enviar por</span><div className="chips">{['WhatsApp', 'Correo', 'SMS'].map((x) => <button key={x} className={`chip m${canal.includes(x) ? ' on' : ''}`} onClick={() => setCanal(canal.includes(x) ? canal.filter((y) => y !== x) : [...canal, x])}>{x}</button>)}</div>
      <label className="field"><span className="t-label">Mensaje</span><textarea className="textarea" rows={5} defaultValue={'Hola Tomás, tu pago de Inglés B2 ($39.900) no se pudo procesar con tu tarjeta.\n\nPuedes pagar por transferencia desde tu portal o, si pagó otra persona, subir el comprobante ahí mismo: academiaandes.reveniu.com/portal'} /></label>
      <span className="t-help">El comprobante siempre se sube en el portal de pagos del cliente, no por WhatsApp ni correo.</span>
    </Modal>
  );
}
