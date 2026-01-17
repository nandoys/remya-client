import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Toaster } from "react-hot-toast";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { SpeedInsights } from "@vercel/speed-insights/next"
import Providers from "@/components/Providers";
import { RegionProvider } from "@/lib/context/RegionContext";
import { OrderProvider } from "@/lib/context/OrderContext";
import { AuthProvider } from "@/lib/context/AuthContext";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "GrandMax Infinity | Une vision infinie du commerce",
  description: "Leader en E-commerce des produits de qualité.",
  keywords: ["GrandMax", "GrandMax Infinity", "E-commerce", "Produits de qualité"],
  icons: {
    icon: "/favicon.ico",
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body className={inter.className} suppressHydrationWarning>

        <Providers>
          <RegionProvider>
            <AuthProvider>
              <OrderProvider>
                <div className="flex flex-col min-h-screen bg-grandmax-light">
                  <Toaster position="top-center" />
                  <Header />
                  <main className="flex-1">
                    {children}
                  </main>
                  <Footer />
                </div>
              </OrderProvider>
            </AuthProvider>
          </RegionProvider>
        </Providers>
        
        <SpeedInsights />
      </body>
    </html>
  );
}
