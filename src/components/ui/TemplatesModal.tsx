import { X } from 'lucide-react';
import { TEMPLATES } from '../../data/templates';
import { useWorkflowStore } from '../../store/workflowStore';
import type { Node, Edge } from '@xyflow/react';
import type { WorkflowNodeData } from '../../types/nodes';

interface Props {
  onClose: () => void;
}

export function TemplatesModal({ onClose }: Props) {
  const { loadTemplate } = useWorkflowStore();

  const handleLoad = (nodes: Node<WorkflowNodeData>[], edges: Edge[]) => {
    loadTemplate(nodes, edges);
    onClose();
  };

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        background: '#00000070',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 1000,
        backdropFilter: 'blur(4px)',
      }}
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          background: '#1a1d27',
          border: '1px solid #2e3250',
          borderRadius: 14,
          width: 580,
          maxWidth: '95vw',
          boxShadow: '0 20px 60px #00000080',
        }}
      >
        {/* Header */}
        <div style={{ padding: '18px 20px', borderBottom: '1px solid #2e3250', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <div style={{ fontSize: 15, fontWeight: 700, color: '#e2e8f0' }}>Workflow Templates</div>
            <div style={{ fontSize: 11, color: '#8892a4', marginTop: 2 }}>Start from a pre-built workflow</div>
          </div>
          <button onClick={onClose} style={{ background: 'transparent', border: 'none', color: '#8892a4', cursor: 'pointer', padding: 4 }}>
            <X size={16} />
          </button>
        </div>

        {/* Template cards */}
        <div style={{ padding: '16px 20px 20px', display: 'flex', flexDirection: 'column', gap: 10 }}>
          {TEMPLATES.map((t) => (
            <div
              key={t.id}
              onClick={() => handleLoad(t.nodes as Node<WorkflowNodeData>[], t.edges)}
              style={{
                display: 'flex',
                gap: 14,
                padding: '14px 16px',
                borderRadius: 10,
                border: '1px solid #2e3250',
                background: '#1e2130',
                cursor: 'pointer',
                transition: 'border-color 0.15s, background 0.15s',
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLDivElement).style.borderColor = '#6366f1';
                (e.currentTarget as HTMLDivElement).style.background = '#6366f110';
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLDivElement).style.borderColor = '#2e3250';
                (e.currentTarget as HTMLDivElement).style.background = '#1e2130';
              }}
            >
              <div style={{ fontSize: 28, lineHeight: 1, flexShrink: 0 }}>{t.icon}</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 13, fontWeight: 600, color: '#e2e8f0', marginBottom: 4 }}>{t.name}</div>
                <div style={{ fontSize: 12, color: '#8892a4', lineHeight: 1.5 }}>{t.description}</div>
                <div style={{ marginTop: 8, display: 'flex', gap: 6 }}>
                  <span style={{ fontSize: 10, background: '#6366f120', color: '#6366f1', padding: '2px 7px', borderRadius: 4 }}>
                    {t.nodes.length} nodes
                  </span>
                  <span style={{ fontSize: 10, background: '#6366f120', color: '#6366f1', padding: '2px 7px', borderRadius: 4 }}>
                    {t.edges.length} connections
                  </span>
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', color: '#6366f1', fontSize: 18, flexShrink: 0 }}>›</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
