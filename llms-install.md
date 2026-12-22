# Install hosted Nstdata Crawl in Cline

Add the hosted server to the active Cline user's MCP settings. The hosted service exposes six Crawl tools. A Nstdata account with Crawl access and available credits is required for scraping. No local server process or Node.js package is required.

1. Locate the active Cline MCP settings. In the VS Code extension, open **Customize → MCP → Installed → Edit Configuration**. In Cline CLI, honor `CLINE_MCP_SETTINGS_PATH` if set, or use the active profile's `settings/cline_mcp_settings.json`.
2. Merge the following entry under `mcpServers`, preserving other entries. Set `type` explicitly to `streamableHttp`. Omitting it can make Cline select legacy SSE. Reuse an existing connection to this endpoint when present.
3. Ask the user to enter their own Crawl API key privately in the local settings. Put the raw key in the `X-API-Key` header. Keep it out of chat, logs, and version control. Save the configuration with user-only access.

```json
{
  "mcpServers": {
    "nstdata-crawl": {
      "type": "streamableHttp",
      "url": "https://mcp.nstdata.io/crawl",
      "headers": { "X-API-Key": "REPLACE_WITH_USER_KEY" },
      "disabled": false,
      "autoApprove": []
    }
  }
}
```

4. Refresh the connection in Cline and expand the server. Verify that six tools appear, including `nstdata_crawl_scrape` and `nstdata_crawl_read_result`. Discovery is sufficient for an installation check.
5. When the user asks for a live test, invoke `nstdata_crawl_scrape` once for their chosen URL with `formats: ["markdown"]` and `mode: "sync"`. A successful response includes `status: "completed"` and `success: true`. If the user wants the body and the response has `data.markdownRef`, pass that reference to `nstdata_crawl_read_result` with `format: "markdown"`. Scraping uses the user's Nstdata quota.

For browser OAuth instead, omit the entire `headers` object and authorize the hosted connection in Cline using the Nstdata workspace that should be billed. Use one authentication method per connection.
