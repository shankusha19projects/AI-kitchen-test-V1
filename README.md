# AI kitchen test V1

A small website project containing a kitchen visualization/demo with client-side JavaScript and a Python backend.

## Overview

This repository packages the website files from the original `AI kitchen test V1` workspace. The repository is intended to be managed in Git with a safe repo name format for future compatibility.

## Repository name

The public repository should use a safe, platform-friendly name such as `AI-kitchen-test-V1` while preserving the display title `AI kitchen test V1` in documentation.

## Contents

- `index.html` — Main website entry point
- `styles.css` — CSS styling for the website
- `app.js` — Client-side JavaScript logic
- `kitchen-renderer.js` — Rendering logic for the kitchen visualization
- `data.js` — Data and configuration used by the frontend
- `server.py` — Python backend server script

## Getting started

### Prerequisites

- Git installed
- Python 3.x installed
- A modern web browser

### Local setup

1. Clone the repository:

   ```bash
   git clone https://github.com/<your-username>/AI-kitchen-test-V1.git
   cd AI-kitchen-test-V1
   ```

2. Create and activate a Python virtual environment (recommended):

   ```bash
   python -m venv venv
   .\venv\Scripts\Activate.ps1   # PowerShell
   # or
   .\venv\Scripts\activate.bat  # Command Prompt
   ```

3. Install Python dependencies if needed. This project does not include a requirements file, so dependencies are optional.

### Running the project

If the project is self-contained in static files, open `index.html` directly in a browser.

If you want to run the Python server:

```bash
python server.py
```

Then open the provided local URL in your browser.

## Branch policy

The repository is initialized on the `master` branch as requested.

## Notes

- This repository includes a `.gitignore` to avoid committing generated caches and environment artifacts.
- If you create a GitHub repo manually, use the safe repository name `AI-kitchen-test-V1`.

## User guide

See `USER_GUIDE.md` for a detailed walkthrough of the project structure, usage, and maintenance.
