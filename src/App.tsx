    import React, { useState } from "react";
    import "./App.css";
    import { AppShell, NavKey } from "./components/AppShell";
    import { TokenConfigForm } from "./components/TokenConfigForm";
    import { DistributionManager } from "./components/DistributionManager";
    import { Dashboard } from "./components/Dashboard";
    import { StakingAccess } from "./components/StakingAccess";
    import { LiquidityStaking } from "./components/LiquidityStaking";

    const App: React.FC = () => {
      const [nav, setNav] = useState<NavKey>("dashboard");

      return (
        <AppShell active={nav} onNavigate={setNav}>
          {nav === "dashboard" && <Dashboard />}
          {nav === "create" && <TokenConfigForm />}
          {nav === "distribute" && <DistributionManager />}
          {nav === "staking" && <StakingAccess />}
          {nav === "liquidity" && <LiquidityStaking />}
          {nav === "settings" && (
            <div className="grid-12">
              <div className="col-span-12 card p-6">
                <h3 className="text-lg font-semibold mb-2">Settings</h3>
                <p className="text-sm text-textSecondary">Connect your wallet to start creating tokens and managing distributions. For live deployments, configure API keys in .env and rebuild.</p>
              </div>
            </div>
          )}
        </AppShell>
      );
    };

    export default App;