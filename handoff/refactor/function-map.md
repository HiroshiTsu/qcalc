# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,701、ページの関数の一番上の関数 1,599、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22878 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30686 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29715 | 671 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24264 | 520 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5213 | 253 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 22622 | 251 | 3D plot | 0310-3d-plot-3.js |
| simpleTool | 27573 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 25692 | 212 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| openSettings | 34195 | 205 | settings | 0520-settings.js |
| openPlot | 13510 | 204 | sliders (1.15.0) | 0190-sliders.js |
| curveSolidShape | 16428 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 24909 | 196 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 21708 | 195 | 3D plot | 0310-3d-plot-3.js |
| openPhysicsTool | 32444 | 193 | tools | 0480-tools-1.js |
| openWhole | 8948 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 19022 | 183 | 3D plot | 0290-3d-plot-1.js |
| openConverter | 31424 | 179 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| surfacePaint | 20701 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19788 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16651 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21500 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 29315 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| applyHistEdit | 11277 | 153 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| openDefs | 26001 | 146 | user definitions | 0380-user-definitions.js |
| PHYS | 32198 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 17216 | 143 | volume (3D graph) | 0260-volume.js |
| buildRevolution | 16173 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 15927 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14212 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 21174 | 133 | 3D plot | 0300-3d-plot-2.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11439 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1688 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2679 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27807 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1562 | 12 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10700 | 35 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1695 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2185 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2420 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26174 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8082 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2644 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26302 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29588 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1692 | 46 | 2 | keepLine, releaseKept |
| histSel | 1670 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1697 | 7 | 2 | liveCell, liveCellOff |
| page | 1979 | 7 | 2 | setPage, settingsChanged |
| sugData | 12353 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 36329 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1670 | 4 | 2 | closeNews, showNews |
| memory | 1672 | 4 | 2 | memAdd, memOp |
| fromBand | 1698 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 536 | 3 | 2 | ansAgain, ansBack |
| committing | 5190 | 3 | 2 | commit, commitWork |
| stopping | 5190 | 3 | 2 | commit, commitWork |
| skinTip | 36394 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1670 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1697 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1768 | 2 | 2 | autoFold, foldKeys |
| refitT | 751 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 832 | 1 | 2 | openSettings, saveSettings |
| livePending | 1696 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5190 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11812 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12353 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 35016 | 1 | 2 | clearHistImport, importHistory |
| S | 800 | 80 | 1 | openSettings |
| NF | 871 | 45 | 1 | applyNumFmt |
| commaMode | 871 | 35 | 1 | applyNumFmt |
| engineReady | 3239 | 11 | 1 | startEngine |
| ansNos | 1579 | 8 | 1 | setAnsNos |
| PRO | 1129 | 6 | 1 | proChanged |
| keysFolded | 2229 | 6 | 1 | foldKeys |
| dualKeys | 2185 | 5 | 1 | applyDualKeys |
| histTouching | 1711 | 4 | 1 | histTouchEnd |
| rpnKeys | 2138 | 4 | 1 | buildKeypad |
| digitsSeen | 27017 | 4 | 1 | digitsMark |
| histReveal | 1701 | 3 | 1 | revealHistLine |
| pinch | 1828 | 3 | 1 | bindPinch |
| engineName | 34529 | 3 | 1 | startEngine |
| toastTimer | 345 | 2 | 1 | toast |
| ansFromPage | 546 | 2 | 1 | setAnsFromPage |
| liveRes | 1696 | 2 | 1 | showPreview |
| progEl | 2357 | 2 | 1 | progBand |
| previewTimer | 3239 | 2 | 1 | exprChanged |
| busyTimer | 5190 | 2 | 1 | commitWork |
| flashTimer | 5487 | 2 | 1 | flashRecorded |
| heldTimer | 360 | 1 | 1 | heldNote |
| fitScales | 751 | 1 | 1 | applyTextSize |

## 部分ごとの関数


### helpers

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| tr | 330 | 1 | — | 0020-helpers.js |
| trf | 333 | 1 | — | 0020-helpers.js |
| debounce | 338 | 1 | — | 0020-helpers.js |
| vibrate | 339 | 1 | — | 0020-helpers.js |
| own | 343 | 1 | — | 0020-helpers.js |
| toast | 348 | 10 | toastTimer | 0020-helpers.js |
| heldNote | 361 | 5 | heldTimer | 0020-helpers.js |
| hideToast | 366 | 4 | — | 0020-helpers.js |
| copyText | 372 | 4 | — | 0020-helpers.js |
| openUrl | 376 | 4 | — | 0020-helpers.js |
| manualLang | 390 | 1 | — | 0020-helpers.js |
| manualUrl | 391 | 1 | — | 0020-helpers.js |
| manualPdf | 392 | 1 | — | 0020-helpers.js |
| loadManual | 393 | 11 | — | 0020-helpers.js |
| openManualWeb | 405 | 4 | — | 0020-helpers.js |
| openManual | 410 | 13 | — | 0020-helpers.js |
| renderManual | 423 | 32 | — | 0020-helpers.js |
| manualGo | 455 | 6 | — | 0020-helpers.js |

