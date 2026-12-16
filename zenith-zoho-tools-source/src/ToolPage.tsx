import { useState } from "react";
import zenithLogo from "./assets/zenith-logo.png";

type ChoiceGroup = {
  question: string;
  type: "multi" | "single" | "select";
  options: string[];
  placeholder?: string;
};

type ToolStep = {
  label: string;
  groups: ChoiceGroup[];
};

export type ToolConfig = {
  slug: string;
  kind: "ai" | "integration" | "automation";
  eyebrow: string;
  title: string;
  description: string;
  action: string;
  plannerTitle: string;
  plannerSubtitle: string;
  accentLabel: string;
  resultTitle: string;
  resultCopy: string;
  ctaTitle: string;
  ctaCopy: string;
  proofItems: [string, string][];
  nodes: { label: string; mark: string }[];
  steps: ToolStep[];
};

const toolConfigs: ToolConfig[] = [
  {
    slug: "zoho-ai-agent-mcp-planner",
    kind: "ai",
    eyebrow: "Free Zoho tool",
    title: "Plan Your Zoho AI Agent Integration",
    description:
      "Explore how AI agents can interact with your Zoho environment using the Model Context Protocol (MCP). Build a clear implementation plan for your AI workflows.",
    action: "Start planning",
    plannerTitle: "Zoho AI Agent MCP Integration Planner",
    plannerSubtitle: "Environment & MCP strategy",
    accentLabel: "AI readiness",
    resultTitle: "Your AI agent integration roadmap is ready.",
    resultCopy:
      "You have a practical starting point for connecting an AI agent to your Zoho environment securely, with clear priorities for context, actions, and oversight.",
    ctaTitle: "Need help planning your Zoho AI environment?",
    ctaCopy: "Turn your MCP strategy into a secure, production-ready agent workflow.",
    proofItems: [
      ["60 sec", "guided assessment"],
      ["4 steps", "MCP strategy roadmap"],
      ["6 safeguards", "security areas reviewed"],
      ["Instant", "AI integration plan"],
    ],
    nodes: [
      { label: "Zoho CRM", mark: "CRM" },
      { label: "Zoho Desk", mark: "Desk" },
      { label: "Zoho Books", mark: "Books" },
      { label: "API Gateway", mark: "API" },
      { label: "Context tools", mark: "CTX" },
      { label: "Delegate workflows", mark: "Flow" },
    ],
    steps: [
      {
        label: "Environment & MCP strategy",
        groups: [
          {
            question: "Which Zoho applications will the AI agent access? (Select all that apply)",
            type: "multi",
            options: ["Zoho CRM", "Zoho Books", "Zoho Desk", "Zoho Creator", "Zoho Cliq", "Zoho People"],
          },
          {
            question: "What is the primary objective of your AI agent?",
            type: "single",
            options: [
              "Automate customer support & ticketing via MCP",
              "Contextual data retrieval & search across Zoho apps",
              "Workflow triggers & multi-app task automation",
              "Custom Deluge & MCP server script execution",
            ],
          },
          {
            question: "Estimated Monthly API / Interaction Volume",
            type: "select",
            options: ["Under 5,000 requests", "5,000 – 25,000 requests", "25,000 – 100,000 requests", "100,000+ requests"],
            placeholder: "Select an estimated monthly volume",
          },
        ],
      },
      {
        label: "Agent permissions",
        groups: [
          {
            question: "What level of access should your AI agent have?",
            type: "single",
            options: ["Read-only data access", "Create and update records", "Trigger approved workflows", "Full controlled agent actions"],
          },
          {
            question: "Which safeguards are required? (Select all that apply)",
            type: "multi",
            options: ["Human approval", "Action audit log", "Role-based access", "Sensitive-field masking", "Rate limiting", "Sandbox testing"],
          },
        ],
      },
      {
        label: "Delivery priorities",
        groups: [
          {
            question: "What matters most for the first implementation?",
            type: "single",
            options: ["Fast proof of concept", "Enterprise security", "High-volume scalability", "Broad multi-app coverage"],
          },
          {
            question: "When would you like to launch?",
            type: "single",
            options: ["Within 30 days", "1–3 months", "3–6 months", "Still exploring"],
          },
        ],
      },
      {
        label: "Review your roadmap",
        groups: [
          {
            question: "How would you like to move forward?",
            type: "single",
            options: ["Build with our internal team", "Work with a Zoho specialist", "Start with a technical discovery", "Save this plan for later"],
          },
        ],
      },
    ],
  },
  {
    slug: "zoho-app-integration-finder",
    kind: "integration",
    eyebrow: "Free Zoho tool",
    title: "Bring Your Business Applications Together",
    description:
      "Discover potential integrations between Zoho applications and the other software your business relies on. Sync data, connect tools, and automate workflows.",
    action: "Explore integrations",
    plannerTitle: "Zoho & App Integration Finder",
    plannerSubtitle: "Tool & ecosystem mapping",
    accentLabel: "Connected systems",
    resultTitle: "Your integration opportunity map is ready.",
    resultCopy:
      "Your selections reveal the strongest opportunities to remove duplicate entry, connect customer data, and create smoother handoffs between your business systems.",
    ctaTitle: "Need help connecting your Zoho environment?",
    ctaCopy: "Turn your integration findings into reliable, maintainable data flows.",
    proofItems: [
      ["60 sec", "guided assessment"],
      ["12+ apps", "systems mapped"],
      ["2-way flows", "sync opportunities"],
      ["Instant", "integration opportunity map"],
    ],
    nodes: [
      { label: "Salesforce", mark: "SF" },
      { label: "QuickBooks", mark: "qb" },
      { label: "Slack", mark: "Slack" },
      { label: "Shopify", mark: "Shop" },
      { label: "HubSpot", mark: "Hub" },
      { label: "Google Workspace", mark: "GW" },
    ],
    steps: [
      {
        label: "Tool & ecosystem mapping",
        groups: [
          {
            question: "Which Zoho applications do you currently use? (Select all that apply)",
            type: "multi",
            options: ["Zoho CRM", "Zoho Books", "Zoho Desk", "Zoho Creator", "Zoho One", "Zoho People"],
          },
          {
            question: "Which third-party apps or systems do you need to connect?",
            type: "multi",
            options: ["QuickBooks / Accounting", "Shopify / E-commerce", "Google Workspace", "Salesforce / HubSpot", "Slack / MS Teams", "Custom API / ERP"],
          },
          {
            question: "What is your primary integration goal?",
            type: "single",
            options: [
              "Sync customer & order data automatically",
              "Eliminate manual data entry & duplication",
              "Connect custom APIs & webhooks",
              "Real-time inventory & financial reporting",
            ],
          },
        ],
      },
      {
        label: "Data flow",
        groups: [
          {
            question: "How should information move between your systems?",
            type: "single",
            options: ["One-way into Zoho", "One-way out of Zoho", "Two-way synchronization", "Different flows for different records"],
          },
          {
            question: "How often should data synchronize?",
            type: "single",
            options: ["Real time", "Every few minutes", "Hourly", "Daily batch"],
          },
        ],
      },
      {
        label: "Integration requirements",
        groups: [
          {
            question: "Which capabilities are important? (Select all that apply)",
            type: "multi",
            options: ["Error monitoring", "Historical data migration", "Custom field mapping", "Duplicate prevention", "Transformation rules", "Audit logs"],
          },
          {
            question: "How much data do you expect to process?",
            type: "single",
            options: ["Under 1,000 records/month", "1,000–10,000 records/month", "10,000–100,000 records/month", "100,000+ records/month"],
          },
        ],
      },
      {
        label: "Recommended approach",
        groups: [
          {
            question: "What is your preferred next step?",
            type: "single",
            options: ["Use native Zoho connections", "Build a custom API integration", "Evaluate an integration platform", "Request an architecture review"],
          },
        ],
      },
    ],
  },
  {
    slug: "business-process-automation-finder",
    kind: "automation",
    eyebrow: "Free Zoho tool",
    title: "Discover What Your Business Could Automate",
    description:
      "Find opportunities to reduce repetitive work, streamline business operations, and make better use of Zoho automation.",
    action: "Find automation opportunities",
    plannerTitle: "Business Process Automation Finder",
    plannerSubtitle: "Process & workflow assessment",
    accentLabel: "Efficiency potential",
    resultTitle: "Your automation opportunity plan is ready.",
    resultCopy:
      "Your answers point to practical workflows where automation can reduce manual work, improve consistency, and give your team more time for high-value activity.",
    ctaTitle: "Need help automating your Zoho environment?",
    ctaCopy: "Turn your automation findings into practical, dependable workflows.",
    proofItems: [
      ["60 sec", "guided assessment"],
      ["6 areas", "processes reviewed"],
      ["Quick wins", "workflow opportunities"],
      ["Instant", "automation action plan"],
    ],
    nodes: [
      { label: "Lead routing", mark: "Lead" },
      { label: "Approvals", mark: "OK" },
      { label: "Notifications", mark: "Bell" },
      { label: "Data entry", mark: "Data" },
      { label: "Task creation", mark: "Task" },
      { label: "Record updates", mark: "Sync" },
    ],
    steps: [
      {
        label: "Process & workflow assessment",
        groups: [
          {
            question: "Which operational processes do you want to automate? (Select all that apply)",
            type: "multi",
            options: ["Sales & CRM Workflows", "Invoicing & Billing", "Inventory & Orders", "Marketing Campaigns", "HR & Onboarding", "Customer Support"],
          },
          {
            question: "What is your primary automation goal?",
            type: "single",
            options: [
              "Reduce manual data entry & human errors",
              "Connect disconnected apps & APIs",
              "Speed up client onboarding & approvals",
              "Auto-assign tasks & follow-ups",
            ],
          },
          {
            question: "Your Industry / Business Type",
            type: "select",
            options: ["E-commerce", "Professional Services", "SaaS / Technology", "Manufacturing", "Healthcare", "Other"],
            placeholder: "Select your industry",
          },
        ],
      },
      {
        label: "Workflow friction",
        groups: [
          {
            question: "Where does your team lose the most time?",
            type: "single",
            options: ["Copying data between systems", "Chasing approvals", "Assigning work manually", "Preparing reports and updates"],
          },
          {
            question: "How often does this process run?",
            type: "single",
            options: ["Many times each day", "Daily", "Weekly", "A few times per month"],
          },
        ],
      },
      {
        label: "Automation readiness",
        groups: [
          {
            question: "What should happen automatically? (Select all that apply)",
            type: "multi",
            options: ["Create or update records", "Send alerts and emails", "Assign owners and tasks", "Request approvals", "Generate documents", "Update dashboards"],
          },
          {
            question: "How standardized is the current process?",
            type: "single",
            options: ["Clear and documented", "Mostly consistent", "Varies by team member", "Still being defined"],
          },
        ],
      },
      {
        label: "Opportunity summary",
        groups: [
          {
            question: "What outcome would create the most value?",
            type: "single",
            options: ["Save team hours", "Improve customer response", "Reduce errors", "Scale without adding headcount"],
          },
        ],
      },
    ],
  },
];

