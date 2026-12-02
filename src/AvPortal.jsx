import { useState } from 'react';
import { ArrowLeft, Check, Copy, Upload } from 'lucide-react';
import { $, Device, Radio, Row, Seg, useToast } from './AvUI.jsx';

/* ===================== Flujo: Portal de pagos del cliente ===================== */
export default function PortalDemo() {
  const [mobile, setMobile] = useState(true);
  const [k, setK] = useState(0);
  return (
    <div className="av-ck-page">
      <div className="av-devbar"><span className="t-label">Portal de pagos del cliente</span><Seg options={['Escritorio', 'Móvil']} value={mobile ? 'Móvil' : 'Escritorio'} onChange={(v) => setMobile(v === 'Móvil')} /><button className="btn btn-secondary btn-s" onClick={() => setK(k + 1)}>Reiniciar</button><span className="t-help" style={{ flex: 1, textAlign: 'right' }}>Pagar por transferencia o subir el comprobante si pagó un tercero</span></div>
      <div className="av-stagewrap"><Device mobile={mobile}><Portal key={k} /></Device></div>
    </div>
  );
}

function Portal() {
  const [paso, setPaso] = useState('inicio'); // inicio · transferir · subir · enviado
  const [quien, setQuien] = useState('tercero');
  const [archivo, setArchivo] = useState(false);
  const [toastEl, toast] = useToast();
  const back = (to) => <button className="flink" style={{ display: 'inline-flex', gap: 4, alignItems: 'center', alignSelf: 'flex-start' }} onClick={() => setPaso(to)}><ArrowLeft size={14} />Volver</button>;
  return (
    <div className="av-ck m">
      <div className="av-ck-head"><span className="av-logo">AA</span><b style={{ fontSize: 15 }}>Academia Andes</b><span style={{ flex: 1 }} /><span className="t-help">Tomás Rojas</span></div>
      <div className="av-ck-state">
        {paso === 'inicio' && <>
          <div className="t-l" style={{ fontSize: 24 }}>Hola, Tomás</div>
          <div className="card av-card" style={{ borderColor: '#F5DFA8' }}><span className="tag due" style={{ alignSelf: 'flex-start' }}>Pago pendiente</span><div className="t-m" style={{ fontSize: 18 }}>Inglés B2 · diciembre</div><Row a="Monto" b={$(39900)} strong /><Row a="Venció" b="28 nov 2026" />
            <span className="t-help">Tu tarjeta fue rechazada. Puedes pagar de otra forma:</span>
            <button className="btn btn-primary btn-block" onClick={() => setPaso('transferir')}>Pagar por transferencia</button>
            <button className="btn btn-secondary btn-block" onClick={() => setPaso('subir')}><Upload size={16} />Ya pagué / pagó otra persona</button></div>
          <div className="card av-card"><div className="t-m" style={{ fontSize: 16 }}>Tu suscripción</div><Row a="Plan" b="Inglés B2 · $39.900/mes" /><Row a="Medio de pago" b="Visa •••• 4242" /><button className="flink" style={{ alignSelf: 'flex-start' }} onClick={() => toast('Abriendo cambio de tarjeta')}>Cambiar medio de pago</button></div>
        </>}
        {paso === 'transferir' && <>{back('inicio')}
          <div className="card av-card"><div className="t-m" style={{ fontSize: 18 }}>Transfiere a esta cuenta</div><p className="t-small">Creada solo para este pago: se confirma sola, sin comprobante.</p>
            {[['Titular', 'Academia Andes SpA'], ['RUT', '76.543.210-K'], ['Banco', 'Banco de Chile'], ['Cuenta', 'Cta. corriente 0091 0045 4417'], ['Monto exacto', '$39.900']].map(([a, b]) => <Row key={a} a={a} b={b} />)}
            <button className="btn btn-secondary btn-block" onClick={() => toast('Datos copiados')}><Copy size={16} />Copiar datos</button>
            <button className="btn btn-primary btn-block" onClick={() => setPaso('enviado')}>Ya transferí</button>
            <span className="t-help">¿Pagó otra persona desde otra cuenta? <button className="flink" onClick={() => setPaso('subir')}>Sube el comprobante</button></span></div>
        </>}
        {paso === 'subir' && <>{back('inicio')}
          <div className="card av-card"><div className="t-m" style={{ fontSize: 18 }}>Subir comprobante de pago</div><p className="t-small">Academia Andes lo revisa y te avisa cuando quede pagado.</p>
            <span className="t-label">¿Quién hizo el pago?</span>
            <Radio on={quien === 'yo'} onClick={() => setQuien('yo')}>Yo, desde mi cuenta</Radio>
            <Radio on={quien === 'tercero'} onClick={() => setQuien('tercero')} sub="Un familiar, tu empresa u otra persona">Otra persona</Radio>
            {quien === 'tercero' && <><input className="input" placeholder="Nombre de quien pagó" defaultValue="Jorge Rojas" /><input className="input" placeholder="Relación (opcional)" defaultValue="Papá" /></>}
            <button className={`av-drop${archivo ? ' ok' : ''}`} onClick={() => setArchivo(true)}>{archivo ? <><Check size={18} />comprobante-transferencia.jpg · 240 KB</> : <><Upload size={18} />Toca para elegir una foto o PDF</>}</button>
            <button className="btn btn-primary btn-block" disabled={!archivo} onClick={() => setPaso('enviado')}>Enviar comprobante</button></div>
        </>}
        {paso === 'enviado' && <div className="card av-card av-center"><span className="av-ok"><Check size={20} /></span><div className="t-m">{archivo ? 'Comprobante enviado' : 'Estamos esperando tu transferencia'}</div><p className="t-small">{archivo ? 'Academia Andes lo revisará. Te avisaremos por correo y WhatsApp cuando el pago quede confirmado.' : 'Apenas llegue la confirmamos sola y te enviamos el recibo.'}</p><button className="btn btn-secondary btn-block" onClick={() => setPaso('inicio')}>Volver al portal</button></div>}
      </div>
      {toastEl}
    </div>
  );
}
