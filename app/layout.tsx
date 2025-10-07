import type { Metadata } from "next";
import "./globals.css"
import { headers } from "next/headers";
import ContextProvider from "@/context/index";
import { Toaster } from 'react-hot-toast'


export const metadata: Metadata = {
  title: "CryptoConnect",
  description: "CryptoConnect is a platform where users can buy/sell usdt and get the best rates among all p2p exchanges.",
};

export default async function RootLayout({ children, }: { children: React.ReactNode; }) {

  const cookies = (await headers()).get("cookie") || "";

  return (
    <html lang="en">
        <head>
          <link
  rel="stylesheet"
  type="text/css"
  charSet="UTF-8"
  href="https://cdnjs.cloudflare.com/ajax/libs/slick-carousel/1.6.0/slick.min.css"
/>
<link
  rel="stylesheet"
  type="text/css"
  href="https://cdnjs.cloudflare.com/ajax/libs/slick-carousel/1.6.0/slick-theme.min.css"
/>
        </head>
        <body
          className="antialiased"
        >
          <ContextProvider cookies={cookies}>
            <Toaster position="bottom-left" />
            <main className="root">
              {children}
            </main>
          </ContextProvider>
        </body>
    </html>
  );
}
