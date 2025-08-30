    import React, { useState } from "react";
    import { Card } from "./ui/Card";
    import { Button } from "./ui/Button";
    import { Input } from "./ui/Input";
    import { useApp } from "../state/AppState";

    export const StakingAccess: React.FC = () => {
      const { projects } = useApp();
      const [selectedProjectId, setSelectedProjectId] = useState(projects[0]?.projectId ?? "");
      const [amount, setAmount] = useState(1000);
      const [staked, setStaked] = useState(0);

      const hasAccess = staked >= 500;

      return (
        <div className="grid-12">
          <Card className="col-span-12 lg:col-span-4" title="Select Project">
            {projects.length === 0 ? (
              <div className="text-sm text-textSecondary">Create a token project first.</div>
            ) : (
              <label className="block">
                <div className="mb-1 text-sm text-textSecondary">Project</div>
                <select className="input" value={selectedProjectId} onChange={e => setSelectedProjectId(e.target.value)}>
                  {projects.map(p => <option key={p.projectId} value={p.projectId}>{p.tokenName} ({p.tokenSymbol})</option>)}
                </select>
              </label>
            )}
          </Card>

          <Card className="col-span-12 lg:col-span-4" title="Stake for Access">
            <div className="space-y-3">
              <Input label="Amount to Stake" type="number" min={0} value={amount} onChange={e => setAmount(Number(e.target.value))} />
              <Button onClick={() => setStaked(s => s + amount)}>Stake Tokens</Button>
              <div className="text-sm text-textSecondary">Currently staked: <span className="badge">{staked}</span></div>
              <div className="text-xs text-textSecondary">Stake at least 500 tokens to unlock exclusive updates.</div>
            </div>
          </Card>

          <Card className="col-span-12 lg:col-span-4" title="Access Status">
            {hasAccess ? (
              <div className="space-y-2">
                <div className="badge bg-accent/30 border-accent/40">Access Granted</div>
                <ul className="list-disc ms-5 text-sm space-y-1">
                  <li>Private roadmap Q3 released</li>
                  <li>Liquidity pool early access link</li>
                  <li>Staker-only AMA details</li>
                </ul>
              </div>
            ) : (
              <div className="text-sm text-textSecondary">Stake more tokens to unlock founder updates and early LP access.</div>
            )}
          </Card>
        </div>
      );
    };