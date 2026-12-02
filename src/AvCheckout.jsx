import { useEffect, useMemo, useState } from 'react';
import { AlertTriangle, ArrowLeft, Check, Clock, Copy, Download, Lock, Mail, Minus, Plus, X } from 'lucide-react';
import { $, Check2, Device, Radio, Row, Seg, useToast } from './AvUI.jsx';

/* ===================== Catálogo de plantillas ===================== */
export const PLANTILLAS = [
  { id: '01', n: 'Chile: banco + transferencia', d: 'Cobro local en CLP sin tarjeta, con banco o transferencia.', tags: ['Único o recurrente', 'Dos columnas'], modo: ['Pago único', 'Plan recurrente', 'Locales e internacionales'], biz: 'Club Andino' },
  { id: '05', n: 'Planes para elegir', d: 'Elegir entre dos o más planes.', tags: ['Recurrente', 'Planes en fila'], modo: ['Plan recurrente'], biz: 'Club Andino' },
  { id: '06', n: 'Ecommerce', d: 'Carrito con varios productos y despacho.', tags: ['Varios productos', 'Resumen fijo'], modo: ['Varios productos', 'Pago único'], biz: 'Tienda Cordillera' },
  { id: '07', n: 'Entradas', d: 'Eventos con distintos tipos de entrada.', tags: ['Varios productos', 'Portada + selector'], modo: ['Varios productos', 'Pago único'], biz: 'Festival Sur' },
  { id: '10', n: 'Citas profesionales', d: 'Consultas con reserva de horario.', tags: ['Único o abono', 'Calendario → pago'], modo: ['Pago único'], biz: 'Centro Kiné Norte' },
  { id: '11', n: 'Colegios', d: 'Matrícula y mensualidades escolares.', tags: ['Recurrente + ítems', 'Lista de cargos'], modo: ['Plan recurrente', 'Varios productos'], biz: 'Colegio Los Robles' },
  { id: '12', n: 'Servicios B2B por hitos', d: 'Propuesta, firma y cobro por hitos.', tags: ['Por hitos', 'Documento + firma'], modo: ['Pago único', 'Plan recurrente'], biz: 'Estudio Pixel' },
  { id: '15', n: 'Chile en UF o dólares', d: 'Precio en UF o USD, cobrado en pesos o dólares.', tags: ['Recurrente', 'Conversión'], modo: ['Plan recurrente', 'Locales e internacionales'], biz: 'Club Andino' },
  { id: '16', n: 'Mandato PAC', d: 'Hoy pagas $0 y autorizas cobros futuros.', tags: ['Mandato · $0 hoy', 'Registro del medio'], modo: ['Plan recurrente'], biz: 'Club Andino' },
  { id: '17', n: 'Producto gratis', d: 'Solo email y aporte opcional.', tags: ['Gratis · aporte', 'Centrado'], modo: ['Pago único'], biz: 'Aula Abierta' },
  { id: '19', n: 'Donaciones y socios', d: 'Aporte único o socio, con certificado opcional.', tags: ['Único o recurrente', 'Montos sugeridos'], modo: ['Pago único', 'Plan recurrente'], biz: 'Fundación Aurora' },
  { id: '20', n: 'Suscripción para equipos', d: 'Un pago anual para varias personas.', tags: ['Recurrente', 'Asientos'], modo: ['Plan recurrente', 'Varios productos'], biz: 'Nube Gestión' },
  { id: '21', n: 'Formulario largo por pasos', d: 'Inscripciones con muchos datos antes de pagar.', tags: ['Único + recurrente', 'Pasos + resumen'], modo: ['Pago único', 'Plan recurrente'], biz: 'Colegio Los Robles' },
  { id: '02', n: 'Cobro internacional USD', d: 'Factura B2B a clientes en otros países.', tags: ['Único', 'Factura + instrucciones'], modo: ['Pago único', 'Locales e internacionales'], biz: 'Estudio Pixel' },
  { id: '03', n: 'Cobro local LatAm', d: 'Pix, SPEI, PSE o Debin según el país.', tags: ['Único o recurrente', 'Métodos por país'], modo: ['Locales e internacionales'], biz: 'Estudio Pixel' },
];
export const OTRAS = [
  { id: 'link', n: 'Link no disponible', d: 'Desactivado, vencido o sin cupos.' },
  { id: 'sitio', n: 'Checkout en el sitio del negocio', d: 'Overlay, salir sin pagar y componentes.' },
  { id: 'comprobante', n: 'Comprobante y correo', d: 'Pagado, por pagar y reembolsado.' },
];

const BANCOS = ['BancoEstado', 'Banco de Chile', 'Santander', 'BCI', 'Scotiabank', 'Otro banco'];

/* ===================== Página principal (selector de plantillas) ===================== */
export default function CheckoutDemo({ initial = '01', embedded = false, brand, forceMobile = false }) {
  const [tpl, setTpl] = useState(initial);
  const [mobile, setMobile] = useState(forceMobile);
  const [falla, setFalla] = useState(false);
  const [k, setK] = useState(0); // reinicia el flujo
  const p = PLANTILLAS.find((x) => x.id === tpl);
  return (
    <div className={embedded ? '' : 'av-ck-page'}>
      <div className="av-devbar">
        <span className="t-label">Lo que ve el cliente</span>
        <select className="input select" style={{ width: 'auto', height: 36, padding: '4px 36px 4px 12px', fontSize: 14 }} value={tpl} onChange={(e) => { setTpl(e.target.value); setK(k + 1); }}>
          <optgroup label="Plantillas">{PLANTILLAS.map((x) => <option key={x.id} value={x.id}>{x.id} · {x.n}</option>)}</optgroup>
          <optgroup label="Otras pantallas">{OTRAS.map((x) => <option key={x.id} value={x.id}>{x.n}</option>)}</optgroup>
        </select>
        <Seg options={['Escritorio', 'Móvil']} value={mobile ? 'Móvil' : 'Escritorio'} onChange={(v) => setMobile(v === 'Móvil')} />
        {p && <label className="av-mini"><input type="checkbox" checked={falla} onChange={(e) => setFalla(e.target.checked)} /> Simular que el banco rechaza</label>}
        <button className="btn btn-secondary btn-s" onClick={() => setK(k + 1)}>Reiniciar</button>
        <span className="t-help" style={{ flex: 1, textAlign: 'right' }}>{p ? p.d : OTRAS.find((x) => x.id === tpl)?.d}</span>
      </div>
      <div className="av-stagewrap">
        <Device mobile={mobile} bg={tpl === 'sitio' ? '#FBF7F2' : '#f6f7f9'}>
          {tpl === 'link' ? <LinkEstados key={k} mobile={mobile} />
            : tpl === 'sitio' ? <SitioNegocio key={k} mobile={mobile} />
              : tpl === 'comprobante' ? <ComprobanteDemo key={k} mobile={mobile} />
                : <Checkout key={tpl + k} tpl={tpl} mobile={mobile} falla={falla} brand={brand} />}
        </Device>
      </div>
    </div>
  );
}

/* ===================== Motor común ===================== */
function Header({ biz, mobile, lang = 'ES', setLang, brand }) {
  return (
    <div className="av-ck-head" style={brand?.fondo === 'Azul marino' ? { background: '#1F2A44', color: '#fff' } : null}>
      <span className="av-logo" style={brand?.acento ? { background: brand.acento } : null}>{biz.slice(0, 2).toUpperCase()}</span>
      <b style={{ fontSize: 15 }}>{biz}</b><span className="spacer" style={{ flex: 1 }} />
      {!mobile && <span className="t-help"><Lock size={12} /> {lang === 'EN' ? 'Secure payment' : 'Pago seguro'}</span>}
      <span className="av-lang">{['ES', 'EN'].map((l) => <button key={l} className={lang === l ? 'on' : ''} onClick={() => setLang?.(l)}>{l}</button>)}</span>
    </div>
  );
}

