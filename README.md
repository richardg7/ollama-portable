<p align="center">
  <img width="144" height="144" alt="ollamaportablelogo" src="https://github.com/user-attachments/assets/d174d3d0-24d0-42f1-a7c8-b103f2ff7aab" />
</p>
<br/>

# Ollama Portable

**A portable web chat interface for running local LLMs**

> **Community Fix Notice:** Bugs from the original [ekhos-ai/ollama-portable](https://github.com/ekhos-ai/ollama-portable/) project were analyzed and fixed by **Richard Guedes** ([LinkedIn](https://www.linkedin.com/in/richard-guedes/)). See [Bug Fixes](#bug-fixes) below for details.

---

## What is this?

Ollama Portable combines [Ollama](https://github.com/ollama/ollama), [Hollama](https://github.com/fmaclen/hollama), and [Caddy](https://github.com/caddyserver/caddy) into a single, self-contained package.
Everything runs directly from one folder—no external dependencies, no system changes, no installation, and no admin rights required.

---

## Bug Fixes

Fixed by **Richard Guedes** ([LinkedIn](https://www.linkedin.com/in/richard-guedes/)) on top of the original [ekhos-ai/ollama-portable](https://github.com/ekhos-ai/ollama-portable/) release:

1. **Outdated hardcoded Ollama version (`v0.20.7`) causing HTTP `412` on model pull**
   - **Problem:** `start.bat` hardcoded `v0.20.7` in the GitHub release URLs for `ollama-windows-amd64.zip` and `ollama-windows-amd64-rocm.zip`. Pulling the default model (`gemma4:e2b-it-q4_K_M`) failed with:
     `Error: pull model manifest: 412: The model you are attempting to pull requires a newer version of Ollama.`
   - **Fix:** Updated `start.bat` to download from `releases/latest/download/` so first-run setup always fetches the latest compatible Ollama binaries.
2. **Orphan `ollama.exe` background process left running after pull failure**
   - **Problem:** If `ollama.exe pull` failed in step `[2/4]`, `start.bat` exited immediately (`exit /b 1`) without stopping the `OllamaServer` process started in step `[1/4]`, leaving `ollama.exe` running in the background and causing subsequent runs to skip starting the server.
   - **Fix:** Added cleanup (`taskkill` for `OllamaServer` and `ollama.exe`) inside the `[2/4]` error handler before exiting.
3. **Misleading error message on model pull failure**
   - **Problem:** `start.bat` always reported `"Check your internet connection and try again."` on any `pull` error, even when the failure was due to an outdated Ollama version.
   - **Fix:** Updated the message to `"Check your internet connection or Ollama version and try again."`

---

## Quick Start

### Windows

1. Extract `ollama-portable-windows-amd64.zip` to any folder or external drive.
2. Run `start.bat` (from Command Prompt or Windows Explorer).
   - On first run, `start.bat` downloads the latest Ollama binaries into `servers/` and pulls the default `gemma4:e2b-it-q4_K_M` model into `models/`.
   - Once ready, it opens the Web UI at `http://localhost:47474/autosetup.html`.
3. Press any key in the `start.bat` window to stop all servers, or run `stop.bat` to stop `ollama.exe` and `caddy.exe` and free port `47474`.

### macOS (from upstream)

```sh
chmod +x start.sh
./start.sh
```

> Upstream releases are available on the [ekhos-ai/ollama-portable releases](https://github.com/ekhos-ai/ollama-portable/releases) page.

---

## AI Model

Ollama Portable uses **Gemma 4** (`gemma4:e2b-it-q4_K_M`) as the default AI model. You can add or download additional models from the Web UI settings page.

---

## Ports & Folder Structure

- **Web UI (Caddy):** `http://localhost:47474`
- **Ollama API:** `http://127.0.0.1:11434`
- **`models/`:** Portable model storage (`OLLAMA_MODELS`)
- **`servers/`:** `ollama.exe`, `caddy.exe`, `CaddyFile`, and portable config directories (`servers/config/`)
- **`webui/build/`:** Hollama static web build

> **Tip:** If you are updating an existing folder that previously downloaded an older Ollama version, delete `servers/.downloaded` and run `stop.bat` before running `start.bat` again.

---

## Why use Ollama Portable?

- **Fully portable** – runs entirely from your drive with zero system modifications. All models and data are stored in the same folder.
- **Works in restricted environments** – no admin rights or IT approval required; simply extract the ZIP and launch.
- **USB & external drive ready** – carry your models, settings, and chat history anywhere.
- **Fully offline after setup** – once models are downloaded, everything runs locally and your data never leaves the machine.
- **No command line required** – launch everything with a single double-click and the web UI handles the rest.
- **Runs in isolation** – does not interfere with any existing Ollama or Hollama installations.
- **Perfect for quick start** – ideal for exploring local LLMs or running experiments without committing to a full install.

---

## About

Originally built by the team behind [EKHOS AI](https://ekhos.ai) — a local AI transcription app designed for privacy, security, and full data control.
Fixed and maintained (Windows launcher & packaging fixes) by **Richard Guedes** ([LinkedIn](https://www.linkedin.com/in/richard-guedes/)).
