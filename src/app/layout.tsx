import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "VOD Analyzer | Valorant",
  description: "Análise de VOD + treinos personalizados para Valorant",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className="min-h-screen bg-valorant-darker antialiased">
        {children}
      </body>
    </html>
  );
}
