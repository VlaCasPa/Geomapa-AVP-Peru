:root {
  --navy: #0f172a;
  --navy-light: #1e293b;
  --primary: #0284c7;
  --primary-dark: #0369a1;
  --t1: #eab308;
  --t1-soft: #fef9c3;
  --t2: #10b981;
  --t2-soft: #d1fae5;
  --t3: #0284c7;
  --t3-soft: #e0f2fe;
  --bg: #e2e8f0;
  --card: #ffffff;
  --text: #0f172a;
  --muted: #475569;
  --border: #94a3b8;
}

* { box-sizing: border-box; margin: 0; padding: 0; }
body { font-family: 'Inter', sans-serif; background: var(--bg); color: var(--text); height: 100vh; overflow: hidden; }
.hidden { display: none !important; }

/* MAPAS BASE GOOGLE (GRIS SUAVE Y SATÉLITE ATENUADO) */
.google-gray-tiles {
  filter: grayscale(100%) contrast(92%) brightness(101%);
}
.google-sat-tiles {
  opacity: 0.62;
  filter: contrast(88%) saturate(75%) brightness(97%);
}

/* CONMUTADOR DE MAPA BASE FLOTANTE */
.basemap-switch {
  position: absolute; top: 12px; right: 14px; z-index: 500;
  display: flex; background: #1e293b; padding: 4px;
  border-radius: 9px; box-shadow: 0 4px 14px rgba(15, 23, 42, 0.28); border: 1px solid #475569;
}
.bm-btn {
  border: none; background: transparent; padding: 5px 10px; border-radius: 6px;
  font-size: 11px; font-weight: 700; color: #cbd5e1; cursor: pointer; transition: 0.15s;
}
.bm-btn.active { background: #38bdf8; color: #0f172a; }

/* ETIQUETAS DE TRAMOS (ÁMBAR / ESMERALDA / CELESTE) */
.leaflet-div-icon.tramo-label-wrapper {
  background: transparent !important;
  border: none !important;
  width: max-content !important;
  height: auto !important;
}
.tramo-map-label {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  width: max-content;
  border: 2px solid #0f172a;
  border-radius: 8px;
  padding: 5px 11px;
  font-family: 'Inter', sans-serif;
  font-size: 11.5px;
  font-weight: 800;
  box-shadow: 0 4px 12px rgba(15, 23, 42, 0.25);
  white-space: nowrap;
  letter-spacing: 0.2px;
}
.tramo-map-label.lbl-t1 { border-color: #ca8a04; color: #713f12; background: rgba(254, 249, 195, 0.97); }
.tramo-map-label.lbl-t2 { border-color: #059669; color: #064e3b; background: rgba(209, 250, 229, 0.97); }
.tramo-map-label.lbl-t3 { border-color: #0284c7; color: #0c4a6e; background: rgba(224, 242, 254, 0.97); }

.tunnel-portal-badge {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  width: max-content;
  background: #0f172a;
  color: #ffffff;
  border: 2px solid #f8fafc;
  border-radius: 7px;
  padding: 3px 8px;
  font-family: 'Inter', sans-serif;
  font-size: 10.5px;
  font-weight: 800;
  box-shadow: 0 3px 10px rgba(0, 0, 0, 0.35);
  white-space: nowrap;
}

.struct-badge-icon {
  display: flex; align-items: center; justify-content: center;
  border-radius: 50%; border: 2px solid #ffffff;
  box-shadow: 0 2px 6px rgba(0,0,0,0.35);
  font-weight: 800; font-size: 10px; font-family: 'Inter', sans-serif;
}

/* MODALES */
.modal-backdrop {
  position: fixed; inset: 0; background: rgba(15, 23, 42, 0.8); backdrop-filter: blur(6px);
  display: flex; align-items: center; justify-content: center; z-index: 9999; padding: 16px;
}
.modal-card {
  background: var(--card); max-width: 550px; width: 100%; border-radius: 16px; padding: 26px;
  box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.35); border: 1px solid var(--border);
  max-height: 92vh; overflow-y: auto;
}
.modal-card.wide { max-width: 780px; }
.modal-header-row { display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px; }
.btn-close { background: none; border: none; font-size: 26px; cursor: pointer; color: var(--muted); }
.modal-badge {
  display: inline-block; background: #e0f2fe; color: var(--primary-dark); font-size: 11px;
  font-weight: 700; padding: 4px 10px; border-radius: 999px; letter-spacing: 0.4px; margin-bottom: 10px;
}
.modal-card h1, .modal-card h2 { font-size: 20px; font-weight: 800; color: var(--navy); margin-bottom: 8px; }
.modal-subtitle { font-size: 13.5px; color: var(--muted); line-height: 1.5; margin-bottom: 14px; }
.disclaimer-box {
  background: #f8fafc; border-left: 4px solid var(--primary); padding: 11px 14px; border-radius: 8px;
  font-size: 12px; color: #334155; margin-bottom: 14px; line-height: 1.45;
}
.disclaimer-box ul { margin-left: 16px; margin-top: 5px; }
.disclaimer-box li { margin-bottom: 4px; }
.profile-select-group { margin-bottom: 14px; }
.profile-select-group label { display: block; font-size: 12.5px; font-weight: 600; margin-bottom: 6px; color: var(--navy); }
.profile-select-group select, select, textarea {
  width: 100%; padding: 10px 12px; border: 1.5px solid #94a3b8; border-radius: 8px; font-family: inherit; font-size: 13px; background: #fff;
}
.btn-google {
  width: 100%; display: flex; align-items: center; justify-content: center; gap: 10px;
  background: var(--navy); color: #fff; border: none; padding: 12px; border-radius: 10px;
  font-size: 14px; font-weight: 600; cursor: pointer; transition: 0.2s;
}
.btn-google:hover { background: var(--primary-dark); }
.btn-google img { width: 18px; height: 18px; background: #fff; border-radius: 50%; padding: 2px; }

.btn-guest {
  width: 100%; margin-top: 9px; background: #f8fafc; color: #334155; border: 1.5px solid #cbd5e1;
  padding: 10px; border-radius: 10px; font-size: 12.5px; font-weight: 700; cursor: pointer; transition: 0.2s;
}
.btn-guest:hover { background: #e2e8f0; color: var(--navy); }

.auth-error { color: #dc2626; font-size: 12px; margin-top: 8px; text-align: center; }
.modal-footer { margin-top: 14px; padding-top: 10px; border-top: 1px solid #e2e8f0; font-size: 11.5px; color: var(--muted); text-align: center; }

/* TOPBAR */
.app-shell { display: flex; flex-direction: column; height: 100vh; }
.topbar {
  height: 58px; background: var(--navy); color: #fff; display: flex; align-items: center;
  justify-content: space-between; padding: 0 18px; border-bottom: 1px solid #334155; flex-shrink: 0; gap: 10px;
}
.topbar-brand { display: flex; align-items: center; gap: 10px; min-width: 0; }
.brand-dot { width: 11px; height: 11px; border-radius: 50%; background: #38bdf8; box-shadow: 0 0 10px #38bdf8; flex-shrink: 0; }
.brand-title { display: flex; align-items: center; gap: 7px; font-size: 14px; font-weight: 700; letter-spacing: 0.3px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.version-pill {
  background: rgba(16, 185, 129, 0.2); color: #6ee7b7; border: 1px solid rgba(16, 185, 129, 0.45);
  font-size: 10px; font-weight: 800; padding: 1px 7px; border-radius: 999px; letter-spacing: 0.3px;
}
.brand-sub { display: block; font-size: 11px; color: #94a3b8; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.topbar-actions { display: flex; align-items: center; gap: 8px; flex-shrink: 0; }
.visit-pill {
  background: rgba(255,255,255,0.08); padding: 5px 10px; border-radius: 999px; font-size: 12px;
  display: flex; align-items: center; gap: 6px; white-space: nowrap;
}
.pulse-green { width: 8px; height: 8px; border-radius: 50%; background: #10b981; }
.btn-topbar-icon {
  display: flex; align-items: center; gap: 6px; background: rgba(255,255,255,0.12); color: #f8fafc;
  border: 1px solid #475569; padding: 6px 11px; border-radius: 8px; font-size: 12px; font-weight: 600; cursor: pointer; white-space: nowrap;
}
.btn-topbar-icon:hover { background: rgba(255,255,255,0.22); }
.btn-sustento {
  background: var(--primary); color: #fff; border: none; padding: 7px 13px;
  border-radius: 8px; font-size: 12px; font-weight: 700; cursor: pointer; transition: 0.2s; white-space: nowrap;
}
.btn-sustento:hover { background: var(--primary-dark); }
.user-chip {
  display: flex; align-items: center; gap: 7px; background: var(--navy-light); padding: 4px 10px 4px 5px;
  border-radius: 999px; font-size: 12px;
}
.user-chip img { width: 24px; height: 24px; border-radius: 50%; }
#btn-logout { background: none; border: none; color: #94a3b8; font-size: 16px; cursor: pointer; margin-left: 2px; }

/* WORKSPACE */
.workspace { display: flex; flex: 1; overflow: hidden; }
.map-pane { position: relative; flex: 1; height: 100%; background: #cbd5e1; }
#map { width: 100%; height: 100%; z-index: 1; }

.tramo-bar {
  position: absolute; top: 12px; left: 54px; z-index: 500; display: flex; gap: 6px;
  background: #f8fafc; padding: 6px; border-radius: 10px; box-shadow: 0 6px 18px rgba(15, 23, 42, 0.2);
  border: 1.5px solid #94a3b8; width: fit-content; max-width: calc(100% - 210px); overflow-x: auto;
}
.tramo-btn {
  border: 1px solid transparent; background: transparent; padding: 6px 10px; border-radius: 7px; font-size: 11.5px;
  font-weight: 700; color: #334155; cursor: pointer; display: flex; align-items: center; gap: 5px; white-space: nowrap;
}
.tramo-btn.active { background: var(--navy); color: #fff; }
.pill-dot { width: 9px; height: 9px; border-radius: 50%; display: inline-block; flex-shrink: 0; }

.layers-card {
  position: absolute; bottom: 22px; left: 14px; z-index: 500; background: #f1f5f9;
  border-radius: 12px; width: 274px; box-shadow: 0 10px 28px rgba(15, 23, 42, 0.24); border: 1.5px solid #64748b;
  font-size: 12px; overflow: hidden;
}
.layers-header {
  background: #1e293b; color: #fff; padding: 9px 12px; font-weight: 700; display: flex;
  justify-content: space-between; align-items: center; cursor: pointer;
}
.layers-header button { background: none; border: none; color: #38bdf8; font-size: 16px; cursor: pointer; font-weight: 800; }
.layers-body { padding: 10px 12px; display: flex; flex-direction: column; gap: 6px; max-height: 380px; overflow-y: auto; background: #f8fafc; }
.layers-group-title { font-size: 10.5px; font-weight: 800; text-transform: uppercase; color: #475569; letter-spacing: 0.4px; }
.layers-body hr { border: none; border-top: 1px solid #cbd5e1; margin: 2px 0; }
.layer-item { display: flex; align-items: center; gap: 8px; cursor: pointer; color: #0f172a; font-weight: 500; }
.swatch { width: 16px; height: 6px; border-radius: 2px; display: inline-block; flex-shrink: 0; }
.ico-legend {
  width: 18px; height: 18px; border-radius: 50%; display: inline-flex; align-items: center; justify-content: center;
  font-size: 9px; font-weight: 800; flex-shrink: 0;
}
.edi-micro-note { font-size: 10px; color: #475569; line-height: 1.35; margin-top: 4px; border-top: 1px dashed #94a3b8; padding-top: 5px; }

/* DASHBOARD DERECHO */
.dashboard-pane {
  width: 465px; max-width: 100%; background: #e2e8f0; border-left: 2px solid #94a3b8;
  display: flex; flex-direction: column; height: 100%; overflow: hidden;
}
.quick-search-bar {
  display: flex; align-items: center; padding: 8px 12px; background: #f1f5f9;
  border-bottom: 1px solid #cbd5e1; gap: 6px; flex-shrink: 0;
}
.quick-search-bar input {
  flex: 1; padding: 7px 10px; border: 1.5px solid #94a3b8; border-radius: 8px;
  font-size: 12px; font-family: inherit; outline: none; background: #ffffff;
}
.quick-search-bar input:focus { border-color: var(--primary); }
#btn-clear-search {
  background: #ffffff; border: 1px solid #94a3b8; border-radius: 6px; width: 26px; height: 28px;
  cursor: pointer; color: #475569; font-size: 15px;
}

.tabs-nav {
  display: flex; border-bottom: 1.5px solid #94a3b8; background: #f8fafc; flex-shrink: 0;
  overflow-x: auto; scrollbar-width: none;
}
.tabs-nav::-webkit-scrollbar { display: none; }
.tab-btn {
  flex: 1; padding: 10px 5px; border: none; background: none; font-size: 11px; font-weight: 700;
  color: #475569; cursor: pointer; border-bottom: 3px solid transparent; transition: 0.15s; white-space: nowrap;
}
.tab-btn.active { color: var(--primary-dark); border-bottom-color: var(--primary); background: #e0f2fe; }
.tab-btn.tab-env-highlight { position: relative; }
.tab-dot-new {
  display: inline-block; width: 6px; height: 6px; border-radius: 50%; background: #10b981;
  margin-left: 3px; vertical-align: middle;
}
.tab-content { display: none; padding: 14px; overflow-y: auto; flex: 1; }
.tab-content.active { display: block; }

.kpi-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-bottom: 14px; }
.kpi-card { border-radius: 12px; padding: 12px; border: 1.5px solid #94a3b8; background: #fff; box-shadow: 0 3px 8px rgba(15,23,42,0.06); }
.kpi-amber { background: #fefce8; border-color: #eab308; }
.kpi-sky { background: #f0f9ff; border-color: #38bdf8; }
.kpi-emerald { background: #ecfdf5; border-color: #10b981; }
.kpi-violet { background: #f5f3ff; border-color: #a78bfa; }
.kpi-label { display: block; font-size: 11px; font-weight: 600; color: #475569; margin-bottom: 3px; }
.kpi-value { display: block; font-size: 17.5px; font-weight: 800; color: var(--navy); }
.kpi-note { display: block; font-size: 10.5px; color: #64748b; margin-top: 2px; }

.card-section {
  background: #ffffff; border: 1.5px solid #cbd5e1; border-radius: 12px; padding: 14px; margin-bottom: 14px;
  box-shadow: 0 3px 10px rgba(15, 23, 42, 0.06);
}
.card-section h3 { font-size: 13.5px; font-weight: 800; color: var(--navy); margin-bottom: 8px; padding-bottom: 6px; border-bottom: 1px solid #e2e8f0; }
.small-muted { font-size: 12px; color: var(--muted); margin-bottom: 10px; line-height: 1.4; }

.capex-bars { display: flex; flex-direction: column; gap: 7px; margin-bottom: 10px; }
.bar-row { display: flex; align-items: center; gap: 8px; font-size: 12px; }
.bar-row span { width: 36px; font-weight: 700; color: #334155; }
.bar-track { flex: 1; height: 9px; background: #e2e8f0; border-radius: 99px; overflow: hidden; }
.bar-fill { height: 100%; border-radius: 99px; }
.bar-row strong { width: 76px; text-align: right; font-size: 11.5px; color: var(--navy); }
.finance-badges { display: flex; flex-wrap: wrap; gap: 6px; font-size: 11px; color: #334155; }
.finance-badges span { background: #f1f5f9; border: 1px solid #cbd5e1; padding: 4px 8px; border-radius: 6px; }

/* PILARES DE INGENIERÍA CON ACENTO CROMÁTICO */
.pillars-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
.pillar-box {
  background: #f8fafc; border: 1.5px solid #cbd5e1; border-radius: 10px; padding: 10px;
  display: flex; flex-direction: column; gap: 4px;
}
.pillar-box.p-sky { background: #f0f9ff; border-color: #bae6fd; }
.pillar-box.p-emerald { background: #ecfdf5; border-color: #a7f3d0; }
.pillar-box.p-amber { background: #fefce8; border-color: #fef08a; }
.pillar-box.p-violet { background: #f5f3ff; border-color: #ddd6fe; }

.pillar-ico {
  display: inline-block; width: fit-content; background: var(--navy); color: #fff;
  font-size: 10px; font-weight: 800; padding: 2px 7px; border-radius: 5px;
}
.pillar-box strong { font-size: 12px; color: var(--navy); }
.pillar-box span { font-size: 11px; color: #334155; line-height: 1.35; }

/* ==========================================================================
   ESTILOS NUEVO MÓDULO v2.0: AMBIENTAL, HITOS & CONECTIVIDAD (SOBRIO Y DIDÁCTICO)
   ========================================================================== */
.env-hero-banner {
  background: linear-gradient(135deg, #064e3b 0%, #0f172a 100%);
  color: #ffffff; border-radius: 12px; padding: 14px 15px; margin-bottom: 14px;
  border: 1px solid #10b981; box-shadow: 0 4px 14px rgba(6, 78, 59, 0.2);
}
.env-hero-top {
  display: flex; justify-content: space-between; align-items: center; gap: 8px; margin-bottom: 6px; flex-wrap: wrap;
}
.env-status-pill {
  display: inline-flex; align-items: center; gap: 5px; background: rgba(16, 185, 129, 0.22);
  color: #a7f3d0; border: 1px solid #34d399; font-size: 10px; font-weight: 800;
  padding: 3px 9px; border-radius: 999px; letter-spacing: 0.4px;
}
.env-waipa-tag {
  font-size: 10px; font-weight: 700; color: #fde047; background: rgba(234, 179, 8, 0.16);
  border: 1px solid rgba(250, 204, 21, 0.45); padding: 2px 8px; border-radius: 6px;
}
.env-hero-banner h3 { font-size: 14.5px; font-weight: 800; color: #ffffff; margin-bottom: 5px; }
.env-hero-banner p { font-size: 11.8px; color: #cbd5e1; line-height: 1.45; margin-bottom: 10px; }
.btn-env-map-focus {
  width: 100%; display: flex; align-items: center; justify-content: center; gap: 7px;
  background: #10b981; color: #064e3b; border: none; padding: 8px 12px; border-radius: 8px;
  font-size: 12px; font-weight: 800; cursor: pointer; transition: 0.18s;
}
.btn-env-map-focus:hover { background: #34d399; color: #022c22; }

/* SEMÁFORO DE MADUREZ TÉCNICO-AMBIENTAL POR TRAMO */
.env-tramo-list { display: flex; flex-direction: column; gap: 8px; }
.env-tramo-card {
  border-radius: 10px; padding: 10px 12px; border: 1.5px solid #cbd5e1; background: #f8fafc;
}
.env-tramo-card.approved-t1 {
  background: #ecfdf5; border-color: #10b981; border-left: 5px solid #059669;
}
.env-tramo-head {
  display: flex; justify-content: space-between; align-items: center; gap: 6px; margin-bottom: 4px; flex-wrap: wrap;
}
.env-tramo-head strong { font-size: 12.2px; color: var(--navy); }
.badge-approved {
  background: #059669; color: #ffffff; font-size: 10px; font-weight: 800;
  padding: 2px 8px; border-radius: 999px; letter-spacing: 0.2px;
}
.badge-progress {
  background: #e0f2fe; color: #0369a1; border: 1px solid #7dd3fc;
  font-size: 10px; font-weight: 700; padding: 2px 8px; border-radius: 999px;
}
.env-tramo-card p { font-size: 11.5px; color: #334155; line-height: 1.4; }

/* DIAGRAMA VISUAL DEL CORREDOR TRAMO I (8.7 KM) */
.eiad-corridor-box {
  background: #f8fafc; border: 1px solid #cbd5e1; border-radius: 10px; padding: 10px; margin-bottom: 10px;
}
.eiad-svg { width: 100%; height: auto; display: block; }
.env-specs-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
.env-spec-item {
  background: #f8fafc; border: 1px solid #cbd5e1; border-radius: 9px; padding: 9px 10px;
  display: flex; align-items: flex-start; gap: 8px;
}
.env-spec-ico {
  width: 26px; height: 26px; border-radius: 7px; display: flex; align-items: center; justify-content: center;
  flex-shrink: 0; font-size: 13px;
}
.env-spec-item strong { display: block; font-size: 11.5px; color: var(--navy); margin-bottom: 2px; }
.env-spec-item span { display: block; font-size: 10.8px; color: #475569; line-height: 1.35; }

/* TARJETAS DE IMPACTO SOCIOECONÓMICO Y TIEMPOS DE VIAJE */
.impact-metrics-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin-bottom: 10px; }
.impact-tile {
  border-radius: 10px; padding: 10px; border: 1.5px solid #cbd5e1; background: #f8fafc;
}
.impact-tile.it-sky { background: #f0f9ff; border-color: #7dd3fc; }
.impact-tile.it-amber { background: #fefce8; border-color: #fde047; }
.impact-tile.it-emerald { background: #ecfdf5; border-color: #6ee7b7; }
.impact-tile.it-violet { background: #f5f3ff; border-color: #c4b5fd; }
.impact-num { display: block; font-size: 16.5px; font-weight: 800; color: var(--navy); }
.impact-lbl { display: block; font-size: 10.8px; color: #334155; line-height: 1.3; margin-top: 2px; }

.travel-times-strip {
  display: grid; grid-template-columns: repeat(3, 1fr); gap: 6px;
}
.tt-card {
  background: #0f172a; color: #ffffff; border-radius: 9px; padding: 8px 6px; text-align: center;
  border-bottom: 3px solid #10b981;
}
.tt-route { display: block; font-size: 9.8px; color: #cbd5e1; line-height: 1.25; margin-bottom: 3px; font-weight: 600; }
.tt-min { display: block; font-size: 14px; font-weight: 800; color: #34d399; }

.calp-highlight-box {
  display: flex; align-items: center; gap: 11px; background: #ecfdf5; border: 1.5px solid #10b981;
  border-radius: 10px; padding: 10px 12px;
}
.calp-ico-badge {
  width: 36px; height: 36px; border-radius: 9px; background: #059669; color: #ffffff;
  display: flex; align-items: center; justify-content: center; flex-shrink: 0;
}
.calp-highlight-box strong { display: block; font-size: 12.2px; color: #064e3b; margin-bottom: 2px; }
.calp-highlight-box span { display: block; font-size: 11.2px; color: #065f46; line-height: 1.35; }

.pmo-author-note {
  background: #f8fafc; border-left: 3px solid #0284c7; padding: 8px 10px; border-radius: 6px;
  font-size: 10.8px; color: #475569; line-height: 1.4;
}

/* TRAMOS Y TABLA COLOREADA POR TRAMO */
.tramo-visual-bars { display: flex; flex-direction: column; gap: 10px; }
.tv-row { background: #f8fafc; border: 1.5px solid #cbd5e1; border-radius: 8px; padding: 8px 10px; transition: 0.2s; }
.tv-row.active-highlight { border-color: var(--navy); background: #e0f2fe; box-shadow: 0 0 0 2px rgba(2,132,199,0.2); }
.tv-head { display: flex; justify-content: space-between; align-items: center; font-size: 11.5px; margin-bottom: 5px; }
.tag-t1 { background: #fef9c3; color: #713f12; font-weight: 700; padding: 2px 7px; border-radius: 5px; border: 1px solid #fde047; }
.tag-t2 { background: #d1fae5; color: #064e3b; font-weight: 700; padding: 2px 7px; border-radius: 5px; border: 1px solid #6ee7b7; }
.tag-t3 { background: #e0f2fe; color: #075985; font-weight: 700; padding: 2px 7px; border-radius: 5px; border: 1px solid #7dd3fc; }
.tv-track { height: 8px; background: #e2e8f0; border-radius: 99px; overflow: hidden; }
.tv-fill { height: 100%; border-radius: 99px; }

.mini-table { width: 100%; border-collapse: collapse; font-size: 12px; }
.mini-table th, .mini-table td { padding: 7px 8px; border: 1px solid #cbd5e1; text-align: center; }
.mini-table th:first-child, .mini-table td:first-child { text-align: left; background: #f8fafc; }
.colored-table th.col-t1-head { background: #ca8a04; color: #fff; }
.colored-table th.col-t2-head { background: #059669; color: #fff; }
.colored-table th.col-t3-head { background: #0284c7; color: #fff; }
.colored-table td.col-t1 { background: #fefce8; font-weight: 600; color: #713f12; }
.colored-table td.col-t2 { background: #ecfdf5; font-weight: 600; color: #064e3b; }
.colored-table td.col-t3 { background: #f0f9ff; font-weight: 600; color: #0c4a6e; }

.ps-bar { display: flex; height: 24px; border-radius: 7px; overflow: hidden; font-size: 11px; font-weight: 700; color: #fff; margin-bottom: 10px; }
.ps-bar div { display: flex; align-items: center; justify-content: center; }
.ps-cards { display: flex; flex-direction: column; gap: 7px; font-size: 11.8px; line-height: 1.4; }
.ps-item { padding: 8px 10px; border-radius: 8px; border: 1px solid #cbd5e1; background: #f8fafc; }
.b-t1 { border-left: 4px solid #eab308; background: #fefce8; }
.b-t2 { border-left: 4px solid #10b981; background: #ecfdf5; }
.b-t3 { border-left: 4px solid #0284c7; background: #f0f9ff; }

.district-selector-box { margin-bottom: 12px; background: #fff; border: 1.5px solid #cbd5e1; border-radius: 12px; padding: 12px; box-shadow: 0 2px 6px rgba(15,23,42,0.05); }
.district-selector-box label { display: block; font-size: 12px; font-weight: 700; margin-bottom: 6px; color: var(--navy); }
.district-panel { background: #ffffff; border: 1.5px solid #cbd5e1; border-radius: 12px; padding: 14px; box-shadow: 0 3px 10px rgba(15,23,42,0.06); }
.dist-hero { padding: 12px; border-radius: 10px; margin-bottom: 12px; border: 1px solid rgba(0,0,0,0.08); }
.dist-hero h4 { font-size: 15.5px; font-weight: 800; color: var(--navy); margin-bottom: 4px; }
.dist-tramo-pill { display: inline-block; font-size: 11px; font-weight: 700; padding: 3px 9px; border-radius: 99px; background: #fff; color: var(--navy); margin-bottom: 8px; }
.dist-hero p { font-size: 12.2px; color: #1e293b; line-height: 1.45; }
.dist-cards-list { display: flex; flex-direction: column; gap: 8px; }
.dist-benefit-card {
  display: flex; align-items: flex-start; gap: 10px; background: #f8fafc; border: 1px solid #cbd5e1;
  border-radius: 9px; padding: 10px; font-size: 12px; line-height: 1.4;
}
.dist-benefit-ico { font-size: 18px; flex-shrink: 0; }

/* GESTIÓN Y PLAZOS CON PROGRESIÓN CROMÁTICA */
.timeline-flow { margin-top: 12px; display: flex; flex-direction: column; gap: 8px; }
.tl-badge {
  display: inline-block; background: linear-gradient(90deg, #0f172a, #0369a1); color: #fff;
  font-size: 11px; font-weight: 700; padding: 6px 11px; border-radius: 7px; width: 100%;
}
.tl-step {
  display: flex; align-items: center; gap: 10px; border-radius: 9px; padding: 9px 11px; font-size: 12px;
  border: 1.5px solid #cbd5e1;
}
.tl-step.step-c1 { background: #f0f9ff; border-color: #bae6fd; }
.tl-step.step-c2 { background: #fefce8; border-color: #fef08a; }
.tl-step.step-c3 { background: #f5f3ff; border-color: #ddd6fe; }
.tl-step.step-c4 { background: #ecfdf5; border-color: #a7f3d0; font-weight: 600; }

.tl-num {
  width: 23px; height: 23px; border-radius: 50%; color: #fff;
  font-weight: 800; font-size: 11px; display: flex; align-items: center; justify-content: center; flex-shrink: 0;
}
.modal-triggers-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
.btn-schema {
  display: flex; align-items: center; gap: 9px; border: 1.5px solid #cbd5e1;
  border-radius: 10px; padding: 10px; text-align: left; cursor: pointer; transition: 0.15s;
}
.btn-schema.schema-amber { background: #fefce8; border-color: #fde047; }
.btn-schema.schema-amber:hover { background: #fef9c3; border-color: #eab308; }
.btn-schema.schema-emerald { background: #ecfdf5; border-color: #6ee7b7; }
.btn-schema.schema-emerald:hover { background: #d1fae5; border-color: #10b981; }
.schema-badge-ico {
  width: 32px; height: 32px; border-radius: 8px; display: flex; align-items: center; justify-content: center; flex-shrink: 0;
}
.btn-schema strong { display: block; font-size: 12px; color: var(--navy); }
.btn-schema span { display: block; font-size: 10.5px; color: #334155; }

/* GUÍA RÁPIDA Y GLOSARIO */
.guide-steps-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; }
.guide-step-box { background: #f8fafc; border: 1px solid #cbd5e1; border-radius: 10px; padding: 12px; font-size: 12px; line-height: 1.45; }
.gs-num { display: inline-block; background: var(--primary); color: #fff; font-size: 10px; font-weight: 800; padding: 2px 8px; border-radius: 99px; margin-bottom: 6px; }
.guide-step-box strong { display: block; font-size: 13px; color: var(--navy); margin-bottom: 4px; }
.glossary-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; font-size: 12px; background: #f8fafc; padding: 12px; border-radius: 10px; border: 1px solid #cbd5e1; }

.btn-primary {
  margin-top: 10px; width: 100%; background: var(--primary); color: #fff; border: none; padding: 11px;
  border-radius: 8px; font-weight: 700; font-size: 13px; cursor: pointer;
}
.btn-primary:hover { background: var(--primary-dark); }

.panel-footer {
  padding: 10px 14px; background: #f1f5f9; border-top: 1.5px solid #94a3b8; font-size: 11px;
  color: #334155; text-align: center; flex-shrink: 0;
}
.panel-footer a { color: var(--primary-dark); text-decoration: none; font-weight: 700; }

/* MÓDULO DE LECTURA AMPLIADO DEL SUSTENTO TÉCNICO */
.reader-backdrop {
  position: fixed; inset: 0; background: rgba(15, 23, 42, 0.86); backdrop-filter: blur(5px);
  z-index: 9500; display: flex; justify-content: center; overflow-y: auto; padding: 18px 14px;
}
.reader-container {
  background: #ffffff; width: 94%; max-width: 1200px; border-radius: 16px;
  box-shadow: 0 25px 60px rgba(0, 0, 0, 0.45); display: flex; flex-direction: column;
  max-height: calc(100vh - 36px); overflow: hidden; border: 1px solid #cbd5e1;
}
.reader-topbar {
  background: var(--navy); color: #fff; padding: 14px 24px; display: flex;
  justify-content: space-between; align-items: center; gap: 16px; flex-shrink: 0;
}
.reader-topbar-info { display: flex; flex-direction: column; gap: 3px; }
.reader-pill { font-size: 10.5px; font-weight: 700; color: #38bdf8; letter-spacing: 0.5px; }
.reader-topbar-info strong { font-size: 14.5px; font-weight: 700; }
.reader-topbar-actions { display: flex; align-items: center; gap: 10px; flex-shrink: 0; }
.btn-reader-secondary {
  background: rgba(255,255,255,0.1); color: #e2e8f0; border: 1px solid #475569;
  padding: 8px 14px; border-radius: 8px; font-size: 12.5px; font-weight: 600; cursor: pointer;
}
.btn-reader-close {
  background: #ffffff; color: var(--navy); border: none; padding: 8px 16px;
  border-radius: 8px; font-size: 12.5px; font-weight: 700; cursor: pointer;
}
.btn-reader-close:hover { background: #e0f2fe; color: var(--primary-dark); }

.reader-body { padding: 36px 48px; overflow-y: auto; line-height: 1.7; color: #1e293b; font-size: 14.2px; }
.doc-cover { border-bottom: 2px solid #e2e8f0; padding-bottom: 24px; margin-bottom: 28px; }
.doc-kicker { font-size: 11.5px; font-weight: 700; color: var(--primary-dark); letter-spacing: 0.6px; margin-bottom: 8px; }
.doc-cover h1 { font-size: 26px; font-weight: 800; color: var(--navy); line-height: 1.25; margin-bottom: 12px; }
.doc-lead { font-size: 15px; color: var(--muted); line-height: 1.6; margin-bottom: 18px; }
.doc-meta-strip {
  display: grid; grid-template-columns: repeat(auto-fit, minmax(210px, 1fr)); gap: 10px;
  background: #f8fafc; border: 1px solid #cbd5e1; border-radius: 10px; padding: 12px 16px; font-size: 12.5px;
}
.doc-meta-strip span { color: var(--muted); }
.doc-meta-strip a { color: var(--primary-dark); font-weight: 600; text-decoration: none; }

.doc-section { margin-bottom: 34px; }
.doc-section h2 {
  font-size: 18.5px; font-weight: 800; color: var(--navy); margin-bottom: 12px;
  padding-bottom: 6px; border-bottom: 1.5px solid #e2e8f0;
}
.doc-section p { margin-bottom: 12px; }

.doc-kpi-banner { display: grid; grid-template-columns: repeat(4, 1fr); gap: 12px; margin-top: 18px; }
.dk-item {
  background: #f8fafc; border: 1px solid #cbd5e1; border-top: 4px solid var(--primary);
  border-radius: 10px; padding: 14px; text-align: center;
}
.dk-item strong { display: block; font-size: 20px; font-weight: 800; color: var(--navy); margin-bottom: 4px; }
.dk-item span { font-size: 11.5px; color: var(--muted); line-height: 1.35; display: block; }

.table-wrapper { overflow-x: auto; margin: 16px 0 22px; border: 1px solid #cbd5e1; border-radius: 10px; }
.doc-table { width: 100%; border-collapse: collapse; font-size: 12.8px; line-height: 1.5; }
.doc-table th { background: var(--navy); color: #fff; text-align: left; padding: 11px 14px; font-weight: 700; }
.doc-table td { padding: 11px 14px; border-bottom: 1px solid #e2e8f0; vertical-align: top; }
.doc-table tr:nth-child(even) td { background: #f8fafc; }

.charts-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-top: 10px; }
.chart-card { background: #f8fafc; border: 1px solid #cbd5e1; border-radius: 12px; padding: 18px; }
.chart-card h4 { font-size: 14px; font-weight: 700; color: var(--navy); margin-bottom: 4px; }
.chart-sub { font-size: 12px; color: var(--muted); margin-bottom: 14px; }
.svg-chart { width: 100%; height: auto; display: block; }

.stacked-visual { display: flex; flex-direction: column; gap: 12px; }
.sv-label { font-size: 12px; font-weight: 600; color: #334155; }
.sv-bar { display: flex; height: 30px; border-radius: 8px; overflow: hidden; font-size: 11.5px; font-weight: 700; color: #fff; }
.sv-bar div { display: flex; align-items: center; justify-content: center; white-space: nowrap; padding: 0 6px; }
.sv-stats { display: grid; grid-template-columns: 1fr; gap: 8px; }
.sv-stats div {
  background: #fff; border: 1px solid #cbd5e1; border-radius: 8px; padding: 9px 12px;
  display: flex; align-items: center; gap: 10px; font-size: 12px;
}
.sv-stats strong { color: var(--primary-dark); min-width: 78px; font-size: 13px; }

.multimodal-diagram { display: grid; grid-template-columns: repeat(4, 1fr); gap: 12px; }
.mm-node { background: #fff; border: 1px solid #cbd5e1; border-radius: 10px; padding: 12px; }
.mm-badge { display: inline-block; font-size: 10px; font-weight: 800; padding: 2px 8px; border-radius: 99px; margin-bottom: 6px; }
.mm-node strong { display: block; font-size: 13px; color: var(--navy); margin-bottom: 5px; }
.mm-node p { font-size: 12px; color: var(--muted); line-height: 1.45; margin: 0; }

.process-steps { display: flex; align-items: center; justify-content: space-between; gap: 8px; flex-wrap: wrap; }
.p-step {
  flex: 1; min-width: 140px; background: #fff; border: 1px solid #cbd5e1; border-radius: 10px;
  padding: 12px; text-align: center;
}
.p-step span {
  display: inline-flex; width: 24px; height: 24px; border-radius: 50%; background: var(--navy); color: #fff;
  font-size: 11.5px; font-weight: 800; align-items: center; justify-content: center; margin-bottom: 6px;
}
.p-step strong { display: block; font-size: 12.5px; color: var(--navy); margin-bottom: 3px; }
.p-step small { font-size: 11px; color: var(--muted); line-height: 1.3; display: block; }
.p-arrow { font-size: 18px; font-weight: 800; color: var(--primary); }

.official-sources-list { margin-left: 20px; font-size: 13px; }
.official-sources-list li { margin-bottom: 12px; }
.official-sources-list a { color: var(--primary-dark); word-break: break-all; font-weight: 500; }

.doc-signoff { margin-top: 24px; padding-top: 16px; border-top: 1px solid #cbd5e1; font-size: 13px; color: var(--muted); }
.doc-signoff a { color: var(--primary-dark); font-weight: 700; text-decoration: none; }

/* ==========================================================================
   ADAPTACIÓN TABLET (<= 960px)
   ========================================================================== */
@media (max-width: 960px) {
  .workspace { flex-direction: column; }
  .map-pane { height: 50%; flex: none; }
  .dashboard-pane { width: 100%; height: 50%; border-left: none; border-top: 2px solid #94a3b8; }
  .brand-sub { display: none; }
  .reader-body { padding: 22px 18px; }
  .doc-kpi-banner, .charts-grid, .multimodal-diagram, .guide-steps-grid { grid-template-columns: 1fr; }
}

/* ==========================================================================
   AJUSTES EXCLUSIVOS PARA CELULAR (<= 640px) — WEB BLINDADA
   ========================================================================== */
@media (max-width: 640px) {
  .topbar {
    height: auto;
    flex-direction: column;
    align-items: stretch;
    padding: 8px 12px;
    gap: 7px;
  }
  .topbar-brand { width: 100%; justify-content: flex-start; }
  .brand-title { font-size: 12px; letter-spacing: 0.2px; }
  .topbar-actions { width: 100%; justify-content: space-between; gap: 5px; }
  .visit-pill { padding: 4px 8px; font-size: 11px; }
  .visit-text { display: inline; font-size: 10.5px; }
  .btn-topbar-icon { padding: 5px 8px; font-size: 11px; }
  .btn-topbar-icon span { display: inline; }
  .btn-sustento { padding: 5px 9px; font-size: 11px; }
  #user-name { display: none; }
  .user-chip { padding: 3px 6px 3px 4px; }

  .tramo-bar {
    left: 52px;
    top: 10px;
    padding: 4px;
    gap: 4px;
    max-width: calc(100% - 175px);
    -webkit-overflow-scrolling: touch;
  }
  .tramo-btn { padding: 4px 7px; font-size: 10.5px; }
  .basemap-switch { top: 10px; right: 8px; padding: 3px; }
  .bm-btn { padding: 4px 7px; font-size: 10px; }

  .layers-card { bottom: 12px; left: 10px; width: 230px; }
  .layers-body { max-height: 200px; font-size: 11px; }

  .quick-search-bar { padding: 6px 10px; }
  .quick-search-bar input { font-size: 11.5px; padding: 6px 8px; }
  .tabs-nav { -webkit-overflow-scrolling: touch; }
  .tab-btn { flex: 0 0 auto; font-size: 10.5px; padding: 9px 9px; }
  .tab-content { padding: 10px; }
  .kpi-value { font-size: 15px; }
  .pillars-grid, .modal-triggers-grid, .glossary-grid, .env-specs-grid, .impact-metrics-grid { grid-template-columns: 1fr; }
  .travel-times-strip { grid-template-columns: repeat(3, 1fr); gap: 4px; }
  .tt-min { font-size: 12.5px; }

  .modal-card { padding: 16px; border-radius: 12px; }
  .modal-card h2 { font-size: 16px; line-height: 1.25; }
  .modal-subtitle { font-size: 12px; line-height: 1.35; margin-bottom: 10px; }
  #schema-modal .doc-table th,
  #schema-modal .doc-table td {
    padding: 6px 7px;
    font-size: 11px;
    line-height: 1.3;
  }

  .reader-backdrop { padding: 8px; }
  .reader-container { width: 100%; max-height: calc(100vh - 16px); border-radius: 12px; }
  .reader-topbar { flex-direction: column; align-items: flex-start; padding: 10px 12px; gap: 6px; }
  .reader-pill { font-size: 9.5px; }
  .reader-topbar-info strong { font-size: 12.5px; line-height: 1.25; }
  .reader-topbar-actions { width: 100%; justify-content: flex-end; gap: 6px; }
  .btn-reader-secondary, .btn-reader-close { padding: 6px 10px; font-size: 11.5px; }

  .reader-body { padding: 16px 14px; font-size: 12.8px; line-height: 1.48; }
  .doc-cover { padding-bottom: 14px; margin-bottom: 18px; }
  .doc-kicker { font-size: 10px; line-height: 1.3; }
  .doc-cover h1 { font-size: 18.5px; line-height: 1.25; margin-bottom: 8px; }
  .doc-lead { font-size: 12.8px; line-height: 1.45; margin-bottom: 12px; }
  .doc-meta-strip { grid-template-columns: 1fr; padding: 10px 12px; font-size: 11.5px; gap: 5px; line-height: 1.35; }

  .doc-section { margin-bottom: 22px; }
  .doc-section h2 { font-size: 15.5px; line-height: 1.3; margin-bottom: 8px; }
  .doc-section p { margin-bottom: 9px; line-height: 1.45; }

  .dk-item { padding: 10px; }
  .dk-item strong { font-size: 17px; }
  .dk-item span { font-size: 11px; line-height: 1.3; }

  .doc-table th, .doc-table td { padding: 7px 8px; font-size: 11.2px; line-height: 1.35; }
  .chart-card { padding: 12px; }
  .chart-card h4 { font-size: 12.8px; line-height: 1.3; }
  .chart-sub { font-size: 11px; line-height: 1.35; margin-bottom: 10px; }
  .sv-bar { font-size: 10px; height: 26px; }
  .sv-stats div { padding: 7px 9px; font-size: 11px; line-height: 1.35; }
  .mm-node { padding: 10px; }
  .mm-node p { font-size: 11.5px; line-height: 1.38; }

  .process-steps { flex-direction: column; align-items: stretch; gap: 6px; }
  .p-step { min-width: 100%; padding: 9px; }
  .p-arrow { display: none; }
  .official-sources-list { font-size: 11.8px; line-height: 1.4; margin-left: 16px; }
}
