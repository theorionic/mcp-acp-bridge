export interface AgentConfig {
  command: string;
  args: string[];
  defaultCwd?: string;
  installInstructions: string;
  supportsManualApproval?: boolean;
  unsupportedArgs?: string[];
}

export const PRECONFIGURED_AGENTS: Record<string, AgentConfig> = {
  gemini: {
    command: "gemini",
    args: ["--acp"],
    installInstructions: "npm install -g @google/gemini-cli",
    supportsManualApproval: true,
  },
  opencode: {
    command: "opencode",
    args: ["acp"],
    installInstructions: "npm install -g opencode-ai",
    supportsManualApproval: false,
    unsupportedArgs: ["--model", "-m", "--sandbox", "-s"],
  },
  omp: {
    command: "omp",
    args: ["acp"],
    installInstructions: "curl -fsSL https://omp.sh/install | sh",
  },
  claude: {
    command: "claude-agent-acp",
    args: [],
    installInstructions: "npm install -g @agentclientprotocol/claude-agent-acp",
  },
  codex: {
    command: "codex-acp",
    args: [],
    installInstructions: "npm install -g @agentclientprotocol/codex-acp",
  },
  qwen: {
    command: "qwen",
    args: ["--acp"],
    installInstructions: "npm install -g @qwen-code/qwen-code",
  },
  copilot: {
    command: "copilot",
    args: ["--acp", "--stdio"],
    installInstructions: "npm install -g @github/copilot",
  },
  cline: {
    command: "cline",
    args: ["--acp"],
    installInstructions: "npm install -g cline",
  },
  kimi: {
    command: "kimi",
    args: ["acp"],
    installInstructions: "npm install -g @moonshot-ai/kimi-code",
  },
  cursor: {
    command: "agent",
    args: ["acp"],
    installInstructions: "Install the Cursor CLI (ships with the Cursor app): https://cursor.com/cli",
  },
  hermes: {
    command: "hermes",
    args: ["acp"],
    installInstructions: "curl -fsSL https://hermes-agent.nousresearch.com/install.sh | bash",
  },
};
