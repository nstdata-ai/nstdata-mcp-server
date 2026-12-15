# 在 Grok Bot 接入 Nstdata Crawl 云托管 MCP

[English](grok-bot.md) · **简体中文**

连接后，给 Grok Bot 一个公开网址，就能让它调用 Nstdata Crawl 并在对话里返回 Markdown 正文。首次抓取可能消耗所选工作区的额度。

## 第一步　在桌面端添加连接器

在 Grok Bot 侧栏打开 **Connect apps**，在列表底部选择 [Add a custom connector](https://docs.grok.com/grok-bot/computer-and-apps)。填写下表后，点击 **Add plugin** 保存。

| 字段 | 填写内容 |
| --- | --- |
| Name | `Nstdata Crawl` |
| Type | **Remote HTTPS** |
| Server URL | `https://mcp.nstdata.io/crawl` |

## 第二步　授权并确认工具

如果 Grok Bot 提示 **Authorize** 或 **Authenticate**，在浏览器中登录 Nstdata，核对计费工作区，点击 **Authorize and return**。不要把密钥或授权令牌发到对话里。

回到 Grok Bot，请它列出 Nstdata Crawl 工具。确认能找到 `nstdata_crawl_scrape` 后再继续。若没有这个工具，先核对服务地址和连接状态。

## 第三步　抓取第一个网页

```text
请用 Nstdata Crawl 抓取 https://example.org/ ，只提交一次。
若任务仍在处理，查询已有任务。如果收到 markdownRef，请继续读取正文。
返回标题、原文链接和 Markdown 正文。如果失败，告诉我停在哪一步。
```

确认工具记录中有 `nstdata_crawl_scrape`，并核对结果是否包含 **Example Domain** 和页面正文。若只收到任务 ID，用 `nstdata_crawl_scrape_result` 查询异步任务。若只收到正文引用，用 `nstdata_crawl_read_result` 读取，无需重新提交抓取。

## 实战案例

[想让 Grok Bot 每周替我盯住 100 家竞品，我挖到了一个宝藏工具](grok-bot-competitor-watch_zh.md)
