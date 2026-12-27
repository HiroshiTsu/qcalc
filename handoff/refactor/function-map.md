# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 39,147、ページの関数の一番上の関数 1,797、共有の変数（let）123。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 24669 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 32812 | 747 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 31828 | 684 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 26086 | 533 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5713 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 33722 | 255 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| modelOverlay | 24413 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 27540 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 29635 | 220 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 14752 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 36575 | 208 | settings | 0520-settings.js |
| curveSolidShape | 18115 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 26755 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23498 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9682 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 20804 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 34867 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22491 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21576 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18338 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 23290 | 161 | 3D plot | 0300-3d-plot-2.js |
| applyHistEdit | 12191 | 160 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| notePasteRead | 31424 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 27966 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 18902 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 34564 | 146 | tools | 0480-tools-1.js |
| revShells | 17594 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 17858 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5023 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15456 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12360 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1864 | 7 | 10 | addToolLine, commitWork, keepResultLine, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2859 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| histNo | 1686 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11424 | 40 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1871 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2364 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 28147 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8797 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2826 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 28260 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 31700 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1868 | 57 | 2 | keepLine, releaseKept |
| histSel | 1846 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1873 | 8 | 2 | liveCell, liveCellOff |
| page | 2155 | 8 | 2 | setPage, settingsChanged |
| sugData | 13502 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1848 | 5 | 2 | memAdd, memOp |
| backupTip | 38768 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1846 | 4 | 2 | closeNews, showNews |
| fromBand | 1874 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5642 | 4 | 2 | commit, commitWork |
| ansLater | 569 | 3 | 2 | ansAgain, ansBack |
| committing | 5642 | 3 | 2 | commit, commitWork |
| skinTip | 38833 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 347 | 2 | 2 | hideToast, toast |
| histQuery | 1846 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1873 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1944 | 2 | 2 | autoFold, foldKeys |
| refitT | 851 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 935 | 1 | 2 | openSettings, saveSettings |
| livePending | 1872 | 1 | 2 | exprChanged, showPreview |
| previewAgain | 3579 | 1 | 2 | runPreview, stopPreview |
| commitWaiting | 5642 | 1 | 2 | commitWork, startEngine |
| nextOpts | 12849 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13502 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 37466 | 1 | 2 | clearHistImport, importHistory |
| savingWhat | 38076 | 1 | 2 | fileSaved, saveText |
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
| digitsSeen | 29057 | 4 | 1 | digitsMark |
| histReveal | 1877 | 3 | 1 | revealHistLine |
| pinch | 2004 | 3 | 1 | bindPinch |
| engineName | 36980 | 3 | 1 | startEngine |
| ansFromPage | 579 | 2 | 1 | setAnsFromPage |
| liveRes | 1872 | 2 | 1 | showPreview |
| progEl | 2536 | 2 | 1 | progBand |
| rpnEl | 2736 | 2 | 1 | rpnPaint |
| previewTimer | 3579 | 2 | 1 | exprChanged |
| busyTimer | 5642 | 2 | 1 | commitWork |
| flashTimer | 6006 | 2 | 1 | flashRecorded |
| iRad | 15862 | 2 | 1 | computeCurveSolid |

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
| namesAt | 12014 | 6 | — | 0150-a-line-of-the.js |
| namesPast | 12021 | 1 | — | 0150-a-line-of-the.js |
| giveLine | 12024 | 13 | — | 0150-a-line-of-the.js |
| giveNames | 12037 | 1 | — | 0150-a-line-of-the.js |
| namesBack | 12039 | 7 | — | 0150-a-line-of-the.js |
| editDependents | 12050 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 12058 | 25 | — | 0150-a-line-of-the.js |
| isAnsNow | 12086 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 12088 | 14 | — | 0150-a-line-of-the.js |
| redrawEntries | 12102 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 12118 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12152 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12166 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12173 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12174 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12186 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12191 | 160 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12352 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12362 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12380 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12389 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12410 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12416 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12437 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12443 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12453 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12468 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12500 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12505 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12544 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12574 | 4 | — | 0150-a-line-of-the.js |
| layers | 12578 | 17 | — | 0150-a-line-of-the.js |
| panel | 12597 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12642 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12717 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12725 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 12742 | 50 | — | 0150-a-line-of-the.js |
| openRates | 12793 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 12823 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 12850 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 12855 | 14 | — | 0160-examples.js |
| runStarter | 12869 | 6 | nextOpts | 0160-examples.js |
| inRadians | 12879 | 1 | — | 0160-examples.js |
| useExample | 13021 | 4 | — | 0160-examples.js |
| openExamples | 13025 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 13061 | 8 | — | 0170-catalogs.js |
| readCatalog | 13069 | 32 | — | 0170-catalogs.js |
| addPrefixed | 13123 | 8 | — | 0170-catalogs.js |
| addCurrencies | 13131 | 7 | — | 0170-catalogs.js |
| catName | 13179 | 1 | — | 0170-catalogs.js |
| openCatalog | 13341 | 68 | — | 0170-catalogs.js |
| localName | 13414 | 8 | — | 0170-catalogs.js |
| catalogRow | 13422 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13462 | 6 | — | 0170-catalogs.js |
| argSep | 13470 | 1 | — | 0170-catalogs.js |
| syntaxText | 13471 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13482 | 4 | — | 0170-catalogs.js |
| useItem | 13486 | 5 | — | 0170-catalogs.js |
| unitText | 13529 | 5 | — | 0170-catalogs.js |
| loadSugData | 13534 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13541 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13569 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13585 | 15 | — | 0170-catalogs.js |
| unitsIn | 13602 | 14 | — | 0170-catalogs.js |
| unitNote | 13616 | 1 | — | 0170-catalogs.js |
| conversionChips | 13646 | 13 | — | 0170-catalogs.js |
| nameChips | 13661 | 40 | — | 0170-catalogs.js |
| unitCategory | 13702 | 4 | — | 0170-catalogs.js |
| showSuggest | 13706 | 11 | — | 0170-catalogs.js |
| applySuggest | 13718 | 22 | — | 0170-catalogs.js |
| ARG_WORDS | 13745 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 13787 | 62 | — | 0170-catalogs.js |
| argContext | 13855 | 18 | — | 0170-catalogs.js |
| updateArgHint | 13873 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 13910 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 13942 | 1 | — | 0180-plot.js |
| topParts | 13944 | 12 | — | 0180-plot.js |
| topEquals | 13957 | 9 | — | 0180-plot.js |
| polarText | 13967 | 1 | — | 0180-plot.js |
| lineItems | 13969 | 28 | — | 0180-plot.js |
| equal2dKey | 14001 | 1 | — | 0180-plot.js |
| equal2dFor | 14002 | 9 | — | 0180-plot.js |
| plotItems | 14011 | 7 | — | 0180-plot.js |
| itemDefines | 14021 | 1 | — | 0180-plot.js |
| boxKind | 14036 | 1 | — | 0180-plot.js |
| tRange | 14038 | 1 | — | 0180-plot.js |
| sampleCurve | 14040 | 28 | — | 0180-plot.js |
| marchCells | 14070 | 48 | — | 0180-plot.js |
| gridAxis | 14118 | 1 | — | 0180-plot.js |
| computeImplicit | 14120 | 50 | — | 0180-plot.js |
| implicitWindow | 14171 | 8 | — | 0180-plot.js |
| shownExpr | 14182 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14194 | 1 | — | 0190-sliders.js |
| fkLetters | 14197 | 4 | — | 0190-sliders.js |
| sliderLetters | 14201 | 10 | — | 0190-sliders.js |
| withSliders | 14212 | 4 | — | 0190-sliders.js |
| sliderOf | 14219 | 9 | — | 0190-sliders.js |
| sliderSet | 14228 | 5 | — | 0190-sliders.js |
| sliderValues | 14233 | 5 | — | 0190-sliders.js |
| sliderShown | 14238 | 1 | — | 0190-sliders.js |
| sliderBox | 14241 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14369 | 22 | — | 0190-sliders.js |
| sliderGif | 14393 | 39 | — | 0190-sliders.js |
| frameWithBand | 14433 | 12 | — | 0190-sliders.js |
| closedCurve | 14447 | 6 | — | 0190-sliders.js |
| selfCrossings | 14459 | 35 | — | 0190-sliders.js |
| crossesItself | 14494 | 40 | — | 0190-sliders.js |
| polarCover | 14543 | 42 | — | 0190-sliders.js |
| overlapShare | 14585 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14625 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14656 | 1 | — | 0190-sliders.js |
| curveValue | 14657 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 14678 | 23 | — | 0190-sliders.js |
| computeCurves | 14701 | 12 | — | 0190-sliders.js |
| curvesBox | 14714 | 8 | — | 0190-sliders.js |
| drawCurves | 14722 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 14742 | 10 | — | 0190-sliders.js |
| openPlot | 14752 | 213 | — | 0190-sliders.js |
| openPlotWith | 14973 | 30 | — | 0190-sliders.js |
| askEngine | 15008 | 4 | — | 0190-sliders.js |
| askNumber | 15017 | 4 | — | 0190-sliders.js |
| askText | 15023 | 1 | — | 0190-sliders.js |
| withoutC | 15027 | 8 | — | 0190-sliders.js |
| applyPending | 15036 | 45 | — | 0190-sliders.js |
| compute | 15081 | 98 | — | 0190-sliders.js |
| autoView | 15179 | 50 | — | 0190-sliders.js |
| ctlRoom | 15230 | 4 | — | 0190-sliders.js |
| withoutRoom | 15235 | 5 | — | 0190-sliders.js |
| gifRoom | 15241 | 5 | — | 0190-sliders.js |
| niceStep | 15246 | 6 | — | 0190-sliders.js |
| fmt | 15253 | 7 | — | 0190-sliders.js |
| gridValues | 15262 | 8 | — | 0190-sliders.js |
| viewOk | 15271 | 4 | — | 0190-sliders.js |
| draw | 15275 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15386 | 27 | — | 0190-sliders.js |
| shortValue | 15415 | 10 | — | 0190-sliders.js |
| zoom | 15425 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15456 | 134 | — | 0190-sliders.js |
| showPoint | 15590 | 22 | — | 0190-sliders.js |
| setItems | 15613 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15645 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 15693 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 15694 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 15699 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 15715 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 15719 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 15720 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 15735 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 15764 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 15774 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 15799 | 51 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 15860 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 15865 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 15866 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 15868 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 15872 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 15883 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 15894 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 15904 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 15930 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 15948 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 15972 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 15984 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 15993 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 15996 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 15998 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 16006 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 16026 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 16049 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 16057 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 16059 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 16073 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 16099 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 16101 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 16107 | 15 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 16122 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16130 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16132 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16152 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16175 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16181 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16188 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16210 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16241 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16247 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16257 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16289 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16309 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16311 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16321 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16339 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16347 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16354 | 14 | — | 0220-only-where-the-functions.js |
| intersectParts | 16371 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16383 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16396 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16398 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16403 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16409 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16410 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16412 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16413 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16420 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16430 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16438 | 50 | — | 0220-only-where-the-functions.js |
| arcByValues | 16490 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16495 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16503 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16518 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16550 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 16619 | 65 | — | 0230-area.js |
| syncAreaBox | 16685 | 8 | — | 0230-area.js |
| setAreaOpen | 16695 | 11 | — | 0230-area.js |
| revToggled | 16708 | 11 | — | 0230-area.js |
| revFailed | 16727 | 6 | — | 0230-area.js |
| revLit | 16733 | 1 | — | 0230-area.js |
| revTo3d | 16734 | 25 | — | 0230-area.js |
| revHint | 16761 | 13 | — | 0230-area.js |
| revReady | 16776 | 7 | — | 0230-area.js |
| buildShapes | 16787 | 27 | — | 0230-area.js |
| buildShapes2d | 16814 | 1 | — | 0230-area.js |
| drawShape2d | 16817 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 16829 | 23 | — | 0230-area.js |
| areaG | 16852 | 1 | — | 0230-area.js |
| areaTyped | 16856 | 1 | — | 0230-area.js |
| areaPairChanged | 16857 | 69 | — | 0230-area.js |
| areaEdgeMoved | 16929 | 16 | — | 0230-area.js |
| findCrossings | 16949 | 44 | — | 0230-area.js |
| crossingsOver | 16996 | 12 | — | 0230-area.js |
| niceNumber | 17010 | 14 | — | 0230-area.js |
| short | 17024 | 1 | — | 0230-area.js |
| splitRoots | 17026 | 8 | — | 0230-area.js |
| computeArea | 17037 | 12 | — | 0230-area.js |
| areaNotDrawn | 17050 | 10 | — | 0230-area.js |
| areaKey | 17061 | 4 | — | 0230-area.js |
| showAreaMode | 17065 | 7 | — | 0230-area.js |
| setAreaMode | 17072 | 11 | — | 0230-area.js |
| revealArea | 17084 | 9 | — | 0230-area.js |
| computeAreaOnly | 17094 | 95 | — | 0230-area.js |
| seriesY | 17191 | 11 | — | 0230-area.js |
| drawArea | 17202 | 88 | — | 0230-area.js |
| fmtK | 17291 | 5 | — | 0230-area.js |
| revState | 17297 | 4 | — | 0230-area.js |
| revUndoable | 17301 | 12 | — | 0230-area.js |
| revRestore | 17313 | 7 | — | 0230-area.js |
| revOpen | 17321 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17340 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17341 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17343 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17348 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17360 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17363 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17376 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17391 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17440 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17447 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17454 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17465 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17488 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17509 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17523 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17533 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17537 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 17592 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 17594 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 17740 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 17767 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 17858 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 18004 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 18036 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 18049 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 18065 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 18066 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 18068 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 18080 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 18093 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 18100 | 4 | — | 0240-solids-of-revolution.js |
| radText | 18104 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18115 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18321 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18338 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18504 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18522 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18525 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18549 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18569 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18576 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 18601 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 18614 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 18680 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 18793 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 18828 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 18841 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 18871 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 18893 | 1 | — | 0260-volume.js |
| shapeTo3d | 18895 | 7 | — | 0260-volume.js |
| buildVolume3d | 18902 | 146 | — | 0260-volume.js |
| volumeAuto | 19050 | 10 | — | 0260-volume.js |
| volumeAndSurface | 19062 | 7 | — | 0260-volume.js |
| drawSphere | 19071 | 26 | — | 0260-volume.js |
| clearVolume | 19098 | 8 | — | 0260-volume.js |
| setVolumeShade | 19108 | 15 | — | 0260-volume.js |
| solidNow | 19131 | 7 | — | 0260-volume.js |
| showSolidValues | 19138 | 17 | — | 0260-volume.js |
| solidRefresh | 19156 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19161 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19168 | 30 | — | 0260-volume.js |
| volumeSetup | 19199 | 10 | — | 0260-volume.js |
| realRegion | 19219 | 10 | — | 0260-volume.js |
| findRealRegion | 19229 | 58 | — | 0260-volume.js |
| signChanges | 19288 | 9 | — | 0260-volume.js |
| polar | 19297 | 1 | — | 0260-volume.js |
| regionExpr | 19300 | 6 | — | 0260-volume.js |
| regionNumeric | 19308 | 10 | — | 0260-volume.js |
| regionDigits | 19319 | 1 | — | 0260-volume.js |
| regionExact | 19325 | 1 | — | 0260-volume.js |
| regionIntegral | 19328 | 8 | — | 0260-volume.js |
| aboutValue | 19337 | 1 | — | 0260-volume.js |
| computeVolume | 19340 | 32 | — | 0260-volume.js |
| encOffer | 19375 | 9 | — | 0260-volume.js |
| computeSurface | 19386 | 71 | — | 0260-volume.js |
| encD | 19480 | 1 | — | 0260-volume.js |
| encGrid | 19482 | 5 | — | 0260-volume.js |
| encParts | 19488 | 22 | — | 0260-volume.js |
| encEdge | 19512 | 14 | — | 0260-volume.js |
| nearSimples | 19527 | 12 | — | 0260-volume.js |
| nearSimple | 19539 | 1 | — | 0260-volume.js |
| shiftSq | 19541 | 1 | — | 0260-volume.js |
| encValues | 19543 | 1 | — | 0260-volume.js |
| encRound | 19545 | 39 | — | 0260-volume.js |
| encRect | 19586 | 33 | — | 0260-volume.js |
| encSum | 19621 | 28 | — | 0260-volume.js |
| encNumeric | 19651 | 6 | — | 0260-volume.js |
| encText | 19658 | 12 | — | 0260-volume.js |
| encExpr | 19672 | 13 | — | 0260-volume.js |
| encIntegral | 19687 | 20 | — | 0260-volume.js |
| encRegion | 19710 | 34 | — | 0260-volume.js |
| computeEnclosed | 19745 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 19835 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 19836 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 19849 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 19861 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 19882 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 19884 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 19984 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 20057 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 20074 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 20074 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 20076 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 20084 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 20099 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 20107 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20113 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20148 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20158 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20170 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20254 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20260 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20269 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20348 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20350 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20359 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20384 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20415 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20481 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20501 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20514 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20525 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20526 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20532 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20590 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 20591 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 20591 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 20592 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 20593 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 20594 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 20595 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 20632 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 20646 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 20647 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 20653 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 20677 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 20686 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 20721 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 20728 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 20731 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 20738 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 20756 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 20763 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 20791 | 6 | — | 0290-3d-plot-1.js |
| viridis | 20798 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 20803 | 1 | — | 0290-3d-plot-1.js |
| build3d | 20804 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 20994 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 21007 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 21057 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 21065 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 21081 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21115 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21133 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21134 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21141 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21147 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21159 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21164 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21179 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21198 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21219 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21269 | 10 | — | 0290-3d-plot-1.js |
| labText | 21280 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21283 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21284 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21295 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21310 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21315 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21334 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21349 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21378 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21380 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21382 | 1 | — | 0290-3d-plot-1.js |
| digits | 21384 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21394 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21398 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21405 | 29 | — | 0290-3d-plot-1.js |
| digText | 21435 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21444 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21446 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21448 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21452 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21464 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21544 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21553 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21569 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21576 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 21749 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 21776 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 21805 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 21826 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 21838 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 21851 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 21864 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 21922 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 21925 | 12 | — | 0290-3d-plot-1.js |
| specRims | 21954 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 22032 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 22063 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 22104 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22149 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22156 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22162 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22171 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22176 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22182 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22183 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22184 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22188 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22189 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22190 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22198 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22250 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22274 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22331 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22361 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22394 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22418 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22425 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22484 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22491 | 177 | — | 0300-3d-plot-2.js |
| matLook | 22702 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 22721 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 22764 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 22767 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 22768 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 22770 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 22774 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 22780 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 22895 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 22944 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 22964 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 23099 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23112 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23169 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23290 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23455 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23498 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 23699 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 23720 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 23722 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 23733 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 23752 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 23783 | 1 | — | 0310-3d-plot-3.js |
| pp | 23785 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 23788 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 23795 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 23805 | 5 | — | 0310-3d-plot-3.js |
| earClip | 23812 | 32 | — | 0310-3d-plot-3.js |
| revolve | 23850 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 23890 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 23898 | 5 | — | 0310-3d-plot-3.js |
| extrude | 23905 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 23935 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 23937 | 5 | — | 0310-3d-plot-3.js |
| headPts | 23944 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 23961 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 23975 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 24050 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24165 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24235 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24264 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24317 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24342 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24401 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24413 | 251 | — | 0310-3d-plot-3.js |
| modelData | 24665 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 24669 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25456 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25469 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25490 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25521 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 25741 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 25742 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 25744 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 25753 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 25754 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 25756 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 25759 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 25760 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 25766 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 25777 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 25778 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 25791 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 25824 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 25838 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 25858 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 25881 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 25905 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 25925 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 25942 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 25947 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 25953 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 25967 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 25968 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 25985 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 26011 | 8 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 26022 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 26046 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 26059 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 26086 | 533 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 26629 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 26635 | 1 | — | 0340-solid-from-a-profile.js |
| pfRises | 26639 | 1 | — | 0340-solid-from-a-profile.js |
| pfDec | 26640 | 1 | — | 0340-solid-from-a-profile.js |
| pfFrom | 26641 | 5 | — | 0340-solid-from-a-profile.js |
| pfPoints | 26647 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 26666 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 26724 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 26728 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 26734 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 26742 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 26755 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 26960 | 50 | sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 27017 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 27020 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 27023 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 27024 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 27025 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 27051 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 27058 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 27070 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 27079 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 27099 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27122 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27128 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27132 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27151 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27189 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27233 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27267 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27269 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27270 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27276 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27278 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27290 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27303 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27315 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27326 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27345 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27358 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27380 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27387 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27399 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27404 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27449 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27477 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27492 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27540 | 247 | — | 0370-volume-from-measured-values.js |
| showSphere | 27788 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 27813 | 14 | — | 0380-user-definitions.js |
| noteNames | 27828 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 27847 | 8 | — | 0380-user-definitions.js |
| noArgument | 27856 | 1 | — | 0380-user-definitions.js |
| savedForm | 27858 | 5 | — | 0380-user-definitions.js |
| defineAgain | 27863 | 30 | — | 0380-user-definitions.js |
| renameDef | 27897 | 9 | — | 0380-user-definitions.js |
| keepSaved | 27908 | 5 | — | 0380-user-definitions.js |
| defsNow | 27943 | 4 | — | 0380-user-definitions.js |
| definitionBack | 27949 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 27965 | 1 | — | 0380-user-definitions.js |
| openDefs | 27966 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 28121 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 28129 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 28148 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28176 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28186 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28187 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 28196 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 28207 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 28217 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 28261 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28282 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28294 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28307 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28320 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28321 | 28 | — | 0400-history-search-selection.js |
| selKey | 28354 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28355 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28379 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28404 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28412 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28441 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 28449 | 12 | — | 0400-history-search-selection.js |
| selMore | 28461 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 28534 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28539 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 28551 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 28552 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 28568 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 28577 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 28607 | 12 | — | 0410-memory-keys.js |
| memDecimal | 28621 | 7 | — | 0410-memory-keys.js |
| showMemory | 28628 | 10 | — | 0410-memory-keys.js |
| memOp | 28644 | 18 | memory | 0410-memory-keys.js |
| unitNow | 28663 | 1 | — | 0410-memory-keys.js |
| memRecall | 28672 | 3 | — | 0410-memory-keys.js |
| memAdd | 28677 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_231 | 28747 | 14 | — | 0420-what-is-new.js |
| NEWS_23 | 28761 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 28778 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 28783 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 28800 | 9 | — | 0420-what-is-new.js |
| newsOlder | 28810 | 5 | — | 0420-what-is-new.js |
| CARDS | 28817 | 7 | — | 0420-what-is-new.js |
| tryTextbook | 28825 | 5 | — | 0420-what-is-new.js |
| closeNews | 28832 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 28833 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 28877 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 28900 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 28901 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 28904 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 28915 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 28917 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 28946 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 28956 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 28961 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 28970 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 29020 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 29022 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 29038 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 29048 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 29058 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 29066 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 29068 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 29089 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 29111 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 29129 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 29138 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 29155 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 29158 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 29164 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 29173 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 29183 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 29194 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29219 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29223 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29230 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29251 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29252 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29266 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29272 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29278 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29293 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29397 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29404 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 29432 | 4 | — | 0440-everyday-calculations.js |
| readBox | 29438 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 29447 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 29454 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 29461 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 29463 | 1 | — | 0440-everyday-calculations.js |
| decOf | 29469 | 3 | — | 0440-everyday-calculations.js |
| decShown | 29474 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 29479 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 29480 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 29481 | 7 | — | 0440-everyday-calculations.js |
| numBox | 29490 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 29495 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 29506 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 29513 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 29537 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 29540 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 29557 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 29588 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 29595 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 29598 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 29601 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 29605 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 29616 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 29635 | 220 | — | 0440-everyday-calculations.js |
| showTable | 29857 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 29874 | 1 | — | 0440-everyday-calculations.js |
| csvText | 29876 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 29884 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 29888 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 29895 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 29904 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 29911 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 29918 | 14 | — | 0440-everyday-calculations.js |
| ROUNDING | 29941 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 29942 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 29946 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 29958 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 29972 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 30034 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 30067 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 30154 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 30167 | 32 | — | 0440-everyday-calculations.js |
| fxOf | 30204 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 30206 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30208 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30211 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30218 | 1 | — | 0440-everyday-calculations.js |
| grown | 30221 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30223 | 76 | — | 0440-everyday-calculations.js |
| yearLabel | 30302 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30304 | 33 | — | 0440-everyday-calculations.js |
| investLine | 30343 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 30350 | 1 | — | 0445-everyday-calculations-2.js |
| money | 30352 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 30353 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 30355 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 30355 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 30357 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 30359 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 30362 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 30366 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 30366 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 30368 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 30369 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 30370 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 30372 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 30374 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 30387 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 30391 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 30392 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 30396 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 30455 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 30465 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 30475 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 30573 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 30647 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 30696 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 30773 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 30817 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 30827 | 56 | — | 0445-everyday-calculations-2.js |
| eraOf | 30887 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 30894 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 30896 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 30916 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 30917 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 30918 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 30920 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 30923 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 30924 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 30970 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 30985 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 30989 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 30995 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 31001 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 31048 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 31064 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 31066 | 5 | — | 0460-statistics-1.js |
| statNum | 31072 | 12 | — | 0460-statistics-1.js |
| statNumAll | 31087 | 5 | — | 0460-statistics-1.js |
| statVal | 31096 | 4 | — | 0460-statistics-1.js |
| statPlain | 31108 | 3 | — | 0460-statistics-1.js |
| statTextTo | 31119 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 31131 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 31143 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 31156 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 31163 | 4 | — | 0460-statistics-1.js |
| statMedian | 31173 | 1 | — | 0460-statistics-1.js |
| statSum | 31177 | 5 | — | 0460-statistics-1.js |
| statOne | 31183 | 17 | — | 0460-statistics-1.js |
| allSame | 31203 | 1 | — | 0460-statistics-1.js |
| statLine | 31206 | 17 | — | 0460-statistics-1.js |
| statR2 | 31225 | 10 | — | 0460-statistics-1.js |
| statModels | 31236 | 107 | — | 0460-statistics-1.js |
| NOTE_EX | 31356 | 5 | — | 0460-statistics-1.js |
| noteAmount | 31370 | 1 | — | 0460-statistics-1.js |
| notePut | 31371 | 1 | — | 0460-statistics-1.js |
| noteSum | 31372 | 1 | — | 0460-statistics-1.js |
| noteExpand | 31373 | 21 | — | 0460-statistics-1.js |
| slipKey | 31422 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 31424 | 155 | — | 0460-statistics-1.js |
| importDecode | 31594 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 31612 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 31633 | 7 | — | 0460-statistics-1.js |
| importParse | 31641 | 33 | — | 0460-statistics-1.js |
| importFailText | 31674 | 11 | — | 0460-statistics-1.js |
| messageSheet | 31687 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 31702 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 31778 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 31802 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 31808 | 2 | — | 0460-statistics-1.js |
| noteWord | 31812 | 1 | — | 0460-statistics-1.js |
| noteUses | 31814 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 31828 | 684 | statImport | 0460-statistics-1.js |
| statLgamma | 32517 | 9 | — | 0470-statistics-2.js |
| DISTS | 32527 | 7 | — | 0470-statistics-2.js |
| distCheck | 32536 | 7 | — | 0470-statistics-2.js |
| distPdf | 32544 | 14 | — | 0470-statistics-2.js |
| distMoments | 32579 | 7 | — | 0470-statistics-2.js |
| distRange | 32586 | 8 | — | 0470-statistics-2.js |
| distExpr | 32600 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 32617 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 32660 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 32688 | 15 | — | 0470-statistics-2.js |
| niceTicks | 32704 | 8 | — | 0470-statistics-2.js |
| tickNum | 32712 | 1 | — | 0470-statistics-2.js |
| binStep | 32716 | 10 | — | 0470-statistics-2.js |
| statPoly | 32727 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 32748 | 1 | — | 0470-statistics-2.js |
| fitLocked | 32750 | 1 | — | 0470-statistics-2.js |
| statsNow | 32756 | 1 | — | 0470-statistics-2.js |
| statsWith | 32763 | 7 | — | 0470-statistics-2.js |
| statOneDec | 32775 | 20 | — | 0470-statistics-2.js |
| statSqrt | 32798 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 32812 | 747 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 33563 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 33569 | 5 | — | 0470-statistics-2.js |
| unitKind | 33584 | 1 | — | 0470-statistics-2.js |
| convUnits | 33587 | 1 | — | 0470-statistics-2.js |
| unitShort | 33589 | 1 | — | 0470-statistics-2.js |
| unitName | 33591 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 33593 | 1 | — | 0470-statistics-2.js |
| unitKindName | 33594 | 1 | — | 0470-statistics-2.js |
| unitGroup | 33596 | 1 | — | 0470-statistics-2.js |
| unitBeside | 33598 | 4 | — | 0470-statistics-2.js |
| plainText | 33608 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 33610 | 6 | — | 0470-statistics-2.js |
| currencySign | 33617 | 6 | — | 0470-statistics-2.js |
| unitFlag | 33624 | 1 | — | 0470-statistics-2.js |
| usualUnits | 33626 | 2 | — | 0470-statistics-2.js |
| lastUnits | 33629 | 1 | — | 0470-statistics-2.js |
| unitParts | 33631 | 12 | — | 0470-statistics-2.js |
| unitWords | 33644 | 1 | — | 0470-statistics-2.js |
| unitFind | 33646 | 21 | — | 0470-statistics-2.js |
| pickUnit | 33668 | 33 | — | 0470-statistics-2.js |
| openConverter | 33703 | 5 | — | 0470-statistics-2.js |
| convertPane | 33715 | 6 | — | 0470-statistics-2.js |
| buildConverter | 33722 | 255 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 34183 | 1 | — | 0480-tools-1.js |
| toolMatches | 34184 | 6 | — | 0480-tools-1.js |
| toolTexts | 34195 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 34208 | 1 | — | 0480-tools-1.js |
| loadIT0 | 34217 | 4 | — | 0480-tools-1.js |
| toolMoment | 34226 | 1 | — | 0480-tools-1.js |
| toolCopy | 34227 | 1 | — | 0480-tools-1.js |
| toolKeep | 34228 | 1 | — | 0480-tools-1.js |
| toolMemo | 34230 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 34231 | 1 | — | 0480-tools-1.js |
| itApi | 34232 | 8 | — | 0480-tools-1.js |
| loadCAD | 34241 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 34247 | 4 | — | 0480-tools-1.js |
| cadApi | 34251 | 12 | — | 0480-tools-1.js |
| openCAD | 34263 | 4 | — | 0480-tools-1.js |
| pickCad | 34269 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 34294 | 8 | — | 0480-tools-1.js |
| cadArrived | 34302 | 26 | — | 0480-tools-1.js |
| loadAR | 34329 | 1 | — | 0480-tools-1.js |
| loadAR0 | 34332 | 4 | — | 0480-tools-1.js |
| arApi | 34338 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 34345 | 3 | — | 0480-tools-1.js |
| loadTech | 34351 | 4 | — | 0480-tools-1.js |
| jsonOf | 34355 | 1 | — | 0480-tools-1.js |
| techApi | 34356 | 23 | — | 0480-tools-1.js |
| openTech | 34379 | 3 | — | 0480-tools-1.js |
| openToolLine | 34383 | 1 | — | 0480-tools-1.js |
| itKindOf | 34388 | 17 | — | 0480-tools-1.js |
| itWork | 34405 | 4 | — | 0480-tools-1.js |
| itPreview | 34410 | 8 | — | 0480-tools-1.js |
| itCommit | 34419 | 13 | — | 0480-tools-1.js |
| updateItBand | 34435 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 34451 | 3 | — | 0480-tools-1.js |
| useTool | 34454 | 11 | — | 0480-tools-1.js |
| toolRow | 34465 | 5 | — | 0480-tools-1.js |
| openTools | 34470 | 57 | — | 0480-tools-1.js |
| PH_CATS | 34536 | 2 | — | 0480-tools-1.js |
| PV | 34539 | 23 | — | 0480-tools-1.js |
| PHYS | 34564 | 146 | — | 0480-tools-1.js |
| sigDigits | 34711 | 8 | — | 0480-tools-1.js |
| sigRound | 34723 | 16 | — | 0480-tools-1.js |
| unitShow | 34740 | 1 | — | 0480-tools-1.js |
| supNum | 34741 | 1 | — | 0480-tools-1.js |
| unitDim | 34744 | 8 | — | 0480-tools-1.js |
| closedExpr | 34755 | 1 | — | 0480-tools-1.js |
| physValue | 34756 | 16 | — | 0480-tools-1.js |
| physParse | 34773 | 6 | — | 0480-tools-1.js |
| physAsk | 34792 | 1 | — | 0480-tools-1.js |
| physGate | 34794 | 21 | — | 0480-tools-1.js |
| physSolve | 34815 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 34867 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 35064 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 35065 | 1 | — | 0480-tools-1.js |
| prRng | 35068 | 5 | — | 0480-tools-1.js |
| prGcd | 35073 | 1 | — | 0480-tools-1.js |
| prQ | 35074 | 1 | — | 0480-tools-1.js |
| prQtext | 35075 | 1 | — | 0480-tools-1.js |
| prPoly | 35078 | 9 | — | 0480-tools-1.js |
| prMake | 35088 | 75 | — | 0480-tools-1.js |
| prSteps | 35164 | 1 | — | 0480-tools-1.js |
| prAsk | 35165 | 6 | — | 0480-tools-1.js |
| prAnswer | 35172 | 8 | — | 0480-tools-1.js |
| prParts | 35181 | 7 | — | 0480-tools-1.js |
| prJudge | 35189 | 23 | — | 0480-tools-1.js |
| prHint | 35213 | 11 | — | 0480-tools-1.js |
| prRedo | 35224 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 35225 | 1 | — | 0480-tools-1.js |
| prRedoDel | 35226 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 35230 | 2 | — | 0480-tools-1.js |
| prIsIT | 35232 | 1 | — | 0480-tools-1.js |
| prSub | 35233 | 1 | — | 0480-tools-1.js |
| prGroup4 | 35234 | 1 | — | 0480-tools-1.js |
| prMakeIT | 35235 | 76 | — | 0480-tools-1.js |
| prAskIT | 35311 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 35337 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 35349 | 18 | — | 0480-tools-1.js |
| prHintIT | 35368 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 35396 | 32 | — | 0480-tools-1.js |
| itGoName | 35544 | 6 | — | 0490-tools-2.js |
| itGo | 35550 | 4 | — | 0490-tools-2.js |
| itIndexInto | 35555 | 23 | — | 0490-tools-2.js |
| openITIndex | 35578 | 12 | — | 0490-tools-2.js |
| prPrintPage | 35592 | 13 | — | 0490-tools-2.js |
| prPrint | 35605 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 35615 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 35725 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 35809 | 1 | — | 0490-tools-2.js |
| cardOf | 35818 | 1 | — | 0490-tools-2.js |
| levelName | 35819 | 1 | — | 0490-tools-2.js |
| openLearn | 35820 | 30 | — | 0490-tools-2.js |
| cardGraph | 35851 | 37 | — | 0490-tools-2.js |
| cardExample | 35892 | 18 | — | 0490-tools-2.js |
| cardSection | 35910 | 1 | — | 0490-tools-2.js |
| symLearned | 35927 | 1 | — | 0490-tools-2.js |
| symDictInto | 35928 | 25 | — | 0490-tools-2.js |
| symExample | 35957 | 7 | — | 0490-tools-2.js |
| symSlider | 35965 | 28 | — | 0490-tools-2.js |
| openSymCard | 35994 | 25 | — | 0490-tools-2.js |
| openSymPractice | 36021 | 33 | — | 0490-tools-2.js |
| openCard | 36055 | 34 | — | 0490-tools-2.js |
| autoArgs | 36090 | 1 | — | 0490-tools-2.js |
| openAutoCard | 36091 | 27 | — | 0490-tools-2.js |
| keyWhere | 36122 | 8 | — | 0490-tools-2.js |
| howShown | 36130 | 1 | — | 0490-tools-2.js |
| howGo | 36131 | 1 | — | 0490-tools-2.js |
| howRow | 36132 | 9 | — | 0490-tools-2.js |
| cardForLine | 36142 | 24 | — | 0490-tools-2.js |
| cardKeys | 36167 | 1 | — | 0490-tools-2.js |
| cardHow | 36172 | 7 | — | 0490-tools-2.js |
| lsE | 36180 | 1 | — | 0490-tools-2.js |
| lsS | 36181 | 1 | — | 0490-tools-2.js |
| ownText | 36183 | 1 | — | 0490-tools-2.js |
| lessonFill | 36194 | 10 | — | 0490-tools-2.js |
| prHow | 36206 | 1 | — | 0490-tools-2.js |
| unitSheet | 36209 | 10 | — | 0490-tools-2.js |
| newestLine | 36222 | 1 | — | 0490-tools-2.js |
| openToolId | 36223 | 1 | — | 0490-tools-2.js |
| open3dTry | 36224 | 7 | — | 0490-tools-2.js |
| needLine | 36231 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 36232 | 36 | — | 0490-tools-2.js |
| openAppCard | 36268 | 9 | — | 0490-tools-2.js |
| ownFormulas | 36287 | 4 | — | 0490-tools-2.js |
| openAreaTool | 36292 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 36300 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 36312 | 8 | — | 0500-lists.js |
| openLists | 36320 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 36344 | 2 | — | 0510-result-actions.js |
| copyActs | 36346 | 1 | — | 0510-result-actions.js |
| valueSheet | 36347 | 6 | — | 0510-result-actions.js |
| resultSheet | 36361 | 11 | — | 0510-result-actions.js |
| shownToEngine | 36374 | 7 | — | 0510-result-actions.js |
| keepResult | 36389 | 8 | — | 0510-result-actions.js |
| keepResultLine | 36399 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 36575 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 36783 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 36825 | 1 | — | 0520-settings.js |
| updateChips | 36826 | 12 | — | 0520-settings.js |
| fitBar | 36846 | 6 | — | 0520-settings.js |
| fitEntry | 36871 | 27 | — | 0520-settings.js |
| fieldInSight | 36900 | 6 | — | 0520-settings.js |
| setPrecisionNow | 36910 | 10 | — | 0520-settings.js |
| precisionOther | 36921 | 6 | — | 0520-settings.js |
| cycle | 36927 | 7 | — | 0520-settings.js |
| quickNow | 36938 | 1 | — | 0520-settings.js |
| quickSheet | 36939 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 36961 | 6 | — | 0520-settings.js |
| saveSettings | 36972 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 36990 | 5 | — | 0530-about.js |
| shareApp | 36996 | 6 | — | 0530-about.js |
| sendFeedback | 37004 | 9 | — | 0530-about.js |
| openAbout | 37013 | 51 | — | 0530-about.js |
| loadLicenses | 37065 | 10 | — | 0530-about.js |
| openLicenses | 37075 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 37104 | 1 | — | 0540-pro.js |
| proPrompt | 37110 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 37147 | 5 | — | 0540-pro.js |
| openTerms | 37155 | 1 | — | 0540-pro.js |
| cautionLine | 37161 | 4 | — | 0540-pro.js |
| joinSentences | 37166 | 4 | — | 0540-pro.js |
| PRO_FIXED | 37171 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 37183 | 1 | — | 0540-pro.js |
| PRO_LINE | 37185 | 24 | — | 0540-pro.js |
| PRO_INFO | 37210 | 32 | — | 0540-pro.js |
| proFeatures | 37246 | 7 | — | 0540-pro.js |
| proIco | 37276 | 6 | — | 0540-pro.js |
| freeFeatures | 37283 | 6 | — | 0540-pro.js |
| openPro | 37289 | 7 | — | 0540-pro.js |
| proStrip | 37300 | 18 | — | 0540-pro.js |
| fillPro | 37318 | 78 | — | 0540-pro.js |
| buyPro | 37396 | 4 | — | 0540-pro.js |
| restorePro | 37400 | 5 | — | 0540-pro.js |
| proChanged | 37406 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 37422 | 30 | — | 0550-export.js |
| plainNumber | 37457 | 4 | — | 0550-export.js |
| clearHistImport | 37469 | 4 | histImport | 0550-export.js |
| importHistory | 37473 | 6 | histImport | 0550-export.js |
| csvContext | 37494 | 6 | — | 0550-export.js |
| readContext | 37500 | 13 | — | 0550-export.js |
| mapSnapshot | 37513 | 1 | — | 0550-export.js |
| fitFormOk | 37518 | 1 | — | 0550-export.js |
| histArith | 37519 | 1 | — | 0550-export.js |
| histValueOk | 37520 | 1 | — | 0550-export.js |
| saysExact | 37523 | 1 | — | 0550-export.js |
| keptValueOk | 37524 | 1 | — | 0550-export.js |
| histDec | 37532 | 1 | — | 0550-export.js |
| histKindCell | 37540 | 1 | — | 0550-export.js |
| histValueCell | 37548 | 1 | — | 0550-export.js |
| histSolFits | 37551 | 9 | — | 0550-export.js |
| histValueFits | 37563 | 21 | — | 0550-export.js |
| histToolFromFile | 37588 | 15 | — | 0550-export.js |
| exprForm | 37607 | 1 | — | 0550-export.js |
| histKeyExpr | 37608 | 1 | — | 0550-export.js |
| histFromComma | 37610 | 7 | — | 0550-export.js |
| histFromFile | 37621 | 6 | — | 0550-export.js |
| histExprFromFile | 37630 | 4 | — | 0550-export.js |
| histMinute | 37636 | 1 | — | 0550-export.js |
| histFileSame | 37649 | 23 | — | 0550-export.js |
| histAnswerKey | 37675 | 6 | — | 0550-export.js |
| histSameLine | 37684 | 2 | — | 0550-export.js |
| renumberRead | 37690 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 37705 | 6 | — | 0550-export.js |
| parseHistoryFile | 37712 | 94 | — | 0550-export.js |
| histCsvKey | 37831 | 1 | — | 0550-export.js |
| readHistoryFile | 37840 | 85 | histPinned | 0550-export.js |
| historyFileText | 37929 | 1 | — | 0550-export.js |
| exportHistory | 37932 | 18 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 37956 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 37961 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 37969 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 37979 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 37985 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 37994 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 38012 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 38042 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 38065 | 7 | — | 0560-quick-ways-into-the.js |
| saveText | 38077 | 11 | savingWhat | 0560-quick-ways-into-the.js |
| fileSaved | 38088 | 15 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 38126 | 7 | — | 0570-back-pause.js |
| resetKeys | 38137 | 5 | — | 0570-back-pause.js |
| resetSheet | 38142 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 38167 | 12 | — | 0570-back-pause.js |
| undoReady | 38181 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 38185 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 38187 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 38190 | 7 | — | 0570-back-pause.js |
| resetAll | 38197 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 38227 | 5 | — | 0570-back-pause.js |
| putBackDefs | 38236 | 23 | — | 0570-back-pause.js |
| defsOf | 38259 | 1 | — | 0570-back-pause.js |
| namesGone | 38261 | 10 | — | 0570-back-pause.js |
| putBackLater | 38274 | 7 | — | 0570-back-pause.js |
| lostSheet | 38283 | 10 | — | 0570-back-pause.js |
| resetUndo | 38293 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 38354 | 7 | — | 0570-back-pause.js |
| backupPartOf | 38363 | 4 | — | 0570-back-pause.js |
| plainObj | 38367 | 1 | — | 0570-back-pause.js |
| keptInner | 38369 | 1 | — | 0570-back-pause.js |
| nameOk | 38371 | 1 | — | 0570-back-pause.js |
| textOk | 38372 | 1 | — | 0570-back-pause.js |
| defVarOk | 38373 | 1 | — | 0570-back-pause.js |
| defFuncOk | 38374 | 1 | — | 0570-back-pause.js |
| symIdsOk | 38377 | 2 | — | 0570-back-pause.js |
| backupValue | 38380 | 57 | — | 0570-back-pause.js |
| backupCheck | 38440 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 38489 | 4 | — | 0570-back-pause.js |
| utf8Size | 38514 | 10 | — | 0570-back-pause.js |
| megabytes | 38524 | 1 | — | 0570-back-pause.js |
| groupedInt | 38525 | 1 | — | 0570-back-pause.js |
| backupOver | 38527 | 35 | — | 0570-back-pause.js |
| backupData | 38563 | 24 | — | 0570-back-pause.js |
| backupExport | 38587 | 31 | — | 0570-back-pause.js |
| backupSaved | 38619 | 12 | — | 0570-back-pause.js |
| backupImportPick | 38633 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 38651 | 13 | — | 0570-back-pause.js |
| backupArrived | 38665 | 7 | — | 0570-back-pause.js |
| backupSheet | 38673 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 38703 | 1 | — | 0570-back-pause.js |
| defineEach | 38705 | 13 | — | 0570-back-pause.js |
| backupApply | 38718 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 38769 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 38770 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 38803 | 3 | — | 0580-boot.js |
| activeSkin | 38806 | 1 | — | 0580-boot.js |
| skinFace | 38808 | 6 | — | 0580-boot.js |
| openSettingAt | 38815 | 8 | — | 0580-boot.js |
| openThemes | 38824 | 5 | — | 0580-boot.js |
| closeSkinTip | 38834 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 38835 | 21 | skinTip | 0580-boot.js |
| tellBars | 38859 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 38869 | 7 | — | 0580-boot.js |
| addKeyHint | 38877 | 4 | — | 0580-boot.js |
| syncKeyHints | 38881 | 6 | — | 0580-boot.js |
| fitKeyHints | 38889 | 13 | — | 0580-boot.js |
| applyTheme | 38903 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 38934 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 38959 | 19 | — | 0580-boot.js |
| chooseLanguage | 38981 | 5 | — | 0580-boot.js |
| langAutoLabel | 38987 | 5 | — | 0580-boot.js |
| langAutoNote | 38992 | 1 | — | 0580-boot.js |
| setLanguage | 38993 | 25 | — | 0580-boot.js |
| boot | 39042 | 29 | — | 0580-boot.js |
| startupMark | 39076 | 8 | — | 0580-boot.js |
| startEngine | 39084 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
