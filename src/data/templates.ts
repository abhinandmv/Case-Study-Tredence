import type { Node, Edge } from '@xyflow/react';
import type { WorkflowNodeData } from '../types/nodes';

export interface WorkflowTemplate {
  id: string;
  name: string;
  description: string;
  icon: string;
  nodes: Node<WorkflowNodeData>[];
  edges: Edge[];
}

const edgeStyle = { animated: true, style: { stroke: '#6366f1', strokeWidth: 2 } };

export const TEMPLATES: WorkflowTemplate[] = [
  {
    id: 'employee_onboarding',
    name: 'Employee Onboarding',
    description: 'Full onboarding flow: document collection, IT setup, manager approval, and welcome email.',
    icon: '🧑‍💼',
    nodes: [
      {
        id: 'start-1', type: 'start', position: { x: 300, y: 40 },
        data: { type: 'start', title: 'Onboarding Start', metadata: [{ id: '1', key: 'department', value: 'Engineering' }] },
      },
      {
        id: 'task-1', type: 'task', position: { x: 200, y: 160 },
        data: { type: 'task', title: 'Collect Documents', description: 'Gather ID, address proof, and educational certificates', assignee: 'hr@company.com', dueDate: '', customFields: [{ id: '1', key: 'docs_required', value: 'ID, Address Proof, Certificates' }] },
      },
      {
        id: 'task-2', type: 'task', position: { x: 400, y: 160 },
        data: { type: 'task', title: 'IT Setup', description: 'Provision laptop, email, and access credentials', assignee: 'it@company.com', dueDate: '', customFields: [] },
      },
      {
        id: 'approval-1', type: 'approval', position: { x: 300, y: 300 },
        data: { type: 'approval', title: 'Manager Approval', approverRole: 'Manager', autoApproveThreshold: 0 },
      },
      {
        id: 'auto-1', type: 'automated', position: { x: 300, y: 420 },
        data: { type: 'automated', title: 'Send Welcome Email', actionId: 'send_email', actionParams: { to: 'new_employee@company.com', subject: 'Welcome to the team!', body: 'We are excited to have you on board.' } },
      },
      {
        id: 'end-1', type: 'end', position: { x: 300, y: 540 },
        data: { type: 'end', endMessage: 'Onboarding Complete!', showSummary: true },
      },
    ],
    edges: [
      { id: 'e1', source: 'start-1', target: 'task-1', ...edgeStyle },
      { id: 'e2', source: 'start-1', target: 'task-2', ...edgeStyle },
      { id: 'e3', source: 'task-1', target: 'approval-1', ...edgeStyle },
      { id: 'e4', source: 'task-2', target: 'approval-1', ...edgeStyle },
      { id: 'e5', source: 'approval-1', target: 'auto-1', ...edgeStyle },
      { id: 'e6', source: 'auto-1', target: 'end-1', ...edgeStyle },
    ],
  },
  {
    id: 'leave_approval',
    name: 'Leave Approval',
    description: 'Employee submits leave request, manager approves, HRIS is updated automatically.',
    icon: '📅',
    nodes: [
      {
        id: 'start-1', type: 'start', position: { x: 300, y: 40 },
        data: { type: 'start', title: 'Leave Request', metadata: [{ id: '1', key: 'type', value: 'Annual Leave' }] },
      },
      {
        id: 'task-1', type: 'task', position: { x: 300, y: 160 },
        data: { type: 'task', title: 'Submit Leave Request', description: 'Fill in dates, reason, and contact during absence', assignee: 'employee@company.com', dueDate: '', customFields: [] },
      },
      {
        id: 'approval-1', type: 'approval', position: { x: 300, y: 280 },
        data: { type: 'approval', title: 'Manager Approval', approverRole: 'Manager', autoApproveThreshold: 0 },
      },
      {
        id: 'auto-1', type: 'automated', position: { x: 180, y: 400 },
        data: { type: 'automated', title: 'Update HRIS', actionId: 'update_hris', actionParams: { employeeId: 'EMP-001', field: 'leave_balance', value: 'deduct' } },
      },
      {
        id: 'auto-2', type: 'automated', position: { x: 420, y: 400 },
        data: { type: 'automated', title: 'Notify Employee', actionId: 'send_email', actionParams: { to: 'employee@company.com', subject: 'Leave Approved', body: 'Your leave has been approved.' } },
      },
      {
        id: 'end-1', type: 'end', position: { x: 300, y: 520 },
        data: { type: 'end', endMessage: 'Leave Approved & Recorded', showSummary: false },
      },
    ],
    edges: [
      { id: 'e1', source: 'start-1', target: 'task-1', ...edgeStyle },
      { id: 'e2', source: 'task-1', target: 'approval-1', ...edgeStyle },
      { id: 'e3', source: 'approval-1', target: 'auto-1', ...edgeStyle },
      { id: 'e4', source: 'approval-1', target: 'auto-2', ...edgeStyle },
      { id: 'e5', source: 'auto-1', target: 'end-1', ...edgeStyle },
      { id: 'e6', source: 'auto-2', target: 'end-1', ...edgeStyle },
    ],
  },
  {
    id: 'document_verification',
    name: 'Document Verification',
    description: 'Employee uploads documents, system generates a PDF, HRBP verifies and approves.',
    icon: '📄',
    nodes: [
      {
        id: 'start-1', type: 'start', position: { x: 300, y: 40 },
        data: { type: 'start', title: 'Document Verification', metadata: [] },
      },
      {
        id: 'task-1', type: 'task', position: { x: 300, y: 160 },
        data: { type: 'task', title: 'Upload Documents', description: 'Employee uploads required documents to the portal', assignee: 'employee@company.com', dueDate: '', customFields: [{ id: '1', key: 'portal_link', value: 'docs.company.com' }] },
      },
      {
        id: 'auto-1', type: 'automated', position: { x: 300, y: 280 },
        data: { type: 'automated', title: 'Generate Verification PDF', actionId: 'generate_doc', actionParams: { template: 'verification_report', recipient: 'hrbp@company.com' } },
      },
      {
        id: 'approval-1', type: 'approval', position: { x: 300, y: 400 },
        data: { type: 'approval', title: 'HRBP Verification', approverRole: 'HRBP', autoApproveThreshold: 0 },
      },
      {
        id: 'auto-2', type: 'automated', position: { x: 300, y: 520 },
        data: { type: 'automated', title: 'Notify via Slack', actionId: 'send_slack', actionParams: { channel: '#hr-verifications', message: 'Document verification complete.' } },
      },
      {
        id: 'end-1', type: 'end', position: { x: 300, y: 640 },
        data: { type: 'end', endMessage: 'Documents Verified', showSummary: true },
      },
    ],
    edges: [
      { id: 'e1', source: 'start-1', target: 'task-1', ...edgeStyle },
      { id: 'e2', source: 'task-1', target: 'auto-1', ...edgeStyle },
      { id: 'e3', source: 'auto-1', target: 'approval-1', ...edgeStyle },
      { id: 'e4', source: 'approval-1', target: 'auto-2', ...edgeStyle },
      { id: 'e5', source: 'auto-2', target: 'end-1', ...edgeStyle },
    ],
  },
];
