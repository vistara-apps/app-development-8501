    import React from "react";
    import clsx from "clsx";

    type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & {
      variant?: "primary" | "secondary" | "destructive" | "outline" | "ghost";
      loading?: boolean;
    };

    const variants: Record<NonNullable<Props["variant"]>, string> = {
      primary: "btn-primary",
      secondary: "btn-secondary",
      destructive: "btn-destructive",
      outline: "btn-outline",
      ghost: "btn-ghost",
    };

    export const Button: React.FC<Props> = ({ className, variant = "primary", loading, children, ...rest }) => {
      return (
        <button className={clsx("btn", variants[variant], className, loading && "opacity-70 cursor-not-allowed")} disabled={loading || rest.disabled} {...rest}>
          {loading && <span className="animate-pulse">•</span>} {children}
        </button>
      );
    };