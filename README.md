# Geoportal Ejecutivo WebGIS v2.0: Anillo Vial Periférico de Lima y Callao (AVP)
Desarrollado por **Ing. CIP Vladimir Casas Palomino** | Maestría en Gestión de la Construcción (UTP)

Plataforma interactiva de inteligencia territorial, gestión ambiental y analítica geoespacial para el monitoreo estratégico del **Proyecto Anillo Vial Periférico (34.8 km)**, autopista urbana concesionada bajo modalidad APP que articula **11 distritos de Lima Metropolitana y 1 del Callao** con una inversión estimada de **US$ 3,400 millones**.

---

## Novedades de la Versión 2.0 (Corte Oficial: Diciembre 2026)

1. **Nuevo Módulo Ejecutivo "Ambiental & Hitos":**
   * **Aprobación del EIA-d del Tramo I (8.7 km):** Sistematización técnica y territorial del Estudio de Impacto Ambiental Detallado aprobado entre el **Óvalo 200 Millas** y el **Óvalo Naranjal** (conectando Callao, San Martín de Porres, Los Olivos e Independencia), con sincronización cartográfica directa en el mapa Leaflet.
   * **Avance de Ingeniería (2 EDI Aprobados):** Integración de hitos de aprobación de Estudios Definitivos de Ingeniería hacia el inicio de obras físicas.
   * **Semáforo de Madurez por Tramo:** Seguimiento diferenciado entre el Tramo I habilitado, la remediación ambiental del ex vertedero *La Vizcachera* en el Tramo II (Mes 78) y el *Parque Lineal Separadora Industrial* en el Tramo III.
2. **Aceleración Predial y Reconocimiento Internacional:**
   * Incorporación del avance del mecanismo **CALP** (**174 cheques entregados por más de S/ 86 millones**) para el pago directo y ágil a propietarios.
   * Registro del **Premio Internacional WAIPA 2026** obtenido por **PROINVERSIÓN** por su gestión del proyecto hacia la ejecución.
3. **Indicadores Socioeconómicos y Conectividad Metropolitana (Estudio ProInversión – Dra. Roxana Barrantes Cáceres):**
   * Reducción a la mitad (**-50 %**) en los tiempos de viaje en Lima y Callao (**hasta 205 horas/año** recuperadas por conductor frecuente).
   * **+20.7 %** de mejora en el acceso efectivo a oportunidades de empleo y educación, y proyección de **1,146 nuevas licencias** de edificación adicionales por año desde 2034.
   * Tiempos expresos interdistritales: **Ate – Independencia (15 min)**, **Ate – San Juan de Lurigancho (10 min)** y **SJL – Independencia (5 min)**.

---

## Motivo y Propósito del Portal

Los megaproyectos de infraestructura vial urbana involucran miles de datos dispersos entre resoluciones ministeriales, instrumentos ambientales, cuadros de coordenadas UTM, planos de planta y cronogramas de inversión. 

Este geoportal nace con el objetivo de **sintetizar y estructurar esa complejidad técnica en una herramienta visual de soporte a la toma de decisiones**, demostrando cómo la integración de **Ingeniería Civil + Gestión de Proyectos (PMBOK / Design Thinking) + Analítica Geoespacial (ConTech / WebGIS)** permite monitorear obras de gran escala con claridad gerencial tanto en computadora como en dispositivos móviles.

---

## Estructura del Repositorio

```text
Geomapa-AVP-Peru/
├── index.html          # Visor WebGIS v2.0, 5 módulos gerenciales (incl. Ambiental & Hitos) y Sustento Técnico
├── styles.css          # Hoja de estilos corporativa, paleta cromática por tramo y diseño responsivo blindado
├── app.js              # Lógica geoespacial (Leaflet), capa EIA-d Tramo I, simulador PMBOK y Firebase
├── README.md           # Documentación técnica y funcional de la versión 2.0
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
```
