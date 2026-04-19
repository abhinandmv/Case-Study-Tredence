import type { NodeProps } from '@xyflow/react';
import { Flag } from 'lucide-react';
import { BaseNode } from './BaseNode';
import type { EndNodeData } from '../../types/nodes';

export function EndNode({ id, selected, data }: NodeProps & { data: EndNodeData }) {
  return (
    <BaseNode
      id={id}
      selected={selected}
      hasSource={false}
      icon={<Flag size={14} />}
      label={data.endMessage || 'End'}
      sublabel="Workflow complete"
      accentColor="#ef4444"
    >
      {data.showSummary && (
        <div style={{ fontSize: 10, color: '#8892a4' }}>
          Summary report enabled
        </div>
      )}
    </BaseNode>
  );
}
