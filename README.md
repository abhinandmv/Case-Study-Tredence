# HR Workflow

A visual drag-and-drop HR Workflow Designer built for the Tredence Analytics Full Stack Engineering Intern (AI Agentic Platforms) case study.

> Made by **Abhinand Meethele Valappil**

---

## Objective

Design and implement a mini HR Workflow Designer module where an HR admin can visually create and test internal workflows such as onboarding, leave approval, or document verification.

---

## How to Run

```bash
npm install
npm run dev
```

Opens at `http://localhost:5173`.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | React 18 + TypeScript (Vite) |
| Workflow Canvas | React Flow (`@xyflow/react`) |
| State Management | Zustand + `zundo` (undo/redo temporal middleware) |
| Styling | Tailwind CSS + inline styles |
| Auto-layout | `@dagrejs/dagre` |
| Icons | Lucide React |
| Mock API | Local async module (swappable for real HTTP) |

---

## Features Implemented

### 1. Workflow Canvas (React Flow)
- Drag nodes from the sidebar palette onto the canvas
- Connect nodes with animated edges
- Select a node to open its configuration form
- Delete nodes and edges (via `Delete` key or trash icon)
- Auto-validates structure before simulation

### 2. Node Types

| Node | Color | Purpose |
|---|---|---|
| Start | Green | Workflow entry point |
| Task | Indigo | Human task (e.g. collect documents) |
| Approval | Amber | Manager / HR approval step |
| Automated Step | Cyan | System-triggered action (email, PDF, Slack) |
| End | Red | Workflow completion |

### 3. Node Configuration Forms
Each node has a dedicated configuration panel that appears on selection:

- **Start Node** — title, optional metadata key-value pairs
- **Task Node** — title, description, assignee, due date, custom key-value fields
- **Approval Node** — title, approver role (Manager / HRBP / Director / CEO), auto-approve threshold
- **Automated Step Node** — title, action picker from mock API, dynamic parameters based on selected action
- **End Node** — end message, generate summary report toggle

### 4. Mock API Layer
Two async endpoints in `src/api/mockApi.ts`:

```
GET /automations   → returns list of available automated actions with their parameter schemas
POST /simulate     → accepts workflow JSON, runs topological sort, returns step-by-step execution log
```

### 5. Workflow Simulation / Sandbox Panel
- Serializes the full canvas graph to JSON
- Validates structure: missing Start/End node, disconnected nodes, cycle detection
- Runs a BFS topological sort for execution order
- Displays a timestamped step-by-step execution log
- Shows validation errors and warnings inline

### 6. Validation Errors Visually on Nodes
- After simulation, nodes with errors show a red border, red badge, and inline error message directly on the node card

### 7. Undo / Redo
- Toolbar buttons + keyboard shortcuts (`Ctrl+Z` / `Ctrl+Y` on Windows, `Cmd+Z` / `Cmd+Y` on Mac)
- Powered by `zundo` temporal middleware — tracks up to 50 canvas states

### 8. Auto-layout
- "Auto-layout" toolbar button arranges all nodes using a dagre top-down DAG layout
- Smoothly animates nodes into position and fits the view

### 9. Export / Import JSON
- **Export** — downloads the full workflow graph (nodes + edges) as a `.json` file
- **Import** — loads a previously exported `.json` back onto the canvas

### 10. Node Templates
Three pre-built workflow templates available from the toolbar:

| Template | Description |
|---|---|
| Employee Onboarding | Document collection → IT setup → Manager approval → Welcome email |
| Leave Approval | Submit request → Manager approval → HRIS update + notification |
| Document Verification | Upload docs → Generate PDF → HRBP verification → Slack notification |

### 11. Node Version History
- Every change to a node's configuration is recorded with a timestamp
- Collapsible "Version History" section at the bottom of each node's config panel
- Each past version has a one-click restore button

### 12. Mini-map & Zoom Controls
- React Flow built-in mini-map with node type colour coding
- Zoom in/out and fit-view controls

---

## Architecture

```
src/
  types/            # TypeScript discriminated union for all node data shapes
  store/            # Zustand store — nodes, edges, selection, simulation, history
  api/              # Mock API layer (getAutomations, simulateWorkflow)
  data/             # Pre-built workflow templates
  hooks/
    useAutomations  # Fetches mock automation actions
    useSimulate     # Runs simulation and populates per-node error state
    useUndoRedo     # Wraps zundo temporal store + keyboard shortcuts
    useAutoLayout   # Dagre layout calculation
  components/
    nodes/          # One custom React Flow node per type (extends BaseNode)
    forms/          # One config form per node type + shared primitives (Input, Select, Toggle, KeyValueEditor)
    canvas/         # WorkflowCanvas, Sidebar, Toolbar
    sandbox/        # SandboxPanel (simulation log + validation output)
    ui/             # TemplatesModal, OwnershipProof
```

### Key Design Decisions

**Discriminated union for node data** — All node types share a `type` field. TypeScript narrows the union correctly in every form and simulation function — no `as` casts needed anywhere.

**Zustand over Context API** — Workflow state is consumed by many disconnected components (canvas, sidebar, forms, sandbox). Zustand's fine-grained subscriptions avoid prop drilling and unnecessary re-renders.

**Extensible form pattern** — `NodeFormPanel` dispatches to a per-type form component. Adding a new node type only requires: a new union member in `types/nodes.ts`, a new form component, and one new case in `NodeFormPanel`. Nothing else changes.

**Mock API as a swappable module** — `api/mockApi.ts` is a thin async layer. Replacing it with real `fetch`/`axios` calls requires zero changes to any component.

**Undo/redo via temporal middleware** — `zundo` wraps only `nodes` and `edges` in the temporal store (via `partialize`), keeping unrelated UI state like panel visibility outside the undo history.

**Simulation via topological sort** — Execution order is determined by BFS topological sort on the DAG, not arbitrary node order. Cycle detection runs before sort to prevent infinite loops.

---

## What I Would Add With More Time

- **Conditional edges** — yes/no branches from Approval nodes with edge labels
- **Persistent storage** — auto-save workflow to `localStorage`
- **Real backend** — FastAPI + PostgreSQL to persist workflows per user
- **Authentication** — OAuth/OIDC flow with Azure AD
- **Collaborative editing** — real-time multi-user canvas via WebSockets
- **Node search / filter** — quickly locate nodes on large canvases
- **Workflow versioning** — save named snapshots of entire workflows, not just nodes
