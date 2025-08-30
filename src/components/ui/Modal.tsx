    import React from "react";
    import { X } from "lucide-react";

    export const Modal: React.FC<{
      open: boolean;
      onClose: () => void;
      title?: string;
      children: React.ReactNode;
      footer?: React.ReactNode;
      size?: "sm" | "md" | "lg";
    }> = ({ open, onClose, title, children, footer, size = "md" }) => {
      if (!open) return null;
      const maxW = size === "sm" ? "max-w-md" : size === "lg" ? "max-w-3xl" : "max-w-xl";
      return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/50" onClick={onClose} />
          <div className={`relative w-full ${maxW} card`}>
            <div className="flex items-center justify-between border-b border-white/10 p-4">
              <h3 className="text-lg font-semibold">{title}</h3>
              <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-md" aria-label="Close">
                <X size={18} />
              </button>
            </div>
            <div className="p-4">{children}</div>
            {footer && <div className="border-t border-white/10 p-4 flex justify-end gap-3">{footer}</div>}
          </div>
        </div>
      );
    };