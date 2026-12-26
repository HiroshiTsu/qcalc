# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 38,902、ページの関数の一番上の関数 1,776、共有の変数（let）123。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 24518 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 32603 | 746 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 31614 | 689 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 25935 | 533 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5667 | 271 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 24262 | 251 | 3D plot | 0310-3d-plot-3.js |
| buildConverter | 33495 | 248 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openSections | 27384 | 222 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 29417 | 220 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 14601 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 36338 | 208 | settings | 0520-settings.js |
| curveSolidShape | 17964 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 26594 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23347 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9608 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 20653 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 34633 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22340 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21425 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18187 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 23139 | 161 | 3D plot | 0300-3d-plot-2.js |
| applyHistEdit | 12041 | 160 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| notePasteRead | 31212 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 27756 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 18751 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 34330 | 146 | tools | 0480-tools-1.js |
| revShells | 17443 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 17707 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 4990 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15305 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12210 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1844 | 7 | 10 | addToolLine, commitWork, keepResultLine, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2839 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 29654 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1666 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11350 | 40 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1851 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2344 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 27937 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8724 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2806 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 28050 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 31486 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1848 | 57 | 2 | keepLine, releaseKept |
| histSel | 1826 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1853 | 8 | 2 | liveCell, liveCellOff |
| page | 2135 | 7 | 2 | setPage, settingsChanged |
| sugData | 13352 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1828 | 5 | 2 | memAdd, memOp |
| backupTip | 38527 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1826 | 4 | 2 | closeNews, showNews |
| fromBand | 1854 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5596 | 4 | 2 | commit, commitWork |
| ansLater | 567 | 3 | 2 | ansAgain, ansBack |
| committing | 5596 | 3 | 2 | commit, commitWork |
| skinTip | 38592 | 3 | 2 | closeSkinTip, maybeSkinTip |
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
| histImport | 37230 | 1 | 2 | clearHistImport, importHistory |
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
| digitsSeen | 28839 | 4 | 1 | digitsMark |
| histReveal | 1857 | 3 | 1 | revealHistLine |
| pinch | 1984 | 3 | 1 | bindPinch |
| engineName | 36744 | 3 | 1 | startEngine |
| ansFromPage | 577 | 2 | 1 | setAnsFromPage |
| liveRes | 1852 | 2 | 1 | showPreview |
| progEl | 2516 | 2 | 1 | progBand |
| rpnEl | 2716 | 2 | 1 | rpnPaint |
| previewTimer | 3552 | 2 | 1 | exprChanged |
| busyTimer | 5596 | 2 | 1 | commitWork |
| flashTimer | 5961 | 2 | 1 | flashRecorded |
| iRad | 15711 | 2 | 1 | computeCurveSolid |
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
| updateSuggest | 13758 | 17 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 13791 | 1 | — | 0180-plot.js |
| topParts | 13793 | 12 | — | 0180-plot.js |
| topEquals | 13806 | 9 | — | 0180-plot.js |
| polarText | 13816 | 1 | — | 0180-plot.js |
| lineItems | 13818 | 28 | — | 0180-plot.js |
| equal2dKey | 13850 | 1 | — | 0180-plot.js |
| equal2dFor | 13851 | 9 | — | 0180-plot.js |
| plotItems | 13860 | 7 | — | 0180-plot.js |
| itemDefines | 13870 | 1 | — | 0180-plot.js |
| boxKind | 13885 | 1 | — | 0180-plot.js |
| tRange | 13887 | 1 | — | 0180-plot.js |
| sampleCurve | 13889 | 28 | — | 0180-plot.js |
| marchCells | 13919 | 48 | — | 0180-plot.js |
| gridAxis | 13967 | 1 | — | 0180-plot.js |
| computeImplicit | 13969 | 50 | — | 0180-plot.js |
| implicitWindow | 14020 | 8 | — | 0180-plot.js |
| shownExpr | 14031 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14043 | 1 | — | 0190-sliders.js |
| fkLetters | 14046 | 4 | — | 0190-sliders.js |
| sliderLetters | 14050 | 10 | — | 0190-sliders.js |
| withSliders | 14061 | 4 | — | 0190-sliders.js |
| sliderOf | 14068 | 9 | — | 0190-sliders.js |
| sliderSet | 14077 | 5 | — | 0190-sliders.js |
| sliderValues | 14082 | 5 | — | 0190-sliders.js |
| sliderShown | 14087 | 1 | — | 0190-sliders.js |
| sliderBox | 14090 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14218 | 22 | — | 0190-sliders.js |
| sliderGif | 14242 | 39 | — | 0190-sliders.js |
| frameWithBand | 14282 | 12 | — | 0190-sliders.js |
| closedCurve | 14296 | 6 | — | 0190-sliders.js |
| selfCrossings | 14308 | 35 | — | 0190-sliders.js |
| crossesItself | 14343 | 40 | — | 0190-sliders.js |
| polarCover | 14392 | 42 | — | 0190-sliders.js |
| overlapShare | 14434 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14474 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14505 | 1 | — | 0190-sliders.js |
| curveValue | 14506 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 14527 | 23 | — | 0190-sliders.js |
| computeCurves | 14550 | 12 | — | 0190-sliders.js |
| curvesBox | 14563 | 8 | — | 0190-sliders.js |
| drawCurves | 14571 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 14591 | 10 | — | 0190-sliders.js |
| openPlot | 14601 | 213 | — | 0190-sliders.js |
| openPlotWith | 14822 | 30 | — | 0190-sliders.js |
| askEngine | 14857 | 4 | — | 0190-sliders.js |
| askNumber | 14866 | 4 | — | 0190-sliders.js |
| askText | 14872 | 1 | — | 0190-sliders.js |
| withoutC | 14876 | 8 | — | 0190-sliders.js |
| applyPending | 14885 | 45 | — | 0190-sliders.js |
| compute | 14930 | 98 | — | 0190-sliders.js |
| autoView | 15028 | 50 | — | 0190-sliders.js |
| ctlRoom | 15079 | 4 | — | 0190-sliders.js |
| withoutRoom | 15084 | 5 | — | 0190-sliders.js |
| gifRoom | 15090 | 5 | — | 0190-sliders.js |
| niceStep | 15095 | 6 | — | 0190-sliders.js |
| fmt | 15102 | 7 | — | 0190-sliders.js |
| gridValues | 15111 | 8 | — | 0190-sliders.js |
| viewOk | 15120 | 4 | — | 0190-sliders.js |
| draw | 15124 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15235 | 27 | — | 0190-sliders.js |
| shortValue | 15264 | 10 | — | 0190-sliders.js |
| zoom | 15274 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15305 | 134 | — | 0190-sliders.js |
| showPoint | 15439 | 22 | — | 0190-sliders.js |
| setItems | 15462 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15494 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 15542 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 15543 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 15548 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 15564 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 15568 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 15569 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 15584 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 15613 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 15623 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 15648 | 51 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 15709 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 15714 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 15715 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 15717 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 15721 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 15732 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 15743 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 15753 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 15779 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 15797 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 15821 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 15833 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 15842 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 15845 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 15847 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 15855 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 15875 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 15898 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 15906 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 15908 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 15922 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 15948 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 15950 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 15956 | 15 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 15971 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 15979 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 15981 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16001 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16024 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16030 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16037 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16059 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16090 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16096 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16106 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16138 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16158 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16160 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16170 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16188 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16196 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16203 | 14 | — | 0220-only-where-the-functions.js |
| intersectParts | 16220 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16232 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16245 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16247 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16252 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16258 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16259 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16261 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16262 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16269 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16279 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16287 | 50 | — | 0220-only-where-the-functions.js |
| arcByValues | 16339 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16344 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16352 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16367 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16399 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 16468 | 65 | — | 0230-area.js |
| syncAreaBox | 16534 | 8 | — | 0230-area.js |
| setAreaOpen | 16544 | 11 | — | 0230-area.js |
| revToggled | 16557 | 11 | — | 0230-area.js |
| revFailed | 16576 | 6 | — | 0230-area.js |
| revLit | 16582 | 1 | — | 0230-area.js |
| revTo3d | 16583 | 25 | — | 0230-area.js |
| revHint | 16610 | 13 | — | 0230-area.js |
| revReady | 16625 | 7 | — | 0230-area.js |
| buildShapes | 16636 | 27 | — | 0230-area.js |
| buildShapes2d | 16663 | 1 | — | 0230-area.js |
| drawShape2d | 16666 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 16678 | 23 | — | 0230-area.js |
| areaG | 16701 | 1 | — | 0230-area.js |
| areaTyped | 16705 | 1 | — | 0230-area.js |
| areaPairChanged | 16706 | 69 | — | 0230-area.js |
| areaEdgeMoved | 16778 | 16 | — | 0230-area.js |
| findCrossings | 16798 | 44 | — | 0230-area.js |
| crossingsOver | 16845 | 12 | — | 0230-area.js |
| niceNumber | 16859 | 14 | — | 0230-area.js |
| short | 16873 | 1 | — | 0230-area.js |
| splitRoots | 16875 | 8 | — | 0230-area.js |
| computeArea | 16886 | 12 | — | 0230-area.js |
| areaNotDrawn | 16899 | 10 | — | 0230-area.js |
| areaKey | 16910 | 4 | — | 0230-area.js |
| showAreaMode | 16914 | 7 | — | 0230-area.js |
| setAreaMode | 16921 | 11 | — | 0230-area.js |
| revealArea | 16933 | 9 | — | 0230-area.js |
| computeAreaOnly | 16943 | 95 | — | 0230-area.js |
| seriesY | 17040 | 11 | — | 0230-area.js |
| drawArea | 17051 | 88 | — | 0230-area.js |
| fmtK | 17140 | 5 | — | 0230-area.js |
| revState | 17146 | 4 | — | 0230-area.js |
| revUndoable | 17150 | 12 | — | 0230-area.js |
| revRestore | 17162 | 7 | — | 0230-area.js |
| revOpen | 17170 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17189 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17190 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17192 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17197 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17209 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17212 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17225 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17240 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17289 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17296 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17303 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17314 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17337 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17358 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17372 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17382 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17386 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 17441 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 17443 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 17589 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 17616 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 17707 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 17853 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 17885 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 17898 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 17914 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 17915 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 17917 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 17929 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 17942 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 17949 | 4 | — | 0240-solids-of-revolution.js |
| radText | 17953 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 17964 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18170 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18187 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18353 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18371 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18374 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18398 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18418 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18425 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 18450 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 18463 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 18529 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 18642 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 18677 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 18690 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 18720 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 18742 | 1 | — | 0260-volume.js |
| shapeTo3d | 18744 | 7 | — | 0260-volume.js |
| buildVolume3d | 18751 | 146 | — | 0260-volume.js |
| volumeAuto | 18899 | 10 | — | 0260-volume.js |
| volumeAndSurface | 18911 | 7 | — | 0260-volume.js |
| drawSphere | 18920 | 26 | — | 0260-volume.js |
| clearVolume | 18947 | 8 | — | 0260-volume.js |
| setVolumeShade | 18957 | 15 | — | 0260-volume.js |
| solidNow | 18980 | 7 | — | 0260-volume.js |
| showSolidValues | 18987 | 17 | — | 0260-volume.js |
| solidRefresh | 19005 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19010 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19017 | 30 | — | 0260-volume.js |
| volumeSetup | 19048 | 10 | — | 0260-volume.js |
| realRegion | 19068 | 10 | — | 0260-volume.js |
| findRealRegion | 19078 | 58 | — | 0260-volume.js |
| signChanges | 19137 | 9 | — | 0260-volume.js |
| polar | 19146 | 1 | — | 0260-volume.js |
| regionExpr | 19149 | 6 | — | 0260-volume.js |
| regionNumeric | 19157 | 10 | — | 0260-volume.js |
| regionDigits | 19168 | 1 | — | 0260-volume.js |
| regionExact | 19174 | 1 | — | 0260-volume.js |
| regionIntegral | 19177 | 8 | — | 0260-volume.js |
| aboutValue | 19186 | 1 | — | 0260-volume.js |
| computeVolume | 19189 | 32 | — | 0260-volume.js |
| encOffer | 19224 | 9 | — | 0260-volume.js |
| computeSurface | 19235 | 71 | — | 0260-volume.js |
| encD | 19329 | 1 | — | 0260-volume.js |
| encGrid | 19331 | 5 | — | 0260-volume.js |
| encParts | 19337 | 22 | — | 0260-volume.js |
| encEdge | 19361 | 14 | — | 0260-volume.js |
| nearSimples | 19376 | 12 | — | 0260-volume.js |
| nearSimple | 19388 | 1 | — | 0260-volume.js |
| shiftSq | 19390 | 1 | — | 0260-volume.js |
| encValues | 19392 | 1 | — | 0260-volume.js |
| encRound | 19394 | 39 | — | 0260-volume.js |
| encRect | 19435 | 33 | — | 0260-volume.js |
| encSum | 19470 | 28 | — | 0260-volume.js |
| encNumeric | 19500 | 6 | — | 0260-volume.js |
| encText | 19507 | 12 | — | 0260-volume.js |
| encExpr | 19521 | 13 | — | 0260-volume.js |
| encIntegral | 19536 | 20 | — | 0260-volume.js |
| encRegion | 19559 | 34 | — | 0260-volume.js |
| computeEnclosed | 19594 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 19684 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 19685 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 19698 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 19710 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 19731 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 19733 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 19833 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 19906 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 19923 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 19923 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 19925 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 19933 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 19948 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 19956 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 19962 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 19997 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20007 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20019 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20103 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20109 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20118 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20197 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20199 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20208 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20233 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20264 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20330 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20350 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20363 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20374 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20375 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20381 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20439 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 20440 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 20440 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 20441 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 20442 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 20443 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 20444 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 20481 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 20495 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 20496 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 20502 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 20526 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 20535 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 20570 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 20577 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 20580 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 20587 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 20605 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 20612 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 20640 | 6 | — | 0290-3d-plot-1.js |
| viridis | 20647 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 20652 | 1 | — | 0290-3d-plot-1.js |
| build3d | 20653 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 20843 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 20856 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 20906 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 20914 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 20930 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 20964 | 16 | — | 0290-3d-plot-1.js |
| realHost | 20982 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 20983 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 20990 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 20996 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21008 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21013 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21028 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21047 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21068 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21118 | 10 | — | 0290-3d-plot-1.js |
| labText | 21129 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21132 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21133 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21144 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21159 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21164 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21183 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21198 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21227 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21229 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21231 | 1 | — | 0290-3d-plot-1.js |
| digits | 21233 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21243 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21247 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21254 | 29 | — | 0290-3d-plot-1.js |
| digText | 21284 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21293 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21295 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21297 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21301 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21313 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21393 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21402 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21418 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21425 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 21598 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 21625 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 21654 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 21675 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 21687 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 21700 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 21713 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 21771 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 21774 | 12 | — | 0290-3d-plot-1.js |
| specRims | 21803 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 21881 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 21912 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 21953 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 21998 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22005 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22011 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22020 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22025 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22031 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22032 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22033 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22037 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22038 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22039 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22047 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22099 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22123 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22180 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22210 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22243 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22267 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22274 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22333 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22340 | 177 | — | 0300-3d-plot-2.js |
| matLook | 22551 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 22570 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 22613 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 22616 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 22617 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 22619 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 22623 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 22629 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 22744 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 22793 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 22813 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 22948 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 22961 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23018 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23139 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23304 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23347 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 23548 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 23569 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 23571 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 23582 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 23601 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 23632 | 1 | — | 0310-3d-plot-3.js |
| pp | 23634 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 23637 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 23644 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 23654 | 5 | — | 0310-3d-plot-3.js |
| earClip | 23661 | 32 | — | 0310-3d-plot-3.js |
| revolve | 23699 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 23739 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 23747 | 5 | — | 0310-3d-plot-3.js |
| extrude | 23754 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 23784 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 23786 | 5 | — | 0310-3d-plot-3.js |
| headPts | 23793 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 23810 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 23824 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 23899 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24014 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24084 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24113 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24166 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24191 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24250 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24262 | 251 | — | 0310-3d-plot-3.js |
| modelData | 24514 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 24518 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25305 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25318 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25339 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25370 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 25590 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 25591 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 25593 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 25602 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 25603 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 25605 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 25608 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 25609 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 25615 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 25626 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 25627 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 25640 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 25673 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 25687 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 25707 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 25730 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 25754 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 25774 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 25791 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 25796 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 25802 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 25816 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 25817 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 25834 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 25860 | 8 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 25871 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 25895 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 25908 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 25935 | 533 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 26478 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 26484 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 26486 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 26505 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 26563 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 26567 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 26573 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 26581 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 26594 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 26799 | 55 | savingWhat, sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 26861 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 26864 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 26867 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 26868 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 26869 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 26895 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 26902 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 26914 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 26923 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 26943 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 26966 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 26972 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 26976 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 26995 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27033 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27077 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27111 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27113 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27114 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27120 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27122 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27134 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27147 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27159 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27170 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27189 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27202 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27224 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27231 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27243 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27248 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27293 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27321 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27336 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27384 | 222 | — | 0370-volume-from-measured-values.js |
| showSphere | 27607 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 27632 | 14 | — | 0380-user-definitions.js |
| noteNames | 27647 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 27666 | 8 | — | 0380-user-definitions.js |
| noArgument | 27675 | 1 | — | 0380-user-definitions.js |
| savedForm | 27677 | 5 | — | 0380-user-definitions.js |
| defineAgain | 27682 | 30 | — | 0380-user-definitions.js |
| renameDef | 27716 | 9 | — | 0380-user-definitions.js |
| keepSaved | 27727 | 5 | — | 0380-user-definitions.js |
| defsNow | 27733 | 4 | — | 0380-user-definitions.js |
| definitionBack | 27739 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 27755 | 1 | — | 0380-user-definitions.js |
| openDefs | 27756 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 27911 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 27919 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 27938 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 27966 | 1 | — | 0400-history-search-selection.js |
| foundLines | 27976 | 1 | — | 0400-history-search-selection.js |
| selectFound | 27977 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 27986 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 27997 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 28007 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 28051 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28072 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28084 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28097 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28110 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28111 | 28 | — | 0400-history-search-selection.js |
| selKey | 28144 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28145 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28169 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28194 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28202 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28231 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 28239 | 12 | — | 0400-history-search-selection.js |
| selMore | 28251 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 28324 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28329 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 28341 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 28342 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 28358 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 28367 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 28397 | 12 | — | 0410-memory-keys.js |
| memDecimal | 28411 | 7 | — | 0410-memory-keys.js |
| showMemory | 28418 | 10 | — | 0410-memory-keys.js |
| memOp | 28434 | 18 | memory | 0410-memory-keys.js |
| unitNow | 28453 | 1 | — | 0410-memory-keys.js |
| memRecall | 28462 | 3 | — | 0410-memory-keys.js |
| memAdd | 28467 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_231 | 28537 | 6 | — | 0420-what-is-new.js |
| NEWS_23 | 28543 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 28560 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 28565 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 28582 | 9 | — | 0420-what-is-new.js |
| newsOlder | 28592 | 5 | — | 0420-what-is-new.js |
| CARDS | 28599 | 7 | — | 0420-what-is-new.js |
| tryTextbook | 28607 | 5 | — | 0420-what-is-new.js |
| closeNews | 28614 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 28615 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 28659 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 28682 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 28683 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 28686 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 28697 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 28699 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 28728 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 28738 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 28743 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 28752 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 28802 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 28804 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 28820 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 28830 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 28840 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 28848 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 28850 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 28871 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 28893 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 28911 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 28920 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 28937 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 28940 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 28946 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 28955 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 28965 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 28976 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29001 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29005 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29012 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29033 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29034 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29048 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29054 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29060 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29075 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29179 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29186 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 29214 | 4 | — | 0440-everyday-calculations.js |
| readBox | 29220 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 29229 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 29236 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 29243 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 29245 | 1 | — | 0440-everyday-calculations.js |
| decOf | 29251 | 3 | — | 0440-everyday-calculations.js |
| decShown | 29256 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 29261 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 29262 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 29263 | 7 | — | 0440-everyday-calculations.js |
| numBox | 29272 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 29277 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 29288 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 29295 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 29319 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 29322 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 29339 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 29370 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 29377 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 29380 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 29383 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 29387 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 29398 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 29417 | 220 | — | 0440-everyday-calculations.js |
| showTable | 29639 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 29657 | 1 | — | 0440-everyday-calculations.js |
| csvText | 29659 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 29667 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 29671 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 29678 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 29687 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 29694 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 29701 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 29729 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 29730 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 29734 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 29746 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 29760 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 29822 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 29855 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 29942 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 29955 | 32 | — | 0440-everyday-calculations.js |
| fxOf | 29992 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 29994 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 29996 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 29999 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30006 | 1 | — | 0440-everyday-calculations.js |
| grown | 30009 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30011 | 76 | — | 0440-everyday-calculations.js |
| yearLabel | 30090 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30092 | 33 | — | 0440-everyday-calculations.js |
| investLine | 30131 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 30138 | 1 | — | 0445-everyday-calculations-2.js |
| money | 30140 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 30141 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 30143 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 30143 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 30145 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 30147 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 30150 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 30154 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 30154 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 30156 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 30157 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 30158 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 30160 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 30162 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 30175 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 30179 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 30180 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 30184 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 30243 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 30253 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 30263 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 30361 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 30435 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 30484 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 30561 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 30605 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 30615 | 56 | — | 0445-everyday-calculations-2.js |
| eraOf | 30675 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 30682 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 30684 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 30704 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 30705 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 30706 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 30708 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 30711 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 30712 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 30758 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 30773 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 30777 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 30783 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 30789 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 30836 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 30852 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 30854 | 5 | — | 0460-statistics-1.js |
| statNum | 30860 | 12 | — | 0460-statistics-1.js |
| statNumAll | 30875 | 5 | — | 0460-statistics-1.js |
| statVal | 30884 | 4 | — | 0460-statistics-1.js |
| statPlain | 30896 | 3 | — | 0460-statistics-1.js |
| statTextTo | 30907 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 30919 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 30931 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 30944 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 30951 | 4 | — | 0460-statistics-1.js |
| statMedian | 30961 | 1 | — | 0460-statistics-1.js |
| statSum | 30965 | 5 | — | 0460-statistics-1.js |
| statOne | 30971 | 17 | — | 0460-statistics-1.js |
| allSame | 30991 | 1 | — | 0460-statistics-1.js |
| statLine | 30994 | 17 | — | 0460-statistics-1.js |
| statR2 | 31013 | 10 | — | 0460-statistics-1.js |
| statModels | 31024 | 107 | — | 0460-statistics-1.js |
| NOTE_EX | 31144 | 5 | — | 0460-statistics-1.js |
| noteAmount | 31158 | 1 | — | 0460-statistics-1.js |
| notePut | 31159 | 1 | — | 0460-statistics-1.js |
| noteSum | 31160 | 1 | — | 0460-statistics-1.js |
| noteExpand | 31161 | 21 | — | 0460-statistics-1.js |
| slipKey | 31210 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 31212 | 155 | — | 0460-statistics-1.js |
| importDecode | 31382 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 31400 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 31421 | 7 | — | 0460-statistics-1.js |
| importParse | 31429 | 33 | — | 0460-statistics-1.js |
| importFailText | 31462 | 9 | — | 0460-statistics-1.js |
| messageSheet | 31473 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 31488 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 31564 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 31588 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 31594 | 2 | — | 0460-statistics-1.js |
| noteWord | 31598 | 1 | — | 0460-statistics-1.js |
| noteUses | 31600 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 31614 | 689 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 32308 | 9 | — | 0470-statistics-2.js |
| DISTS | 32318 | 7 | — | 0470-statistics-2.js |
| distCheck | 32327 | 7 | — | 0470-statistics-2.js |
| distPdf | 32335 | 14 | — | 0470-statistics-2.js |
| distMoments | 32370 | 7 | — | 0470-statistics-2.js |
| distRange | 32377 | 8 | — | 0470-statistics-2.js |
| distExpr | 32391 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 32408 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 32451 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 32479 | 15 | — | 0470-statistics-2.js |
| niceTicks | 32495 | 8 | — | 0470-statistics-2.js |
| tickNum | 32503 | 1 | — | 0470-statistics-2.js |
| binStep | 32507 | 10 | — | 0470-statistics-2.js |
| statPoly | 32518 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 32539 | 1 | — | 0470-statistics-2.js |
| fitLocked | 32541 | 1 | — | 0470-statistics-2.js |
| statsNow | 32547 | 1 | — | 0470-statistics-2.js |
| statsWith | 32554 | 7 | — | 0470-statistics-2.js |
| statOneDec | 32566 | 20 | — | 0470-statistics-2.js |
| statSqrt | 32589 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 32603 | 746 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 33353 | 4 | — | 0470-statistics-2.js |
| fuelTo | 33357 | 1 | — | 0470-statistics-2.js |
| fuelFrom | 33358 | 1 | — | 0470-statistics-2.js |
| unitKind | 33369 | 1 | — | 0470-statistics-2.js |
| convUnits | 33372 | 1 | — | 0470-statistics-2.js |
| unitShort | 33374 | 1 | — | 0470-statistics-2.js |
| unitName | 33376 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 33378 | 1 | — | 0470-statistics-2.js |
| unitKindName | 33379 | 1 | — | 0470-statistics-2.js |
| unitGroup | 33381 | 1 | — | 0470-statistics-2.js |
| unitBeside | 33383 | 4 | — | 0470-statistics-2.js |
| plainText | 33393 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 33395 | 6 | — | 0470-statistics-2.js |
| currencySign | 33402 | 4 | — | 0470-statistics-2.js |
| unitFlag | 33407 | 1 | — | 0470-statistics-2.js |
| usualUnits | 33409 | 2 | — | 0470-statistics-2.js |
| lastUnits | 33412 | 1 | — | 0470-statistics-2.js |
| unitParts | 33414 | 12 | — | 0470-statistics-2.js |
| unitFind | 33427 | 13 | — | 0470-statistics-2.js |
| pickUnit | 33441 | 33 | — | 0470-statistics-2.js |
| openConverter | 33476 | 5 | — | 0470-statistics-2.js |
| convertPane | 33488 | 6 | — | 0470-statistics-2.js |
| buildConverter | 33495 | 248 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 33949 | 1 | — | 0480-tools-1.js |
| toolMatches | 33950 | 6 | — | 0480-tools-1.js |
| toolTexts | 33961 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 33974 | 1 | — | 0480-tools-1.js |
| loadIT0 | 33983 | 4 | — | 0480-tools-1.js |
| toolMoment | 33992 | 1 | — | 0480-tools-1.js |
| toolCopy | 33993 | 1 | — | 0480-tools-1.js |
| toolKeep | 33994 | 1 | — | 0480-tools-1.js |
| toolMemo | 33996 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 33997 | 1 | — | 0480-tools-1.js |
| itApi | 33998 | 8 | — | 0480-tools-1.js |
| loadCAD | 34007 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 34013 | 4 | — | 0480-tools-1.js |
| cadApi | 34017 | 12 | — | 0480-tools-1.js |
| openCAD | 34029 | 4 | — | 0480-tools-1.js |
| pickCad | 34035 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 34060 | 8 | — | 0480-tools-1.js |
| cadArrived | 34068 | 26 | — | 0480-tools-1.js |
| loadAR | 34095 | 1 | — | 0480-tools-1.js |
| loadAR0 | 34098 | 4 | — | 0480-tools-1.js |
| arApi | 34104 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 34111 | 3 | — | 0480-tools-1.js |
| loadTech | 34117 | 4 | — | 0480-tools-1.js |
| jsonOf | 34121 | 1 | — | 0480-tools-1.js |
| techApi | 34122 | 23 | — | 0480-tools-1.js |
| openTech | 34145 | 3 | — | 0480-tools-1.js |
| openToolLine | 34149 | 1 | — | 0480-tools-1.js |
| itKindOf | 34154 | 17 | — | 0480-tools-1.js |
| itWork | 34171 | 4 | — | 0480-tools-1.js |
| itPreview | 34176 | 8 | — | 0480-tools-1.js |
| itCommit | 34185 | 13 | — | 0480-tools-1.js |
| updateItBand | 34201 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 34217 | 3 | — | 0480-tools-1.js |
| useTool | 34220 | 11 | — | 0480-tools-1.js |
| toolRow | 34231 | 5 | — | 0480-tools-1.js |
| openTools | 34236 | 57 | — | 0480-tools-1.js |
| PH_CATS | 34302 | 2 | — | 0480-tools-1.js |
| PV | 34305 | 23 | — | 0480-tools-1.js |
| PHYS | 34330 | 146 | — | 0480-tools-1.js |
| sigDigits | 34477 | 8 | — | 0480-tools-1.js |
| sigRound | 34489 | 16 | — | 0480-tools-1.js |
| unitShow | 34506 | 1 | — | 0480-tools-1.js |
| supNum | 34507 | 1 | — | 0480-tools-1.js |
| unitDim | 34510 | 8 | — | 0480-tools-1.js |
| closedExpr | 34521 | 1 | — | 0480-tools-1.js |
| physValue | 34522 | 16 | — | 0480-tools-1.js |
| physParse | 34539 | 6 | — | 0480-tools-1.js |
| physAsk | 34558 | 1 | — | 0480-tools-1.js |
| physGate | 34560 | 21 | — | 0480-tools-1.js |
| physSolve | 34581 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 34633 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 34830 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 34831 | 1 | — | 0480-tools-1.js |
| prRng | 34834 | 5 | — | 0480-tools-1.js |
| prGcd | 34839 | 1 | — | 0480-tools-1.js |
| prQ | 34840 | 1 | — | 0480-tools-1.js |
| prQtext | 34841 | 1 | — | 0480-tools-1.js |
| prPoly | 34844 | 9 | — | 0480-tools-1.js |
| prMake | 34854 | 75 | — | 0480-tools-1.js |
| prSteps | 34930 | 1 | — | 0480-tools-1.js |
| prAsk | 34931 | 6 | — | 0480-tools-1.js |
| prAnswer | 34938 | 8 | — | 0480-tools-1.js |
| prParts | 34947 | 7 | — | 0480-tools-1.js |
| prJudge | 34955 | 23 | — | 0480-tools-1.js |
| prHint | 34979 | 11 | — | 0480-tools-1.js |
| prRedo | 34990 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 34991 | 1 | — | 0480-tools-1.js |
| prRedoDel | 34992 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 34996 | 2 | — | 0480-tools-1.js |
| prIsIT | 34998 | 1 | — | 0480-tools-1.js |
| prSub | 34999 | 1 | — | 0480-tools-1.js |
| prGroup4 | 35000 | 1 | — | 0480-tools-1.js |
| prMakeIT | 35001 | 76 | — | 0480-tools-1.js |
| prAskIT | 35077 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 35103 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 35115 | 18 | — | 0480-tools-1.js |
| prHintIT | 35134 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 35162 | 32 | — | 0480-tools-1.js |
| itGoName | 35310 | 6 | — | 0490-tools-2.js |
| itGo | 35316 | 4 | — | 0490-tools-2.js |
| itIndexInto | 35321 | 23 | — | 0490-tools-2.js |
| openITIndex | 35344 | 12 | — | 0490-tools-2.js |
| prPrintPage | 35358 | 13 | — | 0490-tools-2.js |
| prPrint | 35371 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 35381 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 35491 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 35575 | 1 | — | 0490-tools-2.js |
| cardOf | 35584 | 1 | — | 0490-tools-2.js |
| levelName | 35585 | 1 | — | 0490-tools-2.js |
| openLearn | 35586 | 30 | — | 0490-tools-2.js |
| cardGraph | 35617 | 37 | — | 0490-tools-2.js |
| cardExample | 35658 | 18 | — | 0490-tools-2.js |
| cardSection | 35676 | 1 | — | 0490-tools-2.js |
| symLearned | 35693 | 1 | — | 0490-tools-2.js |
| symDictInto | 35694 | 25 | — | 0490-tools-2.js |
| symExample | 35723 | 7 | — | 0490-tools-2.js |
| symSlider | 35731 | 28 | — | 0490-tools-2.js |
| openSymCard | 35760 | 25 | — | 0490-tools-2.js |
| openSymPractice | 35787 | 33 | — | 0490-tools-2.js |
| openCard | 35821 | 34 | — | 0490-tools-2.js |
| autoArgs | 35856 | 1 | — | 0490-tools-2.js |
| openAutoCard | 35857 | 27 | — | 0490-tools-2.js |
| keyWhere | 35888 | 8 | — | 0490-tools-2.js |
| howShown | 35896 | 1 | — | 0490-tools-2.js |
| howGo | 35897 | 1 | — | 0490-tools-2.js |
| howRow | 35898 | 9 | — | 0490-tools-2.js |
| cardForLine | 35908 | 24 | — | 0490-tools-2.js |
| cardKeys | 35933 | 1 | — | 0490-tools-2.js |
| cardHow | 35938 | 7 | — | 0490-tools-2.js |
| lsE | 35946 | 1 | — | 0490-tools-2.js |
| lsS | 35947 | 1 | — | 0490-tools-2.js |
| ownText | 35949 | 1 | — | 0490-tools-2.js |
| lessonFill | 35960 | 10 | — | 0490-tools-2.js |
| prHow | 35972 | 1 | — | 0490-tools-2.js |
| unitSheet | 35975 | 10 | — | 0490-tools-2.js |
| newestLine | 35988 | 1 | — | 0490-tools-2.js |
| openToolId | 35989 | 1 | — | 0490-tools-2.js |
| open3dTry | 35990 | 7 | — | 0490-tools-2.js |
| needLine | 35997 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 35998 | 36 | — | 0490-tools-2.js |
| openAppCard | 36034 | 9 | — | 0490-tools-2.js |
| ownFormulas | 36053 | 4 | — | 0490-tools-2.js |
| openAreaTool | 36058 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 36066 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 36078 | 8 | — | 0500-lists.js |
| openLists | 36086 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 36110 | 2 | — | 0510-result-actions.js |
| copyActs | 36112 | 1 | — | 0510-result-actions.js |
| valueSheet | 36113 | 6 | — | 0510-result-actions.js |
| resultSheet | 36127 | 11 | — | 0510-result-actions.js |
| shownToEngine | 36140 | 7 | — | 0510-result-actions.js |
| keepResult | 36155 | 8 | — | 0510-result-actions.js |
| keepResultLine | 36165 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 36338 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 36546 | 36 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 36589 | 1 | — | 0520-settings.js |
| updateChips | 36590 | 12 | — | 0520-settings.js |
| fitBar | 36610 | 6 | — | 0520-settings.js |
| fitEntry | 36635 | 27 | — | 0520-settings.js |
| fieldInSight | 36664 | 6 | — | 0520-settings.js |
| setPrecisionNow | 36674 | 10 | — | 0520-settings.js |
| precisionOther | 36685 | 6 | — | 0520-settings.js |
| cycle | 36691 | 7 | — | 0520-settings.js |
| quickNow | 36702 | 1 | — | 0520-settings.js |
| quickSheet | 36703 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 36725 | 6 | — | 0520-settings.js |
| saveSettings | 36736 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 36754 | 5 | — | 0530-about.js |
| shareApp | 36760 | 6 | — | 0530-about.js |
| sendFeedback | 36768 | 9 | — | 0530-about.js |
| openAbout | 36777 | 51 | — | 0530-about.js |
| loadLicenses | 36829 | 10 | — | 0530-about.js |
| openLicenses | 36839 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 36868 | 1 | — | 0540-pro.js |
| proPrompt | 36874 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 36911 | 5 | — | 0540-pro.js |
| openTerms | 36919 | 1 | — | 0540-pro.js |
| cautionLine | 36925 | 4 | — | 0540-pro.js |
| joinSentences | 36930 | 4 | — | 0540-pro.js |
| PRO_FIXED | 36935 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 36947 | 1 | — | 0540-pro.js |
| PRO_LINE | 36949 | 24 | — | 0540-pro.js |
| PRO_INFO | 36974 | 32 | — | 0540-pro.js |
| proFeatures | 37010 | 7 | — | 0540-pro.js |
| proIco | 37040 | 6 | — | 0540-pro.js |
| freeFeatures | 37047 | 6 | — | 0540-pro.js |
| openPro | 37053 | 7 | — | 0540-pro.js |
| proStrip | 37064 | 18 | — | 0540-pro.js |
| fillPro | 37082 | 78 | — | 0540-pro.js |
| buyPro | 37160 | 4 | — | 0540-pro.js |
| restorePro | 37164 | 5 | — | 0540-pro.js |
| proChanged | 37170 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 37186 | 30 | — | 0550-export.js |
| plainNumber | 37221 | 4 | — | 0550-export.js |
| clearHistImport | 37233 | 4 | histImport | 0550-export.js |
| importHistory | 37237 | 6 | histImport | 0550-export.js |
| csvContext | 37258 | 6 | — | 0550-export.js |
| readContext | 37264 | 13 | — | 0550-export.js |
| mapSnapshot | 37277 | 1 | — | 0550-export.js |
| fitFormOk | 37282 | 1 | — | 0550-export.js |
| histArith | 37283 | 1 | — | 0550-export.js |
| histValueOk | 37284 | 1 | — | 0550-export.js |
| saysExact | 37287 | 1 | — | 0550-export.js |
| keptValueOk | 37288 | 1 | — | 0550-export.js |
| histDec | 37296 | 1 | — | 0550-export.js |
| histKindCell | 37304 | 1 | — | 0550-export.js |
| histValueCell | 37312 | 1 | — | 0550-export.js |
| histSolFits | 37315 | 9 | — | 0550-export.js |
| histValueFits | 37327 | 21 | — | 0550-export.js |
| histToolFromFile | 37352 | 15 | — | 0550-export.js |
| exprForm | 37371 | 1 | — | 0550-export.js |
| histKeyExpr | 37372 | 1 | — | 0550-export.js |
| histFromComma | 37374 | 7 | — | 0550-export.js |
| histFromFile | 37385 | 6 | — | 0550-export.js |
| histExprFromFile | 37394 | 4 | — | 0550-export.js |
| histMinute | 37400 | 1 | — | 0550-export.js |
| histFileSame | 37413 | 23 | — | 0550-export.js |
| histAnswerKey | 37439 | 6 | — | 0550-export.js |
| histSameLine | 37448 | 2 | — | 0550-export.js |
| renumberRead | 37454 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 37469 | 6 | — | 0550-export.js |
| parseHistoryFile | 37476 | 94 | — | 0550-export.js |
| histCsvKey | 37595 | 1 | — | 0550-export.js |
| readHistoryFile | 37604 | 85 | histPinned | 0550-export.js |
| historyFileText | 37693 | 1 | — | 0550-export.js |
| exportHistory | 37696 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 37727 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 37732 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 37740 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 37750 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 37756 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 37765 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 37783 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 37813 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 37836 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 37843 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 37880 | 7 | — | 0570-back-pause.js |
| resetKeys | 37891 | 5 | — | 0570-back-pause.js |
| resetSheet | 37896 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 37921 | 12 | — | 0570-back-pause.js |
| undoReady | 37935 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 37939 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 37941 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 37944 | 7 | — | 0570-back-pause.js |
| resetAll | 37951 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 37981 | 5 | — | 0570-back-pause.js |
| putBackDefs | 37990 | 23 | — | 0570-back-pause.js |
| defsOf | 38013 | 1 | — | 0570-back-pause.js |
| namesGone | 38015 | 10 | — | 0570-back-pause.js |
| putBackLater | 38028 | 7 | — | 0570-back-pause.js |
| lostSheet | 38037 | 10 | — | 0570-back-pause.js |
| resetUndo | 38047 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 38108 | 7 | — | 0570-back-pause.js |
| backupPartOf | 38117 | 4 | — | 0570-back-pause.js |
| plainObj | 38121 | 1 | — | 0570-back-pause.js |
| keptInner | 38123 | 1 | — | 0570-back-pause.js |
| nameOk | 38125 | 1 | — | 0570-back-pause.js |
| textOk | 38126 | 1 | — | 0570-back-pause.js |
| defVarOk | 38127 | 1 | — | 0570-back-pause.js |
| defFuncOk | 38128 | 1 | — | 0570-back-pause.js |
| symIdsOk | 38131 | 2 | — | 0570-back-pause.js |
| backupValue | 38134 | 57 | — | 0570-back-pause.js |
| backupCheck | 38194 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 38243 | 4 | — | 0570-back-pause.js |
| utf8Size | 38268 | 10 | — | 0570-back-pause.js |
| megabytes | 38278 | 1 | — | 0570-back-pause.js |
| groupedInt | 38279 | 1 | — | 0570-back-pause.js |
| backupOver | 38281 | 35 | — | 0570-back-pause.js |
| backupData | 38317 | 24 | — | 0570-back-pause.js |
| backupExport | 38341 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 38378 | 12 | — | 0570-back-pause.js |
| backupImportPick | 38392 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 38410 | 13 | — | 0570-back-pause.js |
| backupArrived | 38424 | 7 | — | 0570-back-pause.js |
| backupSheet | 38432 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 38462 | 1 | — | 0570-back-pause.js |
| defineEach | 38464 | 13 | — | 0570-back-pause.js |
| backupApply | 38477 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 38528 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 38529 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 38562 | 3 | — | 0580-boot.js |
| activeSkin | 38565 | 1 | — | 0580-boot.js |
| skinFace | 38567 | 6 | — | 0580-boot.js |
| openSettingAt | 38574 | 8 | — | 0580-boot.js |
| openThemes | 38583 | 5 | — | 0580-boot.js |
| closeSkinTip | 38593 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 38594 | 21 | skinTip | 0580-boot.js |
| tellBars | 38618 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 38628 | 7 | — | 0580-boot.js |
| addKeyHint | 38636 | 4 | — | 0580-boot.js |
| syncKeyHints | 38640 | 6 | — | 0580-boot.js |
| fitKeyHints | 38648 | 13 | — | 0580-boot.js |
| applyTheme | 38662 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 38693 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 38718 | 19 | — | 0580-boot.js |
| chooseLanguage | 38740 | 5 | — | 0580-boot.js |
| langAutoLabel | 38746 | 5 | — | 0580-boot.js |
| langAutoNote | 38751 | 1 | — | 0580-boot.js |
| setLanguage | 38752 | 25 | — | 0580-boot.js |
| boot | 38801 | 29 | — | 0580-boot.js |
| startupMark | 38835 | 8 | — | 0580-boot.js |
| startEngine | 38843 | 43 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
