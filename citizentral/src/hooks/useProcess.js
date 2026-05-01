import { useContext } from 'react';
import { ProcessContext } from '../context/ProcessContext';

export function useProcess() {
  const context = useContext(ProcessContext);
  if (context === undefined) {
    throw new Error('useProcess must be used within a ProcessProvider');
  }
  return context;
}
