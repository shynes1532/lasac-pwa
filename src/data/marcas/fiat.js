// ============================================================
// FIAT — Concesionario Oficial (Grupo LASAC)
// Plan de Ahorro actualizado a la Nueva Lista de Precios Plan LASAC — Diciembre 2026.
// ============================================================

// ---------- PLAN DE AHORRO (FIAT Plan) — Diciembre 2026 ----------
// Valores sin IVA. Cuota = Total Cliente (incluye sellado TDF).
const planesDetalle = [
  {
    id: 'mobi-80-20', modelo: 'mobi', nombre: 'MOBI TREKKING 1.0', codigo: 'MB1',
    plan: '80/20', condicion: 'M80', tipo: 'CUOTA VARIABLE', valorMovil: 26066116, suscripcion: 259987,
    cuotas: [
      { rango: 'Cuotas 2 a 11', valor: 295279 }, { rango: 'Cuota 12', valor: 314568 },
      { rango: 'Cuotas 13 a 18', valor: 320104 }, { rango: 'Cuota 19', valor: 344929 },
      { rango: 'Cuotas 20 a 24', valor: 292363 }, { rango: 'Cuotas 25 a 72', valor: 307878 },
      { rango: 'Cuotas 73 a 84', valor: 292363 },
    ],
    adjudicacion: 'Cuotas 4 y 6 + 20% (AE)', diferimientos: 'Cuotas 1 a 12: 20% / Cuotas 13 a 18: 10%', subite: true
  },
  {
    id: 'argo-70-30', modelo: 'argo', nombre: 'ARGO DRIVE 1.3L MT', codigo: 'AR2',
    plan: '70/30', condicion: 'B70', tipo: 'SIN DIFERIMIENTOS', valorMovil: 31876033, suscripcion: 336393,
    cuotas: [
      { rango: 'Cuotas 2 a 11', valor: 412210 }, { rango: 'Cuota 12', valor: 435798 },
      { rango: 'Cuota 13', valor: 412210 }, { rango: 'Cuotas 14 a 84', valor: 315785 },
    ],
    adjudicacion: 'Cuotas 4, 6 y 12 + 30% (AE)', diferimientos: 'SIN DIFERIMIENTOS', subite: true
  },
  {
    id: 'fiorino-70-30', modelo: 'fiorino', nombre: 'FIORINO ENDURANCE 1.3L', codigo: 'FO1',
    plan: '70/30', condicion: 'B70', tipo: 'SIN DIFERIMIENTOS', valorMovil: 34425339, suscripcion: 332096,
    cuotas: [
      { rango: 'Cuotas 2 a 11', valor: 445177 }, { rango: 'Cuota 12', valor: 470652 },
      { rango: 'Cuota 13', valor: 445177 }, { rango: 'Cuotas 14 a 84', valor: 341040 },
    ],
    adjudicacion: 'Cuotas 4, 6 y 12 + 30% (AE)', diferimientos: 'SIN DIFERIMIENTOS', subite: true
  },
  {
    id: 'cronos-90-10', modelo: 'cronos', nombre: 'CRONOS DRIVE 1.3L MT5 PACK PLUS', codigo: 'NC1',
    plan: '90/10', condicion: 'B91', tipo: 'CUOTA VARIABLE', valorMovil: 35719008, suscripcion: 388475,
    cuotas: [
      { rango: 'Cuotas 2 a 11', valor: 478915 }, { rango: 'Cuota 12', valor: 505347 },
      { rango: 'Cuota 13', valor: 517185 }, { rango: 'Cuotas 14 a 18', valor: 409136 },
      { rango: 'Cuota 19', valor: 447406 }, { rango: 'Cuotas 20 a 24', valor: 447406 },
      { rango: 'Cuotas 25 a 72', valor: 471325 }, { rango: 'Cuotas 73 a 84', valor: 447406 },
    ],
    adjudicacion: 'Cuotas 3, 6, 9 y 12 + 15% (AE + 5%)', diferimientos: 'Cuotas 1 a 12: 20% / Cuotas 13 a 18: 10%', subite: true
  },
  {
    id: 'strada-70-30', modelo: 'strada', nombre: 'STRADA FREEDOM CD', codigo: 'FS1',
    plan: '70/30', condicion: 'B70', tipo: 'SIN DIFERIMIENTOS', valorMovil: 44180995, suscripcion: 425793,
    cuotas: [
      { rango: 'Cuotas 2 a 11', valor: 571334 }, { rango: 'Cuota 12', valor: 604028 },
      { rango: 'Cuota 13', valor: 571334 }, { rango: 'Cuotas 14 a 84', valor: 437686 },
    ],
    adjudicacion: 'Cuotas 6 y 12 + 30% (AE)', diferimientos: 'SIN DIFERIMIENTOS', subite: true
  },
  {
    id: 'fastback-70-30', modelo: 'fastback', nombre: 'FASTBACK TURBO 270 AT6', codigo: 'FT3',
    plan: '70/30', condicion: 'B71', tipo: 'CUOTA VARIABLE', valorMovil: 49462810, suscripcion: 469811,
    cuotas: [
      { rango: 'Cuotas 2 a 11', valor: 598417 }, { rango: 'Cuota 12', valor: 635020 },
      { rango: 'Cuota 13', valor: 639636 }, { rango: 'Cuotas 14 a 18', valor: 490012 },
      { rango: 'Cuotas 19 a 42', valor: 510621 }, { rango: 'Cuotas 43 a 84', valor: 490012 },
    ],
    adjudicacion: 'Cuotas 4, 6 y 12 + 30% (AE)', diferimientos: 'Cuotas 1 a 12: 10%', subite: true
  },
  {
    id: 'toro-70-30', modelo: 'toro', nombre: 'TORO FREEDOM T270 AT6 4X2', codigo: 'NT3',
    plan: '70/30', condicion: 'B71', tipo: 'CUOTA VARIABLE', valorMovil: 55592760, suscripcion: 482675,
    cuotas: [
      { rango: 'Cuotas 2 a 11', valor: 672580 }, { rango: 'Cuota 12', valor: 713719 },
      { rango: 'Cuota 13', valor: 718907 }, { rango: 'Cuotas 14 a 18', valor: 550739 },
      { rango: 'Cuotas 19 a 42', valor: 573903 }, { rango: 'Cuotas 43 a 84', valor: 550739 },
    ],
    adjudicacion: 'Cuotas 4, 6 y 12 + 30% (AE)', diferimientos: 'Cuotas 1 a 12: 10%', subite: true
  },
  {
    id: 'titano-70-30', modelo: 'titano', nombre: 'TITANO FREEDOM MT', codigo: 'DT1',
    plan: '70/30', condicion: 'B76', tipo: 'CUOTA VARIABLE', valorMovil: 65230769, suscripcion: 503404,
    cuotas: [
      { rango: 'Cuotas 2 a 11', valor: 669051 }, { rango: 'Cuota 12', valor: 717321 },
      { rango: 'Cuotas 13 a 18', valor: 723410 }, { rango: 'Cuota 19', valor: 777769 },
      { rango: 'Cuotas 20 a 24', valor: 646219 }, { rango: 'Cuotas 25 a 72', valor: 680194 },
      { rango: 'Cuotas 73 a 84', valor: 646219 },
    ],
    adjudicacion: 'Cuotas 2, 4 y 6 + 20% (resto de AE se prorratea)', diferimientos: 'Cuotas 1 a 12: 20% / Cuotas 13 a 18: 10%', subite: true
  },
];

