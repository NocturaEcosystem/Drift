# Development logs
> The chronological order of updates for the nocutra component: Drift---
# 📚 Documentation - V-1-0-0

**Time**: 05/09/2026 - 02:04 PM
**Status**: 🌕 Complete

## Summary
This is the official repository and logs for Drift, Noctura's Mobile shell. This log has started after the shell has had basic functions implemented

## Notice
Because this shell is underdeveloped, expect a lot of architectural changes

## Things that were added/changed
```
src/  -  🟢 Added
src-tauri/  -  🟢 Added
logs/  -  🟢 Added
.gitignore  -  🟡 Changed

```
---
# ⭐ New Feature - V-1-0-1

**Time**: 28/11/2026 - 11:29 AM
**Status**: 🌗 Partially Complete

## Summary
Added scroll feature for app grid (Work in progress)
Added panel ontop

## Notice
Expect major changes to the app grid and top panel ontop

## Things that were added/changed
```
topPanel.vue  -  🟡 Changed
apps.vue      -  🟡 Changed

```
---
# 📁 Architecture change / ⭐ New Feature - V-1-0-2

**Time**: 02/12/2026 - 06:44 PM
**Status**: 🌗 Partially Complete

## Summary
Made smoother grid, with apps being able to move postiions by making use of
grid-layout-plus library.

## Notice
Pinned apps on the panel is on panel.json, and normal apps are on apps.json
⚠️ THIS ARCHITECTURE IS EXPECTED TO CHANGE LATER
⚠️ MULTIPLE PAGES OF APP IS NOT SUPPORTED YET BUT WILL BE SOON

## Things that were added/changed
```
apps.vue      -  🟡 Changed
topPanel.vue  -  🟡 Changed

```
