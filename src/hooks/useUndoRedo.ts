import { useStore } from 'zustand';
import { useWorkflowStore } from '../store/workflowStore';
import { useEffect } from 'react';

export function useUndoRedo() {
  const { undo, redo, pastStates, futureStates } = useStore(
    useWorkflowStore.temporal,
    (s) => s
  );

  const canUndo = pastStates.length > 0;
  const canRedo = futureStates.length > 0;

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && !e.shiftKey && e.key === 'z') {
        e.preventDefault();
        if (canUndo) undo();
      }
      if (
        ((e.ctrlKey || e.metaKey) && e.key === 'y') ||
        ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key === 'z')
      ) {
        e.preventDefault();
        if (canRedo) redo();
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [undo, redo, canUndo, canRedo]);

  return { undo, redo, canUndo, canRedo };
}
