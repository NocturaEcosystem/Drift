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
- Added scroll feature for app grid (Work in progress)
- Added panel ontop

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
- Pinned apps on the panel is on panel.json, and normal apps are on apps.json
- ⚠️ THIS ARCHITECTURE IS EXPECTED TO CHANGE LATER
- ⚠️ MULTIPLE PAGES OF APP IS NOT SUPPORTED YET BUT WILL BE SOON

## Things that were added/changed
```
apps.vue      -  🟡 Changed
topPanel.vue  -  🟡 Changed
```
---
# ⭐ New Feature - V-1-0-3

**Time**: 04/12/2026 - 1:04 AM
**Status**: 🌘 Detected

## Summary
- Added smoother animation to top panel
- Add multiple workspace feature

## Notice
- The scroll for the overflow-x, its controlled manually in type script.
- The formula for x and y positions for apps work like this.

$$ i = \text{app number or index, starting from 1} $$
$$ n = i-1 $$
$$ x = 4 * DIV(n, 16) + MOD(n, 4) $$
$$ y = MOD(DIV(n, 4), 4) $$
- So its like a repeating 4x4 square
- The top panel effect is made using transition in css
- THIS HOWEVER MAKES MOVING THE TOP PANEL SLOWLY CLUNKY, AN ISSUE THAT WILL BE FIXED LATER
- logs were also cleaned up


## Things that were added/changed
```
over.vue/over.css  -  🔴 Deleted
apps.vue/apps.css  -  🟡 Changed
topPanel.css       -  🟡 Changed
```
---
# ⭐ New Feature / 📁 Architecture change - V-1-0-4

**Time**: 07/12/2026 - 07:21 PM
**Status**: 🌗 Partially Complete

## Summary
Changed the way apps metadata would be stored

## Notice
- Ideas for what would be in each card in the top panel has been set (check `topPanel.vue`)
- Formulas have been implemented to find x, y positions of app based on their index, so those
values are no longer stored in `apps.json`
- Formulas from `V-1-0-3` had been corrected
- Multiple pages for app grid is now supported


## Things that were added/changed
```
apps.vue      -  🟡 Changed
topPanel.vue  -  🟡 Changed

```
---
# ⭐ New Feature / 🐛 Bug fix - V-1-0-5

**Time**: 10/12/2026 - 08:29 PM
**Status**: 🌗 Partially Complete

## Summary
- Added App grids and search feature at the end of pages

## Notice
- Changed the way maximum scroll length is controled
- `appGrids.vue` is where the code for app grids is stored (not in `apps.vue`)
- Added search feature
- Fixed some bugs

## Things that were added/changed
```
appGrids.vue  -  🟢 Added
apps.vue      -  🟡 Changed

```
---
# ⭐ New Feature / 🐛 Bug fix - V-1-0-6

**Time**: 17/12/2026 - 1:04 AM
**Status**: 🌗 Partially Complete

## Summary
- Dimention effect is added
- Customization panel is not complete yet
- The search grid feature was fixed (originally, there would be no default apps
  when the shell was first launched)

## Notice
- The app grid is not complete, but it wont be updated in a while
- The customization panel wont also be updated soon, but it will be updated after some time
- Changed the way panels are loaded in `App.vue`

## Things that were added/changed
```
customize.vue/.css  -  🟢 Added
appGrids.vue        -  🟡 Changed
App.vue             -  🟡 Changed

```
---
# ⭐ New Feature - V-1-0-7

**Time**: 18/12/2026 - 09:29 PM
**Status**: 🌗 Partially Complete

## Summary
- App grids can expand and give detailed app list
- Knob files made

## Notice
- The app grid style is not  complete yet
- The knob files will be changed in the next commit
- The customization panel may be changed

## Things that were added/changed
```
appGrids.vue/.css  -  🟡 Changed
knob.vue/.css      -  🟡 Changed

```
---
# ⭐ New Feature / 📁 Architecture change - V-1-0-8

**Time**: 19/12/2026 - 01:32 PM
**Status**: 🌗 Partially Complete

## Summary
- Time on the top panel has been given a high z-index so it stays on top
- Time on the top panell now updates
- Knob has been made for volume/brightness

## Notice
- Panel.json has been moved from public/ to app dir this will happen with other public/ files too
- The customization panel and public/ files directory will be changed next
- Permissions changed for file access

## Things that were added/changed
```
panel.vue      -  🟡 Changed
topPanel.vue   -  🟡 Changed
knob.vue/.vss  -  🟢 Added

```
---
# ⭐ New Feature / 📁 Architecture change - V-1-0-9

**Time**: 20/12/2026 - 07:29 PM
**Status**: 🌗 Partially Complete

## Summary
- Added background image option
- Moved from depending public/ files to appdir
- File permisions changed + previous notice (V-1-0-8) tweaked
- Tauri version changed
- Styles changed to have blured effect

## Notice
- The button to change background, right now, its just for functionality
- Customization will further changed later
- The top panel will be changed next
- The background image isnt stored persistently (yet)
- Tauri was moved from 2.13 -> 2.11
- Many styles were changed 
- But its not that bad, its just an extra `backdrop-filter: blur(apx)`. where `a` is a number :)

## Things that were added/changed
```
customize.vue  -  🟡 Changed
panel.vue      -  🟡 Changed
styles/        -  🟡 Changed

```
---
# ⭐ New Feature - V-1-0-10

**Time**: 22/12/2026 - 07:50 PM
**Status**: 🌗 Partially Complete

## Summary
Added UI for top panel with no functionality (yet)

## Notice
The letters and their meanings are listed in the `topPanel.vue` file
The expanded app grid will be changed next
The customization panel will also be changed next

## Things that were added/changed
```
topPanel.vue/.css  -  🟡 Changed

```
---
# 🐛 Bug fix - V-1-0-11

**Time**: 23/12/2026 - 03:16 PM
**Status**: 🌕 Complete

## Summary
- Fixed topPanel animation (no more shutter)
- Fixed extended app grid display (they are arragned neatly now)

## Notice
- The topPanel makes use of `margin-top` for movement due to cursor, and makes use of
`transform` for automated movement (check `topPanel.vue`)
- The extended app grid lists all apps is a 3 by inf (row, col) order, where 3 rows take up
90% of the width given, and apps arranged column by colum (so 0,0 then 0,1 then 0,2 then 1,0... (x, y))

## Things that were added/changed
```
topPanel.vue/.css  -  🟡 Changed
appGrid.vue/.css   -  🟡 Changed

```
---
# 📁 Architecture change - V-1-0-12

**Time**: 24/12/2026 - 03:16 PM
**Status**: 🌕 Complete

## Summary
- Seperated UI into layers

## Notice
- The Seperation is similar to that of Lepus, but not maximized and set to (800, 360)
- Blur and UI will be fixed later
- The next update will include Drift properly working with the nyx-server

## Things that were added/changed
```
src/       -  🔴 Deleted
frontend/  -  🟢 Added

```
