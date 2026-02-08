import React from "react";

const recentRows = [
  {
    name: "Methodological Frameworks",
    agent: "Researcher",
    created: "6 Jul 2024",
    status: "Thread initialization",
    state: "pending"
  },
  {
    name: "Identifying Gaps in the Existing Literature",
    agent: "Researcher",
    created: "6 Jul 2024",
    status: "Section 4 writing",
    state: "pending"
  },
  {
    name: "Predicting Turnover: Regression Experiment #4",
    agent: "Researcher",
    created: "6 Jul 2024",
    status: "Assembly & export",
    state: "pending"
  },
  {
    name: "Data Cleaning & Feature Engineering Brainstorm",
    agent: "Researcher",
    created: "6 Jul 2024",
    status: "Complete",
    state: "complete"
  },
  {
    name: "Data Cleaning & Feature Engineering Brainstorm",
    agent: "Researcher",
    created: "6 Jul 2024",
    status: "Complete",
    state: "complete"
  },
  {
    name: "Methodological Frameworks",
    agent: "Researcher",
    created: "6 Jul 2024",
    status: "Complete",
    state: "complete"
  },
  {
    name: "Developing Protocols for Scoping, Systematic, and Realist Reviews",
    agent: "Researcher",
    created: "6 Jul 2024",
    status: "Complete",
    state: "complete"
  },
  {
    name: "Designing a Rigorous Knowledge Protocol",
    agent: "Researcher",
    created: "6 Jul 2024",
    status: "Complete",
    state: "complete"
  }
];

const sidebarItems = [
  "New chat",
  "Chats",
  "Quick Agents",
  "Agents",
  "Knowledge",
  "Personas",
  "Lists",
  "Plans",
  "Data Sources"
];

const todayItems = [
  "Predicting Turnover: Regr...",
  "Enhancing Academic Writi...",
  "Footnotes and Frameworks"
];

const yesterdayItems = [
  "Methodological Framewor...",
  "Enhancing Academic Writi...",
  "Designing a Rigorous Kno...",
  "Ethics and Integrity in A...",
  "Methodological Framewor...",
  "Enhancing Academic Writi...",
  "Designing a Rigorous Kno..."
];

export default function App() {
  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-mark">
            <span className="brand-orbit" />
          </div>
          <div className="brand-name">
            <span className="brand-title">Evolve</span>
          </div>
        </div>

        <nav className="sidebar-nav">
          {sidebarItems.map((item) => (
            <button
              key={item}
              className={`nav-item ${item === "Agents" ? "active" : ""}`}
              type="button"
            >
              <span className="nav-icon" />
              <span>{item}</span>
            </button>
          ))}
        </nav>

        <div className="sidebar-section">
          <div className="section-title">Today</div>
          <div className="section-list">
            {todayItems.map((item) => (
              <div className="section-item" key={item}>
                {item}
              </div>
            ))}
          </div>
        </div>

        <div className="sidebar-section">
          <div className="section-title">Yesterday</div>
          <div className="section-list">
            {yesterdayItems.map((item) => (
              <div className="section-item" key={item}>
                {item}
              </div>
            ))}
          </div>
        </div>

        <button className="collapse-btn" type="button">
          <span className="collapse-icon" />
          Collapse sidebar
        </button>
      </aside>

      <div className="main-panel">
        <header className="top-bar">
          <div className="top-tabs">
            <button type="button" className="tab active">Dashboard</button>
            <button type="button" className="tab">App Store</button>
          </div>
          <div className="top-actions">
            <div className="search-field">
              <span className="search-icon" />
              <input placeholder="Search..." />
            </div>
            <div className="avatar">AP</div>
          </div>
        </header>

        <main className="content">
          <section className="hero">
            <p className="eyebrow">Hand this off to an agent</p>
            <div className="agent-row">
              <div className="agent-pill">
                <span className="agent-icon">A</span>
                Evolve Frontend Translator Agent
                <span className="pill-caret" />
              </div>
              <div className="agent-pill small">GPT 5</div>
              <div className="agent-pill small">
                <span className="flow-icon" />
                Main
              </div>
              <button className="primary-btn" type="button">
                <span className="play-icon" />
                Start a run
              </button>
            </div>
          </section>

          <section className="recents">
            <div className="recents-header">
              <div>
                <h2>Recents</h2>
                <div className="inline-search">
                  <span className="search-icon" />
                  <input placeholder="Search" />
                </div>
              </div>
              <div className="filter-row">
                <button type="button" className="chip">
                  Agent
                  <span className="chip-caret" />
                </button>
                <button type="button" className="chip">
                  Status
                  <span className="chip-caret" />
                </button>
                <button type="button" className="chip">
                  Recently...
                  <span className="chip-caret" />
                </button>
                <button type="button" className="view-toggle active" aria-label="Grid view" />
                <button type="button" className="view-toggle" aria-label="List view" />
              </div>
            </div>

            <div className="table">
              <div className="table-head">
                <div className="table-cell checkbox">
                  <input type="checkbox" />
                </div>
                <div className="table-cell name">Name</div>
                <div className="table-cell agent">Agent</div>
                <div className="table-cell created">Created</div>
                <div className="table-cell status">Status</div>
                <div className="table-cell options" />
              </div>
              {recentRows.map((row, index) => (
                <div className="table-row" key={`${row.name}-${index}`}>
                  <div className="table-cell checkbox">
                    <input type="checkbox" />
                  </div>
                  <div className="table-cell name">{row.name}</div>
                  <div className="table-cell agent">
                    <span className="badge">
                      <span className="badge-icon" />
                      {row.agent}
                    </span>
                  </div>
                  <div className="table-cell created">{row.created}</div>
                  <div className="table-cell status">
                    <span className={`status-pill ${row.state}`}>
                      {row.state === "complete" ? "Complete" : row.status}
                    </span>
                  </div>
                  <div className="table-cell options">
                    <span className="dots">...</span>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
