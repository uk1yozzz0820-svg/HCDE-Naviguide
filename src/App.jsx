import React, { useState, useEffect } from 'react';

const FEATURES = ['window', 'near toilet', 'power outlet', 'corner', 'near printer'];

const FLOORS = [
  { id: 1, name: 'Group + Computers', zones: [
    { id: '1-group',  name: 'Group Study Area', type: 'Group',    capacity: 40, features: ['power outlet', 'near printer'] },
    { id: '1-comp',   name: 'Computer Area',    type: 'Computer', capacity: 30, features: ['power outlet', 'near toilet'] },
  ]},
  { id: 2, name: 'Mixed Study', zones: [
    { id: '2-silent', name: 'Silent Study Area', type: 'Silent',   capacity: 50, features: ['window', 'corner'] },
    { id: '2-comp',   name: 'Computer Area',     type: 'Computer', capacity: 25, features: ['power outlet', 'near printer'] },
    { id: '2-whisp',  name: 'Whisper Area',      type: 'Whisper',  capacity: 35, features: ['window', 'near toilet'] },
  ]},
  { id: 3, name: 'Silent Only', zones: [
    { id: '3-silent', name: 'Silent Study Area', type: 'Silent', capacity: 80, live: true, features: ['window', 'corner', 'power outlet'] },
  ]},
  { id: 4, name: 'Mixed Study', zones: [
    { id: '4-whisp',  name: 'Whisper Area',      type: 'Whisper',  capacity: 40, features: ['window', 'near toilet'] },
    { id: '4-comp',   name: 'Computer Area',     type: 'Computer', capacity: 20, features: ['power outlet', 'corner'] },
    { id: '4-silent', name: 'Silent Study Area', type: 'Silent',   capacity: 45, features: ['window', 'corner'] },
  ]},
  { id: 5, name: 'Whisper Floor', zones: [
    { id: '5-whisp',  name: 'Whisper Area',      type: 'Whisper',  capacity: 60, features: ['window', 'power outlet'] },
  ]},
];

const hashStr = (s) => {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
  return (h >>> 0) / 0xffffffff;
};

const occupancyAt = (id, ms) => {
  const seed = hashStr(id);
  const base = 62 + seed * 16;
  const noise = Math.sin(ms / 30000 + seed * 13) * 2;
  return Math.max(60, Math.min(80, base + noise));
};

const statusLabel = (pct) => (pct < 40 ? 'LOW' : pct < 75 ? 'MED' : 'HIGH');
const bar10 = (pct) => {
  const n = Math.round(pct / 10);
  return '\u2588'.repeat(n) + '\u2591'.repeat(10 - n);
};

