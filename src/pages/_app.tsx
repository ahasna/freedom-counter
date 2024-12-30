// src/pages/_app.tsx
import "../styles/globals.css";
import { LanguageProvider } from "../context/LanguageContext";
import type { AppProps } from "next/app";

function MyApp({ Component, pageProps }: AppProps) {
  return (
    <LanguageProvider>
      {/*
        Remove any container or max-width constraints here,
        so child components (like Timer) can expand fully.
      */}
      <Component {...pageProps} />
    </LanguageProvider>
  );
}

export default MyApp;
