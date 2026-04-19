import { FormField, Input } from './FormField';
import { Toggle } from './FormField';
import { useWorkflowStore } from '../../store/workflowStore';
import type { EndNodeData } from '../../types/nodes';

interface Props { nodeId: string; data: EndNodeData; }

export function EndNodeForm({ nodeId, data }: Props) {
  const { updateNodeData } = useWorkflowStore();
  const update = (patch: Partial<EndNodeData>) => updateNodeData(nodeId, patch);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      <FormField label="End Message">
        <Input
          placeholder="e.g. Onboarding Complete!"
          value={data.endMessage}
          onChange={(e) => update({ endMessage: e.target.value })}
        />
      </FormField>
      <Toggle
        label="Generate Summary Report"
        checked={data.showSummary}
        onChange={(showSummary) => update({ showSummary })}
      />
    </div>
  );
}
