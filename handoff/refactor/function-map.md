# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 38,861、ページの関数の一番上の関数 1,774、共有の変数（let）123。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 24484 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 32569 | 746 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 31580 | 689 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 25901 | 533 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5650 | 271 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 24228 | 251 | 3D plot | 0310-3d-plot-3.js |
| buildConverter | 33461 | 248 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openSections | 27350 | 222 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 29383 | 220 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 14567 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 36299 | 208 | settings | 0520-settings.js |
| curveSolidShape | 17930 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 26560 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23313 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9575 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 20619 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 34599 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22306 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21391 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18153 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 23105 | 161 | 3D plot | 0300-3d-plot-2.js |
| applyHistEdit | 12008 | 160 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| notePasteRead | 31178 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 27722 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 18717 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 34296 | 146 | tools | 0480-tools-1.js |
| revShells | 17409 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 17673 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 4978 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15271 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12177 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1844 | 7 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2839 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 29620 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1666 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11317 | 40 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1851 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2344 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 27903 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8691 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2806 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 28016 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 31452 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1848 | 57 | 2 | keepLine, releaseKept |
| histSel | 1826 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1853 | 8 | 2 | liveCell, liveCellOff |
| page | 2135 | 7 | 2 | setPage, settingsChanged |
| sugData | 13319 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1828 | 5 | 2 | memAdd, memOp |
| backupTip | 38488 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1826 | 4 | 2 | closeNews, showNews |
| fromBand | 1854 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5579 | 4 | 2 | commit, commitWork |
| ansLater | 567 | 3 | 2 | ansAgain, ansBack |
| committing | 5579 | 3 | 2 | commit, commitWork |
| skinTip | 38553 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 347 | 2 | 2 | hideToast, toast |
| histQuery | 1826 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1853 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1924 | 2 | 2 | autoFold, foldKeys |
| refitT | 837 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 918 | 1 | 2 | openSettings, saveSettings |
| livePending | 1852 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5579 | 1 | 2 | commitWork, startEngine |
| nextOpts | 12666 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13319 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 37191 | 1 | 2 | clearHistImport, importHistory |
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
| digitsSeen | 28805 | 4 | 1 | digitsMark |
| histReveal | 1857 | 3 | 1 | revealHistLine |
| pinch | 1984 | 3 | 1 | bindPinch |
| engineName | 36705 | 3 | 1 | startEngine |
| ansFromPage | 577 | 2 | 1 | setAnsFromPage |
| liveRes | 1852 | 2 | 1 | showPreview |
| progEl | 2516 | 2 | 1 | progBand |
| rpnEl | 2716 | 2 | 1 | rpnPaint |
| previewTimer | 3552 | 2 | 1 | exprChanged |
| busyTimer | 5579 | 2 | 1 | commitWork |
| flashTimer | 5944 | 2 | 1 | flashRecorded |
| iRad | 15677 | 2 | 1 | computeCurveSolid |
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
| displayText | 3932 | 16 | — | 0090-elements-2.js |
| resultOf | 3950 | 1 | — | 0090-elements-2.js |
| shownText | 3951 | 6 | — | 0090-elements-2.js |
| displayResult | 3957 | 6 | — | 0090-elements-2.js |
| copyResultText | 3965 | 5 | — | 0090-elements-2.js |
| latexOf | 3973 | 31 | — | 0090-elements-2.js |
| unitsTeX | 4007 | 20 | — | 0090-elements-2.js |
| ungroupText | 4029 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 4035 | 4 | — | 0090-elements-2.js |
| resultText | 4039 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4050 | 40 | — | 0090-elements-2.js |
| supText | 4103 | 1 | — | 0090-elements-2.js |
| topApprox | 4105 | 13 | — | 0090-elements-2.js |
| resultLines | 4119 | 7 | — | 0090-elements-2.js |
| hasUnits | 4127 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4133 | 7 | — | 0090-elements-2.js |
| numberNodes | 4143 | 41 | — | 0090-elements-2.js |
| plainInto | 4185 | 14 | — | 0090-elements-2.js |
| groupText | 4205 | 14 | — | 0090-elements-2.js |
| mathWords | 4223 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4287 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4318 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4355 | 7 | — | 0090-elements-2.js |
| showResult | 4362 | 20 | — | 0090-elements-2.js |
| showReply | 4382 | 1 | — | 0090-elements-2.js |
| fitLines | 4385 | 33 | — | 0090-elements-2.js |
| isMathWord | 4421 | 1 | — | 0090-elements-2.js |
| mathResult | 4424 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4635 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4636 | 6 | — | 0090-elements-2.js |
| argName | 4722 | 8 | — | 0090-elements-2.js |
| argNames | 4730 | 1 | — | 0090-elements-2.js |
| kindText | 4731 | 7 | — | 0090-elements-2.js |
| localMessage | 4740 | 16 | — | 0090-elements-2.js |
| sayable | 4764 | 1 | — | 0090-elements-2.js |
| POLE | 4765 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4766 | 1 | — | 0090-elements-2.js |
| typedCall | 4768 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4772 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4783 | 1 | — | 0100-giac-1.js |
| casKind | 4787 | 4 | — | 0100-giac-1.js |
| lateReply | 4791 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4793 | 10 | — | 0100-giac-1.js |
| typedDecimal | 4806 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4807 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4817 | 7 | — | 0100-giac-1.js |
| casHint | 4825 | 13 | — | 0100-giac-1.js |
| casLoad | 4841 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4845 | 9 | — | 0100-giac-1.js |
| casFailText | 4856 | 1 | — | 0100-giac-1.js |
| casPlain | 4863 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4864 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4869 | 6 | — | 0100-giac-1.js |
| casChecks | 4878 | 1 | — | 0100-giac-1.js |
| casSame | 4879 | 1 | — | 0100-giac-1.js |
| casClose | 4879 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4880 | 1 | — | 0100-giac-1.js |
| casCheck | 4880 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4887 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4917 | 21 | — | 0100-giac-1.js |
| casAngled | 4943 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4949 | 16 | — | 0100-giac-1.js |
| casSigned | 4968 | 9 | — | 0100-giac-1.js |
| casTry | 4978 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5126 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5149 | 64 | — | 0100-giac-1.js |
| whyNone | 5214 | 6 | — | 0100-giac-1.js |
| topArgs | 5221 | 10 | — | 0100-giac-1.js |
| orderNote | 5233 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5236 | 1 | — | 0100-giac-1.js |
| engineForm | 5237 | 1 | — | 0100-giac-1.js |
| exactAgain | 5248 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5259 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5297 | 15 | — | 0100-giac-1.js |
| quantityName | 5312 | 1 | — | 0100-giac-1.js |
| dimText | 5314 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5326 | 4 | — | 0100-giac-1.js |
| unitsNamed | 5336 | 11 | — | 0100-giac-1.js |
| targetOf | 5347 | 17 | — | 0100-giac-1.js |
| dimSum | 5365 | 1 | — | 0100-giac-1.js |
| powersOf | 5366 | 1 | — | 0100-giac-1.js |
| sourceOf | 5368 | 17 | — | 0100-giac-1.js |
| KIND_NAME | 5387 | 1 | — | 0100-giac-1.js |
| oneOfKinds | 5388 | 1 | — | 0100-giac-1.js |
| otherKind | 5389 | 1 | — | 0100-giac-1.js |
| nearKind | 5392 | 2 | — | 0100-giac-1.js |
| showUnitLine | 5432 | 25 | — | 0100-giac-1.js |
| showPreview | 5465 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5477 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5478 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5479 | 36 | — | 0100-giac-1.js |
| inchHint | 5518 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5532 | 1 | — | 0100-giac-1.js |
| symbolNote | 5535 | 21 | — | 0100-giac-1.js |
| inNote | 5557 | 4 | — | 0100-giac-1.js |
| inchNote | 5561 | 10 | — | 0100-giac-1.js |
| cutMessage | 5572 | 6 | — | 0100-giac-1.js |
| fieldEnd | 5594 | 1 | — | 0100-giac-1.js |
| fieldStep | 5595 | 1 | — | 0100-giac-1.js |
| later | 5596 | 1 | — | 0100-giac-1.js |
| waits | 5597 | 1 | — | 0100-giac-1.js |
| commit | 5618 | 17 | committing, stopping | 0100-giac-1.js |
| unanswered | 5637 | 7 | — | 0100-giac-1.js |
| exactCame | 5647 | 3 | — | 0100-giac-1.js |
| commitWork | 5650 | 271 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5936 | 1 | — | 0100-giac-1.js |
| keptStale | 5937 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5941 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5945 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 5955 | 12 | — | 0100-giac-1.js |
| keepLine | 5967 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 6008 | 20 | — | 0100-giac-1.js |
| releaseKept | 6030 | 31 | kept | 0100-giac-1.js |
| keptRoom | 6062 | 1 | — | 0100-giac-1.js |
| keptCut | 6069 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6120 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6145 | 13 | defCount | 0100-giac-1.js |
| saveArgs | 6176 | 16 | — | 0100-giac-1.js |
| definitionMade | 6192 | 27 | — | 0100-giac-1.js |
| setInput | 6219 | 12 | — | 0100-giac-1.js |
| hasAns | 6237 | 1 | — | 0110-giac-2.js |
| ansResolved | 6238 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6259 | 7 | — | 0110-giac-2.js |
| announce | 6291 | 7 | — | 0110-giac-2.js |
| formBoxes | 6324 | 1 | — | 0110-giac-2.js |
| cfRow | 6326 | 1 | — | 0110-giac-2.js |
| cfCol | 6327 | 1 | — | 0110-giac-2.js |
| cfOp | 6328 | 1 | — | 0110-giac-2.js |
| cfBig | 6329 | 1 | — | 0110-giac-2.js |
| cfT | 6330 | 1 | — | 0110-giac-2.js |
| cfLbl | 6331 | 1 | — | 0110-giac-2.js |
| textWidth | 6431 | 1 | — | 0110-giac-2.js |
| cfTeX | 6433 | 1 | — | 0110-giac-2.js |
| renderTeX | 6434 | 4 | — | 0110-giac-2.js |
| scanBox | 6442 | 11 | — | 0110-giac-2.js |
| boxText | 6454 | 5 | — | 0110-giac-2.js |
| asUnknown | 6462 | 5 | — | 0110-giac-2.js |
| formUnknown | 6470 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6472 | 9 | — | 0110-giac-2.js |
| formVar | 6482 | 5 | — | 0110-giac-2.js |
| formValue | 6487 | 10 | — | 0110-giac-2.js |
| eqNames | 6498 | 4 | — | 0110-giac-2.js |
| countEq | 6502 | 1 | — | 0110-giac-2.js |
| formProblems | 6504 | 36 | — | 0110-giac-2.js |
| formMissing | 6541 | 9 | — | 0110-giac-2.js |
| openForm | 6551 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6674 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6736 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6760 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6810 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6814 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6849 | 7 | — | 0110-giac-2.js |
| showCellPos | 6856 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6861 | 27 | — | 0110-giac-2.js |
| equationsLayout | 6890 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6900 | 1 | — | 0110-giac-2.js |
| buildEquations | 6901 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6935 | 2 | — | 0110-giac-2.js |
| removeEquation | 6937 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6948 | 6 | — | 0110-giac-2.js |
| eqSide | 6955 | 5 | — | 0110-giac-2.js |
| solveExpr | 6960 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6974 | 4 | — | 0110-giac-2.js |
| closeForm | 6978 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6990 | 4 | — | 0110-giac-2.js |
| focusBox | 6997 | 8 | editTarget | 0110-giac-2.js |
| formMove | 7006 | 11 | — | 0110-giac-2.js |
| formEnter | 7020 | 17 | — | 0110-giac-2.js |
| formChanged | 7037 | 68 | — | 0110-giac-2.js |
| revealResult | 7109 | 14 | — | 0110-giac-2.js |
| formInsert | 7124 | 17 | — | 0110-giac-2.js |
| formCalculate | 7141 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7174 | 8 | — | 0110-giac-2.js |
| formRestore | 7182 | 8 | — | 0110-giac-2.js |
| formRemember | 7191 | 19 | — | 0110-giac-2.js |
| keepDraft | 7213 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7218 | 5 | — | 0110-giac-2.js |
| formStep | 7224 | 14 | — | 0110-giac-2.js |
| formClear | 7238 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7249 | 23 | — | 0110-giac-2.js |
| matrixCells | 7273 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7283 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7296 | 8 | — | 0110-giac-2.js |
| tableIn | 7313 | 18 | — | 0110-giac-2.js |
| splitRow | 7331 | 1 | — | 0110-giac-2.js |
| pasteValue | 7338 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7346 | 10 | — | 0110-giac-2.js |
| pastedValues | 7357 | 7 | — | 0110-giac-2.js |
| pastedCells | 7365 | 8 | — | 0110-giac-2.js |
| pasteText | 7375 | 6 | — | 0110-giac-2.js |
| clipApi | 7384 | 1 | — | 0110-giac-2.js |
| clipShow | 7387 | 4 | — | 0110-giac-2.js |
| clipLook | 7391 | 8 | — | 0110-giac-2.js |
| clipPaste | 7399 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7412 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7481 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7490 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7519 | 27 | — | 0110-giac-2.js |
| parseBlock | 7547 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7561 | 21 | — | 0110-giac-2.js |
| formPaste | 7582 | 28 | — | 0110-giac-2.js |
| splitTop | 7612 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7623 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7666 | 9 | — | 0110-giac-2.js |
| hasX | 7681 | 1 | — | 0110-giac-2.js |
| r6 | 7682 | 1 | — | 0110-giac-2.js |
| eqVars | 7683 | 4 | — | 0110-giac-2.js |
| formGraphable | 7687 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7707 | 12 | — | 0110-giac-2.js |
| around | 7719 | 1 | — | 0110-giac-2.js |
| pairText | 7720 | 1 | — | 0110-giac-2.js |
| formGraph | 7721 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7805 | 11 | — | 0120-giac-3.js |
| plotSystem | 7817 | 15 | — | 0120-giac-3.js |
| matrixRows | 7843 | 15 | — | 0120-giac-3.js |
| graphRoute | 7858 | 39 | — | 0120-giac-3.js |
| graphOf | 7897 | 23 | — | 0120-giac-3.js |
| graphLabel | 7921 | 2 | — | 0120-giac-3.js |
| plottable | 7928 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7937 | 1 | — | 0120-giac-3.js |
| beforeClose | 7939 | 4 | — | 0120-giac-3.js |
| selectBox | 7945 | 17 | — | 0120-giac-3.js |
| firstPart | 7964 | 1 | — | 0120-giac-3.js |
| referenceParts | 7978 | 1 | — | 0120-giac-3.js |
| referenceText | 7979 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7980 | 1 | — | 0120-giac-3.js |
| lineRefs | 7982 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7983 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 8010 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8032 | 1 | — | 0120-giac-3.js |
| refsPut | 8034 | 22 | — | 0120-giac-3.js |
| putAns | 8062 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8073 | 1 | — | 0120-giac-3.js |
| isOwnName | 8084 | 1 | — | 0120-giac-3.js |
| ansApart | 8085 | 1 | — | 0120-giac-3.js |
| ansFixed | 8086 | 12 | — | 0120-giac-3.js |
| ansNot | 8098 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8112 | 1 | — | 0120-giac-3.js |
| hasConstant | 8145 | 4 | — | 0120-giac-3.js |
| rowValue | 8150 | 9 | — | 0120-giac-3.js |
| insertText | 8163 | 1 | — | 0120-giac-3.js |
| wrapValue | 8164 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8167 | 7 | — | 0120-giac-3.js |
| roundHowText | 8175 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8181 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8187 | 1 | — | 0120-giac-3.js |
| sureZeros | 8192 | 5 | — | 0120-giac-3.js |
| farFrom | 8198 | 8 | — | 0120-giac-3.js |
| halfUlp | 8207 | 1 | — | 0120-giac-3.js |
| keptValue | 8215 | 10 | — | 0120-giac-3.js |
| applyUnc | 8227 | 1 | — | 0120-giac-3.js |
| settlePM | 8232 | 1 | — | 0120-giac-3.js |
| settleUnc | 8237 | 23 | — | 0120-giac-3.js |
| pmRight | 8277 | 1 | — | 0120-giac-3.js |
| lossKind | 8278 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8293 | 1 | — | 0120-giac-3.js |
| lossFound | 8297 | 18 | — | 0120-giac-3.js |
| settleLoss | 8317 | 35 | — | 0120-giac-3.js |
| lossPreview | 8354 | 6 | — | 0120-giac-3.js |
| decParts | 8362 | 1 | — | 0120-giac-3.js |
| sigDigits | 8364 | 1 | — | 0120-giac-3.js |
| roundSig | 8366 | 1 | — | 0120-giac-3.js |
| decAgree | 8368 | 1 | — | 0120-giac-3.js |
| curPrecision | 8370 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8374 | 1 | — | 0120-giac-3.js |
| ansBack | 8390 | 10 | ansLater | 0120-giac-3.js |
| isSure | 8408 | 1 | — | 0120-giac-3.js |
| bigGet | 8414 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8417 | 1 | — | 0120-giac-3.js |
| bigTried | 8418 | 1 | — | 0120-giac-3.js |
| hpGet | 8419 | 1 | — | 0120-giac-3.js |
| selUnc | 8423 | 5 | — | 0120-giac-3.js |
| lineUsable | 8429 | 1 | — | 0120-giac-3.js |
| refApprox | 8431 | 7 | — | 0120-giac-3.js |
| refineRefs | 8442 | 36 | — | 0120-giac-3.js |
| askExact | 8486 | 6 | — | 0120-giac-3.js |
| askValue | 8492 | 8 | — | 0120-giac-3.js |
| sameAsShown | 8501 | 12 | — | 0120-giac-3.js |
| knowSure | 8515 | 26 | — | 0120-giac-3.js |
| sureRefs | 8542 | 6 | — | 0120-giac-3.js |
| lineAgain | 8553 | 1 | — | 0120-giac-3.js |
| ungrouped | 8554 | 1 | — | 0120-giac-3.js |
| bigExact | 8555 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8596 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8608 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8614 | 4 | — | 0120-giac-3.js |
| insertResult | 8619 | 37 | tapRef | 0120-giac-3.js |
| addTapMark | 8658 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8667 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8669 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8675 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8676 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8684 | 1 | — | 0120-giac-3.js |
| renderHistory | 8692 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8731 | 4 | — | 0120-giac-3.js |
| drawOlder | 8735 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8750 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8754 | 12 | — | 0120-giac-3.js |
| historyItem | 8767 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8830 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8856 | 16 | — | 0120-giac-3.js |
| oneItems | 8879 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8880 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8881 | 11 | — | 0120-giac-3.js |
| oneLines | 8892 | 14 | — | 0120-giac-3.js |
| edgeFade | 8908 | 6 | — | 0120-giac-3.js |
| fadeSel | 8918 | 1 | — | 0120-giac-3.js |
| fadesIn | 8919 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8932 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8944 | 27 | — | 0120-giac-3.js |
| placeNumbers | 8975 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 9027 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9028 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9036 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9071 | 1 | — | 0120-giac-3.js |
| historyMenu | 9072 | 93 | — | 0120-giac-3.js |
| functionOfX | 9168 | 8 | — | 0120-giac-3.js |
| outerParens | 9177 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9196 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9255 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9265 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9275 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 9288 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9293 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 9305 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9307 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9320 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9323 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9343 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9349 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9350 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9357 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9387 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9388 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9392 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9410 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9528 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9575 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9766 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9828 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9863 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9884 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 10998 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11012 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11015 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11021 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11022 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11039 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11043 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11044 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11056 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11066 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11128 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11168 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11301 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11343 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11350 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11351 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11363 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11364 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11365 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11366 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11372 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11398 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11412 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11419 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11435 | 61 | — | 0150-a-line-of-the.js |
| liveCell | 11503 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11545 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11554 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11563 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11572 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11582 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11598 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11606 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11612 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11628 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11633 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11645 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11646 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11648 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11651 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11657 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11670 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11671 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11673 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11680 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11698 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11709 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11714 | 10 | — | 0150-a-line-of-the.js |
| ownAns | 11728 | 12 | — | 0150-a-line-of-the.js |
| memValue | 11744 | 6 | — | 0150-a-line-of-the.js |
| memPut | 11751 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 11759 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11760 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 11809 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11811 | 42 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11858 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11876 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11884 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11905 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11906 | 13 | — | 0150-a-line-of-the.js |
| redrawEntries | 11919 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 11935 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11969 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 11983 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 11990 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 11991 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12003 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12008 | 160 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12169 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12179 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12197 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12206 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12227 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12233 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12254 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12260 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12270 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12285 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12317 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12322 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12361 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12391 | 4 | — | 0150-a-line-of-the.js |
| layers | 12395 | 17 | — | 0150-a-line-of-the.js |
| panel | 12414 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12459 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12534 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12542 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 12559 | 50 | — | 0150-a-line-of-the.js |
| openRates | 12610 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 12640 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 12667 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 12672 | 14 | — | 0160-examples.js |
| runStarter | 12686 | 6 | nextOpts | 0160-examples.js |
| inRadians | 12696 | 1 | — | 0160-examples.js |
| useExample | 12838 | 4 | — | 0160-examples.js |
| openExamples | 12842 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 12878 | 8 | — | 0170-catalogs.js |
| readCatalog | 12886 | 32 | — | 0170-catalogs.js |
| addPrefixed | 12940 | 8 | — | 0170-catalogs.js |
| addCurrencies | 12948 | 7 | — | 0170-catalogs.js |
| catName | 12996 | 1 | — | 0170-catalogs.js |
| openCatalog | 13158 | 68 | — | 0170-catalogs.js |
| localName | 13231 | 8 | — | 0170-catalogs.js |
| catalogRow | 13239 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13279 | 6 | — | 0170-catalogs.js |
| argSep | 13287 | 1 | — | 0170-catalogs.js |
| syntaxText | 13288 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13299 | 4 | — | 0170-catalogs.js |
| useItem | 13303 | 5 | — | 0170-catalogs.js |
| unitText | 13346 | 5 | — | 0170-catalogs.js |
| loadSugData | 13351 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13358 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13386 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13402 | 15 | — | 0170-catalogs.js |
| unitsIn | 13419 | 14 | — | 0170-catalogs.js |
| unitNote | 13433 | 1 | — | 0170-catalogs.js |
| conversionChips | 13461 | 13 | — | 0170-catalogs.js |
| nameChips | 13476 | 40 | — | 0170-catalogs.js |
| unitCategory | 13517 | 4 | — | 0170-catalogs.js |
| showSuggest | 13521 | 11 | — | 0170-catalogs.js |
| applySuggest | 13533 | 22 | — | 0170-catalogs.js |
| ARG_WORDS | 13560 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 13602 | 62 | — | 0170-catalogs.js |
| argContext | 13670 | 18 | — | 0170-catalogs.js |
| updateArgHint | 13688 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 13725 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 13757 | 1 | — | 0180-plot.js |
| topParts | 13759 | 12 | — | 0180-plot.js |
| topEquals | 13772 | 9 | — | 0180-plot.js |
| polarText | 13782 | 1 | — | 0180-plot.js |
| lineItems | 13784 | 28 | — | 0180-plot.js |
| equal2dKey | 13816 | 1 | — | 0180-plot.js |
| equal2dFor | 13817 | 9 | — | 0180-plot.js |
| plotItems | 13826 | 7 | — | 0180-plot.js |
| itemDefines | 13836 | 1 | — | 0180-plot.js |
| boxKind | 13851 | 1 | — | 0180-plot.js |
| tRange | 13853 | 1 | — | 0180-plot.js |
| sampleCurve | 13855 | 28 | — | 0180-plot.js |
| marchCells | 13885 | 48 | — | 0180-plot.js |
| gridAxis | 13933 | 1 | — | 0180-plot.js |
| computeImplicit | 13935 | 50 | — | 0180-plot.js |
| implicitWindow | 13986 | 8 | — | 0180-plot.js |
| shownExpr | 13997 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14009 | 1 | — | 0190-sliders.js |
| fkLetters | 14012 | 4 | — | 0190-sliders.js |
| sliderLetters | 14016 | 10 | — | 0190-sliders.js |
| withSliders | 14027 | 4 | — | 0190-sliders.js |
| sliderOf | 14034 | 9 | — | 0190-sliders.js |
| sliderSet | 14043 | 5 | — | 0190-sliders.js |
| sliderValues | 14048 | 5 | — | 0190-sliders.js |
| sliderShown | 14053 | 1 | — | 0190-sliders.js |
| sliderBox | 14056 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14184 | 22 | — | 0190-sliders.js |
| sliderGif | 14208 | 39 | — | 0190-sliders.js |
| frameWithBand | 14248 | 12 | — | 0190-sliders.js |
| closedCurve | 14262 | 6 | — | 0190-sliders.js |
| selfCrossings | 14274 | 35 | — | 0190-sliders.js |
| crossesItself | 14309 | 40 | — | 0190-sliders.js |
| polarCover | 14358 | 42 | — | 0190-sliders.js |
| overlapShare | 14400 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14440 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14471 | 1 | — | 0190-sliders.js |
| curveValue | 14472 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 14493 | 23 | — | 0190-sliders.js |
| computeCurves | 14516 | 12 | — | 0190-sliders.js |
| curvesBox | 14529 | 8 | — | 0190-sliders.js |
| drawCurves | 14537 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 14557 | 10 | — | 0190-sliders.js |
| openPlot | 14567 | 213 | — | 0190-sliders.js |
| openPlotWith | 14788 | 30 | — | 0190-sliders.js |
| askEngine | 14823 | 4 | — | 0190-sliders.js |
| askNumber | 14832 | 4 | — | 0190-sliders.js |
| askText | 14838 | 1 | — | 0190-sliders.js |
| withoutC | 14842 | 8 | — | 0190-sliders.js |
| applyPending | 14851 | 45 | — | 0190-sliders.js |
| compute | 14896 | 98 | — | 0190-sliders.js |
| autoView | 14994 | 50 | — | 0190-sliders.js |
| ctlRoom | 15045 | 4 | — | 0190-sliders.js |
| withoutRoom | 15050 | 5 | — | 0190-sliders.js |
| gifRoom | 15056 | 5 | — | 0190-sliders.js |
| niceStep | 15061 | 6 | — | 0190-sliders.js |
| fmt | 15068 | 7 | — | 0190-sliders.js |
| gridValues | 15077 | 8 | — | 0190-sliders.js |
| viewOk | 15086 | 4 | — | 0190-sliders.js |
| draw | 15090 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15201 | 27 | — | 0190-sliders.js |
| shortValue | 15230 | 10 | — | 0190-sliders.js |
| zoom | 15240 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15271 | 134 | — | 0190-sliders.js |
| showPoint | 15405 | 22 | — | 0190-sliders.js |
| setItems | 15428 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15460 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 15508 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 15509 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 15514 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 15530 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 15534 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 15535 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 15550 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 15579 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 15589 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 15614 | 51 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 15675 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 15680 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 15681 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 15683 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 15687 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 15698 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 15709 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 15719 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 15745 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 15763 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 15787 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 15799 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 15808 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 15811 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 15813 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 15821 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 15841 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 15864 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 15872 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 15874 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 15888 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 15914 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 15916 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 15922 | 15 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 15937 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 15945 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 15947 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 15967 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 15990 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 15996 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16003 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16025 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16056 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16062 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16072 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16104 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16124 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16126 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16136 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16154 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16162 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16169 | 14 | — | 0220-only-where-the-functions.js |
| intersectParts | 16186 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16198 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16211 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16213 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16218 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16224 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16225 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16227 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16228 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16235 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16245 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16253 | 50 | — | 0220-only-where-the-functions.js |
| arcByValues | 16305 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16310 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16318 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16333 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16365 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 16434 | 65 | — | 0230-area.js |
| syncAreaBox | 16500 | 8 | — | 0230-area.js |
| setAreaOpen | 16510 | 11 | — | 0230-area.js |
| revToggled | 16523 | 11 | — | 0230-area.js |
| revFailed | 16542 | 6 | — | 0230-area.js |
| revLit | 16548 | 1 | — | 0230-area.js |
| revTo3d | 16549 | 25 | — | 0230-area.js |
| revHint | 16576 | 13 | — | 0230-area.js |
| revReady | 16591 | 7 | — | 0230-area.js |
| buildShapes | 16602 | 27 | — | 0230-area.js |
| buildShapes2d | 16629 | 1 | — | 0230-area.js |
| drawShape2d | 16632 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 16644 | 23 | — | 0230-area.js |
| areaG | 16667 | 1 | — | 0230-area.js |
| areaTyped | 16671 | 1 | — | 0230-area.js |
| areaPairChanged | 16672 | 69 | — | 0230-area.js |
| areaEdgeMoved | 16744 | 16 | — | 0230-area.js |
| findCrossings | 16764 | 44 | — | 0230-area.js |
| crossingsOver | 16811 | 12 | — | 0230-area.js |
| niceNumber | 16825 | 14 | — | 0230-area.js |
| short | 16839 | 1 | — | 0230-area.js |
| splitRoots | 16841 | 8 | — | 0230-area.js |
| computeArea | 16852 | 12 | — | 0230-area.js |
| areaNotDrawn | 16865 | 10 | — | 0230-area.js |
| areaKey | 16876 | 4 | — | 0230-area.js |
| showAreaMode | 16880 | 7 | — | 0230-area.js |
| setAreaMode | 16887 | 11 | — | 0230-area.js |
| revealArea | 16899 | 9 | — | 0230-area.js |
| computeAreaOnly | 16909 | 95 | — | 0230-area.js |
| seriesY | 17006 | 11 | — | 0230-area.js |
| drawArea | 17017 | 88 | — | 0230-area.js |
| fmtK | 17106 | 5 | — | 0230-area.js |
| revState | 17112 | 4 | — | 0230-area.js |
| revUndoable | 17116 | 12 | — | 0230-area.js |
| revRestore | 17128 | 7 | — | 0230-area.js |
| revOpen | 17136 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17155 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17156 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17158 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17163 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17175 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17178 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17191 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17206 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17255 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17262 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17269 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17280 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17303 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17324 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17338 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17348 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17352 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 17407 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 17409 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 17555 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 17582 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 17673 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 17819 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 17851 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 17864 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 17880 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 17881 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 17883 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 17895 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 17908 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 17915 | 4 | — | 0240-solids-of-revolution.js |
| radText | 17919 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 17930 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18136 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18153 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18319 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18337 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18340 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18364 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18384 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18391 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 18416 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 18429 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 18495 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 18608 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 18643 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 18656 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 18686 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 18708 | 1 | — | 0260-volume.js |
| shapeTo3d | 18710 | 7 | — | 0260-volume.js |
| buildVolume3d | 18717 | 146 | — | 0260-volume.js |
| volumeAuto | 18865 | 10 | — | 0260-volume.js |
| volumeAndSurface | 18877 | 7 | — | 0260-volume.js |
| drawSphere | 18886 | 26 | — | 0260-volume.js |
| clearVolume | 18913 | 8 | — | 0260-volume.js |
| setVolumeShade | 18923 | 15 | — | 0260-volume.js |
| solidNow | 18946 | 7 | — | 0260-volume.js |
| showSolidValues | 18953 | 17 | — | 0260-volume.js |
| solidRefresh | 18971 | 4 | — | 0260-volume.js |
| closeVolumeBox | 18976 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 18983 | 30 | — | 0260-volume.js |
| volumeSetup | 19014 | 10 | — | 0260-volume.js |
| realRegion | 19034 | 10 | — | 0260-volume.js |
| findRealRegion | 19044 | 58 | — | 0260-volume.js |
| signChanges | 19103 | 9 | — | 0260-volume.js |
| polar | 19112 | 1 | — | 0260-volume.js |
| regionExpr | 19115 | 6 | — | 0260-volume.js |
| regionNumeric | 19123 | 10 | — | 0260-volume.js |
| regionDigits | 19134 | 1 | — | 0260-volume.js |
| regionExact | 19140 | 1 | — | 0260-volume.js |
| regionIntegral | 19143 | 8 | — | 0260-volume.js |
| aboutValue | 19152 | 1 | — | 0260-volume.js |
| computeVolume | 19155 | 32 | — | 0260-volume.js |
| encOffer | 19190 | 9 | — | 0260-volume.js |
| computeSurface | 19201 | 71 | — | 0260-volume.js |
| encD | 19295 | 1 | — | 0260-volume.js |
| encGrid | 19297 | 5 | — | 0260-volume.js |
| encParts | 19303 | 22 | — | 0260-volume.js |
| encEdge | 19327 | 14 | — | 0260-volume.js |
| nearSimples | 19342 | 12 | — | 0260-volume.js |
| nearSimple | 19354 | 1 | — | 0260-volume.js |
| shiftSq | 19356 | 1 | — | 0260-volume.js |
| encValues | 19358 | 1 | — | 0260-volume.js |
| encRound | 19360 | 39 | — | 0260-volume.js |
| encRect | 19401 | 33 | — | 0260-volume.js |
| encSum | 19436 | 28 | — | 0260-volume.js |
| encNumeric | 19466 | 6 | — | 0260-volume.js |
| encText | 19473 | 12 | — | 0260-volume.js |
| encExpr | 19487 | 13 | — | 0260-volume.js |
| encIntegral | 19502 | 20 | — | 0260-volume.js |
| encRegion | 19525 | 34 | — | 0260-volume.js |
| computeEnclosed | 19560 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 19650 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 19651 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 19664 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 19676 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 19697 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 19699 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 19799 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 19872 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 19889 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 19889 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 19891 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 19899 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 19914 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 19922 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 19928 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 19963 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 19973 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 19985 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20069 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20075 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20084 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20163 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20165 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20174 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20199 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20230 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20296 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20316 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20329 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20340 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20341 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20347 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20405 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 20406 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 20406 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 20407 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 20408 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 20409 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 20410 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 20447 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 20461 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 20462 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 20468 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 20492 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 20501 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 20536 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 20543 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 20546 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 20553 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 20571 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 20578 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 20606 | 6 | — | 0290-3d-plot-1.js |
| viridis | 20613 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 20618 | 1 | — | 0290-3d-plot-1.js |
| build3d | 20619 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 20809 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 20822 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 20872 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 20880 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 20896 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 20930 | 16 | — | 0290-3d-plot-1.js |
| realHost | 20948 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 20949 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 20956 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 20962 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 20974 | 5 | — | 0290-3d-plot-1.js |
| openReal | 20979 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 20994 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21013 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21034 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21084 | 10 | — | 0290-3d-plot-1.js |
| labText | 21095 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21098 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21099 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21110 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21125 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21130 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21149 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21164 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21193 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21195 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21197 | 1 | — | 0290-3d-plot-1.js |
| digits | 21199 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21209 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21213 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21220 | 29 | — | 0290-3d-plot-1.js |
| digText | 21250 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21259 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21261 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21263 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21267 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21279 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21359 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21368 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21384 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21391 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 21564 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 21591 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 21620 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 21641 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 21653 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 21666 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 21679 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 21737 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 21740 | 12 | — | 0290-3d-plot-1.js |
| specRims | 21769 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 21847 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 21878 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 21919 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 21964 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 21971 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 21977 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 21986 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 21991 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 21997 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 21998 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 21999 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22003 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22004 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22005 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22013 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22065 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22089 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22146 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22176 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22209 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22233 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22240 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22299 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22306 | 177 | — | 0300-3d-plot-2.js |
| matLook | 22517 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 22536 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 22579 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 22582 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 22583 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 22585 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 22589 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 22595 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 22710 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 22759 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 22779 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 22914 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 22927 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 22984 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23105 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23270 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23313 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 23514 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 23535 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 23537 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 23548 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 23567 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 23598 | 1 | — | 0310-3d-plot-3.js |
| pp | 23600 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 23603 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 23610 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 23620 | 5 | — | 0310-3d-plot-3.js |
| earClip | 23627 | 32 | — | 0310-3d-plot-3.js |
| revolve | 23665 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 23705 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 23713 | 5 | — | 0310-3d-plot-3.js |
| extrude | 23720 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 23750 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 23752 | 5 | — | 0310-3d-plot-3.js |
| headPts | 23759 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 23776 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 23790 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 23865 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 23980 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24050 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24079 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24132 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24157 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24216 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24228 | 251 | — | 0310-3d-plot-3.js |
| modelData | 24480 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 24484 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25271 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25284 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25305 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25336 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 25556 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 25557 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 25559 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 25568 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 25569 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 25571 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 25574 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 25575 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 25581 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 25592 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 25593 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 25606 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 25639 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 25653 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 25673 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 25696 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 25720 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 25740 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 25757 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 25762 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 25768 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 25782 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 25783 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 25800 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 25826 | 8 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 25837 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 25861 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 25874 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 25901 | 533 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 26444 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 26450 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 26452 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 26471 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 26529 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 26533 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 26539 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 26547 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 26560 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 26765 | 55 | savingWhat, sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 26827 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 26830 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 26833 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 26834 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 26835 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 26861 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 26868 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 26880 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 26889 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 26909 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 26932 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 26938 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 26942 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 26961 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 26999 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27043 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27077 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27079 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27080 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27086 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27088 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27100 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27113 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27125 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27136 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27155 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27168 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27190 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27197 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27209 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27214 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27259 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27287 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27302 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27350 | 222 | — | 0370-volume-from-measured-values.js |
| showSphere | 27573 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 27598 | 14 | — | 0380-user-definitions.js |
| noteNames | 27613 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 27632 | 8 | — | 0380-user-definitions.js |
| noArgument | 27641 | 1 | — | 0380-user-definitions.js |
| savedForm | 27643 | 5 | — | 0380-user-definitions.js |
| defineAgain | 27648 | 30 | — | 0380-user-definitions.js |
| renameDef | 27682 | 9 | — | 0380-user-definitions.js |
| keepSaved | 27693 | 5 | — | 0380-user-definitions.js |
| defsNow | 27699 | 4 | — | 0380-user-definitions.js |
| definitionBack | 27705 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 27721 | 1 | — | 0380-user-definitions.js |
| openDefs | 27722 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 27877 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 27885 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 27904 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 27932 | 1 | — | 0400-history-search-selection.js |
| foundLines | 27942 | 1 | — | 0400-history-search-selection.js |
| selectFound | 27943 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 27952 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 27963 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 27973 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 28017 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28038 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28050 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28063 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28076 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28077 | 28 | — | 0400-history-search-selection.js |
| selKey | 28110 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28111 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28135 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28160 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28168 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28197 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 28205 | 12 | — | 0400-history-search-selection.js |
| selMore | 28217 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 28290 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28295 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 28307 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 28308 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 28324 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 28333 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 28363 | 12 | — | 0410-memory-keys.js |
| memDecimal | 28377 | 7 | — | 0410-memory-keys.js |
| showMemory | 28384 | 10 | — | 0410-memory-keys.js |
| memOp | 28400 | 18 | memory | 0410-memory-keys.js |
| unitNow | 28419 | 1 | — | 0410-memory-keys.js |
| memRecall | 28428 | 3 | — | 0410-memory-keys.js |
| memAdd | 28433 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_231 | 28503 | 6 | — | 0420-what-is-new.js |
| NEWS_23 | 28509 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 28526 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 28531 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 28548 | 9 | — | 0420-what-is-new.js |
| newsOlder | 28558 | 5 | — | 0420-what-is-new.js |
| CARDS | 28565 | 7 | — | 0420-what-is-new.js |
| tryTextbook | 28573 | 5 | — | 0420-what-is-new.js |
| closeNews | 28580 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 28581 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 28625 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 28648 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 28649 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 28652 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 28663 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 28665 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 28694 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 28704 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 28709 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 28718 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 28768 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 28770 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 28786 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 28796 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 28806 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 28814 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 28816 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 28837 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 28859 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 28877 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 28886 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 28903 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 28906 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 28912 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 28921 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 28931 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 28942 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 28967 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 28971 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 28978 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 28999 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29000 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29014 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29020 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29026 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29041 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29145 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29152 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 29180 | 4 | — | 0440-everyday-calculations.js |
| readBox | 29186 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 29195 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 29202 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 29209 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 29211 | 1 | — | 0440-everyday-calculations.js |
| decOf | 29217 | 3 | — | 0440-everyday-calculations.js |
| decShown | 29222 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 29227 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 29228 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 29229 | 7 | — | 0440-everyday-calculations.js |
| numBox | 29238 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 29243 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 29254 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 29261 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 29285 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 29288 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 29305 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 29336 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 29343 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 29346 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 29349 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 29353 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 29364 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 29383 | 220 | — | 0440-everyday-calculations.js |
| showTable | 29605 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 29623 | 1 | — | 0440-everyday-calculations.js |
| csvText | 29625 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 29633 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 29637 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 29644 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 29653 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 29660 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 29667 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 29695 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 29696 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 29700 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 29712 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 29726 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 29788 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 29821 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 29908 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 29921 | 32 | — | 0440-everyday-calculations.js |
| fxOf | 29958 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 29960 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 29962 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 29965 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 29972 | 1 | — | 0440-everyday-calculations.js |
| grown | 29975 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 29977 | 76 | — | 0440-everyday-calculations.js |
| yearLabel | 30056 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30058 | 33 | — | 0440-everyday-calculations.js |
| investLine | 30097 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 30104 | 1 | — | 0445-everyday-calculations-2.js |
| money | 30106 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 30107 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 30109 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 30109 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 30111 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 30113 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 30116 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 30120 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 30120 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 30122 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 30123 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 30124 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 30126 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 30128 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 30141 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 30145 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 30146 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 30150 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 30209 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 30219 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 30229 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 30327 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 30401 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 30450 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 30527 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 30571 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 30581 | 56 | — | 0445-everyday-calculations-2.js |
| eraOf | 30641 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 30648 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 30650 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 30670 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 30671 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 30672 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 30674 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 30677 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 30678 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 30724 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 30739 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 30743 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 30749 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 30755 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 30802 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 30818 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 30820 | 5 | — | 0460-statistics-1.js |
| statNum | 30826 | 12 | — | 0460-statistics-1.js |
| statNumAll | 30841 | 5 | — | 0460-statistics-1.js |
| statVal | 30850 | 4 | — | 0460-statistics-1.js |
| statPlain | 30862 | 3 | — | 0460-statistics-1.js |
| statTextTo | 30873 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 30885 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 30897 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 30910 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 30917 | 4 | — | 0460-statistics-1.js |
| statMedian | 30927 | 1 | — | 0460-statistics-1.js |
| statSum | 30931 | 5 | — | 0460-statistics-1.js |
| statOne | 30937 | 17 | — | 0460-statistics-1.js |
| allSame | 30957 | 1 | — | 0460-statistics-1.js |
| statLine | 30960 | 17 | — | 0460-statistics-1.js |
| statR2 | 30979 | 10 | — | 0460-statistics-1.js |
| statModels | 30990 | 107 | — | 0460-statistics-1.js |
| NOTE_EX | 31110 | 5 | — | 0460-statistics-1.js |
| noteAmount | 31124 | 1 | — | 0460-statistics-1.js |
| notePut | 31125 | 1 | — | 0460-statistics-1.js |
| noteSum | 31126 | 1 | — | 0460-statistics-1.js |
| noteExpand | 31127 | 21 | — | 0460-statistics-1.js |
| slipKey | 31176 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 31178 | 155 | — | 0460-statistics-1.js |
| importDecode | 31348 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 31366 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 31387 | 7 | — | 0460-statistics-1.js |
| importParse | 31395 | 33 | — | 0460-statistics-1.js |
| importFailText | 31428 | 9 | — | 0460-statistics-1.js |
| messageSheet | 31439 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 31454 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 31530 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 31554 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 31560 | 2 | — | 0460-statistics-1.js |
| noteWord | 31564 | 1 | — | 0460-statistics-1.js |
| noteUses | 31566 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 31580 | 689 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 32274 | 9 | — | 0470-statistics-2.js |
| DISTS | 32284 | 7 | — | 0470-statistics-2.js |
| distCheck | 32293 | 7 | — | 0470-statistics-2.js |
| distPdf | 32301 | 14 | — | 0470-statistics-2.js |
| distMoments | 32336 | 7 | — | 0470-statistics-2.js |
| distRange | 32343 | 8 | — | 0470-statistics-2.js |
| distExpr | 32357 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 32374 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 32417 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 32445 | 15 | — | 0470-statistics-2.js |
| niceTicks | 32461 | 8 | — | 0470-statistics-2.js |
| tickNum | 32469 | 1 | — | 0470-statistics-2.js |
| binStep | 32473 | 10 | — | 0470-statistics-2.js |
| statPoly | 32484 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 32505 | 1 | — | 0470-statistics-2.js |
| fitLocked | 32507 | 1 | — | 0470-statistics-2.js |
| statsNow | 32513 | 1 | — | 0470-statistics-2.js |
| statsWith | 32520 | 7 | — | 0470-statistics-2.js |
| statOneDec | 32532 | 20 | — | 0470-statistics-2.js |
| statSqrt | 32555 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 32569 | 746 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 33319 | 4 | — | 0470-statistics-2.js |
| fuelTo | 33323 | 1 | — | 0470-statistics-2.js |
| fuelFrom | 33324 | 1 | — | 0470-statistics-2.js |
| unitKind | 33335 | 1 | — | 0470-statistics-2.js |
| convUnits | 33338 | 1 | — | 0470-statistics-2.js |
| unitShort | 33340 | 1 | — | 0470-statistics-2.js |
| unitName | 33342 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 33344 | 1 | — | 0470-statistics-2.js |
| unitKindName | 33345 | 1 | — | 0470-statistics-2.js |
| unitGroup | 33347 | 1 | — | 0470-statistics-2.js |
| unitBeside | 33349 | 4 | — | 0470-statistics-2.js |
| plainText | 33359 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 33361 | 6 | — | 0470-statistics-2.js |
| currencySign | 33368 | 4 | — | 0470-statistics-2.js |
| unitFlag | 33373 | 1 | — | 0470-statistics-2.js |
| usualUnits | 33375 | 2 | — | 0470-statistics-2.js |
| lastUnits | 33378 | 1 | — | 0470-statistics-2.js |
| unitParts | 33380 | 12 | — | 0470-statistics-2.js |
| unitFind | 33393 | 13 | — | 0470-statistics-2.js |
| pickUnit | 33407 | 33 | — | 0470-statistics-2.js |
| openConverter | 33442 | 5 | — | 0470-statistics-2.js |
| convertPane | 33454 | 6 | — | 0470-statistics-2.js |
| buildConverter | 33461 | 248 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 33915 | 1 | — | 0480-tools-1.js |
| toolMatches | 33916 | 6 | — | 0480-tools-1.js |
| toolTexts | 33927 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 33940 | 1 | — | 0480-tools-1.js |
| loadIT0 | 33949 | 4 | — | 0480-tools-1.js |
| toolMoment | 33958 | 1 | — | 0480-tools-1.js |
| toolCopy | 33959 | 1 | — | 0480-tools-1.js |
| toolKeep | 33960 | 1 | — | 0480-tools-1.js |
| toolMemo | 33962 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 33963 | 1 | — | 0480-tools-1.js |
| itApi | 33964 | 8 | — | 0480-tools-1.js |
| loadCAD | 33973 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 33979 | 4 | — | 0480-tools-1.js |
| cadApi | 33983 | 12 | — | 0480-tools-1.js |
| openCAD | 33995 | 4 | — | 0480-tools-1.js |
| pickCad | 34001 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 34026 | 8 | — | 0480-tools-1.js |
| cadArrived | 34034 | 26 | — | 0480-tools-1.js |
| loadAR | 34061 | 1 | — | 0480-tools-1.js |
| loadAR0 | 34064 | 4 | — | 0480-tools-1.js |
| arApi | 34070 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 34077 | 3 | — | 0480-tools-1.js |
| loadTech | 34083 | 4 | — | 0480-tools-1.js |
| jsonOf | 34087 | 1 | — | 0480-tools-1.js |
| techApi | 34088 | 23 | — | 0480-tools-1.js |
| openTech | 34111 | 3 | — | 0480-tools-1.js |
| openToolLine | 34115 | 1 | — | 0480-tools-1.js |
| itKindOf | 34120 | 17 | — | 0480-tools-1.js |
| itWork | 34137 | 4 | — | 0480-tools-1.js |
| itPreview | 34142 | 8 | — | 0480-tools-1.js |
| itCommit | 34151 | 13 | — | 0480-tools-1.js |
| updateItBand | 34167 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 34183 | 3 | — | 0480-tools-1.js |
| useTool | 34186 | 11 | — | 0480-tools-1.js |
| toolRow | 34197 | 5 | — | 0480-tools-1.js |
| openTools | 34202 | 57 | — | 0480-tools-1.js |
| PH_CATS | 34268 | 2 | — | 0480-tools-1.js |
| PV | 34271 | 23 | — | 0480-tools-1.js |
| PHYS | 34296 | 146 | — | 0480-tools-1.js |
| sigDigits | 34443 | 8 | — | 0480-tools-1.js |
| sigRound | 34455 | 16 | — | 0480-tools-1.js |
| unitShow | 34472 | 1 | — | 0480-tools-1.js |
| supNum | 34473 | 1 | — | 0480-tools-1.js |
| unitDim | 34476 | 8 | — | 0480-tools-1.js |
| closedExpr | 34487 | 1 | — | 0480-tools-1.js |
| physValue | 34488 | 16 | — | 0480-tools-1.js |
| physParse | 34505 | 6 | — | 0480-tools-1.js |
| physAsk | 34524 | 1 | — | 0480-tools-1.js |
| physGate | 34526 | 21 | — | 0480-tools-1.js |
| physSolve | 34547 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 34599 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 34796 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 34797 | 1 | — | 0480-tools-1.js |
| prRng | 34800 | 5 | — | 0480-tools-1.js |
| prGcd | 34805 | 1 | — | 0480-tools-1.js |
| prQ | 34806 | 1 | — | 0480-tools-1.js |
| prQtext | 34807 | 1 | — | 0480-tools-1.js |
| prPoly | 34810 | 9 | — | 0480-tools-1.js |
| prMake | 34820 | 75 | — | 0480-tools-1.js |
| prSteps | 34896 | 1 | — | 0480-tools-1.js |
| prAsk | 34897 | 6 | — | 0480-tools-1.js |
| prAnswer | 34904 | 8 | — | 0480-tools-1.js |
| prParts | 34913 | 7 | — | 0480-tools-1.js |
| prJudge | 34921 | 23 | — | 0480-tools-1.js |
| prHint | 34945 | 11 | — | 0480-tools-1.js |
| prRedo | 34956 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 34957 | 1 | — | 0480-tools-1.js |
| prRedoDel | 34958 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 34962 | 2 | — | 0480-tools-1.js |
| prIsIT | 34964 | 1 | — | 0480-tools-1.js |
| prSub | 34965 | 1 | — | 0480-tools-1.js |
| prGroup4 | 34966 | 1 | — | 0480-tools-1.js |
| prMakeIT | 34967 | 76 | — | 0480-tools-1.js |
| prAskIT | 35043 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 35069 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 35081 | 18 | — | 0480-tools-1.js |
| prHintIT | 35100 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 35128 | 32 | — | 0480-tools-1.js |
| itGoName | 35276 | 6 | — | 0490-tools-2.js |
| itGo | 35282 | 4 | — | 0490-tools-2.js |
| itIndexInto | 35287 | 23 | — | 0490-tools-2.js |
| openITIndex | 35310 | 12 | — | 0490-tools-2.js |
| prPrintPage | 35324 | 13 | — | 0490-tools-2.js |
| prPrint | 35337 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 35347 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 35457 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 35541 | 1 | — | 0490-tools-2.js |
| cardOf | 35550 | 1 | — | 0490-tools-2.js |
| levelName | 35551 | 1 | — | 0490-tools-2.js |
| openLearn | 35552 | 30 | — | 0490-tools-2.js |
| cardGraph | 35583 | 37 | — | 0490-tools-2.js |
| cardExample | 35624 | 18 | — | 0490-tools-2.js |
| cardSection | 35642 | 1 | — | 0490-tools-2.js |
| symLearned | 35659 | 1 | — | 0490-tools-2.js |
| symDictInto | 35660 | 25 | — | 0490-tools-2.js |
| symExample | 35689 | 7 | — | 0490-tools-2.js |
| symSlider | 35697 | 28 | — | 0490-tools-2.js |
| openSymCard | 35726 | 25 | — | 0490-tools-2.js |
| openSymPractice | 35753 | 33 | — | 0490-tools-2.js |
| openCard | 35787 | 34 | — | 0490-tools-2.js |
| autoArgs | 35822 | 1 | — | 0490-tools-2.js |
| openAutoCard | 35823 | 27 | — | 0490-tools-2.js |
| keyWhere | 35854 | 8 | — | 0490-tools-2.js |
| howShown | 35862 | 1 | — | 0490-tools-2.js |
| howGo | 35863 | 1 | — | 0490-tools-2.js |
| howRow | 35864 | 9 | — | 0490-tools-2.js |
| cardForLine | 35874 | 24 | — | 0490-tools-2.js |
| cardKeys | 35899 | 1 | — | 0490-tools-2.js |
| cardHow | 35904 | 7 | — | 0490-tools-2.js |
| lsE | 35912 | 1 | — | 0490-tools-2.js |
| lsS | 35913 | 1 | — | 0490-tools-2.js |
| ownText | 35915 | 1 | — | 0490-tools-2.js |
| lessonFill | 35926 | 10 | — | 0490-tools-2.js |
| prHow | 35938 | 1 | — | 0490-tools-2.js |
| unitSheet | 35941 | 10 | — | 0490-tools-2.js |
| newestLine | 35954 | 1 | — | 0490-tools-2.js |
| openToolId | 35955 | 1 | — | 0490-tools-2.js |
| open3dTry | 35956 | 7 | — | 0490-tools-2.js |
| needLine | 35963 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 35964 | 36 | — | 0490-tools-2.js |
| openAppCard | 36000 | 9 | — | 0490-tools-2.js |
| ownFormulas | 36019 | 4 | — | 0490-tools-2.js |
| openAreaTool | 36024 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 36032 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 36044 | 8 | — | 0500-lists.js |
| openLists | 36052 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 36076 | 2 | — | 0510-result-actions.js |
| copyActs | 36078 | 1 | — | 0510-result-actions.js |
| valueSheet | 36079 | 6 | — | 0510-result-actions.js |
| resultSheet | 36093 | 11 | — | 0510-result-actions.js |
| shownToEngine | 36106 | 7 | — | 0510-result-actions.js |
| keepResult | 36121 | 56 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 36299 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 36507 | 36 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 36550 | 1 | — | 0520-settings.js |
| updateChips | 36551 | 12 | — | 0520-settings.js |
| fitBar | 36571 | 6 | — | 0520-settings.js |
| fitEntry | 36596 | 27 | — | 0520-settings.js |
| fieldInSight | 36625 | 6 | — | 0520-settings.js |
| setPrecisionNow | 36635 | 10 | — | 0520-settings.js |
| precisionOther | 36646 | 6 | — | 0520-settings.js |
| cycle | 36652 | 7 | — | 0520-settings.js |
| quickNow | 36663 | 1 | — | 0520-settings.js |
| quickSheet | 36664 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 36686 | 6 | — | 0520-settings.js |
| saveSettings | 36697 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 36715 | 5 | — | 0530-about.js |
| shareApp | 36721 | 6 | — | 0530-about.js |
| sendFeedback | 36729 | 9 | — | 0530-about.js |
| openAbout | 36738 | 51 | — | 0530-about.js |
| loadLicenses | 36790 | 10 | — | 0530-about.js |
| openLicenses | 36800 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 36829 | 1 | — | 0540-pro.js |
| proPrompt | 36835 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 36872 | 5 | — | 0540-pro.js |
| openTerms | 36880 | 1 | — | 0540-pro.js |
| cautionLine | 36886 | 4 | — | 0540-pro.js |
| joinSentences | 36891 | 4 | — | 0540-pro.js |
| PRO_FIXED | 36896 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 36908 | 1 | — | 0540-pro.js |
| PRO_LINE | 36910 | 24 | — | 0540-pro.js |
| PRO_INFO | 36935 | 32 | — | 0540-pro.js |
| proFeatures | 36971 | 7 | — | 0540-pro.js |
| proIco | 37001 | 6 | — | 0540-pro.js |
| freeFeatures | 37008 | 6 | — | 0540-pro.js |
| openPro | 37014 | 7 | — | 0540-pro.js |
| proStrip | 37025 | 18 | — | 0540-pro.js |
| fillPro | 37043 | 78 | — | 0540-pro.js |
| buyPro | 37121 | 4 | — | 0540-pro.js |
| restorePro | 37125 | 5 | — | 0540-pro.js |
| proChanged | 37131 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 37147 | 30 | — | 0550-export.js |
| plainNumber | 37182 | 4 | — | 0550-export.js |
| clearHistImport | 37194 | 4 | histImport | 0550-export.js |
| importHistory | 37198 | 6 | histImport | 0550-export.js |
| csvContext | 37219 | 6 | — | 0550-export.js |
| readContext | 37225 | 13 | — | 0550-export.js |
| mapSnapshot | 37238 | 1 | — | 0550-export.js |
| fitFormOk | 37243 | 1 | — | 0550-export.js |
| histArith | 37244 | 1 | — | 0550-export.js |
| histValueOk | 37245 | 1 | — | 0550-export.js |
| saysExact | 37248 | 1 | — | 0550-export.js |
| keptValueOk | 37249 | 1 | — | 0550-export.js |
| histDec | 37257 | 1 | — | 0550-export.js |
| histKindCell | 37265 | 1 | — | 0550-export.js |
| histValueCell | 37273 | 1 | — | 0550-export.js |
| histSolFits | 37276 | 9 | — | 0550-export.js |
| histValueFits | 37288 | 21 | — | 0550-export.js |
| histToolFromFile | 37313 | 15 | — | 0550-export.js |
| exprForm | 37332 | 1 | — | 0550-export.js |
| histKeyExpr | 37333 | 1 | — | 0550-export.js |
| histFromComma | 37335 | 7 | — | 0550-export.js |
| histFromFile | 37346 | 6 | — | 0550-export.js |
| histExprFromFile | 37355 | 4 | — | 0550-export.js |
| histMinute | 37361 | 1 | — | 0550-export.js |
| histFileSame | 37374 | 23 | — | 0550-export.js |
| histAnswerKey | 37400 | 6 | — | 0550-export.js |
| histSameLine | 37409 | 2 | — | 0550-export.js |
| renumberRead | 37415 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 37430 | 6 | — | 0550-export.js |
| parseHistoryFile | 37437 | 94 | — | 0550-export.js |
| histCsvKey | 37556 | 1 | — | 0550-export.js |
| readHistoryFile | 37565 | 85 | histPinned | 0550-export.js |
| historyFileText | 37654 | 1 | — | 0550-export.js |
| exportHistory | 37657 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 37688 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 37693 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 37701 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 37711 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 37717 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 37726 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 37744 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 37774 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 37797 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 37804 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 37841 | 7 | — | 0570-back-pause.js |
| resetKeys | 37852 | 5 | — | 0570-back-pause.js |
| resetSheet | 37857 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 37882 | 12 | — | 0570-back-pause.js |
| undoReady | 37896 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 37900 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 37902 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 37905 | 7 | — | 0570-back-pause.js |
| resetAll | 37912 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 37942 | 5 | — | 0570-back-pause.js |
| putBackDefs | 37951 | 23 | — | 0570-back-pause.js |
| defsOf | 37974 | 1 | — | 0570-back-pause.js |
| namesGone | 37976 | 10 | — | 0570-back-pause.js |
| putBackLater | 37989 | 7 | — | 0570-back-pause.js |
| lostSheet | 37998 | 10 | — | 0570-back-pause.js |
| resetUndo | 38008 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 38069 | 7 | — | 0570-back-pause.js |
| backupPartOf | 38078 | 4 | — | 0570-back-pause.js |
| plainObj | 38082 | 1 | — | 0570-back-pause.js |
| keptInner | 38084 | 1 | — | 0570-back-pause.js |
| nameOk | 38086 | 1 | — | 0570-back-pause.js |
| textOk | 38087 | 1 | — | 0570-back-pause.js |
| defVarOk | 38088 | 1 | — | 0570-back-pause.js |
| defFuncOk | 38089 | 1 | — | 0570-back-pause.js |
| symIdsOk | 38092 | 2 | — | 0570-back-pause.js |
| backupValue | 38095 | 57 | — | 0570-back-pause.js |
| backupCheck | 38155 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 38204 | 4 | — | 0570-back-pause.js |
| utf8Size | 38229 | 10 | — | 0570-back-pause.js |
| megabytes | 38239 | 1 | — | 0570-back-pause.js |
| groupedInt | 38240 | 1 | — | 0570-back-pause.js |
| backupOver | 38242 | 35 | — | 0570-back-pause.js |
| backupData | 38278 | 24 | — | 0570-back-pause.js |
| backupExport | 38302 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 38339 | 12 | — | 0570-back-pause.js |
| backupImportPick | 38353 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 38371 | 13 | — | 0570-back-pause.js |
| backupArrived | 38385 | 7 | — | 0570-back-pause.js |
| backupSheet | 38393 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 38423 | 1 | — | 0570-back-pause.js |
| defineEach | 38425 | 13 | — | 0570-back-pause.js |
| backupApply | 38438 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 38489 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 38490 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 38523 | 3 | — | 0580-boot.js |
| activeSkin | 38526 | 1 | — | 0580-boot.js |
| skinFace | 38528 | 6 | — | 0580-boot.js |
| openSettingAt | 38535 | 8 | — | 0580-boot.js |
| openThemes | 38544 | 5 | — | 0580-boot.js |
| closeSkinTip | 38554 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 38555 | 21 | skinTip | 0580-boot.js |
| tellBars | 38579 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 38589 | 7 | — | 0580-boot.js |
| addKeyHint | 38597 | 4 | — | 0580-boot.js |
| syncKeyHints | 38601 | 6 | — | 0580-boot.js |
| fitKeyHints | 38609 | 13 | — | 0580-boot.js |
| applyTheme | 38623 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 38654 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 38679 | 19 | — | 0580-boot.js |
| chooseLanguage | 38701 | 5 | — | 0580-boot.js |
| langAutoLabel | 38707 | 5 | — | 0580-boot.js |
| langAutoNote | 38712 | 1 | — | 0580-boot.js |
| setLanguage | 38713 | 25 | — | 0580-boot.js |
| boot | 38762 | 29 | — | 0580-boot.js |
| startupMark | 38796 | 8 | — | 0580-boot.js |
| startEngine | 38804 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