// ---------- CATÁLOGO 0KM ----------
// Lista FIAT N°08/2026 — precio = PRECIO FINAL Tierra del Fuego según planilla LASAC_Precios (sep 2026):
// público neto de IVA − 14% + 10% de margen + flete $241.000 + patentamiento + administrativos.
// Se muestra solo el precio final (sin precio público c/IVA). Cronos en versiones MY27; Strada Ranch T200 discontinuada.
const catalogo = [
  { id: 1, categoria: 'autos', modelo: 'mobi', nombre: 'Mobi Trekking 1.0', precio: 27000000, motor: '1.0 8V', potencia: '75 CV', caja: 'Manual 5V' },
  { id: 2, categoria: 'autos', modelo: 'argo', nombre: 'Argo Drive 1.3L MT', precio: 28200000, motor: '1.3 Firefly', potencia: '99 CV', caja: 'Manual 5V' },
  { id: 3, categoria: 'autos', modelo: 'argo', nombre: 'Argo Drive 1.3L CVT', precio: null, motor: '1.3 Firefly', potencia: '99 CV', caja: 'CVT' },
  { id: 4, categoria: 'autos', modelo: 'cronos', nombre: 'Cronos Like 1.3 MT', precio: null, motor: '1.3 GSE', potencia: '99 CV', caja: 'Manual 5V' },
  { id: 5, categoria: 'autos', modelo: 'cronos', nombre: 'Cronos Drive Plus 1.3 MT', precio: null, motor: '1.3 GSE', potencia: '99 CV', caja: 'Manual 5V' },
  { id: 6, categoria: 'autos', modelo: 'cronos', nombre: 'Cronos Drive 1.3 CVT', precio: 33200000, motor: '1.3 GSE', potencia: '99 CV', caja: 'CVT' },
  { id: 7, categoria: 'autos', modelo: 'cronos', nombre: 'Cronos Precision 1.3 CVT', precio: 34300000, motor: '1.3 GSE', potencia: '99 CV', caja: 'CVT' },
  { id: 8, categoria: 'suv', modelo: 'pulse', nombre: 'Pulse Drive 1.3 MT5', precio: 32400000, motor: '1.3 Firefly', potencia: '99 CV', caja: 'Manual 5V' },
  { id: 9, categoria: 'suv', modelo: 'pulse', nombre: 'Pulse Drive 1.3 CVT', precio: null, motor: '1.3 Firefly', potencia: '99 CV', caja: 'CVT' },
  { id: 10, categoria: 'suv', modelo: 'pulse', nombre: 'Pulse Audace 1.0T CVT', precio: null, motor: '1.0 Turbo', potencia: '130 CV', caja: 'CVT' },
  { id: 11, categoria: 'suv', modelo: 'pulse', nombre: 'Pulse Impetus 1.0T CVT', precio: 39300000, motor: '1.0 Turbo', potencia: '130 CV', caja: 'CVT' },
  { id: 12, categoria: 'suv', modelo: 'pulse', nombre: 'Pulse Abarth Turbo 270 AT6', precio: null, motor: '1.3 Turbo', potencia: '185 CV', caja: 'AT6' },
  { id: 13, categoria: 'suv', modelo: 'fastback', nombre: 'Fastback Turbo 270 AT', precio: 41300000, motor: '1.3 Turbo', potencia: '185 CV', caja: 'AT6' },
  { id: 14, categoria: 'suv', modelo: 'fastback', nombre: 'Fastback Abarth Turbo 270 AT6', precio: 42100000, motor: '1.3 Turbo', potencia: '185 CV', caja: 'AT6' },
  { id: 15, categoria: 'suv', modelo: 'fiat600', nombre: 'Fiat 600 Hybrid 1.2 eDCT', precio: 34900000, motor: '1.2 Hybrid', potencia: '145 CV', caja: 'eDCT' },
  { id: 16, categoria: 'utilitarios', modelo: 'fiorino', nombre: 'Fiorino Endurance 1.3 Firefly', precio: 30100000, motor: '1.3 Firefly', potencia: '99 CV', caja: 'Manual 5V' },
  { id: 17, categoria: 'pickups', modelo: 'strada', nombre: 'Strada Freedom C/S 1.3 MT', precio: null, motor: '1.3 8V', potencia: '99 CV', caja: 'Manual 5V' },
  { id: 18, categoria: 'pickups', modelo: 'strada', nombre: 'Strada Freedom 1.3 8V CD', precio: null, motor: '1.3 8V', potencia: '99 CV', caja: 'Manual 5V' },
  { id: 19, categoria: 'pickups', modelo: 'strada', nombre: 'Strada Volcano 1.3 8V CD CVT', precio: null, motor: '1.3 8V', potencia: '99 CV', caja: 'CVT' },
  { id: 21, categoria: 'pickups', modelo: 'strada', nombre: 'Strada Ultra T200 CD CVT', precio: 39800000, motor: '1.0 Turbo', potencia: '130 CV', caja: 'CVT' },
  { id: 22, categoria: 'pickups', modelo: 'toro', nombre: 'Toro Freedom 1.3T AT6 4X2', precio: 45200000, motor: '1.3 Turbo', potencia: '185 CV', caja: 'AT6' },
  { id: 23, categoria: 'pickups', modelo: 'toro', nombre: 'Toro Volcano 1.3T AT6 4X2', precio: 48300000, motor: '1.3 Turbo', potencia: '185 CV', caja: 'AT6' },
  { id: 24, categoria: 'pickups', modelo: 'toro', nombre: 'Toro Volcano 2.2TD AT9 4X4', precio: 55800000, motor: '2.2 Diesel', potencia: '200 CV', caja: 'AT9' },
  { id: 25, categoria: 'pickups', modelo: 'titano', nombre: 'Titano Endurance MT 4X2', precio: 44600000, motor: '2.2 Diesel', potencia: '200 CV', caja: 'Manual 6V' },
  { id: 26, categoria: 'pickups', modelo: 'titano', nombre: 'Titano Endurance MT 4X4', precio: null, motor: '2.2 Diesel', potencia: '200 CV', caja: 'Manual 6V' },
  { id: 27, categoria: 'pickups', modelo: 'titano', nombre: 'Titano Freedom MT 4X4', precio: 51900000, motor: '2.2 Diesel', potencia: '200 CV', caja: 'Manual 6V' },
  { id: 28, categoria: 'pickups', modelo: 'titano', nombre: 'Titano Freedom Plus AT 4X4', precio: 57500000, motor: '2.2 Diesel', potencia: '200 CV', caja: 'AT8' },
  { id: 29, categoria: 'pickups', modelo: 'titano', nombre: 'Titano Ranch AT 4X4', precio: 60500000, motor: '2.2 Diesel', potencia: '200 CV', caja: 'AT8' },
];

