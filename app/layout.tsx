import type { Metadata } from "next";
import Link from "next/link";
import { DemoModeBadge, StoreSelector } from "@/components/ui";
import "./globals.css";

const navItems = [
  { href: "/", label: "Dashboard", icon: "01" },
  { href: "/today", label: "What to do today", icon: "02" },
  { href: "/products", label: "Products", icon: "03" },
  { href: "/trends", label: "Trends", icon: "04" },
  { href: "/inventory", label: "Inventory", icon: "05" },
  { href: "/reports", label: "Reports", icon: "06" }
];

export const metadata: Metadata = {
  title: "AI Commerce Intelligence",
  description: "Rule-based e-commerce demand, trend, pricing, and inventory intelligence."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">
        <div className="min-h-screen lg:flex">
          <aside className="glass-sidebar border-b border-slate-800 text-white lg:fixed lg:inset-y-0 lg:left-0 lg:w-72 lg:border-b-0 lg:border-r">
            <div className="flex h-full flex-col gap-6 px-5 py-5">
              <Link href="/" className="flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-lg bg-teal-400 text-sm font-black text-slate-950 shadow-lg shadow-teal-950/20">AI</span>
                <span>
                  <span className="block text-xs font-semibold uppercase tracking-[0.22em] text-teal-300">Commerce</span>
                  <span className="block text-lg font-bold text-white">Intelligence</span>
                </span>
              </Link>
              <nav className="flex gap-2 overflow-x-auto lg:flex-col lg:overflow-visible">
                {navItems.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="flex min-w-max items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-slate-300 transition hover:bg-white/10 hover:text-white"
                  >
                    <span className="grid h-7 w-7 place-items-center rounded-md bg-white/10 text-[10px] font-bold text-teal-200">
                      {item.icon}
                    </span>
                    {item.label}
                  </Link>
                ))}
              </nav>
              <div className="mt-auto hidden rounded-lg border border-white/10 bg-white/10 p-4 lg:block">
                <p className="text-sm font-semibold text-white">Decision engine online</p>
                <p className="mt-1 text-sm leading-6 text-slate-300">30 products, explainable local rules, mock demand forecasts, and no external services.</p>
              </div>
            </div>
          </aside>
          <main className="min-h-screen flex-1 px-4 py-6 sm:px-6 lg:ml-72 lg:px-8">
            <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
              <DemoModeBadge />
              <div className="w-full sm:w-80">
                <StoreSelector />
              </div>
            </div>
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}
