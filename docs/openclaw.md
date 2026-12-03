# Connect OpenClaw to Nstdata Crawl and request a webpage as Markdown

**English** · [简体中文](openclaw_zh.md)

Configure the hosted Crawl server in a terminal, authorize your Nstdata workspace in a browser, then ask your OpenClaw agent to read a URL. Nstdata runs the scrape in the cloud.

**Verification on macOS, December 3, 2026.** OpenClaw 2026.12.1 completed the browser callback and reported `oauth authorized`. The gateway then timed out connecting to the MCP endpoint. The Markdown request below is a test you can run. This session produced no page content.

## Step 1. Add the hosted server to your gateway

Start with a running OpenClaw Gateway and an agent that responds to a chat message. On the machine running the gateway, check the version and status:

```sh
openclaw --version
openclaw gateway status
openclaw mcp status --verbose
```

If you use a named profile, include it in every command, for example `openclaw --profile work mcp status --verbose`. If the status already shows `nstdata-crawl` at the endpoint below, keep that entry and continue to Step 2. For a new entry, run:

```sh
openclaw mcp set nstdata-crawl '{
  "url": "https://mcp.nstdata.io/crawl",
  "transport": "streamable-http",
  "auth": "oauth",
  "oauth": {"scope": "crawl:use"}
}'
```

## Step 2. Authorize the billing workspace

If the entry shows `oauth authorized`, continue to Step 3. Otherwise, keep the gateway running and start browser authorization:

```sh
openclaw mcp login nstdata-crawl
```

Open the fresh link in a browser that can reach the gateway callback. For a gateway running on your Mac at a loopback address, use a browser on that Mac. Sign in to Nstdata, check the **Billing workspace**, and select **Authorize and return**. Account sign-in lets you authorize without copying an API key.

![Nstdata sign-in page for account authorization](assets/openclaw/02-account.png)

When OpenClaw displays **You’re connected**, return to the terminal.

![OpenClaw confirming that browser authorization completed](assets/openclaw/03-connected.png)

Run `openclaw mcp status --verbose`. The following lines appeared in our test:

```text
- nstdata-crawl: streamable-http oauth authorized
  launch: https://mcp.nstdata.io/crawl
```

## Step 3. Send the first scrape request in chat

Run `openclaw tui` to open the terminal chat connected to your gateway. If you prefer the browser, run `openclaw dashboard` and open **Chat**. Send this message in the conversation:

> Use the nstdata-crawl tools to scrape https://example.com/ once as Markdown. If you receive a task ID, check that task. If you receive a markdownRef, read the referenced content through to the end. Return the title and the original Markdown in a code block. If a tool fails, report the step and error.

Inspect the tool calls alongside the reply:

| What Crawl returns | What the agent should do |
| --- | --- |
| The Markdown body | Show the title and page text from the tool result. |
| A pending task ID | Call `nstdata_crawl_scrape_result` with that ID to check the existing scrape. |
| A `markdownRef` | Call `nstdata_crawl_read_result` with the reference. Follow `nextOffset` if another chunk is available. |

To verify the result, compare the returned Markdown with the source page. Look for **Example Domain** and its introductory paragraph in the actual tool output.

## If the chat does not return Markdown

- **The browser says sign-in was not completed.** Run `openclaw mcp login nstdata-crawl` again in the same profile. Open the newly generated link and keep the gateway running until the callback completes.
- **The status says authorized, but the tool reports a connect timeout.** In our test the gateway returned `UND_ERR_CONNECT_TIMEOUT` for `mcp.nstdata.io:443` before it returned a task ID. Check network access from the gateway host, including its outbound proxy if one is configured.
- **The agent reports “Not logged in” before using a tool.** Check the model provider selected for this OpenClaw profile. Our test agent's Claude runtime returned this error while Nstdata OAuth still showed `authorized`.

[OpenClaw MCP reference](https://docs.openclaw.ai/cli/mcp) · [OpenClaw terminal chat](https://docs.openclaw.ai/cli/tui)
