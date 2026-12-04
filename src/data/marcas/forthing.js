// ============================================================
// FORTHING (Dongfeng Forthing) — Grupo LASAC
// Lineup real: T5 EVO, T5 HEV, Friday, U-Tour.
// Lista JIANTOU S.A. vigencia 02/12/2026, dólar $1.640. precio = PRECIO FINAL en pesos
// (vehículo + flete + patentamiento + gastos administrativos).
//    Imágenes en  public/images/forthing/<modelo>.png|jpg|webp
//    (friday todavía sin foto limpia -> muestra fallback con color de marca).
//    Color de marca tentativo: ajustar al oficial Forthing.
// ============================================================

const catalogo = [
  { id: 1, categoria: 'suv', modelo: 't5evo', nombre: 'Forthing T5 EVO', precio: 49000000, motor: 'Nafta Turbo', ext: 'jpg' },
  { id: 2, categoria: 'suv', modelo: 't5hev', nombre: 'Forthing T5 HEV', precio: 52600000, motor: 'Híbrido' },
  { id: 3, categoria: 'suv', modelo: 't5mt', nombre: 'Forthing T5 MT', precio: 32700000, motor: 'Nafta MT', ext: 'jpg' },
  { id: 4, categoria: 'suv', modelo: 'friday', nombre: 'Forthing Friday', precio: 53000000, motor: 'REEV (Eléctrico)' },
  { id: 5, categoria: 'monovolumen', modelo: 'utour', nombre: 'Forthing U-Tour', precio: 54800000 },
  { id: 6, categoria: 'monovolumen', modelo: 'utour', nombre: 'Forthing U-Tour HEV', precio: 56700000, motor: 'Híbrido' },
];

const stockOportunidad = [];

const novedades = [
  { id: 9, fecha: '08 Ago 2026', titulo: 'Ahora somos Grupo LASAC', descripcion: 'Crecimos para estar más cerca tuyo. LASAC ahora es Grupo LASAC: una sola gran familia que reúne a FIAT, JAC Motors, Forthing y Dongfeng bajo un mismo techo. Más marcas, más modelos y la misma atención de siempre en Ushuaia y Río Grande. ¡Bienvenido a Grupo LASAC! 🇦🇷', imagen: 'grupo-lasac', destacado: true },
  { id: 1, fecha: '2026', titulo: 'Forthing en el Grupo LASAC', descripcion: 'Llegó Forthing a Tierra del Fuego: SUVs T5 EVO y T5 HEV, y monovolúmenes Friday y U-Tour. Consultá disponibilidad y precios.', imagen: 't5hev', destacado: true },
];

const servicios = [
  { id: 'service10', nombre: 'Service 10.000 km', descripcion: 'Cambio de aceite + filtros + controles de seguridad', duracion: '2 horas' },
  { id: 'service20', nombre: 'Service 20.000 km', descripcion: 'Cambio de aceite + filtros + controles de seguridad', duracion: '2 horas' },
  { id: 'scanner', nombre: 'Scanner / Diagnóstico', descripcion: 'Diagnóstico computarizado con scanner oficial Forthing', duracion: '30 min' },
  { id: 'ac', nombre: 'Aire Acondicionado', descripcion: 'Carga de gas refrigerante + control de fugas', duracion: '1 hora' },
];

const modelosService = ['T5 EVO', 'T5 HEV', 'T5 MT', 'Friday', 'U-Tour', 'Otro'];

const forthing = {
  id: 'forthing',
  nombre: 'Forthing',
  descripcion: 'Concesionario Oficial Forthing',
  oficial: true,
  imagenesPath: '/images/forthing/',
  imgExt: 'png',
  moneda: 'ARS',
  notaCatalogo: 'Lista Diciembre 2026 (vigencia 02/12, dólar $1.640) · Precio final en pesos (incluye flete, patentamiento y gastos). Sujeto a cambio sin previo aviso.',
  // Color oficial de la marca (misma paleta que gruppolasac.com).
  tema: {
    primary: '#3FA79E', primaryDark: '#2B7D76',
    gradient: ['#3FA79E', '#2B7D76'], onPrimary: '#ffffff',
  },
  categorias: ['todos', 'suv', 'monovolumen'],
  catalogo,
  stockOportunidad,
  novedades,
  planAhorro: null, // venta directa / financiación
  servicios,
  modelosService,
  contacto: {
    // TODO: confirmar WhatsApp/sucursales específicos de Forthing
    whatsapp: {
      ventas: '5492964487924',
      atencion: '5492964494360',
      repuestos: '5492964609082',
    },
    sucursales: [
      { ciudad: 'Ushuaia', icon: '🏔️', sub: 'Fin del Mundo', ventas: 'L. Lugones 1950', service: 'Piedrabuena 256', waVentas: '5492964487924', waService: '5492901559933' },
      { ciudad: 'Río Grande', icon: '🏭', sub: 'Corazón Industrial', dir: 'San Martín 2599', waVentas: '5492964487924', waService: '5492964465050' },
    ],
  },
  secciones: ['inicio', 'catalogo', 'oportunidades', 'novedades', 'siniestros', 'turnos', 'atencion', 'contacto'],
};

export default forthing;