export default function App() {
  const [selectedFloor, setSelectedFloor] = useState(3);
  const [selectedZone, setSelectedZone]   = useState('3-silent');
  const [onlyAvailable, setOnlyAvailable] = useState(false);
  const [typeFilter, setTypeFilter]       = useState('All');
  const [featureFilter, setFeatureFilter] = useState(new Set());
  const [alertOn, setAlertOn]             = useState(false);
  const [now, setNow]                     = useState(Date.now());

  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 4000);
    return () => clearInterval(t);
  }, []);

  const toggleFeature = (f) => {
    const next = new Set(featureFilter);
    if (next.has(f)) next.delete(f); else next.add(f);
    setFeatureFilter(next);
  };

  const matchesFeatures = (z) => {
    for (const f of featureFilter) if (!z.features.includes(f)) return false;
    return true;
  };

  const floor = FLOORS.find(f => f.id === selectedFloor);
  let zones = floor.zones.map(z => ({ ...z, pct: occupancyAt(z.id, now) }));
  if (typeFilter !== 'All') zones = zones.filter(z => z.type === typeFilter);
  if (featureFilter.size > 0) zones = zones.filter(matchesFeatures);
  if (onlyAvailable) zones = zones.filter(z => statusLabel(z.pct) === 'LOW');

  const zone = zones.find(z => z.id === selectedZone) || (zones[0] || null);

  const nowDate = new Date(now);
  const fmtNow = `${String(nowDate.getHours()).padStart(2,'0')}:${String(nowDate.getMinutes()).padStart(2,'0')}:${String(nowDate.getSeconds()).padStart(2,'0')}`;

  const S = {
    page: {
      fontFamily: '"Courier New", "Menlo", "Consolas", monospace',
      background: '#fff',
      color: '#000',
      minHeight: '100vh',
      padding: 24,
      fontSize: 13,
      lineHeight: 1.45,
    },
    h1: { fontSize: 18, fontWeight: 700, margin: 0, letterSpacing: '0.05em' },
    tag: { fontSize: 11, color: '#666', letterSpacing: '0.1em' },
    rule: { border: 'none', borderTop: '2px solid #000', margin: '12px 0' },
    ruleThin: { border: 'none', borderTop: '1px dashed #999', margin: '8px 0' },
    box: { border: '1px solid #000', padding: 12 },
    boxLabel: { fontSize: 10, fontWeight: 700, letterSpacing: '0.16em', marginBottom: 8 },
    filterLabel: { fontSize: 11, fontWeight: 700, letterSpacing: '0.16em', minWidth: 160, display: 'inline-block' },
    btn: (active) => ({
      border: '1px solid #000',
      background: active ? '#000' : '#fff',
      color: active ? '#fff' : '#000',
      padding: '4px 10px',
      fontFamily: 'inherit',
      fontSize: 12,
      cursor: 'pointer',
      letterSpacing: '0.04em',
    }),
    btnMulti: (active) => ({
      border: '1px solid #000',
      background: active ? '#e8e8e8' : '#fff',
      color: '#000',
      padding: '4px 10px',
      fontFamily: 'inherit',
      fontSize: 12,
      cursor: 'pointer',
      letterSpacing: '0.04em',
    }),
    row: (active) => ({
      border: '1px solid #000',
      borderLeft: active ? '6px solid #000' : '1px solid #000',
      background: active ? '#f0f0f0' : '#fff',
      padding: '8px 10px',
      marginBottom: 6,
      cursor: 'pointer',
      fontFamily: 'inherit',
      fontSize: 12,
      width: '100%',
      textAlign: 'left',
      display: 'block',
    }),
    note: { fontSize: 11, color: '#666', fontStyle: 'italic' },
    pill: {
      display: 'inline-block',
      border: '1px solid #000',
      padding: '1px 6px',
      fontSize: 10,
      marginLeft: 6,
      letterSpacing: '0.06em',
    },
    pillFeat: {
      display: 'inline-block',
      border: '1px dashed #000',
      padding: '1px 6px',
      fontSize: 10,
      marginRight: 4,
      marginTop: 4,
      letterSpacing: '0.04em',
    },
  };

  const ZONE_TYPES = ['All', 'Silent', 'Whisper', 'Computer', 'Group'];

  return (
    <div style={S.page}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
        <div>
          <h1 style={S.h1}>NAVIGUIDE</h1>
          <div style={S.tag}>[ LOW-FI PROTOTYPE v0.3 ]</div>
          <div style={{ fontSize: 12, marginTop: 4 }}>Imperial Central Library / find a seat</div>
        </div>
        <div style={{ textAlign: 'right' }}>
          <div style={{ fontSize: 11, color: '#666', letterSpacing: '0.1em' }}>REAL-TIME · LIVE DATA</div>
          <div style={{ fontSize: 16 }}>{fmtNow}</div>
        </div>
      </div>

      <hr style={S.rule} />

      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 10, flexWrap: 'wrap' }}>
        <span style={S.filterLabel}>FILTER BY TYPE:</span>
        {ZONE_TYPES.map(t => (
          <button key={t} onClick={() => setTypeFilter(t)} style={S.btn(typeFilter === t)}>
            {t}
          </button>
        ))}
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10, flexWrap: 'wrap' }}>
        <span style={S.filterLabel}>FILTER BY FEATURES:</span>
        {FEATURES.map(f => {
          const active = featureFilter.has(f);
          return (
            <button key={f} onClick={() => toggleFeature(f)} style={S.btnMulti(active)}>
              [{active ? 'x' : ' '}] {f}
            </button>
          );
        })}
        {featureFilter.size > 0 && (
          <button
            onClick={() => setFeatureFilter(new Set())}
            style={{ ...S.btn(false), borderStyle: 'dashed', marginLeft: 4 }}>
            clear
          </button>
        )}
      </div>

      <div style={{ marginBottom: 12 }}>
        <label style={{ fontSize: 12, cursor: 'pointer', userSelect: 'none' }}>
          <input
            type="checkbox"
            checked={onlyAvailable}
            onChange={e => setOnlyAvailable(e.target.checked)}
            style={{ marginRight: 6 }}
          />
          Show only zones with available seats (LOW status)
        </label>
      </div>

      <hr style={S.ruleThin} />

      <div style={{ display: 'grid', gridTemplateColumns: '260px 1fr 320px', gap: 16, marginTop: 12 }}>

        <div>
          <div style={S.boxLabel}>STEP 1 / SELECT A FLOOR</div>
          {FLOORS.map(f => {
            const avg = f.zones.reduce((s, z) => s + occupancyAt(z.id, now), 0) / f.zones.length;
            const hasLive = f.zones.some(z => z.live);
            const types = [...new Set(f.zones.map(z => z.type))].join(' / ');
            return (
              <button key={f.id}
                onClick={() => {
                  setSelectedFloor(f.id);
                  setSelectedZone(f.zones[0].id);
                }}
                style={S.row(selectedFloor === f.id)}>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span>
                    {selectedFloor === f.id ? '> ' : '  '}
                    Floor 0{f.id}
                    {hasLive && <span style={{ marginLeft: 6 }}>[*]</span>}
                  </span>
                  <span>[{statusLabel(avg)}]</span>
                </div>
                <div style={{ fontSize: 10, color: '#666', marginTop: 2 }}>{types}</div>
                <div style={{ fontSize: 10, marginTop: 4 }}>
                  {bar10(avg)} {Math.round(avg)}%
                </div>
              </button>
            );
          })}
        </div>

        <div>
          <div style={S.boxLabel}>
            STEP 2 / SELECT A ZONE — FLOOR 0{floor.id}
          </div>
          {zones.length === 0 ? (
            <div style={{ ...S.box, ...S.note }}>
              No zones match the active filters on this floor.<br/>
              Try a different floor or clear the filters above.
            </div>
          ) : zones.map(z => {
            const occ = Math.round(z.capacity * z.pct / 100);
            const free = z.capacity - occ;
            return (
              <button key={z.id}
                onClick={() => setSelectedZone(z.id)}
                style={S.row(selectedZone === z.id)}>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span>
                    {selectedZone === z.id ? '> ' : '  '}
                    {z.name}
                    <span style={S.pill}>{z.type}</span>
                    {z.live && <span style={{ ...S.pill, fontWeight: 700 }}>LIVE</span>}
                  </span>
                  <span>[{statusLabel(z.pct)}]</span>
                </div>
                <div>
                  {z.features.map(f => (
                    <span key={f} style={S.pillFeat}>{f}</span>
                  ))}
                </div>
                <div style={{ fontSize: 10, marginTop: 4 }}>
                  {bar10(z.pct)} {Math.round(z.pct)}% &nbsp; ({occ}/{z.capacity} taken, {free} free)
                </div>
              </button>
            );
          })}
        </div>

        <div>
          <div style={S.boxLabel}>STEP 3 / ZONE DETAIL</div>
          {zone ? (
            <div style={S.box}>
              <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 2 }}>
                {zone.name}
              </div>
              <div style={{ fontSize: 11, color: '#666', marginBottom: 10 }}>
                Floor 0{floor.id}
                <span style={S.pill}>{zone.type}</span>
                {zone.live && <span style={{ ...S.pill, fontWeight: 700 }}>LIVE SENSOR</span>}
              </div>

              <hr style={S.ruleThin} />

              <KV k="Status"     v={`[${statusLabel(zone.pct)}]  ${Math.round(zone.pct)}% occupied`} />
              <KV k="Capacity"   v={`${zone.capacity} seats`} />
              <KV k="Occupied"   v={`~${Math.round(zone.capacity * zone.pct / 100)}`} />
              <KV k="Available"  v={`~${zone.capacity - Math.round(zone.capacity * zone.pct / 100)}`} />

              <hr style={S.ruleThin} />

              <div style={{ fontSize: 12, marginBottom: 4 }}>
                <span style={{ color: '#666' }}>Features</span>
              </div>
              <div>
                {zone.features.map(f => (
                  <span key={f} style={S.pillFeat}>{f}</span>
                ))}
              </div>

              <hr style={S.ruleThin} />

              <KV k="Data source" v={zone.live ? 'ESP32 + ToF sensor' : 'occupancy model'} />
              <KV k="Last update" v={zone.live ? `${Math.floor(Math.random()*8)+2}s ago` : 'model-based'} />

              <hr style={S.ruleThin} />

              <button
                onClick={() => setAlertOn(!alertOn)}
                style={{ ...S.btn(alertOn), width: '100%', padding: '6px 10px', marginTop: 4 }}>
                {alertOn ? '[X] alert set: notify when LOW' : '[ ] notify me when this zone is LOW'}
              </button>
            </div>
          ) : (
            <div style={{ ...S.box, ...S.note }}>No zone selected.</div>
          )}
        </div>
      </div>
    </div>
  );
}

function KV({ k, v }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, marginBottom: 3 }}>
      <span style={{ color: '#666' }}>{k}</span>
      <span style={{ fontWeight: 500 }}>{v}</span>
    </div>
  );
}
