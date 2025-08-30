    import React from "react";
    import clsx from "clsx";

    export const Card: React.FC<React.PropsWithChildren<{ className?: string; title?: string; subtitle?: string; right?: React.ReactNode }>> = ({ className, title, subtitle, right, children }) => {
      return (
        <div className={clsx("card p-5", className)}>
          {(title || subtitle || right) && (
            <div className="mb-4 flex items-start justify-between">
              <div>
                {title && <h3 className="text-lg font-semibold">{title}</h3>}
                {subtitle && <p className="text-sm text-textSecondary">{subtitle}</p>}
              </div>
              {right}
            </div>
          )}
          {children}
        </div>
      );
    };