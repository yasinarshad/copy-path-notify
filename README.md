# Copy Path with Notification

A simple VS Code extension that provides visual feedback when copying file paths. No more wondering if the copy actually worked!

## Features

- **Copy Path** - Copies the full file path and shows a confirmation in the status bar
- **Copy Relative Path** - Copies the relative file path and shows a confirmation

## Keyboard Shortcuts

| Command | Windows/Linux | Mac |
|---------|---------------|-----|
| Copy Path | `Ctrl+Shift+C` | `Cmd+Shift+C` |
| Copy Relative Path | `Ctrl+Alt+C` | `Cmd+Alt+C` |

*Shortcuts work when the Explorer sidebar is focused.*

## Usage

1. Select a file in the Explorer sidebar
2. Use the keyboard shortcut or Command Palette
3. See the confirmation message in the status bar

### Command Palette

- `Copy Path (with notification)`
- `Copy Relative Path (with notification)`

## Why This Extension?

VS Code's built-in copy path commands work silently - you never know if it actually copied. This extension wraps those commands and adds visual feedback so you know the copy succeeded.

## Installation

1. Open VS Code
2. Go to Extensions (`Cmd+Shift+X` / `Ctrl+Shift+X`)
3. Search for "Copy Path with Notification"
4. Click Install

## Requirements

VS Code 1.74.0 or higher

## License

MIT
