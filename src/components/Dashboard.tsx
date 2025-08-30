    import React, { useMemo } from "react";
    import { Card } from "./ui/Card";
    import { useApp } from "../state/AppState";
    import { formatNumber } from "../utils/format";

    export const Dashboard: React.FC = () => {
      const { projects, distributions } = useApp();

      const stats = useMemo(() => {
        const investors = new Set(distributions.map(d => d.investorWalletAddress)).size;
        const sent = distributions.filter(d => d.status === "sent").reduce((a, b) => a + b.tokenAmount, 0);
        const planned = distributions.filter(d => d.status !== "sent").reduce((a, b) => a + b.tokenAmount, 0);
        return { projects: projects.length, investors, sent, planned };
      }, [projects, distributions]);

      return (
        <div className="grid-12">
          <Card className="col-span-12 md:col-span-3" title="Projects">
            <div className="text-4xl font-bold">{stats.projects}</div>
            <div className="text-sm text-textSecondary mt-1">Active token projects</div>
          </Card>
          <Card className="col-span-12 md:col-span-3" title="Investors">
            <div className="text-4xl font-bold">{stats.investors}</div>
            <div className="text-sm text-textSecondary mt-1">Unique investor wallets</div>
          </Card>
          <Card className="col-span-12 md:col-span-3" title="Tokens Sent">
            <div className="text-4xl font-bold">{formatNumber(stats.sent)}</div>
            <div className="text-sm text-textSecondary mt-1">Total distributed</div>
          </Card>
          <Card className="col-span-12 md:col-span-3" title="Planned Distribution">
            <div className="text-4xl font-bold">{formatNumber(stats.planned)}</div>
            <div className="text-sm text-textSecondary mt-1">Awaiting execution</div>
          </Card>

          <Card className="col-span-12 md:col-span-8" title="Overview">
            <div className="h-40 grid grid-cols-12 gap-2 items-end">
              {Array.from({ length: 24 }).map((_, i) => (
                <div key={i} className="rounded-t-md bg-primary/60" style={{ height: `${(Math.sin(i/2)+1)*30 + 20}%` }} />
              ))}
            </div>
            <div className="text-xs text-textSecondary mt-2">Activity last 24 periods</div>
          </Card>

          <Card className="col-span-12 md:col-span-4" title="Quick Tips">
            <ul className="list-disc ms-5 space-y-2 text-sm text-textSecondary">
              <li>Create your token with name, symbol, supply and decimals.</li>
              <li>Upload metadata to IPFS for immutability.</li>
              <li>Use Distribute tab to airdrop or set vesting schedules.</li>
              <li>Stake a portion of treasury into liquidity to enable trading.</li>
            </ul>
          </Card>
        </div>
      );
    };