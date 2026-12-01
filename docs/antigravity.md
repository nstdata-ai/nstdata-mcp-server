# Read a webpage as Markdown in Google Antigravity with Nstdata Crawl

**English** · [简体中文](antigravity_zh.md)

Give Antigravity a URL and ask it to return the page as Markdown. Nstdata runs the scrape in the cloud. You only need the hosted server address and a Nstdata account with Crawl credits.

Tested on December 1, 2026, with Antigravity App 2.35.2 on macOS. The app enabled six tools after account authorization and read the body of Example Domain in a new conversation.

## Step 1. Find the MCP configuration file

In the Antigravity sidebar, open **Customizations → Installed** and expand **MCP Servers**. Click **Copy Config File Path** on that row. On macOS, press **⌘⇧G** in Finder, paste the path, then open the file in a text editor. On the test machine, the path was `~/.gemini/config/mcp_config.json`.

![The MCP Servers row with the copy-config-path control on the right](assets/antigravity/config-path.png)

## Step 2. Add the hosted server

If the file is empty, paste the configuration below. If you already have servers, add just the `nstdata-crawl` entry to the existing `mcpServers` object.

```json
{
  "mcpServers": {
    "nstdata-crawl": {
      "serverUrl": "https://mcp.nstdata.io/crawl"
    }
  }
}
```

Save the file, then check **Installed → MCP Servers** for **nstdata-crawl**. If the count stays at zero, check the copied file path and JSON syntax. Once any active agent tasks finish, quit and reopen Antigravity to reload the configuration.

## Step 3. Authorize your account

1. Click **Authenticate** beside **nstdata-crawl**. A red dot and `Unauthorized` at this stage mean the app has found the server and is waiting for authorization.

   ![The Authenticate button next to the hosted server](assets/antigravity/authenticate.png)

2. On the **Connect Nstdata Crawl** page, sign in if prompted. Check that the requester is **Google Antigravity**, select the **Billing workspace**, and click **Authorize and return**. Connecting is free. Scrapes use credits from the selected workspace. Account authorization lets you continue without copying an API key. The same page also offers **Use an existing API key**.

   ![The consent screen identifies Antigravity and the workspace that pays for scrapes. Account details are masked.](assets/antigravity/account-consent.png)

3. Copy the one-time code from the Google Antigravity callback page. Back in the app, paste it into **Enter authorization code…** under the server entry and click **Submit**.
4. Look for the green dot, **Sign out**, and **6 tools enabled** on the server row.

   ![The connected server shows six enabled tools](assets/antigravity/connected.png)

## Step 4. Read a page in a new conversation

Select **New Conversation** and send the prompt used in the test.

> Use Nstdata Crawl to scrape https://example.com/ once as Markdown. If you receive a task ID, check that task. If you receive a markdownRef, read it. Return the page title and the complete Markdown in a code block. Use only the nstdata-crawl MCP tools.

If Antigravity asks **Allow using this MCP tool?**, check the tool name and target URL, choose **Yes, allow this time**, and click **Submit**. In this run, the scrape requested Markdown in synchronous mode.

![The scrape call shows the target URL, sync mode, and Markdown format](assets/antigravity/scrape-call.png)

Antigravity then asked to run `nstdata_crawl_read_result` to read the referenced content. After approval, the conversation showed the title **Example Domain** and the page body in a Markdown code block. Select **Raw** to inspect or copy the text. This page returned a single paragraph.

![The Antigravity conversation shows the original request, page title, and raw Markdown response](assets/antigravity/markdown-result.png)

| Tool | When to use it |
| --- | --- |
| `nstdata_crawl_scrape` | Submit the URL once and request Markdown. |
| `nstdata_crawl_scrape_result` | If the response gives you a task ID, check that existing task for its status and result. |
| `nstdata_crawl_read_result` | If the result contains a `markdownRef`, read the body. If it returns a `nextOffset`, continue from that offset. |

**If an older conversation reports that the tools are unavailable**, check **Installed → MCP Servers**. If the row shows **Authenticate**, complete Step 3. If it shows **6 tools enabled**, send the prompt in a new conversation.
