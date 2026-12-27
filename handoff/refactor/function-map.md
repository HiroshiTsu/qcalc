# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 39,133、ページの関数の一番上の関数 1,797、共有の変数（let）123。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 24676 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 32798 | 747 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 31835 | 684 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 26093 | 533 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5713 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 33708 | 255 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| modelOverlay | 24420 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 27547 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 29645 | 220 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 14759 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 36561 | 208 | settings | 0520-settings.js |
| curveSolidShape | 18122 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 26762 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23505 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9682 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 20811 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 34853 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22498 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21583 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18345 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 12197 | 161 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| liquidMesh | 23297 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 31431 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 27976 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 18909 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 34550 | 146 | tools | 0480-tools-1.js |
| revShells | 17601 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 17865 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5023 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15463 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12367 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1864 | 7 | 10 | addToolLine, commitWork, keepResultLine, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2859 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| histNo | 1686 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11424 | 40 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1871 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2364 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 28157 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8797 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2826 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 28270 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 31707 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1868 | 57 | 2 | keepLine, releaseKept |
| histSel | 1846 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1873 | 8 | 2 | liveCell, liveCellOff |
| page | 2155 | 8 | 2 | setPage, settingsChanged |
| sugData | 13509 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1848 | 5 | 2 | memAdd, memOp |
| backupTip | 38754 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1846 | 4 | 2 | closeNews, showNews |
| fromBand | 1874 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5642 | 4 | 2 | commit, commitWork |
| ansLater | 569 | 3 | 2 | ansAgain, ansBack |
| committing | 5642 | 3 | 2 | commit, commitWork |
| skinTip | 38819 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 347 | 2 | 2 | hideToast, toast |
| histQuery | 1846 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1873 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1944 | 2 | 2 | autoFold, foldKeys |
| refitT | 851 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 935 | 1 | 2 | openSettings, saveSettings |
| livePending | 1872 | 1 | 2 | exprChanged, showPreview |
| previewAgain | 3579 | 1 | 2 | runPreview, stopPreview |
| commitWaiting | 5642 | 1 | 2 | commitWork, startEngine |
| nextOpts | 12856 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13509 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 37452 | 1 | 2 | clearHistImport, importHistory |
| savingWhat | 38062 | 1 | 2 | fileSaved, saveText |
| S | 900 | 81 | 1 | openSettings |
| NF | 967 | 46 | 1 | applyNumFmt |
| commaMode | 967 | 30 | 1 | applyNumFmt |
| engineReady | 3579 | 11 | 1 | startEngine |
| ansNos | 1704 | 10 | 1 | setAnsNos |
| PRO | 1246 | 6 | 1 | proChanged |
| dualKeys | 2364 | 6 | 1 | applyDualKeys |
| keysFolded | 2408 | 6 | 1 | foldKeys |
| rpnKeys | 2319 | 5 | 1 | buildKeypad |
| histTouching | 1887 | 4 | 1 | histTouchEnd |
| digitsSeen | 29067 | 4 | 1 | digitsMark |
| histReveal | 1877 | 3 | 1 | revealHistLine |
| pinch | 2004 | 3 | 1 | bindPinch |
| engineName | 36966 | 3 | 1 | startEngine |
| ansFromPage | 579 | 2 | 1 | setAnsFromPage |
| liveRes | 1872 | 2 | 1 | showPreview |
| progEl | 2536 | 2 | 1 | progBand |
| rpnEl | 2736 | 2 | 1 | rpnPaint |
| previewTimer | 3579 | 2 | 1 | exprChanged |
| busyTimer | 5642 | 2 | 1 | commitWork |
| flashTimer | 6006 | 2 | 1 | flashRecorded |
| iRad | 15869 | 2 | 1 | computeCurveSolid |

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
| setAnsFromPage | 585 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 829 | 1 | — | 0040-settings.js |
| clampText | 830 | 1 | — | 0040-settings.js |
| textFactor | 831 | 1 | — | 0040-settings.js |
| textScale | 832 | 1 | — | 0040-settings.js |
| histScale | 833 | 1 | — | 0040-settings.js |
| wrapMode | 841 | 1 | — | 0040-settings.js |
| wrapChars | 842 | 1 | — | 0040-settings.js |
| applyWrap | 843 | 5 | — | 0040-settings.js |
| applyTextSize | 852 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 868 | 5 | refitT | 0040-settings.js |
| setTextFactor | 875 | 8 | — | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 949 | 4 | — | 0050-number-format.js |
| localeFormat | 956 | 11 | — | 0050-number-format.js |
| groupLike | 974 | 14 | — | 0050-number-format.js |
| applyNumFmt | 989 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 1021 | 14 | — | 0050-number-format.js |
| isDigit | 1035 | 1 | — | 0050-number-format.js |
| ungroupDots | 1041 | 5 | — | 0050-number-format.js |
| unApart | 1049 | 1 | — | 0050-number-format.js |
| toInternal | 1050 | 12 | — | 0050-number-format.js |
| basedPoint | 1063 | 1 | — | 0050-number-format.js |
| toDisplay | 1068 | 1 | — | 0050-number-format.js |
| answerDisplay | 1070 | 1 | — | 0050-number-format.js |
| withSigns | 1071 | 7 | — | 0050-number-format.js |
| displayed | 1078 | 8 | — | 0050-number-format.js |
| mathSource | 1103 | 13 | — | 0050-number-format.js |
| commaMath | 1117 | 17 | — | 0050-number-format.js |
| decSign | 1135 | 1 | — | 0050-number-format.js |
| digitSpaces | 1147 | 27 | — | 0050-number-format.js |
| groupedRun | 1177 | 11 | — | 0050-number-format.js |
| barsProblem | 1191 | 5 | — | 0050-number-format.js |
| formatProblem | 1197 | 37 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1247 | 8 | — | 0060-pro.js |
| proOffered | 1255 | 1 | — | 0060-pro.js |
| hasPro | 1256 | 1 | — | 0060-pro.js |
| proGate | 1327 | 6 | — | 0060-pro.js |
| maxPrecision | 1333 | 1 | — | 0060-pro.js |
| try3dLeft | 1343 | 4 | — | 0060-pro.js |
| can3d | 1347 | 1 | — | 0060-pro.js |
| may3d | 1349 | 1 | — | 0060-pro.js |
| open3dOk | 1351 | 6 | — | 0060-pro.js |
| startTry3d | 1357 | 6 | — | 0060-pro.js |
| endTry3d | 1364 | 7 | — | 0060-pro.js |
| showTry3d | 1371 | 1 | — | 0060-pro.js |
| trycadLeft | 1376 | 1 | — | 0060-pro.js |
| trycadMark | 1380 | 1 | — | 0060-pro.js |
| trycadWasOn | 1381 | 1 | — | 0060-pro.js |
| cadOk | 1382 | 12 | — | 0060-pro.js |
| endTrycad | 1394 | 6 | — | 0060-pro.js |
| left3d | 1402 | 6 | — | 0060-pro.js |
| reviewApi | 1432 | 4 | — | 0060-pro.js |
| reviewRec | 1436 | 1 | — | 0060-pro.js |
| installTime | 1444 | 6 | — | 0060-pro.js |
| reviewWhy | 1451 | 22 | — | 0060-pro.js |
| reviewMoment | 1474 | 6 | — | 0060-pro.js |
| askReview | 1480 | 6 | — | 0060-pro.js |
| reviewNote | 1486 | 1 | — | 0060-pro.js |
| noteUse | 1492 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1497 | 9 | — | 0060-pro.js |
| reviewDone | 1507 | 7 | — | 0060-pro.js |
| decimalsOnly | 1521 | 1 | — | 0060-pro.js |
| withFraction | 1523 | 1 | — | 0060-pro.js |
| optsFor | 1524 | 4 | — | 0060-pro.js |
| addNotes | 1531 | 4 | — | 0060-pro.js |
| exactBeside | 1538 | 4 | — | 0060-pro.js |
| plainerForms | 1542 | 18 | — | 0060-pro.js |
| engineOpts | 1560 | 7 | — | 0060-pro.js |
| timeLimit | 1591 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1609 | 14 | — | 0070-history.js |
| histLineCheck | 1651 | 16 | — | 0070-history.js |
| validAnsNo | 1667 | 1 | — | 0070-history.js |
| histNoOf | 1685 | 1 | — | 0070-history.js |
| numberLines | 1688 | 6 | histNo | 0070-history.js |
| ansSkip | 1703 | 1 | — | 0070-history.js |
| setAnsNos | 1712 | 4 | ansNos | 0070-history.js |
| ansOf | 1718 | 13 | — | 0070-history.js |
| ansFollowHistory | 1733 | 9 | — | 0070-history.js |
| ansOfNow | 1743 | 7 | — | 0070-history.js |
| keepAsAns | 1752 | 15 | — | 0070-history.js |
| ansAgain | 1767 | 22 | ansLater | 0070-history.js |
| ansNowIndex | 1790 | 6 | — | 0070-history.js |
| ansNowAt | 1797 | 6 | — | 0070-history.js |
| toAsk | 1818 | 1 | — | 0070-history.js |
| askUses | 1819 | 16 | — | 0070-history.js |
| saveHistoryNow | 1836 | 1 | — | 0070-history.js |
| trimHistory | 1839 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1898 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1904 | 1 | — | 0080-elements-1.js |
| histUser | 1905 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1906 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1932 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1947 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1958 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1980 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1986 | 5 | — | 0080-elements-1.js |
| pinchBusy | 2005 | 1 | — | 0080-elements-1.js |
| pinchApply | 2008 | 9 | — | 0080-elements-1.js |
| freezeLong | 2021 | 9 | — | 0080-elements-1.js |
| thawLong | 2030 | 1 | — | 0080-elements-1.js |
| bindPinch | 2031 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 2141 | 1 | — | 0080-elements-1.js |
| makeKey | 2180 | 46 | — | 0080-elements-1.js |
| bindPress | 2229 | 25 | — | 0080-elements-1.js |
| openVarPop | 2257 | 12 | — | 0080-elements-1.js |
| placeVarPop | 2269 | 6 | — | 0080-elements-1.js |
| closeVarPop | 2275 | 1 | — | 0080-elements-1.js |
| symPage | 2279 | 23 | — | 0080-elements-1.js |
| symFields | 2303 | 12 | — | 0080-elements-1.js |
| buildKeypad | 2320 | 39 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2366 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2389 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2390 | 12 | — | 0080-elements-1.js |
| foldKeys | 2409 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2425 | 35 | — | 0080-elements-1.js |
| setPage | 2460 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2473 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2486 | 9 | — | 0080-elements-1.js |
| progOn | 2506 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2507 | 4 | — | 0080-elements-1.js |
| progType | 2512 | 7 | — | 0080-elements-1.js |
| progInt | 2520 | 5 | — | 0080-elements-1.js |
| progParts | 2525 | 11 | — | 0080-elements-1.js |
| progBand | 2537 | 10 | progEl | 0080-elements-1.js |
| progSave | 2547 | 1 | — | 0080-elements-1.js |
| rpnClean | 2563 | 10 | — | 0080-elements-1.js |
| rpnItem | 2574 | 8 | — | 0080-elements-1.js |
| rpnLine | 2583 | 1 | — | 0080-elements-1.js |
| rpnFill | 2585 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2592 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2599 | 1 | — | 0080-elements-1.js |
| rpnSave | 2601 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2602 | 1 | — | 0080-elements-1.js |
| rpnKey | 2606 | 7 | — | 0080-elements-1.js |
| rpnArg | 2616 | 14 | — | 0080-elements-1.js |
| rpnWork | 2633 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2643 | 1 | — | 0080-elements-1.js |
| rpnTake | 2644 | 16 | — | 0080-elements-1.js |
| rpnOp | 2660 | 25 | — | 0080-elements-1.js |
| rpnEnter | 2685 | 11 | — | 0080-elements-1.js |
| rpnSwap | 2696 | 11 | — | 0080-elements-1.js |
| rpnDrop | 2707 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2713 | 7 | — | 0080-elements-1.js |
| rpnShown | 2724 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2737 | 29 | rpnEl | 0080-elements-1.js |
| fitRpn | 2766 | 1 | — | 0080-elements-1.js |
| openProgKeys | 2769 | 6 | — | 0080-elements-1.js |
| progRefresh | 2776 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2781 | 37 | — | 0080-elements-1.js |
| offerUndo | 2827 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2832 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2850 | 6 | — | 0080-elements-1.js |
| nfOpts | 2860 | 1 | — | 0080-elements-1.js |
| tgt | 2864 | 1 | — | 0080-elements-1.js |
| boxed | 2864 | 1 | — | 0080-elements-1.js |
| targetChanged | 2867 | 1 | — | 0080-elements-1.js |
| boxSelected | 2869 | 1 | — | 0080-elements-1.js |
| stepOver | 2871 | 1 | — | 0080-elements-1.js |
| insert | 2872 | 34 | — | 0080-elements-1.js |
| naturalKey | 2911 | 17 | — | 0080-elements-1.js |
| naturalMove | 2930 | 11 | — | 0080-elements-1.js |
| mlOn | 2949 | 1 | — | 0080-elements-1.js |
| mlSetup | 2960 | 31 | — | 0080-elements-1.js |
| mlTakeFocus | 2991 | 1 | — | 0080-elements-1.js |
| mlDrawn | 2993 | 1 | — | 0080-elements-1.js |
| mlFromField | 2997 | 22 | — | 0080-elements-1.js |
| mlPlain | 3019 | 5 | — | 0080-elements-1.js |
| mlChanged | 3026 | 9 | — | 0080-elements-1.js |
| mlText | 3035 | 1 | — | 0080-elements-1.js |
| mlKeyboard | 3036 | 2 | — | 0080-elements-1.js |
| mlWords | 3039 | 5 | — | 0080-elements-1.js |
| mlInsert | 3045 | 14 | — | 0080-elements-1.js |
| mlAction | 3060 | 8 | — | 0080-elements-1.js |
| action | 3068 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 3158 | 13 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3277 | 14 | — | 0080-elements-1.js |
| autosize | 3291 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3313 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3320 | 15 | — | 0080-elements-1.js |
| revealX | 3335 | 15 | — | 0080-elements-1.js |
| fitKeyTabs | 3358 | 20 | — | 0085-key-tabs-fit.js |
| lowScreen | 3393 | 1 | — | 0085-key-tabs-fit.js |
| fitLowKeys | 3394 | 19 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3430 | 1 | — | 0086-key-modes.js |
| kmParen | 3432 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3438 | 5 | — | 0086-key-modes.js |
| kmBuild | 3443 | 12 | — | 0086-key-modes.js |
| firstModes | 3456 | 5 | — | 0086-key-modes.js |
| kmTitle | 3461 | 1 | — | 0086-key-modes.js |
| kmChoose | 3462 | 5 | — | 0086-key-modes.js |
| kmSet | 3467 | 4 | — | 0086-key-modes.js |
| kmSync | 3472 | 23 | — | 0086-key-modes.js |
| kmLeave | 3496 | 1 | — | 0086-key-modes.js |
| focusExpr | 3497 | 11 | — | 0090-elements-2.js |
| normalizeJa | 3511 | 9 | — | 0090-elements-2.js |
| normalizeExpr | 3530 | 9 | — | 0090-elements-2.js |
| givenExpr | 3546 | 23 | — | 0090-elements-2.js |
| normalizeField | 3569 | 7 | — | 0090-elements-2.js |
| noteField | 3586 | 9 | — | 0090-elements-2.js |
| stepField | 3595 | 13 | — | 0090-elements-2.js |
| syncTyping | 3610 | 1 | — | 0090-elements-2.js |
| exprChanged | 3611 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3632 | 1 | — | 0090-elements-2.js |
| asRead | 3633 | 1 | — | 0090-elements-2.js |
| treeProblem | 3635 | 23 | — | 0090-elements-2.js |
| isOpen | 3659 | 1 | — | 0090-elements-2.js |
| updateMathView | 3663 | 32 | — | 0090-elements-2.js |
| sameAsNotation | 3696 | 9 | — | 0090-elements-2.js |
| mathMarks | 3708 | 9 | — | 0090-elements-2.js |
| naturalSource | 3721 | 8 | — | 0090-elements-2.js |
| revealAt | 3729 | 10 | — | 0090-elements-2.js |
| revealIn | 3740 | 5 | — | 0090-elements-2.js |
| inputNotes | 3791 | 72 | — | 0090-elements-2.js |
| withNotes | 3865 | 10 | — | 0090-elements-2.js |
| previewFor | 3877 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3902 | 9 | — | 0090-elements-2.js |
| previewRefs | 3914 | 9 | — | 0090-elements-2.js |
| stopPreview | 3925 | 1 | previewAgain | 0090-elements-2.js |
| runPreview | 3926 | 32 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3965 | 17 | — | 0090-elements-2.js |
| resultOf | 3984 | 1 | — | 0090-elements-2.js |
| shownText | 3985 | 6 | — | 0090-elements-2.js |
| displayResult | 3991 | 7 | — | 0090-elements-2.js |
| copyResultText | 4000 | 5 | — | 0090-elements-2.js |
| latexOf | 4008 | 31 | — | 0090-elements-2.js |
| unitsTeX | 4042 | 20 | — | 0090-elements-2.js |
| ungroupText | 4064 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 4070 | 4 | — | 0090-elements-2.js |
| resultText | 4074 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4085 | 40 | — | 0090-elements-2.js |
| supText | 4138 | 1 | — | 0090-elements-2.js |
| topApprox | 4140 | 13 | — | 0090-elements-2.js |
| answerWords | 4156 | 6 | — | 0090-elements-2.js |
| resultLines | 4163 | 7 | — | 0090-elements-2.js |
| hasUnits | 4171 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4177 | 7 | — | 0090-elements-2.js |
| numberNodes | 4187 | 41 | — | 0090-elements-2.js |
| plainInto | 4229 | 14 | — | 0090-elements-2.js |
| groupText | 4249 | 14 | — | 0090-elements-2.js |
| mathWords | 4267 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4331 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4362 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4399 | 7 | — | 0090-elements-2.js |
| showResult | 4406 | 20 | — | 0090-elements-2.js |
| showReply | 4426 | 1 | — | 0090-elements-2.js |
| fitLines | 4429 | 34 | — | 0090-elements-2.js |
| isMathWord | 4466 | 1 | — | 0090-elements-2.js |
| mathResult | 4469 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4680 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4681 | 6 | — | 0090-elements-2.js |
| argName | 4767 | 8 | — | 0090-elements-2.js |
| argNames | 4775 | 1 | — | 0090-elements-2.js |
| kindText | 4776 | 7 | — | 0090-elements-2.js |
| localMessage | 4785 | 16 | — | 0090-elements-2.js |
| sayable | 4809 | 1 | — | 0090-elements-2.js |
| POLE | 4810 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4811 | 1 | — | 0090-elements-2.js |
| typedCall | 4813 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4817 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4828 | 1 | — | 0100-giac-1.js |
| casKind | 4832 | 4 | — | 0100-giac-1.js |
| lateReply | 4836 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4838 | 10 | — | 0100-giac-1.js |
| typedDecimal | 4851 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4852 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4862 | 7 | — | 0100-giac-1.js |
| casHint | 4870 | 13 | — | 0100-giac-1.js |
| casLoad | 4886 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4890 | 9 | — | 0100-giac-1.js |
| casFailText | 4901 | 1 | — | 0100-giac-1.js |
| casPlain | 4908 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4909 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4914 | 6 | — | 0100-giac-1.js |
| casChecks | 4923 | 1 | — | 0100-giac-1.js |
| casSame | 4924 | 1 | — | 0100-giac-1.js |
| casClose | 4924 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4925 | 1 | — | 0100-giac-1.js |
| casCheck | 4925 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4932 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4962 | 21 | — | 0100-giac-1.js |
| casAngled | 4988 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4994 | 16 | — | 0100-giac-1.js |
| casSigned | 5013 | 9 | — | 0100-giac-1.js |
| casTry | 5023 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5171 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5194 | 64 | — | 0100-giac-1.js |
| whyNone | 5259 | 6 | — | 0100-giac-1.js |
| topArgs | 5266 | 10 | — | 0100-giac-1.js |
| orderNote | 5278 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5281 | 1 | — | 0100-giac-1.js |
| engineForm | 5282 | 1 | — | 0100-giac-1.js |
| exactAgain | 5293 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5304 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5342 | 15 | — | 0100-giac-1.js |
| quantityName | 5357 | 1 | — | 0100-giac-1.js |
| dimText | 5359 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5371 | 4 | — | 0100-giac-1.js |
| unitsNamed | 5381 | 11 | — | 0100-giac-1.js |
| targetOf | 5393 | 19 | — | 0100-giac-1.js |
| dimSum | 5413 | 1 | — | 0100-giac-1.js |
| powersOf | 5414 | 1 | — | 0100-giac-1.js |
| sourceOf | 5416 | 17 | — | 0100-giac-1.js |
| KIND_NAME | 5435 | 1 | — | 0100-giac-1.js |
| oneOfKinds | 5436 | 1 | — | 0100-giac-1.js |
| otherKind | 5437 | 1 | — | 0100-giac-1.js |
| nearKind | 5440 | 2 | — | 0100-giac-1.js |
| showUnitLine | 5492 | 25 | — | 0100-giac-1.js |
| showPreview | 5525 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5537 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5538 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5539 | 39 | — | 0100-giac-1.js |
| inchHint | 5581 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5595 | 1 | — | 0100-giac-1.js |
| symbolNote | 5598 | 21 | — | 0100-giac-1.js |
| inNote | 5620 | 4 | — | 0100-giac-1.js |
| inchNote | 5624 | 10 | — | 0100-giac-1.js |
| cutMessage | 5635 | 6 | — | 0100-giac-1.js |
| fieldEnd | 5657 | 1 | — | 0100-giac-1.js |
| fieldStep | 5658 | 1 | — | 0100-giac-1.js |
| later | 5659 | 1 | — | 0100-giac-1.js |
| waits | 5660 | 1 | — | 0100-giac-1.js |
| commit | 5681 | 17 | committing, stopping | 0100-giac-1.js |
| unanswered | 5700 | 7 | — | 0100-giac-1.js |
| exactCame | 5710 | 3 | — | 0100-giac-1.js |
| commitWork | 5713 | 270 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5998 | 1 | — | 0100-giac-1.js |
| keptStale | 5999 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 6003 | 1 | — | 0100-giac-1.js |
| flashRecorded | 6007 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 6017 | 12 | — | 0100-giac-1.js |
| keepLine | 6029 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 6070 | 20 | — | 0100-giac-1.js |
| releaseKept | 6092 | 31 | kept | 0100-giac-1.js |
| keptRoom | 6124 | 1 | — | 0100-giac-1.js |
| keptCut | 6131 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6182 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6207 | 15 | defCount | 0100-giac-1.js |
| saveArgs | 6240 | 16 | — | 0100-giac-1.js |
| definitionKept | 6258 | 23 | — | 0100-giac-1.js |
| definitionMade | 6281 | 11 | — | 0100-giac-1.js |
| setInput | 6292 | 12 | — | 0100-giac-1.js |
| hasAns | 6310 | 1 | — | 0110-giac-2.js |
| ansResolved | 6311 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6332 | 7 | — | 0110-giac-2.js |
| announce | 6364 | 7 | — | 0110-giac-2.js |
| formBoxes | 6397 | 1 | — | 0110-giac-2.js |
| cfRow | 6399 | 1 | — | 0110-giac-2.js |
| cfCol | 6400 | 1 | — | 0110-giac-2.js |
| cfOp | 6401 | 1 | — | 0110-giac-2.js |
| cfBig | 6402 | 1 | — | 0110-giac-2.js |
| cfT | 6403 | 1 | — | 0110-giac-2.js |
| cfLbl | 6404 | 1 | — | 0110-giac-2.js |
| textWidth | 6504 | 1 | — | 0110-giac-2.js |
| cfTeX | 6506 | 1 | — | 0110-giac-2.js |
| renderTeX | 6507 | 4 | — | 0110-giac-2.js |
| scanBox | 6515 | 11 | — | 0110-giac-2.js |
| boxText | 6527 | 5 | — | 0110-giac-2.js |
| asUnknown | 6535 | 5 | — | 0110-giac-2.js |
| formUnknown | 6543 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6545 | 9 | — | 0110-giac-2.js |
| formVar | 6555 | 5 | — | 0110-giac-2.js |
| formValue | 6560 | 10 | — | 0110-giac-2.js |
| eqNames | 6571 | 4 | — | 0110-giac-2.js |
| countEq | 6575 | 1 | — | 0110-giac-2.js |
| formProblems | 6577 | 36 | — | 0110-giac-2.js |
| formMissing | 6614 | 9 | — | 0110-giac-2.js |
| openForm | 6624 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6747 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6809 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6833 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6883 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6887 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6922 | 7 | — | 0110-giac-2.js |
| showCellPos | 6929 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6934 | 27 | — | 0110-giac-2.js |
| equationsLayout | 6963 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6973 | 1 | — | 0110-giac-2.js |
| buildEquations | 6974 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 7008 | 2 | — | 0110-giac-2.js |
| removeEquation | 7010 | 10 | — | 0110-giac-2.js |
| eqVarNames | 7021 | 6 | — | 0110-giac-2.js |
| eqSide | 7028 | 5 | — | 0110-giac-2.js |
| solveExpr | 7033 | 13 | — | 0110-giac-2.js |
| matrixProblem | 7047 | 4 | — | 0110-giac-2.js |
| closeForm | 7051 | 11 | editTarget | 0110-giac-2.js |
| formNext | 7063 | 4 | — | 0110-giac-2.js |
| focusBox | 7070 | 8 | editTarget | 0110-giac-2.js |
| formMove | 7079 | 11 | — | 0110-giac-2.js |
| formEnter | 7093 | 17 | — | 0110-giac-2.js |
| formChanged | 7110 | 68 | — | 0110-giac-2.js |
| revealResult | 7182 | 14 | — | 0110-giac-2.js |
| formInsert | 7197 | 17 | — | 0110-giac-2.js |
| formCalculate | 7214 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7247 | 8 | — | 0110-giac-2.js |
| formRestore | 7255 | 8 | — | 0110-giac-2.js |
| formRemember | 7264 | 19 | — | 0110-giac-2.js |
| keepDraft | 7286 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7291 | 5 | — | 0110-giac-2.js |
| formStep | 7297 | 14 | — | 0110-giac-2.js |
| formClear | 7311 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7322 | 23 | — | 0110-giac-2.js |
| matrixCells | 7346 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7356 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7369 | 8 | — | 0110-giac-2.js |
| tableIn | 7386 | 18 | — | 0110-giac-2.js |
| splitRow | 7404 | 1 | — | 0110-giac-2.js |
| pasteValue | 7420 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7428 | 10 | — | 0110-giac-2.js |
| pastedValues | 7439 | 7 | — | 0110-giac-2.js |
| pastedCells | 7447 | 8 | — | 0110-giac-2.js |
| pasteText | 7457 | 6 | — | 0110-giac-2.js |
| clipApi | 7466 | 1 | — | 0110-giac-2.js |
| clipShow | 7469 | 4 | — | 0110-giac-2.js |
| clipLook | 7473 | 8 | — | 0110-giac-2.js |
| clipPaste | 7481 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7494 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7563 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7572 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7601 | 27 | — | 0110-giac-2.js |
| parseBlock | 7629 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7643 | 21 | — | 0110-giac-2.js |
| formPaste | 7664 | 28 | — | 0110-giac-2.js |
| splitTop | 7694 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7705 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7748 | 9 | — | 0110-giac-2.js |
| hasX | 7763 | 1 | — | 0110-giac-2.js |
| r6 | 7764 | 1 | — | 0110-giac-2.js |
| eqVars | 7765 | 4 | — | 0110-giac-2.js |
| formGraphable | 7769 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7789 | 12 | — | 0110-giac-2.js |
| around | 7801 | 1 | — | 0110-giac-2.js |
| pairText | 7802 | 1 | — | 0110-giac-2.js |
| formGraph | 7803 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7887 | 11 | — | 0120-giac-3.js |
| plotSystem | 7899 | 15 | — | 0120-giac-3.js |
| matrixRows | 7925 | 15 | — | 0120-giac-3.js |
| graphRoute | 7940 | 39 | — | 0120-giac-3.js |
| graphOf | 7979 | 23 | — | 0120-giac-3.js |
| graphLabel | 8003 | 2 | — | 0120-giac-3.js |
| plottable | 8010 | 3 | — | 0120-giac-3.js |
| updateNextBox | 8019 | 1 | — | 0120-giac-3.js |
| beforeClose | 8021 | 4 | — | 0120-giac-3.js |
| selectBox | 8027 | 17 | — | 0120-giac-3.js |
| firstPart | 8046 | 1 | — | 0120-giac-3.js |
| referenceParts | 8060 | 1 | — | 0120-giac-3.js |
| referenceText | 8061 | 1 | — | 0120-giac-3.js |
| replaceRefs | 8062 | 1 | — | 0120-giac-3.js |
| lineRefs | 8064 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 8065 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 8092 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8114 | 1 | — | 0120-giac-3.js |
| asValue | 8117 | 1 | — | 0120-giac-3.js |
| refsPut | 8119 | 23 | — | 0120-giac-3.js |
| putAns | 8148 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8159 | 1 | — | 0120-giac-3.js |
| isOwnName | 8170 | 1 | — | 0120-giac-3.js |
| ansApart | 8171 | 1 | — | 0120-giac-3.js |
| ansFixed | 8172 | 12 | — | 0120-giac-3.js |
| ansNot | 8184 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8198 | 1 | — | 0120-giac-3.js |
| hasConstant | 8231 | 4 | — | 0120-giac-3.js |
| rowValue | 8236 | 9 | — | 0120-giac-3.js |
| insertText | 8249 | 1 | — | 0120-giac-3.js |
| wrapValue | 8250 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8253 | 7 | — | 0120-giac-3.js |
| roundHowText | 8261 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8267 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8273 | 1 | — | 0120-giac-3.js |
| sureZeros | 8278 | 5 | — | 0120-giac-3.js |
| farFrom | 8284 | 8 | — | 0120-giac-3.js |
| halfUlp | 8293 | 1 | — | 0120-giac-3.js |
| keptValue | 8301 | 10 | — | 0120-giac-3.js |
| applyUnc | 8313 | 1 | — | 0120-giac-3.js |
| settlePM | 8318 | 1 | — | 0120-giac-3.js |
| settleUnc | 8323 | 23 | — | 0120-giac-3.js |
| pmRight | 8363 | 1 | — | 0120-giac-3.js |
| lossKind | 8364 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8379 | 1 | — | 0120-giac-3.js |
| lossFound | 8383 | 18 | — | 0120-giac-3.js |
| settleLoss | 8403 | 35 | — | 0120-giac-3.js |
| lossPreview | 8440 | 6 | — | 0120-giac-3.js |
| decParts | 8448 | 1 | — | 0120-giac-3.js |
| sigDigits | 8450 | 1 | — | 0120-giac-3.js |
| roundSig | 8452 | 1 | — | 0120-giac-3.js |
| decAgree | 8454 | 1 | — | 0120-giac-3.js |
| curPrecision | 8456 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8460 | 1 | — | 0120-giac-3.js |
| ansBack | 8476 | 10 | ansLater | 0120-giac-3.js |
| isSure | 8494 | 1 | — | 0120-giac-3.js |
| bigGet | 8500 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8503 | 1 | — | 0120-giac-3.js |
| bigTried | 8504 | 1 | — | 0120-giac-3.js |
| hpGet | 8505 | 1 | — | 0120-giac-3.js |
| selUnc | 8509 | 5 | — | 0120-giac-3.js |
| lineUsable | 8515 | 1 | — | 0120-giac-3.js |
| refApprox | 8517 | 7 | — | 0120-giac-3.js |
| refineRefs | 8528 | 36 | — | 0120-giac-3.js |
| askExact | 8574 | 8 | — | 0120-giac-3.js |
| askValue | 8582 | 12 | — | 0120-giac-3.js |
| sameAsShown | 8596 | 23 | — | 0120-giac-3.js |
| knowSure | 8621 | 26 | — | 0120-giac-3.js |
| sureRefs | 8648 | 6 | — | 0120-giac-3.js |
| lineAgain | 8659 | 1 | — | 0120-giac-3.js |
| ungrouped | 8660 | 1 | — | 0120-giac-3.js |
| bigExact | 8661 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8702 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8714 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8720 | 4 | — | 0120-giac-3.js |
| insertResult | 8725 | 37 | tapRef | 0120-giac-3.js |
| addTapMark | 8764 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8773 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8775 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8781 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8782 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8790 | 1 | — | 0120-giac-3.js |
| renderHistory | 8798 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8837 | 4 | — | 0120-giac-3.js |
| drawOlder | 8841 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8856 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8860 | 12 | — | 0120-giac-3.js |
| historyItem | 8873 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8936 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8962 | 16 | — | 0120-giac-3.js |
| oneItems | 8985 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8986 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8987 | 11 | — | 0120-giac-3.js |
| oneLines | 8998 | 14 | — | 0120-giac-3.js |
| edgeFade | 9014 | 6 | — | 0120-giac-3.js |
| fadeSel | 9024 | 1 | — | 0120-giac-3.js |
| fadesIn | 9025 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 9038 | 9 | — | 0120-giac-3.js |
| bindLongPress | 9050 | 27 | — | 0120-giac-3.js |
| placeNumbers | 9081 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 9133 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9134 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9142 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9177 | 1 | — | 0120-giac-3.js |
| historyMenu | 9178 | 93 | — | 0120-giac-3.js |
| functionOfX | 9274 | 8 | — | 0120-giac-3.js |
| outerParens | 9283 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9302 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9361 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9371 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9381 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 9394 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9399 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 9411 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9413 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9426 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9429 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9449 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9455 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9456 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9463 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9493 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9494 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9498 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9516 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9634 | 41 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9682 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9873 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9935 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9970 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9991 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 11105 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11119 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11122 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11128 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11129 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11146 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11150 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11151 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11163 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11173 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11235 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11275 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11408 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11450 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11457 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11458 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11470 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11471 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11472 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11473 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11479 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11505 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11519 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11526 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11542 | 62 | — | 0150-a-line-of-the.js |
| liveCell | 11611 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11653 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11662 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11671 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11680 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11690 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11706 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11714 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11720 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11736 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11741 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11753 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11754 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11756 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11759 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11765 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11778 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11779 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11781 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11788 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11806 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11817 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11822 | 17 | — | 0150-a-line-of-the.js |
| ownAns | 11843 | 9 | — | 0150-a-line-of-the.js |
| heldFor | 11853 | 6 | — | 0150-a-line-of-the.js |
| memValue | 11863 | 6 | — | 0150-a-line-of-the.js |
| memPut | 11870 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 11878 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11879 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 11928 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11932 | 10 | — | 0150-a-line-of-the.js |
| recalcNamed | 11942 | 44 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11991 | 14 | — | 0150-a-line-of-the.js |
| defAbove | 12009 | 1 | — | 0150-a-line-of-the.js |
| usedNames | 12010 | 1 | — | 0150-a-line-of-the.js |
| namesOf | 12011 | 1 | — | 0150-a-line-of-the.js |
| isFunction | 12012 | 1 | — | 0150-a-line-of-the.js |
| usedInDef | 12015 | 4 | — | 0150-a-line-of-the.js |
| namesAt | 12020 | 6 | — | 0150-a-line-of-the.js |
| namesPast | 12027 | 1 | — | 0150-a-line-of-the.js |
| giveLine | 12030 | 13 | — | 0150-a-line-of-the.js |
| giveNames | 12043 | 1 | — | 0150-a-line-of-the.js |
| namesBack | 12045 | 7 | — | 0150-a-line-of-the.js |
| editDependents | 12056 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 12064 | 25 | — | 0150-a-line-of-the.js |
| isAnsNow | 12092 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 12094 | 14 | — | 0150-a-line-of-the.js |
| redrawEntries | 12108 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 12124 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12158 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12172 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12179 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12180 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12192 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12197 | 161 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12359 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12369 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12387 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12396 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12417 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12423 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12444 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12450 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12460 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12475 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12507 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12512 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12551 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12581 | 4 | — | 0150-a-line-of-the.js |
| layers | 12585 | 17 | — | 0150-a-line-of-the.js |
| panel | 12604 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12649 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12724 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12732 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 12749 | 50 | — | 0150-a-line-of-the.js |
| openRates | 12800 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 12830 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 12857 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 12862 | 14 | — | 0160-examples.js |
| runStarter | 12876 | 6 | nextOpts | 0160-examples.js |
| inRadians | 12886 | 1 | — | 0160-examples.js |
| useExample | 13028 | 4 | — | 0160-examples.js |
| openExamples | 13032 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 13068 | 8 | — | 0170-catalogs.js |
| readCatalog | 13076 | 32 | — | 0170-catalogs.js |
| addPrefixed | 13130 | 8 | — | 0170-catalogs.js |
| addCurrencies | 13138 | 7 | — | 0170-catalogs.js |
| catName | 13186 | 1 | — | 0170-catalogs.js |
| openCatalog | 13348 | 68 | — | 0170-catalogs.js |
| localName | 13421 | 8 | — | 0170-catalogs.js |
| catalogRow | 13429 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13469 | 6 | — | 0170-catalogs.js |
| argSep | 13477 | 1 | — | 0170-catalogs.js |
| syntaxText | 13478 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13489 | 4 | — | 0170-catalogs.js |
| useItem | 13493 | 5 | — | 0170-catalogs.js |
| unitText | 13536 | 5 | — | 0170-catalogs.js |
| loadSugData | 13541 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13548 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13576 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13592 | 15 | — | 0170-catalogs.js |
| unitsIn | 13609 | 14 | — | 0170-catalogs.js |
| unitNote | 13623 | 1 | — | 0170-catalogs.js |
| conversionChips | 13653 | 13 | — | 0170-catalogs.js |
| nameChips | 13668 | 40 | — | 0170-catalogs.js |
| unitCategory | 13709 | 4 | — | 0170-catalogs.js |
| showSuggest | 13713 | 11 | — | 0170-catalogs.js |
| applySuggest | 13725 | 22 | — | 0170-catalogs.js |
| ARG_WORDS | 13752 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 13794 | 62 | — | 0170-catalogs.js |
| argContext | 13862 | 18 | — | 0170-catalogs.js |
| updateArgHint | 13880 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 13917 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 13949 | 1 | — | 0180-plot.js |
| topParts | 13951 | 12 | — | 0180-plot.js |
| topEquals | 13964 | 9 | — | 0180-plot.js |
| polarText | 13974 | 1 | — | 0180-plot.js |
| lineItems | 13976 | 28 | — | 0180-plot.js |
| equal2dKey | 14008 | 1 | — | 0180-plot.js |
| equal2dFor | 14009 | 9 | — | 0180-plot.js |
| plotItems | 14018 | 7 | — | 0180-plot.js |
| itemDefines | 14028 | 1 | — | 0180-plot.js |
| boxKind | 14043 | 1 | — | 0180-plot.js |
| tRange | 14045 | 1 | — | 0180-plot.js |
| sampleCurve | 14047 | 28 | — | 0180-plot.js |
| marchCells | 14077 | 48 | — | 0180-plot.js |
| gridAxis | 14125 | 1 | — | 0180-plot.js |
| computeImplicit | 14127 | 50 | — | 0180-plot.js |
| implicitWindow | 14178 | 8 | — | 0180-plot.js |
| shownExpr | 14189 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14201 | 1 | — | 0190-sliders.js |
| fkLetters | 14204 | 4 | — | 0190-sliders.js |
| sliderLetters | 14208 | 10 | — | 0190-sliders.js |
| withSliders | 14219 | 4 | — | 0190-sliders.js |
| sliderOf | 14226 | 9 | — | 0190-sliders.js |
| sliderSet | 14235 | 5 | — | 0190-sliders.js |
| sliderValues | 14240 | 5 | — | 0190-sliders.js |
| sliderShown | 14245 | 1 | — | 0190-sliders.js |
| sliderBox | 14248 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14376 | 22 | — | 0190-sliders.js |
| sliderGif | 14400 | 39 | — | 0190-sliders.js |
| frameWithBand | 14440 | 12 | — | 0190-sliders.js |
| closedCurve | 14454 | 6 | — | 0190-sliders.js |
| selfCrossings | 14466 | 35 | — | 0190-sliders.js |
| crossesItself | 14501 | 40 | — | 0190-sliders.js |
| polarCover | 14550 | 42 | — | 0190-sliders.js |
| overlapShare | 14592 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14632 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14663 | 1 | — | 0190-sliders.js |
| curveValue | 14664 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 14685 | 23 | — | 0190-sliders.js |
| computeCurves | 14708 | 12 | — | 0190-sliders.js |
| curvesBox | 14721 | 8 | — | 0190-sliders.js |
| drawCurves | 14729 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 14749 | 10 | — | 0190-sliders.js |
| openPlot | 14759 | 213 | — | 0190-sliders.js |
| openPlotWith | 14980 | 30 | — | 0190-sliders.js |
| askEngine | 15015 | 4 | — | 0190-sliders.js |
| askNumber | 15024 | 4 | — | 0190-sliders.js |
| askText | 15030 | 1 | — | 0190-sliders.js |
| withoutC | 15034 | 8 | — | 0190-sliders.js |
| applyPending | 15043 | 45 | — | 0190-sliders.js |
| compute | 15088 | 98 | — | 0190-sliders.js |
| autoView | 15186 | 50 | — | 0190-sliders.js |
| ctlRoom | 15237 | 4 | — | 0190-sliders.js |
| withoutRoom | 15242 | 5 | — | 0190-sliders.js |
| gifRoom | 15248 | 5 | — | 0190-sliders.js |
| niceStep | 15253 | 6 | — | 0190-sliders.js |
| fmt | 15260 | 7 | — | 0190-sliders.js |
| gridValues | 15269 | 8 | — | 0190-sliders.js |
| viewOk | 15278 | 4 | — | 0190-sliders.js |
| draw | 15282 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15393 | 27 | — | 0190-sliders.js |
| shortValue | 15422 | 10 | — | 0190-sliders.js |
| zoom | 15432 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15463 | 134 | — | 0190-sliders.js |
| showPoint | 15597 | 22 | — | 0190-sliders.js |
| setItems | 15620 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15652 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 15700 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 15701 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 15706 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 15722 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 15726 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 15727 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 15742 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 15771 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 15781 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 15806 | 51 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 15867 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 15872 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 15873 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 15875 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 15879 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 15890 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 15901 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 15911 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 15937 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 15955 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 15979 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 15991 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 16000 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 16003 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 16005 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 16013 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 16033 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 16056 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 16064 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 16066 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 16080 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 16106 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 16108 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 16114 | 15 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 16129 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16137 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16139 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16159 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16182 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16188 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16195 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16217 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16248 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16254 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16264 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16296 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16316 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16318 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16328 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16346 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16354 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16361 | 14 | — | 0220-only-where-the-functions.js |
| intersectParts | 16378 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16390 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16403 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16405 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16410 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16416 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16417 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16419 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16420 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16427 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16437 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16445 | 50 | — | 0220-only-where-the-functions.js |
| arcByValues | 16497 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16502 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16510 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16525 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16557 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 16626 | 65 | — | 0230-area.js |
| syncAreaBox | 16692 | 8 | — | 0230-area.js |
| setAreaOpen | 16702 | 11 | — | 0230-area.js |
| revToggled | 16715 | 11 | — | 0230-area.js |
| revFailed | 16734 | 6 | — | 0230-area.js |
| revLit | 16740 | 1 | — | 0230-area.js |
| revTo3d | 16741 | 25 | — | 0230-area.js |
| revHint | 16768 | 13 | — | 0230-area.js |
| revReady | 16783 | 7 | — | 0230-area.js |
| buildShapes | 16794 | 27 | — | 0230-area.js |
| buildShapes2d | 16821 | 1 | — | 0230-area.js |
| drawShape2d | 16824 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 16836 | 23 | — | 0230-area.js |
| areaG | 16859 | 1 | — | 0230-area.js |
| areaTyped | 16863 | 1 | — | 0230-area.js |
| areaPairChanged | 16864 | 69 | — | 0230-area.js |
| areaEdgeMoved | 16936 | 16 | — | 0230-area.js |
| findCrossings | 16956 | 44 | — | 0230-area.js |
| crossingsOver | 17003 | 12 | — | 0230-area.js |
| niceNumber | 17017 | 14 | — | 0230-area.js |
| short | 17031 | 1 | — | 0230-area.js |
| splitRoots | 17033 | 8 | — | 0230-area.js |
| computeArea | 17044 | 12 | — | 0230-area.js |
| areaNotDrawn | 17057 | 10 | — | 0230-area.js |
| areaKey | 17068 | 4 | — | 0230-area.js |
| showAreaMode | 17072 | 7 | — | 0230-area.js |
| setAreaMode | 17079 | 11 | — | 0230-area.js |
| revealArea | 17091 | 9 | — | 0230-area.js |
| computeAreaOnly | 17101 | 95 | — | 0230-area.js |
| seriesY | 17198 | 11 | — | 0230-area.js |
| drawArea | 17209 | 88 | — | 0230-area.js |
| fmtK | 17298 | 5 | — | 0230-area.js |
| revState | 17304 | 4 | — | 0230-area.js |
| revUndoable | 17308 | 12 | — | 0230-area.js |
| revRestore | 17320 | 7 | — | 0230-area.js |
| revOpen | 17328 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17347 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17348 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17350 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17355 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17367 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17370 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17383 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17398 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17447 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17454 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17461 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17472 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17495 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17516 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17530 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17540 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17544 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 17599 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 17601 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 17747 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 17774 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 17865 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 18011 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 18043 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 18056 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 18072 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 18073 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 18075 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 18087 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 18100 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 18107 | 4 | — | 0240-solids-of-revolution.js |
| radText | 18111 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18122 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18328 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18345 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18511 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18529 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18532 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18556 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18576 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18583 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 18608 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 18621 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 18687 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 18800 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 18835 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 18848 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 18878 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 18900 | 1 | — | 0260-volume.js |
| shapeTo3d | 18902 | 7 | — | 0260-volume.js |
| buildVolume3d | 18909 | 146 | — | 0260-volume.js |
| volumeAuto | 19057 | 10 | — | 0260-volume.js |
| volumeAndSurface | 19069 | 7 | — | 0260-volume.js |
| drawSphere | 19078 | 26 | — | 0260-volume.js |
| clearVolume | 19105 | 8 | — | 0260-volume.js |
| setVolumeShade | 19115 | 15 | — | 0260-volume.js |
| solidNow | 19138 | 7 | — | 0260-volume.js |
| showSolidValues | 19145 | 17 | — | 0260-volume.js |
| solidRefresh | 19163 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19168 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19175 | 30 | — | 0260-volume.js |
| volumeSetup | 19206 | 10 | — | 0260-volume.js |
| realRegion | 19226 | 10 | — | 0260-volume.js |
| findRealRegion | 19236 | 58 | — | 0260-volume.js |
| signChanges | 19295 | 9 | — | 0260-volume.js |
| polar | 19304 | 1 | — | 0260-volume.js |
| regionExpr | 19307 | 6 | — | 0260-volume.js |
| regionNumeric | 19315 | 10 | — | 0260-volume.js |
| regionDigits | 19326 | 1 | — | 0260-volume.js |
| regionExact | 19332 | 1 | — | 0260-volume.js |
| regionIntegral | 19335 | 8 | — | 0260-volume.js |
| aboutValue | 19344 | 1 | — | 0260-volume.js |
| computeVolume | 19347 | 32 | — | 0260-volume.js |
| encOffer | 19382 | 9 | — | 0260-volume.js |
| computeSurface | 19393 | 71 | — | 0260-volume.js |
| encD | 19487 | 1 | — | 0260-volume.js |
| encGrid | 19489 | 5 | — | 0260-volume.js |
| encParts | 19495 | 22 | — | 0260-volume.js |
| encEdge | 19519 | 14 | — | 0260-volume.js |
| nearSimples | 19534 | 12 | — | 0260-volume.js |
| nearSimple | 19546 | 1 | — | 0260-volume.js |
| shiftSq | 19548 | 1 | — | 0260-volume.js |
| encValues | 19550 | 1 | — | 0260-volume.js |
| encRound | 19552 | 39 | — | 0260-volume.js |
| encRect | 19593 | 33 | — | 0260-volume.js |
| encSum | 19628 | 28 | — | 0260-volume.js |
| encNumeric | 19658 | 6 | — | 0260-volume.js |
| encText | 19665 | 12 | — | 0260-volume.js |
| encExpr | 19679 | 13 | — | 0260-volume.js |
| encIntegral | 19694 | 20 | — | 0260-volume.js |
| encRegion | 19717 | 34 | — | 0260-volume.js |
| computeEnclosed | 19752 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 19842 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 19843 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 19856 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 19868 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 19889 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 19891 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 19991 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 20064 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 20081 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 20081 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 20083 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 20091 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 20106 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 20114 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20120 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20155 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20165 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20177 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20261 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20267 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20276 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20355 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20357 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20366 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20391 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20422 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20488 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20508 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20521 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20532 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20533 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20539 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20597 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 20598 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 20598 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 20599 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 20600 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 20601 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 20602 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 20639 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 20653 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 20654 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 20660 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 20684 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 20693 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 20728 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 20735 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 20738 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 20745 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 20763 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 20770 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 20798 | 6 | — | 0290-3d-plot-1.js |
| viridis | 20805 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 20810 | 1 | — | 0290-3d-plot-1.js |
| build3d | 20811 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 21001 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 21014 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 21064 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 21072 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 21088 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21122 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21140 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21141 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21148 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21154 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21166 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21171 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21186 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21205 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21226 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21276 | 10 | — | 0290-3d-plot-1.js |
| labText | 21287 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21290 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21291 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21302 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21317 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21322 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21341 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21356 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21385 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21387 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21389 | 1 | — | 0290-3d-plot-1.js |
| digits | 21391 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21401 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21405 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21412 | 29 | — | 0290-3d-plot-1.js |
| digText | 21442 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21451 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21453 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21455 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21459 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21471 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21551 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21560 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21576 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21583 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 21756 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 21783 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 21812 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 21833 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 21845 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 21858 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 21871 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 21929 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 21932 | 12 | — | 0290-3d-plot-1.js |
| specRims | 21961 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 22039 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 22070 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 22111 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22156 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22163 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22169 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22178 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22183 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22189 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22190 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22191 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22195 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22196 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22197 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22205 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22257 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22281 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22338 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22368 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22401 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22425 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22432 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22491 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22498 | 177 | — | 0300-3d-plot-2.js |
| matLook | 22709 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 22728 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 22771 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 22774 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 22775 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 22777 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 22781 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 22787 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 22902 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 22951 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 22971 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 23106 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23119 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23176 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23297 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23462 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23505 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 23706 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 23727 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 23729 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 23740 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 23759 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 23790 | 1 | — | 0310-3d-plot-3.js |
| pp | 23792 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 23795 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 23802 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 23812 | 5 | — | 0310-3d-plot-3.js |
| earClip | 23819 | 32 | — | 0310-3d-plot-3.js |
| revolve | 23857 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 23897 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 23905 | 5 | — | 0310-3d-plot-3.js |
| extrude | 23912 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 23942 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 23944 | 5 | — | 0310-3d-plot-3.js |
| headPts | 23951 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 23968 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 23982 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 24057 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24172 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24242 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24271 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24324 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24349 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24408 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24420 | 251 | — | 0310-3d-plot-3.js |
| modelData | 24672 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 24676 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25463 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25476 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25497 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25528 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 25748 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 25749 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 25751 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 25760 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 25761 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 25763 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 25766 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 25767 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 25773 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 25784 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 25785 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 25798 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 25831 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 25845 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 25865 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 25888 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 25912 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 25932 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 25949 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 25954 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 25960 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 25974 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 25975 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 25992 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 26018 | 8 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 26029 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 26053 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 26066 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 26093 | 533 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 26636 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 26642 | 1 | — | 0340-solid-from-a-profile.js |
| pfRises | 26646 | 1 | — | 0340-solid-from-a-profile.js |
| pfDec | 26647 | 1 | — | 0340-solid-from-a-profile.js |
| pfFrom | 26648 | 5 | — | 0340-solid-from-a-profile.js |
| pfPoints | 26654 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 26673 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 26731 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 26735 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 26741 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 26749 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 26762 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 26967 | 50 | sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 27024 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 27027 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 27030 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 27031 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 27032 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 27058 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 27065 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 27077 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 27086 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 27106 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27129 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27135 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27139 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27158 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27196 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27240 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27274 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27276 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27277 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27283 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27285 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27297 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27310 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27322 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27333 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27352 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27365 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27387 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27394 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27406 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27411 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27456 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27484 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27499 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27547 | 247 | — | 0370-volume-from-measured-values.js |
| showSphere | 27795 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 27820 | 14 | — | 0380-user-definitions.js |
| noteNames | 27835 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 27854 | 8 | — | 0380-user-definitions.js |
| noArgument | 27863 | 1 | — | 0380-user-definitions.js |
| savedForm | 27865 | 5 | — | 0380-user-definitions.js |
| defineAgain | 27870 | 30 | — | 0380-user-definitions.js |
| renameDef | 27904 | 9 | — | 0380-user-definitions.js |
| keepSaved | 27915 | 5 | — | 0380-user-definitions.js |
| defsNow | 27953 | 4 | — | 0380-user-definitions.js |
| definitionBack | 27959 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 27975 | 1 | — | 0380-user-definitions.js |
| openDefs | 27976 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 28131 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 28139 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 28158 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28186 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28196 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28197 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 28206 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 28217 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 28227 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 28271 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28292 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28304 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28317 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28330 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28331 | 28 | — | 0400-history-search-selection.js |
| selKey | 28364 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28365 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28389 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28414 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28422 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28451 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 28459 | 12 | — | 0400-history-search-selection.js |
| selMore | 28471 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 28544 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28549 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 28561 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 28562 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 28578 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 28587 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 28617 | 12 | — | 0410-memory-keys.js |
| memDecimal | 28631 | 7 | — | 0410-memory-keys.js |
| showMemory | 28638 | 10 | — | 0410-memory-keys.js |
| memOp | 28654 | 18 | memory | 0410-memory-keys.js |
| unitNow | 28673 | 1 | — | 0410-memory-keys.js |
| memRecall | 28682 | 3 | — | 0410-memory-keys.js |
| memAdd | 28687 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_231 | 28757 | 14 | — | 0420-what-is-new.js |
| NEWS_23 | 28771 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 28788 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 28793 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 28810 | 9 | — | 0420-what-is-new.js |
| newsOlder | 28820 | 5 | — | 0420-what-is-new.js |
| CARDS | 28827 | 7 | — | 0420-what-is-new.js |
| tryTextbook | 28835 | 5 | — | 0420-what-is-new.js |
| closeNews | 28842 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 28843 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 28887 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 28910 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 28911 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 28914 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 28925 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 28927 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 28956 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 28966 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 28971 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 28980 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 29030 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 29032 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 29048 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 29058 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 29068 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 29076 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 29078 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 29099 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 29121 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 29139 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 29148 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 29165 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 29168 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 29174 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 29183 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 29193 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 29204 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29229 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29233 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29240 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29261 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29262 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29276 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29282 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29288 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29303 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29407 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29414 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 29442 | 4 | — | 0440-everyday-calculations.js |
| readBox | 29448 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 29457 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 29464 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 29471 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 29473 | 1 | — | 0440-everyday-calculations.js |
| decOf | 29479 | 3 | — | 0440-everyday-calculations.js |
| decShown | 29484 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 29489 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 29490 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 29491 | 7 | — | 0440-everyday-calculations.js |
| numBox | 29500 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 29505 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 29516 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 29523 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 29547 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 29550 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 29567 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 29598 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 29605 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 29608 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 29611 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 29615 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 29626 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 29645 | 220 | — | 0440-everyday-calculations.js |
| showTable | 29867 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 29884 | 1 | — | 0440-everyday-calculations.js |
| csvText | 29886 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 29894 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 29898 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 29905 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 29914 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 29921 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 29928 | 14 | — | 0440-everyday-calculations.js |
| ROUNDING | 29951 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 29952 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 29956 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 29968 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 29982 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 30044 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 30077 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 30164 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 30177 | 32 | — | 0440-everyday-calculations.js |
| fxOf | 30214 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 30216 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30218 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30221 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30228 | 1 | — | 0440-everyday-calculations.js |
| grown | 30231 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30233 | 76 | — | 0440-everyday-calculations.js |
| yearLabel | 30312 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30314 | 33 | — | 0440-everyday-calculations.js |
| investLine | 30353 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 30360 | 1 | — | 0445-everyday-calculations-2.js |
| money | 30362 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 30363 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 30365 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 30365 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 30367 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 30369 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 30372 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 30376 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 30376 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 30378 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 30379 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 30380 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 30382 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 30384 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 30397 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 30401 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 30402 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 30406 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 30465 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 30475 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 30485 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 30583 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 30657 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 30706 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 30783 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 30827 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 30837 | 56 | — | 0445-everyday-calculations-2.js |
| eraOf | 30897 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 30904 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 30906 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 30926 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 30927 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 30928 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 30930 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 30933 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 30934 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 30980 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 30995 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 30999 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 31005 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 31011 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 31058 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 31074 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 31076 | 5 | — | 0460-statistics-1.js |
| statNum | 31082 | 12 | — | 0460-statistics-1.js |
| statNumAll | 31097 | 5 | — | 0460-statistics-1.js |
| statVal | 31106 | 4 | — | 0460-statistics-1.js |
| statPlain | 31118 | 3 | — | 0460-statistics-1.js |
| statTextTo | 31129 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 31141 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 31153 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 31166 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 31173 | 4 | — | 0460-statistics-1.js |
| statMedian | 31183 | 1 | — | 0460-statistics-1.js |
| statSum | 31187 | 5 | — | 0460-statistics-1.js |
| statOne | 31193 | 17 | — | 0460-statistics-1.js |
| allSame | 31213 | 1 | — | 0460-statistics-1.js |
| statLine | 31216 | 17 | — | 0460-statistics-1.js |
| statR2 | 31235 | 10 | — | 0460-statistics-1.js |
| statModels | 31246 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 31363 | 5 | — | 0460-statistics-1.js |
| noteAmount | 31377 | 1 | — | 0460-statistics-1.js |
| notePut | 31378 | 1 | — | 0460-statistics-1.js |
| noteSum | 31379 | 1 | — | 0460-statistics-1.js |
| noteExpand | 31380 | 21 | — | 0460-statistics-1.js |
| slipKey | 31429 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 31431 | 155 | — | 0460-statistics-1.js |
| importDecode | 31601 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 31619 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 31640 | 7 | — | 0460-statistics-1.js |
| importParse | 31648 | 33 | — | 0460-statistics-1.js |
| importFailText | 31681 | 11 | — | 0460-statistics-1.js |
| messageSheet | 31694 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 31709 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 31785 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 31809 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 31815 | 2 | — | 0460-statistics-1.js |
| noteWord | 31819 | 1 | — | 0460-statistics-1.js |
| noteUses | 31821 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 31835 | 684 | statImport | 0460-statistics-1.js |
| statLgamma | 32524 | 9 | — | 0470-statistics-2.js |
| DISTS | 32534 | 7 | — | 0470-statistics-2.js |
| distCheck | 32543 | 7 | — | 0470-statistics-2.js |
| distPdf | 32551 | 14 | — | 0470-statistics-2.js |
| distMoments | 32586 | 7 | — | 0470-statistics-2.js |
| distRange | 32593 | 8 | — | 0470-statistics-2.js |
| distExpr | 32607 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 32624 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 32667 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 32695 | 15 | — | 0470-statistics-2.js |
| niceTicks | 32711 | 8 | — | 0470-statistics-2.js |
| tickNum | 32719 | 1 | — | 0470-statistics-2.js |
| binStep | 32723 | 10 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 32734 | 1 | — | 0470-statistics-2.js |
| fitLocked | 32736 | 1 | — | 0470-statistics-2.js |
| statsNow | 32742 | 1 | — | 0470-statistics-2.js |
| statsWith | 32749 | 7 | — | 0470-statistics-2.js |
| statOneDec | 32761 | 20 | — | 0470-statistics-2.js |
| statSqrt | 32784 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 32798 | 747 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 33549 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 33555 | 5 | — | 0470-statistics-2.js |
| unitKind | 33570 | 1 | — | 0470-statistics-2.js |
| convUnits | 33573 | 1 | — | 0470-statistics-2.js |
| unitShort | 33575 | 1 | — | 0470-statistics-2.js |
| unitName | 33577 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 33579 | 1 | — | 0470-statistics-2.js |
| unitKindName | 33580 | 1 | — | 0470-statistics-2.js |
| unitGroup | 33582 | 1 | — | 0470-statistics-2.js |
| unitBeside | 33584 | 4 | — | 0470-statistics-2.js |
| plainText | 33594 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 33596 | 6 | — | 0470-statistics-2.js |
| currencySign | 33603 | 6 | — | 0470-statistics-2.js |
| unitFlag | 33610 | 1 | — | 0470-statistics-2.js |
| usualUnits | 33612 | 2 | — | 0470-statistics-2.js |
| lastUnits | 33615 | 1 | — | 0470-statistics-2.js |
| unitParts | 33617 | 12 | — | 0470-statistics-2.js |
| unitWords | 33630 | 1 | — | 0470-statistics-2.js |
| unitFind | 33632 | 21 | — | 0470-statistics-2.js |
| pickUnit | 33654 | 33 | — | 0470-statistics-2.js |
| openConverter | 33689 | 5 | — | 0470-statistics-2.js |
| convertPane | 33701 | 6 | — | 0470-statistics-2.js |
| buildConverter | 33708 | 255 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 34169 | 1 | — | 0480-tools-1.js |
| toolMatches | 34170 | 6 | — | 0480-tools-1.js |
| toolTexts | 34181 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 34194 | 1 | — | 0480-tools-1.js |
| loadIT0 | 34203 | 4 | — | 0480-tools-1.js |
| toolMoment | 34212 | 1 | — | 0480-tools-1.js |
| toolCopy | 34213 | 1 | — | 0480-tools-1.js |
| toolKeep | 34214 | 1 | — | 0480-tools-1.js |
| toolMemo | 34216 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 34217 | 1 | — | 0480-tools-1.js |
| itApi | 34218 | 8 | — | 0480-tools-1.js |
| loadCAD | 34227 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 34233 | 4 | — | 0480-tools-1.js |
| cadApi | 34237 | 12 | — | 0480-tools-1.js |
| openCAD | 34249 | 4 | — | 0480-tools-1.js |
| pickCad | 34255 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 34280 | 8 | — | 0480-tools-1.js |
| cadArrived | 34288 | 26 | — | 0480-tools-1.js |
| loadAR | 34315 | 1 | — | 0480-tools-1.js |
| loadAR0 | 34318 | 4 | — | 0480-tools-1.js |
| arApi | 34324 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 34331 | 3 | — | 0480-tools-1.js |
| loadTech | 34337 | 4 | — | 0480-tools-1.js |
| jsonOf | 34341 | 1 | — | 0480-tools-1.js |
| techApi | 34342 | 23 | — | 0480-tools-1.js |
| openTech | 34365 | 3 | — | 0480-tools-1.js |
| openToolLine | 34369 | 1 | — | 0480-tools-1.js |
| itKindOf | 34374 | 17 | — | 0480-tools-1.js |
| itWork | 34391 | 4 | — | 0480-tools-1.js |
| itPreview | 34396 | 8 | — | 0480-tools-1.js |
| itCommit | 34405 | 13 | — | 0480-tools-1.js |
| updateItBand | 34421 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 34437 | 3 | — | 0480-tools-1.js |
| useTool | 34440 | 11 | — | 0480-tools-1.js |
| toolRow | 34451 | 5 | — | 0480-tools-1.js |
| openTools | 34456 | 57 | — | 0480-tools-1.js |
| PH_CATS | 34522 | 2 | — | 0480-tools-1.js |
| PV | 34525 | 23 | — | 0480-tools-1.js |
| PHYS | 34550 | 146 | — | 0480-tools-1.js |
| sigDigits | 34697 | 8 | — | 0480-tools-1.js |
| sigRound | 34709 | 16 | — | 0480-tools-1.js |
| unitShow | 34726 | 1 | — | 0480-tools-1.js |
| supNum | 34727 | 1 | — | 0480-tools-1.js |
| unitDim | 34730 | 8 | — | 0480-tools-1.js |
| closedExpr | 34741 | 1 | — | 0480-tools-1.js |
| physValue | 34742 | 16 | — | 0480-tools-1.js |
| physParse | 34759 | 6 | — | 0480-tools-1.js |
| physAsk | 34778 | 1 | — | 0480-tools-1.js |
| physGate | 34780 | 21 | — | 0480-tools-1.js |
| physSolve | 34801 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 34853 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 35050 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 35051 | 1 | — | 0480-tools-1.js |
| prRng | 35054 | 5 | — | 0480-tools-1.js |
| prGcd | 35059 | 1 | — | 0480-tools-1.js |
| prQ | 35060 | 1 | — | 0480-tools-1.js |
| prQtext | 35061 | 1 | — | 0480-tools-1.js |
| prPoly | 35064 | 9 | — | 0480-tools-1.js |
| prMake | 35074 | 75 | — | 0480-tools-1.js |
| prSteps | 35150 | 1 | — | 0480-tools-1.js |
| prAsk | 35151 | 6 | — | 0480-tools-1.js |
| prAnswer | 35158 | 8 | — | 0480-tools-1.js |
| prParts | 35167 | 7 | — | 0480-tools-1.js |
| prJudge | 35175 | 23 | — | 0480-tools-1.js |
| prHint | 35199 | 11 | — | 0480-tools-1.js |
| prRedo | 35210 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 35211 | 1 | — | 0480-tools-1.js |
| prRedoDel | 35212 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 35216 | 2 | — | 0480-tools-1.js |
| prIsIT | 35218 | 1 | — | 0480-tools-1.js |
| prSub | 35219 | 1 | — | 0480-tools-1.js |
| prGroup4 | 35220 | 1 | — | 0480-tools-1.js |
| prMakeIT | 35221 | 76 | — | 0480-tools-1.js |
| prAskIT | 35297 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 35323 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 35335 | 18 | — | 0480-tools-1.js |
| prHintIT | 35354 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 35382 | 32 | — | 0480-tools-1.js |
| itGoName | 35530 | 6 | — | 0490-tools-2.js |
| itGo | 35536 | 4 | — | 0490-tools-2.js |
| itIndexInto | 35541 | 23 | — | 0490-tools-2.js |
| openITIndex | 35564 | 12 | — | 0490-tools-2.js |
| prPrintPage | 35578 | 13 | — | 0490-tools-2.js |
| prPrint | 35591 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 35601 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 35711 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 35795 | 1 | — | 0490-tools-2.js |
| cardOf | 35804 | 1 | — | 0490-tools-2.js |
| levelName | 35805 | 1 | — | 0490-tools-2.js |
| openLearn | 35806 | 30 | — | 0490-tools-2.js |
| cardGraph | 35837 | 37 | — | 0490-tools-2.js |
| cardExample | 35878 | 18 | — | 0490-tools-2.js |
| cardSection | 35896 | 1 | — | 0490-tools-2.js |
| symLearned | 35913 | 1 | — | 0490-tools-2.js |
| symDictInto | 35914 | 25 | — | 0490-tools-2.js |
| symExample | 35943 | 7 | — | 0490-tools-2.js |
| symSlider | 35951 | 28 | — | 0490-tools-2.js |
| openSymCard | 35980 | 25 | — | 0490-tools-2.js |
| openSymPractice | 36007 | 33 | — | 0490-tools-2.js |
| openCard | 36041 | 34 | — | 0490-tools-2.js |
| autoArgs | 36076 | 1 | — | 0490-tools-2.js |
| openAutoCard | 36077 | 27 | — | 0490-tools-2.js |
| keyWhere | 36108 | 8 | — | 0490-tools-2.js |
| howShown | 36116 | 1 | — | 0490-tools-2.js |
| howGo | 36117 | 1 | — | 0490-tools-2.js |
| howRow | 36118 | 9 | — | 0490-tools-2.js |
| cardForLine | 36128 | 24 | — | 0490-tools-2.js |
| cardKeys | 36153 | 1 | — | 0490-tools-2.js |
| cardHow | 36158 | 7 | — | 0490-tools-2.js |
| lsE | 36166 | 1 | — | 0490-tools-2.js |
| lsS | 36167 | 1 | — | 0490-tools-2.js |
| ownText | 36169 | 1 | — | 0490-tools-2.js |
| lessonFill | 36180 | 10 | — | 0490-tools-2.js |
| prHow | 36192 | 1 | — | 0490-tools-2.js |
| unitSheet | 36195 | 10 | — | 0490-tools-2.js |
| newestLine | 36208 | 1 | — | 0490-tools-2.js |
| openToolId | 36209 | 1 | — | 0490-tools-2.js |
| open3dTry | 36210 | 7 | — | 0490-tools-2.js |
| needLine | 36217 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 36218 | 36 | — | 0490-tools-2.js |
| openAppCard | 36254 | 9 | — | 0490-tools-2.js |
| ownFormulas | 36273 | 4 | — | 0490-tools-2.js |
| openAreaTool | 36278 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 36286 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 36298 | 8 | — | 0500-lists.js |
| openLists | 36306 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 36330 | 2 | — | 0510-result-actions.js |
| copyActs | 36332 | 1 | — | 0510-result-actions.js |
| valueSheet | 36333 | 6 | — | 0510-result-actions.js |
| resultSheet | 36347 | 11 | — | 0510-result-actions.js |
| shownToEngine | 36360 | 7 | — | 0510-result-actions.js |
| keepResult | 36375 | 8 | — | 0510-result-actions.js |
| keepResultLine | 36385 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 36561 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 36769 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 36811 | 1 | — | 0520-settings.js |
| updateChips | 36812 | 12 | — | 0520-settings.js |
| fitBar | 36832 | 6 | — | 0520-settings.js |
| fitEntry | 36857 | 27 | — | 0520-settings.js |
| fieldInSight | 36886 | 6 | — | 0520-settings.js |
| setPrecisionNow | 36896 | 10 | — | 0520-settings.js |
| precisionOther | 36907 | 6 | — | 0520-settings.js |
| cycle | 36913 | 7 | — | 0520-settings.js |
| quickNow | 36924 | 1 | — | 0520-settings.js |
| quickSheet | 36925 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 36947 | 6 | — | 0520-settings.js |
| saveSettings | 36958 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 36976 | 5 | — | 0530-about.js |
| shareApp | 36982 | 6 | — | 0530-about.js |
| sendFeedback | 36990 | 9 | — | 0530-about.js |
| openAbout | 36999 | 51 | — | 0530-about.js |
| loadLicenses | 37051 | 10 | — | 0530-about.js |
| openLicenses | 37061 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 37090 | 1 | — | 0540-pro.js |
| proPrompt | 37096 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 37133 | 5 | — | 0540-pro.js |
| openTerms | 37141 | 1 | — | 0540-pro.js |
| cautionLine | 37147 | 4 | — | 0540-pro.js |
| joinSentences | 37152 | 4 | — | 0540-pro.js |
| PRO_FIXED | 37157 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 37169 | 1 | — | 0540-pro.js |
| PRO_LINE | 37171 | 24 | — | 0540-pro.js |
| PRO_INFO | 37196 | 32 | — | 0540-pro.js |
| proFeatures | 37232 | 7 | — | 0540-pro.js |
| proIco | 37262 | 6 | — | 0540-pro.js |
| freeFeatures | 37269 | 6 | — | 0540-pro.js |
| openPro | 37275 | 7 | — | 0540-pro.js |
| proStrip | 37286 | 18 | — | 0540-pro.js |
| fillPro | 37304 | 78 | — | 0540-pro.js |
| buyPro | 37382 | 4 | — | 0540-pro.js |
| restorePro | 37386 | 5 | — | 0540-pro.js |
| proChanged | 37392 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 37408 | 30 | — | 0550-export.js |
| plainNumber | 37443 | 4 | — | 0550-export.js |
| clearHistImport | 37455 | 4 | histImport | 0550-export.js |
| importHistory | 37459 | 6 | histImport | 0550-export.js |
| csvContext | 37480 | 6 | — | 0550-export.js |
| readContext | 37486 | 13 | — | 0550-export.js |
| mapSnapshot | 37499 | 1 | — | 0550-export.js |
| fitFormOk | 37504 | 1 | — | 0550-export.js |
| histArith | 37505 | 1 | — | 0550-export.js |
| histValueOk | 37506 | 1 | — | 0550-export.js |
| saysExact | 37509 | 1 | — | 0550-export.js |
| keptValueOk | 37510 | 1 | — | 0550-export.js |
| histDec | 37518 | 1 | — | 0550-export.js |
| histKindCell | 37526 | 1 | — | 0550-export.js |
| histValueCell | 37534 | 1 | — | 0550-export.js |
| histSolFits | 37537 | 9 | — | 0550-export.js |
| histValueFits | 37549 | 21 | — | 0550-export.js |
| histToolFromFile | 37574 | 15 | — | 0550-export.js |
| exprForm | 37593 | 1 | — | 0550-export.js |
| histKeyExpr | 37594 | 1 | — | 0550-export.js |
| histFromComma | 37596 | 7 | — | 0550-export.js |
| histFromFile | 37607 | 6 | — | 0550-export.js |
| histExprFromFile | 37616 | 4 | — | 0550-export.js |
| histMinute | 37622 | 1 | — | 0550-export.js |
| histFileSame | 37635 | 23 | — | 0550-export.js |
| histAnswerKey | 37661 | 6 | — | 0550-export.js |
| histSameLine | 37670 | 2 | — | 0550-export.js |
| renumberRead | 37676 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 37691 | 6 | — | 0550-export.js |
| parseHistoryFile | 37698 | 94 | — | 0550-export.js |
| histCsvKey | 37817 | 1 | — | 0550-export.js |
| readHistoryFile | 37826 | 85 | histPinned | 0550-export.js |
| historyFileText | 37915 | 1 | — | 0550-export.js |
| exportHistory | 37918 | 18 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 37942 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 37947 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 37955 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 37965 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 37971 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 37980 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 37998 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 38028 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 38051 | 7 | — | 0560-quick-ways-into-the.js |
| saveText | 38063 | 11 | savingWhat | 0560-quick-ways-into-the.js |
| fileSaved | 38074 | 15 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 38112 | 7 | — | 0570-back-pause.js |
| resetKeys | 38123 | 5 | — | 0570-back-pause.js |
| resetSheet | 38128 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 38153 | 12 | — | 0570-back-pause.js |
| undoReady | 38167 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 38171 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 38173 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 38176 | 7 | — | 0570-back-pause.js |
| resetAll | 38183 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 38213 | 5 | — | 0570-back-pause.js |
| putBackDefs | 38222 | 23 | — | 0570-back-pause.js |
| defsOf | 38245 | 1 | — | 0570-back-pause.js |
| namesGone | 38247 | 10 | — | 0570-back-pause.js |
| putBackLater | 38260 | 7 | — | 0570-back-pause.js |
| lostSheet | 38269 | 10 | — | 0570-back-pause.js |
| resetUndo | 38279 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 38340 | 7 | — | 0570-back-pause.js |
| backupPartOf | 38349 | 4 | — | 0570-back-pause.js |
| plainObj | 38353 | 1 | — | 0570-back-pause.js |
| keptInner | 38355 | 1 | — | 0570-back-pause.js |
| nameOk | 38357 | 1 | — | 0570-back-pause.js |
| textOk | 38358 | 1 | — | 0570-back-pause.js |
| defVarOk | 38359 | 1 | — | 0570-back-pause.js |
| defFuncOk | 38360 | 1 | — | 0570-back-pause.js |
| symIdsOk | 38363 | 2 | — | 0570-back-pause.js |
| backupValue | 38366 | 57 | — | 0570-back-pause.js |
| backupCheck | 38426 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 38475 | 4 | — | 0570-back-pause.js |
| utf8Size | 38500 | 10 | — | 0570-back-pause.js |
| megabytes | 38510 | 1 | — | 0570-back-pause.js |
| groupedInt | 38511 | 1 | — | 0570-back-pause.js |
| backupOver | 38513 | 35 | — | 0570-back-pause.js |
| backupData | 38549 | 24 | — | 0570-back-pause.js |
| backupExport | 38573 | 31 | — | 0570-back-pause.js |
| backupSaved | 38605 | 12 | — | 0570-back-pause.js |
| backupImportPick | 38619 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 38637 | 13 | — | 0570-back-pause.js |
| backupArrived | 38651 | 7 | — | 0570-back-pause.js |
| backupSheet | 38659 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 38689 | 1 | — | 0570-back-pause.js |
| defineEach | 38691 | 13 | — | 0570-back-pause.js |
| backupApply | 38704 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 38755 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 38756 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 38789 | 3 | — | 0580-boot.js |
| activeSkin | 38792 | 1 | — | 0580-boot.js |
| skinFace | 38794 | 6 | — | 0580-boot.js |
| openSettingAt | 38801 | 8 | — | 0580-boot.js |
| openThemes | 38810 | 5 | — | 0580-boot.js |
| closeSkinTip | 38820 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 38821 | 21 | skinTip | 0580-boot.js |
| tellBars | 38845 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 38855 | 7 | — | 0580-boot.js |
| addKeyHint | 38863 | 4 | — | 0580-boot.js |
| syncKeyHints | 38867 | 6 | — | 0580-boot.js |
| fitKeyHints | 38875 | 13 | — | 0580-boot.js |
| applyTheme | 38889 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 38920 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 38945 | 19 | — | 0580-boot.js |
| chooseLanguage | 38967 | 5 | — | 0580-boot.js |
| langAutoLabel | 38973 | 5 | — | 0580-boot.js |
| langAutoNote | 38978 | 1 | — | 0580-boot.js |
| setLanguage | 38979 | 25 | — | 0580-boot.js |
| boot | 39028 | 29 | — | 0580-boot.js |
| startupMark | 39062 | 8 | — | 0580-boot.js |
| startEngine | 39070 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
