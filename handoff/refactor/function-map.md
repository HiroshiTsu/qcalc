# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 38,894、ページの関数の一番上の関数 1,776、共有の変数（let）123。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 24512 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 32597 | 746 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 31608 | 689 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 25929 | 533 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5662 | 271 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 24256 | 251 | 3D plot | 0310-3d-plot-3.js |
| buildConverter | 33489 | 248 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openSections | 27378 | 222 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 29411 | 220 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 14595 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 36332 | 208 | settings | 0520-settings.js |
| curveSolidShape | 17958 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 26588 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23341 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9603 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 20647 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 34627 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22334 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21419 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18181 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 23133 | 161 | 3D plot | 0300-3d-plot-2.js |
| applyHistEdit | 12036 | 160 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| notePasteRead | 31206 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 27750 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 18745 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 34324 | 146 | tools | 0480-tools-1.js |
| revShells | 17437 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 17701 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 4990 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15299 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12205 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1844 | 7 | 10 | addToolLine, commitWork, keepResultLine, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2839 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 29648 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1666 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11345 | 40 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1851 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2344 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 27931 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8719 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2806 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 28044 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 31480 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1848 | 57 | 2 | keepLine, releaseKept |
| histSel | 1826 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1853 | 8 | 2 | liveCell, liveCellOff |
| page | 2135 | 7 | 2 | setPage, settingsChanged |
| sugData | 13347 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1828 | 5 | 2 | memAdd, memOp |
| backupTip | 38521 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1826 | 4 | 2 | closeNews, showNews |
| fromBand | 1854 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5591 | 4 | 2 | commit, commitWork |
| ansLater | 567 | 3 | 2 | ansAgain, ansBack |
| committing | 5591 | 3 | 2 | commit, commitWork |
| skinTip | 38586 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 347 | 2 | 2 | hideToast, toast |
| histQuery | 1826 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1853 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1924 | 2 | 2 | autoFold, foldKeys |
| refitT | 837 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 918 | 1 | 2 | openSettings, saveSettings |
| livePending | 1852 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5591 | 1 | 2 | commitWork, startEngine |
| nextOpts | 12694 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13347 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 37224 | 1 | 2 | clearHistImport, importHistory |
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
| digitsSeen | 28833 | 4 | 1 | digitsMark |
| histReveal | 1857 | 3 | 1 | revealHistLine |
| pinch | 1984 | 3 | 1 | bindPinch |
| engineName | 36738 | 3 | 1 | startEngine |
| ansFromPage | 577 | 2 | 1 | setAnsFromPage |
| liveRes | 1852 | 2 | 1 | showPreview |
| progEl | 2516 | 2 | 1 | progBand |
| rpnEl | 2716 | 2 | 1 | rpnPaint |
| previewTimer | 3552 | 2 | 1 | exprChanged |
| busyTimer | 5591 | 2 | 1 | commitWork |
| flashTimer | 5956 | 2 | 1 | flashRecorded |
| iRad | 15705 | 2 | 1 | computeCurveSolid |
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
| putAns | 8074 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8085 | 1 | — | 0120-giac-3.js |
| isOwnName | 8096 | 1 | — | 0120-giac-3.js |
| ansApart | 8097 | 1 | — | 0120-giac-3.js |
| ansFixed | 8098 | 12 | — | 0120-giac-3.js |
| ansNot | 8110 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8124 | 1 | — | 0120-giac-3.js |
| hasConstant | 8157 | 4 | — | 0120-giac-3.js |
| rowValue | 8162 | 9 | — | 0120-giac-3.js |
| insertText | 8175 | 1 | — | 0120-giac-3.js |
| wrapValue | 8176 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8179 | 7 | — | 0120-giac-3.js |
| roundHowText | 8187 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8193 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8199 | 1 | — | 0120-giac-3.js |
| sureZeros | 8204 | 5 | — | 0120-giac-3.js |
| farFrom | 8210 | 8 | — | 0120-giac-3.js |
| halfUlp | 8219 | 1 | — | 0120-giac-3.js |
| keptValue | 8227 | 10 | — | 0120-giac-3.js |
| applyUnc | 8239 | 1 | — | 0120-giac-3.js |
| settlePM | 8244 | 1 | — | 0120-giac-3.js |
| settleUnc | 8249 | 23 | — | 0120-giac-3.js |
| pmRight | 8289 | 1 | — | 0120-giac-3.js |
| lossKind | 8290 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8305 | 1 | — | 0120-giac-3.js |
| lossFound | 8309 | 18 | — | 0120-giac-3.js |
| settleLoss | 8329 | 35 | — | 0120-giac-3.js |
| lossPreview | 8366 | 6 | — | 0120-giac-3.js |
| decParts | 8374 | 1 | — | 0120-giac-3.js |
| sigDigits | 8376 | 1 | — | 0120-giac-3.js |
| roundSig | 8378 | 1 | — | 0120-giac-3.js |
| decAgree | 8380 | 1 | — | 0120-giac-3.js |
| curPrecision | 8382 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8386 | 1 | — | 0120-giac-3.js |
| ansBack | 8402 | 10 | ansLater | 0120-giac-3.js |
| isSure | 8420 | 1 | — | 0120-giac-3.js |
| bigGet | 8426 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8429 | 1 | — | 0120-giac-3.js |
| bigTried | 8430 | 1 | — | 0120-giac-3.js |
| hpGet | 8431 | 1 | — | 0120-giac-3.js |
| selUnc | 8435 | 5 | — | 0120-giac-3.js |
| lineUsable | 8441 | 1 | — | 0120-giac-3.js |
| refApprox | 8443 | 7 | — | 0120-giac-3.js |
| refineRefs | 8454 | 36 | — | 0120-giac-3.js |
| askExact | 8500 | 8 | — | 0120-giac-3.js |
| askValue | 8508 | 8 | — | 0120-giac-3.js |
| sameAsShown | 8518 | 23 | — | 0120-giac-3.js |
| knowSure | 8543 | 26 | — | 0120-giac-3.js |
| sureRefs | 8570 | 6 | — | 0120-giac-3.js |
| lineAgain | 8581 | 1 | — | 0120-giac-3.js |
| ungrouped | 8582 | 1 | — | 0120-giac-3.js |
| bigExact | 8583 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8624 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8636 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8642 | 4 | — | 0120-giac-3.js |
| insertResult | 8647 | 37 | tapRef | 0120-giac-3.js |
| addTapMark | 8686 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8695 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8697 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8703 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8704 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8712 | 1 | — | 0120-giac-3.js |
| renderHistory | 8720 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8759 | 4 | — | 0120-giac-3.js |
| drawOlder | 8763 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8778 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8782 | 12 | — | 0120-giac-3.js |
| historyItem | 8795 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8858 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8884 | 16 | — | 0120-giac-3.js |
| oneItems | 8907 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8908 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8909 | 11 | — | 0120-giac-3.js |
| oneLines | 8920 | 14 | — | 0120-giac-3.js |
| edgeFade | 8936 | 6 | — | 0120-giac-3.js |
| fadeSel | 8946 | 1 | — | 0120-giac-3.js |
| fadesIn | 8947 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8960 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8972 | 27 | — | 0120-giac-3.js |
| placeNumbers | 9003 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 9055 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9056 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9064 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9099 | 1 | — | 0120-giac-3.js |
| historyMenu | 9100 | 93 | — | 0120-giac-3.js |
| functionOfX | 9196 | 8 | — | 0120-giac-3.js |
| outerParens | 9205 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9224 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9283 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9293 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9303 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 9316 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9321 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 9333 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9335 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9348 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9351 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9371 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9377 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9378 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9385 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9415 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9416 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9420 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9438 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9556 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9603 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9794 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9856 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9891 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9912 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 11026 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11040 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11043 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11049 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11050 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11067 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11071 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11072 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11084 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11094 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11156 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11196 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11329 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11371 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11378 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11379 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11391 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11392 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11393 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11394 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11400 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11426 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11440 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11447 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11463 | 61 | — | 0150-a-line-of-the.js |
| liveCell | 11531 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11573 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11582 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11591 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11600 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11610 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11626 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11634 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11640 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11656 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11661 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11673 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11674 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11676 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11679 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11685 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11698 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11699 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11701 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11708 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11726 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11737 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11742 | 10 | — | 0150-a-line-of-the.js |
| ownAns | 11756 | 12 | — | 0150-a-line-of-the.js |
| memValue | 11772 | 6 | — | 0150-a-line-of-the.js |
| memPut | 11779 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 11787 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11788 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 11837 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11839 | 42 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11886 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11904 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11912 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11933 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11934 | 13 | — | 0150-a-line-of-the.js |
| redrawEntries | 11947 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 11963 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11997 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12011 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12018 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12019 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12031 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12036 | 160 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12197 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12207 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12225 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12234 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12255 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12261 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12282 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12288 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12298 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12313 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12345 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12350 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12389 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12419 | 4 | — | 0150-a-line-of-the.js |
| layers | 12423 | 17 | — | 0150-a-line-of-the.js |
| panel | 12442 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12487 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12562 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12570 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 12587 | 50 | — | 0150-a-line-of-the.js |
| openRates | 12638 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 12668 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 12695 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 12700 | 14 | — | 0160-examples.js |
| runStarter | 12714 | 6 | nextOpts | 0160-examples.js |
| inRadians | 12724 | 1 | — | 0160-examples.js |
| useExample | 12866 | 4 | — | 0160-examples.js |
| openExamples | 12870 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 12906 | 8 | — | 0170-catalogs.js |
| readCatalog | 12914 | 32 | — | 0170-catalogs.js |
| addPrefixed | 12968 | 8 | — | 0170-catalogs.js |
| addCurrencies | 12976 | 7 | — | 0170-catalogs.js |
| catName | 13024 | 1 | — | 0170-catalogs.js |
| openCatalog | 13186 | 68 | — | 0170-catalogs.js |
| localName | 13259 | 8 | — | 0170-catalogs.js |
| catalogRow | 13267 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13307 | 6 | — | 0170-catalogs.js |
| argSep | 13315 | 1 | — | 0170-catalogs.js |
| syntaxText | 13316 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13327 | 4 | — | 0170-catalogs.js |
| useItem | 13331 | 5 | — | 0170-catalogs.js |
| unitText | 13374 | 5 | — | 0170-catalogs.js |
| loadSugData | 13379 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13386 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13414 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13430 | 15 | — | 0170-catalogs.js |
| unitsIn | 13447 | 14 | — | 0170-catalogs.js |
| unitNote | 13461 | 1 | — | 0170-catalogs.js |
| conversionChips | 13489 | 13 | — | 0170-catalogs.js |
| nameChips | 13504 | 40 | — | 0170-catalogs.js |
| unitCategory | 13545 | 4 | — | 0170-catalogs.js |
| showSuggest | 13549 | 11 | — | 0170-catalogs.js |
| applySuggest | 13561 | 22 | — | 0170-catalogs.js |
| ARG_WORDS | 13588 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 13630 | 62 | — | 0170-catalogs.js |
| argContext | 13698 | 18 | — | 0170-catalogs.js |
| updateArgHint | 13716 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 13753 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 13785 | 1 | — | 0180-plot.js |
| topParts | 13787 | 12 | — | 0180-plot.js |
| topEquals | 13800 | 9 | — | 0180-plot.js |
| polarText | 13810 | 1 | — | 0180-plot.js |
| lineItems | 13812 | 28 | — | 0180-plot.js |
| equal2dKey | 13844 | 1 | — | 0180-plot.js |
| equal2dFor | 13845 | 9 | — | 0180-plot.js |
| plotItems | 13854 | 7 | — | 0180-plot.js |
| itemDefines | 13864 | 1 | — | 0180-plot.js |
| boxKind | 13879 | 1 | — | 0180-plot.js |
| tRange | 13881 | 1 | — | 0180-plot.js |
| sampleCurve | 13883 | 28 | — | 0180-plot.js |
| marchCells | 13913 | 48 | — | 0180-plot.js |
| gridAxis | 13961 | 1 | — | 0180-plot.js |
| computeImplicit | 13963 | 50 | — | 0180-plot.js |
| implicitWindow | 14014 | 8 | — | 0180-plot.js |
| shownExpr | 14025 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14037 | 1 | — | 0190-sliders.js |
| fkLetters | 14040 | 4 | — | 0190-sliders.js |
| sliderLetters | 14044 | 10 | — | 0190-sliders.js |
| withSliders | 14055 | 4 | — | 0190-sliders.js |
| sliderOf | 14062 | 9 | — | 0190-sliders.js |
| sliderSet | 14071 | 5 | — | 0190-sliders.js |
| sliderValues | 14076 | 5 | — | 0190-sliders.js |
| sliderShown | 14081 | 1 | — | 0190-sliders.js |
| sliderBox | 14084 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14212 | 22 | — | 0190-sliders.js |
| sliderGif | 14236 | 39 | — | 0190-sliders.js |
| frameWithBand | 14276 | 12 | — | 0190-sliders.js |
| closedCurve | 14290 | 6 | — | 0190-sliders.js |
| selfCrossings | 14302 | 35 | — | 0190-sliders.js |
| crossesItself | 14337 | 40 | — | 0190-sliders.js |
| polarCover | 14386 | 42 | — | 0190-sliders.js |
| overlapShare | 14428 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14468 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14499 | 1 | — | 0190-sliders.js |
| curveValue | 14500 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 14521 | 23 | — | 0190-sliders.js |
| computeCurves | 14544 | 12 | — | 0190-sliders.js |
| curvesBox | 14557 | 8 | — | 0190-sliders.js |
| drawCurves | 14565 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 14585 | 10 | — | 0190-sliders.js |
| openPlot | 14595 | 213 | — | 0190-sliders.js |
| openPlotWith | 14816 | 30 | — | 0190-sliders.js |
| askEngine | 14851 | 4 | — | 0190-sliders.js |
| askNumber | 14860 | 4 | — | 0190-sliders.js |
| askText | 14866 | 1 | — | 0190-sliders.js |
| withoutC | 14870 | 8 | — | 0190-sliders.js |
| applyPending | 14879 | 45 | — | 0190-sliders.js |
| compute | 14924 | 98 | — | 0190-sliders.js |
| autoView | 15022 | 50 | — | 0190-sliders.js |
| ctlRoom | 15073 | 4 | — | 0190-sliders.js |
| withoutRoom | 15078 | 5 | — | 0190-sliders.js |
| gifRoom | 15084 | 5 | — | 0190-sliders.js |
| niceStep | 15089 | 6 | — | 0190-sliders.js |
| fmt | 15096 | 7 | — | 0190-sliders.js |
| gridValues | 15105 | 8 | — | 0190-sliders.js |
| viewOk | 15114 | 4 | — | 0190-sliders.js |
| draw | 15118 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15229 | 27 | — | 0190-sliders.js |
| shortValue | 15258 | 10 | — | 0190-sliders.js |
| zoom | 15268 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15299 | 134 | — | 0190-sliders.js |
| showPoint | 15433 | 22 | — | 0190-sliders.js |
| setItems | 15456 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15488 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 15536 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 15537 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 15542 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 15558 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 15562 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 15563 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 15578 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 15607 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 15617 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 15642 | 51 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 15703 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 15708 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 15709 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 15711 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 15715 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 15726 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 15737 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 15747 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 15773 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 15791 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 15815 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 15827 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 15836 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 15839 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 15841 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 15849 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 15869 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 15892 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 15900 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 15902 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 15916 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 15942 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 15944 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 15950 | 15 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 15965 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 15973 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 15975 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 15995 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16018 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16024 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16031 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16053 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16084 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16090 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16100 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16132 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16152 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16154 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16164 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16182 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16190 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16197 | 14 | — | 0220-only-where-the-functions.js |
| intersectParts | 16214 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16226 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16239 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16241 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16246 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16252 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16253 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16255 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16256 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16263 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16273 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16281 | 50 | — | 0220-only-where-the-functions.js |
| arcByValues | 16333 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16338 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16346 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16361 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16393 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 16462 | 65 | — | 0230-area.js |
| syncAreaBox | 16528 | 8 | — | 0230-area.js |
| setAreaOpen | 16538 | 11 | — | 0230-area.js |
| revToggled | 16551 | 11 | — | 0230-area.js |
| revFailed | 16570 | 6 | — | 0230-area.js |
| revLit | 16576 | 1 | — | 0230-area.js |
| revTo3d | 16577 | 25 | — | 0230-area.js |
| revHint | 16604 | 13 | — | 0230-area.js |
| revReady | 16619 | 7 | — | 0230-area.js |
| buildShapes | 16630 | 27 | — | 0230-area.js |
| buildShapes2d | 16657 | 1 | — | 0230-area.js |
| drawShape2d | 16660 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 16672 | 23 | — | 0230-area.js |
| areaG | 16695 | 1 | — | 0230-area.js |
| areaTyped | 16699 | 1 | — | 0230-area.js |
| areaPairChanged | 16700 | 69 | — | 0230-area.js |
| areaEdgeMoved | 16772 | 16 | — | 0230-area.js |
| findCrossings | 16792 | 44 | — | 0230-area.js |
| crossingsOver | 16839 | 12 | — | 0230-area.js |
| niceNumber | 16853 | 14 | — | 0230-area.js |
| short | 16867 | 1 | — | 0230-area.js |
| splitRoots | 16869 | 8 | — | 0230-area.js |
| computeArea | 16880 | 12 | — | 0230-area.js |
| areaNotDrawn | 16893 | 10 | — | 0230-area.js |
| areaKey | 16904 | 4 | — | 0230-area.js |
| showAreaMode | 16908 | 7 | — | 0230-area.js |
| setAreaMode | 16915 | 11 | — | 0230-area.js |
| revealArea | 16927 | 9 | — | 0230-area.js |
| computeAreaOnly | 16937 | 95 | — | 0230-area.js |
| seriesY | 17034 | 11 | — | 0230-area.js |
| drawArea | 17045 | 88 | — | 0230-area.js |
| fmtK | 17134 | 5 | — | 0230-area.js |
| revState | 17140 | 4 | — | 0230-area.js |
| revUndoable | 17144 | 12 | — | 0230-area.js |
| revRestore | 17156 | 7 | — | 0230-area.js |
| revOpen | 17164 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17183 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17184 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17186 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17191 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17203 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17206 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17219 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17234 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17283 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17290 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17297 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17308 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17331 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17352 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17366 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17376 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17380 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 17435 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 17437 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 17583 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 17610 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 17701 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 17847 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 17879 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 17892 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 17908 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 17909 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 17911 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 17923 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 17936 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 17943 | 4 | — | 0240-solids-of-revolution.js |
| radText | 17947 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 17958 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18164 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18181 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18347 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18365 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18368 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18392 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18412 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18419 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 18444 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 18457 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 18523 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 18636 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 18671 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 18684 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 18714 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 18736 | 1 | — | 0260-volume.js |
| shapeTo3d | 18738 | 7 | — | 0260-volume.js |
| buildVolume3d | 18745 | 146 | — | 0260-volume.js |
| volumeAuto | 18893 | 10 | — | 0260-volume.js |
| volumeAndSurface | 18905 | 7 | — | 0260-volume.js |
| drawSphere | 18914 | 26 | — | 0260-volume.js |
| clearVolume | 18941 | 8 | — | 0260-volume.js |
| setVolumeShade | 18951 | 15 | — | 0260-volume.js |
| solidNow | 18974 | 7 | — | 0260-volume.js |
| showSolidValues | 18981 | 17 | — | 0260-volume.js |
| solidRefresh | 18999 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19004 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19011 | 30 | — | 0260-volume.js |
| volumeSetup | 19042 | 10 | — | 0260-volume.js |
| realRegion | 19062 | 10 | — | 0260-volume.js |
| findRealRegion | 19072 | 58 | — | 0260-volume.js |
| signChanges | 19131 | 9 | — | 0260-volume.js |
| polar | 19140 | 1 | — | 0260-volume.js |
| regionExpr | 19143 | 6 | — | 0260-volume.js |
| regionNumeric | 19151 | 10 | — | 0260-volume.js |
| regionDigits | 19162 | 1 | — | 0260-volume.js |
| regionExact | 19168 | 1 | — | 0260-volume.js |
| regionIntegral | 19171 | 8 | — | 0260-volume.js |
| aboutValue | 19180 | 1 | — | 0260-volume.js |
| computeVolume | 19183 | 32 | — | 0260-volume.js |
| encOffer | 19218 | 9 | — | 0260-volume.js |
| computeSurface | 19229 | 71 | — | 0260-volume.js |
| encD | 19323 | 1 | — | 0260-volume.js |
| encGrid | 19325 | 5 | — | 0260-volume.js |
| encParts | 19331 | 22 | — | 0260-volume.js |
| encEdge | 19355 | 14 | — | 0260-volume.js |
| nearSimples | 19370 | 12 | — | 0260-volume.js |
| nearSimple | 19382 | 1 | — | 0260-volume.js |
| shiftSq | 19384 | 1 | — | 0260-volume.js |
| encValues | 19386 | 1 | — | 0260-volume.js |
| encRound | 19388 | 39 | — | 0260-volume.js |
| encRect | 19429 | 33 | — | 0260-volume.js |
| encSum | 19464 | 28 | — | 0260-volume.js |
| encNumeric | 19494 | 6 | — | 0260-volume.js |
| encText | 19501 | 12 | — | 0260-volume.js |
| encExpr | 19515 | 13 | — | 0260-volume.js |
| encIntegral | 19530 | 20 | — | 0260-volume.js |
| encRegion | 19553 | 34 | — | 0260-volume.js |
| computeEnclosed | 19588 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 19678 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 19679 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 19692 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 19704 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 19725 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 19727 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 19827 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 19900 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 19917 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 19917 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 19919 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 19927 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 19942 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 19950 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 19956 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 19991 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20001 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20013 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20097 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20103 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20112 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20191 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20193 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20202 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20227 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20258 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20324 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20344 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20357 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20368 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20369 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20375 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20433 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 20434 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 20434 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 20435 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 20436 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 20437 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 20438 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 20475 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 20489 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 20490 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 20496 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 20520 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 20529 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 20564 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 20571 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 20574 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 20581 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 20599 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 20606 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 20634 | 6 | — | 0290-3d-plot-1.js |
| viridis | 20641 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 20646 | 1 | — | 0290-3d-plot-1.js |
| build3d | 20647 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 20837 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 20850 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 20900 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 20908 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 20924 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 20958 | 16 | — | 0290-3d-plot-1.js |
| realHost | 20976 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 20977 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 20984 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 20990 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21002 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21007 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21022 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21041 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21062 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21112 | 10 | — | 0290-3d-plot-1.js |
| labText | 21123 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21126 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21127 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21138 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21153 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21158 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21177 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21192 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21221 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21223 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21225 | 1 | — | 0290-3d-plot-1.js |
| digits | 21227 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21237 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21241 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21248 | 29 | — | 0290-3d-plot-1.js |
| digText | 21278 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21287 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21289 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21291 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21295 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21307 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21387 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21396 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21412 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21419 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 21592 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 21619 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 21648 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 21669 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 21681 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 21694 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 21707 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 21765 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 21768 | 12 | — | 0290-3d-plot-1.js |
| specRims | 21797 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 21875 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 21906 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 21947 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 21992 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 21999 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22005 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22014 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22019 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22025 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22026 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22027 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22031 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22032 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22033 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22041 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22093 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22117 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22174 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22204 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22237 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22261 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22268 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22327 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22334 | 177 | — | 0300-3d-plot-2.js |
| matLook | 22545 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 22564 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 22607 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 22610 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 22611 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 22613 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 22617 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 22623 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 22738 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 22787 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 22807 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 22942 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 22955 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23012 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23133 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23298 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23341 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 23542 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 23563 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 23565 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 23576 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 23595 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 23626 | 1 | — | 0310-3d-plot-3.js |
| pp | 23628 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 23631 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 23638 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 23648 | 5 | — | 0310-3d-plot-3.js |
| earClip | 23655 | 32 | — | 0310-3d-plot-3.js |
| revolve | 23693 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 23733 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 23741 | 5 | — | 0310-3d-plot-3.js |
| extrude | 23748 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 23778 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 23780 | 5 | — | 0310-3d-plot-3.js |
| headPts | 23787 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 23804 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 23818 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 23893 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24008 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24078 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24107 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24160 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24185 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24244 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24256 | 251 | — | 0310-3d-plot-3.js |
| modelData | 24508 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 24512 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25299 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25312 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25333 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25364 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 25584 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 25585 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 25587 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 25596 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 25597 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 25599 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 25602 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 25603 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 25609 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 25620 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 25621 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 25634 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 25667 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 25681 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 25701 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 25724 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 25748 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 25768 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 25785 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 25790 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 25796 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 25810 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 25811 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 25828 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 25854 | 8 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 25865 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 25889 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 25902 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 25929 | 533 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 26472 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 26478 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 26480 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 26499 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 26557 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 26561 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 26567 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 26575 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 26588 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 26793 | 55 | savingWhat, sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 26855 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 26858 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 26861 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 26862 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 26863 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 26889 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 26896 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 26908 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 26917 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 26937 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 26960 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 26966 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 26970 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 26989 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27027 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27071 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27105 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27107 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27108 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27114 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27116 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27128 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27141 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27153 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27164 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27183 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27196 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27218 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27225 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27237 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27242 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27287 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27315 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27330 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27378 | 222 | — | 0370-volume-from-measured-values.js |
| showSphere | 27601 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 27626 | 14 | — | 0380-user-definitions.js |
| noteNames | 27641 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 27660 | 8 | — | 0380-user-definitions.js |
| noArgument | 27669 | 1 | — | 0380-user-definitions.js |
| savedForm | 27671 | 5 | — | 0380-user-definitions.js |
| defineAgain | 27676 | 30 | — | 0380-user-definitions.js |
| renameDef | 27710 | 9 | — | 0380-user-definitions.js |
| keepSaved | 27721 | 5 | — | 0380-user-definitions.js |
| defsNow | 27727 | 4 | — | 0380-user-definitions.js |
| definitionBack | 27733 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 27749 | 1 | — | 0380-user-definitions.js |
| openDefs | 27750 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 27905 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 27913 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 27932 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 27960 | 1 | — | 0400-history-search-selection.js |
| foundLines | 27970 | 1 | — | 0400-history-search-selection.js |
| selectFound | 27971 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 27980 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 27991 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 28001 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 28045 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28066 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28078 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28091 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28104 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28105 | 28 | — | 0400-history-search-selection.js |
| selKey | 28138 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28139 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28163 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28188 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28196 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28225 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 28233 | 12 | — | 0400-history-search-selection.js |
| selMore | 28245 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 28318 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28323 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 28335 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 28336 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 28352 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 28361 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 28391 | 12 | — | 0410-memory-keys.js |
| memDecimal | 28405 | 7 | — | 0410-memory-keys.js |
| showMemory | 28412 | 10 | — | 0410-memory-keys.js |
| memOp | 28428 | 18 | memory | 0410-memory-keys.js |
| unitNow | 28447 | 1 | — | 0410-memory-keys.js |
| memRecall | 28456 | 3 | — | 0410-memory-keys.js |
| memAdd | 28461 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_231 | 28531 | 6 | — | 0420-what-is-new.js |
| NEWS_23 | 28537 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 28554 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 28559 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 28576 | 9 | — | 0420-what-is-new.js |
| newsOlder | 28586 | 5 | — | 0420-what-is-new.js |
| CARDS | 28593 | 7 | — | 0420-what-is-new.js |
| tryTextbook | 28601 | 5 | — | 0420-what-is-new.js |
| closeNews | 28608 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 28609 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 28653 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 28676 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 28677 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 28680 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 28691 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 28693 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 28722 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 28732 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 28737 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 28746 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 28796 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 28798 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 28814 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 28824 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 28834 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 28842 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 28844 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 28865 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 28887 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 28905 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 28914 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 28931 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 28934 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 28940 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 28949 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 28959 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 28970 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 28995 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 28999 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29006 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29027 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29028 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29042 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29048 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29054 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29069 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29173 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29180 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 29208 | 4 | — | 0440-everyday-calculations.js |
| readBox | 29214 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 29223 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 29230 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 29237 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 29239 | 1 | — | 0440-everyday-calculations.js |
| decOf | 29245 | 3 | — | 0440-everyday-calculations.js |
| decShown | 29250 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 29255 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 29256 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 29257 | 7 | — | 0440-everyday-calculations.js |
| numBox | 29266 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 29271 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 29282 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 29289 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 29313 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 29316 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 29333 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 29364 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 29371 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 29374 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 29377 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 29381 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 29392 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 29411 | 220 | — | 0440-everyday-calculations.js |
| showTable | 29633 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 29651 | 1 | — | 0440-everyday-calculations.js |
| csvText | 29653 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 29661 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 29665 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 29672 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 29681 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 29688 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 29695 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 29723 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 29724 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 29728 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 29740 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 29754 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 29816 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 29849 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 29936 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 29949 | 32 | — | 0440-everyday-calculations.js |
| fxOf | 29986 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 29988 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 29990 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 29993 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30000 | 1 | — | 0440-everyday-calculations.js |
| grown | 30003 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30005 | 76 | — | 0440-everyday-calculations.js |
| yearLabel | 30084 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30086 | 33 | — | 0440-everyday-calculations.js |
| investLine | 30125 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 30132 | 1 | — | 0445-everyday-calculations-2.js |
| money | 30134 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 30135 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 30137 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 30137 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 30139 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 30141 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 30144 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 30148 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 30148 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 30150 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 30151 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 30152 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 30154 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 30156 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 30169 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 30173 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 30174 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 30178 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 30237 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 30247 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 30257 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 30355 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 30429 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 30478 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 30555 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 30599 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 30609 | 56 | — | 0445-everyday-calculations-2.js |
| eraOf | 30669 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 30676 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 30678 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 30698 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 30699 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 30700 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 30702 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 30705 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 30706 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 30752 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 30767 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 30771 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 30777 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 30783 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 30830 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 30846 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 30848 | 5 | — | 0460-statistics-1.js |
| statNum | 30854 | 12 | — | 0460-statistics-1.js |
| statNumAll | 30869 | 5 | — | 0460-statistics-1.js |
| statVal | 30878 | 4 | — | 0460-statistics-1.js |
| statPlain | 30890 | 3 | — | 0460-statistics-1.js |
| statTextTo | 30901 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 30913 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 30925 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 30938 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 30945 | 4 | — | 0460-statistics-1.js |
| statMedian | 30955 | 1 | — | 0460-statistics-1.js |
| statSum | 30959 | 5 | — | 0460-statistics-1.js |
| statOne | 30965 | 17 | — | 0460-statistics-1.js |
| allSame | 30985 | 1 | — | 0460-statistics-1.js |
| statLine | 30988 | 17 | — | 0460-statistics-1.js |
| statR2 | 31007 | 10 | — | 0460-statistics-1.js |
| statModels | 31018 | 107 | — | 0460-statistics-1.js |
| NOTE_EX | 31138 | 5 | — | 0460-statistics-1.js |
| noteAmount | 31152 | 1 | — | 0460-statistics-1.js |
| notePut | 31153 | 1 | — | 0460-statistics-1.js |
| noteSum | 31154 | 1 | — | 0460-statistics-1.js |
| noteExpand | 31155 | 21 | — | 0460-statistics-1.js |
| slipKey | 31204 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 31206 | 155 | — | 0460-statistics-1.js |
| importDecode | 31376 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 31394 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 31415 | 7 | — | 0460-statistics-1.js |
| importParse | 31423 | 33 | — | 0460-statistics-1.js |
| importFailText | 31456 | 9 | — | 0460-statistics-1.js |
| messageSheet | 31467 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 31482 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 31558 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 31582 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 31588 | 2 | — | 0460-statistics-1.js |
| noteWord | 31592 | 1 | — | 0460-statistics-1.js |
| noteUses | 31594 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 31608 | 689 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 32302 | 9 | — | 0470-statistics-2.js |
| DISTS | 32312 | 7 | — | 0470-statistics-2.js |
| distCheck | 32321 | 7 | — | 0470-statistics-2.js |
| distPdf | 32329 | 14 | — | 0470-statistics-2.js |
| distMoments | 32364 | 7 | — | 0470-statistics-2.js |
| distRange | 32371 | 8 | — | 0470-statistics-2.js |
| distExpr | 32385 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 32402 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 32445 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 32473 | 15 | — | 0470-statistics-2.js |
| niceTicks | 32489 | 8 | — | 0470-statistics-2.js |
| tickNum | 32497 | 1 | — | 0470-statistics-2.js |
| binStep | 32501 | 10 | — | 0470-statistics-2.js |
| statPoly | 32512 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 32533 | 1 | — | 0470-statistics-2.js |
| fitLocked | 32535 | 1 | — | 0470-statistics-2.js |
| statsNow | 32541 | 1 | — | 0470-statistics-2.js |
| statsWith | 32548 | 7 | — | 0470-statistics-2.js |
| statOneDec | 32560 | 20 | — | 0470-statistics-2.js |
| statSqrt | 32583 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 32597 | 746 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 33347 | 4 | — | 0470-statistics-2.js |
| fuelTo | 33351 | 1 | — | 0470-statistics-2.js |
| fuelFrom | 33352 | 1 | — | 0470-statistics-2.js |
| unitKind | 33363 | 1 | — | 0470-statistics-2.js |
| convUnits | 33366 | 1 | — | 0470-statistics-2.js |
| unitShort | 33368 | 1 | — | 0470-statistics-2.js |
| unitName | 33370 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 33372 | 1 | — | 0470-statistics-2.js |
| unitKindName | 33373 | 1 | — | 0470-statistics-2.js |
| unitGroup | 33375 | 1 | — | 0470-statistics-2.js |
| unitBeside | 33377 | 4 | — | 0470-statistics-2.js |
| plainText | 33387 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 33389 | 6 | — | 0470-statistics-2.js |
| currencySign | 33396 | 4 | — | 0470-statistics-2.js |
| unitFlag | 33401 | 1 | — | 0470-statistics-2.js |
| usualUnits | 33403 | 2 | — | 0470-statistics-2.js |
| lastUnits | 33406 | 1 | — | 0470-statistics-2.js |
| unitParts | 33408 | 12 | — | 0470-statistics-2.js |
| unitFind | 33421 | 13 | — | 0470-statistics-2.js |
| pickUnit | 33435 | 33 | — | 0470-statistics-2.js |
| openConverter | 33470 | 5 | — | 0470-statistics-2.js |
| convertPane | 33482 | 6 | — | 0470-statistics-2.js |
| buildConverter | 33489 | 248 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 33943 | 1 | — | 0480-tools-1.js |
| toolMatches | 33944 | 6 | — | 0480-tools-1.js |
| toolTexts | 33955 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 33968 | 1 | — | 0480-tools-1.js |
| loadIT0 | 33977 | 4 | — | 0480-tools-1.js |
| toolMoment | 33986 | 1 | — | 0480-tools-1.js |
| toolCopy | 33987 | 1 | — | 0480-tools-1.js |
| toolKeep | 33988 | 1 | — | 0480-tools-1.js |
| toolMemo | 33990 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 33991 | 1 | — | 0480-tools-1.js |
| itApi | 33992 | 8 | — | 0480-tools-1.js |
| loadCAD | 34001 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 34007 | 4 | — | 0480-tools-1.js |
| cadApi | 34011 | 12 | — | 0480-tools-1.js |
| openCAD | 34023 | 4 | — | 0480-tools-1.js |
| pickCad | 34029 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 34054 | 8 | — | 0480-tools-1.js |
| cadArrived | 34062 | 26 | — | 0480-tools-1.js |
| loadAR | 34089 | 1 | — | 0480-tools-1.js |
| loadAR0 | 34092 | 4 | — | 0480-tools-1.js |
| arApi | 34098 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 34105 | 3 | — | 0480-tools-1.js |
| loadTech | 34111 | 4 | — | 0480-tools-1.js |
| jsonOf | 34115 | 1 | — | 0480-tools-1.js |
| techApi | 34116 | 23 | — | 0480-tools-1.js |
| openTech | 34139 | 3 | — | 0480-tools-1.js |
| openToolLine | 34143 | 1 | — | 0480-tools-1.js |
| itKindOf | 34148 | 17 | — | 0480-tools-1.js |
| itWork | 34165 | 4 | — | 0480-tools-1.js |
| itPreview | 34170 | 8 | — | 0480-tools-1.js |
| itCommit | 34179 | 13 | — | 0480-tools-1.js |
| updateItBand | 34195 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 34211 | 3 | — | 0480-tools-1.js |
| useTool | 34214 | 11 | — | 0480-tools-1.js |
| toolRow | 34225 | 5 | — | 0480-tools-1.js |
| openTools | 34230 | 57 | — | 0480-tools-1.js |
| PH_CATS | 34296 | 2 | — | 0480-tools-1.js |
| PV | 34299 | 23 | — | 0480-tools-1.js |
| PHYS | 34324 | 146 | — | 0480-tools-1.js |
| sigDigits | 34471 | 8 | — | 0480-tools-1.js |
| sigRound | 34483 | 16 | — | 0480-tools-1.js |
| unitShow | 34500 | 1 | — | 0480-tools-1.js |
| supNum | 34501 | 1 | — | 0480-tools-1.js |
| unitDim | 34504 | 8 | — | 0480-tools-1.js |
| closedExpr | 34515 | 1 | — | 0480-tools-1.js |
| physValue | 34516 | 16 | — | 0480-tools-1.js |
| physParse | 34533 | 6 | — | 0480-tools-1.js |
| physAsk | 34552 | 1 | — | 0480-tools-1.js |
| physGate | 34554 | 21 | — | 0480-tools-1.js |
| physSolve | 34575 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 34627 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 34824 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 34825 | 1 | — | 0480-tools-1.js |
| prRng | 34828 | 5 | — | 0480-tools-1.js |
| prGcd | 34833 | 1 | — | 0480-tools-1.js |
| prQ | 34834 | 1 | — | 0480-tools-1.js |
| prQtext | 34835 | 1 | — | 0480-tools-1.js |
| prPoly | 34838 | 9 | — | 0480-tools-1.js |
| prMake | 34848 | 75 | — | 0480-tools-1.js |
| prSteps | 34924 | 1 | — | 0480-tools-1.js |
| prAsk | 34925 | 6 | — | 0480-tools-1.js |
| prAnswer | 34932 | 8 | — | 0480-tools-1.js |
| prParts | 34941 | 7 | — | 0480-tools-1.js |
| prJudge | 34949 | 23 | — | 0480-tools-1.js |
| prHint | 34973 | 11 | — | 0480-tools-1.js |
| prRedo | 34984 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 34985 | 1 | — | 0480-tools-1.js |
| prRedoDel | 34986 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 34990 | 2 | — | 0480-tools-1.js |
| prIsIT | 34992 | 1 | — | 0480-tools-1.js |
| prSub | 34993 | 1 | — | 0480-tools-1.js |
| prGroup4 | 34994 | 1 | — | 0480-tools-1.js |
| prMakeIT | 34995 | 76 | — | 0480-tools-1.js |
| prAskIT | 35071 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 35097 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 35109 | 18 | — | 0480-tools-1.js |
| prHintIT | 35128 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 35156 | 32 | — | 0480-tools-1.js |
| itGoName | 35304 | 6 | — | 0490-tools-2.js |
| itGo | 35310 | 4 | — | 0490-tools-2.js |
| itIndexInto | 35315 | 23 | — | 0490-tools-2.js |
| openITIndex | 35338 | 12 | — | 0490-tools-2.js |
| prPrintPage | 35352 | 13 | — | 0490-tools-2.js |
| prPrint | 35365 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 35375 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 35485 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 35569 | 1 | — | 0490-tools-2.js |
| cardOf | 35578 | 1 | — | 0490-tools-2.js |
| levelName | 35579 | 1 | — | 0490-tools-2.js |
| openLearn | 35580 | 30 | — | 0490-tools-2.js |
| cardGraph | 35611 | 37 | — | 0490-tools-2.js |
| cardExample | 35652 | 18 | — | 0490-tools-2.js |
| cardSection | 35670 | 1 | — | 0490-tools-2.js |
| symLearned | 35687 | 1 | — | 0490-tools-2.js |
| symDictInto | 35688 | 25 | — | 0490-tools-2.js |
| symExample | 35717 | 7 | — | 0490-tools-2.js |
| symSlider | 35725 | 28 | — | 0490-tools-2.js |
| openSymCard | 35754 | 25 | — | 0490-tools-2.js |
| openSymPractice | 35781 | 33 | — | 0490-tools-2.js |
| openCard | 35815 | 34 | — | 0490-tools-2.js |
| autoArgs | 35850 | 1 | — | 0490-tools-2.js |
| openAutoCard | 35851 | 27 | — | 0490-tools-2.js |
| keyWhere | 35882 | 8 | — | 0490-tools-2.js |
| howShown | 35890 | 1 | — | 0490-tools-2.js |
| howGo | 35891 | 1 | — | 0490-tools-2.js |
| howRow | 35892 | 9 | — | 0490-tools-2.js |
| cardForLine | 35902 | 24 | — | 0490-tools-2.js |
| cardKeys | 35927 | 1 | — | 0490-tools-2.js |
| cardHow | 35932 | 7 | — | 0490-tools-2.js |
| lsE | 35940 | 1 | — | 0490-tools-2.js |
| lsS | 35941 | 1 | — | 0490-tools-2.js |
| ownText | 35943 | 1 | — | 0490-tools-2.js |
| lessonFill | 35954 | 10 | — | 0490-tools-2.js |
| prHow | 35966 | 1 | — | 0490-tools-2.js |
| unitSheet | 35969 | 10 | — | 0490-tools-2.js |
| newestLine | 35982 | 1 | — | 0490-tools-2.js |
| openToolId | 35983 | 1 | — | 0490-tools-2.js |
| open3dTry | 35984 | 7 | — | 0490-tools-2.js |
| needLine | 35991 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 35992 | 36 | — | 0490-tools-2.js |
| openAppCard | 36028 | 9 | — | 0490-tools-2.js |
| ownFormulas | 36047 | 4 | — | 0490-tools-2.js |
| openAreaTool | 36052 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 36060 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 36072 | 8 | — | 0500-lists.js |
| openLists | 36080 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 36104 | 2 | — | 0510-result-actions.js |
| copyActs | 36106 | 1 | — | 0510-result-actions.js |
| valueSheet | 36107 | 6 | — | 0510-result-actions.js |
| resultSheet | 36121 | 11 | — | 0510-result-actions.js |
| shownToEngine | 36134 | 7 | — | 0510-result-actions.js |
| keepResult | 36149 | 8 | — | 0510-result-actions.js |
| keepResultLine | 36159 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 36332 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 36540 | 36 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 36583 | 1 | — | 0520-settings.js |
| updateChips | 36584 | 12 | — | 0520-settings.js |
| fitBar | 36604 | 6 | — | 0520-settings.js |
| fitEntry | 36629 | 27 | — | 0520-settings.js |
| fieldInSight | 36658 | 6 | — | 0520-settings.js |
| setPrecisionNow | 36668 | 10 | — | 0520-settings.js |
| precisionOther | 36679 | 6 | — | 0520-settings.js |
| cycle | 36685 | 7 | — | 0520-settings.js |
| quickNow | 36696 | 1 | — | 0520-settings.js |
| quickSheet | 36697 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 36719 | 6 | — | 0520-settings.js |
| saveSettings | 36730 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 36748 | 5 | — | 0530-about.js |
| shareApp | 36754 | 6 | — | 0530-about.js |
| sendFeedback | 36762 | 9 | — | 0530-about.js |
| openAbout | 36771 | 51 | — | 0530-about.js |
| loadLicenses | 36823 | 10 | — | 0530-about.js |
| openLicenses | 36833 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 36862 | 1 | — | 0540-pro.js |
| proPrompt | 36868 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 36905 | 5 | — | 0540-pro.js |
| openTerms | 36913 | 1 | — | 0540-pro.js |
| cautionLine | 36919 | 4 | — | 0540-pro.js |
| joinSentences | 36924 | 4 | — | 0540-pro.js |
| PRO_FIXED | 36929 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 36941 | 1 | — | 0540-pro.js |
| PRO_LINE | 36943 | 24 | — | 0540-pro.js |
| PRO_INFO | 36968 | 32 | — | 0540-pro.js |
| proFeatures | 37004 | 7 | — | 0540-pro.js |
| proIco | 37034 | 6 | — | 0540-pro.js |
| freeFeatures | 37041 | 6 | — | 0540-pro.js |
| openPro | 37047 | 7 | — | 0540-pro.js |
| proStrip | 37058 | 18 | — | 0540-pro.js |
| fillPro | 37076 | 78 | — | 0540-pro.js |
| buyPro | 37154 | 4 | — | 0540-pro.js |
| restorePro | 37158 | 5 | — | 0540-pro.js |
| proChanged | 37164 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 37180 | 30 | — | 0550-export.js |
| plainNumber | 37215 | 4 | — | 0550-export.js |
| clearHistImport | 37227 | 4 | histImport | 0550-export.js |
| importHistory | 37231 | 6 | histImport | 0550-export.js |
| csvContext | 37252 | 6 | — | 0550-export.js |
| readContext | 37258 | 13 | — | 0550-export.js |
| mapSnapshot | 37271 | 1 | — | 0550-export.js |
| fitFormOk | 37276 | 1 | — | 0550-export.js |
| histArith | 37277 | 1 | — | 0550-export.js |
| histValueOk | 37278 | 1 | — | 0550-export.js |
| saysExact | 37281 | 1 | — | 0550-export.js |
| keptValueOk | 37282 | 1 | — | 0550-export.js |
| histDec | 37290 | 1 | — | 0550-export.js |
| histKindCell | 37298 | 1 | — | 0550-export.js |
| histValueCell | 37306 | 1 | — | 0550-export.js |
| histSolFits | 37309 | 9 | — | 0550-export.js |
| histValueFits | 37321 | 21 | — | 0550-export.js |
| histToolFromFile | 37346 | 15 | — | 0550-export.js |
| exprForm | 37365 | 1 | — | 0550-export.js |
| histKeyExpr | 37366 | 1 | — | 0550-export.js |
| histFromComma | 37368 | 7 | — | 0550-export.js |
| histFromFile | 37379 | 6 | — | 0550-export.js |
| histExprFromFile | 37388 | 4 | — | 0550-export.js |
| histMinute | 37394 | 1 | — | 0550-export.js |
| histFileSame | 37407 | 23 | — | 0550-export.js |
| histAnswerKey | 37433 | 6 | — | 0550-export.js |
| histSameLine | 37442 | 2 | — | 0550-export.js |
| renumberRead | 37448 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 37463 | 6 | — | 0550-export.js |
| parseHistoryFile | 37470 | 94 | — | 0550-export.js |
| histCsvKey | 37589 | 1 | — | 0550-export.js |
| readHistoryFile | 37598 | 85 | histPinned | 0550-export.js |
| historyFileText | 37687 | 1 | — | 0550-export.js |
| exportHistory | 37690 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 37721 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 37726 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 37734 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 37744 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 37750 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 37759 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 37777 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 37807 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 37830 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 37837 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 37874 | 7 | — | 0570-back-pause.js |
| resetKeys | 37885 | 5 | — | 0570-back-pause.js |
| resetSheet | 37890 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 37915 | 12 | — | 0570-back-pause.js |
| undoReady | 37929 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 37933 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 37935 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 37938 | 7 | — | 0570-back-pause.js |
| resetAll | 37945 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 37975 | 5 | — | 0570-back-pause.js |
| putBackDefs | 37984 | 23 | — | 0570-back-pause.js |
| defsOf | 38007 | 1 | — | 0570-back-pause.js |
| namesGone | 38009 | 10 | — | 0570-back-pause.js |
| putBackLater | 38022 | 7 | — | 0570-back-pause.js |
| lostSheet | 38031 | 10 | — | 0570-back-pause.js |
| resetUndo | 38041 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 38102 | 7 | — | 0570-back-pause.js |
| backupPartOf | 38111 | 4 | — | 0570-back-pause.js |
| plainObj | 38115 | 1 | — | 0570-back-pause.js |
| keptInner | 38117 | 1 | — | 0570-back-pause.js |
| nameOk | 38119 | 1 | — | 0570-back-pause.js |
| textOk | 38120 | 1 | — | 0570-back-pause.js |
| defVarOk | 38121 | 1 | — | 0570-back-pause.js |
| defFuncOk | 38122 | 1 | — | 0570-back-pause.js |
| symIdsOk | 38125 | 2 | — | 0570-back-pause.js |
| backupValue | 38128 | 57 | — | 0570-back-pause.js |
| backupCheck | 38188 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 38237 | 4 | — | 0570-back-pause.js |
| utf8Size | 38262 | 10 | — | 0570-back-pause.js |
| megabytes | 38272 | 1 | — | 0570-back-pause.js |
| groupedInt | 38273 | 1 | — | 0570-back-pause.js |
| backupOver | 38275 | 35 | — | 0570-back-pause.js |
| backupData | 38311 | 24 | — | 0570-back-pause.js |
| backupExport | 38335 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 38372 | 12 | — | 0570-back-pause.js |
| backupImportPick | 38386 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 38404 | 13 | — | 0570-back-pause.js |
| backupArrived | 38418 | 7 | — | 0570-back-pause.js |
| backupSheet | 38426 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 38456 | 1 | — | 0570-back-pause.js |
| defineEach | 38458 | 13 | — | 0570-back-pause.js |
| backupApply | 38471 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 38522 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 38523 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 38556 | 3 | — | 0580-boot.js |
| activeSkin | 38559 | 1 | — | 0580-boot.js |
| skinFace | 38561 | 6 | — | 0580-boot.js |
| openSettingAt | 38568 | 8 | — | 0580-boot.js |
| openThemes | 38577 | 5 | — | 0580-boot.js |
| closeSkinTip | 38587 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 38588 | 21 | skinTip | 0580-boot.js |
| tellBars | 38612 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 38622 | 7 | — | 0580-boot.js |
| addKeyHint | 38630 | 4 | — | 0580-boot.js |
| syncKeyHints | 38634 | 6 | — | 0580-boot.js |
| fitKeyHints | 38642 | 13 | — | 0580-boot.js |
| applyTheme | 38656 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 38687 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 38712 | 19 | — | 0580-boot.js |
| chooseLanguage | 38734 | 5 | — | 0580-boot.js |
| langAutoLabel | 38740 | 5 | — | 0580-boot.js |
| langAutoNote | 38745 | 1 | — | 0580-boot.js |
| setLanguage | 38746 | 25 | — | 0580-boot.js |
| boot | 38795 | 29 | — | 0580-boot.js |
| startupMark | 38829 | 8 | — | 0580-boot.js |
| startEngine | 38837 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
