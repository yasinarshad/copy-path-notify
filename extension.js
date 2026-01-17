const vscode = require('vscode');

function activate(context) {
    // Copy full path with notification
    const copyPath = vscode.commands.registerCommand('copyPathNotify.copyPath', async (uri, uris) => {
        // Get selected files - uris for multi-select, uri for single
        const selectedUris = uris && uris.length > 0 ? uris : (uri ? [uri] : []);

        if (selectedUris.length === 0) {
            // Keybinding case: VS Code doesn't pass selection, use built-in then read clipboard
            await vscode.commands.executeCommand('copyFilePath');
            const clipboard = await vscode.env.clipboard.readText();
            const paths = clipboard.split('\n').filter(p => p.trim());
            const message = paths.length === 1 ? 'Path copied' : `${paths.length} paths copied`;
            vscode.window.setStatusBarMessage(`✅ ${message}`, 2000);
            return;
        }

        const paths = selectedUris.map(u => u.fsPath);
        const clipboardText = paths.length === 1 ? paths[0] : paths.join('\n');
        await vscode.env.clipboard.writeText(clipboardText);

        const message = paths.length === 1 ? 'Path copied' : `${paths.length} paths copied`;
        vscode.window.setStatusBarMessage(`✅ ${message}`, 2000);
    });

    // Copy relative path with notification
    const copyRelative = vscode.commands.registerCommand('copyPathNotify.copyRelativePath', async (uri, uris) => {
        const selectedUris = uris && uris.length > 0 ? uris : (uri ? [uri] : []);

        if (selectedUris.length === 0) {
            // Keybinding case: VS Code doesn't pass selection, use built-in then read clipboard
            await vscode.commands.executeCommand('copyRelativeFilePath');
            const clipboard = await vscode.env.clipboard.readText();
            const paths = clipboard.split('\n').filter(p => p.trim());
            const message = paths.length === 1 ? 'Relative path copied' : `${paths.length} relative paths copied`;
            vscode.window.setStatusBarMessage(`✅ ${message}`, 2000);
            return;
        }

        const workspaceFolder = vscode.workspace.workspaceFolders?.[0]?.uri.fsPath || '';
        const paths = selectedUris.map(u => {
            const fullPath = u.fsPath;
            return workspaceFolder ? fullPath.replace(workspaceFolder + '/', '') : fullPath;
        });
        const clipboardText = paths.length === 1 ? paths[0] : paths.join('\n');
        await vscode.env.clipboard.writeText(clipboardText);

        const message = paths.length === 1 ? 'Relative path copied' : `${paths.length} relative paths copied`;
        vscode.window.setStatusBarMessage(`✅ ${message}`, 2000);
    });

    context.subscriptions.push(copyPath, copyRelative);
}

function deactivate() {}

module.exports = { activate, deactivate };
