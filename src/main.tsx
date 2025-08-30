    import '@rainbow-me/rainbowkit/styles.css';
    import {
      getDefaultConfig,
      RainbowKitProvider,
    } from '@rainbow-me/rainbowkit';
    import { WagmiProvider } from 'wagmi';
    import {
      mainnet,
      polygon,
      optimism,
      arbitrum,
      base,
    } from 'wagmi/chains';
    import {
      QueryClientProvider,
      QueryClient,
    } from "@tanstack/react-query";

    import React from 'react'
    import ReactDOM from 'react-dom/client'
    import App from './App'
    import './index.css'
    import { AppProvider } from './state/AppState';

    const config = getDefaultConfig({
      appName: "App",
      projectId: "9f4bd472c01ba49282b42e5e1874c2af",
      chains: [mainnet, polygon, optimism, arbitrum, base],
    });

    const queryClient = new QueryClient();

    ReactDOM.createRoot(document.getElementById('root')!).render(
      <React.StrictMode>
        <WagmiProvider config={config}>
          <QueryClientProvider client={queryClient}>
            <RainbowKitProvider>
              <AppProvider>
                <App />
              </AppProvider>
            </RainbowKitProvider>
          </QueryClientProvider>
        </WagmiProvider>
      </React.StrictMode>,
    )