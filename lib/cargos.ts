// Todos los CARGOS (egresos) de la cuenta Santander 9427-8910 de CSL
// Fuente: cartolas oficiales N°20-28 + provisoria N°29 (dic-2025 → 11-sep-2026)
// Validado: la suma de cargos por cartola calza con el total "Otros cargos" del encabezado

export interface Cargo {
  fecha: string;        // ISO yyyy-mm-dd
  monto: number;        // CLP (positivo)
  glosa: string;        // Descripción original de la cartola
  doc: string;          // N° doc
  cartolaMes: string;   // ej. "Cartola N°22 (Febrero 2026)"
}

export const CARGOS: Cargo[] = [
  // ============ CARTOLA N°20 (28/11/2025 - 30/12/2025) — Otros cargos $122.122.541 + Impuestos $229 = $122.122.770 ============
  { fecha: "2025-12-02", monto: 5_830, glosa: "Intereses Línea de Crédito", doc: "002938491", cartolaMes: "Cartola N°20 (Diciembre 2025)" },
  { fecha: "2025-12-02", monto: 229, glosa: "Impuesto Sobregiro / Uso LCA", doc: "002938491", cartolaMes: "Cartola N°20 (Diciembre 2025)" },
  { fecha: "2025-12-05", monto: 42_261_348, glosa: "Pago de Asigna", doc: "429670038", cartolaMes: "Cartola N°20 (Diciembre 2025)" },
  { fecha: "2025-12-10", monto: 44_030_000, glosa: "Pago Equipos Sala Caldera Vilanova", doc: "430610855", cartolaMes: "Cartola N°20 (Diciembre 2025)" },
  { fecha: "2025-12-11", monto: 140_000, glosa: "Contrato Mutuo", doc: "430814266", cartolaMes: "Cartola N°20 (Diciembre 2025)" },
  { fecha: "2025-12-11", monto: 1_138_616, glosa: "BH59", doc: "430937032", cartolaMes: "Cartola N°20 (Diciembre 2025)" },
  { fecha: "2025-12-15", monto: 2_400_000, glosa: "Asesoría Desarrollo de Contratos", doc: "431223438", cartolaMes: "Cartola N°20 (Diciembre 2025)" },
  { fecha: "2025-12-15", monto: 7_500, glosa: "Certificado de vigencia de socieda", doc: "431427139", cartolaMes: "Cartola N°20 (Diciembre 2025)" },
  { fecha: "2025-12-26", monto: 39_247, glosa: "COM.MANTENCION PLAN", doc: "0", cartolaMes: "Cartola N°20 (Diciembre 2025)" },
  { fecha: "2025-12-29", monto: 450_000, glosa: "Servicio de Administración de red", doc: "434693165", cartolaMes: "Cartola N°20 (Diciembre 2025)" },
  { fecha: "2025-12-29", monto: 31_650_000, glosa: "Pago Factura 2297", doc: "434798724", cartolaMes: "Cartola N°20 (Diciembre 2025)" },

  // ============ CARTOLA N°21 (30/12/2025 - 30/01/2026) — Otros cargos $62.968.392 ============
  { fecha: "2026-01-07", monto: 17_669, glosa: "Pago F29 Diciembre", doc: "436657019", cartolaMes: "Cartola N°21 (Enero 2026)" },
  { fecha: "2026-01-07", monto: 11_000_000, glosa: "Pago Prestamo (11/12)", doc: "436687615", cartolaMes: "Cartola N°21 (Enero 2026)" },
  { fecha: "2026-01-07", monto: 590_777, glosa: "Primera cuota Certificación Tipo", doc: "434693095", cartolaMes: "Cartola N°21 (Enero 2026)" },
  { fecha: "2026-01-19", monto: 870_619, glosa: "Pago F29 Mes de Diciembre", doc: "439282053", cartolaMes: "Cartola N°21 (Enero 2026)" },
  { fecha: "2026-01-20", monto: 50_000_000, glosa: "Pago Factura por emitir", doc: "439404451", cartolaMes: "Cartola N°21 (Enero 2026)" },
  { fecha: "2026-01-28", monto: 39_327, glosa: "COM.MANTENCION PLAN", doc: "0", cartolaMes: "Cartola N°21 (Enero 2026)" },
  { fecha: "2026-01-30", monto: 450_000, glosa: "BH73 SERVICIO DE ADMINISTRACION DE", doc: "441435208", cartolaMes: "Cartola N°21 (Enero 2026)" },

  // ============ CARTOLA N°22 (30/01/2026 - 27/02/2026) — Otros cargos $21.769.095 ============
  { fecha: "2026-02-03", monto: 15_000_000, glosa: "Pago Factura por emitir", doc: "442356916", cartolaMes: "Cartola N°22 (Febrero 2026)" },
  { fecha: "2026-02-04", monto: 5_000_000, glosa: "Pago Factura por emitir", doc: "442742427", cartolaMes: "Cartola N°22 (Febrero 2026)" },
  { fecha: "2026-02-09", monto: 510_266, glosa: "Sello B Pendiente Período Febrero", doc: "443381016", cartolaMes: "Cartola N°22 (Febrero 2026)" },
  { fecha: "2026-02-18", monto: 258_903, glosa: "Pago F29 Mes de Febrero", doc: "445617633", cartolaMes: "Cartola N°22 (Febrero 2026)" },
  { fecha: "2026-02-18", monto: 593_202, glosa: "Segunda cuota Capacitación Certif", doc: "445651104", cartolaMes: "Cartola N°22 (Febrero 2026)" },
  { fecha: "2026-02-25", monto: 367_412, glosa: "Factura 42218. Google Workspace", doc: "445764182", cartolaMes: "Cartola N°22 (Febrero 2026)" },
  { fecha: "2026-02-25", monto: 39_312, glosa: "COM.MANTENCION PLAN", doc: "0", cartolaMes: "Cartola N°22 (Febrero 2026)" },

  // ============ CARTOLA N°23 (27/02/2026 - 31/03/2026) — Otros cargos $2.279.810 ============
  { fecha: "2026-03-04", monto: 1_318_763, glosa: "Pago Factura 9685", doc: "446852801", cartolaMes: "Cartola N°23 (Marzo 2026)" },
  { fecha: "2026-03-04", monto: 450_000, glosa: "Servicio de Administración de red", doc: "447206518", cartolaMes: "Cartola N°23 (Marzo 2026)" },
  { fecha: "2026-03-12", monto: 24_800, glosa: "Pago de CBR 21.800 y transporte 30", doc: "449971362", cartolaMes: "Cartola N°23 (Marzo 2026)" },
  { fecha: "2026-03-20", monto: 331_503, glosa: "mgcontreras@mcg.cl", doc: "448977908", cartolaMes: "Cartola N°23 (Marzo 2026)" },
  { fecha: "2026-03-20", monto: 115_357, glosa: "Pago F29 Mes de Marzo", doc: "451629631", cartolaMes: "Cartola N°23 (Marzo 2026)" },
  { fecha: "2026-03-27", monto: 39_387, glosa: "COM.MANTENCION PLAN", doc: "0", cartolaMes: "Cartola N°23 (Marzo 2026)" },

  // ============ CARTOLA N°24 (31/03/2026 - 30/04/2026) — Otros cargos $95.773.766 ============
  { fecha: "2026-04-02", monto: 77_207_000, glosa: "Factura 38", doc: "454664287", cartolaMes: "Cartola N°24 (Abril 2026)" },
  { fecha: "2026-04-02", monto: 485_200, glosa: "Servicio de Administración de red", doc: "454503092", cartolaMes: "Cartola N°24 (Abril 2026)" },
  { fecha: "2026-04-09", monto: 11_713_570, glosa: "Pago Factura por emitir", doc: "456023369", cartolaMes: "Cartola N°24 (Abril 2026)" },
  { fecha: "2026-04-13", monto: 806_148, glosa: "Factura 43218. Google Workspace", doc: "454664287", cartolaMes: "Cartola N°24 (Abril 2026)" },
  { fecha: "2026-04-13", monto: 450_000, glosa: "Factura por emitir Proyecto Axolo", doc: "456226448", cartolaMes: "Cartola N°24 (Abril 2026)" },
  { fecha: "2026-04-13", monto: 2_126_000, glosa: "0", doc: "456892775", cartolaMes: "Cartola N°24 (Abril 2026)" },
  { fecha: "2026-04-15", monto: 88_997, glosa: "Factura 43218. Google Workspace", doc: "456892775", cartolaMes: "Cartola N°24 (Abril 2026)" },
  { fecha: "2026-04-15", monto: 450_000, glosa: "0", doc: "456892775", cartolaMes: "Cartola N°24 (Abril 2026)" },
  { fecha: "2026-04-15", monto: 331_882, glosa: "0766422802 Transf a MCG AUDITORES", doc: "005803349", cartolaMes: "Cartola N°24 (Abril 2026)" },
  { fecha: "2026-04-15", monto: 596_695, glosa: "0764722442 Transf a BIRUS SPA", doc: "00000000", cartolaMes: "Cartola N°24 (Abril 2026)" },
  { fecha: "2026-04-15", monto: 717_151, glosa: "Factura 620", doc: "456892775", cartolaMes: "Cartola N°24 (Abril 2026)" },
  { fecha: "2026-04-15", monto: 331_882, glosa: "Asesoría mensual mes de Abril Fa", doc: "457299188", cartolaMes: "Cartola N°24 (Abril 2026)" },
  { fecha: "2026-04-20", monto: 289_798, glosa: "Pago F29 Mes de Marzo", doc: "457911037", cartolaMes: "Cartola N°24 (Abril 2026)" },
  { fecha: "2026-04-28", monto: 140_000, glosa: "Pago OT Pendiente", doc: "459714294", cartolaMes: "Cartola N°24 (Abril 2026)" },
  { fecha: "2026-04-28", monto: 39_443, glosa: "COM.MANTENCION PLAN", doc: "0", cartolaMes: "Cartola N°24 (Abril 2026)" },

  // ============ CARTOLA N°25 (30/04/2026 - 29/05/2026) — Otros cargos $377.466.985 ============
  { fecha: "2026-05-04", monto: 450_000, glosa: "BH ABRIL 2026", doc: "460154469", cartolaMes: "Cartola N°25 (Mayo 2026)" },
  { fecha: "2026-05-06", monto: 7_000_000, glosa: "Factura 68", doc: "461564642", cartolaMes: "Cartola N°25 (Mayo 2026)" },
  { fecha: "2026-05-06", monto: 4_882_303, glosa: "Reintegro Invoice Inter No. 252748", doc: "461565057", cartolaMes: "Cartola N°25 (Mayo 2026)" },
  { fecha: "2026-05-06", monto: 572_916, glosa: "Cuota 2", doc: "461743440", cartolaMes: "Cartola N°25 (Mayo 2026)" },
  { fecha: "2026-05-06", monto: 2_431, glosa: "Pago mensual Mayo Diferencia Factu", doc: "461756854", cartolaMes: "Cartola N°25 (Mayo 2026)" },
  { fecha: "2026-05-06", monto: 135_394_434, glosa: "Factura 68", doc: "461564642", cartolaMes: "Cartola N°25 (Mayo 2026)" },
  { fecha: "2026-05-06", monto: 140_000_000, glosa: "Factura 68", doc: "461564642", cartolaMes: "Cartola N°25 (Mayo 2026)" },
  { fecha: "2026-05-06", monto: 7_000_000, glosa: "Factura 68", doc: "461564642", cartolaMes: "Cartola N°25 (Mayo 2026)" },
  { fecha: "2026-05-08", monto: 31_897_559, glosa: "Factura 43752. Google Workspace", doc: "462259366", cartolaMes: "Cartola N°25 (Mayo 2026)" },
  { fecha: "2026-05-15", monto: 39_206_934, glosa: "Pago Factura por emitir", doc: "463672509", cartolaMes: "Cartola N°25 (Mayo 2026)" },
  { fecha: "2026-05-20", monto: 191_689, glosa: "F29 ABRIL", doc: "464447867", cartolaMes: "Cartola N°25 (Mayo 2026)" },
  { fecha: "2026-05-27", monto: 39_719, glosa: "COM.MANTENCION PLAN", doc: "0", cartolaMes: "Cartola N°25 (Mayo 2026)" },
  { fecha: "2026-05-29", monto: 10_829_000, glosa: "Factura por emitir", doc: "466164002", cartolaMes: "Cartola N°25 (Mayo 2026)" },

  // ============ CARTOLA N°26 (29/05/2026 - 30/06/2026) — Otros cargos $33.303.644 ============
  { fecha: "2026-06-01", monto: 450_000, glosa: "Servicio de Administración de red", doc: "466167525", cartolaMes: "Cartola N°26 (Junio 2026)" },
  { fecha: "2026-06-11", monto: 1_520_239, glosa: "Factura 44312. Google Workspace", doc: "467591120", cartolaMes: "Cartola N°26 (Junio 2026)" },
  { fecha: "2026-06-11", monto: 12_876_350, glosa: "Remanente Factura", doc: "469024563", cartolaMes: "Cartola N°26 (Junio 2026)" },
  // EXCLUIDO: cargo ERRÓNEO de $10.710.000 (Factura 41 PTEC) — se compensa exactamente
  // con los 2 abonos PTEC del 11-06 ($7.000.000 + $3.710.000) que también se excluyen
  // (ver abonos.ts). Wash bancario, neto $0; no corresponde a un egreso real.
  { fecha: "2026-06-17", monto: 5_843_693, glosa: "Número de póliza 1257104", doc: "470013146", cartolaMes: "Cartola N°26 (Junio 2026)" },
  { fecha: "2026-06-17", monto: 338_428, glosa: "Factura 12025", doc: "470254542", cartolaMes: "Cartola N°26 (Junio 2026)" },
  { fecha: "2026-06-19", monto: 1_524_763, glosa: "Pago F29 Mes de Mayo", doc: "470416557", cartolaMes: "Cartola N°26 (Junio 2026)" },
  { fecha: "2026-06-25", monto: 40_171, glosa: "COM.MANTENCION PLAN", doc: "0", cartolaMes: "Cartola N°26 (Junio 2026)" },

  // ============ CARTOLA N°27 (30/06/2026 - 31/07/2026) — Cargos $37.781.646 ============
  { fecha: "2026-07-03", monto: 1_612_351, glosa: "Asesoría Marketing Erick Méndez BH", doc: "472690920", cartolaMes: "Cartola N°27 (Julio 2026)" },
  { fecha: "2026-07-03", monto: 15_484_578, glosa: "Factura 541", doc: "473015503", cartolaMes: "Cartola N°27 (Julio 2026)" },
  { fecha: "2026-07-10", monto: 2_916_307, glosa: "Pago Factura por emitir", doc: "474710237", cartolaMes: "Cartola N°27 (Julio 2026)" },
  { fecha: "2026-07-10", monto: 500_000, glosa: "Asesoría Marketing Erick Méndez BH", doc: "474813201", cartolaMes: "Cartola N°27 (Julio 2026)" },
  { fecha: "2026-07-20", monto: 459_346, glosa: "F29 Junio 2026", doc: "476704532", cartolaMes: "Cartola N°27 (Julio 2026)" },
  { fecha: "2026-07-29", monto: 40_412, glosa: "COM.MANTENCION PLAN", doc: "0", cartolaMes: "Cartola N°27 (Julio 2026)" },
  { fecha: "2026-07-30", monto: 16_768_652, glosa: "Transf.Masiv", doc: "477860567", cartolaMes: "Cartola N°27 (Julio 2026)" },

  // ============ CARTOLA N°28 (31/07/2026 - 31/08/2026) — Otros cargos $65.116.087 ============
  // Cartola HISTÓRICA (11-sep-2026): confirma los 5 cargos de la provisoria con N° de documento
  // oficiales y agrega 4 posteriores al 25-ago. Los dos cargos "OC0087 Sany Chile FA 100"
  // suman $60.094.227 (27-ago $7.000.000 + 31-ago $53.094.227).
  // Validado: 9 cargos = $65.116.087 = "Otros cargos" del encabezado.
  { fecha: "2026-08-06", monto: 556_639, glosa: "Pago FA 45394", doc: "479858792", cartolaMes: "Cartola N°28 (Agosto 2026)" },
  { fecha: "2026-08-10", monto: 10_000, glosa: "Devolución pago Carátula 2030162", doc: "480419063", cartolaMes: "Cartola N°28 (Agosto 2026)" },
  { fecha: "2026-08-20", monto: 119_643, glosa: "Reintegro Factura 1736846 (Hotel D...)", doc: "481844342", cartolaMes: "Cartola N°28 (Agosto 2026)" },
  { fecha: "2026-08-20", monto: 2_820_333, glosa: "FA10874 EEFF 2025", doc: "481947191", cartolaMes: "Cartola N°28 (Agosto 2026)" },
  { fecha: "2026-08-21", monto: 415_434, glosa: "F29 JULIO 2026", doc: "483074885", cartolaMes: "Cartola N°28 (Agosto 2026)" },
  { fecha: "2026-08-27", monto: 7_000_000, glosa: "OC0087 Sany Chile FA 100 Truck El", doc: "484243874", cartolaMes: "Cartola N°28 (Agosto 2026)" },
  { fecha: "2026-08-27", monto: 1_059_375, glosa: "Juan Pablo Gonzalez Jaramillo", doc: "483816274", cartolaMes: "Cartola N°28 (Agosto 2026)" },
  { fecha: "2026-08-27", monto: 40_436, glosa: "COM.MANTENCION PLAN", doc: "0", cartolaMes: "Cartola N°28 (Agosto 2026)" },
  { fecha: "2026-08-31", monto: 53_094_227, glosa: "OC0087 Sany Chile FA 100 Truck El", doc: "485199024", cartolaMes: "Cartola N°28 (Agosto 2026)" },

  // ============ CARTOLA N°29 (31/08/2026 - 30/09/2026) — Cargos $404.422.627 ============
  // Provisoria completa (al 23-sep-2026); reemplaza la parcial al 11-sep. Las 20 "Inversión
  // en Fondo Mutuo" de $15.000.000 (10-09, $300.000.000) son colocación de tesorería,
  // contrapartida de los "Rescate Fondos Mutuos" del 14-09 y 15-09 (ver abonos.ts): entra y
  // sale, no es gasto real; se registra igual para que el total cuadre con la cartola.
  // Histórica (02-nov-2026): confirma la provisoria y extiende al 30-09 con 2 cargos más
  // (25-09 traspaso a JPG $1.059.375 y 28-09 comisión $40.465).
  // Validado: 31 cargos = $404.422.627 = "Otros cargos" del encabezado.
  { fecha: "2026-09-01", monto: 923_501, glosa: "Transf.Masiv", doc: "003500260", cartolaMes: "Cartola N°29 (Septiembre 2026)" },
  { fecha: "2026-09-01", monto: 140_000, glosa: "OT 58395", doc: "003500260", cartolaMes: "Cartola N°29 (Septiembre 2026)" },
  { fecha: "2026-09-04", monto: 695_000, glosa: "Pago de Asigna", doc: "003500260", cartolaMes: "Cartola N°29 (Septiembre 2026)" },
  { fecha: "2026-09-07", monto: 7_000_000, glosa: "Abono 70 Energia City Spa", doc: "003500260", cartolaMes: "Cartola N°29 (Septiembre 2026)" },
  { fecha: "2026-09-08", monto: 4_390_040, glosa: "Abono 70 Energia City Spa", doc: "003500260", cartolaMes: "Cartola N°29 (Septiembre 2026)" },
  { fecha: "2026-09-10", monto: 15_000_000, glosa: "Inversión en Fondo Mutuo", doc: "003501810", cartolaMes: "Cartola N°29 (Septiembre 2026)" },
  { fecha: "2026-09-10", monto: 15_000_000, glosa: "Inversión en Fondo Mutuo", doc: "003501810", cartolaMes: "Cartola N°29 (Septiembre 2026)" },
  { fecha: "2026-09-10", monto: 15_000_000, glosa: "Inversión en Fondo Mutuo", doc: "003501810", cartolaMes: "Cartola N°29 (Septiembre 2026)" },
  { fecha: "2026-09-10", monto: 15_000_000, glosa: "Inversión en Fondo Mutuo", doc: "003501810", cartolaMes: "Cartola N°29 (Septiembre 2026)" },
  { fecha: "2026-09-10", monto: 15_000_000, glosa: "Inversión en Fondo Mutuo", doc: "003501810", cartolaMes: "Cartola N°29 (Septiembre 2026)" },
  { fecha: "2026-09-10", monto: 15_000_000, glosa: "Inversión en Fondo Mutuo", doc: "003501810", cartolaMes: "Cartola N°29 (Septiembre 2026)" },
  { fecha: "2026-09-10", monto: 15_000_000, glosa: "Inversión en Fondo Mutuo", doc: "003501810", cartolaMes: "Cartola N°29 (Septiembre 2026)" },
  { fecha: "2026-09-10", monto: 15_000_000, glosa: "Inversión en Fondo Mutuo", doc: "003501810", cartolaMes: "Cartola N°29 (Septiembre 2026)" },
  { fecha: "2026-09-10", monto: 15_000_000, glosa: "Inversión en Fondo Mutuo", doc: "003501810", cartolaMes: "Cartola N°29 (Septiembre 2026)" },
  { fecha: "2026-09-10", monto: 15_000_000, glosa: "Inversión en Fondo Mutuo", doc: "003501810", cartolaMes: "Cartola N°29 (Septiembre 2026)" },
  { fecha: "2026-09-10", monto: 15_000_000, glosa: "Inversión en Fondo Mutuo", doc: "003501810", cartolaMes: "Cartola N°29 (Septiembre 2026)" },
  { fecha: "2026-09-10", monto: 15_000_000, glosa: "Inversión en Fondo Mutuo", doc: "003501810", cartolaMes: "Cartola N°29 (Septiembre 2026)" },
  { fecha: "2026-09-10", monto: 15_000_000, glosa: "Inversión en Fondo Mutuo", doc: "003501810", cartolaMes: "Cartola N°29 (Septiembre 2026)" },
  { fecha: "2026-09-10", monto: 15_000_000, glosa: "Inversión en Fondo Mutuo", doc: "003501810", cartolaMes: "Cartola N°29 (Septiembre 2026)" },
  { fecha: "2026-09-10", monto: 15_000_000, glosa: "Inversión en Fondo Mutuo", doc: "003501810", cartolaMes: "Cartola N°29 (Septiembre 2026)" },
  { fecha: "2026-09-10", monto: 15_000_000, glosa: "Inversión en Fondo Mutuo", doc: "003501810", cartolaMes: "Cartola N°29 (Septiembre 2026)" },
  { fecha: "2026-09-10", monto: 15_000_000, glosa: "Inversión en Fondo Mutuo", doc: "003501810", cartolaMes: "Cartola N°29 (Septiembre 2026)" },
  { fecha: "2026-09-10", monto: 15_000_000, glosa: "Inversión en Fondo Mutuo", doc: "003501810", cartolaMes: "Cartola N°29 (Septiembre 2026)" },
  { fecha: "2026-09-10", monto: 15_000_000, glosa: "Inversión en Fondo Mutuo", doc: "003501810", cartolaMes: "Cartola N°29 (Septiembre 2026)" },
  { fecha: "2026-09-10", monto: 15_000_000, glosa: "Inversión en Fondo Mutuo", doc: "003501810", cartolaMes: "Cartola N°29 (Septiembre 2026)" },
  { fecha: "2026-09-14", monto: 15_485_286, glosa: "Reintegro Factura 7550528", doc: "003500260", cartolaMes: "Cartola N°29 (Septiembre 2026)" },
  { fecha: "2026-09-14", monto: 1_880_137, glosa: "Factura 1. Proyecto PTEC Revfot", doc: "003500260", cartolaMes: "Cartola N°29 (Septiembre 2026)" },
  { fecha: "2026-09-16", monto: 70_428_823, glosa: "Factura por emitir", doc: "003500260", cartolaMes: "Cartola N°29 (Septiembre 2026)" },
  { fecha: "2026-09-21", monto: 2_380_000, glosa: "Factura por emitir. Proyecto PTEC", doc: "003500260", cartolaMes: "Cartola N°29 (Septiembre 2026)" },
  // Histórica N°29 (02-nov-2026): extiende el período al 30-09 y agrega estos 2 cargos.
  { fecha: "2026-09-25", monto: 1_059_375, glosa: "Juan Pablo Gonzalez Jaramillo", doc: "490330291", cartolaMes: "Cartola N°29 (Septiembre 2026)" },
  { fecha: "2026-09-28", monto: 40_465, glosa: "COM.MANTENCION PLAN", doc: "0", cartolaMes: "Cartola N°29 (Septiembre 2026)" },

  // ============ CARTOLA N°30 (30/09/2026 - 30/10/2026) — Otros cargos $35.505.501 ============
  // Histórica (02-nov-2026). Pagos a proveedores (Revtec, marketing, punto eléctrico camión,
  // reintegro viaje), F29 septiembre y comisión de mantención.
  // EXCLUIDO: el cargo "GemaVisita Proveedor FA 27" $289.527 (14-10) se compensa con un abono
  // idéntico del mismo día (reverso, neto $0); no se registra para no inflar el movimiento.
  // Validado: 8 cargos = $35.215.974 (encabezado $35.505.501 incluye el reverso GemaVisita).
  { fecha: "2026-10-01", monto: 7_000_000, glosa: "Factura Pruebas Proyecto Revtec", doc: "491820790", cartolaMes: "Cartola N°30 (Octubre 2026)" },
  { fecha: "2026-10-01", monto: 6_520_611, glosa: "BH121 Asesoria Marketing", doc: "491583679", cartolaMes: "Cartola N°30 (Octubre 2026)" },
  { fecha: "2026-10-02", monto: 1_122_049, glosa: "FA9881 PUNTO ELECTRICO CAMION", doc: "491982776", cartolaMes: "Cartola N°30 (Octubre 2026)" },
  { fecha: "2026-10-06", monto: 4_245_911, glosa: "Factura Pruebas Proyecto Revtec", doc: "492425286", cartolaMes: "Cartola N°30 (Octubre 2026)" },
  { fecha: "2026-10-19", monto: 210_347, glosa: "Factura 52445", doc: "495495018", cartolaMes: "Cartola N°30 (Octubre 2026)" },
  { fecha: "2026-10-20", monto: 15_628_451, glosa: "Reintegro Factura 7647868 (Viaje)", doc: "495557545", cartolaMes: "Cartola N°30 (Octubre 2026)" },
  { fecha: "2026-10-20", monto: 447_958, glosa: "F29 Septiembre CSL", doc: "495716301", cartolaMes: "Cartola N°30 (Octubre 2026)" },
  { fecha: "2026-10-28", monto: 40_647, glosa: "COM.MANTENCION PLAN", doc: "0", cartolaMes: "Cartola N°30 (Octubre 2026)" },

  // ============ CARTOLA N°31 (30/10/2026 - 26/11/2026) — Cargos $8.787.722 ============
  // PROVISORIA al 26-nov-2026. "Reintegro Factura HDI Seguro Camio" $3.915.886 = transferencia
  // masiva (JPG $107.886 + Geoprocess $3.808.000, planilla X36).
  // EXCLUIDO: 2 cargos "GemaVisita Proveedor FA 27" $289.527 (09-11) revertidos el mismo día; se
  // registra solo el tercero (10-11), que no tuvo reverso.
  // Validado: 8 cargos = $8.208.668 (encabezado $8.787.722 incluye 2 cargos revertidos $579.054).
  { fecha: "2026-11-03", monto: 32_130, glosa: "Devolución FA13677 Cristian Saez", doc: "003500260", cartolaMes: "Cartola N°31 (Noviembre 2026)" },
  { fecha: "2026-11-03", monto: 2_834_746, glosa: "BH126 Asesoria Marketing", doc: "003500260", cartolaMes: "Cartola N°31 (Noviembre 2026)" },
  { fecha: "2026-11-09", monto: 3_915_886, glosa: "Reintegro Factura HDI Seguro Camio", doc: "003500260", cartolaMes: "Cartola N°31 (Noviembre 2026)" },
  { fecha: "2026-11-10", monto: 289_527, glosa: "GemaVisita Proveedor FA 27", doc: "003500260", cartolaMes: "Cartola N°31 (Noviembre 2026)" },
  { fecha: "2026-11-12", monto: 472_829, glosa: "GemaVisita Proveedor FA 32", doc: "003500260", cartolaMes: "Cartola N°31 (Noviembre 2026)" },
  { fecha: "2026-11-12", monto: 73_712, glosa: "PAGO 50 F341 RIOHS", doc: "003500260", cartolaMes: "Cartola N°31 (Noviembre 2026)" },
  { fecha: "2026-11-12", monto: 108_103, glosa: "Cuota 2/11 Poliza 85103172", doc: "003500260", cartolaMes: "Cartola N°31 (Noviembre 2026)" },
  { fecha: "2026-11-20", monto: 481_735, glosa: "F29 Octubre 2026", doc: "003500260", cartolaMes: "Cartola N°31 (Noviembre 2026)" },
];
