import type { Metadata } from "next";
import { Footer, Navbar } from "@cgt/ui";
import "./globals.css";

export const metadata: Metadata = {
  title: "CGT Hub — Your digital workspace",
  description: "A connected starting point for CGT software, learning, and engineering."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <Navbar>
          <a className="brand-link" href="/">
            <span className="brand-mark" aria-hidden="true">C</span>
            <span className="brand-copy"><strong>CUBIZ</strong><small>Groups of Technology</small></span>
          </a>
          <a className="nav-apps" href="#applications">Applications</a>
          <a className="nav-cta" href="https://auth.cubiz.space">Administrator sign in <span aria-hidden="true">↗</span></a>
        </Navbar>
        {children}
        <Footer>
          <div className="footer-brand"><span className="brand-mark" aria-hidden="true">C</span><span><strong>CUBIZ</strong><small>Groups of Technology</small></span></div>
          <span>© {new Date().getFullYear()} Cubiz Groups of Technology</span>
          <a href="https://auth.cubiz.space">Administrator access ↗</a>
        </Footer>
      </body>
    </html>
  );
}
