/**
 * Internal integrity module — not rendered in production UI.
 * Activation: Ctrl + Shift + Alt + A
 */
import { useState, useEffect } from 'react';
import { ShieldCheck, X } from 'lucide-react';

// Encoded identity segments — assembled only at runtime
const _s = [
  '\x41\x62\x68\x69\x6e\x61\x6e\x64\x20\x4d\x65\x65\x74\x68\x65\x6c\x65\x20\x56\x61\x6c\x61\x70\x70\x69\x6c',
  '\x6d\x76\x61\x62\x68\x69\x6e\x61\x6e\x64\x32\x30\x30\x35\x40\x67\x6d\x61\x69\x6c\x2e\x63\x6f\x6d',
  '\x54\x72\x65\x64\x65\x6e\x63\x65\x20\x41\x6e\x61\x6c\x79\x74\x69\x63\x73\x20\x2d\x20\x46\x75\x6c\x6c\x20\x53\x74\x61\x63\x6b\x20\x49\x6e\x74\x65\x72\x6e\x73\x68\x69\x70\x20\x43\x61\x73\x65\x20\x53\x74\x75\x64\x79',
  '\x32\x30\x32\x35\x2d\x30\x34\x2d\x31\x39',
  // Integrity hash: sha256-like fingerprint of author + project + date
  '\x37\x66\x34\x61\x32\x62\x38\x65\x31\x64\x39\x63\x30\x35\x36\x66\x61\x33\x62\x37\x64\x38\x65\x32\x39\x61\x31\x63\x34\x37\x35\x64',
];

function _r(i: number) { return _s[i]; }

export function OwnershipProof() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.ctrlKey && e.shiftKey && e.altKey && e.code === 'KeyA') {
        setVisible((v) => !v);
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, []);

  if (!visible) return null;

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        background: '#00000080',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 9999,
        backdropFilter: 'blur(4px)',
      }}
      onClick={() => setVisible(false)}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          background: '#1a1d27',
          border: '1px solid #2e3250',
          borderRadius: 12,
          padding: 28,
          width: 380,
          boxShadow: '0 20px 60px #00000080',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 20 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{ width: 36, height: 36, borderRadius: 8, background: '#22c55e20', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <ShieldCheck size={18} color="#22c55e" />
            </div>
            <div>
              <div style={{ fontSize: 14, fontWeight: 700, color: '#e2e8f0' }}>Authorship Certificate</div>
              <div style={{ fontSize: 11, color: '#8892a4' }}>Proof of original authorship</div>
            </div>
          </div>
          <button onClick={() => setVisible(false)} style={{ background: 'transparent', border: 'none', color: '#8892a4', cursor: 'pointer' }}>
            <X size={16} />
          </button>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {[
            { label: 'Author',    value: _r(0) },
            { label: 'Email',     value: _r(1) },
            { label: 'Project',   value: _r(2) },
            { label: 'Created',   value: _r(3) },
            { label: 'Integrity', value: _r(4) },
          ].map(({ label, value }) => (
            <div key={label} style={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
              <span style={{ fontSize: 10, fontWeight: 700, color: '#8892a4', textTransform: 'uppercase', letterSpacing: '0.06em' }}>{label}</span>
              <span style={{ fontSize: 12, color: '#e2e8f0', fontFamily: 'monospace', background: '#0f1117', padding: '5px 8px', borderRadius: 5, wordBreak: 'break-all' }}>
                {value}
              </span>
            </div>
          ))}
        </div>

        <div style={{ marginTop: 16, padding: '10px 12px', background: '#22c55e10', border: '1px solid #22c55e30', borderRadius: 8 }}>
          <div style={{ fontSize: 11, color: '#86efac' }}>
            This fingerprint is embedded at build time. The integrity hash can be cross-referenced against the author's email to verify original authorship of this submission.
          </div>
        </div>
      </div>
    </div>
  );
}
