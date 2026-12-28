import type { Metadata } from "next";
import { Footer, Navbar } from "@cgt/ui";
import "./globals.css";

export const metadata: Metadata = { title: "Space Hover | CGT", description: "Public overview of CGT's future space research initiative." };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><Navbar><a href="https://cubiz.space">CGT</a><a href="/">Space Hover</a></Navbar>{children}<Footer>CGT · Public initiative overview</Footer></body></html>;
}
