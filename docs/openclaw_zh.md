# 在 OpenClaw 终端接入 Nstdata Crawl：从账号授权到第一条网页抓取请求

[English](openclaw.md) · **简体中文**

把网页地址发给 OpenClaw，让它调用 Nstdata 云端抓取页面，并把正文带回当前对话。首次使用时，需要在浏览器里确认使用哪个 Nstdata 工作区的额度。

> 测试记录，2026 年 12 月 3 日。实测版本为 OpenClaw 2026.12.1。账号授权已通过浏览器回调和 OpenClaw 本地状态双重核对。抓取测试在连接 MCP 服务时超时，本次尚无可展示的 Markdown。

## 开始前　先找到你要用的 OpenClaw

这条路径经过三个地方。你在 **Mac 终端**配置服务，在 **浏览器**登录 Nstdata 并选定计费工作区，最后回到 **OpenClaw 的对话框**发送网页地址。抓取由 Nstdata 云端执行，你只需要给 Agent 一个可访问的网址。

在已经安装 OpenClaw 的机器上打开终端，先检查版本和 Gateway：

```sh
openclaw --version
openclaw gateway status
```

后面的命令按默认配置编写。如果你平时用 `--profile` 启动 Gateway，配置、登录和打开对话时都要带同一个 profile。建议先在你平时使用的 Agent 中发一句“回复 OK”，确认模型能回答，再接入 Crawl。

## Step 1　把托管服务加入 OpenClaw

准备能正常运行的 OpenClaw Gateway 和可以对话的 Agent。在运行 OpenClaw 的终端执行下面的命令。它将服务保存为 `nstdata-crawl`，选择 Streamable HTTP 和 OAuth 账号授权。

```sh
openclaw mcp set nstdata-crawl '{
  "url": "https://mcp.nstdata.io/crawl",
  "transport": "streamable-http",
  "auth": "oauth",
  "oauth": {"scope": "crawl:use"}
}'
```

运行 `openclaw mcp status --verbose`，找到 `nstdata-crawl`，核对 `launch` 后的地址。如果这台机器已显示相同地址和 `oauth authorized`，可以直接到 Step 4。

## Step 2　用 Nstdata 账号授权

保持 Gateway 运行，在同一套 OpenClaw 配置下执行：

```sh
openclaw mcp login nstdata-crawl
```

打开本次生成的登录链接。在 Nstdata 页面选择账号登录，在 **Billing workspace** 核对计费工作区，再确认授权。OpenClaw 的浏览器回调由 Gateway 接收；在 Mac 本机运行时，请用能访问这个本机 Gateway 的浏览器打开链接。

![Nstdata 账号登录页](assets/openclaw/02-account.png)

看到 **You’re connected. Return to the chat.** 后，可以关闭授权页，回到 OpenClaw。

![本次 OpenClaw 授权完成页面](assets/openclaw/03-connected.png)

## Step 3　确认账号授权状态

```sh
openclaw mcp status --verbose
```

本机实测返回了以下两行。这个命令读取已保存的授权状态。下一步通过实际工具调用检查抓取。

```text
- nstdata-crawl: streamable-http oauth authorized
  launch: https://mcp.nstdata.io/crawl
```

## Step 4　在 Agent 对话里抓取第一篇网页

**终端对话。** 在另一个已选好同一配置的终端窗口运行下面的命令。进入交互界面后，将提示词粘贴到屏幕底部的消息输入框，按 Enter 发送。

```sh
openclaw tui
```

**网页对话。** 如果更习惯在浏览器里操作，在终端运行 `openclaw dashboard` 打开这个 Gateway 的控制台，进入 **Chat**。在这里也可以向同一个 Agent 发消息。此网页入口按该版本的官方说明提供，本次实测使用终端命令。

两种入口使用同一条提示词：

> 仅使用 nstdata-crawl 的 MCP 工具抓取 https://example.com/ 一次，格式选 Markdown。如果返回任务 ID，就查询同一任务；如果返回 markdownRef，就读取引用，直到读完整篇。请给我网页标题，并把原始 Markdown 放在代码块里。如果调用失败，请报告具体哪一步失败。

展开对话中的工具记录。第一次调用应提交目标网址；收到任务 ID 时，用它查询这次抓取的状态；收到正文引用时，继续读取同一结果。验收时同时检查工具调用和最终正文，避免把模型凭记忆给出的页面标题当成抓取成功。

### 怎么判断拿到的是网页正文

| 对话里看到的返回值 | 它代表什么 | Agent 接着做什么 |
| --- | --- | --- |
| 抓取工具直接返回 Markdown 正文 | 这个页面已经读回 | 展示标题与正文 |
| 任务 ID | 云端已接受请求，结果要另查 | 使用 `nstdata_crawl_scrape_result` 查询原任务 |
| `markdownRef` | 云端把正文保存为可读取的引用 | 使用 `nstdata_crawl_read_result` 读取；如果返回 `nextOffset`，从该位置接着读 |

第一次用 `example.com` 是为了方便核对。用浏览器打开目标网页，对照标题 **Example Domain** 和标题下方的段落。对话里同时有成功的工具返回和相符的正文，这次抓取才算验收通过。

## 遇到问题时

- 浏览器如果提示登录未完成，请在同一配置中再次运行 `openclaw mcp login nstdata-crawl`，打开新生成的链接，直到回调完成。

- 从测试 Gateway 调用抓取工具时，连接 `mcp.nstdata.io:443` 返回 `UND_ERR_CONNECT_TIMEOUT`。重新加载 MCP 连接后仍然超时，未拿到任务 ID 或正文。出现同样情况时，先检查运行 Gateway 的机器能否访问该域名。
- 测试配置中的 Claude 模型另行返回 `Not logged in`。这是 Agent 的模型登录状态，Nstdata 的账号授权仍显示 `authorized`。要验证最后一步，请在能正常对话的 OpenClaw Agent 中执行上面的提示词。

## 参考

- [OpenClaw 配置 MCP 服务](https://docs.openclaw.ai/tools/mcp)
- [OpenClaw 的 OAuth 登录与本机回调](https://docs.openclaw.ai/cli/mcp/transports)
- [Nstdata 托管 Crawl MCP 说明](https://github.com/nstdata-ai/nstdata-mcp-server/blob/main/docs/remote_zh.md)
