import type { NodeProps } from '@xyflow/react';
import { Play } from 'lucide-react';
import { BaseNode } from './BaseNode';
import type { StartNodeData } from '../../types/nodes';

export function StartNode({ id, selected, data }: NodeProps & { data: StartNodeData }) {
  return (
    <BaseNode
      id={id}
      selected={selected}
      hasTarget={false}
      icon={<Play size={14} />}
      label={data.title || 'Start'}
      sublabel="Entry point"
      accentColor="#22c55e"
    >
      {data.metadata?.length > 0 && (
        <div style={{ fontSize: 10, color: '#8892a4' }}>
          {data.metadata.length} metadata field{data.metadata.length !== 1 ? 's' : ''}
        </div>
      )}
    </BaseNode>
  );
}
