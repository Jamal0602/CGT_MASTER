import type { Metadata } from "next";
import { Footer, Navbar } from "@cgt/ui";
import "./globals.css";

export const metadata: Metadata = {
  title: "Cubiz Groups of Technology",
  description: "A single-circuit technology and engineering organization."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <Navbar><a href="/">CGT</a><a href="#sectors">Sectors</a><a href="#campus-os">Campus OS</a></Navbar>
        {children}
        <Footer>© {new Date().getFullYear()} Cubiz Groups of Technology</Footer>
      </body>
    </html>
  );
}
