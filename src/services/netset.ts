    import axios from "axios";

    type CreateTokenParams = {
      name: string;
      symbol: string;
      supply: number;
      decimals: number;
      chain: string;
      metadataUrl?: string;
    };

    export async function createToken(params: CreateTokenParams): Promise<{ contractAddress: string; txHash: string; }> {
      const base = import.meta.env.VITE_NETSET_BASE_URL as string | undefined;
      const key = import.meta.env.VITE_NETSET_API_KEY as string | undefined;

      if (base && key) {
        const client = axios.create({
          baseURL: base,
          headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" }
        });
        // Example shape; replace with real API when available:
        const res = await client.post("/token/create", params);
        return res.data;
      }

      // Mocked fallback
      await new Promise(r => setTimeout(r, 1200));
      const rand = Math.random().toString(16).slice(2, 10);
      return {
        contractAddress: `0x${rand.padEnd(40, "a")}`,
        txHash: `0x${rand.padEnd(64, "b")}`,
      };
    }

    export async function getTokenStatus(contractAddress: string): Promise<{ status: "deploying" | "active" | "failed"; }> {
      // In real integration, poll NetSet /token/status
      await new Promise(r => setTimeout(r, 600));
      return { status: "active" };
    }