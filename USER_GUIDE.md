# AI kitchen test V1 — User Guide

## Purpose

This user guide helps you understand how to use, run, and maintain the `AI kitchen test V1` website project.

## Project summary

The project contains a small client-side website plus a Python server script. It is designed to display a kitchen visualization/demo and can be extended with additional backend or frontend features.

## File descriptions

- `index.html`
  - The main HTML document loaded by the browser.
  - Links to CSS and JavaScript assets.

- `styles.css`
  - Defines the visual presentation of the site.
  - Includes layout, typography, and kitchen-style visuals.

- `app.js`
  - Contains core front-end application logic.
  - Handles interactions and wiring of data with rendering components.

- `kitchen-renderer.js`
  - Responsible for drawing or presenting the kitchen scene.
  - May define components, animations, or visualization logic.

- `data.js`
  - Stores sample data, configuration, or content used by the UI.

- `server.py`
  - A lightweight Python server script.
  - Useful if you want to serve static assets through Python rather than opening `index.html` directly.

## Running the site locally

### Option 1: Static preview

Open `index.html` directly in your browser. This is the simplest option for a static website.

### Option 2: Local Python server

1. Open a terminal in the repository folder.
2. Run:
   ```bash
   python server.py
   ```
3. Visit the URL printed by the server, usually `http://127.0.0.1:5000` or similar.

## Development workflow

1. Make a branch for any new feature or bug fix.
2. Edit the appropriate files.
3. Test by refreshing the browser or restarting the local server.
4. Commit changes with a descriptive message.

Example:

```bash
git checkout -b feature/update-kitchen-visual
# make changes
git add .
git commit -m "Update kitchen renderer to support new lighting"
```

## Recommended Git practices

- Keep the main branch clean and stable.
- Use descriptive commit messages.
- Add a `README.md` update for every major feature or architecture change.

## Deployment

If you want to deploy this website to a public hosting service:

- For static hosting, upload `index.html`, `styles.css`, `app.js`, `kitchen-renderer.js`, and `data.js`.
- For server-based hosting, deploy `server.py` with any required Python dependencies.

## Future improvements

- Add a `requirements.txt` file if Python dependencies are introduced.
- Add an explicit build or packaging step if more frontend tooling is added.
- Add automated tests and linting.

## Support

If you need help or want to extend this project, use the `README.md` as the entry point and keep changes documented in new commits.
