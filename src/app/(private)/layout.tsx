
import type { ReactNode } from "react";
import { Sidebar } from "@/components/layout/sidebar";
import { Header } from "@/components/layout/header";

interface PrivateLayoutProps {
  children: ReactNode;
}

export default function PrivateLayout({
  children,
}: PrivateLayoutProps) {
  return (
    <div className="min-h-screen bg-slate-50">
      <Sidebar />

      <div className="md:pl-64">
        <Header />

        <main className="p-6">
          {children}
        </main>
      </div>
    </div>
  );
}
