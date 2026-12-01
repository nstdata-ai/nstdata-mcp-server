# 在 Google Antigravity 中接入 Nstdata Crawl，读取网页正文

[English](antigravity.md) · **简体中文**

给 Antigravity 一个 URL，让它通过 Nstdata Crawl 取回页面标题和 Markdown 正文。抓取在 Nstdata 云端执行，本机只需配置服务地址并完成授权。

**实测环境**　2026 年 12 月 1 日，macOS，Antigravity App 2.35.2。本机用已登录的 Nstdata 账号完成授权，客户端显示 6 个工具已启用，并在新对话里成功读取 Example Domain 的 Markdown 正文。

## Step 1　找到当前客户端使用的配置文件

展开 Antigravity 左侧栏，打开 **Customizations → Installed**，再展开 **MCP Servers**。点击该行的 **Copy Config File Path** 图标。在 Mac 的访达中按 **⌘⇧G**，粘贴路径，使用文本编辑器打开文件。本机复制出的路径为 `~/.gemini/config/mcp_config.json`。

![Antigravity 的 Installed 页面，展开 MCP Servers 后可复制配置路径](assets/antigravity/config-path.png)

## Step 2　添加托管服务

如果文件是空的，把下面的完整 JSON 粘贴进去并保存。如果文件中已有其他服务，只需把 `nstdata-crawl` 这一项加入现有的 `mcpServers` 对象。

```json
{
  "mcpServers": {
    "nstdata-crawl": {
      "serverUrl": "https://mcp.nstdata.io/crawl"
    }
  }
}
```

返回 **Installed → MCP Servers**，确认列表出现 **nstdata-crawl**。如果仍然显示 **MCP Servers 0**，先核对刚刚复制的文件路径，再检查 JSON 是否有效。等正在运行的 Agent 任务结束后，可退出并重新打开客户端，再看服务列表。

## Step 3　在浏览器授权，在 Antigravity 回填授权码

1. 展开 **MCP Servers**，找到 **nstdata-crawl**，点击 **Authenticate**。首次连接时可能看到红点和 `Unauthorized`，表示服务已经加载，正在等待授权。

   ![Antigravity 在 nstdata-crawl 旁显示 Authenticate](assets/antigravity/authenticate.png)

2. 浏览器打开 Nstdata 的 **Connect Nstdata Crawl** 页面。若提示登录，先登录 Nstdata。本次测试中浏览器已有登录状态，直接显示授权页。确认请求方为 **Google Antigravity**，选好 **Billing workspace**，点击 **Authorize and return**。连接本身免费，后续抓取使用所选工作区的额度。账号授权全程无需填写 API Key。页面底部的 **Use an existing API key** 是已有 Key 用户的另一个入口。

   ![Nstdata 授权页展示请求方、计费工作区和授权按钮，账号信息已遮盖](assets/antigravity/account-consent.png)

3. 浏览器跳至 Google Antigravity 的回调页。点击 **复制到剪贴板**，回到 Antigravity，把一次性授权码粘贴到服务条目下的 **Enter authorization code…** 输入框，点击 **Submit**。授权码只填在该输入框。
4. 检查同一行的状态。本次授权成功后，红点变绿，按钮变为 **Sign out**，右侧显示 **6 tools enabled**。到这里就可以开新对话。

   ![Antigravity 已连接到 nstdata-crawl 并启用 6 个工具](assets/antigravity/connected.png)

## Step 4　在新对话中抓取一页并读回 Markdown

点击 **New Conversation**，粘贴这段实测提示词并发送。

> Use Nstdata Crawl to scrape https://example.com/ once as Markdown. If you receive a task ID, check that task. If you receive a markdownRef, read it. Return the page title and the complete Markdown in a code block. Use only the nstdata-crawl MCP tools.

第一次运行时，Antigravity 可能单独询问 **Allow using this MCP tool?**。核对工具名和目标网址，选择 **Yes, allow this time** 并点击 **Submit**。本次抓取的工具参数为 `formats: ["markdown"]`、`mode: "sync"` 和 `url: "https://example.com/"`。

![对话中的实际抓取工具及 Markdown 参数](assets/antigravity/scrape-call.png)

本次还出现了 `nstdata_crawl_read_result` 的调用确认。允许后，同一条对话返回标题 **Example Domain** 和 Markdown 代码块。点击代码块右上角的 **Raw** 可以看原文，点击复制按钮可拿到正文。这个页面返回的正文只有一个段落，所以原始 Markdown 看起来就是普通文本。

![Antigravity 对话中的测试提示词、Example Domain 标题和 Raw Markdown 正文](assets/antigravity/markdown-result.png)

抓取后，可以根据工具的返回值判断下一步。

| 工具 | 什么时候用 |
| --- | --- |
| `nstdata_crawl_scrape` | 对目标 URL 提交一次抓取，并指定需要 Markdown。 |
| `nstdata_crawl_scrape_result` | 如果先收到任务 ID，用它查询同一个任务的状态和结果。 |
| `nstdata_crawl_read_result` | 如果收到 `markdownRef`，用它读取正文。结果还有 `nextOffset` 时，从该位置继续读。 |

**如果原对话仍提示工具不可用**，回到 **Installed → MCP Servers** 检查服务条目。显示 **Authenticate** 就继续 Step 3；显示 **6 tools enabled** 就新建对话，再发送提示词。
