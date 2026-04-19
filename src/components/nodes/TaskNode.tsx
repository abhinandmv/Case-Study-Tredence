import type { NodeProps } from '@xyflow/react';
import { ClipboardList, User, Calendar } from 'lucide-react';
import { BaseNode } from './BaseNode';
import type { TaskNodeData } from '../../types/nodes';

export function TaskNode({ id, selected, data }: NodeProps & { data: TaskNodeData }) {
  return (
    <BaseNode
      id={id}
      selected={selected}
      icon={<ClipboardList size={14} />}
      label={data.title || 'Task'}
      sublabel="Human task"
      accentColor="#6366f1"
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
        {data.assignee && (
          <div style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 10, color: '#8892a4' }}>
            <User size={10} />
            <span>{data.assignee}</span>
          </div>
        )}
        {data.dueDate && (
          <div style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 10, color: '#8892a4' }}>
            <Calendar size={10} />
            <span>{data.dueDate}</span>
          </div>
        )}
        {data.description && (
          <div style={{ fontSize: 10, color: '#6b7280', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', maxWidth: 180 }}>
            {data.description}
          </div>
        )}
      </div>
    </BaseNode>
  );
}