function Foot({ biz, en, redes }) {
  return (
    <div className="av-foot">
      {redes && <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', alignItems: 'center' }}><span className="t-help">Síguenos</span>{['Sitio web', 'Instagram', 'WhatsApp'].map((r) => <span key={r} className="chipm">{r}</span>)}</div>}
      <div style={{ display: 'flex', gap: 8 }}><span className="t-help" style={{ flex: 1 }}>{en ? 'Charged by' : 'Cobra'}: {biz}</span><span className="t-help">{en ? 'Powered by Reveniu' : 'Con tecnología de Reveniu'}</span></div>
    </div>
  );
}

const DATA = {
  '01': { item: 'Membresía Pro · 12 meses', total: 129990 },
  '05': { item: 'Plan', total: 24990 },
  '06': { item: 'Carrito', total: 0 },
  '07': { item: 'Entradas · Festival Sur', total: 0 },
  '10': { item: 'Consulta kinesiología', total: 35000 },
  '11': { item: 'Cargos 2027', total: 0 },
  '12': { item: 'Hito 1 · propuesta P-014', total: 1428000 },
  '15': { item: 'Plan anual empresas · 12 UF', total: 470880 },
  '16': { item: 'Mandato para cobros ocasionales', total: 0 },
  '17': { item: 'Kit de plantillas para docentes', total: 0 },
  '19': { item: 'Aporte', total: 10000 },
  '20': { item: 'Plan Equipo · anual', total: 0 },
  '21': { item: 'Matrícula 2027 · Tomás Rojas', total: 250000 },
  '02': { item: 'Invoice INV-2027-031', total: 4800 },
  '03': { item: 'Taller online · 1 cupo', total: 0 },
};

function Checkout({ tpl, mobile, falla, brand }) {
  const meta = PLANTILLAS.find((x) => x.id === tpl);
  const biz = meta.biz;
  const [lang, setLang] = useState(tpl === '02' ? 'EN' : 'ES');
  const en = lang === 'EN';
  const [estado, setEstado] = useState('form'); // form · procesando · esperando · exito · error · expirado
  const [metodo, setMetodo] = useState(tpl === '16' ? 'pac' : 'banco');
  const [banco, setBanco] = useState('Banco de Chile');
  const [hoja, setHoja] = useState(0); // paso de "Paga con tu banco"
  const [datos, setDatos] = useState({ email: '', nombre: '', apellido: '', rut: '' });
  const [autoriza, setAutoriza] = useState(false);
  const [toastEl, toast] = useToast();
  // estado propio de cada plantilla
  const [s, setS] = useState({ plan: 'Pro', anual: false, cart: { 'Polerón térmico': 1, 'Botella acero 750 ml': 2, 'Gorro lana': 1 }, despacho: 'Domicilio', tickets: { General: 2, Preferencial: 1 }, dia: 3, hora: '10:00', cargos: { Matrícula: true, Marzo: true, Abril: false, Seguro: false, Centro: false }, aporte: 0, asientos: 5, paso: 3, moneda: 'CLP', tipoDon: 'Socio mensual', montoDon: 10000, cert: true, pais: 'BR' });
  const set = (patch) => setS((x) => ({ ...x, ...patch }));

  const resumen = useMemo(() => calc(tpl, s), [tpl, s]);
  const total = resumen.total;
  const lleno = datos.email.includes('@') && (tpl === '17' || datos.nombre);
  const recurrente = ['01', '05', '15', '19', '20'].includes(tpl) && !(tpl === '19' && s.tipoDon === 'Aporte único');
  const listo = lleno && (!recurrente || autoriza || tpl === '01');
  const verbo = tpl === '19' ? 'Donar' : tpl === '05' ? 'Suscribirme por' : tpl === '10' ? 'Reservar y pagar' : tpl === '16' ? 'Autorizar y registrar' : tpl === '17' ? (s.aporte ? 'Aportar' : 'Descargar gratis') : en ? 'Pay' : 'Pagar';
  const monto = tpl === '02' ? `USD ${total.toLocaleString('en-US', { minimumFractionDigits: 2 })}` : tpl === '15' && s.moneda === 'USD' ? 'USD 492,10' : $(total);
  const boton = tpl === '16' ? verbo : tpl === '17' && !s.aporte ? verbo : `${verbo} ${monto}${tpl === '05' ? ' / mes' : ''}${metodo === 'banco' && tpl === '01' ? ' con tu banco' : ''}`;

  useEffect(() => {
    if (estado !== 'procesando') return;
    const t = setTimeout(() => setEstado(falla ? 'error' : 'exito'), 1600);
    return () => clearTimeout(t);
  }, [estado, falla]);

  const pagar = () => {
    if (metodo === 'banco' && ['01', '15', '05', '11', '12', '19', '21', '06', '07', '10', '20'].includes(tpl)) return setHoja(1);
    if (metodo === 'tef' || metodo === 'transferencia' || (tpl === '03' && s.pais !== 'CO')) return setEstado('esperando');
    setEstado('procesando');
  };

  const head = <Header biz={biz} mobile={mobile} lang={lang} setLang={setLang} brand={brand} />;
  const totalBar = mobile && <div className="av-totalbar"><span className="t-label" style={{ flex: 1 }}>{resumen.item}</span><b>{tpl === '02' ? 'USD 4,800' : $(total)}</b></div>;

  if (estado !== 'form') {
    return (
      <div className={`av-ck${mobile ? ' m' : ''}`}>
        {head}{totalBar}
        <div className="av-ck-state">
          <Estado estado={estado} metodo={metodo} total={monto} biz={biz} banco={banco} en={en} datos={datos}
            onYaTransferi={() => setEstado('procesando')} onExpira={() => setEstado('expirado')}
            onRetry={() => { setEstado('form'); setHoja(0); }} onCopy={() => toast('Datos copiados')} onPdf={() => toast('Descargando comprobante.pdf')} />
          <Foot biz={biz} en={en} redes={estado === 'exito'} />
        </div>
        {toastEl}
      </div>
    );
  }

  const left = <Contenido tpl={tpl} s={s} set={set} mobile={mobile} metodo={metodo} setMetodo={setMetodo} banco={banco} setBanco={setBanco} toast={toast} en={en} />;
  const sum = <Resumen r={resumen} tpl={tpl} en={en} />;
  const datosCard = (
    <div className="card av-card">
      <div className="t-m" style={{ fontSize: 18 }}>{tpl === '02' ? 'Pay by card' : tpl === '21' && s.paso < 5 ? 'Resumen' : 'Tus datos'}</div>
      {!(tpl === '21' && s.paso < 5) && <>
        <Field label={tpl === '17' ? 'Email (te enviamos la descarga)' : 'Email'} value={datos.email} onChange={(v) => setDatos({ ...datos, email: v })} placeholder="tu@correo.cl" />
        {tpl !== '17' && <div className="dos"><Field label={en ? 'First name' : 'Nombre'} value={datos.nombre} onChange={(v) => setDatos({ ...datos, nombre: v })} placeholder="María José" /><Field label={en ? 'Last name' : 'Apellido'} value={datos.apellido} onChange={(v) => setDatos({ ...datos, apellido: v })} placeholder="Fuentes" /></div>}
        {['01', '16', '19', '21', '11'].includes(tpl) && !(tpl === '19' && !s.cert) && <Field label={tpl === '19' ? 'RUT para el certificado' : 'RUT'} value={datos.rut} onChange={(v) => setDatos({ ...datos, rut: v })} placeholder="12.345.678-9" help="Se formatea solo al salir del campo." />}
        {!['01', '16', '17', '03', '02'].includes(tpl) && <MetodosMini metodo={metodo} setMetodo={setMetodo} />}
        {tpl === '02' && <Seg options={['Card', 'Wire']} value={metodo === 'tef' ? 'Wire' : 'Card'} onChange={(v) => setMetodo(v === 'Wire' ? 'tef' : 'tarjeta')} />}
        {recurrente && tpl !== '01' && <Check2 on={autoriza} onChange={setAutoriza}>Autorizo el cobro {tpl === '20' ? 'anual' : 'mensual'} de {tpl === '20' ? $(total) : monto} hasta que cancele.</Check2>}
        <button className="btn btn-primary btn-block av-pay" disabled={!listo} onClick={pagar}>{boton}</button>
        {!listo && <p className="t-help">Completa tus datos{recurrente && tpl !== '01' ? ' y autoriza el cobro' : ''} para continuar.</p>}
        <p className="t-help"><Lock size={12} /> {en ? 'Secure payment. Card details are encrypted and never reach the seller.' : tpl === '16' ? 'Hoy no se cobra nada. Recibirás el contrato y el mandato por correo.' : 'Pago seguro. Los datos de tu tarjeta se cifran y el negocio no los ve.'}</p>
      </>}
      {tpl === '21' && s.paso < 5 && <p className="t-help">El pago es el último paso. Hoy pagas {$(250000)}.</p>}
    </div>
  );

  return (
    <div className={`av-ck${mobile ? ' m' : ''}`}>
      {head}{totalBar}
      <div className="av-ck-body">
        <div className="av-ck-main">{!mobile && ['01', '15', '16', '19', '17', '03'].includes(tpl) && sum}{left}{mobile && datosCard}</div>
        {!mobile && <div className="av-ck-side">{!['01', '15', '16', '19', '17', '03'].includes(tpl) && sum}{datosCard}</div>}
      </div>
      <Foot biz={biz} en={en} />
      {hoja > 0 && <HojaBanco paso={hoja} setPaso={setHoja} banco={banco} setBanco={setBanco} total={monto} biz={biz} falla={falla}
        onClose={() => setHoja(0)} onDone={(ok) => { setHoja(0); setEstado(ok ? 'exito' : 'error'); }} />}
      {toastEl}
    </div>
  );
}

function calc(tpl, s) {
  const r = { item: DATA[tpl].item, rows: [], total: DATA[tpl].total, note: 'IVA incluido · boleta electrónica' };
  if (tpl === '05') { const pr = { Básico: 14990, Pro: 24990, Familia: 49990 }[s.plan] * (s.anual ? 10 : 1); r.item = `Plan ${s.plan} · ${s.anual ? 'anual' : 'mensual'}`; r.rows = [[r.item, $(pr)], ['Primer cobro', 'Hoy'], ['Luego', s.anual ? `${$(pr)} cada año` : `${$(pr)} el día 1 de cada mes`]]; r.total = pr; }
  if (tpl === '06') { const P = { 'Polerón térmico': 29990, 'Botella acero 750 ml': 12990, 'Gorro lana': 3000 }; const sub = Object.entries(s.cart).reduce((a, [k, q]) => a + P[k] * q, 0); const d = s.despacho === 'Domicilio' ? 3990 : 0; r.rows = [['Subtotal', $(sub)], ['Despacho', d ? $(d) : 'Gratis']]; r.total = sub + d; r.item = `${Object.values(s.cart).reduce((a, b) => a + b, 0)} productos`; }
  if (tpl === '07') { const P = { General: 15000, Preferencial: 24000 }; r.rows = Object.entries(s.tickets).filter(([, q]) => q).map(([k, q]) => [`${q} × ${k}`, $(P[k] * q)]); r.total = Object.entries(s.tickets).reduce((a, [k, q]) => a + P[k] * q, 0); r.note = 'IVA incluido · sin cargo por servicio'; r.item = `${Object.values(s.tickets).reduce((a, b) => a + b, 0)} entradas`; }
  if (tpl === '10') { r.rows = [['Consulta kinesiología', $(35000)], ['Día y hora', `${s.dia} dic · ${s.hora}`]]; r.note = 'Exento de IVA · boleta de honorarios'; }
  if (tpl === '11') { const P = { Matrícula: 250000, Marzo: 162000, Abril: 162000, Seguro: 18000, Centro: 25000 }; const N = { Matrícula: 'Matrícula 2027', Marzo: 'Mensualidad marzo', Abril: 'Mensualidad abril', Seguro: 'Seguro escolar', Centro: 'Centro de padres' }; r.rows = Object.entries(s.cargos).filter(([, v]) => v).map(([k]) => [N[k], $(P[k])]); r.total = Object.entries(s.cargos).reduce((a, [k, v]) => a + (v ? P[k] : 0), 0); r.note = 'Exento de IVA'; }
  if (tpl === '12') { r.rows = [['Hito 1 · Inicio', $(1200000)], ['IVA (19%)', $(228000)]]; r.note = 'Factura a Andes Consultores SpA'; }
  if (tpl === '15') { r.rows = [['Precio', '12 UF'], ['UF de hoy', $(39240)]]; r.note = 'El valor en pesos se fija al pagar'; }
  if (tpl === '16') { r.rows = [['Hoy pagas', '$0'], ['Cobros futuros', 'Según uso · aviso 3 días antes']]; r.note = 'Solo registras tu medio de pago.'; }
  if (tpl === '17') { r.total = s.aporte; r.rows = [['Producto', 'Gratis'], ['Aporte', s.aporte ? $(s.aporte) : '$0']]; r.note = ''; }
  if (tpl === '19') { r.total = s.montoDon; r.item = s.tipoDon === 'Socio mensual' ? 'Aporte mensual · socio' : 'Aporte único'; r.rows = [[r.item, $(s.montoDon)]]; r.note = s.cert ? 'Con certificado de donación (Ley 21.440)' : 'Sin certificado'; }
  if (tpl === '20') { r.total = s.asientos * 96000; r.rows = [[`${s.asientos} asientos × ${$(96000)}`, $(r.total)], ['Periodo', '1 dic 2026 – 1 dic 2027']]; r.item = `Plan Equipo · ${s.asientos} asientos`; }
  if (tpl === '21') { r.rows = [['Matrícula 2027', $(250000)], ['Mensualidad', `${$(162000)} desde marzo`]]; r.note = 'Exento de IVA'; }
  if (tpl === '02') { r.rows = [['UX research sprint', 'USD 4,800.00'], ['Tax', 'USD 0.00']]; r.note = 'Paid to Estudio Pixel SpA, Chile'; }
  if (tpl === '03') { const M = { BR: ['R$ 290,00', 'Brasil'], MX: ['MXN 1,050.00', 'México'], CO: ['COP 285.000', 'Colombia'], AR: ['ARS 96.500', 'Argentina'] }[s.pais]; r.rows = [['País', M[1]], ['Total', M[0]]]; r.note = 'Los métodos cambian según el país'; }
  return r;
}

function Resumen({ r, tpl, en }) {
  return (
    <div className="card av-card" style={{ gap: 6 }}>
      <span className="t-caps" style={{ color: 'var(--texto-2)' }}>{en ? 'Summary' : 'Resumen'}</span>
      <div className="t-label">{r.item}</div>
      {r.rows.map(([a, b]) => <Row key={a} a={a} b={b} />)}
      <div className="av-row" style={{ borderTop: '1px solid var(--borde)', paddingTop: 10, marginTop: 4 }}><span className="t-label">{tpl === '16' ? 'Hoy' : en ? 'Total due' : 'Total'}</span><b style={{ fontSize: 24 }}>{tpl === '02' ? 'USD 4,800.00' : $(r.total)}</b></div>
      {r.note && <span className="t-help" style={{ textAlign: 'right' }}>{r.note}</span>}
    </div>
  );
}

function Field({ label, value, onChange, placeholder, help }) {
  return <label className="field" style={{ gap: 6 }}><span className="t-label">{label}</span><input className="input" value={value} placeholder={placeholder} onChange={(e) => onChange(e.target.value)} />{help && <span className="t-help">{help}</span>}</label>;
}

function MetodosMini({ metodo, setMetodo }) {
  return <div className="av-mets">{[['banco', 'Tu banco'], ['tarjeta', 'Tarjeta'], ['tef', 'Transferencia']].map(([k, l]) => <button key={k} className={metodo === k ? 'on' : ''} onClick={() => setMetodo(k)}>{l}</button>)}</div>;
}

/* ===================== Contenido de cada plantilla ===================== */
function Qty({ q, onChange, max = 9 }) {
  return <span className="av-qty"><button onClick={() => onChange(Math.max(0, q - 1))} aria-label="Restar"><Minus size={14} /></button><b>{q}</b><button onClick={() => onChange(Math.min(max, q + 1))} aria-label="Sumar"><Plus size={14} /></button></span>;
}

function Contenido({ tpl, s, set, mobile, metodo, setMetodo, banco, setBanco, toast, en }) {
  if (tpl === '01' || tpl === '15') return (
    <>
      {tpl === '15' && <div className="aviso" style={{ flexDirection: 'column', gap: 8, background: '#EEF2FD' }}>
        <span className="t-label">¿En qué moneda pagas?</span><Seg options={['Pesos (CLP)', 'Dólares (USD)']} value={s.moneda === 'USD' ? 'Dólares (USD)' : 'Pesos (CLP)'} onChange={(v) => set({ moneda: v.includes('USD') ? 'USD' : 'CLP' })} />
        <span className="t-help">{s.moneda === 'USD' ? 'USD 492,10 con tarjeta. Tu banco puede cobrar comisión por cambio de moneda.' : 'El monto en pesos se calcula con el valor de la UF del día en que se procesa el pago.'}</span></div>}
      <div className="t-m" style={{ fontSize: 18 }}>¿Cómo quieres pagar?</div>
      <div className={`card av-card av-met${metodo === 'banco' ? ' on' : ''}`}>
        <Radio on={metodo === 'banco'} onClick={() => setMetodo('banco')} right={!mobile && <span className="chipm">ETPAY</span>}>Paga con tu banco</Radio>
        {metodo === 'banco' && <><span className="t-help">Apruebas el pago en la app de tu banco. Hasta $7.000.000 por pago.</span>
          <div className="av-banks">{BANCOS.map((b) => <button key={b} className={banco === b ? 'on' : ''} onClick={() => setBanco(b)}>{b}</button>)}</div></>}
      </div>
      <div className={`card av-card av-met${metodo === 'tef' ? ' on' : ''}`}>
        <Radio on={metodo === 'tef'} onClick={() => setMetodo('tef')} right={!mobile && <span className="chipm">Confirmación automática</span>}>Transferencia a cuenta única</Radio>
        {metodo === 'tef' && <span className="t-help">Al pagar te mostramos una cuenta creada solo para este pago. La confirmamos sola, sin comprobante.</span>}
      </div>
      <div className={`card av-card av-met${metodo === 'tarjeta' ? ' on' : ''}`}>
        <Radio on={metodo === 'tarjeta'} onClick={() => setMetodo('tarjeta')}>Tarjeta de crédito o débito</Radio>
        {metodo === 'tarjeta' && <><input className="input" placeholder="1234 1234 1234 1234" /><div className="dos"><input className="input" placeholder="MM / AA" /><input className="input" placeholder="Código" /></div></>}
      </div>
    </>
  );
  if (tpl === '16') return (
    <>
      <div className="t-m" style={{ fontSize: 18 }}>¿Con qué te cobramos después?</div>
      <div className={`card av-card av-met${metodo === 'pac' ? ' on' : ''}`}><Radio on={metodo === 'pac'} onClick={() => setMetodo('pac')}>PAC: cargo automático en tu cuenta</Radio>
        {metodo === 'pac' && <><span className="t-help">Autorizas a Club Andino a cargar tu cuenta según tu contrato. Puedes revocarlo cuando quieras.</span><select className="input select"><option>Banco de Chile</option><option>BancoEstado</option></select><input className="input" placeholder="N° de cuenta corriente o vista" /></>}</div>
      <div className={`card av-card av-met${metodo === 'tarjeta' ? ' on' : ''}`}><Radio on={metodo === 'tarjeta'} onClick={() => setMetodo('tarjeta')}>Registrar una tarjeta</Radio></div>
    </>
  );
  if (tpl === '05') return (
    <>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}><div className="t-m" style={{ fontSize: 20, flex: 1 }}>Elige tu plan</div><Seg options={['Mensual', 'Anual · 2 meses gratis']} value={s.anual ? 'Anual · 2 meses gratis' : 'Mensual'} onChange={(v) => set({ anual: v !== 'Mensual' })} /></div>
      <div className={mobile ? 'av-col' : 'tres'}>{[['Básico', 14990, ['1 sede', 'Clases grupales']], ['Pro', 24990, ['Todas las sedes', 'Clases ilimitadas', '1 invitado al mes']], ['Familia', 49990, ['Hasta 4 personas', 'Todas las sedes']]].map(([n, pr, f]) => (
        <button key={n} className={`av-plan${s.plan === n ? ' on' : ''}`} onClick={() => set({ plan: n })}><span style={{ display: 'flex', gap: 8, alignItems: 'center' }}><span className={`av-dot${s.plan === n ? ' on' : ''}`} /><b>{n}</b>{n === 'Pro' && <span className="tag naranja" style={{ marginLeft: 'auto', fontSize: 11 }}>Más elegido</span>}</span><span style={{ fontSize: 22, fontWeight: 600 }}>{$(pr * (s.anual ? 10 : 1))}<span className="t-help"> /{s.anual ? 'año' : 'mes'}</span></span>{f.map((x) => <span key={x} className="t-help">✓ {x}</span>)}</button>))}</div>
    </>
  );
  if (tpl === '06') return (
    <>
      <div className="card av-card"><div className="t-m" style={{ fontSize: 17 }}>Tu carrito</div>{Object.entries(s.cart).map(([k, q]) => <div key={k} className="av-line"><span className="av-thumb" /><span style={{ flex: 1 }}><span className="t-label" style={{ display: 'block' }}>{k}</span><span className="t-help">{$({ 'Polerón térmico': 29990, 'Botella acero 750 ml': 12990, 'Gorro lana': 3000 }[k])}</span></span><Qty q={q} onChange={(v) => set({ cart: { ...s.cart, [k]: v } })} /></div>)}</div>
      <div className="card av-card"><div className="t-m" style={{ fontSize: 17 }}>Entrega</div>
        <Radio on={s.despacho === 'Domicilio'} onClick={() => set({ despacho: 'Domicilio' })} sub="$3.990 · llega el martes">Despacho a domicilio</Radio>
        <Radio on={s.despacho === 'Retiro'} onClick={() => set({ despacho: 'Retiro' })} sub="Gratis · listo mañana">Retiro en tienda Providencia</Radio>
        {s.despacho === 'Domicilio' && <input className="input" placeholder="Dirección de despacho" defaultValue="Av. Italia 1450, Ñuñoa" />}</div>
    </>
  );
  if (tpl === '07') return (
    <>
      <div className="card av-card" style={{ padding: 0, overflow: 'hidden', gap: 0 }}><div style={{ height: mobile ? 120 : 180, background: 'var(--suave)' }} /><div style={{ padding: 18 }}><div className="t-m">Festival Sur 2027</div><p className="t-small">Sábado 18 de enero · 16:00 · Parque O’Higgins</p></div></div>
      <div className="card av-card"><div className="t-m" style={{ fontSize: 17 }}>Elige tus entradas</div>
        {[['General', 15000], ['Preferencial', 24000]].map(([k, pr]) => <div key={k} className="av-line"><span style={{ flex: 1 }}><span className="t-label" style={{ display: 'block' }}>{k}</span><span className="t-help">{$(pr)}</span></span><Qty q={s.tickets[k]} max={6} onChange={(v) => set({ tickets: { ...s.tickets, [k]: v } })} /></div>)}
        <div className="av-line" style={{ opacity: .55 }}><span style={{ flex: 1 }}><span className="t-label" style={{ display: 'block' }}>Preventa</span><span className="t-help">Agotada</span></span></div>
        <span className="t-help">Máximo 6 por compra. Te llegan al correo con un QR por persona.</span></div>
    </>
  );
  if (tpl === '10') return (
    <div className="card av-card"><div className="t-m" style={{ fontSize: 17 }}>Elige día y hora</div><span className="t-label">Diciembre 2026</span>
      <div className="av-cal">{['L', 'M', 'M', 'J', 'V', 'S', 'D'].map((d, i) => <span key={i} className="t-help" style={{ textAlign: 'center' }}>{d}</span>)}
        {Array.from({ length: 21 }, (_, i) => i + 1).map((d) => { const off = [6, 7, 13, 14, 20, 21].includes(d); return <button key={d} disabled={off} className={s.dia === d ? 'on' : ''} onClick={() => set({ dia: d })}>{d}</button>; })}</div>
      <span className="t-label">Horarios del {s.dia} de diciembre</span>
      <div className="chips">{['09:00', '10:00', '11:30', '15:00', '16:30'].map((h) => <button key={h} disabled={h === '15:00'} className={`chip m${s.hora === h ? ' on' : ''}`} onClick={() => set({ hora: h })}>{h}</button>)}</div>
      <span className="t-help">Consulta de 50 minutos · puedes reagendar hasta 24 horas antes.</span></div>
  );
  if (tpl === '11') return (
    <div className="card av-card"><div className="t-m" style={{ fontSize: 17 }}>Cargos de Tomás Rojas · 4° básico 2027</div>
      {[['Matrícula', 'Matrícula 2027', 250000, 'Obligatorio'], ['Marzo', 'Mensualidad marzo', 162000, 'Vence el 5 de marzo'], ['Abril', 'Mensualidad abril', 162000], ['Seguro', 'Seguro escolar (opcional)', 18000], ['Centro', 'Cuota centro de padres', 25000]].map(([k, n, v, sub]) => (
        <div key={k} className="av-line"><Check2 on={s.cargos[k]} onChange={(on) => k !== 'Matrícula' && set({ cargos: { ...s.cargos, [k]: on } })} sub={sub}>{n}</Check2><span style={{ flex: 1 }} /><b className="t-label">{$(v)}</b></div>))}
      <span className="t-help">Marca lo que pagas hoy. Lo demás queda en tu portal.</span></div>
  );
  if (tpl === '12') return (
    <>
      <div className="card av-card"><div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}><div className="t-m" style={{ fontSize: 17, flex: 1 }}>Propuesta P-2027-014</div><span className="tag ok">Aprobada internamente</span></div>
        <p className="t-small">Rediseño del sitio y tienda online. Incluye 3 rondas de cambios y 6 meses de soporte.</p>
        <div className="chips">{['v1 · 12 oct', 'v2 · 30 oct', 'v3 · 18 nov'].map((v, i) => <span key={v} className={`chip m${i === 2 ? ' on' : ''}`} style={{ display: 'inline-flex', alignItems: 'center' }}>{v}</span>)}</div>
        <div className="aviso" style={{ alignItems: 'center' }}><span className="tag naranja">PDF</span><span className="t-label" style={{ flex: 1 }}>Contrato de servicios.pdf</span><button className="flink" onClick={() => toast('Abriendo el contrato')}>Ver</button></div>
        <div className="aviso ok"><Check size={16} color="var(--ok-texto)" /><span className="t-small">Firmado por Rodrigo Vega el 20 nov 2026</span></div></div>
      <div className="card av-card"><div className="t-m" style={{ fontSize: 17 }}>Calendario de cobros por hitos</div>
        {[['Hito 1 · Inicio del proyecto', 'Hoy · pagar ahora', '$1.428.000'], ['Hito 2 · Diseño aprobado', 'Se cobra al aprobar', '$1.428.000'], ['Hito 3 · Sitio publicado', 'Se cobra al publicar', '$1.904.000'], ['Soporte mensual', 'Desde marzo · 6 meses', '$119.000/mes']].map(([a, b, c], i) => <div key={a} className="av-line"><span style={{ flex: 1 }}><span className="t-label" style={{ display: 'block' }}>{a}</span><span className="t-help" style={i === 0 ? { color: 'var(--naranja-tinta)' } : null}>{b}</span></span><b className="t-label">{c}</b></div>)}</div>
    </>
  );
  if (tpl === '17') return (
    <div className="card av-card" style={{ alignItems: 'center', textAlign: 'center' }}><span className="av-thumb" style={{ width: 88, height: 88 }} /><div className="t-m">Kit de plantillas para docentes</div><p className="t-small">12 planificaciones editables. Gratis: si te sirve, puedes dejar un aporte.</p><span className="tag ok">Gratis</span>
      <span className="t-label">Aporte opcional</span><div className="chips" style={{ justifyContent: 'center' }}>{[0, 2000, 5000].map((v) => <button key={v} className={`chip m${s.aporte === v ? ' on' : ''}`} onClick={() => set({ aporte: v })}>{$(v)}</button>)}</div></div>
  );
  if (tpl === '19') return (
    <div className="card av-card"><div className="t-m" style={{ fontSize: 18 }}>Hazte socio de Fundación Aurora</div>
      <Seg options={['Aporte único', 'Socio mensual']} value={s.tipoDon} onChange={(v) => set({ tipoDon: v })} />
      <div className="chips">{[5000, 10000, 20000].map((v) => <button key={v} className={`chip m${s.montoDon === v ? ' on' : ''}`} onClick={() => set({ montoDon: v })}>{$(v)}</button>)}</div>
      <Check2 on={s.cert} onChange={(v) => set({ cert: v })} sub="Lo emite Fundación Aurora y te llega por correo. Te pedimos tu RUT.">Quiero certificado de donación (Ley 21.440)</Check2>
      <span className="t-help">Opcional: Reveniu no emite el certificado; solo lo ofrece si el comercio lo emite.</span></div>
  );
  if (tpl === '20') return (
    <div className="card av-card"><div className="t-m" style={{ fontSize: 17 }}>Plan Equipo · anual</div>
      <div className="av-line"><span style={{ flex: 1 }}><span className="t-label" style={{ display: 'block' }}>Asientos</span><span className="t-help">{$(96000)} por persona al año</span></span><Qty q={s.asientos} max={50} onChange={(v) => set({ asientos: Math.max(1, v) })} /></div>
      <span className="t-label">Asignar a tu equipo (puedes hacerlo después)</span>
      {['tu@empresa.cl · tú', 'camila@empresa.cl', ''].map((e, i) => <input key={i} className="input" defaultValue={e} placeholder="correo@empresa.cl" />)}
      <span className="t-help">{Math.max(0, s.asientos - 2)} asientos sin asignar · renovación automática el 1 dic 2027.</span></div>
  );
  if (tpl === '21') {
    const PASOS = ['Alumno', 'Apoderado', 'Salud', 'Documentos', 'Pago'];
    return (
      <div className={mobile ? 'av-col' : 'av-pasos'}>
        <div className="card av-card av-pasolist">{PASOS.map((p, i) => <button key={p} className={`av-paso${s.paso === i + 1 ? ' on' : ''}${s.paso > i + 1 ? ' ok' : ''}`} onClick={() => i + 1 <= s.paso && set({ paso: i + 1 })}><span>{s.paso > i + 1 ? '✓' : i + 1}</span>{(!mobile || s.paso === i + 1) && p}</button>)}</div>
        <div className="card av-card" style={{ flex: 1 }}>
          <div className="t-m" style={{ fontSize: 17 }}>Paso {s.paso} de 5 · {PASOS[s.paso - 1]}</div>
          {s.paso === 1 && <><input className="input" placeholder="Nombre del alumno" defaultValue="Tomás Rojas" /><input className="input" placeholder="Fecha de nacimiento" defaultValue="12/04/2018" /><span className="t-help">Es menor de 18: el siguiente paso pide apoderado.</span></>}
          {s.paso === 2 && <><input className="input" defaultValue="Andrea Rojas" /><input className="input" defaultValue="+56 9 8765 4321" /></>}
          {s.paso === 3 && <><select className="input select"><option>Fonasa</option><option>Isapre</option></select><input className="input" placeholder="Alergias o condiciones" /></>}
          {s.paso === 4 && <><div className="aviso"><Download size={16} /><span className="t-small" style={{ flex: 1 }}>Reglamento interno.pdf</span></div><Check2 on onChange={() => {}}>Leí y acepto el reglamento</Check2><span className="t-help">El certificado de nacimiento se puede subir después: la inscripción queda «pendiente de documentos».</span></>}
          {s.paso === 5 && <span className="t-small">Revisa y paga. Cada bloque tiene «Editar». Completa tus datos a la derecha.</span>}
          <span className="t-help">Guardamos tu avance: puedes seguir después desde el link de tu correo.</span>
          <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end' }}><button className="btn btn-secondary btn-s" disabled={s.paso === 1} onClick={() => set({ paso: s.paso - 1 })}>Atrás</button>{s.paso < 5 && <button className="btn btn-primary btn-s" onClick={() => set({ paso: s.paso + 1 })}>Continuar</button>}</div>
        </div>
      </div>
    );
  }
  if (tpl === '02') return (
    <>
      <div className="card av-card"><div style={{ display: 'flex', gap: 8 }}><div className="t-m" style={{ fontSize: 17, flex: 1 }}>Invoice INV-2027-031</div><span className="tag due">Due Dec 15, 2026</span></div><Row a="Bill to" b="Northwind Labs Inc." /><Row a="Service" b="UX research sprint" /><Row a="Amount" b="USD 4,800.00" strong /></div>
      <div className="card av-card"><div className="t-m" style={{ fontSize: 17 }}>Pay by international wire</div>{[['Beneficiary', 'Estudio Pixel SpA'], ['Bank', 'Banco de Chile'], ['SWIFT', 'BCHICLRM'], ['Account', 'USD 00-123-45678-09'], ['Reference', 'INV-2027-031']].map(([a, b]) => <div key={a} className="av-line"><span className="t-help" style={{ width: 96 }}>{a}</span><span className="t-label" style={{ flex: 1 }}>{b}</span><button className="icon-btn" onClick={() => toast('Copied')}><Copy size={14} /></button></div>)}<span className="t-help">Include the reference. Wire fees are paid by the sender.</span></div>
    </>
  );
  if (tpl === '03') {
    const P = { BR: ['Pix', 'Abre la app de tu banco, elige Pix y escanea el código.'], MX: ['SPEI', 'Usa esta CLABE única desde tu banca en línea.'], CO: ['PSE', 'Te llevamos al sitio de tu banco para aprobar el pago.'], AR: ['Debin', 'Te enviamos una solicitud de débito que apruebas en tu banco.'] }[s.pais];
    return (
      <div className="card av-card"><span className="t-label">País del comprador</span>
        <Seg options={['BR', 'MX', 'CO', 'AR']} value={s.pais} onChange={(v) => set({ pais: v })} />
        <div className="t-m" style={{ fontSize: 18 }}>Paga con {P[0]}</div><span className="t-small">{P[1]}</span>
        {s.pais === 'BR' && <div className="av-qr" />}
        {s.pais === 'MX' && <Row a="CLABE" b="646 180 1234 5678 9012" strong />}
        {s.pais === 'CO' && <><select className="input select"><option>Persona natural</option></select><div className="dos"><select className="input select"><option>Cédula</option></select><input className="input" defaultValue="1.020.334.556" /></div><select className="input select"><option>Bancolombia</option></select></>}
        {s.pais === 'AR' && <><input className="input" defaultValue="mjfuentes.pixel.mp" /><input className="input" defaultValue="27-33445566-1" /></>}
        <span className="t-help">{s.pais === 'BR' ? 'En Colombia se muestra Bre-B y en Argentina y Perú el QR del país.' : 'Por confirmar con el proveedor los datos exactos de cada país.'}</span></div>
    );
  }
  return null;
}

