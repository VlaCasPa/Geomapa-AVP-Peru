import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getAnalytics, logEvent } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-analytics.js";
import { getAuth, GoogleAuthProvider, signInWithPopup, onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { getFirestore, doc, setDoc, getDoc, updateDoc, increment, collection, addDoc, serverTimestamp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

// 1. CONFIGURACIÓN DE FIREBASE (geomapa-anillo-vial-peru)
const firebaseConfig = {
  apiKey: "AIzaSyBMQkYlsGnUFRUW525jjHGCkO1YjFn-_b4",
  authDomain: "geomapa-anillo-vial-peru.firebaseapp.com",
  projectId: "geomapa-anillo-vial-peru",
  storageBucket: "geomapa-anillo-vial-peru.firebasestorage.app",
  messagingSenderId: "531559068142",
  appId: "1:531559068142:web:f984204182111da1c15eff",
  measurementId: "G-X0FSRK7RBJ"
};

let app, analytics = null, auth = null, db = null, provider = null;
try {
  app = initializeApp(firebaseConfig);
  auth = getAuth(app);
  db = getFirestore(app);
  provider = new GoogleAuthProvider();
  try { analytics = getAnalytics(app); } catch (_) {}
} catch (e) {
  console.warn("Firebase en modo contingencia:", e);
}

// 2. BENEFICIOS OPERATIVOS POR DISTRITO (PALETA ÁMBAR / ESMERALDA / CELESTE)
const BENEFICIOS_DISTRITOS = {
  "CALLAO": {
    titulo: "Provincia Constitucional del Callao",
    tramo: "Tramo I • EIA-d Aprobado • Óvalo 200 Millas / Av. Néstor Gambetta",
    bgPastel: "#fef9c3",
    resumen: "Consolidación como puerta logística internacional del Perú con conectividad expresa sin semáforos hacia el Puerto del Callao y el nuevo Aeropuerto Jorge Chávez.",
    tarjetas: [
      { ico: "🛫", texto: "Intercambios Viales de alta capacidad en Néstor Gambetta (km 0+550) y Elmer Faucett (km 1+555)." },
      { ico: "🚛", texto: "Separación ordenada del transporte de carga logística respecto al tránsito vecinal de Oquendo y Bocanegra." },
      { ico: "🛣️", texto: "Vías laterales libres de peaje renovadas para la movilidad local y pasos peatonales cada 500 metros." }
    ]
  },
  "SAN MARTIN DE PORRES": {
    titulo: "San Martín de Porres",
    tramo: "Tramo I • EIA-d Aprobado • Eje Av. Canta Callao",
    bgPastel: "#fef9c3",
    resumen: "Permeabilidad vial transversal y reducción sustancial de tiempos de viaje entre Lima Norte, el Callao y Lima Este.",
    tarjetas: [
      { ico: "🌉", texto: "Intercambio Vial Canta Callao (km 5+800) y pasos a desnivel en Bertello (km 2+100), Carlos Izaguirre (km 3+200) y Los Alisos (km 4+500)." },
      { ico: "⚡", texto: "Conexión rápida para zonas residenciales e industriales livianas sin cruzar el centro congestionado." },
      { ico: "🛡️", texto: "Vías auxiliares gratuitas y gestión de tráfico inteligente (ITS) con monitoreo permanente." }
    ]
  },
  "LOS OLIVOS": {
    titulo: "Los Olivos",
    tramo: "Tramo I • EIA-d Aprobado • Eje Av. Naranjal / Universitaria",
    bgPastel: "#fef9c3",
    resumen: "Potenciación como centro comercial, universitario y de servicios de Lima Norte con acceso directo a toda la red metropolitana.",
    tarjetas: [
      { ico: "🎓", texto: "Intercambios Viales en Av. Universitaria (km 7+050) y Panamericana Norte (km 8+250)." },
      { ico: "🚗", texto: "Pasos a desnivel en Próceres de Huandoy (km 6+300) y Las Palmeras (km 7+500) que ordenan el flujo local." },
      { ico: "⏱️", texto: "Conexión directa de estudiantes y comercios hacia San Juan de Lurigancho y Lima Este en pocos minutos." }
    ]
  },
  "INDEPENDENCIA": {
    titulo: "Independencia",
    tramo: "Articulación Tramo I (EIA-d Aprobado) y Tramo II",
    bgPastel: "#d1fae5",
    resumen: "Nodo estratégico de integración multimodal entre el sistema troncal del Metropolitano y la nueva autopista periférica (Ate en 15 min; SJL en 5 min).",
    tarjetas: [
      { ico: "🚌", texto: "Articulación directa en Panamericana Norte / Óvalo Naranjal y paso a desnivel en Av. Túpac Amaru (km 8+900)." },
      { ico: "🏢", texto: "Descompresión del eje comercial e institucional mediante vías expresas y calzadas laterales gratuitas." },
      { ico: "🌐", texto: "Acceso rápido hacia el Aeropuerto Jorge Chávez y los polos industriales de Lima Este." }
    ]
  },
  "COMAS": {
    titulo: "Comas",
    tramo: "Tramo II • Conexión Portal Túnel 1",
    bgPastel: "#d1fae5",
    resumen: "Ruptura de la barrera geográfica histórica entre Lima Norte y San Juan de Lurigancho mediante ingeniería subterránea.",
    tarjetas: [
      { ico: "🚇", texto: "Acceso directo al Túnel 1 (2,285 m de longitud), conectando Comas con San Juan de Lurigancho en minutos." },
      { ico: "🛣️", texto: "Pasos a desnivel en Huamachuco (km 9+900) y José G. Condorcanqui (km 11+100)." },
      { ico: "📈", texto: "Revalorización urbana y dinamización comercial de los ejes articulados al corredor." }
    ]
  },
  "SAN JUAN DE LURIGANCHO": {
    titulo: "San Juan de Lurigancho",
    tramo: "Tramo II • Corredor Central y Túneles 1 y 2",
    bgPastel: "#d1fae5",
    resumen: "El mayor salto en conectividad urbana de Lima: enlace hacia Independencia en 5 minutos y hacia Ate en 10 minutos.",
    tarjetas: [
      { ico: "🚇", texto: "Túnel 1 (2,285 m) hacia Comas/Panamericana Norte y Túnel 2 (1,935 m) hacia Ramiro Prialé." },
      { ico: "🌉", texto: "Viaducto Av. El Sol (1,412 m), IVD Próceres de la Independencia (km 15+050, conexión Línea 1) y 8 pasos a desnivel." },
      { ico: "🚶", texto: "Vías laterales libres de peaje y puentes peatonales que integran Canto Grande, San Carlos y Campoy." }
    ]
  },
  "LURIGANCHO": {
    titulo: "Lurigancho - Chosica (Huachipa / Nievería)",
    tramo: "Articulación Tramo II y Tramo III",
    bgPastel: "#d1fae5",
    resumen: "Impulso al polo agroindustrial y logístico de Lima Este junto con una intervención emblemática de recuperación ambiental.",
    tarjetas: [
      { ico: "🌱", texto: "Remediación ambiental definitiva y recuperación del ex vertedero La Vizcachera, eliminando un pasivo histórico." },
      { ico: "🏭", texto: "Conexión directa con Autopista Ramiro Prialé (IVD km 23+900) y el Puerto del Callao para transporte productivo." },
      { ico: "🏗️", texto: "Infraestructura vial moderna ejecutada bajo estándares ambientales y sociales internacionales." }
    ]
  },
  "EL AGUSTINO": {
    titulo: "El Agustino",
    tramo: "Tramo III • Eje Río Rímac / Vía de Evitamiento",
    bgPastel: "#e0f2fe",
    resumen: "Integración vial moderna en la ribera del Rímac y ordenamiento del tránsito de paso mediante estructuras a desnivel.",
    tarjetas: [
      { ico: "🌊", texto: "Cruce moderno sobre el Río Rímac (km 23+950 al 24+150) y enlace con IVD Ramiro Prialé y Evitamiento." },
      { ico: "🚦", texto: "Pasos a desnivel que separan el tránsito metropolitano de largo recorrido de las calles vecinales." },
      { ico: "💡", texto: "Mejora integral en seguridad vial, iluminación LED y accesibilidad peatonal." }
    ]
  },
  "SANTA ANITA": {
    titulo: "Santa Anita",
    tramo: "Tramo III • Nodo Logístico Carretera Central",
    bgPastel: "#e0f2fe",
    resumen: "Consolidación como principal centro de abastecimiento y logística de Lima con conexión directa al puerto y aeropuerto.",
    tarjetas: [
      { ico: "🚆", texto: "Sinergia multimodal con la Línea 2 del Metro de Lima, IVD Carretera Central (km 27+150) y Cruce FFCC Central (km 25+200)." },
      { ico: "📦", texto: "Acceso logístico directo para el Gran Mercado Mayorista sin saturar las avenidas locales." },
      { ico: "🌉", texto: "Pasos a desnivel en San Pablo (km 24+700), Av. San Juan (km 25+200) y Metropolitana (km 25+900)." }
    ]
  },
  "ATE": {
    titulo: "Ate",
    tramo: "Tramo III • Eje Separadora Industrial",
    bgPastel: "#e0f2fe",
    resumen: "Revalorización urbana, modernización industrial y conectividad directa hacia SJL (10 min) e Independencia (15 min).",
    tarjetas: [
      { ico: "🌳", texto: "Creación del Parque Lineal de Separadora Industrial: paisajismo, áreas verdes y zonas recreativas." },
      { ico: "🏭", texto: "Intercambio Vial Huarochirí (km 28+800) y pasos a desnivel en Asturias (km 28+300) y Santa Rosa (km 32+100)." },
      { ico: "🛣️", texto: "Vías auxiliares gratuitas que ordenan el transporte local y potencian el corredor empresarial." }
    ]
  },
  "LA MOLINA": {
    titulo: "La Molina",
    tramo: "Tramo III • Eje Av. La Molina / Los Frutales",
    bgPastel: "#e0f2fe",
    resumen: "Solución estructural de conectividad rápida hacia Lima Norte, el Aeropuerto Jorge Chávez y el eje centro-sur.",
    tarjetas: [
      { ico: "⚡", texto: "Intercambio Vial Av. La Molina (km 30+050) y pasos a desnivel en Los Ingenieros (km 29+700) y Los Frutales (km 31+200)." },
      { ico: "🏫", texto: "Alternativa vial expresa de alta velocidad para residentes, universidades y centros empresariales." },
      { ico: "⏱️", texto: "Reducción significativa de tiempos de desplazamiento hacia el norte y oeste de la capital." }
    ]
  },
  "SAN LUIS": {
    titulo: "San Luis",
    tramo: "Tramo III • Cierre en Av. Circunvalación",
    bgPastel: "#e0f2fe",
    resumen: "Punto estratégico de cierre del anillo en su empalme con la Av. Circunvalación y la red vial del centro-sur de Lima.",
    tarjetas: [
      { ico: "🔄", texto: "Intercambio Vial Circunvalación (km 34+400) y paso a desnivel en Av. Las Torres (km 33+900)." },
      { ico: "🚗", texto: "Ordenamiento del tránsito comercial y conexión fluida con Vía de Evitamiento." },
      { ico: "🗺️", texto: "Integración directa del distrito con toda la red periférica metropolitana de 34.8 km." }
    ]
  }
};

// 3. ESCENARIOS DE GESTIÓN PREDIAL E INTERFERENCIAS
const ESCENARIOS_GESTION = {
  trato_directo: {
    plazo: "Plazo Referencial: 4 a 6 meses (Avance CALP: 174 cheques / >S/ 86 millones)",
    pasos: [
      "Diagnóstico Técnico-Legal (DTL-S) y Expediente Técnico-Legal (ETL)",
      "Tasación comercial oficial (DGPRVU) + Incentivo legal del 20%",
      "Adelanto de recursos vía mecanismo CALP y suscripción de acuerdo",
      "Pago directo e inscripción registral / Entrega de área libre a obra"
    ]
  },
  expropiacion: {
    plazo: "Plazo Referencial: 8 a 14 meses (96% concentrado en Tramo II)",
    pasos: [
      "Emisión de Resolución Ministerial aprobando tasación y sujeto pasivo",
      "Consignación del valor de tasación en el Banco de la Nación",
      "Inscripción preventiva/definitiva a favor del MTC en SUNARP",
      "Ejecución coactiva y aplicación de programas sociales BID/BM"
    ]
  },
  telecom: {
    plazo: "Plazo Referencial: 6 a 13 meses (Convenios Tramo I vigentes a 13m)",
    pasos: [
      "Catastro en campo y verificación de redes aéreas/subterráneas",
      "Suscripción de Convenio Específico entre Concedente y Operadora",
      "Aprobación de ingeniería de traslado y canalización subterránea",
      "Migración de fibra óptica en ventana de corte y liberación de frente"
    ]
  },
  saneamiento: {
    plazo: "Plazo Referencial: 10 a 18 meses (SEDAPAL, Pluz Energía, Luz del Sur)",
    pasos: [
      "Factibilidad técnica y aprobación de proyecto de reubicación de redes",
      "Aprobación de presupuesto y transferencia financiera al prestador",
      "Ejecución de obra civil de variante/desvío de matriz o línea AT/MT",
      "Empalme programado, pruebas hidráulicas/eléctricas y puesta en servicio"
    ]
  }
};

// 4. INICIALIZACIÓN DE MAPA, CAPAS BASE Y BUSCADOR UNIFICADO (ESTRUCTURAS + DISTRITOS)
let map;
let tileGray, tileSat;
const layerGroups = {};
const searchIndex = [];
const DISTRITOS_OBJETIVO = new Set(Object.keys(BENEFICIOS_DISTRITOS));

function normalizarDistrito(nombre) {
  if (!nombre) return "";
  return nombre.toString().toUpperCase()
    .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .replace("LURIGANCHO-CHOSICA", "LURIGANCHO")
    .trim();
}

function crearIconoSVG(texto, bg, color, size = 24) {
  return L.divIcon({
    className: "",
    html: `<div class="struct-badge-icon" style="width:${size}px;height:${size}px;background:${bg};color:${color};">${texto}</div>`,
    iconSize: [size, size],
    iconAnchor: [size / 2, size / 2]
  });
}

function registrarEnBuscador(label, latlng, layerKey, marker, districtKey = null, bounds = null) {
  searchIndex.push({ label, latlng, layerKey, marker, districtKey, bounds });
  const dl = document.getElementById("struct-datalist");
  if (dl) {
    const opt = document.createElement("option");
    opt.value = label;
    dl.appendChild(opt);
  }
}

function resaltarTarjetaTramo(tramoId) {
  document.querySelectorAll(".tv-row").forEach(r => r.classList.remove("active-highlight"));
  const target = document.getElementById(`card-tramo-${tramoId}`);
  if (target) target.classList.add("active-highlight");
}

function initMap() {
  map = L.map("map", { zoomControl: true }).setView([-12.015, -77.025], 11);

  map.createPane("paneDistritos");
  map.getPane("paneDistritos").style.zIndex = 350;

  map.createPane("paneDerechoVia");
  map.getPane("paneDerechoVia").style.zIndex = 410;

  map.createPane("paneEiadHighlight");
  map.getPane("paneEiadHighlight").style.zIndex = 430;

  map.createPane("paneTramos");
  map.getPane("paneTramos").style.zIndex = 450;

  map.createPane("paneEstructuras");
  map.getPane("paneEstructuras").style.zIndex = 620;

  tileGray = L.tileLayer("https://mt1.google.com/vt/lyrs=m&x={x}&y={y}&z={z}", {
    attribution: "&copy; Google Maps | Geoportal AVP v2.1 - Ing. Vladimir Casas",
    maxZoom: 20,
    className: "google-gray-tiles"
  }).addTo(map);

  tileSat = L.tileLayer("https://mt1.google.com/vt/lyrs=s,h&x={x}&y={y}&z={z}", {
    attribution: "&copy; Google Satélite | Geoportal AVP v2.1 - Ing. Vladimir Casas",
    maxZoom: 20,
    className: "google-sat-tiles"
  });

  // 3 Ejes troncales activos al inicio (Ámbar / Esmeralda / Celeste)
  cargarLinea("tramo1", "I", "data/TRAZO TRAMO I.geojson", "#eab308", "Tramo I (8.7 km) — Callao a Panamericana Norte (EIA-d Aprobado)", "Tramo 1 • 8.7 km", "lbl-t1", true);
  cargarLinea("tramo2", "II", "data/TRAZO TRAMO II.geojson", "#10b981", "Tramo II (15.1 km) — Panamericana Norte a Ramiro Prialé", "Tramo 2 • 15.1 km", "lbl-t2", true);
  cargarLinea("tramo3", "III", "data/TRAZO TRAMO III.geojson", "#0284c7", "Tramo III (11.0 km) — Ramiro Prialé a Circunvalación", "Tramo 3 • 11.0 km", "lbl-t3", true);

  // Capa v2.1: Halo Magenta/Fucsia distintivo para EIA-d Tramo I Aprobado (sin confundirse con Tramo II verde)
  cargarCapaEiadTramo1();

  cargarDistritos(false);
  cargarPoligono("derechoVia", "data/DERECHO DE VIA.geojson", {
    color: "#8b5cf6",
    weight: 1.2,
    dashArray: "4,3",
    fillColor: "#c4b5fd",
    fillOpacity: 0.24
  }, "Derecho de Vía Referencial (R.M. N.° 869-2025-MTC/01.02)", false);

  cargarPuntos("ivd", "data/INTERCAMBIOS VIALES.geojson", "IV", "#facc15", "#713f12", "Intercambio Vial (IVD)", false);
  cargarPuntos("bypass", "data/PASO DESNIVEL.geojson", "BP", "#ef4444", "#ffffff", "Paso a Desnivel (Bypass)", false);
  cargarTuneles("tuneles", "data/TUNELES_Points.geojson", false);
  cargarPuntos("viaducto", "data/VIADUCTO.geojson", "VD", "#ec4899", "#ffffff", "Viaducto Av. El Sol (1,412 m)", false);
  cargarPuntos("peajes", "data/PEAJES.geojson", "PJ", "#0284c7", "#ffffff", "Estación de Peaje", false);
  cargarPuntos("cruces", "data/CRUCES.geojson", "CR", "#0d9488", "#ffffff", "Cruce Especial (Río / FFCC)", false);

  map.on("zoomend", () => {
    const chkBypass = document.querySelector("input[data-layer='bypass']");
    if (!chkBypass || !chkBypass.checked || !layerGroups.bypass) return;
    if (map.getZoom() < 12) {
      if (map.hasLayer(layerGroups.bypass)) map.removeLayer(layerGroups.bypass);
    } else {
      if (!map.hasLayer(layerGroups.bypass)) map.addLayer(layerGroups.bypass);
    }
  });
}

async function cargarCapaEiadTramo1() {
  try {
    const res = await fetch("data/TRAZO TRAMO I.geojson");
    const data = await res.json();
    const haloLayer = L.geoJSON(data, {
      pane: "paneEiadHighlight",
      style: {
        color: "#d946ef",
        weight: 19,
        opacity: 0.42,
        lineCap: "round"
      },
      onEachFeature: (f, lyr) => {
        lyr.bindPopup(`
          <div style="font-family:Inter,sans-serif;font-size:12.5px;max-width:265px;">
            <span style="font-size:10px;font-weight:800;color:#a21caf;text-transform:uppercase;">CERTIFICACIÓN AMBIENTAL APROBADA</span><br/>
            <strong style="font-size:13.5px;color:#0f172a;">EIA-d del Tramo I (8.7 km)</strong><br/>
            <span>Comprende el eje entre el <strong>Óvalo 200 Millas</strong> y el <strong>Óvalo Naranjal</strong>, conectando Callao, San Martín de Porres, Los Olivos e Independencia.</span>
          </div>
        `);
      }
    });

    const center = haloLayer.getBounds().getCenter();
    const badgeMarker = L.marker([center.lat + 0.0045, center.lng], {
      pane: "paneEstructuras",
      interactive: false,
      icon: L.divIcon({
        className: "tramo-label-wrapper",
        html: `<div class="tramo-map-label lbl-eiad">✅ EIA-d Tramo I Aprobado</div>`,
        iconSize: null,
        iconAnchor: [65, 14]
      })
    });

    const group = L.layerGroup([haloLayer, badgeMarker]);
    group.getBounds = () => haloLayer.getBounds();
    layerGroups.eiadTramo1 = group;
  } catch (e) {
    console.warn("Error cargando capa EIA-d Tramo I:", e);
  }
}

async function cargarLinea(key, tramoId, url, color, titulo, etiquetaCorta, claseLabel, visibleInicial) {
  try {
    const res = await fetch(url);
    const data = await res.json();
    const layer = L.geoJSON(data, {
      pane: "paneTramos",
      style: { color, weight: 5.5, opacity: 0.96 },
      onEachFeature: (f, lyr) => {
        lyr.bindPopup(`
          <div style="font-family:Inter,sans-serif;font-size:12.5px;">
            <strong style="color:#0f172a;font-size:13.5px;">${titulo}</strong><br/>
            <span>Autopista urbana expresa de 3 carriles por sentido + vías laterales libres de peaje.</span>
          </div>
        `);
        lyr.on("click", () => {
          activarTab("tramos");
          resaltarTarjetaTramo(tramoId);
        });
      }
    });

    const center = layer.getBounds().getCenter();
    const labelMarker = L.marker(center, {
      pane: "paneEstructuras",
      interactive: false,
      icon: L.divIcon({
        className: "tramo-label-wrapper",
        html: `<div class="tramo-map-label ${claseLabel}">${etiquetaCorta}</div>`,
        iconSize: null,
        iconAnchor: [55, 14]
      })
    });

    const group = L.layerGroup([layer, labelMarker]);
    group.getBounds = () => layer.getBounds();
    if (visibleInicial) group.addTo(map);
    layerGroups[key] = group;
  } catch (e) {
    console.warn(`Error cargando ${url}:`, e);
  }
}

async function cargarPoligono(key, url, styleObj, titulo, visibleInicial) {
  try {
    const res = await fetch(url);
    const data = await res.json();
    const layer = L.geoJSON(data, {
      pane: "paneDerechoVia",
      style: styleObj,
      onEachFeature: (f, lyr) => {
        lyr.bindPopup(`<strong>${titulo}</strong><br/>Franja oficial de dominio vial (2,798 vértices WGS84).`);
      }
    });
    if (visibleInicial) layer.addTo(map);
    layerGroups[key] = layer;
  } catch (e) {
    console.warn(`Error cargando ${url}:`, e);
  }
}

async function cargarPuntos(key, url, sigla, bg, color, categoria, visibleInicial) {
  try {
    const res = await fetch(url);
    const data = await res.json();
    const layer = L.geoJSON(data, {
      pane: "paneEstructuras",
      pointToLayer: (feature, latlng) => L.marker(latlng, {
        pane: "paneEstructuras",
        icon: crearIconoSVG(sigla, bg, color, 24)
      }),
      onEachFeature: (feature, lyr) => {
        const p = feature.properties || {};
        const nombre = p["INTERCAMBIO VIAL (IVD)"] || p["PASO A DESNIVEL"] || p["PEAJE"] || p["VIA DUCTO"] || p["CRUCE"] || p["NOMBRE"] || categoria;
        const tramo = p["TRAMO"] || "";
        const pk = p["KILOMETRAJE (PK)"] || (p["PK INICIO"] ? `${p["PK INICIO"]} al ${p["PK FIN"]}` : "");
        const longM = p["LONGITUD (m)"] ? `<br/><strong>Longitud:</strong> ${p["LONGITUD (m)"]} m` : "";
        const labelBuscador = `${sigla}: ${nombre}${pk ? ` (km ${pk})` : ""}`;

        lyr.bindTooltip(`${nombre} ${pk ? `(km ${pk})` : ""}`, { direction: "top", offset: [0, -10] });
        lyr.bindPopup(`
          <div style="font-family:Inter,sans-serif;font-size:12.5px;max-width:250px;">
            <span style="font-size:10px;font-weight:800;color:#0284c7;text-transform:uppercase;">${categoria}</span><br/>
            <strong style="font-size:13.5px;color:#0f172a;">${nombre}</strong>
            ${tramo ? `<br/><strong>Tramo:</strong> Tramo ${tramo}` : ""}
            ${pk ? `<br/><strong>Progresiva (PK):</strong> km ${pk}` : ""}
            ${longM}
            <div style="margin-top:6px;padding-top:5px;border-top:1px dashed #cbd5e1;font-size:10.5px;color:#64748b;">
              Ubicación referencial; corroborar con los planos del <strong>EDI</strong>.
            </div>
          </div>
        `);

        if (feature.geometry?.coordinates) {
          const [lng, lat] = feature.geometry.coordinates;
          registrarEnBuscador(labelBuscador, [lat, lng], key, lyr);
        }
      }
    });
    if (visibleInicial) layer.addTo(map);
    layerGroups[key] = layer;
  } catch (e) {
    console.warn(`Error cargando ${url}:`, e);
  }
}

async function cargarTuneles(key, url, visibleInicial) {
  try {
    const res = await fetch(url);
    const data = await res.json();
    const ptsLayer = L.geoJSON(data, {
      pane: "paneEstructuras",
      pointToLayer: (feature, latlng) => L.marker(latlng, {
        pane: "paneEstructuras",
        icon: crearIconoSVG("🚇", "#0f172a", "#ffffff", 26)
      }),
      onEachFeature: (feature, lyr) => {
        const p = feature.properties || {};
        const nombre = p["TUNEL"] || p["NOMBRE"] || "Portal de Túnel (Tramo II)";
        const pk = p["KILOMETRAJE (PK)"] || "";
        const longM = p["LONGITUD (m)"] || "";
        lyr.bindPopup(`
          <div style="font-family:Inter,sans-serif;font-size:12.5px;max-width:255px;">
            <span style="font-size:10px;font-weight:800;color:#059669;">OBRA SUBTERRÁNEA &bull; TRAMO II</span><br/>
            <strong style="font-size:13.5px;color:#0f172a;">${nombre}</strong><br/>
            ${pk ? `<strong>Progresiva:</strong> km ${pk}<br/>` : ""}
            ${longM ? `<strong>Longitud total:</strong> ${longM} metros<br/>` : ""}
            <span>Ventilación longitudinal, iluminación adaptativa y postes SOS.</span>
            <div style="margin-top:6px;padding-top:5px;border-top:1px dashed #cbd5e1;font-size:10.5px;color:#64748b;">
              Trazo y portales referenciales; corroborar con planos del <strong>EDI</strong>.
            </div>
          </div>
        `);
      }
    });

    const t1Coords = [[-11.974414, -77.039031], [-11.978363, -77.021086]];
    const t2Coords = [[-11.989201, -76.973580], [-12.000910, -76.964178]];

    const tunel1Sombra = L.polyline(t1Coords, { pane: "paneDerechoVia", color: "#334155", weight: 15, opacity: 0.52 });
    const tunel1Eje = L.polyline(t1Coords, { pane: "paneEstructuras", color: "#0f172a", weight: 4, dashArray: "7, 6", opacity: 0.95 })
      .bindPopup("<strong>Túnel 1 (L: 2,285 m)</strong><br/>km 11+195 al km 13+480 (Comas &ndash; SJL)<br/><small>Ubicación referencial; corroborar con planos del EDI.</small>");

    const tunel2Sombra = L.polyline(t2Coords, { pane: "paneDerechoVia", color: "#334155", weight: 15, opacity: 0.52 });
    const tunel2Eje = L.polyline(t2Coords, { pane: "paneEstructuras", color: "#0f172a", weight: 4, dashArray: "7, 6", opacity: 0.95 })
      .bindPopup("<strong>Túnel 2 (L: 1,935 m)</strong><br/>km 19+202 al km 21+138 (SJL &ndash; Lurigancho)<br/><small>Ubicación referencial; corroborar con planos del EDI.</small>");

    registrarEnBuscador("TN: Túnel 1 (km 11+195 al 13+480 - 2,285 m)", t1Coords[0], "tuneles", tunel1Eje);
    registrarEnBuscador("TN: Túnel 2 (km 19+202 al 21+138 - 1,935 m)", t2Coords[0], "tuneles", tunel2Eje);

    const portales = [
      { coords: t1Coords[0], txt: "🚇 Inicio Túnel 1" },
      { coords: t1Coords[1], txt: "🚇 Fin Túnel 1 (2,285m)" },
      { coords: t2Coords[0], txt: "🚇 Inicio Túnel 2" },
      { coords: t2Coords[1], txt: "🚇 Fin Túnel 2 (1,935m)" }
    ].map(pt => L.marker(pt.coords, {
      pane: "paneEstructuras",
      interactive: false,
      icon: L.divIcon({
        className: "tramo-label-wrapper",
        html: `<div class="tunnel-portal-badge">${pt.txt}</div>`,
        iconSize: null,
        iconAnchor: [55, -10]
      })
    }));

    const group = L.layerGroup([tunel1Sombra, tunel2Sombra, tunel1Eje, tunel2Eje, ptsLayer, ...portales]);
    if (visibleInicial) group.addTo(map);
    layerGroups[key] = group;
  } catch (e) {
    console.warn("Error cargando túneles:", e);
  }
}

async function cargarDistritos(visibleInicial) {
  try {
    const res = await fetch("data/DISTRITOS DE LIMA Y CALLAO (2).geojson");
    const data = await res.json();
    const layer = L.geoJSON(data, {
      pane: "paneDistritos",
      filter: (feature) => {
        const nom = normalizarDistrito(feature.properties?.NOMBDIST);
        return DISTRITOS_OBJETIVO.has(nom);
      },
      style: {
        color: "#475569",
        weight: 1.5,
        dashArray: "4,4",
        fillColor: "#38bdf8",
        fillOpacity: 0.1
      },
      onEachFeature: (feature, lyr) => {
        const rawName = feature.properties?.NOMBDIST || "Distrito";
        const key = normalizarDistrito(rawName);
        const bounds = lyr.getBounds();
        const center = bounds.getCenter();
        registrarEnBuscador(`Distrito: ${rawName}`, [center.lat, center.lng], "distritos", lyr, key, bounds);

        lyr.bindTooltip(`<strong>${rawName}</strong><br/><small>Clic para ver beneficios del AVP</small>`, { sticky: true });
        lyr.on("mouseover", () => lyr.setStyle({ fillOpacity: 0.28, weight: 2.5, color: "#0284c7" }));
        lyr.on("mouseout", () => lyr.setStyle({ fillOpacity: 0.1, weight: 1.5, color: "#475569" }));
        lyr.on("click", () => {
          mostrarBeneficioDistrito(key);
          activarTab("distrito");
          registrarEvento("consulta_distrito", { distrito: key });
        });
      }
    });
    if (visibleInicial) layer.addTo(map);
    layerGroups.distritos = layer;
  } catch (e) {
    console.warn("Error cargando distritos:", e);
  }
}

// 5. INTERACTIVIDAD DE UI, TABS, DISTRITOS Y MODALES GRÁFICOS
function activarTab(tabId) {
  document.querySelectorAll(".tab-btn").forEach(b => b.classList.toggle("active", b.dataset.tab === tabId));
  document.querySelectorAll(".tab-content").forEach(c => c.classList.toggle("active", c.id === `tab-${tabId}`));
}

function mostrarBeneficioDistrito(key) {
  const info = BENEFICIOS_DISTRITOS[key] || BENEFICIOS_DISTRITOS["CALLAO"];
  const select = document.getElementById("district-select");
  if (select && BENEFICIOS_DISTRITOS[key]) select.value = key;

  const container = document.getElementById("district-benefit-panel");
  if (!container) return;
  container.innerHTML = `
    <div class="dist-hero" style="background:${info.bgPastel};">
      <span class="dist-tramo-pill">${info.tramo}</span>
      <h4>${info.titulo}</h4>
      <p>${info.resumen}</p>
    </div>
    <div class="dist-cards-list">
      ${info.tarjetas.map(t => `
        <div class="dist-benefit-card">
          <span class="dist-benefit-ico">${t.ico}</span>
          <div>${t.texto}</div>
        </div>
      `).join("")}
    </div>
  `;
}

function actualizarSimulador() {
  const simEl = document.getElementById("sim-tipo");
  const outEl = document.getElementById("sim-visual-timeline");
  if (!simEl || !outEl) return;
  const tipo = simEl.value;
  const data = ESCENARIOS_GESTION[tipo];
  const stepClasses = ["step-c1", "step-c2", "step-c3", "step-c4"];
  const badgeColors = ["#0284c7", "#ca8a04", "#7c3aed", "#059669"];

  outEl.innerHTML = `
    <div class="tl-badge">${data.plazo}</div>
    ${data.pasos.map((p, idx) => `
      <div class="tl-step ${stepClasses[idx] || 'step-c1'}">
        <div class="tl-num" style="background:${badgeColors[idx] || '#0284c7'};">${idx + 1}</div>
        <div>${p}</div>
      </div>
    `).join("")}
  `;
}

function abrirEsquemaModal(tipo) {
  const modal = document.getElementById("schema-modal");
  const title = document.getElementById("schema-modal-title");
  const body = document.getElementById("schema-modal-body");

  if (tipo === "cronograma") {
    title.textContent = "Cronograma Maestro Contractual por Tramo (Corte Dic. 2026)";
    body.innerHTML = `
      <p class="small-muted">Comparativa de duraciones referenciales de Ingeniería (EDI), Certificación Ambiental (EIA-d / IGA), Liberación de Áreas y Obra:</p>
      <div class="table-wrapper">
        <table class="doc-table">
          <thead>
            <tr><th>Hito Contractual</th><th style="background:#ca8a04;">Tramo I (8.7 km)</th><th style="background:#059669;">Tramo II (15.1 km)</th><th style="background:#0284c7;">Tramo III (11.0 km)</th></tr>
          </thead>
          <tbody>
            <tr><td><strong>Estudio Definitivo (EDI)</strong></td><td><strong>Aprobado</strong> (13m / 12m)</td><td>35m / 28m (2 EDI aprobados)</td><td>17m / 13m</td></tr>
            <tr><td><strong>Certificación Ambiental (EIA-d)</strong></td><td><strong>EIA-d APROBADO</strong> (8.7 km)</td><td>35m / 33m</td><td>17m / 20m</td></tr>
            <tr><td><strong>Meta Liberación 100% Predios</strong></td><td><strong>Mes 24</strong> (CALP &gt;S/ 86M)</td><td><strong>Mes 46/66</strong> (Vizcachera Mes 78)</td><td><strong>Mes 28</strong></td></tr>
            <tr><td><strong>Remoción de Interferencias</strong></td><td>24 / 38 meses</td><td>48 / 66 meses</td><td>28 / 43 meses</td></tr>
            <tr><td><strong>Ejecución de Obras Civiles</strong></td><td><strong>38 meses</strong></td><td><strong>60m Túneles</strong> / 48m Resto</td><td><strong>42 meses</strong></td></tr>
          </tbody>
        </table>
      </div>
    `;
  } else {
    title.textContent = "Estrategia Integral Socio-Predial y Mecanismo CALP (Cláusula 6.29)";
    body.innerHTML = `
      <p class="small-muted">Articulación entre el marco legal nacional (TUO D. Leg. N.° 1192), adelantos CALP (174 cheques / &gt;S/ 86M) y estándares BID/Banco Mundial:</p>
      <div class="process-steps" style="margin-top:12px;">
        <div class="p-step"><span>1</span><strong>Censo Social</strong><small>Diagnóstico socioeconómico</small></div>
        <div class="p-arrow">&rarr;</div>
        <div class="p-step"><span>2</span><strong>DTL-S / ETL</strong><small>Levantamiento físico-legal</small></div>
        <div class="p-arrow">&rarr;</div>
        <div class="p-step"><span>3</span><strong>Tasación &amp; CALP</strong><small>Valuación + 20% y adelanto</small></div>
        <div class="p-arrow">&rarr;</div>
        <div class="p-step"><span>4</span><strong>Adquisición</strong><small>174 cheques pagados o expropiación</small></div>
        <div class="p-arrow">&rarr;</div>
        <div class="p-step"><span>5</span><strong>Inscripción</strong><small>Registro MTC y programas PAP</small></div>
      </div>
    `;
  }
  modal.classList.remove("hidden");
}

// 6. FIREBASE AUTH, MODO INVITADO, CONTADOR DE VISITAS Y FEEDBACK
function entrarAlPortal(user) {
  document.getElementById("auth-modal").classList.add("hidden");
  document.getElementById("app-shell").classList.remove("hidden");

  if (user) {
    document.getElementById("user-name").textContent = user.displayName?.split(" ")[0] || "Profesional";
    document.getElementById("user-photo").src = user.photoURL || "https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg";
  } else {
    document.getElementById("user-name").textContent = "Invitado";
    document.getElementById("user-photo").src = "https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg";
  }

  if (!map) initMap();
  setTimeout(() => map.invalidateSize(), 200);
}

async function registrarAccesoUsuario(user) {
  if (!db) return;
  try {
    const perfil = document.getElementById("visitor-role")?.value || "No especificado";
    const userRef = doc(db, "usuarios", user.uid);
    const snap = await getDoc(userRef);

    if (!snap.exists()) {
      await setDoc(userRef, {
        uid: user.uid,
        nombre: user.displayName,
        email: user.email,
        perfil_profesional: perfil,
        primer_acceso: serverTimestamp(),
        ultimo_acceso: serverTimestamp(),
        visitas: 1
      });
    } else {
      await updateDoc(userRef, {
        ultimo_acceso: serverTimestamp(),
        visitas: increment(1)
      });
    }

    const metricRef = doc(db, "metricas", "global");
    const metricSnap = await getDoc(metricRef);
    if (!metricSnap.exists()) {
      await setDoc(metricRef, { total_visitas: 1 });
      document.getElementById("visit-counter").textContent = "1";
    } else {
      await updateDoc(metricRef, { total_visitas: increment(1) });
      const updated = await getDoc(metricRef);
      document.getElementById("visit-counter").textContent = updated.data().total_visitas;
    }
  } catch (e) {
    console.warn("Métricas no disponibles en este modo:", e);
  }
}

function registrarEvento(nombreEvento, params) {
  try { if (analytics) logEvent(analytics, nombreEvento, params); } catch (_) {}
}

document.addEventListener("DOMContentLoaded", () => {
  mostrarBeneficioDistrito("CALLAO");
  actualizarSimulador();

  if (window.innerWidth <= 640) {
    document.getElementById("layers-body").classList.add("hidden");
    document.getElementById("toggle-layers").textContent = "+";
  }

  document.getElementById("btn-google-login").addEventListener("click", async () => {
    try {
      if (!auth || !provider) throw new Error("Auth no disponible");
      await signInWithPopup(auth, provider);
    } catch (err) {
      const errBox = document.getElementById("auth-error");
      errBox.textContent = "Si estás en el navegador de LinkedIn/Instagram o bloqueador de ventanas, usa 'Explorar como Invitado' abajo.";
      errBox.classList.remove("hidden");
    }
  });

  document.getElementById("btn-guest-login").addEventListener("click", () => {
    sessionStorage.setItem("avp_guest_mode", "1");
    entrarAlPortal(null);
    document.getElementById("visit-counter").textContent = "Activo";
    registrarEvento("acceso_invitado", {});
  });

  document.getElementById("btn-logout").addEventListener("click", () => {
    sessionStorage.removeItem("avp_guest_mode");
    if (auth && auth.currentUser) signOut(auth);
    else {
      document.getElementById("auth-modal").classList.remove("hidden");
      document.getElementById("app-shell").classList.add("hidden");
    }
  });

  if (auth) {
    onAuthStateChanged(auth, async (user) => {
      if (user) {
        entrarAlPortal(user);
        await registrarAccesoUsuario(user);
      } else if (sessionStorage.getItem("avp_guest_mode") === "1") {
        entrarAlPortal(null);
        document.getElementById("visit-counter").textContent = "Activo";
      } else {
        document.getElementById("auth-modal").classList.remove("hidden");
        document.getElementById("app-shell").classList.add("hidden");
      }
    });
  } else if (sessionStorage.getItem("avp_guest_mode") === "1") {
    entrarAlPortal(null);
    document.getElementById("visit-counter").textContent = "Activo";
  }

  const btnGray = document.getElementById("btn-base-gray");
  const btnSat = document.getElementById("btn-base-sat");
  const activarMapaGris = () => {
    btnGray.classList.add("active");
    btnSat.classList.remove("active");
    if (map && tileSat) map.removeLayer(tileSat);
    if (map && tileGray && !map.hasLayer(tileGray)) tileGray.addTo(map);
  };
  const activarMapaSat = () => {
    btnSat.classList.add("active");
    btnGray.classList.remove("active");
    if (map && tileGray) map.removeLayer(tileGray);
    if (map && tileSat && !map.hasLayer(tileSat)) tileSat.addTo(map);
  };
  btnGray.addEventListener("click", activarMapaGris);
  btnSat.addEventListener("click", activarMapaSat);

  const btnQuickSatEnv = document.getElementById("btn-quick-sat-env");
  if (btnQuickSatEnv) {
    btnQuickSatEnv.addEventListener("click", () => {
      if (btnSat.classList.contains("active")) activarMapaGris();
      else activarMapaSat();
    });
  }

  const searchInput = document.getElementById("struct-search-input");
  searchInput.addEventListener("change", () => {
    const val = searchInput.value.trim().toLowerCase();
    if (!val) return;
    const found = searchIndex.find(item => item.label.toLowerCase() === val || item.label.toLowerCase().includes(val));
    if (found && map) {
      const chk = document.querySelector(`input[data-layer='${found.layerKey}']`);
      if (chk && !chk.checked) {
        chk.checked = true;
        if (layerGroups[found.layerKey]) map.addLayer(layerGroups[found.layerKey]);
      }
      if (found.districtKey && found.bounds) {
        map.fitBounds(found.bounds, { padding: [30, 30] });
        mostrarBeneficioDistrito(found.districtKey);
        activarTab("distrito");
      } else {
        map.setView(found.latlng, 15);
        if (found.marker && found.marker.openPopup) {
          setTimeout(() => found.marker.openPopup(), 300);
        }
      }
    }
  });
  document.getElementById("btn-clear-search").addEventListener("click", () => {
    searchInput.value = "";
  });

  document.querySelectorAll(".tab-btn").forEach(btn => {
    btn.addEventListener("click", () => activarTab(btn.dataset.tab));
  });

  // Botón de acción directa: enciende halo fucsia EIA-d Tramo I + Intercambios Viales (IVD) y hace zoom
  const btnFocusEiad = document.getElementById("btn-focus-eiad-t1");
  if (btnFocusEiad) {
    btnFocusEiad.addEventListener("click", () => {
      if (!map || !layerGroups.eiadTramo1) return;
      const chkEiad = document.querySelector("input[data-layer='eiadTramo1']");
      if (chkEiad && !chkEiad.checked) chkEiad.checked = true;
      if (!map.hasLayer(layerGroups.eiadTramo1)) map.addLayer(layerGroups.eiadTramo1);

      if (layerGroups.ivd) {
        const chkIvd = document.querySelector("input[data-layer='ivd']");
        if (chkIvd && !chkIvd.checked) chkIvd.checked = true;
        if (!map.hasLayer(layerGroups.ivd)) map.addLayer(layerGroups.ivd);
      }

      map.fitBounds(layerGroups.eiadTramo1.getBounds(), { padding: [38, 38] });
      registrarEvento("visualizar_eiad_tramo1", {});
    });
  }

  document.querySelectorAll(".tramo-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".tramo-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      const t = btn.dataset.tramo;
      if (t === "ALL") {
        map.setView([-12.015, -77.025], 11);
        document.querySelectorAll(".tv-row").forEach(r => r.classList.remove("active-highlight"));
      } else if (t === "I" && layerGroups.tramo1) {
        map.fitBounds(layerGroups.tramo1.getBounds(), { padding: [35, 35] });
        activarTab("tramos");
        resaltarTarjetaTramo("I");
      } else if (t === "II" && layerGroups.tramo2) {
        map.fitBounds(layerGroups.tramo2.getBounds(), { padding: [35, 35] });
        activarTab("tramos");
        resaltarTarjetaTramo("II");
      } else if (t === "III" && layerGroups.tramo3) {
        map.fitBounds(layerGroups.tramo3.getBounds(), { padding: [35, 35] });
        activarTab("tramos");
        resaltarTarjetaTramo("III");
      }
    });
  });

  document.querySelectorAll("#layers-body input[type='checkbox']").forEach(chk => {
    chk.addEventListener("change", () => {
      const lyr = layerGroups[chk.dataset.layer];
      if (!lyr) return;
      if (chk.checked) {
        if (chk.dataset.layer === "bypass" && map.getZoom() < 12) {
          map.setZoom(12);
        }
        map.addLayer(lyr);
      } else {
        map.removeLayer(lyr);
      }
    });
  });

  document.getElementById("layers-header-bar").addEventListener("click", () => {
    const body = document.getElementById("layers-body");
    const btn = document.getElementById("toggle-layers");
    const isHidden = body.classList.toggle("hidden");
    btn.textContent = isHidden ? "+" : "−";
  });

  document.getElementById("district-select").addEventListener("change", (e) => mostrarBeneficioDistrito(e.target.value));
  document.getElementById("sim-tipo").addEventListener("change", actualizarSimulador);

  document.getElementById("btn-chart-cronograma").addEventListener("click", () => abrirEsquemaModal("cronograma"));
  document.getElementById("btn-chart-predial").addEventListener("click", () => abrirEsquemaModal("predial"));
  document.getElementById("close-schema").addEventListener("click", () => document.getElementById("schema-modal").classList.add("hidden"));

  const guideModal = document.getElementById("guide-modal");
  document.getElementById("btn-open-guide").addEventListener("click", () => guideModal.classList.remove("hidden"));
  document.getElementById("close-guide").addEventListener("click", () => guideModal.classList.add("hidden"));

  const buzonModal = document.getElementById("buzon-modal");
  document.getElementById("btn-open-buzon").addEventListener("click", () => buzonModal.classList.remove("hidden"));
  document.getElementById("close-buzon").addEventListener("click", () => buzonModal.classList.add("hidden"));

  const sustentoModal = document.getElementById("sustento-modal");
  document.getElementById("btn-sustento").addEventListener("click", () => {
    sustentoModal.classList.remove("hidden");
    registrarEvento("abrir_sustento_tecnico", {});
  });
  document.getElementById("btn-close-sustento").addEventListener("click", () => sustentoModal.classList.add("hidden"));
  document.getElementById("btn-print-sustento").addEventListener("click", () => window.print());

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      sustentoModal.classList.add("hidden");
      buzonModal.classList.add("hidden");
      guideModal.classList.add("hidden");
      document.getElementById("schema-modal").classList.add("hidden");
    }
  });

  document.getElementById("btn-send-feedback").addEventListener("click", async () => {
    const txt = document.getElementById("feedback-text").value.trim();
    const status = document.getElementById("feedback-status");
    if (!txt) return;
    if (!auth || !auth.currentUser || !db) {
      status.textContent = "Para enviar mensajes al buzón, inicia sesión con Google o contáctame vía LinkedIn.";
      return;
    }
    try {
      const user = auth.currentUser;
      await addDoc(collection(db, "comentarios"), {
        uid: user.uid,
        nombre: user.displayName || "Profesional",
        email: user.email || "",
        mensaje: txt,
        fecha: serverTimestamp()
      });
      document.getElementById("feedback-text").value = "";
      status.textContent = "Mensaje enviado con éxito. ¡Gracias por tu aporte!";
    } catch (e) {
      status.textContent = "No se pudo enviar el mensaje en este momento.";
    }
  });
});
