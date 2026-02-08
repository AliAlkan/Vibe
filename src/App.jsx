import React from "react";

const imgEllipse452 =
  "https://www.figma.com/api/mcp/asset/0118346b-504d-43a6-aed9-aabe3fdcdda7";
const imgLayer1 =
  "https://www.figma.com/api/mcp/asset/ec1d12cd-75c6-49b8-850d-a45965c475ec";
const imgIconSearch =
  "https://www.figma.com/api/mcp/asset/4535d0b2-c2ea-4716-b7f9-b158c3ae63b7";
const imgVector1 =
  "https://www.figma.com/api/mcp/asset/4f74ba59-dc72-443c-b472-e296fbaf39d2";
const imgVector2 =
  "https://www.figma.com/api/mcp/asset/64eae3ea-6044-4d72-be96-a6a0c0c0e88a";
const imgVector3 =
  "https://www.figma.com/api/mcp/asset/bf4cd9b0-e505-4298-861f-437142c47d85";
const imgVector4 =
  "https://www.figma.com/api/mcp/asset/0c1ace73-76f7-4dae-8f43-b012d9c39ed9";
const imgVector5 =
  "https://www.figma.com/api/mcp/asset/a7b5d90d-8f32-4435-bcd8-bc4bd5901c59";
const imgVector6 =
  "https://www.figma.com/api/mcp/asset/c6718e65-ef41-45b1-aee8-e24865d54158";
const imgVector7 =
  "https://www.figma.com/api/mcp/asset/0ef2552e-1e31-4bc9-bb15-23a695676d2d";
const imgVector8 =
  "https://www.figma.com/api/mcp/asset/3e646548-2849-4ae7-bdeb-552292fbb614";
const imgVector9 =
  "https://www.figma.com/api/mcp/asset/e1eb4783-1650-4e6a-a057-22e4ef305a55";
const imgVector27 =
  "https://www.figma.com/api/mcp/asset/739dc8a0-eadc-4a4e-86a5-6bb5836ee4a2";
const imgVector29 =
  "https://www.figma.com/api/mcp/asset/af23f0df-c3d4-4437-a029-c6df37c2656c";
const imgVector30 =
  "https://www.figma.com/api/mcp/asset/748d2a02-e34a-4ce2-b06f-61c6d2b3d581";
const imgVector31 =
  "https://www.figma.com/api/mcp/asset/aa371a3d-1025-480f-a25b-b311bd1715f2";
const imgVector32 =
  "https://www.figma.com/api/mcp/asset/ccce6f24-ddc3-4136-bda2-33326a5c3240";
const imgVector33 =
  "https://www.figma.com/api/mcp/asset/835421ae-dabb-4abd-b20a-2e3c46d381f7";
const imgVector34 =
  "https://www.figma.com/api/mcp/asset/1e93d55a-af76-4c3b-90fb-ea632d95969e";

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
  }
];

const sidebarItems = [
  { label: "New chat", icon: imgVector1 },
  { label: "Chats", icon: imgVector2 },
  { label: "Quick Agents", icon: imgVector3 },
  { label: "Agents", icon: imgVector4, active: true },
  { label: "Knowledge", icon: imgVector5 },
  { label: "Personas", icon: imgVector6 },
  { label: "Lists", icon: imgVector7 },
  { label: "Plans", icon: imgVector8 },
  { label: "Data Sources", icon: imgVector9 }
];

const todayItems = [
  "Predicting Turnover: Regression Experiment #4",
  "Enhancing Academic Writing and Communication",
  "Footnotes and Frameworks"
];

const yesterdayItems = [
  "Methodological Frameworks",
  "Enhancing Academic Writing",
  "Designing a Rigorous Knowledge Protocol",
  "Ethics and Integrity in Academia",
  "Methodological Frameworks",
  "Enhancing Academic Writing",
  "Designing a Rigorous Knowledge Protocol"
];

const agentOptions = [
  {
    name: "EvoResearcher",
    desc: "A focused helper for end-to-end research.",
    icon: imgVector29,
    active: true
  },
  {
    name: "Course Designer",
    desc: "Designs courses from outcomes to activities to assessment.",
    icon: imgVector31
  },
  {
    name: "EvoCoder",
    desc: "Writes and fixes code with tests and docs.",
    icon: imgVector32
  },
  {
    name: "EvoBuilder",
    desc: "Creates and submits reports on GitHub.",
    icon: imgVector33
  },
  {
    name: "Jira Ticket Agent",
    desc: "Picks up events and creates Jira tickets.",
    icon: imgVector34
  }
];

