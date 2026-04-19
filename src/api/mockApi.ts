import type { AutomationAction, SimulationResult, SimulationStep, ValidationError } from '../types/nodes';
import type { Node, Edge } from '@xyflow/react';
import type { WorkflowNodeData, NodeType } from '../types/nodes';

// Simulated network delay
const delay = (ms: number) => new Promise((res) => setTimeout(res, ms));

export async function getAutomations(): Promise<AutomationAction[]> {
  await delay(300);
  return [
    { id: 'send_email', label: 'Send Email', params: ['to', 'subject', 'body'] },
    { id: 'generate_doc', label: 'Generate Document', params: ['template', 'recipient'] },
    { id: 'send_slack', label: 'Send Slack Notification', params: ['channel', 'message'] },
    { id: 'create_ticket', label: 'Create Jira Ticket', params: ['project', 'summary', 'assignee'] },
    { id: 'update_hris', label: 'Update HRIS Record', params: ['employeeId', 'field', 'value'] },
    { id: 'trigger_webhook', label: 'Trigger Webhook', params: ['url', 'payload'] },
  ];
}

function validateWorkflow(
  nodes: Node<WorkflowNodeData>[],
  edges: Edge[]
): ValidationError[] {
  const errors: ValidationError[] = [];

  const startNodes = nodes.filter((n) => n.data.type === 'start');
  const endNodes = nodes.filter((n) => n.data.type === 'end');

  if (startNodes.length === 0) {
    errors.push({ message: 'Workflow must have a Start node', severity: 'error' });
  }
  if (startNodes.length > 1) {
    errors.push({ message: 'Workflow can only have one Start node', severity: 'error' });
  }
  if (endNodes.length === 0) {
    errors.push({ message: 'Workflow must have an End node', severity: 'error' });
  }

  const connectedNodeIds = new Set([
    ...edges.map((e) => e.source),
    ...edges.map((e) => e.target),
  ]);

  nodes.forEach((node) => {
    if (node.data.type !== 'start' && node.data.type !== 'end') {
      if (!connectedNodeIds.has(node.id)) {
        errors.push({
          nodeId: node.id,
          message: `Node "${(node.data as { title?: string }).title || node.id}" is not connected`,
          severity: 'warning',
        });
      }
    }
  });

  // Cycle detection (DFS)
  const adj: Record<string, string[]> = {};
  nodes.forEach((n) => { adj[n.id] = []; });
  edges.forEach((e) => { adj[e.source]?.push(e.target); });

  const visited = new Set<string>();
  const inStack = new Set<string>();

  function dfs(nodeId: string): boolean {
    visited.add(nodeId);
    inStack.add(nodeId);
    for (const neighbor of (adj[nodeId] || [])) {
      if (!visited.has(neighbor) && dfs(neighbor)) return true;
      if (inStack.has(neighbor)) return true;
    }
    inStack.delete(nodeId);
    return false;
  }

  nodes.forEach((n) => {
    if (!visited.has(n.id) && dfs(n.id)) {
      errors.push({ message: 'Workflow contains a cycle — execution loop detected', severity: 'error' });
    }
  });

  return errors;
}

function topologicalSort(nodes: Node<WorkflowNodeData>[], edges: Edge[]): Node<WorkflowNodeData>[] {
  const adj: Record<string, string[]> = {};
  const inDegree: Record<string, number> = {};

  nodes.forEach((n) => { adj[n.id] = []; inDegree[n.id] = 0; });
  edges.forEach((e) => {
    adj[e.source]?.push(e.target);
    inDegree[e.target] = (inDegree[e.target] || 0) + 1;
  });

  const queue = nodes.filter((n) => inDegree[n.id] === 0);
  const sorted: Node<WorkflowNodeData>[] = [];

  while (queue.length > 0) {
    const node = queue.shift()!;
    sorted.push(node);
    for (const neighborId of adj[node.id]) {
      inDegree[neighborId]--;
      if (inDegree[neighborId] === 0) {
        const neighbor = nodes.find((n) => n.id === neighborId);
        if (neighbor) queue.push(neighbor);
      }
    }
  }

  return sorted;
}

function getNodeTitle(data: WorkflowNodeData): string {
  if (data.type === 'end') return data.endMessage || 'End';
  return (data as { title?: string }).title || data.type;
}

function getStepMessage(data: WorkflowNodeData): string {
  switch (data.type) {
    case 'start': return `Workflow initiated: "${data.title}"`;
    case 'task': return `Task assigned to ${data.assignee || 'Unassigned'}: "${data.title}"`;
    case 'approval': return `Awaiting approval from ${data.approverRole} (threshold: ${data.autoApproveThreshold}%)`;
    case 'automated': return `Executing automation: "${data.actionId || 'No action selected'}"`;
    case 'end': return `Workflow completed. ${data.endMessage || ''}`;
    default: return 'Processing...';
  }
}

export async function simulateWorkflow(
  nodes: Node<WorkflowNodeData>[],
  edges: Edge[]
): Promise<SimulationResult> {
  await delay(800);

  const errors = validateWorkflow(nodes, edges);
  const hasBlockingErrors = errors.some((e) => e.severity === 'error');

  if (hasBlockingErrors) {
    return { success: false, steps: [], errors, duration: 0 };
  }

  const sorted = topologicalSort(nodes, edges);
  const steps: SimulationStep[] = [];
  const start = Date.now();

  for (let i = 0; i < sorted.length; i++) {
    const node = sorted[i];
    const nodeType = node.data.type as NodeType;
    steps.push({
      nodeId: node.id,
      nodeType,
      title: getNodeTitle(node.data),
      status: 'completed',
      message: getStepMessage(node.data),
      timestamp: new Date(start + i * 150).toISOString(),
    });
  }

  return {
    success: true,
    steps,
    errors,
    duration: sorted.length * 150,
  };
}
