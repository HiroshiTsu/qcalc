# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 38,899、ページの関数の一番上の関数 1,776、共有の変数（let）123。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 24517 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 32602 | 746 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 31613 | 689 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 25934 | 533 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5667 | 271 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 24261 | 251 | 3D plot | 0310-3d-plot-3.js |
| buildConverter | 33494 | 248 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openSections | 27383 | 222 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 29416 | 220 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 14600 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 36337 | 208 | settings | 0520-settings.js |
| curveSolidShape | 17963 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 26593 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23346 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9608 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 20652 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 34632 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22339 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21424 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18186 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 23138 | 161 | 3D plot | 0300-3d-plot-2.js |
| applyHistEdit | 12041 | 160 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| notePasteRead | 31211 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 27755 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 18750 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 34329 | 146 | tools | 0480-tools-1.js |
| revShells | 17442 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 17706 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 4990 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15304 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12210 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1844 | 7 | 10 | addToolLine, commitWork, keepResultLine, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2839 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 29653 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1666 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11350 | 40 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1851 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2344 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 27936 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8724 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2806 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 28049 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 31485 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1848 | 57 | 2 | keepLine, releaseKept |
| histSel | 1826 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1853 | 8 | 2 | liveCell, liveCellOff |
| page | 2135 | 7 | 2 | setPage, settingsChanged |
| sugData | 13352 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1828 | 5 | 2 | memAdd, memOp |
| backupTip | 38526 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1826 | 4 | 2 | closeNews, showNews |
| fromBand | 1854 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5596 | 4 | 2 | commit, commitWork |
| ansLater | 567 | 3 | 2 | ansAgain, ansBack |
| committing | 5596 | 3 | 2 | commit, commitWork |
| skinTip | 38591 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 347 | 2 | 2 | hideToast, toast |
| histQuery | 1826 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1853 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1924 | 2 | 2 | autoFold, foldKeys |
| refitT | 837 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 918 | 1 | 2 | openSettings, saveSettings |
| livePending | 1852 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5596 | 1 | 2 | commitWork, startEngine |
| nextOpts | 12699 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13352 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 37229 | 1 | 2 | clearHistImport, importHistory |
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
| digitsSeen | 28838 | 4 | 1 | digitsMark |
| histReveal | 1857 | 3 | 1 | revealHistLine |
| pinch | 1984 | 3 | 1 | bindPinch |
| engineName | 36743 | 3 | 1 | startEngine |
| ansFromPage | 577 | 2 | 1 | setAnsFromPage |
| liveRes | 1852 | 2 | 1 | showPreview |
| progEl | 2516 | 2 | 1 | progBand |
| rpnEl | 2716 | 2 | 1 | rpnPaint |
| previewTimer | 3552 | 2 | 1 | exprChanged |
| busyTimer | 5596 | 2 | 1 | commitWork |
| flashTimer | 5961 | 2 | 1 | flashRecorded |
| iRad | 15710 | 2 | 1 | computeCurveSolid |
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
| showUnitLine | 5449 | 25 | — | 0100-giac-1.js |
| showPreview | 5482 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5494 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5495 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5496 | 36 | — | 0100-giac-1.js |
| inchHint | 5535 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5549 | 1 | — | 0100-giac-1.js |
| symbolNote | 5552 | 21 | — | 0100-giac-1.js |
| inNote | 5574 | 4 | — | 0100-giac-1.js |
| inchNote | 5578 | 10 | — | 0100-giac-1.js |
| cutMessage | 5589 | 6 | — | 0100-giac-1.js |
| fieldEnd | 5611 | 1 | — | 0100-giac-1.js |
| fieldStep | 5612 | 1 | — | 0100-giac-1.js |
| later | 5613 | 1 | — | 0100-giac-1.js |
| waits | 5614 | 1 | — | 0100-giac-1.js |
| commit | 5635 | 17 | committing, stopping | 0100-giac-1.js |
| unanswered | 5654 | 7 | — | 0100-giac-1.js |
| exactCame | 5664 | 3 | — | 0100-giac-1.js |
| commitWork | 5667 | 271 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5953 | 1 | — | 0100-giac-1.js |
| keptStale | 5954 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5958 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5962 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 5972 | 12 | — | 0100-giac-1.js |
| keepLine | 5984 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 6025 | 20 | — | 0100-giac-1.js |
| releaseKept | 6047 | 31 | kept | 0100-giac-1.js |
| keptRoom | 6079 | 1 | — | 0100-giac-1.js |
| keptCut | 6086 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6137 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6162 | 13 | defCount | 0100-giac-1.js |
| saveArgs | 6193 | 16 | — | 0100-giac-1.js |
| definitionMade | 6209 | 27 | — | 0100-giac-1.js |
| setInput | 6236 | 12 | — | 0100-giac-1.js |
| hasAns | 6254 | 1 | — | 0110-giac-2.js |
| ansResolved | 6255 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6276 | 7 | — | 0110-giac-2.js |
| announce | 6308 | 7 | — | 0110-giac-2.js |
| formBoxes | 6341 | 1 | — | 0110-giac-2.js |
| cfRow | 6343 | 1 | — | 0110-giac-2.js |
| cfCol | 6344 | 1 | — | 0110-giac-2.js |
| cfOp | 6345 | 1 | — | 0110-giac-2.js |
| cfBig | 6346 | 1 | — | 0110-giac-2.js |
| cfT | 6347 | 1 | — | 0110-giac-2.js |
| cfLbl | 6348 | 1 | — | 0110-giac-2.js |
| textWidth | 6448 | 1 | — | 0110-giac-2.js |
| cfTeX | 6450 | 1 | — | 0110-giac-2.js |
| renderTeX | 6451 | 4 | — | 0110-giac-2.js |
| scanBox | 6459 | 11 | — | 0110-giac-2.js |
| boxText | 6471 | 5 | — | 0110-giac-2.js |
| asUnknown | 6479 | 5 | — | 0110-giac-2.js |
| formUnknown | 6487 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6489 | 9 | — | 0110-giac-2.js |
| formVar | 6499 | 5 | — | 0110-giac-2.js |
| formValue | 6504 | 10 | — | 0110-giac-2.js |
| eqNames | 6515 | 4 | — | 0110-giac-2.js |
| countEq | 6519 | 1 | — | 0110-giac-2.js |
| formProblems | 6521 | 36 | — | 0110-giac-2.js |
| formMissing | 6558 | 9 | — | 0110-giac-2.js |
| openForm | 6568 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6691 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6753 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6777 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6827 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6831 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6866 | 7 | — | 0110-giac-2.js |
| showCellPos | 6873 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6878 | 27 | — | 0110-giac-2.js |
| equationsLayout | 6907 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6917 | 1 | — | 0110-giac-2.js |
| buildEquations | 6918 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6952 | 2 | — | 0110-giac-2.js |
| removeEquation | 6954 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6965 | 6 | — | 0110-giac-2.js |
| eqSide | 6972 | 5 | — | 0110-giac-2.js |
| solveExpr | 6977 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6991 | 4 | — | 0110-giac-2.js |
| closeForm | 6995 | 11 | editTarget | 0110-giac-2.js |
| formNext | 7007 | 4 | — | 0110-giac-2.js |
| focusBox | 7014 | 8 | editTarget | 0110-giac-2.js |
| formMove | 7023 | 11 | — | 0110-giac-2.js |
| formEnter | 7037 | 17 | — | 0110-giac-2.js |
| formChanged | 7054 | 68 | — | 0110-giac-2.js |
| revealResult | 7126 | 14 | — | 0110-giac-2.js |
| formInsert | 7141 | 17 | — | 0110-giac-2.js |
| formCalculate | 7158 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7191 | 8 | — | 0110-giac-2.js |
| formRestore | 7199 | 8 | — | 0110-giac-2.js |
| formRemember | 7208 | 19 | — | 0110-giac-2.js |
| keepDraft | 7230 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7235 | 5 | — | 0110-giac-2.js |
| formStep | 7241 | 14 | — | 0110-giac-2.js |
| formClear | 7255 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7266 | 23 | — | 0110-giac-2.js |
| matrixCells | 7290 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7300 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7313 | 8 | — | 0110-giac-2.js |
| tableIn | 7330 | 18 | — | 0110-giac-2.js |
| splitRow | 7348 | 1 | — | 0110-giac-2.js |
| pasteValue | 7355 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7363 | 10 | — | 0110-giac-2.js |
| pastedValues | 7374 | 7 | — | 0110-giac-2.js |
| pastedCells | 7382 | 8 | — | 0110-giac-2.js |
| pasteText | 7392 | 6 | — | 0110-giac-2.js |
| clipApi | 7401 | 1 | — | 0110-giac-2.js |
| clipShow | 7404 | 4 | — | 0110-giac-2.js |
| clipLook | 7408 | 8 | — | 0110-giac-2.js |
| clipPaste | 7416 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7429 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7498 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7507 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7536 | 27 | — | 0110-giac-2.js |
| parseBlock | 7564 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7578 | 21 | — | 0110-giac-2.js |
| formPaste | 7599 | 28 | — | 0110-giac-2.js |
| splitTop | 7629 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7640 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7683 | 9 | — | 0110-giac-2.js |
| hasX | 7698 | 1 | — | 0110-giac-2.js |
| r6 | 7699 | 1 | — | 0110-giac-2.js |
| eqVars | 7700 | 4 | — | 0110-giac-2.js |
| formGraphable | 7704 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7724 | 12 | — | 0110-giac-2.js |
| around | 7736 | 1 | — | 0110-giac-2.js |
| pairText | 7737 | 1 | — | 0110-giac-2.js |
| formGraph | 7738 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7822 | 11 | — | 0120-giac-3.js |
| plotSystem | 7834 | 15 | — | 0120-giac-3.js |
| matrixRows | 7860 | 15 | — | 0120-giac-3.js |
| graphRoute | 7875 | 39 | — | 0120-giac-3.js |
| graphOf | 7914 | 23 | — | 0120-giac-3.js |
| graphLabel | 7938 | 2 | — | 0120-giac-3.js |
| plottable | 7945 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7954 | 1 | — | 0120-giac-3.js |
| beforeClose | 7956 | 4 | — | 0120-giac-3.js |
| selectBox | 7962 | 17 | — | 0120-giac-3.js |
| firstPart | 7981 | 1 | — | 0120-giac-3.js |
| referenceParts | 7995 | 1 | — | 0120-giac-3.js |
| referenceText | 7996 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7997 | 1 | — | 0120-giac-3.js |
| lineRefs | 7999 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 8000 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 8027 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8049 | 1 | — | 0120-giac-3.js |
| refsPut | 8051 | 22 | — | 0120-giac-3.js |
| putAns | 8079 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8090 | 1 | — | 0120-giac-3.js |
| isOwnName | 8101 | 1 | — | 0120-giac-3.js |
| ansApart | 8102 | 1 | — | 0120-giac-3.js |
| ansFixed | 8103 | 12 | — | 0120-giac-3.js |
| ansNot | 8115 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8129 | 1 | — | 0120-giac-3.js |
| hasConstant | 8162 | 4 | — | 0120-giac-3.js |
| rowValue | 8167 | 9 | — | 0120-giac-3.js |
| insertText | 8180 | 1 | — | 0120-giac-3.js |
| wrapValue | 8181 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8184 | 7 | — | 0120-giac-3.js |
| roundHowText | 8192 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8198 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8204 | 1 | — | 0120-giac-3.js |
| sureZeros | 8209 | 5 | — | 0120-giac-3.js |
| farFrom | 8215 | 8 | — | 0120-giac-3.js |
| halfUlp | 8224 | 1 | — | 0120-giac-3.js |
| keptValue | 8232 | 10 | — | 0120-giac-3.js |
| applyUnc | 8244 | 1 | — | 0120-giac-3.js |
| settlePM | 8249 | 1 | — | 0120-giac-3.js |
| settleUnc | 8254 | 23 | — | 0120-giac-3.js |
| pmRight | 8294 | 1 | — | 0120-giac-3.js |
| lossKind | 8295 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8310 | 1 | — | 0120-giac-3.js |
| lossFound | 8314 | 18 | — | 0120-giac-3.js |
| settleLoss | 8334 | 35 | — | 0120-giac-3.js |
| lossPreview | 8371 | 6 | — | 0120-giac-3.js |
| decParts | 8379 | 1 | — | 0120-giac-3.js |
| sigDigits | 8381 | 1 | — | 0120-giac-3.js |
| roundSig | 8383 | 1 | — | 0120-giac-3.js |
| decAgree | 8385 | 1 | — | 0120-giac-3.js |
| curPrecision | 8387 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8391 | 1 | — | 0120-giac-3.js |
| ansBack | 8407 | 10 | ansLater | 0120-giac-3.js |
| isSure | 8425 | 1 | — | 0120-giac-3.js |
| bigGet | 8431 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8434 | 1 | — | 0120-giac-3.js |
| bigTried | 8435 | 1 | — | 0120-giac-3.js |
| hpGet | 8436 | 1 | — | 0120-giac-3.js |
| selUnc | 8440 | 5 | — | 0120-giac-3.js |
| lineUsable | 8446 | 1 | — | 0120-giac-3.js |
| refApprox | 8448 | 7 | — | 0120-giac-3.js |
| refineRefs | 8459 | 36 | — | 0120-giac-3.js |
| askExact | 8505 | 8 | — | 0120-giac-3.js |
| askValue | 8513 | 8 | — | 0120-giac-3.js |
| sameAsShown | 8523 | 23 | — | 0120-giac-3.js |
| knowSure | 8548 | 26 | — | 0120-giac-3.js |
| sureRefs | 8575 | 6 | — | 0120-giac-3.js |
| lineAgain | 8586 | 1 | — | 0120-giac-3.js |
| ungrouped | 8587 | 1 | — | 0120-giac-3.js |
| bigExact | 8588 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8629 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8641 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8647 | 4 | — | 0120-giac-3.js |
| insertResult | 8652 | 37 | tapRef | 0120-giac-3.js |
| addTapMark | 8691 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8700 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8702 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8708 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8709 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8717 | 1 | — | 0120-giac-3.js |
| renderHistory | 8725 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8764 | 4 | — | 0120-giac-3.js |
| drawOlder | 8768 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8783 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8787 | 12 | — | 0120-giac-3.js |
| historyItem | 8800 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8863 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8889 | 16 | — | 0120-giac-3.js |
| oneItems | 8912 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8913 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8914 | 11 | — | 0120-giac-3.js |
| oneLines | 8925 | 14 | — | 0120-giac-3.js |
| edgeFade | 8941 | 6 | — | 0120-giac-3.js |
| fadeSel | 8951 | 1 | — | 0120-giac-3.js |
| fadesIn | 8952 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8965 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8977 | 27 | — | 0120-giac-3.js |
| placeNumbers | 9008 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 9060 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9061 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9069 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9104 | 1 | — | 0120-giac-3.js |
| historyMenu | 9105 | 93 | — | 0120-giac-3.js |
| functionOfX | 9201 | 8 | — | 0120-giac-3.js |
| outerParens | 9210 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9229 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9288 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9298 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9308 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 9321 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9326 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 9338 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9340 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9353 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9356 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9376 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9382 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9383 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9390 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9420 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9421 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9425 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9443 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9561 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9608 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9799 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9861 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9896 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9917 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 11031 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11045 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11048 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11054 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11055 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11072 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11076 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11077 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11089 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11099 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11161 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11201 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11334 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11376 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11383 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11384 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11396 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11397 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11398 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11399 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11405 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11431 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11445 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11452 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11468 | 61 | — | 0150-a-line-of-the.js |
| liveCell | 11536 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11578 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11587 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11596 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11605 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11615 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11631 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11639 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11645 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11661 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11666 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11678 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11679 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11681 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11684 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11690 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11703 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11704 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11706 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11713 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11731 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11742 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11747 | 10 | — | 0150-a-line-of-the.js |
| ownAns | 11761 | 12 | — | 0150-a-line-of-the.js |
| memValue | 11777 | 6 | — | 0150-a-line-of-the.js |
| memPut | 11784 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 11792 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11793 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 11842 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11844 | 42 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11891 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11909 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11917 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11938 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11939 | 13 | — | 0150-a-line-of-the.js |
| redrawEntries | 11952 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 11968 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12002 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12016 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12023 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12024 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12036 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12041 | 160 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12202 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12212 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12230 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12239 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12260 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12266 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12287 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12293 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12303 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12318 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12350 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12355 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12394 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12424 | 4 | — | 0150-a-line-of-the.js |
| layers | 12428 | 17 | — | 0150-a-line-of-the.js |
| panel | 12447 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12492 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12567 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12575 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 12592 | 50 | — | 0150-a-line-of-the.js |
| openRates | 12643 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 12673 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 12700 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 12705 | 14 | — | 0160-examples.js |
| runStarter | 12719 | 6 | nextOpts | 0160-examples.js |
| inRadians | 12729 | 1 | — | 0160-examples.js |
| useExample | 12871 | 4 | — | 0160-examples.js |
| openExamples | 12875 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 12911 | 8 | — | 0170-catalogs.js |
| readCatalog | 12919 | 32 | — | 0170-catalogs.js |
| addPrefixed | 12973 | 8 | — | 0170-catalogs.js |
| addCurrencies | 12981 | 7 | — | 0170-catalogs.js |
| catName | 13029 | 1 | — | 0170-catalogs.js |
| openCatalog | 13191 | 68 | — | 0170-catalogs.js |
| localName | 13264 | 8 | — | 0170-catalogs.js |
| catalogRow | 13272 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13312 | 6 | — | 0170-catalogs.js |
| argSep | 13320 | 1 | — | 0170-catalogs.js |
| syntaxText | 13321 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13332 | 4 | — | 0170-catalogs.js |
| useItem | 13336 | 5 | — | 0170-catalogs.js |
| unitText | 13379 | 5 | — | 0170-catalogs.js |
| loadSugData | 13384 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13391 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13419 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13435 | 15 | — | 0170-catalogs.js |
| unitsIn | 13452 | 14 | — | 0170-catalogs.js |
| unitNote | 13466 | 1 | — | 0170-catalogs.js |
| conversionChips | 13494 | 13 | — | 0170-catalogs.js |
| nameChips | 13509 | 40 | — | 0170-catalogs.js |
| unitCategory | 13550 | 4 | — | 0170-catalogs.js |
| showSuggest | 13554 | 11 | — | 0170-catalogs.js |
| applySuggest | 13566 | 22 | — | 0170-catalogs.js |
| ARG_WORDS | 13593 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 13635 | 62 | — | 0170-catalogs.js |
| argContext | 13703 | 18 | — | 0170-catalogs.js |
| updateArgHint | 13721 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 13758 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 13790 | 1 | — | 0180-plot.js |
| topParts | 13792 | 12 | — | 0180-plot.js |
| topEquals | 13805 | 9 | — | 0180-plot.js |
| polarText | 13815 | 1 | — | 0180-plot.js |
| lineItems | 13817 | 28 | — | 0180-plot.js |
| equal2dKey | 13849 | 1 | — | 0180-plot.js |
| equal2dFor | 13850 | 9 | — | 0180-plot.js |
| plotItems | 13859 | 7 | — | 0180-plot.js |
| itemDefines | 13869 | 1 | — | 0180-plot.js |
| boxKind | 13884 | 1 | — | 0180-plot.js |
| tRange | 13886 | 1 | — | 0180-plot.js |
| sampleCurve | 13888 | 28 | — | 0180-plot.js |
| marchCells | 13918 | 48 | — | 0180-plot.js |
| gridAxis | 13966 | 1 | — | 0180-plot.js |
| computeImplicit | 13968 | 50 | — | 0180-plot.js |
| implicitWindow | 14019 | 8 | — | 0180-plot.js |
| shownExpr | 14030 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14042 | 1 | — | 0190-sliders.js |
| fkLetters | 14045 | 4 | — | 0190-sliders.js |
| sliderLetters | 14049 | 10 | — | 0190-sliders.js |
| withSliders | 14060 | 4 | — | 0190-sliders.js |
| sliderOf | 14067 | 9 | — | 0190-sliders.js |
| sliderSet | 14076 | 5 | — | 0190-sliders.js |
| sliderValues | 14081 | 5 | — | 0190-sliders.js |
| sliderShown | 14086 | 1 | — | 0190-sliders.js |
| sliderBox | 14089 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14217 | 22 | — | 0190-sliders.js |
| sliderGif | 14241 | 39 | — | 0190-sliders.js |
| frameWithBand | 14281 | 12 | — | 0190-sliders.js |
| closedCurve | 14295 | 6 | — | 0190-sliders.js |
| selfCrossings | 14307 | 35 | — | 0190-sliders.js |
| crossesItself | 14342 | 40 | — | 0190-sliders.js |
| polarCover | 14391 | 42 | — | 0190-sliders.js |
| overlapShare | 14433 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14473 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14504 | 1 | — | 0190-sliders.js |
| curveValue | 14505 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 14526 | 23 | — | 0190-sliders.js |
| computeCurves | 14549 | 12 | — | 0190-sliders.js |
| curvesBox | 14562 | 8 | — | 0190-sliders.js |
| drawCurves | 14570 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 14590 | 10 | — | 0190-sliders.js |
| openPlot | 14600 | 213 | — | 0190-sliders.js |
| openPlotWith | 14821 | 30 | — | 0190-sliders.js |
| askEngine | 14856 | 4 | — | 0190-sliders.js |
| askNumber | 14865 | 4 | — | 0190-sliders.js |
| askText | 14871 | 1 | — | 0190-sliders.js |
| withoutC | 14875 | 8 | — | 0190-sliders.js |
| applyPending | 14884 | 45 | — | 0190-sliders.js |
| compute | 14929 | 98 | — | 0190-sliders.js |
| autoView | 15027 | 50 | — | 0190-sliders.js |
| ctlRoom | 15078 | 4 | — | 0190-sliders.js |
| withoutRoom | 15083 | 5 | — | 0190-sliders.js |
| gifRoom | 15089 | 5 | — | 0190-sliders.js |
| niceStep | 15094 | 6 | — | 0190-sliders.js |
| fmt | 15101 | 7 | — | 0190-sliders.js |
| gridValues | 15110 | 8 | — | 0190-sliders.js |
| viewOk | 15119 | 4 | — | 0190-sliders.js |
| draw | 15123 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15234 | 27 | — | 0190-sliders.js |
| shortValue | 15263 | 10 | — | 0190-sliders.js |
| zoom | 15273 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15304 | 134 | — | 0190-sliders.js |
| showPoint | 15438 | 22 | — | 0190-sliders.js |
| setItems | 15461 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15493 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 15541 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 15542 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 15547 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 15563 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 15567 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 15568 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 15583 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 15612 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 15622 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 15647 | 51 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 15708 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 15713 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 15714 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 15716 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 15720 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 15731 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 15742 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 15752 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 15778 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 15796 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 15820 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 15832 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 15841 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 15844 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 15846 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 15854 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 15874 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 15897 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 15905 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 15907 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 15921 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 15947 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 15949 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 15955 | 15 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 15970 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 15978 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 15980 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16000 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16023 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16029 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16036 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16058 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16089 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16095 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16105 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16137 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16157 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16159 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16169 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16187 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16195 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16202 | 14 | — | 0220-only-where-the-functions.js |
| intersectParts | 16219 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16231 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16244 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16246 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16251 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16257 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16258 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16260 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16261 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16268 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16278 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16286 | 50 | — | 0220-only-where-the-functions.js |
| arcByValues | 16338 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16343 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16351 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16366 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16398 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 16467 | 65 | — | 0230-area.js |
| syncAreaBox | 16533 | 8 | — | 0230-area.js |
| setAreaOpen | 16543 | 11 | — | 0230-area.js |
| revToggled | 16556 | 11 | — | 0230-area.js |
| revFailed | 16575 | 6 | — | 0230-area.js |
| revLit | 16581 | 1 | — | 0230-area.js |
| revTo3d | 16582 | 25 | — | 0230-area.js |
| revHint | 16609 | 13 | — | 0230-area.js |
| revReady | 16624 | 7 | — | 0230-area.js |
| buildShapes | 16635 | 27 | — | 0230-area.js |
| buildShapes2d | 16662 | 1 | — | 0230-area.js |
| drawShape2d | 16665 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 16677 | 23 | — | 0230-area.js |
| areaG | 16700 | 1 | — | 0230-area.js |
| areaTyped | 16704 | 1 | — | 0230-area.js |
| areaPairChanged | 16705 | 69 | — | 0230-area.js |
| areaEdgeMoved | 16777 | 16 | — | 0230-area.js |
| findCrossings | 16797 | 44 | — | 0230-area.js |
| crossingsOver | 16844 | 12 | — | 0230-area.js |
| niceNumber | 16858 | 14 | — | 0230-area.js |
| short | 16872 | 1 | — | 0230-area.js |
| splitRoots | 16874 | 8 | — | 0230-area.js |
| computeArea | 16885 | 12 | — | 0230-area.js |
| areaNotDrawn | 16898 | 10 | — | 0230-area.js |
| areaKey | 16909 | 4 | — | 0230-area.js |
| showAreaMode | 16913 | 7 | — | 0230-area.js |
| setAreaMode | 16920 | 11 | — | 0230-area.js |
| revealArea | 16932 | 9 | — | 0230-area.js |
| computeAreaOnly | 16942 | 95 | — | 0230-area.js |
| seriesY | 17039 | 11 | — | 0230-area.js |
| drawArea | 17050 | 88 | — | 0230-area.js |
| fmtK | 17139 | 5 | — | 0230-area.js |
| revState | 17145 | 4 | — | 0230-area.js |
| revUndoable | 17149 | 12 | — | 0230-area.js |
| revRestore | 17161 | 7 | — | 0230-area.js |
| revOpen | 17169 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17188 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17189 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17191 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17196 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17208 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17211 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17224 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17239 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17288 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17295 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17302 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17313 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17336 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17357 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17371 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17381 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17385 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 17440 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 17442 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 17588 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 17615 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 17706 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 17852 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 17884 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 17897 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 17913 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 17914 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 17916 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 17928 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 17941 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 17948 | 4 | — | 0240-solids-of-revolution.js |
| radText | 17952 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 17963 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18169 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18186 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18352 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18370 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18373 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18397 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18417 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18424 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 18449 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 18462 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 18528 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 18641 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 18676 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 18689 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 18719 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 18741 | 1 | — | 0260-volume.js |
| shapeTo3d | 18743 | 7 | — | 0260-volume.js |
| buildVolume3d | 18750 | 146 | — | 0260-volume.js |
| volumeAuto | 18898 | 10 | — | 0260-volume.js |
| volumeAndSurface | 18910 | 7 | — | 0260-volume.js |
| drawSphere | 18919 | 26 | — | 0260-volume.js |
| clearVolume | 18946 | 8 | — | 0260-volume.js |
| setVolumeShade | 18956 | 15 | — | 0260-volume.js |
| solidNow | 18979 | 7 | — | 0260-volume.js |
| showSolidValues | 18986 | 17 | — | 0260-volume.js |
| solidRefresh | 19004 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19009 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19016 | 30 | — | 0260-volume.js |
| volumeSetup | 19047 | 10 | — | 0260-volume.js |
| realRegion | 19067 | 10 | — | 0260-volume.js |
| findRealRegion | 19077 | 58 | — | 0260-volume.js |
| signChanges | 19136 | 9 | — | 0260-volume.js |
| polar | 19145 | 1 | — | 0260-volume.js |
| regionExpr | 19148 | 6 | — | 0260-volume.js |
| regionNumeric | 19156 | 10 | — | 0260-volume.js |
| regionDigits | 19167 | 1 | — | 0260-volume.js |
| regionExact | 19173 | 1 | — | 0260-volume.js |
| regionIntegral | 19176 | 8 | — | 0260-volume.js |
| aboutValue | 19185 | 1 | — | 0260-volume.js |
| computeVolume | 19188 | 32 | — | 0260-volume.js |
| encOffer | 19223 | 9 | — | 0260-volume.js |
| computeSurface | 19234 | 71 | — | 0260-volume.js |
| encD | 19328 | 1 | — | 0260-volume.js |
| encGrid | 19330 | 5 | — | 0260-volume.js |
| encParts | 19336 | 22 | — | 0260-volume.js |
| encEdge | 19360 | 14 | — | 0260-volume.js |
| nearSimples | 19375 | 12 | — | 0260-volume.js |
| nearSimple | 19387 | 1 | — | 0260-volume.js |
| shiftSq | 19389 | 1 | — | 0260-volume.js |
| encValues | 19391 | 1 | — | 0260-volume.js |
| encRound | 19393 | 39 | — | 0260-volume.js |
| encRect | 19434 | 33 | — | 0260-volume.js |
| encSum | 19469 | 28 | — | 0260-volume.js |
| encNumeric | 19499 | 6 | — | 0260-volume.js |
| encText | 19506 | 12 | — | 0260-volume.js |
| encExpr | 19520 | 13 | — | 0260-volume.js |
| encIntegral | 19535 | 20 | — | 0260-volume.js |
| encRegion | 19558 | 34 | — | 0260-volume.js |
| computeEnclosed | 19593 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 19683 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 19684 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 19697 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 19709 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 19730 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 19732 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 19832 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 19905 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 19922 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 19922 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 19924 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 19932 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 19947 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 19955 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 19961 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 19996 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20006 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20018 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20102 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20108 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20117 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20196 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20198 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20207 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20232 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20263 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20329 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20349 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20362 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20373 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20374 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20380 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20438 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 20439 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 20439 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 20440 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 20441 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 20442 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 20443 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 20480 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 20494 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 20495 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 20501 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 20525 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 20534 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 20569 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 20576 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 20579 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 20586 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 20604 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 20611 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 20639 | 6 | — | 0290-3d-plot-1.js |
| viridis | 20646 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 20651 | 1 | — | 0290-3d-plot-1.js |
| build3d | 20652 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 20842 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 20855 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 20905 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 20913 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 20929 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 20963 | 16 | — | 0290-3d-plot-1.js |
| realHost | 20981 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 20982 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 20989 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 20995 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21007 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21012 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21027 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21046 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21067 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21117 | 10 | — | 0290-3d-plot-1.js |
| labText | 21128 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21131 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21132 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21143 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21158 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21163 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21182 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21197 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21226 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21228 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21230 | 1 | — | 0290-3d-plot-1.js |
| digits | 21232 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21242 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21246 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21253 | 29 | — | 0290-3d-plot-1.js |
| digText | 21283 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21292 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21294 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21296 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21300 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21312 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21392 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21401 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21417 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21424 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 21597 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 21624 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 21653 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 21674 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 21686 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 21699 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 21712 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 21770 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 21773 | 12 | — | 0290-3d-plot-1.js |
| specRims | 21802 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 21880 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 21911 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 21952 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 21997 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22004 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22010 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22019 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22024 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22030 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22031 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22032 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22036 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22037 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22038 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22046 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22098 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22122 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22179 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22209 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22242 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22266 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22273 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22332 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22339 | 177 | — | 0300-3d-plot-2.js |
| matLook | 22550 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 22569 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 22612 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 22615 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 22616 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 22618 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 22622 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 22628 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 22743 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 22792 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 22812 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 22947 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 22960 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23017 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23138 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23303 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23346 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 23547 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 23568 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 23570 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 23581 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 23600 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 23631 | 1 | — | 0310-3d-plot-3.js |
| pp | 23633 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 23636 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 23643 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 23653 | 5 | — | 0310-3d-plot-3.js |
| earClip | 23660 | 32 | — | 0310-3d-plot-3.js |
| revolve | 23698 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 23738 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 23746 | 5 | — | 0310-3d-plot-3.js |
| extrude | 23753 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 23783 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 23785 | 5 | — | 0310-3d-plot-3.js |
| headPts | 23792 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 23809 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 23823 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 23898 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24013 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24083 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24112 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24165 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24190 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24249 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24261 | 251 | — | 0310-3d-plot-3.js |
| modelData | 24513 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 24517 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25304 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25317 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25338 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25369 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 25589 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 25590 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 25592 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 25601 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 25602 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 25604 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 25607 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 25608 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 25614 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 25625 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 25626 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 25639 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 25672 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 25686 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 25706 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 25729 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 25753 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 25773 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 25790 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 25795 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 25801 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 25815 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 25816 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 25833 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 25859 | 8 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 25870 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 25894 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 25907 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 25934 | 533 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 26477 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 26483 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 26485 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 26504 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 26562 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 26566 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 26572 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 26580 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 26593 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 26798 | 55 | savingWhat, sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 26860 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 26863 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 26866 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 26867 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 26868 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 26894 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 26901 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 26913 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 26922 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 26942 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 26965 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 26971 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 26975 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 26994 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27032 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27076 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27110 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27112 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27113 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27119 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27121 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27133 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27146 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27158 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27169 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27188 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27201 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27223 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27230 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27242 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27247 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27292 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27320 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27335 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27383 | 222 | — | 0370-volume-from-measured-values.js |
| showSphere | 27606 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 27631 | 14 | — | 0380-user-definitions.js |
| noteNames | 27646 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 27665 | 8 | — | 0380-user-definitions.js |
| noArgument | 27674 | 1 | — | 0380-user-definitions.js |
| savedForm | 27676 | 5 | — | 0380-user-definitions.js |
| defineAgain | 27681 | 30 | — | 0380-user-definitions.js |
| renameDef | 27715 | 9 | — | 0380-user-definitions.js |
| keepSaved | 27726 | 5 | — | 0380-user-definitions.js |
| defsNow | 27732 | 4 | — | 0380-user-definitions.js |
| definitionBack | 27738 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 27754 | 1 | — | 0380-user-definitions.js |
| openDefs | 27755 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 27910 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 27918 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 27937 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 27965 | 1 | — | 0400-history-search-selection.js |
| foundLines | 27975 | 1 | — | 0400-history-search-selection.js |
| selectFound | 27976 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 27985 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 27996 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 28006 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 28050 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28071 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28083 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28096 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28109 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28110 | 28 | — | 0400-history-search-selection.js |
| selKey | 28143 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28144 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28168 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28193 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28201 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28230 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 28238 | 12 | — | 0400-history-search-selection.js |
| selMore | 28250 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 28323 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28328 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 28340 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 28341 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 28357 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 28366 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 28396 | 12 | — | 0410-memory-keys.js |
| memDecimal | 28410 | 7 | — | 0410-memory-keys.js |
| showMemory | 28417 | 10 | — | 0410-memory-keys.js |
| memOp | 28433 | 18 | memory | 0410-memory-keys.js |
| unitNow | 28452 | 1 | — | 0410-memory-keys.js |
| memRecall | 28461 | 3 | — | 0410-memory-keys.js |
| memAdd | 28466 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_231 | 28536 | 6 | — | 0420-what-is-new.js |
| NEWS_23 | 28542 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 28559 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 28564 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 28581 | 9 | — | 0420-what-is-new.js |
| newsOlder | 28591 | 5 | — | 0420-what-is-new.js |
| CARDS | 28598 | 7 | — | 0420-what-is-new.js |
| tryTextbook | 28606 | 5 | — | 0420-what-is-new.js |
| closeNews | 28613 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 28614 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 28658 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 28681 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 28682 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 28685 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 28696 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 28698 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 28727 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 28737 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 28742 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 28751 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 28801 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 28803 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 28819 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 28829 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 28839 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 28847 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 28849 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 28870 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 28892 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 28910 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 28919 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 28936 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 28939 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 28945 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 28954 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 28964 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 28975 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29000 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29004 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29011 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29032 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29033 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29047 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29053 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29059 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29074 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29178 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29185 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 29213 | 4 | — | 0440-everyday-calculations.js |
| readBox | 29219 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 29228 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 29235 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 29242 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 29244 | 1 | — | 0440-everyday-calculations.js |
| decOf | 29250 | 3 | — | 0440-everyday-calculations.js |
| decShown | 29255 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 29260 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 29261 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 29262 | 7 | — | 0440-everyday-calculations.js |
| numBox | 29271 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 29276 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 29287 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 29294 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 29318 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 29321 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 29338 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 29369 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 29376 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 29379 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 29382 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 29386 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 29397 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 29416 | 220 | — | 0440-everyday-calculations.js |
| showTable | 29638 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 29656 | 1 | — | 0440-everyday-calculations.js |
| csvText | 29658 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 29666 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 29670 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 29677 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 29686 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 29693 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 29700 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 29728 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 29729 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 29733 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 29745 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 29759 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 29821 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 29854 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 29941 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 29954 | 32 | — | 0440-everyday-calculations.js |
| fxOf | 29991 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 29993 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 29995 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 29998 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30005 | 1 | — | 0440-everyday-calculations.js |
| grown | 30008 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30010 | 76 | — | 0440-everyday-calculations.js |
| yearLabel | 30089 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30091 | 33 | — | 0440-everyday-calculations.js |
| investLine | 30130 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 30137 | 1 | — | 0445-everyday-calculations-2.js |
| money | 30139 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 30140 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 30142 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 30142 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 30144 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 30146 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 30149 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 30153 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 30153 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 30155 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 30156 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 30157 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 30159 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 30161 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 30174 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 30178 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 30179 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 30183 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 30242 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 30252 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 30262 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 30360 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 30434 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 30483 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 30560 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 30604 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 30614 | 56 | — | 0445-everyday-calculations-2.js |
| eraOf | 30674 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 30681 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 30683 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 30703 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 30704 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 30705 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 30707 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 30710 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 30711 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 30757 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 30772 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 30776 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 30782 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 30788 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 30835 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 30851 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 30853 | 5 | — | 0460-statistics-1.js |
| statNum | 30859 | 12 | — | 0460-statistics-1.js |
| statNumAll | 30874 | 5 | — | 0460-statistics-1.js |
| statVal | 30883 | 4 | — | 0460-statistics-1.js |
| statPlain | 30895 | 3 | — | 0460-statistics-1.js |
| statTextTo | 30906 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 30918 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 30930 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 30943 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 30950 | 4 | — | 0460-statistics-1.js |
| statMedian | 30960 | 1 | — | 0460-statistics-1.js |
| statSum | 30964 | 5 | — | 0460-statistics-1.js |
| statOne | 30970 | 17 | — | 0460-statistics-1.js |
| allSame | 30990 | 1 | — | 0460-statistics-1.js |
| statLine | 30993 | 17 | — | 0460-statistics-1.js |
| statR2 | 31012 | 10 | — | 0460-statistics-1.js |
| statModels | 31023 | 107 | — | 0460-statistics-1.js |
| NOTE_EX | 31143 | 5 | — | 0460-statistics-1.js |
| noteAmount | 31157 | 1 | — | 0460-statistics-1.js |
| notePut | 31158 | 1 | — | 0460-statistics-1.js |
| noteSum | 31159 | 1 | — | 0460-statistics-1.js |
| noteExpand | 31160 | 21 | — | 0460-statistics-1.js |
| slipKey | 31209 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 31211 | 155 | — | 0460-statistics-1.js |
| importDecode | 31381 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 31399 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 31420 | 7 | — | 0460-statistics-1.js |
| importParse | 31428 | 33 | — | 0460-statistics-1.js |
| importFailText | 31461 | 9 | — | 0460-statistics-1.js |
| messageSheet | 31472 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 31487 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 31563 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 31587 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 31593 | 2 | — | 0460-statistics-1.js |
| noteWord | 31597 | 1 | — | 0460-statistics-1.js |
| noteUses | 31599 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 31613 | 689 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 32307 | 9 | — | 0470-statistics-2.js |
| DISTS | 32317 | 7 | — | 0470-statistics-2.js |
| distCheck | 32326 | 7 | — | 0470-statistics-2.js |
| distPdf | 32334 | 14 | — | 0470-statistics-2.js |
| distMoments | 32369 | 7 | — | 0470-statistics-2.js |
| distRange | 32376 | 8 | — | 0470-statistics-2.js |
| distExpr | 32390 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 32407 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 32450 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 32478 | 15 | — | 0470-statistics-2.js |
| niceTicks | 32494 | 8 | — | 0470-statistics-2.js |
| tickNum | 32502 | 1 | — | 0470-statistics-2.js |
| binStep | 32506 | 10 | — | 0470-statistics-2.js |
| statPoly | 32517 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 32538 | 1 | — | 0470-statistics-2.js |
| fitLocked | 32540 | 1 | — | 0470-statistics-2.js |
| statsNow | 32546 | 1 | — | 0470-statistics-2.js |
| statsWith | 32553 | 7 | — | 0470-statistics-2.js |
| statOneDec | 32565 | 20 | — | 0470-statistics-2.js |
| statSqrt | 32588 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 32602 | 746 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 33352 | 4 | — | 0470-statistics-2.js |
| fuelTo | 33356 | 1 | — | 0470-statistics-2.js |
| fuelFrom | 33357 | 1 | — | 0470-statistics-2.js |
| unitKind | 33368 | 1 | — | 0470-statistics-2.js |
| convUnits | 33371 | 1 | — | 0470-statistics-2.js |
| unitShort | 33373 | 1 | — | 0470-statistics-2.js |
| unitName | 33375 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 33377 | 1 | — | 0470-statistics-2.js |
| unitKindName | 33378 | 1 | — | 0470-statistics-2.js |
| unitGroup | 33380 | 1 | — | 0470-statistics-2.js |
| unitBeside | 33382 | 4 | — | 0470-statistics-2.js |
| plainText | 33392 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 33394 | 6 | — | 0470-statistics-2.js |
| currencySign | 33401 | 4 | — | 0470-statistics-2.js |
| unitFlag | 33406 | 1 | — | 0470-statistics-2.js |
| usualUnits | 33408 | 2 | — | 0470-statistics-2.js |
| lastUnits | 33411 | 1 | — | 0470-statistics-2.js |
| unitParts | 33413 | 12 | — | 0470-statistics-2.js |
| unitFind | 33426 | 13 | — | 0470-statistics-2.js |
| pickUnit | 33440 | 33 | — | 0470-statistics-2.js |
| openConverter | 33475 | 5 | — | 0470-statistics-2.js |
| convertPane | 33487 | 6 | — | 0470-statistics-2.js |
| buildConverter | 33494 | 248 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 33948 | 1 | — | 0480-tools-1.js |
| toolMatches | 33949 | 6 | — | 0480-tools-1.js |
| toolTexts | 33960 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 33973 | 1 | — | 0480-tools-1.js |
| loadIT0 | 33982 | 4 | — | 0480-tools-1.js |
| toolMoment | 33991 | 1 | — | 0480-tools-1.js |
| toolCopy | 33992 | 1 | — | 0480-tools-1.js |
| toolKeep | 33993 | 1 | — | 0480-tools-1.js |
| toolMemo | 33995 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 33996 | 1 | — | 0480-tools-1.js |
| itApi | 33997 | 8 | — | 0480-tools-1.js |
| loadCAD | 34006 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 34012 | 4 | — | 0480-tools-1.js |
| cadApi | 34016 | 12 | — | 0480-tools-1.js |
| openCAD | 34028 | 4 | — | 0480-tools-1.js |
| pickCad | 34034 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 34059 | 8 | — | 0480-tools-1.js |
| cadArrived | 34067 | 26 | — | 0480-tools-1.js |
| loadAR | 34094 | 1 | — | 0480-tools-1.js |
| loadAR0 | 34097 | 4 | — | 0480-tools-1.js |
| arApi | 34103 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 34110 | 3 | — | 0480-tools-1.js |
| loadTech | 34116 | 4 | — | 0480-tools-1.js |
| jsonOf | 34120 | 1 | — | 0480-tools-1.js |
| techApi | 34121 | 23 | — | 0480-tools-1.js |
| openTech | 34144 | 3 | — | 0480-tools-1.js |
| openToolLine | 34148 | 1 | — | 0480-tools-1.js |
| itKindOf | 34153 | 17 | — | 0480-tools-1.js |
| itWork | 34170 | 4 | — | 0480-tools-1.js |
| itPreview | 34175 | 8 | — | 0480-tools-1.js |
| itCommit | 34184 | 13 | — | 0480-tools-1.js |
| updateItBand | 34200 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 34216 | 3 | — | 0480-tools-1.js |
| useTool | 34219 | 11 | — | 0480-tools-1.js |
| toolRow | 34230 | 5 | — | 0480-tools-1.js |
| openTools | 34235 | 57 | — | 0480-tools-1.js |
| PH_CATS | 34301 | 2 | — | 0480-tools-1.js |
| PV | 34304 | 23 | — | 0480-tools-1.js |
| PHYS | 34329 | 146 | — | 0480-tools-1.js |
| sigDigits | 34476 | 8 | — | 0480-tools-1.js |
| sigRound | 34488 | 16 | — | 0480-tools-1.js |
| unitShow | 34505 | 1 | — | 0480-tools-1.js |
| supNum | 34506 | 1 | — | 0480-tools-1.js |
| unitDim | 34509 | 8 | — | 0480-tools-1.js |
| closedExpr | 34520 | 1 | — | 0480-tools-1.js |
| physValue | 34521 | 16 | — | 0480-tools-1.js |
| physParse | 34538 | 6 | — | 0480-tools-1.js |
| physAsk | 34557 | 1 | — | 0480-tools-1.js |
| physGate | 34559 | 21 | — | 0480-tools-1.js |
| physSolve | 34580 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 34632 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 34829 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 34830 | 1 | — | 0480-tools-1.js |
| prRng | 34833 | 5 | — | 0480-tools-1.js |
| prGcd | 34838 | 1 | — | 0480-tools-1.js |
| prQ | 34839 | 1 | — | 0480-tools-1.js |
| prQtext | 34840 | 1 | — | 0480-tools-1.js |
| prPoly | 34843 | 9 | — | 0480-tools-1.js |
| prMake | 34853 | 75 | — | 0480-tools-1.js |
| prSteps | 34929 | 1 | — | 0480-tools-1.js |
| prAsk | 34930 | 6 | — | 0480-tools-1.js |
| prAnswer | 34937 | 8 | — | 0480-tools-1.js |
| prParts | 34946 | 7 | — | 0480-tools-1.js |
| prJudge | 34954 | 23 | — | 0480-tools-1.js |
| prHint | 34978 | 11 | — | 0480-tools-1.js |
| prRedo | 34989 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 34990 | 1 | — | 0480-tools-1.js |
| prRedoDel | 34991 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 34995 | 2 | — | 0480-tools-1.js |
| prIsIT | 34997 | 1 | — | 0480-tools-1.js |
| prSub | 34998 | 1 | — | 0480-tools-1.js |
| prGroup4 | 34999 | 1 | — | 0480-tools-1.js |
| prMakeIT | 35000 | 76 | — | 0480-tools-1.js |
| prAskIT | 35076 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 35102 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 35114 | 18 | — | 0480-tools-1.js |
| prHintIT | 35133 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 35161 | 32 | — | 0480-tools-1.js |
| itGoName | 35309 | 6 | — | 0490-tools-2.js |
| itGo | 35315 | 4 | — | 0490-tools-2.js |
| itIndexInto | 35320 | 23 | — | 0490-tools-2.js |
| openITIndex | 35343 | 12 | — | 0490-tools-2.js |
| prPrintPage | 35357 | 13 | — | 0490-tools-2.js |
| prPrint | 35370 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 35380 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 35490 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 35574 | 1 | — | 0490-tools-2.js |
| cardOf | 35583 | 1 | — | 0490-tools-2.js |
| levelName | 35584 | 1 | — | 0490-tools-2.js |
| openLearn | 35585 | 30 | — | 0490-tools-2.js |
| cardGraph | 35616 | 37 | — | 0490-tools-2.js |
| cardExample | 35657 | 18 | — | 0490-tools-2.js |
| cardSection | 35675 | 1 | — | 0490-tools-2.js |
| symLearned | 35692 | 1 | — | 0490-tools-2.js |
| symDictInto | 35693 | 25 | — | 0490-tools-2.js |
| symExample | 35722 | 7 | — | 0490-tools-2.js |
| symSlider | 35730 | 28 | — | 0490-tools-2.js |
| openSymCard | 35759 | 25 | — | 0490-tools-2.js |
| openSymPractice | 35786 | 33 | — | 0490-tools-2.js |
| openCard | 35820 | 34 | — | 0490-tools-2.js |
| autoArgs | 35855 | 1 | — | 0490-tools-2.js |
| openAutoCard | 35856 | 27 | — | 0490-tools-2.js |
| keyWhere | 35887 | 8 | — | 0490-tools-2.js |
| howShown | 35895 | 1 | — | 0490-tools-2.js |
| howGo | 35896 | 1 | — | 0490-tools-2.js |
| howRow | 35897 | 9 | — | 0490-tools-2.js |
| cardForLine | 35907 | 24 | — | 0490-tools-2.js |
| cardKeys | 35932 | 1 | — | 0490-tools-2.js |
| cardHow | 35937 | 7 | — | 0490-tools-2.js |
| lsE | 35945 | 1 | — | 0490-tools-2.js |
| lsS | 35946 | 1 | — | 0490-tools-2.js |
| ownText | 35948 | 1 | — | 0490-tools-2.js |
| lessonFill | 35959 | 10 | — | 0490-tools-2.js |
| prHow | 35971 | 1 | — | 0490-tools-2.js |
| unitSheet | 35974 | 10 | — | 0490-tools-2.js |
| newestLine | 35987 | 1 | — | 0490-tools-2.js |
| openToolId | 35988 | 1 | — | 0490-tools-2.js |
| open3dTry | 35989 | 7 | — | 0490-tools-2.js |
| needLine | 35996 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 35997 | 36 | — | 0490-tools-2.js |
| openAppCard | 36033 | 9 | — | 0490-tools-2.js |
| ownFormulas | 36052 | 4 | — | 0490-tools-2.js |
| openAreaTool | 36057 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 36065 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 36077 | 8 | — | 0500-lists.js |
| openLists | 36085 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 36109 | 2 | — | 0510-result-actions.js |
| copyActs | 36111 | 1 | — | 0510-result-actions.js |
| valueSheet | 36112 | 6 | — | 0510-result-actions.js |
| resultSheet | 36126 | 11 | — | 0510-result-actions.js |
| shownToEngine | 36139 | 7 | — | 0510-result-actions.js |
| keepResult | 36154 | 8 | — | 0510-result-actions.js |
| keepResultLine | 36164 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 36337 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 36545 | 36 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 36588 | 1 | — | 0520-settings.js |
| updateChips | 36589 | 12 | — | 0520-settings.js |
| fitBar | 36609 | 6 | — | 0520-settings.js |
| fitEntry | 36634 | 27 | — | 0520-settings.js |
| fieldInSight | 36663 | 6 | — | 0520-settings.js |
| setPrecisionNow | 36673 | 10 | — | 0520-settings.js |
| precisionOther | 36684 | 6 | — | 0520-settings.js |
| cycle | 36690 | 7 | — | 0520-settings.js |
| quickNow | 36701 | 1 | — | 0520-settings.js |
| quickSheet | 36702 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 36724 | 6 | — | 0520-settings.js |
| saveSettings | 36735 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 36753 | 5 | — | 0530-about.js |
| shareApp | 36759 | 6 | — | 0530-about.js |
| sendFeedback | 36767 | 9 | — | 0530-about.js |
| openAbout | 36776 | 51 | — | 0530-about.js |
| loadLicenses | 36828 | 10 | — | 0530-about.js |
| openLicenses | 36838 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 36867 | 1 | — | 0540-pro.js |
| proPrompt | 36873 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 36910 | 5 | — | 0540-pro.js |
| openTerms | 36918 | 1 | — | 0540-pro.js |
| cautionLine | 36924 | 4 | — | 0540-pro.js |
| joinSentences | 36929 | 4 | — | 0540-pro.js |
| PRO_FIXED | 36934 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 36946 | 1 | — | 0540-pro.js |
| PRO_LINE | 36948 | 24 | — | 0540-pro.js |
| PRO_INFO | 36973 | 32 | — | 0540-pro.js |
| proFeatures | 37009 | 7 | — | 0540-pro.js |
| proIco | 37039 | 6 | — | 0540-pro.js |
| freeFeatures | 37046 | 6 | — | 0540-pro.js |
| openPro | 37052 | 7 | — | 0540-pro.js |
| proStrip | 37063 | 18 | — | 0540-pro.js |
| fillPro | 37081 | 78 | — | 0540-pro.js |
| buyPro | 37159 | 4 | — | 0540-pro.js |
| restorePro | 37163 | 5 | — | 0540-pro.js |
| proChanged | 37169 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 37185 | 30 | — | 0550-export.js |
| plainNumber | 37220 | 4 | — | 0550-export.js |
| clearHistImport | 37232 | 4 | histImport | 0550-export.js |
| importHistory | 37236 | 6 | histImport | 0550-export.js |
| csvContext | 37257 | 6 | — | 0550-export.js |
| readContext | 37263 | 13 | — | 0550-export.js |
| mapSnapshot | 37276 | 1 | — | 0550-export.js |
| fitFormOk | 37281 | 1 | — | 0550-export.js |
| histArith | 37282 | 1 | — | 0550-export.js |
| histValueOk | 37283 | 1 | — | 0550-export.js |
| saysExact | 37286 | 1 | — | 0550-export.js |
| keptValueOk | 37287 | 1 | — | 0550-export.js |
| histDec | 37295 | 1 | — | 0550-export.js |
| histKindCell | 37303 | 1 | — | 0550-export.js |
| histValueCell | 37311 | 1 | — | 0550-export.js |
| histSolFits | 37314 | 9 | — | 0550-export.js |
| histValueFits | 37326 | 21 | — | 0550-export.js |
| histToolFromFile | 37351 | 15 | — | 0550-export.js |
| exprForm | 37370 | 1 | — | 0550-export.js |
| histKeyExpr | 37371 | 1 | — | 0550-export.js |
| histFromComma | 37373 | 7 | — | 0550-export.js |
| histFromFile | 37384 | 6 | — | 0550-export.js |
| histExprFromFile | 37393 | 4 | — | 0550-export.js |
| histMinute | 37399 | 1 | — | 0550-export.js |
| histFileSame | 37412 | 23 | — | 0550-export.js |
| histAnswerKey | 37438 | 6 | — | 0550-export.js |
| histSameLine | 37447 | 2 | — | 0550-export.js |
| renumberRead | 37453 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 37468 | 6 | — | 0550-export.js |
| parseHistoryFile | 37475 | 94 | — | 0550-export.js |
| histCsvKey | 37594 | 1 | — | 0550-export.js |
| readHistoryFile | 37603 | 85 | histPinned | 0550-export.js |
| historyFileText | 37692 | 1 | — | 0550-export.js |
| exportHistory | 37695 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 37726 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 37731 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 37739 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 37749 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 37755 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 37764 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 37782 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 37812 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 37835 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 37842 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 37879 | 7 | — | 0570-back-pause.js |
| resetKeys | 37890 | 5 | — | 0570-back-pause.js |
| resetSheet | 37895 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 37920 | 12 | — | 0570-back-pause.js |
| undoReady | 37934 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 37938 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 37940 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 37943 | 7 | — | 0570-back-pause.js |
| resetAll | 37950 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 37980 | 5 | — | 0570-back-pause.js |
| putBackDefs | 37989 | 23 | — | 0570-back-pause.js |
| defsOf | 38012 | 1 | — | 0570-back-pause.js |
| namesGone | 38014 | 10 | — | 0570-back-pause.js |
| putBackLater | 38027 | 7 | — | 0570-back-pause.js |
| lostSheet | 38036 | 10 | — | 0570-back-pause.js |
| resetUndo | 38046 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 38107 | 7 | — | 0570-back-pause.js |
| backupPartOf | 38116 | 4 | — | 0570-back-pause.js |
| plainObj | 38120 | 1 | — | 0570-back-pause.js |
| keptInner | 38122 | 1 | — | 0570-back-pause.js |
| nameOk | 38124 | 1 | — | 0570-back-pause.js |
| textOk | 38125 | 1 | — | 0570-back-pause.js |
| defVarOk | 38126 | 1 | — | 0570-back-pause.js |
| defFuncOk | 38127 | 1 | — | 0570-back-pause.js |
| symIdsOk | 38130 | 2 | — | 0570-back-pause.js |
| backupValue | 38133 | 57 | — | 0570-back-pause.js |
| backupCheck | 38193 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 38242 | 4 | — | 0570-back-pause.js |
| utf8Size | 38267 | 10 | — | 0570-back-pause.js |
| megabytes | 38277 | 1 | — | 0570-back-pause.js |
| groupedInt | 38278 | 1 | — | 0570-back-pause.js |
| backupOver | 38280 | 35 | — | 0570-back-pause.js |
| backupData | 38316 | 24 | — | 0570-back-pause.js |
| backupExport | 38340 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 38377 | 12 | — | 0570-back-pause.js |
| backupImportPick | 38391 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 38409 | 13 | — | 0570-back-pause.js |
| backupArrived | 38423 | 7 | — | 0570-back-pause.js |
| backupSheet | 38431 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 38461 | 1 | — | 0570-back-pause.js |
| defineEach | 38463 | 13 | — | 0570-back-pause.js |
| backupApply | 38476 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 38527 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 38528 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 38561 | 3 | — | 0580-boot.js |
| activeSkin | 38564 | 1 | — | 0580-boot.js |
| skinFace | 38566 | 6 | — | 0580-boot.js |
| openSettingAt | 38573 | 8 | — | 0580-boot.js |
| openThemes | 38582 | 5 | — | 0580-boot.js |
| closeSkinTip | 38592 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 38593 | 21 | skinTip | 0580-boot.js |
| tellBars | 38617 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 38627 | 7 | — | 0580-boot.js |
| addKeyHint | 38635 | 4 | — | 0580-boot.js |
| syncKeyHints | 38639 | 6 | — | 0580-boot.js |
| fitKeyHints | 38647 | 13 | — | 0580-boot.js |
| applyTheme | 38661 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 38692 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 38717 | 19 | — | 0580-boot.js |
| chooseLanguage | 38739 | 5 | — | 0580-boot.js |
| langAutoLabel | 38745 | 5 | — | 0580-boot.js |
| langAutoNote | 38750 | 1 | — | 0580-boot.js |
| setLanguage | 38751 | 25 | — | 0580-boot.js |
| boot | 38800 | 29 | — | 0580-boot.js |
| startupMark | 38834 | 8 | — | 0580-boot.js |
| startEngine | 38842 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
