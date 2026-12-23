import type { Metadata } from "next";
import type { ReactNode } from "react";

import "./globals.css";

export const metadata: Metadata = {
  title: "Korelia",
  description: "System CRM do zarządzania relacjami z klientami.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="pl">
      <body className="bg-base-200 text-base-content antialiased">
        {children}
      </body>
    </html>
  );
}
