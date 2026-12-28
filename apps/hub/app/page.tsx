import { Card, SectorGrid } from "@cgt/ui";

const sectors = [
  { title: "Software", description: "Campus OS, BillMe, centralized authentication, and MPA.", href: "/software" },
  { title: "IoT & Electronics", description: "Embedded systems, telemetry, and sensor projects.", href: "/iot" },
  { title: "Prototyping & CAD", description: "Lightweight specifications, BOMs, and external design references.", href: "/prototyping" },
  { title: "Education & Outreach", description: "Workshops, PHYQUIZ, learning tools, and educational portals.", href: "/education" },
  { title: "Technology & Space Research", description: "Public innovation overviews and future-facing research tools.", href: "/innovation" }
];

export default function HomePage() {
  return (
    <main className="page-shell">
      <section className="hero">
        <p className="eyebrow">One circuit. Many disciplines.</p>
        <h1>Build technology that connects people and ideas.</h1>
        <p>Cubiz Groups of Technology brings software, electronics, prototyping, education, and research together.</p>
      </section>
      <section id="sectors">
        <h2>Explore CGT</h2>
        <SectorGrid sectors={sectors} />
      </section>
      <section id="campus-os">
        <Card>
          <p className="eyebrow">Campus OS starter</p>
          <h2>Projects, teams, and startup guidance in one place.</h2>
          <p>Campus OS brings together project tracking and the MPA guidance workflow for college teams.</p>
          <a href="https://mpa.cubiz.space">Explore MPA</a>
        </Card>
      </section>
    </main>
  );
}