export function getToolConfig(pathname: string) {
  const slug = pathname.split("/").filter(Boolean)[0];
  return toolConfigs.find((config) => config.slug === slug);
}

function BrandMark({ children }: { children: string }) {
  return <span className="tool-node-mark">{children}</span>;
}

function ToolDiagram({ config }: { config: ToolConfig }) {
  return (
    <div className={`tool-diagram tool-diagram--${config.kind}`}>
      <div className="tool-diagram-orbit tool-diagram-orbit--one" />
      <div className="tool-diagram-orbit tool-diagram-orbit--two" />
      <div className="tool-diagram-core">
        <span className="tool-core-symbol">{config.kind === "ai" ? "AI" : config.kind === "integration" ? "ZI" : "↻"}</span>
        <strong>{config.kind === "ai" ? "Agent / MCP" : config.kind === "integration" ? "Zenith" : "Automation"}</strong>
        <small>{config.kind === "ai" ? "Server" : config.kind === "integration" ? "integration" : "engine"}</small>
      </div>
      {config.nodes.map((node, index) => (
        <div className={`tool-node tool-node--${index + 1}`} key={node.label}>
          <BrandMark>{node.mark}</BrandMark>
          <span>{node.label}</span>
        </div>
      ))}
      <span className="tool-pulse tool-pulse--one" />
      <span className="tool-pulse tool-pulse--two" />
      <span className="tool-pulse tool-pulse--three" />
    </div>
  );
}

