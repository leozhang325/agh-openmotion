# OpenMotion MCP 桥接配置

这个社区插件只做配置桥接：它自己不访问 OpenMotion，也不包含任何密钥。
MCP 地址和访问令牌需要你在下面的文件里自己填。

## 1. MCP 地址填什么、到哪里改

打开插件目录下的 `mcp.json`，修改 `mcpServers.openmotion.url`。

- 默认值 `http://127.0.0.1:4173/mcp` 对应 `deploy/docker-compose.yml` 起的本地栈，其 `APP_PUBLIC_ORIGIN` 是 `http://127.0.0.1:4173`。
- 自己部署时，把地址改成 `<你的 APP_PUBLIC_ORIGIN>/mcp`，例如 `https://motion.example.com/mcp`。路径固定是 `/mcp`，OpenMotion 在 Streamable HTTP 上暴露这个端点，不需要本地 stdio 进程或容器 exec 包装。
- 如果 `/mcp` 前面有反向代理，要关掉响应缓冲并放宽读写超时（仓库里的部署清单对 SSE 和 `/mcp` 用的是 3600s）。

## 2. API key 到哪里申请

OpenMotion 的 MCP 鉴权按部署模式分两种：

- 生产环境（`AUTH_MODE=oidc`）：使用工作区范围的 Personal Access Token（PAT），在 OpenMotion Studio 里创建；也可以走 OAuth 2.1 + PKCE，客户端从 `/.well-known/oauth-protected-resource` 发现受保护资源元数据。文档没有单独列出 token 申请页面，PAT 的入口就是 Studio 本身。
- 本地开发（`AUTH_MODE=dev`）：直接用 `deploy/.env` 里的 `DEV_PAT` 当 Bearer token，具体默认占位值以仓库里的 `deploy/.env.example` 为准。

不要把令牌提交进仓库，也不要把它明文写在 `mcp.json` 或其它会被分发的文件里。

## 3. 填到哪里

`mcp.json` 里的 header 使用的是占位符 `${API_KEY}`：

```json
{
  "mcpServers": {
    "openmotion": {
      "type": "http",
      "url": "http://127.0.0.1:4173/mcp",
      "headers": { "Authorization": "Bearer ${API_KEY}" }
    }
  }
}
```

把 `${API_KEY}` 换成你自己的 PAT / `DEV_PAT`，或者让宿主用密钥变量替换这个占位符。哪种方式都行，但值只保存在你自己的本地配置里。

## 4. 连上以后确认什么

- 先启动 OpenMotion（例如 `docker compose -f deploy/docker-compose.yml up -d --build`），确认 `http://127.0.0.1:4173/mcp` 可以访问。
- 用 MCP 客户端连上后应该能看到 OpenMotion 暴露的工具。单次 JSON-RPC 请求体上限由 `MCP_MAX_BODY_BYTES` 控制，默认 10 MiB。
- 本插件不主动调用远端服务；安装后只保留配置，具体调用由你在宿主里发起。
