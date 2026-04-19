# The Epstein Collaborators Chrome Extension

Chrome extension that overlays public-interest context for public figures using locally packaged donor and flight-log data.

## Overview

The Epstein Collaborators Chrome Extension scans article and social-media pages for recognized public figures, then adds visual overlays that surface:

- major corporate sponsor context
- related flight-log or case-reference metadata
- quick-access evidence links in a hoverable dossier

The goal is to make public reporting easier to inspect in real time, directly from the page you are already reading.

## Features

- Detects recognized names from surrounding page context.
- Adds sponsor logos directly onto matched images.
- Displays warning badges for records with linked flight-log or document references.
- Shows supporting evidence and source links in an on-page tooltip.
- Ships as a lightweight Manifest V3 extension with local assets and local data.

## How It Works

- `content.js` scans page images and nearby text for candidate matches.
- `truth_db.js` provides the local lookup dataset used for overlays.
- `styles.css` renders sponsor bars, badges, and dossier panels.
- `assets/` contains the image assets used in the visual treatment.
- `build_db.py` supports dataset generation and maintenance.

## Installation

1. Clone or download this repository.
2. Open a Chromium-based browser and go to `chrome://extensions`.
3. Enable `Developer mode`.
4. Click `Load unpacked`.
5. Select the repository folder containing `manifest.json`.

## Data Sources

This project is designed around public-source aggregation. The current README references data derived from sources such as:

- OpenSecrets
- CourtListener
- DocumentCloud

If you expand the dataset, document new sources and validation steps clearly so claims remain auditable.

## Responsible Use

This repository presents overlays based on aggregated public records. It is intended for research, commentary, and transparency-oriented experimentation. Anyone using or extending it should verify the underlying records and present evidence with care.

## Status

The Epstein Collaborators Chrome Extension is a working prototype. It is strong as a proof of concept and portfolio piece for browser-side annotation, contextual overlays, and public-record UX, with room to expand its dataset coverage, validation tooling, and screenshot documentation.

## License

MIT
