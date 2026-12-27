# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 39,132、ページの関数の一番上の関数 1,796、共有の変数（let）123。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 24672 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 32797 | 747 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 31834 | 684 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 26092 | 533 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5713 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 33707 | 255 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| modelOverlay | 24416 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 27546 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 29644 | 220 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 14755 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 36560 | 208 | settings | 0520-settings.js |
| curveSolidShape | 18118 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 26761 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23501 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9684 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 20807 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 34852 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22494 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21579 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18341 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 12193 | 161 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| liquidMesh | 23293 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 31430 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 27975 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 18905 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 34549 | 146 | tools | 0480-tools-1.js |
| revShells | 17597 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 17861 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5023 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15459 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12363 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1864 | 7 | 10 | addToolLine, commitWork, keepResultLine, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2859 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| histNo | 1686 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11426 | 40 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1871 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2364 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 28156 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8799 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2826 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 28269 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 31706 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1868 | 57 | 2 | keepLine, releaseKept |
| histSel | 1846 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1873 | 8 | 2 | liveCell, liveCellOff |
| page | 2155 | 8 | 2 | setPage, settingsChanged |
| sugData | 13505 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1848 | 5 | 2 | memAdd, memOp |
| backupTip | 38753 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1846 | 4 | 2 | closeNews, showNews |
| fromBand | 1874 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5642 | 4 | 2 | commit, commitWork |
| ansLater | 569 | 3 | 2 | ansAgain, ansBack |
| committing | 5642 | 3 | 2 | commit, commitWork |
| skinTip | 38818 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 347 | 2 | 2 | hideToast, toast |
| histQuery | 1846 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1873 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1944 | 2 | 2 | autoFold, foldKeys |
| refitT | 851 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 935 | 1 | 2 | openSettings, saveSettings |
| livePending | 1872 | 1 | 2 | exprChanged, showPreview |
| previewAgain | 3579 | 1 | 2 | runPreview, stopPreview |
| commitWaiting | 5642 | 1 | 2 | commitWork, startEngine |
| nextOpts | 12852 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13505 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 37451 | 1 | 2 | clearHistImport, importHistory |
| savingWhat | 38061 | 1 | 2 | fileSaved, saveText |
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
| digitsSeen | 29066 | 4 | 1 | digitsMark |
| histReveal | 1877 | 3 | 1 | revealHistLine |
| pinch | 2004 | 3 | 1 | bindPinch |
| engineName | 36965 | 3 | 1 | startEngine |
| ansFromPage | 579 | 2 | 1 | setAnsFromPage |
| liveRes | 1872 | 2 | 1 | showPreview |
| progEl | 2536 | 2 | 1 | progBand |
| rpnEl | 2736 | 2 | 1 | rpnPaint |
| previewTimer | 3579 | 2 | 1 | exprChanged |
| busyTimer | 5642 | 2 | 1 | commitWork |
| flashTimer | 6006 | 2 | 1 | flashRecorded |
| iRad | 15865 | 2 | 1 | computeCurveSolid |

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
| askValue | 8582 | 14 | — | 0120-giac-3.js |
| sameAsShown | 8598 | 23 | — | 0120-giac-3.js |
| knowSure | 8623 | 26 | — | 0120-giac-3.js |
| sureRefs | 8650 | 6 | — | 0120-giac-3.js |
| lineAgain | 8661 | 1 | — | 0120-giac-3.js |
| ungrouped | 8662 | 1 | — | 0120-giac-3.js |
| bigExact | 8663 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8704 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8716 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8722 | 4 | — | 0120-giac-3.js |
| insertResult | 8727 | 37 | tapRef | 0120-giac-3.js |
| addTapMark | 8766 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8775 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8777 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8783 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8784 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8792 | 1 | — | 0120-giac-3.js |
| renderHistory | 8800 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8839 | 4 | — | 0120-giac-3.js |
| drawOlder | 8843 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8858 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8862 | 12 | — | 0120-giac-3.js |
| historyItem | 8875 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8938 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8964 | 16 | — | 0120-giac-3.js |
| oneItems | 8987 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8988 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8989 | 11 | — | 0120-giac-3.js |
| oneLines | 9000 | 14 | — | 0120-giac-3.js |
| edgeFade | 9016 | 6 | — | 0120-giac-3.js |
| fadeSel | 9026 | 1 | — | 0120-giac-3.js |
| fadesIn | 9027 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 9040 | 9 | — | 0120-giac-3.js |
| bindLongPress | 9052 | 27 | — | 0120-giac-3.js |
| placeNumbers | 9083 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 9135 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9136 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9144 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9179 | 1 | — | 0120-giac-3.js |
| historyMenu | 9180 | 93 | — | 0120-giac-3.js |
| functionOfX | 9276 | 8 | — | 0120-giac-3.js |
| outerParens | 9285 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9304 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9363 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9373 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9383 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 9396 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9401 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 9413 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9415 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9428 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9431 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9451 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9457 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9458 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9465 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9495 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9496 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9500 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9518 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9636 | 41 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9684 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9875 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9937 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9972 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9993 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 11107 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11121 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11124 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11130 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11131 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11148 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11152 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11153 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11165 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11175 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11237 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11277 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11410 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11452 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11459 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11460 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11472 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11473 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11474 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11475 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11481 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11507 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11521 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11528 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11544 | 62 | — | 0150-a-line-of-the.js |
| liveCell | 11613 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11655 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11664 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11673 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11682 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11692 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11708 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11716 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11722 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11738 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11743 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11755 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11756 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11758 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11761 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11767 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11780 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11781 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11783 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11790 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11808 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11819 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11824 | 17 | — | 0150-a-line-of-the.js |
| ownAns | 11845 | 9 | — | 0150-a-line-of-the.js |
| heldFor | 11855 | 6 | — | 0150-a-line-of-the.js |
| memValue | 11865 | 6 | — | 0150-a-line-of-the.js |
| memPut | 11872 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 11880 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11881 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 11930 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11934 | 10 | — | 0150-a-line-of-the.js |
| recalcNamed | 11944 | 44 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11993 | 14 | — | 0150-a-line-of-the.js |
| defAbove | 12011 | 1 | — | 0150-a-line-of-the.js |
| usedNames | 12012 | 1 | — | 0150-a-line-of-the.js |
| namesOf | 12013 | 1 | — | 0150-a-line-of-the.js |
| isFunction | 12014 | 1 | — | 0150-a-line-of-the.js |
| namesAt | 12016 | 6 | — | 0150-a-line-of-the.js |
| namesPast | 12023 | 1 | — | 0150-a-line-of-the.js |
| giveLine | 12026 | 13 | — | 0150-a-line-of-the.js |
| giveNames | 12039 | 1 | — | 0150-a-line-of-the.js |
| namesBack | 12041 | 7 | — | 0150-a-line-of-the.js |
| editDependents | 12052 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 12060 | 25 | — | 0150-a-line-of-the.js |
| isAnsNow | 12088 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 12090 | 14 | — | 0150-a-line-of-the.js |
| redrawEntries | 12104 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 12120 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12154 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12168 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12175 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12176 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12188 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12193 | 161 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12355 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12365 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12383 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12392 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12413 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12419 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12440 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12446 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12456 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12471 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12503 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12508 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12547 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12577 | 4 | — | 0150-a-line-of-the.js |
| layers | 12581 | 17 | — | 0150-a-line-of-the.js |
| panel | 12600 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12645 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12720 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12728 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 12745 | 50 | — | 0150-a-line-of-the.js |
| openRates | 12796 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 12826 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 12853 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 12858 | 14 | — | 0160-examples.js |
| runStarter | 12872 | 6 | nextOpts | 0160-examples.js |
| inRadians | 12882 | 1 | — | 0160-examples.js |
| useExample | 13024 | 4 | — | 0160-examples.js |
| openExamples | 13028 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 13064 | 8 | — | 0170-catalogs.js |
| readCatalog | 13072 | 32 | — | 0170-catalogs.js |
| addPrefixed | 13126 | 8 | — | 0170-catalogs.js |
| addCurrencies | 13134 | 7 | — | 0170-catalogs.js |
| catName | 13182 | 1 | — | 0170-catalogs.js |
| openCatalog | 13344 | 68 | — | 0170-catalogs.js |
| localName | 13417 | 8 | — | 0170-catalogs.js |
| catalogRow | 13425 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13465 | 6 | — | 0170-catalogs.js |
| argSep | 13473 | 1 | — | 0170-catalogs.js |
| syntaxText | 13474 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13485 | 4 | — | 0170-catalogs.js |
| useItem | 13489 | 5 | — | 0170-catalogs.js |
| unitText | 13532 | 5 | — | 0170-catalogs.js |
| loadSugData | 13537 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13544 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13572 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13588 | 15 | — | 0170-catalogs.js |
| unitsIn | 13605 | 14 | — | 0170-catalogs.js |
| unitNote | 13619 | 1 | — | 0170-catalogs.js |
| conversionChips | 13649 | 13 | — | 0170-catalogs.js |
| nameChips | 13664 | 40 | — | 0170-catalogs.js |
| unitCategory | 13705 | 4 | — | 0170-catalogs.js |
| showSuggest | 13709 | 11 | — | 0170-catalogs.js |
| applySuggest | 13721 | 22 | — | 0170-catalogs.js |
| ARG_WORDS | 13748 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 13790 | 62 | — | 0170-catalogs.js |
| argContext | 13858 | 18 | — | 0170-catalogs.js |
| updateArgHint | 13876 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 13913 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 13945 | 1 | — | 0180-plot.js |
| topParts | 13947 | 12 | — | 0180-plot.js |
| topEquals | 13960 | 9 | — | 0180-plot.js |
| polarText | 13970 | 1 | — | 0180-plot.js |
| lineItems | 13972 | 28 | — | 0180-plot.js |
| equal2dKey | 14004 | 1 | — | 0180-plot.js |
| equal2dFor | 14005 | 9 | — | 0180-plot.js |
| plotItems | 14014 | 7 | — | 0180-plot.js |
| itemDefines | 14024 | 1 | — | 0180-plot.js |
| boxKind | 14039 | 1 | — | 0180-plot.js |
| tRange | 14041 | 1 | — | 0180-plot.js |
| sampleCurve | 14043 | 28 | — | 0180-plot.js |
| marchCells | 14073 | 48 | — | 0180-plot.js |
| gridAxis | 14121 | 1 | — | 0180-plot.js |
| computeImplicit | 14123 | 50 | — | 0180-plot.js |
| implicitWindow | 14174 | 8 | — | 0180-plot.js |
| shownExpr | 14185 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14197 | 1 | — | 0190-sliders.js |
| fkLetters | 14200 | 4 | — | 0190-sliders.js |
| sliderLetters | 14204 | 10 | — | 0190-sliders.js |
| withSliders | 14215 | 4 | — | 0190-sliders.js |
| sliderOf | 14222 | 9 | — | 0190-sliders.js |
| sliderSet | 14231 | 5 | — | 0190-sliders.js |
| sliderValues | 14236 | 5 | — | 0190-sliders.js |
| sliderShown | 14241 | 1 | — | 0190-sliders.js |
| sliderBox | 14244 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14372 | 22 | — | 0190-sliders.js |
| sliderGif | 14396 | 39 | — | 0190-sliders.js |
| frameWithBand | 14436 | 12 | — | 0190-sliders.js |
| closedCurve | 14450 | 6 | — | 0190-sliders.js |
| selfCrossings | 14462 | 35 | — | 0190-sliders.js |
| crossesItself | 14497 | 40 | — | 0190-sliders.js |
| polarCover | 14546 | 42 | — | 0190-sliders.js |
| overlapShare | 14588 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14628 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14659 | 1 | — | 0190-sliders.js |
| curveValue | 14660 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 14681 | 23 | — | 0190-sliders.js |
| computeCurves | 14704 | 12 | — | 0190-sliders.js |
| curvesBox | 14717 | 8 | — | 0190-sliders.js |
| drawCurves | 14725 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 14745 | 10 | — | 0190-sliders.js |
| openPlot | 14755 | 213 | — | 0190-sliders.js |
| openPlotWith | 14976 | 30 | — | 0190-sliders.js |
| askEngine | 15011 | 4 | — | 0190-sliders.js |
| askNumber | 15020 | 4 | — | 0190-sliders.js |
| askText | 15026 | 1 | — | 0190-sliders.js |
| withoutC | 15030 | 8 | — | 0190-sliders.js |
| applyPending | 15039 | 45 | — | 0190-sliders.js |
| compute | 15084 | 98 | — | 0190-sliders.js |
| autoView | 15182 | 50 | — | 0190-sliders.js |
| ctlRoom | 15233 | 4 | — | 0190-sliders.js |
| withoutRoom | 15238 | 5 | — | 0190-sliders.js |
| gifRoom | 15244 | 5 | — | 0190-sliders.js |
| niceStep | 15249 | 6 | — | 0190-sliders.js |
| fmt | 15256 | 7 | — | 0190-sliders.js |
| gridValues | 15265 | 8 | — | 0190-sliders.js |
| viewOk | 15274 | 4 | — | 0190-sliders.js |
| draw | 15278 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15389 | 27 | — | 0190-sliders.js |
| shortValue | 15418 | 10 | — | 0190-sliders.js |
| zoom | 15428 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15459 | 134 | — | 0190-sliders.js |
| showPoint | 15593 | 22 | — | 0190-sliders.js |
| setItems | 15616 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15648 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 15696 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 15697 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 15702 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 15718 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 15722 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 15723 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 15738 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 15767 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 15777 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 15802 | 51 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 15863 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 15868 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 15869 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 15871 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 15875 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 15886 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 15897 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 15907 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 15933 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 15951 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 15975 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 15987 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 15996 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 15999 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 16001 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 16009 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 16029 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 16052 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 16060 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 16062 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 16076 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 16102 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 16104 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 16110 | 15 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 16125 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16133 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16135 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16155 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16178 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16184 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16191 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16213 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16244 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16250 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16260 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16292 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16312 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16314 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16324 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16342 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16350 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16357 | 14 | — | 0220-only-where-the-functions.js |
| intersectParts | 16374 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16386 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16399 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16401 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16406 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16412 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16413 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16415 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16416 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16423 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16433 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16441 | 50 | — | 0220-only-where-the-functions.js |
| arcByValues | 16493 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16498 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16506 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16521 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16553 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 16622 | 65 | — | 0230-area.js |
| syncAreaBox | 16688 | 8 | — | 0230-area.js |
| setAreaOpen | 16698 | 11 | — | 0230-area.js |
| revToggled | 16711 | 11 | — | 0230-area.js |
| revFailed | 16730 | 6 | — | 0230-area.js |
| revLit | 16736 | 1 | — | 0230-area.js |
| revTo3d | 16737 | 25 | — | 0230-area.js |
| revHint | 16764 | 13 | — | 0230-area.js |
| revReady | 16779 | 7 | — | 0230-area.js |
| buildShapes | 16790 | 27 | — | 0230-area.js |
| buildShapes2d | 16817 | 1 | — | 0230-area.js |
| drawShape2d | 16820 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 16832 | 23 | — | 0230-area.js |
| areaG | 16855 | 1 | — | 0230-area.js |
| areaTyped | 16859 | 1 | — | 0230-area.js |
| areaPairChanged | 16860 | 69 | — | 0230-area.js |
| areaEdgeMoved | 16932 | 16 | — | 0230-area.js |
| findCrossings | 16952 | 44 | — | 0230-area.js |
| crossingsOver | 16999 | 12 | — | 0230-area.js |
| niceNumber | 17013 | 14 | — | 0230-area.js |
| short | 17027 | 1 | — | 0230-area.js |
| splitRoots | 17029 | 8 | — | 0230-area.js |
| computeArea | 17040 | 12 | — | 0230-area.js |
| areaNotDrawn | 17053 | 10 | — | 0230-area.js |
| areaKey | 17064 | 4 | — | 0230-area.js |
| showAreaMode | 17068 | 7 | — | 0230-area.js |
| setAreaMode | 17075 | 11 | — | 0230-area.js |
| revealArea | 17087 | 9 | — | 0230-area.js |
| computeAreaOnly | 17097 | 95 | — | 0230-area.js |
| seriesY | 17194 | 11 | — | 0230-area.js |
| drawArea | 17205 | 88 | — | 0230-area.js |
| fmtK | 17294 | 5 | — | 0230-area.js |
| revState | 17300 | 4 | — | 0230-area.js |
| revUndoable | 17304 | 12 | — | 0230-area.js |
| revRestore | 17316 | 7 | — | 0230-area.js |
| revOpen | 17324 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17343 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17344 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17346 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17351 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17363 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17366 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17379 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17394 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17443 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17450 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17457 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17468 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17491 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17512 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17526 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17536 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17540 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 17595 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 17597 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 17743 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 17770 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 17861 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 18007 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 18039 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 18052 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 18068 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 18069 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 18071 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 18083 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 18096 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 18103 | 4 | — | 0240-solids-of-revolution.js |
| radText | 18107 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18118 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18324 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18341 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18507 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18525 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18528 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18552 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18572 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18579 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 18604 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 18617 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 18683 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 18796 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 18831 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 18844 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 18874 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 18896 | 1 | — | 0260-volume.js |
| shapeTo3d | 18898 | 7 | — | 0260-volume.js |
| buildVolume3d | 18905 | 146 | — | 0260-volume.js |
| volumeAuto | 19053 | 10 | — | 0260-volume.js |
| volumeAndSurface | 19065 | 7 | — | 0260-volume.js |
| drawSphere | 19074 | 26 | — | 0260-volume.js |
| clearVolume | 19101 | 8 | — | 0260-volume.js |
| setVolumeShade | 19111 | 15 | — | 0260-volume.js |
| solidNow | 19134 | 7 | — | 0260-volume.js |
| showSolidValues | 19141 | 17 | — | 0260-volume.js |
| solidRefresh | 19159 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19164 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19171 | 30 | — | 0260-volume.js |
| volumeSetup | 19202 | 10 | — | 0260-volume.js |
| realRegion | 19222 | 10 | — | 0260-volume.js |
| findRealRegion | 19232 | 58 | — | 0260-volume.js |
| signChanges | 19291 | 9 | — | 0260-volume.js |
| polar | 19300 | 1 | — | 0260-volume.js |
| regionExpr | 19303 | 6 | — | 0260-volume.js |
| regionNumeric | 19311 | 10 | — | 0260-volume.js |
| regionDigits | 19322 | 1 | — | 0260-volume.js |
| regionExact | 19328 | 1 | — | 0260-volume.js |
| regionIntegral | 19331 | 8 | — | 0260-volume.js |
| aboutValue | 19340 | 1 | — | 0260-volume.js |
| computeVolume | 19343 | 32 | — | 0260-volume.js |
| encOffer | 19378 | 9 | — | 0260-volume.js |
| computeSurface | 19389 | 71 | — | 0260-volume.js |
| encD | 19483 | 1 | — | 0260-volume.js |
| encGrid | 19485 | 5 | — | 0260-volume.js |
| encParts | 19491 | 22 | — | 0260-volume.js |
| encEdge | 19515 | 14 | — | 0260-volume.js |
| nearSimples | 19530 | 12 | — | 0260-volume.js |
| nearSimple | 19542 | 1 | — | 0260-volume.js |
| shiftSq | 19544 | 1 | — | 0260-volume.js |
| encValues | 19546 | 1 | — | 0260-volume.js |
| encRound | 19548 | 39 | — | 0260-volume.js |
| encRect | 19589 | 33 | — | 0260-volume.js |
| encSum | 19624 | 28 | — | 0260-volume.js |
| encNumeric | 19654 | 6 | — | 0260-volume.js |
| encText | 19661 | 12 | — | 0260-volume.js |
| encExpr | 19675 | 13 | — | 0260-volume.js |
| encIntegral | 19690 | 20 | — | 0260-volume.js |
| encRegion | 19713 | 34 | — | 0260-volume.js |
| computeEnclosed | 19748 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 19838 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 19839 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 19852 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 19864 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 19885 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 19887 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 19987 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 20060 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 20077 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 20077 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 20079 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 20087 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 20102 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 20110 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20116 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20151 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20161 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20173 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20257 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20263 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20272 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20351 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20353 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20362 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20387 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20418 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20484 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20504 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20517 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20528 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20529 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20535 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20593 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 20594 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 20594 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 20595 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 20596 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 20597 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 20598 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 20635 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 20649 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 20650 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 20656 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 20680 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 20689 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 20724 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 20731 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 20734 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 20741 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 20759 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 20766 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 20794 | 6 | — | 0290-3d-plot-1.js |
| viridis | 20801 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 20806 | 1 | — | 0290-3d-plot-1.js |
| build3d | 20807 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 20997 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 21010 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 21060 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 21068 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 21084 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21118 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21136 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21137 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21144 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21150 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21162 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21167 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21182 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21201 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21222 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21272 | 10 | — | 0290-3d-plot-1.js |
| labText | 21283 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21286 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21287 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21298 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21313 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21318 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21337 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21352 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21381 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21383 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21385 | 1 | — | 0290-3d-plot-1.js |
| digits | 21387 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21397 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21401 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21408 | 29 | — | 0290-3d-plot-1.js |
| digText | 21438 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21447 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21449 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21451 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21455 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21467 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21547 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21556 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21572 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21579 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 21752 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 21779 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 21808 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 21829 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 21841 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 21854 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 21867 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 21925 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 21928 | 12 | — | 0290-3d-plot-1.js |
| specRims | 21957 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 22035 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 22066 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 22107 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22152 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22159 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22165 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22174 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22179 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22185 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22186 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22187 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22191 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22192 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22193 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22201 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22253 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22277 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22334 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22364 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22397 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22421 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22428 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22487 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22494 | 177 | — | 0300-3d-plot-2.js |
| matLook | 22705 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 22724 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 22767 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 22770 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 22771 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 22773 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 22777 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 22783 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 22898 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 22947 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 22967 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 23102 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23115 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23172 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23293 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23458 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23501 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 23702 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 23723 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 23725 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 23736 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 23755 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 23786 | 1 | — | 0310-3d-plot-3.js |
| pp | 23788 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 23791 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 23798 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 23808 | 5 | — | 0310-3d-plot-3.js |
| earClip | 23815 | 32 | — | 0310-3d-plot-3.js |
| revolve | 23853 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 23893 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 23901 | 5 | — | 0310-3d-plot-3.js |
| extrude | 23908 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 23938 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 23940 | 5 | — | 0310-3d-plot-3.js |
| headPts | 23947 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 23964 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 23978 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 24053 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24168 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24238 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24267 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24320 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24345 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24404 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24416 | 251 | — | 0310-3d-plot-3.js |
| modelData | 24668 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 24672 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25459 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25472 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25493 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25524 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 25744 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 25745 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 25747 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 25756 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 25757 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 25759 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 25762 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 25763 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 25769 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 25780 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 25781 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 25794 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 25827 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 25841 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 25861 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 25884 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 25908 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 25928 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 25945 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 25950 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 25956 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 25970 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 25971 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 25988 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 26014 | 11 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 26028 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 26052 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 26065 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 26092 | 533 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 26635 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 26641 | 1 | — | 0340-solid-from-a-profile.js |
| pfRises | 26645 | 1 | — | 0340-solid-from-a-profile.js |
| pfDec | 26646 | 1 | — | 0340-solid-from-a-profile.js |
| pfFrom | 26647 | 5 | — | 0340-solid-from-a-profile.js |
| pfPoints | 26653 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 26672 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 26730 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 26734 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 26740 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 26748 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 26761 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 26966 | 50 | sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 27023 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 27026 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 27029 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 27030 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 27031 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 27057 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 27064 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 27076 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 27085 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 27105 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27128 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27134 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27138 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27157 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27195 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27239 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27273 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27275 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27276 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27282 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27284 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27296 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27309 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27321 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27332 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27351 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27364 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27386 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27393 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27405 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27410 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27455 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27483 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27498 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27546 | 247 | — | 0370-volume-from-measured-values.js |
| showSphere | 27794 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 27819 | 14 | — | 0380-user-definitions.js |
| noteNames | 27834 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 27853 | 8 | — | 0380-user-definitions.js |
| noArgument | 27862 | 1 | — | 0380-user-definitions.js |
| savedForm | 27864 | 5 | — | 0380-user-definitions.js |
| defineAgain | 27869 | 30 | — | 0380-user-definitions.js |
| renameDef | 27903 | 9 | — | 0380-user-definitions.js |
| keepSaved | 27914 | 5 | — | 0380-user-definitions.js |
| defsNow | 27952 | 4 | — | 0380-user-definitions.js |
| definitionBack | 27958 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 27974 | 1 | — | 0380-user-definitions.js |
| openDefs | 27975 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 28130 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 28138 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 28157 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28185 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28195 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28196 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 28205 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 28216 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 28226 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 28270 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28291 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28303 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28316 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28329 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28330 | 28 | — | 0400-history-search-selection.js |
| selKey | 28363 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28364 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28388 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28413 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28421 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28450 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 28458 | 12 | — | 0400-history-search-selection.js |
| selMore | 28470 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 28543 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28548 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 28560 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 28561 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 28577 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 28586 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 28616 | 12 | — | 0410-memory-keys.js |
| memDecimal | 28630 | 7 | — | 0410-memory-keys.js |
| showMemory | 28637 | 10 | — | 0410-memory-keys.js |
| memOp | 28653 | 18 | memory | 0410-memory-keys.js |
| unitNow | 28672 | 1 | — | 0410-memory-keys.js |
| memRecall | 28681 | 3 | — | 0410-memory-keys.js |
| memAdd | 28686 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_231 | 28756 | 14 | — | 0420-what-is-new.js |
| NEWS_23 | 28770 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 28787 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 28792 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 28809 | 9 | — | 0420-what-is-new.js |
| newsOlder | 28819 | 5 | — | 0420-what-is-new.js |
| CARDS | 28826 | 7 | — | 0420-what-is-new.js |
| tryTextbook | 28834 | 5 | — | 0420-what-is-new.js |
| closeNews | 28841 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 28842 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 28886 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 28909 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 28910 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 28913 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 28924 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 28926 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 28955 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 28965 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 28970 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 28979 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 29029 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 29031 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 29047 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 29057 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 29067 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 29075 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 29077 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 29098 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 29120 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 29138 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 29147 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 29164 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 29167 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 29173 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 29182 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 29192 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 29203 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29228 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29232 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29239 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29260 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29261 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29275 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29281 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29287 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29302 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29406 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29413 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 29441 | 4 | — | 0440-everyday-calculations.js |
| readBox | 29447 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 29456 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 29463 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 29470 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 29472 | 1 | — | 0440-everyday-calculations.js |
| decOf | 29478 | 3 | — | 0440-everyday-calculations.js |
| decShown | 29483 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 29488 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 29489 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 29490 | 7 | — | 0440-everyday-calculations.js |
| numBox | 29499 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 29504 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 29515 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 29522 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 29546 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 29549 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 29566 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 29597 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 29604 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 29607 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 29610 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 29614 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 29625 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 29644 | 220 | — | 0440-everyday-calculations.js |
| showTable | 29866 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 29883 | 1 | — | 0440-everyday-calculations.js |
| csvText | 29885 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 29893 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 29897 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 29904 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 29913 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 29920 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 29927 | 14 | — | 0440-everyday-calculations.js |
| ROUNDING | 29950 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 29951 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 29955 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 29967 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 29981 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 30043 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 30076 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 30163 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 30176 | 32 | — | 0440-everyday-calculations.js |
| fxOf | 30213 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 30215 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30217 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30220 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30227 | 1 | — | 0440-everyday-calculations.js |
| grown | 30230 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30232 | 76 | — | 0440-everyday-calculations.js |
| yearLabel | 30311 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30313 | 33 | — | 0440-everyday-calculations.js |
| investLine | 30352 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 30359 | 1 | — | 0445-everyday-calculations-2.js |
| money | 30361 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 30362 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 30364 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 30364 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 30366 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 30368 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 30371 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 30375 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 30375 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 30377 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 30378 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 30379 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 30381 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 30383 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 30396 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 30400 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 30401 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 30405 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 30464 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 30474 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 30484 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 30582 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 30656 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 30705 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 30782 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 30826 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 30836 | 56 | — | 0445-everyday-calculations-2.js |
| eraOf | 30896 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 30903 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 30905 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 30925 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 30926 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 30927 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 30929 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 30932 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 30933 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 30979 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 30994 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 30998 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 31004 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 31010 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 31057 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 31073 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 31075 | 5 | — | 0460-statistics-1.js |
| statNum | 31081 | 12 | — | 0460-statistics-1.js |
| statNumAll | 31096 | 5 | — | 0460-statistics-1.js |
| statVal | 31105 | 4 | — | 0460-statistics-1.js |
| statPlain | 31117 | 3 | — | 0460-statistics-1.js |
| statTextTo | 31128 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 31140 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 31152 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 31165 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 31172 | 4 | — | 0460-statistics-1.js |
| statMedian | 31182 | 1 | — | 0460-statistics-1.js |
| statSum | 31186 | 5 | — | 0460-statistics-1.js |
| statOne | 31192 | 17 | — | 0460-statistics-1.js |
| allSame | 31212 | 1 | — | 0460-statistics-1.js |
| statLine | 31215 | 17 | — | 0460-statistics-1.js |
| statR2 | 31234 | 10 | — | 0460-statistics-1.js |
| statModels | 31245 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 31362 | 5 | — | 0460-statistics-1.js |
| noteAmount | 31376 | 1 | — | 0460-statistics-1.js |
| notePut | 31377 | 1 | — | 0460-statistics-1.js |
| noteSum | 31378 | 1 | — | 0460-statistics-1.js |
| noteExpand | 31379 | 21 | — | 0460-statistics-1.js |
| slipKey | 31428 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 31430 | 155 | — | 0460-statistics-1.js |
| importDecode | 31600 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 31618 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 31639 | 7 | — | 0460-statistics-1.js |
| importParse | 31647 | 33 | — | 0460-statistics-1.js |
| importFailText | 31680 | 11 | — | 0460-statistics-1.js |
| messageSheet | 31693 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 31708 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 31784 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 31808 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 31814 | 2 | — | 0460-statistics-1.js |
| noteWord | 31818 | 1 | — | 0460-statistics-1.js |
| noteUses | 31820 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 31834 | 684 | statImport | 0460-statistics-1.js |
| statLgamma | 32523 | 9 | — | 0470-statistics-2.js |
| DISTS | 32533 | 7 | — | 0470-statistics-2.js |
| distCheck | 32542 | 7 | — | 0470-statistics-2.js |
| distPdf | 32550 | 14 | — | 0470-statistics-2.js |
| distMoments | 32585 | 7 | — | 0470-statistics-2.js |
| distRange | 32592 | 8 | — | 0470-statistics-2.js |
| distExpr | 32606 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 32623 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 32666 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 32694 | 15 | — | 0470-statistics-2.js |
| niceTicks | 32710 | 8 | — | 0470-statistics-2.js |
| tickNum | 32718 | 1 | — | 0470-statistics-2.js |
| binStep | 32722 | 10 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 32733 | 1 | — | 0470-statistics-2.js |
| fitLocked | 32735 | 1 | — | 0470-statistics-2.js |
| statsNow | 32741 | 1 | — | 0470-statistics-2.js |
| statsWith | 32748 | 7 | — | 0470-statistics-2.js |
| statOneDec | 32760 | 20 | — | 0470-statistics-2.js |
| statSqrt | 32783 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 32797 | 747 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 33548 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 33554 | 5 | — | 0470-statistics-2.js |
| unitKind | 33569 | 1 | — | 0470-statistics-2.js |
| convUnits | 33572 | 1 | — | 0470-statistics-2.js |
| unitShort | 33574 | 1 | — | 0470-statistics-2.js |
| unitName | 33576 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 33578 | 1 | — | 0470-statistics-2.js |
| unitKindName | 33579 | 1 | — | 0470-statistics-2.js |
| unitGroup | 33581 | 1 | — | 0470-statistics-2.js |
| unitBeside | 33583 | 4 | — | 0470-statistics-2.js |
| plainText | 33593 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 33595 | 6 | — | 0470-statistics-2.js |
| currencySign | 33602 | 6 | — | 0470-statistics-2.js |
| unitFlag | 33609 | 1 | — | 0470-statistics-2.js |
| usualUnits | 33611 | 2 | — | 0470-statistics-2.js |
| lastUnits | 33614 | 1 | — | 0470-statistics-2.js |
| unitParts | 33616 | 12 | — | 0470-statistics-2.js |
| unitWords | 33629 | 1 | — | 0470-statistics-2.js |
| unitFind | 33631 | 21 | — | 0470-statistics-2.js |
| pickUnit | 33653 | 33 | — | 0470-statistics-2.js |
| openConverter | 33688 | 5 | — | 0470-statistics-2.js |
| convertPane | 33700 | 6 | — | 0470-statistics-2.js |
| buildConverter | 33707 | 255 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 34168 | 1 | — | 0480-tools-1.js |
| toolMatches | 34169 | 6 | — | 0480-tools-1.js |
| toolTexts | 34180 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 34193 | 1 | — | 0480-tools-1.js |
| loadIT0 | 34202 | 4 | — | 0480-tools-1.js |
| toolMoment | 34211 | 1 | — | 0480-tools-1.js |
| toolCopy | 34212 | 1 | — | 0480-tools-1.js |
| toolKeep | 34213 | 1 | — | 0480-tools-1.js |
| toolMemo | 34215 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 34216 | 1 | — | 0480-tools-1.js |
| itApi | 34217 | 8 | — | 0480-tools-1.js |
| loadCAD | 34226 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 34232 | 4 | — | 0480-tools-1.js |
| cadApi | 34236 | 12 | — | 0480-tools-1.js |
| openCAD | 34248 | 4 | — | 0480-tools-1.js |
| pickCad | 34254 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 34279 | 8 | — | 0480-tools-1.js |
| cadArrived | 34287 | 26 | — | 0480-tools-1.js |
| loadAR | 34314 | 1 | — | 0480-tools-1.js |
| loadAR0 | 34317 | 4 | — | 0480-tools-1.js |
| arApi | 34323 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 34330 | 3 | — | 0480-tools-1.js |
| loadTech | 34336 | 4 | — | 0480-tools-1.js |
| jsonOf | 34340 | 1 | — | 0480-tools-1.js |
| techApi | 34341 | 23 | — | 0480-tools-1.js |
| openTech | 34364 | 3 | — | 0480-tools-1.js |
| openToolLine | 34368 | 1 | — | 0480-tools-1.js |
| itKindOf | 34373 | 17 | — | 0480-tools-1.js |
| itWork | 34390 | 4 | — | 0480-tools-1.js |
| itPreview | 34395 | 8 | — | 0480-tools-1.js |
| itCommit | 34404 | 13 | — | 0480-tools-1.js |
| updateItBand | 34420 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 34436 | 3 | — | 0480-tools-1.js |
| useTool | 34439 | 11 | — | 0480-tools-1.js |
| toolRow | 34450 | 5 | — | 0480-tools-1.js |
| openTools | 34455 | 57 | — | 0480-tools-1.js |
| PH_CATS | 34521 | 2 | — | 0480-tools-1.js |
| PV | 34524 | 23 | — | 0480-tools-1.js |
| PHYS | 34549 | 146 | — | 0480-tools-1.js |
| sigDigits | 34696 | 8 | — | 0480-tools-1.js |
| sigRound | 34708 | 16 | — | 0480-tools-1.js |
| unitShow | 34725 | 1 | — | 0480-tools-1.js |
| supNum | 34726 | 1 | — | 0480-tools-1.js |
| unitDim | 34729 | 8 | — | 0480-tools-1.js |
| closedExpr | 34740 | 1 | — | 0480-tools-1.js |
| physValue | 34741 | 16 | — | 0480-tools-1.js |
| physParse | 34758 | 6 | — | 0480-tools-1.js |
| physAsk | 34777 | 1 | — | 0480-tools-1.js |
| physGate | 34779 | 21 | — | 0480-tools-1.js |
| physSolve | 34800 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 34852 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 35049 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 35050 | 1 | — | 0480-tools-1.js |
| prRng | 35053 | 5 | — | 0480-tools-1.js |
| prGcd | 35058 | 1 | — | 0480-tools-1.js |
| prQ | 35059 | 1 | — | 0480-tools-1.js |
| prQtext | 35060 | 1 | — | 0480-tools-1.js |
| prPoly | 35063 | 9 | — | 0480-tools-1.js |
| prMake | 35073 | 75 | — | 0480-tools-1.js |
| prSteps | 35149 | 1 | — | 0480-tools-1.js |
| prAsk | 35150 | 6 | — | 0480-tools-1.js |
| prAnswer | 35157 | 8 | — | 0480-tools-1.js |
| prParts | 35166 | 7 | — | 0480-tools-1.js |
| prJudge | 35174 | 23 | — | 0480-tools-1.js |
| prHint | 35198 | 11 | — | 0480-tools-1.js |
| prRedo | 35209 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 35210 | 1 | — | 0480-tools-1.js |
| prRedoDel | 35211 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 35215 | 2 | — | 0480-tools-1.js |
| prIsIT | 35217 | 1 | — | 0480-tools-1.js |
| prSub | 35218 | 1 | — | 0480-tools-1.js |
| prGroup4 | 35219 | 1 | — | 0480-tools-1.js |
| prMakeIT | 35220 | 76 | — | 0480-tools-1.js |
| prAskIT | 35296 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 35322 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 35334 | 18 | — | 0480-tools-1.js |
| prHintIT | 35353 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 35381 | 32 | — | 0480-tools-1.js |
| itGoName | 35529 | 6 | — | 0490-tools-2.js |
| itGo | 35535 | 4 | — | 0490-tools-2.js |
| itIndexInto | 35540 | 23 | — | 0490-tools-2.js |
| openITIndex | 35563 | 12 | — | 0490-tools-2.js |
| prPrintPage | 35577 | 13 | — | 0490-tools-2.js |
| prPrint | 35590 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 35600 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 35710 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 35794 | 1 | — | 0490-tools-2.js |
| cardOf | 35803 | 1 | — | 0490-tools-2.js |
| levelName | 35804 | 1 | — | 0490-tools-2.js |
| openLearn | 35805 | 30 | — | 0490-tools-2.js |
| cardGraph | 35836 | 37 | — | 0490-tools-2.js |
| cardExample | 35877 | 18 | — | 0490-tools-2.js |
| cardSection | 35895 | 1 | — | 0490-tools-2.js |
| symLearned | 35912 | 1 | — | 0490-tools-2.js |
| symDictInto | 35913 | 25 | — | 0490-tools-2.js |
| symExample | 35942 | 7 | — | 0490-tools-2.js |
| symSlider | 35950 | 28 | — | 0490-tools-2.js |
| openSymCard | 35979 | 25 | — | 0490-tools-2.js |
| openSymPractice | 36006 | 33 | — | 0490-tools-2.js |
| openCard | 36040 | 34 | — | 0490-tools-2.js |
| autoArgs | 36075 | 1 | — | 0490-tools-2.js |
| openAutoCard | 36076 | 27 | — | 0490-tools-2.js |
| keyWhere | 36107 | 8 | — | 0490-tools-2.js |
| howShown | 36115 | 1 | — | 0490-tools-2.js |
| howGo | 36116 | 1 | — | 0490-tools-2.js |
| howRow | 36117 | 9 | — | 0490-tools-2.js |
| cardForLine | 36127 | 24 | — | 0490-tools-2.js |
| cardKeys | 36152 | 1 | — | 0490-tools-2.js |
| cardHow | 36157 | 7 | — | 0490-tools-2.js |
| lsE | 36165 | 1 | — | 0490-tools-2.js |
| lsS | 36166 | 1 | — | 0490-tools-2.js |
| ownText | 36168 | 1 | — | 0490-tools-2.js |
| lessonFill | 36179 | 10 | — | 0490-tools-2.js |
| prHow | 36191 | 1 | — | 0490-tools-2.js |
| unitSheet | 36194 | 10 | — | 0490-tools-2.js |
| newestLine | 36207 | 1 | — | 0490-tools-2.js |
| openToolId | 36208 | 1 | — | 0490-tools-2.js |
| open3dTry | 36209 | 7 | — | 0490-tools-2.js |
| needLine | 36216 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 36217 | 36 | — | 0490-tools-2.js |
| openAppCard | 36253 | 9 | — | 0490-tools-2.js |
| ownFormulas | 36272 | 4 | — | 0490-tools-2.js |
| openAreaTool | 36277 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 36285 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 36297 | 8 | — | 0500-lists.js |
| openLists | 36305 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 36329 | 2 | — | 0510-result-actions.js |
| copyActs | 36331 | 1 | — | 0510-result-actions.js |
| valueSheet | 36332 | 6 | — | 0510-result-actions.js |
| resultSheet | 36346 | 11 | — | 0510-result-actions.js |
| shownToEngine | 36359 | 7 | — | 0510-result-actions.js |
| keepResult | 36374 | 8 | — | 0510-result-actions.js |
| keepResultLine | 36384 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 36560 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 36768 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 36810 | 1 | — | 0520-settings.js |
| updateChips | 36811 | 12 | — | 0520-settings.js |
| fitBar | 36831 | 6 | — | 0520-settings.js |
| fitEntry | 36856 | 27 | — | 0520-settings.js |
| fieldInSight | 36885 | 6 | — | 0520-settings.js |
| setPrecisionNow | 36895 | 10 | — | 0520-settings.js |
| precisionOther | 36906 | 6 | — | 0520-settings.js |
| cycle | 36912 | 7 | — | 0520-settings.js |
| quickNow | 36923 | 1 | — | 0520-settings.js |
| quickSheet | 36924 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 36946 | 6 | — | 0520-settings.js |
| saveSettings | 36957 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 36975 | 5 | — | 0530-about.js |
| shareApp | 36981 | 6 | — | 0530-about.js |
| sendFeedback | 36989 | 9 | — | 0530-about.js |
| openAbout | 36998 | 51 | — | 0530-about.js |
| loadLicenses | 37050 | 10 | — | 0530-about.js |
| openLicenses | 37060 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 37089 | 1 | — | 0540-pro.js |
| proPrompt | 37095 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 37132 | 5 | — | 0540-pro.js |
| openTerms | 37140 | 1 | — | 0540-pro.js |
| cautionLine | 37146 | 4 | — | 0540-pro.js |
| joinSentences | 37151 | 4 | — | 0540-pro.js |
| PRO_FIXED | 37156 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 37168 | 1 | — | 0540-pro.js |
| PRO_LINE | 37170 | 24 | — | 0540-pro.js |
| PRO_INFO | 37195 | 32 | — | 0540-pro.js |
| proFeatures | 37231 | 7 | — | 0540-pro.js |
| proIco | 37261 | 6 | — | 0540-pro.js |
| freeFeatures | 37268 | 6 | — | 0540-pro.js |
| openPro | 37274 | 7 | — | 0540-pro.js |
| proStrip | 37285 | 18 | — | 0540-pro.js |
| fillPro | 37303 | 78 | — | 0540-pro.js |
| buyPro | 37381 | 4 | — | 0540-pro.js |
| restorePro | 37385 | 5 | — | 0540-pro.js |
| proChanged | 37391 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 37407 | 30 | — | 0550-export.js |
| plainNumber | 37442 | 4 | — | 0550-export.js |
| clearHistImport | 37454 | 4 | histImport | 0550-export.js |
| importHistory | 37458 | 6 | histImport | 0550-export.js |
| csvContext | 37479 | 6 | — | 0550-export.js |
| readContext | 37485 | 13 | — | 0550-export.js |
| mapSnapshot | 37498 | 1 | — | 0550-export.js |
| fitFormOk | 37503 | 1 | — | 0550-export.js |
| histArith | 37504 | 1 | — | 0550-export.js |
| histValueOk | 37505 | 1 | — | 0550-export.js |
| saysExact | 37508 | 1 | — | 0550-export.js |
| keptValueOk | 37509 | 1 | — | 0550-export.js |
| histDec | 37517 | 1 | — | 0550-export.js |
| histKindCell | 37525 | 1 | — | 0550-export.js |
| histValueCell | 37533 | 1 | — | 0550-export.js |
| histSolFits | 37536 | 9 | — | 0550-export.js |
| histValueFits | 37548 | 21 | — | 0550-export.js |
| histToolFromFile | 37573 | 15 | — | 0550-export.js |
| exprForm | 37592 | 1 | — | 0550-export.js |
| histKeyExpr | 37593 | 1 | — | 0550-export.js |
| histFromComma | 37595 | 7 | — | 0550-export.js |
| histFromFile | 37606 | 6 | — | 0550-export.js |
| histExprFromFile | 37615 | 4 | — | 0550-export.js |
| histMinute | 37621 | 1 | — | 0550-export.js |
| histFileSame | 37634 | 23 | — | 0550-export.js |
| histAnswerKey | 37660 | 6 | — | 0550-export.js |
| histSameLine | 37669 | 2 | — | 0550-export.js |
| renumberRead | 37675 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 37690 | 6 | — | 0550-export.js |
| parseHistoryFile | 37697 | 94 | — | 0550-export.js |
| histCsvKey | 37816 | 1 | — | 0550-export.js |
| readHistoryFile | 37825 | 85 | histPinned | 0550-export.js |
| historyFileText | 37914 | 1 | — | 0550-export.js |
| exportHistory | 37917 | 18 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 37941 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 37946 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 37954 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 37964 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 37970 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 37979 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 37997 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 38027 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 38050 | 7 | — | 0560-quick-ways-into-the.js |
| saveText | 38062 | 11 | savingWhat | 0560-quick-ways-into-the.js |
| fileSaved | 38073 | 15 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 38111 | 7 | — | 0570-back-pause.js |
| resetKeys | 38122 | 5 | — | 0570-back-pause.js |
| resetSheet | 38127 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 38152 | 12 | — | 0570-back-pause.js |
| undoReady | 38166 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 38170 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 38172 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 38175 | 7 | — | 0570-back-pause.js |
| resetAll | 38182 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 38212 | 5 | — | 0570-back-pause.js |
| putBackDefs | 38221 | 23 | — | 0570-back-pause.js |
| defsOf | 38244 | 1 | — | 0570-back-pause.js |
| namesGone | 38246 | 10 | — | 0570-back-pause.js |
| putBackLater | 38259 | 7 | — | 0570-back-pause.js |
| lostSheet | 38268 | 10 | — | 0570-back-pause.js |
| resetUndo | 38278 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 38339 | 7 | — | 0570-back-pause.js |
| backupPartOf | 38348 | 4 | — | 0570-back-pause.js |
| plainObj | 38352 | 1 | — | 0570-back-pause.js |
| keptInner | 38354 | 1 | — | 0570-back-pause.js |
| nameOk | 38356 | 1 | — | 0570-back-pause.js |
| textOk | 38357 | 1 | — | 0570-back-pause.js |
| defVarOk | 38358 | 1 | — | 0570-back-pause.js |
| defFuncOk | 38359 | 1 | — | 0570-back-pause.js |
| symIdsOk | 38362 | 2 | — | 0570-back-pause.js |
| backupValue | 38365 | 57 | — | 0570-back-pause.js |
| backupCheck | 38425 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 38474 | 4 | — | 0570-back-pause.js |
| utf8Size | 38499 | 10 | — | 0570-back-pause.js |
| megabytes | 38509 | 1 | — | 0570-back-pause.js |
| groupedInt | 38510 | 1 | — | 0570-back-pause.js |
| backupOver | 38512 | 35 | — | 0570-back-pause.js |
| backupData | 38548 | 24 | — | 0570-back-pause.js |
| backupExport | 38572 | 31 | — | 0570-back-pause.js |
| backupSaved | 38604 | 12 | — | 0570-back-pause.js |
| backupImportPick | 38618 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 38636 | 13 | — | 0570-back-pause.js |
| backupArrived | 38650 | 7 | — | 0570-back-pause.js |
| backupSheet | 38658 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 38688 | 1 | — | 0570-back-pause.js |
| defineEach | 38690 | 13 | — | 0570-back-pause.js |
| backupApply | 38703 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 38754 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 38755 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 38788 | 3 | — | 0580-boot.js |
| activeSkin | 38791 | 1 | — | 0580-boot.js |
| skinFace | 38793 | 6 | — | 0580-boot.js |
| openSettingAt | 38800 | 8 | — | 0580-boot.js |
| openThemes | 38809 | 5 | — | 0580-boot.js |
| closeSkinTip | 38819 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 38820 | 21 | skinTip | 0580-boot.js |
| tellBars | 38844 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 38854 | 7 | — | 0580-boot.js |
| addKeyHint | 38862 | 4 | — | 0580-boot.js |
| syncKeyHints | 38866 | 6 | — | 0580-boot.js |
| fitKeyHints | 38874 | 13 | — | 0580-boot.js |
| applyTheme | 38888 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 38919 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 38944 | 19 | — | 0580-boot.js |
| chooseLanguage | 38966 | 5 | — | 0580-boot.js |
| langAutoLabel | 38972 | 5 | — | 0580-boot.js |
| langAutoNote | 38977 | 1 | — | 0580-boot.js |
| setLanguage | 38978 | 25 | — | 0580-boot.js |
| boot | 39027 | 29 | — | 0580-boot.js |
| startupMark | 39061 | 8 | — | 0580-boot.js |
| startEngine | 39069 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
