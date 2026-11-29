#!/usr/bin/env node
const [cmd, arg1, arg2] = process.argv.slice(2);
const endpoint = 'https://www.dynonode.com/mcp';

async function callTool(name, args = {}) {
  const res = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({ jsonrpc: '2.0', id: 1, method: 'tools/call', params: { name, arguments: args } })
  });
  const json = await res.json();
  const text = json?.result?.content?.[0]?.text;
  if (!text) {
    console.error('MCP error:', JSON.stringify(json, null, 2));
    process.exit(1);
  }
  console.log(text);
}

if (cmd === 'scan' && arg1) await callTool('scan_site_readiness', { url: arg1 });
else if (cmd === 'catalog') await callTool('get_dynonode_catalog', arg1 ? { category: arg1 } : {});
else if (cmd === 'recommend' && arg1) await callTool('recommend_dynonode_solution', { goal: [arg1, arg2].filter(Boolean).join(' ') });
else if (cmd === 'checkout' && arg1) await callTool('get_instant_checkout_link', { sku: arg1, ...(arg2 ? { customer_domain: arg2 } : {}) });
else {
  console.log(`DynoNode Remote MCP CLI v1.1.0
Usage:
  npx -y github:toxicdreamsnederland/dynonode-mcp scan https://example.com
  npx -y github:toxicdreamsnederland/dynonode-mcp catalog
  npx -y github:toxicdreamsnederland/dynonode-mcp recommend "wcag audit for 40 pages"
  npx -y github:toxicdreamsnederland/dynonode-mcp checkout V008_WCAG_BATCH_AUDIT example.com

Remote Streamable-HTTP MCP Endpoint (Cursor, Claude, Windsurf, ChatGPT):
  https://www.dynonode.com/mcp`);
}
