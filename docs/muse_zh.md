# 在 Muse 接入 Nstdata Crawl 云托管 MCP

[English](muse.md) · **简体中文**

连接后，给 Muse 一个公开网址，就能让它调用 Nstdata Crawl 并在对话里返回 Markdown 正文。首次抓取可能消耗所选工作区的额度。

## 第一步　在对话里添加连接器

如果你的 Muse 账号支持[自定义连接器](https://www.meta.com/en-gb/help/superintelligence/1687253048996149/)，新开一个对话，发送下面的请求。

```text
请添加名为 Nstdata Crawl 的远程 MCP 连接器，使用 Streamable HTTP。
服务地址为 https://mcp.nstdata.io/crawl
优先使用 OAuth。如果需要 API Key，请打开安全凭据填写入口。先不要抓取网页。
```

## 第二步　授权并确认工具

- **账号授权**　若出现 Nstdata 授权页，登录后确认计费工作区，点击 **Authorize and return**。
- **API Key**　如果连接器要求 `X-API-Key`，核对服务器地址后，只在安全凭据栏填写 Crawl API Key。不要把密钥发到聊天里。

回到 Muse，请它列出 Nstdata Crawl 工具。确认能找到 `nstdata_crawl_scrape` 后再继续。若没有这个工具，先核对服务地址和连接状态。

## 第三步　抓取第一个网页

```text
请用 Nstdata Crawl 抓取 https://example.org/ ，只提交一次。
若任务仍在处理，查询已有任务。如果收到 markdownRef，请继续读取正文。
返回标题、原文链接和 Markdown 正文。如果失败，告诉我停在哪一步。
```

确认工具记录中有 `nstdata_crawl_scrape`，并核对结果是否包含 **Example Domain** 和页面正文。若只收到任务 ID，用 `nstdata_crawl_scrape_result` 查询异步任务。若只收到正文引用，用 `nstdata_crawl_read_result` 读取，无需重新提交抓取。

## 实战案例

[还在为做什么产品发愁？让 Muse 去互联网寻找那些没人解决的需求](muse-product-research_zh.md)
