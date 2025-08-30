    import React from "react";
    import clsx from "clsx";

    type Props = React.InputHTMLAttributes<HTMLInputElement> & { label?: string; hint?: string; error?: string; };

    export const Input: React.FC<Props> = ({ className, label, hint, error, ...rest }) => {
      return (
        <label className="block">
          {label && <div className="mb-1 text-sm text-textSecondary">{label}</div>}
          <input className={clsx("input", className, error && "ring-2 ring-red-500")} {...rest} />
          {hint && !error && <div className="mt-1 text-xs text-textSecondary">{hint}</div>}
          {error && <div className="mt-1 text-xs text-red-400">{error}</div>}
        </label>
      );
    };