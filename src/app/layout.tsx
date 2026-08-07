import type { Metadata } from "next";
import "@fontsource-variable/sora";
import "@fontsource/ibm-plex-sans/400.css";
import "@fontsource/ibm-plex-sans/500.css";
import "@fontsource/ibm-plex-sans/600.css";
import "@fontsource-variable/jetbrains-mono";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Pulso — monitoramento de disponibilidade",
    template: "%s · Pulso",
  },
  description: "Monitore a disponibilidade dos seus serviços e responda incidentes mais rápido.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className="dark">
      <body className="min-h-dvh bg-void text-ink">{children}</body>
    </html>
  );
}
