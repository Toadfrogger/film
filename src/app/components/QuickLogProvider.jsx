'use client';

import { createContext, useContext, useState, useEffect } from 'react';
import QuickLogModal from './QuickLogModal';

const QuickLogContext = createContext(null);

export function useQuickLog() {
  const ctx = useContext(QuickLogContext);
  if (!ctx) throw new Error('useQuickLog must be used within QuickLogProvider');
  return ctx;
}

export function QuickLogProvider({ children }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

  return (
    <QuickLogContext.Provider value={{ open, openModal: () => setOpen(true), closeModal: () => setOpen(false) }}>
      {children}
      <QuickLogModal />
    </QuickLogContext.Provider>
  );
}