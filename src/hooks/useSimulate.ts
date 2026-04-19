import { useWorkflowStore } from '../store/workflowStore';
import { simulateWorkflow } from '../api/mockApi';
import type { Node } from '@xyflow/react';
import type { WorkflowNodeData } from '../types/nodes';

export function useSimulate() {
  const {
    nodes, edges,
    setSimulationResult, setIsSimulating, setIsSandboxOpen, setNodeValidationErrors,
  } = useWorkflowStore();

  const runSimulation = async () => {
    setIsSimulating(true);
    setIsSandboxOpen(true);
    setSimulationResult(null);
    setNodeValidationErrors({});

    try {
      const result = await simulateWorkflow(
        nodes as Node<WorkflowNodeData>[],
        edges
      );

      // Build per-node error map for visual indicators on nodes
      const nodeErrors: Record<string, string[]> = {};
      result.errors.forEach((err) => {
        if (err.nodeId) {
          nodeErrors[err.nodeId] = [...(nodeErrors[err.nodeId] || []), err.message];
        }
      });
      setNodeValidationErrors(nodeErrors);
      setSimulationResult(result);
    } finally {
      setIsSimulating(false);
    }
  };

  return { runSimulation };
}
