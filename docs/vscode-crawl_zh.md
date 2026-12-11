# 在 GitHub Copilot 或 Cline 中用 Nstdata 账号抓取网页、读取 Markdown

[English](vscode-crawl.md) · 简体中文

在对话里给 Agent 一个网址，它就可以调用 Nstdata 云托管 Crawl MCP 抓取网页，再读取 Markdown 正文。本地 VS Code 扩展负责启动浏览器账号授权，全程无需手填 API Key。抓取用量计入授权时选择的工作区。

## 安装桌面扩展

1. 下载 [Nstdata Crawl 0.1.0 安装包（VSIX）](https://raw.githubusercontent.com/nstdata-ai/nstdata-mcp-server/main/downloads/vscode/nstdata-crawl-0.1.0.vsix)。当前版本通过本仓库分发。
2. 打开 VS Code 命令面板，运行 **Extensions: Install from VSIX…**，选中下载的文件。打开一个你信任的本地工作区。
3. 根据使用的客户端继续。Copilot 会自动发现扩展注册的服务。Cline 单独维护 MCP 服务列表，需要再添加一个配置条目。

## GitHub Copilot

1. 在命令面板运行 **MCP: List Servers**。如果首先显示当前会话的服务，点 **Show locally configured servers…**，选择 **Nstdata Crawl → Start Server**。
2. 浏览器会打开 Nstdata 授权页。核对请求方为 **Nstdata Crawl for VS Code**，按提示登录，确认计费工作区后授权。回到 VS Code，本次实测发现了六个工具。
3. 新建对话，使用默认的 **Copilot** 会话，发送下方提示词。如果出现工具审批，核对目标网址后选 **Allow Once**。随后读取正文时，可能还会出现一次审批。

## Cline

1. 在同一个本地 VS Code 中安装 Cline，通过命令面板运行 **Nstdata Crawl: Copy Cline MCP Configuration**。
2. 打开 **Cline → Customize → MCP → Installed → Edit Configuration**。复制的 JSON 包含一个 `mcpServers` 对象。如果配置中已有这个对象，只把其中的 `nstdata-crawl-account` 条目加到现有服务器旁边。保存并确认 Cline 已连接。扩展安装路径变更后，重新复制一次配置。
3. 在 Cline 新建 **Act** 任务，在下方提示词前加一句「只使用名为 `nstdata-crawl-account` 的 MCP 服务」。如果之前配过 API Key，这样能明确指定本次使用账号连接。实测中，Cline 直接复用了刚在同一台 Mac 的 Copilot 中完成的授权。

## 抓一次网页

> 用 Nstdata Crawl 抓取 https://example.org/ 一次。调用 nstdata_crawl_scrape，只传 url、formats ["markdown"] 和 mode "sync"。如果返回 data.markdownRef，就把该引用原样交给 nstdata_crawl_read_result，format 设为 "markdown"。请给出任务 ID、目标网页的 HTTP 状态码和 Markdown 原文。

在对话中展开工具调用，第一条能看到任务编号和页面信息，第二条能看到该任务的正文。两个客户端实测都读到了这句话。

> This domain is for use in documentation examples without needing permission.

### 两次对话的实测结果

2026 年 12 月 11 日在 macOS 实测，使用 VS Code 1.150.0、扩展 0.1.0 和 Cline 4.1.28。两个会话各自创建了一个抓取任务。

| 客户端 | 任务 ID | 目标 HTTP | 对话返回 |
| --- | --- | --- | --- |
| 默认 Copilot | `01M9HVW29SGK2GMPKTWTYZP0VZ` | 200 | 读取 Markdown 引用，在对话里返回网页正文。 |
| Cline | `01M9HW1BTSHCR2A7XSVYEKEZKT` | 200 | 返回页面标题 **Example Domain**，通过账号连接读取 Markdown。 |

**Copilot 工具记录。** 第一次调用把 `onlyMainContent` 放在参数顶层，在创建抓取任务前就被校验拦下。Copilot 改用 `options.onlyMainContent` 后成功创建一个任务，并读取了正文。

![Copilot 参数校验后成功抓取网页并读取正文](assets/vscode-crawl/copilot-tool-calls.jpg)

**Copilot 最终回答。** 截图里可以看到任务编号、目标 HTTP 状态以及 Markdown 的开头。

![默认 Copilot 对话显示任务 ID、HTTP 200 和 Markdown](assets/vscode-crawl/copilot-example-org.jpg)

**Cline 最终回答。** 操作摘要列出了账号连接名称、两次工具调用、网页标题和任务编号。

![Cline 显示账号连接、网页抓取和 Markdown 读取结果](assets/vscode-crawl/cline-example-org.jpg)
