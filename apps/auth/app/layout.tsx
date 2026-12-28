import type { Metadata } from "next";
import { Footer, Navbar } from "@cgt/ui";
import "./globals.css";

export const metadata: Metadata = { title: "CGT Auth", description: "Centralized CGT sign-in." };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><Navbar><a href="https://cubiz.space">CGT</a><a href="/">Sign in</a></Navbar>{children}<Footer>CGT identity services</Footer></body></html>;
}
