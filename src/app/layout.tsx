import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Providers from "@/components/providers/SessionProvider";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "StartupOps - Digital Infrastructure for Early Stage Founders",
  description: "The unified platform for early-stage founders to manage execution, validate ideas, collaborate with teams, and gain actionable insights to scale efficiently.",
  keywords: ["startup", "founders", "management", "tasks", "analytics", "pitch deck", "investor readiness"],
  authors: [{ name: "StartupOps" }],
  openGraph: {
    title: "StartupOps - Your Startup Operating System",
    description: "Manage execution, validate ideas, and scale efficiently",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.className}>
      <body>
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}
