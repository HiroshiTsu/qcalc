# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 38,879、ページの関数の一番上の関数 1,776、共有の変数（let）123。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 24498 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 32583 | 746 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 31594 | 689 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 25915 | 533 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5662 | 271 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 24242 | 251 | 3D plot | 0310-3d-plot-3.js |
| buildConverter | 33475 | 247 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openSections | 27364 | 222 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 29397 | 220 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 14581 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 36317 | 208 | settings | 0520-settings.js |
| curveSolidShape | 17944 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 26574 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23327 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9589 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 20633 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 34612 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22320 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21405 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18167 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 23119 | 161 | 3D plot | 0300-3d-plot-2.js |
| applyHistEdit | 12022 | 160 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| notePasteRead | 31192 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 27736 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 18731 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 34309 | 146 | tools | 0480-tools-1.js |
| revShells | 17423 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 17687 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 4990 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15285 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12191 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1844 | 7 | 10 | addToolLine, commitWork, keepResultLine, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2839 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 29634 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1666 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11331 | 40 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1851 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2344 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 27917 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8705 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2806 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 28030 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 31466 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1848 | 57 | 2 | keepLine, releaseKept |
| histSel | 1826 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1853 | 8 | 2 | liveCell, liveCellOff |
| page | 2135 | 7 | 2 | setPage, settingsChanged |
| sugData | 13333 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1828 | 5 | 2 | memAdd, memOp |
| backupTip | 38506 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1826 | 4 | 2 | closeNews, showNews |
| fromBand | 1854 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5591 | 4 | 2 | commit, commitWork |
| ansLater | 567 | 3 | 2 | ansAgain, ansBack |
| committing | 5591 | 3 | 2 | commit, commitWork |
| skinTip | 38571 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 347 | 2 | 2 | hideToast, toast |
| histQuery | 1826 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1853 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1924 | 2 | 2 | autoFold, foldKeys |
| refitT | 837 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 918 | 1 | 2 | openSettings, saveSettings |
| livePending | 1852 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5591 | 1 | 2 | commitWork, startEngine |
| nextOpts | 12680 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13333 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 37209 | 1 | 2 | clearHistImport, importHistory |
| S | 886 | 81 | 1 | openSettings |
| NF | 950 | 46 | 1 | applyNumFmt |
| commaMode | 950 | 30 | 1 | applyNumFmt |
| engineReady | 3552 | 11 | 1 | startEngine |
| ansNos | 1684 | 10 | 1 | setAnsNos |
| PRO | 1229 | 6 | 1 | proChanged |
| keysFolded | 2388 | 6 | 1 | foldKeys |
| rpnKeys | 2299 | 5 | 1 | buildKeypad |
| dualKeys | 2344 | 5 | 1 | applyDualKeys |
| histTouching | 1867 | 4 | 1 | histTouchEnd |
| digitsSeen | 28819 | 4 | 1 | digitsMark |
| histReveal | 1857 | 3 | 1 | revealHistLine |
| pinch | 1984 | 3 | 1 | bindPinch |
| engineName | 36723 | 3 | 1 | startEngine |
| ansFromPage | 577 | 2 | 1 | setAnsFromPage |
| liveRes | 1852 | 2 | 1 | showPreview |
| progEl | 2516 | 2 | 1 | progBand |
| rpnEl | 2716 | 2 | 1 | rpnPaint |
| previewTimer | 3552 | 2 | 1 | exprChanged |
| busyTimer | 5591 | 2 | 1 | commitWork |
| flashTimer | 5956 | 2 | 1 | flashRecorded |
| iRad | 15691 | 2 | 1 | computeCurveSolid |
| heldTimer | 378 | 1 | 1 | heldNote |

## 部分ごとの関数


### helpers

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| tr | 337 | 1 | — | 0020-helpers.js |
| trf | 340 | 1 | — | 0020-helpers.js |
| vibrate | 345 | 1 | — | 0020-helpers.js |
| toast | 350 | 10 | toastTimer | 0020-helpers.js |
| heldNote | 379 | 5 | heldTimer | 0020-helpers.js |
| hideToast | 384 | 7 | toastTimer | 0020-helpers.js |
| copyText | 393 | 4 | — | 0020-helpers.js |
| openUrl | 397 | 4 | — | 0020-helpers.js |
| manualLang | 411 | 1 | — | 0020-helpers.js |
| manualUrl | 412 | 1 | — | 0020-helpers.js |
| manualPdf | 413 | 1 | — | 0020-helpers.js |
| loadManual | 414 | 11 | — | 0020-helpers.js |
| openManualWeb | 426 | 4 | — | 0020-helpers.js |
| openManual | 431 | 13 | — | 0020-helpers.js |
| renderManual | 444 | 33 | — | 0020-helpers.js |
| manualGo | 477 | 6 | — | 0020-helpers.js |