// Stock real 0KM (Excel "LISTA Y STOCK", hoja fiat, 09/12/2026): 48 unidades en 32 combinaciones
// modelo+color, sin las unidades marcadas como patentadas. precioFinal = Precio Final de la lista del 09/12.
const stockOportunidad = [
  { modelo: 'mobi', nombre: 'Mobi Trekking 1.0', color: 'Blanco Banchisa + Techo Negro', precioFinal: 27000000, stock: 4 },
  { modelo: 'mobi', nombre: 'Mobi Trekking 1.0', color: 'Gris Silverstone + Techo Negro', precioFinal: 27000000, stock: 2 },
  { modelo: 'mobi', nombre: 'Mobi Trekking 1.0', color: 'Negro Vulcano', precioFinal: 27000000, stock: 1 },
  { modelo: 'mobi', nombre: 'Mobi Trekking 1.0', color: 'Plata Bari + Techo Negro', precioFinal: 27000000, stock: 2 },
  { modelo: 'argo', nombre: 'Argo Drive 1.3L MT', color: 'Blanco Banchisa', precioFinal: 28200000, stock: 3 },
  { modelo: 'cronos', nombre: 'Cronos Drive 1.3 CVT', color: 'Blanco Alaska', precioFinal: 33200000, stock: 1 },
  { modelo: 'cronos', nombre: 'Cronos Drive 1.3 CVT', color: 'Plata Bari', precioFinal: 33200000, stock: 1 },
  { modelo: 'cronos', nombre: 'Cronos Precision 1.3 CVT', color: 'Negro Vulcano', precioFinal: 34300000, stock: 1 },
  { modelo: 'pulse', nombre: 'Pulse Drive 1.3 MT5', color: 'Gris Silverstone', precioFinal: 32400000, stock: 1 },
  { modelo: 'pulse', nombre: 'Pulse Impetus 1.0T CVT', color: 'Blanco Banchisa + Techo Negro', precioFinal: 39300000, stock: 1 },
  { modelo: 'fastback', nombre: 'Fastback Turbo 270 AT', color: 'Blanco Ambiente', precioFinal: 41300000, stock: 1 },
  { modelo: 'fastback', nombre: 'Fastback Turbo 270 AT', color: 'Gris Strato', precioFinal: 41300000, stock: 1 },
  { modelo: 'fastback', nombre: 'Fastback Turbo 270 AT', color: 'Plata Bari + Techo Negro', precioFinal: 41300000, stock: 2 },
  { modelo: 'fastback', nombre: 'Fastback Abarth Turbo 270 AT6', color: 'Blanco Banchisa + Techo Negro', precioFinal: 42100000, stock: 1 },
  { modelo: 'fiat600', nombre: 'Fiat 600 Hybrid 1.2 eDCT', color: 'Arena Metalizado', precioFinal: 34900000, stock: 1 },
  { modelo: 'fiat600', nombre: 'Fiat 600 Hybrid 1.2 eDCT', color: 'Azul Ottanio', precioFinal: 34900000, stock: 1 },
  { modelo: 'fiat600', nombre: 'Fiat 600 Hybrid 1.2 eDCT', color: 'Bicolor Turquesa Pantelleria/Negro', precioFinal: 34900000, stock: 1 },
  { modelo: 'fiorino', nombre: 'Fiorino Endurance 1.3 Firefly', color: 'Blanco Banchisa', precioFinal: 30100000, stock: 4 },
  { modelo: 'strada', nombre: 'Strada Ultra T200 CD CVT', color: 'Blanco Banchisa', precioFinal: 39800000, stock: 1 },
  { modelo: 'toro', nombre: 'Toro Freedom 1.3T AT6 4X2', color: 'Gris Silverstone + Techo Negro', precioFinal: 45200000, stock: 1 },
  { modelo: 'toro', nombre: 'Toro Volcano 1.3T AT6 4X2', color: 'Gris Granito', precioFinal: 48300000, stock: 1 },
  { modelo: 'toro', nombre: 'Toro Volcano 1.3T AT6 4X2', color: 'Sting Grey', precioFinal: 48300000, stock: 1 },
  { modelo: 'toro', nombre: 'Toro Volcano 2.2TD AT9 4X4', color: 'Sting Grey', precioFinal: 55800000, stock: 1 },
  { modelo: 'titano', nombre: 'Titano Endurance MT 4X2', color: 'Gris Silverstone', precioFinal: 44600000, stock: 1 },
  { modelo: 'titano', nombre: 'Titano Endurance MT 4X2', color: 'Plata Bari', precioFinal: 44600000, stock: 1 },
  { modelo: 'titano', nombre: 'Titano Freedom MT 4X4', color: 'Blanco Alaska', precioFinal: 51900000, stock: 2 },
  { modelo: 'titano', nombre: 'Titano Freedom Plus AT 4X4', color: 'Blanco Alaska', precioFinal: 57500000, stock: 2 },
  { modelo: 'titano', nombre: 'Titano Freedom Plus AT 4X4', color: 'Gris Silverstone', precioFinal: 57500000, stock: 1 },
  { modelo: 'titano', nombre: 'Titano Freedom Plus AT 4X4', color: 'Plata Bari', precioFinal: 57500000, stock: 1 },
  { modelo: 'titano', nombre: 'Titano Ranch AT 4X4', color: 'Blanco Alaska', precioFinal: 60500000, stock: 3 },
  { modelo: 'titano', nombre: 'Titano Ranch AT 4X4', color: 'Gris Silverstone', precioFinal: 60500000, stock: 2 },
  { modelo: 'titano', nombre: 'Titano Ranch AT 4X4', color: 'Negro Vulcano', precioFinal: 60500000, stock: 1 },
];

