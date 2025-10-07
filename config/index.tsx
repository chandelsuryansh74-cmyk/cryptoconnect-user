import {cookieStorage, createStorage} from "wagmi";
import { WagmiAdapter } from "@reown/appkit-adapter-wagmi";
import { mainnet, arbitrum, bsc, polygon, avalanche } from "@reown/appkit/networks";

export const projectId = process.env.NEXT_PUBLIC_PROJECT_ID

if (!projectId) {
  throw new Error("Missing NEXT_PUBLIC_PROJECT_ID environment variable");
}

export const networks = [mainnet, arbitrum, bsc, polygon, avalanche];

export const wagmiAdapter = new WagmiAdapter({
    storage: createStorage({
        storage: cookieStorage,
    }),
    ssr: true,
    networks,
    projectId
});

export const config = wagmiAdapter.wagmiConfig