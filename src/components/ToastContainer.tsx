import { CheckCircle2, Info, MessageCircle, Sparkles, X } from 'lucide-react';
import type { ToastItem } from '../types';

interface ToastContainerProps {
  toasts: ToastItem[];
  onDismiss: (id: string) => void;
}

export function ToastContainer({ toasts, onDismiss }: ToastContainerProps) {
  if (toasts.length === 0) return null;

  return (
    <div className="pointer-events-none fixed bottom-4 right-4 z-50 flex w-full max-w-sm flex-col gap-2.5 px-4 sm:px-0">
      {toasts.map((toast) => {
        const variantStyles = {
          success: 'border-[#10B981]/40 bg-[#141B2D]/95 text-emerald-100',
          info: 'border-[#FF6B00]/40 bg-[#141B2D]/95 text-slate-100',
          whatsapp: 'border-[#25D366]/50 bg-[#10261C]/95 text-emerald-50',
          warning: 'border-[#F59E0B]/40 bg-[#141B2D]/95 text-amber-50',
        }[toast.variant];

        const Icon = {
          success: CheckCircle2,
          info: Sparkles,
          whatsapp: MessageCircle,
          warning: Info,
        }[toast.variant];

        const iconColor = {
          success: 'text-[#10B981]',
          info: 'text-[#FF6B00]',
          whatsapp: 'text-[#25D366]',
          warning: 'text-[#F59E0B]',
        }[toast.variant];

        return (
          <div
            key={toast.id}
            className={`pointer-events-auto animate-squad-pop flex items-start gap-3 rounded-2xl border p-3.5 shadow-2xl shadow-black/60 backdrop-blur-xl ${variantStyles}`}
          >
            <Icon className={`mt-0.5 h-5 w-5 shrink-0 ${iconColor}`} />
            <div className="min-w-0 flex-1">
              <p className="text-sm font-bold leading-tight">{toast.title}</p>
              <p className="mt-1 text-xs leading-relaxed text-slate-300">{toast.description}</p>
            </div>
            <button
              type="button"
              onClick={() => onDismiss(toast.id)}
              aria-label="Dismiss notification"
              className="rounded-lg p-1 text-slate-400 transition hover:bg-white/10 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        );
      })}
    </div>
  );
}