// ---------- NOVEDADES ----------
const novedades = [
  { id: 9, fecha: '08 Ago 2026', titulo: 'Ahora somos Grupo LASAC', descripcion: 'Crecimos para estar más cerca tuyo. LASAC ahora es Grupo LASAC: una sola gran familia que reúne a FIAT, JAC Motors, Forthing y Dongfeng bajo un mismo techo. Más marcas, más modelos y la misma atención de siempre en Ushuaia y Río Grande. ¡Bienvenido a Grupo LASAC! 🇦🇷', imagen: 'grupo-lasac', destacado: true },
  { id: 1, fecha: '07 Mar 2026', titulo: 'Cambio de Modelo Abril 2026', descripcion: 'Ya disponible la nueva sobrepauta con todos los modelos actualizados. Cronos, Argo, Pulse, Strada y más. Consultá el simulador.', imagen: 'cronos', destacado: true },
  { id: 2, fecha: '04 Mar 2026', titulo: 'Nuevo: Solicitud de Crédito Online', descripcion: 'Ahora podés solicitar tu crédito automotor directamente desde la app. Completá el formulario y te contactamos en 24hs.', imagen: 'pulse', destacado: true },
  { id: 3, fecha: '01 Mar 2026', titulo: 'Nuevo Fiat 600 Hybrid disponible', descripcion: 'Llegó el nuevo Fiat 600 con tecnología híbrida. Motor 1.2 de 145 CV. Disponible para ahorristas de Pulse y Fastback.', imagen: 'fiat600', destacado: false },
  { id: 4, fecha: '20 Feb 2026', titulo: 'Oportunidades de Stock', descripcion: 'Unidades con precios especiales y entrega inmediata. Cronos, Fastback, Pulse, Titano y más.', imagen: 'fastback', destacado: false },
];

