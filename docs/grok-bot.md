# Connect Grok Bot to hosted Nstdata Crawl over MCP

**English** · [简体中文](grok-bot_zh.md)

Give Grok Bot a public URL and ask it to return the page as Markdown in chat. The test request may use credits from the workspace you select.

## 1. Add the connector in the desktop app

Open **Connect apps** in the Grok Bot sidebar and select [Add a custom connector](https://docs.grok.com/grok-bot/computer-and-apps) at the bottom of the list. Enter these settings and select **Add plugin**.

| Field | Value |
| --- | --- |
| Name | `Nstdata Crawl` |
| Type | **Remote HTTPS** |
| Server URL | `https://mcp.nstdata.io/crawl` |

## 2. Authorize and check the tools

If Grok Bot prompts you to **Authorize** or **Authenticate**, sign in to Nstdata in your browser, check the billing workspace, and select **Authorize and return**. Keep keys and authorization tokens out of chat.

Return to Grok Bot and ask it to list the Nstdata Crawl tools. Look for `nstdata_crawl_scrape`. If it is missing, check the server URL and connection status before continuing.

## 3. Scrape your first page

```text
Use Nstdata Crawl to scrape https://example.org/ once.
If the task is pending, check the existing task. If you get a markdownRef, read the referenced content.
Return the title, source URL, and Markdown body. If anything fails, tell me which step failed.
```

Check the tool history for `nstdata_crawl_scrape` and look for **Example Domain** and the page body in the answer. If you only get an asynchronous task ID, use `nstdata_crawl_scrape_result` to check it. For a Markdown reference, use `nstdata_crawl_read_result` to retrieve the text without submitting another scrape.

## Workflow guide in Chinese

[Use Grok Bot to track competitor changes and draft alerts](grok-bot-competitor-watch_zh.md)
