    import React, { useMemo, useState } from "react";
    import { Card } from "./ui/Card";
    import { Button } from "./ui/Button";
    import { Input } from "./ui/Input";
    import { useApp } from "../state/AppState";

    export const LiquidityStaking: React.FC = () => {
      const { projects } = useApp();
      const [selectedProjectId, setSelectedProjectId] = useState(projects[0]?.projectId ?? "");
      const [capitalUsd, setCapitalUsd] = useState(10000);
      const [percent, setPercent] = useState(30);

      const stakeAmount = useMemo(() => Math.round((capitalUsd * percent) / 100), [capitalUsd, percent]);

      return (
        <div className="grid-12">
          <Card className="col-span-12 lg:col-span-5" title="Liquidity Parameters">
            {projects.length === 0 ? (
              <div className="text-sm text-textSecondary">Create a token project first.</div>
            ) : (
              <div className="space-y-4">
                <label className="block">
                  <div className="mb-1 text-sm text-textSecondary">Project</div>
                  <select className="input" value={selectedProjectId} onChange={e => setSelectedProjectId(e.target.value)}>
                    {projects.map(p => <option key={p.projectId} value={p.projectId}>{p.tokenName} ({p.tokenSymbol})</option>)}
                  </select>
                </label>
                <Input label="Raised Capital (USD)" type="number" min={0} value={capitalUsd} onChange={e => setCapitalUsd(Number(e.target.value))} />
                <label className="block">
                  <div className="mb-1 text-sm text-textSecondary">Allocate to Liquidity: {percent}%</div>
                  <input className="w-full" type="range" min={0} max={100} value={percent} onChange={e => setPercent(Number(e.target.value))} />
                </label>
                <div className="text-sm">Estimated Liquidity Stake: <span className="badge">${stakeAmount.toLocaleString()}</span></div>
                <Button onClick={() => alert("Liquidity stake simulated. Integrate with DEX router of choice.")}>Stake Liquidity</Button>
              </div>
            )}
          </Card>

          <Card className="col-span-12 lg:col-span-7" title="Notes">
            <ul className="list-disc ms-5 text-sm text-textSecondary space-y-2">
              <li>Liquidity provision typically involves pairing your token with a base asset (ETH/USDC) on a DEX.</li>
              <li>Always keep sufficient treasury for operations and vesting obligations.</li>
              <li>Consider time-locks for LP tokens to increase market confidence.</li>
            </ul>
          </Card>
        </div>
      );
    };