import { FormField, Input, Select } from './FormField';
import { useWorkflowStore } from '../../store/workflowStore';
import type { ApprovalNodeData, ApproverRole } from '../../types/nodes';

const ROLES: { value: ApproverRole; label: string }[] = [
  { value: 'Manager', label: 'Manager' },
  { value: 'HRBP', label: 'HRBP' },
  { value: 'Director', label: 'Director' },
  { value: 'CEO', label: 'CEO' },
];

interface Props { nodeId: string; data: ApprovalNodeData; }

export function ApprovalNodeForm({ nodeId, data }: Props) {
  const { updateNodeData } = useWorkflowStore();
  const update = (patch: Partial<ApprovalNodeData>) => updateNodeData(nodeId, patch);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      <FormField label="Title">
        <Input
          placeholder="e.g. Manager Approval"
          value={data.title}
          onChange={(e) => update({ title: e.target.value })}
        />
      </FormField>
      <FormField label="Approver Role">
        <Select
          value={data.approverRole}
          options={ROLES}
          onChange={(e) => update({ approverRole: e.target.value as ApproverRole })}
        />
      </FormField>
      <FormField label="Auto-Approve Threshold (%)">
        <Input
          type="number"
          min={0}
          max={100}
          placeholder="0"
          value={data.autoApproveThreshold}
          onChange={(e) => update({ autoApproveThreshold: Number(e.target.value) })}
        />
      </FormField>
    </div>
  );
}
