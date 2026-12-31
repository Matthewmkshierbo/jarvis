# JARVIS AI Desktop

Electron desktop assistant for Windows 10/11. Futuristic blue HUD interface, chat, optional voice input/output, local system telemetry, allow-listed app launching, and encrypted local API-key storage.

## Requirements
- Windows 10/11 x64
- Node.js 22 or newer
- Your own OpenAI API key for AI chat (configured locally in Settings)

## Run from source
```bash
npm install
npm start
```

## Build the Windows installer
```bash
npm install
npm run dist
```
The installer is generated in `dist/` as a Windows NSIS setup executable.

## GitHub Actions build
Open **Actions → Build Windows installer → Run workflow**. Download the `JARVIS-AI-Windows-Installer` artifact after the job completes. Pushing a tag such as `v1.0.0` also builds and publishes a GitHub Release.

## Security and privacy
- API keys are stored using Electron `safeStorage` and operating-system credential facilities; they are not included in source or installer.
- The renderer has no Node integration and uses a restricted preload bridge.
- Application launching is limited to Notepad, Calculator, Paint, and File Explorer.
- Web search opens a search page only when explicitly invoked by the user.
- Microphone recognition begins only after the user presses Voice Input. Wake phrase detection is not an always-on listener.
- Conversation history stays in memory for the current app session and is not uploaded automatically.

## Notes
Speech recognition availability depends on Electron/Windows speech services and microphone permissions. No private API key is supplied. Windows code signing is not configured, so SmartScreen may show an unsigned-app warning.
