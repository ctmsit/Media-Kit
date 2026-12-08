# CTMS logo assets

Applications should use the stable filenames in `main/`. These files are copies of the current 2027 artwork; the original files remain in `Logo/` for existing uses. The year identifies the artwork, not the date an individual file was created.

## Main logos

| File | Description | Artwork year | Background |
|---|---|---|---|
| [ctms-main-red-black.png](main/ctms-main-red-black.png) | Full mark and logo in red and black; default for applications. | 2027 | Light |
| [ctms-main-with-title-red-black.png](main/ctms-main-with-title-red-black.png) | Full mark and logo with title in red and black. | 2027 | Light |
| [ctms-main-red-white.png](main/ctms-main-red-white.png) | Full mark and logo in red and white. | 2027 | Dark |

All three are transparent PNGs on a **500 × 500 px canvas**. The standardized copies were added in **2026**.

## Naming and sizing

- Use lowercase, hyphen-separated names: `ctms-main[-variant]-colors.png`. The optional variant describes the artwork, such as `with-title`; colors are listed last.
- Keep these main filenames and the 1:1 canvas stable when the artwork changes. Record the new artwork year and description in the table above. Do not put the year in main filenames.
- Export replacements at 500 × 500 px with transparency. Preserve the artwork's proportions and existing visual placement and padding within the canvas so it remains consistently sized in apps. Compare each replacement with the prior version before release.
- Display the image proportionally, with equal width and height; never stretch it. For example: `<img src="/assets/ctms-main-red-black.png" alt="CTMS" width="120" height="120">`.
- Use a higher-resolution or vector master when available. Do not enlarge these PNGs beyond their native size for production exports; the source artwork is currently available here only as 500 px PNGs.

## Updating apps

Replace the appropriate file in `main/` in place and update its artwork year and description above. Keep the existing variant filenames and canvas dimensions so apps can update without changing their layouts or paths. Add a new variant under a distinct name if its purpose or layout differs.

Apps must actually consume the updated file: a shared hosted URL can serve the replacement after deployment and cache refresh; apps that copy or bundle assets must update their copies and redeploy. Use cache invalidation or versioned URLs when needed. This repository alone does not automatically update deployed apps.

## Legacy files

The original files in `Logo/` retain their names and dimensions for compatibility. The all-white logo is still listed as approved for dark backgrounds in the brand reference, but is not part of the standardized main set. See the [brand assets reference](../Brand-Assets.md) for usage guidance and existing legacy examples.