/* ===================== Estados del pago ===================== */
function Estado({ estado, metodo, total, biz, banco, en, datos, onYaTransferi, onExpira, onRetry, onCopy, onPdf }) {
  const [seg, setSeg] = useState(23 * 60 + 41);
  useEffect(() => { if (estado !== 'esperando') return; const t = setInterval(() => setSeg((x) => Math.max(0, x - 1)), 1000); return () => clearInterval(t); }, [estado]);
  if (estado === 'procesando') return (
    <div className="card av-card av-center"><span className="av-spin" /><div className="t-m">{en ? 'Processing…' : 'Procesando tu pago…'}</div><p className="t-small">No cierres esta página ni presiones atrás.</p><Row a="Monto" b={total} strong /><button className="btn btn-primary btn-block" disabled>Procesando…</button></div>
  );
  if (estado === 'esperando') return (
    <div className="card av-card"><span className="tag due">4 · Esperando confirmación</span><div className="t-m" style={{ fontSize: 18 }}>Transfiere a esta cuenta</div><p className="t-small">La creamos solo para este pago. Apenas llegue, la confirmamos solos.</p>
      <div className="aviso" style={{ flexDirection: 'column', gap: 4 }}>{[['Titular', biz + ' SpA'], ['Banco', 'Banco de Chile'], ['Cuenta', 'Cta. corriente 0091 •••• 4417'], ['Monto exacto', total]].map(([a, b]) => <Row key={a} a={a} b={b} />)}</div>
      <button className="btn btn-secondary btn-block" onClick={onCopy}><Copy size={16} />Copiar todos los datos</button>
      <div className="aviso" style={{ background: '#FFF6E0', borderColor: '#F5DFA8', alignItems: 'center' }}><Clock size={16} /><span className="t-small" style={{ color: '#8A4B00' }}>Esta cuenta vence en {String(Math.floor(seg / 60)).padStart(2, '0')}:{String(seg % 60).padStart(2, '0')}. Esperando tu transferencia…</span></div>
      <button className="btn btn-primary btn-block" onClick={onYaTransferi}>Ya transferí</button>
      <p className="t-help">No necesitas enviar comprobante: la conciliación es automática.</p>
      <button className="flink" style={{ alignSelf: 'flex-start', fontSize: 13 }} onClick={onExpira}>Simular: venció el plazo</button></div>
  );
  if (estado === 'exito') return (
    <div className="card av-card"><span className="tag ok">5 · Éxito</span><div style={{ display: 'flex', gap: 10, alignItems: 'center' }}><span className="av-ok"><Check size={18} /></span><div><div className="t-m" style={{ fontSize: 18 }}>{en ? 'Payment received!' : '¡Pago recibido!'}</div><span className="t-help">Te enviamos el comprobante a {datos.email || 'tu correo'}</span></div></div>
      {[['Comercio', biz + ' SpA'], ['Monto', total], ['Método', metodo === 'banco' ? `Paga con tu banco · ${banco}` : metodo === 'tef' ? 'Transferencia a cuenta única' : metodo === 'pac' ? 'Mandato PAC registrado' : 'Visa •••• 4242'], ['Fecha y hora', '1 dic 2026 · 22:58'], ['N° de orden', 'CA-2026-118342'], ['Documento', 'Boleta electrónica N° 40.118']].map(([a, b]) => <Row key={a} a={a} b={b} />)}
      <button className="btn btn-secondary btn-block" onClick={onPdf}><Download size={16} />Descargar comprobante (PDF)</button>
      <p className="t-help">Consentimientos aceptados el 1 dic 2026, 22:57. Los ves en tu comprobante.</p></div>
  );
  if (estado === 'error') return (
    <div className="card av-card"><span className="tag" style={{ background: 'var(--late-fondo)', color: 'var(--late-texto)' }}>6 · Error</span><div className="t-m" style={{ fontSize: 18 }}>Tu banco no autorizó el pago</div><p className="t-small">No se hizo ningún cargo. La operación superó el límite diario de tu cuenta.</p><p className="t-small" style={{ color: 'var(--texto)' }}>Prueba con otro banco, paga con tarjeta o inténtalo mañana. Tus datos siguen escritos.</p>
      <button className="btn btn-primary btn-block" onClick={onRetry}>Reintentar o cambiar método</button></div>
  );
  return (
    <div className="card av-card"><span className="tag neutral">7 · Expirado</span><div className="t-m" style={{ fontSize: 18 }}>La cuenta para transferir venció</div><p className="t-small">Pasaron 24 horas sin recibir tu transferencia. No se hizo ningún cargo. Si ya transferiste, el dinero vuelve solo en 1 a 2 días hábiles.</p>
      <button className="btn btn-primary btn-block" onClick={onRetry}>Generar un nuevo pago</button></div>
  );
}

