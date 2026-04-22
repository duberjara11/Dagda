import { Plus } from "lucide-react";

export function Section({ title, children }) {
  return (
    <div className="rounded-xl border border-border bg-card p-6 flex flex-col gap-4">
      <h3 className="flex items-center gap-2 text-base font-semibold text-foreground">
        <Plus className="h-4 w-4" /> {title}
      </h3>
      {children}
    </div>
  );
}
