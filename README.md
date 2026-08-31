# Paldex

A responsive, browser-based Palworld reference tool for exploring Pal data, comparing combat stats, reviewing work suitability, and estimating breeding results.

[View the repository](https://github.com/cznajarro/Paldex)

> **Project status:** Active development. Paldex currently contains 138 Pal records and is being expanded as a portfolio project focused on frontend development, data modeling, and product design.

## Why I Built It

Palworld includes a large amount of information spread across Pal stats, elements, work suitability, and breeding values. I built Paldex to organize that information into a fast, approachable interface that makes it easier to search for Pals and evaluate how they could fit into a team or base.

This project also gives me a practical environment for improving my skills in JavaScript, responsive UI development, JSON-based data modeling, filtering and sorting logic, and accessible interaction design.

## Current Features

- Browse 138 Pal records in a responsive card grid
- Search by Pal name or Paldeck number
- Filter by one or more element types
- Sort by:
  - Paldeck ID
  - Name
  - Rarity
  - Breeding rank
  - Melee attack
  - Shot attack
  - Defense
- Open a detailed view for each Pal
- Review combat stats with visual stat bars
- Review work-suitability levels, including mining, handiwork, farming, and transporting
- Estimate offspring using two selected parents and their breeding values
- Display a text fallback when an external Pal image cannot be loaded

## Tech Stack

- **HTML5** for application structure
- **CSS3** for the responsive layout, component styling, and visual states
- **Vanilla JavaScript** for rendering, search, filters, sorting, modal interactions, and breeding calculations
- **JSON** for structured Pal data

The application intentionally uses no frontend framework or build step. This keeps the project lightweight while demonstrating core browser APIs and JavaScript fundamentals directly.

## How It Works

Paldex loads its records from `pals.json` and renders the interface dynamically in the browser. Search, element filters, and sorting are applied to the in-memory dataset before the matching Pal cards are rendered.

Selecting a Pal opens a detail modal containing its description, combat stats, work suitability, rarity, and breeding rank. The breeding calculator averages the selected parents' breeding values and returns the Pal with the nearest value in the current dataset.

## Run Locally

Because the application loads `pals.json` with `fetch()`, it should be served through a local web server rather than opened directly as a `file://` URL.

```bash
git clone https://github.com/cznajarro/Paldex.git
cd Paldex
python -m http.server 8000
```

Then open [http://localhost:8000](http://localhost:8000) in your browser.

No package installation or build command is required.

## Project Structure

```text
Paldex/
├── index.html    # Interface, styles, and application logic
├── pals.json     # Pal records and gameplay data
└── README.md     # Project documentation
```

## Roadmap

Planned improvements include:

- Host or replace Pal images so the application does not depend on third-party hotlinking
- Add filters for work suitability and combat-stat ranges
- Allow users to mark Pals as caught, owned, or favorites
- Add side-by-side Pal comparison
- Add shareable filter states through URL parameters
- Improve keyboard navigation and accessibility
- Add automated tests for filtering, sorting, and breeding calculations
- Develop a base-workforce optimizer that recommends Pals for a selected set of jobs
- Deploy a stable live version

## What I Learned

Building Paldex has involved:

- Designing a JSON schema for records with optional and nested properties
- Rendering reusable UI elements from structured data
- Combining search, multi-select filters, and numeric sorting
- Handling missing values and failed external image requests gracefully
- Implementing modal interactions and responsive layouts without a framework
- Translating game mechanics into understandable application logic

## Data and Image Sources

Pal stats and breeding values were cross-referenced against publicly available community resources, including:

- [PalDB](https://paldb.cc/)
- [Palworld Wiki](https://palworld.wiki.gg/)

Pal images are currently requested at runtime from an external source and are not stored in this repository. Because external asset URLs can change or reject hotlinking, an image fallback is displayed when an icon cannot be loaded.

The data reflects Palworld's evolving early-access period and may not always match the latest game version. Improving data versioning and documenting future updates are part of the project roadmap.

## Link to live version

**[Live Demo](https://cznajarro.github.io/Paldex)**