/* ===================== Paga con tu banco: 6 pasos ===================== */
function HojaBanco({ paso, setPaso, banco, setBanco, total, biz, falla, onClose, onDone }) {
  const [cuenta, setCuenta] = useState('corriente');
  useEffect(() => {
    if (paso === 5) { const t = setTimeout(() => (falla ? onDone(false) : setPaso(6)), 1500); return () => clearTimeout(t); }
    if (paso === 6) { const t = setTimeout(() => onDone(true), 1300); return () => clearTimeout(t); }
  }, [paso]); // eslint-disable-line
  const titulos = ['Elige tu banco', `Ingresa a ${banco}`, '¿Desde qué cuenta pagas?', 'Autoriza el pago', 'Procesando…', 'Transferencia aprobada'];
  return (
    <div className="av-sheet-veil">
      <div className="av-sheet pop">
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}><b>Paga con tu banco</b><span className="chipm">ETPAY</span><span style={{ flex: 1 }} /><span className="t-help">Paso {paso} de 6</span><button className="icon-btn" onClick={onClose} aria-label="Cerrar"><X size={16} /></button></div>
        <div className="av-prog">{[1, 2, 3, 4, 5, 6].map((i) => <span key={i} className={i <= paso ? 'on' : ''} />)}</div>
        <div className="t-m" style={{ fontSize: 18 }}>{titulos[paso - 1]}</div>
        {paso === 1 && <div className="av-banks">{BANCOS.map((b) => <button key={b} className={banco === b ? 'on' : ''} onClick={() => setBanco(b)}>{b}</button>)}</div>}
        {paso === 2 && <><input className="input" defaultValue="16.482.019-3" /><input className="input" type="password" defaultValue="clave1234" /><span className="t-help">Tus claves van directo a tu banco. Ni {biz} ni Reveniu las ven.</span></>}
        {paso === 3 && <><Radio on={cuenta === 'corriente'} onClick={() => setCuenta('corriente')} sub="Saldo disponible">Cuenta corriente •••• 2231</Radio><Radio on={cuenta === 'vista'} onClick={() => setCuenta('vista')} sub="Saldo disponible">Cuenta vista •••• 8890</Radio></>}
        {paso === 4 && <><Row a="Pagas a" b={biz + ' SpA'} /><Row a="Monto" b={total} strong /><input className="input" placeholder="Código de tu app o tarjeta de coordenadas" defaultValue="482913" /></>}
        {paso === 5 && <div className="av-center"><span className="av-spin" /><span className="t-small">Tu banco está confirmando el pago. No cierres esta ventana.</span></div>}
        {paso === 6 && <div className="av-center"><span className="av-ok"><Check size={20} /></span><b>{total} pagados a {biz}</b><span className="t-help">Volviendo al comercio…</span></div>}
        {paso < 5 && <button className="btn btn-primary btn-block" onClick={() => setPaso(paso + 1)}>{paso === 4 ? `Autorizar ${total}` : 'Continuar'}</button>}
      </div>
    </div>
  );
}

