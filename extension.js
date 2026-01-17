const vscode = require('vscode');

function activate(context) {
    // Copy full path with notification
    const copyPath = vscode.commands.registerCommand('copyPathNotify.copyPath', async () => {
        await vscode.commands.executeCommand('copyFilePath');
        vscode.window.setStatusBarMessage('🔴 ✅ Path copied', 2000);
    });

    // Copy relative path with notification
    const copyRelative = vscode.commands.registerCommand('copyPathNotify.copyRelativePath', async () => {
        await vscode.commands.executeCommand('copyRelativeFilePath');
        vscode.window.setStatusBarMessage('$(check) Relative path copied', 2000);
    });

    context.subscriptions.push(copyPath, copyRelative);
}

function deactivate() {}

module.exports = { activate, deactivate };
