# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,720、ページの関数の一番上の関数 1,601、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22897 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30705 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29734 | 671 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24283 | 520 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5232 | 253 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 22641 | 251 | 3D plot | 0310-3d-plot-3.js |
| simpleTool | 27592 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 25711 | 212 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| openSettings | 34214 | 205 | settings | 0520-settings.js |
| openPlot | 13529 | 204 | sliders (1.15.0) | 0190-sliders.js |
| curveSolidShape | 16447 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 24928 | 196 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 21727 | 195 | 3D plot | 0310-3d-plot-3.js |
| openPhysicsTool | 32463 | 193 | tools | 0480-tools-1.js |
| openWhole | 8967 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 19041 | 183 | 3D plot | 0290-3d-plot-1.js |
| openConverter | 31443 | 179 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| surfacePaint | 20720 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19807 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16670 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21519 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 29334 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| applyHistEdit | 11296 | 153 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| openDefs | 26020 | 146 | user definitions | 0380-user-definitions.js |
| PHYS | 32217 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 17235 | 143 | volume (3D graph) | 0260-volume.js |
| buildRevolution | 16192 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 15946 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14231 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 21193 | 133 | 3D plot | 0300-3d-plot-2.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11458 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1682 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2673 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27826 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1556 | 12 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10719 | 35 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1689 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2179 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2414 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26193 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8101 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2638 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26321 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29607 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1686 | 46 | 2 | keepLine, releaseKept |
| histSel | 1664 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1691 | 7 | 2 | liveCell, liveCellOff |
| page | 1973 | 7 | 2 | setPage, settingsChanged |
| sugData | 12372 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 36348 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1664 | 4 | 2 | closeNews, showNews |
| memory | 1666 | 4 | 2 | memAdd, memOp |
| fromBand | 1692 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 537 | 3 | 2 | ansAgain, ansBack |
| committing | 5209 | 3 | 2 | commit, commitWork |
| stopping | 5209 | 3 | 2 | commit, commitWork |
| skinTip | 36413 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1664 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1691 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1762 | 2 | 2 | autoFold, foldKeys |
| refitT | 753 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 834 | 1 | 2 | openSettings, saveSettings |
| livePending | 1690 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5209 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11831 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12372 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 35035 | 1 | 2 | clearHistImport, importHistory |
| S | 802 | 80 | 1 | openSettings |
| NF | 873 | 45 | 1 | applyNumFmt |
| commaMode | 873 | 35 | 1 | applyNumFmt |
| engineReady | 3238 | 11 | 1 | startEngine |
| ansNos | 1573 | 8 | 1 | setAnsNos |
| PRO | 1123 | 6 | 1 | proChanged |
| keysFolded | 2223 | 6 | 1 | foldKeys |
| dualKeys | 2179 | 5 | 1 | applyDualKeys |
| histTouching | 1705 | 4 | 1 | histTouchEnd |
| rpnKeys | 2132 | 4 | 1 | buildKeypad |
| digitsSeen | 27036 | 4 | 1 | digitsMark |
| histReveal | 1695 | 3 | 1 | revealHistLine |
| pinch | 1822 | 3 | 1 | bindPinch |
| engineName | 34548 | 3 | 1 | startEngine |
| toastTimer | 345 | 2 | 1 | toast |
| ansFromPage | 547 | 2 | 1 | setAnsFromPage |
| liveRes | 1690 | 2 | 1 | showPreview |
| progEl | 2351 | 2 | 1 | progBand |
| previewTimer | 3238 | 2 | 1 | exprChanged |
| busyTimer | 5209 | 2 | 1 | commitWork |
| flashTimer | 5506 | 2 | 1 | flashRecorded |
| heldTimer | 360 | 1 | 1 | heldNote |
| fitScales | 753 | 1 | 1 | applyTextSize |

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
| setAnsFromPage | 553 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 731 | 1 | — | 0040-settings.js |
| clampText | 732 | 1 | — | 0040-settings.js |
| textFactor | 733 | 1 | — | 0040-settings.js |
| textScale | 734 | 1 | — | 0040-settings.js |
| histScale | 735 | 1 | — | 0040-settings.js |
| wrapMode | 743 | 1 | — | 0040-settings.js |
| wrapChars | 744 | 1 | — | 0040-settings.js |
| applyWrap | 745 | 5 | — | 0040-settings.js |
| applyTextSize | 754 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 770 | 5 | refitT | 0040-settings.js |
| setTextFactor | 777 | 8 | — | 0040-settings.js |
| saveSettings | 835 | 7 | lastSaved | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 855 | 4 | — | 0050-number-format.js |
| localeFormat | 862 | 11 | — | 0050-number-format.js |
| groupLike | 880 | 14 | — | 0050-number-format.js |
| applyNumFmt | 895 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 925 | 14 | — | 0050-number-format.js |
| isDigit | 939 | 1 | — | 0050-number-format.js |
| ungroupDots | 945 | 5 | — | 0050-number-format.js |
| toInternal | 950 | 10 | — | 0050-number-format.js |
| basedPoint | 961 | 1 | — | 0050-number-format.js |
| toDisplay | 963 | 8 | — | 0050-number-format.js |
| mathSource | 987 | 13 | — | 0050-number-format.js |
| commaMath | 1001 | 17 | — | 0050-number-format.js |
| decSign | 1019 | 1 | — | 0050-number-format.js |
| digitSpaces | 1031 | 22 | — | 0050-number-format.js |
| groupedRun | 1056 | 11 | — | 0050-number-format.js |
| inverseProblem | 1070 | 7 | — | 0050-number-format.js |
| formatProblem | 1078 | 33 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1124 | 8 | — | 0060-pro.js |
| proOffered | 1132 | 1 | — | 0060-pro.js |
| hasPro | 1133 | 1 | — | 0060-pro.js |
| proGate | 1204 | 6 | — | 0060-pro.js |
| maxPrecision | 1210 | 1 | — | 0060-pro.js |
| try3dLeft | 1220 | 4 | — | 0060-pro.js |
| can3d | 1224 | 1 | — | 0060-pro.js |
| may3d | 1226 | 1 | — | 0060-pro.js |
| open3dOk | 1228 | 6 | — | 0060-pro.js |
| startTry3d | 1234 | 6 | — | 0060-pro.js |
| endTry3d | 1241 | 7 | — | 0060-pro.js |
| showTry3d | 1248 | 1 | — | 0060-pro.js |
| trycadLeft | 1253 | 1 | — | 0060-pro.js |
| trycadMark | 1257 | 1 | — | 0060-pro.js |
| trycadWasOn | 1258 | 1 | — | 0060-pro.js |
| cadOk | 1259 | 12 | — | 0060-pro.js |
| endTrycad | 1271 | 6 | — | 0060-pro.js |
| left3d | 1279 | 6 | — | 0060-pro.js |
| reviewApi | 1309 | 4 | — | 0060-pro.js |
| reviewRec | 1313 | 1 | — | 0060-pro.js |
| installTime | 1321 | 6 | — | 0060-pro.js |
| reviewWhy | 1328 | 22 | — | 0060-pro.js |
| reviewMoment | 1351 | 6 | — | 0060-pro.js |
| askReview | 1357 | 6 | — | 0060-pro.js |
| reviewNote | 1363 | 1 | — | 0060-pro.js |
| noteUse | 1369 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1374 | 9 | — | 0060-pro.js |
| reviewDone | 1384 | 7 | — | 0060-pro.js |
| decimalsOnly | 1398 | 1 | — | 0060-pro.js |
| optsFor | 1399 | 4 | — | 0060-pro.js |
| addNotes | 1406 | 4 | — | 0060-pro.js |
| exactBeside | 1413 | 4 | — | 0060-pro.js |
| plainerForms | 1417 | 16 | — | 0060-pro.js |
| engineOpts | 1433 | 7 | — | 0060-pro.js |
| timeLimit | 1463 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1481 | 14 | — | 0070-history.js |
| histLineCheck | 1521 | 16 | — | 0070-history.js |
| validAnsNo | 1537 | 1 | — | 0070-history.js |
| histNoOf | 1555 | 1 | — | 0070-history.js |
| numberLines | 1558 | 6 | histNo | 0070-history.js |
| ansSkip | 1572 | 1 | — | 0070-history.js |
| setAnsNos | 1581 | 4 | ansNos | 0070-history.js |
| ansOf | 1587 | 13 | — | 0070-history.js |
| ansFollowHistory | 1602 | 12 | — | 0070-history.js |
| ansNowIndex | 1615 | 6 | — | 0070-history.js |
| toAsk | 1636 | 1 | — | 0070-history.js |
| askUses | 1637 | 16 | — | 0070-history.js |
| saveHistoryNow | 1654 | 1 | — | 0070-history.js |
| trimHistory | 1657 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1716 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1722 | 1 | — | 0080-elements-1.js |
| histUser | 1723 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1724 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1750 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1765 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1776 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1798 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1804 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1823 | 1 | — | 0080-elements-1.js |
| pinchApply | 1826 | 9 | — | 0080-elements-1.js |
| freezeLong | 1839 | 9 | — | 0080-elements-1.js |
| thawLong | 1848 | 1 | — | 0080-elements-1.js |
| bindPinch | 1849 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 1959 | 1 | — | 0080-elements-1.js |
| makeKey | 1998 | 44 | — | 0080-elements-1.js |
| bindPress | 2045 | 26 | — | 0080-elements-1.js |
| openVarPop | 2074 | 14 | — | 0080-elements-1.js |
| closeVarPop | 2088 | 1 | — | 0080-elements-1.js |
| symPage | 2092 | 23 | — | 0080-elements-1.js |
| symFields | 2116 | 13 | — | 0080-elements-1.js |
| buildKeypad | 2133 | 41 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2181 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2204 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2205 | 12 | — | 0080-elements-1.js |
| foldKeys | 2224 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2240 | 35 | — | 0080-elements-1.js |
| setPage | 2275 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2288 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2301 | 9 | — | 0080-elements-1.js |
| progOn | 2321 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2322 | 4 | — | 0080-elements-1.js |
| progType | 2327 | 7 | — | 0080-elements-1.js |
| progInt | 2335 | 5 | — | 0080-elements-1.js |
| progParts | 2340 | 11 | — | 0080-elements-1.js |
| progBand | 2352 | 10 | progEl | 0080-elements-1.js |
| progSave | 2362 | 1 | — | 0080-elements-1.js |
| rpnClean | 2378 | 9 | — | 0080-elements-1.js |
| rpnItem | 2388 | 8 | — | 0080-elements-1.js |
| rpnLine | 2397 | 1 | — | 0080-elements-1.js |
| rpnFill | 2399 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2406 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2413 | 1 | — | 0080-elements-1.js |
| rpnSave | 2415 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2416 | 1 | — | 0080-elements-1.js |
| rpnKey | 2420 | 7 | — | 0080-elements-1.js |
| rpnArg | 2430 | 14 | — | 0080-elements-1.js |
| rpnWork | 2447 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2457 | 1 | — | 0080-elements-1.js |
| rpnTake | 2458 | 15 | — | 0080-elements-1.js |
| rpnOp | 2473 | 25 | rpnBusy | 0080-elements-1.js |
| rpnEnter | 2498 | 11 | rpnBusy | 0080-elements-1.js |
| rpnSwap | 2509 | 11 | rpnBusy | 0080-elements-1.js |
| rpnDrop | 2520 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2526 | 7 | — | 0080-elements-1.js |
| rpnShown | 2537 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2550 | 29 | rpnEl | 0080-elements-1.js |
| openProgKeys | 2581 | 6 | — | 0080-elements-1.js |
| progRefresh | 2588 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2593 | 37 | — | 0080-elements-1.js |
| offerUndo | 2639 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2644 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2662 | 8 | — | 0080-elements-1.js |
| tgt | 2674 | 1 | — | 0080-elements-1.js |
| targetChanged | 2675 | 1 | — | 0080-elements-1.js |
| boxSelected | 2677 | 1 | — | 0080-elements-1.js |
| insert | 2678 | 32 | — | 0080-elements-1.js |
| naturalKey | 2715 | 17 | — | 0080-elements-1.js |
| naturalMove | 2734 | 11 | — | 0080-elements-1.js |
| mlOn | 2752 | 1 | — | 0080-elements-1.js |
| mlSetup | 2763 | 29 | — | 0080-elements-1.js |
| mlTakeFocus | 2792 | 1 | — | 0080-elements-1.js |
| mlFromField | 2795 | 12 | — | 0080-elements-1.js |
| mlChanged | 2808 | 12 | — | 0080-elements-1.js |
| mlWords | 2821 | 5 | — | 0080-elements-1.js |
| mlTeX | 2831 | 15 | — | 0080-elements-1.js |
| mlInsert | 2847 | 11 | — | 0080-elements-1.js |
| mlAction | 2859 | 9 | — | 0080-elements-1.js |
| action | 2868 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 2958 | 12 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3076 | 14 | — | 0080-elements-1.js |
| autosize | 3090 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3112 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3119 | 15 | — | 0080-elements-1.js |
| revealX | 3134 | 15 | — | 0080-elements-1.js |
| focusExpr | 3149 | 10 | — | 0080-elements-1.js |
| fitKeyTabs | 3167 | 20 | — | 0085-key-tabs-fit.js |
| normalizeJa | 3200 | 7 | — | 0090-elements-2.js |
| normalizeExpr | 3216 | 12 | — | 0090-elements-2.js |
| normalizeField | 3228 | 7 | — | 0090-elements-2.js |
| noteField | 3245 | 9 | — | 0090-elements-2.js |
| stepField | 3254 | 13 | — | 0090-elements-2.js |
| syncTyping | 3269 | 1 | — | 0090-elements-2.js |
| exprChanged | 3270 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3291 | 1 | — | 0090-elements-2.js |
| asRead | 3292 | 1 | — | 0090-elements-2.js |
| treeProblem | 3294 | 15 | — | 0090-elements-2.js |
| isOpen | 3310 | 1 | — | 0090-elements-2.js |
| updateMathView | 3314 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 3344 | 8 | — | 0090-elements-2.js |
| mathMarks | 3355 | 9 | — | 0090-elements-2.js |
| naturalSource | 3367 | 8 | — | 0090-elements-2.js |
| revealAt | 3375 | 10 | — | 0090-elements-2.js |
| revealIn | 3386 | 5 | — | 0090-elements-2.js |
| inputNotes | 3426 | 82 | — | 0090-elements-2.js |
| withNotes | 3509 | 10 | — | 0090-elements-2.js |
| previewFor | 3521 | 26 | — | 0090-elements-2.js |
| previewAnswer | 3548 | 9 | — | 0090-elements-2.js |
| previewRefs | 3560 | 9 | — | 0090-elements-2.js |
| runPreview | 3569 | 31 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3606 | 16 | — | 0090-elements-2.js |
| shownText | 3623 | 6 | — | 0090-elements-2.js |
| displayResult | 3629 | 6 | — | 0090-elements-2.js |
| copyResultText | 3637 | 5 | — | 0090-elements-2.js |
| latexOf | 3645 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3679 | 20 | — | 0090-elements-2.js |
| ungroupText | 3701 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3707 | 4 | — | 0090-elements-2.js |
| resultText | 3711 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3722 | 40 | — | 0090-elements-2.js |
| supText | 3775 | 1 | — | 0090-elements-2.js |
| topApprox | 3777 | 13 | — | 0090-elements-2.js |
| resultLines | 3791 | 7 | — | 0090-elements-2.js |
| hasUnits | 3799 | 1 | — | 0090-elements-2.js |
| noEndZeros | 3805 | 7 | — | 0090-elements-2.js |
| numberNodes | 3815 | 41 | — | 0090-elements-2.js |
| plainInto | 3857 | 14 | — | 0090-elements-2.js |
| groupText | 3877 | 14 | — | 0090-elements-2.js |
| mathWords | 3895 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 3959 | 8 | — | 0090-elements-2.js |
| mjRedraw | 3990 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4027 | 7 | — | 0090-elements-2.js |
| showResult | 4034 | 20 | — | 0090-elements-2.js |
| showReply | 4054 | 1 | — | 0090-elements-2.js |
| fitLines | 4057 | 27 | — | 0090-elements-2.js |
| isMathWord | 4087 | 1 | — | 0090-elements-2.js |
| mathResult | 4090 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4231 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4232 | 6 | — | 0090-elements-2.js |
| endsOpen | 4239 | 1 | — | 0090-elements-2.js |
| localMessage | 4240 | 13 | — | 0090-elements-2.js |
| sayable | 4261 | 1 | — | 0090-elements-2.js |
| POLE | 4262 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4263 | 1 | — | 0090-elements-2.js |
| typedCall | 4265 | 11 | — | 0090-elements-2.js |
| TOO_LARGE | 4276 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4288 | 1 | — | 0100-giac-1.js |
| casKind | 4289 | 15 | — | 0100-giac-1.js |
| casRuleForm | 4308 | 11 | — | 0100-giac-1.js |
| casUnsolved | 4320 | 7 | — | 0100-giac-1.js |
| casApproxOnly | 4330 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4340 | 10 | — | 0100-giac-1.js |
| casHint | 4351 | 13 | — | 0100-giac-1.js |
| casLoad | 4367 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4371 | 9 | — | 0100-giac-1.js |
| casFailText | 4382 | 1 | — | 0100-giac-1.js |
| casPlain | 4389 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4390 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4395 | 6 | — | 0100-giac-1.js |
| casSame | 4403 | 5 | — | 0100-giac-1.js |
| casNum | 4424 | 6 | — | 0100-giac-1.js |
| casClose | 4432 | 5 | — | 0100-giac-1.js |
| ckVerdict | 4437 | 1 | — | 0100-giac-1.js |
| listOf | 4438 | 1 | — | 0100-giac-1.js |
| casCheck | 4439 | 107 | — | 0100-giac-1.js |
| casBoolNum | 4547 | 5 | — | 0100-giac-1.js |
| casDefinite | 4557 | 46 | — | 0100-giac-1.js |
| casPoleFail | 4609 | 28 | — | 0100-giac-1.js |
| casSidesFail | 4641 | 23 | — | 0100-giac-1.js |
| topSplit | 4665 | 9 | — | 0100-giac-1.js |
| casAngled | 4680 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4686 | 12 | — | 0100-giac-1.js |
| casTry | 4698 | 130 | casUsed | 0100-giac-1.js |
| withGiac | 4833 | 19 | — | 0100-giac-1.js |
| undoneMessage | 4854 | 58 | — | 0100-giac-1.js |
| topArgs | 4913 | 10 | — | 0100-giac-1.js |
| orderNote | 4927 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 4930 | 1 | — | 0100-giac-1.js |
| engineForm | 4931 | 1 | — | 0100-giac-1.js |
| engineFormOld | 4932 | 1 | — | 0100-giac-1.js |
| engineFormOutside | 4933 | 44 | — | 0100-giac-1.js |
| exactAgain | 4988 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4999 | 31 | — | 0100-giac-1.js |
| QUANTITY | 5036 | 15 | — | 0100-giac-1.js |
| quantityName | 5051 | 1 | — | 0100-giac-1.js |
| dimText | 5053 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5065 | 4 | — | 0100-giac-1.js |
| showUnitLine | 5070 | 25 | — | 0100-giac-1.js |
| showPreview | 5103 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5115 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5116 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5117 | 36 | — | 0100-giac-1.js |
| inchHint | 5156 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 5167 | 1 | — | 0100-giac-1.js |
| symbolNote | 5170 | 20 | — | 0100-giac-1.js |
| inchNote | 5190 | 11 | — | 0100-giac-1.js |
| cutMessage | 5202 | 6 | — | 0100-giac-1.js |
| commit | 5220 | 12 | committing, stopping | 0100-giac-1.js |
| commitWork | 5232 | 253 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5500 | 1 | — | 0100-giac-1.js |
| keptStale | 5501 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5503 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5507 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5514 | 40 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5558 | 19 | — | 0100-giac-1.js |
| releaseKept | 5579 | 31 | kept | 0100-giac-1.js |
| keptCut | 5616 | 47 | — | 0100-giac-1.js |
| keptStillNewest | 5664 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5688 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5698 | 16 | — | 0100-giac-1.js |
| definitionMade | 5714 | 30 | — | 0100-giac-1.js |
| setInput | 5744 | 8 | — | 0100-giac-1.js |
| hasAns | 5758 | 1 | — | 0110-giac-2.js |
| ansResolved | 5759 | 13 | — | 0110-giac-2.js |
| ansAgain | 5777 | 22 | ansLater | 0110-giac-2.js |
| nativeFailed | 5801 | 7 | — | 0110-giac-2.js |
| announce | 5833 | 7 | — | 0110-giac-2.js |
| formBoxes | 5866 | 1 | — | 0110-giac-2.js |
| cfRow | 5868 | 1 | — | 0110-giac-2.js |
| cfCol | 5869 | 1 | — | 0110-giac-2.js |
| cfOp | 5870 | 1 | — | 0110-giac-2.js |
| cfBig | 5871 | 1 | — | 0110-giac-2.js |
| cfT | 5872 | 1 | — | 0110-giac-2.js |
| cfLbl | 5873 | 1 | — | 0110-giac-2.js |
| textWidth | 5973 | 1 | — | 0110-giac-2.js |
| cfTeX | 5975 | 1 | — | 0110-giac-2.js |
| renderTeX | 5976 | 4 | — | 0110-giac-2.js |
| scanBox | 5984 | 11 | — | 0110-giac-2.js |
| boxText | 5996 | 5 | — | 0110-giac-2.js |
| isName | 6001 | 1 | — | 0110-giac-2.js |
| asUnknown | 6004 | 5 | — | 0110-giac-2.js |
| formUnknown | 6012 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6014 | 9 | — | 0110-giac-2.js |
| formVar | 6024 | 5 | — | 0110-giac-2.js |
| formValue | 6029 | 10 | — | 0110-giac-2.js |
| eqNames | 6040 | 4 | — | 0110-giac-2.js |
| countEq | 6044 | 1 | — | 0110-giac-2.js |
| formProblems | 6046 | 36 | — | 0110-giac-2.js |
| formMissing | 6083 | 9 | — | 0110-giac-2.js |
| openForm | 6093 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6216 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6278 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6302 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6352 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6356 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6391 | 7 | — | 0110-giac-2.js |
| showCellPos | 6398 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6403 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6431 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6441 | 1 | — | 0110-giac-2.js |
| buildEquations | 6442 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6476 | 2 | — | 0110-giac-2.js |
| removeEquation | 6478 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6489 | 6 | — | 0110-giac-2.js |
| eqSide | 6496 | 5 | — | 0110-giac-2.js |
| solveExpr | 6501 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6515 | 4 | — | 0110-giac-2.js |
| closeForm | 6519 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6531 | 4 | — | 0110-giac-2.js |
| focusBox | 6538 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6547 | 11 | — | 0110-giac-2.js |
| formEnter | 6561 | 17 | — | 0110-giac-2.js |
| formChanged | 6578 | 67 | — | 0110-giac-2.js |
| revealResult | 6649 | 14 | — | 0110-giac-2.js |
| formInsert | 6664 | 17 | — | 0110-giac-2.js |
| formCalculate | 6681 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6714 | 8 | — | 0110-giac-2.js |
| formRestore | 6722 | 8 | — | 0110-giac-2.js |
| formRemember | 6731 | 19 | — | 0110-giac-2.js |
| keepDraft | 6753 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6758 | 5 | — | 0110-giac-2.js |
| formStep | 6764 | 14 | — | 0110-giac-2.js |
| formClear | 6778 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6789 | 23 | — | 0110-giac-2.js |
| matrixCells | 6813 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6823 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6836 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6853 | 11 | — | 0110-giac-2.js |
| pasteValue | 6866 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6874 | 10 | — | 0110-giac-2.js |
| pastedValues | 6885 | 12 | — | 0110-giac-2.js |
| pasteText | 6899 | 6 | — | 0110-giac-2.js |
| pasteChoice | 6905 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6972 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6981 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7010 | 27 | — | 0110-giac-2.js |
| parseBlock | 7037 | 17 | — | 0110-giac-2.js |
| formPaste | 7054 | 42 | — | 0110-giac-2.js |
| splitTop | 7098 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7109 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7152 | 8 | — | 0110-giac-2.js |
| hasX | 7166 | 1 | — | 0110-giac-2.js |
| r6 | 7167 | 1 | — | 0110-giac-2.js |
| eqVars | 7168 | 4 | — | 0110-giac-2.js |
| formGraphable | 7172 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7192 | 11 | — | 0110-giac-2.js |
| around | 7203 | 1 | — | 0110-giac-2.js |
| pairText | 7204 | 1 | — | 0110-giac-2.js |
| formGraph | 7205 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7289 | 11 | — | 0120-giac-3.js |
| plotSystem | 7301 | 15 | — | 0120-giac-3.js |
| matrixRows | 7327 | 15 | — | 0120-giac-3.js |
| graphRoute | 7342 | 32 | — | 0120-giac-3.js |
| graphOf | 7374 | 23 | — | 0120-giac-3.js |
| graphLabel | 7398 | 2 | — | 0120-giac-3.js |
| plottable | 7405 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7414 | 1 | — | 0120-giac-3.js |
| beforeClose | 7416 | 4 | — | 0120-giac-3.js |
| selectBox | 7422 | 17 | — | 0120-giac-3.js |
| firstPart | 7441 | 5 | — | 0120-giac-3.js |
| referenceParts | 7459 | 1 | — | 0120-giac-3.js |
| referenceText | 7460 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7461 | 1 | — | 0120-giac-3.js |
| lineRefs | 7463 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7464 | 20 | — | 0120-giac-3.js |
| expandHistRefs | 7486 | 16 | — | 0120-giac-3.js |
| rowValue | 7532 | 7 | — | 0120-giac-3.js |
| insertText | 7542 | 7 | — | 0120-giac-3.js |
| wrapValue | 7549 | 12 | — | 0120-giac-3.js |
| shownRoundNote | 7563 | 7 | — | 0120-giac-3.js |
| roundHowText | 7571 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7577 | 20 | — | 0120-giac-3.js |
| approxDecimal | 7602 | 4 | — | 0120-giac-3.js |
| halfUlp | 7607 | 6 | — | 0120-giac-3.js |
| keptValue | 7620 | 7 | — | 0120-giac-3.js |
| applyUnc | 7629 | 10 | — | 0120-giac-3.js |
| settlePM | 7643 | 1 | — | 0120-giac-3.js |
| settleUnc | 7648 | 21 | — | 0120-giac-3.js |
| pmRight | 7687 | 1 | — | 0120-giac-3.js |
| NUM_APPROXED | 7688 | 1 | — | 0120-giac-3.js |
| lossKind | 7689 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7704 | 1 | — | 0120-giac-3.js |
| lossFound | 7707 | 17 | — | 0120-giac-3.js |
| settleLoss | 7726 | 31 | — | 0120-giac-3.js |
| lossPreview | 7759 | 6 | — | 0120-giac-3.js |
| decParts | 7767 | 6 | — | 0120-giac-3.js |
| sigDigits | 7774 | 1 | — | 0120-giac-3.js |
| roundSig | 7776 | 12 | — | 0120-giac-3.js |
| decAgree | 7789 | 7 | — | 0120-giac-3.js |
| curPrecision | 7797 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7801 | 1 | — | 0120-giac-3.js |
| ansBack | 7817 | 10 | ansLater | 0120-giac-3.js |
| isSure | 7835 | 1 | — | 0120-giac-3.js |
| bigGet | 7841 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7844 | 1 | — | 0120-giac-3.js |
| bigTried | 7845 | 1 | — | 0120-giac-3.js |
| hpGet | 7846 | 1 | — | 0120-giac-3.js |
| selUnc | 7850 | 5 | — | 0120-giac-3.js |
| lineUsable | 7856 | 1 | — | 0120-giac-3.js |
| bigDecimal | 7858 | 3 | — | 0120-giac-3.js |
| shownDecimal | 7862 | 5 | — | 0120-giac-3.js |
| refApprox | 7868 | 12 | — | 0120-giac-3.js |
| refineRefs | 7884 | 31 | — | 0120-giac-3.js |
| askExact | 7921 | 6 | — | 0120-giac-3.js |
| sameAsShown | 7928 | 10 | — | 0120-giac-3.js |
| knowSure | 7940 | 17 | — | 0120-giac-3.js |
| sureRefs | 7958 | 1 | — | 0120-giac-3.js |
| lineAgain | 7964 | 1 | — | 0120-giac-3.js |
| bigExact | 7965 | 29 | — | 0120-giac-3.js |
| endsWithValue | 8007 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8019 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8025 | 4 | — | 0120-giac-3.js |
| insertResult | 8030 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 8068 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8077 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8079 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8085 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8086 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8094 | 1 | — | 0120-giac-3.js |
| renderHistory | 8102 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8141 | 4 | — | 0120-giac-3.js |
| drawOlder | 8145 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8160 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8164 | 12 | — | 0120-giac-3.js |
| historyItem | 8177 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8240 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8266 | 16 | — | 0120-giac-3.js |
| oneItems | 8288 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8289 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8290 | 11 | — | 0120-giac-3.js |
| oneLines | 8301 | 14 | — | 0120-giac-3.js |
| edgeFade | 8317 | 6 | — | 0120-giac-3.js |
| fadeSel | 8327 | 1 | — | 0120-giac-3.js |
| fadesIn | 8328 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8341 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8350 | 22 | — | 0120-giac-3.js |
| placeNumbers | 8376 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8427 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8428 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8436 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8470 | 92 | — | 0120-giac-3.js |
| functionOfX | 8565 | 8 | — | 0120-giac-3.js |
| outerParens | 8574 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8593 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8652 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8662 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8672 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8685 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8689 | 11 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8701 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8714 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8717 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8737 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8743 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8744 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8751 | 25 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 8780 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 8781 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8785 | 20 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8805 | 106 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8920 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8967 | 189 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9156 | 64 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9221 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9253 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9274 | 7 | — | 0130-next-steps-and-details-1.js |
| stepSplit | 10386 | 12 | — | 0140-next-steps-and-details-2.js |
| stepRaw | 10398 | 22 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10421 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10424 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10428 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10445 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10449 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10450 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10462 | 9 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10473 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10535 | 37 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10574 | 128 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10703 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10745 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10752 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10753 | 8 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10766 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10767 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10768 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10774 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10800 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10808 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10874 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10916 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10925 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10934 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10943 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10953 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10967 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10983 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10988 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11000 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11001 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11003 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11006 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11013 | 8 | — | 0150-a-line-of-the.js |
| mayHide | 11025 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11026 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11028 | 6 | — | 0150-a-line-of-the.js |
| refsAt | 11037 | 1 | — | 0150-a-line-of-the.js |
| ansGone | 11052 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11063 | 1 | — | 0150-a-line-of-the.js |
| withAns | 11064 | 13 | — | 0150-a-line-of-the.js |
| editRefs | 11081 | 12 | — | 0150-a-line-of-the.js |
| ownAns | 11097 | 11 | — | 0150-a-line-of-the.js |
| memValue | 11112 | 7 | — | 0150-a-line-of-the.js |
| snapEntry | 11126 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11127 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11129 | 42 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11176 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11194 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11202 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11223 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11224 | 11 | — | 0150-a-line-of-the.js |
| redrawEntries | 11235 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 11248 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11282 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11296 | 153 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11450 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11459 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11477 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11486 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11507 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11513 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11534 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11540 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11550 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11565 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11597 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11602 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11641 | 15 | undoText | 0150-a-line-of-the.js |
| layers | 11670 | 17 | — | 0150-a-line-of-the.js |
| panel | 11689 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 11734 | 66 | — | 0150-a-line-of-the.js |
| fitTitle | 11803 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11811 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11832 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11837 | 14 | — | 0160-examples.js |
| runStarter | 11851 | 6 | nextOpts | 0160-examples.js |
| useExample | 12001 | 5 | — | 0160-examples.js |
| openExamples | 12006 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 12040 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 12075 | 7 | — | 0170-catalogs.js |
| catName | 12119 | 1 | — | 0170-catalogs.js |
| openCatalog | 12238 | 73 | — | 0170-catalogs.js |
| catalogRow | 12311 | 32 | — | 0170-catalogs.js |
| functionTemplate | 12345 | 11 | — | 0170-catalogs.js |
| useItem | 12356 | 5 | — | 0170-catalogs.js |
| unitText | 12398 | 5 | — | 0170-catalogs.js |
| loadSugData | 12403 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12410 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12438 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12454 | 15 | — | 0170-catalogs.js |
| unitsIn | 12471 | 14 | — | 0170-catalogs.js |
| unitNote | 12485 | 1 | — | 0170-catalogs.js |
| conversionChips | 12501 | 13 | — | 0170-catalogs.js |
| nameChips | 12516 | 40 | — | 0170-catalogs.js |
| unitCategory | 12557 | 4 | — | 0170-catalogs.js |
| showSuggest | 12561 | 11 | — | 0170-catalogs.js |
| applySuggest | 12573 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12594 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12636 | 62 | — | 0170-catalogs.js |
| argContext | 12703 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12721 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12757 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12785 | 1 | — | 0180-plot.js |
| topParts | 12787 | 12 | — | 0180-plot.js |
| topEquals | 12800 | 9 | — | 0180-plot.js |
| lineItems | 12812 | 28 | — | 0180-plot.js |
| equal2dKey | 12844 | 1 | — | 0180-plot.js |
| equal2dFor | 12845 | 9 | — | 0180-plot.js |
| plotItems | 12854 | 7 | — | 0180-plot.js |
| itemDefines | 12864 | 1 | — | 0180-plot.js |
| boxKind | 12878 | 1 | — | 0180-plot.js |
| tRange | 12880 | 1 | — | 0180-plot.js |
| sampleCurve | 12882 | 27 | — | 0180-plot.js |
| marchCells | 12911 | 48 | — | 0180-plot.js |
| gridAxis | 12959 | 1 | — | 0180-plot.js |
| computeImplicit | 12961 | 50 | — | 0180-plot.js |
| implicitWindow | 13012 | 8 | — | 0180-plot.js |
| shownExpr | 13023 | 1 | — | 0180-plot.js |
| setItems | 13024 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 13065 | 1 | — | 0190-sliders.js |
| sliderLetters | 13067 | 13 | — | 0190-sliders.js |
| withSliders | 13081 | 4 | — | 0190-sliders.js |
| sliderOf | 13088 | 9 | — | 0190-sliders.js |
| sliderSet | 13097 | 5 | — | 0190-sliders.js |
| sliderValues | 13102 | 5 | — | 0190-sliders.js |
| sliderShown | 13107 | 1 | — | 0190-sliders.js |
| sliderBox | 13110 | 125 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13236 | 22 | — | 0190-sliders.js |
| sliderGif | 13260 | 39 | — | 0190-sliders.js |
| frameWithBand | 13300 | 12 | — | 0190-sliders.js |
| closedCurve | 13314 | 6 | — | 0190-sliders.js |
| selfCrossings | 13326 | 35 | — | 0190-sliders.js |
| crossesItself | 13361 | 38 | — | 0190-sliders.js |
| overlapShare | 13402 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13438 | 1 | — | 0190-sliders.js |
| curveValue | 13439 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13455 | 23 | — | 0190-sliders.js |
| computeCurves | 13478 | 12 | — | 0190-sliders.js |
| curvesBox | 13491 | 8 | — | 0190-sliders.js |
| drawCurves | 13499 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13519 | 10 | — | 0190-sliders.js |
| openPlot | 13529 | 204 | — | 0190-sliders.js |
| openPlotWith | 13741 | 30 | — | 0190-sliders.js |
| askEngine | 13777 | 4 | — | 0190-sliders.js |
| numValue | 13785 | 5 | — | 0190-sliders.js |
| exactText | 13791 | 4 | — | 0190-sliders.js |
| withoutC | 13798 | 8 | — | 0190-sliders.js |
| applyPending | 13807 | 45 | — | 0190-sliders.js |
| compute | 13852 | 98 | — | 0190-sliders.js |
| autoView | 13950 | 50 | — | 0190-sliders.js |
| ctlRoom | 14001 | 4 | — | 0190-sliders.js |
| withoutRoom | 14006 | 5 | — | 0190-sliders.js |
| gifRoom | 14012 | 5 | — | 0190-sliders.js |
| niceStep | 14017 | 6 | — | 0190-sliders.js |
| engineNum | 14024 | 3 | — | 0190-sliders.js |
| fmt | 14028 | 7 | — | 0190-sliders.js |
| gridValues | 14037 | 8 | — | 0190-sliders.js |
| viewOk | 14046 | 4 | — | 0190-sliders.js |
| draw | 14050 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14161 | 27 | — | 0190-sliders.js |
| shortValue | 14190 | 10 | — | 0190-sliders.js |
| zoom | 14200 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14231 | 134 | — | 0190-sliders.js |
| showPoint | 14365 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14391 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14439 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14440 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14445 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14461 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14465 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14466 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14481 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14510 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14520 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14541 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14593 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14597 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14598 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14600 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14604 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14615 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14626 | 6 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14637 | 23 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14662 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14677 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14698 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14705 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14712 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14731 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14749 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14751 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14764 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14791 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14793 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14798 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14811 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14819 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14821 | 6 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14840 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14863 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14869 | 6 | — | 0220-only-where-the-functions.js |
| realEdge | 14877 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14896 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 14927 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14939 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 14952 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 14954 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 14959 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 14965 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14966 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14968 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14969 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14976 | 15 | — | 0220-only-where-the-functions.js |
| curveLength | 14994 | 24 | — | 0220-only-where-the-functions.js |
| computeLength | 15021 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 15089 | 62 | — | 0230-area.js |
| syncAreaBox | 15152 | 8 | — | 0230-area.js |
| setAreaOpen | 15162 | 11 | — | 0230-area.js |
| revToggled | 15175 | 11 | — | 0230-area.js |
| revFailed | 15194 | 6 | — | 0230-area.js |
| revLit | 15200 | 1 | — | 0230-area.js |
| revTo3d | 15201 | 25 | — | 0230-area.js |
| revHint | 15228 | 13 | — | 0230-area.js |
| revReady | 15243 | 7 | — | 0230-area.js |
| buildShapes | 15254 | 27 | — | 0230-area.js |
| buildShapes2d | 15281 | 1 | — | 0230-area.js |
| drawShape2d | 15284 | 10 | — | 0230-area.js |
| areaFunctionsChanged | 15295 | 23 | — | 0230-area.js |
| areaG | 15318 | 1 | — | 0230-area.js |
| areaTyped | 15322 | 1 | — | 0230-area.js |
| areaPairChanged | 15323 | 69 | — | 0230-area.js |
| areaEdgeMoved | 15395 | 16 | — | 0230-area.js |
| findCrossings | 15415 | 34 | — | 0230-area.js |
| crossingsOver | 15452 | 12 | — | 0230-area.js |
| niceNumber | 15466 | 14 | — | 0230-area.js |
| short | 15480 | 1 | — | 0230-area.js |
| numberPart | 15482 | 4 | — | 0230-area.js |
| splitRoots | 15487 | 8 | — | 0230-area.js |
| computeArea | 15498 | 11 | — | 0230-area.js |
| areaKey | 15510 | 4 | — | 0230-area.js |
| showAreaMode | 15514 | 7 | — | 0230-area.js |
| setAreaMode | 15521 | 11 | — | 0230-area.js |
| revealArea | 15533 | 9 | — | 0230-area.js |
| computeAreaOnly | 15543 | 75 | — | 0230-area.js |
| seriesY | 15620 | 11 | — | 0230-area.js |
| drawArea | 15631 | 88 | — | 0230-area.js |
| fmtK | 15720 | 5 | — | 0230-area.js |
| revState | 15726 | 4 | — | 0230-area.js |
| revUndoable | 15730 | 12 | — | 0230-area.js |
| revRestore | 15742 | 7 | — | 0230-area.js |
| revOpen | 15750 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15769 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15770 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15772 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15777 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15789 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15792 | 10 | — | 0240-solids-of-revolution.js |
| revCuts | 15806 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15840 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15847 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15855 | 19 | — | 0240-solids-of-revolution.js |
| revConst | 15875 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15885 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15889 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15944 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15946 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 16084 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 16111 | 78 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16192 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 16336 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16368 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16381 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16397 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16398 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16400 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16412 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16425 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16432 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16436 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16447 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16653 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16670 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16836 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16854 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16857 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16881 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16901 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16908 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16933 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16946 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 17012 | 112 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 17126 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17161 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17174 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17204 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17226 | 1 | — | 0260-volume.js |
| shapeTo3d | 17228 | 7 | — | 0260-volume.js |
| buildVolume3d | 17235 | 143 | — | 0260-volume.js |
| volumeAuto | 17380 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17392 | 6 | — | 0260-volume.js |
| drawSphere | 17400 | 25 | — | 0260-volume.js |
| clearVolume | 17426 | 8 | — | 0260-volume.js |
| setVolumeShade | 17436 | 15 | — | 0260-volume.js |
| solidNow | 17459 | 7 | — | 0260-volume.js |
| showSolidValues | 17466 | 17 | — | 0260-volume.js |
| solidRefresh | 17484 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17489 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17496 | 30 | — | 0260-volume.js |
| volumeSetup | 17527 | 10 | — | 0260-volume.js |
| realRegion | 17547 | 10 | — | 0260-volume.js |
| findRealRegion | 17557 | 58 | — | 0260-volume.js |
| signChanges | 17616 | 9 | — | 0260-volume.js |
| polar | 17625 | 1 | — | 0260-volume.js |
| regionExpr | 17628 | 6 | — | 0260-volume.js |
| regionNumeric | 17636 | 10 | — | 0260-volume.js |
| regionDigits | 17647 | 1 | — | 0260-volume.js |
| regionExact | 17653 | 1 | — | 0260-volume.js |
| regionIntegral | 17656 | 9 | — | 0260-volume.js |
| aboutValue | 17666 | 1 | — | 0260-volume.js |
| computeVolume | 17669 | 32 | — | 0260-volume.js |
| encOffer | 17704 | 9 | — | 0260-volume.js |
| computeSurface | 17715 | 64 | — | 0260-volume.js |
| encD | 17802 | 1 | — | 0260-volume.js |
| encGrid | 17804 | 5 | — | 0260-volume.js |
| encParts | 17810 | 22 | — | 0260-volume.js |
| encEdge | 17834 | 14 | — | 0260-volume.js |
| nearSimples | 17849 | 12 | — | 0260-volume.js |
| nearSimple | 17861 | 1 | — | 0260-volume.js |
| shiftSq | 17863 | 1 | — | 0260-volume.js |
| encValues | 17865 | 1 | — | 0260-volume.js |
| encRound | 17867 | 39 | — | 0260-volume.js |
| encRect | 17908 | 33 | — | 0260-volume.js |
| encSum | 17943 | 28 | — | 0260-volume.js |
| encNumeric | 17973 | 6 | — | 0260-volume.js |
| encText | 17980 | 12 | — | 0260-volume.js |
| encExpr | 17994 | 13 | — | 0260-volume.js |
| encIntegral | 18009 | 20 | — | 0260-volume.js |
| encRegion | 18032 | 34 | — | 0260-volume.js |
| computeEnclosed | 18067 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18157 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18158 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18171 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18183 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18204 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18206 | 97 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18305 | 69 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18377 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18394 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18394 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18396 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18403 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18418 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18426 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18432 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18466 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18476 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18488 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18572 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18578 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18587 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18660 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18662 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18671 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18696 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18727 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18793 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18813 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18826 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18837 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18838 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18844 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18894 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18895 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18901 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18925 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18934 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18965 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18972 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18975 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18982 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 19000 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 19004 | 14 | — | 0290-3d-plot-1.js |
| keptLines | 19028 | 6 | — | 0290-3d-plot-1.js |
| viridis | 19035 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 19040 | 1 | — | 0290-3d-plot-1.js |
| build3d | 19041 | 183 | — | 0290-3d-plot-1.js |
| zRange3d | 19225 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19238 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19288 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19296 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19312 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19346 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19364 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19365 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19372 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19378 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19390 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19395 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19410 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19429 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19450 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19500 | 10 | — | 0290-3d-plot-1.js |
| labText | 19511 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19514 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19515 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19526 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19541 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19546 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19565 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19580 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19609 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19611 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19613 | 1 | — | 0290-3d-plot-1.js |
| digits | 19615 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19625 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19629 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19636 | 29 | — | 0290-3d-plot-1.js |
| digText | 19666 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19675 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19677 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19679 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19683 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19695 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19775 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19784 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19800 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19807 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 19980 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 20007 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 20036 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 20057 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 20069 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 20082 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 20095 | 56 | — | 0290-3d-plot-1.js |
| batchOf | 20155 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20158 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20187 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20265 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20296 | 35 | — | 0290-3d-plot-1.js |
| refineMirrored | 20338 | 38 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20384 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20391 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20397 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20406 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20411 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20417 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20418 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20419 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20423 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20424 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20425 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20433 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20485 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20509 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20566 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20596 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20627 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20651 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20658 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20713 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20720 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20931 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20950 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20993 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20996 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20997 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20999 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 21003 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 21009 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 21124 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21173 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21193 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21328 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21341 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21398 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21519 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21684 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21727 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21927 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21948 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21950 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21961 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21980 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 22011 | 1 | — | 0310-3d-plot-3.js |
| pp | 22013 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 22016 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 22023 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 22033 | 5 | — | 0310-3d-plot-3.js |
| earClip | 22040 | 32 | — | 0310-3d-plot-3.js |
| revolve | 22078 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 22118 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 22126 | 5 | — | 0310-3d-plot-3.js |
| extrude | 22133 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22163 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22165 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22172 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22189 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22203 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22278 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22393 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22463 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22492 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22545 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22570 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22629 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22641 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22893 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22897 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23680 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23693 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23714 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23745 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23965 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23966 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23968 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23977 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23978 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23980 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23983 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23984 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23990 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 24001 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 24002 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 24015 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 24048 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 24062 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 24082 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 24105 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 24129 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 24150 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24165 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24185 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24211 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24221 | 22 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24244 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24257 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24283 | 520 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24813 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24819 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24821 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24840 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24898 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24902 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24908 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24916 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24928 | 196 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 25131 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 25134 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 25137 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 25138 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 25139 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25165 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25172 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25184 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25193 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25213 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25236 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25242 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25246 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25265 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25303 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25347 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25381 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25383 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25384 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25390 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25392 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25404 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25417 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25429 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25440 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25459 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25472 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25494 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25501 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25513 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25518 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25563 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25591 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25606 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25643 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25711 | 212 | — | 0370-volume-from-measured-values.js |
| showSphere | 25924 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25949 | 14 | — | 0380-user-definitions.js |
| noteNames | 25964 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25980 | 26 | — | 0380-user-definitions.js |
| renameDef | 26010 | 9 | — | 0380-user-definitions.js |
| deletedNotSaved | 26019 | 1 | — | 0380-user-definitions.js |
| openDefs | 26020 | 146 | — | 0380-user-definitions.js |
| updateVarsBtn | 26167 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26175 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26194 | 9 | — | 0390-exchange-rates.js |
| openRates | 26203 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26237 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26247 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26248 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26257 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26268 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26278 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26322 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26343 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26355 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26368 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26381 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26382 | 28 | — | 0400-history-search-selection.js |
| selKey | 26415 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26416 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26440 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26465 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26473 | 24 | — | 0400-history-search-selection.js |
| valueNumber | 26501 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26509 | 12 | — | 0400-history-search-selection.js |
| selMore | 26521 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26594 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26599 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26611 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26612 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26628 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26637 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26662 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26687 | 12 | — | 0410-memory-keys.js |
| showMemory | 26699 | 6 | — | 0410-memory-keys.js |
| memOp | 26711 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26728 | 3 | — | 0410-memory-keys.js |
| memAdd | 26731 | 14 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26781 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26798 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26808 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26814 | 5 | — | 0420-what-is-new.js |
| closeNews | 26821 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26822 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26867 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26890 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26891 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26894 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26905 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26907 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26936 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26946 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26951 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26960 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 27010 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 27012 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 27028 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 27037 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 27046 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 27064 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 27086 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 27104 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 27113 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 27130 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 27133 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 27139 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 27148 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27158 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27169 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27193 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27214 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27215 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27229 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27235 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27241 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27256 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27360 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27367 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27395 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27401 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27410 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27417 | 4 | — | 0440-everyday-calculations.js |
| decOf | 27426 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27431 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27436 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27437 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27438 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27447 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27452 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27463 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27470 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27494 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27497 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27514 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27545 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27552 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27555 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27558 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27562 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27573 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27592 | 217 | — | 0440-everyday-calculations.js |
| showTable | 27811 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27829 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27831 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27839 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27842 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27851 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27858 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27865 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27893 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27894 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27898 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27910 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27924 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27986 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 28019 | 81 | — | 0440-everyday-calculations.js |
| splitExact | 28108 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 28121 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 28154 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 28217 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28219 | 30 | — | 0440-everyday-calculations.js |
| investLine | 28255 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28262 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28264 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28265 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28267 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28267 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 28268 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28270 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28272 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 28273 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28276 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28280 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28280 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28282 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28283 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28284 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28286 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28288 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 28301 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 28307 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28310 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28311 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28315 | 59 | — | 0445-everyday-calculations-2.js |
| buyLine | 28376 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28386 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28396 | 97 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28499 | 73 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28574 | 48 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28624 | 72 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28697 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 28737 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28742 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28748 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28806 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28813 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28815 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28835 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28836 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28837 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28839 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28842 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28843 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28889 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28904 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28908 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28914 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28920 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28966 | 1 | — | 0450-conversion.js |
| fuelFrom | 28967 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28970 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28989 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28991 | 5 | — | 0460-statistics-1.js |
| statNum | 28997 | 12 | — | 0460-statistics-1.js |
| statNumAll | 29012 | 5 | — | 0460-statistics-1.js |
| statVal | 29021 | 4 | — | 0460-statistics-1.js |
| statPlain | 29033 | 3 | — | 0460-statistics-1.js |
| statTextTo | 29044 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 29056 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 29068 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 29081 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 29088 | 4 | — | 0460-statistics-1.js |
| statMedian | 29098 | 1 | — | 0460-statistics-1.js |
| statSum | 29102 | 5 | — | 0460-statistics-1.js |
| statOne | 29108 | 17 | — | 0460-statistics-1.js |
| allSame | 29128 | 1 | — | 0460-statistics-1.js |
| statLine | 29131 | 17 | — | 0460-statistics-1.js |
| statR2 | 29150 | 10 | — | 0460-statistics-1.js |
| statModels | 29161 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29280 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29290 | 14 | — | 0460-statistics-1.js |
| slipKey | 29332 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29334 | 155 | — | 0460-statistics-1.js |
| importDecode | 29504 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29521 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29542 | 7 | — | 0460-statistics-1.js |
| importParse | 29550 | 33 | — | 0460-statistics-1.js |
| importFailText | 29583 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29594 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29609 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29684 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29708 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29714 | 2 | — | 0460-statistics-1.js |
| noteWord | 29718 | 1 | — | 0460-statistics-1.js |
| noteUses | 29720 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29734 | 671 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30410 | 9 | — | 0460-statistics-1.js |
| DISTS | 30420 | 7 | — | 0460-statistics-1.js |
| distCheck | 30429 | 7 | — | 0460-statistics-1.js |
| distPdf | 30437 | 14 | — | 0460-statistics-1.js |
| distMoments | 30472 | 7 | — | 0470-statistics-2.js |
| distRange | 30479 | 8 | — | 0470-statistics-2.js |
| distExpr | 30493 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30510 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30553 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30581 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30597 | 8 | — | 0470-statistics-2.js |
| tickNum | 30605 | 1 | — | 0470-statistics-2.js |
| binStep | 30609 | 10 | — | 0470-statistics-2.js |
| statPoly | 30620 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30641 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30643 | 1 | — | 0470-statistics-2.js |
| statsNow | 30649 | 1 | — | 0470-statistics-2.js |
| statsWith | 30656 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30668 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30691 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30705 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31443 | 179 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31828 | 1 | — | 0480-tools-1.js |
| toolMatches | 31829 | 6 | — | 0480-tools-1.js |
| toolTexts | 31840 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31853 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31862 | 4 | — | 0480-tools-1.js |
| toolMoment | 31871 | 1 | — | 0480-tools-1.js |
| toolCopy | 31872 | 1 | — | 0480-tools-1.js |
| toolKeep | 31873 | 1 | — | 0480-tools-1.js |
| toolMemo | 31875 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31876 | 1 | — | 0480-tools-1.js |
| itApi | 31877 | 8 | — | 0480-tools-1.js |
| loadCAD | 31886 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31892 | 4 | — | 0480-tools-1.js |
| cadApi | 31896 | 12 | — | 0480-tools-1.js |
| openCAD | 31908 | 4 | — | 0480-tools-1.js |
| pickCad | 31914 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31939 | 8 | — | 0480-tools-1.js |
| cadArrived | 31947 | 26 | — | 0480-tools-1.js |
| loadAR | 31974 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31977 | 4 | — | 0480-tools-1.js |
| arApi | 31983 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31990 | 3 | — | 0480-tools-1.js |
| loadTech | 31996 | 4 | — | 0480-tools-1.js |
| jsonOf | 32000 | 1 | — | 0480-tools-1.js |
| techApi | 32001 | 23 | — | 0480-tools-1.js |
| openTech | 32024 | 3 | — | 0480-tools-1.js |
| addToolLine | 32029 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 32043 | 1 | — | 0480-tools-1.js |
| itKindOf | 32048 | 15 | — | 0480-tools-1.js |
| itWork | 32063 | 4 | — | 0480-tools-1.js |
| itPreview | 32068 | 8 | — | 0480-tools-1.js |
| itCommit | 32077 | 8 | — | 0480-tools-1.js |
| updateItBand | 32088 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 32104 | 3 | — | 0480-tools-1.js |
| useTool | 32107 | 11 | — | 0480-tools-1.js |
| toolRow | 32118 | 5 | — | 0480-tools-1.js |
| openTools | 32123 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32189 | 2 | — | 0480-tools-1.js |
| PV | 32192 | 23 | — | 0480-tools-1.js |
| PHYS | 32217 | 144 | — | 0480-tools-1.js |
| sigDigits | 32362 | 8 | — | 0480-tools-1.js |
| sigRound | 32372 | 13 | — | 0480-tools-1.js |
| unitShow | 32386 | 1 | — | 0480-tools-1.js |
| supNum | 32387 | 1 | — | 0480-tools-1.js |
| unitDim | 32390 | 8 | — | 0480-tools-1.js |
| physValue | 32400 | 14 | — | 0480-tools-1.js |
| physParse | 32415 | 6 | — | 0480-tools-1.js |
| physSolve | 32422 | 41 | — | 0480-tools-1.js |
| openPhysicsTool | 32463 | 193 | — | 0480-tools-1.js |
| PR_UNITS | 32664 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32665 | 1 | — | 0480-tools-1.js |
| prRng | 32668 | 5 | — | 0480-tools-1.js |
| prGcd | 32673 | 1 | — | 0480-tools-1.js |
| prQ | 32674 | 1 | — | 0480-tools-1.js |
| prQtext | 32675 | 1 | — | 0480-tools-1.js |
| prPoly | 32678 | 9 | — | 0480-tools-1.js |
| prMake | 32688 | 75 | — | 0480-tools-1.js |
| prSteps | 32764 | 1 | — | 0480-tools-1.js |
| prAsk | 32765 | 6 | — | 0480-tools-1.js |
| prAnswer | 32772 | 8 | — | 0480-tools-1.js |
| prParts | 32781 | 7 | — | 0480-tools-1.js |
| prJudge | 32789 | 23 | — | 0480-tools-1.js |
| prHint | 32813 | 11 | — | 0480-tools-1.js |
| prRedo | 32824 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32825 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32826 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32830 | 2 | — | 0480-tools-1.js |
| prIsIT | 32832 | 1 | — | 0480-tools-1.js |
| prSub | 32833 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32834 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32835 | 76 | — | 0480-tools-1.js |
| prAskIT | 32911 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32937 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32949 | 18 | — | 0480-tools-1.js |
| prHintIT | 32968 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32996 | 32 | — | 0480-tools-1.js |
| itGoName | 33144 | 6 | — | 0490-tools-2.js |
| itGo | 33150 | 4 | — | 0490-tools-2.js |
| itIndexInto | 33155 | 23 | — | 0490-tools-2.js |
| openITIndex | 33178 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33192 | 13 | — | 0490-tools-2.js |
| prPrint | 33205 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33215 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33325 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33409 | 1 | — | 0490-tools-2.js |
| cardOf | 33418 | 1 | — | 0490-tools-2.js |
| levelName | 33419 | 1 | — | 0490-tools-2.js |
| openLearn | 33420 | 30 | — | 0490-tools-2.js |
| cardGraph | 33451 | 34 | — | 0490-tools-2.js |
| cardExample | 33489 | 18 | — | 0490-tools-2.js |
| cardSection | 33507 | 1 | — | 0490-tools-2.js |
| symLearned | 33524 | 1 | — | 0490-tools-2.js |
| symDictInto | 33525 | 26 | — | 0490-tools-2.js |
| symExample | 33555 | 7 | — | 0490-tools-2.js |
| symSlider | 33563 | 25 | — | 0490-tools-2.js |
| openSymCard | 33589 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33616 | 33 | — | 0490-tools-2.js |
| openCard | 33650 | 34 | — | 0490-tools-2.js |
| autoArgs | 33685 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33695 | 27 | — | 0490-tools-2.js |
| keyWhere | 33726 | 8 | — | 0490-tools-2.js |
| howShown | 33734 | 1 | — | 0490-tools-2.js |
| howGo | 33735 | 1 | — | 0490-tools-2.js |
| howRow | 33736 | 9 | — | 0490-tools-2.js |
| cardForLine | 33746 | 24 | — | 0490-tools-2.js |
| cardKeys | 33771 | 1 | — | 0490-tools-2.js |
| cardHow | 33776 | 7 | — | 0490-tools-2.js |
| lsE | 33784 | 1 | — | 0490-tools-2.js |
| lsS | 33785 | 1 | — | 0490-tools-2.js |
| lessonFill | 33796 | 10 | — | 0490-tools-2.js |
| prHow | 33807 | 1 | — | 0490-tools-2.js |
| unitSheet | 33810 | 10 | — | 0490-tools-2.js |
| newestLine | 33823 | 1 | — | 0490-tools-2.js |
| openToolId | 33824 | 1 | — | 0490-tools-2.js |
| open3dTry | 33825 | 7 | — | 0490-tools-2.js |
| needLine | 33832 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33833 | 36 | — | 0490-tools-2.js |
| openAppCard | 33869 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33888 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33893 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33901 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33913 | 8 | — | 0500-lists.js |
| openLists | 33921 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33931 | 49 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33997 | 2 | — | 0510-result-actions.js |
| copyActs | 33999 | 1 | — | 0510-result-actions.js |
| valueSheet | 34000 | 6 | — | 0510-result-actions.js |
| resultSheet | 34014 | 11 | — | 0510-result-actions.js |
| shownToEngine | 34027 | 7 | — | 0510-result-actions.js |
| keepResult | 34041 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34214 | 205 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34419 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 34456 | 11 | — | 0520-settings.js |
| fitBar | 34473 | 8 | — | 0520-settings.js |
| fitEntry | 34491 | 12 | — | 0520-settings.js |
| setPrecisionNow | 34507 | 10 | — | 0520-settings.js |
| precisionSheet | 34518 | 14 | — | 0520-settings.js |
| cycle | 34532 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 34558 | 5 | — | 0530-about.js |
| shareApp | 34564 | 6 | — | 0530-about.js |
| sendFeedback | 34572 | 9 | — | 0530-about.js |
| openAbout | 34581 | 51 | — | 0530-about.js |
| loadLicenses | 34633 | 10 | — | 0530-about.js |
| openLicenses | 34643 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34673 | 1 | — | 0540-pro.js |
| proPrompt | 34679 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34716 | 5 | — | 0540-pro.js |
| openTerms | 34724 | 1 | — | 0540-pro.js |
| cautionLine | 34730 | 4 | — | 0540-pro.js |
| joinSentences | 34735 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34740 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34752 | 1 | — | 0540-pro.js |
| PRO_LINE | 34754 | 24 | — | 0540-pro.js |
| PRO_INFO | 34779 | 32 | — | 0540-pro.js |
| proFeatures | 34815 | 7 | — | 0540-pro.js |
| proIco | 34845 | 6 | — | 0540-pro.js |
| freeFeatures | 34852 | 6 | — | 0540-pro.js |
| openPro | 34858 | 7 | — | 0540-pro.js |
| proStrip | 34869 | 18 | — | 0540-pro.js |
| fillPro | 34887 | 78 | — | 0540-pro.js |
| buyPro | 34965 | 4 | — | 0540-pro.js |
| restorePro | 34969 | 5 | — | 0540-pro.js |
| proChanged | 34975 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34991 | 30 | — | 0550-export.js |
| plainNumber | 35026 | 4 | — | 0550-export.js |
| clearHistImport | 35038 | 4 | histImport | 0550-export.js |
| importHistory | 35042 | 6 | histImport | 0550-export.js |
| csvContext | 35063 | 6 | — | 0550-export.js |
| readContext | 35069 | 13 | — | 0550-export.js |
| mapSnapshot | 35082 | 1 | — | 0550-export.js |
| fitFormOk | 35087 | 1 | — | 0550-export.js |
| histArith | 35093 | 28 | — | 0550-export.js |
| histValueOk | 35121 | 1 | — | 0550-export.js |
| histDec | 35129 | 1 | — | 0550-export.js |
| histKindCell | 35137 | 1 | — | 0550-export.js |
| histValueCell | 35144 | 1 | — | 0550-export.js |
| histSolFits | 35147 | 9 | — | 0550-export.js |
| histValueFits | 35159 | 21 | — | 0550-export.js |
| histToolFromFile | 35184 | 15 | — | 0550-export.js |
| histKeyExpr | 35200 | 1 | — | 0550-export.js |
| histFromComma | 35202 | 7 | — | 0550-export.js |
| histFromFile | 35213 | 6 | — | 0550-export.js |
| histExprFromFile | 35222 | 4 | — | 0550-export.js |
| histMinute | 35228 | 1 | — | 0550-export.js |
| histFileSame | 35241 | 23 | — | 0550-export.js |
| histAnswerKey | 35267 | 6 | — | 0550-export.js |
| histSameLine | 35276 | 2 | — | 0550-export.js |
| renumberRead | 35282 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35297 | 6 | — | 0550-export.js |
| parseHistoryFile | 35304 | 91 | — | 0550-export.js |
| histCsvKey | 35420 | 1 | — | 0550-export.js |
| readHistoryFile | 35429 | 85 | histPinned | 0550-export.js |
| historyFileText | 35518 | 1 | — | 0550-export.js |
| exportHistory | 35521 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35552 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35557 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35565 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35575 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35581 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35590 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35608 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35638 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35661 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35668 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35703 | 7 | — | 0570-back-pause.js |
| resetKeys | 35714 | 5 | — | 0570-back-pause.js |
| resetSheet | 35719 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35744 | 12 | — | 0570-back-pause.js |
| undoReady | 35758 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35762 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35764 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35767 | 7 | — | 0570-back-pause.js |
| resetAll | 35774 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35804 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35813 | 23 | — | 0570-back-pause.js |
| defsOf | 35836 | 1 | — | 0570-back-pause.js |
| namesGone | 35838 | 10 | — | 0570-back-pause.js |
| putBackLater | 35851 | 7 | — | 0570-back-pause.js |
| lostSheet | 35860 | 10 | — | 0570-back-pause.js |
| resetUndo | 35870 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35931 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35940 | 4 | — | 0570-back-pause.js |
| plainObj | 35944 | 1 | — | 0570-back-pause.js |
| keptInner | 35946 | 1 | — | 0570-back-pause.js |
| nameOk | 35948 | 1 | — | 0570-back-pause.js |
| textOk | 35949 | 1 | — | 0570-back-pause.js |
| defVarOk | 35950 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35951 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35954 | 2 | — | 0570-back-pause.js |
| backupValue | 35957 | 56 | — | 0570-back-pause.js |
| backupCheck | 36016 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 36065 | 4 | — | 0570-back-pause.js |
| utf8Size | 36090 | 10 | — | 0570-back-pause.js |
| megabytes | 36100 | 1 | — | 0570-back-pause.js |
| groupedInt | 36101 | 1 | — | 0570-back-pause.js |
| backupOver | 36103 | 35 | — | 0570-back-pause.js |
| backupData | 36139 | 24 | — | 0570-back-pause.js |
| backupExport | 36163 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36200 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36214 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36232 | 13 | — | 0570-back-pause.js |
| backupArrived | 36246 | 7 | — | 0570-back-pause.js |
| backupSheet | 36254 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36284 | 1 | — | 0570-back-pause.js |
| defineEach | 36286 | 12 | — | 0570-back-pause.js |
| backupApply | 36298 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 36349 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36350 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36383 | 3 | — | 0580-boot.js |
| activeSkin | 36386 | 1 | — | 0580-boot.js |
| skinFace | 36388 | 6 | — | 0580-boot.js |
| openSettingAt | 36395 | 8 | — | 0580-boot.js |
| openThemes | 36404 | 5 | — | 0580-boot.js |
| closeSkinTip | 36414 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36415 | 21 | skinTip | 0580-boot.js |
| tellBars | 36439 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36449 | 7 | — | 0580-boot.js |
| addKeyHint | 36457 | 4 | — | 0580-boot.js |
| syncKeyHints | 36461 | 6 | — | 0580-boot.js |
| fitKeyHints | 36469 | 13 | — | 0580-boot.js |
| applyTheme | 36483 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36514 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36538 | 20 | — | 0580-boot.js |
| chooseLanguage | 36561 | 5 | — | 0580-boot.js |
| langAutoLabel | 36567 | 5 | — | 0580-boot.js |
| langAutoNote | 36572 | 1 | — | 0580-boot.js |
| setLanguage | 36573 | 25 | — | 0580-boot.js |
| boot | 36622 | 28 | — | 0580-boot.js |
| startupMark | 36655 | 8 | — | 0580-boot.js |
| startEngine | 36663 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