/* ===================== Otras pantallas del cliente ===================== */
function LinkEstados({ mobile }) {
  const [e, setE] = useState('Desactivado');
  const C = { Desactivado: ['Este link no está disponible', 'Academia Andes pausó los pagos de este link. Si crees que es un error, escríbeles.', 'Escribir a Academia Andes'], Vencido: ['Este link venció', 'Las inscripciones a Inglés B2 · 2027 cerraron el 31 de enero. No se hizo ningún cargo.', 'Escribir a Academia Andes'], 'Sin cupos': ['Se agotaron los cupos', 'El Taller intensivo llegó a sus 30 cupos. Te avisamos si se libera uno.', 'Avisarme si hay cupo'] }[e];
  const [toastEl, toast] = useToast();
  return (
    <div className={`av-ck${mobile ? ' m' : ''}`}>
      <Header biz="Academia Andes" mobile={mobile} />
      <div className="av-ck-state">
        <Seg options={['Desactivado', 'Vencido', 'Sin cupos']} value={e} onChange={setE} />
        <div className="card av-card"><span className="av-ok" style={{ background: 'var(--suave)', color: 'var(--texto-2)' }}>{e === 'Sin cupos' ? <AlertTriangle size={18} /> : <Clock size={18} />}</span><div className="t-m">{C[0]}</div><p className="t-small">{C[1]}</p>
          {e === 'Sin cupos' && <input className="input" placeholder="tu@correo.cl" />}
          <button className={`btn ${e === 'Sin cupos' ? 'btn-primary' : 'btn-secondary'} btn-block`} onClick={() => toast(e === 'Sin cupos' ? 'Te avisaremos si se libera un cupo' : 'Abriendo tu correo')}>{C[2]}</button></div>
        <Foot biz="Academia Andes SpA" />
      </div>
      {toastEl}
    </div>
  );
}

