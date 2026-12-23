import { useEffect } from 'react';
import { Icon } from './Icon';

interface ToastProps {
  message: string | null;
  onDismiss: () => void;
}

export function Toast({ message, onDismiss }: ToastProps) {
  useEffect(() => {
    if (!message) return;
    const timer = setTimeout(onDismiss, 2400);
    return () => clearTimeout(timer);
  }, [message, onDismiss]);

  if (!message) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-20 left-1/2 -translate-x-1/2 z-50 max-w-[calc(28rem-2rem)] w-max px-4 py-2.5 rounded-full bg-light-inverse-surface text-light-inverse-on-surface shadow-lg flex items-center gap-2 text-body-sm font-label"
    >
      <Icon name="check_circle" className="text-title-md text-lavender-tint" />
      <span>{message}</span>
    </div>
  );
}
