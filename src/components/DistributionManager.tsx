    import React, { useMemo, useState } from "react";
    import { Card } from "./ui/Card";
    import { Input } from "./ui/Input";
    import { Button } from "./ui/Button";
    import { Modal } from "./ui/Modal";
    import { useApp } from "../state/AppState";
    import { DistributionType, Project } from "../types";
    import { formatNumber, shortAddr } from "../utils/format";
    import { usePaymentContext } from "../hooks/usePaymentContext";
    import { sendBatchTokens } from "../services/turnkey";

    type Row = { wallet: string; amount: number; };

    export const DistributionManager: React.FC = () => {
      const { projects, addDistributions, markDistributionsSent } = useApp();
      const [selectedProjectId, setSelectedProjectId] = useState(projects[0]?.projectId ?? "");
      const selectedProject: Project | undefined = projects.find(p => p.projectId === selectedProjectId);

      const [rows, setRows] = useState<Row[]>([{ wallet: "", amount: 0 }]);
      const [type, setType] = useState<DistributionType>("Airdrop");

      // Vesting fields
      const [cliff, setCliff] = useState(30);
      const [duration, setDuration] = useState(365);
      const [startDate, setStartDate] = useState<string>(() => new Date().toISOString().slice(0,10));
      const [review, setReview] = useState(false);
      const [executing, setExecuting] = useState(false);
      const { createSession } = usePaymentContext();

      const total = useMemo(() => rows.reduce((a, b) => a + (Number(b.amount) || 0), 0), [rows]);

      function setRow(i: number, patch: Partial<Row>) {
        setRows(cur => cur.map((r, idx) => idx === i ? { ...r, ...patch } : r));
      }
      function addRow() { setRows(cur => [...cur, { wallet: "", amount: 0 }]); }
      function removeRow(i: number) { setRows(cur => cur.filter((_, idx) => idx !== i)); }

      const validAddress = (a: string) => /^0x[a-fA-F0-9]{40}$/.test(a);
      const isValid = selectedProject && rows.length > 0 && rows.every(r => validAddress(r.wallet) && Number(r.amount) > 0);

      async function execute() {
        if (!selectedProject) return;
        setReview(false);
        setExecuting(true);
        try {
          await createSession(); // micro-transaction paywall
          // Add to local planned distributions
          const created = addDistributions(rows.map(r => ({
            projectId: selectedProject.projectId,
            investorWalletAddress: r.wallet,
            tokenAmount: Number(r.amount),
            type,
          })));
          // Simulate sending (or integrate Turnkey)
          const res = await sendBatchTokens({
            projectId: selectedProject.projectId,
            contractAddress: selectedProject.contractAddress,
            chain: selectedProject.chain,
            distributions: rows.map(r => ({ investorWalletAddress: r.wallet, tokenAmount: Number(r.amount) })),
          });
          if (res.ok) {
            markDistributionsSent(created.map(d => d.distributionId));
          }
          alert("Distribution executed successfully.");
          setRows([{ wallet: "", amount: 0 }]);
        } catch (e) {
          console.error(e);
          alert("Failed to execute distribution. Please try again.");
        } finally {
          setExecuting(false);
        }
      }

      return (
        <div className="grid-12">
          <Card className="col-span-12 lg:col-span-4" title="Project">
            {projects.length === 0 ? (
              <div className="text-sm text-textSecondary">Create a token project first.</div>
            ) : (
              <label className="block">
                <div className="mb-1 text-sm text-textSecondary">Select Project</div>
                <select className="input" value={selectedProjectId} onChange={e => setSelectedProjectId(e.target.value)}>
                  {projects.map(p => (
                    <option key={p.projectId} value={p.projectId}>
                      {p.tokenName} ({p.tokenSymbol}) • {p.chain.toUpperCase()}
                    </option>
                  ))}
                </select>
              </label>
            )}
            {selectedProject && (
              <div className="mt-4 text-xs text-textSecondary space-y-1">
                <div>Status: <span className="badge">{selectedProject.status}</span></div>
                <div>Contract: {shortAddr(selectedProject.contractAddress)}</div>
                <div>Supply: {formatNumber(selectedProject.tokenSupply)}</div>
              </div>
            )}
          </Card>

          <Card className="col-span-12 lg:col-span-8" title="Flexible Token Distribution" subtitle="Airdrops and vesting schedules.">
            <div className="flex flex-wrap gap-3">
              <label className="badge cursor-pointer">
                <input type="radio" className="me-2" checked={type === "Airdrop"} onChange={() => setType("Airdrop")} />
                Airdrop
              </label>
              <label className="badge cursor-pointer">
                <input type="radio" className="me-2" checked={type === "Vesting"} onChange={() => setType("Vesting")} />
                Vesting
              </label>
            </div>

            {type === "Vesting" && (
              <div className="grid md:grid-cols-3 gap-4 mt-4">
                <Input label="Start Date" type="date" value={startDate} onChange={e => setStartDate(e.target.value)} />
                <Input label="Cliff (days)" type="number" min={0} value={cliff} onChange={e => setCliff(Number(e.target.value))} />
                <Input label="Vesting Duration (days)" type="number" min={1} value={duration} onChange={e => setDuration(Number(e.target.value))} />
              </div>
            )}

            <div className="mt-6">
              <div className="text-sm text-textSecondary mb-2">Investor Allocations</div>
              <div className="space-y-3">
                {rows.map((r, i) => (
                  <div key={i} className="grid md:grid-cols-12 gap-3">
                    <div className="md:col-span-7">
                      <Input placeholder="0x..." value={r.wallet} onChange={e => setRow(i, { wallet: e.target.value })} />
                    </div>
                    <div className="md:col-span-4">
                      <Input type="number" placeholder="Amount" value={r.amount} onChange={e => setRow(i, { amount: Number(e.target.value) })} />
                    </div>
                    <div className="md:col-span-1 flex">
                      <Button variant="ghost" className="w-full md:w-auto" onClick={() => removeRow(i)}>Remove</Button>
                    </div>
                  </div>
                ))}
                <Button variant="outline" onClick={addRow}>Add Investor</Button>
              </div>

              <div className="mt-6 flex items-center justify-between">
                <div className="text-sm text-textSecondary">
                  Total to distribute: <span className="badge">{formatNumber(total)}</span>
                </div>
                <Button onClick={() => setReview(true)} disabled={!isValid}>Review & Pay</Button>
              </div>
            </div>

            <Modal open={review} onClose={() => setReview(false)} title="Review Distribution" footer={
              <>
                <Button variant="outline" onClick={() => setReview(false)}>Cancel</Button>
                <Button onClick={execute} loading={executing}>Authorize & Send</Button>
              </>
            }>
              <div className="space-y-2 text-sm">
                <div><b>Type:</b> {type}</div>
                <div><b>Investors:</b> {rows.length}</div>
                <div><b>Total:</b> {formatNumber(total)}</div>
                {type === "Vesting" && (
                  <div className="text-xs text-textSecondary">
                    Start {startDate}, cliff {cliff}d, duration {duration}d
                  </div>
                )}
                <hr className="border-white/10 my-3" />
                <ul className="max-h-48 overflow-auto space-y-1">
                  {rows.map((r, i) => (
                    <li key={i} className="flex items-center justify-between">
                      <span className="text-xs">{r.wallet}</span>
                      <span className="text-xs">{formatNumber(r.amount)}</span>
                    </li>
                  ))}
                </ul>
                <p className="text-xs text-textSecondary mt-2">A small micro-transaction will be requested to authorize distribution execution.</p>
              </div>
            </Modal>
          </Card>
        </div>
      );
    };