function SitioNegocio({ mobile }) {
  const [modo, setModo] = useState('Overlay');
  const [abierto, setAbierto] = useState(false);
  const [salir, setSalir] = useState(false);
  const [ok, setOk] = useState(false);
  return (
    <div className="av-site">
      <div className="av-site-nav"><b>academiaandes.cl</b><span style={{ flex: 1 }} />{!mobile && ['Cursos', 'Nosotros', 'Contacto'].map((x) => <span key={x} className="t-small" style={{ color: 'var(--texto)' }}>{x}</span>)}</div>
      <div style={{ padding: '10px 20px' }}><Seg options={['Overlay', 'Componentes en la página']} value={modo} onChange={(v) => { setModo(v); setAbierto(false); setOk(false); }} /></div>
      <div className={mobile ? 'av-col' : 'av-site-body'} style={{ padding: 20, gap: 24 }}>
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 14 }}><h1 className="t-xl" style={{ fontSize: mobile ? 30 : 44 }}>Inglés B2 · 2027</h1><p className="t-body">Clases en vivo dos veces por semana. Matrícula abierta hasta el 31 de enero.</p>
          {modo === 'Overlay' && <button className="btn" style={{ background: '#1F3A5F', color: '#fff', alignSelf: 'flex-start' }} onClick={() => { setAbierto(true); setOk(false); }}>Inscribirme · $136.400</button>}
          <span className="tag naranja">Sitio del negocio (no es de Reveniu)</span></div>
        {modo !== 'Overlay' && <div className="card av-card" style={{ width: mobile ? '100%' : 420 }}><div className="t-m" style={{ fontSize: 18 }}>Inscríbete</div><input className="input" defaultValue="Camila Rojas" /><select className="input select"><option>Martes y jueves · 19:00</option></select>
          <div className="av-comp"><span className="tag naranja">Componente de Reveniu</span><div className="dos"><button className="btn btn-primary btn-s">Apple Pay</button><button className="btn btn-secondary btn-s">Google Pay</button></div><input className="input" placeholder="Número de tarjeta" /></div>
          <button className="btn" style={{ background: '#1F3A5F', color: '#fff' }} onClick={() => setOk(true)}>{ok ? '✓ Pagado' : 'Pagar $136.400'}</button><span className="t-help">Los datos de la tarjeta se capturan en un campo aislado de Reveniu: el sitio del negocio nunca los recibe.</span></div>}
      </div>
      {abierto && <div className="av-sheet-veil" style={{ alignItems: 'center' }}>
        <div className="av-overlay pop">
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}><span className="av-logo">AA</span><b>Academia Andes</b><span style={{ flex: 1 }} /><button className="icon-btn" onClick={() => (ok ? setAbierto(false) : setSalir(true))}><X size={16} /></button></div>
          {ok ? <div className="av-center"><span className="av-ok"><Check size={18} /></span><b>¡Listo! Te esperamos el lunes</b><button className="btn btn-secondary btn-s" onClick={() => setAbierto(false)}>Volver al sitio</button></div> : <>
            <div className="aviso" style={{ flexDirection: 'column', gap: 2 }}><Row a="Inglés B2 · primer cobro" b="$136.400" strong /><span className="t-help">Luego $39.900 cada mes · IVA incluido</span></div>
            <div className="dos"><button className="btn btn-primary btn-s">Apple Pay</button><button className="btn btn-secondary btn-s">Google Pay</button></div>
            <input className="input" placeholder="tu@correo.cl" /><input className="input" placeholder="Número de tarjeta" />
            <button className="btn btn-primary btn-block" style={{ background: '#2346D8' }} onClick={() => setOk(true)}>Pagar $136.400</button>
            <span className="t-help">Con tecnología de Reveniu</span></>}
          {salir && <div className="av-confirm"><b>¿Salir sin pagar?</b><span className="t-small">Aún no se hizo ningún cargo. Si sales, tendrás que escribir tus datos de nuevo.</span><div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end' }}><button className="btn btn-secondary btn-s" onClick={() => { setSalir(false); setAbierto(false); }}>Salir</button><button className="btn btn-primary btn-s" onClick={() => setSalir(false)}>Seguir pagando</button></div></div>}
        </div>
      </div>}
    </div>
  );
}

