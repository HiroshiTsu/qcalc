# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 39,044、ページの関数の一番上の関数 1,787、共有の変数（let）123。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 24595 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 32709 | 747 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 31725 | 684 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 26012 | 533 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5712 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 33619 | 255 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| modelOverlay | 24339 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 27466 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 29532 | 220 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 14678 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 36472 | 208 | settings | 0520-settings.js |
| curveSolidShape | 18041 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 26681 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23424 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9681 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 20730 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 34764 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22417 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21502 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18264 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 23216 | 161 | 3D plot | 0300-3d-plot-2.js |
| applyHistEdit | 12117 | 160 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| notePasteRead | 31321 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 27863 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 18828 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 34461 | 146 | tools | 0480-tools-1.js |
| revShells | 17520 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 17784 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5022 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15382 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12286 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1864 | 7 | 10 | addToolLine, commitWork, keepResultLine, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2859 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| histNo | 1686 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11423 | 40 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1871 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2364 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 28044 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8797 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2826 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 28157 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 31597 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1868 | 57 | 2 | keepLine, releaseKept |
| histSel | 1846 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1873 | 8 | 2 | liveCell, liveCellOff |
| page | 2155 | 8 | 2 | setPage, settingsChanged |
| sugData | 13428 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1848 | 5 | 2 | memAdd, memOp |
| backupTip | 38665 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1846 | 4 | 2 | closeNews, showNews |
| fromBand | 1874 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5641 | 4 | 2 | commit, commitWork |
| ansLater | 569 | 3 | 2 | ansAgain, ansBack |
| committing | 5641 | 3 | 2 | commit, commitWork |
| skinTip | 38730 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 347 | 2 | 2 | hideToast, toast |
| histQuery | 1846 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1873 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1944 | 2 | 2 | autoFold, foldKeys |
| refitT | 851 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 935 | 1 | 2 | openSettings, saveSettings |
| livePending | 1872 | 1 | 2 | exprChanged, showPreview |
| previewAgain | 3579 | 1 | 2 | runPreview, stopPreview |
| commitWaiting | 5641 | 1 | 2 | commitWork, startEngine |
| nextOpts | 12775 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13428 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 37363 | 1 | 2 | clearHistImport, importHistory |
| savingWhat | 37973 | 1 | 2 | fileSaved, saveText |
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
| digitsSeen | 28954 | 4 | 1 | digitsMark |
| histReveal | 1877 | 3 | 1 | revealHistLine |
| pinch | 2004 | 3 | 1 | bindPinch |
| engineName | 36877 | 3 | 1 | startEngine |
| ansFromPage | 579 | 2 | 1 | setAnsFromPage |
| liveRes | 1872 | 2 | 1 | showPreview |
| progEl | 2536 | 2 | 1 | progBand |
| rpnEl | 2736 | 2 | 1 | rpnPaint |
| previewTimer | 3579 | 2 | 1 | exprChanged |
| busyTimer | 5641 | 2 | 1 | commitWork |
| flashTimer | 6005 | 2 | 1 | flashRecorded |
| iRad | 15788 | 2 | 1 | computeCurveSolid |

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
| refreshDefined | 6206 | 14 | defCount | 0100-giac-1.js |
| saveArgs | 6238 | 16 | — | 0100-giac-1.js |
| definitionKept | 6256 | 22 | — | 0100-giac-1.js |
| definedByLine | 6280 | 5 | — | 0100-giac-1.js |
| definitionMade | 6285 | 11 | — | 0100-giac-1.js |
| setInput | 6296 | 12 | — | 0100-giac-1.js |
| hasAns | 6314 | 1 | — | 0110-giac-2.js |
| ansResolved | 6315 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6336 | 7 | — | 0110-giac-2.js |
| announce | 6368 | 7 | — | 0110-giac-2.js |
| formBoxes | 6401 | 1 | — | 0110-giac-2.js |
| cfRow | 6403 | 1 | — | 0110-giac-2.js |
| cfCol | 6404 | 1 | — | 0110-giac-2.js |
| cfOp | 6405 | 1 | — | 0110-giac-2.js |
| cfBig | 6406 | 1 | — | 0110-giac-2.js |
| cfT | 6407 | 1 | — | 0110-giac-2.js |
| cfLbl | 6408 | 1 | — | 0110-giac-2.js |
| textWidth | 6508 | 1 | — | 0110-giac-2.js |
| cfTeX | 6510 | 1 | — | 0110-giac-2.js |
| renderTeX | 6511 | 4 | — | 0110-giac-2.js |
| scanBox | 6519 | 11 | — | 0110-giac-2.js |
| boxText | 6531 | 5 | — | 0110-giac-2.js |
| asUnknown | 6539 | 5 | — | 0110-giac-2.js |
| formUnknown | 6547 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6549 | 9 | — | 0110-giac-2.js |
| formVar | 6559 | 5 | — | 0110-giac-2.js |
| formValue | 6564 | 10 | — | 0110-giac-2.js |
| eqNames | 6575 | 4 | — | 0110-giac-2.js |
| countEq | 6579 | 1 | — | 0110-giac-2.js |
| formProblems | 6581 | 36 | — | 0110-giac-2.js |
| formMissing | 6618 | 9 | — | 0110-giac-2.js |
| openForm | 6628 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6751 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6813 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6837 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6887 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6891 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6926 | 7 | — | 0110-giac-2.js |
| showCellPos | 6933 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6938 | 27 | — | 0110-giac-2.js |
| equationsLayout | 6967 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6977 | 1 | — | 0110-giac-2.js |
| buildEquations | 6978 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 7012 | 2 | — | 0110-giac-2.js |
| removeEquation | 7014 | 10 | — | 0110-giac-2.js |
| eqVarNames | 7025 | 6 | — | 0110-giac-2.js |
| eqSide | 7032 | 5 | — | 0110-giac-2.js |
| solveExpr | 7037 | 13 | — | 0110-giac-2.js |
| matrixProblem | 7051 | 4 | — | 0110-giac-2.js |
| closeForm | 7055 | 11 | editTarget | 0110-giac-2.js |
| formNext | 7067 | 4 | — | 0110-giac-2.js |
| focusBox | 7074 | 8 | editTarget | 0110-giac-2.js |
| formMove | 7083 | 11 | — | 0110-giac-2.js |
| formEnter | 7097 | 17 | — | 0110-giac-2.js |
| formChanged | 7114 | 68 | — | 0110-giac-2.js |
| revealResult | 7186 | 14 | — | 0110-giac-2.js |
| formInsert | 7201 | 17 | — | 0110-giac-2.js |
| formCalculate | 7218 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7251 | 8 | — | 0110-giac-2.js |
| formRestore | 7259 | 8 | — | 0110-giac-2.js |
| formRemember | 7268 | 19 | — | 0110-giac-2.js |
| keepDraft | 7290 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7295 | 5 | — | 0110-giac-2.js |
| formStep | 7301 | 14 | — | 0110-giac-2.js |
| formClear | 7315 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7326 | 23 | — | 0110-giac-2.js |
| matrixCells | 7350 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7360 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7373 | 8 | — | 0110-giac-2.js |
| tableIn | 7390 | 18 | — | 0110-giac-2.js |
| splitRow | 7408 | 1 | — | 0110-giac-2.js |
| pasteValue | 7424 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7432 | 10 | — | 0110-giac-2.js |
| pastedValues | 7443 | 7 | — | 0110-giac-2.js |
| pastedCells | 7451 | 8 | — | 0110-giac-2.js |
| pasteText | 7461 | 6 | — | 0110-giac-2.js |
| clipApi | 7470 | 1 | — | 0110-giac-2.js |
| clipShow | 7473 | 4 | — | 0110-giac-2.js |
| clipLook | 7477 | 8 | — | 0110-giac-2.js |
| clipPaste | 7485 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7498 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7567 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7576 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7605 | 27 | — | 0110-giac-2.js |
| parseBlock | 7633 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7647 | 21 | — | 0110-giac-2.js |
| formPaste | 7668 | 28 | — | 0110-giac-2.js |
| splitTop | 7698 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7709 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7752 | 9 | — | 0110-giac-2.js |
| hasX | 7767 | 1 | — | 0110-giac-2.js |
| r6 | 7768 | 1 | — | 0110-giac-2.js |
| eqVars | 7769 | 4 | — | 0110-giac-2.js |
| formGraphable | 7773 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7793 | 12 | — | 0110-giac-2.js |
| around | 7805 | 1 | — | 0110-giac-2.js |
| pairText | 7806 | 1 | — | 0110-giac-2.js |
| formGraph | 7807 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7891 | 11 | — | 0120-giac-3.js |
| plotSystem | 7903 | 15 | — | 0120-giac-3.js |
| matrixRows | 7929 | 15 | — | 0120-giac-3.js |
| graphRoute | 7944 | 39 | — | 0120-giac-3.js |
| graphOf | 7983 | 23 | — | 0120-giac-3.js |
| graphLabel | 8007 | 2 | — | 0120-giac-3.js |
| plottable | 8014 | 3 | — | 0120-giac-3.js |
| updateNextBox | 8023 | 1 | — | 0120-giac-3.js |
| beforeClose | 8025 | 4 | — | 0120-giac-3.js |
| selectBox | 8031 | 17 | — | 0120-giac-3.js |
| firstPart | 8050 | 1 | — | 0120-giac-3.js |
| referenceParts | 8064 | 1 | — | 0120-giac-3.js |
| referenceText | 8065 | 1 | — | 0120-giac-3.js |
| replaceRefs | 8066 | 1 | — | 0120-giac-3.js |
| lineRefs | 8068 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 8069 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 8096 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8118 | 1 | — | 0120-giac-3.js |
| asValue | 8121 | 1 | — | 0120-giac-3.js |
| refsPut | 8123 | 23 | — | 0120-giac-3.js |
| putAns | 8152 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8163 | 1 | — | 0120-giac-3.js |
| isOwnName | 8174 | 1 | — | 0120-giac-3.js |
| ansApart | 8175 | 1 | — | 0120-giac-3.js |
| ansFixed | 8176 | 12 | — | 0120-giac-3.js |
| ansNot | 8188 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8202 | 1 | — | 0120-giac-3.js |
| hasConstant | 8235 | 4 | — | 0120-giac-3.js |
| rowValue | 8240 | 9 | — | 0120-giac-3.js |
| insertText | 8253 | 1 | — | 0120-giac-3.js |
| wrapValue | 8254 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8257 | 7 | — | 0120-giac-3.js |
| roundHowText | 8265 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8271 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8277 | 1 | — | 0120-giac-3.js |
| sureZeros | 8282 | 5 | — | 0120-giac-3.js |
| farFrom | 8288 | 8 | — | 0120-giac-3.js |
| halfUlp | 8297 | 1 | — | 0120-giac-3.js |
| keptValue | 8305 | 10 | — | 0120-giac-3.js |
| applyUnc | 8317 | 1 | — | 0120-giac-3.js |
| settlePM | 8322 | 1 | — | 0120-giac-3.js |
| settleUnc | 8327 | 23 | — | 0120-giac-3.js |
| pmRight | 8367 | 1 | — | 0120-giac-3.js |
| lossKind | 8368 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8383 | 1 | — | 0120-giac-3.js |
| lossFound | 8387 | 18 | — | 0120-giac-3.js |
| settleLoss | 8407 | 35 | — | 0120-giac-3.js |
| lossPreview | 8444 | 6 | — | 0120-giac-3.js |
| decParts | 8452 | 1 | — | 0120-giac-3.js |
| sigDigits | 8454 | 1 | — | 0120-giac-3.js |
| roundSig | 8456 | 1 | — | 0120-giac-3.js |
| decAgree | 8458 | 1 | — | 0120-giac-3.js |
| curPrecision | 8460 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8464 | 1 | — | 0120-giac-3.js |
| ansBack | 8480 | 10 | ansLater | 0120-giac-3.js |
| isSure | 8498 | 1 | — | 0120-giac-3.js |
| bigGet | 8504 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8507 | 1 | — | 0120-giac-3.js |
| bigTried | 8508 | 1 | — | 0120-giac-3.js |
| hpGet | 8509 | 1 | — | 0120-giac-3.js |
| selUnc | 8513 | 5 | — | 0120-giac-3.js |
| lineUsable | 8519 | 1 | — | 0120-giac-3.js |
| refApprox | 8521 | 7 | — | 0120-giac-3.js |
| refineRefs | 8532 | 36 | — | 0120-giac-3.js |
| askExact | 8578 | 8 | — | 0120-giac-3.js |
| askValue | 8586 | 8 | — | 0120-giac-3.js |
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
| detailRows | 9634 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9681 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9872 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9934 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9969 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9990 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 11104 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11118 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11121 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11127 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11128 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11145 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11149 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11150 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11162 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11172 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11234 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11274 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11407 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11449 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11456 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11457 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11469 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11470 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11471 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11472 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11478 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11504 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11518 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11525 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11541 | 61 | — | 0150-a-line-of-the.js |
| liveCell | 11609 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11651 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11660 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11669 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11678 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11688 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11704 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11712 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11718 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11734 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11739 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11751 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11752 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11754 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11757 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11763 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11776 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11777 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11779 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11786 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11804 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11815 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11820 | 10 | — | 0150-a-line-of-the.js |
| ownAns | 11834 | 12 | — | 0150-a-line-of-the.js |
| memValue | 11850 | 6 | — | 0150-a-line-of-the.js |
| memPut | 11857 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 11865 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11866 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 11915 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11917 | 43 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11965 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11983 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11991 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 12012 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 12013 | 15 | — | 0150-a-line-of-the.js |
| redrawEntries | 12028 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 12044 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12078 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12092 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12099 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12100 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12112 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12117 | 160 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12278 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12288 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12306 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12315 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12336 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12342 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12363 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12369 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12379 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12394 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12426 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12431 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12470 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12500 | 4 | — | 0150-a-line-of-the.js |
| layers | 12504 | 17 | — | 0150-a-line-of-the.js |
| panel | 12523 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12568 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12643 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12651 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 12668 | 50 | — | 0150-a-line-of-the.js |
| openRates | 12719 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 12749 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 12776 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 12781 | 14 | — | 0160-examples.js |
| runStarter | 12795 | 6 | nextOpts | 0160-examples.js |
| inRadians | 12805 | 1 | — | 0160-examples.js |
| useExample | 12947 | 4 | — | 0160-examples.js |
| openExamples | 12951 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 12987 | 8 | — | 0170-catalogs.js |
| readCatalog | 12995 | 32 | — | 0170-catalogs.js |
| addPrefixed | 13049 | 8 | — | 0170-catalogs.js |
| addCurrencies | 13057 | 7 | — | 0170-catalogs.js |
| catName | 13105 | 1 | — | 0170-catalogs.js |
| openCatalog | 13267 | 68 | — | 0170-catalogs.js |
| localName | 13340 | 8 | — | 0170-catalogs.js |
| catalogRow | 13348 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13388 | 6 | — | 0170-catalogs.js |
| argSep | 13396 | 1 | — | 0170-catalogs.js |
| syntaxText | 13397 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13408 | 4 | — | 0170-catalogs.js |
| useItem | 13412 | 5 | — | 0170-catalogs.js |
| unitText | 13455 | 5 | — | 0170-catalogs.js |
| loadSugData | 13460 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13467 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13495 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13511 | 15 | — | 0170-catalogs.js |
| unitsIn | 13528 | 14 | — | 0170-catalogs.js |
| unitNote | 13542 | 1 | — | 0170-catalogs.js |
| conversionChips | 13572 | 13 | — | 0170-catalogs.js |
| nameChips | 13587 | 40 | — | 0170-catalogs.js |
| unitCategory | 13628 | 4 | — | 0170-catalogs.js |
| showSuggest | 13632 | 11 | — | 0170-catalogs.js |
| applySuggest | 13644 | 22 | — | 0170-catalogs.js |
| ARG_WORDS | 13671 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 13713 | 62 | — | 0170-catalogs.js |
| argContext | 13781 | 18 | — | 0170-catalogs.js |
| updateArgHint | 13799 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 13836 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 13868 | 1 | — | 0180-plot.js |
| topParts | 13870 | 12 | — | 0180-plot.js |
| topEquals | 13883 | 9 | — | 0180-plot.js |
| polarText | 13893 | 1 | — | 0180-plot.js |
| lineItems | 13895 | 28 | — | 0180-plot.js |
| equal2dKey | 13927 | 1 | — | 0180-plot.js |
| equal2dFor | 13928 | 9 | — | 0180-plot.js |
| plotItems | 13937 | 7 | — | 0180-plot.js |
| itemDefines | 13947 | 1 | — | 0180-plot.js |
| boxKind | 13962 | 1 | — | 0180-plot.js |
| tRange | 13964 | 1 | — | 0180-plot.js |
| sampleCurve | 13966 | 28 | — | 0180-plot.js |
| marchCells | 13996 | 48 | — | 0180-plot.js |
| gridAxis | 14044 | 1 | — | 0180-plot.js |
| computeImplicit | 14046 | 50 | — | 0180-plot.js |
| implicitWindow | 14097 | 8 | — | 0180-plot.js |
| shownExpr | 14108 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14120 | 1 | — | 0190-sliders.js |
| fkLetters | 14123 | 4 | — | 0190-sliders.js |
| sliderLetters | 14127 | 10 | — | 0190-sliders.js |
| withSliders | 14138 | 4 | — | 0190-sliders.js |
| sliderOf | 14145 | 9 | — | 0190-sliders.js |
| sliderSet | 14154 | 5 | — | 0190-sliders.js |
| sliderValues | 14159 | 5 | — | 0190-sliders.js |
| sliderShown | 14164 | 1 | — | 0190-sliders.js |
| sliderBox | 14167 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14295 | 22 | — | 0190-sliders.js |
| sliderGif | 14319 | 39 | — | 0190-sliders.js |
| frameWithBand | 14359 | 12 | — | 0190-sliders.js |
| closedCurve | 14373 | 6 | — | 0190-sliders.js |
| selfCrossings | 14385 | 35 | — | 0190-sliders.js |
| crossesItself | 14420 | 40 | — | 0190-sliders.js |
| polarCover | 14469 | 42 | — | 0190-sliders.js |
| overlapShare | 14511 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14551 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14582 | 1 | — | 0190-sliders.js |
| curveValue | 14583 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 14604 | 23 | — | 0190-sliders.js |
| computeCurves | 14627 | 12 | — | 0190-sliders.js |
| curvesBox | 14640 | 8 | — | 0190-sliders.js |
| drawCurves | 14648 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 14668 | 10 | — | 0190-sliders.js |
| openPlot | 14678 | 213 | — | 0190-sliders.js |
| openPlotWith | 14899 | 30 | — | 0190-sliders.js |
| askEngine | 14934 | 4 | — | 0190-sliders.js |
| askNumber | 14943 | 4 | — | 0190-sliders.js |
| askText | 14949 | 1 | — | 0190-sliders.js |
| withoutC | 14953 | 8 | — | 0190-sliders.js |
| applyPending | 14962 | 45 | — | 0190-sliders.js |
| compute | 15007 | 98 | — | 0190-sliders.js |
| autoView | 15105 | 50 | — | 0190-sliders.js |
| ctlRoom | 15156 | 4 | — | 0190-sliders.js |
| withoutRoom | 15161 | 5 | — | 0190-sliders.js |
| gifRoom | 15167 | 5 | — | 0190-sliders.js |
| niceStep | 15172 | 6 | — | 0190-sliders.js |
| fmt | 15179 | 7 | — | 0190-sliders.js |
| gridValues | 15188 | 8 | — | 0190-sliders.js |
| viewOk | 15197 | 4 | — | 0190-sliders.js |
| draw | 15201 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15312 | 27 | — | 0190-sliders.js |
| shortValue | 15341 | 10 | — | 0190-sliders.js |
| zoom | 15351 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15382 | 134 | — | 0190-sliders.js |
| showPoint | 15516 | 22 | — | 0190-sliders.js |
| setItems | 15539 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15571 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 15619 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 15620 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 15625 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 15641 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 15645 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 15646 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 15661 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 15690 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 15700 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 15725 | 51 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 15786 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 15791 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 15792 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 15794 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 15798 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 15809 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 15820 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 15830 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 15856 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 15874 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 15898 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 15910 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 15919 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 15922 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 15924 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 15932 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 15952 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 15975 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 15983 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 15985 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 15999 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 16025 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 16027 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 16033 | 15 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 16048 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16056 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16058 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16078 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16101 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16107 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16114 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16136 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16167 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16173 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16183 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16215 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16235 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16237 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16247 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16265 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16273 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16280 | 14 | — | 0220-only-where-the-functions.js |
| intersectParts | 16297 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16309 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16322 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16324 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16329 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16335 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16336 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16338 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16339 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16346 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16356 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16364 | 50 | — | 0220-only-where-the-functions.js |
| arcByValues | 16416 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16421 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16429 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16444 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16476 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 16545 | 65 | — | 0230-area.js |
| syncAreaBox | 16611 | 8 | — | 0230-area.js |
| setAreaOpen | 16621 | 11 | — | 0230-area.js |
| revToggled | 16634 | 11 | — | 0230-area.js |
| revFailed | 16653 | 6 | — | 0230-area.js |
| revLit | 16659 | 1 | — | 0230-area.js |
| revTo3d | 16660 | 25 | — | 0230-area.js |
| revHint | 16687 | 13 | — | 0230-area.js |
| revReady | 16702 | 7 | — | 0230-area.js |
| buildShapes | 16713 | 27 | — | 0230-area.js |
| buildShapes2d | 16740 | 1 | — | 0230-area.js |
| drawShape2d | 16743 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 16755 | 23 | — | 0230-area.js |
| areaG | 16778 | 1 | — | 0230-area.js |
| areaTyped | 16782 | 1 | — | 0230-area.js |
| areaPairChanged | 16783 | 69 | — | 0230-area.js |
| areaEdgeMoved | 16855 | 16 | — | 0230-area.js |
| findCrossings | 16875 | 44 | — | 0230-area.js |
| crossingsOver | 16922 | 12 | — | 0230-area.js |
| niceNumber | 16936 | 14 | — | 0230-area.js |
| short | 16950 | 1 | — | 0230-area.js |
| splitRoots | 16952 | 8 | — | 0230-area.js |
| computeArea | 16963 | 12 | — | 0230-area.js |
| areaNotDrawn | 16976 | 10 | — | 0230-area.js |
| areaKey | 16987 | 4 | — | 0230-area.js |
| showAreaMode | 16991 | 7 | — | 0230-area.js |
| setAreaMode | 16998 | 11 | — | 0230-area.js |
| revealArea | 17010 | 9 | — | 0230-area.js |
| computeAreaOnly | 17020 | 95 | — | 0230-area.js |
| seriesY | 17117 | 11 | — | 0230-area.js |
| drawArea | 17128 | 88 | — | 0230-area.js |
| fmtK | 17217 | 5 | — | 0230-area.js |
| revState | 17223 | 4 | — | 0230-area.js |
| revUndoable | 17227 | 12 | — | 0230-area.js |
| revRestore | 17239 | 7 | — | 0230-area.js |
| revOpen | 17247 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17266 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17267 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17269 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17274 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17286 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17289 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17302 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17317 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17366 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17373 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17380 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17391 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17414 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17435 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17449 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17459 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17463 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 17518 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 17520 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 17666 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 17693 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 17784 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 17930 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 17962 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 17975 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 17991 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 17992 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 17994 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 18006 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 18019 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 18026 | 4 | — | 0240-solids-of-revolution.js |
| radText | 18030 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18041 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18247 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18264 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18430 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18448 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18451 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18475 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18495 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18502 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 18527 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 18540 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 18606 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 18719 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 18754 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 18767 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 18797 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 18819 | 1 | — | 0260-volume.js |
| shapeTo3d | 18821 | 7 | — | 0260-volume.js |
| buildVolume3d | 18828 | 146 | — | 0260-volume.js |
| volumeAuto | 18976 | 10 | — | 0260-volume.js |
| volumeAndSurface | 18988 | 7 | — | 0260-volume.js |
| drawSphere | 18997 | 26 | — | 0260-volume.js |
| clearVolume | 19024 | 8 | — | 0260-volume.js |
| setVolumeShade | 19034 | 15 | — | 0260-volume.js |
| solidNow | 19057 | 7 | — | 0260-volume.js |
| showSolidValues | 19064 | 17 | — | 0260-volume.js |
| solidRefresh | 19082 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19087 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19094 | 30 | — | 0260-volume.js |
| volumeSetup | 19125 | 10 | — | 0260-volume.js |
| realRegion | 19145 | 10 | — | 0260-volume.js |
| findRealRegion | 19155 | 58 | — | 0260-volume.js |
| signChanges | 19214 | 9 | — | 0260-volume.js |
| polar | 19223 | 1 | — | 0260-volume.js |
| regionExpr | 19226 | 6 | — | 0260-volume.js |
| regionNumeric | 19234 | 10 | — | 0260-volume.js |
| regionDigits | 19245 | 1 | — | 0260-volume.js |
| regionExact | 19251 | 1 | — | 0260-volume.js |
| regionIntegral | 19254 | 8 | — | 0260-volume.js |
| aboutValue | 19263 | 1 | — | 0260-volume.js |
| computeVolume | 19266 | 32 | — | 0260-volume.js |
| encOffer | 19301 | 9 | — | 0260-volume.js |
| computeSurface | 19312 | 71 | — | 0260-volume.js |
| encD | 19406 | 1 | — | 0260-volume.js |
| encGrid | 19408 | 5 | — | 0260-volume.js |
| encParts | 19414 | 22 | — | 0260-volume.js |
| encEdge | 19438 | 14 | — | 0260-volume.js |
| nearSimples | 19453 | 12 | — | 0260-volume.js |
| nearSimple | 19465 | 1 | — | 0260-volume.js |
| shiftSq | 19467 | 1 | — | 0260-volume.js |
| encValues | 19469 | 1 | — | 0260-volume.js |
| encRound | 19471 | 39 | — | 0260-volume.js |
| encRect | 19512 | 33 | — | 0260-volume.js |
| encSum | 19547 | 28 | — | 0260-volume.js |
| encNumeric | 19577 | 6 | — | 0260-volume.js |
| encText | 19584 | 12 | — | 0260-volume.js |
| encExpr | 19598 | 13 | — | 0260-volume.js |
| encIntegral | 19613 | 20 | — | 0260-volume.js |
| encRegion | 19636 | 34 | — | 0260-volume.js |
| computeEnclosed | 19671 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 19761 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 19762 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 19775 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 19787 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 19808 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 19810 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 19910 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 19983 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 20000 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 20000 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 20002 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 20010 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 20025 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 20033 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20039 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20074 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20084 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20096 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20180 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20186 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20195 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20274 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20276 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20285 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20310 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20341 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20407 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20427 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20440 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20451 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20452 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20458 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20516 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 20517 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 20517 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 20518 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 20519 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 20520 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 20521 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 20558 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 20572 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 20573 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 20579 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 20603 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 20612 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 20647 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 20654 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 20657 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 20664 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 20682 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 20689 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 20717 | 6 | — | 0290-3d-plot-1.js |
| viridis | 20724 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 20729 | 1 | — | 0290-3d-plot-1.js |
| build3d | 20730 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 20920 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 20933 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 20983 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 20991 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 21007 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21041 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21059 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21060 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21067 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21073 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21085 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21090 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21105 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21124 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21145 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21195 | 10 | — | 0290-3d-plot-1.js |
| labText | 21206 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21209 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21210 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21221 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21236 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21241 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21260 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21275 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21304 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21306 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21308 | 1 | — | 0290-3d-plot-1.js |
| digits | 21310 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21320 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21324 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21331 | 29 | — | 0290-3d-plot-1.js |
| digText | 21361 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21370 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21372 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21374 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21378 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21390 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21470 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21479 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21495 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21502 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 21675 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 21702 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 21731 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 21752 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 21764 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 21777 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 21790 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 21848 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 21851 | 12 | — | 0290-3d-plot-1.js |
| specRims | 21880 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 21958 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 21989 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 22030 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22075 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22082 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22088 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22097 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22102 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22108 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22109 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22110 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22114 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22115 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22116 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22124 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22176 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22200 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22257 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22287 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22320 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22344 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22351 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22410 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22417 | 177 | — | 0300-3d-plot-2.js |
| matLook | 22628 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 22647 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 22690 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 22693 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 22694 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 22696 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 22700 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 22706 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 22821 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 22870 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 22890 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 23025 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23038 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23095 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23216 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23381 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23424 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 23625 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 23646 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 23648 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 23659 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 23678 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 23709 | 1 | — | 0310-3d-plot-3.js |
| pp | 23711 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 23714 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 23721 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 23731 | 5 | — | 0310-3d-plot-3.js |
| earClip | 23738 | 32 | — | 0310-3d-plot-3.js |
| revolve | 23776 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 23816 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 23824 | 5 | — | 0310-3d-plot-3.js |
| extrude | 23831 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 23861 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 23863 | 5 | — | 0310-3d-plot-3.js |
| headPts | 23870 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 23887 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 23901 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 23976 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24091 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24161 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24190 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24243 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24268 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24327 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24339 | 251 | — | 0310-3d-plot-3.js |
| modelData | 24591 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 24595 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25382 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25395 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25416 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25447 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 25667 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 25668 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 25670 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 25679 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 25680 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 25682 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 25685 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 25686 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 25692 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 25703 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 25704 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 25717 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 25750 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 25764 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 25784 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 25807 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 25831 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 25851 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 25868 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 25873 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 25879 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 25893 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 25894 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 25911 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 25937 | 8 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 25948 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 25972 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 25985 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 26012 | 533 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 26555 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 26561 | 1 | — | 0340-solid-from-a-profile.js |
| pfRises | 26565 | 1 | — | 0340-solid-from-a-profile.js |
| pfDec | 26566 | 1 | — | 0340-solid-from-a-profile.js |
| pfFrom | 26567 | 5 | — | 0340-solid-from-a-profile.js |
| pfPoints | 26573 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 26592 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 26650 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 26654 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 26660 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 26668 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 26681 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 26886 | 50 | sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 26943 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 26946 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 26949 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 26950 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 26951 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 26977 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 26984 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 26996 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 27005 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 27025 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27048 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27054 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27058 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27077 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27115 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27159 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27193 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27195 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27196 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27202 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27204 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27216 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27229 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27241 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27252 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27271 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27284 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27306 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27313 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27325 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27330 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27375 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27403 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27418 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27466 | 247 | — | 0370-volume-from-measured-values.js |
| showSphere | 27714 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 27739 | 14 | — | 0380-user-definitions.js |
| noteNames | 27754 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 27773 | 8 | — | 0380-user-definitions.js |
| noArgument | 27782 | 1 | — | 0380-user-definitions.js |
| savedForm | 27784 | 5 | — | 0380-user-definitions.js |
| defineAgain | 27789 | 30 | — | 0380-user-definitions.js |
| renameDef | 27823 | 9 | — | 0380-user-definitions.js |
| keepSaved | 27834 | 5 | — | 0380-user-definitions.js |
| defsNow | 27840 | 4 | — | 0380-user-definitions.js |
| definitionBack | 27846 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 27862 | 1 | — | 0380-user-definitions.js |
| openDefs | 27863 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 28018 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 28026 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 28045 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28073 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28083 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28084 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 28093 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 28104 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 28114 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 28158 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28179 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28191 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28204 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28217 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28218 | 28 | — | 0400-history-search-selection.js |
| selKey | 28251 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28252 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28276 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28301 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28309 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28338 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 28346 | 12 | — | 0400-history-search-selection.js |
| selMore | 28358 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 28431 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28436 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 28448 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 28449 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 28465 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 28474 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 28504 | 12 | — | 0410-memory-keys.js |
| memDecimal | 28518 | 7 | — | 0410-memory-keys.js |
| showMemory | 28525 | 10 | — | 0410-memory-keys.js |
| memOp | 28541 | 18 | memory | 0410-memory-keys.js |
| unitNow | 28560 | 1 | — | 0410-memory-keys.js |
| memRecall | 28569 | 3 | — | 0410-memory-keys.js |
| memAdd | 28574 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_231 | 28644 | 14 | — | 0420-what-is-new.js |
| NEWS_23 | 28658 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 28675 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 28680 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 28697 | 9 | — | 0420-what-is-new.js |
| newsOlder | 28707 | 5 | — | 0420-what-is-new.js |
| CARDS | 28714 | 7 | — | 0420-what-is-new.js |
| tryTextbook | 28722 | 5 | — | 0420-what-is-new.js |
| closeNews | 28729 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 28730 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 28774 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 28797 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 28798 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 28801 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 28812 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 28814 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 28843 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 28853 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 28858 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 28867 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 28917 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 28919 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 28935 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 28945 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 28955 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 28963 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 28965 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 28986 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 29008 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 29026 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 29035 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 29052 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 29055 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 29061 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 29070 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 29080 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 29091 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29116 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29120 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29127 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29148 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29149 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29163 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29169 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29175 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29190 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29294 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29301 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 29329 | 4 | — | 0440-everyday-calculations.js |
| readBox | 29335 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 29344 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 29351 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 29358 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 29360 | 1 | — | 0440-everyday-calculations.js |
| decOf | 29366 | 3 | — | 0440-everyday-calculations.js |
| decShown | 29371 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 29376 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 29377 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 29378 | 7 | — | 0440-everyday-calculations.js |
| numBox | 29387 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 29392 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 29403 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 29410 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 29434 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 29437 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 29454 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 29485 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 29492 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 29495 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 29498 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 29502 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 29513 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 29532 | 220 | — | 0440-everyday-calculations.js |
| showTable | 29754 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 29771 | 1 | — | 0440-everyday-calculations.js |
| csvText | 29773 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 29781 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 29785 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 29792 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 29801 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 29808 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 29815 | 14 | — | 0440-everyday-calculations.js |
| ROUNDING | 29838 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 29839 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 29843 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 29855 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 29869 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 29931 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 29964 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 30051 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 30064 | 32 | — | 0440-everyday-calculations.js |
| fxOf | 30101 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 30103 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30105 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30108 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30115 | 1 | — | 0440-everyday-calculations.js |
| grown | 30118 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30120 | 76 | — | 0440-everyday-calculations.js |
| yearLabel | 30199 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30201 | 33 | — | 0440-everyday-calculations.js |
| investLine | 30240 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 30247 | 1 | — | 0445-everyday-calculations-2.js |
| money | 30249 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 30250 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 30252 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 30252 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 30254 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 30256 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 30259 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 30263 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 30263 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 30265 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 30266 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 30267 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 30269 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 30271 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 30284 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 30288 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 30289 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 30293 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 30352 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 30362 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 30372 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 30470 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 30544 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 30593 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 30670 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 30714 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 30724 | 56 | — | 0445-everyday-calculations-2.js |
| eraOf | 30784 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 30791 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 30793 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 30813 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 30814 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 30815 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 30817 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 30820 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 30821 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 30867 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 30882 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 30886 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 30892 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 30898 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 30945 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 30961 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 30963 | 5 | — | 0460-statistics-1.js |
| statNum | 30969 | 12 | — | 0460-statistics-1.js |
| statNumAll | 30984 | 5 | — | 0460-statistics-1.js |
| statVal | 30993 | 4 | — | 0460-statistics-1.js |
| statPlain | 31005 | 3 | — | 0460-statistics-1.js |
| statTextTo | 31016 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 31028 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 31040 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 31053 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 31060 | 4 | — | 0460-statistics-1.js |
| statMedian | 31070 | 1 | — | 0460-statistics-1.js |
| statSum | 31074 | 5 | — | 0460-statistics-1.js |
| statOne | 31080 | 17 | — | 0460-statistics-1.js |
| allSame | 31100 | 1 | — | 0460-statistics-1.js |
| statLine | 31103 | 17 | — | 0460-statistics-1.js |
| statR2 | 31122 | 10 | — | 0460-statistics-1.js |
| statModels | 31133 | 107 | — | 0460-statistics-1.js |
| NOTE_EX | 31253 | 5 | — | 0460-statistics-1.js |
| noteAmount | 31267 | 1 | — | 0460-statistics-1.js |
| notePut | 31268 | 1 | — | 0460-statistics-1.js |
| noteSum | 31269 | 1 | — | 0460-statistics-1.js |
| noteExpand | 31270 | 21 | — | 0460-statistics-1.js |
| slipKey | 31319 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 31321 | 155 | — | 0460-statistics-1.js |
| importDecode | 31491 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 31509 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 31530 | 7 | — | 0460-statistics-1.js |
| importParse | 31538 | 33 | — | 0460-statistics-1.js |
| importFailText | 31571 | 11 | — | 0460-statistics-1.js |
| messageSheet | 31584 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 31599 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 31675 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 31699 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 31705 | 2 | — | 0460-statistics-1.js |
| noteWord | 31709 | 1 | — | 0460-statistics-1.js |
| noteUses | 31711 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 31725 | 684 | statImport | 0460-statistics-1.js |
| statLgamma | 32414 | 9 | — | 0470-statistics-2.js |
| DISTS | 32424 | 7 | — | 0470-statistics-2.js |
| distCheck | 32433 | 7 | — | 0470-statistics-2.js |
| distPdf | 32441 | 14 | — | 0470-statistics-2.js |
| distMoments | 32476 | 7 | — | 0470-statistics-2.js |
| distRange | 32483 | 8 | — | 0470-statistics-2.js |
| distExpr | 32497 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 32514 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 32557 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 32585 | 15 | — | 0470-statistics-2.js |
| niceTicks | 32601 | 8 | — | 0470-statistics-2.js |
| tickNum | 32609 | 1 | — | 0470-statistics-2.js |
| binStep | 32613 | 10 | — | 0470-statistics-2.js |
| statPoly | 32624 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 32645 | 1 | — | 0470-statistics-2.js |
| fitLocked | 32647 | 1 | — | 0470-statistics-2.js |
| statsNow | 32653 | 1 | — | 0470-statistics-2.js |
| statsWith | 32660 | 7 | — | 0470-statistics-2.js |
| statOneDec | 32672 | 20 | — | 0470-statistics-2.js |
| statSqrt | 32695 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 32709 | 747 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 33460 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 33466 | 5 | — | 0470-statistics-2.js |
| unitKind | 33481 | 1 | — | 0470-statistics-2.js |
| convUnits | 33484 | 1 | — | 0470-statistics-2.js |
| unitShort | 33486 | 1 | — | 0470-statistics-2.js |
| unitName | 33488 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 33490 | 1 | — | 0470-statistics-2.js |
| unitKindName | 33491 | 1 | — | 0470-statistics-2.js |
| unitGroup | 33493 | 1 | — | 0470-statistics-2.js |
| unitBeside | 33495 | 4 | — | 0470-statistics-2.js |
| plainText | 33505 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 33507 | 6 | — | 0470-statistics-2.js |
| currencySign | 33514 | 6 | — | 0470-statistics-2.js |
| unitFlag | 33521 | 1 | — | 0470-statistics-2.js |
| usualUnits | 33523 | 2 | — | 0470-statistics-2.js |
| lastUnits | 33526 | 1 | — | 0470-statistics-2.js |
| unitParts | 33528 | 12 | — | 0470-statistics-2.js |
| unitWords | 33541 | 1 | — | 0470-statistics-2.js |
| unitFind | 33543 | 21 | — | 0470-statistics-2.js |
| pickUnit | 33565 | 33 | — | 0470-statistics-2.js |
| openConverter | 33600 | 5 | — | 0470-statistics-2.js |
| convertPane | 33612 | 6 | — | 0470-statistics-2.js |
| buildConverter | 33619 | 255 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 34080 | 1 | — | 0480-tools-1.js |
| toolMatches | 34081 | 6 | — | 0480-tools-1.js |
| toolTexts | 34092 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 34105 | 1 | — | 0480-tools-1.js |
| loadIT0 | 34114 | 4 | — | 0480-tools-1.js |
| toolMoment | 34123 | 1 | — | 0480-tools-1.js |
| toolCopy | 34124 | 1 | — | 0480-tools-1.js |
| toolKeep | 34125 | 1 | — | 0480-tools-1.js |
| toolMemo | 34127 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 34128 | 1 | — | 0480-tools-1.js |
| itApi | 34129 | 8 | — | 0480-tools-1.js |
| loadCAD | 34138 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 34144 | 4 | — | 0480-tools-1.js |
| cadApi | 34148 | 12 | — | 0480-tools-1.js |
| openCAD | 34160 | 4 | — | 0480-tools-1.js |
| pickCad | 34166 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 34191 | 8 | — | 0480-tools-1.js |
| cadArrived | 34199 | 26 | — | 0480-tools-1.js |
| loadAR | 34226 | 1 | — | 0480-tools-1.js |
| loadAR0 | 34229 | 4 | — | 0480-tools-1.js |
| arApi | 34235 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 34242 | 3 | — | 0480-tools-1.js |
| loadTech | 34248 | 4 | — | 0480-tools-1.js |
| jsonOf | 34252 | 1 | — | 0480-tools-1.js |
| techApi | 34253 | 23 | — | 0480-tools-1.js |
| openTech | 34276 | 3 | — | 0480-tools-1.js |
| openToolLine | 34280 | 1 | — | 0480-tools-1.js |
| itKindOf | 34285 | 17 | — | 0480-tools-1.js |
| itWork | 34302 | 4 | — | 0480-tools-1.js |
| itPreview | 34307 | 8 | — | 0480-tools-1.js |
| itCommit | 34316 | 13 | — | 0480-tools-1.js |
| updateItBand | 34332 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 34348 | 3 | — | 0480-tools-1.js |
| useTool | 34351 | 11 | — | 0480-tools-1.js |
| toolRow | 34362 | 5 | — | 0480-tools-1.js |
| openTools | 34367 | 57 | — | 0480-tools-1.js |
| PH_CATS | 34433 | 2 | — | 0480-tools-1.js |
| PV | 34436 | 23 | — | 0480-tools-1.js |
| PHYS | 34461 | 146 | — | 0480-tools-1.js |
| sigDigits | 34608 | 8 | — | 0480-tools-1.js |
| sigRound | 34620 | 16 | — | 0480-tools-1.js |
| unitShow | 34637 | 1 | — | 0480-tools-1.js |
| supNum | 34638 | 1 | — | 0480-tools-1.js |
| unitDim | 34641 | 8 | — | 0480-tools-1.js |
| closedExpr | 34652 | 1 | — | 0480-tools-1.js |
| physValue | 34653 | 16 | — | 0480-tools-1.js |
| physParse | 34670 | 6 | — | 0480-tools-1.js |
| physAsk | 34689 | 1 | — | 0480-tools-1.js |
| physGate | 34691 | 21 | — | 0480-tools-1.js |
| physSolve | 34712 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 34764 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 34961 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 34962 | 1 | — | 0480-tools-1.js |
| prRng | 34965 | 5 | — | 0480-tools-1.js |
| prGcd | 34970 | 1 | — | 0480-tools-1.js |
| prQ | 34971 | 1 | — | 0480-tools-1.js |
| prQtext | 34972 | 1 | — | 0480-tools-1.js |
| prPoly | 34975 | 9 | — | 0480-tools-1.js |
| prMake | 34985 | 75 | — | 0480-tools-1.js |
| prSteps | 35061 | 1 | — | 0480-tools-1.js |
| prAsk | 35062 | 6 | — | 0480-tools-1.js |
| prAnswer | 35069 | 8 | — | 0480-tools-1.js |
| prParts | 35078 | 7 | — | 0480-tools-1.js |
| prJudge | 35086 | 23 | — | 0480-tools-1.js |
| prHint | 35110 | 11 | — | 0480-tools-1.js |
| prRedo | 35121 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 35122 | 1 | — | 0480-tools-1.js |
| prRedoDel | 35123 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 35127 | 2 | — | 0480-tools-1.js |
| prIsIT | 35129 | 1 | — | 0480-tools-1.js |
| prSub | 35130 | 1 | — | 0480-tools-1.js |
| prGroup4 | 35131 | 1 | — | 0480-tools-1.js |
| prMakeIT | 35132 | 76 | — | 0480-tools-1.js |
| prAskIT | 35208 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 35234 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 35246 | 18 | — | 0480-tools-1.js |
| prHintIT | 35265 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 35293 | 32 | — | 0480-tools-1.js |
| itGoName | 35441 | 6 | — | 0490-tools-2.js |
| itGo | 35447 | 4 | — | 0490-tools-2.js |
| itIndexInto | 35452 | 23 | — | 0490-tools-2.js |
| openITIndex | 35475 | 12 | — | 0490-tools-2.js |
| prPrintPage | 35489 | 13 | — | 0490-tools-2.js |
| prPrint | 35502 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 35512 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 35622 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 35706 | 1 | — | 0490-tools-2.js |
| cardOf | 35715 | 1 | — | 0490-tools-2.js |
| levelName | 35716 | 1 | — | 0490-tools-2.js |
| openLearn | 35717 | 30 | — | 0490-tools-2.js |
| cardGraph | 35748 | 37 | — | 0490-tools-2.js |
| cardExample | 35789 | 18 | — | 0490-tools-2.js |
| cardSection | 35807 | 1 | — | 0490-tools-2.js |
| symLearned | 35824 | 1 | — | 0490-tools-2.js |
| symDictInto | 35825 | 25 | — | 0490-tools-2.js |
| symExample | 35854 | 7 | — | 0490-tools-2.js |
| symSlider | 35862 | 28 | — | 0490-tools-2.js |
| openSymCard | 35891 | 25 | — | 0490-tools-2.js |
| openSymPractice | 35918 | 33 | — | 0490-tools-2.js |
| openCard | 35952 | 34 | — | 0490-tools-2.js |
| autoArgs | 35987 | 1 | — | 0490-tools-2.js |
| openAutoCard | 35988 | 27 | — | 0490-tools-2.js |
| keyWhere | 36019 | 8 | — | 0490-tools-2.js |
| howShown | 36027 | 1 | — | 0490-tools-2.js |
| howGo | 36028 | 1 | — | 0490-tools-2.js |
| howRow | 36029 | 9 | — | 0490-tools-2.js |
| cardForLine | 36039 | 24 | — | 0490-tools-2.js |
| cardKeys | 36064 | 1 | — | 0490-tools-2.js |
| cardHow | 36069 | 7 | — | 0490-tools-2.js |
| lsE | 36077 | 1 | — | 0490-tools-2.js |
| lsS | 36078 | 1 | — | 0490-tools-2.js |
| ownText | 36080 | 1 | — | 0490-tools-2.js |
| lessonFill | 36091 | 10 | — | 0490-tools-2.js |
| prHow | 36103 | 1 | — | 0490-tools-2.js |
| unitSheet | 36106 | 10 | — | 0490-tools-2.js |
| newestLine | 36119 | 1 | — | 0490-tools-2.js |
| openToolId | 36120 | 1 | — | 0490-tools-2.js |
| open3dTry | 36121 | 7 | — | 0490-tools-2.js |
| needLine | 36128 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 36129 | 36 | — | 0490-tools-2.js |
| openAppCard | 36165 | 9 | — | 0490-tools-2.js |
| ownFormulas | 36184 | 4 | — | 0490-tools-2.js |
| openAreaTool | 36189 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 36197 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 36209 | 8 | — | 0500-lists.js |
| openLists | 36217 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 36241 | 2 | — | 0510-result-actions.js |
| copyActs | 36243 | 1 | — | 0510-result-actions.js |
| valueSheet | 36244 | 6 | — | 0510-result-actions.js |
| resultSheet | 36258 | 11 | — | 0510-result-actions.js |
| shownToEngine | 36271 | 7 | — | 0510-result-actions.js |
| keepResult | 36286 | 8 | — | 0510-result-actions.js |
| keepResultLine | 36296 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 36472 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 36680 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 36722 | 1 | — | 0520-settings.js |
| updateChips | 36723 | 12 | — | 0520-settings.js |
| fitBar | 36743 | 6 | — | 0520-settings.js |
| fitEntry | 36768 | 27 | — | 0520-settings.js |
| fieldInSight | 36797 | 6 | — | 0520-settings.js |
| setPrecisionNow | 36807 | 10 | — | 0520-settings.js |
| precisionOther | 36818 | 6 | — | 0520-settings.js |
| cycle | 36824 | 7 | — | 0520-settings.js |
| quickNow | 36835 | 1 | — | 0520-settings.js |
| quickSheet | 36836 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 36858 | 6 | — | 0520-settings.js |
| saveSettings | 36869 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 36887 | 5 | — | 0530-about.js |
| shareApp | 36893 | 6 | — | 0530-about.js |
| sendFeedback | 36901 | 9 | — | 0530-about.js |
| openAbout | 36910 | 51 | — | 0530-about.js |
| loadLicenses | 36962 | 10 | — | 0530-about.js |
| openLicenses | 36972 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 37001 | 1 | — | 0540-pro.js |
| proPrompt | 37007 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 37044 | 5 | — | 0540-pro.js |
| openTerms | 37052 | 1 | — | 0540-pro.js |
| cautionLine | 37058 | 4 | — | 0540-pro.js |
| joinSentences | 37063 | 4 | — | 0540-pro.js |
| PRO_FIXED | 37068 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 37080 | 1 | — | 0540-pro.js |
| PRO_LINE | 37082 | 24 | — | 0540-pro.js |
| PRO_INFO | 37107 | 32 | — | 0540-pro.js |
| proFeatures | 37143 | 7 | — | 0540-pro.js |
| proIco | 37173 | 6 | — | 0540-pro.js |
| freeFeatures | 37180 | 6 | — | 0540-pro.js |
| openPro | 37186 | 7 | — | 0540-pro.js |
| proStrip | 37197 | 18 | — | 0540-pro.js |
| fillPro | 37215 | 78 | — | 0540-pro.js |
| buyPro | 37293 | 4 | — | 0540-pro.js |
| restorePro | 37297 | 5 | — | 0540-pro.js |
| proChanged | 37303 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 37319 | 30 | — | 0550-export.js |
| plainNumber | 37354 | 4 | — | 0550-export.js |
| clearHistImport | 37366 | 4 | histImport | 0550-export.js |
| importHistory | 37370 | 6 | histImport | 0550-export.js |
| csvContext | 37391 | 6 | — | 0550-export.js |
| readContext | 37397 | 13 | — | 0550-export.js |
| mapSnapshot | 37410 | 1 | — | 0550-export.js |
| fitFormOk | 37415 | 1 | — | 0550-export.js |
| histArith | 37416 | 1 | — | 0550-export.js |
| histValueOk | 37417 | 1 | — | 0550-export.js |
| saysExact | 37420 | 1 | — | 0550-export.js |
| keptValueOk | 37421 | 1 | — | 0550-export.js |
| histDec | 37429 | 1 | — | 0550-export.js |
| histKindCell | 37437 | 1 | — | 0550-export.js |
| histValueCell | 37445 | 1 | — | 0550-export.js |
| histSolFits | 37448 | 9 | — | 0550-export.js |
| histValueFits | 37460 | 21 | — | 0550-export.js |
| histToolFromFile | 37485 | 15 | — | 0550-export.js |
| exprForm | 37504 | 1 | — | 0550-export.js |
| histKeyExpr | 37505 | 1 | — | 0550-export.js |
| histFromComma | 37507 | 7 | — | 0550-export.js |
| histFromFile | 37518 | 6 | — | 0550-export.js |
| histExprFromFile | 37527 | 4 | — | 0550-export.js |
| histMinute | 37533 | 1 | — | 0550-export.js |
| histFileSame | 37546 | 23 | — | 0550-export.js |
| histAnswerKey | 37572 | 6 | — | 0550-export.js |
| histSameLine | 37581 | 2 | — | 0550-export.js |
| renumberRead | 37587 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 37602 | 6 | — | 0550-export.js |
| parseHistoryFile | 37609 | 94 | — | 0550-export.js |
| histCsvKey | 37728 | 1 | — | 0550-export.js |
| readHistoryFile | 37737 | 85 | histPinned | 0550-export.js |
| historyFileText | 37826 | 1 | — | 0550-export.js |
| exportHistory | 37829 | 18 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 37853 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 37858 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 37866 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 37876 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 37882 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 37891 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 37909 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 37939 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 37962 | 7 | — | 0560-quick-ways-into-the.js |
| saveText | 37974 | 11 | savingWhat | 0560-quick-ways-into-the.js |
| fileSaved | 37985 | 15 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 38023 | 7 | — | 0570-back-pause.js |
| resetKeys | 38034 | 5 | — | 0570-back-pause.js |
| resetSheet | 38039 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 38064 | 12 | — | 0570-back-pause.js |
| undoReady | 38078 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 38082 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 38084 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 38087 | 7 | — | 0570-back-pause.js |
| resetAll | 38094 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 38124 | 5 | — | 0570-back-pause.js |
| putBackDefs | 38133 | 23 | — | 0570-back-pause.js |
| defsOf | 38156 | 1 | — | 0570-back-pause.js |
| namesGone | 38158 | 10 | — | 0570-back-pause.js |
| putBackLater | 38171 | 7 | — | 0570-back-pause.js |
| lostSheet | 38180 | 10 | — | 0570-back-pause.js |
| resetUndo | 38190 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 38251 | 7 | — | 0570-back-pause.js |
| backupPartOf | 38260 | 4 | — | 0570-back-pause.js |
| plainObj | 38264 | 1 | — | 0570-back-pause.js |
| keptInner | 38266 | 1 | — | 0570-back-pause.js |
| nameOk | 38268 | 1 | — | 0570-back-pause.js |
| textOk | 38269 | 1 | — | 0570-back-pause.js |
| defVarOk | 38270 | 1 | — | 0570-back-pause.js |
| defFuncOk | 38271 | 1 | — | 0570-back-pause.js |
| symIdsOk | 38274 | 2 | — | 0570-back-pause.js |
| backupValue | 38277 | 57 | — | 0570-back-pause.js |
| backupCheck | 38337 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 38386 | 4 | — | 0570-back-pause.js |
| utf8Size | 38411 | 10 | — | 0570-back-pause.js |
| megabytes | 38421 | 1 | — | 0570-back-pause.js |
| groupedInt | 38422 | 1 | — | 0570-back-pause.js |
| backupOver | 38424 | 35 | — | 0570-back-pause.js |
| backupData | 38460 | 24 | — | 0570-back-pause.js |
| backupExport | 38484 | 31 | — | 0570-back-pause.js |
| backupSaved | 38516 | 12 | — | 0570-back-pause.js |
| backupImportPick | 38530 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 38548 | 13 | — | 0570-back-pause.js |
| backupArrived | 38562 | 7 | — | 0570-back-pause.js |
| backupSheet | 38570 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 38600 | 1 | — | 0570-back-pause.js |
| defineEach | 38602 | 13 | — | 0570-back-pause.js |
| backupApply | 38615 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 38666 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 38667 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 38700 | 3 | — | 0580-boot.js |
| activeSkin | 38703 | 1 | — | 0580-boot.js |
| skinFace | 38705 | 6 | — | 0580-boot.js |
| openSettingAt | 38712 | 8 | — | 0580-boot.js |
| openThemes | 38721 | 5 | — | 0580-boot.js |
| closeSkinTip | 38731 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 38732 | 21 | skinTip | 0580-boot.js |
| tellBars | 38756 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 38766 | 7 | — | 0580-boot.js |
| addKeyHint | 38774 | 4 | — | 0580-boot.js |
| syncKeyHints | 38778 | 6 | — | 0580-boot.js |
| fitKeyHints | 38786 | 13 | — | 0580-boot.js |
| applyTheme | 38800 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 38831 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 38856 | 19 | — | 0580-boot.js |
| chooseLanguage | 38878 | 5 | — | 0580-boot.js |
| langAutoLabel | 38884 | 5 | — | 0580-boot.js |
| langAutoNote | 38889 | 1 | — | 0580-boot.js |
| setLanguage | 38890 | 25 | — | 0580-boot.js |
| boot | 38939 | 29 | — | 0580-boot.js |
| startupMark | 38973 | 8 | — | 0580-boot.js |
| startEngine | 38981 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
