// CSL — Master contract data
// All values verified against source PDFs in /mnt/project/

export const IVA = 0.19;

export type EstadoObra = "en-ejecucion" | "recepcion-provisoria" | "recepcion-definitiva";

export interface HitoRecepcion {
  tipo: "provisoria" | "definitiva";
  fecha: string;      // ISO date
  firmante: string;
  doc: string;
}

export interface PendienteObra {
  item: string;
  resuelto: boolean;
  nota?: string;
}

export interface Contract {
  id: string;
  tipo?: "arriendo" | "compraventa"; // default: arriendo
  archivoPdf?: string; // ruta en /public al contrato firmado descargable
  proyecto: string;
  cliente: string;
  rutCliente: string;
  rutPagadorBanco: string; // RUT as it appears in cartola movements (no dots, no DV separator if applicable)
  repLegal: string;
  direccion: string;
  fechaFirma: string;       // ISO date
  fechaInicioPagos: string; // ISO date — first scheduled cuota
  monedaRenta: "UF" | "CLP";
  rentaUf?: number;
  rentaUfPrimera?: number;
  // Rebaja/cambio de renta a partir de cierta cuota (ej. SCG bajó su renta UF
  // por reducción de un costo de garantías). Desde `rentaUf2DesdeCuota` en adelante
  // la renta pasa a ser `rentaUf2`.
  rentaUf2?: number;
  rentaUf2DesdeCuota?: number;
  rentaClpNeta?: number;
  pagoInicialNeto?: number;   // Pago inicial en CLP neto facturado al firmar (ej. Axopur $7.500.000)
  // Calendario explícito de cuotas (fecha + UF de cada una) cuando no son todas iguales,
  // ej. primera y última renta prorrateadas por días (Camión 1). Si existe, reemplaza el
  // cálculo regular de fechas/UF y su largo debe ser igual a `nCuotas`.
  cuotasDetalle?: { fecha: string; uf: number; nota: string }[];
  // Fecha base del calendario de cuotas proyectadas cuando difiere de `fechaInicioPagos`
  // (ej. Vikingos: cuotas 1 y 2 se facturaron juntas en abril, así que la cuota k cae en
  // el mes k-1 desde marzo).
  calendarioDesde?: string;
  nCuotas: number;
  anticipoTotal?: number;
  anticipoNCuotas?: number;
  anticipoCuota?: number;
  ivaIncluido: boolean;  // anticipo or rent already includes IVA?
  vigenciaMeses: number;
  facturacionDia: string;
  plazoPagoDias: string;
  interesMora: string;
  cuentaDestino: string;
  docFuente: string;
  obs: string;
  // Hitos de recepción de obra (opcional — sólo proyectos de instalación)
  estadoObra?: EstadoObra;
  recepciones?: HitoRecepcion[];
  pendientesObra?: PendienteObra[];
}

