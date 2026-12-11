# Geoportal Ejecutivo WebGIS v2.1: Anillo Vial Periférico de Lima y Callao (AVP)
**Sistematización WebGIS y Arquitectura Territorial:** Ing. CIP Vladimir Casas Palomino | Maestría en Gestión de la Construcción (UTP)

Plataforma interactiva de inteligencia territorial y divulgación técnica que **plasma visualmente las investigaciones económicas, instrumentos ambientales, resoluciones ministeriales y reportes oficiales** del **Proyecto Anillo Vial Periférico (34.8 km)**, autopista urbana concesionada bajo modalidad APP que articula **11 distritos de Lima Metropolitana y 1 del Callao** con una inversión estimada de **US$ 3,400 millones**.

---

## Créditos Institucionales y Fuentes de Investigación

Este geoportal integra y representa espacialmente los resultados de investigaciones y documentos oficiales desarrollados por sus respectivos autores y entidades:

1. **Evaluación de Impacto Económico y Movilidad Urbana:**
   * Estudio *"Evaluación del impacto económico potencial del proyecto – Anillo Vial Periférico"*, impulsado por **PROINVERSIÓN** y elaborado por la economista **Dra. Roxana Barrantes Cáceres** (reducción a la mitad en tiempos de viaje, hasta **205 horas/año** recuperadas por conductor, **+20.7 %** de mejora en acceso a empleo y educación, y proyección de **1,146 nuevas licencias** de edificación anuales desde 2034).
2. **Certificación Ambiental, Ingeniería y Aceleración Predial (Corte: Diciembre 2026):**
   * Reportes oficiales de **PROINVERSIÓN** (ganador del **Premio Internacional WAIPA 2026**) y la **Sociedad Concesionaria Anillo Vial S.A.C.** (**Cintra, Sacyr y ACCIONA**): aprobación del **EIA-d del Tramo I (8.7 km: Óvalo 200 Millas – Óvalo Naranjal)**, aprobación de **2 Estudios Definitivos de Ingeniería (EDI)**, entrega de **174 cheques por más de S/ 86 millones** mediante el mecanismo **CALP** y matriz de tiempos expresos (**Ate–Independencia 15 min**, **Ate–SJL 10 min**, **SJL–Independencia 5 min**).
3. **Cartografía Oficial del Derecho de Vía:**
   * **Ministerio de Transportes y Comunicaciones (MTC):** Resolución Ministerial N.° 869-2025-MTC/01.02 (2,798 vértices georreferenciados en datum WGS84 Zona 18S).
4. **Estructuración Financiera y Supervisión:**
   * **OSITRAN** & Sociedad Concesionaria Anillo Vial S.A.C.: Plan de Negocios Anillo Vial Periférico e Informe N.° 00052-2025-UFAVP-GSF-OSITRAN.

---

## Propósito del Portal

Los megaproyectos de infraestructura vial urbana concentran información valiosa dispersa entre estudios económicos, resoluciones ministeriales, cuadros de coordenadas UTM y reportes de avance. Este geoportal sintetiza dichas investigaciones en un entorno WebGIS abierto para facilitar su comprensión por parte de profesionales, estudiantes, autoridades y ciudadanos, aplicando enfoques de **Gestión de Proyectos (PMBOK / Design Thinking) y Analítica Geoespacial**.

---

## Estructura del Repositorio

```text
Geomapa-AVP-Peru/
├── index.html          # Visor WebGIS v2.1, 5 módulos gerenciales y Sustento Técnico con créditos
├── styles.css          # Hoja de estilos corporativa, paleta cromática por tramo y diseño responsivo
├── app.js              # Lógica geoespacial (Leaflet), capa EIA-d Tramo I, buscador unificado y Firebase
├── README.md           # Documentación técnica y créditos de investigación
└── data/               # Capas vectoriales depuradas en WGS84 (EPSG:4326)
    ├── DERECHO DE VIA.geojson
    ├── TRAZO TRAMO I.geojson
    ├── TRAZO TRAMO II.geojson
    ├── TRAZO TRAMO III.geojson
    ├── INTERCAMBIOS VIALES.geojson
    ├── PASO DESNIVEL.geojson
    ├── TUNELES_Points.geojson
    ├── VIADUCTO.geojson
    ├── PEAJES.geojson
    ├── CRUCES.geojson
    └── DISTRITOS DE LIMA Y CALLAO (2).geojson
