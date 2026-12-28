import type { Metadata } from "next";
import { Footer, Navbar } from "@cgt/ui";
import "./globals.css";

export const metadata: Metadata = { title: "MPA | CGT", description: "Multi Project Association project and startup guidance." };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><Navbar><a href="https://cubiz.space">CGT</a><a href="/">MPA</a></Navbar>{children}<Footer>© {new Date().getFullYear()} CGT MPA</Footer></body></html>;
}