function ChoiceField({
  group,
  step,
  groupIndex,
}: {
  group: ChoiceGroup;
  step: number;
  groupIndex: number;
}) {
  if (group.type === "select") {
    return (
      <label className="tool-select-wrap">
        <span>{group.question}</span>
        <select defaultValue="">
          <option value="" disabled>{group.placeholder}</option>
          {group.options.map((option) => <option key={option}>{option}</option>)}
        </select>
      </label>
    );
  }

  return (
    <fieldset className="tool-fieldset">
      <legend>{group.question}</legend>
      <div className={`tool-options ${group.options.length > 4 ? "tool-options--three" : ""}`}>
        {group.options.map((option) => (
          <label className="tool-choice" key={option}>
            <input type={group.type === "multi" ? "checkbox" : "radio"} name={`step-${step}-group-${groupIndex}`} />
            <span className="tool-choice-box">{group.type === "multi" ? "✓" : ""}</span>
            <span>{option}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

function ToolPage({ config }: { config: ToolConfig }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [step, setStep] = useState(0);
  const [complete, setComplete] = useState(false);

  const moveNext = () => {
    if (step === config.steps.length - 1) {
      setComplete(true);
    } else {
      setStep(step + 1);
    }
  };

  const restart = () => {
    setStep(0);
    setComplete(false);
  };

  return (
    <div className={`tool-page tool-page--${config.kind}`}>
      <header className="tool-header">
        <div className="tool-container tool-header-inner">
          <a href="/" aria-label="Zenith Innovations home"><img src={zenithLogo} alt="Zenith Innovation" /></a>
          <nav className="tool-nav" aria-label="Primary navigation">
            <a href="#">Solutions</a>
            <a href="#">Services</a>
            <a href="#">Zoho Tools</a>
            <a href="#">Pricing</a>
            <a href="#">Resources</a>
          </nav>
          <div className="tool-header-actions">
            <a href="#consultation">Talk to an Expert</a>
            <a className="tool-button tool-button--small" href="#planner">Get Started</a>
          </div>
          <button
            className="tool-menu-button"
            type="button"
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <span /><span /><span />
          </button>
        </div>
        {menuOpen && (
          <nav className="tool-mobile-nav">
            {["Solutions", "Services", "Zoho Tools", "Pricing", "Resources"].map((item) => <a href="#" key={item}>{item}</a>)}
            <a className="tool-button" href="#planner" onClick={() => setMenuOpen(false)}>Get Started</a>
          </nav>
        )}
      </header>

      <main>
        <section className="tool-hero">
          <div className="tool-hero-glow" />
          <div className="tool-container tool-hero-grid">
            <div className="tool-hero-copy">
              <p className="tool-eyebrow">{config.eyebrow}</p>
              <h1>{config.title}</h1>
              <p className="tool-hero-description">{config.description}</p>
              <a className="tool-button tool-button--hero" href="#planner">{config.action}<span>↓</span></a>
              <p className="tool-trust"><span>✓</span> Trusted by 500+ businesses running Zoho</p>
            </div>
            <ToolDiagram config={config} />
          </div>
        </section>

        <section className="tool-proof">
          <div className="tool-container tool-proof-grid">
            {config.proofItems.map(([value, label]) => (
              <div key={label}><strong>{value}</strong><span>{label}</span></div>
            ))}
          </div>
        </section>

        <section className="tool-planner-section" id="planner">
          <div className="tool-container">
            <div className="tool-section-heading">
              <p className="tool-eyebrow">Use the tool</p>
              <h2>Find your clearest path forward.</h2>
              <p>Answer a few focused questions to receive a practical, tailored starting point.</p>
            </div>

            <div className="tool-planner-layout">
              <aside className="tool-steps">
                <p>{config.accentLabel}</p>
                <h3>Your planning journey</h3>
                <ol>
                  {config.steps.map((item, index) => (
                    <li className={complete || index < step ? "is-complete" : index === step ? "is-active" : ""} key={item.label}>
                      <span>{complete || index < step ? "✓" : index + 1}</span>
                      <div><small>Step {index + 1}</small><strong>{item.label}</strong></div>
                    </li>
                  ))}
                </ol>
                <p className="tool-privacy-note">Your answers remain private and are not stored.</p>
              </aside>

              <div className="tool-planner-card">
                {!complete ? (
                  <>
                    <div className="tool-planner-head">
                      <div>
                        <p>Step {step + 1} of {config.steps.length}</p>
                        <h2>{config.plannerTitle}</h2>
                        <span>{config.steps[step].label}</span>
                      </div>
                      <strong>{Math.round(((step + 1) / config.steps.length) * 100)}%</strong>
                    </div>
                    <div className="tool-progress"><span style={{ width: `${((step + 1) / config.steps.length) * 100}%` }} /></div>
                    <div className="tool-form">
                      {config.steps[step].groups.map((group, index) => (
                        <ChoiceField group={group} groupIndex={index} step={step} key={group.question} />
                      ))}
                    </div>
                    <div className="tool-planner-actions">
                      <button className="tool-text-button" type="button" onClick={restart}>Start over</button>
                      <button className="tool-button" type="button" onClick={moveNext}>
                        {step === config.steps.length - 1 ? "Build my plan" : "Next step"} <span>→</span>
                      </button>
                    </div>
                  </>
                ) : (
                  <div className="tool-result">
                    <span className="tool-result-icon">✓</span>
                    <p className="tool-eyebrow">Planning complete</p>
                    <h2>{config.resultTitle}</h2>
                    <p>{config.resultCopy}</p>
                    <div className="tool-result-cards">
                      <article><small>Priority one</small><strong>{config.kind === "ai" ? "Secure context access" : config.kind === "integration" ? "Map core data flows" : "Remove manual handoffs"}</strong></article>
                      <article><small>Recommended</small><strong>{config.kind === "ai" ? "Controlled pilot" : config.kind === "integration" ? "Phased connection" : "Quick-win workflow"}</strong></article>
                      <article><small>Next step</small><strong>Technical review</strong></article>
                    </div>
                    <div className="tool-result-actions">
                      <a className="tool-button" href="#consultation">Talk to Zenith <span>→</span></a>
                      <button className="tool-button tool-button--outline" type="button" onClick={restart}>Retake planner</button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        <section className="tool-benefits">
          <div className="tool-container">
            <div className="tool-section-heading tool-section-heading--left">
              <p className="tool-eyebrow">Built for practical decisions</p>
              <h2>{config.kind === "ai" ? "Move from AI ambition to an implementation you can trust." : config.kind === "integration" ? "Build connections that make work flow, not just data." : "Turn repetitive work into reliable business momentum."}</h2>
            </div>
            <div className="tool-benefit-grid">
              {[
                config.kind === "ai" ? ["Secure by design", "Plan permissions, oversight, and responsible agent actions from the start."] : config.kind === "integration" ? ["One source of truth", "Keep customer, financial, and operational records aligned."] : ["Save meaningful time", "Focus automation on work your team repeats most often."],
                config.kind === "ai" ? ["Context that matters", "Connect the right Zoho data so agents can make useful decisions."] : config.kind === "integration" ? ["Fewer manual handoffs", "Move information automatically between the tools your teams use."] : ["Reduce avoidable errors", "Replace inconsistent manual steps with dependable rules."],
                config.kind === "ai" ? ["Ready to scale", "Start with a controlled use case and create a foundation for more."] : config.kind === "integration" ? ["Designed to evolve", "Choose an architecture that can grow with your systems."] : ["Create room to grow", "Scale recurring processes without adding operational drag."],
              ].map(([title, text], index) => (
                <article key={title}><span>0{index + 1}</span><h3>{title}</h3><p>{text}</p></article>
              ))}
            </div>
          </div>
        </section>

        <section className="tool-consultation" id="consultation">
          <div className="tool-container">
            <div className="tool-consultation-card">
              <div><p className="tool-eyebrow">Expert Zoho support</p><h2>{config.ctaTitle}</h2><p>{config.ctaCopy}</p></div>
              <a className="tool-button tool-button--light" href="mailto:info@zenithinnovations.net">Talk to Zenith <span>→</span></a>
            </div>
          </div>
        </section>
      </main>

      <footer className="tool-footer">
        <div className="tool-container tool-footer-grid">
          <div><img src={zenithLogo} alt="Zenith Innovation" /><p>Strategic Zoho solutions designed to make your teams faster, smarter, and ready to scale.</p></div>
          <div><h3>Solutions</h3><a href="#">Consulting</a><a href="#">Implementation</a><a href="#">Integrations</a></div>
          <div><h3>Explore tools</h3>{toolConfigs.map((item) => <a href={`/${item.slug}/`} key={item.slug}>{item.kind === "ai" ? "AI Agent Planner" : item.kind === "integration" ? "Integration Finder" : "Automation Finder"}</a>)}</div>
          <div><h3>Let’s talk</h3><a className="tool-footer-email" href="mailto:info@zenithinnovations.net">info@zenithinnovations.net</a><p>+1 351 217 3441</p></div>
        </div>
        <div className="tool-footer-bottom"><div className="tool-container"><span>© {new Date().getFullYear()} Zenith Innovations.</span><span>Privacy policy · Terms & conditions</span></div></div>
      </footer>
    </div>
  );
}

export default ToolPage;
