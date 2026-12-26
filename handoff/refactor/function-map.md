# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 38,891、ページの関数の一番上の関数 1,776、共有の変数（let）123。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 24510 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 32595 | 746 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 31606 | 689 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 25927 | 533 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5662 | 271 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 24254 | 251 | 3D plot | 0310-3d-plot-3.js |
| buildConverter | 33487 | 247 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openSections | 27376 | 222 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 29409 | 220 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 14593 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 36329 | 208 | settings | 0520-settings.js |
| curveSolidShape | 17956 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 26586 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23339 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9601 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 20645 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 34624 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22332 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21417 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18179 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 23131 | 161 | 3D plot | 0300-3d-plot-2.js |
| applyHistEdit | 12034 | 160 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| notePasteRead | 31204 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 27748 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 18743 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 34321 | 146 | tools | 0480-tools-1.js |
| revShells | 17435 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 17699 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 4990 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15297 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12203 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1844 | 7 | 10 | addToolLine, commitWork, keepResultLine, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2839 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 29646 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1666 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11343 | 40 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1851 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2344 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 27929 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8717 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2806 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 28042 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 31478 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1848 | 57 | 2 | keepLine, releaseKept |
| histSel | 1826 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1853 | 8 | 2 | liveCell, liveCellOff |
| page | 2135 | 7 | 2 | setPage, settingsChanged |
| sugData | 13345 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1828 | 5 | 2 | memAdd, memOp |
| backupTip | 38518 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1826 | 4 | 2 | closeNews, showNews |
| fromBand | 1854 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5591 | 4 | 2 | commit, commitWork |
| ansLater | 567 | 3 | 2 | ansAgain, ansBack |
| committing | 5591 | 3 | 2 | commit, commitWork |
| skinTip | 38583 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 347 | 2 | 2 | hideToast, toast |
| histQuery | 1826 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1853 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1924 | 2 | 2 | autoFold, foldKeys |
| refitT | 837 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 918 | 1 | 2 | openSettings, saveSettings |
| livePending | 1852 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5591 | 1 | 2 | commitWork, startEngine |
| nextOpts | 12692 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13345 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 37221 | 1 | 2 | clearHistImport, importHistory |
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
| digitsSeen | 28831 | 4 | 1 | digitsMark |
| histReveal | 1857 | 3 | 1 | revealHistLine |
| pinch | 1984 | 3 | 1 | bindPinch |
| engineName | 36735 | 3 | 1 | startEngine |
| ansFromPage | 577 | 2 | 1 | setAnsFromPage |
| liveRes | 1852 | 2 | 1 | showPreview |
| progEl | 2516 | 2 | 1 | progBand |
| rpnEl | 2716 | 2 | 1 | rpnPaint |
| previewTimer | 3552 | 2 | 1 | exprChanged |
| busyTimer | 5591 | 2 | 1 | commitWork |
| flashTimer | 5956 | 2 | 1 | flashRecorded |
| iRad | 15703 | 2 | 1 | computeCurveSolid |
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
| sameAsShown | 8516 | 23 | — | 0120-giac-3.js |
| knowSure | 8541 | 26 | — | 0120-giac-3.js |
| sureRefs | 8568 | 6 | — | 0120-giac-3.js |
| lineAgain | 8579 | 1 | — | 0120-giac-3.js |
| ungrouped | 8580 | 1 | — | 0120-giac-3.js |
| bigExact | 8581 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8622 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8634 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8640 | 4 | — | 0120-giac-3.js |
| insertResult | 8645 | 37 | tapRef | 0120-giac-3.js |
| addTapMark | 8684 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8693 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8695 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8701 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8702 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8710 | 1 | — | 0120-giac-3.js |
| renderHistory | 8718 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8757 | 4 | — | 0120-giac-3.js |
| drawOlder | 8761 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8776 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8780 | 12 | — | 0120-giac-3.js |
| historyItem | 8793 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8856 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8882 | 16 | — | 0120-giac-3.js |
| oneItems | 8905 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8906 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8907 | 11 | — | 0120-giac-3.js |
| oneLines | 8918 | 14 | — | 0120-giac-3.js |
| edgeFade | 8934 | 6 | — | 0120-giac-3.js |
| fadeSel | 8944 | 1 | — | 0120-giac-3.js |
| fadesIn | 8945 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8958 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8970 | 27 | — | 0120-giac-3.js |
| placeNumbers | 9001 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 9053 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9054 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9062 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9097 | 1 | — | 0120-giac-3.js |
| historyMenu | 9098 | 93 | — | 0120-giac-3.js |
| functionOfX | 9194 | 8 | — | 0120-giac-3.js |
| outerParens | 9203 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9222 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9281 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9291 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9301 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 9314 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9319 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 9331 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9333 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9346 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9349 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9369 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9375 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9376 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9383 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9413 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9414 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9418 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9436 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9554 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9601 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9792 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9854 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9889 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9910 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 11024 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11038 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11041 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11047 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11048 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11065 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11069 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11070 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11082 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11092 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11154 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11194 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11327 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11369 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11376 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11377 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11389 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11390 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11391 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11392 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11398 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11424 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11438 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11445 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11461 | 61 | — | 0150-a-line-of-the.js |
| liveCell | 11529 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11571 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11580 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11589 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11598 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11608 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11624 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11632 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11638 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11654 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11659 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11671 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11672 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11674 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11677 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11683 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11696 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11697 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11699 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11706 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11724 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11735 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11740 | 10 | — | 0150-a-line-of-the.js |
| ownAns | 11754 | 12 | — | 0150-a-line-of-the.js |
| memValue | 11770 | 6 | — | 0150-a-line-of-the.js |
| memPut | 11777 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 11785 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11786 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 11835 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11837 | 42 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11884 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11902 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11910 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11931 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11932 | 13 | — | 0150-a-line-of-the.js |
| redrawEntries | 11945 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 11961 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11995 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12009 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12016 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12017 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12029 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12034 | 160 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12195 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12205 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12223 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12232 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12253 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12259 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12280 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12286 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12296 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12311 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12343 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12348 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12387 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12417 | 4 | — | 0150-a-line-of-the.js |
| layers | 12421 | 17 | — | 0150-a-line-of-the.js |
| panel | 12440 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12485 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12560 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12568 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 12585 | 50 | — | 0150-a-line-of-the.js |
| openRates | 12636 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 12666 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 12693 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 12698 | 14 | — | 0160-examples.js |
| runStarter | 12712 | 6 | nextOpts | 0160-examples.js |
| inRadians | 12722 | 1 | — | 0160-examples.js |
| useExample | 12864 | 4 | — | 0160-examples.js |
| openExamples | 12868 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 12904 | 8 | — | 0170-catalogs.js |
| readCatalog | 12912 | 32 | — | 0170-catalogs.js |
| addPrefixed | 12966 | 8 | — | 0170-catalogs.js |
| addCurrencies | 12974 | 7 | — | 0170-catalogs.js |
| catName | 13022 | 1 | — | 0170-catalogs.js |
| openCatalog | 13184 | 68 | — | 0170-catalogs.js |
| localName | 13257 | 8 | — | 0170-catalogs.js |
| catalogRow | 13265 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13305 | 6 | — | 0170-catalogs.js |
| argSep | 13313 | 1 | — | 0170-catalogs.js |
| syntaxText | 13314 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13325 | 4 | — | 0170-catalogs.js |
| useItem | 13329 | 5 | — | 0170-catalogs.js |
| unitText | 13372 | 5 | — | 0170-catalogs.js |
| loadSugData | 13377 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13384 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13412 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13428 | 15 | — | 0170-catalogs.js |
| unitsIn | 13445 | 14 | — | 0170-catalogs.js |
| unitNote | 13459 | 1 | — | 0170-catalogs.js |
| conversionChips | 13487 | 13 | — | 0170-catalogs.js |
| nameChips | 13502 | 40 | — | 0170-catalogs.js |
| unitCategory | 13543 | 4 | — | 0170-catalogs.js |
| showSuggest | 13547 | 11 | — | 0170-catalogs.js |
| applySuggest | 13559 | 22 | — | 0170-catalogs.js |
| ARG_WORDS | 13586 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 13628 | 62 | — | 0170-catalogs.js |
| argContext | 13696 | 18 | — | 0170-catalogs.js |
| updateArgHint | 13714 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 13751 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 13783 | 1 | — | 0180-plot.js |
| topParts | 13785 | 12 | — | 0180-plot.js |
| topEquals | 13798 | 9 | — | 0180-plot.js |
| polarText | 13808 | 1 | — | 0180-plot.js |
| lineItems | 13810 | 28 | — | 0180-plot.js |
| equal2dKey | 13842 | 1 | — | 0180-plot.js |
| equal2dFor | 13843 | 9 | — | 0180-plot.js |
| plotItems | 13852 | 7 | — | 0180-plot.js |
| itemDefines | 13862 | 1 | — | 0180-plot.js |
| boxKind | 13877 | 1 | — | 0180-plot.js |
| tRange | 13879 | 1 | — | 0180-plot.js |
| sampleCurve | 13881 | 28 | — | 0180-plot.js |
| marchCells | 13911 | 48 | — | 0180-plot.js |
| gridAxis | 13959 | 1 | — | 0180-plot.js |
| computeImplicit | 13961 | 50 | — | 0180-plot.js |
| implicitWindow | 14012 | 8 | — | 0180-plot.js |
| shownExpr | 14023 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14035 | 1 | — | 0190-sliders.js |
| fkLetters | 14038 | 4 | — | 0190-sliders.js |
| sliderLetters | 14042 | 10 | — | 0190-sliders.js |
| withSliders | 14053 | 4 | — | 0190-sliders.js |
| sliderOf | 14060 | 9 | — | 0190-sliders.js |
| sliderSet | 14069 | 5 | — | 0190-sliders.js |
| sliderValues | 14074 | 5 | — | 0190-sliders.js |
| sliderShown | 14079 | 1 | — | 0190-sliders.js |
| sliderBox | 14082 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14210 | 22 | — | 0190-sliders.js |
| sliderGif | 14234 | 39 | — | 0190-sliders.js |
| frameWithBand | 14274 | 12 | — | 0190-sliders.js |
| closedCurve | 14288 | 6 | — | 0190-sliders.js |
| selfCrossings | 14300 | 35 | — | 0190-sliders.js |
| crossesItself | 14335 | 40 | — | 0190-sliders.js |
| polarCover | 14384 | 42 | — | 0190-sliders.js |
| overlapShare | 14426 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14466 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14497 | 1 | — | 0190-sliders.js |
| curveValue | 14498 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 14519 | 23 | — | 0190-sliders.js |
| computeCurves | 14542 | 12 | — | 0190-sliders.js |
| curvesBox | 14555 | 8 | — | 0190-sliders.js |
| drawCurves | 14563 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 14583 | 10 | — | 0190-sliders.js |
| openPlot | 14593 | 213 | — | 0190-sliders.js |
| openPlotWith | 14814 | 30 | — | 0190-sliders.js |
| askEngine | 14849 | 4 | — | 0190-sliders.js |
| askNumber | 14858 | 4 | — | 0190-sliders.js |
| askText | 14864 | 1 | — | 0190-sliders.js |
| withoutC | 14868 | 8 | — | 0190-sliders.js |
| applyPending | 14877 | 45 | — | 0190-sliders.js |
| compute | 14922 | 98 | — | 0190-sliders.js |
| autoView | 15020 | 50 | — | 0190-sliders.js |
| ctlRoom | 15071 | 4 | — | 0190-sliders.js |
| withoutRoom | 15076 | 5 | — | 0190-sliders.js |
| gifRoom | 15082 | 5 | — | 0190-sliders.js |
| niceStep | 15087 | 6 | — | 0190-sliders.js |
| fmt | 15094 | 7 | — | 0190-sliders.js |
| gridValues | 15103 | 8 | — | 0190-sliders.js |
| viewOk | 15112 | 4 | — | 0190-sliders.js |
| draw | 15116 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15227 | 27 | — | 0190-sliders.js |
| shortValue | 15256 | 10 | — | 0190-sliders.js |
| zoom | 15266 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15297 | 134 | — | 0190-sliders.js |
| showPoint | 15431 | 22 | — | 0190-sliders.js |
| setItems | 15454 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15486 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 15534 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 15535 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 15540 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 15556 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 15560 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 15561 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 15576 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 15605 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 15615 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 15640 | 51 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 15701 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 15706 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 15707 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 15709 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 15713 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 15724 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 15735 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 15745 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 15771 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 15789 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 15813 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 15825 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 15834 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 15837 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 15839 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 15847 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 15867 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 15890 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 15898 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 15900 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 15914 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 15940 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 15942 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 15948 | 15 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 15963 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 15971 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 15973 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 15993 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16016 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16022 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16029 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16051 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16082 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16088 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16098 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16130 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16150 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16152 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16162 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16180 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16188 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16195 | 14 | — | 0220-only-where-the-functions.js |
| intersectParts | 16212 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16224 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16237 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16239 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16244 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16250 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16251 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16253 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16254 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16261 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16271 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16279 | 50 | — | 0220-only-where-the-functions.js |
| arcByValues | 16331 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16336 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16344 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16359 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16391 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 16460 | 65 | — | 0230-area.js |
| syncAreaBox | 16526 | 8 | — | 0230-area.js |
| setAreaOpen | 16536 | 11 | — | 0230-area.js |
| revToggled | 16549 | 11 | — | 0230-area.js |
| revFailed | 16568 | 6 | — | 0230-area.js |
| revLit | 16574 | 1 | — | 0230-area.js |
| revTo3d | 16575 | 25 | — | 0230-area.js |
| revHint | 16602 | 13 | — | 0230-area.js |
| revReady | 16617 | 7 | — | 0230-area.js |
| buildShapes | 16628 | 27 | — | 0230-area.js |
| buildShapes2d | 16655 | 1 | — | 0230-area.js |
| drawShape2d | 16658 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 16670 | 23 | — | 0230-area.js |
| areaG | 16693 | 1 | — | 0230-area.js |
| areaTyped | 16697 | 1 | — | 0230-area.js |
| areaPairChanged | 16698 | 69 | — | 0230-area.js |
| areaEdgeMoved | 16770 | 16 | — | 0230-area.js |
| findCrossings | 16790 | 44 | — | 0230-area.js |
| crossingsOver | 16837 | 12 | — | 0230-area.js |
| niceNumber | 16851 | 14 | — | 0230-area.js |
| short | 16865 | 1 | — | 0230-area.js |
| splitRoots | 16867 | 8 | — | 0230-area.js |
| computeArea | 16878 | 12 | — | 0230-area.js |
| areaNotDrawn | 16891 | 10 | — | 0230-area.js |
| areaKey | 16902 | 4 | — | 0230-area.js |
| showAreaMode | 16906 | 7 | — | 0230-area.js |
| setAreaMode | 16913 | 11 | — | 0230-area.js |
| revealArea | 16925 | 9 | — | 0230-area.js |
| computeAreaOnly | 16935 | 95 | — | 0230-area.js |
| seriesY | 17032 | 11 | — | 0230-area.js |
| drawArea | 17043 | 88 | — | 0230-area.js |
| fmtK | 17132 | 5 | — | 0230-area.js |
| revState | 17138 | 4 | — | 0230-area.js |
| revUndoable | 17142 | 12 | — | 0230-area.js |
| revRestore | 17154 | 7 | — | 0230-area.js |
| revOpen | 17162 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17181 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17182 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17184 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17189 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17201 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17204 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17217 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17232 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17281 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17288 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17295 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17306 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17329 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17350 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17364 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17374 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17378 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 17433 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 17435 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 17581 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 17608 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 17699 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 17845 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 17877 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 17890 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 17906 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 17907 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 17909 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 17921 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 17934 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 17941 | 4 | — | 0240-solids-of-revolution.js |
| radText | 17945 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 17956 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18162 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18179 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18345 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18363 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18366 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18390 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18410 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18417 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 18442 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 18455 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 18521 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 18634 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 18669 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 18682 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 18712 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 18734 | 1 | — | 0260-volume.js |
| shapeTo3d | 18736 | 7 | — | 0260-volume.js |
| buildVolume3d | 18743 | 146 | — | 0260-volume.js |
| volumeAuto | 18891 | 10 | — | 0260-volume.js |
| volumeAndSurface | 18903 | 7 | — | 0260-volume.js |
| drawSphere | 18912 | 26 | — | 0260-volume.js |
| clearVolume | 18939 | 8 | — | 0260-volume.js |
| setVolumeShade | 18949 | 15 | — | 0260-volume.js |
| solidNow | 18972 | 7 | — | 0260-volume.js |
| showSolidValues | 18979 | 17 | — | 0260-volume.js |
| solidRefresh | 18997 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19002 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19009 | 30 | — | 0260-volume.js |
| volumeSetup | 19040 | 10 | — | 0260-volume.js |
| realRegion | 19060 | 10 | — | 0260-volume.js |
| findRealRegion | 19070 | 58 | — | 0260-volume.js |
| signChanges | 19129 | 9 | — | 0260-volume.js |
| polar | 19138 | 1 | — | 0260-volume.js |
| regionExpr | 19141 | 6 | — | 0260-volume.js |
| regionNumeric | 19149 | 10 | — | 0260-volume.js |
| regionDigits | 19160 | 1 | — | 0260-volume.js |
| regionExact | 19166 | 1 | — | 0260-volume.js |
| regionIntegral | 19169 | 8 | — | 0260-volume.js |
| aboutValue | 19178 | 1 | — | 0260-volume.js |
| computeVolume | 19181 | 32 | — | 0260-volume.js |
| encOffer | 19216 | 9 | — | 0260-volume.js |
| computeSurface | 19227 | 71 | — | 0260-volume.js |
| encD | 19321 | 1 | — | 0260-volume.js |
| encGrid | 19323 | 5 | — | 0260-volume.js |
| encParts | 19329 | 22 | — | 0260-volume.js |
| encEdge | 19353 | 14 | — | 0260-volume.js |
| nearSimples | 19368 | 12 | — | 0260-volume.js |
| nearSimple | 19380 | 1 | — | 0260-volume.js |
| shiftSq | 19382 | 1 | — | 0260-volume.js |
| encValues | 19384 | 1 | — | 0260-volume.js |
| encRound | 19386 | 39 | — | 0260-volume.js |
| encRect | 19427 | 33 | — | 0260-volume.js |
| encSum | 19462 | 28 | — | 0260-volume.js |
| encNumeric | 19492 | 6 | — | 0260-volume.js |
| encText | 19499 | 12 | — | 0260-volume.js |
| encExpr | 19513 | 13 | — | 0260-volume.js |
| encIntegral | 19528 | 20 | — | 0260-volume.js |
| encRegion | 19551 | 34 | — | 0260-volume.js |
| computeEnclosed | 19586 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 19676 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 19677 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 19690 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 19702 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 19723 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 19725 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 19825 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 19898 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 19915 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 19915 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 19917 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 19925 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 19940 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 19948 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 19954 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 19989 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 19999 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20011 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20095 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20101 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20110 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20189 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20191 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20200 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20225 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20256 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20322 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20342 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20355 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20366 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20367 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20373 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20431 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 20432 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 20432 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 20433 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 20434 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 20435 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 20436 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 20473 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 20487 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 20488 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 20494 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 20518 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 20527 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 20562 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 20569 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 20572 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 20579 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 20597 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 20604 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 20632 | 6 | — | 0290-3d-plot-1.js |
| viridis | 20639 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 20644 | 1 | — | 0290-3d-plot-1.js |
| build3d | 20645 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 20835 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 20848 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 20898 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 20906 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 20922 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 20956 | 16 | — | 0290-3d-plot-1.js |
| realHost | 20974 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 20975 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 20982 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 20988 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21000 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21005 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21020 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21039 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21060 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21110 | 10 | — | 0290-3d-plot-1.js |
| labText | 21121 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21124 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21125 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21136 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21151 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21156 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21175 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21190 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21219 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21221 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21223 | 1 | — | 0290-3d-plot-1.js |
| digits | 21225 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21235 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21239 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21246 | 29 | — | 0290-3d-plot-1.js |
| digText | 21276 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21285 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21287 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21289 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21293 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21305 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21385 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21394 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21410 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21417 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 21590 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 21617 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 21646 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 21667 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 21679 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 21692 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 21705 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 21763 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 21766 | 12 | — | 0290-3d-plot-1.js |
| specRims | 21795 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 21873 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 21904 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 21945 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 21990 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 21997 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22003 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22012 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22017 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22023 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22024 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22025 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22029 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22030 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22031 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22039 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22091 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22115 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22172 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22202 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22235 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22259 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22266 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22325 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22332 | 177 | — | 0300-3d-plot-2.js |
| matLook | 22543 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 22562 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 22605 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 22608 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 22609 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 22611 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 22615 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 22621 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 22736 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 22785 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 22805 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 22940 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 22953 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23010 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23131 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23296 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23339 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 23540 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 23561 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 23563 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 23574 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 23593 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 23624 | 1 | — | 0310-3d-plot-3.js |
| pp | 23626 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 23629 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 23636 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 23646 | 5 | — | 0310-3d-plot-3.js |
| earClip | 23653 | 32 | — | 0310-3d-plot-3.js |
| revolve | 23691 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 23731 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 23739 | 5 | — | 0310-3d-plot-3.js |
| extrude | 23746 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 23776 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 23778 | 5 | — | 0310-3d-plot-3.js |
| headPts | 23785 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 23802 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 23816 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 23891 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24006 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24076 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24105 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24158 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24183 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24242 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24254 | 251 | — | 0310-3d-plot-3.js |
| modelData | 24506 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 24510 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25297 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25310 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25331 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25362 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 25582 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 25583 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 25585 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 25594 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 25595 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 25597 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 25600 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 25601 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 25607 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 25618 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 25619 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 25632 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 25665 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 25679 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 25699 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 25722 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 25746 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 25766 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 25783 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 25788 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 25794 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 25808 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 25809 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 25826 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 25852 | 8 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 25863 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 25887 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 25900 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 25927 | 533 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 26470 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 26476 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 26478 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 26497 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 26555 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 26559 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 26565 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 26573 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 26586 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 26791 | 55 | savingWhat, sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 26853 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 26856 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 26859 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 26860 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 26861 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 26887 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 26894 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 26906 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 26915 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 26935 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 26958 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 26964 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 26968 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 26987 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27025 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27069 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27103 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27105 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27106 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27112 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27114 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27126 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27139 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27151 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27162 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27181 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27194 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27216 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27223 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27235 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27240 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27285 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27313 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27328 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27376 | 222 | — | 0370-volume-from-measured-values.js |
| showSphere | 27599 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 27624 | 14 | — | 0380-user-definitions.js |
| noteNames | 27639 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 27658 | 8 | — | 0380-user-definitions.js |
| noArgument | 27667 | 1 | — | 0380-user-definitions.js |
| savedForm | 27669 | 5 | — | 0380-user-definitions.js |
| defineAgain | 27674 | 30 | — | 0380-user-definitions.js |
| renameDef | 27708 | 9 | — | 0380-user-definitions.js |
| keepSaved | 27719 | 5 | — | 0380-user-definitions.js |
| defsNow | 27725 | 4 | — | 0380-user-definitions.js |
| definitionBack | 27731 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 27747 | 1 | — | 0380-user-definitions.js |
| openDefs | 27748 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 27903 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 27911 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 27930 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 27958 | 1 | — | 0400-history-search-selection.js |
| foundLines | 27968 | 1 | — | 0400-history-search-selection.js |
| selectFound | 27969 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 27978 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 27989 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 27999 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 28043 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28064 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28076 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28089 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28102 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28103 | 28 | — | 0400-history-search-selection.js |
| selKey | 28136 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28137 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28161 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28186 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28194 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28223 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 28231 | 12 | — | 0400-history-search-selection.js |
| selMore | 28243 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 28316 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28321 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 28333 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 28334 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 28350 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 28359 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 28389 | 12 | — | 0410-memory-keys.js |
| memDecimal | 28403 | 7 | — | 0410-memory-keys.js |
| showMemory | 28410 | 10 | — | 0410-memory-keys.js |
| memOp | 28426 | 18 | memory | 0410-memory-keys.js |
| unitNow | 28445 | 1 | — | 0410-memory-keys.js |
| memRecall | 28454 | 3 | — | 0410-memory-keys.js |
| memAdd | 28459 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_231 | 28529 | 6 | — | 0420-what-is-new.js |
| NEWS_23 | 28535 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 28552 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 28557 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 28574 | 9 | — | 0420-what-is-new.js |
| newsOlder | 28584 | 5 | — | 0420-what-is-new.js |
| CARDS | 28591 | 7 | — | 0420-what-is-new.js |
| tryTextbook | 28599 | 5 | — | 0420-what-is-new.js |
| closeNews | 28606 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 28607 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 28651 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 28674 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 28675 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 28678 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 28689 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 28691 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 28720 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 28730 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 28735 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 28744 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 28794 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 28796 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 28812 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 28822 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 28832 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 28840 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 28842 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 28863 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 28885 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 28903 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 28912 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 28929 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 28932 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 28938 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 28947 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 28957 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 28968 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 28993 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 28997 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29004 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29025 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29026 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29040 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29046 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29052 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29067 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29171 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29178 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 29206 | 4 | — | 0440-everyday-calculations.js |
| readBox | 29212 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 29221 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 29228 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 29235 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 29237 | 1 | — | 0440-everyday-calculations.js |
| decOf | 29243 | 3 | — | 0440-everyday-calculations.js |
| decShown | 29248 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 29253 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 29254 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 29255 | 7 | — | 0440-everyday-calculations.js |
| numBox | 29264 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 29269 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 29280 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 29287 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 29311 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 29314 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 29331 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 29362 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 29369 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 29372 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 29375 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 29379 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 29390 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 29409 | 220 | — | 0440-everyday-calculations.js |
| showTable | 29631 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 29649 | 1 | — | 0440-everyday-calculations.js |
| csvText | 29651 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 29659 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 29663 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 29670 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 29679 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 29686 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 29693 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 29721 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 29722 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 29726 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 29738 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 29752 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 29814 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 29847 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 29934 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 29947 | 32 | — | 0440-everyday-calculations.js |
| fxOf | 29984 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 29986 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 29988 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 29991 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 29998 | 1 | — | 0440-everyday-calculations.js |
| grown | 30001 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30003 | 76 | — | 0440-everyday-calculations.js |
| yearLabel | 30082 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30084 | 33 | — | 0440-everyday-calculations.js |
| investLine | 30123 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 30130 | 1 | — | 0445-everyday-calculations-2.js |
| money | 30132 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 30133 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 30135 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 30135 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 30137 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 30139 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 30142 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 30146 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 30146 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 30148 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 30149 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 30150 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 30152 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 30154 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 30167 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 30171 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 30172 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 30176 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 30235 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 30245 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 30255 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 30353 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 30427 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 30476 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 30553 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 30597 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 30607 | 56 | — | 0445-everyday-calculations-2.js |
| eraOf | 30667 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 30674 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 30676 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 30696 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 30697 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 30698 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 30700 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 30703 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 30704 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 30750 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 30765 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 30769 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 30775 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 30781 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 30828 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 30844 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 30846 | 5 | — | 0460-statistics-1.js |
| statNum | 30852 | 12 | — | 0460-statistics-1.js |
| statNumAll | 30867 | 5 | — | 0460-statistics-1.js |
| statVal | 30876 | 4 | — | 0460-statistics-1.js |
| statPlain | 30888 | 3 | — | 0460-statistics-1.js |
| statTextTo | 30899 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 30911 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 30923 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 30936 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 30943 | 4 | — | 0460-statistics-1.js |
| statMedian | 30953 | 1 | — | 0460-statistics-1.js |
| statSum | 30957 | 5 | — | 0460-statistics-1.js |
| statOne | 30963 | 17 | — | 0460-statistics-1.js |
| allSame | 30983 | 1 | — | 0460-statistics-1.js |
| statLine | 30986 | 17 | — | 0460-statistics-1.js |
| statR2 | 31005 | 10 | — | 0460-statistics-1.js |
| statModels | 31016 | 107 | — | 0460-statistics-1.js |
| NOTE_EX | 31136 | 5 | — | 0460-statistics-1.js |
| noteAmount | 31150 | 1 | — | 0460-statistics-1.js |
| notePut | 31151 | 1 | — | 0460-statistics-1.js |
| noteSum | 31152 | 1 | — | 0460-statistics-1.js |
| noteExpand | 31153 | 21 | — | 0460-statistics-1.js |
| slipKey | 31202 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 31204 | 155 | — | 0460-statistics-1.js |
| importDecode | 31374 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 31392 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 31413 | 7 | — | 0460-statistics-1.js |
| importParse | 31421 | 33 | — | 0460-statistics-1.js |
| importFailText | 31454 | 9 | — | 0460-statistics-1.js |
| messageSheet | 31465 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 31480 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 31556 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 31580 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 31586 | 2 | — | 0460-statistics-1.js |
| noteWord | 31590 | 1 | — | 0460-statistics-1.js |
| noteUses | 31592 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 31606 | 689 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 32300 | 9 | — | 0470-statistics-2.js |
| DISTS | 32310 | 7 | — | 0470-statistics-2.js |
| distCheck | 32319 | 7 | — | 0470-statistics-2.js |
| distPdf | 32327 | 14 | — | 0470-statistics-2.js |
| distMoments | 32362 | 7 | — | 0470-statistics-2.js |
| distRange | 32369 | 8 | — | 0470-statistics-2.js |
| distExpr | 32383 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 32400 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 32443 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 32471 | 15 | — | 0470-statistics-2.js |
| niceTicks | 32487 | 8 | — | 0470-statistics-2.js |
| tickNum | 32495 | 1 | — | 0470-statistics-2.js |
| binStep | 32499 | 10 | — | 0470-statistics-2.js |
| statPoly | 32510 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 32531 | 1 | — | 0470-statistics-2.js |
| fitLocked | 32533 | 1 | — | 0470-statistics-2.js |
| statsNow | 32539 | 1 | — | 0470-statistics-2.js |
| statsWith | 32546 | 7 | — | 0470-statistics-2.js |
| statOneDec | 32558 | 20 | — | 0470-statistics-2.js |
| statSqrt | 32581 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 32595 | 746 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 33345 | 4 | — | 0470-statistics-2.js |
| fuelTo | 33349 | 1 | — | 0470-statistics-2.js |
| fuelFrom | 33350 | 1 | — | 0470-statistics-2.js |
| unitKind | 33361 | 1 | — | 0470-statistics-2.js |
| convUnits | 33364 | 1 | — | 0470-statistics-2.js |
| unitShort | 33366 | 1 | — | 0470-statistics-2.js |
| unitName | 33368 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 33370 | 1 | — | 0470-statistics-2.js |
| unitKindName | 33371 | 1 | — | 0470-statistics-2.js |
| unitGroup | 33373 | 1 | — | 0470-statistics-2.js |
| unitBeside | 33375 | 4 | — | 0470-statistics-2.js |
| plainText | 33385 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 33387 | 6 | — | 0470-statistics-2.js |
| currencySign | 33394 | 4 | — | 0470-statistics-2.js |
| unitFlag | 33399 | 1 | — | 0470-statistics-2.js |
| usualUnits | 33401 | 2 | — | 0470-statistics-2.js |
| lastUnits | 33404 | 1 | — | 0470-statistics-2.js |
| unitParts | 33406 | 12 | — | 0470-statistics-2.js |
| unitFind | 33419 | 13 | — | 0470-statistics-2.js |
| pickUnit | 33433 | 33 | — | 0470-statistics-2.js |
| openConverter | 33468 | 5 | — | 0470-statistics-2.js |
| convertPane | 33480 | 6 | — | 0470-statistics-2.js |
| buildConverter | 33487 | 247 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 33940 | 1 | — | 0480-tools-1.js |
| toolMatches | 33941 | 6 | — | 0480-tools-1.js |
| toolTexts | 33952 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 33965 | 1 | — | 0480-tools-1.js |
| loadIT0 | 33974 | 4 | — | 0480-tools-1.js |
| toolMoment | 33983 | 1 | — | 0480-tools-1.js |
| toolCopy | 33984 | 1 | — | 0480-tools-1.js |
| toolKeep | 33985 | 1 | — | 0480-tools-1.js |
| toolMemo | 33987 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 33988 | 1 | — | 0480-tools-1.js |
| itApi | 33989 | 8 | — | 0480-tools-1.js |
| loadCAD | 33998 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 34004 | 4 | — | 0480-tools-1.js |
| cadApi | 34008 | 12 | — | 0480-tools-1.js |
| openCAD | 34020 | 4 | — | 0480-tools-1.js |
| pickCad | 34026 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 34051 | 8 | — | 0480-tools-1.js |
| cadArrived | 34059 | 26 | — | 0480-tools-1.js |
| loadAR | 34086 | 1 | — | 0480-tools-1.js |
| loadAR0 | 34089 | 4 | — | 0480-tools-1.js |
| arApi | 34095 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 34102 | 3 | — | 0480-tools-1.js |
| loadTech | 34108 | 4 | — | 0480-tools-1.js |
| jsonOf | 34112 | 1 | — | 0480-tools-1.js |
| techApi | 34113 | 23 | — | 0480-tools-1.js |
| openTech | 34136 | 3 | — | 0480-tools-1.js |
| openToolLine | 34140 | 1 | — | 0480-tools-1.js |
| itKindOf | 34145 | 17 | — | 0480-tools-1.js |
| itWork | 34162 | 4 | — | 0480-tools-1.js |
| itPreview | 34167 | 8 | — | 0480-tools-1.js |
| itCommit | 34176 | 13 | — | 0480-tools-1.js |
| updateItBand | 34192 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 34208 | 3 | — | 0480-tools-1.js |
| useTool | 34211 | 11 | — | 0480-tools-1.js |
| toolRow | 34222 | 5 | — | 0480-tools-1.js |
| openTools | 34227 | 57 | — | 0480-tools-1.js |
| PH_CATS | 34293 | 2 | — | 0480-tools-1.js |
| PV | 34296 | 23 | — | 0480-tools-1.js |
| PHYS | 34321 | 146 | — | 0480-tools-1.js |
| sigDigits | 34468 | 8 | — | 0480-tools-1.js |
| sigRound | 34480 | 16 | — | 0480-tools-1.js |
| unitShow | 34497 | 1 | — | 0480-tools-1.js |
| supNum | 34498 | 1 | — | 0480-tools-1.js |
| unitDim | 34501 | 8 | — | 0480-tools-1.js |
| closedExpr | 34512 | 1 | — | 0480-tools-1.js |
| physValue | 34513 | 16 | — | 0480-tools-1.js |
| physParse | 34530 | 6 | — | 0480-tools-1.js |
| physAsk | 34549 | 1 | — | 0480-tools-1.js |
| physGate | 34551 | 21 | — | 0480-tools-1.js |
| physSolve | 34572 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 34624 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 34821 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 34822 | 1 | — | 0480-tools-1.js |
| prRng | 34825 | 5 | — | 0480-tools-1.js |
| prGcd | 34830 | 1 | — | 0480-tools-1.js |
| prQ | 34831 | 1 | — | 0480-tools-1.js |
| prQtext | 34832 | 1 | — | 0480-tools-1.js |
| prPoly | 34835 | 9 | — | 0480-tools-1.js |
| prMake | 34845 | 75 | — | 0480-tools-1.js |
| prSteps | 34921 | 1 | — | 0480-tools-1.js |
| prAsk | 34922 | 6 | — | 0480-tools-1.js |
| prAnswer | 34929 | 8 | — | 0480-tools-1.js |
| prParts | 34938 | 7 | — | 0480-tools-1.js |
| prJudge | 34946 | 23 | — | 0480-tools-1.js |
| prHint | 34970 | 11 | — | 0480-tools-1.js |
| prRedo | 34981 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 34982 | 1 | — | 0480-tools-1.js |
| prRedoDel | 34983 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 34987 | 2 | — | 0480-tools-1.js |
| prIsIT | 34989 | 1 | — | 0480-tools-1.js |
| prSub | 34990 | 1 | — | 0480-tools-1.js |
| prGroup4 | 34991 | 1 | — | 0480-tools-1.js |
| prMakeIT | 34992 | 76 | — | 0480-tools-1.js |
| prAskIT | 35068 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 35094 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 35106 | 18 | — | 0480-tools-1.js |
| prHintIT | 35125 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 35153 | 32 | — | 0480-tools-1.js |
| itGoName | 35301 | 6 | — | 0490-tools-2.js |
| itGo | 35307 | 4 | — | 0490-tools-2.js |
| itIndexInto | 35312 | 23 | — | 0490-tools-2.js |
| openITIndex | 35335 | 12 | — | 0490-tools-2.js |
| prPrintPage | 35349 | 13 | — | 0490-tools-2.js |
| prPrint | 35362 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 35372 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 35482 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 35566 | 1 | — | 0490-tools-2.js |
| cardOf | 35575 | 1 | — | 0490-tools-2.js |
| levelName | 35576 | 1 | — | 0490-tools-2.js |
| openLearn | 35577 | 30 | — | 0490-tools-2.js |
| cardGraph | 35608 | 37 | — | 0490-tools-2.js |
| cardExample | 35649 | 18 | — | 0490-tools-2.js |
| cardSection | 35667 | 1 | — | 0490-tools-2.js |
| symLearned | 35684 | 1 | — | 0490-tools-2.js |
| symDictInto | 35685 | 25 | — | 0490-tools-2.js |
| symExample | 35714 | 7 | — | 0490-tools-2.js |
| symSlider | 35722 | 28 | — | 0490-tools-2.js |
| openSymCard | 35751 | 25 | — | 0490-tools-2.js |
| openSymPractice | 35778 | 33 | — | 0490-tools-2.js |
| openCard | 35812 | 34 | — | 0490-tools-2.js |
| autoArgs | 35847 | 1 | — | 0490-tools-2.js |
| openAutoCard | 35848 | 27 | — | 0490-tools-2.js |
| keyWhere | 35879 | 8 | — | 0490-tools-2.js |
| howShown | 35887 | 1 | — | 0490-tools-2.js |
| howGo | 35888 | 1 | — | 0490-tools-2.js |
| howRow | 35889 | 9 | — | 0490-tools-2.js |
| cardForLine | 35899 | 24 | — | 0490-tools-2.js |
| cardKeys | 35924 | 1 | — | 0490-tools-2.js |
| cardHow | 35929 | 7 | — | 0490-tools-2.js |
| lsE | 35937 | 1 | — | 0490-tools-2.js |
| lsS | 35938 | 1 | — | 0490-tools-2.js |
| ownText | 35940 | 1 | — | 0490-tools-2.js |
| lessonFill | 35951 | 10 | — | 0490-tools-2.js |
| prHow | 35963 | 1 | — | 0490-tools-2.js |
| unitSheet | 35966 | 10 | — | 0490-tools-2.js |
| newestLine | 35979 | 1 | — | 0490-tools-2.js |
| openToolId | 35980 | 1 | — | 0490-tools-2.js |
| open3dTry | 35981 | 7 | — | 0490-tools-2.js |
| needLine | 35988 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 35989 | 36 | — | 0490-tools-2.js |
| openAppCard | 36025 | 9 | — | 0490-tools-2.js |
| ownFormulas | 36044 | 4 | — | 0490-tools-2.js |
| openAreaTool | 36049 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 36057 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 36069 | 8 | — | 0500-lists.js |
| openLists | 36077 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 36101 | 2 | — | 0510-result-actions.js |
| copyActs | 36103 | 1 | — | 0510-result-actions.js |
| valueSheet | 36104 | 6 | — | 0510-result-actions.js |
| resultSheet | 36118 | 11 | — | 0510-result-actions.js |
| shownToEngine | 36131 | 7 | — | 0510-result-actions.js |
| keepResult | 36146 | 8 | — | 0510-result-actions.js |
| keepResultLine | 36156 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 36329 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 36537 | 36 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 36580 | 1 | — | 0520-settings.js |
| updateChips | 36581 | 12 | — | 0520-settings.js |
| fitBar | 36601 | 6 | — | 0520-settings.js |
| fitEntry | 36626 | 27 | — | 0520-settings.js |
| fieldInSight | 36655 | 6 | — | 0520-settings.js |
| setPrecisionNow | 36665 | 10 | — | 0520-settings.js |
| precisionOther | 36676 | 6 | — | 0520-settings.js |
| cycle | 36682 | 7 | — | 0520-settings.js |
| quickNow | 36693 | 1 | — | 0520-settings.js |
| quickSheet | 36694 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 36716 | 6 | — | 0520-settings.js |
| saveSettings | 36727 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 36745 | 5 | — | 0530-about.js |
| shareApp | 36751 | 6 | — | 0530-about.js |
| sendFeedback | 36759 | 9 | — | 0530-about.js |
| openAbout | 36768 | 51 | — | 0530-about.js |
| loadLicenses | 36820 | 10 | — | 0530-about.js |
| openLicenses | 36830 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 36859 | 1 | — | 0540-pro.js |
| proPrompt | 36865 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 36902 | 5 | — | 0540-pro.js |
| openTerms | 36910 | 1 | — | 0540-pro.js |
| cautionLine | 36916 | 4 | — | 0540-pro.js |
| joinSentences | 36921 | 4 | — | 0540-pro.js |
| PRO_FIXED | 36926 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 36938 | 1 | — | 0540-pro.js |
| PRO_LINE | 36940 | 24 | — | 0540-pro.js |
| PRO_INFO | 36965 | 32 | — | 0540-pro.js |
| proFeatures | 37001 | 7 | — | 0540-pro.js |
| proIco | 37031 | 6 | — | 0540-pro.js |
| freeFeatures | 37038 | 6 | — | 0540-pro.js |
| openPro | 37044 | 7 | — | 0540-pro.js |
| proStrip | 37055 | 18 | — | 0540-pro.js |
| fillPro | 37073 | 78 | — | 0540-pro.js |
| buyPro | 37151 | 4 | — | 0540-pro.js |
| restorePro | 37155 | 5 | — | 0540-pro.js |
| proChanged | 37161 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 37177 | 30 | — | 0550-export.js |
| plainNumber | 37212 | 4 | — | 0550-export.js |
| clearHistImport | 37224 | 4 | histImport | 0550-export.js |
| importHistory | 37228 | 6 | histImport | 0550-export.js |
| csvContext | 37249 | 6 | — | 0550-export.js |
| readContext | 37255 | 13 | — | 0550-export.js |
| mapSnapshot | 37268 | 1 | — | 0550-export.js |
| fitFormOk | 37273 | 1 | — | 0550-export.js |
| histArith | 37274 | 1 | — | 0550-export.js |
| histValueOk | 37275 | 1 | — | 0550-export.js |
| saysExact | 37278 | 1 | — | 0550-export.js |
| keptValueOk | 37279 | 1 | — | 0550-export.js |
| histDec | 37287 | 1 | — | 0550-export.js |
| histKindCell | 37295 | 1 | — | 0550-export.js |
| histValueCell | 37303 | 1 | — | 0550-export.js |
| histSolFits | 37306 | 9 | — | 0550-export.js |
| histValueFits | 37318 | 21 | — | 0550-export.js |
| histToolFromFile | 37343 | 15 | — | 0550-export.js |
| exprForm | 37362 | 1 | — | 0550-export.js |
| histKeyExpr | 37363 | 1 | — | 0550-export.js |
| histFromComma | 37365 | 7 | — | 0550-export.js |
| histFromFile | 37376 | 6 | — | 0550-export.js |
| histExprFromFile | 37385 | 4 | — | 0550-export.js |
| histMinute | 37391 | 1 | — | 0550-export.js |
| histFileSame | 37404 | 23 | — | 0550-export.js |
| histAnswerKey | 37430 | 6 | — | 0550-export.js |
| histSameLine | 37439 | 2 | — | 0550-export.js |
| renumberRead | 37445 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 37460 | 6 | — | 0550-export.js |
| parseHistoryFile | 37467 | 94 | — | 0550-export.js |
| histCsvKey | 37586 | 1 | — | 0550-export.js |
| readHistoryFile | 37595 | 85 | histPinned | 0550-export.js |
| historyFileText | 37684 | 1 | — | 0550-export.js |
| exportHistory | 37687 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 37718 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 37723 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 37731 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 37741 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 37747 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 37756 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 37774 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 37804 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 37827 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 37834 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 37871 | 7 | — | 0570-back-pause.js |
| resetKeys | 37882 | 5 | — | 0570-back-pause.js |
| resetSheet | 37887 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 37912 | 12 | — | 0570-back-pause.js |
| undoReady | 37926 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 37930 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 37932 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 37935 | 7 | — | 0570-back-pause.js |
| resetAll | 37942 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 37972 | 5 | — | 0570-back-pause.js |
| putBackDefs | 37981 | 23 | — | 0570-back-pause.js |
| defsOf | 38004 | 1 | — | 0570-back-pause.js |
| namesGone | 38006 | 10 | — | 0570-back-pause.js |
| putBackLater | 38019 | 7 | — | 0570-back-pause.js |
| lostSheet | 38028 | 10 | — | 0570-back-pause.js |
| resetUndo | 38038 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 38099 | 7 | — | 0570-back-pause.js |
| backupPartOf | 38108 | 4 | — | 0570-back-pause.js |
| plainObj | 38112 | 1 | — | 0570-back-pause.js |
| keptInner | 38114 | 1 | — | 0570-back-pause.js |
| nameOk | 38116 | 1 | — | 0570-back-pause.js |
| textOk | 38117 | 1 | — | 0570-back-pause.js |
| defVarOk | 38118 | 1 | — | 0570-back-pause.js |
| defFuncOk | 38119 | 1 | — | 0570-back-pause.js |
| symIdsOk | 38122 | 2 | — | 0570-back-pause.js |
| backupValue | 38125 | 57 | — | 0570-back-pause.js |
| backupCheck | 38185 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 38234 | 4 | — | 0570-back-pause.js |
| utf8Size | 38259 | 10 | — | 0570-back-pause.js |
| megabytes | 38269 | 1 | — | 0570-back-pause.js |
| groupedInt | 38270 | 1 | — | 0570-back-pause.js |
| backupOver | 38272 | 35 | — | 0570-back-pause.js |
| backupData | 38308 | 24 | — | 0570-back-pause.js |
| backupExport | 38332 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 38369 | 12 | — | 0570-back-pause.js |
| backupImportPick | 38383 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 38401 | 13 | — | 0570-back-pause.js |
| backupArrived | 38415 | 7 | — | 0570-back-pause.js |
| backupSheet | 38423 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 38453 | 1 | — | 0570-back-pause.js |
| defineEach | 38455 | 13 | — | 0570-back-pause.js |
| backupApply | 38468 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 38519 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 38520 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 38553 | 3 | — | 0580-boot.js |
| activeSkin | 38556 | 1 | — | 0580-boot.js |
| skinFace | 38558 | 6 | — | 0580-boot.js |
| openSettingAt | 38565 | 8 | — | 0580-boot.js |
| openThemes | 38574 | 5 | — | 0580-boot.js |
| closeSkinTip | 38584 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 38585 | 21 | skinTip | 0580-boot.js |
| tellBars | 38609 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 38619 | 7 | — | 0580-boot.js |
| addKeyHint | 38627 | 4 | — | 0580-boot.js |
| syncKeyHints | 38631 | 6 | — | 0580-boot.js |
| fitKeyHints | 38639 | 13 | — | 0580-boot.js |
| applyTheme | 38653 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 38684 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 38709 | 19 | — | 0580-boot.js |
| chooseLanguage | 38731 | 5 | — | 0580-boot.js |
| langAutoLabel | 38737 | 5 | — | 0580-boot.js |
| langAutoNote | 38742 | 1 | — | 0580-boot.js |
| setLanguage | 38743 | 25 | — | 0580-boot.js |
| boot | 38792 | 29 | — | 0580-boot.js |
| startupMark | 38826 | 8 | — | 0580-boot.js |
| startEngine | 38834 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