### bridge

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| setAnsFromPage | 552 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 729 | 1 | — | 0040-settings.js |
| clampText | 730 | 1 | — | 0040-settings.js |
| textFactor | 731 | 1 | — | 0040-settings.js |
| textScale | 732 | 1 | — | 0040-settings.js |
| histScale | 733 | 1 | — | 0040-settings.js |
| wrapMode | 741 | 1 | — | 0040-settings.js |
| wrapChars | 742 | 1 | — | 0040-settings.js |
| applyWrap | 743 | 5 | — | 0040-settings.js |
| applyTextSize | 752 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 768 | 5 | refitT | 0040-settings.js |
| setTextFactor | 775 | 8 | — | 0040-settings.js |
| saveSettings | 833 | 7 | lastSaved | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 853 | 4 | — | 0050-number-format.js |
| localeFormat | 860 | 11 | — | 0050-number-format.js |
| groupLike | 878 | 14 | — | 0050-number-format.js |
| applyNumFmt | 893 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 923 | 13 | — | 0050-number-format.js |
| isDigit | 936 | 1 | — | 0050-number-format.js |
| ungroupDots | 942 | 4 | — | 0050-number-format.js |
| toInternal | 946 | 10 | — | 0050-number-format.js |
| basedPoint | 957 | 1 | — | 0050-number-format.js |
| toDisplay | 959 | 8 | — | 0050-number-format.js |
| mathSource | 983 | 13 | — | 0050-number-format.js |
| commaMath | 997 | 17 | — | 0050-number-format.js |
| decSign | 1015 | 1 | — | 0050-number-format.js |
| digitSpaces | 1027 | 22 | — | 0050-number-format.js |
| groupedRun | 1052 | 11 | — | 0050-number-format.js |
| inverseProblem | 1066 | 7 | — | 0050-number-format.js |
| treeProblem | 1075 | 9 | — | 0050-number-format.js |
| formatProblem | 1084 | 33 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1130 | 8 | — | 0060-pro.js |
| proOffered | 1138 | 1 | — | 0060-pro.js |
| hasPro | 1139 | 1 | — | 0060-pro.js |
| proGate | 1210 | 6 | — | 0060-pro.js |
| maxPrecision | 1216 | 1 | — | 0060-pro.js |
| try3dLeft | 1226 | 4 | — | 0060-pro.js |
| can3d | 1230 | 1 | — | 0060-pro.js |
| may3d | 1232 | 1 | — | 0060-pro.js |
| open3dOk | 1234 | 6 | — | 0060-pro.js |
| startTry3d | 1240 | 6 | — | 0060-pro.js |
| endTry3d | 1247 | 7 | — | 0060-pro.js |
| showTry3d | 1254 | 1 | — | 0060-pro.js |
| trycadLeft | 1259 | 1 | — | 0060-pro.js |
| trycadMark | 1263 | 1 | — | 0060-pro.js |
| trycadWasOn | 1264 | 1 | — | 0060-pro.js |
| cadOk | 1265 | 12 | — | 0060-pro.js |
| endTrycad | 1277 | 6 | — | 0060-pro.js |
| left3d | 1285 | 6 | — | 0060-pro.js |
| reviewApi | 1315 | 4 | — | 0060-pro.js |
| reviewRec | 1319 | 1 | — | 0060-pro.js |
| installTime | 1327 | 6 | — | 0060-pro.js |
| reviewWhy | 1334 | 22 | — | 0060-pro.js |
| reviewMoment | 1357 | 6 | — | 0060-pro.js |
| askReview | 1363 | 6 | — | 0060-pro.js |
| reviewNote | 1369 | 1 | — | 0060-pro.js |
| noteUse | 1375 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1380 | 9 | — | 0060-pro.js |
| reviewDone | 1390 | 7 | — | 0060-pro.js |
| decimalsOnly | 1404 | 1 | — | 0060-pro.js |
| optsFor | 1405 | 4 | — | 0060-pro.js |
| addNotes | 1412 | 4 | — | 0060-pro.js |
| exactBeside | 1419 | 4 | — | 0060-pro.js |
| plainerForms | 1423 | 16 | — | 0060-pro.js |
| engineOpts | 1439 | 7 | — | 0060-pro.js |
| timeLimit | 1469 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1487 | 14 | — | 0070-history.js |
| histLineCheck | 1527 | 16 | — | 0070-history.js |
| validAnsNo | 1543 | 1 | — | 0070-history.js |
| histNoOf | 1561 | 1 | — | 0070-history.js |
| numberLines | 1564 | 6 | histNo | 0070-history.js |
| ansSkip | 1578 | 1 | — | 0070-history.js |
| setAnsNos | 1587 | 4 | ansNos | 0070-history.js |
| ansOf | 1593 | 13 | — | 0070-history.js |
| ansFollowHistory | 1608 | 12 | — | 0070-history.js |
| ansNowIndex | 1621 | 6 | — | 0070-history.js |
| toAsk | 1642 | 1 | — | 0070-history.js |
| askUses | 1643 | 16 | — | 0070-history.js |
| saveHistoryNow | 1660 | 1 | — | 0070-history.js |
| trimHistory | 1663 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1722 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1728 | 1 | — | 0080-elements-1.js |
| histUser | 1729 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1730 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1756 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1771 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1782 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1804 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1810 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1829 | 1 | — | 0080-elements-1.js |
| pinchApply | 1832 | 9 | — | 0080-elements-1.js |
| freezeLong | 1845 | 9 | — | 0080-elements-1.js |
| thawLong | 1854 | 1 | — | 0080-elements-1.js |
| bindPinch | 1855 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 1965 | 1 | — | 0080-elements-1.js |
| makeKey | 2004 | 44 | — | 0080-elements-1.js |
| bindPress | 2051 | 26 | — | 0080-elements-1.js |
| openVarPop | 2080 | 14 | — | 0080-elements-1.js |
| closeVarPop | 2094 | 1 | — | 0080-elements-1.js |
| symPage | 2098 | 23 | — | 0080-elements-1.js |
| symFields | 2122 | 13 | — | 0080-elements-1.js |
| buildKeypad | 2139 | 41 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2187 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2210 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2211 | 12 | — | 0080-elements-1.js |
| foldKeys | 2230 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2246 | 35 | — | 0080-elements-1.js |
| setPage | 2281 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2294 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2307 | 9 | — | 0080-elements-1.js |
| progOn | 2327 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2328 | 4 | — | 0080-elements-1.js |
| progType | 2333 | 7 | — | 0080-elements-1.js |
| progInt | 2341 | 5 | — | 0080-elements-1.js |
| progParts | 2346 | 11 | — | 0080-elements-1.js |
| progBand | 2358 | 10 | progEl | 0080-elements-1.js |
| progSave | 2368 | 1 | — | 0080-elements-1.js |
| rpnClean | 2384 | 9 | — | 0080-elements-1.js |
| rpnItem | 2394 | 8 | — | 0080-elements-1.js |
| rpnLine | 2403 | 1 | — | 0080-elements-1.js |
| rpnFill | 2405 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2412 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2419 | 1 | — | 0080-elements-1.js |
| rpnSave | 2421 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2422 | 1 | — | 0080-elements-1.js |
| rpnKey | 2426 | 7 | — | 0080-elements-1.js |
| rpnArg | 2436 | 14 | — | 0080-elements-1.js |
| rpnWork | 2453 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2463 | 1 | — | 0080-elements-1.js |
| rpnTake | 2464 | 15 | — | 0080-elements-1.js |
| rpnOp | 2479 | 25 | rpnBusy | 0080-elements-1.js |
| rpnEnter | 2504 | 11 | rpnBusy | 0080-elements-1.js |
| rpnSwap | 2515 | 11 | rpnBusy | 0080-elements-1.js |
| rpnDrop | 2526 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2532 | 7 | — | 0080-elements-1.js |
| rpnShown | 2543 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2556 | 29 | rpnEl | 0080-elements-1.js |
| openProgKeys | 2587 | 6 | — | 0080-elements-1.js |
| progRefresh | 2594 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2599 | 37 | — | 0080-elements-1.js |
| offerUndo | 2645 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2650 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2668 | 8 | — | 0080-elements-1.js |
| tgt | 2680 | 1 | — | 0080-elements-1.js |
| targetChanged | 2681 | 1 | — | 0080-elements-1.js |
| boxSelected | 2683 | 1 | — | 0080-elements-1.js |
| insert | 2684 | 32 | — | 0080-elements-1.js |
| naturalKey | 2721 | 17 | — | 0080-elements-1.js |
| naturalMove | 2740 | 11 | — | 0080-elements-1.js |
| mlOn | 2758 | 1 | — | 0080-elements-1.js |
| mlSetup | 2769 | 29 | — | 0080-elements-1.js |
| mlTakeFocus | 2798 | 1 | — | 0080-elements-1.js |
| mlFromField | 2801 | 12 | — | 0080-elements-1.js |
| mlChanged | 2814 | 12 | — | 0080-elements-1.js |
| mlWords | 2827 | 5 | — | 0080-elements-1.js |
| mlTeX | 2837 | 15 | — | 0080-elements-1.js |
| mlInsert | 2853 | 11 | — | 0080-elements-1.js |
| mlAction | 2865 | 9 | — | 0080-elements-1.js |
| action | 2874 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 2964 | 12 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3082 | 14 | — | 0080-elements-1.js |
| autosize | 3096 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3118 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3125 | 15 | — | 0080-elements-1.js |
| revealX | 3140 | 15 | — | 0080-elements-1.js |
| focusExpr | 3155 | 10 | — | 0080-elements-1.js |
| fitKeyTabs | 3173 | 20 | — | 0085-key-tabs-fit.js |
| normalizeJa | 3206 | 7 | — | 0090-elements-2.js |
| normalizeExpr | 3222 | 7 | — | 0090-elements-2.js |
| normalizeField | 3229 | 7 | — | 0090-elements-2.js |
| noteField | 3246 | 9 | — | 0090-elements-2.js |
| stepField | 3255 | 13 | — | 0090-elements-2.js |
| syncTyping | 3270 | 1 | — | 0090-elements-2.js |
| exprChanged | 3271 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3292 | 1 | — | 0090-elements-2.js |
| updateMathView | 3296 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 3326 | 8 | — | 0090-elements-2.js |
| mathMarks | 3337 | 9 | — | 0090-elements-2.js |
| naturalSource | 3349 | 8 | — | 0090-elements-2.js |
| revealAt | 3357 | 10 | — | 0090-elements-2.js |
| revealIn | 3368 | 5 | — | 0090-elements-2.js |
| inputNotes | 3408 | 82 | — | 0090-elements-2.js |
| withNotes | 3491 | 10 | — | 0090-elements-2.js |
| previewFor | 3503 | 26 | — | 0090-elements-2.js |
| previewAnswer | 3530 | 9 | — | 0090-elements-2.js |
| previewRefs | 3542 | 9 | — | 0090-elements-2.js |
| runPreview | 3551 | 30 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3587 | 16 | — | 0090-elements-2.js |
| shownText | 3604 | 6 | — | 0090-elements-2.js |
| displayResult | 3610 | 6 | — | 0090-elements-2.js |
| copyResultText | 3618 | 5 | — | 0090-elements-2.js |
| latexOf | 3626 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3660 | 20 | — | 0090-elements-2.js |
| ungroupText | 3682 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3688 | 4 | — | 0090-elements-2.js |
| resultText | 3692 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3703 | 40 | — | 0090-elements-2.js |
| supText | 3756 | 1 | — | 0090-elements-2.js |
| topApprox | 3758 | 13 | — | 0090-elements-2.js |
| resultLines | 3772 | 7 | — | 0090-elements-2.js |
| hasUnits | 3780 | 1 | — | 0090-elements-2.js |
| noEndZeros | 3786 | 7 | — | 0090-elements-2.js |
| numberNodes | 3796 | 41 | — | 0090-elements-2.js |
| plainInto | 3838 | 14 | — | 0090-elements-2.js |
| groupText | 3858 | 14 | — | 0090-elements-2.js |
| mathWords | 3876 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 3940 | 8 | — | 0090-elements-2.js |
| mjRedraw | 3971 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4008 | 7 | — | 0090-elements-2.js |
| showResult | 4015 | 20 | — | 0090-elements-2.js |
| showReply | 4035 | 1 | — | 0090-elements-2.js |
| fitLines | 4038 | 27 | — | 0090-elements-2.js |
| isMathWord | 4068 | 1 | — | 0090-elements-2.js |
| mathResult | 4071 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4212 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4213 | 6 | — | 0090-elements-2.js |
| endsOpen | 4220 | 1 | — | 0090-elements-2.js |
| localMessage | 4221 | 13 | — | 0090-elements-2.js |
| sayable | 4242 | 1 | — | 0090-elements-2.js |
| POLE | 4243 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4244 | 1 | — | 0090-elements-2.js |
| typedCall | 4246 | 11 | — | 0090-elements-2.js |
| TOO_LARGE | 4257 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4269 | 1 | — | 0100-giac-1.js |
| casKind | 4270 | 15 | — | 0100-giac-1.js |
| casRuleForm | 4289 | 11 | — | 0100-giac-1.js |
| casUnsolved | 4301 | 7 | — | 0100-giac-1.js |
| casApproxOnly | 4311 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4321 | 10 | — | 0100-giac-1.js |
| casHint | 4332 | 13 | — | 0100-giac-1.js |
| casLoad | 4348 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4352 | 9 | — | 0100-giac-1.js |
| casFailText | 4363 | 1 | — | 0100-giac-1.js |
| casPlain | 4370 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4371 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4376 | 6 | — | 0100-giac-1.js |
| casSame | 4384 | 5 | — | 0100-giac-1.js |
| casNum | 4405 | 6 | — | 0100-giac-1.js |
| casClose | 4413 | 5 | — | 0100-giac-1.js |
| ckVerdict | 4418 | 1 | — | 0100-giac-1.js |
| listOf | 4419 | 1 | — | 0100-giac-1.js |
| casCheck | 4420 | 107 | — | 0100-giac-1.js |
| casBoolNum | 4528 | 5 | — | 0100-giac-1.js |
| casDefinite | 4538 | 46 | — | 0100-giac-1.js |
| casPoleFail | 4590 | 28 | — | 0100-giac-1.js |
| casSidesFail | 4622 | 23 | — | 0100-giac-1.js |
| topSplit | 4646 | 9 | — | 0100-giac-1.js |
| casAngled | 4661 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4667 | 12 | — | 0100-giac-1.js |
| casTry | 4679 | 130 | casUsed | 0100-giac-1.js |
| withGiac | 4814 | 19 | — | 0100-giac-1.js |
| undoneMessage | 4835 | 58 | — | 0100-giac-1.js |
| topArgs | 4894 | 10 | — | 0100-giac-1.js |
| orderNote | 4908 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 4911 | 1 | — | 0100-giac-1.js |
| engineForm | 4912 | 1 | — | 0100-giac-1.js |
| engineFormOld | 4913 | 1 | — | 0100-giac-1.js |
| engineFormOutside | 4914 | 44 | — | 0100-giac-1.js |
| exactAgain | 4969 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4980 | 31 | — | 0100-giac-1.js |
| QUANTITY | 5017 | 15 | — | 0100-giac-1.js |
| quantityName | 5032 | 1 | — | 0100-giac-1.js |
| dimText | 5034 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5046 | 4 | — | 0100-giac-1.js |
| showUnitLine | 5051 | 25 | — | 0100-giac-1.js |
| showPreview | 5084 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5096 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5097 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5098 | 36 | — | 0100-giac-1.js |
| inchHint | 5137 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 5148 | 1 | — | 0100-giac-1.js |
| symbolNote | 5151 | 20 | — | 0100-giac-1.js |
| inchNote | 5171 | 11 | — | 0100-giac-1.js |
| cutMessage | 5183 | 6 | — | 0100-giac-1.js |
| commit | 5201 | 12 | committing, stopping | 0100-giac-1.js |
| commitWork | 5213 | 253 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5481 | 1 | — | 0100-giac-1.js |
| keptStale | 5482 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5484 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5488 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5495 | 40 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5539 | 19 | — | 0100-giac-1.js |
| releaseKept | 5560 | 31 | kept | 0100-giac-1.js |
| keptCut | 5597 | 47 | — | 0100-giac-1.js |
| keptStillNewest | 5645 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5669 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5679 | 16 | — | 0100-giac-1.js |
| definitionMade | 5695 | 30 | — | 0100-giac-1.js |
| setInput | 5725 | 8 | — | 0100-giac-1.js |
| hasAns | 5739 | 1 | — | 0110-giac-2.js |
| ansResolved | 5740 | 13 | — | 0110-giac-2.js |
| ansAgain | 5758 | 22 | ansLater | 0110-giac-2.js |
| nativeFailed | 5782 | 7 | — | 0110-giac-2.js |
| announce | 5814 | 7 | — | 0110-giac-2.js |
| formBoxes | 5847 | 1 | — | 0110-giac-2.js |
| cfRow | 5849 | 1 | — | 0110-giac-2.js |
| cfCol | 5850 | 1 | — | 0110-giac-2.js |
| cfOp | 5851 | 1 | — | 0110-giac-2.js |
| cfBig | 5852 | 1 | — | 0110-giac-2.js |
| cfT | 5853 | 1 | — | 0110-giac-2.js |
| cfLbl | 5854 | 1 | — | 0110-giac-2.js |
| textWidth | 5954 | 1 | — | 0110-giac-2.js |
| cfTeX | 5956 | 1 | — | 0110-giac-2.js |
| renderTeX | 5957 | 4 | — | 0110-giac-2.js |
| scanBox | 5965 | 11 | — | 0110-giac-2.js |
| boxText | 5977 | 5 | — | 0110-giac-2.js |
| isName | 5982 | 1 | — | 0110-giac-2.js |
| asUnknown | 5985 | 5 | — | 0110-giac-2.js |
| formUnknown | 5993 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5995 | 9 | — | 0110-giac-2.js |
| formVar | 6005 | 5 | — | 0110-giac-2.js |
| formValue | 6010 | 10 | — | 0110-giac-2.js |
| eqNames | 6021 | 4 | — | 0110-giac-2.js |
| countEq | 6025 | 1 | — | 0110-giac-2.js |
| formProblems | 6027 | 36 | — | 0110-giac-2.js |
| formMissing | 6064 | 9 | — | 0110-giac-2.js |
| openForm | 6074 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6197 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6259 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6283 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6333 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6337 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6372 | 7 | — | 0110-giac-2.js |
| showCellPos | 6379 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6384 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6412 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6422 | 1 | — | 0110-giac-2.js |
| buildEquations | 6423 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6457 | 2 | — | 0110-giac-2.js |
| removeEquation | 6459 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6470 | 6 | — | 0110-giac-2.js |
| eqSide | 6477 | 5 | — | 0110-giac-2.js |
| solveExpr | 6482 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6496 | 4 | — | 0110-giac-2.js |
| closeForm | 6500 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6512 | 4 | — | 0110-giac-2.js |
| focusBox | 6519 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6528 | 11 | — | 0110-giac-2.js |
| formEnter | 6542 | 17 | — | 0110-giac-2.js |
| formChanged | 6559 | 67 | — | 0110-giac-2.js |
| revealResult | 6630 | 14 | — | 0110-giac-2.js |
| formInsert | 6645 | 17 | — | 0110-giac-2.js |
| formCalculate | 6662 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6695 | 8 | — | 0110-giac-2.js |
| formRestore | 6703 | 8 | — | 0110-giac-2.js |
| formRemember | 6712 | 19 | — | 0110-giac-2.js |
| keepDraft | 6734 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6739 | 5 | — | 0110-giac-2.js |
| formStep | 6745 | 14 | — | 0110-giac-2.js |
| formClear | 6759 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6770 | 23 | — | 0110-giac-2.js |
| matrixCells | 6794 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6804 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6817 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6834 | 11 | — | 0110-giac-2.js |
| pasteValue | 6847 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6855 | 10 | — | 0110-giac-2.js |
| pastedValues | 6866 | 12 | — | 0110-giac-2.js |
| pasteText | 6880 | 6 | — | 0110-giac-2.js |
| pasteChoice | 6886 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6953 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6962 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 6991 | 27 | — | 0110-giac-2.js |
| parseBlock | 7018 | 17 | — | 0110-giac-2.js |
| formPaste | 7035 | 42 | — | 0110-giac-2.js |
| splitTop | 7079 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7090 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7133 | 8 | — | 0110-giac-2.js |
| hasX | 7147 | 1 | — | 0110-giac-2.js |
| r6 | 7148 | 1 | — | 0110-giac-2.js |
| eqVars | 7149 | 4 | — | 0110-giac-2.js |
| formGraphable | 7153 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7173 | 11 | — | 0110-giac-2.js |
| around | 7184 | 1 | — | 0110-giac-2.js |
| pairText | 7185 | 1 | — | 0110-giac-2.js |
| formGraph | 7186 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7270 | 11 | — | 0120-giac-3.js |
| plotSystem | 7282 | 15 | — | 0120-giac-3.js |
| matrixRows | 7308 | 15 | — | 0120-giac-3.js |
| graphRoute | 7323 | 32 | — | 0120-giac-3.js |
| graphOf | 7355 | 23 | — | 0120-giac-3.js |
| graphLabel | 7379 | 2 | — | 0120-giac-3.js |
| plottable | 7386 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7395 | 1 | — | 0120-giac-3.js |
| beforeClose | 7397 | 4 | — | 0120-giac-3.js |
| selectBox | 7403 | 17 | — | 0120-giac-3.js |
| firstPart | 7422 | 5 | — | 0120-giac-3.js |
| referenceParts | 7440 | 1 | — | 0120-giac-3.js |
| referenceText | 7441 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7442 | 1 | — | 0120-giac-3.js |
| lineRefs | 7444 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7445 | 20 | — | 0120-giac-3.js |
| expandHistRefs | 7467 | 16 | — | 0120-giac-3.js |
| rowValue | 7513 | 7 | — | 0120-giac-3.js |
| insertText | 7523 | 7 | — | 0120-giac-3.js |
| wrapValue | 7530 | 12 | — | 0120-giac-3.js |
| shownRoundNote | 7544 | 7 | — | 0120-giac-3.js |
| roundHowText | 7552 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7558 | 20 | — | 0120-giac-3.js |
| approxDecimal | 7583 | 4 | — | 0120-giac-3.js |
| halfUlp | 7588 | 6 | — | 0120-giac-3.js |
| keptValue | 7601 | 7 | — | 0120-giac-3.js |
| applyUnc | 7610 | 10 | — | 0120-giac-3.js |
| settlePM | 7624 | 1 | — | 0120-giac-3.js |
| settleUnc | 7629 | 21 | — | 0120-giac-3.js |
| pmRight | 7668 | 1 | — | 0120-giac-3.js |
| NUM_APPROXED | 7669 | 1 | — | 0120-giac-3.js |
| lossKind | 7670 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7685 | 1 | — | 0120-giac-3.js |
| lossFound | 7688 | 17 | — | 0120-giac-3.js |
| settleLoss | 7707 | 31 | — | 0120-giac-3.js |
| lossPreview | 7740 | 6 | — | 0120-giac-3.js |
| decParts | 7748 | 6 | — | 0120-giac-3.js |
| sigDigits | 7755 | 1 | — | 0120-giac-3.js |
| roundSig | 7757 | 12 | — | 0120-giac-3.js |
| decAgree | 7770 | 7 | — | 0120-giac-3.js |
| curPrecision | 7778 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7782 | 1 | — | 0120-giac-3.js |
| ansBack | 7798 | 10 | ansLater | 0120-giac-3.js |
| isSure | 7816 | 1 | — | 0120-giac-3.js |
| bigGet | 7822 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7825 | 1 | — | 0120-giac-3.js |
| bigTried | 7826 | 1 | — | 0120-giac-3.js |
| hpGet | 7827 | 1 | — | 0120-giac-3.js |
| selUnc | 7831 | 5 | — | 0120-giac-3.js |
| lineUsable | 7837 | 1 | — | 0120-giac-3.js |
| bigDecimal | 7839 | 3 | — | 0120-giac-3.js |
| shownDecimal | 7843 | 5 | — | 0120-giac-3.js |
| refApprox | 7849 | 12 | — | 0120-giac-3.js |
| refineRefs | 7865 | 31 | — | 0120-giac-3.js |
| askExact | 7902 | 6 | — | 0120-giac-3.js |
| sameAsShown | 7909 | 10 | — | 0120-giac-3.js |
| knowSure | 7921 | 17 | — | 0120-giac-3.js |
| sureRefs | 7939 | 1 | — | 0120-giac-3.js |
| lineAgain | 7945 | 1 | — | 0120-giac-3.js |
| bigExact | 7946 | 29 | — | 0120-giac-3.js |
| endsWithValue | 7988 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8000 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8006 | 4 | — | 0120-giac-3.js |
| insertResult | 8011 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 8049 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8058 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8060 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8066 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8067 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8075 | 1 | — | 0120-giac-3.js |
| renderHistory | 8083 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8122 | 4 | — | 0120-giac-3.js |
| drawOlder | 8126 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8141 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8145 | 12 | — | 0120-giac-3.js |
| historyItem | 8158 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8221 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8247 | 16 | — | 0120-giac-3.js |
| oneItems | 8269 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8270 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8271 | 11 | — | 0120-giac-3.js |
| oneLines | 8282 | 14 | — | 0120-giac-3.js |
| edgeFade | 8298 | 6 | — | 0120-giac-3.js |
| fadeSel | 8308 | 1 | — | 0120-giac-3.js |
| fadesIn | 8309 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8322 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8331 | 22 | — | 0120-giac-3.js |
| placeNumbers | 8357 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8408 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8409 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8417 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8451 | 92 | — | 0120-giac-3.js |
| functionOfX | 8546 | 8 | — | 0120-giac-3.js |
| outerParens | 8555 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8574 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8633 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8643 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8653 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8666 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8670 | 11 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8682 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8695 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8698 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8718 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8724 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8725 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8732 | 25 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 8761 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 8762 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8766 | 20 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8786 | 106 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8901 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8948 | 189 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9137 | 64 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9202 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9234 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9255 | 7 | — | 0130-next-steps-and-details-1.js |
| stepSplit | 10367 | 12 | — | 0140-next-steps-and-details-2.js |
| stepRaw | 10379 | 22 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10402 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10405 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10409 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10426 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10430 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10431 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10443 | 9 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10454 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10516 | 37 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10555 | 128 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10684 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10726 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10733 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10734 | 8 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10747 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10748 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10749 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10755 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10781 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10789 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10855 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10897 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10906 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10915 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10924 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10934 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10948 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10964 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10969 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10981 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10982 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10984 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 10987 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 10994 | 8 | — | 0150-a-line-of-the.js |
| mayHide | 11006 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11007 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11009 | 6 | — | 0150-a-line-of-the.js |
| refsAt | 11018 | 1 | — | 0150-a-line-of-the.js |
| ansGone | 11033 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11044 | 1 | — | 0150-a-line-of-the.js |
| withAns | 11045 | 13 | — | 0150-a-line-of-the.js |
| editRefs | 11062 | 12 | — | 0150-a-line-of-the.js |
| ownAns | 11078 | 11 | — | 0150-a-line-of-the.js |
| memValue | 11093 | 7 | — | 0150-a-line-of-the.js |
| snapEntry | 11107 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11108 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11110 | 42 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11157 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11175 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11183 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11204 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11205 | 11 | — | 0150-a-line-of-the.js |
| redrawEntries | 11216 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 11229 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11263 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11277 | 153 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11431 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11440 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11458 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11467 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11488 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11494 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11515 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11521 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11531 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11546 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11578 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11583 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11622 | 15 | undoText | 0150-a-line-of-the.js |
| layers | 11651 | 17 | — | 0150-a-line-of-the.js |
| panel | 11670 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 11715 | 66 | — | 0150-a-line-of-the.js |
| fitTitle | 11784 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11792 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11813 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11818 | 14 | — | 0160-examples.js |
| runStarter | 11832 | 6 | nextOpts | 0160-examples.js |
| useExample | 11982 | 5 | — | 0160-examples.js |
| openExamples | 11987 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 12021 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 12056 | 7 | — | 0170-catalogs.js |
| catName | 12100 | 1 | — | 0170-catalogs.js |
| openCatalog | 12219 | 73 | — | 0170-catalogs.js |
| catalogRow | 12292 | 32 | — | 0170-catalogs.js |
| functionTemplate | 12326 | 11 | — | 0170-catalogs.js |
| useItem | 12337 | 5 | — | 0170-catalogs.js |
| unitText | 12379 | 5 | — | 0170-catalogs.js |
| loadSugData | 12384 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12391 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12419 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12435 | 15 | — | 0170-catalogs.js |
| unitsIn | 12452 | 14 | — | 0170-catalogs.js |
| unitNote | 12466 | 1 | — | 0170-catalogs.js |
| conversionChips | 12482 | 13 | — | 0170-catalogs.js |
| nameChips | 12497 | 40 | — | 0170-catalogs.js |
| unitCategory | 12538 | 4 | — | 0170-catalogs.js |
| showSuggest | 12542 | 11 | — | 0170-catalogs.js |
| applySuggest | 12554 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12575 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12617 | 62 | — | 0170-catalogs.js |
| argContext | 12684 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12702 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12738 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12766 | 1 | — | 0180-plot.js |
| topParts | 12768 | 12 | — | 0180-plot.js |
| topEquals | 12781 | 9 | — | 0180-plot.js |
| lineItems | 12793 | 28 | — | 0180-plot.js |
| equal2dKey | 12825 | 1 | — | 0180-plot.js |
| equal2dFor | 12826 | 9 | — | 0180-plot.js |
| plotItems | 12835 | 7 | — | 0180-plot.js |
| itemDefines | 12845 | 1 | — | 0180-plot.js |
| boxKind | 12859 | 1 | — | 0180-plot.js |
| tRange | 12861 | 1 | — | 0180-plot.js |
| sampleCurve | 12863 | 27 | — | 0180-plot.js |
| marchCells | 12892 | 48 | — | 0180-plot.js |
| gridAxis | 12940 | 1 | — | 0180-plot.js |
| computeImplicit | 12942 | 50 | — | 0180-plot.js |
| implicitWindow | 12993 | 8 | — | 0180-plot.js |
| shownExpr | 13004 | 1 | — | 0180-plot.js |
| setItems | 13005 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 13046 | 1 | — | 0190-sliders.js |
| sliderLetters | 13048 | 13 | — | 0190-sliders.js |
| withSliders | 13062 | 4 | — | 0190-sliders.js |
| sliderOf | 13069 | 9 | — | 0190-sliders.js |
| sliderSet | 13078 | 5 | — | 0190-sliders.js |
| sliderValues | 13083 | 5 | — | 0190-sliders.js |
| sliderShown | 13088 | 1 | — | 0190-sliders.js |
| sliderBox | 13091 | 125 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13217 | 22 | — | 0190-sliders.js |
| sliderGif | 13241 | 39 | — | 0190-sliders.js |
| frameWithBand | 13281 | 12 | — | 0190-sliders.js |
| closedCurve | 13295 | 6 | — | 0190-sliders.js |
| selfCrossings | 13307 | 35 | — | 0190-sliders.js |
| crossesItself | 13342 | 38 | — | 0190-sliders.js |
| overlapShare | 13383 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13419 | 1 | — | 0190-sliders.js |
| curveValue | 13420 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13436 | 23 | — | 0190-sliders.js |
| computeCurves | 13459 | 12 | — | 0190-sliders.js |
| curvesBox | 13472 | 8 | — | 0190-sliders.js |
| drawCurves | 13480 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13500 | 10 | — | 0190-sliders.js |
| openPlot | 13510 | 204 | — | 0190-sliders.js |
| openPlotWith | 13722 | 30 | — | 0190-sliders.js |
| askEngine | 13758 | 4 | — | 0190-sliders.js |
| numValue | 13766 | 5 | — | 0190-sliders.js |
| exactText | 13772 | 4 | — | 0190-sliders.js |
| withoutC | 13779 | 8 | — | 0190-sliders.js |
| applyPending | 13788 | 45 | — | 0190-sliders.js |
| compute | 13833 | 98 | — | 0190-sliders.js |
| autoView | 13931 | 50 | — | 0190-sliders.js |
| ctlRoom | 13982 | 4 | — | 0190-sliders.js |
| withoutRoom | 13987 | 5 | — | 0190-sliders.js |
| gifRoom | 13993 | 5 | — | 0190-sliders.js |
| niceStep | 13998 | 6 | — | 0190-sliders.js |
| engineNum | 14005 | 3 | — | 0190-sliders.js |
| fmt | 14009 | 7 | — | 0190-sliders.js |
| gridValues | 14018 | 8 | — | 0190-sliders.js |
| viewOk | 14027 | 4 | — | 0190-sliders.js |
| draw | 14031 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14142 | 27 | — | 0190-sliders.js |
| shortValue | 14171 | 10 | — | 0190-sliders.js |
| zoom | 14181 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14212 | 134 | — | 0190-sliders.js |
| showPoint | 14346 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14372 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14420 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14421 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14426 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14442 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14446 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14447 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14462 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14491 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14501 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14522 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14574 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14578 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14579 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14581 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14585 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14596 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14607 | 6 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14618 | 23 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14643 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14658 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14679 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14686 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14693 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14712 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14730 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14732 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14745 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14772 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14774 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14779 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14792 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14800 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14802 | 6 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14821 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14844 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14850 | 6 | — | 0220-only-where-the-functions.js |
| realEdge | 14858 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14877 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 14908 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14920 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 14933 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 14935 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 14940 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 14946 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14947 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14949 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14950 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14957 | 15 | — | 0220-only-where-the-functions.js |
| curveLength | 14975 | 24 | — | 0220-only-where-the-functions.js |
| computeLength | 15002 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 15070 | 62 | — | 0230-area.js |
| syncAreaBox | 15133 | 8 | — | 0230-area.js |
| setAreaOpen | 15143 | 11 | — | 0230-area.js |
| revToggled | 15156 | 11 | — | 0230-area.js |
| revFailed | 15175 | 6 | — | 0230-area.js |
| revLit | 15181 | 1 | — | 0230-area.js |
| revTo3d | 15182 | 25 | — | 0230-area.js |
| revHint | 15209 | 13 | — | 0230-area.js |
| revReady | 15224 | 7 | — | 0230-area.js |
| buildShapes | 15235 | 27 | — | 0230-area.js |
| buildShapes2d | 15262 | 1 | — | 0230-area.js |
| drawShape2d | 15265 | 10 | — | 0230-area.js |
| areaFunctionsChanged | 15276 | 23 | — | 0230-area.js |
| areaG | 15299 | 1 | — | 0230-area.js |
| areaTyped | 15303 | 1 | — | 0230-area.js |
| areaPairChanged | 15304 | 69 | — | 0230-area.js |
| areaEdgeMoved | 15376 | 16 | — | 0230-area.js |
| findCrossings | 15396 | 34 | — | 0230-area.js |
| crossingsOver | 15433 | 12 | — | 0230-area.js |
| niceNumber | 15447 | 14 | — | 0230-area.js |
| short | 15461 | 1 | — | 0230-area.js |
| numberPart | 15463 | 4 | — | 0230-area.js |
| splitRoots | 15468 | 8 | — | 0230-area.js |
| computeArea | 15479 | 11 | — | 0230-area.js |
| areaKey | 15491 | 4 | — | 0230-area.js |
| showAreaMode | 15495 | 7 | — | 0230-area.js |
| setAreaMode | 15502 | 11 | — | 0230-area.js |
| revealArea | 15514 | 9 | — | 0230-area.js |
| computeAreaOnly | 15524 | 75 | — | 0230-area.js |
| seriesY | 15601 | 11 | — | 0230-area.js |
| drawArea | 15612 | 88 | — | 0230-area.js |
| fmtK | 15701 | 5 | — | 0230-area.js |
| revState | 15707 | 4 | — | 0230-area.js |
| revUndoable | 15711 | 12 | — | 0230-area.js |
| revRestore | 15723 | 7 | — | 0230-area.js |
| revOpen | 15731 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15750 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15751 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15753 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15758 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15770 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15773 | 10 | — | 0240-solids-of-revolution.js |
| revCuts | 15787 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15821 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15828 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15836 | 19 | — | 0240-solids-of-revolution.js |
| revConst | 15856 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15866 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15870 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15925 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15927 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 16065 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 16092 | 78 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16173 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 16317 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16349 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16362 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16378 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16379 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16381 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16393 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16406 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16413 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16417 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16428 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16634 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16651 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16817 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16835 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16838 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16862 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16882 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16889 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16914 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16927 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16993 | 112 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 17107 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17142 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17155 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17185 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17207 | 1 | — | 0260-volume.js |
| shapeTo3d | 17209 | 7 | — | 0260-volume.js |
| buildVolume3d | 17216 | 143 | — | 0260-volume.js |
| volumeAuto | 17361 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17373 | 6 | — | 0260-volume.js |
| drawSphere | 17381 | 25 | — | 0260-volume.js |
| clearVolume | 17407 | 8 | — | 0260-volume.js |
| setVolumeShade | 17417 | 15 | — | 0260-volume.js |
| solidNow | 17440 | 7 | — | 0260-volume.js |
| showSolidValues | 17447 | 17 | — | 0260-volume.js |
| solidRefresh | 17465 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17470 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17477 | 30 | — | 0260-volume.js |
| volumeSetup | 17508 | 10 | — | 0260-volume.js |
| realRegion | 17528 | 10 | — | 0260-volume.js |
| findRealRegion | 17538 | 58 | — | 0260-volume.js |
| signChanges | 17597 | 9 | — | 0260-volume.js |
| polar | 17606 | 1 | — | 0260-volume.js |
| regionExpr | 17609 | 6 | — | 0260-volume.js |
| regionNumeric | 17617 | 10 | — | 0260-volume.js |
| regionDigits | 17628 | 1 | — | 0260-volume.js |
| regionExact | 17634 | 1 | — | 0260-volume.js |
| regionIntegral | 17637 | 9 | — | 0260-volume.js |
| aboutValue | 17647 | 1 | — | 0260-volume.js |
| computeVolume | 17650 | 32 | — | 0260-volume.js |
| encOffer | 17685 | 9 | — | 0260-volume.js |
| computeSurface | 17696 | 64 | — | 0260-volume.js |
| encD | 17783 | 1 | — | 0260-volume.js |
| encGrid | 17785 | 5 | — | 0260-volume.js |
| encParts | 17791 | 22 | — | 0260-volume.js |
| encEdge | 17815 | 14 | — | 0260-volume.js |
| nearSimples | 17830 | 12 | — | 0260-volume.js |
| nearSimple | 17842 | 1 | — | 0260-volume.js |
| shiftSq | 17844 | 1 | — | 0260-volume.js |
| encValues | 17846 | 1 | — | 0260-volume.js |
| encRound | 17848 | 39 | — | 0260-volume.js |
| encRect | 17889 | 33 | — | 0260-volume.js |
| encSum | 17924 | 28 | — | 0260-volume.js |
| encNumeric | 17954 | 6 | — | 0260-volume.js |
| encText | 17961 | 12 | — | 0260-volume.js |
| encExpr | 17975 | 13 | — | 0260-volume.js |
| encIntegral | 17990 | 20 | — | 0260-volume.js |
| encRegion | 18013 | 34 | — | 0260-volume.js |
| computeEnclosed | 18048 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18138 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18139 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18152 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18164 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18185 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18187 | 97 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18286 | 69 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18358 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18375 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18375 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18377 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18384 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18399 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18407 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18413 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18447 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18457 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18469 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18553 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18559 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18568 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18641 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18643 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18652 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18677 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18708 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18774 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18794 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18807 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18818 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18819 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18825 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18875 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18876 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18882 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18906 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18915 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18946 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18953 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18956 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18963 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18981 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18985 | 14 | — | 0290-3d-plot-1.js |
| keptLines | 19009 | 6 | — | 0290-3d-plot-1.js |
| viridis | 19016 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 19021 | 1 | — | 0290-3d-plot-1.js |
| build3d | 19022 | 183 | — | 0290-3d-plot-1.js |
| zRange3d | 19206 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19219 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19269 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19277 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19293 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19327 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19345 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19346 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19353 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19359 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19371 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19376 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19391 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19410 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19431 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19481 | 10 | — | 0290-3d-plot-1.js |
| labText | 19492 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19495 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19496 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19507 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19522 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19527 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19546 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19561 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19590 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19592 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19594 | 1 | — | 0290-3d-plot-1.js |
| digits | 19596 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19606 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19610 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19617 | 29 | — | 0290-3d-plot-1.js |
| digText | 19647 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19656 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19658 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19660 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19664 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19676 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19756 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19765 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19781 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19788 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 19961 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19988 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 20017 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 20038 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 20050 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 20063 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 20076 | 56 | — | 0290-3d-plot-1.js |
| batchOf | 20136 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20139 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20168 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20246 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20277 | 35 | — | 0290-3d-plot-1.js |
| refineMirrored | 20319 | 38 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20365 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20372 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20378 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20387 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20392 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20398 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20399 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20400 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20404 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20405 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20406 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20414 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20466 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20490 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20547 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20577 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20608 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20632 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20639 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20694 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20701 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20912 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20931 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20974 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20977 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20978 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20980 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20984 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20990 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 21105 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21154 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21174 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21309 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21322 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21379 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21500 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21665 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21708 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21908 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21929 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21931 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21942 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21961 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21992 | 1 | — | 0310-3d-plot-3.js |
| pp | 21994 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21997 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 22004 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 22014 | 5 | — | 0310-3d-plot-3.js |
| earClip | 22021 | 32 | — | 0310-3d-plot-3.js |
| revolve | 22059 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 22099 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 22107 | 5 | — | 0310-3d-plot-3.js |
| extrude | 22114 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22144 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22146 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22153 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22170 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22184 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22259 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22374 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22444 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22473 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22526 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22551 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22610 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22622 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22874 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22878 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23661 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23674 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23695 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23726 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23946 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23947 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23949 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23958 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23959 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23961 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23964 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23965 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23971 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23982 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23983 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23996 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 24029 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 24043 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 24063 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 24086 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 24110 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 24131 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24146 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24166 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24192 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24202 | 22 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24225 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24238 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24264 | 520 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24794 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24800 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24802 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24821 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24879 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24883 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24889 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24897 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24909 | 196 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 25112 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 25115 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 25118 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 25119 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 25120 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25146 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25153 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25165 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25174 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25194 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25217 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25223 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25227 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25246 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25284 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25328 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25362 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25364 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25365 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25371 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25373 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25385 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25398 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25410 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25421 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25440 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25453 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25475 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25482 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25494 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25499 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25544 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25572 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25587 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25624 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25692 | 212 | — | 0370-volume-from-measured-values.js |
| showSphere | 25905 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25930 | 14 | — | 0380-user-definitions.js |
| noteNames | 25945 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25961 | 26 | — | 0380-user-definitions.js |
| renameDef | 25991 | 9 | — | 0380-user-definitions.js |
| deletedNotSaved | 26000 | 1 | — | 0380-user-definitions.js |
| openDefs | 26001 | 146 | — | 0380-user-definitions.js |
| updateVarsBtn | 26148 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26156 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26175 | 9 | — | 0390-exchange-rates.js |
| openRates | 26184 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26218 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26228 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26229 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26238 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26249 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26259 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26303 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26324 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26336 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26349 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26362 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26363 | 28 | — | 0400-history-search-selection.js |
| selKey | 26396 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26397 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26421 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26446 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26454 | 24 | — | 0400-history-search-selection.js |
| valueNumber | 26482 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26490 | 12 | — | 0400-history-search-selection.js |
| selMore | 26502 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26575 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26580 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26592 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26593 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26609 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26618 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26643 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26668 | 12 | — | 0410-memory-keys.js |
| showMemory | 26680 | 6 | — | 0410-memory-keys.js |
| memOp | 26692 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26709 | 3 | — | 0410-memory-keys.js |
| memAdd | 26712 | 14 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26762 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26779 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26789 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26795 | 5 | — | 0420-what-is-new.js |
| closeNews | 26802 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26803 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26848 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26871 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26872 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26875 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26886 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26888 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26917 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26927 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26932 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26941 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26991 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26993 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 27009 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 27018 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 27027 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 27045 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 27067 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 27085 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 27094 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 27111 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 27114 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 27120 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 27129 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27139 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27150 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27174 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27195 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27196 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27210 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27216 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27222 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27237 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27341 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27348 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27376 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27382 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27391 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27398 | 4 | — | 0440-everyday-calculations.js |
| decOf | 27407 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27412 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27417 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27418 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27419 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27428 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27433 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27444 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27451 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27475 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27478 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27495 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27526 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27533 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27536 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27539 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27543 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27554 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27573 | 217 | — | 0440-everyday-calculations.js |
| showTable | 27792 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27810 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27812 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27820 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27823 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27832 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27839 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27846 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27874 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27875 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27879 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27891 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27905 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27967 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 28000 | 81 | — | 0440-everyday-calculations.js |
| splitExact | 28089 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 28102 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 28135 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 28198 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28200 | 30 | — | 0440-everyday-calculations.js |
| investLine | 28236 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28243 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28245 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28246 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28248 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28248 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 28249 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28251 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28253 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 28254 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28257 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28261 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28261 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28263 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28264 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28265 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28267 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28269 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 28282 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 28288 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28291 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28292 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28296 | 59 | — | 0445-everyday-calculations-2.js |
| buyLine | 28357 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28367 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28377 | 97 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28480 | 73 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28555 | 48 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28605 | 72 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28678 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 28718 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28723 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28729 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28787 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28794 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28796 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28816 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28817 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28818 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28820 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28823 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28824 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28870 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28885 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28889 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28895 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28901 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28947 | 1 | — | 0450-conversion.js |
| fuelFrom | 28948 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28951 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28970 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28972 | 5 | — | 0460-statistics-1.js |
| statNum | 28978 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28993 | 5 | — | 0460-statistics-1.js |
| statVal | 29002 | 4 | — | 0460-statistics-1.js |
| statPlain | 29014 | 3 | — | 0460-statistics-1.js |
| statTextTo | 29025 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 29037 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 29049 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 29062 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 29069 | 4 | — | 0460-statistics-1.js |
| statMedian | 29079 | 1 | — | 0460-statistics-1.js |
| statSum | 29083 | 5 | — | 0460-statistics-1.js |
| statOne | 29089 | 17 | — | 0460-statistics-1.js |
| allSame | 29109 | 1 | — | 0460-statistics-1.js |
| statLine | 29112 | 17 | — | 0460-statistics-1.js |
| statR2 | 29131 | 10 | — | 0460-statistics-1.js |
| statModels | 29142 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29261 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29271 | 14 | — | 0460-statistics-1.js |
| slipKey | 29313 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29315 | 155 | — | 0460-statistics-1.js |
| importDecode | 29485 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29502 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29523 | 7 | — | 0460-statistics-1.js |
| importParse | 29531 | 33 | — | 0460-statistics-1.js |
| importFailText | 29564 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29575 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29590 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29665 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29689 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29695 | 2 | — | 0460-statistics-1.js |
| noteWord | 29699 | 1 | — | 0460-statistics-1.js |
| noteUses | 29701 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29715 | 671 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30391 | 9 | — | 0460-statistics-1.js |
| DISTS | 30401 | 7 | — | 0460-statistics-1.js |
| distCheck | 30410 | 7 | — | 0460-statistics-1.js |
| distPdf | 30418 | 14 | — | 0460-statistics-1.js |
| distMoments | 30453 | 7 | — | 0470-statistics-2.js |
| distRange | 30460 | 8 | — | 0470-statistics-2.js |
| distExpr | 30474 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30491 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30534 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30562 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30578 | 8 | — | 0470-statistics-2.js |
| tickNum | 30586 | 1 | — | 0470-statistics-2.js |
| binStep | 30590 | 10 | — | 0470-statistics-2.js |
| statPoly | 30601 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30622 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30624 | 1 | — | 0470-statistics-2.js |
| statsNow | 30630 | 1 | — | 0470-statistics-2.js |
| statsWith | 30637 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30649 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30672 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30686 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31424 | 179 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31809 | 1 | — | 0480-tools-1.js |
| toolMatches | 31810 | 6 | — | 0480-tools-1.js |
| toolTexts | 31821 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31834 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31843 | 4 | — | 0480-tools-1.js |
| toolMoment | 31852 | 1 | — | 0480-tools-1.js |
| toolCopy | 31853 | 1 | — | 0480-tools-1.js |
| toolKeep | 31854 | 1 | — | 0480-tools-1.js |
| toolMemo | 31856 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31857 | 1 | — | 0480-tools-1.js |
| itApi | 31858 | 8 | — | 0480-tools-1.js |
| loadCAD | 31867 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31873 | 4 | — | 0480-tools-1.js |
| cadApi | 31877 | 12 | — | 0480-tools-1.js |
| openCAD | 31889 | 4 | — | 0480-tools-1.js |
| pickCad | 31895 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31920 | 8 | — | 0480-tools-1.js |
| cadArrived | 31928 | 26 | — | 0480-tools-1.js |
| loadAR | 31955 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31958 | 4 | — | 0480-tools-1.js |
| arApi | 31964 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31971 | 3 | — | 0480-tools-1.js |
| loadTech | 31977 | 4 | — | 0480-tools-1.js |
| jsonOf | 31981 | 1 | — | 0480-tools-1.js |
| techApi | 31982 | 23 | — | 0480-tools-1.js |
| openTech | 32005 | 3 | — | 0480-tools-1.js |
| addToolLine | 32010 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 32024 | 1 | — | 0480-tools-1.js |
| itKindOf | 32029 | 15 | — | 0480-tools-1.js |
| itWork | 32044 | 4 | — | 0480-tools-1.js |
| itPreview | 32049 | 8 | — | 0480-tools-1.js |
| itCommit | 32058 | 8 | — | 0480-tools-1.js |
| updateItBand | 32069 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 32085 | 3 | — | 0480-tools-1.js |
| useTool | 32088 | 11 | — | 0480-tools-1.js |
| toolRow | 32099 | 5 | — | 0480-tools-1.js |
| openTools | 32104 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32170 | 2 | — | 0480-tools-1.js |
| PV | 32173 | 23 | — | 0480-tools-1.js |
| PHYS | 32198 | 144 | — | 0480-tools-1.js |
| sigDigits | 32343 | 8 | — | 0480-tools-1.js |
| sigRound | 32353 | 13 | — | 0480-tools-1.js |
| unitShow | 32367 | 1 | — | 0480-tools-1.js |
| supNum | 32368 | 1 | — | 0480-tools-1.js |
| unitDim | 32371 | 8 | — | 0480-tools-1.js |
| physValue | 32381 | 14 | — | 0480-tools-1.js |
| physParse | 32396 | 6 | — | 0480-tools-1.js |
| physSolve | 32403 | 41 | — | 0480-tools-1.js |
| openPhysicsTool | 32444 | 193 | — | 0480-tools-1.js |
| PR_UNITS | 32645 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32646 | 1 | — | 0480-tools-1.js |
| prRng | 32649 | 5 | — | 0480-tools-1.js |
| prGcd | 32654 | 1 | — | 0480-tools-1.js |
| prQ | 32655 | 1 | — | 0480-tools-1.js |
| prQtext | 32656 | 1 | — | 0480-tools-1.js |
| prPoly | 32659 | 9 | — | 0480-tools-1.js |
| prMake | 32669 | 75 | — | 0480-tools-1.js |
| prSteps | 32745 | 1 | — | 0480-tools-1.js |
| prAsk | 32746 | 6 | — | 0480-tools-1.js |
| prAnswer | 32753 | 8 | — | 0480-tools-1.js |
| prParts | 32762 | 7 | — | 0480-tools-1.js |
| prJudge | 32770 | 23 | — | 0480-tools-1.js |
| prHint | 32794 | 11 | — | 0480-tools-1.js |
| prRedo | 32805 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32806 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32807 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32811 | 2 | — | 0480-tools-1.js |
| prIsIT | 32813 | 1 | — | 0480-tools-1.js |
| prSub | 32814 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32815 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32816 | 76 | — | 0480-tools-1.js |
| prAskIT | 32892 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32918 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32930 | 18 | — | 0480-tools-1.js |
| prHintIT | 32949 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32977 | 32 | — | 0480-tools-1.js |
| itGoName | 33125 | 6 | — | 0490-tools-2.js |
| itGo | 33131 | 4 | — | 0490-tools-2.js |
| itIndexInto | 33136 | 23 | — | 0490-tools-2.js |
| openITIndex | 33159 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33173 | 13 | — | 0490-tools-2.js |
| prPrint | 33186 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33196 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33306 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33390 | 1 | — | 0490-tools-2.js |
| cardOf | 33399 | 1 | — | 0490-tools-2.js |
| levelName | 33400 | 1 | — | 0490-tools-2.js |
| openLearn | 33401 | 30 | — | 0490-tools-2.js |
| cardGraph | 33432 | 34 | — | 0490-tools-2.js |
| cardExample | 33470 | 18 | — | 0490-tools-2.js |
| cardSection | 33488 | 1 | — | 0490-tools-2.js |
| symLearned | 33505 | 1 | — | 0490-tools-2.js |
| symDictInto | 33506 | 26 | — | 0490-tools-2.js |
| symExample | 33536 | 7 | — | 0490-tools-2.js |
| symSlider | 33544 | 25 | — | 0490-tools-2.js |
| openSymCard | 33570 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33597 | 33 | — | 0490-tools-2.js |
| openCard | 33631 | 34 | — | 0490-tools-2.js |
| autoArgs | 33666 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33676 | 27 | — | 0490-tools-2.js |
| keyWhere | 33707 | 8 | — | 0490-tools-2.js |
| howShown | 33715 | 1 | — | 0490-tools-2.js |
| howGo | 33716 | 1 | — | 0490-tools-2.js |
| howRow | 33717 | 9 | — | 0490-tools-2.js |
| cardForLine | 33727 | 24 | — | 0490-tools-2.js |
| cardKeys | 33752 | 1 | — | 0490-tools-2.js |
| cardHow | 33757 | 7 | — | 0490-tools-2.js |
| lsE | 33765 | 1 | — | 0490-tools-2.js |
| lsS | 33766 | 1 | — | 0490-tools-2.js |
| lessonFill | 33777 | 10 | — | 0490-tools-2.js |
| prHow | 33788 | 1 | — | 0490-tools-2.js |
| unitSheet | 33791 | 10 | — | 0490-tools-2.js |
| newestLine | 33804 | 1 | — | 0490-tools-2.js |
| openToolId | 33805 | 1 | — | 0490-tools-2.js |
| open3dTry | 33806 | 7 | — | 0490-tools-2.js |
| needLine | 33813 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33814 | 36 | — | 0490-tools-2.js |
| openAppCard | 33850 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33869 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33874 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33882 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33894 | 8 | — | 0500-lists.js |
| openLists | 33902 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33912 | 49 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33978 | 2 | — | 0510-result-actions.js |
| copyActs | 33980 | 1 | — | 0510-result-actions.js |
| valueSheet | 33981 | 6 | — | 0510-result-actions.js |
| resultSheet | 33995 | 11 | — | 0510-result-actions.js |
| shownToEngine | 34008 | 7 | — | 0510-result-actions.js |
| keepResult | 34022 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34195 | 205 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34400 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 34437 | 11 | — | 0520-settings.js |
| fitBar | 34454 | 8 | — | 0520-settings.js |
| fitEntry | 34472 | 12 | — | 0520-settings.js |
| setPrecisionNow | 34488 | 10 | — | 0520-settings.js |
| precisionSheet | 34499 | 14 | — | 0520-settings.js |
| cycle | 34513 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 34539 | 5 | — | 0530-about.js |
| shareApp | 34545 | 6 | — | 0530-about.js |
| sendFeedback | 34553 | 9 | — | 0530-about.js |
| openAbout | 34562 | 51 | — | 0530-about.js |
| loadLicenses | 34614 | 10 | — | 0530-about.js |
| openLicenses | 34624 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34654 | 1 | — | 0540-pro.js |
| proPrompt | 34660 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34697 | 5 | — | 0540-pro.js |
| openTerms | 34705 | 1 | — | 0540-pro.js |
| cautionLine | 34711 | 4 | — | 0540-pro.js |
| joinSentences | 34716 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34721 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34733 | 1 | — | 0540-pro.js |
| PRO_LINE | 34735 | 24 | — | 0540-pro.js |
| PRO_INFO | 34760 | 32 | — | 0540-pro.js |
| proFeatures | 34796 | 7 | — | 0540-pro.js |
| proIco | 34826 | 6 | — | 0540-pro.js |
| freeFeatures | 34833 | 6 | — | 0540-pro.js |
| openPro | 34839 | 7 | — | 0540-pro.js |
| proStrip | 34850 | 18 | — | 0540-pro.js |
| fillPro | 34868 | 78 | — | 0540-pro.js |
| buyPro | 34946 | 4 | — | 0540-pro.js |
| restorePro | 34950 | 5 | — | 0540-pro.js |
| proChanged | 34956 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34972 | 30 | — | 0550-export.js |
| plainNumber | 35007 | 4 | — | 0550-export.js |
| clearHistImport | 35019 | 4 | histImport | 0550-export.js |
| importHistory | 35023 | 6 | histImport | 0550-export.js |
| csvContext | 35044 | 6 | — | 0550-export.js |
| readContext | 35050 | 13 | — | 0550-export.js |
| mapSnapshot | 35063 | 1 | — | 0550-export.js |
| fitFormOk | 35068 | 1 | — | 0550-export.js |
| histArith | 35074 | 28 | — | 0550-export.js |
| histValueOk | 35102 | 1 | — | 0550-export.js |
| histDec | 35110 | 1 | — | 0550-export.js |
| histKindCell | 35118 | 1 | — | 0550-export.js |
| histValueCell | 35125 | 1 | — | 0550-export.js |
| histSolFits | 35128 | 9 | — | 0550-export.js |
| histValueFits | 35140 | 21 | — | 0550-export.js |
| histToolFromFile | 35165 | 15 | — | 0550-export.js |
| histKeyExpr | 35181 | 1 | — | 0550-export.js |
| histFromComma | 35183 | 7 | — | 0550-export.js |
| histFromFile | 35194 | 6 | — | 0550-export.js |
| histExprFromFile | 35203 | 4 | — | 0550-export.js |
| histMinute | 35209 | 1 | — | 0550-export.js |
| histFileSame | 35222 | 23 | — | 0550-export.js |
| histAnswerKey | 35248 | 6 | — | 0550-export.js |
| histSameLine | 35257 | 2 | — | 0550-export.js |
| renumberRead | 35263 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35278 | 6 | — | 0550-export.js |
| parseHistoryFile | 35285 | 91 | — | 0550-export.js |
| histCsvKey | 35401 | 1 | — | 0550-export.js |
| readHistoryFile | 35410 | 85 | histPinned | 0550-export.js |
| historyFileText | 35499 | 1 | — | 0550-export.js |
| exportHistory | 35502 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35533 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35538 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35546 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35556 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35562 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35571 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35589 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35619 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35642 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35649 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35684 | 7 | — | 0570-back-pause.js |
| resetKeys | 35695 | 5 | — | 0570-back-pause.js |
| resetSheet | 35700 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35725 | 12 | — | 0570-back-pause.js |
| undoReady | 35739 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35743 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35745 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35748 | 7 | — | 0570-back-pause.js |
| resetAll | 35755 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35785 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35794 | 23 | — | 0570-back-pause.js |
| defsOf | 35817 | 1 | — | 0570-back-pause.js |
| namesGone | 35819 | 10 | — | 0570-back-pause.js |
| putBackLater | 35832 | 7 | — | 0570-back-pause.js |
| lostSheet | 35841 | 10 | — | 0570-back-pause.js |
| resetUndo | 35851 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35912 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35921 | 4 | — | 0570-back-pause.js |
| plainObj | 35925 | 1 | — | 0570-back-pause.js |
| keptInner | 35927 | 1 | — | 0570-back-pause.js |
| nameOk | 35929 | 1 | — | 0570-back-pause.js |
| textOk | 35930 | 1 | — | 0570-back-pause.js |
| defVarOk | 35931 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35932 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35935 | 2 | — | 0570-back-pause.js |
| backupValue | 35938 | 56 | — | 0570-back-pause.js |
| backupCheck | 35997 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 36046 | 4 | — | 0570-back-pause.js |
| utf8Size | 36071 | 10 | — | 0570-back-pause.js |
| megabytes | 36081 | 1 | — | 0570-back-pause.js |
| groupedInt | 36082 | 1 | — | 0570-back-pause.js |
| backupOver | 36084 | 35 | — | 0570-back-pause.js |
| backupData | 36120 | 24 | — | 0570-back-pause.js |
| backupExport | 36144 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36181 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36195 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36213 | 13 | — | 0570-back-pause.js |
| backupArrived | 36227 | 7 | — | 0570-back-pause.js |
| backupSheet | 36235 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36265 | 1 | — | 0570-back-pause.js |
| defineEach | 36267 | 12 | — | 0570-back-pause.js |
| backupApply | 36279 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 36330 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36331 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36364 | 3 | — | 0580-boot.js |
| activeSkin | 36367 | 1 | — | 0580-boot.js |
| skinFace | 36369 | 6 | — | 0580-boot.js |
| openSettingAt | 36376 | 8 | — | 0580-boot.js |
| openThemes | 36385 | 5 | — | 0580-boot.js |
| closeSkinTip | 36395 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36396 | 21 | skinTip | 0580-boot.js |
| tellBars | 36420 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36430 | 7 | — | 0580-boot.js |
| addKeyHint | 36438 | 4 | — | 0580-boot.js |
| syncKeyHints | 36442 | 6 | — | 0580-boot.js |
| fitKeyHints | 36450 | 13 | — | 0580-boot.js |
| applyTheme | 36464 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36495 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36519 | 20 | — | 0580-boot.js |
| chooseLanguage | 36542 | 5 | — | 0580-boot.js |
| langAutoLabel | 36548 | 5 | — | 0580-boot.js |
| langAutoNote | 36553 | 1 | — | 0580-boot.js |
| setLanguage | 36554 | 25 | — | 0580-boot.js |
| boot | 36603 | 28 | — | 0580-boot.js |
| startupMark | 36636 | 8 | — | 0580-boot.js |
| startEngine | 36644 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
