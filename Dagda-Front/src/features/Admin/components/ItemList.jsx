import { Trash2 } from "lucide-react";

export function ItemList({ items, labelKey, subKey, onRemove }) {
  if (!items.length) return null;
  
  return (
    <ul className="mt-2 flex flex-col gap-2">
      {items.map((item) => (
        <li
          key={item.id}
          className="flex items-center justify-between rounded-lg border border-border bg-secondary/30 px-4 py-3"
        >
          <div>
            <p className="text-sm font-medium text-foreground">{item[labelKey]}</p>
            {item[subKey] && (
              <p className="text-xs text-muted-foreground">{item[subKey]}</p>
            )}
          </div>
          <button
            onClick={() => onRemove(item.id)}
            className="text-muted-foreground hover:text-destructive transition-colors"
          >
            <Trash2 className="h-4 w-4" />
          </button>
        </li>
      ))}
    </ul>
  );
}
