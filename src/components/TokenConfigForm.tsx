    import React, { useMemo, useState } from "react";
    import { Card } from "./ui/Card";
    import { Input } from "./ui/Input";
    import { Button } from "./ui/Button";
    import { Modal } from "./ui/Modal";
    import { CHAINS } from "../services/chains";
    import { pinJSONToIPFS } from "../services/pinata";
    import { createToken, getTokenStatus } from "../services/netset";
    import { useApp } from "../state/AppState";

    export const TokenConfigForm: React.FC = () => {
      const { founder, createProject, updateProject } = useApp();
      const [name, setName] = useState("");
      const [symbol, setSymbol] = useState("");
      const [supply, setSupply] = useState<number>(1000000);
      const [decimals, setDecimals] = useState<number>(18);
      const [chain, setChain] = useState(CHAINS[1].id); // default polygon
      const [loading, setLoading] = useState(false);
      const [review, setReview] = useState(false);
      const [result, setResult] = useState<{ address: string; tx: string } | null>(null);

      const currentChain = useMemo(() => CHAINS.find(c => c.id === chain)!, [chain]);

      const estCost = currentChain.estDeploymentUsd;

      const valid = name.length >= 2 && symbol.length >= 2 && supply > 0 && decimals >= 0 && decimals <= 18;

      async function handleCreate() {
        setReview(false);
        setLoading(true);
        try {
          // 1) Upload token metadata to IPFS (mockable)
          const metadata = { name, symbol, description: `${name} Token`, image: "ipfs://placeholder" };
          const pin = await pinJSONToIPFS(metadata);

          // 2) Create token via NetSet (mockable)
          const res = await createToken({
            name, symbol, supply, decimals, chain, metadataUrl: pin.url
          });

          // 3) Create local project
          const project = createProject({
            founderId: founder.founderId,
            tokenName: name,
            tokenSymbol: symbol,
            tokenSupply: supply,
            chain,
            contractAddress: res.contractAddress,
            status: "deploying"
          });

          // 4) Poll status then update
          const stat = await getTokenStatus(res.contractAddress);
          updateProject(project.projectId, { status: stat.status });

          setResult({ address: res.contractAddress, tx: res.txHash });
        } catch (e) {
          console.error(e);
          alert("Failed to deploy token. Please verify parameters and try again.");
        } finally {
          setLoading(false);
        }
      }

      return (
        <div className="grid-12">
          <Card className="col-span-12 lg:col-span-8" title="No-Code Token Creator" subtitle="Deploy ERC-20 compatible token across popular EVM chains.">
            <div className="grid md:grid-cols-2 gap-4">
              <Input label="Token Name" placeholder="MyToken" value={name} onChange={e => setName(e.target.value)} />
              <Input label="Symbol" placeholder="MTK" value={symbol} onChange={e => setSymbol(e.target.value.toUpperCase())} />
              <Input label="Total Supply" type="number" min={1} value={supply} onChange={e => setSupply(Number(e.target.value))} />
              <Input label="Decimals" type="number" min={0} max={18} value={decimals} onChange={e => setDecimals(Number(e.target.value))} />
              <label className="block">
                <div className="mb-1 text-sm text-textSecondary">Target Chain</div>
                <select className="input" value={chain} onChange={e => setChain(e.target.value)}>
                  {CHAINS.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                </select>
              </label>
            </div>

            <div className="mt-6 flex items-center justify-between">
              <div className="text-sm text-textSecondary">
                Estimated deployment cost on {currentChain.name}: <span className="badge">${estCost.toFixed(2)}</span>
              </div>
              <Button onClick={() => setReview(true)} disabled={!valid} variant="primary">Review Deployment</Button>
            </div>

            <Modal open={review} onClose={() => setReview(false)} title="Review Token Deployment" footer={
              <>
                <Button variant="outline" onClick={() => setReview(false)}>Cancel</Button>
                <Button onClick={handleCreate} loading={loading}>Confirm & Deploy</Button>
              </>
            }>
              <ul className="space-y-2 text-sm">
                <li><b>Name:</b> {name}</li>
                <li><b>Symbol:</b> {symbol}</li>
                <li><b>Supply:</b> {supply.toLocaleString()}</li>
                <li><b>Decimals:</b> {decimals}</li>
                <li><b>Chain:</b> {currentChain.name}</li>
                <li><b>Estimated Cost:</b> ${estCost.toFixed(2)}</li>
              </ul>
              <p className="text-xs text-textSecondary mt-3">By confirming, your connected wallet will be used to sign deployment transactions via the selected provider. Ensure you understand gas costs and risks.</p>
            </Modal>
          </Card>

          <Card className="col-span-12 lg:col-span-4" title="Result" subtitle="Deployment status and details.">
            {!result ? (
              <div className="text-sm text-textSecondary">After deployment, your contract address and transaction hash will appear here.</div>
            ) : (
              <div className="space-y-2 text-sm">
                <div><b>Contract Address:</b> {result.address}</div>
                <div><b>Transaction Hash:</b> {result.tx}</div>
                <div className="badge mt-2">Deployment Active</div>
              </div>
            )}
          </Card>
        </div>
      );
    };