import React, { useEffect, useState } from 'react';
import Comp01 from './components/Comp01.jsx';
export default function App() {
  const [info, setInfo] = useState(null);
  useEffect(() => {
    const m = window.Mach;
    if (m?.env?.getInfo) {
      m.env.getInfo().then(setInfo).catch(() => {});
    }
    if (m?.overlay?.defineTemplate) {
      m.overlay.defineTemplate({
        name: 'live-pulse',
        code: '<div style="display:flex;gap:8px;align-items:center"><b>{{SERVICE}}</b><span>v{{VER}}</span></div>',
        bindings: { SERVICE: 'https://agent.getmach.cloud/health#service', VER: 'https://agent.getmach.cloud/health#version' },
        refreshMs: 10000
      });
    }
  }, []);
  return <main style={{ padding: 24, fontFamily: 'system-ui' }}><h1>Mach E2E c3a3b5</h1><Comp01 /><pre>{JSON.stringify(info)}</pre></main>;
}
