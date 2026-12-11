const vscode = require('vscode');
const path = require('node:path');

function activate(context) {
  const bridge = context.asAbsolutePath('bridge.cjs');
  const cache = path.join(context.globalStorageUri.fsPath, 'oauth');
  const args = [bridge, cache];
  // The extension host ships with the editor, including on machines without Node on PATH.
  const env = { ELECTRON_RUN_AS_NODE: '1' };
  context.subscriptions.push(vscode.lm.registerMcpServerDefinitionProvider('nstdata.crawl', {
    provideMcpServerDefinitions() {
      return [new vscode.McpStdioServerDefinition('Nstdata Crawl', process.execPath, args, env)];
    },
  }));
  context.subscriptions.push(vscode.commands.registerCommand('nstdata.copyClineConfig', async () => {
    const server = { command: process.execPath, args, env };
    await vscode.env.clipboard.writeText(JSON.stringify({ mcpServers: { 'nstdata-crawl-account': server } }, null, 2));
    vscode.window.showInformationMessage('Copied. Merge nstdata-crawl-account into mcpServers in your local Cline MCP settings.');
  }));
}
module.exports = { activate };
