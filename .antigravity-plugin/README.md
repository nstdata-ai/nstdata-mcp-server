# Nstdata Crawl for Google Antigravity

Read a webpage as Markdown or collect pages from a site directly in an agent conversation. The plugin connects to the Nstdata hosted Crawl service over HTTPS. You need a Nstdata account with Crawl access. Submitted scrapes and crawls use the selected workspace’s credits.

## Connect your account

1. Clone the repository and run `agy plugin install ./nstdata-mcp-server` from its parent directory. Restart Antigravity, then open **Customizations → Installed → Nstdata Crawl → Accounts**.
2. Click **Sign in** next to **crawl**. On the Nstdata authorization page, sign in if prompted, check the billing workspace and select **Authorize and return**. If Antigravity asks for an authorization code, paste the one-time code from the Google callback page into the plugin and click **Submit**.
3. Open a new conversation and try the prompt below. If Antigravity asks to run a tool, check the server and URL, then allow this call.

> Use the Nstdata Crawl plugin to retrieve https://example.com/ once as Markdown. Check the existing task if necessary and read any Markdown reference. Return the page title and body.

For the test URL, the scrape metadata gives the title **Example Domain**. Reading its `markdownRef` returns the body beginning “This domain is for use in documentation examples”. If a read encounters a temporary transport error, retry the same reference to retrieve the existing result. The plugin provides six tools. Use `nstdata_crawl_scrape` for one URL, `nstdata_crawl_scrape_result` to check an existing scrape, and `nstdata_crawl_read_result` to read a content reference. For multiple pages, use `nstdata_crawl_start`, `nstdata_crawl_status`, and `nstdata_crawl_pages` to start a crawl, check it, and retrieve its pages.