export const CONTRACTS: Contract[] = [
  {
    id: "C-001",
    archivoPdf: "/contratos/C-001_Puerta_Patagonia_Vilanova.pdf",
    proyecto: "Puerta Patagonia (Vilanova)",
    cliente: "Comunidad Edificio Puerta Patagonia Habitacional",
    rutCliente: "53.319.273-4",
    rutPagadorBanco: "0533192734",
    repLegal: "Juan Moisés González Muñoz (RUT 12.436.839-1)",
    direccion: "Vilanova 250, Las Condes, Región Metropolitana",
    fechaFirma: "2025-10-24",
    fechaInicioPagos: "2026-03-06", // 1ª renta facturada en marzo 2026 (pagada 18/03/2026) — confirmado contra facturas SII reales
    monedaRenta: "UF",
    rentaUf: 67.127,
    nCuotas: 36,
    anticipoTotal: 10_000_000,
    anticipoNCuotas: 6,
    anticipoCuota: 1_666_667,
    ivaIncluido: false,
    vigenciaMeses: 36,
    facturacionDia: "Dentro de los 5 primeros días hábiles de cada mes",
    plazoPagoDias: "15 días corridos desde la emisión de la factura (Cláusula Tercera, contrato protocolizado 02-dic-2025)",
    interesMora: "Interés máximo convencional",
    cuentaDestino: "Banco Santander Cta. Cte. N° 9427-8910",
    docFuente: "Contrato_Comunidad.pdf (24/10/2025) — protocolizado en Contrato_firmado__Vilanova.pdf y Contrato_firmado__Geist_1_VILANOVA.pdf (02/12/2025). Los 3 PDFs son el MISMO contrato.",
    obs: "Renta: 67,127 UF + IVA × 36 cuotas, facturadas desde marzo-2026 (facturas N°52, 64, 69...). Anticipo: $10.000.000 + IVA facturado en 6 facturas mensuales INDEPENDIENTES de $1.666.667 + IVA c/u, dic-2025 → may-2026 (facturas N°43, 47, 53, 63 + 2 anteriores). Facturación real confirmada contra PDFs SII el 10/06/2026. Partner instalador: Servicios de Ingeniería Geist SpA (RUT 77.275.038-2). Equipos: 2× Bombas de Calor Powerworld Air Heat Pump 60 kW R290 + 2× sistemas de recirculación Friwasta Z-60-K + 4× estanques de inercia 1.700L + sistema de bombeo + tablero eléctrico de fuerza y control con monitoreo PHI.",
    estadoObra: "recepcion-definitiva",
    recepciones: [
      {
        tipo: "provisoria",
        fecha: "2026-03-17",
        firmante: "Sebastián Esteban Lorca Tapia (Representante Comunidad)",
        doc: "Carta Recepción Provisoria de Obra (17/03/2026) — activa pago de cuotas 1 en adelante",
      },
      {
        tipo: "definitiva",
        fecha: "2026-04-08",
        firmante: "Juan González Muñoz (Administrador Comunidad)",
        doc: "Carta Recepción Definitiva de Obra (08/04/2026) — obra recepcionada en su totalidad, sin observaciones",
      },
    ],
    pendientesObra: [
      { item: "Instalación de reja perimetral de seguridad del área de equipos", resuelto: true, nota: "Confirmada como completada en la recepción definitiva." },
      { item: "Certificación SEC del tablero eléctrico y componentes del sistema", resuelto: true, nota: "Confirmada como completada en la recepción definitiva." },
      { item: "Bomba de calor en observación por falla (a subsanar en garantía)", resuelto: true, nota: "Recepción definitiva declara el sistema operativo sin observaciones pendientes." },
      { item: "Prueba del sistema de agua caliente para calefacción", resuelto: true, nota: "Recepción definitiva verifica cumplimiento total del alcance de obra." },
      { item: "Conexión del sistema al grupo electrógeno del edificio", resuelto: true, nota: "Recepción definitiva declara el sistema en servicio sin observaciones." },
    ],
  },
  {
    id: "C-002",
    archivoPdf: "/contratos/C-002_Vikingos.pdf",
    proyecto: "Vikingos",
    cliente: "Comunidad Edificio Los Vikingos",
    rutCliente: "53.321.997-7",
    rutPagadorBanco: "0533219977",
    repLegal: "María Pilar Alliende Wielandt (RUT 7.011.710-K)",
    direccion: "Los Vikingos 6444, Las Condes, Región Metropolitana",
    fechaFirma: "2026-01-23",
    fechaInicioPagos: "2026-04-01",
    // F54 y F55 (cuotas 1 y 2) se emitieron juntas el 05-04-2026; desde ahí una por mes
    // el día 5 (F115 = cuota 10 el 05-12-2026). Las cuotas aún no facturadas se proyectan así.
    calendarioDesde: "2026-03-05",
    monedaRenta: "UF",
    rentaUf: 51.29,
    nCuotas: 24,
    anticipoTotal: 20_000_000,
    anticipoNCuotas: 1,
    anticipoCuota: 20_000_000,
    ivaIncluido: true,
    vigenciaMeses: 24,
    facturacionDia: "Dentro de los 5 primeros días hábiles de cada mes",
    plazoPagoDias: "15 días corridos desde emisión de factura",
    interesMora: "Interés máximo convencional + bloqueo/suspensión tras 10 días hábiles de mora",
    cuentaDestino: "Banco Santander Cta. Cte. N° 9427-8910",
    docFuente: "CONTRATO_PROYECTO_DE_SOLUCION_VIKINGOS2_6906770_1.pdf",
    obs: "Anticipo: $20.000.000 IVA incluido en UNA cuota para dar inicio a los trabajos. ⚠️ El contrato indica RUT 53.319.273-4 (idéntico a Puerta Patagonia) — corresponde a error de transcripción. El RUT verificado en cartola Mayo/2026 es 53.321.997-7. Confirmar y emitir adenda al contrato.",
  },
  {
    id: "C-003",
    archivoPdf: "/contratos/C-003_Trongkai.pdf",
    proyecto: "Trongkai",
    cliente: "Agrotecnologías e Ingeniería SpA",
    rutCliente: "77.221.203-8",
    rutPagadorBanco: "0772212038",
    repLegal: "José Cuevas Valenzuela (RUT 15.354.775-0)",
    direccion: "Parral, sector Talquita, Región del Maule (operación) — 1 Sur N° 690 Of. 815, Talca (administrativo)",
    fechaFirma: "2025-12-05",
    fechaInicioPagos: "2026-06-01", // primera cuota jun-2026 (confirmado por JP)
    monedaRenta: "CLP",
    rentaClpNeta: 400_000,
    nCuotas: 8,
    anticipoTotal: 0,
    anticipoNCuotas: 0,
    anticipoCuota: 0,
    ivaIncluido: false,
    vigenciaMeses: 60,
    facturacionDia: "Comunicación de horas vía correo último día hábil del mes vencido (esquema 2027+)",
    plazoPagoDias: "Por confirmar (contrato no detalla)",
    interesMora: "Término anticipado del contrato por retraso > 60 días corridos",
    cuentaDestino: "Por confirmar (contrato no especifica)",
    docFuente: "CONTRATO_DE_Arrendamiento_equipo_Electroporación_CSLTrongkai__Rev_3_JP_JCV.pdf",
    obs: "Equipo: ODIN de Opticept Technologies AB (Suecia) — capacidad 4 m³/h. Entregado físicamente 01/03/2026 en instalaciones RASOIL Talca. Cuota fija $400.000 netos/mes desde 01/05/2026 hasta 31/12/2026 (8 cuotas). Desde 01/01/2027: tarifa por hora escalonada (75k → 4.688 $/h). El modelo de tarifa horaria 2027+ NO se modela en este sistema.",
  },
  {
    id: "C-004",
    archivoPdf: "/contratos/C-004_Flota1_Volvo_EX30_PLUS.pdf",
    proyecto: "Flota 1 (Volvo EX30 PLUS)",
    cliente: "SCG SPA",
    rutCliente: "78.096.656-4",
    rutPagadorBanco: "0141831984",  // Cristian Eduardo Allende Tapia
    repLegal: "Cristian Eduardo Allende Tapia (RUT 14.183.198-4)",
    direccion: "Cólico, Camino a Maqueuto km 4, Hualqui, Región del Biobío",
    fechaFirma: "2025-01-27",
    fechaInicioPagos: "2025-02-21",
    monedaRenta: "UF",
    rentaUf: 25.58,
    rentaUf2: 21.58,          // rebaja por reducción de costo de garantías
    rentaUf2DesdeCuota: 15,   // desde la cuota 15/48 (factura F60, may-2026)
    rentaUfPrimera: 82.86,
    nCuotas: 48,
    anticipoTotal: 0,
    anticipoNCuotas: 0,
    anticipoCuota: 0,
    ivaIncluido: false,
    vigenciaMeses: 48,
    facturacionDia: "Día 21 de cada mes desde 01/02/2025",
    plazoPagoDias: "15 días corridos desde emisión",
    interesMora: "Reajuste por UF",
    cuentaDestino: "Banco Santander Cta. Cte. N° 9427-8910",
    docFuente: "Contrato_firmado__Flota_1.pdf",
    obs: "Leasing con opción de compra. Vehículo Volvo EX30 PLUS 100% Eléctrico, nuevo. Proveedor: Automotriz Cordillera S.A. Primera renta (82,86 UF) pagada al firmar; cuotas regulares de 25,58 UF + IVA. El pagador es Cristian Eduardo (representante legal de SCG) desde su cuenta personal.",
  },
  {
    id: "C-005",
    archivoPdf: "/contratos/C-005_Flota2_Volvo_EX30_CORE.pdf",
    proyecto: "Flota 2 (Volvo EX30 CORE)",
    cliente: "SCG SPA",
    rutCliente: "78.096.656-4",
    rutPagadorBanco: "0141831984",
    repLegal: "Cristian Eduardo Allende Tapia (RUT 14.183.198-4)",
    direccion: "Cólico, Camino a Maqueuto km 4, Hualqui, Región del Biobío",
    fechaFirma: "2025-05-12",
    fechaInicioPagos: "2025-06-21",
    monedaRenta: "UF",
    rentaUf: 22.93,
    rentaUf2: 18.99,          // rebaja por reducción de costo de garantías
    rentaUf2DesdeCuota: 4,    // desde la cuota 4/48 (factura F23, sep-2025)
    rentaUfPrimera: 70.91,
    nCuotas: 48,
    anticipoTotal: 0,
    anticipoNCuotas: 0,
    anticipoCuota: 0,
    ivaIncluido: false,
    vigenciaMeses: 48,
    facturacionDia: "Día 21 de cada mes desde 01/06/2025",
    plazoPagoDias: "15 días corridos desde emisión",
    interesMora: "Reajuste por UF",
    cuentaDestino: "Banco Santander Cta. Cte. N° 9427-8910",
    docFuente: "Contrato_firmado__Flota_2.pdf",
    obs: "Leasing con opción de compra. Vehículo Volvo EX30 CORE E60 100% Eléctrico, nuevo, patente SR GY 82. Proveedor: Automotriz Cordillera S.A. Mismo cliente y pagador que Flota 1.",
  },
  {
    id: "C-006",
    archivoPdf: "/contratos/C-006_Barranco_Amarillo.pdf",
    proyecto: "Barranco Amarillo",
    cliente: "Procesadora Barranco Amarillo SpA",
    rutCliente: "78.191.887-3",
    rutPagadorBanco: "0781918873",
    repLegal: "Washington Gilberto Borquez Mansilla (RUT 9.304.236-0)",
    direccion: "Rodolfo Novoa Barría 08260, Barranco Amarillo, Punta Arenas, Región de Magallanes",
    fechaFirma: "2026-05-04",
    fechaInicioPagos: "2026-05-05",
    monedaRenta: "UF",
    rentaUf: 155.74,
    rentaUfPrimera: 3051.93, // Pago Inicial real según factura SII F58 (01/05/2026): 3.051,93 UF = $145.563.464 total. Pagado vía "Traspaso de cuenta" $145.563.465 el 28/04/2026. (El contrato mencionaba 183 UF, pero la factura emitida y pagada es por 3.051,93 UF.)
    nCuotas: 24,
    ivaIncluido: false,
    vigenciaMeses: 24,
    facturacionDia: "Mensualidades anticipadas, dentro de los primeros 5 días de cada mes",
    plazoPagoDias: "Anticipado (primeros 5 días del mes)",
    interesMora: "Interés penal 1,5% mensual",
    cuentaDestino: "Banco Santander Cta. Cte. N° 9427-8910",
    docFuente: "Contrato firmado. Barranco Amarillo.pdf (firma electrónica avanzada Juan Pablo González Jaramillo, 04/05/2026).",
    obs: "Contrato de arrendamiento de equipos usados/reacondicionados, plazo fijo 24 meses (término 05/04/2028). Pago inicial de 3.051,93 UF + IVA = $145.563.464 (factura SII F58, 01/05/2026), pagado vía 'Traspaso de cuenta' $145.563.465 el 28/04/2026 + 24 cuotas mensuales de 155,74 UF + IVA (anticipadas, 05/05/2026 → 05/04/2028, facturas F62 cuota 1/24, F71 cuota 2/24…), reajuste por UF. Equipos: Generador de hielo en escama 10 TON/24h (ICEMTS MIFE-HT, R507), Máquina Baader Ba200, Unidad condensadora ICEMTS 10 TONS (2× compresores Bock HGX66E + condensador HCV6304) y tablero eléctrico de fuerza (Siemens TP700 Comfort / PLC S7-1200). RUT pagador por verificar contra cartola.",
  },
  {
    id: "C-007",
    archivoPdf: "/contratos/C-007_Axopur_Caelum.pdf",
    proyecto: "Axopur 1",
    cliente: "Bebidas Funcionales Caelum SpA",
    rutCliente: "76.858.572-5",
    rutPagadorBanco: "0768585725",
    repLegal: "Sebastián Riquelme Riffo (RUT 15.354.775-0)",
    direccion: "Badajoz 21, San Pedro de la Paz, Concepción, Región del Biobío",
    fechaFirma: "2026-05-26",
    fechaInicioPagos: "2026-11-05", // 48 cuotas emitidas los primeros 5 días de cada mes, a contar de noviembre 2026 (Cláusula Sexto, Rev 1)
    monedaRenta: "UF",
    rentaUf: 22.66,
    pagoInicialNeto: 7_500_000, // SEXTO: pago inicial $7.500.000 netos facturados frente al contrato
    nCuotas: 48,
    ivaIncluido: false,
    vigenciaMeses: 48,
    facturacionDia: "Primeros 5 días de cada mes, a contar de noviembre 2026",
    plazoPagoDias: "Por confirmar (contrato no lo detalla)",
    interesMora: "Término anticipado del contrato por retraso > 90 días corridos",
    cuentaDestino: "Banco Santander Cta. Cte. N° 9427-8910",
    docFuente: "Contrato de arrendamiento Caelum. Rev 1.pdf (firmado 26/05/2026, Concepción).",
    obs: "Contrato de arriendo de equipo Axopur (electrocoagulación / electropulsos), fabricado por Axolot (Suecia), capacidad 55 L/hora. Equipo entregado físicamente 01/06/2026 en instalaciones de Caelum. Precio (Cláusula Sexto, Rev 1): pago inicial $7.500.000 netos + 48 cuotas de 22,66 UF + IVA, emitidas los primeros 5 días de cada mes A CONTAR DE NOVIEMBRE 2026 (las cuotas de arriendo aún NO se han facturado). Única factura emitida de C-007 a la fecha: el pago inicial (F79). Rep. legal CSL: Juan Pablo González Jaramillo (Gerente General). Contacto Caelum: Sebastián Riquelme, s.riquelme@udt.cl, +56 9 6909 2261. Pago inicial (F79, $8.925.000) pagado el 27/07/2026.",
  },
  {
    id: "C-008",
    tipo: "compraventa",
    proyecto: "Resin & Polimers 1",
    cliente: "Comercializadora Resin & Polimers Technology Limitada",
    rutCliente: "76.058.363-4",
    rutPagadorBanco: "0760583634",
    repLegal: "Por confirmar",
    direccion: "Av. Bernardo O'Higgins 241, of. 805, Torre O'Higgins, Concepción",
    fechaFirma: "2026-06-26",
    fechaInicioPagos: "2026-06-26",
    monedaRenta: "CLP",
    rentaClpNeta: 0,
    nCuotas: 0,
    ivaIncluido: true,
    vigenciaMeses: 0,
    facturacionDia: "Pago único (compraventa)",
    plazoPagoDias: "Contado",
    interesMora: "N/A",
    cuentaDestino: "Banco Santander Cta. Cte. N° 9427-8910",
    docFuente: "Factura SII N°74 (11-may-2026). Contrato de compraventa firmado aún SIN ARCHIVO — el registro se apoya en la factura y en las 4 transferencias recibidas el 26/06/2026 (cartola N°26).",
    obs: "COMPRAVENTA a Comercializadora Resin & Polimers Technology Ltda (RUT 76.058.363-4). Facturada con la Factura SII N°74 (11-may-2026): 'Curtain lamella, model drawing H008647, incluye documentación y planos de ingeniería' — neto $14.458.056 + IVA $2.747.031 = $17.205.087. Pagada el 26-jun-2026 en 4 transferencias (3× $5.000.000 + $2.205.087) desde el RUT 76.058.363-4, glosa 'Transf. COMERCIALIZADOR'. Pendiente: subir el contrato de compraventa firmado a /public/contratos (confirmar rep. legal y detalle de equipos).",
  },
  {
    id: "C-009",
    archivoPdf: "/contratos/C-009_Camion1_Tecmavida.pdf",
    proyecto: "Camión 1",
    cliente: "Tecnología y Ecomateriales SpA",
    rutCliente: "78.343.203-K",
    rutPagadorBanco: "078343203K",
    repLegal: "José Antonio Maturana Coronado (RUT 17.535.949-4)",
    direccion: "La Obra Parcela 12 Lt 2, Talca, Región del Maule",
    fechaFirma: "2026-10-16",
    fechaInicioPagos: "2026-10-16",
    monedaRenta: "UF",
    rentaUf: 49,
    // Renta 49 UF/mes por 6 meses (16-10-2026 → 15-04-2027) = 294 UF. Facturación por mes
    // calendario (instrucción CSL 01-12-2026): octubre prorrateado por los días de arriendo,
    // noviembre a marzo completos y abril como saldo hasta completar las 294 UF.
    cuotasDetalle: [
      { fecha: "2026-12-05", uf: 25.29, nota: "Octubre 2026 parcial: 16 a 31-oct (16/31 días × 49 UF) — se factura en dic-2026" },
      { fecha: "2026-12-05", uf: 49, nota: "Noviembre 2026 completo — se factura en dic-2026" },
      { fecha: "2026-12-05", uf: 49, nota: "Diciembre 2026" },
      { fecha: "2027-01-05", uf: 49, nota: "Enero 2027" },
      { fecha: "2027-02-05", uf: 49, nota: "Febrero 2027" },
      { fecha: "2027-03-05", uf: 49, nota: "Marzo 2027" },
      { fecha: "2027-04-05", uf: 23.71, nota: "Abril 2027 parcial: 1 a 15-abr (saldo hasta 294 UF = 6 × 49)" },
    ],
    nCuotas: 7,
    ivaIncluido: false,
    vigenciaMeses: 6,
    facturacionDia: "Primeros 5 días de cada mes; renta pagadera a más tardar el día 10 (Cl. 6)",
    plazoPagoDias: "Hasta el día 10 de cada mes",
    interesMora: "Sólo intereses o recargos legales (Cl. 6)",
    cuentaDestino: "Banco Santander Cta. Cte. N° 9427-8910",
    docFuente: "Contrato Arriendo Camion CSL-Tecmavida.pdf (fechado 16/10/2026, Santiago; firma electrónica avanzada: arrendatario 27/11/2026, CSL 30/11/2026).",
    obs: "Arriendo simple (sin opción de compra) de camión eléctrico Sany HQC2L10EV1 2026, patente LPHP48-0, VIN LFXDB22P9S3018502, nuevo, capacidad 3.600 kg. Plazo 6 meses: 16-10-2026 a 15-04-2027. Renta 49 UF mensual al valor UF del día de pago; + IVA (confirmado por CSL 02-12-2026). Kilometraje libre en Chile. Energía, peajes y multas de cargo del arrendatario; permiso, revisión técnica, seguro (HDI póliza 85000000103172, vence 03/09/2027) y mantenciones de cargo de CSL. Término anticipado sin causa con 30 días de aviso. Contacto arrendatario: ji.prieto@evoquenergy.com. ⚠️ El Anexo A nombra al arrendatario como 'Evoque Energy SpA' en vez de Tecnología y Ecomateriales SpA — corregir.",
  },
];

// CSL identity
export const CSL = {
  razonSocial: "Climate Smart Leasing SpA",
  rut: "77.868.887-5",
  cuentaBancaria: {
    banco: "Banco Santander",
    numero: "0-000-9427891-0",
    moneda: "PESOS DE CHILE",
    sucursal: "0265 Centro Negocio PYME / 0011 Concepción",
  },
};