// ---------- SERVICIOS (Service / Posventa) ----------
const servicios = [
  { id: 'service10', nombre: 'Service 10.000 km', descripcion: 'Cambio aceite sintético Selenia + filtro aceite + filtro habitáculo + 25 controles', duracion: '2 horas' },
  { id: 'service20', nombre: 'Service 20.000 km', descripcion: 'Cambio aceite sintético Selenia + filtro aceite + filtro habitáculo + 25 controles', duracion: '2 horas' },
  { id: 'service30', nombre: 'Service 30.000 km', descripcion: 'Cambio aceite + filtro aceite + filtro aire + filtro habitáculo + 25 controles', duracion: '2.5 horas' },
  { id: 'service40', nombre: 'Service 40.000 km', descripcion: 'Cambio aceite + filtro aceite + filtro habitáculo + 25 controles de seguridad', duracion: '2 horas' },
  { id: 'service50', nombre: 'Service 50.000 km', descripcion: 'Cambio aceite + filtros completos + líquido frenos + 25 controles', duracion: '3 horas' },
  { id: 'alineacion', nombre: 'Alineación y Balanceo', descripcion: 'Alineación computarizada tren delantero/trasero + balanceo 4 ruedas', duracion: '1 hora' },
  { id: 'scanner', nombre: 'Scanner / Diagnóstico', descripcion: 'Diagnóstico computarizado completo con scanner oficial Fiat', duracion: '30 min' },
  { id: 'ac', nombre: 'Aire Acondicionado', descripcion: 'Carga de gas refrigerante + control de fugas + limpieza filtro', duracion: '1 hora' },
];

