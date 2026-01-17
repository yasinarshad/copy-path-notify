# Changelog

## [1.1.1] - 2026-01-17

### Fixed
- Multi-select count now works with keyboard shortcuts (Cmd+Shift+C), not just context menu

> **Dev note:** Keybindings don't pass `uris` parameter. Fixed by using VS Code's built-in copy command then reading clipboard to count paths.

## [1.1.0] - 2026-01-17

### Added
- Multi-select support: shows "3 paths copied" when copying multiple files
- Dynamic notification message based on selection count

> **Dev note:** Rewrote commands to handle `uri` and `uris` parameters directly instead of delegating to VS Code's built-in `copyFilePath`. This allows detecting selection count for dynamic messages.

## [1.0.0] - 2025-01-17

### Added
- Copy Path command with status bar notification
- Copy Relative Path command with status bar notification
- Default keyboard shortcuts (Cmd/Ctrl+Shift+C and Cmd/Ctrl+Alt+C)
