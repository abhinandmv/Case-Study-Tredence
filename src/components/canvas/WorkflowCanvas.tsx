import { useCallback, useRef } from 'react';
import {
  ReactFlow,
  Background,
  Controls,
  MiniMap,
  BackgroundVariant,
} from '@xyflow/react';
import type { Node } from '@xyflow/react';
import { useWorkflowStore } from '../../store/workflowStore';
import { StartNode } from '../nodes/StartNode';
import { TaskNode } from '../nodes/TaskNode';
import { ApprovalNode } from '../nodes/ApprovalNode';
import { AutomatedStepNode } from '../nodes/AutomatedStepNode';
import { EndNode } from '../nodes/EndNode';
import type { WorkflowNodeData, NodeType } from '../../types/nodes';

const nodeTypes = {
  start: StartNode,
  task: TaskNode,
  approval: ApprovalNode,
  automated: AutomatedStepNode,
  end: EndNode,
};

function getDefaultData(type: NodeType): WorkflowNodeData {
  switch (type) {
    case 'start':     return { type, title: 'Start', metadata: [] };
    case 'task':      return { type, title: 'New Task', description: '', assignee: '', dueDate: '', customFields: [] };
    case 'approval':  return { type, title: 'Approval', approverRole: 'Manager', autoApproveThreshold: 0 };
    case 'automated': return { type, title: 'Automated Step', actionId: '', actionParams: {} };
    case 'end':       return { type, endMessage: 'Workflow Complete', showSummary: false };
  }
}

export function WorkflowCanvas() {
  const {
    nodes, edges,
    onNodesChange, onEdgesChange, onConnect,
    addNode, setSelectedNodeId,
  } = useWorkflowStore();

  const reactFlowWrapper = useRef<HTMLDivElement>(null);

  const onDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      const type = e.dataTransfer.getData('application/reactflow-type') as NodeType;
      if (!type) return;

      const bounds = reactFlowWrapper.current?.getBoundingClientRect();
      if (!bounds) return;

      const position = {
        x: e.clientX - bounds.left - 100,
        y: e.clientY - bounds.top - 40,
      };

      const newNode: Node<WorkflowNodeData> = {
        id: `${type}-${Date.now()}`,
        type,
        position,
        data: getDefaultData(type),
      };

      addNode(newNode);
      setSelectedNodeId(newNode.id);
    },
    [addNode, setSelectedNodeId]
  );

  const onDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
  };

  return (
    <div ref={reactFlowWrapper} style={{ flex: 1, position: 'relative' }}>
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        onDrop={onDrop}
        onDragOver={onDragOver}
        nodeTypes={nodeTypes}
        onPaneClick={() => setSelectedNodeId(null)}
        fitView
        deleteKeyCode="Delete"
      >
        <Background
          variant={BackgroundVariant.Dots}
          gap={20}
          size={1}
          color="#2e3250"
        />
        <Controls />
        <MiniMap
          nodeColor={(node) => {
            const colorMap: Record<string, string> = {
              start: '#22c55e',
              task: '#6366f1',
              approval: '#f59e0b',
              automated: '#06b6d4',
              end: '#ef4444',
            };
            return colorMap[node.type || ''] || '#2e3250';
          }}
          maskColor="#0f111780"
        />
      </ReactFlow>

      {nodes.length === 0 && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            pointerEvents: 'none',
          }}
        >
          <div style={{ fontSize: 40, marginBottom: 12 }}>⟶</div>
          <div style={{ fontSize: 16, fontWeight: 600, color: '#4b5563' }}>Drag nodes from the sidebar</div>
          <div style={{ fontSize: 13, color: '#374151', marginTop: 4 }}>to start building your workflow</div>
        </div>
      )}
    </div>
  );
}
