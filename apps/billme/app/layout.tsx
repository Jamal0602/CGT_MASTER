import type { Metadata } from "next";
import { Footer, Navbar } from "@cgt/ui";
import "./globals.css";

export const metadata: Metadata = { title: "BillMe | CGT", description: "Billing and inventory starter." };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><Navbar><a href="https://cubiz.space">CGT</a><a href="/">BillMe</a></Navbar>{children}<Footer>© {new Date().getFullYear()} CGT BillMe</Footer></body></html>;
}
