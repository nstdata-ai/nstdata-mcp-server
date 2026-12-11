# Read a webpage as Markdown in Copilot or Cline with Nstdata Crawl

English · [简体中文](vscode-crawl_zh.md)

Give your agent a URL and it can fetch the page through the hosted Nstdata Crawl MCP server, then read the returned Markdown. The VS Code extension handles browser sign-in on your local desktop. You can use your Nstdata account without entering an API key. Crawl tasks use credits from the workspace you authorize.

## Install the desktop extension

1. Download the [Nstdata Crawl 0.1.0 VSIX](https://raw.githubusercontent.com/nstdata-ai/nstdata-mcp-server/main/downloads/vscode/nstdata-crawl-0.1.0.vsix). This version is distributed from this repository.
2. In VS Code, open the Command Palette and run **Extensions: Install from VSIX…**. Select the downloaded file. Open a local workspace you trust.
3. Choose your client below. Copilot discovers the extension's MCP server automatically. Cline has its own server list and needs one additional configuration step.

## GitHub Copilot

1. Run **MCP: List Servers** from the Command Palette. If the first list only shows servers for the current session, choose **Show locally configured servers…**. Select **Nstdata Crawl → Start Server**.
2. In the browser, check that the requesting client is **Nstdata Crawl for VS Code**. Sign in if prompted, confirm the billing workspace and authorize. Return to VS Code. In our test the editor discovered six tools.
3. Open a new chat using the default **Copilot** session. Paste the prompt below. If prompted to approve a tool, check the URL and choose **Allow Once**. Reading the stored result may prompt again.

## Cline

1. With Cline installed in the same local VS Code instance, run **Nstdata Crawl: Copy Cline MCP Configuration** from the Command Palette.
2. Open **Cline → Customize → MCP → Installed → Edit Configuration**. The clipboard contains a JSON object with an `mcpServers` section. If the settings already have that section, merge only the `nstdata-crawl-account` entry into it, alongside your existing servers. Save and confirm that Cline connects. Copy the configuration again if the extension's installation path changes.
3. Open a new Cline task in **Act** mode. Add “Use only the MCP server named `nstdata-crawl-account`” to the prompt below. This lets you distinguish the account connection from any earlier API-key entry. In our test Cline reused the authorization completed in Copilot on the same Mac.

## Try one scrape

> Use Nstdata Crawl to fetch https://example.org/ once. Call nstdata_crawl_scrape with url, formats ["markdown"] and mode "sync". If the result contains data.markdownRef, pass that exact reference to nstdata_crawl_read_result with format "markdown". Show the task ID, target HTTP status and Markdown text.

Expand the tool calls in chat. The first returns the task ID and page metadata. The second returns the text for that task. A successful read in both clients included the following sentence.

> This domain is for use in documentation examples without needing permission.

### What the two sessions returned

Tested on December 11, 2026 with VS Code 1.150.0 on macOS, extension 0.1.0 and Cline 4.1.28. Each session created its own task.

| Client | Task ID | Target HTTP | Result |
| --- | --- | --- | --- |
| Default Copilot | `01M9HVW29SGK2GMPKTWTYZP0VZ` | 200 | Read the Markdown reference and returned the page text in chat. |
| Cline | `01M9HW1BTSHCR2A7XSVYEKEZKT` | 200 | Reported the title **Example Domain** and read the Markdown using the account connection. |

**Copilot tool calls.** The first attempt put `onlyMainContent` at the top level. Input validation rejected it before a scrape task was created. Copilot retried with `options.onlyMainContent`, created one task and read its stored content.

![Copilot shows the rejected input followed by the successful scrape and read](assets/vscode-crawl/copilot-tool-calls.jpg)

**Copilot result.** The response shows the task ID, target HTTP status and the beginning of the Markdown.

![Default Copilot chat with task ID, HTTP 200 and the Markdown response](assets/vscode-crawl/copilot-example-org.jpg)

**Cline result.** The action summary identifies the account connection, the two tools, the page title and the task ID.

![Cline confirms the account server, scrape result and Markdown read](assets/vscode-crawl/cline-example-org.jpg)
