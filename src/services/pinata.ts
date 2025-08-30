    import axios from "axios";

    export async function pinJSONToIPFS(data: unknown): Promise<{ IpfsHash: string; url: string; }> {
      const base = (import.meta.env.VITE_PINATA_BASE_URL as string | undefined) || "https://api.pinata.cloud";
      const key = import.meta.env.VITE_PINATA_API_KEY as string | undefined;
      const secret = import.meta.env.VITE_PINATA_SECRET as string | undefined;

      if (key && secret) {
        const client = axios.create({
          baseURL: base,
          headers: {
            pinata_api_key: key,
            pinata_secret_api_key: secret,
          }
        });
        const res = await client.post("/pinning/pinJSONToIPFS", { pinataContent: data });
        return { IpfsHash: res.data.IpfsHash, url: `ipfs://${res.data.IpfsHash}` };
      }

      // Mock
      await new Promise(r => setTimeout(r, 300));
      const hash = Math.random().toString(36).slice(2).padEnd(46, "x");
      return { IpfsHash: hash, url: `ipfs://${hash}` };
    }