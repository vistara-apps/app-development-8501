    import React from "react";
    import { ConnectButton } from "@rainbow-me/rainbowkit";
    import { Rocket, Wallet, Send, ShieldCheck, Waves, Settings, LayoutGrid } from "lucide-react";
    import { Tabs } from "./ui/Tabs";

    export type NavKey = "dashboard" | "create" | "distribute" | "staking" | "liquidity" | "settings";

    export const AppShell: React.FC<{
      active: NavKey;
      onNavigate: (k: NavKey) => void;
      children: React.ReactNode;
    }> = ({ active, onNavigate, children }) => {
      const tabs = [
        { id: "dashboard", label: "Dashboard", icon: <LayoutGrid size={16} /> },
        { id: "create", label: "Create Token", icon: <Rocket size={16} /> },
        { id: "distribute", label: "Distribute", icon: <Send size={16} /> },
        { id: "staking", label: "Stake Access", icon: <ShieldCheck size={16} /> },
        { id: "liquidity", label: "Liquidity", icon: <Waves size={16} /> },
        { id: "settings", label: "Settings", icon: <Settings size={16} /> },
      ] as const;

      return (
        <div className="min-h-screen">
          <header className="sticky top-0 z-40 backdrop-blur-md bg-black/20 border-b border-white/10">
            <div className="container flex items-center justify-between py-4">
              <div className="flex items-center gap-3">
                <div className="h-9 w-9 rounded-lg bg-primary/20 grid place-items-center">
                  <Wallet className="text-primary" size={18} />
                </div>
                <div>
                  <div className="text-lg font-bold leading-4">Tokenflow</div>
                  <div className="text-xs text-textSecondary -mt-0.5">Launch your crypto fundraising</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <ConnectButton />
              </div>
            </div>
          </header>

          <main className="container py-6">
            <div className="flex flex-col gap-6">
              <Tabs
                value={active}
                onChange={(id) => onNavigate(id as NavKey)}
                items={tabs as any}
              />
              {children}
            </div>
          </main>

          <footer className="container py-8 text-center text-xs text-textSecondary">
            © {new Date().getFullYear()} Tokenflow — No-code token launches
          </footer>
        </div>
      );
    };