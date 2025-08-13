import React from 'react';
import { useToast } from '../context/ToastContext';
import { CheckCircle, AlertTriangle, Info } from 'lucide-react';

const tone = (type) => {
  switch (type) {
    case 'success':
      return {
        bg: 'bg-green-50',
        text: 'text-green-800',
        border: 'border-green-200',
        icon: <CheckCircle className="w-4 h-4 text-green-600" />,
      };
    case 'error':
      return {
        bg: 'bg-rose-50',
        text: 'text-rose-800',
        border: 'border-rose-200',
        icon: <AlertTriangle className="w-4 h-4 text-rose-600" />,
      };
    default:
      return {
        bg: 'bg-indigo-50',
        text: 'text-indigo-800',
        border: 'border-indigo-200',
        icon: <Info className="w-4 h-4 text-indigo-600" />,
      };
  }
};

export default function ToastContainer() {
  const { toasts } = useToast();
  return (
    <div className="fixed top-4 right-4 z-[9999] space-y-2">
      {toasts.map(t => {
        const c = tone(t.type);
        return (
          <div key={t.id} className={`flex items-start gap-2 px-4 py-3 rounded-lg shadow border ${c.bg} ${c.text} ${c.border} animate-[fadein_.2s_ease-out]`}>
            <div className="mt-0.5">{c.icon}</div>
            <div className="text-sm leading-snug">{t.message}</div>
          </div>
        );
      })}
      <style>{`@keyframes fadein{from{opacity:0;transform:translateY(-4px)}to{opacity:1;transform:translateY(0)}}`}</style>
    </div>
  );
}
