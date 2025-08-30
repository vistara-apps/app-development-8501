    import axios from "axios";

    export async function sendBatchTokens(_: {
      projectId: string;
      contractAddress: string;
      chain: string;
      distributions: { investorWalletAddress: string; tokenAmount: number; }[];
    }): Promise<{ ok: true; txHash: string; }> {
      const base = import.meta.env.VITE_TURNKEY_BASE_URL as string | undefined;
      const key = import.meta.env.VITE_TURNKEY_API_KEY as string | undefined;

      if (base && key) {
        const client = axios.create({
          baseURL: base,
          headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" }
        });
        const res = await client.post("/payment/execute", _);
        return res.data;
      }

      // Mock
      await new Promise(r => setTimeout(r, 1000));
      return { ok: true, txHash: `0x${Math.random().toString(16).slice(2).padEnd(64, "c")}` };
    }