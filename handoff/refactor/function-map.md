# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 39,138、ページの関数の一番上の関数 1,797、共有の変数（let）123。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 24678 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 32803 | 747 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 31840 | 684 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 26098 | 533 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5715 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 33713 | 255 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| modelOverlay | 24422 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 27552 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 29650 | 220 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 14761 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 36566 | 208 | settings | 0520-settings.js |
| curveSolidShape | 18124 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 26767 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23507 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9684 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 20813 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 34858 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22500 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21585 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18347 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 12199 | 161 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| liquidMesh | 23299 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 31436 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 27981 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 18911 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 34555 | 146 | tools | 0480-tools-1.js |
| revShells | 17603 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 17867 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5025 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15465 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12369 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1864 | 7 | 10 | addToolLine, commitWork, keepResultLine, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2859 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| histNo | 1686 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11426 | 40 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1871 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2364 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 28162 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8799 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2826 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 28275 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 31712 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1868 | 57 | 2 | keepLine, releaseKept |
| histSel | 1846 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1873 | 8 | 2 | liveCell, liveCellOff |
| page | 2155 | 8 | 2 | setPage, settingsChanged |
| sugData | 13511 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1848 | 5 | 2 | memAdd, memOp |
| backupTip | 38759 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1846 | 4 | 2 | closeNews, showNews |
| fromBand | 1874 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5644 | 4 | 2 | commit, commitWork |
| ansLater | 569 | 3 | 2 | ansAgain, ansBack |
| committing | 5644 | 3 | 2 | commit, commitWork |
| skinTip | 38824 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 347 | 2 | 2 | hideToast, toast |
| histQuery | 1846 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1873 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1944 | 2 | 2 | autoFold, foldKeys |
| refitT | 851 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 935 | 1 | 2 | openSettings, saveSettings |
| livePending | 1872 | 1 | 2 | exprChanged, showPreview |
| previewAgain | 3579 | 1 | 2 | runPreview, stopPreview |
| commitWaiting | 5644 | 1 | 2 | commitWork, startEngine |
| nextOpts | 12858 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13511 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 37457 | 1 | 2 | clearHistImport, importHistory |
| savingWhat | 38067 | 1 | 2 | fileSaved, saveText |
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
| digitsSeen | 29072 | 4 | 1 | digitsMark |
| histReveal | 1877 | 3 | 1 | revealHistLine |
| pinch | 2004 | 3 | 1 | bindPinch |
| engineName | 36971 | 3 | 1 | startEngine |
| ansFromPage | 579 | 2 | 1 | setAnsFromPage |
| liveRes | 1872 | 2 | 1 | showPreview |
| progEl | 2536 | 2 | 1 | progBand |
| rpnEl | 2736 | 2 | 1 | rpnPaint |
| previewTimer | 3579 | 2 | 1 | exprChanged |
| busyTimer | 5644 | 2 | 1 | commitWork |
| flashTimer | 6008 | 2 | 1 | flashRecorded |
| iRad | 15871 | 2 | 1 | computeCurveSolid |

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
| naturalSource | 3723 | 8 | — | 0090-elements-2.js |
| revealAt | 3731 | 10 | — | 0090-elements-2.js |
| revealIn | 3742 | 5 | — | 0090-elements-2.js |
| inputNotes | 3793 | 72 | — | 0090-elements-2.js |
| withNotes | 3867 | 10 | — | 0090-elements-2.js |
| previewFor | 3879 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3904 | 9 | — | 0090-elements-2.js |
| previewRefs | 3916 | 9 | — | 0090-elements-2.js |
| stopPreview | 3927 | 1 | previewAgain | 0090-elements-2.js |
| runPreview | 3928 | 32 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3967 | 17 | — | 0090-elements-2.js |
| resultOf | 3986 | 1 | — | 0090-elements-2.js |
| shownText | 3987 | 6 | — | 0090-elements-2.js |
| displayResult | 3993 | 7 | — | 0090-elements-2.js |
| copyResultText | 4002 | 5 | — | 0090-elements-2.js |
| latexOf | 4010 | 31 | — | 0090-elements-2.js |
| unitsTeX | 4044 | 20 | — | 0090-elements-2.js |
| ungroupText | 4066 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 4072 | 4 | — | 0090-elements-2.js |
| resultText | 4076 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4087 | 40 | — | 0090-elements-2.js |
| supText | 4140 | 1 | — | 0090-elements-2.js |
| topApprox | 4142 | 13 | — | 0090-elements-2.js |
| answerWords | 4158 | 6 | — | 0090-elements-2.js |
| resultLines | 4165 | 7 | — | 0090-elements-2.js |
| hasUnits | 4173 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4179 | 7 | — | 0090-elements-2.js |
| numberNodes | 4189 | 41 | — | 0090-elements-2.js |
| plainInto | 4231 | 14 | — | 0090-elements-2.js |
| groupText | 4251 | 14 | — | 0090-elements-2.js |
| mathWords | 4269 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4333 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4364 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4401 | 7 | — | 0090-elements-2.js |
| showResult | 4408 | 20 | — | 0090-elements-2.js |
| showReply | 4428 | 1 | — | 0090-elements-2.js |
| fitLines | 4431 | 34 | — | 0090-elements-2.js |
| isMathWord | 4468 | 1 | — | 0090-elements-2.js |
| mathResult | 4471 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4682 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4683 | 6 | — | 0090-elements-2.js |
| argName | 4769 | 8 | — | 0090-elements-2.js |
| argNames | 4777 | 1 | — | 0090-elements-2.js |
| kindText | 4778 | 7 | — | 0090-elements-2.js |
| localMessage | 4787 | 16 | — | 0090-elements-2.js |
| sayable | 4811 | 1 | — | 0090-elements-2.js |
| POLE | 4812 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4813 | 1 | — | 0090-elements-2.js |
| typedCall | 4815 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4819 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4830 | 1 | — | 0100-giac-1.js |
| casKind | 4834 | 4 | — | 0100-giac-1.js |
| lateReply | 4838 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4840 | 10 | — | 0100-giac-1.js |
| typedDecimal | 4853 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4854 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4864 | 7 | — | 0100-giac-1.js |
| casHint | 4872 | 13 | — | 0100-giac-1.js |
| casLoad | 4888 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4892 | 9 | — | 0100-giac-1.js |
| casFailText | 4903 | 1 | — | 0100-giac-1.js |
| casPlain | 4910 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4911 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4916 | 6 | — | 0100-giac-1.js |
| casChecks | 4925 | 1 | — | 0100-giac-1.js |
| casSame | 4926 | 1 | — | 0100-giac-1.js |
| casClose | 4926 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4927 | 1 | — | 0100-giac-1.js |
| casCheck | 4927 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4934 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4964 | 21 | — | 0100-giac-1.js |
| casAngled | 4990 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4996 | 16 | — | 0100-giac-1.js |
| casSigned | 5015 | 9 | — | 0100-giac-1.js |
| casTry | 5025 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5173 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5196 | 64 | — | 0100-giac-1.js |
| whyNone | 5261 | 6 | — | 0100-giac-1.js |
| topArgs | 5268 | 10 | — | 0100-giac-1.js |
| orderNote | 5280 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5283 | 1 | — | 0100-giac-1.js |
| engineForm | 5284 | 1 | — | 0100-giac-1.js |
| exactAgain | 5295 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5306 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5344 | 15 | — | 0100-giac-1.js |
| quantityName | 5359 | 1 | — | 0100-giac-1.js |
| dimText | 5361 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5373 | 4 | — | 0100-giac-1.js |
| unitsNamed | 5383 | 11 | — | 0100-giac-1.js |
| targetOf | 5395 | 19 | — | 0100-giac-1.js |
| dimSum | 5415 | 1 | — | 0100-giac-1.js |
| powersOf | 5416 | 1 | — | 0100-giac-1.js |
| sourceOf | 5418 | 17 | — | 0100-giac-1.js |
| KIND_NAME | 5437 | 1 | — | 0100-giac-1.js |
| oneOfKinds | 5438 | 1 | — | 0100-giac-1.js |
| otherKind | 5439 | 1 | — | 0100-giac-1.js |
| nearKind | 5442 | 2 | — | 0100-giac-1.js |
| showUnitLine | 5494 | 25 | — | 0100-giac-1.js |
| showPreview | 5527 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5539 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5540 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5541 | 39 | — | 0100-giac-1.js |
| inchHint | 5583 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5597 | 1 | — | 0100-giac-1.js |
| symbolNote | 5600 | 21 | — | 0100-giac-1.js |
| inNote | 5622 | 4 | — | 0100-giac-1.js |
| inchNote | 5626 | 10 | — | 0100-giac-1.js |
| cutMessage | 5637 | 6 | — | 0100-giac-1.js |
| fieldEnd | 5659 | 1 | — | 0100-giac-1.js |
| fieldStep | 5660 | 1 | — | 0100-giac-1.js |
| later | 5661 | 1 | — | 0100-giac-1.js |
| waits | 5662 | 1 | — | 0100-giac-1.js |
| commit | 5683 | 17 | committing, stopping | 0100-giac-1.js |
| unanswered | 5702 | 7 | — | 0100-giac-1.js |
| exactCame | 5712 | 3 | — | 0100-giac-1.js |
| commitWork | 5715 | 270 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 6000 | 1 | — | 0100-giac-1.js |
| keptStale | 6001 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 6005 | 1 | — | 0100-giac-1.js |
| flashRecorded | 6009 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 6019 | 12 | — | 0100-giac-1.js |
| keepLine | 6031 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 6072 | 20 | — | 0100-giac-1.js |
| releaseKept | 6094 | 31 | kept | 0100-giac-1.js |
| keptRoom | 6126 | 1 | — | 0100-giac-1.js |
| keptCut | 6133 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6184 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6209 | 15 | defCount | 0100-giac-1.js |
| saveArgs | 6242 | 16 | — | 0100-giac-1.js |
| definitionKept | 6260 | 23 | — | 0100-giac-1.js |
| definitionMade | 6283 | 11 | — | 0100-giac-1.js |
| setInput | 6294 | 12 | — | 0100-giac-1.js |
| hasAns | 6312 | 1 | — | 0110-giac-2.js |
| ansResolved | 6313 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6334 | 7 | — | 0110-giac-2.js |
| announce | 6366 | 7 | — | 0110-giac-2.js |
| formBoxes | 6399 | 1 | — | 0110-giac-2.js |
| cfRow | 6401 | 1 | — | 0110-giac-2.js |
| cfCol | 6402 | 1 | — | 0110-giac-2.js |
| cfOp | 6403 | 1 | — | 0110-giac-2.js |
| cfBig | 6404 | 1 | — | 0110-giac-2.js |
| cfT | 6405 | 1 | — | 0110-giac-2.js |
| cfLbl | 6406 | 1 | — | 0110-giac-2.js |
| textWidth | 6506 | 1 | — | 0110-giac-2.js |
| cfTeX | 6508 | 1 | — | 0110-giac-2.js |
| renderTeX | 6509 | 4 | — | 0110-giac-2.js |
| scanBox | 6517 | 11 | — | 0110-giac-2.js |
| boxText | 6529 | 5 | — | 0110-giac-2.js |
| asUnknown | 6537 | 5 | — | 0110-giac-2.js |
| formUnknown | 6545 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6547 | 9 | — | 0110-giac-2.js |
| formVar | 6557 | 5 | — | 0110-giac-2.js |
| formValue | 6562 | 10 | — | 0110-giac-2.js |
| eqNames | 6573 | 4 | — | 0110-giac-2.js |
| countEq | 6577 | 1 | — | 0110-giac-2.js |
| formProblems | 6579 | 36 | — | 0110-giac-2.js |
| formMissing | 6616 | 9 | — | 0110-giac-2.js |
| openForm | 6626 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6749 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6811 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6835 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6885 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6889 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6924 | 7 | — | 0110-giac-2.js |
| showCellPos | 6931 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6936 | 27 | — | 0110-giac-2.js |
| equationsLayout | 6965 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6975 | 1 | — | 0110-giac-2.js |
| buildEquations | 6976 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 7010 | 2 | — | 0110-giac-2.js |
| removeEquation | 7012 | 10 | — | 0110-giac-2.js |
| eqVarNames | 7023 | 6 | — | 0110-giac-2.js |
| eqSide | 7030 | 5 | — | 0110-giac-2.js |
| solveExpr | 7035 | 13 | — | 0110-giac-2.js |
| matrixProblem | 7049 | 4 | — | 0110-giac-2.js |
| closeForm | 7053 | 11 | editTarget | 0110-giac-2.js |
| formNext | 7065 | 4 | — | 0110-giac-2.js |
| focusBox | 7072 | 8 | editTarget | 0110-giac-2.js |
| formMove | 7081 | 11 | — | 0110-giac-2.js |
| formEnter | 7095 | 17 | — | 0110-giac-2.js |
| formChanged | 7112 | 68 | — | 0110-giac-2.js |
| revealResult | 7184 | 14 | — | 0110-giac-2.js |
| formInsert | 7199 | 17 | — | 0110-giac-2.js |
| formCalculate | 7216 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7249 | 8 | — | 0110-giac-2.js |
| formRestore | 7257 | 8 | — | 0110-giac-2.js |
| formRemember | 7266 | 19 | — | 0110-giac-2.js |
| keepDraft | 7288 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7293 | 5 | — | 0110-giac-2.js |
| formStep | 7299 | 14 | — | 0110-giac-2.js |
| formClear | 7313 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7324 | 23 | — | 0110-giac-2.js |
| matrixCells | 7348 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7358 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7371 | 8 | — | 0110-giac-2.js |
| tableIn | 7388 | 18 | — | 0110-giac-2.js |
| splitRow | 7406 | 1 | — | 0110-giac-2.js |
| pasteValue | 7422 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7430 | 10 | — | 0110-giac-2.js |
| pastedValues | 7441 | 7 | — | 0110-giac-2.js |
| pastedCells | 7449 | 8 | — | 0110-giac-2.js |
| pasteText | 7459 | 6 | — | 0110-giac-2.js |
| clipApi | 7468 | 1 | — | 0110-giac-2.js |
| clipShow | 7471 | 4 | — | 0110-giac-2.js |
| clipLook | 7475 | 8 | — | 0110-giac-2.js |
| clipPaste | 7483 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7496 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7565 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7574 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7603 | 27 | — | 0110-giac-2.js |
| parseBlock | 7631 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7645 | 21 | — | 0110-giac-2.js |
| formPaste | 7666 | 28 | — | 0110-giac-2.js |
| splitTop | 7696 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7707 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7750 | 9 | — | 0110-giac-2.js |
| hasX | 7765 | 1 | — | 0110-giac-2.js |
| r6 | 7766 | 1 | — | 0110-giac-2.js |
| eqVars | 7767 | 4 | — | 0110-giac-2.js |
| formGraphable | 7771 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7791 | 12 | — | 0110-giac-2.js |
| around | 7803 | 1 | — | 0110-giac-2.js |
| pairText | 7804 | 1 | — | 0110-giac-2.js |
| formGraph | 7805 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7889 | 11 | — | 0120-giac-3.js |
| plotSystem | 7901 | 15 | — | 0120-giac-3.js |
| matrixRows | 7927 | 15 | — | 0120-giac-3.js |
| graphRoute | 7942 | 39 | — | 0120-giac-3.js |
| graphOf | 7981 | 23 | — | 0120-giac-3.js |
| graphLabel | 8005 | 2 | — | 0120-giac-3.js |
| plottable | 8012 | 3 | — | 0120-giac-3.js |
| updateNextBox | 8021 | 1 | — | 0120-giac-3.js |
| beforeClose | 8023 | 4 | — | 0120-giac-3.js |
| selectBox | 8029 | 17 | — | 0120-giac-3.js |
| firstPart | 8048 | 1 | — | 0120-giac-3.js |
| referenceParts | 8062 | 1 | — | 0120-giac-3.js |
| referenceText | 8063 | 1 | — | 0120-giac-3.js |
| replaceRefs | 8064 | 1 | — | 0120-giac-3.js |
| lineRefs | 8066 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 8067 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 8094 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8116 | 1 | — | 0120-giac-3.js |
| asValue | 8119 | 1 | — | 0120-giac-3.js |
| refsPut | 8121 | 23 | — | 0120-giac-3.js |
| putAns | 8150 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8161 | 1 | — | 0120-giac-3.js |
| isOwnName | 8172 | 1 | — | 0120-giac-3.js |
| ansApart | 8173 | 1 | — | 0120-giac-3.js |
| ansFixed | 8174 | 12 | — | 0120-giac-3.js |
| ansNot | 8186 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8200 | 1 | — | 0120-giac-3.js |
| hasConstant | 8233 | 4 | — | 0120-giac-3.js |
| rowValue | 8238 | 9 | — | 0120-giac-3.js |
| insertText | 8251 | 1 | — | 0120-giac-3.js |
| wrapValue | 8252 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8255 | 7 | — | 0120-giac-3.js |
| roundHowText | 8263 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8269 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8275 | 1 | — | 0120-giac-3.js |
| sureZeros | 8280 | 5 | — | 0120-giac-3.js |
| farFrom | 8286 | 8 | — | 0120-giac-3.js |
| halfUlp | 8295 | 1 | — | 0120-giac-3.js |
| keptValue | 8303 | 10 | — | 0120-giac-3.js |
| applyUnc | 8315 | 1 | — | 0120-giac-3.js |
| settlePM | 8320 | 1 | — | 0120-giac-3.js |
| settleUnc | 8325 | 23 | — | 0120-giac-3.js |
| pmRight | 8365 | 1 | — | 0120-giac-3.js |
| lossKind | 8366 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8381 | 1 | — | 0120-giac-3.js |
| lossFound | 8385 | 18 | — | 0120-giac-3.js |
| settleLoss | 8405 | 35 | — | 0120-giac-3.js |
| lossPreview | 8442 | 6 | — | 0120-giac-3.js |
| decParts | 8450 | 1 | — | 0120-giac-3.js |
| sigDigits | 8452 | 1 | — | 0120-giac-3.js |
| roundSig | 8454 | 1 | — | 0120-giac-3.js |
| decAgree | 8456 | 1 | — | 0120-giac-3.js |
| curPrecision | 8458 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8462 | 1 | — | 0120-giac-3.js |
| ansBack | 8478 | 10 | ansLater | 0120-giac-3.js |
| isSure | 8496 | 1 | — | 0120-giac-3.js |
| bigGet | 8502 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8505 | 1 | — | 0120-giac-3.js |
| bigTried | 8506 | 1 | — | 0120-giac-3.js |
| hpGet | 8507 | 1 | — | 0120-giac-3.js |
| selUnc | 8511 | 5 | — | 0120-giac-3.js |
| lineUsable | 8517 | 1 | — | 0120-giac-3.js |
| refApprox | 8519 | 7 | — | 0120-giac-3.js |
| refineRefs | 8530 | 36 | — | 0120-giac-3.js |
| askExact | 8576 | 8 | — | 0120-giac-3.js |
| askValue | 8584 | 12 | — | 0120-giac-3.js |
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
| usedInDef | 12017 | 4 | — | 0150-a-line-of-the.js |
| namesAt | 12022 | 6 | — | 0150-a-line-of-the.js |
| namesPast | 12029 | 1 | — | 0150-a-line-of-the.js |
| giveLine | 12032 | 13 | — | 0150-a-line-of-the.js |
| giveNames | 12045 | 1 | — | 0150-a-line-of-the.js |
| namesBack | 12047 | 7 | — | 0150-a-line-of-the.js |
| editDependents | 12058 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 12066 | 25 | — | 0150-a-line-of-the.js |
| isAnsNow | 12094 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 12096 | 14 | — | 0150-a-line-of-the.js |
| redrawEntries | 12110 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 12126 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12160 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12174 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12181 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12182 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12194 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12199 | 161 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12361 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12371 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12389 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12398 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12419 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12425 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12446 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12452 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12462 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12477 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12509 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12514 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12553 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12583 | 4 | — | 0150-a-line-of-the.js |
| layers | 12587 | 17 | — | 0150-a-line-of-the.js |
| panel | 12606 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12651 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12726 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12734 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 12751 | 50 | — | 0150-a-line-of-the.js |
| openRates | 12802 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 12832 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 12859 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 12864 | 14 | — | 0160-examples.js |
| runStarter | 12878 | 6 | nextOpts | 0160-examples.js |
| inRadians | 12888 | 1 | — | 0160-examples.js |
| useExample | 13030 | 4 | — | 0160-examples.js |
| openExamples | 13034 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 13070 | 8 | — | 0170-catalogs.js |
| readCatalog | 13078 | 32 | — | 0170-catalogs.js |
| addPrefixed | 13132 | 8 | — | 0170-catalogs.js |
| addCurrencies | 13140 | 7 | — | 0170-catalogs.js |
| catName | 13188 | 1 | — | 0170-catalogs.js |
| openCatalog | 13350 | 68 | — | 0170-catalogs.js |
| localName | 13423 | 8 | — | 0170-catalogs.js |
| catalogRow | 13431 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13471 | 6 | — | 0170-catalogs.js |
| argSep | 13479 | 1 | — | 0170-catalogs.js |
| syntaxText | 13480 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13491 | 4 | — | 0170-catalogs.js |
| useItem | 13495 | 5 | — | 0170-catalogs.js |
| unitText | 13538 | 5 | — | 0170-catalogs.js |
| loadSugData | 13543 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13550 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13578 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13594 | 15 | — | 0170-catalogs.js |
| unitsIn | 13611 | 14 | — | 0170-catalogs.js |
| unitNote | 13625 | 1 | — | 0170-catalogs.js |
| conversionChips | 13655 | 13 | — | 0170-catalogs.js |
| nameChips | 13670 | 40 | — | 0170-catalogs.js |
| unitCategory | 13711 | 4 | — | 0170-catalogs.js |
| showSuggest | 13715 | 11 | — | 0170-catalogs.js |
| applySuggest | 13727 | 22 | — | 0170-catalogs.js |
| ARG_WORDS | 13754 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 13796 | 62 | — | 0170-catalogs.js |
| argContext | 13864 | 18 | — | 0170-catalogs.js |
| updateArgHint | 13882 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 13919 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 13951 | 1 | — | 0180-plot.js |
| topParts | 13953 | 12 | — | 0180-plot.js |
| topEquals | 13966 | 9 | — | 0180-plot.js |
| polarText | 13976 | 1 | — | 0180-plot.js |
| lineItems | 13978 | 28 | — | 0180-plot.js |
| equal2dKey | 14010 | 1 | — | 0180-plot.js |
| equal2dFor | 14011 | 9 | — | 0180-plot.js |
| plotItems | 14020 | 7 | — | 0180-plot.js |
| itemDefines | 14030 | 1 | — | 0180-plot.js |
| boxKind | 14045 | 1 | — | 0180-plot.js |
| tRange | 14047 | 1 | — | 0180-plot.js |
| sampleCurve | 14049 | 28 | — | 0180-plot.js |
| marchCells | 14079 | 48 | — | 0180-plot.js |
| gridAxis | 14127 | 1 | — | 0180-plot.js |
| computeImplicit | 14129 | 50 | — | 0180-plot.js |
| implicitWindow | 14180 | 8 | — | 0180-plot.js |
| shownExpr | 14191 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14203 | 1 | — | 0190-sliders.js |
| fkLetters | 14206 | 4 | — | 0190-sliders.js |
| sliderLetters | 14210 | 10 | — | 0190-sliders.js |
| withSliders | 14221 | 4 | — | 0190-sliders.js |
| sliderOf | 14228 | 9 | — | 0190-sliders.js |
| sliderSet | 14237 | 5 | — | 0190-sliders.js |
| sliderValues | 14242 | 5 | — | 0190-sliders.js |
| sliderShown | 14247 | 1 | — | 0190-sliders.js |
| sliderBox | 14250 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14378 | 22 | — | 0190-sliders.js |
| sliderGif | 14402 | 39 | — | 0190-sliders.js |
| frameWithBand | 14442 | 12 | — | 0190-sliders.js |
| closedCurve | 14456 | 6 | — | 0190-sliders.js |
| selfCrossings | 14468 | 35 | — | 0190-sliders.js |
| crossesItself | 14503 | 40 | — | 0190-sliders.js |
| polarCover | 14552 | 42 | — | 0190-sliders.js |
| overlapShare | 14594 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14634 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14665 | 1 | — | 0190-sliders.js |
| curveValue | 14666 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 14687 | 23 | — | 0190-sliders.js |
| computeCurves | 14710 | 12 | — | 0190-sliders.js |
| curvesBox | 14723 | 8 | — | 0190-sliders.js |
| drawCurves | 14731 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 14751 | 10 | — | 0190-sliders.js |
| openPlot | 14761 | 213 | — | 0190-sliders.js |
| openPlotWith | 14982 | 30 | — | 0190-sliders.js |
| askEngine | 15017 | 4 | — | 0190-sliders.js |
| askNumber | 15026 | 4 | — | 0190-sliders.js |
| askText | 15032 | 1 | — | 0190-sliders.js |
| withoutC | 15036 | 8 | — | 0190-sliders.js |
| applyPending | 15045 | 45 | — | 0190-sliders.js |
| compute | 15090 | 98 | — | 0190-sliders.js |
| autoView | 15188 | 50 | — | 0190-sliders.js |
| ctlRoom | 15239 | 4 | — | 0190-sliders.js |
| withoutRoom | 15244 | 5 | — | 0190-sliders.js |
| gifRoom | 15250 | 5 | — | 0190-sliders.js |
| niceStep | 15255 | 6 | — | 0190-sliders.js |
| fmt | 15262 | 7 | — | 0190-sliders.js |
| gridValues | 15271 | 8 | — | 0190-sliders.js |
| viewOk | 15280 | 4 | — | 0190-sliders.js |
| draw | 15284 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15395 | 27 | — | 0190-sliders.js |
| shortValue | 15424 | 10 | — | 0190-sliders.js |
| zoom | 15434 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15465 | 134 | — | 0190-sliders.js |
| showPoint | 15599 | 22 | — | 0190-sliders.js |
| setItems | 15622 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15654 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 15702 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 15703 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 15708 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 15724 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 15728 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 15729 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 15744 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 15773 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 15783 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 15808 | 51 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 15869 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 15874 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 15875 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 15877 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 15881 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 15892 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 15903 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 15913 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 15939 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 15957 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 15981 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 15993 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 16002 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 16005 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 16007 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 16015 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 16035 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 16058 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 16066 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 16068 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 16082 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 16108 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 16110 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 16116 | 15 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 16131 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16139 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16141 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16161 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16184 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16190 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16197 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16219 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16250 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16256 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16266 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16298 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16318 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16320 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16330 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16348 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16356 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16363 | 14 | — | 0220-only-where-the-functions.js |
| intersectParts | 16380 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16392 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16405 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16407 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16412 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16418 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16419 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16421 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16422 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16429 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16439 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16447 | 50 | — | 0220-only-where-the-functions.js |
| arcByValues | 16499 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16504 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16512 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16527 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16559 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 16628 | 65 | — | 0230-area.js |
| syncAreaBox | 16694 | 8 | — | 0230-area.js |
| setAreaOpen | 16704 | 11 | — | 0230-area.js |
| revToggled | 16717 | 11 | — | 0230-area.js |
| revFailed | 16736 | 6 | — | 0230-area.js |
| revLit | 16742 | 1 | — | 0230-area.js |
| revTo3d | 16743 | 25 | — | 0230-area.js |
| revHint | 16770 | 13 | — | 0230-area.js |
| revReady | 16785 | 7 | — | 0230-area.js |
| buildShapes | 16796 | 27 | — | 0230-area.js |
| buildShapes2d | 16823 | 1 | — | 0230-area.js |
| drawShape2d | 16826 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 16838 | 23 | — | 0230-area.js |
| areaG | 16861 | 1 | — | 0230-area.js |
| areaTyped | 16865 | 1 | — | 0230-area.js |
| areaPairChanged | 16866 | 69 | — | 0230-area.js |
| areaEdgeMoved | 16938 | 16 | — | 0230-area.js |
| findCrossings | 16958 | 44 | — | 0230-area.js |
| crossingsOver | 17005 | 12 | — | 0230-area.js |
| niceNumber | 17019 | 14 | — | 0230-area.js |
| short | 17033 | 1 | — | 0230-area.js |
| splitRoots | 17035 | 8 | — | 0230-area.js |
| computeArea | 17046 | 12 | — | 0230-area.js |
| areaNotDrawn | 17059 | 10 | — | 0230-area.js |
| areaKey | 17070 | 4 | — | 0230-area.js |
| showAreaMode | 17074 | 7 | — | 0230-area.js |
| setAreaMode | 17081 | 11 | — | 0230-area.js |
| revealArea | 17093 | 9 | — | 0230-area.js |
| computeAreaOnly | 17103 | 95 | — | 0230-area.js |
| seriesY | 17200 | 11 | — | 0230-area.js |
| drawArea | 17211 | 88 | — | 0230-area.js |
| fmtK | 17300 | 5 | — | 0230-area.js |
| revState | 17306 | 4 | — | 0230-area.js |
| revUndoable | 17310 | 12 | — | 0230-area.js |
| revRestore | 17322 | 7 | — | 0230-area.js |
| revOpen | 17330 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17349 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17350 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17352 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17357 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17369 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17372 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17385 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17400 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17449 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17456 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17463 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17474 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17497 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17518 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17532 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17542 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17546 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 17601 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 17603 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 17749 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 17776 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 17867 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 18013 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 18045 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 18058 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 18074 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 18075 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 18077 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 18089 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 18102 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 18109 | 4 | — | 0240-solids-of-revolution.js |
| radText | 18113 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18124 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18330 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18347 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18513 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18531 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18534 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18558 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18578 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18585 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 18610 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 18623 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 18689 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 18802 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 18837 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 18850 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 18880 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 18902 | 1 | — | 0260-volume.js |
| shapeTo3d | 18904 | 7 | — | 0260-volume.js |
| buildVolume3d | 18911 | 146 | — | 0260-volume.js |
| volumeAuto | 19059 | 10 | — | 0260-volume.js |
| volumeAndSurface | 19071 | 7 | — | 0260-volume.js |
| drawSphere | 19080 | 26 | — | 0260-volume.js |
| clearVolume | 19107 | 8 | — | 0260-volume.js |
| setVolumeShade | 19117 | 15 | — | 0260-volume.js |
| solidNow | 19140 | 7 | — | 0260-volume.js |
| showSolidValues | 19147 | 17 | — | 0260-volume.js |
| solidRefresh | 19165 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19170 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19177 | 30 | — | 0260-volume.js |
| volumeSetup | 19208 | 10 | — | 0260-volume.js |
| realRegion | 19228 | 10 | — | 0260-volume.js |
| findRealRegion | 19238 | 58 | — | 0260-volume.js |
| signChanges | 19297 | 9 | — | 0260-volume.js |
| polar | 19306 | 1 | — | 0260-volume.js |
| regionExpr | 19309 | 6 | — | 0260-volume.js |
| regionNumeric | 19317 | 10 | — | 0260-volume.js |
| regionDigits | 19328 | 1 | — | 0260-volume.js |
| regionExact | 19334 | 1 | — | 0260-volume.js |
| regionIntegral | 19337 | 8 | — | 0260-volume.js |
| aboutValue | 19346 | 1 | — | 0260-volume.js |
| computeVolume | 19349 | 32 | — | 0260-volume.js |
| encOffer | 19384 | 9 | — | 0260-volume.js |
| computeSurface | 19395 | 71 | — | 0260-volume.js |
| encD | 19489 | 1 | — | 0260-volume.js |
| encGrid | 19491 | 5 | — | 0260-volume.js |
| encParts | 19497 | 22 | — | 0260-volume.js |
| encEdge | 19521 | 14 | — | 0260-volume.js |
| nearSimples | 19536 | 12 | — | 0260-volume.js |
| nearSimple | 19548 | 1 | — | 0260-volume.js |
| shiftSq | 19550 | 1 | — | 0260-volume.js |
| encValues | 19552 | 1 | — | 0260-volume.js |
| encRound | 19554 | 39 | — | 0260-volume.js |
| encRect | 19595 | 33 | — | 0260-volume.js |
| encSum | 19630 | 28 | — | 0260-volume.js |
| encNumeric | 19660 | 6 | — | 0260-volume.js |
| encText | 19667 | 12 | — | 0260-volume.js |
| encExpr | 19681 | 13 | — | 0260-volume.js |
| encIntegral | 19696 | 20 | — | 0260-volume.js |
| encRegion | 19719 | 34 | — | 0260-volume.js |
| computeEnclosed | 19754 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 19844 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 19845 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 19858 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 19870 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 19891 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 19893 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 19993 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 20066 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 20083 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 20083 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 20085 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 20093 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 20108 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 20116 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20122 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20157 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20167 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20179 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20263 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20269 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20278 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20357 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20359 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20368 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20393 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20424 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20490 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20510 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20523 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20534 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20535 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20541 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20599 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 20600 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 20600 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 20601 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 20602 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 20603 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 20604 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 20641 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 20655 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 20656 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 20662 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 20686 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 20695 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 20730 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 20737 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 20740 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 20747 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 20765 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 20772 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 20800 | 6 | — | 0290-3d-plot-1.js |
| viridis | 20807 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 20812 | 1 | — | 0290-3d-plot-1.js |
| build3d | 20813 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 21003 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 21016 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 21066 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 21074 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 21090 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21124 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21142 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21143 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21150 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21156 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21168 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21173 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21188 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21207 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21228 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21278 | 10 | — | 0290-3d-plot-1.js |
| labText | 21289 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21292 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21293 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21304 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21319 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21324 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21343 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21358 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21387 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21389 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21391 | 1 | — | 0290-3d-plot-1.js |
| digits | 21393 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21403 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21407 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21414 | 29 | — | 0290-3d-plot-1.js |
| digText | 21444 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21453 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21455 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21457 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21461 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21473 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21553 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21562 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21578 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21585 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 21758 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 21785 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 21814 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 21835 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 21847 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 21860 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 21873 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 21931 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 21934 | 12 | — | 0290-3d-plot-1.js |
| specRims | 21963 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 22041 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 22072 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 22113 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22158 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22165 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22171 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22180 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22185 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22191 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22192 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22193 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22197 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22198 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22199 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22207 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22259 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22283 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22340 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22370 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22403 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22427 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22434 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22493 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22500 | 177 | — | 0300-3d-plot-2.js |
| matLook | 22711 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 22730 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 22773 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 22776 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 22777 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 22779 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 22783 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 22789 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 22904 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 22953 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 22973 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 23108 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23121 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23178 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23299 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23464 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23507 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 23708 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 23729 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 23731 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 23742 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 23761 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 23792 | 1 | — | 0310-3d-plot-3.js |
| pp | 23794 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 23797 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 23804 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 23814 | 5 | — | 0310-3d-plot-3.js |
| earClip | 23821 | 32 | — | 0310-3d-plot-3.js |
| revolve | 23859 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 23899 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 23907 | 5 | — | 0310-3d-plot-3.js |
| extrude | 23914 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 23944 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 23946 | 5 | — | 0310-3d-plot-3.js |
| headPts | 23953 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 23970 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 23984 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 24059 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24174 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24244 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24273 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24326 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24351 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24410 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24422 | 251 | — | 0310-3d-plot-3.js |
| modelData | 24674 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 24678 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25465 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25478 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25499 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25530 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 25750 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 25751 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 25753 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 25762 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 25763 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 25765 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 25768 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 25769 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 25775 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 25786 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 25787 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 25800 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 25833 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 25847 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 25867 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 25890 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 25914 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 25934 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 25951 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 25956 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 25962 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 25976 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 25977 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 25994 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 26020 | 11 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 26034 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 26058 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 26071 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 26098 | 533 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 26641 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 26647 | 1 | — | 0340-solid-from-a-profile.js |
| pfRises | 26651 | 1 | — | 0340-solid-from-a-profile.js |
| pfDec | 26652 | 1 | — | 0340-solid-from-a-profile.js |
| pfFrom | 26653 | 5 | — | 0340-solid-from-a-profile.js |
| pfPoints | 26659 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 26678 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 26736 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 26740 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 26746 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 26754 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 26767 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 26972 | 50 | sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 27029 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 27032 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 27035 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 27036 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 27037 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 27063 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 27070 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 27082 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 27091 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 27111 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27134 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27140 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27144 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27163 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27201 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27245 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27279 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27281 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27282 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27288 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27290 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27302 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27315 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27327 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27338 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27357 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27370 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27392 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27399 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27411 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27416 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27461 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27489 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27504 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27552 | 247 | — | 0370-volume-from-measured-values.js |
| showSphere | 27800 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 27825 | 14 | — | 0380-user-definitions.js |
| noteNames | 27840 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 27859 | 8 | — | 0380-user-definitions.js |
| noArgument | 27868 | 1 | — | 0380-user-definitions.js |
| savedForm | 27870 | 5 | — | 0380-user-definitions.js |
| defineAgain | 27875 | 30 | — | 0380-user-definitions.js |
| renameDef | 27909 | 9 | — | 0380-user-definitions.js |
| keepSaved | 27920 | 5 | — | 0380-user-definitions.js |
| defsNow | 27958 | 4 | — | 0380-user-definitions.js |
| definitionBack | 27964 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 27980 | 1 | — | 0380-user-definitions.js |
| openDefs | 27981 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 28136 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 28144 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 28163 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28191 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28201 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28202 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 28211 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 28222 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 28232 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 28276 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28297 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28309 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28322 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28335 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28336 | 28 | — | 0400-history-search-selection.js |
| selKey | 28369 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28370 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28394 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28419 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28427 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28456 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 28464 | 12 | — | 0400-history-search-selection.js |
| selMore | 28476 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 28549 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28554 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 28566 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 28567 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 28583 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 28592 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 28622 | 12 | — | 0410-memory-keys.js |
| memDecimal | 28636 | 7 | — | 0410-memory-keys.js |
| showMemory | 28643 | 10 | — | 0410-memory-keys.js |
| memOp | 28659 | 18 | memory | 0410-memory-keys.js |
| unitNow | 28678 | 1 | — | 0410-memory-keys.js |
| memRecall | 28687 | 3 | — | 0410-memory-keys.js |
| memAdd | 28692 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_231 | 28762 | 14 | — | 0420-what-is-new.js |
| NEWS_23 | 28776 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 28793 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 28798 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 28815 | 9 | — | 0420-what-is-new.js |
| newsOlder | 28825 | 5 | — | 0420-what-is-new.js |
| CARDS | 28832 | 7 | — | 0420-what-is-new.js |
| tryTextbook | 28840 | 5 | — | 0420-what-is-new.js |
| closeNews | 28847 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 28848 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 28892 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 28915 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 28916 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 28919 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 28930 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 28932 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 28961 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 28971 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 28976 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 28985 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 29035 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 29037 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 29053 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 29063 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 29073 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 29081 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 29083 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 29104 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 29126 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 29144 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 29153 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 29170 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 29173 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 29179 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 29188 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 29198 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 29209 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29234 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29238 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29245 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29266 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29267 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29281 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29287 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29293 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29308 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29412 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29419 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 29447 | 4 | — | 0440-everyday-calculations.js |
| readBox | 29453 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 29462 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 29469 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 29476 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 29478 | 1 | — | 0440-everyday-calculations.js |
| decOf | 29484 | 3 | — | 0440-everyday-calculations.js |
| decShown | 29489 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 29494 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 29495 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 29496 | 7 | — | 0440-everyday-calculations.js |
| numBox | 29505 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 29510 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 29521 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 29528 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 29552 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 29555 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 29572 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 29603 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 29610 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 29613 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 29616 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 29620 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 29631 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 29650 | 220 | — | 0440-everyday-calculations.js |
| showTable | 29872 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 29889 | 1 | — | 0440-everyday-calculations.js |
| csvText | 29891 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 29899 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 29903 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 29910 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 29919 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 29926 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 29933 | 14 | — | 0440-everyday-calculations.js |
| ROUNDING | 29956 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 29957 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 29961 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 29973 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 29987 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 30049 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 30082 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 30169 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 30182 | 32 | — | 0440-everyday-calculations.js |
| fxOf | 30219 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 30221 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30223 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30226 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30233 | 1 | — | 0440-everyday-calculations.js |
| grown | 30236 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30238 | 76 | — | 0440-everyday-calculations.js |
| yearLabel | 30317 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30319 | 33 | — | 0440-everyday-calculations.js |
| investLine | 30358 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 30365 | 1 | — | 0445-everyday-calculations-2.js |
| money | 30367 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 30368 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 30370 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 30370 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 30372 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 30374 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 30377 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 30381 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 30381 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 30383 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 30384 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 30385 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 30387 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 30389 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 30402 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 30406 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 30407 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 30411 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 30470 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 30480 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 30490 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 30588 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 30662 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 30711 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 30788 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 30832 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 30842 | 56 | — | 0445-everyday-calculations-2.js |
| eraOf | 30902 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 30909 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 30911 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 30931 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 30932 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 30933 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 30935 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 30938 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 30939 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 30985 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 31000 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 31004 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 31010 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 31016 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 31063 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 31079 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 31081 | 5 | — | 0460-statistics-1.js |
| statNum | 31087 | 12 | — | 0460-statistics-1.js |
| statNumAll | 31102 | 5 | — | 0460-statistics-1.js |
| statVal | 31111 | 4 | — | 0460-statistics-1.js |
| statPlain | 31123 | 3 | — | 0460-statistics-1.js |
| statTextTo | 31134 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 31146 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 31158 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 31171 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 31178 | 4 | — | 0460-statistics-1.js |
| statMedian | 31188 | 1 | — | 0460-statistics-1.js |
| statSum | 31192 | 5 | — | 0460-statistics-1.js |
| statOne | 31198 | 17 | — | 0460-statistics-1.js |
| allSame | 31218 | 1 | — | 0460-statistics-1.js |
| statLine | 31221 | 17 | — | 0460-statistics-1.js |
| statR2 | 31240 | 10 | — | 0460-statistics-1.js |
| statModels | 31251 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 31368 | 5 | — | 0460-statistics-1.js |
| noteAmount | 31382 | 1 | — | 0460-statistics-1.js |
| notePut | 31383 | 1 | — | 0460-statistics-1.js |
| noteSum | 31384 | 1 | — | 0460-statistics-1.js |
| noteExpand | 31385 | 21 | — | 0460-statistics-1.js |
| slipKey | 31434 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 31436 | 155 | — | 0460-statistics-1.js |
| importDecode | 31606 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 31624 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 31645 | 7 | — | 0460-statistics-1.js |
| importParse | 31653 | 33 | — | 0460-statistics-1.js |
| importFailText | 31686 | 11 | — | 0460-statistics-1.js |
| messageSheet | 31699 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 31714 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 31790 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 31814 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 31820 | 2 | — | 0460-statistics-1.js |
| noteWord | 31824 | 1 | — | 0460-statistics-1.js |
| noteUses | 31826 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 31840 | 684 | statImport | 0460-statistics-1.js |
| statLgamma | 32529 | 9 | — | 0470-statistics-2.js |
| DISTS | 32539 | 7 | — | 0470-statistics-2.js |
| distCheck | 32548 | 7 | — | 0470-statistics-2.js |
| distPdf | 32556 | 14 | — | 0470-statistics-2.js |
| distMoments | 32591 | 7 | — | 0470-statistics-2.js |
| distRange | 32598 | 8 | — | 0470-statistics-2.js |
| distExpr | 32612 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 32629 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 32672 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 32700 | 15 | — | 0470-statistics-2.js |
| niceTicks | 32716 | 8 | — | 0470-statistics-2.js |
| tickNum | 32724 | 1 | — | 0470-statistics-2.js |
| binStep | 32728 | 10 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 32739 | 1 | — | 0470-statistics-2.js |
| fitLocked | 32741 | 1 | — | 0470-statistics-2.js |
| statsNow | 32747 | 1 | — | 0470-statistics-2.js |
| statsWith | 32754 | 7 | — | 0470-statistics-2.js |
| statOneDec | 32766 | 20 | — | 0470-statistics-2.js |
| statSqrt | 32789 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 32803 | 747 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 33554 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 33560 | 5 | — | 0470-statistics-2.js |
| unitKind | 33575 | 1 | — | 0470-statistics-2.js |
| convUnits | 33578 | 1 | — | 0470-statistics-2.js |
| unitShort | 33580 | 1 | — | 0470-statistics-2.js |
| unitName | 33582 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 33584 | 1 | — | 0470-statistics-2.js |
| unitKindName | 33585 | 1 | — | 0470-statistics-2.js |
| unitGroup | 33587 | 1 | — | 0470-statistics-2.js |
| unitBeside | 33589 | 4 | — | 0470-statistics-2.js |
| plainText | 33599 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 33601 | 6 | — | 0470-statistics-2.js |
| currencySign | 33608 | 6 | — | 0470-statistics-2.js |
| unitFlag | 33615 | 1 | — | 0470-statistics-2.js |
| usualUnits | 33617 | 2 | — | 0470-statistics-2.js |
| lastUnits | 33620 | 1 | — | 0470-statistics-2.js |
| unitParts | 33622 | 12 | — | 0470-statistics-2.js |
| unitWords | 33635 | 1 | — | 0470-statistics-2.js |
| unitFind | 33637 | 21 | — | 0470-statistics-2.js |
| pickUnit | 33659 | 33 | — | 0470-statistics-2.js |
| openConverter | 33694 | 5 | — | 0470-statistics-2.js |
| convertPane | 33706 | 6 | — | 0470-statistics-2.js |
| buildConverter | 33713 | 255 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 34174 | 1 | — | 0480-tools-1.js |
| toolMatches | 34175 | 6 | — | 0480-tools-1.js |
| toolTexts | 34186 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 34199 | 1 | — | 0480-tools-1.js |
| loadIT0 | 34208 | 4 | — | 0480-tools-1.js |
| toolMoment | 34217 | 1 | — | 0480-tools-1.js |
| toolCopy | 34218 | 1 | — | 0480-tools-1.js |
| toolKeep | 34219 | 1 | — | 0480-tools-1.js |
| toolMemo | 34221 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 34222 | 1 | — | 0480-tools-1.js |
| itApi | 34223 | 8 | — | 0480-tools-1.js |
| loadCAD | 34232 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 34238 | 4 | — | 0480-tools-1.js |
| cadApi | 34242 | 12 | — | 0480-tools-1.js |
| openCAD | 34254 | 4 | — | 0480-tools-1.js |
| pickCad | 34260 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 34285 | 8 | — | 0480-tools-1.js |
| cadArrived | 34293 | 26 | — | 0480-tools-1.js |
| loadAR | 34320 | 1 | — | 0480-tools-1.js |
| loadAR0 | 34323 | 4 | — | 0480-tools-1.js |
| arApi | 34329 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 34336 | 3 | — | 0480-tools-1.js |
| loadTech | 34342 | 4 | — | 0480-tools-1.js |
| jsonOf | 34346 | 1 | — | 0480-tools-1.js |
| techApi | 34347 | 23 | — | 0480-tools-1.js |
| openTech | 34370 | 3 | — | 0480-tools-1.js |
| openToolLine | 34374 | 1 | — | 0480-tools-1.js |
| itKindOf | 34379 | 17 | — | 0480-tools-1.js |
| itWork | 34396 | 4 | — | 0480-tools-1.js |
| itPreview | 34401 | 8 | — | 0480-tools-1.js |
| itCommit | 34410 | 13 | — | 0480-tools-1.js |
| updateItBand | 34426 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 34442 | 3 | — | 0480-tools-1.js |
| useTool | 34445 | 11 | — | 0480-tools-1.js |
| toolRow | 34456 | 5 | — | 0480-tools-1.js |
| openTools | 34461 | 57 | — | 0480-tools-1.js |
| PH_CATS | 34527 | 2 | — | 0480-tools-1.js |
| PV | 34530 | 23 | — | 0480-tools-1.js |
| PHYS | 34555 | 146 | — | 0480-tools-1.js |
| sigDigits | 34702 | 8 | — | 0480-tools-1.js |
| sigRound | 34714 | 16 | — | 0480-tools-1.js |
| unitShow | 34731 | 1 | — | 0480-tools-1.js |
| supNum | 34732 | 1 | — | 0480-tools-1.js |
| unitDim | 34735 | 8 | — | 0480-tools-1.js |
| closedExpr | 34746 | 1 | — | 0480-tools-1.js |
| physValue | 34747 | 16 | — | 0480-tools-1.js |
| physParse | 34764 | 6 | — | 0480-tools-1.js |
| physAsk | 34783 | 1 | — | 0480-tools-1.js |
| physGate | 34785 | 21 | — | 0480-tools-1.js |
| physSolve | 34806 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 34858 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 35055 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 35056 | 1 | — | 0480-tools-1.js |
| prRng | 35059 | 5 | — | 0480-tools-1.js |
| prGcd | 35064 | 1 | — | 0480-tools-1.js |
| prQ | 35065 | 1 | — | 0480-tools-1.js |
| prQtext | 35066 | 1 | — | 0480-tools-1.js |
| prPoly | 35069 | 9 | — | 0480-tools-1.js |
| prMake | 35079 | 75 | — | 0480-tools-1.js |
| prSteps | 35155 | 1 | — | 0480-tools-1.js |
| prAsk | 35156 | 6 | — | 0480-tools-1.js |
| prAnswer | 35163 | 8 | — | 0480-tools-1.js |
| prParts | 35172 | 7 | — | 0480-tools-1.js |
| prJudge | 35180 | 23 | — | 0480-tools-1.js |
| prHint | 35204 | 11 | — | 0480-tools-1.js |
| prRedo | 35215 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 35216 | 1 | — | 0480-tools-1.js |
| prRedoDel | 35217 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 35221 | 2 | — | 0480-tools-1.js |
| prIsIT | 35223 | 1 | — | 0480-tools-1.js |
| prSub | 35224 | 1 | — | 0480-tools-1.js |
| prGroup4 | 35225 | 1 | — | 0480-tools-1.js |
| prMakeIT | 35226 | 76 | — | 0480-tools-1.js |
| prAskIT | 35302 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 35328 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 35340 | 18 | — | 0480-tools-1.js |
| prHintIT | 35359 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 35387 | 32 | — | 0480-tools-1.js |
| itGoName | 35535 | 6 | — | 0490-tools-2.js |
| itGo | 35541 | 4 | — | 0490-tools-2.js |
| itIndexInto | 35546 | 23 | — | 0490-tools-2.js |
| openITIndex | 35569 | 12 | — | 0490-tools-2.js |
| prPrintPage | 35583 | 13 | — | 0490-tools-2.js |
| prPrint | 35596 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 35606 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 35716 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 35800 | 1 | — | 0490-tools-2.js |
| cardOf | 35809 | 1 | — | 0490-tools-2.js |
| levelName | 35810 | 1 | — | 0490-tools-2.js |
| openLearn | 35811 | 30 | — | 0490-tools-2.js |
| cardGraph | 35842 | 37 | — | 0490-tools-2.js |
| cardExample | 35883 | 18 | — | 0490-tools-2.js |
| cardSection | 35901 | 1 | — | 0490-tools-2.js |
| symLearned | 35918 | 1 | — | 0490-tools-2.js |
| symDictInto | 35919 | 25 | — | 0490-tools-2.js |
| symExample | 35948 | 7 | — | 0490-tools-2.js |
| symSlider | 35956 | 28 | — | 0490-tools-2.js |
| openSymCard | 35985 | 25 | — | 0490-tools-2.js |
| openSymPractice | 36012 | 33 | — | 0490-tools-2.js |
| openCard | 36046 | 34 | — | 0490-tools-2.js |
| autoArgs | 36081 | 1 | — | 0490-tools-2.js |
| openAutoCard | 36082 | 27 | — | 0490-tools-2.js |
| keyWhere | 36113 | 8 | — | 0490-tools-2.js |
| howShown | 36121 | 1 | — | 0490-tools-2.js |
| howGo | 36122 | 1 | — | 0490-tools-2.js |
| howRow | 36123 | 9 | — | 0490-tools-2.js |
| cardForLine | 36133 | 24 | — | 0490-tools-2.js |
| cardKeys | 36158 | 1 | — | 0490-tools-2.js |
| cardHow | 36163 | 7 | — | 0490-tools-2.js |
| lsE | 36171 | 1 | — | 0490-tools-2.js |
| lsS | 36172 | 1 | — | 0490-tools-2.js |
| ownText | 36174 | 1 | — | 0490-tools-2.js |
| lessonFill | 36185 | 10 | — | 0490-tools-2.js |
| prHow | 36197 | 1 | — | 0490-tools-2.js |
| unitSheet | 36200 | 10 | — | 0490-tools-2.js |
| newestLine | 36213 | 1 | — | 0490-tools-2.js |
| openToolId | 36214 | 1 | — | 0490-tools-2.js |
| open3dTry | 36215 | 7 | — | 0490-tools-2.js |
| needLine | 36222 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 36223 | 36 | — | 0490-tools-2.js |
| openAppCard | 36259 | 9 | — | 0490-tools-2.js |
| ownFormulas | 36278 | 4 | — | 0490-tools-2.js |
| openAreaTool | 36283 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 36291 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 36303 | 8 | — | 0500-lists.js |
| openLists | 36311 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 36335 | 2 | — | 0510-result-actions.js |
| copyActs | 36337 | 1 | — | 0510-result-actions.js |
| valueSheet | 36338 | 6 | — | 0510-result-actions.js |
| resultSheet | 36352 | 11 | — | 0510-result-actions.js |
| shownToEngine | 36365 | 7 | — | 0510-result-actions.js |
| keepResult | 36380 | 8 | — | 0510-result-actions.js |
| keepResultLine | 36390 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 36566 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 36774 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 36816 | 1 | — | 0520-settings.js |
| updateChips | 36817 | 12 | — | 0520-settings.js |
| fitBar | 36837 | 6 | — | 0520-settings.js |
| fitEntry | 36862 | 27 | — | 0520-settings.js |
| fieldInSight | 36891 | 6 | — | 0520-settings.js |
| setPrecisionNow | 36901 | 10 | — | 0520-settings.js |
| precisionOther | 36912 | 6 | — | 0520-settings.js |
| cycle | 36918 | 7 | — | 0520-settings.js |
| quickNow | 36929 | 1 | — | 0520-settings.js |
| quickSheet | 36930 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 36952 | 6 | — | 0520-settings.js |
| saveSettings | 36963 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 36981 | 5 | — | 0530-about.js |
| shareApp | 36987 | 6 | — | 0530-about.js |
| sendFeedback | 36995 | 9 | — | 0530-about.js |
| openAbout | 37004 | 51 | — | 0530-about.js |
| loadLicenses | 37056 | 10 | — | 0530-about.js |
| openLicenses | 37066 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 37095 | 1 | — | 0540-pro.js |
| proPrompt | 37101 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 37138 | 5 | — | 0540-pro.js |
| openTerms | 37146 | 1 | — | 0540-pro.js |
| cautionLine | 37152 | 4 | — | 0540-pro.js |
| joinSentences | 37157 | 4 | — | 0540-pro.js |
| PRO_FIXED | 37162 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 37174 | 1 | — | 0540-pro.js |
| PRO_LINE | 37176 | 24 | — | 0540-pro.js |
| PRO_INFO | 37201 | 32 | — | 0540-pro.js |
| proFeatures | 37237 | 7 | — | 0540-pro.js |
| proIco | 37267 | 6 | — | 0540-pro.js |
| freeFeatures | 37274 | 6 | — | 0540-pro.js |
| openPro | 37280 | 7 | — | 0540-pro.js |
| proStrip | 37291 | 18 | — | 0540-pro.js |
| fillPro | 37309 | 78 | — | 0540-pro.js |
| buyPro | 37387 | 4 | — | 0540-pro.js |
| restorePro | 37391 | 5 | — | 0540-pro.js |
| proChanged | 37397 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 37413 | 30 | — | 0550-export.js |
| plainNumber | 37448 | 4 | — | 0550-export.js |
| clearHistImport | 37460 | 4 | histImport | 0550-export.js |
| importHistory | 37464 | 6 | histImport | 0550-export.js |
| csvContext | 37485 | 6 | — | 0550-export.js |
| readContext | 37491 | 13 | — | 0550-export.js |
| mapSnapshot | 37504 | 1 | — | 0550-export.js |
| fitFormOk | 37509 | 1 | — | 0550-export.js |
| histArith | 37510 | 1 | — | 0550-export.js |
| histValueOk | 37511 | 1 | — | 0550-export.js |
| saysExact | 37514 | 1 | — | 0550-export.js |
| keptValueOk | 37515 | 1 | — | 0550-export.js |
| histDec | 37523 | 1 | — | 0550-export.js |
| histKindCell | 37531 | 1 | — | 0550-export.js |
| histValueCell | 37539 | 1 | — | 0550-export.js |
| histSolFits | 37542 | 9 | — | 0550-export.js |
| histValueFits | 37554 | 21 | — | 0550-export.js |
| histToolFromFile | 37579 | 15 | — | 0550-export.js |
| exprForm | 37598 | 1 | — | 0550-export.js |
| histKeyExpr | 37599 | 1 | — | 0550-export.js |
| histFromComma | 37601 | 7 | — | 0550-export.js |
| histFromFile | 37612 | 6 | — | 0550-export.js |
| histExprFromFile | 37621 | 4 | — | 0550-export.js |
| histMinute | 37627 | 1 | — | 0550-export.js |
| histFileSame | 37640 | 23 | — | 0550-export.js |
| histAnswerKey | 37666 | 6 | — | 0550-export.js |
| histSameLine | 37675 | 2 | — | 0550-export.js |
| renumberRead | 37681 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 37696 | 6 | — | 0550-export.js |
| parseHistoryFile | 37703 | 94 | — | 0550-export.js |
| histCsvKey | 37822 | 1 | — | 0550-export.js |
| readHistoryFile | 37831 | 85 | histPinned | 0550-export.js |
| historyFileText | 37920 | 1 | — | 0550-export.js |
| exportHistory | 37923 | 18 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 37947 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 37952 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 37960 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 37970 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 37976 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 37985 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 38003 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 38033 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 38056 | 7 | — | 0560-quick-ways-into-the.js |
| saveText | 38068 | 11 | savingWhat | 0560-quick-ways-into-the.js |
| fileSaved | 38079 | 15 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 38117 | 7 | — | 0570-back-pause.js |
| resetKeys | 38128 | 5 | — | 0570-back-pause.js |
| resetSheet | 38133 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 38158 | 12 | — | 0570-back-pause.js |
| undoReady | 38172 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 38176 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 38178 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 38181 | 7 | — | 0570-back-pause.js |
| resetAll | 38188 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 38218 | 5 | — | 0570-back-pause.js |
| putBackDefs | 38227 | 23 | — | 0570-back-pause.js |
| defsOf | 38250 | 1 | — | 0570-back-pause.js |
| namesGone | 38252 | 10 | — | 0570-back-pause.js |
| putBackLater | 38265 | 7 | — | 0570-back-pause.js |
| lostSheet | 38274 | 10 | — | 0570-back-pause.js |
| resetUndo | 38284 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 38345 | 7 | — | 0570-back-pause.js |
| backupPartOf | 38354 | 4 | — | 0570-back-pause.js |
| plainObj | 38358 | 1 | — | 0570-back-pause.js |
| keptInner | 38360 | 1 | — | 0570-back-pause.js |
| nameOk | 38362 | 1 | — | 0570-back-pause.js |
| textOk | 38363 | 1 | — | 0570-back-pause.js |
| defVarOk | 38364 | 1 | — | 0570-back-pause.js |
| defFuncOk | 38365 | 1 | — | 0570-back-pause.js |
| symIdsOk | 38368 | 2 | — | 0570-back-pause.js |
| backupValue | 38371 | 57 | — | 0570-back-pause.js |
| backupCheck | 38431 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 38480 | 4 | — | 0570-back-pause.js |
| utf8Size | 38505 | 10 | — | 0570-back-pause.js |
| megabytes | 38515 | 1 | — | 0570-back-pause.js |
| groupedInt | 38516 | 1 | — | 0570-back-pause.js |
| backupOver | 38518 | 35 | — | 0570-back-pause.js |
| backupData | 38554 | 24 | — | 0570-back-pause.js |
| backupExport | 38578 | 31 | — | 0570-back-pause.js |
| backupSaved | 38610 | 12 | — | 0570-back-pause.js |
| backupImportPick | 38624 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 38642 | 13 | — | 0570-back-pause.js |
| backupArrived | 38656 | 7 | — | 0570-back-pause.js |
| backupSheet | 38664 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 38694 | 1 | — | 0570-back-pause.js |
| defineEach | 38696 | 13 | — | 0570-back-pause.js |
| backupApply | 38709 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 38760 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 38761 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 38794 | 3 | — | 0580-boot.js |
| activeSkin | 38797 | 1 | — | 0580-boot.js |
| skinFace | 38799 | 6 | — | 0580-boot.js |
| openSettingAt | 38806 | 8 | — | 0580-boot.js |
| openThemes | 38815 | 5 | — | 0580-boot.js |
| closeSkinTip | 38825 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 38826 | 21 | skinTip | 0580-boot.js |
| tellBars | 38850 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 38860 | 7 | — | 0580-boot.js |
| addKeyHint | 38868 | 4 | — | 0580-boot.js |
| syncKeyHints | 38872 | 6 | — | 0580-boot.js |
| fitKeyHints | 38880 | 13 | — | 0580-boot.js |
| applyTheme | 38894 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 38925 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 38950 | 19 | — | 0580-boot.js |
| chooseLanguage | 38972 | 5 | — | 0580-boot.js |
| langAutoLabel | 38978 | 5 | — | 0580-boot.js |
| langAutoNote | 38983 | 1 | — | 0580-boot.js |
| setLanguage | 38984 | 25 | — | 0580-boot.js |
| boot | 39033 | 29 | — | 0580-boot.js |
| startupMark | 39067 | 8 | — | 0580-boot.js |
| startEngine | 39075 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
