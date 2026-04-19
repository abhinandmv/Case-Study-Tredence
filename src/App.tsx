import './index.css';
import { ReactFlowProvider } from '@xyflow/react';
import { Toolbar } from './components/canvas/Toolbar';
import { Sidebar } from './components/canvas/Sidebar';
import { WorkflowCanvas } from './components/canvas/WorkflowCanvas';
import { NodeFormPanel } from './components/forms/NodeFormPanel';
import { SandboxPanel } from './components/sandbox/SandboxPanel';
import { OwnershipProof } from './components/ui/OwnershipProof';

function App() {
  return (
    <ReactFlowProvider>
      <div style={{ display: 'flex', flexDirection: 'column', height: '100vh', overflow: 'hidden' }}>
        <Toolbar />
        <div style={{ display: 'flex', flex: 1, overflow: 'hidden' }}>
          <Sidebar />
          <WorkflowCanvas />
          <NodeFormPanel />
          <SandboxPanel />
        </div>
      </div>
      <OwnershipProof />
    </ReactFlowProvider>
  );
}

export default App;
