import type { NodeProps } from '@xyflow/react';
import { ShieldCheck, Users } from 'lucide-react';
import { BaseNode } from './BaseNode';
import type { ApprovalNodeData } from '../../types/nodes';

export function ApprovalNode({ id, selected, data }: NodeProps & { data: ApprovalNodeData }) {
  return (
    <BaseNode
      id={id}
      selected={selected}
      icon={<ShieldCheck size={14} />}
      label={data.title || 'Approval'}
      sublabel="Approval step"
      accentColor="#f59e0b"
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
        {data.approverRole && (
          <div style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 10, color: '#8892a4' }}>
            <Users size={10} />
            <span>{data.approverRole}</span>
          </div>
        )}
        {data.autoApproveThreshold > 0 && (
          <div style={{ fontSize: 10, color: '#6b7280' }}>
            Auto-approve: {data.autoApproveThreshold}%
          </div>
        )}
      </div>
    </BaseNode>
  );
}