export default function App() {
  return (
    <div className="agents-browse">
      <div className="hero-glow">
        <img alt="" src={imgEllipse452} />
      </div>

      <header className="top-bar">
        <div className="logo">
          <img alt="Evolve" src={imgLayer1} />
        </div>
        <div className="top-tabs">
          <button type="button" className="tab">
            DASHBOARD
          </button>
          <button type="button" className="tab">
            APP STORE
          </button>
        </div>
        <div className="top-actions">
          <div className="search-field">
            <img alt="" src={imgIconSearch} />
            <span>Search...</span>
          </div>
          <div className="avatar">AP</div>
        </div>
      </header>

      <aside className="sidebar">
        <div className="sidebar-group">
          {sidebarItems.map((item, index) => (
            <button
              key={`${item.label}-${index}`}
              className={`nav-item ${item.active ? "active" : ""}`}
              type="button"
            >
              <span className="nav-icon">
                <img alt="" src={item.icon} />
              </span>
              <span>{item.label}</span>
            </button>
          ))}
        </div>

        <div className="sidebar-history">
          <div className="section-title">Today</div>
          {todayItems.map((item) => (
            <div className="section-item" key={item}>
              {item}
            </div>
          ))}
          <div className="section-title">Yesterday</div>
          {yesterdayItems.map((item) => (
            <div className="section-item" key={item}>
              {item}
            </div>
          ))}
        </div>

        <button className="collapse-btn" type="button">
          <span className="collapse-icon">
            <img alt="" src={imgVector27} />
          </span>
          Collapse sidebar
        </button>
      </aside>

      <main className="main-content">
        <section className="hero">
          <h1>Hand this off to an agent</h1>
          <div className="prompt-card">
            <p>
              What do you want to research? (e.g. A literature review on
              retrieval-augmented generation for medical QA, focusing on
              evaluation methods and failure modes).
            </p>
            <div className="prompt-controls">
              <div className="agent-select">
                <span className="agent-pill">EvoResearcher</span>
                <span className="agent-pill">GPT 5</span>
                <span className="agent-pill">+ Sources</span>
                <span className="agent-pill">5</span>
                <span className="agent-pill">12</span>
                <span className="agent-pill">More</span>
              </div>
              <button className="primary-btn" type="button">
                <span className="play-icon" />
                Start a run
              </button>
            </div>

            <div className="agent-dropdown">
              <div className="dropdown-search">
                <img alt="" src={imgIconSearch} />
                <span>Search agents</span>
              </div>
              {agentOptions.map((agent) => (
                <div
                  className={`dropdown-item ${agent.active ? "active" : ""}`}
                  key={agent.name}
                >
                  <div className="dropdown-icon">
                    <img alt="" src={agent.icon} />
                  </div>
                  <div className="dropdown-copy">
                    <div className="dropdown-title">{agent.name}</div>
                    <div className="dropdown-sub">{agent.desc}</div>
                  </div>
                  {agent.active ? (
                    <span className="dropdown-check">
                      <img alt="" src={imgVector30} />
                    </span>
                  ) : null}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="recents">
          <div className="recents-header">
            <div className="recents-title">Recents</div>
            <div className="recents-tools">
              <div className="inline-search">
                <img alt="" src={imgIconSearch} />
                <span>Search</span>
              </div>
              <div className="filter-row">
                <button type="button" className="chip">
                  Agent
                </button>
                <button type="button" className="chip">
                  Status
                </button>
                <button type="button" className="chip">
                  Recently...
                </button>
              </div>
            </div>
          </div>

          <div className="table">
            <div className="table-head">
              <div className="table-cell checkbox" />
              <div className="table-cell name">Name</div>
              <div className="table-cell agent">Agent</div>
              <div className="table-cell created">Created</div>
              <div className="table-cell status">Status</div>
              <div className="table-cell options" />
            </div>
            {recentRows.map((row, index) => (
              <div className="table-row" key={`${row.name}-${index}`}>
                <div className="table-cell checkbox" />
                <div className="table-cell name">{row.name}</div>
                <div className="table-cell agent">
                  <span className="badge">{row.agent}</span>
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
  );
}
