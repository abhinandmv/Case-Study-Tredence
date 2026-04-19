import { X, CheckCircle, XCircle, AlertTriangle, Loader, Clock } from 'lucide-react';
import { useWorkflowStore } from '../../store/workflowStore';
import type { SimulationStep, ValidationError } from '../../types/nodes';

const NODE_TYPE_COLORS: Record<string, string> = {
  start: '#22c55e',
  task: '#6366f1',
  approval: '#f59e0b',
  automated: '#06b6d4',
  end: '#ef4444',
};

const NODE_TYPE_LABEL: Record<string, string> = {
  start: 'START',
  task: 'TASK',
  approval: 'APPROVAL',
  automated: 'AUTO',
  end: 'END',
};

function StepRow({ step }: { step: SimulationStep }) {
  const color = NODE_TYPE_COLORS[step.nodeType] || '#6366f1';
  const time = new Date(step.timestamp).toLocaleTimeString([], { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' });

  return (
    <div
      style={{
        display: 'flex',
        gap: 10,
        padding: '10px 0',
        borderBottom: '1px solid #2e325040',
        alignItems: 'flex-start',
      }}
    >
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4, flexShrink: 0 }}>
        <CheckCircle size={16} color="#22c55e" />
        <div style={{ width: 1, flex: 1, background: '#2e3250', minHeight: 4 }} />
      </div>
      <div style={{ flex: 1 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 3 }}>
          <span
            style={{
              fontSize: 9,
              fontWeight: 700,
              background: `${color}20`,
              color,
              padding: '2px 5px',
              borderRadius: 3,
              letterSpacing: '0.05em',
            }}
          >
            {NODE_TYPE_LABEL[step.nodeType]}
          </span>
          <span style={{ fontSize: 12, fontWeight: 600, color: '#e2e8f0' }}>{step.title}</span>
        </div>
        <div style={{ fontSize: 11, color: '#8892a4' }}>{step.message}</div>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 3, color: '#4b5563', flexShrink: 0 }}>
        <Clock size={10} />
        <span style={{ fontSize: 10 }}>{time}</span>
      </div>
    </div>
  );
}

function ErrorRow({ error }: { error: ValidationError }) {
  const isError = error.severity === 'error';
  return (
    <div
      style={{
        display: 'flex',
        gap: 8,
        alignItems: 'flex-start',
        padding: '8px 10px',
        borderRadius: 6,
        background: isError ? '#ef444415' : '#f59e0b15',
        border: `1px solid ${isError ? '#ef444430' : '#f59e0b30'}`,
        marginBottom: 6,
      }}
    >
      {isError
        ? <XCircle size={14} color="#ef4444" style={{ flexShrink: 0, marginTop: 1 }} />
        : <AlertTriangle size={14} color="#f59e0b" style={{ flexShrink: 0, marginTop: 1 }} />
      }
      <span style={{ fontSize: 12, color: isError ? '#fca5a5' : '#fcd34d' }}>{error.message}</span>
    </div>
  );
}

export function SandboxPanel() {
  const { isSandboxOpen, setIsSandboxOpen, simulationResult, isSimulating } = useWorkflowStore();

  if (!isSandboxOpen) return null;

  return (
    <div
      style={{
        width: 340,
        background: '#1a1d27',
        borderLeft: '1px solid #2e3250',
        display: 'flex',
        flexDirection: 'column',
        flexShrink: 0,
      }}
    >
      {/* Header */}
      <div
        style={{
          padding: '14px 16px',
          borderBottom: '1px solid #2e3250',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexShrink: 0,
        }}
      >
        <div>
          <div style={{ fontSize: 13, fontWeight: 700, color: '#e2e8f0' }}>Simulation Sandbox</div>
          <div style={{ fontSize: 10, color: '#8892a4', marginTop: 1 }}>Step-by-step execution log</div>
        </div>
        <button
          onClick={() => setIsSandboxOpen(false)}
          style={{ background: 'transparent', border: 'none', color: '#8892a4', cursor: 'pointer', padding: 4 }}
        >
          <X size={14} />
        </button>
      </div>

      {/* Content */}
      <div style={{ flex: 1, overflowY: 'auto', padding: '14px 16px' }} className="scrollbar-thin">
        {isSimulating && (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: 160, gap: 10 }}>
            <Loader size={24} color="#6366f1" style={{ animation: 'spin 1s linear infinite' }} />
            <div style={{ fontSize: 12, color: '#8892a4' }}>Running simulation...</div>
            <style>{`@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`}</style>
          </div>
        )}

        {!isSimulating && simulationResult && (
          <>
            {/* Status banner */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                padding: '10px 12px',
                borderRadius: 8,
                background: simulationResult.success ? '#22c55e15' : '#ef444415',
                border: `1px solid ${simulationResult.success ? '#22c55e30' : '#ef444430'}`,
                marginBottom: 14,
              }}
            >
              {simulationResult.success
                ? <CheckCircle size={16} color="#22c55e" />
                : <XCircle size={16} color="#ef4444" />
              }
              <div>
                <div style={{ fontSize: 12, fontWeight: 600, color: simulationResult.success ? '#86efac' : '#fca5a5' }}>
                  {simulationResult.success ? 'Simulation Successful' : 'Simulation Failed'}
                </div>
                {simulationResult.success && (
                  <div style={{ fontSize: 10, color: '#8892a4' }}>
                    {simulationResult.steps.length} steps · {simulationResult.duration}ms
                  </div>
                )}
              </div>
            </div>

            {/* Validation errors/warnings */}
            {simulationResult.errors.length > 0 && (
              <div style={{ marginBottom: 14 }}>
                <div style={{ fontSize: 11, fontWeight: 700, color: '#8892a4', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 8 }}>
                  Validation
                </div>
                {simulationResult.errors.map((e, i) => (
                  <ErrorRow key={i} error={e} />
                ))}
              </div>
            )}

            {/* Steps */}
            {simulationResult.steps.length > 0 && (
              <div>
                <div style={{ fontSize: 11, fontWeight: 700, color: '#8892a4', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 4 }}>
                  Execution Steps
                </div>
                {simulationResult.steps.map((step) => (
                  <StepRow key={step.nodeId} step={step} />
                ))}
              </div>
            )}
          </>
        )}

        {!isSimulating && !simulationResult && (
          <div style={{ fontSize: 12, color: '#4b5563', textAlign: 'center', marginTop: 40 }}>
            Click "Run Simulation" to test your workflow
          </div>
        )}
      </div>
    </div>
  );
}
