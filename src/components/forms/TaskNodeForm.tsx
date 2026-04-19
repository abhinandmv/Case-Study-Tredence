import { FormField, Input, Textarea } from './FormField';
import { KeyValueEditor } from './KeyValueEditor';
import { useWorkflowStore } from '../../store/workflowStore';
import type { TaskNodeData } from '../../types/nodes';

interface Props { nodeId: string; data: TaskNodeData; }

export function TaskNodeForm({ nodeId, data }: Props) {
  const { updateNodeData } = useWorkflowStore();
  const update = (patch: Partial<TaskNodeData>) => updateNodeData(nodeId, patch);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      <FormField label="Title" required>
        <Input
          placeholder="e.g. Collect Documents"
          value={data.title}
          onChange={(e) => update({ title: e.target.value })}
        />
      </FormField>
      <FormField label="Description">
        <Textarea
          placeholder="Describe what this task involves..."
          value={data.description}
          onChange={(e) => update({ description: e.target.value })}
        />
      </FormField>
      <FormField label="Assignee">
        <Input
          placeholder="e.g. hr@company.com"
          value={data.assignee}
          onChange={(e) => update({ assignee: e.target.value })}
        />
      </FormField>
      <FormField label="Due Date">
        <Input
          type="date"
          value={data.dueDate}
          onChange={(e) => update({ dueDate: e.target.value })}
          style={{ colorScheme: 'dark' }}
        />
      </FormField>
      <KeyValueEditor
        label="Custom Fields"
        pairs={data.customFields}
        onChange={(customFields) => update({ customFields })}
      />
    </div>
  );
}
