import { useState, useRef } from 'react';
import { Undo2, Redo2, LayoutDashboard, Download, Upload, LayoutTemplate } from 'lucide-react';
import { useUndoRedo } from '../../hooks/useUndoRedo';
import { useAutoLayout } from '../../hooks/useAutoLayout';
import { useWorkflowStore } from '../../store/workflowStore';
import { TemplatesModal } from '../ui/TemplatesModal';
import type { Node, Edge } from '@xyflow/react';
import type { WorkflowNodeData } from '../../types/nodes';

function ToolbarBtn({
  onClick, disabled, title, children, active,
}: {
  onClick?: () => void;
  disabled?: boolean;
  title: string;
  children: React.ReactNode;
  active?: boolean;
}) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      title={title}
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 5,
        padding: '5px 10px',
        borderRadius: 6,
        border: `1px solid ${active ? '#6366f1' : '#2e3250'}`,
        background: active ? '#6366f120' : 'transparent',
        color: disabled ? '#4b5563' : active ? '#6366f1' : '#8892a4',
        fontSize: 12,
        cursor: disabled ? 'not-allowed' : 'pointer',
        transition: 'all 0.15s',
        whiteSpace: 'nowrap',
      }}
      onMouseEnter={(e) => {
        if (!disabled) {
          (e.currentTarget as HTMLButtonElement).style.borderColor = '#6366f1';
          (e.currentTarget as HTMLButtonElement).style.color = '#e2e8f0';
        }
      }}
      onMouseLeave={(e) => {
        if (!disabled) {
          (e.currentTarget as HTMLButtonElement).style.borderColor = active ? '#6366f1' : '#2e3250';
          (e.currentTarget as HTMLButtonElement).style.color = disabled ? '#4b5563' : active ? '#6366f1' : '#8892a4';
        }
      }}
    >
      {children}
    </button>
  );
}

function Divider() {
  return <div style={{ width: 1, height: 20, background: '#2e3250', margin: '0 2px' }} />;
}

export function Toolbar() {
  const [showTemplates, setShowTemplates] = useState(false);
  const { undo, redo, canUndo, canRedo } = useUndoRedo();
  const { runLayout } = useAutoLayout();
  const { exportJSON, importJSON, nodes } = useWorkflowStore();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const parsed = JSON.parse(ev.target?.result as string);
        if (parsed.nodes && parsed.edges) {
          importJSON(parsed.nodes as Node<WorkflowNodeData>[], parsed.edges as Edge[]);
        } else {
          alert('Invalid workflow JSON: missing nodes or edges.');
        }
      } catch {
        alert('Failed to parse JSON file.');
      }
    };
    reader.readAsText(file);
    // Reset so same file can be re-imported
    e.target.value = '';
  };

  return (
    <>
      <div
        style={{
          height: 46,
          background: '#1a1d27',
          borderBottom: '1px solid #2e3250',
          display: 'flex',
          alignItems: 'center',
          padding: '0 14px',
          gap: 6,
          flexShrink: 0,
        }}
      >
        {/* App title */}
        <div style={{ fontSize: 13, fontWeight: 700, color: '#e2e8f0', marginRight: 8 }}>
          HR Workflow
        </div>

        <Divider />

        {/* Templates */}
        <ToolbarBtn title="Load a pre-built template" onClick={() => setShowTemplates(true)}>
          <LayoutTemplate size={13} /> Templates
        </ToolbarBtn>

        <Divider />

        {/* Undo / Redo */}
        <ToolbarBtn title="Undo (Ctrl+Z)" onClick={undo} disabled={!canUndo}>
          <Undo2 size={13} /> Undo
        </ToolbarBtn>
        <ToolbarBtn title="Redo (Ctrl+Y)" onClick={redo} disabled={!canRedo}>
          <Redo2 size={13} /> Redo
        </ToolbarBtn>

        <Divider />

        {/* Auto-layout */}
        <ToolbarBtn title="Auto-arrange nodes" onClick={runLayout} disabled={nodes.length === 0}>
          <LayoutDashboard size={13} /> Auto-layout
        </ToolbarBtn>

        <Divider />

        {/* Export */}
        <ToolbarBtn title="Export workflow as JSON" onClick={exportJSON} disabled={nodes.length === 0}>
          <Download size={13} /> Export JSON
        </ToolbarBtn>

        {/* Import */}
        <ToolbarBtn title="Import workflow from JSON" onClick={() => fileInputRef.current?.click()}>
          <Upload size={13} /> Import JSON
        </ToolbarBtn>
        <input
          ref={fileInputRef}
          type="file"
          accept=".json,application/json"
          style={{ display: 'none' }}
          onChange={handleImport}
        />
      </div>

      {showTemplates && <TemplatesModal onClose={() => setShowTemplates(false)} />}
    </>
  );
}
