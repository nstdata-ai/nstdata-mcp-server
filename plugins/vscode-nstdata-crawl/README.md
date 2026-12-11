# Nstdata Crawl for VS Code

Connect a local VS Code desktop session to the hosted Nstdata Crawl MCP service. The extension registers a server with Copilot. Its bundled local bridge handles browser sign-in and forwards tool calls to Nstdata over HTTPS.

## Copilot

1. Install the VSIX via **Extensions: Install from VSIX**. Open a trusted workspace.
2. Run **MCP: List Servers**, choose **Nstdata Crawl**, then **Start**. Approve the server if prompted. Sign in to Nstdata in the browser, review the workspace and authorize access.
3. Open a new Copilot chat, select **Copilot**, and enable the Nstdata Crawl tools in the tool picker. Ask: “Use Nstdata Crawl to fetch https://example.org/ once. If asynchronous, poll the same task, read the Markdown reference, and return the title and Markdown.”
4. Expand the tool calls to check the source URL, task ID and returned text.

## Cline in VS Code

Cline maintains its own MCP server list. Run **Nstdata Crawl: Copy Cline MCP Configuration**. In Cline's MCP settings, merge the copied server entry under the existing `mcpServers` object. Start the account connection and use the same prompt in a new Cline task. The copied entry uses local installation paths. Copy it again if the installed extension directory changes.

Both local clients can reuse the same authorized account. The bridge keeps OAuth credentials in the extension's private local storage directory. Webpage retrieval runs on Nstdata's hosted service and uses the authorized workspace quota.

## Local build

From this directory run `npm ci` followed by `npx @vscode/vsce package`. Install the resulting VSIX locally.
