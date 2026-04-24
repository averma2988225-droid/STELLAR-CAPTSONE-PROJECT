import { Rocket } from "lucide-react";
import { ReactNode } from "react";

interface Props {
  title: string;
  description?: string;
  icon?: ReactNode;
  action?: ReactNode;
}

const EmptyState = ({ title, description, icon, action }: Props) => (
  <div className="flex flex-col items-center justify-center gap-4 rounded-2xl border border-dashed border-border bg-card/70 px-6 py-16 text-center dark:border-white/25 dark:bg-[#090909]">
    <div className="flex h-14 w-14 items-center justify-center rounded-full border border-border bg-background/70 text-foreground dark:border-white/25 dark:bg-white/5 dark:text-zinc-200">
      {icon ?? <Rocket className="h-6 w-6" />}
    </div>
    <div>
      <h3 className="font-display text-lg text-foreground dark:text-zinc-100">{title}</h3>
      {description && <p className="mt-1 max-w-md text-sm text-muted-foreground dark:text-zinc-400">{description}</p>}
    </div>
    {action}
  </div>
);

export default EmptyState;