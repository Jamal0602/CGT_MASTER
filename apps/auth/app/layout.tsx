import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = { title: "Administrator sign in · CGT", description: "Secure, invite-only administrator sign-in for CGT." };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