// ---------- MODELOS PARA TURNO SERVICE ----------
const modelosService = ['Mobi', 'Argo', 'Cronos', 'Pulse', 'Fastback', '600', 'Fiorino', 'Strada', 'Toro', 'Titano', 'Otro'];

const fiat = {
  id: 'fiat',
  nombre: 'FIAT',
  descripcion: 'Concesionario Oficial FIAT',
  oficial: true,
  imagenesPath: '/images/fiat/',
  imgExt: 'png',
  // Identidad visual FIAT (rojo corporativo)
  tema: {
    primary: '#dc2626', primaryDark: '#991b1b',
    gradient: ['#dc2626', '#991b1b'], onPrimary: '#ffffff',
  },
  categorias: ['todos', 'autos', 'suv', 'pickups', 'utilitarios'],
  catalogo,
  stockOportunidad,
  novedades,
  planAhorro: { activo: true, planes: planesDetalle },
  servicios,
  modelosService,
  contacto: {
    whatsapp: {
      ventas: '5492964487924',
      atencion: '5492964494360',
      plan: '5492964465270',
      repuestos: '5492964609082',
      // Service y siniestros se resuelven por sucursal (ver sucursales[].waService)
    },
    sucursales: [
      { ciudad: 'Ushuaia', icon: '🏔️', sub: 'Fin del Mundo', ventas: 'L. Lugones 1950', service: 'Piedrabuena 256', waVentas: '5492964487924', waService: '5492901559933' },
      { ciudad: 'Río Grande', icon: '🏭', sub: 'Corazón Industrial', dir: 'San Martín 2599', waVentas: '5492964487924', waService: '5492964465050' },
    ],
  },
  secciones: ['inicio', 'catalogo', 'oportunidades', 'simulador', 'novedades', 'siniestros', 'turnos', 'atencion', 'contacto'],
};

export default fiat;
