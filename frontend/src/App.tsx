import React from 'react';
import ReactFlow, { Background, Controls, Panel } from 'reactflow';
import 'reactflow/dist/style.css';
import { Activity, Shield, Zap, Play } from 'lucide-react';

const initialNodes = [
  { id: '1', position: { x: 250, y: 50 }, data: { label: 'Webhook Entry' }, type: 'input', 
    style: { background: '#0f0f12', color: '#00f3ff', border: '1px solid #00f3ff', borderRadius: '8px', padding: '10px' } },
  { id: '2', position: { x: 250, y: 180 }, data: { label: 'Data Transformer' }, 
    style: { background: '#0f0f12', color: '#fff', border: '1px solid #7000ff', borderRadius: '8px', padding: '10px' } },
  { id: '3', position: { x: 250, y: 310 }, data: { label: 'Webhook Out' }, type: 'output', 
    style: { background: '#0f0f12', color: '#fff', border: '1px solid #1f2937', borderRadius: '8px', padding: '10px' } },
];

const initialEdges = [
  { id: 'e1-2', source: '1', target: '2', animated: true, style: { stroke: '#00f3ff' } },
  { id: 'e2-3', source: '2', target: '3', animated: true, style: { stroke: '#7000ff' } },
];

function App() {
  const triggerFlow = () => {
    alert("Trigger enviado para o Backend!");
    // Aqui você conectaria com o axios.post para sua API
  };

  return (
    <div className="w-screen h-screen bg-cyber-bg text-gray-300 font-mono">
      {/* Header Estilo Enterprise */}
      <nav className="h-16 border-b border-cyber-border bg-cyber-card flex items-center justify-between px-8">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-cyber-neon/10 rounded-lg">
            <Zap className="text-cyber-neon w-5 h-5" />
          </div>
          <span className="font-black text-xl tracking-tighter text-white">AUTOFLOW <span className="text-cyber-neon">V1</span></span>
        </div>
        <div className="flex gap-6 items-center">
          <div className="flex items-center gap-2 text-[10px] text-green-500 animate-pulse">
            <Activity size={12}/> SYSTEM_ACTIVE
          </div>
          <button 
            onClick={triggerFlow}
            className="flex items-center gap-2 bg-cyber-neon text-black px-4 py-1.5 rounded font-bold text-sm hover:brightness-110 transition-all"
          >
            <Play size={14} fill="black"/> RUN_WORKFLOW
          </button>
        </div>
      </nav>

      <div className="flex h-[calc(100vh-64px)]">
        {/* Sidebar de Status */}
        <aside className="w-64 border-r border-cyber-border bg-cyber-card p-6 space-y-8">
          <div>
            <h3 className="text-xs text-gray-500 mb-4 uppercase tracking-widest">Active Engines</h3>
            <div className="space-y-3">
              <div className="p-3 border border-cyber-border rounded bg-cyber-bg/50">
                <p className="text-xs text-cyber-neon">Worker_Main_01</p>
                <p className="text-[10px] opacity-50">Status: Listening...</p>
              </div>
            </div>
          </div>
          <div className="p-4 bg-cyber-accent/10 border border-cyber-accent/30 rounded-lg">
            <Shield className="text-cyber-accent mb-2" size={20}/>
            <p className="text-xs font-bold text-white">Security Mode</p>
            <p className="text-[10px] opacity-70">API_KEY_ENABLED</p>
          </div>
        </aside>

        {/* Canvas do Workflow */}
        <main className="flex-1 relative">
          <ReactFlow nodes={initialNodes} edges={initialEdges} fitView>
            <Background color="#1a1a1e" gap={25} />
            <Controls />
            <Panel position="bottom-right" className="bg-cyber-card p-3 border border-cyber-border rounded text-[10px]">
              <p>ZOOM: 1.0x</p>
              <p>RENDER: GPU_ACCELERATED</p>
            </Panel>
          </ReactFlow>
        </main>
      </div>
    </div>
  );
}

export default App;