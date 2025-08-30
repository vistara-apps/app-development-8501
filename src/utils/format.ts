    export function formatNumber(n: number) {
      return new Intl.NumberFormat(undefined, { maximumFractionDigits: 6 }).format(n);
    }
    export function shortAddr(a?: string) {
      if (!a || a.length < 10) return a || "";
      return `${a.slice(0, 6)}…${a.slice(-4)}`;
    }