import type { AnchorHTMLAttributes, ButtonHTMLAttributes, HTMLAttributes, ReactNode } from "react";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & { variant?: "primary" | "secondary" };

export function Button({ className = "", variant = "primary", ...props }: ButtonProps) {
  return (
    <button
      className={`cgt-button cgt-button-${variant} inline-flex items-center justify-center rounded-md px-4 py-2 font-semibold transition-colors disabled:opacity-50 ${className}`.trim()}
      {...props}
    />
  );
}

export function Card({ className = "", ...props }: HTMLAttributes<HTMLElement>) {
  return <section className={`cgt-card rounded-xl border border-slate-700 bg-slate-900 p-6 text-slate-100 ${className}`.trim()} {...props} />;
}

export function Navbar({ children }: { children: ReactNode }) {
  return <nav className="cgt-navbar flex items-center justify-between gap-4 bg-slate-950 px-6 py-4">{children}</nav>;
}

export function Footer({ children }: { children: ReactNode }) {
  return <footer className="cgt-footer flex items-center justify-between gap-4 bg-slate-950 px-6 py-4">{children}</footer>;
}

export type Sector = { title: string; description: string; href: string };

export function SectorGrid({ sectors }: { sectors: Sector[] }) {
  return (
    <div className="cgt-sector-grid grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
      {sectors.map((sector) => (
        <Card key={sector.title}>
          <h3>{sector.title}</h3>
          <p>{sector.description}</p>
          <a href={sector.href}>Explore</a>
        </Card>
      ))}
    </div>
  );
}

export function Link({ className = "", ...props }: AnchorHTMLAttributes<HTMLAnchorElement>) {
  return <a className={`cgt-link text-blue-300 underline-offset-4 hover:underline ${className}`.trim()} {...props} />;
}
