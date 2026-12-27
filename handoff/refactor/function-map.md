# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 39,165、ページの関数の一番上の関数 1,802、共有の変数（let）123。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 24688 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 32828 | 747 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 31865 | 684 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 26108 | 533 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5713 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 33738 | 256 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| modelOverlay | 24432 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 27562 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 29671 | 220 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 14771 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 36593 | 208 | settings | 0520-settings.js |
| curveSolidShape | 18134 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 26777 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23517 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9682 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 20823 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 34885 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22510 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21595 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18357 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 12197 | 161 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| liquidMesh | 23309 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 31461 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 27991 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 18921 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 34581 | 146 | tools | 0480-tools-1.js |
| revShells | 17613 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 17877 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5023 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15475 | 134 | sliders (1.15.0) | 0190-sliders.js |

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
| ratesTime | 28172 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8797 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2826 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 28285 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 31737 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1868 | 57 | 2 | keepLine, releaseKept |
| histSel | 1846 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1873 | 8 | 2 | liveCell, liveCellOff |
| page | 2155 | 8 | 2 | setPage, settingsChanged |
| sugData | 13518 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1848 | 5 | 2 | memAdd, memOp |
| backupTip | 38786 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1846 | 4 | 2 | closeNews, showNews |
| fromBand | 1874 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5642 | 4 | 2 | commit, commitWork |
| ansLater | 569 | 3 | 2 | ansAgain, ansBack |
| committing | 5642 | 3 | 2 | commit, commitWork |
| skinTip | 38851 | 3 | 2 | closeSkinTip, maybeSkinTip |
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
| sugLoading | 13518 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 37484 | 1 | 2 | clearHistImport, importHistory |
| savingWhat | 38094 | 1 | 2 | fileSaved, saveText |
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
| digitsSeen | 29085 | 4 | 1 | digitsMark |
| histReveal | 1877 | 3 | 1 | revealHistLine |
| pinch | 2004 | 3 | 1 | bindPinch |
| engineName | 36998 | 3 | 1 | startEngine |
| ansFromPage | 579 | 2 | 1 | setAnsFromPage |
| liveRes | 1872 | 2 | 1 | showPreview |
| progEl | 2536 | 2 | 1 | progBand |
| rpnEl | 2736 | 2 | 1 | rpnPaint |
| previewTimer | 3579 | 2 | 1 | exprChanged |
| busyTimer | 5642 | 2 | 1 | commitWork |
| flashTimer | 6006 | 2 | 1 | flashRecorded |
| iRad | 15881 | 2 | 1 | computeCurveSolid |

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
| unitTyped | 13084 | 1 | — | 0170-catalogs.js |
| readCatalog | 13085 | 32 | — | 0170-catalogs.js |
| addPrefixed | 13139 | 8 | — | 0170-catalogs.js |
| addCurrencies | 13147 | 7 | — | 0170-catalogs.js |
| catName | 13195 | 1 | — | 0170-catalogs.js |
| openCatalog | 13357 | 68 | — | 0170-catalogs.js |
| localName | 13430 | 8 | — | 0170-catalogs.js |
| catalogRow | 13438 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13478 | 6 | — | 0170-catalogs.js |
| argSep | 13486 | 1 | — | 0170-catalogs.js |
| syntaxText | 13487 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13498 | 4 | — | 0170-catalogs.js |
| useItem | 13502 | 5 | — | 0170-catalogs.js |
| unitText | 13545 | 5 | — | 0170-catalogs.js |
| loadSugData | 13550 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13557 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13585 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13601 | 15 | — | 0170-catalogs.js |
| unitsIn | 13618 | 14 | — | 0170-catalogs.js |
| unitNote | 13632 | 1 | — | 0170-catalogs.js |
| conversionChips | 13665 | 13 | — | 0170-catalogs.js |
| nameChips | 13680 | 40 | — | 0170-catalogs.js |
| unitCategory | 13721 | 4 | — | 0170-catalogs.js |
| showSuggest | 13725 | 11 | — | 0170-catalogs.js |
| applySuggest | 13737 | 22 | — | 0170-catalogs.js |
| ARG_WORDS | 13764 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 13806 | 62 | — | 0170-catalogs.js |
| argContext | 13874 | 18 | — | 0170-catalogs.js |
| updateArgHint | 13892 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 13929 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 13961 | 1 | — | 0180-plot.js |
| topParts | 13963 | 12 | — | 0180-plot.js |
| topEquals | 13976 | 9 | — | 0180-plot.js |
| polarText | 13986 | 1 | — | 0180-plot.js |
| lineItems | 13988 | 28 | — | 0180-plot.js |
| equal2dKey | 14020 | 1 | — | 0180-plot.js |
| equal2dFor | 14021 | 9 | — | 0180-plot.js |
| plotItems | 14030 | 7 | — | 0180-plot.js |
| itemDefines | 14040 | 1 | — | 0180-plot.js |
| boxKind | 14055 | 1 | — | 0180-plot.js |
| tRange | 14057 | 1 | — | 0180-plot.js |
| sampleCurve | 14059 | 28 | — | 0180-plot.js |
| marchCells | 14089 | 48 | — | 0180-plot.js |
| gridAxis | 14137 | 1 | — | 0180-plot.js |
| computeImplicit | 14139 | 50 | — | 0180-plot.js |
| implicitWindow | 14190 | 8 | — | 0180-plot.js |
| shownExpr | 14201 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14213 | 1 | — | 0190-sliders.js |
| fkLetters | 14216 | 4 | — | 0190-sliders.js |
| sliderLetters | 14220 | 10 | — | 0190-sliders.js |
| withSliders | 14231 | 4 | — | 0190-sliders.js |
| sliderOf | 14238 | 9 | — | 0190-sliders.js |
| sliderSet | 14247 | 5 | — | 0190-sliders.js |
| sliderValues | 14252 | 5 | — | 0190-sliders.js |
| sliderShown | 14257 | 1 | — | 0190-sliders.js |
| sliderBox | 14260 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14388 | 22 | — | 0190-sliders.js |
| sliderGif | 14412 | 39 | — | 0190-sliders.js |
| frameWithBand | 14452 | 12 | — | 0190-sliders.js |
| closedCurve | 14466 | 6 | — | 0190-sliders.js |
| selfCrossings | 14478 | 35 | — | 0190-sliders.js |
| crossesItself | 14513 | 40 | — | 0190-sliders.js |
| polarCover | 14562 | 42 | — | 0190-sliders.js |
| overlapShare | 14604 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14644 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14675 | 1 | — | 0190-sliders.js |
| curveValue | 14676 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 14697 | 23 | — | 0190-sliders.js |
| computeCurves | 14720 | 12 | — | 0190-sliders.js |
| curvesBox | 14733 | 8 | — | 0190-sliders.js |
| drawCurves | 14741 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 14761 | 10 | — | 0190-sliders.js |
| openPlot | 14771 | 213 | — | 0190-sliders.js |
| openPlotWith | 14992 | 30 | — | 0190-sliders.js |
| askEngine | 15027 | 4 | — | 0190-sliders.js |
| askNumber | 15036 | 4 | — | 0190-sliders.js |
| askText | 15042 | 1 | — | 0190-sliders.js |
| withoutC | 15046 | 8 | — | 0190-sliders.js |
| applyPending | 15055 | 45 | — | 0190-sliders.js |
| compute | 15100 | 98 | — | 0190-sliders.js |
| autoView | 15198 | 50 | — | 0190-sliders.js |
| ctlRoom | 15249 | 4 | — | 0190-sliders.js |
| withoutRoom | 15254 | 5 | — | 0190-sliders.js |
| gifRoom | 15260 | 5 | — | 0190-sliders.js |
| niceStep | 15265 | 6 | — | 0190-sliders.js |
| fmt | 15272 | 7 | — | 0190-sliders.js |
| gridValues | 15281 | 8 | — | 0190-sliders.js |
| viewOk | 15290 | 4 | — | 0190-sliders.js |
| draw | 15294 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15405 | 27 | — | 0190-sliders.js |
| shortValue | 15434 | 10 | — | 0190-sliders.js |
| zoom | 15444 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15475 | 134 | — | 0190-sliders.js |
| showPoint | 15609 | 22 | — | 0190-sliders.js |
| setItems | 15632 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15664 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 15712 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 15713 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 15718 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 15734 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 15738 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 15739 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 15754 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 15783 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 15793 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 15818 | 51 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 15879 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 15884 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 15885 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 15887 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 15891 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 15902 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 15913 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 15923 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 15949 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 15967 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 15991 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 16003 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 16012 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 16015 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 16017 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 16025 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 16045 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 16068 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 16076 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 16078 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 16092 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 16118 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 16120 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 16126 | 15 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 16141 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16149 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16151 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16171 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16194 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16200 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16207 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16229 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16260 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16266 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16276 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16308 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16328 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16330 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16340 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16358 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16366 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16373 | 14 | — | 0220-only-where-the-functions.js |
| intersectParts | 16390 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16402 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16415 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16417 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16422 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16428 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16429 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16431 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16432 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16439 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16449 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16457 | 50 | — | 0220-only-where-the-functions.js |
| arcByValues | 16509 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16514 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16522 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16537 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16569 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 16638 | 65 | — | 0230-area.js |
| syncAreaBox | 16704 | 8 | — | 0230-area.js |
| setAreaOpen | 16714 | 11 | — | 0230-area.js |
| revToggled | 16727 | 11 | — | 0230-area.js |
| revFailed | 16746 | 6 | — | 0230-area.js |
| revLit | 16752 | 1 | — | 0230-area.js |
| revTo3d | 16753 | 25 | — | 0230-area.js |
| revHint | 16780 | 13 | — | 0230-area.js |
| revReady | 16795 | 7 | — | 0230-area.js |
| buildShapes | 16806 | 27 | — | 0230-area.js |
| buildShapes2d | 16833 | 1 | — | 0230-area.js |
| drawShape2d | 16836 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 16848 | 23 | — | 0230-area.js |
| areaG | 16871 | 1 | — | 0230-area.js |
| areaTyped | 16875 | 1 | — | 0230-area.js |
| areaPairChanged | 16876 | 69 | — | 0230-area.js |
| areaEdgeMoved | 16948 | 16 | — | 0230-area.js |
| findCrossings | 16968 | 44 | — | 0230-area.js |
| crossingsOver | 17015 | 12 | — | 0230-area.js |
| niceNumber | 17029 | 14 | — | 0230-area.js |
| short | 17043 | 1 | — | 0230-area.js |
| splitRoots | 17045 | 8 | — | 0230-area.js |
| computeArea | 17056 | 12 | — | 0230-area.js |
| areaNotDrawn | 17069 | 10 | — | 0230-area.js |
| areaKey | 17080 | 4 | — | 0230-area.js |
| showAreaMode | 17084 | 7 | — | 0230-area.js |
| setAreaMode | 17091 | 11 | — | 0230-area.js |
| revealArea | 17103 | 9 | — | 0230-area.js |
| computeAreaOnly | 17113 | 95 | — | 0230-area.js |
| seriesY | 17210 | 11 | — | 0230-area.js |
| drawArea | 17221 | 88 | — | 0230-area.js |
| fmtK | 17310 | 5 | — | 0230-area.js |
| revState | 17316 | 4 | — | 0230-area.js |
| revUndoable | 17320 | 12 | — | 0230-area.js |
| revRestore | 17332 | 7 | — | 0230-area.js |
| revOpen | 17340 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17359 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17360 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17362 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17367 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17379 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17382 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17395 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17410 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17459 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17466 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17473 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17484 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17507 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17528 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17542 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17552 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17556 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 17611 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 17613 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 17759 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 17786 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 17877 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 18023 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 18055 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 18068 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 18084 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 18085 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 18087 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 18099 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 18112 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 18119 | 4 | — | 0240-solids-of-revolution.js |
| radText | 18123 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18134 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18340 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18357 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18523 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18541 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18544 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18568 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18588 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18595 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 18620 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 18633 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 18699 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 18812 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 18847 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 18860 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 18890 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 18912 | 1 | — | 0260-volume.js |
| shapeTo3d | 18914 | 7 | — | 0260-volume.js |
| buildVolume3d | 18921 | 146 | — | 0260-volume.js |
| volumeAuto | 19069 | 10 | — | 0260-volume.js |
| volumeAndSurface | 19081 | 7 | — | 0260-volume.js |
| drawSphere | 19090 | 26 | — | 0260-volume.js |
| clearVolume | 19117 | 8 | — | 0260-volume.js |
| setVolumeShade | 19127 | 15 | — | 0260-volume.js |
| solidNow | 19150 | 7 | — | 0260-volume.js |
| showSolidValues | 19157 | 17 | — | 0260-volume.js |
| solidRefresh | 19175 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19180 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19187 | 30 | — | 0260-volume.js |
| volumeSetup | 19218 | 10 | — | 0260-volume.js |
| realRegion | 19238 | 10 | — | 0260-volume.js |
| findRealRegion | 19248 | 58 | — | 0260-volume.js |
| signChanges | 19307 | 9 | — | 0260-volume.js |
| polar | 19316 | 1 | — | 0260-volume.js |
| regionExpr | 19319 | 6 | — | 0260-volume.js |
| regionNumeric | 19327 | 10 | — | 0260-volume.js |
| regionDigits | 19338 | 1 | — | 0260-volume.js |
| regionExact | 19344 | 1 | — | 0260-volume.js |
| regionIntegral | 19347 | 8 | — | 0260-volume.js |
| aboutValue | 19356 | 1 | — | 0260-volume.js |
| computeVolume | 19359 | 32 | — | 0260-volume.js |
| encOffer | 19394 | 9 | — | 0260-volume.js |
| computeSurface | 19405 | 71 | — | 0260-volume.js |
| encD | 19499 | 1 | — | 0260-volume.js |
| encGrid | 19501 | 5 | — | 0260-volume.js |
| encParts | 19507 | 22 | — | 0260-volume.js |
| encEdge | 19531 | 14 | — | 0260-volume.js |
| nearSimples | 19546 | 12 | — | 0260-volume.js |
| nearSimple | 19558 | 1 | — | 0260-volume.js |
| shiftSq | 19560 | 1 | — | 0260-volume.js |
| encValues | 19562 | 1 | — | 0260-volume.js |
| encRound | 19564 | 39 | — | 0260-volume.js |
| encRect | 19605 | 33 | — | 0260-volume.js |
| encSum | 19640 | 28 | — | 0260-volume.js |
| encNumeric | 19670 | 6 | — | 0260-volume.js |
| encText | 19677 | 12 | — | 0260-volume.js |
| encExpr | 19691 | 13 | — | 0260-volume.js |
| encIntegral | 19706 | 20 | — | 0260-volume.js |
| encRegion | 19729 | 34 | — | 0260-volume.js |
| computeEnclosed | 19764 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 19854 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 19855 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 19868 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 19880 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 19901 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 19903 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 20003 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 20076 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 20093 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 20093 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 20095 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 20103 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 20118 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 20126 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20132 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20167 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20177 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20189 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20273 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20279 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20288 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20367 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20369 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20378 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20403 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20434 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20500 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20520 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20533 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20544 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20545 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20551 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20609 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 20610 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 20610 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 20611 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 20612 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 20613 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 20614 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 20651 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 20665 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 20666 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 20672 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 20696 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 20705 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 20740 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 20747 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 20750 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 20757 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 20775 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 20782 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 20810 | 6 | — | 0290-3d-plot-1.js |
| viridis | 20817 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 20822 | 1 | — | 0290-3d-plot-1.js |
| build3d | 20823 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 21013 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 21026 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 21076 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 21084 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 21100 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21134 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21152 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21153 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21160 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21166 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21178 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21183 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21198 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21217 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21238 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21288 | 10 | — | 0290-3d-plot-1.js |
| labText | 21299 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21302 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21303 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21314 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21329 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21334 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21353 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21368 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21397 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21399 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21401 | 1 | — | 0290-3d-plot-1.js |
| digits | 21403 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21413 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21417 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21424 | 29 | — | 0290-3d-plot-1.js |
| digText | 21454 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21463 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21465 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21467 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21471 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21483 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21563 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21572 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21588 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21595 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 21768 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 21795 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 21824 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 21845 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 21857 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 21870 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 21883 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 21941 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 21944 | 12 | — | 0290-3d-plot-1.js |
| specRims | 21973 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 22051 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 22082 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 22123 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22168 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22175 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22181 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22190 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22195 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22201 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22202 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22203 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22207 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22208 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22209 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22217 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22269 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22293 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22350 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22380 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22413 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22437 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22444 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22503 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22510 | 177 | — | 0300-3d-plot-2.js |
| matLook | 22721 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 22740 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 22783 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 22786 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 22787 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 22789 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 22793 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 22799 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 22914 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 22963 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 22983 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 23118 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23131 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23188 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23309 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23474 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23517 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 23718 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 23739 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 23741 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 23752 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 23771 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 23802 | 1 | — | 0310-3d-plot-3.js |
| pp | 23804 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 23807 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 23814 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 23824 | 5 | — | 0310-3d-plot-3.js |
| earClip | 23831 | 32 | — | 0310-3d-plot-3.js |
| revolve | 23869 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 23909 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 23917 | 5 | — | 0310-3d-plot-3.js |
| extrude | 23924 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 23954 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 23956 | 5 | — | 0310-3d-plot-3.js |
| headPts | 23963 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 23980 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 23994 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 24069 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24184 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24254 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24283 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24336 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24361 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24420 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24432 | 251 | — | 0310-3d-plot-3.js |
| modelData | 24684 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 24688 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25475 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25488 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25509 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25540 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 25760 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 25761 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 25763 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 25772 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 25773 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 25775 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 25778 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 25779 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 25785 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 25796 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 25797 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 25810 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 25843 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 25857 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 25877 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 25900 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 25924 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 25944 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 25961 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 25966 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 25972 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 25986 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 25987 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 26004 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 26030 | 11 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 26044 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 26068 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 26081 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 26108 | 533 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 26651 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 26657 | 1 | — | 0340-solid-from-a-profile.js |
| pfRises | 26661 | 1 | — | 0340-solid-from-a-profile.js |
| pfDec | 26662 | 1 | — | 0340-solid-from-a-profile.js |
| pfFrom | 26663 | 5 | — | 0340-solid-from-a-profile.js |
| pfPoints | 26669 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 26688 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 26746 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 26750 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 26756 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 26764 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 26777 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 26982 | 50 | sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 27039 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 27042 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 27045 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 27046 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 27047 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 27073 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 27080 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 27092 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 27101 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 27121 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27144 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27150 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27154 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27173 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27211 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27255 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27289 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27291 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27292 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27298 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27300 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27312 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27325 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27337 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27348 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27367 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27380 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27402 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27409 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27421 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27426 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27471 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27499 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27514 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27562 | 247 | — | 0370-volume-from-measured-values.js |
| showSphere | 27810 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 27835 | 14 | — | 0380-user-definitions.js |
| noteNames | 27850 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 27869 | 8 | — | 0380-user-definitions.js |
| noArgument | 27878 | 1 | — | 0380-user-definitions.js |
| savedForm | 27880 | 5 | — | 0380-user-definitions.js |
| defineAgain | 27885 | 30 | — | 0380-user-definitions.js |
| renameDef | 27919 | 9 | — | 0380-user-definitions.js |
| keepSaved | 27930 | 5 | — | 0380-user-definitions.js |
| defsNow | 27968 | 4 | — | 0380-user-definitions.js |
| definitionBack | 27974 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 27990 | 1 | — | 0380-user-definitions.js |
| openDefs | 27991 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 28146 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 28154 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 28173 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28201 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28211 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28212 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 28221 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 28232 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 28242 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 28286 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28307 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28319 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28332 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28345 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28346 | 28 | — | 0400-history-search-selection.js |
| selKey | 28379 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28380 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28404 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28429 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28437 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28466 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 28474 | 12 | — | 0400-history-search-selection.js |
| selMore | 28486 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 28559 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28564 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 28576 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 28577 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 28593 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 28602 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 28632 | 12 | — | 0410-memory-keys.js |
| memDecimal | 28646 | 7 | — | 0410-memory-keys.js |
| showMemory | 28653 | 10 | — | 0410-memory-keys.js |
| memOp | 28669 | 18 | memory | 0410-memory-keys.js |
| unitNow | 28688 | 1 | — | 0410-memory-keys.js |
| memRecall | 28697 | 3 | — | 0410-memory-keys.js |
| memAdd | 28702 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_231 | 28772 | 14 | — | 0420-what-is-new.js |
| NEWS_23 | 28786 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 28803 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 28808 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 28825 | 9 | — | 0420-what-is-new.js |
| newsOlder | 28835 | 5 | — | 0420-what-is-new.js |
| CARDS | 28842 | 7 | — | 0420-what-is-new.js |
| tryTextbook | 28850 | 5 | — | 0420-what-is-new.js |
| closeNews | 28857 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 28858 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 28902 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 28925 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 28926 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 28929 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 28940 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 28942 | 4 | — | 0430-display-digits-per-screen.js |
| deviceRegion | 28970 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 28976 | 7 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 28984 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 28989 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 28998 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 29048 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 29050 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 29066 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 29076 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 29086 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 29094 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 29096 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 29117 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 29139 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 29157 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 29166 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 29183 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 29186 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 29192 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 29201 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 29211 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 29222 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29247 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29251 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29258 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29279 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29280 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29294 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29300 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29306 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29321 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29425 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29432 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 29460 | 4 | — | 0440-everyday-calculations.js |
| readBox | 29466 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 29475 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 29482 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 29489 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 29491 | 1 | — | 0440-everyday-calculations.js |
| decOf | 29497 | 3 | — | 0440-everyday-calculations.js |
| decShown | 29502 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 29507 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 29508 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 29509 | 7 | — | 0440-everyday-calculations.js |
| numBox | 29518 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 29523 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 29534 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 29541 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 29565 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 29568 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 29585 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 29616 | 1 | — | 0440-everyday-calculations.js |
| taxRates | 29626 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 29631 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 29634 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 29637 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 29641 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 29652 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 29671 | 220 | — | 0440-everyday-calculations.js |
| showTable | 29893 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 29910 | 1 | — | 0440-everyday-calculations.js |
| csvText | 29912 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 29920 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 29924 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 29931 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 29940 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 29947 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 29954 | 14 | — | 0440-everyday-calculations.js |
| ROUNDING | 29977 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 29978 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 29982 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 29994 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 30008 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 30070 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 30103 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 30190 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 30203 | 32 | — | 0440-everyday-calculations.js |
| fxOf | 30240 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 30242 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30244 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30247 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30254 | 1 | — | 0440-everyday-calculations.js |
| grown | 30257 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30259 | 76 | — | 0440-everyday-calculations.js |
| yearLabel | 30338 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30340 | 33 | — | 0440-everyday-calculations.js |
| investLine | 30379 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 30386 | 1 | — | 0445-everyday-calculations-2.js |
| money | 30388 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 30389 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 30391 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 30391 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 30393 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 30395 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 30398 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 30402 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 30402 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 30404 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 30405 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 30406 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 30408 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 30410 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 30423 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 30427 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 30428 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 30432 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 30491 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 30501 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 30511 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 30609 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 30683 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 30732 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 30809 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 30853 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 30863 | 56 | — | 0445-everyday-calculations-2.js |
| eraOf | 30923 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 30930 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 30932 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 30952 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 30953 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 30954 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 30956 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 30959 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 30960 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 31006 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 31021 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 31025 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 31031 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 31037 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 31084 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 31100 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 31102 | 5 | — | 0460-statistics-1.js |
| statNum | 31108 | 12 | — | 0460-statistics-1.js |
| statNumAll | 31123 | 5 | — | 0460-statistics-1.js |
| statVal | 31132 | 4 | — | 0460-statistics-1.js |
| statPlain | 31144 | 3 | — | 0460-statistics-1.js |
| statTextTo | 31155 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 31167 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 31179 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 31192 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 31199 | 4 | — | 0460-statistics-1.js |
| statMedian | 31209 | 1 | — | 0460-statistics-1.js |
| statSum | 31213 | 5 | — | 0460-statistics-1.js |
| statOne | 31219 | 17 | — | 0460-statistics-1.js |
| allSame | 31239 | 1 | — | 0460-statistics-1.js |
| statLine | 31242 | 17 | — | 0460-statistics-1.js |
| statR2 | 31261 | 10 | — | 0460-statistics-1.js |
| statModels | 31272 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 31389 | 5 | — | 0460-statistics-1.js |
| noteAmount | 31403 | 1 | — | 0460-statistics-1.js |
| notePut | 31404 | 1 | — | 0460-statistics-1.js |
| noteSum | 31405 | 1 | — | 0460-statistics-1.js |
| cellPut | 31408 | 1 | — | 0460-statistics-1.js |
| cellSum | 31409 | 1 | — | 0460-statistics-1.js |
| noteExpand | 31410 | 21 | — | 0460-statistics-1.js |
| slipKey | 31459 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 31461 | 155 | — | 0460-statistics-1.js |
| importDecode | 31631 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 31649 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 31670 | 7 | — | 0460-statistics-1.js |
| importParse | 31678 | 33 | — | 0460-statistics-1.js |
| importFailText | 31711 | 11 | — | 0460-statistics-1.js |
| messageSheet | 31724 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 31739 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 31815 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 31839 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 31845 | 2 | — | 0460-statistics-1.js |
| noteWord | 31849 | 1 | — | 0460-statistics-1.js |
| noteUses | 31851 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 31865 | 684 | statImport | 0460-statistics-1.js |
| statLgamma | 32554 | 9 | — | 0470-statistics-2.js |
| DISTS | 32564 | 7 | — | 0470-statistics-2.js |
| distCheck | 32573 | 7 | — | 0470-statistics-2.js |
| distPdf | 32581 | 14 | — | 0470-statistics-2.js |
| distMoments | 32616 | 7 | — | 0470-statistics-2.js |
| distRange | 32623 | 8 | — | 0470-statistics-2.js |
| distExpr | 32637 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 32654 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 32697 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 32725 | 15 | — | 0470-statistics-2.js |
| niceTicks | 32741 | 8 | — | 0470-statistics-2.js |
| tickNum | 32749 | 1 | — | 0470-statistics-2.js |
| binStep | 32753 | 10 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 32764 | 1 | — | 0470-statistics-2.js |
| fitLocked | 32766 | 1 | — | 0470-statistics-2.js |
| statsNow | 32772 | 1 | — | 0470-statistics-2.js |
| statsWith | 32779 | 7 | — | 0470-statistics-2.js |
| statOneDec | 32791 | 20 | — | 0470-statistics-2.js |
| statSqrt | 32814 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 32828 | 747 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 33579 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 33585 | 5 | — | 0470-statistics-2.js |
| unitKind | 33600 | 1 | — | 0470-statistics-2.js |
| convUnits | 33603 | 1 | — | 0470-statistics-2.js |
| unitShort | 33605 | 1 | — | 0470-statistics-2.js |
| unitName | 33607 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 33609 | 1 | — | 0470-statistics-2.js |
| unitKindName | 33610 | 1 | — | 0470-statistics-2.js |
| unitGroup | 33612 | 1 | — | 0470-statistics-2.js |
| unitBeside | 33614 | 4 | — | 0470-statistics-2.js |
| plainText | 33624 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 33626 | 6 | — | 0470-statistics-2.js |
| currencySign | 33633 | 6 | — | 0470-statistics-2.js |
| unitFlag | 33640 | 1 | — | 0470-statistics-2.js |
| usualUnits | 33642 | 2 | — | 0470-statistics-2.js |
| lastUnits | 33645 | 1 | — | 0470-statistics-2.js |
| unitParts | 33647 | 12 | — | 0470-statistics-2.js |
| unitWords | 33660 | 1 | — | 0470-statistics-2.js |
| unitFind | 33662 | 21 | — | 0470-statistics-2.js |
| pickUnit | 33684 | 33 | — | 0470-statistics-2.js |
| openConverter | 33719 | 5 | — | 0470-statistics-2.js |
| convertPane | 33731 | 6 | — | 0470-statistics-2.js |
| buildConverter | 33738 | 256 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 34200 | 1 | — | 0480-tools-1.js |
| toolMatches | 34201 | 6 | — | 0480-tools-1.js |
| toolTexts | 34212 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 34225 | 1 | — | 0480-tools-1.js |
| loadIT0 | 34234 | 4 | — | 0480-tools-1.js |
| toolMoment | 34243 | 1 | — | 0480-tools-1.js |
| toolCopy | 34244 | 1 | — | 0480-tools-1.js |
| toolKeep | 34245 | 1 | — | 0480-tools-1.js |
| toolMemo | 34247 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 34248 | 1 | — | 0480-tools-1.js |
| itApi | 34249 | 8 | — | 0480-tools-1.js |
| loadCAD | 34258 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 34264 | 4 | — | 0480-tools-1.js |
| cadApi | 34268 | 12 | — | 0480-tools-1.js |
| openCAD | 34280 | 4 | — | 0480-tools-1.js |
| pickCad | 34286 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 34311 | 8 | — | 0480-tools-1.js |
| cadArrived | 34319 | 26 | — | 0480-tools-1.js |
| loadAR | 34346 | 1 | — | 0480-tools-1.js |
| loadAR0 | 34349 | 4 | — | 0480-tools-1.js |
| arApi | 34355 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 34362 | 3 | — | 0480-tools-1.js |
| loadTech | 34368 | 4 | — | 0480-tools-1.js |
| jsonOf | 34372 | 1 | — | 0480-tools-1.js |
| techApi | 34373 | 23 | — | 0480-tools-1.js |
| openTech | 34396 | 3 | — | 0480-tools-1.js |
| openToolLine | 34400 | 1 | — | 0480-tools-1.js |
| itKindOf | 34405 | 17 | — | 0480-tools-1.js |
| itWork | 34422 | 4 | — | 0480-tools-1.js |
| itPreview | 34427 | 8 | — | 0480-tools-1.js |
| itCommit | 34436 | 13 | — | 0480-tools-1.js |
| updateItBand | 34452 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 34468 | 3 | — | 0480-tools-1.js |
| useTool | 34471 | 11 | — | 0480-tools-1.js |
| toolRow | 34482 | 5 | — | 0480-tools-1.js |
| openTools | 34487 | 57 | — | 0480-tools-1.js |
| PH_CATS | 34553 | 2 | — | 0480-tools-1.js |
| PV | 34556 | 23 | — | 0480-tools-1.js |
| PHYS | 34581 | 146 | — | 0480-tools-1.js |
| sigDigits | 34728 | 8 | — | 0480-tools-1.js |
| sigRound | 34740 | 17 | — | 0480-tools-1.js |
| unitShow | 34758 | 1 | — | 0480-tools-1.js |
| supNum | 34759 | 1 | — | 0480-tools-1.js |
| unitDim | 34762 | 8 | — | 0480-tools-1.js |
| closedExpr | 34773 | 1 | — | 0480-tools-1.js |
| physValue | 34774 | 16 | — | 0480-tools-1.js |
| physParse | 34791 | 6 | — | 0480-tools-1.js |
| physAsk | 34810 | 1 | — | 0480-tools-1.js |
| physGate | 34812 | 21 | — | 0480-tools-1.js |
| physSolve | 34833 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 34885 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 35082 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 35083 | 1 | — | 0480-tools-1.js |
| prRng | 35086 | 5 | — | 0480-tools-1.js |
| prGcd | 35091 | 1 | — | 0480-tools-1.js |
| prQ | 35092 | 1 | — | 0480-tools-1.js |
| prQtext | 35093 | 1 | — | 0480-tools-1.js |
| prPoly | 35096 | 9 | — | 0480-tools-1.js |
| prMake | 35106 | 75 | — | 0480-tools-1.js |
| prSteps | 35182 | 1 | — | 0480-tools-1.js |
| prAsk | 35183 | 6 | — | 0480-tools-1.js |
| prAnswer | 35190 | 8 | — | 0480-tools-1.js |
| prParts | 35199 | 7 | — | 0480-tools-1.js |
| prJudge | 35207 | 23 | — | 0480-tools-1.js |
| prHint | 35231 | 11 | — | 0480-tools-1.js |
| prRedo | 35242 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 35243 | 1 | — | 0480-tools-1.js |
| prRedoDel | 35244 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 35248 | 2 | — | 0480-tools-1.js |
| prIsIT | 35250 | 1 | — | 0480-tools-1.js |
| prSub | 35251 | 1 | — | 0480-tools-1.js |
| prGroup4 | 35252 | 1 | — | 0480-tools-1.js |
| prMakeIT | 35253 | 76 | — | 0480-tools-1.js |
| prAskIT | 35329 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 35355 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 35367 | 18 | — | 0480-tools-1.js |
| prHintIT | 35386 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 35414 | 32 | — | 0480-tools-1.js |
| itGoName | 35562 | 6 | — | 0490-tools-2.js |
| itGo | 35568 | 4 | — | 0490-tools-2.js |
| itIndexInto | 35573 | 23 | — | 0490-tools-2.js |
| openITIndex | 35596 | 12 | — | 0490-tools-2.js |
| prPrintPage | 35610 | 13 | — | 0490-tools-2.js |
| prPrint | 35623 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 35633 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 35743 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 35827 | 1 | — | 0490-tools-2.js |
| cardOf | 35836 | 1 | — | 0490-tools-2.js |
| levelName | 35837 | 1 | — | 0490-tools-2.js |
| openLearn | 35838 | 30 | — | 0490-tools-2.js |
| cardGraph | 35869 | 37 | — | 0490-tools-2.js |
| cardExample | 35910 | 18 | — | 0490-tools-2.js |
| cardSection | 35928 | 1 | — | 0490-tools-2.js |
| symLearned | 35945 | 1 | — | 0490-tools-2.js |
| symDictInto | 35946 | 25 | — | 0490-tools-2.js |
| symExample | 35975 | 7 | — | 0490-tools-2.js |
| symSlider | 35983 | 28 | — | 0490-tools-2.js |
| openSymCard | 36012 | 25 | — | 0490-tools-2.js |
| openSymPractice | 36039 | 33 | — | 0490-tools-2.js |
| openCard | 36073 | 34 | — | 0490-tools-2.js |
| autoArgs | 36108 | 1 | — | 0490-tools-2.js |
| openAutoCard | 36109 | 27 | — | 0490-tools-2.js |
| keyWhere | 36140 | 8 | — | 0490-tools-2.js |
| howShown | 36148 | 1 | — | 0490-tools-2.js |
| howGo | 36149 | 1 | — | 0490-tools-2.js |
| howRow | 36150 | 9 | — | 0490-tools-2.js |
| cardForLine | 36160 | 24 | — | 0490-tools-2.js |
| cardKeys | 36185 | 1 | — | 0490-tools-2.js |
| cardHow | 36190 | 7 | — | 0490-tools-2.js |
| lsE | 36198 | 1 | — | 0490-tools-2.js |
| lsS | 36199 | 1 | — | 0490-tools-2.js |
| ownText | 36201 | 1 | — | 0490-tools-2.js |
| lessonFill | 36212 | 10 | — | 0490-tools-2.js |
| prHow | 36224 | 1 | — | 0490-tools-2.js |
| unitSheet | 36227 | 10 | — | 0490-tools-2.js |
| newestLine | 36240 | 1 | — | 0490-tools-2.js |
| openToolId | 36241 | 1 | — | 0490-tools-2.js |
| open3dTry | 36242 | 7 | — | 0490-tools-2.js |
| needLine | 36249 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 36250 | 36 | — | 0490-tools-2.js |
| openAppCard | 36286 | 9 | — | 0490-tools-2.js |
| ownFormulas | 36305 | 4 | — | 0490-tools-2.js |
| openAreaTool | 36310 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 36318 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 36330 | 8 | — | 0500-lists.js |
| openLists | 36338 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 36362 | 2 | — | 0510-result-actions.js |
| copyActs | 36364 | 1 | — | 0510-result-actions.js |
| valueSheet | 36365 | 6 | — | 0510-result-actions.js |
| resultSheet | 36379 | 11 | — | 0510-result-actions.js |
| shownToEngine | 36392 | 7 | — | 0510-result-actions.js |
| keepResult | 36407 | 8 | — | 0510-result-actions.js |
| keepResultLine | 36417 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 36593 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 36801 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 36843 | 1 | — | 0520-settings.js |
| updateChips | 36844 | 12 | — | 0520-settings.js |
| fitBar | 36864 | 6 | — | 0520-settings.js |
| fitEntry | 36889 | 27 | — | 0520-settings.js |
| fieldInSight | 36918 | 6 | — | 0520-settings.js |
| setPrecisionNow | 36928 | 10 | — | 0520-settings.js |
| precisionOther | 36939 | 6 | — | 0520-settings.js |
| cycle | 36945 | 7 | — | 0520-settings.js |
| quickNow | 36956 | 1 | — | 0520-settings.js |
| quickSheet | 36957 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 36979 | 6 | — | 0520-settings.js |
| saveSettings | 36990 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 37008 | 5 | — | 0530-about.js |
| shareApp | 37014 | 6 | — | 0530-about.js |
| sendFeedback | 37022 | 9 | — | 0530-about.js |
| openAbout | 37031 | 51 | — | 0530-about.js |
| loadLicenses | 37083 | 10 | — | 0530-about.js |
| openLicenses | 37093 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 37122 | 1 | — | 0540-pro.js |
| proPrompt | 37128 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 37165 | 5 | — | 0540-pro.js |
| openTerms | 37173 | 1 | — | 0540-pro.js |
| cautionLine | 37179 | 4 | — | 0540-pro.js |
| joinSentences | 37184 | 4 | — | 0540-pro.js |
| PRO_FIXED | 37189 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 37201 | 1 | — | 0540-pro.js |
| PRO_LINE | 37203 | 24 | — | 0540-pro.js |
| PRO_INFO | 37228 | 32 | — | 0540-pro.js |
| proFeatures | 37264 | 7 | — | 0540-pro.js |
| proIco | 37294 | 6 | — | 0540-pro.js |
| freeFeatures | 37301 | 6 | — | 0540-pro.js |
| openPro | 37307 | 7 | — | 0540-pro.js |
| proStrip | 37318 | 18 | — | 0540-pro.js |
| fillPro | 37336 | 78 | — | 0540-pro.js |
| buyPro | 37414 | 4 | — | 0540-pro.js |
| restorePro | 37418 | 5 | — | 0540-pro.js |
| proChanged | 37424 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 37440 | 30 | — | 0550-export.js |
| plainNumber | 37475 | 4 | — | 0550-export.js |
| clearHistImport | 37487 | 4 | histImport | 0550-export.js |
| importHistory | 37491 | 6 | histImport | 0550-export.js |
| csvContext | 37512 | 6 | — | 0550-export.js |
| readContext | 37518 | 13 | — | 0550-export.js |
| mapSnapshot | 37531 | 1 | — | 0550-export.js |
| fitFormOk | 37536 | 1 | — | 0550-export.js |
| histArith | 37537 | 1 | — | 0550-export.js |
| histValueOk | 37538 | 1 | — | 0550-export.js |
| saysExact | 37541 | 1 | — | 0550-export.js |
| keptValueOk | 37542 | 1 | — | 0550-export.js |
| histDec | 37550 | 1 | — | 0550-export.js |
| histKindCell | 37558 | 1 | — | 0550-export.js |
| histValueCell | 37566 | 1 | — | 0550-export.js |
| histSolFits | 37569 | 9 | — | 0550-export.js |
| histValueFits | 37581 | 21 | — | 0550-export.js |
| histToolFromFile | 37606 | 15 | — | 0550-export.js |
| exprForm | 37625 | 1 | — | 0550-export.js |
| histKeyExpr | 37626 | 1 | — | 0550-export.js |
| histFromComma | 37628 | 7 | — | 0550-export.js |
| histFromFile | 37639 | 6 | — | 0550-export.js |
| histExprFromFile | 37648 | 4 | — | 0550-export.js |
| histMinute | 37654 | 1 | — | 0550-export.js |
| histFileSame | 37667 | 23 | — | 0550-export.js |
| histAnswerKey | 37693 | 6 | — | 0550-export.js |
| histSameLine | 37702 | 2 | — | 0550-export.js |
| renumberRead | 37708 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 37723 | 6 | — | 0550-export.js |
| parseHistoryFile | 37730 | 94 | — | 0550-export.js |
| histCsvKey | 37849 | 1 | — | 0550-export.js |
| readHistoryFile | 37858 | 85 | histPinned | 0550-export.js |
| historyFileText | 37947 | 1 | — | 0550-export.js |
| exportHistory | 37950 | 18 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 37974 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 37979 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 37987 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 37997 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 38003 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 38012 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 38030 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 38060 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 38083 | 7 | — | 0560-quick-ways-into-the.js |
| saveText | 38095 | 11 | savingWhat | 0560-quick-ways-into-the.js |
| fileSaved | 38106 | 15 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 38144 | 7 | — | 0570-back-pause.js |
| resetKeys | 38155 | 5 | — | 0570-back-pause.js |
| resetSheet | 38160 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 38185 | 12 | — | 0570-back-pause.js |
| undoReady | 38199 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 38203 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 38205 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 38208 | 7 | — | 0570-back-pause.js |
| resetAll | 38215 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 38245 | 5 | — | 0570-back-pause.js |
| putBackDefs | 38254 | 23 | — | 0570-back-pause.js |
| defsOf | 38277 | 1 | — | 0570-back-pause.js |
| namesGone | 38279 | 10 | — | 0570-back-pause.js |
| putBackLater | 38292 | 7 | — | 0570-back-pause.js |
| lostSheet | 38301 | 10 | — | 0570-back-pause.js |
| resetUndo | 38311 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 38372 | 7 | — | 0570-back-pause.js |
| backupPartOf | 38381 | 4 | — | 0570-back-pause.js |
| plainObj | 38385 | 1 | — | 0570-back-pause.js |
| keptInner | 38387 | 1 | — | 0570-back-pause.js |
| nameOk | 38389 | 1 | — | 0570-back-pause.js |
| textOk | 38390 | 1 | — | 0570-back-pause.js |
| defVarOk | 38391 | 1 | — | 0570-back-pause.js |
| defFuncOk | 38392 | 1 | — | 0570-back-pause.js |
| symIdsOk | 38395 | 2 | — | 0570-back-pause.js |
| backupValue | 38398 | 57 | — | 0570-back-pause.js |
| backupCheck | 38458 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 38507 | 4 | — | 0570-back-pause.js |
| utf8Size | 38532 | 10 | — | 0570-back-pause.js |
| megabytes | 38542 | 1 | — | 0570-back-pause.js |
| groupedInt | 38543 | 1 | — | 0570-back-pause.js |
| backupOver | 38545 | 35 | — | 0570-back-pause.js |
| backupData | 38581 | 24 | — | 0570-back-pause.js |
| backupExport | 38605 | 31 | — | 0570-back-pause.js |
| backupSaved | 38637 | 12 | — | 0570-back-pause.js |
| backupImportPick | 38651 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 38669 | 13 | — | 0570-back-pause.js |
| backupArrived | 38683 | 7 | — | 0570-back-pause.js |
| backupSheet | 38691 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 38721 | 1 | — | 0570-back-pause.js |
| defineEach | 38723 | 13 | — | 0570-back-pause.js |
| backupApply | 38736 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 38787 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 38788 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 38821 | 3 | — | 0580-boot.js |
| activeSkin | 38824 | 1 | — | 0580-boot.js |
| skinFace | 38826 | 6 | — | 0580-boot.js |
| openSettingAt | 38833 | 8 | — | 0580-boot.js |
| openThemes | 38842 | 5 | — | 0580-boot.js |
| closeSkinTip | 38852 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 38853 | 21 | skinTip | 0580-boot.js |
| tellBars | 38877 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 38887 | 7 | — | 0580-boot.js |
| addKeyHint | 38895 | 4 | — | 0580-boot.js |
| syncKeyHints | 38899 | 6 | — | 0580-boot.js |
| fitKeyHints | 38907 | 13 | — | 0580-boot.js |
| applyTheme | 38921 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 38952 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 38977 | 19 | — | 0580-boot.js |
| chooseLanguage | 38999 | 5 | — | 0580-boot.js |
| langAutoLabel | 39005 | 5 | — | 0580-boot.js |
| langAutoNote | 39010 | 1 | — | 0580-boot.js |
| setLanguage | 39011 | 25 | — | 0580-boot.js |
| boot | 39060 | 29 | — | 0580-boot.js |
| startupMark | 39094 | 8 | — | 0580-boot.js |
| startEngine | 39102 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
