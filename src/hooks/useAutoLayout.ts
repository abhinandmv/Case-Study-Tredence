import dagre from '@dagrejs/dagre';
import { useReactFlow } from '@xyflow/react';
import { useWorkflowStore } from '../store/workflowStore';

const NODE_WIDTH = 240;
const NODE_HEIGHT = 90;

export function useAutoLayout() {
  const { nodes, edges, onNodesChange } = useWorkflowStore();
  const { fitView } = useReactFlow();

  const runLayout = () => {
    if (nodes.length === 0) return;

    const g = new dagre.graphlib.Graph();
    g.setDefaultEdgeLabel(() => ({}));
    g.setGraph({ rankdir: 'TB', nodesep: 60, ranksep: 80 });

    nodes.forEach((node) => {
      g.setNode(node.id, { width: NODE_WIDTH, height: NODE_HEIGHT });
    });

    edges.forEach((edge) => {
      g.setEdge(edge.source, edge.target);
    });

    dagre.layout(g);

    const positionChanges = nodes.map((node) => {
      const { x, y } = g.node(node.id);
      return {
        type: 'position' as const,
        id: node.id,
        position: {
          x: x - NODE_WIDTH / 2,
          y: y - NODE_HEIGHT / 2,
        },
      };
    });

    onNodesChange(positionChanges);

    setTimeout(() => fitView({ padding: 0.2, duration: 400 }), 50);
  };

  return { runLayout };
}
