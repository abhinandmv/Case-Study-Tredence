import { FormField, Input } from './FormField';
import { KeyValueEditor } from './KeyValueEditor';
import { useWorkflowStore } from '../../store/workflowStore';
import type { StartNodeData } from '../../types/nodes';

interface Props { nodeId: string; data: StartNodeData; }

export function StartNodeForm({ nodeId, data }: Props) {
  const { updateNodeData } = useWorkflowStore();
  const update = (patch: Partial<StartNodeData>) => updateNodeData(nodeId, patch);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      <FormField label="Start Title" required>
        <Input
          placeholder="e.g. Onboarding Start"
          value={data.title}
          onChange={(e) => update({ title: e.target.value })}
        />
      </FormField>
      <KeyValueEditor
        label="Metadata"
        pairs={data.metadata}
        onChange={(metadata) => update({ metadata })}
      />
    </div>
  );
}
