# Connect Muse to hosted Nstdata Crawl over MCP

**English** · [简体中文](muse_zh.md)

Give Muse a public URL and ask it to return the page as Markdown in chat. The test request may use credits from the workspace you select.

## 1. Add the connector in chat

If your Muse account supports [custom connectors](https://www.meta.com/en-gb/help/superintelligence/1687253048996149/), start a new chat and paste this request.

```text
Add a remote MCP connector named Nstdata Crawl using Streamable HTTP.
Use https://mcp.nstdata.io/crawl as the server URL.
Prefer OAuth. If an API key is required, open the secure credential form. Do not scrape a page yet.
```

## 2. Authorize and check the tools

- **Account authorization** — If the Nstdata authorization page opens, sign in, check the billing workspace, and select **Authorize and return**.
- **API key** — If the connector requires `X-API-Key`, verify the server URL and enter the Crawl API key only in a secure credential field. Keep it out of chat.

Return to Muse and ask it to list the Nstdata Crawl tools. Look for `nstdata_crawl_scrape`. If it is missing, check the server URL and connection status before continuing.

## 3. Scrape your first page

```text
Use Nstdata Crawl to scrape https://example.org/ once.
If the task is pending, check the existing task. If you get a markdownRef, read the referenced content.
Return the title, source URL, and Markdown body. If anything fails, tell me which step failed.
```

Check the tool history for `nstdata_crawl_scrape` and look for **Example Domain** and the page body in the answer. If you only get an asynchronous task ID, use `nstdata_crawl_scrape_result` to check it. For a Markdown reference, use `nstdata_crawl_read_result` to retrieve the text without submitting another scrape.

## Workflow guide in Chinese

[Use Muse to find product ideas in freelance briefs](muse-product-research_zh.md)
