[![CI](https://github.com/cznajarro/Paldex/actions/workflows/ci.yml/badge.svg)](https://github.com/cznajarro/Paldex/actions/workflows/ci.yml)
# Paldex

[Open the live demo](https://cznajarro.github.io/Paldex/)

Paldex is a browser-based Palworld reference and breeding calculator. Search 132 records by name or Paldeck number, filter by element, and sort by stats, rarity, or breeding rank. Open a card to compare combat stats and work suitability.

## Try it

1. In **My Pals**, mark the Pals you own. Your selection stays in this browser using localStorage.
2. In **Breeding Calculator**, select two parents and choose **Calculate Offspring**.
3. To work backwards, choose a target under **Find Parents** and click **Find Combinations**. The app shows up to 20 matching pairs from your collection, including same-species pairs.

## How breeding estimates work

Both directions use the same rule. Round the average of the parents’ breeding ranks to the nearest integer (half rounds up), then select the record with the closest rank. Ties go to the lower numeric Paldeck ID, then the earlier suffix, with an empty suffix first.

This is an estimate based on the included dataset. It does not account for special combinations or missing species.

## Run locally

With Python 3 and Git installed:

```sh
git clone https://github.com/cznajarro/Paldex.git
cd Paldex
python3 -m http.server 8000
```

Open [localhost:8000](http://localhost:8000). On Windows, use `py -m http.server 8000` if needed. Serve the folder over HTTP so the browser can fetch the JSON file. No build step or packages are required.

## Implementation and sources

- `index.html` contains the responsive layout, CSS, and vanilla JavaScript. The header counts records after loading, independently of search results.
- `pals.json` supplies the stats and breeding ranks. The app displays the dataset’s “Normal” element as “Neutral”. Data may differ from the current game.
- Icons load from [PalDB](https://paldb.cc/) at runtime. If an image fails, the app displays a text fallback.

## Disclaimer

Paldex is an unofficial fan project and is not affiliated with or endorsed by Pocketpair, Inc. Palworld and its assets belong to their respective rights holders.

