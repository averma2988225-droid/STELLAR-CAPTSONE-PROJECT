import { useEffect } from "react";
import { CheckCircle2, Info, X, XCircle } from "lucide-react";
import { useAppDispatch, useAppSelector } from "@/store";
import { dismissToast } from "@/store/slices/uiSlice";
import { cn } from "@/lib/utils";

const ICONS = {
  default: Info,
  success: CheckCircle2,
  error: XCircle,
};

const SmtToaster = () => {
  const toasts = useAppSelector((s) => s.ui.toasts);
  const dispatch = useAppDispatch();

  useEffect(() => {
    if (!toasts.length) return;
    const timers = toasts.map((t) => window.setTimeout(() => dispatch(dismissToast(t.id)), 3500));
    return () => timers.forEach((id) => window.clearTimeout(id));
  }, [toasts, dispatch]);

  return (
    <div className="pointer-events-none fixed bottom-4 right-4 z-50 flex w-full max-w-sm flex-col gap-2">
      {toasts.map((t) => {
        const Icon = ICONS[t.variant];
        return (
          <div
            key={t.id}
            className={cn(
              "pointer-events-auto flex items-start gap-3 rounded-lg border border-border/60 bg-card/90 p-3 shadow-[var(--shadow-card)] backdrop-blur",
              t.variant === "success" && "border-success/40",
              t.variant === "error" && "border-destructive/40"
            )}
          >
            <Icon
              className={cn(
                "mt-0.5 h-4 w-4 flex-shrink-0",
                t.variant === "success" && "text-success",
                t.variant === "error" && "text-destructive",
                t.variant === "default" && "text-primary"
              )}
            />
            <p className="flex-1 text-sm">{t.message}</p>
            <button
              onClick={() => dispatch(dismissToast(t.id))}
              className="rounded p-0.5 text-muted-foreground hover:bg-muted hover:text-foreground"
              aria-label="Dismiss"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        );
      })}
    </div>
  );
};

export default SmtToaster;