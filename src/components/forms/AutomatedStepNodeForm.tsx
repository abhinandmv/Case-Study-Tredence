import { FormField, Input, Select } from './FormField';
import { useWorkflowStore } from '../../store/workflowStore';
import { useAutomations } from '../../hooks/useAutomations';
import type { AutomatedStepNodeData } from '../../types/nodes';

interface Props { nodeId: string; data: AutomatedStepNodeData; }

export function AutomatedStepNodeForm({ nodeId, data }: Props) {
  const { updateNodeData } = useWorkflowStore();
  const { automations, loading } = useAutomations();
  const update = (patch: Partial<AutomatedStepNodeData>) => updateNodeData(nodeId, patch);

  const selectedAction = automations.find((a) => a.id === data.actionId);

  const handleActionChange = (actionId: string) => {
    update({ actionId, actionParams: {} });
  };

  const handleParamChange = (param: string, value: string) => {
    update({ actionParams: { ...data.actionParams, [param]: value } });
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      <FormField label="Title">
        <Input
          placeholder="e.g. Send Welcome Email"
          value={data.title}
          onChange={(e) => update({ title: e.target.value })}
        />
      </FormField>
      <FormField label="Action">
        {loading ? (
          <div style={{ fontSize: 12, color: '#8892a4' }}>Loading actions...</div>
        ) : (
          <Select
            value={data.actionId}
            options={automations.map((a) => ({ value: a.id, label: a.label }))}
            onChange={(e) => handleActionChange(e.target.value)}
          />
        )}
      </FormField>
      {selectedAction && selectedAction.params.length > 0 && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <div style={{ fontSize: 11, fontWeight: 600, color: '#8892a4', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            Action Parameters
          </div>
          {selectedAction.params.map((param) => (
            <FormField key={param} label={param}>
              <Input
                placeholder={`Enter ${param}`}
                value={data.actionParams[param] || ''}
                onChange={(e) => handleParamChange(param, e.target.value)}
              />
            </FormField>
          ))}
        </div>
      )}
    </div>
  );
}
