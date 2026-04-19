import { Plus, Trash2 } from 'lucide-react';
import type { KeyValuePair } from '../../types/nodes';

interface KeyValueEditorProps {
  pairs: KeyValuePair[];
  onChange: (pairs: KeyValuePair[]) => void;
  label?: string;
}

export function KeyValueEditor({ pairs, onChange, label = 'Custom Fields' }: KeyValueEditorProps) {
  const add = () => {
    onChange([...pairs, { id: crypto.randomUUID(), key: '', value: '' }]);
  };

  const remove = (id: string) => {
    onChange(pairs.filter((p) => p.id !== id));
  };

  const update = (id: string, field: 'key' | 'value', val: string) => {
    onChange(pairs.map((p) => (p.id === id ? { ...p, [field]: val } : p)));
  };

  const inputStyle = {
    flex: 1,
    background: '#0f1117',
    border: '1px solid #2e3250',
    borderRadius: 5,
    color: '#e2e8f0',
    fontSize: 12,
    padding: '5px 8px',
    outline: 'none',
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <span style={{ fontSize: 11, fontWeight: 600, color: '#8892a4', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
          {label}
        </span>
        <button
          type="button"
          onClick={add}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 3,
            background: '#6366f120',
            border: '1px solid #6366f140',
            borderRadius: 5,
            color: '#6366f1',
            fontSize: 11,
            padding: '3px 8px',
            cursor: 'pointer',
          }}
        >
          <Plus size={10} /> Add
        </button>
      </div>
      {pairs.map((pair) => (
        <div key={pair.id} style={{ display: 'flex', gap: 5, alignItems: 'center' }}>
          <input
            placeholder="Key"
            value={pair.key}
            onChange={(e) => update(pair.id, 'key', e.target.value)}
            style={inputStyle}
          />
          <input
            placeholder="Value"
            value={pair.value}
            onChange={(e) => update(pair.id, 'value', e.target.value)}
            style={inputStyle}
          />
          <button
            type="button"
            onClick={() => remove(pair.id)}
            style={{ background: 'transparent', border: 'none', color: '#8892a4', cursor: 'pointer', padding: 2 }}
          >
            <Trash2 size={12} />
          </button>
        </div>
      ))}
      {pairs.length === 0 && (
        <div style={{ fontSize: 11, color: '#4b5563', fontStyle: 'italic' }}>No fields added</div>
      )}
    </div>
  );
}
