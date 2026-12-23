# CTMS logo assets

> **Do not rename, move, edit or delete any existing file in `Logo/`.** Apps link to these paths. A changed file or path breaks those apps. This covers the files in `Logo/` itself, the `ctms-main-*.png` files in `main/`, and the original `main/2027/PNG/` and `main/2027/Vector (SVG)/` folders. Add new files only.

## Year folders (use these for new work)

From 2027 on, each artwork version has its own folder in `main/`, named by year: `main/<YYYY>/`. Every year folder uses the **same file names**. When the logo changes, an app changes only the year in its path:

```text
Logo/main/2027/ctms-logo-black.svg
Logo/main/2028/ctms-logo-black.svg   <- next version: same name, new year
```

### Naming schema

`ctms-<product>[-<variant>]-<color>.<ext>`, all lowercase, words joined by hyphens. Each artwork has an `.svg` (use this first) and a `.png` in the same folder.

| File name (without extension) | Artwork | Background | PNG size (2027) |
|---|---|---|---|
| `ctms-logo-black` | Red mark, black wordmark | Light | 500 x 500 |
| `ctms-logo-white` | Red mark, white wordmark | Dark | 500 x 500 |
| `ctms-logo-all-white` | White mark and wordmark | Dark, red or photo | 2000 x 2000 |
| `ctms-logo-tagline-black` | Red mark, black wordmark, "Tech with Integrity" | Light | 500 x 500 |
| `ctms-logo-tagline-white` | Red mark, white wordmark, "Tech with Integrity" | Dark | 500 x 500 |
| `ctms-mark-red` | Red triangle mark only | Any | 565 x 560 |
| `ctms-mark-white` | White triangle mark only | Dark, red or photo | 565 x 560 |
| `ctms-nexus-black` | CTMS Nexus logo | Light | 2000 x 2000 |
| `ctms-nexus-white` | CTMS Nexus logo | Dark | 2000 x 2000 |
| `ctms-drivecore-black` | DriveCore logo | Light | 2000 x 2000 |
| `ctms-drivecore-white` | DriveCore logo | Dark | 2000 x 2000 |
| `ctms-mark-master.ai` | Illustrator master of the mark | Source file | n/a |

- **product:** `logo` (CTMS logo), `mark` (triangle only), or a sub-brand (`nexus`, `drivecore`).
- **variant:** optional, for example `tagline` or `all`. Leave it out for the standard artwork.
- **color:** the wordmark or main color: `black`, `white`, `red`.
- The files in `main/2027/` are copies of the original 2027 files in `main/2027/PNG/` and `main/2027/Vector (SVG)/`, renamed to this schema. They add a small ™ symbol: top right of the wordmark (after "CTMS", "drivecore"), or top right of the mark on `ctms-mark-*`. The originals in `PNG/` and `Vector (SVG)/` stay without it. `ctms-mark-master.ai` is not changed; add the ™ there by hand if you export from it.
- Cropped copies for navigation bars and buttons (no square canvas padding) are in [`../brand-assets/logos/`](../brand-assets/logos/).

### Add a new year

1. Create `main/<YYYY>/`. Do not change an earlier year folder.
2. Export every artwork in the table above with the **same file names**: SVG plus transparent PNG, same canvas size and padding as the previous year unless the layout changes on purpose.
3. Add the ™: `python3 tools/add_tm.py Logo/main/<YYYY>/*.svg brand-assets/logos/<YYYY>/*.svg` (run from the repository root). It also refreshes the PNGs. Check the result by eye.
4. If a new artwork has no name in the table, add a row here first, following the schema. If an artwork is dropped, leave the previous year's file where it is.
5. Update the "Current year" line below and the logo tables in [`../README.md`](../README.md) and [`../Brand-Assets.md`](../Brand-Assets.md).
6. Tell app owners. An app moves to the new logo when it changes the year in its path (or a single `LOGO_YEAR` setting).

**Current year:** 2027 (`main/2027/`).

---

Applications should use the stable filenames in `main/`. These files are copies of the current 2027 artwork; the original files remain in `Logo/` for existing uses. The year identifies the artwork, not the date an individual file was created.

## Main logos (fixed, do not change)

These stable files were the app logo set before the year folders. Apps still link to them, so they stay as they are. New apps should use a year folder instead.

| File | Description | Artwork year | Background |
|---|---|---|---|
| [ctms-main-red-black.png](main/ctms-main-red-black.png) | Full mark and logo in red and black; default for applications. | 2027 | Light |
| [ctms-main-with-title-red-black.png](main/ctms-main-with-title-red-black.png) | Full mark and logo with title in red and black. | 2027 | Light |
| [ctms-main-red-white.png](main/ctms-main-red-white.png) | Full mark and logo in red and white. | 2027 | Dark |

All three are transparent PNGs on a **500 × 500 px canvas**. The standardized copies were added in **2026**.

## Sizing and display

- The `ctms-main-*.png` files use the older pattern `ctms-main[-variant]-colors.png`. Do not add new files with that pattern; use the year-folder schema above.
- Display logos proportionally; never stretch them. For a square-canvas PNG, use equal width and height, for example: `<img src="/assets/ctms-main-red-black.png" alt="CTMS" width="120" height="120">`.
- Use the SVG where possible. Do not enlarge a PNG beyond its native size.
- In a new year folder, keep each file's canvas size and padding the same as the previous year, so the logo stays the same size in apps. Compare each new file with the previous year before release.

## Updating apps

Apps do not get new artwork by replacing files in place. They get it by pointing at a newer year folder. Apps that copy or bundle logo files must copy the new files and redeploy. Apps that use a hosted URL must change the year in the URL. This repository alone does not update deployed apps.

## Legacy files

The original files in `Logo/` keep their names and dimensions because apps link to them. Do not change them. The all-white logo is still listed as approved for dark backgrounds in the brand reference, but is not part of the standardized main set. See the [brand assets reference](../Brand-Assets.md) for usage guidance and existing legacy examples.
