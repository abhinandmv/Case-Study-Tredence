import type { NodeProps } from '@xyflow/react';
import { Zap } from 'lucide-react';
import { BaseNode } from './BaseNode';
import type { AutomatedStepNodeData } from '../../types/nodes';

export function AutomatedStepNode({ id, selected, data }: NodeProps & { data: AutomatedStepNodeData }) {
  return (
    <BaseNode
      id={id}
      selected={selected}
      icon={<Zap size={14} />}
      label={data.title || 'Automated Step'}
      sublabel="System action"
      accentColor="#06b6d4"
    >
      {data.actionId && (
        <div style={{ fontSize: 10, color: '#8892a4' }}>
          Action: <span style={{ color: '#06b6d4' }}>{data.actionId}</span>
        </div>
      )}
    </BaseNode>
  );
}