function ComprobanteDemo({ mobile }) {
  const [e, setE] = useState('Pagado');
  const [correo, setCorreo] = useState(false);
  const [toastEl, toast] = useToast();
  const sello = { Pagado: ['PAGADO', 'var(--ok-fondo)', 'var(--ok-texto)'], 'Por pagar': ['POR PAGAR', 'var(--naranja-suave)', 'var(--naranja-tinta)'], Reembolsado: ['REEMBOLSADO', 'var(--suave)', 'var(--texto-2)'] }[e];
  return (
    <div className={`av-ck${mobile ? ' m' : ''}`}>
      <div className="av-ck-state" style={{ maxWidth: 760 }}>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}><Seg options={['Pagado', 'Por pagar', 'Reembolsado']} value={e} onChange={setE} /><button className="btn btn-secondary btn-s" onClick={() => setCorreo(!correo)}><Mail size={14} />{correo ? 'Ver página' : 'Ver el correo'}</button></div>
        {correo ? <div className="card av-card"><span className="t-help">De: Academia Andes · Asunto: Tu comprobante de pago · $136.400</span><div style={{ display: 'flex', alignItems: 'center' }}><span className="av-logo">AA</span><span style={{ flex: 1 }} /><span className="av-sello" style={{ background: sello[1], color: sello[2] }}>{sello[0]}</span></div><div className="t-m">Hola Camila, recibimos tu pago</div><p className="t-small">Pagaste $136.400 por Inglés B2 · 2027 con tu Visa •••• 4242.</p><button className="btn btn-primary" style={{ background: '#2346D8', alignSelf: 'flex-start' }} onClick={() => setCorreo(false)}>Ver comprobante</button><span className="chipm">comprobante-000184.pdf</span></div>
          : <div className="card av-card">
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}><span className="av-logo">AA</span><b>Academia Andes</b><span style={{ flex: 1 }} /><span className="av-sello" style={{ background: sello[1], color: sello[2] }}>{sello[0]}</span></div>
            <div className="t-m">{e === 'Por pagar' ? 'Factura N° 1042 · $39.900' : e === 'Reembolsado' ? 'Te devolvimos $10.000' : 'Comprobante de pago N° 000184'}</div>
            {e === 'Por pagar' && <button className="btn btn-primary btn-block" style={{ background: '#2346D8' }} onClick={() => toast('Abriendo el checkout')}>Pagar ahora $39.900</button>}
            <div className={mobile ? 'av-col' : 'dos'}><div><span className="t-help">Emisor</span><div className="t-label">Academia Andes SpA</div><span className="t-help">RUT 76.543.210-K</span></div><div><span className="t-help">Cliente</span><div className="t-label">Camila Rojas</div><span className="t-help">camila@correo.cl</span></div></div>
            <div className="aviso" style={{ flexDirection: 'column', gap: 2 }}>{(e === 'Reembolsado' ? [['Nota de crédito', 'N° 88'], ['Monto devuelto', '$10.000']] : [['Matrícula', '$90.000'], ['Curso octubre', '$39.900'], ['Material', '$6.500'], ['Neto', '$114.622'], ['IVA (19%)', '$21.778'], ['Total', '$136.400']]).map(([a, b]) => <Row key={a} a={a} b={b} strong={a === 'Total'} />)}</div>
            <Row a="Medio de pago" b="Visa •••• 4242" /><Row a="ID de operación" b="pay_8F21K7QX" />
            <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}><span className="av-qr" style={{ width: 64, height: 64 }} /><span className="t-small">Verifica que es real en academiaandes.reveniu.com/c/8F21K7QX</span></div>
            <div style={{ display: 'flex', gap: 8 }}><button className="btn btn-secondary btn-s" onClick={() => toast('Descargando PDF')}><Download size={14} />Descargar PDF</button><button className="btn btn-secondary btn-s" onClick={() => toast('Abriendo impresión (carta o A4)')}>Imprimir</button></div>
          </div>}
      </div>
      {toastEl}
    </div>
  );
}

export function BackLink({ onClick, children }) { return <button className="flink" style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }} onClick={onClick}><ArrowLeft size={14} />{children}</button>; }
