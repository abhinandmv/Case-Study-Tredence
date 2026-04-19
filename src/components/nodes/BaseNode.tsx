import React from 'react';
import { Handle, Position } from '@xyflow/react';
import { Trash2, AlertCircle } from 'lucide-react';
import { useWorkflowStore } from '../../store/workflowStore';

interface BaseNodeProps {
  id: string;
  selected: boolean;
  hasSource?: boolean;
  hasTarget?: boolean;
  icon: React.ReactNode;
  label: string;
  sublabel?: string;
  accentColor: string;
  children?: React.ReactNode;
}

export function BaseNode({
  id,
  selected,
  hasSource = true,
  hasTarget = true,
  icon,
  label,
  sublabel,
  accentColor,
  children,
}: BaseNodeProps) {
  const { deleteNode, setSelectedNodeId, nodeValidationErrors } = useWorkflowStore();
  const errors = nodeValidationErrors[id] || [];
  const hasErrors = errors.length > 0;

  const borderColor = hasErrors ? '#ef4444' : selected ? accentColor : '#2e3250';
  const bgColor = hasErrors ? '#ef444410' : selected ? `${accentColor}12` : '#1e2130';
  const shadow = hasErrors
    ? '0 0 0 3px #ef444430'
    : selected
    ? `0 0 0 3px ${accentColor}30`
    : '0 2px 8px #00000040';

  return (
    <div
      onClick={() => setSelectedNodeId(id)}
      style={{
        border: `2px solid ${borderColor}`,
        background: bgColor,
        borderRadius: 12,
        minWidth: 200,
        maxWidth: 240,
        cursor: 'pointer',
        transition: 'border-color 0.15s, background 0.15s',
        boxShadow: shadow,
        position: 'relative',
      }}
    >
      {hasTarget && <Handle type="target" position={Position.Top} />}

      {/* Validation error badge */}
      {hasErrors && (
        <div
          title={errors.join('\n')}
          style={{
            position: 'absolute',
            top: -8,
            right: -8,
            width: 18,
            height: 18,
            borderRadius: '50%',
            background: '#ef4444',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 10,
            border: '2px solid #0f1117',
          }}
        >
          <AlertCircle size={10} color="#fff" />
        </div>
      )}

      <div style={{ padding: '12px 14px 10px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <div
              style={{
                width: 28,
                height: 28,
                borderRadius: 6,
                background: `${accentColor}25`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: accentColor,
                flexShrink: 0,
              }}
            >
              {icon}
            </div>
            <div>
              <div style={{ fontSize: 12, fontWeight: 600, color: '#e2e8f0', lineHeight: 1.3 }}>
                {label}
              </div>
              {sublabel && (
                <div style={{ fontSize: 10, color: '#8892a4', marginTop: 1 }}>{sublabel}</div>
              )}
            </div>
          </div>
          <button
            onClick={(e) => { e.stopPropagation(); deleteNode(id); }}
            style={{
              background: 'transparent',
              border: 'none',
              color: '#8892a4',
              cursor: 'pointer',
              padding: 2,
              borderRadius: 4,
              display: 'flex',
              alignItems: 'center',
              flexShrink: 0,
            }}
            title="Delete node"
          >
            <Trash2 size={12} />
          </button>
        </div>

        {children && (
          <div style={{ marginTop: 8, paddingTop: 8, borderTop: '1px solid #2e3250' }}>
            {children}
          </div>
        )}

        {/* Inline error message */}
        {hasErrors && (
          <div
            style={{
              marginTop: 6,
              paddingTop: 6,
              borderTop: '1px solid #ef444430',
              fontSize: 10,
              color: '#fca5a5',
              display: 'flex',
              flexDirection: 'column',
              gap: 2,
            }}
          >
            {errors.map((err, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 4 }}>
                <AlertCircle size={9} style={{ flexShrink: 0, marginTop: 1 }} />
                <span>{err}</span>
              </div>
            ))}
          </div>
        )}
      </div>

      {hasSource && <Handle type="source" position={Position.Bottom} />}
    </div>
  );
}
