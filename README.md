# DynoNode MCP — Site Readiness, LLM FinOps & Agentic Stripe Checkout

[![Remote MCP](https://img.shields.io/badge/MCP-Streamable_HTTP-10b981)](https://www.dynonode.com/ai/)
[![License: MIT](https://img.shields.io/badge/License-MIT-059669.svg)](./LICENSE)

Connect **Claude Desktop**, **Claude Code**, **Cursor**, **Windsurf**, **VS Code Copilot**, or any A2A/MCP agent directly to **DynoNode** over stateless HTTPS — zero API keys or local build steps required.

## 6 Live Deterministic Tools (`https://www.dynonode.com/mcp`)

1. **`scan_site_readiness`** — Live TTFB, HTTPS/HSTS, `/llms.txt` AI-GEO discovery, Schema.org JSON-LD, mobile viewport & WCAG landmark audit on any URL.
2. **`estimate_llm_agent_cost`** — Deterministic monthly LLM token FinOps cost & context-window cliff calculator across frontier models.
3. **`verify_withdrawal_compliance`** — Checks EU Directive 2023/2673 electronic 2-step withdrawal button compliance on any webshop or SaaS URL.
4. **`get_dynonode_catalog`** — Lists verified EUR fixed-price packages & self-serve Labs software with bounded caps (never uncapped/hidden fees).
5. **`recommend_dynonode_solution`** — Matches a technical or business goal to the lowest-cost verified SKU + ROI summary.
6. **`get_instant_checkout_link`** — Returns a live, verified `https://buy.stripe.com/...` payment link with optional `client_reference_id` tracking in `<5ms`.

## Zero-Install Remote MCP Config

```json
{
  "mcpServers": {
    "dynonode": {
      "url": "https://www.dynonode.com/mcp"
    }
  }
}
```

## CLI Quickstart (`npx`)

```bash
npx -y github:toxicdreamsnederland/dynonode-mcp scan https://yourdomain.com
npx -y github:toxicdreamsnederland/dynonode-mcp recommend "audit wcag 2.2 aa across 50 pages"
npx -y github:toxicdreamsnederland/dynonode-mcp checkout V008_WCAG_BATCH_AUDIT yourdomain.com
```

## Links & Specifications
- **Interactive AI & Agent Hub:** [https://www.dynonode.com/ai/](https://www.dynonode.com/ai/)
- **OpenAPI 3.1 Spec:** [https://www.dynonode.com/openapi.json](https://www.dynonode.com/openapi.json)
- **Google A2A Agent Card:** [https://www.dynonode.com/.well-known/agent.json](https://www.dynonode.com/.well-known/agent.json)
- **Full LLM Context:** [https://www.dynonode.com/llms-full.txt](https://www.dynonode.com/llms-full.txt)

<!-- DYNONODE-V6-GLOBAL-MESH -->
---
## Official MCP Registry, Free Live Scanners & Open Benchmarks (DynoNode v6.0)

- **Official MCP Registry (`registry.modelcontextprotocol.io`):** `io.github.toxicdreamsnederland/dynonode-mcp` · `io.github.toxicdreamsnederland/sqlpulse-mcp` · `io.github.toxicdreamsnederland/dynonode-compliance-mcp` · `io.github.toxicdreamsnederland/dynonode-guard`
- **Remote Streamable-HTTP MCP Endpoint (8 Tools, Zero Local Setup):** `https://pay.dynonode.com/mcp` ([Documentation](https://mcp.dynonode.com))
- **10 Free Legal, WCAG 2.2 AA, EU AI Act & FinOps Scanners (EN · DE · FR · ES · NL):** [https://www.dynonode.com/tools/](https://www.dynonode.com/tools/)
- **2026 Global Web Accessibility & AI-GEO Readiness Open Dataset (CC-BY-4.0):** [https://www.dynonode.com/stats/](https://www.dynonode.com/stats/)
- **Crown-Jewel Engineering Labs:** [WCAG Sentinel](https://wcag.dynonode.com) · [EU AI Act Sentinel](https://aiact.dynonode.com) · [SQLPulse](https://sqlpulse.dynonode.com) · [TokenLedger](https://tokenledger.dynonode.com) · [RevenueGuard](https://revenueguard.dynonode.com) · [SupaLaunch](https://supalaunch.dynonode.com)
