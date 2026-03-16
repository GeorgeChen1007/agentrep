import '@/styles/globals.css';
import { Web3Providers } from '@/config/wagmi';

export default function App({ Component, pageProps }) {
  return (
    <Web3Providers>
      <Component {...pageProps} />
    </Web3Providers>
  );
}
