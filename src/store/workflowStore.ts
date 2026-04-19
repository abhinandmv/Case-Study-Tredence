import { create } from 'zustand';
import { temporal } from 'zundo';
import {
  addEdge,
  applyNodeChanges,
  applyEdgeChanges,
} from '@xyflow/react';
import type {
  Node,
  Edge,
  OnNodesChange,
  OnEdgesChange,
  OnConnect,
} from '@xyflow/react';
import type { WorkflowNodeData, SimulationResult, ValidationError } from '../types/nodes';

export interface NodeHistoryEntry {
  data: WorkflowNodeData;
  timestamp: string;
  version: number;
}

interface WorkflowState {
  nodes: Node<WorkflowNodeData>[];
  edges: Edge[];
  selectedNodeId: string | null;
  simulationResult: SimulationResult | null;
  isSimulating: boolean;
  isSandboxOpen: boolean;
  validationErrors: ValidationError[];
  nodeValidationErrors: Record<string, string[]>;
  nodeHistory: Record<string, NodeHistoryEntry[]>;

  onNodesChange: OnNodesChange<Node<WorkflowNodeData>>;
  onEdgesChange: OnEdgesChange;
  onConnect: OnConnect;

  addNode: (node: Node<WorkflowNodeData>) => void;
  updateNodeData: (nodeId: string, data: Partial<WorkflowNodeData>, skipHistory?: boolean) => void;
  deleteNode: (nodeId: string) => void;
  setSelectedNodeId: (id: string | null) => void;
  setSimulationResult: (result: SimulationResult | null) => void;
  setIsSimulating: (val: boolean) => void;
  setIsSandboxOpen: (val: boolean) => void;
  setValidationErrors: (errors: ValidationError[]) => void;
  setNodeValidationErrors: (errors: Record<string, string[]>) => void;
  restoreNodeVersion: (nodeId: string, version: number) => void;
  loadTemplate: (nodes: Node<WorkflowNodeData>[], edges: Edge[]) => void;
  exportJSON: () => void;
  importJSON: (nodes: Node<WorkflowNodeData>[], edges: Edge[]) => void;
}

export const useWorkflowStore = create<WorkflowState>()(
  temporal(
    (set, get) => ({
      nodes: [],
      edges: [],
      selectedNodeId: null,
      simulationResult: null,
      isSimulating: false,
      isSandboxOpen: false,
      validationErrors: [],
      nodeValidationErrors: {},
      nodeHistory: {},

      onNodesChange: (changes) =>
        set((state) => ({
          nodes: applyNodeChanges(changes, state.nodes) as Node<WorkflowNodeData>[],
        })),

      onEdgesChange: (changes) =>
        set((state) => ({
          edges: applyEdgeChanges(changes, state.edges),
        })),

      onConnect: (connection) =>
        set((state) => ({
          edges: addEdge(
            { ...connection, animated: true, style: { stroke: '#6366f1', strokeWidth: 2 } },
            state.edges
          ),
        })),

      addNode: (node) =>
        set((state) => ({ nodes: [...state.nodes, node] })),

      updateNodeData: (nodeId, data, skipHistory = false) =>
        set((state) => {
          const existing = state.nodes.find((n) => n.id === nodeId);
          if (!existing) return {};

          let nodeHistory = state.nodeHistory;
          if (!skipHistory) {
            const prev = state.nodeHistory[nodeId] || [];
            const entry: NodeHistoryEntry = {
              data: { ...existing.data } as WorkflowNodeData,
              timestamp: new Date().toISOString(),
              version: prev.length + 1,
            };
            // Keep last 20 versions per node
            nodeHistory = {
              ...state.nodeHistory,
              [nodeId]: [...prev.slice(-19), entry],
            };
          }

          return {
            nodes: state.nodes.map((n) =>
              n.id === nodeId
                ? { ...n, data: { ...n.data, ...data } as WorkflowNodeData }
                : n
            ),
            nodeHistory,
          };
        }),

      deleteNode: (nodeId) =>
        set((state) => {
          const { [nodeId]: _, ...remainingHistory } = state.nodeHistory;
          const { [nodeId]: __, ...remainingErrors } = state.nodeValidationErrors;
          return {
            nodes: state.nodes.filter((n) => n.id !== nodeId),
            edges: state.edges.filter(
              (e) => e.source !== nodeId && e.target !== nodeId
            ),
            selectedNodeId: state.selectedNodeId === nodeId ? null : state.selectedNodeId,
            nodeHistory: remainingHistory,
            nodeValidationErrors: remainingErrors,
          };
        }),

      setSelectedNodeId: (id) => set({ selectedNodeId: id }),
      setSimulationResult: (result) => set({ simulationResult: result }),
      setIsSimulating: (val) => set({ isSimulating: val }),
      setIsSandboxOpen: (val) => set({ isSandboxOpen: val }),
      setValidationErrors: (errors) => set({ validationErrors: errors }),
      setNodeValidationErrors: (errors) => set({ nodeValidationErrors: errors }),

      restoreNodeVersion: (nodeId, version) => {
        const state = get();
        const history = state.nodeHistory[nodeId] || [];
        const entry = history.find((h) => h.version === version);
        if (!entry) return;
        set((s) => ({
          nodes: s.nodes.map((n) =>
            n.id === nodeId ? { ...n, data: entry.data } : n
          ),
        }));
      },

      loadTemplate: (nodes, edges) =>
        set({
          nodes,
          edges,
          selectedNodeId: null,
          simulationResult: null,
          nodeHistory: {},
          nodeValidationErrors: {},
          validationErrors: [],
        }),

      exportJSON: () => {
        const { nodes, edges } = get();
        const data = JSON.stringify({ nodes, edges }, null, 2);
        const blob = new Blob([data], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `workflow-${Date.now()}.json`;
        a.click();
        URL.revokeObjectURL(url);
      },

      importJSON: (nodes, edges) =>
        set({
          nodes,
          edges,
          selectedNodeId: null,
          simulationResult: null,
          nodeHistory: {},
          nodeValidationErrors: {},
          validationErrors: [],
        }),
    }),
    {
      // Only track nodes + edges in undo/redo history
      partialize: (state) => ({ nodes: state.nodes, edges: state.edges }),
      limit: 50,
    }
  )
);
