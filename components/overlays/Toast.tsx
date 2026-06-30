'use client';
import { useStore } from '@/lib/store';

export function Toast() {
  const toast = useStore((s) => s.toast);
  if (!toast) return null;

  return (
    <div
      style={{
        position: 'fixed',
        bottom: '28px',
        left: '50%',
        transform: 'translateX(-50%)',
        zIndex: 100,
        background: '#191B17',
        color: '#EDEBE3',
        fontSize: '13px',
        letterSpacing: '0.04em',
        padding: '14px 26px',
        borderRadius: '3px',
        animation: 'fadeUp .3s ease both',
        boxShadow: '0 10px 30px rgba(0,0,0,0.25)',
        whiteSpace: 'nowrap',
      }}
    >
      {toast}
    </div>
  );
}
