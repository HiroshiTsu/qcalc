# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 39,141、ページの関数の一番上の関数 1,797、共有の変数（let）123。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 24663 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 32806 | 747 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 31822 | 684 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 26080 | 533 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5712 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 33716 | 255 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| modelOverlay | 24407 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 27534 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 29629 | 220 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 14746 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 36569 | 208 | settings | 0520-settings.js |
| curveSolidShape | 18109 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 26749 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23492 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9677 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 20798 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 34861 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22485 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21570 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18332 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 23284 | 161 | 3D plot | 0300-3d-plot-2.js |
| applyHistEdit | 12185 | 160 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| notePasteRead | 31418 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 27960 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 18896 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 34558 | 146 | tools | 0480-tools-1.js |
| revShells | 17588 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 17852 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5022 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15450 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12354 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1864 | 7 | 10 | addToolLine, commitWork, keepResultLine, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2859 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| histNo | 1686 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11419 | 40 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1871 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2364 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 28141 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8792 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2826 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 28254 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 31694 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1868 | 57 | 2 | keepLine, releaseKept |
| histSel | 1846 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1873 | 8 | 2 | liveCell, liveCellOff |
| page | 2155 | 8 | 2 | setPage, settingsChanged |
| sugData | 13496 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1848 | 5 | 2 | memAdd, memOp |
| backupTip | 38762 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1846 | 4 | 2 | closeNews, showNews |
| fromBand | 1874 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5641 | 4 | 2 | commit, commitWork |
| ansLater | 569 | 3 | 2 | ansAgain, ansBack |
| committing | 5641 | 3 | 2 | commit, commitWork |
| skinTip | 38827 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 347 | 2 | 2 | hideToast, toast |
| histQuery | 1846 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1873 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1944 | 2 | 2 | autoFold, foldKeys |
| refitT | 851 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 935 | 1 | 2 | openSettings, saveSettings |
| livePending | 1872 | 1 | 2 | exprChanged, showPreview |
| previewAgain | 3579 | 1 | 2 | runPreview, stopPreview |
| commitWaiting | 5641 | 1 | 2 | commitWork, startEngine |
| nextOpts | 12843 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13496 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 37460 | 1 | 2 | clearHistImport, importHistory |
| savingWhat | 38070 | 1 | 2 | fileSaved, saveText |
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
| digitsSeen | 29051 | 4 | 1 | digitsMark |
| histReveal | 1877 | 3 | 1 | revealHistLine |
| pinch | 2004 | 3 | 1 | bindPinch |
| engineName | 36974 | 3 | 1 | startEngine |
| ansFromPage | 579 | 2 | 1 | setAnsFromPage |
| liveRes | 1872 | 2 | 1 | showPreview |
| progEl | 2536 | 2 | 1 | progBand |
| rpnEl | 2736 | 2 | 1 | rpnPaint |
| previewTimer | 3579 | 2 | 1 | exprChanged |
| busyTimer | 5641 | 2 | 1 | commitWork |
| flashTimer | 6005 | 2 | 1 | flashRecorded |
| iRad | 15856 | 2 | 1 | computeCurveSolid |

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
| fitLines | 4429 | 33 | — | 0090-elements-2.js |
| isMathWord | 4465 | 1 | — | 0090-elements-2.js |
| mathResult | 4468 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4679 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4680 | 6 | — | 0090-elements-2.js |
| argName | 4766 | 8 | — | 0090-elements-2.js |
| argNames | 4774 | 1 | — | 0090-elements-2.js |
| kindText | 4775 | 7 | — | 0090-elements-2.js |
| localMessage | 4784 | 16 | — | 0090-elements-2.js |
| sayable | 4808 | 1 | — | 0090-elements-2.js |
| POLE | 4809 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4810 | 1 | — | 0090-elements-2.js |
| typedCall | 4812 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4816 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4827 | 1 | — | 0100-giac-1.js |
| casKind | 4831 | 4 | — | 0100-giac-1.js |
| lateReply | 4835 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4837 | 10 | — | 0100-giac-1.js |
| typedDecimal | 4850 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4851 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4861 | 7 | — | 0100-giac-1.js |
| casHint | 4869 | 13 | — | 0100-giac-1.js |
| casLoad | 4885 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4889 | 9 | — | 0100-giac-1.js |
| casFailText | 4900 | 1 | — | 0100-giac-1.js |
| casPlain | 4907 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4908 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4913 | 6 | — | 0100-giac-1.js |
| casChecks | 4922 | 1 | — | 0100-giac-1.js |
| casSame | 4923 | 1 | — | 0100-giac-1.js |
| casClose | 4923 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4924 | 1 | — | 0100-giac-1.js |
| casCheck | 4924 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4931 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4961 | 21 | — | 0100-giac-1.js |
| casAngled | 4987 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4993 | 16 | — | 0100-giac-1.js |
| casSigned | 5012 | 9 | — | 0100-giac-1.js |
| casTry | 5022 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5170 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5193 | 64 | — | 0100-giac-1.js |
| whyNone | 5258 | 6 | — | 0100-giac-1.js |
| topArgs | 5265 | 10 | — | 0100-giac-1.js |
| orderNote | 5277 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5280 | 1 | — | 0100-giac-1.js |
| engineForm | 5281 | 1 | — | 0100-giac-1.js |
| exactAgain | 5292 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5303 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5341 | 15 | — | 0100-giac-1.js |
| quantityName | 5356 | 1 | — | 0100-giac-1.js |
| dimText | 5358 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5370 | 4 | — | 0100-giac-1.js |
| unitsNamed | 5380 | 11 | — | 0100-giac-1.js |
| targetOf | 5392 | 19 | — | 0100-giac-1.js |
| dimSum | 5412 | 1 | — | 0100-giac-1.js |
| powersOf | 5413 | 1 | — | 0100-giac-1.js |
| sourceOf | 5415 | 17 | — | 0100-giac-1.js |
| KIND_NAME | 5434 | 1 | — | 0100-giac-1.js |
| oneOfKinds | 5435 | 1 | — | 0100-giac-1.js |
| otherKind | 5436 | 1 | — | 0100-giac-1.js |
| nearKind | 5439 | 2 | — | 0100-giac-1.js |
| showUnitLine | 5491 | 25 | — | 0100-giac-1.js |
| showPreview | 5524 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5536 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5537 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5538 | 39 | — | 0100-giac-1.js |
| inchHint | 5580 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5594 | 1 | — | 0100-giac-1.js |
| symbolNote | 5597 | 21 | — | 0100-giac-1.js |
| inNote | 5619 | 4 | — | 0100-giac-1.js |
| inchNote | 5623 | 10 | — | 0100-giac-1.js |
| cutMessage | 5634 | 6 | — | 0100-giac-1.js |
| fieldEnd | 5656 | 1 | — | 0100-giac-1.js |
| fieldStep | 5657 | 1 | — | 0100-giac-1.js |
| later | 5658 | 1 | — | 0100-giac-1.js |
| waits | 5659 | 1 | — | 0100-giac-1.js |
| commit | 5680 | 17 | committing, stopping | 0100-giac-1.js |
| unanswered | 5699 | 7 | — | 0100-giac-1.js |
| exactCame | 5709 | 3 | — | 0100-giac-1.js |
| commitWork | 5712 | 270 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5997 | 1 | — | 0100-giac-1.js |
| keptStale | 5998 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 6002 | 1 | — | 0100-giac-1.js |
| flashRecorded | 6006 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 6016 | 12 | — | 0100-giac-1.js |
| keepLine | 6028 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 6069 | 20 | — | 0100-giac-1.js |
| releaseKept | 6091 | 31 | kept | 0100-giac-1.js |
| keptRoom | 6123 | 1 | — | 0100-giac-1.js |
| keptCut | 6130 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6181 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6206 | 15 | defCount | 0100-giac-1.js |
| saveArgs | 6239 | 16 | — | 0100-giac-1.js |
| definitionKept | 6257 | 23 | — | 0100-giac-1.js |
| definitionMade | 6280 | 11 | — | 0100-giac-1.js |
| setInput | 6291 | 12 | — | 0100-giac-1.js |
| hasAns | 6309 | 1 | — | 0110-giac-2.js |
| ansResolved | 6310 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6331 | 7 | — | 0110-giac-2.js |
| announce | 6363 | 7 | — | 0110-giac-2.js |
| formBoxes | 6396 | 1 | — | 0110-giac-2.js |
| cfRow | 6398 | 1 | — | 0110-giac-2.js |
| cfCol | 6399 | 1 | — | 0110-giac-2.js |
| cfOp | 6400 | 1 | — | 0110-giac-2.js |
| cfBig | 6401 | 1 | — | 0110-giac-2.js |
| cfT | 6402 | 1 | — | 0110-giac-2.js |
| cfLbl | 6403 | 1 | — | 0110-giac-2.js |
| textWidth | 6503 | 1 | — | 0110-giac-2.js |
| cfTeX | 6505 | 1 | — | 0110-giac-2.js |
| renderTeX | 6506 | 4 | — | 0110-giac-2.js |
| scanBox | 6514 | 11 | — | 0110-giac-2.js |
| boxText | 6526 | 5 | — | 0110-giac-2.js |
| asUnknown | 6534 | 5 | — | 0110-giac-2.js |
| formUnknown | 6542 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6544 | 9 | — | 0110-giac-2.js |
| formVar | 6554 | 5 | — | 0110-giac-2.js |
| formValue | 6559 | 10 | — | 0110-giac-2.js |
| eqNames | 6570 | 4 | — | 0110-giac-2.js |
| countEq | 6574 | 1 | — | 0110-giac-2.js |
| formProblems | 6576 | 36 | — | 0110-giac-2.js |
| formMissing | 6613 | 9 | — | 0110-giac-2.js |
| openForm | 6623 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6746 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6808 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6832 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6882 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6886 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6921 | 7 | — | 0110-giac-2.js |
| showCellPos | 6928 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6933 | 27 | — | 0110-giac-2.js |
| equationsLayout | 6962 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6972 | 1 | — | 0110-giac-2.js |
| buildEquations | 6973 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 7007 | 2 | — | 0110-giac-2.js |
| removeEquation | 7009 | 10 | — | 0110-giac-2.js |
| eqVarNames | 7020 | 6 | — | 0110-giac-2.js |
| eqSide | 7027 | 5 | — | 0110-giac-2.js |
| solveExpr | 7032 | 13 | — | 0110-giac-2.js |
| matrixProblem | 7046 | 4 | — | 0110-giac-2.js |
| closeForm | 7050 | 11 | editTarget | 0110-giac-2.js |
| formNext | 7062 | 4 | — | 0110-giac-2.js |
| focusBox | 7069 | 8 | editTarget | 0110-giac-2.js |
| formMove | 7078 | 11 | — | 0110-giac-2.js |
| formEnter | 7092 | 17 | — | 0110-giac-2.js |
| formChanged | 7109 | 68 | — | 0110-giac-2.js |
| revealResult | 7181 | 14 | — | 0110-giac-2.js |
| formInsert | 7196 | 17 | — | 0110-giac-2.js |
| formCalculate | 7213 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7246 | 8 | — | 0110-giac-2.js |
| formRestore | 7254 | 8 | — | 0110-giac-2.js |
| formRemember | 7263 | 19 | — | 0110-giac-2.js |
| keepDraft | 7285 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7290 | 5 | — | 0110-giac-2.js |
| formStep | 7296 | 14 | — | 0110-giac-2.js |
| formClear | 7310 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7321 | 23 | — | 0110-giac-2.js |
| matrixCells | 7345 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7355 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7368 | 8 | — | 0110-giac-2.js |
| tableIn | 7385 | 18 | — | 0110-giac-2.js |
| splitRow | 7403 | 1 | — | 0110-giac-2.js |
| pasteValue | 7419 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7427 | 10 | — | 0110-giac-2.js |
| pastedValues | 7438 | 7 | — | 0110-giac-2.js |
| pastedCells | 7446 | 8 | — | 0110-giac-2.js |
| pasteText | 7456 | 6 | — | 0110-giac-2.js |
| clipApi | 7465 | 1 | — | 0110-giac-2.js |
| clipShow | 7468 | 4 | — | 0110-giac-2.js |
| clipLook | 7472 | 8 | — | 0110-giac-2.js |
| clipPaste | 7480 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7493 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7562 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7571 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7600 | 27 | — | 0110-giac-2.js |
| parseBlock | 7628 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7642 | 21 | — | 0110-giac-2.js |
| formPaste | 7663 | 28 | — | 0110-giac-2.js |
| splitTop | 7693 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7704 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7747 | 9 | — | 0110-giac-2.js |
| hasX | 7762 | 1 | — | 0110-giac-2.js |
| r6 | 7763 | 1 | — | 0110-giac-2.js |
| eqVars | 7764 | 4 | — | 0110-giac-2.js |
| formGraphable | 7768 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7788 | 12 | — | 0110-giac-2.js |
| around | 7800 | 1 | — | 0110-giac-2.js |
| pairText | 7801 | 1 | — | 0110-giac-2.js |
| formGraph | 7802 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7886 | 11 | — | 0120-giac-3.js |
| plotSystem | 7898 | 15 | — | 0120-giac-3.js |
| matrixRows | 7924 | 15 | — | 0120-giac-3.js |
| graphRoute | 7939 | 39 | — | 0120-giac-3.js |
| graphOf | 7978 | 23 | — | 0120-giac-3.js |
| graphLabel | 8002 | 2 | — | 0120-giac-3.js |
| plottable | 8009 | 3 | — | 0120-giac-3.js |
| updateNextBox | 8018 | 1 | — | 0120-giac-3.js |
| beforeClose | 8020 | 4 | — | 0120-giac-3.js |
| selectBox | 8026 | 17 | — | 0120-giac-3.js |
| firstPart | 8045 | 1 | — | 0120-giac-3.js |
| referenceParts | 8059 | 1 | — | 0120-giac-3.js |
| referenceText | 8060 | 1 | — | 0120-giac-3.js |
| replaceRefs | 8061 | 1 | — | 0120-giac-3.js |
| lineRefs | 8063 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 8064 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 8091 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8113 | 1 | — | 0120-giac-3.js |
| asValue | 8116 | 1 | — | 0120-giac-3.js |
| refsPut | 8118 | 23 | — | 0120-giac-3.js |
| putAns | 8147 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8158 | 1 | — | 0120-giac-3.js |
| isOwnName | 8169 | 1 | — | 0120-giac-3.js |
| ansApart | 8170 | 1 | — | 0120-giac-3.js |
| ansFixed | 8171 | 12 | — | 0120-giac-3.js |
| ansNot | 8183 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8197 | 1 | — | 0120-giac-3.js |
| hasConstant | 8230 | 4 | — | 0120-giac-3.js |
| rowValue | 8235 | 9 | — | 0120-giac-3.js |
| insertText | 8248 | 1 | — | 0120-giac-3.js |
| wrapValue | 8249 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8252 | 7 | — | 0120-giac-3.js |
| roundHowText | 8260 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8266 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8272 | 1 | — | 0120-giac-3.js |
| sureZeros | 8277 | 5 | — | 0120-giac-3.js |
| farFrom | 8283 | 8 | — | 0120-giac-3.js |
| halfUlp | 8292 | 1 | — | 0120-giac-3.js |
| keptValue | 8300 | 10 | — | 0120-giac-3.js |
| applyUnc | 8312 | 1 | — | 0120-giac-3.js |
| settlePM | 8317 | 1 | — | 0120-giac-3.js |
| settleUnc | 8322 | 23 | — | 0120-giac-3.js |
| pmRight | 8362 | 1 | — | 0120-giac-3.js |
| lossKind | 8363 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8378 | 1 | — | 0120-giac-3.js |
| lossFound | 8382 | 18 | — | 0120-giac-3.js |
| settleLoss | 8402 | 35 | — | 0120-giac-3.js |
| lossPreview | 8439 | 6 | — | 0120-giac-3.js |
| decParts | 8447 | 1 | — | 0120-giac-3.js |
| sigDigits | 8449 | 1 | — | 0120-giac-3.js |
| roundSig | 8451 | 1 | — | 0120-giac-3.js |
| decAgree | 8453 | 1 | — | 0120-giac-3.js |
| curPrecision | 8455 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8459 | 1 | — | 0120-giac-3.js |
| ansBack | 8475 | 10 | ansLater | 0120-giac-3.js |
| isSure | 8493 | 1 | — | 0120-giac-3.js |
| bigGet | 8499 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8502 | 1 | — | 0120-giac-3.js |
| bigTried | 8503 | 1 | — | 0120-giac-3.js |
| hpGet | 8504 | 1 | — | 0120-giac-3.js |
| selUnc | 8508 | 5 | — | 0120-giac-3.js |
| lineUsable | 8514 | 1 | — | 0120-giac-3.js |
| refApprox | 8516 | 7 | — | 0120-giac-3.js |
| refineRefs | 8527 | 36 | — | 0120-giac-3.js |
| askExact | 8573 | 8 | — | 0120-giac-3.js |
| askValue | 8581 | 8 | — | 0120-giac-3.js |
| sameAsShown | 8591 | 23 | — | 0120-giac-3.js |
| knowSure | 8616 | 26 | — | 0120-giac-3.js |
| sureRefs | 8643 | 6 | — | 0120-giac-3.js |
| lineAgain | 8654 | 1 | — | 0120-giac-3.js |
| ungrouped | 8655 | 1 | — | 0120-giac-3.js |
| bigExact | 8656 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8697 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8709 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8715 | 4 | — | 0120-giac-3.js |
| insertResult | 8720 | 37 | tapRef | 0120-giac-3.js |
| addTapMark | 8759 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8768 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8770 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8776 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8777 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8785 | 1 | — | 0120-giac-3.js |
| renderHistory | 8793 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8832 | 4 | — | 0120-giac-3.js |
| drawOlder | 8836 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8851 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8855 | 12 | — | 0120-giac-3.js |
| historyItem | 8868 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8931 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8957 | 16 | — | 0120-giac-3.js |
| oneItems | 8980 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8981 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8982 | 11 | — | 0120-giac-3.js |
| oneLines | 8993 | 14 | — | 0120-giac-3.js |
| edgeFade | 9009 | 6 | — | 0120-giac-3.js |
| fadeSel | 9019 | 1 | — | 0120-giac-3.js |
| fadesIn | 9020 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 9033 | 9 | — | 0120-giac-3.js |
| bindLongPress | 9045 | 27 | — | 0120-giac-3.js |
| placeNumbers | 9076 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 9128 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9129 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9137 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9172 | 1 | — | 0120-giac-3.js |
| historyMenu | 9173 | 93 | — | 0120-giac-3.js |
| functionOfX | 9269 | 8 | — | 0120-giac-3.js |
| outerParens | 9278 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9297 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9356 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9366 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9376 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 9389 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9394 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 9406 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9408 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9421 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9424 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9444 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9450 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9451 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9458 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9488 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9489 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9493 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9511 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9629 | 41 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9677 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9868 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9930 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9965 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9986 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 11100 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11114 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11117 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11123 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11124 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11141 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11145 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11146 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11158 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11168 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11230 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11270 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11403 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11445 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11452 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11453 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11465 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11466 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11467 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11468 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11474 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11500 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11514 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11521 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11537 | 61 | — | 0150-a-line-of-the.js |
| liveCell | 11605 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11647 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11656 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11665 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11674 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11684 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11700 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11708 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11714 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11730 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11735 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11747 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11748 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11750 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11753 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11759 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11772 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11773 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11775 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11782 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11800 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11811 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11816 | 17 | — | 0150-a-line-of-the.js |
| ownAns | 11837 | 9 | — | 0150-a-line-of-the.js |
| heldFor | 11847 | 6 | — | 0150-a-line-of-the.js |
| memValue | 11857 | 6 | — | 0150-a-line-of-the.js |
| memPut | 11864 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 11872 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11873 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 11922 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11926 | 10 | — | 0150-a-line-of-the.js |
| recalcNamed | 11936 | 44 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11985 | 14 | — | 0150-a-line-of-the.js |
| defAbove | 12003 | 1 | — | 0150-a-line-of-the.js |
| usedNames | 12004 | 1 | — | 0150-a-line-of-the.js |
| namesOf | 12005 | 1 | — | 0150-a-line-of-the.js |
| isFunction | 12006 | 1 | — | 0150-a-line-of-the.js |
| namesAt | 12008 | 6 | — | 0150-a-line-of-the.js |
| namesPast | 12015 | 1 | — | 0150-a-line-of-the.js |
| giveLine | 12018 | 13 | — | 0150-a-line-of-the.js |
| giveNames | 12031 | 1 | — | 0150-a-line-of-the.js |
| namesBack | 12033 | 7 | — | 0150-a-line-of-the.js |
| editDependents | 12044 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 12052 | 25 | — | 0150-a-line-of-the.js |
| isAnsNow | 12080 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 12082 | 14 | — | 0150-a-line-of-the.js |
| redrawEntries | 12096 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 12112 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12146 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12160 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12167 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12168 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12180 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12185 | 160 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12346 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12356 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12374 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12383 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12404 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12410 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12431 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12437 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12447 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12462 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12494 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12499 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12538 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12568 | 4 | — | 0150-a-line-of-the.js |
| layers | 12572 | 17 | — | 0150-a-line-of-the.js |
| panel | 12591 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12636 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12711 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12719 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 12736 | 50 | — | 0150-a-line-of-the.js |
| openRates | 12787 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 12817 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 12844 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 12849 | 14 | — | 0160-examples.js |
| runStarter | 12863 | 6 | nextOpts | 0160-examples.js |
| inRadians | 12873 | 1 | — | 0160-examples.js |
| useExample | 13015 | 4 | — | 0160-examples.js |
| openExamples | 13019 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 13055 | 8 | — | 0170-catalogs.js |
| readCatalog | 13063 | 32 | — | 0170-catalogs.js |
| addPrefixed | 13117 | 8 | — | 0170-catalogs.js |
| addCurrencies | 13125 | 7 | — | 0170-catalogs.js |
| catName | 13173 | 1 | — | 0170-catalogs.js |
| openCatalog | 13335 | 68 | — | 0170-catalogs.js |
| localName | 13408 | 8 | — | 0170-catalogs.js |
| catalogRow | 13416 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13456 | 6 | — | 0170-catalogs.js |
| argSep | 13464 | 1 | — | 0170-catalogs.js |
| syntaxText | 13465 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13476 | 4 | — | 0170-catalogs.js |
| useItem | 13480 | 5 | — | 0170-catalogs.js |
| unitText | 13523 | 5 | — | 0170-catalogs.js |
| loadSugData | 13528 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13535 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13563 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13579 | 15 | — | 0170-catalogs.js |
| unitsIn | 13596 | 14 | — | 0170-catalogs.js |
| unitNote | 13610 | 1 | — | 0170-catalogs.js |
| conversionChips | 13640 | 13 | — | 0170-catalogs.js |
| nameChips | 13655 | 40 | — | 0170-catalogs.js |
| unitCategory | 13696 | 4 | — | 0170-catalogs.js |
| showSuggest | 13700 | 11 | — | 0170-catalogs.js |
| applySuggest | 13712 | 22 | — | 0170-catalogs.js |
| ARG_WORDS | 13739 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 13781 | 62 | — | 0170-catalogs.js |
| argContext | 13849 | 18 | — | 0170-catalogs.js |
| updateArgHint | 13867 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 13904 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 13936 | 1 | — | 0180-plot.js |
| topParts | 13938 | 12 | — | 0180-plot.js |
| topEquals | 13951 | 9 | — | 0180-plot.js |
| polarText | 13961 | 1 | — | 0180-plot.js |
| lineItems | 13963 | 28 | — | 0180-plot.js |
| equal2dKey | 13995 | 1 | — | 0180-plot.js |
| equal2dFor | 13996 | 9 | — | 0180-plot.js |
| plotItems | 14005 | 7 | — | 0180-plot.js |
| itemDefines | 14015 | 1 | — | 0180-plot.js |
| boxKind | 14030 | 1 | — | 0180-plot.js |
| tRange | 14032 | 1 | — | 0180-plot.js |
| sampleCurve | 14034 | 28 | — | 0180-plot.js |
| marchCells | 14064 | 48 | — | 0180-plot.js |
| gridAxis | 14112 | 1 | — | 0180-plot.js |
| computeImplicit | 14114 | 50 | — | 0180-plot.js |
| implicitWindow | 14165 | 8 | — | 0180-plot.js |
| shownExpr | 14176 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14188 | 1 | — | 0190-sliders.js |
| fkLetters | 14191 | 4 | — | 0190-sliders.js |
| sliderLetters | 14195 | 10 | — | 0190-sliders.js |
| withSliders | 14206 | 4 | — | 0190-sliders.js |
| sliderOf | 14213 | 9 | — | 0190-sliders.js |
| sliderSet | 14222 | 5 | — | 0190-sliders.js |
| sliderValues | 14227 | 5 | — | 0190-sliders.js |
| sliderShown | 14232 | 1 | — | 0190-sliders.js |
| sliderBox | 14235 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14363 | 22 | — | 0190-sliders.js |
| sliderGif | 14387 | 39 | — | 0190-sliders.js |
| frameWithBand | 14427 | 12 | — | 0190-sliders.js |
| closedCurve | 14441 | 6 | — | 0190-sliders.js |
| selfCrossings | 14453 | 35 | — | 0190-sliders.js |
| crossesItself | 14488 | 40 | — | 0190-sliders.js |
| polarCover | 14537 | 42 | — | 0190-sliders.js |
| overlapShare | 14579 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14619 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14650 | 1 | — | 0190-sliders.js |
| curveValue | 14651 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 14672 | 23 | — | 0190-sliders.js |
| computeCurves | 14695 | 12 | — | 0190-sliders.js |
| curvesBox | 14708 | 8 | — | 0190-sliders.js |
| drawCurves | 14716 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 14736 | 10 | — | 0190-sliders.js |
| openPlot | 14746 | 213 | — | 0190-sliders.js |
| openPlotWith | 14967 | 30 | — | 0190-sliders.js |
| askEngine | 15002 | 4 | — | 0190-sliders.js |
| askNumber | 15011 | 4 | — | 0190-sliders.js |
| askText | 15017 | 1 | — | 0190-sliders.js |
| withoutC | 15021 | 8 | — | 0190-sliders.js |
| applyPending | 15030 | 45 | — | 0190-sliders.js |
| compute | 15075 | 98 | — | 0190-sliders.js |
| autoView | 15173 | 50 | — | 0190-sliders.js |
| ctlRoom | 15224 | 4 | — | 0190-sliders.js |
| withoutRoom | 15229 | 5 | — | 0190-sliders.js |
| gifRoom | 15235 | 5 | — | 0190-sliders.js |
| niceStep | 15240 | 6 | — | 0190-sliders.js |
| fmt | 15247 | 7 | — | 0190-sliders.js |
| gridValues | 15256 | 8 | — | 0190-sliders.js |
| viewOk | 15265 | 4 | — | 0190-sliders.js |
| draw | 15269 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15380 | 27 | — | 0190-sliders.js |
| shortValue | 15409 | 10 | — | 0190-sliders.js |
| zoom | 15419 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15450 | 134 | — | 0190-sliders.js |
| showPoint | 15584 | 22 | — | 0190-sliders.js |
| setItems | 15607 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15639 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 15687 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 15688 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 15693 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 15709 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 15713 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 15714 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 15729 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 15758 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 15768 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 15793 | 51 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 15854 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 15859 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 15860 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 15862 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 15866 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 15877 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 15888 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 15898 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 15924 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 15942 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 15966 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 15978 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 15987 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 15990 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 15992 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 16000 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 16020 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 16043 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 16051 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 16053 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 16067 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 16093 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 16095 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 16101 | 15 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 16116 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16124 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16126 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16146 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16169 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16175 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16182 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16204 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16235 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16241 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16251 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16283 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16303 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16305 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16315 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16333 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16341 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16348 | 14 | — | 0220-only-where-the-functions.js |
| intersectParts | 16365 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16377 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16390 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16392 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16397 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16403 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16404 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16406 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16407 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16414 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16424 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16432 | 50 | — | 0220-only-where-the-functions.js |
| arcByValues | 16484 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16489 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16497 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16512 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16544 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 16613 | 65 | — | 0230-area.js |
| syncAreaBox | 16679 | 8 | — | 0230-area.js |
| setAreaOpen | 16689 | 11 | — | 0230-area.js |
| revToggled | 16702 | 11 | — | 0230-area.js |
| revFailed | 16721 | 6 | — | 0230-area.js |
| revLit | 16727 | 1 | — | 0230-area.js |
| revTo3d | 16728 | 25 | — | 0230-area.js |
| revHint | 16755 | 13 | — | 0230-area.js |
| revReady | 16770 | 7 | — | 0230-area.js |
| buildShapes | 16781 | 27 | — | 0230-area.js |
| buildShapes2d | 16808 | 1 | — | 0230-area.js |
| drawShape2d | 16811 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 16823 | 23 | — | 0230-area.js |
| areaG | 16846 | 1 | — | 0230-area.js |
| areaTyped | 16850 | 1 | — | 0230-area.js |
| areaPairChanged | 16851 | 69 | — | 0230-area.js |
| areaEdgeMoved | 16923 | 16 | — | 0230-area.js |
| findCrossings | 16943 | 44 | — | 0230-area.js |
| crossingsOver | 16990 | 12 | — | 0230-area.js |
| niceNumber | 17004 | 14 | — | 0230-area.js |
| short | 17018 | 1 | — | 0230-area.js |
| splitRoots | 17020 | 8 | — | 0230-area.js |
| computeArea | 17031 | 12 | — | 0230-area.js |
| areaNotDrawn | 17044 | 10 | — | 0230-area.js |
| areaKey | 17055 | 4 | — | 0230-area.js |
| showAreaMode | 17059 | 7 | — | 0230-area.js |
| setAreaMode | 17066 | 11 | — | 0230-area.js |
| revealArea | 17078 | 9 | — | 0230-area.js |
| computeAreaOnly | 17088 | 95 | — | 0230-area.js |
| seriesY | 17185 | 11 | — | 0230-area.js |
| drawArea | 17196 | 88 | — | 0230-area.js |
| fmtK | 17285 | 5 | — | 0230-area.js |
| revState | 17291 | 4 | — | 0230-area.js |
| revUndoable | 17295 | 12 | — | 0230-area.js |
| revRestore | 17307 | 7 | — | 0230-area.js |
| revOpen | 17315 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17334 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17335 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17337 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17342 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17354 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17357 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17370 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17385 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17434 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17441 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17448 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17459 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17482 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17503 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17517 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17527 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17531 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 17586 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 17588 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 17734 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 17761 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 17852 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 17998 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 18030 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 18043 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 18059 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 18060 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 18062 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 18074 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 18087 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 18094 | 4 | — | 0240-solids-of-revolution.js |
| radText | 18098 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18109 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18315 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18332 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18498 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18516 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18519 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18543 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18563 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18570 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 18595 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 18608 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 18674 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 18787 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 18822 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 18835 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 18865 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 18887 | 1 | — | 0260-volume.js |
| shapeTo3d | 18889 | 7 | — | 0260-volume.js |
| buildVolume3d | 18896 | 146 | — | 0260-volume.js |
| volumeAuto | 19044 | 10 | — | 0260-volume.js |
| volumeAndSurface | 19056 | 7 | — | 0260-volume.js |
| drawSphere | 19065 | 26 | — | 0260-volume.js |
| clearVolume | 19092 | 8 | — | 0260-volume.js |
| setVolumeShade | 19102 | 15 | — | 0260-volume.js |
| solidNow | 19125 | 7 | — | 0260-volume.js |
| showSolidValues | 19132 | 17 | — | 0260-volume.js |
| solidRefresh | 19150 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19155 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19162 | 30 | — | 0260-volume.js |
| volumeSetup | 19193 | 10 | — | 0260-volume.js |
| realRegion | 19213 | 10 | — | 0260-volume.js |
| findRealRegion | 19223 | 58 | — | 0260-volume.js |
| signChanges | 19282 | 9 | — | 0260-volume.js |
| polar | 19291 | 1 | — | 0260-volume.js |
| regionExpr | 19294 | 6 | — | 0260-volume.js |
| regionNumeric | 19302 | 10 | — | 0260-volume.js |
| regionDigits | 19313 | 1 | — | 0260-volume.js |
| regionExact | 19319 | 1 | — | 0260-volume.js |
| regionIntegral | 19322 | 8 | — | 0260-volume.js |
| aboutValue | 19331 | 1 | — | 0260-volume.js |
| computeVolume | 19334 | 32 | — | 0260-volume.js |
| encOffer | 19369 | 9 | — | 0260-volume.js |
| computeSurface | 19380 | 71 | — | 0260-volume.js |
| encD | 19474 | 1 | — | 0260-volume.js |
| encGrid | 19476 | 5 | — | 0260-volume.js |
| encParts | 19482 | 22 | — | 0260-volume.js |
| encEdge | 19506 | 14 | — | 0260-volume.js |
| nearSimples | 19521 | 12 | — | 0260-volume.js |
| nearSimple | 19533 | 1 | — | 0260-volume.js |
| shiftSq | 19535 | 1 | — | 0260-volume.js |
| encValues | 19537 | 1 | — | 0260-volume.js |
| encRound | 19539 | 39 | — | 0260-volume.js |
| encRect | 19580 | 33 | — | 0260-volume.js |
| encSum | 19615 | 28 | — | 0260-volume.js |
| encNumeric | 19645 | 6 | — | 0260-volume.js |
| encText | 19652 | 12 | — | 0260-volume.js |
| encExpr | 19666 | 13 | — | 0260-volume.js |
| encIntegral | 19681 | 20 | — | 0260-volume.js |
| encRegion | 19704 | 34 | — | 0260-volume.js |
| computeEnclosed | 19739 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 19829 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 19830 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 19843 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 19855 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 19876 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 19878 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 19978 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 20051 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 20068 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 20068 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 20070 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 20078 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 20093 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 20101 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20107 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20142 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20152 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20164 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20248 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20254 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20263 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20342 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20344 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20353 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20378 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20409 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20475 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20495 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20508 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20519 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20520 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20526 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20584 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 20585 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 20585 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 20586 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 20587 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 20588 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 20589 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 20626 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 20640 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 20641 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 20647 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 20671 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 20680 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 20715 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 20722 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 20725 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 20732 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 20750 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 20757 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 20785 | 6 | — | 0290-3d-plot-1.js |
| viridis | 20792 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 20797 | 1 | — | 0290-3d-plot-1.js |
| build3d | 20798 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 20988 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 21001 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 21051 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 21059 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 21075 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21109 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21127 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21128 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21135 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21141 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21153 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21158 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21173 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21192 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21213 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21263 | 10 | — | 0290-3d-plot-1.js |
| labText | 21274 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21277 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21278 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21289 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21304 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21309 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21328 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21343 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21372 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21374 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21376 | 1 | — | 0290-3d-plot-1.js |
| digits | 21378 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21388 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21392 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21399 | 29 | — | 0290-3d-plot-1.js |
| digText | 21429 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21438 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21440 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21442 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21446 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21458 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21538 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21547 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21563 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21570 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 21743 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 21770 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 21799 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 21820 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 21832 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 21845 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 21858 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 21916 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 21919 | 12 | — | 0290-3d-plot-1.js |
| specRims | 21948 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 22026 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 22057 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 22098 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22143 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22150 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22156 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22165 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22170 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22176 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22177 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22178 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22182 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22183 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22184 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22192 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22244 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22268 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22325 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22355 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22388 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22412 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22419 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22478 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22485 | 177 | — | 0300-3d-plot-2.js |
| matLook | 22696 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 22715 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 22758 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 22761 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 22762 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 22764 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 22768 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 22774 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 22889 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 22938 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 22958 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 23093 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23106 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23163 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23284 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23449 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23492 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 23693 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 23714 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 23716 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 23727 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 23746 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 23777 | 1 | — | 0310-3d-plot-3.js |
| pp | 23779 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 23782 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 23789 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 23799 | 5 | — | 0310-3d-plot-3.js |
| earClip | 23806 | 32 | — | 0310-3d-plot-3.js |
| revolve | 23844 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 23884 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 23892 | 5 | — | 0310-3d-plot-3.js |
| extrude | 23899 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 23929 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 23931 | 5 | — | 0310-3d-plot-3.js |
| headPts | 23938 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 23955 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 23969 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 24044 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24159 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24229 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24258 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24311 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24336 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24395 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24407 | 251 | — | 0310-3d-plot-3.js |
| modelData | 24659 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 24663 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25450 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25463 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25484 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25515 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 25735 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 25736 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 25738 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 25747 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 25748 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 25750 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 25753 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 25754 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 25760 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 25771 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 25772 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 25785 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 25818 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 25832 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 25852 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 25875 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 25899 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 25919 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 25936 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 25941 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 25947 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 25961 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 25962 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 25979 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 26005 | 8 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 26016 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 26040 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 26053 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 26080 | 533 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 26623 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 26629 | 1 | — | 0340-solid-from-a-profile.js |
| pfRises | 26633 | 1 | — | 0340-solid-from-a-profile.js |
| pfDec | 26634 | 1 | — | 0340-solid-from-a-profile.js |
| pfFrom | 26635 | 5 | — | 0340-solid-from-a-profile.js |
| pfPoints | 26641 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 26660 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 26718 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 26722 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 26728 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 26736 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 26749 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 26954 | 50 | sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 27011 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 27014 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 27017 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 27018 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 27019 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 27045 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 27052 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 27064 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 27073 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 27093 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27116 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27122 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27126 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27145 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27183 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27227 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27261 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27263 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27264 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27270 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27272 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27284 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27297 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27309 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27320 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27339 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27352 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27374 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27381 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27393 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27398 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27443 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27471 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27486 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27534 | 247 | — | 0370-volume-from-measured-values.js |
| showSphere | 27782 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 27807 | 14 | — | 0380-user-definitions.js |
| noteNames | 27822 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 27841 | 8 | — | 0380-user-definitions.js |
| noArgument | 27850 | 1 | — | 0380-user-definitions.js |
| savedForm | 27852 | 5 | — | 0380-user-definitions.js |
| defineAgain | 27857 | 30 | — | 0380-user-definitions.js |
| renameDef | 27891 | 9 | — | 0380-user-definitions.js |
| keepSaved | 27902 | 5 | — | 0380-user-definitions.js |
| defsNow | 27937 | 4 | — | 0380-user-definitions.js |
| definitionBack | 27943 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 27959 | 1 | — | 0380-user-definitions.js |
| openDefs | 27960 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 28115 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 28123 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 28142 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28170 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28180 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28181 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 28190 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 28201 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 28211 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 28255 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28276 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28288 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28301 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28314 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28315 | 28 | — | 0400-history-search-selection.js |
| selKey | 28348 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28349 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28373 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28398 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28406 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28435 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 28443 | 12 | — | 0400-history-search-selection.js |
| selMore | 28455 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 28528 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28533 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 28545 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 28546 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 28562 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 28571 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 28601 | 12 | — | 0410-memory-keys.js |
| memDecimal | 28615 | 7 | — | 0410-memory-keys.js |
| showMemory | 28622 | 10 | — | 0410-memory-keys.js |
| memOp | 28638 | 18 | memory | 0410-memory-keys.js |
| unitNow | 28657 | 1 | — | 0410-memory-keys.js |
| memRecall | 28666 | 3 | — | 0410-memory-keys.js |
| memAdd | 28671 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_231 | 28741 | 14 | — | 0420-what-is-new.js |
| NEWS_23 | 28755 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 28772 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 28777 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 28794 | 9 | — | 0420-what-is-new.js |
| newsOlder | 28804 | 5 | — | 0420-what-is-new.js |
| CARDS | 28811 | 7 | — | 0420-what-is-new.js |
| tryTextbook | 28819 | 5 | — | 0420-what-is-new.js |
| closeNews | 28826 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 28827 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 28871 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 28894 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 28895 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 28898 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 28909 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 28911 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 28940 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 28950 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 28955 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 28964 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 29014 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 29016 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 29032 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 29042 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 29052 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 29060 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 29062 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 29083 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 29105 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 29123 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 29132 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 29149 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 29152 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 29158 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 29167 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 29177 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 29188 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29213 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29217 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29224 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29245 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29246 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29260 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29266 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29272 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29287 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29391 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29398 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 29426 | 4 | — | 0440-everyday-calculations.js |
| readBox | 29432 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 29441 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 29448 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 29455 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 29457 | 1 | — | 0440-everyday-calculations.js |
| decOf | 29463 | 3 | — | 0440-everyday-calculations.js |
| decShown | 29468 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 29473 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 29474 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 29475 | 7 | — | 0440-everyday-calculations.js |
| numBox | 29484 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 29489 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 29500 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 29507 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 29531 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 29534 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 29551 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 29582 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 29589 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 29592 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 29595 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 29599 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 29610 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 29629 | 220 | — | 0440-everyday-calculations.js |
| showTable | 29851 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 29868 | 1 | — | 0440-everyday-calculations.js |
| csvText | 29870 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 29878 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 29882 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 29889 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 29898 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 29905 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 29912 | 14 | — | 0440-everyday-calculations.js |
| ROUNDING | 29935 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 29936 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 29940 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 29952 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 29966 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 30028 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 30061 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 30148 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 30161 | 32 | — | 0440-everyday-calculations.js |
| fxOf | 30198 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 30200 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30202 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30205 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30212 | 1 | — | 0440-everyday-calculations.js |
| grown | 30215 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30217 | 76 | — | 0440-everyday-calculations.js |
| yearLabel | 30296 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30298 | 33 | — | 0440-everyday-calculations.js |
| investLine | 30337 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 30344 | 1 | — | 0445-everyday-calculations-2.js |
| money | 30346 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 30347 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 30349 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 30349 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 30351 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 30353 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 30356 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 30360 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 30360 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 30362 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 30363 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 30364 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 30366 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 30368 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 30381 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 30385 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 30386 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 30390 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 30449 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 30459 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 30469 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 30567 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 30641 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 30690 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 30767 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 30811 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 30821 | 56 | — | 0445-everyday-calculations-2.js |
| eraOf | 30881 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 30888 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 30890 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 30910 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 30911 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 30912 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 30914 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 30917 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 30918 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 30964 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 30979 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 30983 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 30989 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 30995 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 31042 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 31058 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 31060 | 5 | — | 0460-statistics-1.js |
| statNum | 31066 | 12 | — | 0460-statistics-1.js |
| statNumAll | 31081 | 5 | — | 0460-statistics-1.js |
| statVal | 31090 | 4 | — | 0460-statistics-1.js |
| statPlain | 31102 | 3 | — | 0460-statistics-1.js |
| statTextTo | 31113 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 31125 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 31137 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 31150 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 31157 | 4 | — | 0460-statistics-1.js |
| statMedian | 31167 | 1 | — | 0460-statistics-1.js |
| statSum | 31171 | 5 | — | 0460-statistics-1.js |
| statOne | 31177 | 17 | — | 0460-statistics-1.js |
| allSame | 31197 | 1 | — | 0460-statistics-1.js |
| statLine | 31200 | 17 | — | 0460-statistics-1.js |
| statR2 | 31219 | 10 | — | 0460-statistics-1.js |
| statModels | 31230 | 107 | — | 0460-statistics-1.js |
| NOTE_EX | 31350 | 5 | — | 0460-statistics-1.js |
| noteAmount | 31364 | 1 | — | 0460-statistics-1.js |
| notePut | 31365 | 1 | — | 0460-statistics-1.js |
| noteSum | 31366 | 1 | — | 0460-statistics-1.js |
| noteExpand | 31367 | 21 | — | 0460-statistics-1.js |
| slipKey | 31416 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 31418 | 155 | — | 0460-statistics-1.js |
| importDecode | 31588 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 31606 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 31627 | 7 | — | 0460-statistics-1.js |
| importParse | 31635 | 33 | — | 0460-statistics-1.js |
| importFailText | 31668 | 11 | — | 0460-statistics-1.js |
| messageSheet | 31681 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 31696 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 31772 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 31796 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 31802 | 2 | — | 0460-statistics-1.js |
| noteWord | 31806 | 1 | — | 0460-statistics-1.js |
| noteUses | 31808 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 31822 | 684 | statImport | 0460-statistics-1.js |
| statLgamma | 32511 | 9 | — | 0470-statistics-2.js |
| DISTS | 32521 | 7 | — | 0470-statistics-2.js |
| distCheck | 32530 | 7 | — | 0470-statistics-2.js |
| distPdf | 32538 | 14 | — | 0470-statistics-2.js |
| distMoments | 32573 | 7 | — | 0470-statistics-2.js |
| distRange | 32580 | 8 | — | 0470-statistics-2.js |
| distExpr | 32594 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 32611 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 32654 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 32682 | 15 | — | 0470-statistics-2.js |
| niceTicks | 32698 | 8 | — | 0470-statistics-2.js |
| tickNum | 32706 | 1 | — | 0470-statistics-2.js |
| binStep | 32710 | 10 | — | 0470-statistics-2.js |
| statPoly | 32721 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 32742 | 1 | — | 0470-statistics-2.js |
| fitLocked | 32744 | 1 | — | 0470-statistics-2.js |
| statsNow | 32750 | 1 | — | 0470-statistics-2.js |
| statsWith | 32757 | 7 | — | 0470-statistics-2.js |
| statOneDec | 32769 | 20 | — | 0470-statistics-2.js |
| statSqrt | 32792 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 32806 | 747 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 33557 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 33563 | 5 | — | 0470-statistics-2.js |
| unitKind | 33578 | 1 | — | 0470-statistics-2.js |
| convUnits | 33581 | 1 | — | 0470-statistics-2.js |
| unitShort | 33583 | 1 | — | 0470-statistics-2.js |
| unitName | 33585 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 33587 | 1 | — | 0470-statistics-2.js |
| unitKindName | 33588 | 1 | — | 0470-statistics-2.js |
| unitGroup | 33590 | 1 | — | 0470-statistics-2.js |
| unitBeside | 33592 | 4 | — | 0470-statistics-2.js |
| plainText | 33602 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 33604 | 6 | — | 0470-statistics-2.js |
| currencySign | 33611 | 6 | — | 0470-statistics-2.js |
| unitFlag | 33618 | 1 | — | 0470-statistics-2.js |
| usualUnits | 33620 | 2 | — | 0470-statistics-2.js |
| lastUnits | 33623 | 1 | — | 0470-statistics-2.js |
| unitParts | 33625 | 12 | — | 0470-statistics-2.js |
| unitWords | 33638 | 1 | — | 0470-statistics-2.js |
| unitFind | 33640 | 21 | — | 0470-statistics-2.js |
| pickUnit | 33662 | 33 | — | 0470-statistics-2.js |
| openConverter | 33697 | 5 | — | 0470-statistics-2.js |
| convertPane | 33709 | 6 | — | 0470-statistics-2.js |
| buildConverter | 33716 | 255 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 34177 | 1 | — | 0480-tools-1.js |
| toolMatches | 34178 | 6 | — | 0480-tools-1.js |
| toolTexts | 34189 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 34202 | 1 | — | 0480-tools-1.js |
| loadIT0 | 34211 | 4 | — | 0480-tools-1.js |
| toolMoment | 34220 | 1 | — | 0480-tools-1.js |
| toolCopy | 34221 | 1 | — | 0480-tools-1.js |
| toolKeep | 34222 | 1 | — | 0480-tools-1.js |
| toolMemo | 34224 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 34225 | 1 | — | 0480-tools-1.js |
| itApi | 34226 | 8 | — | 0480-tools-1.js |
| loadCAD | 34235 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 34241 | 4 | — | 0480-tools-1.js |
| cadApi | 34245 | 12 | — | 0480-tools-1.js |
| openCAD | 34257 | 4 | — | 0480-tools-1.js |
| pickCad | 34263 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 34288 | 8 | — | 0480-tools-1.js |
| cadArrived | 34296 | 26 | — | 0480-tools-1.js |
| loadAR | 34323 | 1 | — | 0480-tools-1.js |
| loadAR0 | 34326 | 4 | — | 0480-tools-1.js |
| arApi | 34332 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 34339 | 3 | — | 0480-tools-1.js |
| loadTech | 34345 | 4 | — | 0480-tools-1.js |
| jsonOf | 34349 | 1 | — | 0480-tools-1.js |
| techApi | 34350 | 23 | — | 0480-tools-1.js |
| openTech | 34373 | 3 | — | 0480-tools-1.js |
| openToolLine | 34377 | 1 | — | 0480-tools-1.js |
| itKindOf | 34382 | 17 | — | 0480-tools-1.js |
| itWork | 34399 | 4 | — | 0480-tools-1.js |
| itPreview | 34404 | 8 | — | 0480-tools-1.js |
| itCommit | 34413 | 13 | — | 0480-tools-1.js |
| updateItBand | 34429 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 34445 | 3 | — | 0480-tools-1.js |
| useTool | 34448 | 11 | — | 0480-tools-1.js |
| toolRow | 34459 | 5 | — | 0480-tools-1.js |
| openTools | 34464 | 57 | — | 0480-tools-1.js |
| PH_CATS | 34530 | 2 | — | 0480-tools-1.js |
| PV | 34533 | 23 | — | 0480-tools-1.js |
| PHYS | 34558 | 146 | — | 0480-tools-1.js |
| sigDigits | 34705 | 8 | — | 0480-tools-1.js |
| sigRound | 34717 | 16 | — | 0480-tools-1.js |
| unitShow | 34734 | 1 | — | 0480-tools-1.js |
| supNum | 34735 | 1 | — | 0480-tools-1.js |
| unitDim | 34738 | 8 | — | 0480-tools-1.js |
| closedExpr | 34749 | 1 | — | 0480-tools-1.js |
| physValue | 34750 | 16 | — | 0480-tools-1.js |
| physParse | 34767 | 6 | — | 0480-tools-1.js |
| physAsk | 34786 | 1 | — | 0480-tools-1.js |
| physGate | 34788 | 21 | — | 0480-tools-1.js |
| physSolve | 34809 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 34861 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 35058 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 35059 | 1 | — | 0480-tools-1.js |
| prRng | 35062 | 5 | — | 0480-tools-1.js |
| prGcd | 35067 | 1 | — | 0480-tools-1.js |
| prQ | 35068 | 1 | — | 0480-tools-1.js |
| prQtext | 35069 | 1 | — | 0480-tools-1.js |
| prPoly | 35072 | 9 | — | 0480-tools-1.js |
| prMake | 35082 | 75 | — | 0480-tools-1.js |
| prSteps | 35158 | 1 | — | 0480-tools-1.js |
| prAsk | 35159 | 6 | — | 0480-tools-1.js |
| prAnswer | 35166 | 8 | — | 0480-tools-1.js |
| prParts | 35175 | 7 | — | 0480-tools-1.js |
| prJudge | 35183 | 23 | — | 0480-tools-1.js |
| prHint | 35207 | 11 | — | 0480-tools-1.js |
| prRedo | 35218 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 35219 | 1 | — | 0480-tools-1.js |
| prRedoDel | 35220 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 35224 | 2 | — | 0480-tools-1.js |
| prIsIT | 35226 | 1 | — | 0480-tools-1.js |
| prSub | 35227 | 1 | — | 0480-tools-1.js |
| prGroup4 | 35228 | 1 | — | 0480-tools-1.js |
| prMakeIT | 35229 | 76 | — | 0480-tools-1.js |
| prAskIT | 35305 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 35331 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 35343 | 18 | — | 0480-tools-1.js |
| prHintIT | 35362 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 35390 | 32 | — | 0480-tools-1.js |
| itGoName | 35538 | 6 | — | 0490-tools-2.js |
| itGo | 35544 | 4 | — | 0490-tools-2.js |
| itIndexInto | 35549 | 23 | — | 0490-tools-2.js |
| openITIndex | 35572 | 12 | — | 0490-tools-2.js |
| prPrintPage | 35586 | 13 | — | 0490-tools-2.js |
| prPrint | 35599 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 35609 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 35719 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 35803 | 1 | — | 0490-tools-2.js |
| cardOf | 35812 | 1 | — | 0490-tools-2.js |
| levelName | 35813 | 1 | — | 0490-tools-2.js |
| openLearn | 35814 | 30 | — | 0490-tools-2.js |
| cardGraph | 35845 | 37 | — | 0490-tools-2.js |
| cardExample | 35886 | 18 | — | 0490-tools-2.js |
| cardSection | 35904 | 1 | — | 0490-tools-2.js |
| symLearned | 35921 | 1 | — | 0490-tools-2.js |
| symDictInto | 35922 | 25 | — | 0490-tools-2.js |
| symExample | 35951 | 7 | — | 0490-tools-2.js |
| symSlider | 35959 | 28 | — | 0490-tools-2.js |
| openSymCard | 35988 | 25 | — | 0490-tools-2.js |
| openSymPractice | 36015 | 33 | — | 0490-tools-2.js |
| openCard | 36049 | 34 | — | 0490-tools-2.js |
| autoArgs | 36084 | 1 | — | 0490-tools-2.js |
| openAutoCard | 36085 | 27 | — | 0490-tools-2.js |
| keyWhere | 36116 | 8 | — | 0490-tools-2.js |
| howShown | 36124 | 1 | — | 0490-tools-2.js |
| howGo | 36125 | 1 | — | 0490-tools-2.js |
| howRow | 36126 | 9 | — | 0490-tools-2.js |
| cardForLine | 36136 | 24 | — | 0490-tools-2.js |
| cardKeys | 36161 | 1 | — | 0490-tools-2.js |
| cardHow | 36166 | 7 | — | 0490-tools-2.js |
| lsE | 36174 | 1 | — | 0490-tools-2.js |
| lsS | 36175 | 1 | — | 0490-tools-2.js |
| ownText | 36177 | 1 | — | 0490-tools-2.js |
| lessonFill | 36188 | 10 | — | 0490-tools-2.js |
| prHow | 36200 | 1 | — | 0490-tools-2.js |
| unitSheet | 36203 | 10 | — | 0490-tools-2.js |
| newestLine | 36216 | 1 | — | 0490-tools-2.js |
| openToolId | 36217 | 1 | — | 0490-tools-2.js |
| open3dTry | 36218 | 7 | — | 0490-tools-2.js |
| needLine | 36225 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 36226 | 36 | — | 0490-tools-2.js |
| openAppCard | 36262 | 9 | — | 0490-tools-2.js |
| ownFormulas | 36281 | 4 | — | 0490-tools-2.js |
| openAreaTool | 36286 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 36294 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 36306 | 8 | — | 0500-lists.js |
| openLists | 36314 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 36338 | 2 | — | 0510-result-actions.js |
| copyActs | 36340 | 1 | — | 0510-result-actions.js |
| valueSheet | 36341 | 6 | — | 0510-result-actions.js |
| resultSheet | 36355 | 11 | — | 0510-result-actions.js |
| shownToEngine | 36368 | 7 | — | 0510-result-actions.js |
| keepResult | 36383 | 8 | — | 0510-result-actions.js |
| keepResultLine | 36393 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 36569 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 36777 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 36819 | 1 | — | 0520-settings.js |
| updateChips | 36820 | 12 | — | 0520-settings.js |
| fitBar | 36840 | 6 | — | 0520-settings.js |
| fitEntry | 36865 | 27 | — | 0520-settings.js |
| fieldInSight | 36894 | 6 | — | 0520-settings.js |
| setPrecisionNow | 36904 | 10 | — | 0520-settings.js |
| precisionOther | 36915 | 6 | — | 0520-settings.js |
| cycle | 36921 | 7 | — | 0520-settings.js |
| quickNow | 36932 | 1 | — | 0520-settings.js |
| quickSheet | 36933 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 36955 | 6 | — | 0520-settings.js |
| saveSettings | 36966 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 36984 | 5 | — | 0530-about.js |
| shareApp | 36990 | 6 | — | 0530-about.js |
| sendFeedback | 36998 | 9 | — | 0530-about.js |
| openAbout | 37007 | 51 | — | 0530-about.js |
| loadLicenses | 37059 | 10 | — | 0530-about.js |
| openLicenses | 37069 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 37098 | 1 | — | 0540-pro.js |
| proPrompt | 37104 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 37141 | 5 | — | 0540-pro.js |
| openTerms | 37149 | 1 | — | 0540-pro.js |
| cautionLine | 37155 | 4 | — | 0540-pro.js |
| joinSentences | 37160 | 4 | — | 0540-pro.js |
| PRO_FIXED | 37165 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 37177 | 1 | — | 0540-pro.js |
| PRO_LINE | 37179 | 24 | — | 0540-pro.js |
| PRO_INFO | 37204 | 32 | — | 0540-pro.js |
| proFeatures | 37240 | 7 | — | 0540-pro.js |
| proIco | 37270 | 6 | — | 0540-pro.js |
| freeFeatures | 37277 | 6 | — | 0540-pro.js |
| openPro | 37283 | 7 | — | 0540-pro.js |
| proStrip | 37294 | 18 | — | 0540-pro.js |
| fillPro | 37312 | 78 | — | 0540-pro.js |
| buyPro | 37390 | 4 | — | 0540-pro.js |
| restorePro | 37394 | 5 | — | 0540-pro.js |
| proChanged | 37400 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 37416 | 30 | — | 0550-export.js |
| plainNumber | 37451 | 4 | — | 0550-export.js |
| clearHistImport | 37463 | 4 | histImport | 0550-export.js |
| importHistory | 37467 | 6 | histImport | 0550-export.js |
| csvContext | 37488 | 6 | — | 0550-export.js |
| readContext | 37494 | 13 | — | 0550-export.js |
| mapSnapshot | 37507 | 1 | — | 0550-export.js |
| fitFormOk | 37512 | 1 | — | 0550-export.js |
| histArith | 37513 | 1 | — | 0550-export.js |
| histValueOk | 37514 | 1 | — | 0550-export.js |
| saysExact | 37517 | 1 | — | 0550-export.js |
| keptValueOk | 37518 | 1 | — | 0550-export.js |
| histDec | 37526 | 1 | — | 0550-export.js |
| histKindCell | 37534 | 1 | — | 0550-export.js |
| histValueCell | 37542 | 1 | — | 0550-export.js |
| histSolFits | 37545 | 9 | — | 0550-export.js |
| histValueFits | 37557 | 21 | — | 0550-export.js |
| histToolFromFile | 37582 | 15 | — | 0550-export.js |
| exprForm | 37601 | 1 | — | 0550-export.js |
| histKeyExpr | 37602 | 1 | — | 0550-export.js |
| histFromComma | 37604 | 7 | — | 0550-export.js |
| histFromFile | 37615 | 6 | — | 0550-export.js |
| histExprFromFile | 37624 | 4 | — | 0550-export.js |
| histMinute | 37630 | 1 | — | 0550-export.js |
| histFileSame | 37643 | 23 | — | 0550-export.js |
| histAnswerKey | 37669 | 6 | — | 0550-export.js |
| histSameLine | 37678 | 2 | — | 0550-export.js |
| renumberRead | 37684 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 37699 | 6 | — | 0550-export.js |
| parseHistoryFile | 37706 | 94 | — | 0550-export.js |
| histCsvKey | 37825 | 1 | — | 0550-export.js |
| readHistoryFile | 37834 | 85 | histPinned | 0550-export.js |
| historyFileText | 37923 | 1 | — | 0550-export.js |
| exportHistory | 37926 | 18 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 37950 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 37955 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 37963 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 37973 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 37979 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 37988 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 38006 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 38036 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 38059 | 7 | — | 0560-quick-ways-into-the.js |
| saveText | 38071 | 11 | savingWhat | 0560-quick-ways-into-the.js |
| fileSaved | 38082 | 15 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 38120 | 7 | — | 0570-back-pause.js |
| resetKeys | 38131 | 5 | — | 0570-back-pause.js |
| resetSheet | 38136 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 38161 | 12 | — | 0570-back-pause.js |
| undoReady | 38175 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 38179 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 38181 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 38184 | 7 | — | 0570-back-pause.js |
| resetAll | 38191 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 38221 | 5 | — | 0570-back-pause.js |
| putBackDefs | 38230 | 23 | — | 0570-back-pause.js |
| defsOf | 38253 | 1 | — | 0570-back-pause.js |
| namesGone | 38255 | 10 | — | 0570-back-pause.js |
| putBackLater | 38268 | 7 | — | 0570-back-pause.js |
| lostSheet | 38277 | 10 | — | 0570-back-pause.js |
| resetUndo | 38287 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 38348 | 7 | — | 0570-back-pause.js |
| backupPartOf | 38357 | 4 | — | 0570-back-pause.js |
| plainObj | 38361 | 1 | — | 0570-back-pause.js |
| keptInner | 38363 | 1 | — | 0570-back-pause.js |
| nameOk | 38365 | 1 | — | 0570-back-pause.js |
| textOk | 38366 | 1 | — | 0570-back-pause.js |
| defVarOk | 38367 | 1 | — | 0570-back-pause.js |
| defFuncOk | 38368 | 1 | — | 0570-back-pause.js |
| symIdsOk | 38371 | 2 | — | 0570-back-pause.js |
| backupValue | 38374 | 57 | — | 0570-back-pause.js |
| backupCheck | 38434 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 38483 | 4 | — | 0570-back-pause.js |
| utf8Size | 38508 | 10 | — | 0570-back-pause.js |
| megabytes | 38518 | 1 | — | 0570-back-pause.js |
| groupedInt | 38519 | 1 | — | 0570-back-pause.js |
| backupOver | 38521 | 35 | — | 0570-back-pause.js |
| backupData | 38557 | 24 | — | 0570-back-pause.js |
| backupExport | 38581 | 31 | — | 0570-back-pause.js |
| backupSaved | 38613 | 12 | — | 0570-back-pause.js |
| backupImportPick | 38627 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 38645 | 13 | — | 0570-back-pause.js |
| backupArrived | 38659 | 7 | — | 0570-back-pause.js |
| backupSheet | 38667 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 38697 | 1 | — | 0570-back-pause.js |
| defineEach | 38699 | 13 | — | 0570-back-pause.js |
| backupApply | 38712 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 38763 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 38764 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 38797 | 3 | — | 0580-boot.js |
| activeSkin | 38800 | 1 | — | 0580-boot.js |
| skinFace | 38802 | 6 | — | 0580-boot.js |
| openSettingAt | 38809 | 8 | — | 0580-boot.js |
| openThemes | 38818 | 5 | — | 0580-boot.js |
| closeSkinTip | 38828 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 38829 | 21 | skinTip | 0580-boot.js |
| tellBars | 38853 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 38863 | 7 | — | 0580-boot.js |
| addKeyHint | 38871 | 4 | — | 0580-boot.js |
| syncKeyHints | 38875 | 6 | — | 0580-boot.js |
| fitKeyHints | 38883 | 13 | — | 0580-boot.js |
| applyTheme | 38897 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 38928 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 38953 | 19 | — | 0580-boot.js |
| chooseLanguage | 38975 | 5 | — | 0580-boot.js |
| langAutoLabel | 38981 | 5 | — | 0580-boot.js |
| langAutoNote | 38986 | 1 | — | 0580-boot.js |
| setLanguage | 38987 | 25 | — | 0580-boot.js |
| boot | 39036 | 29 | — | 0580-boot.js |
| startupMark | 39070 | 8 | — | 0580-boot.js |
| startEngine | 39078 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
