// Year
document.getElementById('y').textContent = new Date().getFullYear();

// Language dictionary
const dict = {
  en: {
    nav_services: 'Services', nav_areas: 'Areas', nav_contact: 'Contact',
    btn_quote: 'Request a Quote',
    hero_title: 'Fast, Reliable Van Transport & Moving',
    hero_sub: 'Same-day and next-day moves. English speaking team. Internal coordination only and paperless proofs.',
    services_title: 'What we do',
    services_blurb: 'Flexible van transport and moving, built around speed, care and communication.',
    svc_local: 'Local Moves', svc_local_p: 'Studio to 2-bed moves across the Costa Blanca. Disassembly/assembly on request.',
    svc_furniture: 'Furniture Delivery', svc_furniture_p: 'Store-to-home or marketplace pickups. Two-person carry available.',
    svc_courier: 'Courier & Business', svc_courier_p: 'Time-critical deliveries for businesses, hotels and events.',
    svc_airport: 'Airport / Storage', svc_airport_p: 'Transfers between airport, hotels and storage units, hassle-free.',
    svc_photos: 'Access Photos', svc_photos_p: 'Send photos of access and goods so we quote accurately the first time.',
    pricing_title: 'Prices', pricing_blurb: 'Transparent bands. Request a quote for exact pricing.',
    why_title: 'Why choose TMD',
    why_1: 'English speaking team', why_2: 'Fully insured, professional drivers',
    why_3: 'Fast response via online form', why_4: 'Digital booking and coordination', why_5: 'Paperless invoices & receipts',
    who_title: 'Businesses we help', who_1: 'Estate agents & landlords', who_2: 'Hotels & holiday rentals', who_3: 'Furniture & appliance stores', who_4: 'Events & exhibitions', who_5: 'eCommerce & local retailers',
    areas_title: 'Service areas',
    reviews_title: 'Reviews', reviews_blurb: 'Coming soon.',
    contact_title: 'Contact',
    fld_name: 'Name', fld_email: 'Email', fld_from: 'Pickup', fld_to: 'Dropoff', fld_details: 'Details',
    fld_goods: 'Photos (Goods)', fld_access: 'Photos (Access)', btn_send: 'Send',
    biz_title: 'Business details', biz_hours: 'Hours: 10:00–18:00 (Mon–Sat) • Emergency moves on request', biz_registered: 'Registered in Spain',
    modal_title: 'Request a Quote',
    cta_blurb: 'Send us a message and we’ll confirm your slot today.'
  },
  es: {
    nav_services: 'Servicios', nav_areas: 'Zonas', nav_contact: 'Contacto',
    btn_quote: 'Pedir presupuesto',
    hero_title: 'Transporte y Mudanzas Rápidas y Confiables',
    hero_sub: 'Mudanzas en el mismo día y al día siguiente. Equipo de habla inglesa. Coordinación interna y albaranes digitales.',
    services_title: 'Qué hacemos',
    services_blurb: 'Transporte y mudanzas flexibles, con rapidez, cuidado y comunicación.',
    svc_local: 'Mudanzas locales', svc_local_p: 'Mudanzas de estudios a 2 dormitorios en la Costa Blanca. Desmontaje/montaje a petición.',
    svc_furniture: 'Entrega de muebles', svc_furniture_p: 'Recogidas en tiendas o marketplaces. Opción de dos personas.',
    svc_courier: 'Mensajería y empresas', svc_courier_p: 'Entregas urgentes para negocios, hoteles y eventos.',
    svc_airport: 'Aeropuerto / Trastero', svc_airport_p: 'Traslados entre aeropuerto, hoteles y trasteros, sin complicaciones.',
    svc_photos: 'Fotos de acceso', svc_photos_p: 'Envíe fotos del acceso y de los bultos para presupuestar bien a la primera.',
    pricing_title: 'Precios', pricing_blurb: 'Bandas transparentes. Pida presupuesto exacto.',
    why_title: 'Por qué elegir TMD',
    why_1: 'Equipo de habla inglesa', why_2: 'Conductores profesionales y asegurados',
    why_3: 'Respuesta rápida por formulario online', why_4: 'Reserva y coordinación digital', why_5: 'Facturas y recibos sin papel',
    who_title: 'Empresas a las que ayudamos', who_1: 'Inmobiliarias y propietarios', who_2: 'Hoteles y alquiler vacacional', who_3: 'Tiendas de muebles y electrodomésticos', who_4: 'Eventos y ferias', who_5: 'eCommerce y comercios locales',
    areas_title: 'Zonas de servicio',
    reviews_title: 'Reseñas', reviews_blurb: 'Próximamente.',
    contact_title: 'Contacto',
    fld_name: 'Nombre', fld_email: 'Email', fld_from: 'Recogida', fld_to: 'Entrega', fld_details: 'Detalles',
    fld_goods: 'Fotos (Bultos)', fld_access: 'Fotos (Acceso)', btn_send: 'Enviar',
    biz_title: 'Datos de la empresa', biz_hours: 'Horario: 10:00–18:00 (Lun–Sáb) • Urgencias bajo petición', biz_registered: 'Registrada en España',
    modal_title: 'Pedir presupuesto',
    cta_blurb: 'Envíenos un mensaje y confirmaremos su franja hoy.'
  }
};

// Apply language
const langSel = document.getElementById('lang');
function applyLang(code){
  document.querySelectorAll('[data-i18n]').forEach(el=>{
    const key = el.getAttribute('data-i18n');
    const t = (dict[code]||dict.en)[key];
    if(t) el.textContent = t;
  });
}
applyLang('en');
langSel.addEventListener('change', e=> applyLang(e.target.value));

// Modal helpers
const modal = document.getElementById('modal');
const navQuote = document.getElementById('navQuote');
const ctaQuote = document.getElementById('ctaQuote');
const ctaQuote2 = document.getElementById('ctaQuote2');
const closeModal = document.getElementById('closeModal');
const mount = document.getElementById('modalMount');
const form = document.getElementById('quoteForm');

function openModal(){ modal.style.display='flex'; mount.innerHTML=''; mount.appendChild(form.cloneNode(true)); }
function close(){ modal.style.display='none'; }
[navQuote,ctaQuote,ctaQuote2].forEach(el=> el && el.addEventListener('click', (e)=>{ e.preventDefault(); openModal(); }));
closeModal.addEventListener('click', (e)=>{ e.preventDefault(); close(); });
modal.addEventListener('click', (e)=>{ if(e.target===modal) close(); });

// Form submit (email link for now)
function serialize(form){
  const fd = new FormData(form); const obj={}; fd.forEach((v,k)=> obj[k]=v); return obj;
}
document.addEventListener('submit', (e)=>{
  if(e.target.matches('#quoteForm')){
    e.preventDefault();
    const data = serialize(e.target);
    const subject = 'New quote request from ' + (data.name||'');
    const body = JSON.stringify(data, null, 2);
    const mail = 'mailto:hello@tmdlogistics.es?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
    window.location.href = mail;
    const msg = e.target.querySelector('#formMsg'); if(msg) msg.textContent = 'Opening your email app… If it does not open, please email hello@tmdlogistics.es.';
  }
});
