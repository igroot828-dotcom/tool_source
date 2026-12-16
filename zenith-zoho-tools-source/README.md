# Zenith Zoho Tools — editable source

Install with Node.js 22.12+ and pnpm 10:

    pnpm install --frozen-lockfile
    pnpm dev

Use the local URL printed by Vite. Open any of these paths:

| Page | Path | Source |
| --- | --- | --- |
| Zoho Health Check | `/` or `/zoho-health-check/` | `src/App.tsx` |
| AI Agent MCP Integration Planner | `/zoho-ai-agent-mcp-planner/` | `src/ToolPage.tsx` |
| Zoho & App Integration Finder | `/zoho-app-integration-finder/` | `src/ToolPage.tsx` |
| Business Process Automation Finder | `/business-process-automation-finder/` | `src/ToolPage.tsx` |

## Editing the sidebars

- **Health Check:** In `src/App.tsx`, find the `<aside>` in `HealthCheckPage`. Its styling uses Tailwind utility classes in the markup.
- **AI, Integration, and Automation:** In `src/ToolPage.tsx`, find `<aside className="tool-steps">` for the shared markup and `toolConfigs` for each tool's `accentLabel` and step `label` values. Search `src/index.css` for `.tool-steps` and `.tool-privacy-note` to edit the sidebar styling. The strip beneath the hero is configured separately in `proofItems`.

The source includes shared CSS and local images in `src/assets/`. Planner interactions run in the browser; no backend is required. Run `pnpm build` to generate `dist/`. For direct page paths on a production host, configure the host to serve `index.html` for application routes.