### bridge

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| pass | 535 | 1 | — | 0030-bridge.js |
| setAnsFromPage | 583 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 815 | 1 | — | 0040-settings.js |
| clampText | 816 | 1 | — | 0040-settings.js |
| textFactor | 817 | 1 | — | 0040-settings.js |
| textScale | 818 | 1 | — | 0040-settings.js |
| histScale | 819 | 1 | — | 0040-settings.js |
| wrapMode | 827 | 1 | — | 0040-settings.js |
| wrapChars | 828 | 1 | — | 0040-settings.js |
| applyWrap | 829 | 5 | — | 0040-settings.js |
| applyTextSize | 838 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 854 | 5 | refitT | 0040-settings.js |
| setTextFactor | 861 | 8 | — | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 932 | 4 | — | 0050-number-format.js |
| localeFormat | 939 | 11 | — | 0050-number-format.js |
| groupLike | 957 | 14 | — | 0050-number-format.js |
| applyNumFmt | 972 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 1004 | 14 | — | 0050-number-format.js |
| isDigit | 1018 | 1 | — | 0050-number-format.js |
| ungroupDots | 1024 | 5 | — | 0050-number-format.js |
| unApart | 1032 | 1 | — | 0050-number-format.js |
| toInternal | 1033 | 12 | — | 0050-number-format.js |
| basedPoint | 1046 | 1 | — | 0050-number-format.js |
| toDisplay | 1051 | 1 | — | 0050-number-format.js |
| answerDisplay | 1053 | 1 | — | 0050-number-format.js |
| withSigns | 1054 | 7 | — | 0050-number-format.js |
| displayed | 1061 | 8 | — | 0050-number-format.js |
| mathSource | 1086 | 13 | — | 0050-number-format.js |
| commaMath | 1100 | 17 | — | 0050-number-format.js |
| decSign | 1118 | 1 | — | 0050-number-format.js |
| digitSpaces | 1130 | 27 | — | 0050-number-format.js |
| groupedRun | 1160 | 11 | — | 0050-number-format.js |
| barsProblem | 1174 | 5 | — | 0050-number-format.js |
| formatProblem | 1180 | 37 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1230 | 8 | — | 0060-pro.js |
| proOffered | 1238 | 1 | — | 0060-pro.js |
| hasPro | 1239 | 1 | — | 0060-pro.js |
| proGate | 1310 | 6 | — | 0060-pro.js |
| maxPrecision | 1316 | 1 | — | 0060-pro.js |
| try3dLeft | 1326 | 4 | — | 0060-pro.js |
| can3d | 1330 | 1 | — | 0060-pro.js |
| may3d | 1332 | 1 | — | 0060-pro.js |
| open3dOk | 1334 | 6 | — | 0060-pro.js |
| startTry3d | 1340 | 6 | — | 0060-pro.js |
| endTry3d | 1347 | 7 | — | 0060-pro.js |
| showTry3d | 1354 | 1 | — | 0060-pro.js |
| trycadLeft | 1359 | 1 | — | 0060-pro.js |
| trycadMark | 1363 | 1 | — | 0060-pro.js |
| trycadWasOn | 1364 | 1 | — | 0060-pro.js |
| cadOk | 1365 | 12 | — | 0060-pro.js |
| endTrycad | 1377 | 6 | — | 0060-pro.js |
| left3d | 1385 | 6 | — | 0060-pro.js |
| reviewApi | 1415 | 4 | — | 0060-pro.js |
| reviewRec | 1419 | 1 | — | 0060-pro.js |
| installTime | 1427 | 6 | — | 0060-pro.js |
| reviewWhy | 1434 | 22 | — | 0060-pro.js |
| reviewMoment | 1457 | 6 | — | 0060-pro.js |
| askReview | 1463 | 6 | — | 0060-pro.js |
| reviewNote | 1469 | 1 | — | 0060-pro.js |
| noteUse | 1475 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1480 | 9 | — | 0060-pro.js |
| reviewDone | 1490 | 7 | — | 0060-pro.js |
| decimalsOnly | 1504 | 1 | — | 0060-pro.js |
| optsFor | 1505 | 4 | — | 0060-pro.js |
| addNotes | 1512 | 4 | — | 0060-pro.js |
| exactBeside | 1519 | 4 | — | 0060-pro.js |
| plainerForms | 1523 | 18 | — | 0060-pro.js |
| engineOpts | 1541 | 7 | — | 0060-pro.js |
| timeLimit | 1571 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1589 | 14 | — | 0070-history.js |
| histLineCheck | 1631 | 16 | — | 0070-history.js |
| validAnsNo | 1647 | 1 | — | 0070-history.js |
| histNoOf | 1665 | 1 | — | 0070-history.js |
| numberLines | 1668 | 6 | histNo | 0070-history.js |
| ansSkip | 1683 | 1 | — | 0070-history.js |
| setAnsNos | 1692 | 4 | ansNos | 0070-history.js |
| ansOf | 1698 | 13 | — | 0070-history.js |
| ansFollowHistory | 1713 | 9 | — | 0070-history.js |
| ansOfNow | 1723 | 7 | — | 0070-history.js |
| keepAsAns | 1732 | 15 | — | 0070-history.js |
| ansAgain | 1747 | 22 | ansLater | 0070-history.js |
| ansNowIndex | 1770 | 6 | — | 0070-history.js |
| ansNowAt | 1777 | 6 | — | 0070-history.js |
| toAsk | 1798 | 1 | — | 0070-history.js |
| askUses | 1799 | 16 | — | 0070-history.js |
| saveHistoryNow | 1816 | 1 | — | 0070-history.js |
| trimHistory | 1819 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1878 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1884 | 1 | — | 0080-elements-1.js |
| histUser | 1885 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1886 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1912 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1927 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1938 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1960 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1966 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1985 | 1 | — | 0080-elements-1.js |
| pinchApply | 1988 | 9 | — | 0080-elements-1.js |
| freezeLong | 2001 | 9 | — | 0080-elements-1.js |
| thawLong | 2010 | 1 | — | 0080-elements-1.js |
| bindPinch | 2011 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 2121 | 1 | — | 0080-elements-1.js |
| makeKey | 2160 | 46 | — | 0080-elements-1.js |
| bindPress | 2209 | 25 | — | 0080-elements-1.js |
| openVarPop | 2237 | 12 | — | 0080-elements-1.js |
| placeVarPop | 2249 | 6 | — | 0080-elements-1.js |
| closeVarPop | 2255 | 1 | — | 0080-elements-1.js |
| symPage | 2259 | 23 | — | 0080-elements-1.js |
| symFields | 2283 | 12 | — | 0080-elements-1.js |
| buildKeypad | 2300 | 39 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2346 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2369 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2370 | 12 | — | 0080-elements-1.js |
| foldKeys | 2389 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2405 | 35 | — | 0080-elements-1.js |
| setPage | 2440 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2453 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2466 | 9 | — | 0080-elements-1.js |
| progOn | 2486 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2487 | 4 | — | 0080-elements-1.js |
| progType | 2492 | 7 | — | 0080-elements-1.js |
| progInt | 2500 | 5 | — | 0080-elements-1.js |
| progParts | 2505 | 11 | — | 0080-elements-1.js |
| progBand | 2517 | 10 | progEl | 0080-elements-1.js |
| progSave | 2527 | 1 | — | 0080-elements-1.js |
| rpnClean | 2543 | 10 | — | 0080-elements-1.js |
| rpnItem | 2554 | 8 | — | 0080-elements-1.js |
| rpnLine | 2563 | 1 | — | 0080-elements-1.js |
| rpnFill | 2565 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2572 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2579 | 1 | — | 0080-elements-1.js |
| rpnSave | 2581 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2582 | 1 | — | 0080-elements-1.js |
| rpnKey | 2586 | 7 | — | 0080-elements-1.js |
| rpnArg | 2596 | 14 | — | 0080-elements-1.js |
| rpnWork | 2613 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2623 | 1 | — | 0080-elements-1.js |
| rpnTake | 2624 | 16 | — | 0080-elements-1.js |
| rpnOp | 2640 | 25 | — | 0080-elements-1.js |
| rpnEnter | 2665 | 11 | — | 0080-elements-1.js |
| rpnSwap | 2676 | 11 | — | 0080-elements-1.js |
| rpnDrop | 2687 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2693 | 7 | — | 0080-elements-1.js |
| rpnShown | 2704 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2717 | 29 | rpnEl | 0080-elements-1.js |
| fitRpn | 2746 | 1 | — | 0080-elements-1.js |
| openProgKeys | 2749 | 6 | — | 0080-elements-1.js |
| progRefresh | 2756 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2761 | 37 | — | 0080-elements-1.js |
| offerUndo | 2807 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2812 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2830 | 6 | — | 0080-elements-1.js |
| nfOpts | 2840 | 1 | — | 0080-elements-1.js |
| tgt | 2844 | 1 | — | 0080-elements-1.js |
| boxed | 2844 | 1 | — | 0080-elements-1.js |
| targetChanged | 2847 | 1 | — | 0080-elements-1.js |
| boxSelected | 2849 | 1 | — | 0080-elements-1.js |
| insert | 2852 | 34 | — | 0080-elements-1.js |
| naturalKey | 2891 | 17 | — | 0080-elements-1.js |
| naturalMove | 2910 | 11 | — | 0080-elements-1.js |
| mlOn | 2929 | 1 | — | 0080-elements-1.js |
| mlSetup | 2940 | 31 | — | 0080-elements-1.js |
| mlTakeFocus | 2971 | 1 | — | 0080-elements-1.js |
| mlDrawn | 2973 | 1 | — | 0080-elements-1.js |
| mlFromField | 2977 | 22 | — | 0080-elements-1.js |
| mlPlain | 2999 | 5 | — | 0080-elements-1.js |
| mlChanged | 3006 | 9 | — | 0080-elements-1.js |
| mlText | 3015 | 1 | — | 0080-elements-1.js |
| mlKeyboard | 3016 | 2 | — | 0080-elements-1.js |
| mlWords | 3019 | 5 | — | 0080-elements-1.js |
| mlInsert | 3025 | 14 | — | 0080-elements-1.js |
| mlAction | 3040 | 8 | — | 0080-elements-1.js |
| action | 3048 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 3138 | 13 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3257 | 14 | — | 0080-elements-1.js |
| autosize | 3271 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3293 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3300 | 15 | — | 0080-elements-1.js |
| revealX | 3315 | 15 | — | 0080-elements-1.js |
| fitKeyTabs | 3338 | 20 | — | 0085-key-tabs-fit.js |
| lowScreen | 3373 | 1 | — | 0085-key-tabs-fit.js |
| fitLowKeys | 3374 | 19 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3410 | 1 | — | 0086-key-modes.js |
| kmParen | 3412 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3418 | 5 | — | 0086-key-modes.js |
| kmBuild | 3423 | 12 | — | 0086-key-modes.js |
| kmTitle | 3435 | 1 | — | 0086-key-modes.js |
| kmChoose | 3436 | 5 | — | 0086-key-modes.js |
| kmSet | 3441 | 4 | — | 0086-key-modes.js |
| kmSync | 3446 | 22 | — | 0086-key-modes.js |
| kmLeave | 3469 | 1 | — | 0086-key-modes.js |
| focusExpr | 3470 | 11 | — | 0090-elements-2.js |
| normalizeJa | 3484 | 9 | — | 0090-elements-2.js |
| normalizeExpr | 3503 | 9 | — | 0090-elements-2.js |
| givenExpr | 3519 | 23 | — | 0090-elements-2.js |
| normalizeField | 3542 | 7 | — | 0090-elements-2.js |
| noteField | 3559 | 9 | — | 0090-elements-2.js |
| stepField | 3568 | 13 | — | 0090-elements-2.js |
| syncTyping | 3583 | 1 | — | 0090-elements-2.js |
| exprChanged | 3584 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3605 | 1 | — | 0090-elements-2.js |
| asRead | 3606 | 1 | — | 0090-elements-2.js |
| treeProblem | 3608 | 23 | — | 0090-elements-2.js |
| isOpen | 3632 | 1 | — | 0090-elements-2.js |
| updateMathView | 3636 | 32 | — | 0090-elements-2.js |
| sameAsNotation | 3669 | 9 | — | 0090-elements-2.js |
| mathMarks | 3681 | 9 | — | 0090-elements-2.js |
| naturalSource | 3694 | 8 | — | 0090-elements-2.js |
| revealAt | 3702 | 10 | — | 0090-elements-2.js |
| revealIn | 3713 | 5 | — | 0090-elements-2.js |
| inputNotes | 3763 | 72 | — | 0090-elements-2.js |
| withNotes | 3837 | 10 | — | 0090-elements-2.js |
| previewFor | 3849 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3874 | 9 | — | 0090-elements-2.js |
| previewRefs | 3886 | 9 | — | 0090-elements-2.js |
| runPreview | 3895 | 31 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3933 | 17 | — | 0090-elements-2.js |
| resultOf | 3952 | 1 | — | 0090-elements-2.js |
| shownText | 3953 | 6 | — | 0090-elements-2.js |
| displayResult | 3959 | 7 | — | 0090-elements-2.js |
| copyResultText | 3968 | 5 | — | 0090-elements-2.js |
| latexOf | 3976 | 31 | — | 0090-elements-2.js |
| unitsTeX | 4010 | 20 | — | 0090-elements-2.js |
| ungroupText | 4032 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 4038 | 4 | — | 0090-elements-2.js |
| resultText | 4042 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4053 | 40 | — | 0090-elements-2.js |
| supText | 4106 | 1 | — | 0090-elements-2.js |
| topApprox | 4108 | 13 | — | 0090-elements-2.js |
| answerWords | 4124 | 6 | — | 0090-elements-2.js |
| resultLines | 4131 | 7 | — | 0090-elements-2.js |
| hasUnits | 4139 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4145 | 7 | — | 0090-elements-2.js |
| numberNodes | 4155 | 41 | — | 0090-elements-2.js |
| plainInto | 4197 | 14 | — | 0090-elements-2.js |
| groupText | 4217 | 14 | — | 0090-elements-2.js |
| mathWords | 4235 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4299 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4330 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4367 | 7 | — | 0090-elements-2.js |
| showResult | 4374 | 20 | — | 0090-elements-2.js |
| showReply | 4394 | 1 | — | 0090-elements-2.js |
| fitLines | 4397 | 33 | — | 0090-elements-2.js |
| isMathWord | 4433 | 1 | — | 0090-elements-2.js |
| mathResult | 4436 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4647 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4648 | 6 | — | 0090-elements-2.js |
| argName | 4734 | 8 | — | 0090-elements-2.js |
| argNames | 4742 | 1 | — | 0090-elements-2.js |
| kindText | 4743 | 7 | — | 0090-elements-2.js |
| localMessage | 4752 | 16 | — | 0090-elements-2.js |
| sayable | 4776 | 1 | — | 0090-elements-2.js |
| POLE | 4777 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4778 | 1 | — | 0090-elements-2.js |
| typedCall | 4780 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4784 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4795 | 1 | — | 0100-giac-1.js |
| casKind | 4799 | 4 | — | 0100-giac-1.js |
| lateReply | 4803 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4805 | 10 | — | 0100-giac-1.js |
| typedDecimal | 4818 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4819 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4829 | 7 | — | 0100-giac-1.js |
| casHint | 4837 | 13 | — | 0100-giac-1.js |
| casLoad | 4853 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4857 | 9 | — | 0100-giac-1.js |
| casFailText | 4868 | 1 | — | 0100-giac-1.js |
| casPlain | 4875 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4876 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4881 | 6 | — | 0100-giac-1.js |
| casChecks | 4890 | 1 | — | 0100-giac-1.js |
| casSame | 4891 | 1 | — | 0100-giac-1.js |
| casClose | 4891 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4892 | 1 | — | 0100-giac-1.js |
| casCheck | 4892 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4899 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4929 | 21 | — | 0100-giac-1.js |
| casAngled | 4955 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4961 | 16 | — | 0100-giac-1.js |
| casSigned | 4980 | 9 | — | 0100-giac-1.js |
| casTry | 4990 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5138 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5161 | 64 | — | 0100-giac-1.js |
| whyNone | 5226 | 6 | — | 0100-giac-1.js |
| topArgs | 5233 | 10 | — | 0100-giac-1.js |
| orderNote | 5245 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5248 | 1 | — | 0100-giac-1.js |
| engineForm | 5249 | 1 | — | 0100-giac-1.js |
| exactAgain | 5260 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5271 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5309 | 15 | — | 0100-giac-1.js |
| quantityName | 5324 | 1 | — | 0100-giac-1.js |
| dimText | 5326 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5338 | 4 | — | 0100-giac-1.js |
| unitsNamed | 5348 | 11 | — | 0100-giac-1.js |
| targetOf | 5359 | 17 | — | 0100-giac-1.js |
| dimSum | 5377 | 1 | — | 0100-giac-1.js |
| powersOf | 5378 | 1 | — | 0100-giac-1.js |
| sourceOf | 5380 | 17 | — | 0100-giac-1.js |
| KIND_NAME | 5399 | 1 | — | 0100-giac-1.js |
| oneOfKinds | 5400 | 1 | — | 0100-giac-1.js |
| otherKind | 5401 | 1 | — | 0100-giac-1.js |
| nearKind | 5404 | 2 | — | 0100-giac-1.js |
| showUnitLine | 5444 | 25 | — | 0100-giac-1.js |
| showPreview | 5477 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5489 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5490 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5491 | 36 | — | 0100-giac-1.js |
| inchHint | 5530 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5544 | 1 | — | 0100-giac-1.js |
| symbolNote | 5547 | 21 | — | 0100-giac-1.js |
| inNote | 5569 | 4 | — | 0100-giac-1.js |
| inchNote | 5573 | 10 | — | 0100-giac-1.js |
| cutMessage | 5584 | 6 | — | 0100-giac-1.js |
| fieldEnd | 5606 | 1 | — | 0100-giac-1.js |
| fieldStep | 5607 | 1 | — | 0100-giac-1.js |
| later | 5608 | 1 | — | 0100-giac-1.js |
| waits | 5609 | 1 | — | 0100-giac-1.js |
| commit | 5630 | 17 | committing, stopping | 0100-giac-1.js |
| unanswered | 5649 | 7 | — | 0100-giac-1.js |
| exactCame | 5659 | 3 | — | 0100-giac-1.js |
| commitWork | 5662 | 271 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5948 | 1 | — | 0100-giac-1.js |
| keptStale | 5949 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5953 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5957 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 5967 | 12 | — | 0100-giac-1.js |
| keepLine | 5979 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 6020 | 20 | — | 0100-giac-1.js |
| releaseKept | 6042 | 31 | kept | 0100-giac-1.js |
| keptRoom | 6074 | 1 | — | 0100-giac-1.js |
| keptCut | 6081 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6132 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6157 | 13 | defCount | 0100-giac-1.js |
| saveArgs | 6188 | 16 | — | 0100-giac-1.js |
| definitionMade | 6204 | 27 | — | 0100-giac-1.js |
| setInput | 6231 | 12 | — | 0100-giac-1.js |
| hasAns | 6249 | 1 | — | 0110-giac-2.js |
| ansResolved | 6250 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6271 | 7 | — | 0110-giac-2.js |
| announce | 6303 | 7 | — | 0110-giac-2.js |
| formBoxes | 6336 | 1 | — | 0110-giac-2.js |
| cfRow | 6338 | 1 | — | 0110-giac-2.js |
| cfCol | 6339 | 1 | — | 0110-giac-2.js |
| cfOp | 6340 | 1 | — | 0110-giac-2.js |
| cfBig | 6341 | 1 | — | 0110-giac-2.js |
| cfT | 6342 | 1 | — | 0110-giac-2.js |
| cfLbl | 6343 | 1 | — | 0110-giac-2.js |
| textWidth | 6443 | 1 | — | 0110-giac-2.js |
| cfTeX | 6445 | 1 | — | 0110-giac-2.js |
| renderTeX | 6446 | 4 | — | 0110-giac-2.js |
| scanBox | 6454 | 11 | — | 0110-giac-2.js |
| boxText | 6466 | 5 | — | 0110-giac-2.js |
| asUnknown | 6474 | 5 | — | 0110-giac-2.js |
| formUnknown | 6482 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6484 | 9 | — | 0110-giac-2.js |
| formVar | 6494 | 5 | — | 0110-giac-2.js |
| formValue | 6499 | 10 | — | 0110-giac-2.js |
| eqNames | 6510 | 4 | — | 0110-giac-2.js |
| countEq | 6514 | 1 | — | 0110-giac-2.js |
| formProblems | 6516 | 36 | — | 0110-giac-2.js |
| formMissing | 6553 | 9 | — | 0110-giac-2.js |
| openForm | 6563 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6686 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6748 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6772 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6822 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6826 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6861 | 7 | — | 0110-giac-2.js |
| showCellPos | 6868 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6873 | 27 | — | 0110-giac-2.js |
| equationsLayout | 6902 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6912 | 1 | — | 0110-giac-2.js |
| buildEquations | 6913 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6947 | 2 | — | 0110-giac-2.js |
| removeEquation | 6949 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6960 | 6 | — | 0110-giac-2.js |
| eqSide | 6967 | 5 | — | 0110-giac-2.js |
| solveExpr | 6972 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6986 | 4 | — | 0110-giac-2.js |
| closeForm | 6990 | 11 | editTarget | 0110-giac-2.js |
| formNext | 7002 | 4 | — | 0110-giac-2.js |
| focusBox | 7009 | 8 | editTarget | 0110-giac-2.js |
| formMove | 7018 | 11 | — | 0110-giac-2.js |
| formEnter | 7032 | 17 | — | 0110-giac-2.js |
| formChanged | 7049 | 68 | — | 0110-giac-2.js |
| revealResult | 7121 | 14 | — | 0110-giac-2.js |
| formInsert | 7136 | 17 | — | 0110-giac-2.js |
| formCalculate | 7153 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7186 | 8 | — | 0110-giac-2.js |
| formRestore | 7194 | 8 | — | 0110-giac-2.js |
| formRemember | 7203 | 19 | — | 0110-giac-2.js |
| keepDraft | 7225 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7230 | 5 | — | 0110-giac-2.js |
| formStep | 7236 | 14 | — | 0110-giac-2.js |
| formClear | 7250 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7261 | 23 | — | 0110-giac-2.js |
| matrixCells | 7285 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7295 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7308 | 8 | — | 0110-giac-2.js |
| tableIn | 7325 | 18 | — | 0110-giac-2.js |
| splitRow | 7343 | 1 | — | 0110-giac-2.js |
| pasteValue | 7350 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7358 | 10 | — | 0110-giac-2.js |
| pastedValues | 7369 | 7 | — | 0110-giac-2.js |
| pastedCells | 7377 | 8 | — | 0110-giac-2.js |
| pasteText | 7387 | 6 | — | 0110-giac-2.js |
| clipApi | 7396 | 1 | — | 0110-giac-2.js |
| clipShow | 7399 | 4 | — | 0110-giac-2.js |
| clipLook | 7403 | 8 | — | 0110-giac-2.js |
| clipPaste | 7411 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7424 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7493 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7502 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7531 | 27 | — | 0110-giac-2.js |
| parseBlock | 7559 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7573 | 21 | — | 0110-giac-2.js |
| formPaste | 7594 | 28 | — | 0110-giac-2.js |
| splitTop | 7624 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7635 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7678 | 9 | — | 0110-giac-2.js |
| hasX | 7693 | 1 | — | 0110-giac-2.js |
| r6 | 7694 | 1 | — | 0110-giac-2.js |
| eqVars | 7695 | 4 | — | 0110-giac-2.js |
| formGraphable | 7699 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7719 | 12 | — | 0110-giac-2.js |
| around | 7731 | 1 | — | 0110-giac-2.js |
| pairText | 7732 | 1 | — | 0110-giac-2.js |
| formGraph | 7733 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7817 | 11 | — | 0120-giac-3.js |
| plotSystem | 7829 | 15 | — | 0120-giac-3.js |
| matrixRows | 7855 | 15 | — | 0120-giac-3.js |
| graphRoute | 7870 | 39 | — | 0120-giac-3.js |
| graphOf | 7909 | 23 | — | 0120-giac-3.js |
| graphLabel | 7933 | 2 | — | 0120-giac-3.js |
| plottable | 7940 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7949 | 1 | — | 0120-giac-3.js |
| beforeClose | 7951 | 4 | — | 0120-giac-3.js |
| selectBox | 7957 | 17 | — | 0120-giac-3.js |
| firstPart | 7976 | 1 | — | 0120-giac-3.js |
| referenceParts | 7990 | 1 | — | 0120-giac-3.js |
| referenceText | 7991 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7992 | 1 | — | 0120-giac-3.js |
| lineRefs | 7994 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7995 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 8022 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8044 | 1 | — | 0120-giac-3.js |
| refsPut | 8046 | 22 | — | 0120-giac-3.js |
| putAns | 8072 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8083 | 1 | — | 0120-giac-3.js |
| isOwnName | 8094 | 1 | — | 0120-giac-3.js |
| ansApart | 8095 | 1 | — | 0120-giac-3.js |
| ansFixed | 8096 | 12 | — | 0120-giac-3.js |
| ansNot | 8108 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8122 | 1 | — | 0120-giac-3.js |
| hasConstant | 8155 | 4 | — | 0120-giac-3.js |
| rowValue | 8160 | 9 | — | 0120-giac-3.js |
| insertText | 8173 | 1 | — | 0120-giac-3.js |
| wrapValue | 8174 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8177 | 7 | — | 0120-giac-3.js |
| roundHowText | 8185 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8191 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8197 | 1 | — | 0120-giac-3.js |
| sureZeros | 8202 | 5 | — | 0120-giac-3.js |
| farFrom | 8208 | 8 | — | 0120-giac-3.js |
| halfUlp | 8217 | 1 | — | 0120-giac-3.js |
| keptValue | 8225 | 10 | — | 0120-giac-3.js |
| applyUnc | 8237 | 1 | — | 0120-giac-3.js |
| settlePM | 8242 | 1 | — | 0120-giac-3.js |
| settleUnc | 8247 | 23 | — | 0120-giac-3.js |
| pmRight | 8287 | 1 | — | 0120-giac-3.js |
| lossKind | 8288 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8303 | 1 | — | 0120-giac-3.js |
| lossFound | 8307 | 18 | — | 0120-giac-3.js |
| settleLoss | 8327 | 35 | — | 0120-giac-3.js |
| lossPreview | 8364 | 6 | — | 0120-giac-3.js |
| decParts | 8372 | 1 | — | 0120-giac-3.js |
| sigDigits | 8374 | 1 | — | 0120-giac-3.js |
| roundSig | 8376 | 1 | — | 0120-giac-3.js |
| decAgree | 8378 | 1 | — | 0120-giac-3.js |
| curPrecision | 8380 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8384 | 1 | — | 0120-giac-3.js |
| ansBack | 8400 | 10 | ansLater | 0120-giac-3.js |
| isSure | 8418 | 1 | — | 0120-giac-3.js |
| bigGet | 8424 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8427 | 1 | — | 0120-giac-3.js |
| bigTried | 8428 | 1 | — | 0120-giac-3.js |
| hpGet | 8429 | 1 | — | 0120-giac-3.js |
| selUnc | 8433 | 5 | — | 0120-giac-3.js |
| lineUsable | 8439 | 1 | — | 0120-giac-3.js |
| refApprox | 8441 | 7 | — | 0120-giac-3.js |
| refineRefs | 8452 | 36 | — | 0120-giac-3.js |
| askExact | 8498 | 8 | — | 0120-giac-3.js |
| askValue | 8506 | 8 | — | 0120-giac-3.js |
| sameAsShown | 8515 | 12 | — | 0120-giac-3.js |
| knowSure | 8529 | 26 | — | 0120-giac-3.js |
| sureRefs | 8556 | 6 | — | 0120-giac-3.js |
| lineAgain | 8567 | 1 | — | 0120-giac-3.js |
| ungrouped | 8568 | 1 | — | 0120-giac-3.js |
| bigExact | 8569 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8610 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8622 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8628 | 4 | — | 0120-giac-3.js |
| insertResult | 8633 | 37 | tapRef | 0120-giac-3.js |
| addTapMark | 8672 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8681 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8683 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8689 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8690 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8698 | 1 | — | 0120-giac-3.js |
| renderHistory | 8706 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8745 | 4 | — | 0120-giac-3.js |
| drawOlder | 8749 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8764 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8768 | 12 | — | 0120-giac-3.js |
| historyItem | 8781 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8844 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8870 | 16 | — | 0120-giac-3.js |
| oneItems | 8893 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8894 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8895 | 11 | — | 0120-giac-3.js |
| oneLines | 8906 | 14 | — | 0120-giac-3.js |
| edgeFade | 8922 | 6 | — | 0120-giac-3.js |
| fadeSel | 8932 | 1 | — | 0120-giac-3.js |
| fadesIn | 8933 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8946 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8958 | 27 | — | 0120-giac-3.js |
| placeNumbers | 8989 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 9041 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9042 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9050 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9085 | 1 | — | 0120-giac-3.js |
| historyMenu | 9086 | 93 | — | 0120-giac-3.js |
| functionOfX | 9182 | 8 | — | 0120-giac-3.js |
| outerParens | 9191 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9210 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9269 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9279 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9289 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 9302 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9307 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 9319 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9321 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9334 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9337 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9357 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9363 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9364 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9371 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9401 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9402 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9406 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9424 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9542 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9589 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9780 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9842 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9877 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9898 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 11012 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11026 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11029 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11035 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11036 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11053 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11057 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11058 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11070 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11080 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11142 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11182 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11315 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11357 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11364 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11365 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11377 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11378 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11379 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11380 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11386 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11412 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11426 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11433 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11449 | 61 | — | 0150-a-line-of-the.js |
| liveCell | 11517 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11559 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11568 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11577 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11586 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11596 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11612 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11620 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11626 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11642 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11647 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11659 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11660 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11662 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11665 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11671 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11684 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11685 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11687 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11694 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11712 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11723 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11728 | 10 | — | 0150-a-line-of-the.js |
| ownAns | 11742 | 12 | — | 0150-a-line-of-the.js |
| memValue | 11758 | 6 | — | 0150-a-line-of-the.js |
| memPut | 11765 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 11773 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11774 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 11823 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11825 | 42 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11872 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11890 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11898 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11919 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11920 | 13 | — | 0150-a-line-of-the.js |
| redrawEntries | 11933 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 11949 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11983 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 11997 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12004 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12005 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12017 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12022 | 160 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12183 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12193 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12211 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12220 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12241 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12247 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12268 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12274 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12284 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12299 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12331 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12336 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12375 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12405 | 4 | — | 0150-a-line-of-the.js |
| layers | 12409 | 17 | — | 0150-a-line-of-the.js |
| panel | 12428 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12473 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12548 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12556 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 12573 | 50 | — | 0150-a-line-of-the.js |
| openRates | 12624 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 12654 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 12681 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 12686 | 14 | — | 0160-examples.js |
| runStarter | 12700 | 6 | nextOpts | 0160-examples.js |
| inRadians | 12710 | 1 | — | 0160-examples.js |
| useExample | 12852 | 4 | — | 0160-examples.js |
| openExamples | 12856 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 12892 | 8 | — | 0170-catalogs.js |
| readCatalog | 12900 | 32 | — | 0170-catalogs.js |
| addPrefixed | 12954 | 8 | — | 0170-catalogs.js |
| addCurrencies | 12962 | 7 | — | 0170-catalogs.js |
| catName | 13010 | 1 | — | 0170-catalogs.js |
| openCatalog | 13172 | 68 | — | 0170-catalogs.js |
| localName | 13245 | 8 | — | 0170-catalogs.js |
| catalogRow | 13253 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13293 | 6 | — | 0170-catalogs.js |
| argSep | 13301 | 1 | — | 0170-catalogs.js |
| syntaxText | 13302 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13313 | 4 | — | 0170-catalogs.js |
| useItem | 13317 | 5 | — | 0170-catalogs.js |
| unitText | 13360 | 5 | — | 0170-catalogs.js |
| loadSugData | 13365 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13372 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13400 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13416 | 15 | — | 0170-catalogs.js |
| unitsIn | 13433 | 14 | — | 0170-catalogs.js |
| unitNote | 13447 | 1 | — | 0170-catalogs.js |
| conversionChips | 13475 | 13 | — | 0170-catalogs.js |
| nameChips | 13490 | 40 | — | 0170-catalogs.js |
| unitCategory | 13531 | 4 | — | 0170-catalogs.js |
| showSuggest | 13535 | 11 | — | 0170-catalogs.js |
| applySuggest | 13547 | 22 | — | 0170-catalogs.js |
| ARG_WORDS | 13574 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 13616 | 62 | — | 0170-catalogs.js |
| argContext | 13684 | 18 | — | 0170-catalogs.js |
| updateArgHint | 13702 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 13739 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 13771 | 1 | — | 0180-plot.js |
| topParts | 13773 | 12 | — | 0180-plot.js |
| topEquals | 13786 | 9 | — | 0180-plot.js |
| polarText | 13796 | 1 | — | 0180-plot.js |
| lineItems | 13798 | 28 | — | 0180-plot.js |
| equal2dKey | 13830 | 1 | — | 0180-plot.js |
| equal2dFor | 13831 | 9 | — | 0180-plot.js |
| plotItems | 13840 | 7 | — | 0180-plot.js |
| itemDefines | 13850 | 1 | — | 0180-plot.js |
| boxKind | 13865 | 1 | — | 0180-plot.js |
| tRange | 13867 | 1 | — | 0180-plot.js |
| sampleCurve | 13869 | 28 | — | 0180-plot.js |
| marchCells | 13899 | 48 | — | 0180-plot.js |
| gridAxis | 13947 | 1 | — | 0180-plot.js |
| computeImplicit | 13949 | 50 | — | 0180-plot.js |
| implicitWindow | 14000 | 8 | — | 0180-plot.js |
| shownExpr | 14011 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14023 | 1 | — | 0190-sliders.js |
| fkLetters | 14026 | 4 | — | 0190-sliders.js |
| sliderLetters | 14030 | 10 | — | 0190-sliders.js |
| withSliders | 14041 | 4 | — | 0190-sliders.js |
| sliderOf | 14048 | 9 | — | 0190-sliders.js |
| sliderSet | 14057 | 5 | — | 0190-sliders.js |
| sliderValues | 14062 | 5 | — | 0190-sliders.js |
| sliderShown | 14067 | 1 | — | 0190-sliders.js |
| sliderBox | 14070 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14198 | 22 | — | 0190-sliders.js |
| sliderGif | 14222 | 39 | — | 0190-sliders.js |
| frameWithBand | 14262 | 12 | — | 0190-sliders.js |
| closedCurve | 14276 | 6 | — | 0190-sliders.js |
| selfCrossings | 14288 | 35 | — | 0190-sliders.js |
| crossesItself | 14323 | 40 | — | 0190-sliders.js |
| polarCover | 14372 | 42 | — | 0190-sliders.js |
| overlapShare | 14414 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14454 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14485 | 1 | — | 0190-sliders.js |
| curveValue | 14486 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 14507 | 23 | — | 0190-sliders.js |
| computeCurves | 14530 | 12 | — | 0190-sliders.js |
| curvesBox | 14543 | 8 | — | 0190-sliders.js |
| drawCurves | 14551 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 14571 | 10 | — | 0190-sliders.js |
| openPlot | 14581 | 213 | — | 0190-sliders.js |
| openPlotWith | 14802 | 30 | — | 0190-sliders.js |
| askEngine | 14837 | 4 | — | 0190-sliders.js |
| askNumber | 14846 | 4 | — | 0190-sliders.js |
| askText | 14852 | 1 | — | 0190-sliders.js |
| withoutC | 14856 | 8 | — | 0190-sliders.js |
| applyPending | 14865 | 45 | — | 0190-sliders.js |
| compute | 14910 | 98 | — | 0190-sliders.js |
| autoView | 15008 | 50 | — | 0190-sliders.js |
| ctlRoom | 15059 | 4 | — | 0190-sliders.js |
| withoutRoom | 15064 | 5 | — | 0190-sliders.js |
| gifRoom | 15070 | 5 | — | 0190-sliders.js |
| niceStep | 15075 | 6 | — | 0190-sliders.js |
| fmt | 15082 | 7 | — | 0190-sliders.js |
| gridValues | 15091 | 8 | — | 0190-sliders.js |
| viewOk | 15100 | 4 | — | 0190-sliders.js |
| draw | 15104 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15215 | 27 | — | 0190-sliders.js |
| shortValue | 15244 | 10 | — | 0190-sliders.js |
| zoom | 15254 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15285 | 134 | — | 0190-sliders.js |
| showPoint | 15419 | 22 | — | 0190-sliders.js |
| setItems | 15442 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15474 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 15522 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 15523 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 15528 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 15544 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 15548 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 15549 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 15564 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 15593 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 15603 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 15628 | 51 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 15689 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 15694 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 15695 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 15697 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 15701 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 15712 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 15723 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 15733 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 15759 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 15777 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 15801 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 15813 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 15822 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 15825 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 15827 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 15835 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 15855 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 15878 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 15886 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 15888 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 15902 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 15928 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 15930 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 15936 | 15 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 15951 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 15959 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 15961 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 15981 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16004 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16010 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16017 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16039 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16070 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16076 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16086 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16118 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16138 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16140 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16150 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16168 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16176 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16183 | 14 | — | 0220-only-where-the-functions.js |
| intersectParts | 16200 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16212 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16225 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16227 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16232 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16238 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16239 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16241 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16242 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16249 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16259 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16267 | 50 | — | 0220-only-where-the-functions.js |
| arcByValues | 16319 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16324 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16332 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16347 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16379 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 16448 | 65 | — | 0230-area.js |
| syncAreaBox | 16514 | 8 | — | 0230-area.js |
| setAreaOpen | 16524 | 11 | — | 0230-area.js |
| revToggled | 16537 | 11 | — | 0230-area.js |
| revFailed | 16556 | 6 | — | 0230-area.js |
| revLit | 16562 | 1 | — | 0230-area.js |
| revTo3d | 16563 | 25 | — | 0230-area.js |
| revHint | 16590 | 13 | — | 0230-area.js |
| revReady | 16605 | 7 | — | 0230-area.js |
| buildShapes | 16616 | 27 | — | 0230-area.js |
| buildShapes2d | 16643 | 1 | — | 0230-area.js |
| drawShape2d | 16646 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 16658 | 23 | — | 0230-area.js |
| areaG | 16681 | 1 | — | 0230-area.js |
| areaTyped | 16685 | 1 | — | 0230-area.js |
| areaPairChanged | 16686 | 69 | — | 0230-area.js |
| areaEdgeMoved | 16758 | 16 | — | 0230-area.js |
| findCrossings | 16778 | 44 | — | 0230-area.js |
| crossingsOver | 16825 | 12 | — | 0230-area.js |
| niceNumber | 16839 | 14 | — | 0230-area.js |
| short | 16853 | 1 | — | 0230-area.js |
| splitRoots | 16855 | 8 | — | 0230-area.js |
| computeArea | 16866 | 12 | — | 0230-area.js |
| areaNotDrawn | 16879 | 10 | — | 0230-area.js |
| areaKey | 16890 | 4 | — | 0230-area.js |
| showAreaMode | 16894 | 7 | — | 0230-area.js |
| setAreaMode | 16901 | 11 | — | 0230-area.js |
| revealArea | 16913 | 9 | — | 0230-area.js |
| computeAreaOnly | 16923 | 95 | — | 0230-area.js |
| seriesY | 17020 | 11 | — | 0230-area.js |
| drawArea | 17031 | 88 | — | 0230-area.js |
| fmtK | 17120 | 5 | — | 0230-area.js |
| revState | 17126 | 4 | — | 0230-area.js |
| revUndoable | 17130 | 12 | — | 0230-area.js |
| revRestore | 17142 | 7 | — | 0230-area.js |
| revOpen | 17150 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17169 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17170 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17172 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17177 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17189 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17192 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17205 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17220 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17269 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17276 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17283 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17294 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17317 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17338 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17352 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17362 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17366 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 17421 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 17423 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 17569 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 17596 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 17687 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 17833 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 17865 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 17878 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 17894 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 17895 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 17897 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 17909 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 17922 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 17929 | 4 | — | 0240-solids-of-revolution.js |
| radText | 17933 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 17944 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18150 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18167 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18333 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18351 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18354 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18378 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18398 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18405 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 18430 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 18443 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 18509 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 18622 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 18657 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 18670 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 18700 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 18722 | 1 | — | 0260-volume.js |
| shapeTo3d | 18724 | 7 | — | 0260-volume.js |
| buildVolume3d | 18731 | 146 | — | 0260-volume.js |
| volumeAuto | 18879 | 10 | — | 0260-volume.js |
| volumeAndSurface | 18891 | 7 | — | 0260-volume.js |
| drawSphere | 18900 | 26 | — | 0260-volume.js |
| clearVolume | 18927 | 8 | — | 0260-volume.js |
| setVolumeShade | 18937 | 15 | — | 0260-volume.js |
| solidNow | 18960 | 7 | — | 0260-volume.js |
| showSolidValues | 18967 | 17 | — | 0260-volume.js |
| solidRefresh | 18985 | 4 | — | 0260-volume.js |
| closeVolumeBox | 18990 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 18997 | 30 | — | 0260-volume.js |
| volumeSetup | 19028 | 10 | — | 0260-volume.js |
| realRegion | 19048 | 10 | — | 0260-volume.js |
| findRealRegion | 19058 | 58 | — | 0260-volume.js |
| signChanges | 19117 | 9 | — | 0260-volume.js |
| polar | 19126 | 1 | — | 0260-volume.js |
| regionExpr | 19129 | 6 | — | 0260-volume.js |
| regionNumeric | 19137 | 10 | — | 0260-volume.js |
| regionDigits | 19148 | 1 | — | 0260-volume.js |
| regionExact | 19154 | 1 | — | 0260-volume.js |
| regionIntegral | 19157 | 8 | — | 0260-volume.js |
| aboutValue | 19166 | 1 | — | 0260-volume.js |
| computeVolume | 19169 | 32 | — | 0260-volume.js |
| encOffer | 19204 | 9 | — | 0260-volume.js |
| computeSurface | 19215 | 71 | — | 0260-volume.js |
| encD | 19309 | 1 | — | 0260-volume.js |
| encGrid | 19311 | 5 | — | 0260-volume.js |
| encParts | 19317 | 22 | — | 0260-volume.js |
| encEdge | 19341 | 14 | — | 0260-volume.js |
| nearSimples | 19356 | 12 | — | 0260-volume.js |
| nearSimple | 19368 | 1 | — | 0260-volume.js |
| shiftSq | 19370 | 1 | — | 0260-volume.js |
| encValues | 19372 | 1 | — | 0260-volume.js |
| encRound | 19374 | 39 | — | 0260-volume.js |
| encRect | 19415 | 33 | — | 0260-volume.js |
| encSum | 19450 | 28 | — | 0260-volume.js |
| encNumeric | 19480 | 6 | — | 0260-volume.js |
| encText | 19487 | 12 | — | 0260-volume.js |
| encExpr | 19501 | 13 | — | 0260-volume.js |
| encIntegral | 19516 | 20 | — | 0260-volume.js |
| encRegion | 19539 | 34 | — | 0260-volume.js |
| computeEnclosed | 19574 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 19664 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 19665 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 19678 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 19690 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 19711 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 19713 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 19813 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 19886 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 19903 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 19903 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 19905 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 19913 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 19928 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 19936 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 19942 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 19977 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 19987 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 19999 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20083 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20089 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20098 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20177 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20179 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20188 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20213 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20244 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20310 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20330 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20343 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20354 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20355 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20361 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20419 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 20420 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 20420 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 20421 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 20422 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 20423 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 20424 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 20461 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 20475 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 20476 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 20482 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 20506 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 20515 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 20550 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 20557 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 20560 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 20567 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 20585 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 20592 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 20620 | 6 | — | 0290-3d-plot-1.js |
| viridis | 20627 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 20632 | 1 | — | 0290-3d-plot-1.js |
| build3d | 20633 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 20823 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 20836 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 20886 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 20894 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 20910 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 20944 | 16 | — | 0290-3d-plot-1.js |
| realHost | 20962 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 20963 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 20970 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 20976 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 20988 | 5 | — | 0290-3d-plot-1.js |
| openReal | 20993 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21008 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21027 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21048 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21098 | 10 | — | 0290-3d-plot-1.js |
| labText | 21109 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21112 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21113 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21124 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21139 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21144 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21163 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21178 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21207 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21209 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21211 | 1 | — | 0290-3d-plot-1.js |
| digits | 21213 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21223 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21227 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21234 | 29 | — | 0290-3d-plot-1.js |
| digText | 21264 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21273 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21275 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21277 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21281 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21293 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21373 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21382 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21398 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21405 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 21578 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 21605 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 21634 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 21655 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 21667 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 21680 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 21693 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 21751 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 21754 | 12 | — | 0290-3d-plot-1.js |
| specRims | 21783 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 21861 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 21892 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 21933 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 21978 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 21985 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 21991 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22000 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22005 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22011 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22012 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22013 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22017 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22018 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22019 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22027 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22079 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22103 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22160 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22190 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22223 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22247 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22254 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22313 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22320 | 177 | — | 0300-3d-plot-2.js |
| matLook | 22531 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 22550 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 22593 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 22596 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 22597 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 22599 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 22603 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 22609 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 22724 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 22773 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 22793 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 22928 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 22941 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 22998 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23119 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23284 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23327 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 23528 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 23549 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 23551 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 23562 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 23581 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 23612 | 1 | — | 0310-3d-plot-3.js |
| pp | 23614 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 23617 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 23624 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 23634 | 5 | — | 0310-3d-plot-3.js |
| earClip | 23641 | 32 | — | 0310-3d-plot-3.js |
| revolve | 23679 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 23719 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 23727 | 5 | — | 0310-3d-plot-3.js |
| extrude | 23734 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 23764 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 23766 | 5 | — | 0310-3d-plot-3.js |
| headPts | 23773 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 23790 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 23804 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 23879 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 23994 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24064 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24093 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24146 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24171 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24230 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24242 | 251 | — | 0310-3d-plot-3.js |
| modelData | 24494 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 24498 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25285 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25298 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25319 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25350 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 25570 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 25571 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 25573 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 25582 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 25583 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 25585 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 25588 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 25589 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 25595 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 25606 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 25607 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 25620 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 25653 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 25667 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 25687 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 25710 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 25734 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 25754 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 25771 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 25776 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 25782 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 25796 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 25797 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 25814 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 25840 | 8 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 25851 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 25875 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 25888 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 25915 | 533 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 26458 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 26464 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 26466 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 26485 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 26543 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 26547 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 26553 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 26561 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 26574 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 26779 | 55 | savingWhat, sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 26841 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 26844 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 26847 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 26848 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 26849 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 26875 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 26882 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 26894 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 26903 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 26923 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 26946 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 26952 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 26956 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 26975 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27013 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27057 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27091 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27093 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27094 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27100 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27102 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27114 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27127 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27139 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27150 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27169 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27182 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27204 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27211 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27223 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27228 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27273 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27301 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27316 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27364 | 222 | — | 0370-volume-from-measured-values.js |
| showSphere | 27587 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 27612 | 14 | — | 0380-user-definitions.js |
| noteNames | 27627 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 27646 | 8 | — | 0380-user-definitions.js |
| noArgument | 27655 | 1 | — | 0380-user-definitions.js |
| savedForm | 27657 | 5 | — | 0380-user-definitions.js |
| defineAgain | 27662 | 30 | — | 0380-user-definitions.js |
| renameDef | 27696 | 9 | — | 0380-user-definitions.js |
| keepSaved | 27707 | 5 | — | 0380-user-definitions.js |
| defsNow | 27713 | 4 | — | 0380-user-definitions.js |
| definitionBack | 27719 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 27735 | 1 | — | 0380-user-definitions.js |
| openDefs | 27736 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 27891 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 27899 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 27918 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 27946 | 1 | — | 0400-history-search-selection.js |
| foundLines | 27956 | 1 | — | 0400-history-search-selection.js |
| selectFound | 27957 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 27966 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 27977 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 27987 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 28031 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28052 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28064 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28077 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28090 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28091 | 28 | — | 0400-history-search-selection.js |
| selKey | 28124 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28125 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28149 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28174 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28182 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28211 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 28219 | 12 | — | 0400-history-search-selection.js |
| selMore | 28231 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 28304 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28309 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 28321 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 28322 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 28338 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 28347 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 28377 | 12 | — | 0410-memory-keys.js |
| memDecimal | 28391 | 7 | — | 0410-memory-keys.js |
| showMemory | 28398 | 10 | — | 0410-memory-keys.js |
| memOp | 28414 | 18 | memory | 0410-memory-keys.js |
| unitNow | 28433 | 1 | — | 0410-memory-keys.js |
| memRecall | 28442 | 3 | — | 0410-memory-keys.js |
| memAdd | 28447 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_231 | 28517 | 6 | — | 0420-what-is-new.js |
| NEWS_23 | 28523 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 28540 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 28545 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 28562 | 9 | — | 0420-what-is-new.js |
| newsOlder | 28572 | 5 | — | 0420-what-is-new.js |
| CARDS | 28579 | 7 | — | 0420-what-is-new.js |
| tryTextbook | 28587 | 5 | — | 0420-what-is-new.js |
| closeNews | 28594 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 28595 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 28639 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 28662 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 28663 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 28666 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 28677 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 28679 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 28708 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 28718 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 28723 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 28732 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 28782 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 28784 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 28800 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 28810 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 28820 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 28828 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 28830 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 28851 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 28873 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 28891 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 28900 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 28917 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 28920 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 28926 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 28935 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 28945 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 28956 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 28981 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 28985 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 28992 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29013 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29014 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29028 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29034 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29040 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29055 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29159 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29166 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 29194 | 4 | — | 0440-everyday-calculations.js |
| readBox | 29200 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 29209 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 29216 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 29223 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 29225 | 1 | — | 0440-everyday-calculations.js |
| decOf | 29231 | 3 | — | 0440-everyday-calculations.js |
| decShown | 29236 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 29241 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 29242 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 29243 | 7 | — | 0440-everyday-calculations.js |
| numBox | 29252 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 29257 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 29268 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 29275 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 29299 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 29302 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 29319 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 29350 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 29357 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 29360 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 29363 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 29367 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 29378 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 29397 | 220 | — | 0440-everyday-calculations.js |
| showTable | 29619 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 29637 | 1 | — | 0440-everyday-calculations.js |
| csvText | 29639 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 29647 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 29651 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 29658 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 29667 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 29674 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 29681 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 29709 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 29710 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 29714 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 29726 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 29740 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 29802 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 29835 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 29922 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 29935 | 32 | — | 0440-everyday-calculations.js |
| fxOf | 29972 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 29974 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 29976 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 29979 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 29986 | 1 | — | 0440-everyday-calculations.js |
| grown | 29989 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 29991 | 76 | — | 0440-everyday-calculations.js |
| yearLabel | 30070 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30072 | 33 | — | 0440-everyday-calculations.js |
| investLine | 30111 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 30118 | 1 | — | 0445-everyday-calculations-2.js |
| money | 30120 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 30121 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 30123 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 30123 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 30125 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 30127 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 30130 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 30134 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 30134 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 30136 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 30137 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 30138 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 30140 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 30142 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 30155 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 30159 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 30160 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 30164 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 30223 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 30233 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 30243 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 30341 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 30415 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 30464 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 30541 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 30585 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 30595 | 56 | — | 0445-everyday-calculations-2.js |
| eraOf | 30655 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 30662 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 30664 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 30684 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 30685 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 30686 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 30688 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 30691 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 30692 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 30738 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 30753 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 30757 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 30763 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 30769 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 30816 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 30832 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 30834 | 5 | — | 0460-statistics-1.js |
| statNum | 30840 | 12 | — | 0460-statistics-1.js |
| statNumAll | 30855 | 5 | — | 0460-statistics-1.js |
| statVal | 30864 | 4 | — | 0460-statistics-1.js |
| statPlain | 30876 | 3 | — | 0460-statistics-1.js |
| statTextTo | 30887 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 30899 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 30911 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 30924 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 30931 | 4 | — | 0460-statistics-1.js |
| statMedian | 30941 | 1 | — | 0460-statistics-1.js |
| statSum | 30945 | 5 | — | 0460-statistics-1.js |
| statOne | 30951 | 17 | — | 0460-statistics-1.js |
| allSame | 30971 | 1 | — | 0460-statistics-1.js |
| statLine | 30974 | 17 | — | 0460-statistics-1.js |
| statR2 | 30993 | 10 | — | 0460-statistics-1.js |
| statModels | 31004 | 107 | — | 0460-statistics-1.js |
| NOTE_EX | 31124 | 5 | — | 0460-statistics-1.js |
| noteAmount | 31138 | 1 | — | 0460-statistics-1.js |
| notePut | 31139 | 1 | — | 0460-statistics-1.js |
| noteSum | 31140 | 1 | — | 0460-statistics-1.js |
| noteExpand | 31141 | 21 | — | 0460-statistics-1.js |
| slipKey | 31190 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 31192 | 155 | — | 0460-statistics-1.js |
| importDecode | 31362 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 31380 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 31401 | 7 | — | 0460-statistics-1.js |
| importParse | 31409 | 33 | — | 0460-statistics-1.js |
| importFailText | 31442 | 9 | — | 0460-statistics-1.js |
| messageSheet | 31453 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 31468 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 31544 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 31568 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 31574 | 2 | — | 0460-statistics-1.js |
| noteWord | 31578 | 1 | — | 0460-statistics-1.js |
| noteUses | 31580 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 31594 | 689 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 32288 | 9 | — | 0470-statistics-2.js |
| DISTS | 32298 | 7 | — | 0470-statistics-2.js |
| distCheck | 32307 | 7 | — | 0470-statistics-2.js |
| distPdf | 32315 | 14 | — | 0470-statistics-2.js |
| distMoments | 32350 | 7 | — | 0470-statistics-2.js |
| distRange | 32357 | 8 | — | 0470-statistics-2.js |
| distExpr | 32371 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 32388 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 32431 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 32459 | 15 | — | 0470-statistics-2.js |
| niceTicks | 32475 | 8 | — | 0470-statistics-2.js |
| tickNum | 32483 | 1 | — | 0470-statistics-2.js |
| binStep | 32487 | 10 | — | 0470-statistics-2.js |
| statPoly | 32498 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 32519 | 1 | — | 0470-statistics-2.js |
| fitLocked | 32521 | 1 | — | 0470-statistics-2.js |
| statsNow | 32527 | 1 | — | 0470-statistics-2.js |
| statsWith | 32534 | 7 | — | 0470-statistics-2.js |
| statOneDec | 32546 | 20 | — | 0470-statistics-2.js |
| statSqrt | 32569 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 32583 | 746 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 33333 | 4 | — | 0470-statistics-2.js |
| fuelTo | 33337 | 1 | — | 0470-statistics-2.js |
| fuelFrom | 33338 | 1 | — | 0470-statistics-2.js |
| unitKind | 33349 | 1 | — | 0470-statistics-2.js |
| convUnits | 33352 | 1 | — | 0470-statistics-2.js |
| unitShort | 33354 | 1 | — | 0470-statistics-2.js |
| unitName | 33356 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 33358 | 1 | — | 0470-statistics-2.js |
| unitKindName | 33359 | 1 | — | 0470-statistics-2.js |
| unitGroup | 33361 | 1 | — | 0470-statistics-2.js |
| unitBeside | 33363 | 4 | — | 0470-statistics-2.js |
| plainText | 33373 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 33375 | 6 | — | 0470-statistics-2.js |
| currencySign | 33382 | 4 | — | 0470-statistics-2.js |
| unitFlag | 33387 | 1 | — | 0470-statistics-2.js |
| usualUnits | 33389 | 2 | — | 0470-statistics-2.js |
| lastUnits | 33392 | 1 | — | 0470-statistics-2.js |
| unitParts | 33394 | 12 | — | 0470-statistics-2.js |
| unitFind | 33407 | 13 | — | 0470-statistics-2.js |
| pickUnit | 33421 | 33 | — | 0470-statistics-2.js |
| openConverter | 33456 | 5 | — | 0470-statistics-2.js |
| convertPane | 33468 | 6 | — | 0470-statistics-2.js |
| buildConverter | 33475 | 247 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 33928 | 1 | — | 0480-tools-1.js |
| toolMatches | 33929 | 6 | — | 0480-tools-1.js |
| toolTexts | 33940 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 33953 | 1 | — | 0480-tools-1.js |
| loadIT0 | 33962 | 4 | — | 0480-tools-1.js |
| toolMoment | 33971 | 1 | — | 0480-tools-1.js |
| toolCopy | 33972 | 1 | — | 0480-tools-1.js |
| toolKeep | 33973 | 1 | — | 0480-tools-1.js |
| toolMemo | 33975 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 33976 | 1 | — | 0480-tools-1.js |
| itApi | 33977 | 8 | — | 0480-tools-1.js |
| loadCAD | 33986 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 33992 | 4 | — | 0480-tools-1.js |
| cadApi | 33996 | 12 | — | 0480-tools-1.js |
| openCAD | 34008 | 4 | — | 0480-tools-1.js |
| pickCad | 34014 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 34039 | 8 | — | 0480-tools-1.js |
| cadArrived | 34047 | 26 | — | 0480-tools-1.js |
| loadAR | 34074 | 1 | — | 0480-tools-1.js |
| loadAR0 | 34077 | 4 | — | 0480-tools-1.js |
| arApi | 34083 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 34090 | 3 | — | 0480-tools-1.js |
| loadTech | 34096 | 4 | — | 0480-tools-1.js |
| jsonOf | 34100 | 1 | — | 0480-tools-1.js |
| techApi | 34101 | 23 | — | 0480-tools-1.js |
| openTech | 34124 | 3 | — | 0480-tools-1.js |
| openToolLine | 34128 | 1 | — | 0480-tools-1.js |
| itKindOf | 34133 | 17 | — | 0480-tools-1.js |
| itWork | 34150 | 4 | — | 0480-tools-1.js |
| itPreview | 34155 | 8 | — | 0480-tools-1.js |
| itCommit | 34164 | 13 | — | 0480-tools-1.js |
| updateItBand | 34180 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 34196 | 3 | — | 0480-tools-1.js |
| useTool | 34199 | 11 | — | 0480-tools-1.js |
| toolRow | 34210 | 5 | — | 0480-tools-1.js |
| openTools | 34215 | 57 | — | 0480-tools-1.js |
| PH_CATS | 34281 | 2 | — | 0480-tools-1.js |
| PV | 34284 | 23 | — | 0480-tools-1.js |
| PHYS | 34309 | 146 | — | 0480-tools-1.js |
| sigDigits | 34456 | 8 | — | 0480-tools-1.js |
| sigRound | 34468 | 16 | — | 0480-tools-1.js |
| unitShow | 34485 | 1 | — | 0480-tools-1.js |
| supNum | 34486 | 1 | — | 0480-tools-1.js |
| unitDim | 34489 | 8 | — | 0480-tools-1.js |
| closedExpr | 34500 | 1 | — | 0480-tools-1.js |
| physValue | 34501 | 16 | — | 0480-tools-1.js |
| physParse | 34518 | 6 | — | 0480-tools-1.js |
| physAsk | 34537 | 1 | — | 0480-tools-1.js |
| physGate | 34539 | 21 | — | 0480-tools-1.js |
| physSolve | 34560 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 34612 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 34809 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 34810 | 1 | — | 0480-tools-1.js |
| prRng | 34813 | 5 | — | 0480-tools-1.js |
| prGcd | 34818 | 1 | — | 0480-tools-1.js |
| prQ | 34819 | 1 | — | 0480-tools-1.js |
| prQtext | 34820 | 1 | — | 0480-tools-1.js |
| prPoly | 34823 | 9 | — | 0480-tools-1.js |
| prMake | 34833 | 75 | — | 0480-tools-1.js |
| prSteps | 34909 | 1 | — | 0480-tools-1.js |
| prAsk | 34910 | 6 | — | 0480-tools-1.js |
| prAnswer | 34917 | 8 | — | 0480-tools-1.js |
| prParts | 34926 | 7 | — | 0480-tools-1.js |
| prJudge | 34934 | 23 | — | 0480-tools-1.js |
| prHint | 34958 | 11 | — | 0480-tools-1.js |
| prRedo | 34969 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 34970 | 1 | — | 0480-tools-1.js |
| prRedoDel | 34971 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 34975 | 2 | — | 0480-tools-1.js |
| prIsIT | 34977 | 1 | — | 0480-tools-1.js |
| prSub | 34978 | 1 | — | 0480-tools-1.js |
| prGroup4 | 34979 | 1 | — | 0480-tools-1.js |
| prMakeIT | 34980 | 76 | — | 0480-tools-1.js |
| prAskIT | 35056 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 35082 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 35094 | 18 | — | 0480-tools-1.js |
| prHintIT | 35113 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 35141 | 32 | — | 0480-tools-1.js |
| itGoName | 35289 | 6 | — | 0490-tools-2.js |
| itGo | 35295 | 4 | — | 0490-tools-2.js |
| itIndexInto | 35300 | 23 | — | 0490-tools-2.js |
| openITIndex | 35323 | 12 | — | 0490-tools-2.js |
| prPrintPage | 35337 | 13 | — | 0490-tools-2.js |
| prPrint | 35350 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 35360 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 35470 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 35554 | 1 | — | 0490-tools-2.js |
| cardOf | 35563 | 1 | — | 0490-tools-2.js |
| levelName | 35564 | 1 | — | 0490-tools-2.js |
| openLearn | 35565 | 30 | — | 0490-tools-2.js |
| cardGraph | 35596 | 37 | — | 0490-tools-2.js |
| cardExample | 35637 | 18 | — | 0490-tools-2.js |
| cardSection | 35655 | 1 | — | 0490-tools-2.js |
| symLearned | 35672 | 1 | — | 0490-tools-2.js |
| symDictInto | 35673 | 25 | — | 0490-tools-2.js |
| symExample | 35702 | 7 | — | 0490-tools-2.js |
| symSlider | 35710 | 28 | — | 0490-tools-2.js |
| openSymCard | 35739 | 25 | — | 0490-tools-2.js |
| openSymPractice | 35766 | 33 | — | 0490-tools-2.js |
| openCard | 35800 | 34 | — | 0490-tools-2.js |
| autoArgs | 35835 | 1 | — | 0490-tools-2.js |
| openAutoCard | 35836 | 27 | — | 0490-tools-2.js |
| keyWhere | 35867 | 8 | — | 0490-tools-2.js |
| howShown | 35875 | 1 | — | 0490-tools-2.js |
| howGo | 35876 | 1 | — | 0490-tools-2.js |
| howRow | 35877 | 9 | — | 0490-tools-2.js |
| cardForLine | 35887 | 24 | — | 0490-tools-2.js |
| cardKeys | 35912 | 1 | — | 0490-tools-2.js |
| cardHow | 35917 | 7 | — | 0490-tools-2.js |
| lsE | 35925 | 1 | — | 0490-tools-2.js |
| lsS | 35926 | 1 | — | 0490-tools-2.js |
| ownText | 35928 | 1 | — | 0490-tools-2.js |
| lessonFill | 35939 | 10 | — | 0490-tools-2.js |
| prHow | 35951 | 1 | — | 0490-tools-2.js |
| unitSheet | 35954 | 10 | — | 0490-tools-2.js |
| newestLine | 35967 | 1 | — | 0490-tools-2.js |
| openToolId | 35968 | 1 | — | 0490-tools-2.js |
| open3dTry | 35969 | 7 | — | 0490-tools-2.js |
| needLine | 35976 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 35977 | 36 | — | 0490-tools-2.js |
| openAppCard | 36013 | 9 | — | 0490-tools-2.js |
| ownFormulas | 36032 | 4 | — | 0490-tools-2.js |
| openAreaTool | 36037 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 36045 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 36057 | 8 | — | 0500-lists.js |
| openLists | 36065 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 36089 | 2 | — | 0510-result-actions.js |
| copyActs | 36091 | 1 | — | 0510-result-actions.js |
| valueSheet | 36092 | 6 | — | 0510-result-actions.js |
| resultSheet | 36106 | 11 | — | 0510-result-actions.js |
| shownToEngine | 36119 | 7 | — | 0510-result-actions.js |
| keepResult | 36134 | 8 | — | 0510-result-actions.js |
| keepResultLine | 36144 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 36317 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 36525 | 36 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 36568 | 1 | — | 0520-settings.js |
| updateChips | 36569 | 12 | — | 0520-settings.js |
| fitBar | 36589 | 6 | — | 0520-settings.js |
| fitEntry | 36614 | 27 | — | 0520-settings.js |
| fieldInSight | 36643 | 6 | — | 0520-settings.js |
| setPrecisionNow | 36653 | 10 | — | 0520-settings.js |
| precisionOther | 36664 | 6 | — | 0520-settings.js |
| cycle | 36670 | 7 | — | 0520-settings.js |
| quickNow | 36681 | 1 | — | 0520-settings.js |
| quickSheet | 36682 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 36704 | 6 | — | 0520-settings.js |
| saveSettings | 36715 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 36733 | 5 | — | 0530-about.js |
| shareApp | 36739 | 6 | — | 0530-about.js |
| sendFeedback | 36747 | 9 | — | 0530-about.js |
| openAbout | 36756 | 51 | — | 0530-about.js |
| loadLicenses | 36808 | 10 | — | 0530-about.js |
| openLicenses | 36818 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 36847 | 1 | — | 0540-pro.js |
| proPrompt | 36853 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 36890 | 5 | — | 0540-pro.js |
| openTerms | 36898 | 1 | — | 0540-pro.js |
| cautionLine | 36904 | 4 | — | 0540-pro.js |
| joinSentences | 36909 | 4 | — | 0540-pro.js |
| PRO_FIXED | 36914 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 36926 | 1 | — | 0540-pro.js |
| PRO_LINE | 36928 | 24 | — | 0540-pro.js |
| PRO_INFO | 36953 | 32 | — | 0540-pro.js |
| proFeatures | 36989 | 7 | — | 0540-pro.js |
| proIco | 37019 | 6 | — | 0540-pro.js |
| freeFeatures | 37026 | 6 | — | 0540-pro.js |
| openPro | 37032 | 7 | — | 0540-pro.js |
| proStrip | 37043 | 18 | — | 0540-pro.js |
| fillPro | 37061 | 78 | — | 0540-pro.js |
| buyPro | 37139 | 4 | — | 0540-pro.js |
| restorePro | 37143 | 5 | — | 0540-pro.js |
| proChanged | 37149 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 37165 | 30 | — | 0550-export.js |
| plainNumber | 37200 | 4 | — | 0550-export.js |
| clearHistImport | 37212 | 4 | histImport | 0550-export.js |
| importHistory | 37216 | 6 | histImport | 0550-export.js |
| csvContext | 37237 | 6 | — | 0550-export.js |
| readContext | 37243 | 13 | — | 0550-export.js |
| mapSnapshot | 37256 | 1 | — | 0550-export.js |
| fitFormOk | 37261 | 1 | — | 0550-export.js |
| histArith | 37262 | 1 | — | 0550-export.js |
| histValueOk | 37263 | 1 | — | 0550-export.js |
| saysExact | 37266 | 1 | — | 0550-export.js |
| keptValueOk | 37267 | 1 | — | 0550-export.js |
| histDec | 37275 | 1 | — | 0550-export.js |
| histKindCell | 37283 | 1 | — | 0550-export.js |
| histValueCell | 37291 | 1 | — | 0550-export.js |
| histSolFits | 37294 | 9 | — | 0550-export.js |
| histValueFits | 37306 | 21 | — | 0550-export.js |
| histToolFromFile | 37331 | 15 | — | 0550-export.js |
| exprForm | 37350 | 1 | — | 0550-export.js |
| histKeyExpr | 37351 | 1 | — | 0550-export.js |
| histFromComma | 37353 | 7 | — | 0550-export.js |
| histFromFile | 37364 | 6 | — | 0550-export.js |
| histExprFromFile | 37373 | 4 | — | 0550-export.js |
| histMinute | 37379 | 1 | — | 0550-export.js |
| histFileSame | 37392 | 23 | — | 0550-export.js |
| histAnswerKey | 37418 | 6 | — | 0550-export.js |
| histSameLine | 37427 | 2 | — | 0550-export.js |
| renumberRead | 37433 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 37448 | 6 | — | 0550-export.js |
| parseHistoryFile | 37455 | 94 | — | 0550-export.js |
| histCsvKey | 37574 | 1 | — | 0550-export.js |
| readHistoryFile | 37583 | 85 | histPinned | 0550-export.js |
| historyFileText | 37672 | 1 | — | 0550-export.js |
| exportHistory | 37675 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 37706 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 37711 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 37719 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 37729 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 37735 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 37744 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 37762 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 37792 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 37815 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 37822 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 37859 | 7 | — | 0570-back-pause.js |
| resetKeys | 37870 | 5 | — | 0570-back-pause.js |
| resetSheet | 37875 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 37900 | 12 | — | 0570-back-pause.js |
| undoReady | 37914 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 37918 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 37920 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 37923 | 7 | — | 0570-back-pause.js |
| resetAll | 37930 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 37960 | 5 | — | 0570-back-pause.js |
| putBackDefs | 37969 | 23 | — | 0570-back-pause.js |
| defsOf | 37992 | 1 | — | 0570-back-pause.js |
| namesGone | 37994 | 10 | — | 0570-back-pause.js |
| putBackLater | 38007 | 7 | — | 0570-back-pause.js |
| lostSheet | 38016 | 10 | — | 0570-back-pause.js |
| resetUndo | 38026 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 38087 | 7 | — | 0570-back-pause.js |
| backupPartOf | 38096 | 4 | — | 0570-back-pause.js |
| plainObj | 38100 | 1 | — | 0570-back-pause.js |
| keptInner | 38102 | 1 | — | 0570-back-pause.js |
| nameOk | 38104 | 1 | — | 0570-back-pause.js |
| textOk | 38105 | 1 | — | 0570-back-pause.js |
| defVarOk | 38106 | 1 | — | 0570-back-pause.js |
| defFuncOk | 38107 | 1 | — | 0570-back-pause.js |
| symIdsOk | 38110 | 2 | — | 0570-back-pause.js |
| backupValue | 38113 | 57 | — | 0570-back-pause.js |
| backupCheck | 38173 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 38222 | 4 | — | 0570-back-pause.js |
| utf8Size | 38247 | 10 | — | 0570-back-pause.js |
| megabytes | 38257 | 1 | — | 0570-back-pause.js |
| groupedInt | 38258 | 1 | — | 0570-back-pause.js |
| backupOver | 38260 | 35 | — | 0570-back-pause.js |
| backupData | 38296 | 24 | — | 0570-back-pause.js |
| backupExport | 38320 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 38357 | 12 | — | 0570-back-pause.js |
| backupImportPick | 38371 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 38389 | 13 | — | 0570-back-pause.js |
| backupArrived | 38403 | 7 | — | 0570-back-pause.js |
| backupSheet | 38411 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 38441 | 1 | — | 0570-back-pause.js |
| defineEach | 38443 | 13 | — | 0570-back-pause.js |
| backupApply | 38456 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 38507 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 38508 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 38541 | 3 | — | 0580-boot.js |
| activeSkin | 38544 | 1 | — | 0580-boot.js |
| skinFace | 38546 | 6 | — | 0580-boot.js |
| openSettingAt | 38553 | 8 | — | 0580-boot.js |
| openThemes | 38562 | 5 | — | 0580-boot.js |
| closeSkinTip | 38572 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 38573 | 21 | skinTip | 0580-boot.js |
| tellBars | 38597 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 38607 | 7 | — | 0580-boot.js |
| addKeyHint | 38615 | 4 | — | 0580-boot.js |
| syncKeyHints | 38619 | 6 | — | 0580-boot.js |
| fitKeyHints | 38627 | 13 | — | 0580-boot.js |
| applyTheme | 38641 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 38672 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 38697 | 19 | — | 0580-boot.js |
| chooseLanguage | 38719 | 5 | — | 0580-boot.js |
| langAutoLabel | 38725 | 5 | — | 0580-boot.js |
| langAutoNote | 38730 | 1 | — | 0580-boot.js |
| setLanguage | 38731 | 25 | — | 0580-boot.js |
| boot | 38780 | 29 | — | 0580-boot.js |
| startupMark | 38814 | 8 | — | 0580-boot.js |
| startEngine | 38822 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
