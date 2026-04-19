import { useState } from 'react';
import { X, Play, ClipboardList, ShieldCheck, Zap, Flag, History, RotateCcw, ChevronDown, ChevronUp } from 'lucide-react';
import { useWorkflowStore } from '../../store/workflowStore';
import { StartNodeForm } from './StartNodeForm';
import { TaskNodeForm } from './TaskNodeForm';
import { ApprovalNodeForm } from './ApprovalNodeForm';
import { AutomatedStepNodeForm } from './AutomatedStepNodeForm';
import { EndNodeForm } from './EndNodeForm';
import type { WorkflowNodeData } from '../../types/nodes';

const NODE_META: Record<string, { label: string; color: string; icon: React.ReactNode }> = {
  start:     { label: 'Start Node',         color: '#22c55e', icon: <Play size={14} /> },
  task:      { label: 'Task Node',           color: '#6366f1', icon: <ClipboardList size={14} /> },
  approval:  { label: 'Approval Node',       color: '#f59e0b', icon: <ShieldCheck size={14} /> },
  automated: { label: 'Automated Step Node', color: '#06b6d4', icon: <Zap size={14} /> },
  end:       { label: 'End Node',            color: '#ef4444', icon: <Flag size={14} /> },
};

function getNodeLabel(data: WorkflowNodeData): string {
  if (data.type === 'end') return data.endMessage || 'End';
  return (data as { title?: string }).title || data.type;
}

export function NodeFormPanel() {
  const { nodes, selectedNodeId, setSelectedNodeId, nodeHistory, restoreNodeVersion } = useWorkflowStore();
  const [historyOpen, setHistoryOpen] = useState(false);

  const node = nodes.find((n) => n.id === selectedNodeId);
  if (!node) return null;

  const data = node.data as WorkflowNodeData;
  const meta = NODE_META[data.type];
  const history = (nodeHistory[node.id] || []).slice().reverse(); // newest first

  return (
    <div
      style={{
        width: 280,
        background: '#1a1d27',
        borderLeft: '1px solid #2e3250',
        display: 'flex',
        flexDirection: 'column',
        flexShrink: 0,
        overflowY: 'auto',
      }}
      className="scrollbar-thin"
    >
      {/* Header */}
      <div
        style={{
          padding: '14px 16px',
          borderBottom: '1px solid #2e3250',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexShrink: 0,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <div
            style={{
              width: 26,
              height: 26,
              borderRadius: 6,
              background: `${meta.color}20`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: meta.color,
            }}
          >
            {meta.icon}
          </div>
          <div>
            <div style={{ fontSize: 12, fontWeight: 700, color: '#e2e8f0' }}>{meta.label}</div>
            <div style={{ fontSize: 10, color: '#8892a4' }}>Configure properties</div>
          </div>
        </div>
        <button
          onClick={() => setSelectedNodeId(null)}
          style={{ background: 'transparent', border: 'none', color: '#8892a4', cursor: 'pointer', padding: 4 }}
        >
          <X size={14} />
        </button>
      </div>

      {/* Form */}
      <div style={{ padding: '16px', flex: 1 }}>
        {data.type === 'start'     && <StartNodeForm nodeId={node.id} data={data} />}
        {data.type === 'task'      && <TaskNodeForm nodeId={node.id} data={data} />}
        {data.type === 'approval'  && <ApprovalNodeForm nodeId={node.id} data={data} />}
        {data.type === 'automated' && <AutomatedStepNodeForm nodeId={node.id} data={data} />}
        {data.type === 'end'       && <EndNodeForm nodeId={node.id} data={data} />}
      </div>

      {/* Version History */}
      <div style={{ borderTop: '1px solid #2e3250', flexShrink: 0 }}>
        <button
          onClick={() => setHistoryOpen((v) => !v)}
          style={{
            width: '100%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '10px 16px',
            background: 'transparent',
            border: 'none',
            color: '#8892a4',
            cursor: 'pointer',
            fontSize: 11,
            fontWeight: 600,
            textTransform: 'uppercase',
            letterSpacing: '0.06em',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <History size={12} />
            Version History
            {history.length > 0 && (
              <span style={{ background: '#6366f120', color: '#6366f1', borderRadius: 10, padding: '1px 6px', fontSize: 10 }}>
                {history.length}
              </span>
            )}
          </div>
          {historyOpen ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
        </button>

        {historyOpen && (
          <div style={{ padding: '0 12px 12px', display: 'flex', flexDirection: 'column', gap: 6 }}>
            {history.length === 0 ? (
              <div style={{ fontSize: 11, color: '#4b5563', fontStyle: 'italic', padding: '4px 0' }}>
                No history yet — changes will appear here
              </div>
            ) : (
              history.map((entry) => (
                <div
                  key={entry.version}
                  style={{
                    padding: '8px 10px',
                    borderRadius: 7,
                    border: '1px solid #2e3250',
                    background: '#1e2130',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 8,
                  }}
                >
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: 11, fontWeight: 600, color: '#e2e8f0', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      v{entry.version} — {getNodeLabel(entry.data)}
                    </div>
                    <div style={{ fontSize: 10, color: '#8892a4', marginTop: 2 }}>
                      {new Date(entry.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
                    </div>
                  </div>
                  <button
                    title="Restore this version"
                    onClick={() => restoreNodeVersion(node.id, entry.version)}
                    style={{
                      background: '#6366f120',
                      border: '1px solid #6366f140',
                      borderRadius: 5,
                      color: '#6366f1',
                      cursor: 'pointer',
                      padding: '4px 6px',
                      display: 'flex',
                      alignItems: 'center',
                      flexShrink: 0,
                    }}
                  >
                    <RotateCcw size={11} />
                  </button>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
}
