"use client";

import { useMemo, useState } from "react";

const applications = [
  {
    name: "CGT Hub",
    description: "Your starting point for the Cubiz Groups of Technology.",
    category: "Workspace",
    initials: "CG",
    href: "/",
    status: "Available",
    tone: "mint"
  },
  {
    name: "CGT Identity",
    description: "Invite-only sign-in for authorized CGT administrators.",
    category: "Workspace",
    initials: "ID",
    href: "https://auth.cubiz.space",
    status: "Available",
    tone: "green"
  },
  {
    name: "MPA Platform",
    description: "Multi-platform architecture for connected CGT software.",
    category: "Workspace",
    initials: "MP",
    status: "Planned",
    tone: "green"
  },
  {
    name: "Bill Me",
    description: "A future destination for billing and invoicing tools.",
    category: "Workspace",
    initials: "BM",
    status: "Planned",
    tone: "green"
  },
  {
    name: "JA Platform",
    description: "A planned founder and leadership workspace.",
    category: "Workspace",
    initials: "JA",
    status: "Planned",
    tone: "green"
  },
  {
    name: "Space Hover",
    description: "A public overview for CGT's space technology initiative.",
    category: "Engineering",
    initials: "SH",
    status: "Planned",
    tone: "green"
  },
  {
    name: "Course Center",
    description: "A future home for approved CGT courses and learning resources.",
    category: "Learning",
    initials: "LE",
    status: "Planned",
    tone: "green"
  },
  {
    name: "Engineering Labs",
    description: "A future directory for electronics and prototyping projects.",
    category: "Engineering",
    initials: "EN",
    status: "Planned",
    tone: "green"
  },
  {
    name: "CGT Operations",
    description: "A future control center for approved internal tools.",
    category: "Workspace",
    initials: "OP",
    status: "Planned",
    tone: "green"
  }
];

const filters = ["All", "Workspace", "Learning", "Engineering"] as const;

export function HubLauncher() {
  const [activeFilter, setActiveFilter] = useState<(typeof filters)[number]>("All");
  const [query, setQuery] = useState("");
  const visibleApps = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return applications.filter((app) => {
      const matchesFilter = activeFilter === "All" || app.category === activeFilter;
      const matchesQuery = !normalizedQuery ||
        `${app.name} ${app.description} ${app.category}`.toLowerCase().includes(normalizedQuery);
      return matchesFilter && matchesQuery;
    });
  }, [activeFilter, query]);

  return (
    <section className="apps-section" id="applications" aria-labelledby="apps-title">
      <div className="section-heading">
        <div>
          <p className="eyebrow">The CGT network</p>
          <h2 id="apps-title">Find your space.</h2>
          <p className="section-description">A clear view of what is ready and what is taking shape.</p>
        </div>
        <label className="search-box">
          <span className="search-icon" aria-hidden="true">⌕</span>
          <span className="sr-only">Search applications</span>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search applications"
          />
          <kbd>/</kbd>
        </label>
      </div>
      <div className="launcher-toolbar">
        <div className="filter-list" role="group" aria-label="Filter applications">
          {filters.map((filter) => (
            <button
              className={`filter-button${activeFilter === filter ? " selected" : ""}`}
              key={filter}
              onClick={() => setActiveFilter(filter)}
              type="button"
              aria-pressed={activeFilter === filter}
            >
              {filter}
            </button>
          ))}
        </div>
        <p className="availability"><span className="status-dot" /> {applications.filter((app) => app.status === "Available").length} apps available</p>
      </div>
      {visibleApps.length > 0 ? (
        <div className="app-grid">
          {visibleApps.map((app, index) => (
            <article className={`app-card app-card-${app.tone}`} key={app.name} style={{ animationDelay: `${index * 70}ms` }}>
              <div className="app-card-top">
                <div className="app-icon" aria-hidden="true">{app.initials}</div>
                <span className={`app-status${app.status === "Available" ? " app-status-live" : ""}`}>
                  {app.status === "Available" && <span className="status-dot" />}
                  {app.status}
                </span>
              </div>
              <div className="app-card-copy">
                <p className="app-category">{app.category}</p>
                <h3>{app.name}</h3>
                <p>{app.description}</p>
              </div>
              {app.href ? (
                <a className="app-open" href={app.href} aria-label={`Open ${app.name}`}>
                  Open application <span aria-hidden="true">↗</span>
                </a>
              ) : (
                <span className="app-open app-open-disabled">In the works <span aria-hidden="true">✳</span></span>
              )}
            </article>
          ))}
        </div>
      ) : (
        <p className="empty-state" role="status">No applications match “{query}”. Try a different search.</p>
      )}
      <p className="future-note"><span aria-hidden="true">✳</span> New destinations will appear here as they are ready.</p>
    </section>
  );
}
