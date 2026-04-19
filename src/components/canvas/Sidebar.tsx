import { Play, ClipboardList, ShieldCheck, Zap, Flag, FlaskConical } from 'lucide-react';
import { useSimulate } from '../../hooks/useSimulate';
import { useWorkflowStore } from '../../store/workflowStore';
import type { NodeType } from '../../types/nodes';

interface NodeTemplate {
  type: NodeType;
  label: string;
  sublabel: string;
  color: string;
  icon: React.ReactNode;
}

const NODE_TEMPLATES: NodeTemplate[] = [
  { type: 'start',     label: 'Start',          sublabel: 'Entry point',    color: '#22c55e', icon: <Play size={14} /> },
  { type: 'task',      label: 'Task',           sublabel: 'Human task',     color: '#6366f1', icon: <ClipboardList size={14} /> },
  { type: 'approval',  label: 'Approval',       sublabel: 'Approval step',  color: '#f59e0b', icon: <ShieldCheck size={14} /> },
  { type: 'automated', label: 'Automated Step', sublabel: 'System action',  color: '#06b6d4', icon: <Zap size={14} /> },
  { type: 'end',       label: 'End',            sublabel: 'Completion',     color: '#ef4444', icon: <Flag size={14} /> },
];

export function Sidebar() {
  const { runSimulation } = useSimulate();
  const { nodes } = useWorkflowStore();

  const onDragStart = (e: React.DragEvent, type: NodeType) => {
    e.dataTransfer.setData('application/reactflow-type', type);
    e.dataTransfer.effectAllowed = 'move';
  };

  return (
    <div
      style={{
        width: 220,
        background: '#1a1d27',
        borderRight: '1px solid #2e3250',
        display: 'flex',
        flexDirection: 'column',
        flexShrink: 0,
      }}
    >
      {/* Logo / Title */}
      <div
        style={{
          padding: '16px',
          borderBottom: '1px solid #2e3250',
        }}
      >
        <div style={{ fontSize: 14, fontWeight: 700, color: '#e2e8f0' }}>
          HR Workflow
        </div>
        <div style={{ fontSize: 11, color: '#8892a4', marginTop: 2 }}>Designer</div>
      </div>

      {/* Node Palette */}
      <div style={{ padding: '12px', flex: 1 }}>
        <div style={{ fontSize: 10, fontWeight: 700, color: '#8892a4', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 10 }}>
          Drag to Canvas
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          {NODE_TEMPLATES.map((t) => (
            <div
              key={t.type}
              draggable
              onDragStart={(e) => onDragStart(e, t.type)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                padding: '8px 10px',
                borderRadius: 8,
                border: `1px solid #2e3250`,
                background: '#1e2130',
                cursor: 'grab',
                userSelect: 'none',
                transition: 'border-color 0.15s, background 0.15s',
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLDivElement).style.borderColor = t.color + '60';
                (e.currentTarget as HTMLDivElement).style.background = t.color + '10';
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLDivElement).style.borderColor = '#2e3250';
                (e.currentTarget as HTMLDivElement).style.background = '#1e2130';
              }}
            >
              <div
                style={{
                  width: 28,
                  height: 28,
                  borderRadius: 6,
                  background: `${t.color}20`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: t.color,
                  flexShrink: 0,
                }}
              >
                {t.icon}
              </div>
              <div>
                <div style={{ fontSize: 12, fontWeight: 600, color: '#e2e8f0' }}>{t.label}</div>
                <div style={{ fontSize: 10, color: '#8892a4' }}>{t.sublabel}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Footer: Run Simulation */}
      <div style={{ padding: '12px', borderTop: '1px solid #2e3250' }}>
        <div style={{ fontSize: 10, color: '#8892a4', marginBottom: 8 }}>
          {nodes.length} node{nodes.length !== 1 ? 's' : ''} on canvas
        </div>
        <button
          onClick={runSimulation}
          disabled={nodes.length === 0}
          style={{
            width: '100%',
            padding: '9px',
            borderRadius: 8,
            background: nodes.length === 0 ? '#2e3250' : '#6366f1',
            border: 'none',
            color: nodes.length === 0 ? '#8892a4' : '#fff',
            fontSize: 13,
            fontWeight: 600,
            cursor: nodes.length === 0 ? 'not-allowed' : 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 6,
            transition: 'background 0.15s',
          }}
        >
          <FlaskConical size={14} />
          Run Simulation
        </button>
      </div>
    </div>
  );
}
