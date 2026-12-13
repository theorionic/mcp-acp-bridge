# Preconfigured Agents

The `mcp-acp-bridge` server supports the following agents out of the box:

| Agent Name | Command | Default Args |
| :--- | :--- | :--- |
| `gemini` | `gemini` | `["--acp"]` |
| `opencode` | `opencode` | `["acp"]` |
| `omp` | `omp` | `["acp"]` |
| `claude` | `claude-agent-acp` | `[]` |
| `codex` | `codex-acp` | `[]` |
| `qwen` | `qwen` | `["--acp"]` |
| `copilot` | `copilot` | `["--acp", "--stdio"]` |
| `cline` | `cline` | `["--acp"]` |
| `kimi` | `kimi` | `["acp"]` |
| `cursor` | `agent` | `["acp"]` |
| `hermes` | `hermes` | `["acp"]` |

Missing agents return an install hint from `src/config.ts`.

## Customizing Agents

You can pass extra flags to any agent during initialization using the `extraArgs` parameter.

**Example: Specifying a model for Gemini**
```json
{
  "agent": "gemini",
  "connectionId": "flash-agent",
  "extraArgs": ["--model", "gemini-2.0-flash"]
}
```

## Other Agents

Use `agent: "custom"` with the executable and its arguments to launch any ACP-compatible agent that is not preconfigured:

```json
{
  "agent": "custom",
  "connectionId": "my-agent",
  "command": "my-acp-agent",
  "args": ["acp"]
}
```
