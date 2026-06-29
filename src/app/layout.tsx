import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import MainLayout from "@/components/MainLayout";
import StoreProvider from "@/store/StoreProvider";
import { ConfigProvider } from "antd";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Restaurant OS",
  description: "Generic Food Restaurant Platform",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        {/* Ant Design ConfigProvider to sync themes */}
        <ConfigProvider
          theme={{
            token: {
              colorPrimary: "#D32F2F", // Matches your brand-primary
              colorInfo: "#D32F2F",
              colorBgBase: "#ffffff",
              colorTextBase: "#1f2937",
            },
          }}
        >
          <StoreProvider>
            <MainLayout>{children}</MainLayout>
          </StoreProvider>
        </ConfigProvider>
      </body>
    </html>
  );
}
