# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 39,147、ページの関数の一番上の関数 1,798、共有の変数（let）123。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 24685 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 32810 | 747 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 31847 | 684 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 26105 | 533 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5713 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 33720 | 256 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| modelOverlay | 24429 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 27559 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 29657 | 220 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 14768 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 36575 | 208 | settings | 0520-settings.js |
| curveSolidShape | 18131 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 26774 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23514 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9682 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 20820 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 34867 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22507 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21592 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18354 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 12197 | 161 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| liquidMesh | 23306 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 31443 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 27988 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 18918 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 34563 | 146 | tools | 0480-tools-1.js |
| revShells | 17610 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 17874 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5023 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15472 | 134 | sliders (1.15.0) | 0190-sliders.js |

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
| ratesTime | 28169 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8797 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2826 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 28282 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 31719 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1868 | 57 | 2 | keepLine, releaseKept |
| histSel | 1846 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1873 | 8 | 2 | liveCell, liveCellOff |
| page | 2155 | 8 | 2 | setPage, settingsChanged |
| sugData | 13518 | 6 | 2 | buildSugData, invalidateCatalogs |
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
| nextOpts | 12856 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13518 | 1 | 2 | invalidateCatalogs, loadSugData |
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
| digitsSeen | 29079 | 4 | 1 | digitsMark |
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
| iRad | 15878 | 2 | 1 | computeCurveSolid |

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
| conversionChips | 13662 | 13 | — | 0170-catalogs.js |
| nameChips | 13677 | 40 | — | 0170-catalogs.js |
| unitCategory | 13718 | 4 | — | 0170-catalogs.js |
| showSuggest | 13722 | 11 | — | 0170-catalogs.js |
| applySuggest | 13734 | 22 | — | 0170-catalogs.js |
| ARG_WORDS | 13761 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 13803 | 62 | — | 0170-catalogs.js |
| argContext | 13871 | 18 | — | 0170-catalogs.js |
| updateArgHint | 13889 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 13926 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 13958 | 1 | — | 0180-plot.js |
| topParts | 13960 | 12 | — | 0180-plot.js |
| topEquals | 13973 | 9 | — | 0180-plot.js |
| polarText | 13983 | 1 | — | 0180-plot.js |
| lineItems | 13985 | 28 | — | 0180-plot.js |
| equal2dKey | 14017 | 1 | — | 0180-plot.js |
| equal2dFor | 14018 | 9 | — | 0180-plot.js |
| plotItems | 14027 | 7 | — | 0180-plot.js |
| itemDefines | 14037 | 1 | — | 0180-plot.js |
| boxKind | 14052 | 1 | — | 0180-plot.js |
| tRange | 14054 | 1 | — | 0180-plot.js |
| sampleCurve | 14056 | 28 | — | 0180-plot.js |
| marchCells | 14086 | 48 | — | 0180-plot.js |
| gridAxis | 14134 | 1 | — | 0180-plot.js |
| computeImplicit | 14136 | 50 | — | 0180-plot.js |
| implicitWindow | 14187 | 8 | — | 0180-plot.js |
| shownExpr | 14198 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14210 | 1 | — | 0190-sliders.js |
| fkLetters | 14213 | 4 | — | 0190-sliders.js |
| sliderLetters | 14217 | 10 | — | 0190-sliders.js |
| withSliders | 14228 | 4 | — | 0190-sliders.js |
| sliderOf | 14235 | 9 | — | 0190-sliders.js |
| sliderSet | 14244 | 5 | — | 0190-sliders.js |
| sliderValues | 14249 | 5 | — | 0190-sliders.js |
| sliderShown | 14254 | 1 | — | 0190-sliders.js |
| sliderBox | 14257 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14385 | 22 | — | 0190-sliders.js |
| sliderGif | 14409 | 39 | — | 0190-sliders.js |
| frameWithBand | 14449 | 12 | — | 0190-sliders.js |
| closedCurve | 14463 | 6 | — | 0190-sliders.js |
| selfCrossings | 14475 | 35 | — | 0190-sliders.js |
| crossesItself | 14510 | 40 | — | 0190-sliders.js |
| polarCover | 14559 | 42 | — | 0190-sliders.js |
| overlapShare | 14601 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14641 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14672 | 1 | — | 0190-sliders.js |
| curveValue | 14673 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 14694 | 23 | — | 0190-sliders.js |
| computeCurves | 14717 | 12 | — | 0190-sliders.js |
| curvesBox | 14730 | 8 | — | 0190-sliders.js |
| drawCurves | 14738 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 14758 | 10 | — | 0190-sliders.js |
| openPlot | 14768 | 213 | — | 0190-sliders.js |
| openPlotWith | 14989 | 30 | — | 0190-sliders.js |
| askEngine | 15024 | 4 | — | 0190-sliders.js |
| askNumber | 15033 | 4 | — | 0190-sliders.js |
| askText | 15039 | 1 | — | 0190-sliders.js |
| withoutC | 15043 | 8 | — | 0190-sliders.js |
| applyPending | 15052 | 45 | — | 0190-sliders.js |
| compute | 15097 | 98 | — | 0190-sliders.js |
| autoView | 15195 | 50 | — | 0190-sliders.js |
| ctlRoom | 15246 | 4 | — | 0190-sliders.js |
| withoutRoom | 15251 | 5 | — | 0190-sliders.js |
| gifRoom | 15257 | 5 | — | 0190-sliders.js |
| niceStep | 15262 | 6 | — | 0190-sliders.js |
| fmt | 15269 | 7 | — | 0190-sliders.js |
| gridValues | 15278 | 8 | — | 0190-sliders.js |
| viewOk | 15287 | 4 | — | 0190-sliders.js |
| draw | 15291 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15402 | 27 | — | 0190-sliders.js |
| shortValue | 15431 | 10 | — | 0190-sliders.js |
| zoom | 15441 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15472 | 134 | — | 0190-sliders.js |
| showPoint | 15606 | 22 | — | 0190-sliders.js |
| setItems | 15629 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15661 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 15709 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 15710 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 15715 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 15731 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 15735 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 15736 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 15751 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 15780 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 15790 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 15815 | 51 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 15876 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 15881 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 15882 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 15884 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 15888 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 15899 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 15910 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 15920 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 15946 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 15964 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 15988 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 16000 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 16009 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 16012 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 16014 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 16022 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 16042 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 16065 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 16073 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 16075 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 16089 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 16115 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 16117 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 16123 | 15 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 16138 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16146 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16148 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16168 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16191 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16197 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16204 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16226 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16257 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16263 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16273 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16305 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16325 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16327 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16337 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16355 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16363 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16370 | 14 | — | 0220-only-where-the-functions.js |
| intersectParts | 16387 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16399 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16412 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16414 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16419 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16425 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16426 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16428 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16429 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16436 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16446 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16454 | 50 | — | 0220-only-where-the-functions.js |
| arcByValues | 16506 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16511 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16519 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16534 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16566 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 16635 | 65 | — | 0230-area.js |
| syncAreaBox | 16701 | 8 | — | 0230-area.js |
| setAreaOpen | 16711 | 11 | — | 0230-area.js |
| revToggled | 16724 | 11 | — | 0230-area.js |
| revFailed | 16743 | 6 | — | 0230-area.js |
| revLit | 16749 | 1 | — | 0230-area.js |
| revTo3d | 16750 | 25 | — | 0230-area.js |
| revHint | 16777 | 13 | — | 0230-area.js |
| revReady | 16792 | 7 | — | 0230-area.js |
| buildShapes | 16803 | 27 | — | 0230-area.js |
| buildShapes2d | 16830 | 1 | — | 0230-area.js |
| drawShape2d | 16833 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 16845 | 23 | — | 0230-area.js |
| areaG | 16868 | 1 | — | 0230-area.js |
| areaTyped | 16872 | 1 | — | 0230-area.js |
| areaPairChanged | 16873 | 69 | — | 0230-area.js |
| areaEdgeMoved | 16945 | 16 | — | 0230-area.js |
| findCrossings | 16965 | 44 | — | 0230-area.js |
| crossingsOver | 17012 | 12 | — | 0230-area.js |
| niceNumber | 17026 | 14 | — | 0230-area.js |
| short | 17040 | 1 | — | 0230-area.js |
| splitRoots | 17042 | 8 | — | 0230-area.js |
| computeArea | 17053 | 12 | — | 0230-area.js |
| areaNotDrawn | 17066 | 10 | — | 0230-area.js |
| areaKey | 17077 | 4 | — | 0230-area.js |
| showAreaMode | 17081 | 7 | — | 0230-area.js |
| setAreaMode | 17088 | 11 | — | 0230-area.js |
| revealArea | 17100 | 9 | — | 0230-area.js |
| computeAreaOnly | 17110 | 95 | — | 0230-area.js |
| seriesY | 17207 | 11 | — | 0230-area.js |
| drawArea | 17218 | 88 | — | 0230-area.js |
| fmtK | 17307 | 5 | — | 0230-area.js |
| revState | 17313 | 4 | — | 0230-area.js |
| revUndoable | 17317 | 12 | — | 0230-area.js |
| revRestore | 17329 | 7 | — | 0230-area.js |
| revOpen | 17337 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17356 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17357 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17359 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17364 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17376 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17379 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17392 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17407 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17456 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17463 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17470 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17481 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17504 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17525 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17539 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17549 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17553 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 17608 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 17610 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 17756 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 17783 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 17874 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 18020 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 18052 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 18065 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 18081 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 18082 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 18084 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 18096 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 18109 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 18116 | 4 | — | 0240-solids-of-revolution.js |
| radText | 18120 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18131 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18337 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18354 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18520 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18538 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18541 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18565 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18585 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18592 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 18617 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 18630 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 18696 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 18809 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 18844 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 18857 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 18887 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 18909 | 1 | — | 0260-volume.js |
| shapeTo3d | 18911 | 7 | — | 0260-volume.js |
| buildVolume3d | 18918 | 146 | — | 0260-volume.js |
| volumeAuto | 19066 | 10 | — | 0260-volume.js |
| volumeAndSurface | 19078 | 7 | — | 0260-volume.js |
| drawSphere | 19087 | 26 | — | 0260-volume.js |
| clearVolume | 19114 | 8 | — | 0260-volume.js |
| setVolumeShade | 19124 | 15 | — | 0260-volume.js |
| solidNow | 19147 | 7 | — | 0260-volume.js |
| showSolidValues | 19154 | 17 | — | 0260-volume.js |
| solidRefresh | 19172 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19177 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19184 | 30 | — | 0260-volume.js |
| volumeSetup | 19215 | 10 | — | 0260-volume.js |
| realRegion | 19235 | 10 | — | 0260-volume.js |
| findRealRegion | 19245 | 58 | — | 0260-volume.js |
| signChanges | 19304 | 9 | — | 0260-volume.js |
| polar | 19313 | 1 | — | 0260-volume.js |
| regionExpr | 19316 | 6 | — | 0260-volume.js |
| regionNumeric | 19324 | 10 | — | 0260-volume.js |
| regionDigits | 19335 | 1 | — | 0260-volume.js |
| regionExact | 19341 | 1 | — | 0260-volume.js |
| regionIntegral | 19344 | 8 | — | 0260-volume.js |
| aboutValue | 19353 | 1 | — | 0260-volume.js |
| computeVolume | 19356 | 32 | — | 0260-volume.js |
| encOffer | 19391 | 9 | — | 0260-volume.js |
| computeSurface | 19402 | 71 | — | 0260-volume.js |
| encD | 19496 | 1 | — | 0260-volume.js |
| encGrid | 19498 | 5 | — | 0260-volume.js |
| encParts | 19504 | 22 | — | 0260-volume.js |
| encEdge | 19528 | 14 | — | 0260-volume.js |
| nearSimples | 19543 | 12 | — | 0260-volume.js |
| nearSimple | 19555 | 1 | — | 0260-volume.js |
| shiftSq | 19557 | 1 | — | 0260-volume.js |
| encValues | 19559 | 1 | — | 0260-volume.js |
| encRound | 19561 | 39 | — | 0260-volume.js |
| encRect | 19602 | 33 | — | 0260-volume.js |
| encSum | 19637 | 28 | — | 0260-volume.js |
| encNumeric | 19667 | 6 | — | 0260-volume.js |
| encText | 19674 | 12 | — | 0260-volume.js |
| encExpr | 19688 | 13 | — | 0260-volume.js |
| encIntegral | 19703 | 20 | — | 0260-volume.js |
| encRegion | 19726 | 34 | — | 0260-volume.js |
| computeEnclosed | 19761 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 19851 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 19852 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 19865 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 19877 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 19898 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 19900 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 20000 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 20073 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 20090 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 20090 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 20092 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 20100 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 20115 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 20123 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20129 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20164 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20174 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20186 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20270 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20276 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20285 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20364 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20366 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20375 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20400 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20431 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20497 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20517 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20530 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20541 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20542 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20548 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20606 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 20607 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 20607 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 20608 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 20609 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 20610 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 20611 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 20648 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 20662 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 20663 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 20669 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 20693 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 20702 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 20737 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 20744 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 20747 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 20754 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 20772 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 20779 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 20807 | 6 | — | 0290-3d-plot-1.js |
| viridis | 20814 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 20819 | 1 | — | 0290-3d-plot-1.js |
| build3d | 20820 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 21010 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 21023 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 21073 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 21081 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 21097 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21131 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21149 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21150 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21157 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21163 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21175 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21180 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21195 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21214 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21235 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21285 | 10 | — | 0290-3d-plot-1.js |
| labText | 21296 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21299 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21300 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21311 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21326 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21331 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21350 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21365 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21394 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21396 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21398 | 1 | — | 0290-3d-plot-1.js |
| digits | 21400 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21410 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21414 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21421 | 29 | — | 0290-3d-plot-1.js |
| digText | 21451 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21460 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21462 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21464 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21468 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21480 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21560 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21569 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21585 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21592 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 21765 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 21792 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 21821 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 21842 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 21854 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 21867 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 21880 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 21938 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 21941 | 12 | — | 0290-3d-plot-1.js |
| specRims | 21970 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 22048 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 22079 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 22120 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22165 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22172 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22178 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22187 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22192 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22198 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22199 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22200 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22204 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22205 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22206 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22214 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22266 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22290 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22347 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22377 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22410 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22434 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22441 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22500 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22507 | 177 | — | 0300-3d-plot-2.js |
| matLook | 22718 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 22737 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 22780 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 22783 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 22784 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 22786 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 22790 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 22796 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 22911 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 22960 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 22980 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 23115 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23128 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23185 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23306 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23471 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23514 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 23715 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 23736 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 23738 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 23749 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 23768 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 23799 | 1 | — | 0310-3d-plot-3.js |
| pp | 23801 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 23804 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 23811 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 23821 | 5 | — | 0310-3d-plot-3.js |
| earClip | 23828 | 32 | — | 0310-3d-plot-3.js |
| revolve | 23866 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 23906 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 23914 | 5 | — | 0310-3d-plot-3.js |
| extrude | 23921 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 23951 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 23953 | 5 | — | 0310-3d-plot-3.js |
| headPts | 23960 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 23977 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 23991 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 24066 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24181 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24251 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24280 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24333 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24358 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24417 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24429 | 251 | — | 0310-3d-plot-3.js |
| modelData | 24681 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 24685 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25472 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25485 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25506 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25537 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 25757 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 25758 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 25760 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 25769 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 25770 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 25772 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 25775 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 25776 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 25782 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 25793 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 25794 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 25807 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 25840 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 25854 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 25874 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 25897 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 25921 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 25941 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 25958 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 25963 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 25969 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 25983 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 25984 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 26001 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 26027 | 11 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 26041 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 26065 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 26078 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 26105 | 533 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 26648 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 26654 | 1 | — | 0340-solid-from-a-profile.js |
| pfRises | 26658 | 1 | — | 0340-solid-from-a-profile.js |
| pfDec | 26659 | 1 | — | 0340-solid-from-a-profile.js |
| pfFrom | 26660 | 5 | — | 0340-solid-from-a-profile.js |
| pfPoints | 26666 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 26685 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 26743 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 26747 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 26753 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 26761 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 26774 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 26979 | 50 | sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 27036 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 27039 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 27042 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 27043 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 27044 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 27070 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 27077 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 27089 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 27098 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 27118 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27141 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27147 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27151 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27170 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27208 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27252 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27286 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27288 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27289 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27295 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27297 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27309 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27322 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27334 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27345 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27364 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27377 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27399 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27406 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27418 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27423 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27468 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27496 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27511 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27559 | 247 | — | 0370-volume-from-measured-values.js |
| showSphere | 27807 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 27832 | 14 | — | 0380-user-definitions.js |
| noteNames | 27847 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 27866 | 8 | — | 0380-user-definitions.js |
| noArgument | 27875 | 1 | — | 0380-user-definitions.js |
| savedForm | 27877 | 5 | — | 0380-user-definitions.js |
| defineAgain | 27882 | 30 | — | 0380-user-definitions.js |
| renameDef | 27916 | 9 | — | 0380-user-definitions.js |
| keepSaved | 27927 | 5 | — | 0380-user-definitions.js |
| defsNow | 27965 | 4 | — | 0380-user-definitions.js |
| definitionBack | 27971 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 27987 | 1 | — | 0380-user-definitions.js |
| openDefs | 27988 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 28143 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 28151 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 28170 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28198 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28208 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28209 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 28218 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 28229 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 28239 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 28283 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28304 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28316 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28329 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28342 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28343 | 28 | — | 0400-history-search-selection.js |
| selKey | 28376 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28377 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28401 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28426 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28434 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28463 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 28471 | 12 | — | 0400-history-search-selection.js |
| selMore | 28483 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 28556 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28561 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 28573 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 28574 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 28590 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 28599 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 28629 | 12 | — | 0410-memory-keys.js |
| memDecimal | 28643 | 7 | — | 0410-memory-keys.js |
| showMemory | 28650 | 10 | — | 0410-memory-keys.js |
| memOp | 28666 | 18 | memory | 0410-memory-keys.js |
| unitNow | 28685 | 1 | — | 0410-memory-keys.js |
| memRecall | 28694 | 3 | — | 0410-memory-keys.js |
| memAdd | 28699 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_231 | 28769 | 14 | — | 0420-what-is-new.js |
| NEWS_23 | 28783 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 28800 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 28805 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 28822 | 9 | — | 0420-what-is-new.js |
| newsOlder | 28832 | 5 | — | 0420-what-is-new.js |
| CARDS | 28839 | 7 | — | 0420-what-is-new.js |
| tryTextbook | 28847 | 5 | — | 0420-what-is-new.js |
| closeNews | 28854 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 28855 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 28899 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 28922 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 28923 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 28926 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 28937 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 28939 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 28968 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 28978 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 28983 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 28992 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 29042 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 29044 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 29060 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 29070 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 29080 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 29088 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 29090 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 29111 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 29133 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 29151 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 29160 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 29177 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 29180 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 29186 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 29195 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 29205 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 29216 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29241 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29245 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29252 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29273 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29274 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29288 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29294 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29300 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29315 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29419 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29426 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 29454 | 4 | — | 0440-everyday-calculations.js |
| readBox | 29460 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 29469 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 29476 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 29483 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 29485 | 1 | — | 0440-everyday-calculations.js |
| decOf | 29491 | 3 | — | 0440-everyday-calculations.js |
| decShown | 29496 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 29501 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 29502 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 29503 | 7 | — | 0440-everyday-calculations.js |
| numBox | 29512 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 29517 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 29528 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 29535 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 29559 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 29562 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 29579 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 29610 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 29617 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 29620 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 29623 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 29627 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 29638 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 29657 | 220 | — | 0440-everyday-calculations.js |
| showTable | 29879 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 29896 | 1 | — | 0440-everyday-calculations.js |
| csvText | 29898 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 29906 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 29910 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 29917 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 29926 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 29933 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 29940 | 14 | — | 0440-everyday-calculations.js |
| ROUNDING | 29963 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 29964 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 29968 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 29980 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 29994 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 30056 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 30089 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 30176 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 30189 | 32 | — | 0440-everyday-calculations.js |
| fxOf | 30226 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 30228 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30230 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30233 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30240 | 1 | — | 0440-everyday-calculations.js |
| grown | 30243 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30245 | 76 | — | 0440-everyday-calculations.js |
| yearLabel | 30324 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30326 | 33 | — | 0440-everyday-calculations.js |
| investLine | 30365 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 30372 | 1 | — | 0445-everyday-calculations-2.js |
| money | 30374 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 30375 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 30377 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 30377 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 30379 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 30381 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 30384 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 30388 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 30388 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 30390 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 30391 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 30392 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 30394 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 30396 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 30409 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 30413 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 30414 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 30418 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 30477 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 30487 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 30497 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 30595 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 30669 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 30718 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 30795 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 30839 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 30849 | 56 | — | 0445-everyday-calculations-2.js |
| eraOf | 30909 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 30916 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 30918 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 30938 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 30939 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 30940 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 30942 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 30945 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 30946 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 30992 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 31007 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 31011 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 31017 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 31023 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 31070 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 31086 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 31088 | 5 | — | 0460-statistics-1.js |
| statNum | 31094 | 12 | — | 0460-statistics-1.js |
| statNumAll | 31109 | 5 | — | 0460-statistics-1.js |
| statVal | 31118 | 4 | — | 0460-statistics-1.js |
| statPlain | 31130 | 3 | — | 0460-statistics-1.js |
| statTextTo | 31141 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 31153 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 31165 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 31178 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 31185 | 4 | — | 0460-statistics-1.js |
| statMedian | 31195 | 1 | — | 0460-statistics-1.js |
| statSum | 31199 | 5 | — | 0460-statistics-1.js |
| statOne | 31205 | 17 | — | 0460-statistics-1.js |
| allSame | 31225 | 1 | — | 0460-statistics-1.js |
| statLine | 31228 | 17 | — | 0460-statistics-1.js |
| statR2 | 31247 | 10 | — | 0460-statistics-1.js |
| statModels | 31258 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 31375 | 5 | — | 0460-statistics-1.js |
| noteAmount | 31389 | 1 | — | 0460-statistics-1.js |
| notePut | 31390 | 1 | — | 0460-statistics-1.js |
| noteSum | 31391 | 1 | — | 0460-statistics-1.js |
| noteExpand | 31392 | 21 | — | 0460-statistics-1.js |
| slipKey | 31441 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 31443 | 155 | — | 0460-statistics-1.js |
| importDecode | 31613 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 31631 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 31652 | 7 | — | 0460-statistics-1.js |
| importParse | 31660 | 33 | — | 0460-statistics-1.js |
| importFailText | 31693 | 11 | — | 0460-statistics-1.js |
| messageSheet | 31706 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 31721 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 31797 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 31821 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 31827 | 2 | — | 0460-statistics-1.js |
| noteWord | 31831 | 1 | — | 0460-statistics-1.js |
| noteUses | 31833 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 31847 | 684 | statImport | 0460-statistics-1.js |
| statLgamma | 32536 | 9 | — | 0470-statistics-2.js |
| DISTS | 32546 | 7 | — | 0470-statistics-2.js |
| distCheck | 32555 | 7 | — | 0470-statistics-2.js |
| distPdf | 32563 | 14 | — | 0470-statistics-2.js |
| distMoments | 32598 | 7 | — | 0470-statistics-2.js |
| distRange | 32605 | 8 | — | 0470-statistics-2.js |
| distExpr | 32619 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 32636 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 32679 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 32707 | 15 | — | 0470-statistics-2.js |
| niceTicks | 32723 | 8 | — | 0470-statistics-2.js |
| tickNum | 32731 | 1 | — | 0470-statistics-2.js |
| binStep | 32735 | 10 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 32746 | 1 | — | 0470-statistics-2.js |
| fitLocked | 32748 | 1 | — | 0470-statistics-2.js |
| statsNow | 32754 | 1 | — | 0470-statistics-2.js |
| statsWith | 32761 | 7 | — | 0470-statistics-2.js |
| statOneDec | 32773 | 20 | — | 0470-statistics-2.js |
| statSqrt | 32796 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 32810 | 747 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 33561 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 33567 | 5 | — | 0470-statistics-2.js |
| unitKind | 33582 | 1 | — | 0470-statistics-2.js |
| convUnits | 33585 | 1 | — | 0470-statistics-2.js |
| unitShort | 33587 | 1 | — | 0470-statistics-2.js |
| unitName | 33589 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 33591 | 1 | — | 0470-statistics-2.js |
| unitKindName | 33592 | 1 | — | 0470-statistics-2.js |
| unitGroup | 33594 | 1 | — | 0470-statistics-2.js |
| unitBeside | 33596 | 4 | — | 0470-statistics-2.js |
| plainText | 33606 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 33608 | 6 | — | 0470-statistics-2.js |
| currencySign | 33615 | 6 | — | 0470-statistics-2.js |
| unitFlag | 33622 | 1 | — | 0470-statistics-2.js |
| usualUnits | 33624 | 2 | — | 0470-statistics-2.js |
| lastUnits | 33627 | 1 | — | 0470-statistics-2.js |
| unitParts | 33629 | 12 | — | 0470-statistics-2.js |
| unitWords | 33642 | 1 | — | 0470-statistics-2.js |
| unitFind | 33644 | 21 | — | 0470-statistics-2.js |
| pickUnit | 33666 | 33 | — | 0470-statistics-2.js |
| openConverter | 33701 | 5 | — | 0470-statistics-2.js |
| convertPane | 33713 | 6 | — | 0470-statistics-2.js |
| buildConverter | 33720 | 256 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 34182 | 1 | — | 0480-tools-1.js |
| toolMatches | 34183 | 6 | — | 0480-tools-1.js |
| toolTexts | 34194 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 34207 | 1 | — | 0480-tools-1.js |
| loadIT0 | 34216 | 4 | — | 0480-tools-1.js |
| toolMoment | 34225 | 1 | — | 0480-tools-1.js |
| toolCopy | 34226 | 1 | — | 0480-tools-1.js |
| toolKeep | 34227 | 1 | — | 0480-tools-1.js |
| toolMemo | 34229 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 34230 | 1 | — | 0480-tools-1.js |
| itApi | 34231 | 8 | — | 0480-tools-1.js |
| loadCAD | 34240 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 34246 | 4 | — | 0480-tools-1.js |
| cadApi | 34250 | 12 | — | 0480-tools-1.js |
| openCAD | 34262 | 4 | — | 0480-tools-1.js |
| pickCad | 34268 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 34293 | 8 | — | 0480-tools-1.js |
| cadArrived | 34301 | 26 | — | 0480-tools-1.js |
| loadAR | 34328 | 1 | — | 0480-tools-1.js |
| loadAR0 | 34331 | 4 | — | 0480-tools-1.js |
| arApi | 34337 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 34344 | 3 | — | 0480-tools-1.js |
| loadTech | 34350 | 4 | — | 0480-tools-1.js |
| jsonOf | 34354 | 1 | — | 0480-tools-1.js |
| techApi | 34355 | 23 | — | 0480-tools-1.js |
| openTech | 34378 | 3 | — | 0480-tools-1.js |
| openToolLine | 34382 | 1 | — | 0480-tools-1.js |
| itKindOf | 34387 | 17 | — | 0480-tools-1.js |
| itWork | 34404 | 4 | — | 0480-tools-1.js |
| itPreview | 34409 | 8 | — | 0480-tools-1.js |
| itCommit | 34418 | 13 | — | 0480-tools-1.js |
| updateItBand | 34434 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 34450 | 3 | — | 0480-tools-1.js |
| useTool | 34453 | 11 | — | 0480-tools-1.js |
| toolRow | 34464 | 5 | — | 0480-tools-1.js |
| openTools | 34469 | 57 | — | 0480-tools-1.js |
| PH_CATS | 34535 | 2 | — | 0480-tools-1.js |
| PV | 34538 | 23 | — | 0480-tools-1.js |
| PHYS | 34563 | 146 | — | 0480-tools-1.js |
| sigDigits | 34710 | 8 | — | 0480-tools-1.js |
| sigRound | 34722 | 17 | — | 0480-tools-1.js |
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
