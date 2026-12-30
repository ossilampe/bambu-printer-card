/*! Bambu Printer Card – Bambu Lab printer with its AMS units drawn as one picture, live values inside.
 *  Needs the ha-bambulab integration (https://github.com/greghesp/ha-bambulab).
 *  type: custom:bambu-printer-card
 *    device:  <device_id of the printer>      (pick it in the card editor)
 *    view:    printer | details               (picture  /  controls, filament list, value tiles)
 *    plug:    switch.xyz                      (optional smart plug of the printer)
 *    power:   sensor.xyz                      (optional power sensor)
 *    camera:  camera.xyz or a list            (optional; camera icons that open the live view)
 *    ams_position: top | bottom               (AMS units above or below the printer; default top)
 *    show_filament_type: false                (true = filament type under each AMS spool)
 *    humidity_inverted: false                 (true if your AMS humidity index 5 means dry)
 *    language: auto | de | en
 *  MIT License
 */
(() => {
  const VERSION = '1.2.1';
  const TAG = 'bambu-printer-card';
  const DOMAIN = 'bambu_lab';

  const L = {
    de: {
      progress: 'Fortschritt', remaining: 'Restzeit', done: 'Fertig', layer: 'Schicht', nozzle: 'Düse', bed: 'Bett', bedLong: 'Druckbett', chamber: 'Kammer', chamberLong: 'Druckraum',
      fan: 'Lüfter', door: 'Tür', open: 'offen', closed: 'zu', empty: 'leer', emptyLong: 'Leer', unknownTray: 'Unbekannt / leer', active: 'aktiv', slot: 'Slot',
      error: '⚠ Drucker meldet einen Fehler – antippen für Details', offline: 'Drucker offline', off: 'aus', on: 'an', controls: 'Steuerung', pause: 'Pause', resume: 'Weiter', stop: 'Stopp',
      light: 'Licht', camera: 'Kamera', plug: 'Steckdose', filament: 'Filament', values: 'Werte', ext: 'Externe Spule', extShort: 'Ext.', holder: 'Halter', humidity: 'Feuchte',
      qPause: 'Druck pausieren?', aPause: 'Pausieren', qResume: 'Druck fortsetzen?', aResume: 'Fortsetzen', qStop: 'Druck wirklich abbrechen? Das lässt sich nicht rückgängig machen.', aStop: 'Druck abbrechen',
      qPlugOffPrint: 'Achtung, es läuft ein Druck! Er wird dabei abgebrochen. Drucker trotzdem ausschalten?', qPlugOff: 'Möchtest du den Drucker wirklich ausschalten?', qPlugOn: 'Möchtest du den Drucker wirklich einschalten?', aOff: 'Ausschalten', aOn: 'Einschalten',
      confirm: 'Bitte bestätigen', cancel: 'Abbrechen', speedHint: 'Die Geschwindigkeit lässt sich nur während eines Drucks ändern.',
      speeds: { silent: 'Leise', standard: 'Standard', sport: 'Sport', ludicrous: 'Turbo' },
      actual: 'Ist', target: 'Ziel', temperature: 'Temperatur', partFan: 'Bauteil', auxFan: 'Zusatz', chamberFan: 'Druckraum', hotendFan: 'Hotend',
      job: 'Druckauftrag', speed: 'Tempo', start: 'Start', source: 'Quelle', state: 'Zustand', hms: 'HMS-Fehler', none: 'keine', yes: 'ja', no: 'nein', printError: 'Druckfehler',
      firmware: 'Firmware', update: 'Update da', current: 'aktuell', runtime: 'Laufzeit', connection: 'Verbindung', status: 'Status', online: 'online', offlineS: 'offline', wifi: 'WLAN', mode: 'Modus',
      power: 'Strom', powerW: 'Leistung', tomorrow: 'morgen', drying: 'Trocknung', dryOn: 'Trocknet', dryIdle: 'Inaktiv', dryLeft: 'Restzeit', amsTemp: 'Temperatur jetzt', dryTemp: 'Zieltemperatur', dryDur: 'Dauer', dryFil: 'Filament', close: 'Schließen', left: 'links', right: 'rechts', sideL: 'L', sideR: 'R', trackSwitch: 'beide Düsen', zone: 'Zone', auxLeft: 'Zusatz links', auxRight: 'Zusatz rechts', powerOn: 'Drucker einschalten', locked: 'Pause, Weiter und Stopp sind gesperrt: Die Drucker-Firmware nimmt Befehle von Home Assistant nur im Entwicklermodus an.', tools: 'Werkzeuge', tool: 'Werkzeug', mounted: 'eingesetzt', docked: 'im Halter', liveCam: 'Live-Kamera', liveView: 'Livebild', camViews: { main: 'Hauptkamera', birdseye: 'BirdsEye' }, min: 'min', h: 'h', noDevice: 'Bitte im Karten-Editor einen Bambu-Lab-Drucker auswählen.', notFound: 'Für dieses Gerät wurden keine Entitäten der Bambu-Lab-Integration gefunden.',
      ed: { device: 'Drucker', view: 'Ansicht', vPrinter: 'Bild vom Drucker', vDetails: 'Steuerung, Filament und Werte', plug: 'Steckdose (optional)', power: 'Leistungs-Sensor (optional)', hum: 'Feuchte-Index umkehren (5 = trocken)', cam: 'Kameras (optional)', amsPos: 'AMS-Position', top: 'Oben (über dem Drucker)', bottom: 'Unten (unter dem Drucker)', ftype: 'Filamenttyp unter jeder Spule zeigen', lang: 'Sprache', auto: 'Automatisch' },
    },
    en: {
      progress: 'Progress', remaining: 'Remaining', done: 'Done', layer: 'Layer', nozzle: 'Nozzle', bed: 'Bed', bedLong: 'Bed', chamber: 'Chamber', chamberLong: 'Chamber',
      fan: 'Fan', door: 'Door', open: 'open', closed: 'closed', empty: 'empty', emptyLong: 'Empty', unknownTray: 'Unknown / empty', active: 'active', slot: 'Slot',
      error: '⚠ The printer reports an error – tap for details', offline: 'Printer offline', off: 'off', on: 'on', controls: 'Controls', pause: 'Pause', resume: 'Resume', stop: 'Stop',
      light: 'Light', camera: 'Camera', plug: 'Plug', filament: 'Filament', values: 'Values', ext: 'External spool', extShort: 'Ext.', holder: 'Holder', humidity: 'Humidity',
      qPause: 'Pause the print?', aPause: 'Pause', qResume: 'Resume the print?', aResume: 'Resume', qStop: 'Really cancel the print? This cannot be undone.', aStop: 'Cancel print',
      qPlugOffPrint: 'A print is running and will be lost! Switch the printer off anyway?', qPlugOff: 'Really switch the printer off?', qPlugOn: 'Really switch the printer on?', aOff: 'Switch off', aOn: 'Switch on',
      confirm: 'Please confirm', cancel: 'Cancel', speedHint: 'The speed can only be changed while printing.',
      speeds: { silent: 'Silent', standard: 'Standard', sport: 'Sport', ludicrous: 'Ludicrous' },
      actual: 'Actual', target: 'Target', temperature: 'Temperature', partFan: 'Part', auxFan: 'Aux', chamberFan: 'Chamber', hotendFan: 'Hotend',
      job: 'Print job', speed: 'Speed', start: 'Start', source: 'Source', state: 'Health', hms: 'HMS errors', none: 'none', yes: 'yes', no: 'no', printError: 'Print error',
      firmware: 'Firmware', update: 'update available', current: 'up to date', runtime: 'Run time', connection: 'Connection', status: 'Status', online: 'online', offlineS: 'offline', wifi: 'Wi-Fi', mode: 'Mode',
      power: 'Power', powerW: 'Power', tomorrow: 'tomorrow', drying: 'Drying', dryOn: 'Drying', dryIdle: 'Idle', dryLeft: 'Time left', amsTemp: 'Current temp', dryTemp: 'Target temp', dryDur: 'Duration', dryFil: 'Filament', close: 'Close', left: 'left', right: 'right', sideL: 'L', sideR: 'R', trackSwitch: 'both nozzles', zone: 'Zone', auxLeft: 'Aux left', auxRight: 'Aux right', powerOn: 'Switch the printer on', locked: 'Pause, resume and stop are locked: the printer firmware only accepts commands from Home Assistant in developer mode.', tools: 'Tools', tool: 'Tool', mounted: 'mounted', docked: 'docked', liveCam: 'Live camera', liveView: 'Live view', camViews: { main: 'Main camera', birdseye: 'BirdsEye' }, min: 'min', h: 'h', noDevice: 'Please pick a Bambu Lab printer in the card editor.', notFound: 'No Bambu Lab entities were found for this device.',
      ed: { device: 'Printer', view: 'View', vPrinter: 'Printer picture', vDetails: 'Controls, filament and values', plug: 'Smart plug (optional)', power: 'Power sensor (optional)', hum: 'Invert humidity index (5 = dry)', cam: 'Cameras (optional)', amsPos: 'AMS position', top: 'Top (above the printer)', bottom: 'Bottom (below the printer)', ftype: 'Show filament type under each spool', lang: 'Language', auto: 'Automatic' },
    },
  };

  const esc = (x) => String(x === undefined || x === null ? '' : x).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  const PW = '<svg class="pw" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M12 3v9M6.6 6.8a8 8 0 1 0 10.8 0"/></svg>';
  const mix = (t, lo, hi) => { if (isNaN(t)) return '#6E8399'; const k = Math.max(0, Math.min(1, (t - lo) / (hi - lo))); const a = [79, 163, 247], b = [229, 72, 77]; return 'rgb(' + a.map((x, i) => Math.round(x + (b[i] - x) * k)).join(',') + ')'; };
  const STATUS_COLOR = { running: '#4FA3F7', prepare: '#F7AB3E', pause: '#F7AB3E', finish: '#4CC38A', failed: '#E5484D', idle: '#8AA0B6', init: '#8AA0B6', slicing: '#B98AF0', offline: '#4A5D70' };
  const HUM = ['#4CC38A', '#9BD35A', '#F7D04A', '#F7AB3E', '#E5484D'];
  const OPEN_FRAME = /^(P1P|A1)/i;

  const CSS = `
  :host{display:block}
  .karte{background:#0F1A26;border:1px solid #1F3247;border-radius:14px;overflow:hidden;color:#FFFFFF;font-family:Roboto,Arial,sans-serif;line-height:1.3}
  .pad{padding:14px 16px}
  .zeile{display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap}
  .titel{font-size:18px;font-weight:700;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
  .chip{display:inline-block;padding:4px 12px;border-radius:12px;font-size:12px;font-weight:700;color:#0F1A26;white-space:nowrap}
  .klein{font-size:12px;color:#9FB3C8}
  .bar{height:8px;border-radius:4px;background:#24384E;overflow:hidden;margin:10px 0 8px}
  .bar>div{height:100%;border-radius:4px}
  .werte{display:grid;grid-template-columns:repeat(auto-fit,minmax(90px,1fr));gap:6px}
  .wert{background:#18293B;border:1px solid #24384E;border-radius:10px;padding:6px 8px;min-width:0}
  .wert b{display:block;font-size:15px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  .wert span{font-size:11px;color:#8AA0B6;font-weight:700}
  svg{display:block;width:100%;height:auto}
  svg text{font-family:Roboto,Arial,sans-serif}
  [data-act]{cursor:pointer}
  .th{animation:th 7s ease-in-out infinite}
  @keyframes th{0%,100%{transform:translateX(-78px)}50%{transform:translateX(78px)}}
  .puls{animation:puls 1.6s ease-in-out infinite}
  @keyframes puls{0%,100%{opacity:1}50%{opacity:.25}}
  .dreh{animation:dreh 1s linear infinite;transform-origin:50% 50%;display:inline-block}
  @keyframes dreh{to{transform:rotate(360deg)}}
  .knoepfe{display:flex;flex-wrap:wrap;gap:8px}
  .knopf{flex:1 1 90px;display:flex;align-items:center;justify-content:center;gap:6px;height:42px;border-radius:12px;border:1px solid #2B4560;background:#18293B;color:#FFFFFF;font:700 13px Roboto,Arial,sans-serif;cursor:pointer;white-space:nowrap;padding:0 10px}
  .knopf.an{background:#2B4560;border-color:#4FA3F7}
  .knopf.rot{border-color:#E5484D;color:#FF9EA1}
  .knopf[disabled]{opacity:.45;cursor:default}
  .knopf ha-icon{--mdc-icon-size:20px}
  .tempo{display:flex;gap:6px;margin-top:8px}
  .tempo .knopf{height:34px;font-size:12px;flex:1 1 60px}
  .gitter{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(300px,100%),1fr));gap:10px}
  .kacheln{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(150px,100%),1fr));gap:10px}
  .kachel{background:#18293B;border:1px solid #24384E;border-radius:12px;overflow:hidden;min-width:0}
  .kachel>.streifen{height:5px}
  .kachel>.inhalt{padding:10px 12px}
  .kt{font-size:12px;font-weight:700;color:#8AA0B6;white-space:nowrap;display:flex;align-items:center;gap:6px}
  .kt ha-icon{--mdc-icon-size:16px}
  .kz{display:flex;justify-content:space-between;gap:8px;font-size:13px;margin-top:5px}
  .kz span:first-child{color:#9FB3C8}
  .kz span:last-child{font-weight:700;white-space:nowrap}
  .slot{display:grid;grid-template-columns:34px 1fr auto;gap:10px;align-items:center;padding:8px 0;border-top:1px solid #24384E}
  .farbe{width:30px;height:30px;border-radius:50%;box-shadow:inset 0 0 0 2px rgba(255,255,255,.25)}
  .farbe.leer{background:transparent!important;box-shadow:none;border:1px dashed #4A5D70}
  .sn{font-size:14px;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  .rest{text-align:right;font-size:13px;font-weight:700;min-width:52px}
  .rest .mb{height:5px;border-radius:3px;background:#24384E;margin-top:4px;overflow:hidden}
  .rest .mb>div{height:100%;border-radius:3px}
  .netz{flex:none;height:36px;border-radius:18px;border:1px solid #4A5D70;background:#18293B;color:#FFFFFF;display:flex;align-items:center;gap:6px;cursor:pointer;padding:0 14px 0 10px;font:700 14px Roboto,Arial,sans-serif;white-space:nowrap}
  .netz.an{background:#1F5B41;border-color:#4CC38A}
  .netz[disabled]{opacity:.45;cursor:default}
  .netz svg,.knopf svg.pw{width:20px;height:20px;flex:none}
  .wz{display:flex;gap:4px;padding:8px 6px 0}
  .wz .w{flex:1 1 0;min-width:0;text-align:center;background:#18293B;border:1px solid #24384E;border-radius:10px;padding:6px 1px;line-height:1.25}
  .wz .w.an{border-color:#FFFFFF;background:#2B4560}
  .wz .w.weg{opacity:.6}
  .wz svg{width:20px;height:22px;margin:0 auto 2px}
  .wz b{display:block;font-size:12px}
  .wz span{display:block;font-size:11px;color:#9FB3C8;white-space:nowrap;overflow:hidden}
  .ueber{font-size:13px;font-weight:700;color:#C9D6E3;margin:14px 0 8px;display:flex;align-items:center;gap:6px}
  .ueber:first-child{margin-top:0}
  `;

  // ---------- entity lookup (language independent: device + translation_key) ----------
  // Keys renamed by ha-bambulab 3.x: old key -> new keys
  const ALIAS = {
    'sensor:cooling_fan_speed': ['sensor:part_fan_speed'],
    'sensor:chamber_fan_speed': ['sensor:exhaust_fan_speed'],
    'fan:cooling_fan': ['fan:part_fan'],
  };
  // rough width of bold text in the drawing
  const textW = (x, size) => [...x].reduce((w, c) => w + (/[A-Z]/.test(c) ? 8.7 : c === ' ' ? 3.3 : 6.8), 0) * size / 12;
  const byId = (a, b) => a.localeCompare(b, undefined, { numeric: true });
  const attrNum = (hass, e, k) => { const s = hass.states[e]; const v = s && s.attributes ? parseFloat(s.attributes[k]) : NaN; return v; };
  // Sort by a numeric attribute; keeps the given order while the attribute is missing (entity unavailable).
  const sortBy = (hass, list, key) => (list.every((e) => !isNaN(attrNum(hass, e, key))) ? list.slice().sort((a, b) => attrNum(hass, a, key) - attrNum(hass, b, key)) : list);

  function resolve(hass, deviceId) {
    const ents = Object.values(hass.entities || {});
    const devs = hass.devices || {};
    const own = (devId) => ents.filter((e) => e.device_id === devId && e.translation_key);
    const map = (devId) => { const m = {}; own(devId).forEach((e) => { m[e.entity_id.split('.')[0] + ':' + e.translation_key] = e.entity_id; }); return m; };
    // Several entities can share one translation key (ha-bambulab 3.x: "tray", "zone_temperature", "zone_humidity")
    const all = (devId, re) => own(devId).filter((e) => e.entity_id.startsWith('sensor.') && re.test(e.translation_key))
      .sort((a, b) => byId(a.translation_key, b.translation_key) || byId(a.entity_id, b.entity_id)).map((e) => e.entity_id);
    const p = map(deviceId);
    const children = Object.values(devs).filter((d) => d.via_device_id === deviceId);
    const nat = (d) => String(d.name_by_user || d.name || '');
    const ams = children.filter((d) => /AMS/i.test(d.model || '') || /_AMS_\d/i.test(d.name || ''))
      .sort((a, b) => byId(nat(a), nat(b)))
      .map((d) => {
        const m = map(d.id);
        return { model: String(d.model || ''), temp: m['sensor:ams_temp'], humIdx: m['sensor:humidity_index'], hum: m['sensor:humidity'],
          zTemp: all(d.id, /^zone_temperature$/), zHum: all(d.id, /^zone_humidity$/), nozzle: m['sensor:connected_nozzle'],
          dry: m['binary_sensor:drying'], dryLeft: m['sensor:remaining_drying_time'], dryTemp: m['sensor:drying_temperature'], dryDur: m['sensor:drying_duration'], dryFil: m['sensor:drying_filament'],
          trays: all(d.id, /^tray(_\d+)?$/) };
      }).filter((a) => a.trays.length);
    ams.forEach((a, i) => {
      a.nr = i + 1;
      const same = ams.filter((x) => x.model === a.model);
      a.label = /^AMS .+/i.test(a.model) ? a.model + (same.length > 1 ? ' ' + (same.indexOf(a) + 1) : '') : 'AMS ' + a.nr;
    });
    // printers with two nozzles have two external spools
    const exts = children.filter((d) => /external/i.test(d.model || '') || /externalspool/i.test(d.name || ''))
      .sort((a, b) => byId(String(a.name || ''), String(b.name || ''))).map((d) => map(d.id)['sensor:external_spool']).filter(Boolean);
    // tool changers (P3C): one entity per tool on the "Hotend Rack" device; the number is in the "tool" attribute or in the entity id
    const lastNr = (e) => { const m = e.match(/(\d+)(?!.*\d)/); return m ? Number(m[1]) : NaN; };
    const tools = [];
    children.forEach((d) => {
      const T = all(d.id, /^hotend_rack_printtool$/); if (!T.length) return;
      const mate = (re) => { const l = all(d.id, re); return (nr) => l.find((e) => lastNr(e) === nr); };
      const temp = mate(/^hotend_rack_printtool_temperature$/), goal = mate(/^hotend_rack_printtool_target_temperature$/), time = mate(/^hotend_rack_printtool_used_time$/);
      T.forEach((e, i) => { const k = lastNr(e), nr = attrNum(hass, e, 'tool'); tools.push({ e, nr: isNaN(nr) ? (isNaN(k) ? i + 1 : k) : nr, temp: temp(k), goal: goal(k), time: time(k) }); });
    });
    tools.sort((a, b) => a.nr - b.nr);
    const dev = devs[deviceId] || {};
    return { p, ams, exts, tools, model: dev.model || '', name: dev.name_by_user || dev.name || '' };
  }

  class BambuPrinterCard extends HTMLElement {
    static getConfigElement() { return document.createElement(TAG + '-editor'); }
    static getStubConfig(hass) {
      const d = Object.values((hass && hass.devices) || {}).find((x) => !x.via_device_id && Object.values(hass.entities || {}).some((e) => e.device_id === x.id && e.platform === DOMAIN));
      return { device: d ? d.id : '', view: 'printer' };
    }
    setConfig(c) {
      if (!c) throw new Error('Invalid configuration');
      this._c = Object.assign({ view: 'printer', humidity_inverted: false, language: 'auto', ams_position: 'top', show_filament_type: false }, c);
      if (this._c.teil) this._c.view = this._c.teil === 'details' ? 'details' : 'printer';
      this._key = ''; this._r = null; this._rKey = '';
      if (!this.shadowRoot) { this.attachShadow({ mode: 'open' }); this.shadowRoot.addEventListener('click', (ev) => this._click(ev)); }
      if (this._h) this._render();
    }
    disconnectedCallback() { if (this._popEl) { this._popEl.remove(); this._popEl = null; } }
    getCardSize() { return this._c && this._c.view === 'details' ? 9 : 11; }
    getGridOptions() { return { columns: 'full', rows: 'auto' }; }
    set hass(h) {
      this._h = h;
      const rk = (this._c && this._c.device) + '|' + Object.keys(h.entities || {}).length + '|' + Object.keys(h.devices || {}).length;
      if (rk !== this._rKey) { this._rKey = rk; this._r = this._c && this._c.device ? resolve(h, this._c.device) : null; this._key = ''; }
      const k = this._ids().map((e) => { const s = h.states[e]; return s ? s.state + '@' + s.last_updated : '-'; }).join('|') + '|' + (h.locale && h.locale.language + '|' + h.locale.time_format);
      if (k === this._key) return;
      this._key = k;
      this._render();
    }
    get _t() {
      let lang = this._c.language && this._c.language !== 'auto' ? this._c.language : ((this._h && ((this._h.locale && this._h.locale.language) || this._h.language)) || 'en');
      return L[String(lang).slice(0, 2)] || L.en;
    }
    _ids() {
      const r = this._r; if (!r) return [];
      const l = Object.values(r.p);
      r.ams.forEach((a) => { [a.temp, a.humIdx, a.hum, a.nozzle, a.dry, a.dryLeft, a.dryTemp, a.dryDur, a.dryFil].forEach((x) => x && l.push(x)); l.push(...a.zTemp, ...a.zHum, ...a.trays); });
      r.tools.forEach((w) => [w.e, w.temp, w.goal, w.time].forEach((x) => x && l.push(x)));
      l.push(...r.exts, ...this._cams());
      if (this._c.plug) l.push(this._c.plug);
      if (this._c.power) l.push(this._c.power);
      return l;
    }
    _cams() { const c = this._c.camera; return (Array.isArray(c) ? c : [c]).filter((x) => typeof x === 'string' && x); }
    _e(k) { const p = this._r && this._r.p; if (!p) return undefined; return p[k] || (ALIAS[k] || []).map((x) => p[x]).find(Boolean); }
    _slot(e, i) { const v = attrNum(this._h, e, 'slot'), m = String((this._h.entities[e] || {}).translation_key || '').match(/_(\d+)$/); return !isNaN(v) ? v : m ? Number(m[1]) : i + 1; }
    _tools() {
      return this._r.tools.map((w) => {
        const st = this._st(w.e), at = (this._S(w.e) || {}).attributes || {}, c = String(at.color || '');
        const col = /^#[0-9a-f]{6}/i.test(c) && c.slice(7) !== '00' ? c.slice(0, 7) : '';
        const dia = parseFloat(at.nozzle_diameter);
        return Object.assign({}, w, { st, on: st === 'mounted', there: st === 'mounted' || st === 'docked', col, dia: dia > 0 ? String(dia) : '', fil: String(at.filament_name || at.filament_type || '').replace(/^Bambu /, ''), t: this._n(w.temp), z: this._n(w.goal), h: this._n(w.time) });
      });
    }
    // two nozzles (H2D and similar): values per side and the active one
    _nozzles() {
      const E = (k) => this._e(k);
      if (!E('sensor:left_nozzle_temp') || !E('sensor:right_nozzle_temp')) return null;
      const side = (k) => ({ k, e: E(`sensor:${k}_nozzle_temp`), t: this._n(E(`sensor:${k}_nozzle_temp`)), z: this._n(E(`sensor:${k}_target_nozzle_temp`)), dia: E(`sensor:${k}_nozzle_diameter`), type: E(`sensor:${k}_nozzle_type`) });
      const l = side('left'), r = side('right');
      let act = this._st(E('sensor:active_nozzle'));
      if (act !== 'left' && act !== 'right') { const z = this._n(E('sensor:target_nozzle_temp')); act = z > 0 && l.z !== r.z ? (l.z === z ? 'left' : r.z === z ? 'right' : '') : ''; }
      l.act = act === 'left'; r.act = act === 'right';
      return [l, r];
    }
    _zones(a) {
      const T = sortBy(this._h, a.zTemp, 'zone'), H = sortBy(this._h, a.zHum, 'zone');
      return Array.from({ length: Math.max(T.length, H.length) }, (_, i) => ({ nr: i + 1, temp: T[i], hum: H[i] }));
    }
    _S(e) { return e ? this._h.states[e] : undefined; }
    _st(e) { const s = this._S(e); return s ? String(s.state) : 'unavailable'; }
    _n(e) { const s = this._S(e); return s ? parseFloat(s.state) : NaN; }
    _tr(e) { const s = this._S(e); if (!s) return '--'; try { if (this._h.formatEntityState) return this._h.formatEntityState(s); } catch (x) { /* fallback */ } return String(s.state).replace(/_/g, ' '); }
    _fx(x, d) { return (isNaN(x) || x === null) ? '--' : Number(x).toLocaleString(this._t === L.de ? 'de-DE' : 'en-US', { minimumFractionDigits: d || 0, maximumFractionDigits: d || 0 }); }
    _int(x) { return isNaN(x) ? '--' : String(Math.round(x)); }
    _dur(e) {
      let m = this._n(e); if (isNaN(m)) return '--';
      const u = ((this._S(e) || {}).attributes || {}).unit_of_measurement;
      if (u === 'h') m *= 60; else if (u === 's') m /= 60;
      m = Math.max(0, Math.round(m));
      return m >= 60 ? Math.floor(m / 60) + ' h ' + String(m % 60).padStart(2, '0') + ' min' : m + ' min';
    }
    _clock(e) {
      const v = this._st(e); let d;
      const m = v.match(/^(\d{4})-(\d{2})-(\d{2})[ T](\d{2}):(\d{2})(:\d{2})?(\.\d+)?(Z|[+-]\d{2}:?\d{2})?$/);
      if (!m) return '--';
      d = m[8] ? new Date(v.replace(' ', 'T')) : new Date(+m[1], +m[2] - 1, +m[3], +m[4], +m[5]);
      if (isNaN(d)) return '--';
      const t0 = new Date(); t0.setHours(0, 0, 0, 0);
      const d0 = new Date(d); d0.setHours(0, 0, 0, 0);
      const days = Math.round((d0 - t0) / 86400000);
      // follow the time format in the HA user profile (language / system / 12 h / 24 h)
      const loc = (this._h && this._h.locale) || {}, tf = String(loc.time_format || 'language');
      const lang = tf === 'system' ? undefined : (loc.language || 'en');
      const o = { hour: 'numeric', minute: '2-digit' };
      if (tf === '12') o.hour12 = true; else if (tf === '24' || !new Intl.DateTimeFormat(lang, o).resolvedOptions().hour12) { o.hourCycle = 'h23'; o.hour = '2-digit'; }
      const hm = d.toLocaleTimeString(lang, o);
      return days === 0 ? hm : days === 1 ? this._t.tomorrow + ' ' + hm : d.toLocaleDateString(lang, { month: 'short', day: 'numeric' }) + ' ' + hm;
    }
    _tray(e) {
      const s = this._S(e); const at = s ? s.attributes : {};
      let c = String(at.color || '');
      const alpha = c.length === 9 ? parseInt(c.slice(7), 16) : 255;
      const unknown = !s || ['unknown', 'unavailable', ''].includes(String(s.state)) || (!at.type && alpha === 0);
      const empty = !!at.empty || unknown;
      c = c.length >= 7 ? c.slice(0, 7) : '#888888';
      const rem = Number(at.remain);
      const remOk = !isNaN(rem) && rem >= 0 && !!at.tag_uid;
      return { e, c, empty, unknown, type: at.type || '', name: String(at.name || (s ? s.state : '')).replace(/^Bambu /, ''), rem: remOk ? Math.max(0, Math.min(100, rem)) : NaN, act: !!at.active, tmin: at.nozzle_temp_min, tmax: at.nozzle_temp_max };
    }
    _humColor(idx) { if (isNaN(idx) || idx < 1) return '#6E8399'; let i = Math.min(5, Math.max(1, Math.round(idx))) - 1; if (this._c.humidity_inverted) i = 4 - i; return HUM[i]; }
    _humPct(e) { const v = this._n(e); return { txt: isNaN(v) ? '--' : this._int(v) + '%', col: isNaN(v) ? '#6E8399' : v >= 50 ? '#E5484D' : v >= 40 ? '#F7AB3E' : v >= 30 ? '#F7D04A' : '#4CC38A', e }; }
    _amsHum(a) {
      if (a.hum && !isNaN(this._n(a.hum))) return this._humPct(a.hum);
      const i = this._n(a.humIdx); return { txt: isNaN(i) ? '--' : this._int(i), col: this._humColor(i), e: a.humIdx };
    }
    _status() {
      const e = this._e('sensor:print_status');
      const ds = this._st(e);
      const on = this._e('binary_sensor:online');
      const online = (on ? this._st(on) !== 'off' : true) && !['offline', 'unavailable'].includes(ds);
      const active = ['running', 'prepare', 'pause'].includes(ds);
      let prog = this._n(this._e('sensor:print_progress'));
      prog = (active || ds === 'finish') && !isNaN(prog) ? Math.max(0, Math.min(100, prog)) : 0;
      return { ds, online, active, prog, col: online ? (STATUS_COLOR[ds] || '#8AA0B6') : '#4A5D70', txt: online ? this._tr(e) : this._t.offline };
    }
    // ---------- actions ----------
    _click(ev) {
      const el = ev.composedPath().find((x) => x && x.dataset && x.dataset.act);
      if (!el || el.disabled) return;
      ev.stopPropagation();
      const d = el.dataset;
      if (d.act === 'info') { this.dispatchEvent(new CustomEvent('hass-more-info', { bubbles: true, composed: true, detail: { entityId: d.e } })); return; }
      if (d.act === 'dry') { this._dryPop(Number(d.nr)); return; }
      if (d.act === 'svc') {
        const data = Object.assign({ entity_id: d.e }, d.data ? JSON.parse(d.data) : {});
        const go = () => this._h.callService(d.dom, d.svc, data);
        if (d.ask) this._ask(d.ask, d.yes).then((ok) => { if (ok) go(); }); else go();
      }
    }
    _ask(msg, yes) {
      const t = this._t;
      return new Promise((res) => {
        const o = document.createElement('div');
        o.style.cssText = 'position:fixed;inset:0;z-index:99999;background:rgba(0,0,0,0.6);display:flex;align-items:center;justify-content:center;font-family:Roboto,Arial,sans-serif';
        const bs = 'height:42px;padding:0 20px;border-radius:10px;font:700 15px Roboto,Arial,sans-serif;cursor:pointer;';
        o.innerHTML = `<div style="background:#18293B;border:1px solid #2B4560;border-radius:14px;padding:18px;width:calc(100% - 48px);max-width:340px;color:#FFFFFF;box-shadow:0 10px 30px rgba(0,0,0,0.5)"><div style="font-size:17px;font-weight:700;margin-bottom:8px">${esc(t.confirm)}</div><div style="font-size:15px;color:#C9D6E3;line-height:1.4">${esc(msg)}</div><div style="display:flex;gap:10px;justify-content:flex-end;margin-top:18px"><button data-a="0" style="${bs}background:#0F1A26;color:#FFFFFF;border:1px solid #2B4560">${esc(t.cancel)}</button><button data-a="1" style="${bs}background:#387DC5;color:#FFFFFF;border:none">${esc(yes || 'OK')}</button></div></div>`;
        const fin = (ok) => { o.remove(); res(ok); };
        o.addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) fin(b.dataset.a === '1'); else if (e.target === o) fin(false); });
        document.body.appendChild(o);
      });
    }
    _dryPop(nr) {
      if (this._popEl) this._popEl.remove();
      const o = document.createElement('div');
      o.style.cssText = 'position:fixed;inset:0;z-index:99999;background:rgba(0,0,0,0.6);display:flex;align-items:center;justify-content:center;font-family:Roboto,Arial,sans-serif';
      o.addEventListener('click', (e) => { if (e.target === o || (e.target.closest && e.target.closest('button'))) { o.remove(); this._popEl = null; } });
      this._popEl = o; this._popNr = nr; this._fillPop();
      document.body.appendChild(o);
    }
    _fillPop() {
      const o = this._popEl; if (!o || !this._r) return;
      const a = this._r.ams.find((x) => x.nr === this._popNr); if (!a) return;
      const t = this._t, on = this._st(a.dry) === 'on';
      const val = (e, u) => { const v = this._st(e); return ['unknown', 'unavailable', ''].includes(v) ? '–' : esc(v) + (u || ''); };
      const zones = this._zones(a);
      const rows = [[t.status, on ? t.dryOn : t.dryIdle, on ? '#FF7A3D' : ''], a.dryLeft && [t.dryLeft, on ? this._dur(a.dryLeft) : '–'],
        a.temp && [t.amsTemp, this._fx(this._n(a.temp), 1) + ' °C'],
        ...zones.filter((z) => z.temp).map((z) => [t.amsTemp + (zones.length > 1 ? ` (${t.zone} ${z.nr})` : ''), this._fx(this._n(z.temp), 1) + ' °C']),
        a.dryTemp && [t.dryTemp, val(a.dryTemp, ' °C')], a.dryDur && [t.dryDur, on ? this._dur(a.dryDur) : '–'], a.dryFil && [t.dryFil, val(a.dryFil)]].filter(Boolean);
      o.innerHTML = `<div style="background:#18293B;border:1px solid #2B4560;border-radius:14px;padding:18px;width:calc(100% - 48px);max-width:320px;color:#FFFFFF;box-shadow:0 10px 30px rgba(0,0,0,0.5)">`
        + `<div style="font-size:17px;font-weight:700;margin-bottom:10px">${esc(a.label)} · ${esc(t.drying)}</div>`
        + rows.map((r) => `<div style="display:flex;justify-content:space-between;gap:12px;font-size:15px;padding:5px 0;border-bottom:1px solid #22384F"><span style="color:#9FB3C8">${esc(r[0])}</span><b${r[2] ? ` style="color:${r[2]}"` : ''}>${r[1]}</b></div>`).join('')
        + `<div style="display:flex;justify-content:flex-end;margin-top:16px"><button style="height:40px;padding:0 20px;border-radius:10px;font:700 15px Roboto,Arial,sans-serif;cursor:pointer;background:#387DC5;color:#FFFFFF;border:none">${esc(t.close)}</button></div></div>`;
    }
    // ---------- render ----------
    _render() {
      if (!this._h || !this._c || !this.shadowRoot) return;
      if (this._r) this._r.ams.forEach((a) => { a.trays = sortBy(this._h, a.trays, 'slot'); });
      if (this._popEl) this._fillPop();
      let html;
      try {
        if (!this._c.device) html = `<div class="pad klein">${esc(this._t.noDevice)}</div>`;
        else if (!this._r || !this._e('sensor:print_status')) html = `<div class="pad klein">${esc(this._t.notFound)}</div>`;
        else html = this._c.view === 'details' ? this._details() : this._printer();
      } catch (x) { html = `<div class="pad">Bambu Printer Card: ${esc(x.message)}</div>`; }
      this.shadowRoot.innerHTML = `<style>${CSS}</style><div class="karte">${html}</div>`;
    }
    _pill(x, y, label, value, col, anchor, e) {
      const txt = label + ' ' + value; const w = Math.round(txt.length * 5.9 + 18); const x0 = anchor === 'end' ? x - w : x;
      return `<g${e ? ` data-act="info" data-e="${esc(e)}"` : ''}><rect x="${x0}" y="${y}" width="${w}" height="20" rx="10" fill="#0F1A26" fill-opacity="0.82" stroke="${col}" stroke-width="1.2"/><circle cx="${x0 + 10}" cy="${y + 10}" r="3.5" fill="${col}"/><text x="${x0 + 18}" y="${y + 14}" font-size="10.5" fill="#9FB3C8">${esc(label)} <tspan fill="#FFFFFF" font-weight="700">${esc(value)}</tspan></text></g>`;
    }
    _fire(x, y, a) {
      const on = this._st(a.dry) === 'on', c = on ? '#FF5A1F' : '#6E8399';
      return `<g data-act="dry" data-nr="${a.nr}"><rect x="${x - 10}" y="${y - 10}" width="20" height="20" fill="transparent"/><g transform="translate(${x},${y})">`
        + `<path d="M0,-7.5 C1,-4 5.5,-2 5.5,2.5 A5.5,5.5 0 0 1 -5.5,2.5 C-5.5,-0.5 -3.5,-2 -2.5,-4 C-2,-2 -1,-1 0,-0.5 C0.5,-3 -0.5,-5.5 0,-7.5Z" fill="${c}"/>`
        + (on ? `<path d="M0,0.5 C1.5,2 2.5,3 2.5,4.2 A2.5,2.5 0 0 1 -2.5,4.2 C-2.5,3 -1.5,2 0,0.5Z" fill="#FFD34D"/>` : '') + `</g></g>`;
    }
    _drop(x, y, hu) {
      return hu.e ? `<g data-act="info" data-e="${esc(hu.e)}"><path d="M0,-7 C3,-3 5.5,-0.5 5.5,2.5 A5.5,5.5 0 0 1 -5.5,2.5 C-5.5,-0.5 -3,-3 0,-7Z" transform="translate(${x},${y - 4})" fill="${hu.col}"/><text x="${x + 9}" y="${y}" font-size="12" font-weight="700" fill="${hu.col}">${esc(hu.txt)}</text></g>` : '';
    }
    _spool(cx, cy, tr, gap) {
      let s = `<g data-act="info" data-e="${esc(tr.e)}"><rect x="${cx - gap / 2 + 2}" y="${cy - 30}" width="${gap - 4}" height="68" fill="transparent"/>`;
      if (tr.empty) {
        s += `<circle cx="${cx}" cy="${cy}" r="16" fill="none" stroke="#4A5D70" stroke-width="1.5" stroke-dasharray="3 3"/><text x="${cx}" y="${cy + 4}" font-size="10" fill="#6E8399" text-anchor="middle">${tr.unknown && !tr.type ? '?' : esc(this._t.empty)}</text>`;
      } else {
        const C = 2 * Math.PI * 18.5, dash = isNaN(tr.rem) ? C : C * tr.rem / 100;
        const rc = isNaN(tr.rem) ? '#6E8399' : tr.rem <= 15 ? '#E5484D' : tr.rem <= 30 ? '#F7AB3E' : '#4CC38A';
        s += `<circle cx="${cx}" cy="${cy}" r="18.5" fill="none" stroke="#24303C" stroke-width="3"/>`
          + `<circle cx="${cx}" cy="${cy}" r="18.5" fill="none" stroke="${rc}" stroke-width="3" stroke-linecap="round" stroke-dasharray="${dash.toFixed(1)} ${C.toFixed(1)}" transform="rotate(-90 ${cx} ${cy})"${isNaN(tr.rem) ? ' stroke-opacity="0.35"' : ''}/>`
          + `<circle cx="${cx}" cy="${cy}" r="15" fill="${tr.c}"/><circle cx="${cx}" cy="${cy}" r="15" fill="url(#spuleG)"/>`
          + `<circle cx="${cx}" cy="${cy}" r="15" fill="none" stroke="#FFFFFF" stroke-opacity="0.28" stroke-width="1"/><circle cx="${cx}" cy="${cy}" r="5" fill="#1B2026" stroke="#5A6672" stroke-width="1.5"/>`;
        if (tr.act) s += `<circle class="puls" cx="${cx}" cy="${cy}" r="21.5" fill="none" stroke="#FFFFFF" stroke-width="1.8"/>`;
      }
      return s;
    }
    _printer() {
      const t = this._t, E = (k) => this._e(k);
      const S = this._status();
      const job = this._st(E('sensor:subtask_name'));
      const model = this._r.model || 'Bambu Lab';
      const title = (S.active || S.ds === 'finish') && !['unknown', 'unavailable', ''].includes(job) ? job : 'Bambu Lab ' + model;
      const stage = this._st(E('sensor:stage'));
      const showStage = S.active && !['idle', 'printing', 'unknown', 'unavailable', 'offline'].includes(stage);
      const lay = this._n(E('sensor:current_layer')), layT = this._n(E('sensor:total_layers'));
      const tD = this._n(E('sensor:nozzle_temp')), zD = this._n(E('sensor:target_nozzle_temp'));
      const tB = this._n(E('sensor:bed_temp')), zB = this._n(E('sensor:target_bed_temp'));
      const tK = this._n(E('sensor:chamber_temp'));
      const fan = this._n(E('sensor:cooling_fan_speed'));
      const door = this._st(E('binary_sensor:door_open')) === 'on';
      const light = this._st(E('light:chamber_light')) === 'on';
      const err = this._st(E('binary_sensor:hms_errors')) === 'on' || this._st(E('binary_sensor:print_error')) === 'on';
      const enclosed = !OPEN_FRAME.test(model);
      const ph = ((Date.now() % 7000) / 1000).toFixed(2);
      // header
      let head = `<div class="pad"><div class="zeile"><div class="titel">${esc(title)}</div><div style="display:flex;align-items:center;gap:8px"><span class="chip" style="background:${S.col}">${esc(S.txt)}</span>${this._plugBtn(S, false)}</div></div>${this._plugBtn(S, true)}`;
      if (showStage) head += `<div class="klein" style="margin-top:4px">${esc(this._tr(E('sensor:stage')))}</div>`;
      if (err) head += `<div style="margin-top:6px;color:#FF9EA1;font-size:13px;font-weight:700" data-act="info" data-e="${esc(E('binary_sensor:hms_errors') || E('binary_sensor:print_error'))}">${esc(t.error)}</div>`;
      if (S.active || S.ds === 'finish') {
        head += `<div class="bar"><div style="width:${S.prog}%;background:${S.col}"></div></div><div class="werte">`
          + `<div class="wert" data-act="info" data-e="${esc(E('sensor:print_progress'))}"><span>${t.progress}</span><b>${this._int(S.prog)} %</b></div>`
          + `<div class="wert" data-act="info" data-e="${esc(E('sensor:remaining_time'))}"><span>${t.remaining}</span><b>${S.ds === 'finish' ? '–' : this._dur(E('sensor:remaining_time'))}</b></div>`
          + `<div class="wert" data-act="info" data-e="${esc(E('sensor:end_time'))}"><span>${t.done}</span><b>${S.ds === 'finish' ? '✓' : this._clock(E('sensor:end_time'))}</b></div>`
          + `<div class="wert" data-act="info" data-e="${esc(E('sensor:current_layer'))}"><span>${t.layer}</span><b>${this._int(lay)} / ${this._int(layT)}</b></div></div>`;
      }
      head += '</div>';
      // AMS rows: two per row, units with more than 4 slots (AMS 3P / AMS 3H) get a row of their own
      const ams = this._r.ams, noz = this._nozzles();
      const boxes = []; let rows = 0, open = null;
      ams.forEach((a) => {
        const wide = a.trays.length > 4;
        if (!wide && open) { open.pair = true; boxes.push({ a, row: open.row, pair: true, right: true }); open = null; return; }
        const bx = { a, row: rows++, wide }; boxes.push(bx); open = wide ? null : bx;
      });
      const ft = !!this._c.show_filament_type, ex = ft ? 12 : 0, step = 124 + ex; // boxes 12 px taller for the filament type
      const top = rows * step;
      const below = this._c.ams_position === 'bottom' && rows > 0;
      const Y = below ? -144 : top + 26 - 150; // shift: the printer is drawn starting at y = 150
      const pBot = 480 + Y, base = below ? pBot + 30 : 6;
      let amsSvg = '', pipes = '', activeAms = 0, partColor = '';
      boxes.forEach(({ a, row, wide, pair, right }) => {
        const w = wide ? 380 : pair ? 184 : 220, x0 = wide ? 10 : pair ? (right ? 206 : 10) : 90, y0 = base + row * step;
        const yt = y0 + 104 + ex, fs = pair && a.label.length > 7 ? 10.5 : 12, nameW = textW(a.label, fs), zones = this._zones(a), n = a.trays.length;
        let g = `<rect x="${x0}" y="${y0}" width="${w}" height="${118 + ex}" rx="12" fill="url(#amsG)" stroke="#3A434D"/>`
          + `<rect x="${x0 + 8}" y="${y0 + 9}" width="${w - 16}" height="${72 + ex}" rx="9" fill="#0B1016" stroke="#2B3540"/>`
          + `<rect x="${x0 + 8}" y="${y0 + 9}" width="${w - 16}" height="18" rx="9" fill="#FFFFFF" fill-opacity="0.04"/>`
          + `<text x="${x0 + 12}" y="${yt}" font-size="${fs}" font-weight="700" fill="#C9D6E3">${esc(a.label)}</text>`;
        let xh = x0 + 12 + nameW + 10;
        if (a.dry) { g += this._fire(xh, yt - 5, a); xh += 14; }
        if (zones.length) {
          // humidity and temperature per zone, right aligned
          zones.forEach((z, i) => {
            const zx = x0 + w - 12 - (zones.length - 1 - i) * 118;
            if (zones.length > 1) g += `<text x="${zx - 98}" y="${yt}" font-size="10" fill="#8AA0B6" text-anchor="middle">Z${z.nr}</text>`;
            if (z.hum) g += this._drop(zx - 82, yt, this._humPct(z.hum));
            if (z.temp) g += `<text x="${zx}" y="${yt}" font-size="12" font-weight="700" fill="#FFFFFF" text-anchor="end" data-act="info" data-e="${esc(z.temp)}">${this._fx(this._n(z.temp), 0)} °C</text>`;
          });
        } else {
          const tight = pair && xh > x0 + w / 2 - 6;
          g += this._drop(Math.max(x0 + w / 2 - 6, xh), yt, this._amsHum(a))
            + (a.temp ? `<text x="${x0 + w - 12}" y="${yt}" font-size="12" font-weight="700" fill="#FFFFFF" text-anchor="end" data-act="info" data-e="${esc(a.temp)}">${this._fx(this._n(a.temp), tight ? 0 : 1)} °C</text>` : '');
        }
        const gap = (w - 16) / Math.max(4, n), k = gap < 42 ? gap / 44 : 1;
        const off = (w - 16 - gap * n) / 2;
        a.trays.forEach((e, i) => {
          const tr = this._tray(e);
          const cx = Math.round(x0 + 8 + off + gap / 2 + gap * i), cy = y0 + 41;
          if (tr.act) { activeAms = a.nr; partColor = tr.c; }
          g += (k < 1 ? `<g transform="translate(${cx} ${cy}) scale(${k.toFixed(3)}) translate(${-cx} ${-cy})">` : '<g>') + this._spool(cx, cy, tr, gap / k) + `</g></g>`
            + `<g data-act="info" data-e="${esc(e)}"><text x="${cx}" y="${y0 + 75}" font-size="${k < 1 ? 8.5 : 9.5}" fill="${tr.act ? '#FFFFFF' : '#8AA0B6'}" text-anchor="middle" font-weight="${tr.act ? 700 : 400}">${this._slot(e, i)} · ${tr.empty ? '–' : isNaN(tr.rem) ? '?' : this._int(tr.rem) + '%'}</text>`
            + (ft && tr.type && !tr.empty ? `<text x="${cx}" y="${y0 + 87}" font-size="8.5" fill="#8AA0B6" text-anchor="middle">${esc(String(tr.type).slice(0, gap < 42 ? 7 : 9))}</text>` : '') + `</g>`;
        });
        // two nozzles: which nozzle this AMS feeds
        const side = noz && a.nozzle ? this._st(a.nozzle) : '';
        const badge = { left: t.sideL, right: t.sideR, track_switch: t.sideL + '/' + t.sideR }[side];
        if (badge) {
          const bw = badge.length > 1 ? 24 : 16;
          g += `<g data-act="info" data-e="${esc(a.nozzle)}"><rect x="${x0 + w - bw - 3}" y="${y0 + 2}" width="${bw}" height="15" rx="7.5" fill="#387DC5" stroke="#0F1A26"/><text x="${x0 + w - bw / 2 - 3}" y="${y0 + 13}" font-size="10" font-weight="700" fill="#FFFFFF" text-anchor="middle">${esc(badge)}</text></g>`;
        }
        amsSvg += g;
        const xm = x0 + w / 2, ya = y0 + 118 + ex, act = a.nr === activeAms && S.active, xe = side === 'left' ? 189 : side === 'right' ? 211 : 200;
        const pd = below ? `M${xm} ${y0} C${xm} ${base - 18} ${xe} ${base - 10} ${xe} ${pBot - 2}` : `M${xm} ${ya} C${xm} ${top + 18} ${xe} ${top + 10} ${xe} ${top + 28}`;
        pipes += `<path d="${pd}" fill="none" stroke="ACTIVE_${a.nr}_" stroke-opacity="${act ? 1 : 0.28}" stroke-width="${act ? 3 : 2}"/>`;
      });
      const at = this._tray(E('sensor:active_tray'));
      const exts = this._r.exts.map((e) => this._tray(e));
      const ext = exts.find((x) => x.act);
      if (!partColor && !at.empty) partColor = at.c;
      if (!partColor && ext) partColor = ext.c;
      if (!partColor) partColor = '#9AA6B2';
      pipes = pipes.replace(/ACTIVE_(\d+)_/g, (m, n) => (Number(n) === activeAms && S.active ? partColor : '#C9D6E3'));
      // printer body (drawn at y = Y + ...)
      const yB = Math.round(268 + S.prog * 1.6);
      const dC = mix(tD, 40, 240), bC = mix(tB, 25, 100), kC = mix(tK, 15, 60);
      const printing = S.ds === 'running';
      const part = (S.active || S.ds === 'finish') && S.prog > 0
        ? `<rect x="172" y="268" width="56" height="${yB - 268}" rx="2" fill="${partColor}"/><rect x="172" y="268" width="56" height="${yB - 268}" rx="2" fill="url(#schichtM)"/><rect x="172" y="268" width="56" height="${yB - 268}" rx="2" fill="url(#teilG)"/>`
        : '';
      const nozzleTarget = E('number:target_nozzle_temperature') || E('sensor:target_nozzle_temp');
      const bedTarget = E('number:target_bed_temperature') || E('sensor:target_bed_temp');
      let pr = `<rect x="34" y="150" width="332" height="330" rx="14" fill="url(#rahmenG)" stroke="#3A434D"/>`
        + `<rect x="42" y="154" width="316" height="6" rx="3" fill="#FFFFFF" fill-opacity="0.06"/>`
        + `<g data-act="info" data-e="${esc(E('sensor:print_progress'))}"><rect x="46" y="164" width="120" height="40" rx="5" fill="#070A0E" stroke="#4A5D70"/>`
        + (S.online
          ? `<text x="56" y="191" font-size="${S.active || S.ds === 'finish' ? 18 : 13}" font-weight="700" fill="${S.col}">${S.active || S.ds === 'finish' ? this._int(S.prog) + ' %' : esc(S.txt).slice(0, 14)}</text>`
            + (S.active ? `<text x="158" y="181" font-size="9" fill="#9FB3C8" text-anchor="end">${this._int(lay)}/${this._int(layT)}</text><text x="158" y="196" font-size="9" fill="#9FB3C8" text-anchor="end">${esc(this._dur(E('sensor:remaining_time')))}</text>` : '')
          : `<text x="56" y="190" font-size="13" fill="#4A5D70">${esc(t.off)}</text>`)
        + `</g>`
        + `<text x="352" y="183" font-size="13" font-weight="700" fill="#C9D6E3" text-anchor="end" letter-spacing="1">${esc(model)}</text>`
        + this._cams().map((cam, i) => {
          const x = 352 - model.length * 9.5 - 8 - i * 28; if (x < 242) return ''; // no room left: still in the details view
          const c = ['unavailable', 'unknown'].includes(this._st(cam)) ? '#4A5D70' : '#C9D6E3';
          return `<g data-act="info" data-e="${esc(cam)}"><rect x="${x - 24}" y="168" width="28" height="22" fill="transparent"/><rect x="${x - 20}" y="174" width="13" height="11" rx="2" fill="${c}"/><circle cx="${x - 13.5}" cy="179.5" r="2.6" fill="#16191D"/><path d="M${x - 6} 177.5 L${x} 174.5 L${x} 184.5 L${x - 6} 181.5 Z" fill="${c}"/></g>`;
        }).join('')
        + `<clipPath id="innen"><rect x="48" y="212" width="304" height="252" rx="8"/></clipPath>`
        + `<rect x="48" y="212" width="304" height="252" rx="8" fill="#0A0F14"/>`
        + `<g clip-path="url(#innen)">`
        + (light ? `<rect x="48" y="212" width="304" height="252" fill="url(#lichtG)"/>` : '')
        + `<rect x="66" y="232" width="6" height="236" fill="#2A3036"/><rect x="328" y="232" width="6" height="236" fill="#2A3036"/>`
        + part
        + `<rect x="74" y="${yB}" width="252" height="10" rx="2" fill="#39414A"/><rect x="80" y="${yB - 3}" width="240" height="4" rx="1" fill="#9AA3AB"/><rect x="66" y="${yB + 2}" width="14" height="6" fill="#4A535C"/><rect x="320" y="${yB + 2}" width="14" height="6" fill="#4A535C"/>`
        + `<rect x="54" y="230" width="292" height="8" rx="3" fill="#262B31" stroke="#3E464F"/>`
        + `<g ${printing ? `class="th" style="animation-delay:-${ph}s"` : ''}><rect x="179" y="220" width="42" height="38" rx="6" fill="#DDE3E8" stroke="#9AA6B2"/><rect x="184" y="227" width="32" height="5" rx="2" fill="#2A3036"/><circle cx="210" cy="246" r="5" fill="none" stroke="#7D8893" stroke-width="1.5"/>`
        + (noz ? noz : [{ t: tD, act: false }]).map((z, i) => {
          const x = noz ? 189 + i * 22 : 200, c = mix(z.t, 40, 240);
          return `<path d="M${x - 7} 258 L${x + 7} 258 L${x + 3} 266 L${x - 3} 266 Z" fill="${c}"${z.act ? ' stroke="#FFFFFF" stroke-width="1.2"' : ''}/>` + (z.t > 150 ? `<circle cx="${x}" cy="267" r="5" fill="${c}" opacity="0.55"/>` : '');
        }).join('') + `</g>`
        + `</g>`
        + (enclosed ? `<rect x="48" y="212" width="304" height="252" rx="8" fill="url(#glasG)" stroke="${door ? '#F7AB3E' : '#4A5D70'}" stroke-width="${door ? 2 : 1.2}"/><rect x="194" y="300" width="12" height="70" rx="3" fill="#FFFFFF" fill-opacity="0.05"/>` : `<rect x="48" y="212" width="304" height="252" rx="8" fill="none" stroke="#2B3540"/>`)
        + (noz
          ? noz.map((z, i) => `<g${z.act || !noz.some((q) => q.act) ? '' : ' opacity="0.65"'}>` + this._pill(56, 244 + i * 24, t.nozzle + ' ' + (i ? t.sideR : t.sideL), this._int(z.t) + (isNaN(z.z) || z.z <= 0 ? ' °C' : ' / ' + this._int(z.z) + ' °C') + (z.act ? ' ●' : ''), mix(z.t, 40, 240), 'start', z.e) + `</g>`).join('')
          : this._pill(56, 244, t.nozzle, this._int(tD) + (isNaN(zD) || zD <= 0 ? ' °C' : ' / ' + this._int(zD) + ' °C'), dC, 'start', nozzleTarget))
        + (E('sensor:chamber_temp') ? this._pill(344, 244, t.chamber, this._int(tK) + ' °C', kC, 'end', E('sensor:chamber_temp')) : '')
        + (fan > 0 ? this._pill(344, 270, t.fan, this._int(fan) + ' %', '#4FA3F7', 'end', E('fan:cooling_fan') || E('sensor:cooling_fan_speed')) : '')
        + this._pill(56, Math.min(Math.max(yB + 14, noz ? 294 : 0), 438), t.bed, this._int(tB) + (isNaN(zB) || zB <= 0 ? ' °C' : ' / ' + this._int(zB) + ' °C'), bC, 'start', bedTarget)
        + (door ? this._pill(344, 438, t.door, t.open, '#F7AB3E', 'end', E('binary_sensor:door_open')) : '')
        + (E('light:chamber_light') ? `<g data-act="svc" data-dom="light" data-svc="toggle" data-e="${esc(E('light:chamber_light'))}"><circle cx="200" cy="186" r="13" fill="${light ? '#F7D04A' : '#18293B'}" stroke="${light ? '#F7D04A' : '#4A5D70'}"/><path d="M200 178 a5 5 0 0 1 3 9 v2 h-6 v-2 a5 5 0 0 1 3 -9z M197.5 191 h5 v2 h-5z" fill="${light ? '#0F1A26' : '#8AA0B6'}"/></g>` : '')
        + `<rect x="150" y="469" width="100" height="4" rx="2" fill="${S.col}"${printing ? ' class="puls"' : ''}/>`;
      exts.filter((x) => !x.empty || x.type).slice(0, 2).forEach((x, i, l) => {
        const cy = 296 + i * 52;
        pr += `<g data-act="info" data-e="${esc(x.e)}">${x.empty ? `<circle cx="383" cy="${cy}" r="13" fill="#0F1A26" stroke="#4A5D70" stroke-width="1.5" stroke-dasharray="3 3"/>` : `<circle cx="383" cy="${cy}" r="13" fill="${x.c}"/><circle cx="383" cy="${cy}" r="13" fill="url(#spuleG)"/><circle cx="383" cy="${cy}" r="13" fill="none" stroke="#FFFFFF" stroke-opacity="0.28"/><circle cx="383" cy="${cy}" r="4.5" fill="#1B2026"/>`}`
          + (x.act ? `<circle class="puls" cx="383" cy="${cy}" r="16.5" fill="none" stroke="#FFFFFF" stroke-width="1.5"/>` : '')
          + `<text x="383" y="${cy + 28}" font-size="9" fill="#8AA0B6" text-anchor="middle">${esc(t.extShort)}${exts.length > 1 ? ' ' + (exts.indexOf(x) + 1) : ''}</text></g>`;
      });
      const H = below ? base + top : 492 + Y;
      const off = S.online ? '' : `<rect x="0" y="0" width="400" height="${H}" fill="#0F1A26" fill-opacity="0.55"/><text x="200" y="${340 + Y}" font-size="22" font-weight="700" fill="#8AA0B6" text-anchor="middle">${esc(t.offline)}</text>`;
      const defs = `<defs>
        <linearGradient id="amsG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#353C44"/><stop offset="1" stop-color="#20252B"/></linearGradient>
        <linearGradient id="rahmenG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2A2F35"/><stop offset="1" stop-color="#16191D"/></linearGradient>
        <linearGradient id="glasG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#9FC7EE" stop-opacity="0.10"/><stop offset="0.45" stop-color="#9FC7EE" stop-opacity="0.02"/><stop offset="1" stop-color="#9FC7EE" stop-opacity="0.08"/></linearGradient>
        <radialGradient id="lichtG" cx="0.5" cy="0" r="0.9"><stop offset="0" stop-color="#FFE8B8" stop-opacity="0.32"/><stop offset="1" stop-color="#FFE8B8" stop-opacity="0"/></radialGradient>
        <radialGradient id="spuleG" cx="0.35" cy="0.3" r="0.75"><stop offset="0" stop-color="#FFFFFF" stop-opacity="0.35"/><stop offset="0.6" stop-color="#FFFFFF" stop-opacity="0"/><stop offset="1" stop-color="#000000" stop-opacity="0.3"/></radialGradient>
        <linearGradient id="teilG" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#000000" stop-opacity="0.25"/><stop offset="0.4" stop-color="#FFFFFF" stop-opacity="0.12"/><stop offset="1" stop-color="#000000" stop-opacity="0.35"/></linearGradient>
        <pattern id="schichtM" width="4" height="3" patternUnits="userSpaceOnUse"><rect width="4" height="1" fill="#000000" fill-opacity="0.18"/></pattern>
      </defs>`;
      const svg = `<svg viewBox="0 0 400 ${H}" xmlns="http://www.w3.org/2000/svg">${defs}${pipes}${amsSvg}<g transform="translate(0 ${Y})">${pr}</g>${off}</svg>`;
      return head + `<div style="padding:0 10px 12px">${svg}${this._toolRow()}</div>`;
    }
    // smart plug, always with a confirmation; big = full-width "switch on" button while the plug is off
    _plugAttr(S) {
      const t = this._t, e = this._c.plug, st = this._st(e), on = st === 'on';
      return `data-act="svc" data-dom="${esc(e.split('.')[0])}" data-svc="${on ? 'turn_off' : 'turn_on'}" data-e="${esc(e)}" data-ask="${esc(on ? (S.active ? t.qPlugOffPrint : t.qPlugOff) : t.qPlugOn)}" data-yes="${esc(on ? t.aOff : t.aOn)}"${on || st === 'off' ? '' : ' disabled'}`;
    }
    _plugBtn(S, big) {
      if (!this._c.plug || !this._S(this._c.plug)) return '';
      const st = this._st(this._c.plug), on = st === 'on', t = this._t;
      if (big) return st === 'off' ? `<div class="knoepfe" style="margin-top:10px"><button class="knopf an" ${this._plugAttr(S)}>${PW}${esc(t.powerOn)}</button></div>` : '';
      if (st === 'off') return ''; // the big button is shown instead
      return `<button class="netz${on ? ' an' : ''}" title="${esc(t.aOff)}" aria-label="${esc(on ? t.aOff : t.plug)}" ${this._plugAttr(S)}>${PW}${on ? esc(t.on.charAt(0).toUpperCase() + t.on.slice(1)) : '–'}</button>`;
    }
    // tool changer: one small nozzle per tool, below the printer
    _toolRow() {
      const W = this._tools(), t = this._t; if (!W.length) return '';
      return `<div class="wz">` + W.map((w) => `<div class="w${w.on ? ' an' : ''}${w.there ? '' : ' weg'}" data-act="info" data-e="${esc(w.e)}" title="${esc(t.tool + ' ' + w.nr + (w.fil ? ' · ' + w.fil : ''))}">`
        + `<svg viewBox="0 0 24 26"><path d="M5 2h14v11l-5 6v4h-4v-4l-5-6z" fill="${w.there ? w.col || '#6E8399' : 'none'}" stroke="${w.there ? '#8AA0B6' : '#4A5D70'}" stroke-width="1.4" stroke-linejoin="round"${w.there ? '' : ' stroke-dasharray="3 2"'}/></svg>`
        + `<b>${w.nr}</b><span>${w.there ? (w.dia ? this._fx(Number(w.dia), 1) : '–') : esc(t.empty)}</span><span${w.t >= 50 ? ` style="color:${mix(w.t, 40, 240)}"` : ''}>${w.there && !isNaN(w.t) ? this._int(w.t) + '°' : '–'}</span></div>`).join('') + `</div>`;
    }
    _tile(title, icon, color, rows, e) {
      return `<div class="kachel"${e ? ` data-act="info" data-e="${esc(e)}"` : ''}><div class="streifen" style="background:${color}"></div><div class="inhalt"><div class="kt"><ha-icon icon="${icon}"></ha-icon>${esc(title)}</div>${rows.filter(Boolean).map((z) => `<div class="kz"><span>${esc(z[0])}</span><span${z[2] ? ` style="color:${z[2]}"` : ''}>${z[1]}</span></div>`).join('')}</div></div>`;
    }
    _details() {
      const t = this._t, E = (k) => this._e(k);
      const S = this._status();
      const ph = ((Date.now() % 1000) / 1000).toFixed(2);
      const btn = (txt, icon, dom, svc, e, o) => {
        o = o || {};
        if (!e) return '';
        return `<button class="knopf${o.on ? ' an' : ''}${o.red ? ' rot' : ''}" data-act="svc" data-dom="${dom}" data-svc="${svc}" data-e="${esc(e)}"${o.ask ? ` data-ask="${esc(o.ask)}" data-yes="${esc(o.yes || 'OK')}"` : ''}${o.data ? ` data-data="${esc(JSON.stringify(o.data))}"` : ''}${o.disabled ? ' disabled' : ''}><ha-icon icon="${icon}"></ha-icon>${esc(txt)}</button>`;
      };
      let h = `<div class="pad"><div class="ueber"><ha-icon icon="mdi:gesture-tap-button"></ha-icon>${t.controls}</div><div class="knoepfe">`;
      if (S.ds === 'running') h += btn(t.pause, 'mdi:pause', 'button', 'press', E('button:pause'), { ask: t.qPause, yes: t.aPause });
      if (S.ds === 'pause') h += btn(t.resume, 'mdi:play', 'button', 'press', E('button:resume'), { ask: t.qResume, yes: t.aResume });
      if (S.active) h += btn(t.stop, 'mdi:stop', 'button', 'press', E('button:stop'), { red: 1, ask: t.qStop, yes: t.aStop });
      const li = this._st(E('light:chamber_light')) === 'on';
      h += btn(t.light, li ? 'mdi:lightbulb-on' : 'mdi:lightbulb-outline', 'light', 'toggle', E('light:chamber_light'), { on: li });
      const ca = this._st(E('switch:camera')) === 'on';
      h += btn(t.camera, ca ? 'mdi:cctv' : 'mdi:cctv-off', 'switch', 'toggle', E('switch:camera'), { on: ca });
      const cams = this._cams();
      cams.forEach((c) => {
        const o = this._S(c), nm = cams.length > 1 ? (o && o.attributes.friendly_name) || c : t.liveView;
        h += `<button class="knopf" data-act="info" data-e="${esc(c)}"><ha-icon icon="mdi:video-outline"></ha-icon><span style="overflow:hidden;text-overflow:ellipsis">${esc(nm)}</span></button>`;
      });
      if (this._c.plug && this._S(this._c.plug)) {
        const so = this._st(this._c.plug) === 'on';
        h += btn(t.plug, 'mdi:power-plug', this._c.plug.split('.')[0], so ? 'turn_off' : 'turn_on', this._c.plug, { on: so, red: so && S.active, ask: so ? (S.active ? t.qPlugOffPrint : t.qPlugOff) : t.qPlugOn, yes: so ? t.aOff : t.aOn });
      }
      h += `</div>`;
      // printers with a second camera (BirdsEye) stream one of them at a time
      const lv = this._S(E('select:liveview_camera')), lvo = (lv && lv.attributes.options) || [];
      if (lvo.length > 1) {
        const dis = lv.state === 'unavailable';
        h += `<div class="klein" style="margin-top:10px">${esc(t.liveCam)}</div><div class="tempo" style="margin-top:4px">` + lvo.map((o) => btn(t.camViews[o] || o, 'mdi:cctv', 'select', 'select_option', lv.entity_id, { on: lv.state === o, data: { option: o }, disabled: dis })).join('') + `</div>`;
      }
      const sel = this._S(E('select:printing_speed'));
      if (!E('button:pause') && this._st(E('binary_sensor:mqtt_encryption')) === 'on') h += `<div class="klein" style="margin-top:8px" data-act="info" data-e="${esc(E('binary_sensor:mqtt_encryption'))}">🔒 ${esc(t.locked)}</div>`;
      if (sel) {
        const opts = (sel.attributes.options || []).filter((o) => t.speeds[o]);
        h += `<div class="tempo">` + opts.map((o) => btn(t.speeds[o], '', 'select', 'select_option', sel.entity_id, { on: sel.state === o, data: { option: o }, disabled: !S.active }).replace('<ha-icon icon=""></ha-icon>', '')).join('') + `</div>`;
        if (!S.active) h += `<div class="klein" style="margin-top:4px">${esc(t.speedHint)}</div>`;
      }
      // filament
      const row = (tr, label) => {
        const rc = isNaN(tr.rem) ? '#6E8399' : tr.rem <= 15 ? '#E5484D' : tr.rem <= 30 ? '#F7AB3E' : '#4CC38A';
        const temp = tr.tmin && tr.tmax && Number(tr.tmax) > 0 ? ` · ${esc(tr.tmin)}–${esc(tr.tmax)} °C` : '';
        return `<div class="slot" data-act="info" data-e="${esc(tr.e)}"><div class="farbe${tr.empty ? ' leer' : ''}" style="background:${tr.c}${tr.act ? ';box-shadow:0 0 0 3px #0F1A26,0 0 0 5px #FFFFFF' : ''}"></div>`
          + `<div style="min-width:0"><div class="klein">${esc(label)}${tr.act ? ` · <b style="color:#FFFFFF">${t.active}</b>` : ''}</div><div class="sn">${tr.empty ? (tr.unknown ? t.unknownTray : t.emptyLong) : esc(tr.name)}</div><div class="klein">${tr.empty ? '' : esc(tr.type) + temp}</div></div>`
          + `<div class="rest">${tr.empty ? '–' : isNaN(tr.rem) ? '?' : this._int(tr.rem) + ' %'}${tr.empty || isNaN(tr.rem) ? '' : `<div class="mb"><div style="width:${tr.rem}%;background:${rc}"></div></div>`}</div></div>`;
      };
      const noz = this._nozzles(), sideTxt = { left: t.nozzle + ' ' + t.left, right: t.nozzle + ' ' + t.right, track_switch: t.trackSwitch };
      if (this._r.ams.length || this._r.exts.length) {
        h += `<div class="ueber"><ha-icon icon="mdi:tray-full"></ha-icon>${t.filament}</div><div class="gitter">`;
        this._r.ams.forEach((a) => {
          const zones = this._zones(a), nz = noz && a.nozzle ? sideTxt[this._st(a.nozzle)] : '', dry = a.dry && this._st(a.dry) === 'on';
          const climate = (hu, te, pre) => `<div class="klein">${pre}` + [hu.e ? `<span data-act="info" data-e="${esc(hu.e)}" style="color:${hu.col};font-weight:700">💧 ${t.humidity} ${esc(hu.txt)}</span>` : '', te ? `<span data-act="info" data-e="${esc(te)}">${this._fx(this._n(te), 1)} °C</span>` : ''].filter(Boolean).join(' · ') + `</div>`;
          h += `<div class="kachel"><div class="inhalt"><div class="zeile"><div style="font-size:15px;font-weight:700">${esc(a.label)}${nz ? ` <span class="klein" style="font-weight:400" data-act="info" data-e="${esc(a.nozzle)}">→ ${esc(nz)}</span>` : ''}</div>`
            + (zones.length ? zones.map((z) => climate(z.hum ? this._humPct(z.hum) : {}, z.temp, zones.length > 1 ? `${esc(t.zone)} ${z.nr}: ` : '')).join('') : climate(this._amsHum(a), a.temp, '')) + `</div>`
            + (a.dry ? `<div class="klein" style="padding:4px 0 6px;${dry ? 'color:#FF7A3D;font-weight:700' : ''}" data-act="dry" data-nr="${a.nr}">${esc(t.drying)}: ${dry ? this._dur(a.dryLeft) : esc(t.dryIdle)}</div>` : '');
          a.trays.forEach((e, i) => { h += row(this._tray(e), t.slot + ' ' + this._slot(e, i)); });
          h += `</div></div>`;
        });
        this._r.exts.forEach((e, i, l) => { h += `<div class="kachel"><div class="inhalt"><div style="font-size:15px;font-weight:700">${t.ext}${l.length > 1 ? ' ' + (i + 1) : ''}</div>${row(this._tray(e), t.holder)}</div></div>`; });
        h += `</div>`;
      }
      const W = this._tools();
      if (W.length) {
        h += `<div class="ueber"><ha-icon icon="mdi:printer-3d-nozzle"></ha-icon>${t.tools}</div><div class="kachel"><div class="inhalt">`
          + W.map((w) => `<div class="slot" data-act="info" data-e="${esc(w.e)}"><div class="farbe${w.there && w.col ? '' : ' leer'}" style="background:${w.col || 'transparent'}${w.on ? ';box-shadow:0 0 0 3px #0F1A26,0 0 0 5px #FFFFFF' : ''}"></div>`
            + `<div style="min-width:0"><div class="klein">${esc(t.tool)} ${w.nr}${w.on ? ` · <b style="color:#FFFFFF">${esc(t.mounted)}</b>` : w.there ? ' · ' + esc(t.docked) : ''}</div><div class="sn">${w.there ? esc(w.fil || '–') : esc(t.emptyLong)}</div><div class="klein">${[w.there && w.dia ? this._fx(Number(w.dia), 1) + ' mm' : '', !isNaN(w.h) && w.there ? this._fx(w.h, 1) + ' h' : ''].filter(Boolean).join(' · ')}</div></div>`
            + `<div class="rest">${w.there && !isNaN(w.t) ? this._int(w.t) + (w.z > 0 ? ' / ' + this._int(w.z) : '') + ' °C' : '–'}</div></div>`).join('') + `</div></div>`;
      }
      // tiles
      const tD = this._n(E('sensor:nozzle_temp')), zD = this._n(E('sensor:target_nozzle_temp'));
      const tB = this._n(E('sensor:bed_temp')), zB = this._n(E('sensor:target_bed_temp'));
      const tK = this._n(E('sensor:chamber_temp'));
      const door = this._st(E('binary_sensor:door_open')) === 'on';
      const fanRow = (label, k) => { const e = E(k); if (!e) return null; const x = this._n(e); return [label, (x > 0 ? `<span class="dreh" style="animation-delay:-${ph}s">✻</span> ` : '') + this._int(x) + ' %']; };
      const hms = this._st(E('binary_sensor:hms_errors')) === 'on', pe = this._st(E('binary_sensor:print_error')) === 'on';
      const fw = this._st(E('binary_sensor:firmware_update')) === 'on';
      const on = this._st(E('binary_sensor:online')) === 'on';
      const hmsN = ((this._S(E('binary_sensor:hms_errors')) || {}).attributes || {}).Count;
      const wl = this._n(E('sensor:wifi_signal'));
      h += `<div class="ueber"><ha-icon icon="mdi:information-outline"></ha-icon>${t.values}</div><div class="kacheln">`;
      if (noz) noz.forEach((z) => {
        h += this._tile(sideTxt[z.k] + (z.act ? ' · ' + t.active : ''), 'mdi:printer-3d-nozzle-heat', mix(z.t, 40, 240), [[t.actual, this._int(z.t) + ' °C'], [t.target, isNaN(z.z) || z.z <= 0 ? t.off : this._int(z.z) + ' °C'], z.dia ? [t.nozzle, esc(this._st(z.dia)) + ' mm' + (z.type ? ' · ' + esc(this._tr(z.type)) : '')] : null], z.e);
      });
      else h += this._tile(t.nozzle, 'mdi:printer-3d-nozzle-heat', mix(tD, 40, 240), [[t.actual, this._int(tD) + ' °C'], [t.target, isNaN(zD) || zD <= 0 ? t.off : this._int(zD) + ' °C'], this._n(E('sensor:nozzle_diameter')) > 0 ? [t.nozzle, esc(this._st(E('sensor:nozzle_diameter'))) + ' mm' + (E('sensor:nozzle_type') ? ' · ' + esc(this._tr(E('sensor:nozzle_type'))) : '')] : null], E('number:target_nozzle_temperature') || E('sensor:nozzle_temp'));
      h += this._tile(t.bedLong, 'mdi:radiator', mix(tB, 25, 100), [[t.actual, this._int(tB) + ' °C'], [t.target, isNaN(zB) || zB <= 0 ? t.off : this._int(zB) + ' °C']], E('number:target_bed_temperature') || E('sensor:bed_temp'));
      if (E('sensor:chamber_temp') || E('binary_sensor:door_open')) h += this._tile(t.chamberLong, 'mdi:thermometer', mix(tK, 15, 60), [E('sensor:chamber_temp') ? [t.temperature, this._int(tK) + ' °C'] : null, E('binary_sensor:door_open') ? [t.door, door ? t.open : t.closed, door ? '#F7AB3E' : ''] : null, E('light:chamber_light') ? [t.light, this._st(E('light:chamber_light')) === 'on' ? t.on : t.off] : null], E('sensor:chamber_temp'));
      h += this._tile(t.fan, 'mdi:fan', '#4FA3F7', [fanRow(t.partFan, 'sensor:cooling_fan_speed'), fanRow(t.auxFan, 'sensor:aux_fan_speed'), fanRow(t.auxLeft, 'sensor:left_aux_fan_speed'), fanRow(t.auxRight, 'sensor:right_aux_fan_speed'), fanRow(t.chamberFan, 'sensor:chamber_fan_speed'), fanRow(t.hotendFan, 'sensor:heatbreak_fan_speed')], E('fan:cooling_fan'));
      h += this._tile(t.job, 'mdi:file-cad-box', '#B98AF0', [[t.speed, t.speeds[this._st(E('sensor:speed_profile'))] || esc(this._tr(E('sensor:speed_profile')))], [t.start, esc(this._clock(E('sensor:start_time')))], E('sensor:print_type') ? [t.source, esc(this._tr(E('sensor:print_type')))] : null], E('sensor:subtask_name'));
      h += this._tile(t.state, 'mdi:shield-check', hms || pe ? '#E5484D' : '#4CC38A', [[t.hms, hms ? (hmsN ? hmsN + ' ' + t.active : t.yes) : t.none, hms ? '#FF9EA1' : ''], [t.printError, pe ? t.yes : t.no, pe ? '#FF9EA1' : ''], E('binary_sensor:firmware_update') ? [t.firmware, fw ? t.update : t.current, fw ? '#F7AB3E' : ''] : null, E('sensor:total_usage_hours') ? [t.runtime, this._int(this._n(E('sensor:total_usage_hours'))) + ' h'] : null], E('binary_sensor:hms_errors'));
      h += this._tile(t.connection, 'mdi:wifi', on ? '#4CC38A' : '#4A5D70', [[t.status, on ? t.online : t.offlineS, on ? '' : '#FF9EA1'], E('sensor:wifi_signal') ? [t.wifi, this._int(wl) + ' dBm', wl < -75 ? '#F7AB3E' : ''] : null, E('sensor:mqtt_mode') ? [t.mode, esc(this._tr(E('sensor:mqtt_mode')))] : null], E('sensor:wifi_signal'));
      if (this._c.power && this._S(this._c.power)) {
        const p = this._n(this._c.power);
        h += this._tile(t.power, 'mdi:flash', '#F7AB3E', [[t.powerW, isNaN(p) ? '--' : this._int(p) + ' W'], this._c.plug && this._S(this._c.plug) ? [t.plug, this._st(this._c.plug) === 'on' ? t.on : t.off] : null], this._c.power);
      }
      h += `</div></div>`;
      return h;
    }
  }

  // ---------- visual editor ----------
  class BambuPrinterCardEditor extends HTMLElement {
    setConfig(c) { this._c = Object.assign({}, c); this._draw(); }
    set hass(h) { this._h = h; this._draw(); }
    _draw() {
      if (!this._h || !this._c) return;
      const lang = String((this._h.locale && this._h.locale.language) || 'en').slice(0, 2);
      const t = (L[lang] || L.en).ed;
      if (!this._f) {
        this._f = document.createElement('ha-form');
        this._f.computeLabel = (s) => ({ device: t.device, view: t.view, plug: t.plug, power: t.power, camera: t.cam, ams_position: t.amsPos, show_filament_type: t.ftype, humidity_inverted: t.hum, language: t.lang })[s.name] || s.name;
        this._f.addEventListener('value-changed', (ev) => {
          this._c = Object.assign({}, this._c, ev.detail.value);
          this.dispatchEvent(new CustomEvent('config-changed', { detail: { config: this._c }, bubbles: true, composed: true }));
        });
        this.appendChild(this._f);
      }
      this._f.hass = this._h;
      const cam = this._c.camera;
      this._f.data = Object.assign({ ams_position: 'top' }, this._c, { camera: Array.isArray(cam) ? cam : cam ? [cam] : [] });
      this._f.schema = [
        { name: 'device', required: true, selector: { device: { integration: DOMAIN } } },
        { name: 'view', selector: { select: { mode: 'dropdown', options: [{ value: 'printer', label: t.vPrinter }, { value: 'details', label: t.vDetails }] } } },
        { name: 'plug', selector: { entity: { domain: ['switch', 'light', 'input_boolean'] } } },
        { name: 'power', selector: { entity: { domain: 'sensor', device_class: 'power' } } },
        { name: 'camera', selector: { entity: { domain: 'camera', multiple: true } } },
        { name: 'ams_position', selector: { select: { mode: 'dropdown', options: [{ value: 'top', label: t.top }, { value: 'bottom', label: t.bottom }] } } },
        { name: 'show_filament_type', selector: { boolean: {} } },
        { name: 'humidity_inverted', selector: { boolean: {} } },
        { name: 'language', selector: { select: { mode: 'dropdown', options: [{ value: 'auto', label: t.auto }, { value: 'de', label: 'Deutsch' }, { value: 'en', label: 'English' }] } } },
      ];
    }
  }

  if (!customElements.get(TAG)) customElements.define(TAG, BambuPrinterCard);
  if (!customElements.get(TAG + '-editor')) customElements.define(TAG + '-editor', BambuPrinterCardEditor);
  window.customCards = window.customCards || [];
  if (!window.customCards.find((c) => c.type === TAG)) window.customCards.push({ type: TAG, name: 'Bambu Printer Card', description: 'Bambu Lab printer and AMS as one picture with live values', preview: false, documentationURL: 'https://github.com/ossilampe/bambu-printer-card' });
  console.info('%c BAMBU-PRINTER-CARD %c ' + VERSION, 'background:#4FA3F7;color:#0F1A26;font-weight:700', '');
})();
