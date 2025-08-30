    import React from "react";
    import clsx from "clsx";

    export type TabItem = { id: string; label: string; icon?: React.ReactNode; };

    export const Tabs: React.FC<{
      value: string;
      onChange: (id: string) => void;
      items: TabItem[];
      className?: string;
    }> = ({ value, onChange, items, className }) => {
      return (
        <div className={clsx("flex gap-2 p-1 bg-white/5 rounded-lg", className)}>
          {items.map(i => (
            <button
              key={i.id}
              onClick={() => onChange(i.id)}
              className={clsx(
                "px-3 py-2 rounded-md text-sm flex items-center gap-2 transition",
                value === i.id ? "bg-primary text-white" : "hover:bg-white/10 text-textSecondary"
              )}
            >
              {i.icon}{i.label}
            </button>
          ))}
        </div>
      );
    };