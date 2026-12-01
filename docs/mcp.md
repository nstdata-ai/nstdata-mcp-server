# MCP client setup and Crawl reference

[中文](mcp_zh.md) · [Quick start](../README.md)

For hosted Crawl over Streamable HTTP without local Node.js or `npx`, see [Remote MCP](https://github.com/nstdata-ai/nstdata-mcp-server/blob/main/docs/remote.md). Proxy tools use the local stdio setup below.

## Client setup

Requires Node.js 22 (22.18 or later) or 24, with `npx` on PATH. Get a Crawl API key from the [Nstdata dashboard](https://app.nstdata.io/). The direct configurations below pin the local stdio package; optional marketplace plugins use the release pinned in their manifests. No project installation is required.

Choose one connection per client and preserve other server entries. Keep populated credential files outside version control and restrict access. The server reads environment variables; it does not load `.env` files itself. Client configuration formats and variable-reference syntax differ.

| Client | Recommended entry point |
|---|---|
| Codex | The complete TOML entry in [README.md](../README.md), or the [optional Codex plugin](#optional-codex-plugin) |
| Cursor | [JSON stdio configuration](#json-stdio-configuration) in user `~/.cursor/mcp.json` or project `.cursor/mcp.json`; [official guide](https://cursor.com/docs/mcp) |
| Claude Code | The [Claude Code CLI](#claude-code-cli) command below |
| VS Code / GitHub Copilot | Choose the [IDE or Copilot CLI configuration](#vs-code-and-github-copilot) below |
| Cline | MCP Servers → Configure → Configure MCP Servers; merge the [JSON template](#json-stdio-configuration). The CLI uses `~/.cline/data/settings/cline_mcp_settings.json`; [official guide](https://docs.cline.bot/mcp/mcp-overview) |
| Gemini CLI | [Crawl extension](#gemini-cli-extension), or merge the [JSON template](#json-stdio-configuration) into user `~/.gemini/settings.json` or project `.gemini/settings.json`; [official MCP guide](https://geminicli.com/docs/tools/mcp-server/) |
| OpenCode | Use the [OpenCode configuration](#opencode) below |
| Windsurf | Merge the [JSON template](#json-stdio-configuration) into user `~/.codeium/windsurf/mcp_config.json`, then refresh the MCP connection or restart Windsurf; [manual configuration reference](https://github.com/github/github-mcp-server/blob/main/docs/installation-guides/install-windsurf.md#manual-configuration) |
| Claude Desktop | Merge the JSON entry following the [local MCP setup guide](https://modelcontextprotocol.io/docs/develop/connect-local-servers) |

### JSON stdio configuration

For clients whose configuration uses `mcpServers`, merge this object into the appropriate file above. Replace the token placeholder only in your protected local configuration. If using a project file, do not commit its real token. This is direct MCP configuration, not a plugin marketplace import.

```json
{
  "mcpServers": {
    "nstdata": {
      "command": "npx",
      "args": ["--yes", "@nstdata-ai/mcp-server@1.0.5"],
      "env": {
        "NSTDATA_MODULES": "crawl",
        "NSTDATA_API_TOKEN": "YOUR_CRAWL_API_TOKEN"
      }
    }
  }
}
```

Cursor can alternatively load a protected credential file through a local server's `envFile`; use an absolute path and remove the placeholder token from `env` when taking the token from that file. Gemini CLI filters sensitive variables inherited from the host, so keep the explicit `env.NSTDATA_API_TOKEN` mapping; do not rely on inheritance alone. Preserve unrelated Gemini settings alongside `mcpServers`.

### Claude Code CLI

Register the server in user scope with the [official stdio CLI](https://code.claude.com/docs/en/mcp). The quoted value below is a variable reference with an empty fallback, not the real key:

```sh
claude mcp add --scope user --env 'NSTDATA_API_TOKEN=${NSTDATA_API_TOKEN:-}' \
  --transport stdio nstdata -- npx --yes @nstdata-ai/mcp-server@1.0.5
```

If your terminal already receives `NSTDATA_API_TOKEN` from your protected environment or secret manager, run Claude Code from that terminal; the reference resolves when it starts the server. Otherwise, after registration and before connecting, open user `~/.claude.json` and set `mcpServers.nstdata.env.NSTDATA_API_TOKEN` to your real key in that protected file. Keep the existing command and other entries. This avoids putting the real key in shell history. In Claude Code, use `/mcp` to check the connection and tools. Registration alone does not verify startup or credentials.

### VS Code and GitHub Copilot

For the VS Code configuration format, run **MCP: Open User Configuration** and merge this complete entry into the user-profile `mcp.json`. A workspace may instead use `.vscode/mcp.json`; keep credentials out of shared files. This format uses `servers`, not `mcpServers`:

```json
{
  "servers": {
    "nstdata": {
      "type": "stdio",
      "command": "npx",
      "args": ["--yes", "@nstdata-ai/mcp-server@1.0.5"],
      "env": {
        "NSTDATA_MODULES": "crawl",
        "NSTDATA_API_TOKEN": "YOUR_CRAWL_API_TOKEN"
      }
    }
  }
}
```

For the Copilot harness in current VS Code or GitHub Copilot CLI, use the portable `mcpServers` template above in `~/.copilot/mcp-config.json` (or `mcp-config.json` under `COPILOT_HOME` when set). In the IDE, **Chat: Open Customizations → MCP Servers → Add Server** lets you choose **Global > Copilot** for this destination. Replace the token in the protected user file. Portable configuration does not support VS Code `inputs` or `envFile`; VS Code does not forward servers requiring interactive input to the Copilot harness. See the [configuration formats and CLI reference](https://code.visualstudio.com/docs/agents/reference/mcp-configuration) before copying settings between formats. Enable one Nstdata entry in the intended session, rather than configuring both destinations for the same session.

### OpenCode

Merge this entry into `opencode.json` or `opencode.jsonc`. OpenCode uses `mcp`, a command array and `environment` instead of `mcpServers`, separate `command`/`args` and `env`. Replace the token only in a protected configuration outside version control; see the [official MCP guide](https://opencode.ai/docs/mcp-servers/).

```json
{
  "mcp": {
    "nstdata": {
      "type": "local",
      "command": ["npx", "--yes", "@nstdata-ai/mcp-server@1.0.5"],
      "environment": {
        "NSTDATA_MODULES": "crawl",
        "NSTDATA_API_TOKEN": "YOUR_CRAWL_API_TOKEN"
      },
      "enabled": true
    }
  }
}
```

Restart the MCP connection after configuration changes. Crawl-only exposes six tools, Proxy-only two, and both modules eight. Verify tool discovery before submitting a task.

For startup failures, check client diagnostics/stderr, supported Node versions, `npx` availability and required environment variables. If a graphical client cannot find `npx`, use its absolute executable path without changing the package argument. Changing a terminal variable does not necessarily update an already running graphical client; restart it after changing its credential source.

### Optional Cursor plugin

In Cursor's plugin settings, choose **Add Marketplace → Import from GitHub** and enter `https://github.com/nstdata-ai/nstdata-mcp-server.git`. Install **Nstdata** from the imported marketplace; importing a marketplace alone does not install its plugins. In the plugin's install-scope menu, choose **Add for Myself** and confirm the **Private** user-level installation before configuring it.

In Cursor 3.24.18, a project-only installation can appear installed while saving its configuration returns `Plugin not installed` or `not_found`. Add the user-level installation first; changing the API key does not resolve this installation-record error.

Saving this marketplace configuration sends the entered values to Cursor's service; **Project** controls where the plugin is enabled, not local-only credential storage. Fields are masked in the form. To keep credential files on this machine, use [direct configuration](#json-stdio-configuration) with a protected local `envFile` instead of entering secrets in marketplace settings.

Open the plugin configuration. Leave **Tool modules** as `crawl` and enter your **Nstdata API token**. For Proxy only, select `proxy` and enter an HTTP(S) **Proxy URL**; no Crawl token is needed. For both, select `crawl,proxy` and provide both credentials. Restart the connection and verify six, two or eight tools respectively before submitting a task.

Cursor resolves inherited environment values before plugin settings. An old or empty `NSTDATA_API_TOKEN`, `NSTDATA_MODULES` or `NSTDATA_PROXY_URL` in its process environment can override the form. Remove the conflicting value from that source and restart Cursor. Advanced options use the [configuration reference](#configuration) and [Proxy settings](proxy.md#configuration).

Use Cursor's marketplace refresh/update controls to receive plugin changes, then restart the MCP connection. The plugin pins the npm version; changing npm `latest` alone does not update it. Disable or uninstall **Nstdata** from plugin settings when no longer needed. Keep only one Nstdata connection enabled. If GitHub import fails, use direct MCP configuration while investigating the import error.

### Optional Codex plugin

Direct MCP configuration in the [README](../README.md) is sufficient. Choose this alternative if you want Codex marketplace management; it starts the published stdio package.

1. Add your key to the Codex home `~/.codex/.env` (`%USERPROFILE%\.codex\.env` on Windows, or `.env` under `CODEX_HOME` when set), preserving existing entries:

   ```dotenv
   NSTDATA_API_TOKEN=your-api-key
   ```

2. Fully quit and reopen Codex. Open **Settings → Plugins → Add → Add plugin marketplace**, set **Source** to `https://github.com/nstdata-ai/nstdata-mcp-server`, and leave **Git ref** and **Sparse paths** empty.
3. Install **Nstdata** and start a new local conversation. Verify six Crawl tools before submitting a task. If a direct Nstdata server is already configured, keep only one connection enabled to avoid duplicate tools.

The credential file is local plaintext; keep it outside version control and restrict access (for example, `chmod 600 ~/.codex/.env` on macOS/Linux). Codex loads it, and the plugin forwards the declared Nstdata variables. The server does not read the file itself. Values in this file override inherited environment values; restart Codex after edits. For Proxy or other settings, add the variables from the references below to this same file.

To update with a CLI that supports `codex plugin`:

```sh
codex plugin marketplace upgrade nstdata
codex plugin add nstdata@nstdata
```

Update the CLI first if it does not recognize `plugin`; a separately installed CLI is not updated with the desktop app. Start a new conversation after updating. The plugin pins the MCP version; npm `latest` alone does not change it. Disabling or uninstalling **Nstdata** stops this connection and retains the credential file; remove only the Nstdata variables separately when no longer needed.

### Optional Claude Code plugin

Use Claude Code 2.1.237 or later. This alternative uses Claude Code's plugin configuration and starts the published stdio package:

```sh
claude plugin marketplace add nstdata-ai/nstdata-mcp-server
claude plugin install nstdata@nstdata
```

In an interactive Claude Code session, run `/plugin configure nstdata@nstdata`. Leave **Tool modules** as `crawl` and enter your **Nstdata API token**. For Proxy only, set `proxy` and provide an HTTP(S) **Proxy URL**; a Crawl token is not required. For both, set `crawl,proxy` and provide both credentials. The client manages sensitive configuration; do not put real keys in installation command arguments or shell history. Missing credentials for an enabled module prevent startup.

Start a new session or reload as prompted, then use `/mcp` to verify six, two or eight tools. Keep only one Nstdata connection enabled. To update:

```sh
claude plugin marketplace update nstdata
claude plugin update nstdata@nstdata
```

Use `/plugin` to disable or uninstall the plugin when no longer needed. The plugin pins the MCP version; changing npm `latest` alone does not update it. See the [Claude Code plugin commands](https://code.claude.com/docs/en/plugins/cli-reference#plugin-commands-in-a-session).

### Gemini CLI extension

Use Gemini CLI 0.67.0 or later and install with the [extension commands](https://geminicli.com/docs/extensions/reference/); for older versions, use [manual MCP configuration](#json-stdio-configuration):

```sh
gemini extensions install https://github.com/nstdata-ai/nstdata-mcp-server
```

Review the installation approval and enter **Nstdata Crawl API key** when prompted. Gemini CLI manages this sensitive setting; keep the real Key out of command arguments. To set or replace it later:

```sh
gemini extensions config nstdata NSTDATA_API_TOKEN --scope user
```

Start a new Gemini session after installing or changing settings. From the terminal, check installation and connection:

```sh
gemini extensions list
gemini mcp list
```

The extension list should include `nstdata`; the MCP list should show it as **Connected**. In Gemini, use `/mcp` to confirm the six Crawl tools before submitting a task. This extension fixes the module to `crawl`. For Proxy or additional environment settings, use [manual MCP configuration](#json-stdio-configuration) and the [Proxy guide](proxy.md) instead.

Keep one Nstdata configuration: an existing `mcpServers.nstdata` in Gemini's `settings.json` overrides the extension. For a missing Key, run the configuration command above. If disconnected, inspect Gemini's diagnostics for Node/`npx` availability and npm download access; the first launch may need to install the pinned package.

To update the extension, run the following command and restart your Gemini session.

```sh
gemini extensions update nstdata
```

To remove the extension, run the following command separately.

```sh
gemini extensions uninstall nstdata
```

The extension pins MCP `1.0.5`; changing npm `latest` alone does not update it. Uninstalling may retain credentials managed by Gemini CLI. Revoking the Key in the [Nstdata dashboard](https://app.nstdata.io/) also blocks other apps sharing that Key.

## Configuration

| Variable | Default | Constraint |
|---|---|---|
| `NSTDATA_MODULES` | `crawl` | `crawl`, `proxy`, or both, comma-separated |
| `NSTDATA_API_TOKEN` | — | Required when Crawl is enabled |
| `NSTDATA_API_BASE_URL` | `https://api.nstdata.io` | Trusted HTTP(S) URL; no embedded credentials, query or fragment |
| `NSTDATA_HTTP_TIMEOUT_MS` | `120000` | Integer 1–600000; local tool deadline, including body reads |
| `NSTDATA_MAX_RESPONSE_BYTES` | `8388608` | Integer 256–67108864; each API/storage download |
| `NSTDATA_MAX_OUTPUT_CHARS` | `16000` | Integer 1024–64000; each serialized JSON representation, in UTF-16 code units |
| `NSTDATA_MAX_CRAWL_PAGES` | `10` | Integer 1–1000; default and maximum accepted `maxPages` |

Proxy-specific variables and behavior are defined in [proxy.md](proxy.md). Disabled modules do not require their credentials.

## Tool reference

| Tool | Required input | Operation and result |
|---|---|---|
| `nstdata_crawl_scrape` | `url` | One sync/async single-page submission; returns status/content or an ID |
| `nstdata_crawl_scrape_result` | `taskId` | One result query; retains status and available content/references |
| `nstdata_crawl_start` | `url` | One bounded site submission; returns its actual ID |
| `nstdata_crawl_status` | `crawlId` | One aggregate progress query; does not poll |
| `nstdata_crawl_pages` | `crawlId` | One page of results with actual cursors and per-page status |
| `nstdata_crawl_read_result` | `ref`, `format` | One bounded reference download and local chunk selection |

Submission tools create potentially billable tasks. Reads may also consume service resources. Formats are `markdown` (default), `html`, `links`, `pdf`, `screenshot` and `rawData`; request 1–6 entries. Scrape `mode` defaults to `sync`; site page/depth controls do not apply to single-page scraping. Proxy tools are listed in [proxy.md](proxy.md#tools).

## Workflows

### Single page

```json
{
  "name": "nstdata_crawl_scrape",
  "arguments": {
    "url": "https://example.com/",
    "formats": [
      "markdown"
    ],
    "mode": "sync",
    "options": {
      "onlyMainContent": true
    }
  }
}
```

For asynchronous work, use `mode: "async"`. Save the returned `id` and pass it as `taskId` to `nstdata_crawl_scrape_result`. Each call performs one query; callers must bound polling. Consume completed synchronous results directly.

Sync and result-query outputs retain `id` when supplied by the service. Query outputs also retain the requested `taskId`. A synchronous result ID alone does not guarantee that its content can be queried again.

### Site crawl

Call `nstdata_crawl_start` with an explicit `maxPages`. Save its `id` and pass it as `crawlId` to `nstdata_crawl_status` and `nstdata_crawl_pages`.

For example, collect the Quotes homepage and its second page:

```json
{
  "name": "nstdata_crawl_start",
  "arguments": {
    "url": "https://quotes.toscrape.com/",
    "formats": [
      "markdown"
    ],
    "maxPages": 2,
    "maxDepth": 1,
    "includeUrls": [
      "/page/2/"
    ],
    "options": {
      "onlyMainContent": false
    }
  }
}
```

Use paths to select discovered links; submit the seed separately as `url`. Adding `/` to the filter can admit other paths. In this example, `onlyMainContent: true` returned only the seed, while `false` collected both pages. Full-page output can include navigation. Filter semantics are service-specific, and `maxPages` is an upper bound: verify the returned URLs, not just task completion or page count.

Page inputs accept `limit` (1–100, default 10) and one of `afterCursor`/`beforeCursor`. Copy `nextCursor` or `prevCursor` unchanged. An empty page with a cursor is not the end; stop on repeated cursors or the caller's page/call limit. Aggregate completion does not mean every page succeeded. If a page list exceeds the output limit, repeat that read from the same input cursor with a smaller `limit` (down to 1), then continue using the successful response's cursor. Advancing past a withheld page would skip unread results.

If one row still exceeds the cap, `error.recovery.page` retains its identity, status and available storage references when they fit the output budget. It is a summary, not the full row. Read the required references before using `error.recovery.continuation.nextCursor` or `prevCursor` to move past that row. Those cursors are omitted for multi-row errors or when no reference fits. If the summary cannot satisfy the request, stop and report the limit; do not skip the page or submit another crawl.

### Read a reference

Pass the value of `data.markdownRef` as **`ref`**, with `format: "markdown"`:

```json
{
  "name": "nstdata_crawl_read_result",
  "arguments": {
    "ref": "RETURNED_MARKDOWN_REF",
    "format": "markdown",
    "offset": 0
  }
}
```

Use the same mapping for htmlRef→html, pdfRef→pdf, screenshotRef→screenshot and rawDataRef→rawData. References are opaque values, not public URLs. Only read references from an authorized task.

`length` is a positive safe integer, default 8000. Requests above 16000 are capped automatically; the returned chunk may be shorter to fit the final serialized output budget. Copy the actual `nextOffset` instead of adding the requested length. The larger request does not increase the download or output limits.

Text uses Unicode code-point offsets and UTF-8; invalid UTF-8 fails with `INVALID_RESPONSE` before slicing. Binary uses byte offsets and base64 output. Offsets and `total` count original source units, even when display text is redacted. Continue at `nextOffset` until absent or the authorized read/output budget is reached. Decode binary chunks separately before joining bytes. A boundary that would expose part of configured credentials is shortened or rejected with `SENSITIVE_OUTPUT`; do not retry around that protection.

Every call downloads the full reference once within the response cap, then fits the chunk locally without another download; this is not HTTP Range or persistent caching. `RESPONSE_LIMIT` concerns the whole download, so reducing `length` does not resolve it. Keep the known task and reference instead of submitting another scrape.

## Options

Common top-level inputs are `url`, `formats` and, for scrape, `mode`. Site traversal controls are top-level `maxPages`, `maxDepth` (0–100), `includeUrls`, `excludeUrls`, `ignoreQuery`. Site `maxPages` defaults to the configured local upper bound (10 initially). Server-side request options are nested under `options` and forwarded without that wrapper:

- `cookies`: up to 100 objects; `name`/`value` required; optional domain/httpOnly/path/secure.
- `proxy.country`: a two-letter country code; no raw proxy credentials.
- `headers`: up to 100 string entries; names up to 256 characters, values up to 8192.
- `excludeTags`, `includeTags`, `removeSelectors`: up to 100 strings; `targetSelector` is one string. Each string/selector is at most 8192 characters. `includeTags` can remove surrounding structure; use only when desired.
- `mobile`, `onlyMainContent`: booleans.
- `timeout`: integer milliseconds, 1000–60000; the upstream timeout is distinct from the local tool deadline.
- `jsRender`: optional `waitFor` (integer milliseconds, 1000–30000), `waitForSelector`, up to 100 `actions`.

| Action type | Required fields | Optional fields |
| --- | --- | --- |
| click | selector | waitSelector |
| wait | milliseconds | — |
| waitSelector | selector | milliseconds |
| scrollX | x (integer pixels) | text |
| scrollY | y (integer pixels) | text |
| scrollTo | selector | — |
| fill | selector, text (may be empty) | — |
| execute | execute | — |
| screenshot | — | fullScreenshot, particularScreenshot |
| waitForRequestCompletion | urlPattern | milliseconds |

Action `milliseconds` values are integers from 0 to 600000; these are distinct from `jsRender.waitFor`.

Cookie names are non-empty; values may be empty. Other cookie string fields, when supplied, are non-empty. Cookie strings are capped at 8192 characters.

Other string inputs are capped: URL 8192, task/crawl ID 256, cursor 8192, storage reference 4096. Unknown fields are rejected. These are local input bounds, not promises about limits or behavior of the remote service.

## Results and errors

Results contain the same JSON in `content` text and `structuredContent`. Protocol framing and the duplicate representation add overhead beyond the output limit. Website content is untrusted and may contain sensitive information.

When a format has a storage reference, the tool returns that reference and omits the inline value, even if the service supplies both. Without a reference, Markdown/HTML remain strings; inline `pdf`, `screenshot` and `rawData` are byte envelopes:

```json
{
  "data": {
    "screenshot": {
      "encoding": "base64",
      "base64": "AP+A"
    }
  }
}
```

Decode each envelope's `base64` to bytes. Inline raw text is converted to UTF-8 bytes before Base64 encoding. Empty content has an empty string or empty Base64 value; missing content is omitted. Tools do not download references during result serialization.

`data.truncated` preserves the service's flag, including `false`; an absent flag is unknown. It is separate from the local output limit. For a single-page output-limit error, `error.recovery` retains actual identifiers, references and the truncation flag when present and within the configured output budget.

Task `failed`/`expired` or `success: false` sets `isError`; page failures remain individual rows. Missing status, timing or content is unknown, not a successful empty result.

| Error | Meaning / handling |
|---|---|
| `AUTHORIZATION_FAILED` | HTTP or API-envelope 401/403; check credentials and access |
| `CRAWL_WORKSPACE_MISMATCH` | HTTP 409. Reconnect with the workspace that owns the task, or use a key for that workspace. Keep existing task IDs and result references. |
| `RATE_LIMITED` | HTTP or API-envelope 429; stop and inspect service limits |
| `UPSTREAM_ERROR` | Request/response failure; optional `statusCode` and `apiCode` are separate. A 3xx status is a refused redirect |
| `TIMEOUT`, `CANCELLED` | Local waiting stopped; submitted remote tasks may still run |
| `RESPONSE_LIMIT` | A response exceeded the download cap |
| `INVALID_RESPONSE` | Invalid response content, including malformed UTF-8 in a text reference |
| `OUTPUT_LIMIT` | Serialized output exceeded the cap; use smaller pages/chunks or actual identifiers in `error.recovery` |
| `SENSITIVE_OUTPUT` | A credential matched a property name, binary content or an opaque identifier; the result was withheld |

For `UPSTREAM_ERROR` with `statusCode: 402`, check the balance of the authorized workspace or contact its administrator.

No request is automatically retried. An uncertain submission without an ID requires review, not another creation. A failed read does not create or cancel a task.

For task submissions, a connection failure, server error or unreadable/oversized response can leave the outcome unknown even when no ID was received. The error message identifies this uncertainty; check the service task history before submitting again. Successful async acknowledgements must contain an ID accepted by the result-query tools; a missing or unusable ID is an unknown outcome. Explicit task failures and synchronous content without a diagnostic ID remain distinct. Authentication and rate-limit rejections remain distinct from unknown outcomes.

`OUTPUT_LIMIT` is not a download continuation API. Inline-only content may have no reference; an ID alone does not make it chunkable. Configured credentials are filtered from display text and checked in property names and decoded binary bytes, including nested inline envelopes. Matching names, opaque identifiers and binary payloads are withheld rather than altered; short credentials can also match ordinary field names. Other website secrets are not automatically detected. Raw HTTP bodies and transport messages are omitted from request errors.

API/storage redirects are refused, including same-origin redirects. Configure a verified final API origin rather than following Location. For Proxy failures and limits, see [proxy.md](proxy.md).
