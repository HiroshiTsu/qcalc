# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 39,026、ページの関数の一番上の関数 1,785、共有の変数（let）123。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 24577 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 32691 | 747 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 31707 | 684 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 25994 | 533 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5712 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 33601 | 255 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| modelOverlay | 24321 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 27448 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 29514 | 220 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 14660 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 36454 | 208 | settings | 0520-settings.js |
| curveSolidShape | 18023 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 26663 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23406 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9666 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 20712 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 34746 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22399 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21484 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18246 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 23198 | 161 | 3D plot | 0300-3d-plot-2.js |
| applyHistEdit | 12099 | 160 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| notePasteRead | 31303 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 27845 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 18810 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 34443 | 146 | tools | 0480-tools-1.js |
| revShells | 17502 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 17766 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5022 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15364 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12268 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1864 | 7 | 10 | addToolLine, commitWork, keepResultLine, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2859 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| histNo | 1686 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11408 | 40 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1871 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2364 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 28026 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8782 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2826 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 28139 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 31579 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1868 | 57 | 2 | keepLine, releaseKept |
| histSel | 1846 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1873 | 8 | 2 | liveCell, liveCellOff |
| page | 2155 | 8 | 2 | setPage, settingsChanged |
| sugData | 13410 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1848 | 5 | 2 | memAdd, memOp |
| backupTip | 38647 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1846 | 4 | 2 | closeNews, showNews |
| fromBand | 1874 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5641 | 4 | 2 | commit, commitWork |
| ansLater | 569 | 3 | 2 | ansAgain, ansBack |
| committing | 5641 | 3 | 2 | commit, commitWork |
| skinTip | 38712 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 347 | 2 | 2 | hideToast, toast |
| histQuery | 1846 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1873 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1944 | 2 | 2 | autoFold, foldKeys |
| refitT | 851 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 935 | 1 | 2 | openSettings, saveSettings |
| livePending | 1872 | 1 | 2 | exprChanged, showPreview |
| previewAgain | 3579 | 1 | 2 | runPreview, stopPreview |
| commitWaiting | 5641 | 1 | 2 | commitWork, startEngine |
| nextOpts | 12757 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13410 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 37345 | 1 | 2 | clearHistImport, importHistory |
| savingWhat | 37955 | 1 | 2 | fileSaved, saveText |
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
| digitsSeen | 28936 | 4 | 1 | digitsMark |
| histReveal | 1877 | 3 | 1 | revealHistLine |
| pinch | 2004 | 3 | 1 | bindPinch |
| engineName | 36859 | 3 | 1 | startEngine |
| ansFromPage | 579 | 2 | 1 | setAnsFromPage |
| liveRes | 1872 | 2 | 1 | showPreview |
| progEl | 2536 | 2 | 1 | progBand |
| rpnEl | 2736 | 2 | 1 | rpnPaint |
| previewTimer | 3579 | 2 | 1 | exprChanged |
| busyTimer | 5641 | 2 | 1 | commitWork |
| flashTimer | 6005 | 2 | 1 | flashRecorded |
| iRad | 15770 | 2 | 1 | computeCurveSolid |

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
| definitionMade | 6254 | 27 | — | 0100-giac-1.js |
| setInput | 6281 | 12 | — | 0100-giac-1.js |
| hasAns | 6299 | 1 | — | 0110-giac-2.js |
| ansResolved | 6300 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6321 | 7 | — | 0110-giac-2.js |
| announce | 6353 | 7 | — | 0110-giac-2.js |
| formBoxes | 6386 | 1 | — | 0110-giac-2.js |
| cfRow | 6388 | 1 | — | 0110-giac-2.js |
| cfCol | 6389 | 1 | — | 0110-giac-2.js |
| cfOp | 6390 | 1 | — | 0110-giac-2.js |
| cfBig | 6391 | 1 | — | 0110-giac-2.js |
| cfT | 6392 | 1 | — | 0110-giac-2.js |
| cfLbl | 6393 | 1 | — | 0110-giac-2.js |
| textWidth | 6493 | 1 | — | 0110-giac-2.js |
| cfTeX | 6495 | 1 | — | 0110-giac-2.js |
| renderTeX | 6496 | 4 | — | 0110-giac-2.js |
| scanBox | 6504 | 11 | — | 0110-giac-2.js |
| boxText | 6516 | 5 | — | 0110-giac-2.js |
| asUnknown | 6524 | 5 | — | 0110-giac-2.js |
| formUnknown | 6532 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6534 | 9 | — | 0110-giac-2.js |
| formVar | 6544 | 5 | — | 0110-giac-2.js |
| formValue | 6549 | 10 | — | 0110-giac-2.js |
| eqNames | 6560 | 4 | — | 0110-giac-2.js |
| countEq | 6564 | 1 | — | 0110-giac-2.js |
| formProblems | 6566 | 36 | — | 0110-giac-2.js |
| formMissing | 6603 | 9 | — | 0110-giac-2.js |
| openForm | 6613 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6736 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6798 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6822 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6872 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6876 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6911 | 7 | — | 0110-giac-2.js |
| showCellPos | 6918 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6923 | 27 | — | 0110-giac-2.js |
| equationsLayout | 6952 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6962 | 1 | — | 0110-giac-2.js |
| buildEquations | 6963 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6997 | 2 | — | 0110-giac-2.js |
| removeEquation | 6999 | 10 | — | 0110-giac-2.js |
| eqVarNames | 7010 | 6 | — | 0110-giac-2.js |
| eqSide | 7017 | 5 | — | 0110-giac-2.js |
| solveExpr | 7022 | 13 | — | 0110-giac-2.js |
| matrixProblem | 7036 | 4 | — | 0110-giac-2.js |
| closeForm | 7040 | 11 | editTarget | 0110-giac-2.js |
| formNext | 7052 | 4 | — | 0110-giac-2.js |
| focusBox | 7059 | 8 | editTarget | 0110-giac-2.js |
| formMove | 7068 | 11 | — | 0110-giac-2.js |
| formEnter | 7082 | 17 | — | 0110-giac-2.js |
| formChanged | 7099 | 68 | — | 0110-giac-2.js |
| revealResult | 7171 | 14 | — | 0110-giac-2.js |
| formInsert | 7186 | 17 | — | 0110-giac-2.js |
| formCalculate | 7203 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7236 | 8 | — | 0110-giac-2.js |
| formRestore | 7244 | 8 | — | 0110-giac-2.js |
| formRemember | 7253 | 19 | — | 0110-giac-2.js |
| keepDraft | 7275 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7280 | 5 | — | 0110-giac-2.js |
| formStep | 7286 | 14 | — | 0110-giac-2.js |
| formClear | 7300 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7311 | 23 | — | 0110-giac-2.js |
| matrixCells | 7335 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7345 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7358 | 8 | — | 0110-giac-2.js |
| tableIn | 7375 | 18 | — | 0110-giac-2.js |
| splitRow | 7393 | 1 | — | 0110-giac-2.js |
| pasteValue | 7409 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7417 | 10 | — | 0110-giac-2.js |
| pastedValues | 7428 | 7 | — | 0110-giac-2.js |
| pastedCells | 7436 | 8 | — | 0110-giac-2.js |
| pasteText | 7446 | 6 | — | 0110-giac-2.js |
| clipApi | 7455 | 1 | — | 0110-giac-2.js |
| clipShow | 7458 | 4 | — | 0110-giac-2.js |
| clipLook | 7462 | 8 | — | 0110-giac-2.js |
| clipPaste | 7470 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7483 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7552 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7561 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7590 | 27 | — | 0110-giac-2.js |
| parseBlock | 7618 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7632 | 21 | — | 0110-giac-2.js |
| formPaste | 7653 | 28 | — | 0110-giac-2.js |
| splitTop | 7683 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7694 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7737 | 9 | — | 0110-giac-2.js |
| hasX | 7752 | 1 | — | 0110-giac-2.js |
| r6 | 7753 | 1 | — | 0110-giac-2.js |
| eqVars | 7754 | 4 | — | 0110-giac-2.js |
| formGraphable | 7758 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7778 | 12 | — | 0110-giac-2.js |
| around | 7790 | 1 | — | 0110-giac-2.js |
| pairText | 7791 | 1 | — | 0110-giac-2.js |
| formGraph | 7792 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7876 | 11 | — | 0120-giac-3.js |
| plotSystem | 7888 | 15 | — | 0120-giac-3.js |
| matrixRows | 7914 | 15 | — | 0120-giac-3.js |
| graphRoute | 7929 | 39 | — | 0120-giac-3.js |
| graphOf | 7968 | 23 | — | 0120-giac-3.js |
| graphLabel | 7992 | 2 | — | 0120-giac-3.js |
| plottable | 7999 | 3 | — | 0120-giac-3.js |
| updateNextBox | 8008 | 1 | — | 0120-giac-3.js |
| beforeClose | 8010 | 4 | — | 0120-giac-3.js |
| selectBox | 8016 | 17 | — | 0120-giac-3.js |
| firstPart | 8035 | 1 | — | 0120-giac-3.js |
| referenceParts | 8049 | 1 | — | 0120-giac-3.js |
| referenceText | 8050 | 1 | — | 0120-giac-3.js |
| replaceRefs | 8051 | 1 | — | 0120-giac-3.js |
| lineRefs | 8053 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 8054 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 8081 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8103 | 1 | — | 0120-giac-3.js |
| asValue | 8106 | 1 | — | 0120-giac-3.js |
| refsPut | 8108 | 23 | — | 0120-giac-3.js |
| putAns | 8137 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8148 | 1 | — | 0120-giac-3.js |
| isOwnName | 8159 | 1 | — | 0120-giac-3.js |
| ansApart | 8160 | 1 | — | 0120-giac-3.js |
| ansFixed | 8161 | 12 | — | 0120-giac-3.js |
| ansNot | 8173 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8187 | 1 | — | 0120-giac-3.js |
| hasConstant | 8220 | 4 | — | 0120-giac-3.js |
| rowValue | 8225 | 9 | — | 0120-giac-3.js |
| insertText | 8238 | 1 | — | 0120-giac-3.js |
| wrapValue | 8239 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8242 | 7 | — | 0120-giac-3.js |
| roundHowText | 8250 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8256 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8262 | 1 | — | 0120-giac-3.js |
| sureZeros | 8267 | 5 | — | 0120-giac-3.js |
| farFrom | 8273 | 8 | — | 0120-giac-3.js |
| halfUlp | 8282 | 1 | — | 0120-giac-3.js |
| keptValue | 8290 | 10 | — | 0120-giac-3.js |
| applyUnc | 8302 | 1 | — | 0120-giac-3.js |
| settlePM | 8307 | 1 | — | 0120-giac-3.js |
| settleUnc | 8312 | 23 | — | 0120-giac-3.js |
| pmRight | 8352 | 1 | — | 0120-giac-3.js |
| lossKind | 8353 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8368 | 1 | — | 0120-giac-3.js |
| lossFound | 8372 | 18 | — | 0120-giac-3.js |
| settleLoss | 8392 | 35 | — | 0120-giac-3.js |
| lossPreview | 8429 | 6 | — | 0120-giac-3.js |
| decParts | 8437 | 1 | — | 0120-giac-3.js |
| sigDigits | 8439 | 1 | — | 0120-giac-3.js |
| roundSig | 8441 | 1 | — | 0120-giac-3.js |
| decAgree | 8443 | 1 | — | 0120-giac-3.js |
| curPrecision | 8445 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8449 | 1 | — | 0120-giac-3.js |
| ansBack | 8465 | 10 | ansLater | 0120-giac-3.js |
| isSure | 8483 | 1 | — | 0120-giac-3.js |
| bigGet | 8489 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8492 | 1 | — | 0120-giac-3.js |
| bigTried | 8493 | 1 | — | 0120-giac-3.js |
| hpGet | 8494 | 1 | — | 0120-giac-3.js |
| selUnc | 8498 | 5 | — | 0120-giac-3.js |
| lineUsable | 8504 | 1 | — | 0120-giac-3.js |
| refApprox | 8506 | 7 | — | 0120-giac-3.js |
| refineRefs | 8517 | 36 | — | 0120-giac-3.js |
| askExact | 8563 | 8 | — | 0120-giac-3.js |
| askValue | 8571 | 8 | — | 0120-giac-3.js |
| sameAsShown | 8581 | 23 | — | 0120-giac-3.js |
| knowSure | 8606 | 26 | — | 0120-giac-3.js |
| sureRefs | 8633 | 6 | — | 0120-giac-3.js |
| lineAgain | 8644 | 1 | — | 0120-giac-3.js |
| ungrouped | 8645 | 1 | — | 0120-giac-3.js |
| bigExact | 8646 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8687 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8699 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8705 | 4 | — | 0120-giac-3.js |
| insertResult | 8710 | 37 | tapRef | 0120-giac-3.js |
| addTapMark | 8749 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8758 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8760 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8766 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8767 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8775 | 1 | — | 0120-giac-3.js |
| renderHistory | 8783 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8822 | 4 | — | 0120-giac-3.js |
| drawOlder | 8826 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8841 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8845 | 12 | — | 0120-giac-3.js |
| historyItem | 8858 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8921 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8947 | 16 | — | 0120-giac-3.js |
| oneItems | 8970 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8971 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8972 | 11 | — | 0120-giac-3.js |
| oneLines | 8983 | 14 | — | 0120-giac-3.js |
| edgeFade | 8999 | 6 | — | 0120-giac-3.js |
| fadeSel | 9009 | 1 | — | 0120-giac-3.js |
| fadesIn | 9010 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 9023 | 9 | — | 0120-giac-3.js |
| bindLongPress | 9035 | 27 | — | 0120-giac-3.js |
| placeNumbers | 9066 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 9118 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9119 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9127 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9162 | 1 | — | 0120-giac-3.js |
| historyMenu | 9163 | 93 | — | 0120-giac-3.js |
| functionOfX | 9259 | 8 | — | 0120-giac-3.js |
| outerParens | 9268 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9287 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9346 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9356 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9366 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 9379 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9384 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 9396 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9398 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9411 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9414 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9434 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9440 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9441 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9448 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9478 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9479 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9483 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9501 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9619 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9666 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9857 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9919 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9954 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9975 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 11089 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11103 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11106 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11112 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11113 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11130 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11134 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11135 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11147 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11157 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11219 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11259 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11392 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11434 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11441 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11442 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11454 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11455 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11456 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11457 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11463 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11489 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11503 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11510 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11526 | 61 | — | 0150-a-line-of-the.js |
| liveCell | 11594 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11636 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11645 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11654 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11663 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11673 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11689 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11697 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11703 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11719 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11724 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11736 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11737 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11739 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11742 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11748 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11761 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11762 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11764 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11771 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11789 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11800 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11805 | 10 | — | 0150-a-line-of-the.js |
| ownAns | 11819 | 12 | — | 0150-a-line-of-the.js |
| memValue | 11835 | 6 | — | 0150-a-line-of-the.js |
| memPut | 11842 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 11850 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11851 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 11900 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11902 | 42 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11949 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11967 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11975 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11996 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11997 | 13 | — | 0150-a-line-of-the.js |
| redrawEntries | 12010 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 12026 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12060 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12074 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12081 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12082 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12094 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12099 | 160 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12260 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12270 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12288 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12297 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12318 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12324 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12345 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12351 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12361 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12376 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12408 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12413 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12452 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12482 | 4 | — | 0150-a-line-of-the.js |
| layers | 12486 | 17 | — | 0150-a-line-of-the.js |
| panel | 12505 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12550 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12625 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12633 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 12650 | 50 | — | 0150-a-line-of-the.js |
| openRates | 12701 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 12731 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 12758 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 12763 | 14 | — | 0160-examples.js |
| runStarter | 12777 | 6 | nextOpts | 0160-examples.js |
| inRadians | 12787 | 1 | — | 0160-examples.js |
| useExample | 12929 | 4 | — | 0160-examples.js |
| openExamples | 12933 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 12969 | 8 | — | 0170-catalogs.js |
| readCatalog | 12977 | 32 | — | 0170-catalogs.js |
| addPrefixed | 13031 | 8 | — | 0170-catalogs.js |
| addCurrencies | 13039 | 7 | — | 0170-catalogs.js |
| catName | 13087 | 1 | — | 0170-catalogs.js |
| openCatalog | 13249 | 68 | — | 0170-catalogs.js |
| localName | 13322 | 8 | — | 0170-catalogs.js |
| catalogRow | 13330 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13370 | 6 | — | 0170-catalogs.js |
| argSep | 13378 | 1 | — | 0170-catalogs.js |
| syntaxText | 13379 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13390 | 4 | — | 0170-catalogs.js |
| useItem | 13394 | 5 | — | 0170-catalogs.js |
| unitText | 13437 | 5 | — | 0170-catalogs.js |
| loadSugData | 13442 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13449 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13477 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13493 | 15 | — | 0170-catalogs.js |
| unitsIn | 13510 | 14 | — | 0170-catalogs.js |
| unitNote | 13524 | 1 | — | 0170-catalogs.js |
| conversionChips | 13554 | 13 | — | 0170-catalogs.js |
| nameChips | 13569 | 40 | — | 0170-catalogs.js |
| unitCategory | 13610 | 4 | — | 0170-catalogs.js |
| showSuggest | 13614 | 11 | — | 0170-catalogs.js |
| applySuggest | 13626 | 22 | — | 0170-catalogs.js |
| ARG_WORDS | 13653 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 13695 | 62 | — | 0170-catalogs.js |
| argContext | 13763 | 18 | — | 0170-catalogs.js |
| updateArgHint | 13781 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 13818 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 13850 | 1 | — | 0180-plot.js |
| topParts | 13852 | 12 | — | 0180-plot.js |
| topEquals | 13865 | 9 | — | 0180-plot.js |
| polarText | 13875 | 1 | — | 0180-plot.js |
| lineItems | 13877 | 28 | — | 0180-plot.js |
| equal2dKey | 13909 | 1 | — | 0180-plot.js |
| equal2dFor | 13910 | 9 | — | 0180-plot.js |
| plotItems | 13919 | 7 | — | 0180-plot.js |
| itemDefines | 13929 | 1 | — | 0180-plot.js |
| boxKind | 13944 | 1 | — | 0180-plot.js |
| tRange | 13946 | 1 | — | 0180-plot.js |
| sampleCurve | 13948 | 28 | — | 0180-plot.js |
| marchCells | 13978 | 48 | — | 0180-plot.js |
| gridAxis | 14026 | 1 | — | 0180-plot.js |
| computeImplicit | 14028 | 50 | — | 0180-plot.js |
| implicitWindow | 14079 | 8 | — | 0180-plot.js |
| shownExpr | 14090 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14102 | 1 | — | 0190-sliders.js |
| fkLetters | 14105 | 4 | — | 0190-sliders.js |
| sliderLetters | 14109 | 10 | — | 0190-sliders.js |
| withSliders | 14120 | 4 | — | 0190-sliders.js |
| sliderOf | 14127 | 9 | — | 0190-sliders.js |
| sliderSet | 14136 | 5 | — | 0190-sliders.js |
| sliderValues | 14141 | 5 | — | 0190-sliders.js |
| sliderShown | 14146 | 1 | — | 0190-sliders.js |
| sliderBox | 14149 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14277 | 22 | — | 0190-sliders.js |
| sliderGif | 14301 | 39 | — | 0190-sliders.js |
| frameWithBand | 14341 | 12 | — | 0190-sliders.js |
| closedCurve | 14355 | 6 | — | 0190-sliders.js |
| selfCrossings | 14367 | 35 | — | 0190-sliders.js |
| crossesItself | 14402 | 40 | — | 0190-sliders.js |
| polarCover | 14451 | 42 | — | 0190-sliders.js |
| overlapShare | 14493 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14533 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14564 | 1 | — | 0190-sliders.js |
| curveValue | 14565 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 14586 | 23 | — | 0190-sliders.js |
| computeCurves | 14609 | 12 | — | 0190-sliders.js |
| curvesBox | 14622 | 8 | — | 0190-sliders.js |
| drawCurves | 14630 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 14650 | 10 | — | 0190-sliders.js |
| openPlot | 14660 | 213 | — | 0190-sliders.js |
| openPlotWith | 14881 | 30 | — | 0190-sliders.js |
| askEngine | 14916 | 4 | — | 0190-sliders.js |
| askNumber | 14925 | 4 | — | 0190-sliders.js |
| askText | 14931 | 1 | — | 0190-sliders.js |
| withoutC | 14935 | 8 | — | 0190-sliders.js |
| applyPending | 14944 | 45 | — | 0190-sliders.js |
| compute | 14989 | 98 | — | 0190-sliders.js |
| autoView | 15087 | 50 | — | 0190-sliders.js |
| ctlRoom | 15138 | 4 | — | 0190-sliders.js |
| withoutRoom | 15143 | 5 | — | 0190-sliders.js |
| gifRoom | 15149 | 5 | — | 0190-sliders.js |
| niceStep | 15154 | 6 | — | 0190-sliders.js |
| fmt | 15161 | 7 | — | 0190-sliders.js |
| gridValues | 15170 | 8 | — | 0190-sliders.js |
| viewOk | 15179 | 4 | — | 0190-sliders.js |
| draw | 15183 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15294 | 27 | — | 0190-sliders.js |
| shortValue | 15323 | 10 | — | 0190-sliders.js |
| zoom | 15333 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15364 | 134 | — | 0190-sliders.js |
| showPoint | 15498 | 22 | — | 0190-sliders.js |
| setItems | 15521 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15553 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 15601 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 15602 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 15607 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 15623 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 15627 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 15628 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 15643 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 15672 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 15682 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 15707 | 51 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 15768 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 15773 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 15774 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 15776 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 15780 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 15791 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 15802 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 15812 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 15838 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 15856 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 15880 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 15892 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 15901 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 15904 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 15906 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 15914 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 15934 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 15957 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 15965 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 15967 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 15981 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 16007 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 16009 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 16015 | 15 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 16030 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16038 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16040 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16060 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16083 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16089 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16096 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16118 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16149 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16155 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16165 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16197 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16217 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16219 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16229 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16247 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16255 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16262 | 14 | — | 0220-only-where-the-functions.js |
| intersectParts | 16279 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16291 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16304 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16306 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16311 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16317 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16318 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16320 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16321 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16328 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16338 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16346 | 50 | — | 0220-only-where-the-functions.js |
| arcByValues | 16398 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16403 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16411 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16426 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16458 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 16527 | 65 | — | 0230-area.js |
| syncAreaBox | 16593 | 8 | — | 0230-area.js |
| setAreaOpen | 16603 | 11 | — | 0230-area.js |
| revToggled | 16616 | 11 | — | 0230-area.js |
| revFailed | 16635 | 6 | — | 0230-area.js |
| revLit | 16641 | 1 | — | 0230-area.js |
| revTo3d | 16642 | 25 | — | 0230-area.js |
| revHint | 16669 | 13 | — | 0230-area.js |
| revReady | 16684 | 7 | — | 0230-area.js |
| buildShapes | 16695 | 27 | — | 0230-area.js |
| buildShapes2d | 16722 | 1 | — | 0230-area.js |
| drawShape2d | 16725 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 16737 | 23 | — | 0230-area.js |
| areaG | 16760 | 1 | — | 0230-area.js |
| areaTyped | 16764 | 1 | — | 0230-area.js |
| areaPairChanged | 16765 | 69 | — | 0230-area.js |
| areaEdgeMoved | 16837 | 16 | — | 0230-area.js |
| findCrossings | 16857 | 44 | — | 0230-area.js |
| crossingsOver | 16904 | 12 | — | 0230-area.js |
| niceNumber | 16918 | 14 | — | 0230-area.js |
| short | 16932 | 1 | — | 0230-area.js |
| splitRoots | 16934 | 8 | — | 0230-area.js |
| computeArea | 16945 | 12 | — | 0230-area.js |
| areaNotDrawn | 16958 | 10 | — | 0230-area.js |
| areaKey | 16969 | 4 | — | 0230-area.js |
| showAreaMode | 16973 | 7 | — | 0230-area.js |
| setAreaMode | 16980 | 11 | — | 0230-area.js |
| revealArea | 16992 | 9 | — | 0230-area.js |
| computeAreaOnly | 17002 | 95 | — | 0230-area.js |
| seriesY | 17099 | 11 | — | 0230-area.js |
| drawArea | 17110 | 88 | — | 0230-area.js |
| fmtK | 17199 | 5 | — | 0230-area.js |
| revState | 17205 | 4 | — | 0230-area.js |
| revUndoable | 17209 | 12 | — | 0230-area.js |
| revRestore | 17221 | 7 | — | 0230-area.js |
| revOpen | 17229 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17248 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17249 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17251 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17256 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17268 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17271 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17284 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17299 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17348 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17355 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17362 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17373 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17396 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17417 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17431 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17441 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17445 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 17500 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 17502 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 17648 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 17675 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 17766 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 17912 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 17944 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 17957 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 17973 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 17974 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 17976 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 17988 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 18001 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 18008 | 4 | — | 0240-solids-of-revolution.js |
| radText | 18012 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18023 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18229 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18246 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18412 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18430 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18433 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18457 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18477 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18484 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 18509 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 18522 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 18588 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 18701 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 18736 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 18749 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 18779 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 18801 | 1 | — | 0260-volume.js |
| shapeTo3d | 18803 | 7 | — | 0260-volume.js |
| buildVolume3d | 18810 | 146 | — | 0260-volume.js |
| volumeAuto | 18958 | 10 | — | 0260-volume.js |
| volumeAndSurface | 18970 | 7 | — | 0260-volume.js |
| drawSphere | 18979 | 26 | — | 0260-volume.js |
| clearVolume | 19006 | 8 | — | 0260-volume.js |
| setVolumeShade | 19016 | 15 | — | 0260-volume.js |
| solidNow | 19039 | 7 | — | 0260-volume.js |
| showSolidValues | 19046 | 17 | — | 0260-volume.js |
| solidRefresh | 19064 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19069 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19076 | 30 | — | 0260-volume.js |
| volumeSetup | 19107 | 10 | — | 0260-volume.js |
| realRegion | 19127 | 10 | — | 0260-volume.js |
| findRealRegion | 19137 | 58 | — | 0260-volume.js |
| signChanges | 19196 | 9 | — | 0260-volume.js |
| polar | 19205 | 1 | — | 0260-volume.js |
| regionExpr | 19208 | 6 | — | 0260-volume.js |
| regionNumeric | 19216 | 10 | — | 0260-volume.js |
| regionDigits | 19227 | 1 | — | 0260-volume.js |
| regionExact | 19233 | 1 | — | 0260-volume.js |
| regionIntegral | 19236 | 8 | — | 0260-volume.js |
| aboutValue | 19245 | 1 | — | 0260-volume.js |
| computeVolume | 19248 | 32 | — | 0260-volume.js |
| encOffer | 19283 | 9 | — | 0260-volume.js |
| computeSurface | 19294 | 71 | — | 0260-volume.js |
| encD | 19388 | 1 | — | 0260-volume.js |
| encGrid | 19390 | 5 | — | 0260-volume.js |
| encParts | 19396 | 22 | — | 0260-volume.js |
| encEdge | 19420 | 14 | — | 0260-volume.js |
| nearSimples | 19435 | 12 | — | 0260-volume.js |
| nearSimple | 19447 | 1 | — | 0260-volume.js |
| shiftSq | 19449 | 1 | — | 0260-volume.js |
| encValues | 19451 | 1 | — | 0260-volume.js |
| encRound | 19453 | 39 | — | 0260-volume.js |
| encRect | 19494 | 33 | — | 0260-volume.js |
| encSum | 19529 | 28 | — | 0260-volume.js |
| encNumeric | 19559 | 6 | — | 0260-volume.js |
| encText | 19566 | 12 | — | 0260-volume.js |
| encExpr | 19580 | 13 | — | 0260-volume.js |
| encIntegral | 19595 | 20 | — | 0260-volume.js |
| encRegion | 19618 | 34 | — | 0260-volume.js |
| computeEnclosed | 19653 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 19743 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 19744 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 19757 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 19769 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 19790 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 19792 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 19892 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 19965 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 19982 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 19982 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 19984 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 19992 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 20007 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 20015 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20021 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20056 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20066 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20078 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20162 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20168 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20177 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20256 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20258 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20267 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20292 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20323 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20389 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20409 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20422 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20433 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20434 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20440 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20498 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 20499 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 20499 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 20500 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 20501 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 20502 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 20503 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 20540 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 20554 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 20555 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 20561 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 20585 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 20594 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 20629 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 20636 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 20639 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 20646 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 20664 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 20671 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 20699 | 6 | — | 0290-3d-plot-1.js |
| viridis | 20706 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 20711 | 1 | — | 0290-3d-plot-1.js |
| build3d | 20712 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 20902 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 20915 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 20965 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 20973 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 20989 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21023 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21041 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21042 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21049 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21055 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21067 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21072 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21087 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21106 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21127 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21177 | 10 | — | 0290-3d-plot-1.js |
| labText | 21188 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21191 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21192 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21203 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21218 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21223 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21242 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21257 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21286 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21288 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21290 | 1 | — | 0290-3d-plot-1.js |
| digits | 21292 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21302 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21306 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21313 | 29 | — | 0290-3d-plot-1.js |
| digText | 21343 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21352 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21354 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21356 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21360 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21372 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21452 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21461 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21477 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21484 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 21657 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 21684 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 21713 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 21734 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 21746 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 21759 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 21772 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 21830 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 21833 | 12 | — | 0290-3d-plot-1.js |
| specRims | 21862 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 21940 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 21971 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 22012 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22057 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22064 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22070 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22079 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22084 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22090 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22091 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22092 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22096 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22097 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22098 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22106 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22158 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22182 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22239 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22269 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22302 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22326 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22333 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22392 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22399 | 177 | — | 0300-3d-plot-2.js |
| matLook | 22610 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 22629 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 22672 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 22675 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 22676 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 22678 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 22682 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 22688 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 22803 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 22852 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 22872 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 23007 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23020 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23077 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23198 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23363 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23406 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 23607 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 23628 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 23630 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 23641 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 23660 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 23691 | 1 | — | 0310-3d-plot-3.js |
| pp | 23693 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 23696 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 23703 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 23713 | 5 | — | 0310-3d-plot-3.js |
| earClip | 23720 | 32 | — | 0310-3d-plot-3.js |
| revolve | 23758 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 23798 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 23806 | 5 | — | 0310-3d-plot-3.js |
| extrude | 23813 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 23843 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 23845 | 5 | — | 0310-3d-plot-3.js |
| headPts | 23852 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 23869 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 23883 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 23958 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24073 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24143 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24172 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24225 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24250 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24309 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24321 | 251 | — | 0310-3d-plot-3.js |
| modelData | 24573 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 24577 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25364 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25377 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25398 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25429 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 25649 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 25650 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 25652 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 25661 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 25662 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 25664 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 25667 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 25668 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 25674 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 25685 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 25686 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 25699 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 25732 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 25746 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 25766 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 25789 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 25813 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 25833 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 25850 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 25855 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 25861 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 25875 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 25876 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 25893 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 25919 | 8 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 25930 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 25954 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 25967 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 25994 | 533 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 26537 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 26543 | 1 | — | 0340-solid-from-a-profile.js |
| pfRises | 26547 | 1 | — | 0340-solid-from-a-profile.js |
| pfDec | 26548 | 1 | — | 0340-solid-from-a-profile.js |
| pfFrom | 26549 | 5 | — | 0340-solid-from-a-profile.js |
| pfPoints | 26555 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 26574 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 26632 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 26636 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 26642 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 26650 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 26663 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 26868 | 50 | sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 26925 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 26928 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 26931 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 26932 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 26933 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 26959 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 26966 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 26978 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 26987 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 27007 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27030 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27036 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27040 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27059 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27097 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27141 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27175 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27177 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27178 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27184 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27186 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27198 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27211 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27223 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27234 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27253 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27266 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27288 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27295 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27307 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27312 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27357 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27385 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27400 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27448 | 247 | — | 0370-volume-from-measured-values.js |
| showSphere | 27696 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 27721 | 14 | — | 0380-user-definitions.js |
| noteNames | 27736 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 27755 | 8 | — | 0380-user-definitions.js |
| noArgument | 27764 | 1 | — | 0380-user-definitions.js |
| savedForm | 27766 | 5 | — | 0380-user-definitions.js |
| defineAgain | 27771 | 30 | — | 0380-user-definitions.js |
| renameDef | 27805 | 9 | — | 0380-user-definitions.js |
| keepSaved | 27816 | 5 | — | 0380-user-definitions.js |
| defsNow | 27822 | 4 | — | 0380-user-definitions.js |
| definitionBack | 27828 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 27844 | 1 | — | 0380-user-definitions.js |
| openDefs | 27845 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 28000 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 28008 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 28027 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28055 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28065 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28066 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 28075 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 28086 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 28096 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 28140 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28161 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28173 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28186 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28199 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28200 | 28 | — | 0400-history-search-selection.js |
| selKey | 28233 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28234 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28258 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28283 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28291 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28320 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 28328 | 12 | — | 0400-history-search-selection.js |
| selMore | 28340 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 28413 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28418 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 28430 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 28431 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 28447 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 28456 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 28486 | 12 | — | 0410-memory-keys.js |
| memDecimal | 28500 | 7 | — | 0410-memory-keys.js |
| showMemory | 28507 | 10 | — | 0410-memory-keys.js |
| memOp | 28523 | 18 | memory | 0410-memory-keys.js |
| unitNow | 28542 | 1 | — | 0410-memory-keys.js |
| memRecall | 28551 | 3 | — | 0410-memory-keys.js |
| memAdd | 28556 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_231 | 28626 | 14 | — | 0420-what-is-new.js |
| NEWS_23 | 28640 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 28657 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 28662 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 28679 | 9 | — | 0420-what-is-new.js |
| newsOlder | 28689 | 5 | — | 0420-what-is-new.js |
| CARDS | 28696 | 7 | — | 0420-what-is-new.js |
| tryTextbook | 28704 | 5 | — | 0420-what-is-new.js |
| closeNews | 28711 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 28712 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 28756 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 28779 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 28780 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 28783 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 28794 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 28796 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 28825 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 28835 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 28840 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 28849 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 28899 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 28901 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 28917 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 28927 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 28937 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 28945 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 28947 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 28968 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 28990 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 29008 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 29017 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 29034 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 29037 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 29043 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 29052 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 29062 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 29073 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29098 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29102 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29109 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29130 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29131 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29145 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29151 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29157 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29172 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29276 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29283 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 29311 | 4 | — | 0440-everyday-calculations.js |
| readBox | 29317 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 29326 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 29333 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 29340 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 29342 | 1 | — | 0440-everyday-calculations.js |
| decOf | 29348 | 3 | — | 0440-everyday-calculations.js |
| decShown | 29353 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 29358 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 29359 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 29360 | 7 | — | 0440-everyday-calculations.js |
| numBox | 29369 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 29374 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 29385 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 29392 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 29416 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 29419 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 29436 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 29467 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 29474 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 29477 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 29480 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 29484 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 29495 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 29514 | 220 | — | 0440-everyday-calculations.js |
| showTable | 29736 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 29753 | 1 | — | 0440-everyday-calculations.js |
| csvText | 29755 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 29763 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 29767 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 29774 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 29783 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 29790 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 29797 | 14 | — | 0440-everyday-calculations.js |
| ROUNDING | 29820 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 29821 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 29825 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 29837 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 29851 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 29913 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 29946 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 30033 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 30046 | 32 | — | 0440-everyday-calculations.js |
| fxOf | 30083 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 30085 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30087 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30090 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30097 | 1 | — | 0440-everyday-calculations.js |
| grown | 30100 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30102 | 76 | — | 0440-everyday-calculations.js |
| yearLabel | 30181 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30183 | 33 | — | 0440-everyday-calculations.js |
| investLine | 30222 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 30229 | 1 | — | 0445-everyday-calculations-2.js |
| money | 30231 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 30232 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 30234 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 30234 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 30236 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 30238 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 30241 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 30245 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 30245 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 30247 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 30248 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 30249 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 30251 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 30253 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 30266 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 30270 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 30271 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 30275 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 30334 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 30344 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 30354 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 30452 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 30526 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 30575 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 30652 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 30696 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 30706 | 56 | — | 0445-everyday-calculations-2.js |
| eraOf | 30766 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 30773 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 30775 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 30795 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 30796 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 30797 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 30799 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 30802 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 30803 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 30849 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 30864 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 30868 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 30874 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 30880 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 30927 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 30943 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 30945 | 5 | — | 0460-statistics-1.js |
| statNum | 30951 | 12 | — | 0460-statistics-1.js |
| statNumAll | 30966 | 5 | — | 0460-statistics-1.js |
| statVal | 30975 | 4 | — | 0460-statistics-1.js |
| statPlain | 30987 | 3 | — | 0460-statistics-1.js |
| statTextTo | 30998 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 31010 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 31022 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 31035 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 31042 | 4 | — | 0460-statistics-1.js |
| statMedian | 31052 | 1 | — | 0460-statistics-1.js |
| statSum | 31056 | 5 | — | 0460-statistics-1.js |
| statOne | 31062 | 17 | — | 0460-statistics-1.js |
| allSame | 31082 | 1 | — | 0460-statistics-1.js |
| statLine | 31085 | 17 | — | 0460-statistics-1.js |
| statR2 | 31104 | 10 | — | 0460-statistics-1.js |
| statModels | 31115 | 107 | — | 0460-statistics-1.js |
| NOTE_EX | 31235 | 5 | — | 0460-statistics-1.js |
| noteAmount | 31249 | 1 | — | 0460-statistics-1.js |
| notePut | 31250 | 1 | — | 0460-statistics-1.js |
| noteSum | 31251 | 1 | — | 0460-statistics-1.js |
| noteExpand | 31252 | 21 | — | 0460-statistics-1.js |
| slipKey | 31301 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 31303 | 155 | — | 0460-statistics-1.js |
| importDecode | 31473 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 31491 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 31512 | 7 | — | 0460-statistics-1.js |
| importParse | 31520 | 33 | — | 0460-statistics-1.js |
| importFailText | 31553 | 11 | — | 0460-statistics-1.js |
| messageSheet | 31566 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 31581 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 31657 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 31681 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 31687 | 2 | — | 0460-statistics-1.js |
| noteWord | 31691 | 1 | — | 0460-statistics-1.js |
| noteUses | 31693 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 31707 | 684 | statImport | 0460-statistics-1.js |
| statLgamma | 32396 | 9 | — | 0470-statistics-2.js |
| DISTS | 32406 | 7 | — | 0470-statistics-2.js |
| distCheck | 32415 | 7 | — | 0470-statistics-2.js |
| distPdf | 32423 | 14 | — | 0470-statistics-2.js |
| distMoments | 32458 | 7 | — | 0470-statistics-2.js |
| distRange | 32465 | 8 | — | 0470-statistics-2.js |
| distExpr | 32479 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 32496 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 32539 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 32567 | 15 | — | 0470-statistics-2.js |
| niceTicks | 32583 | 8 | — | 0470-statistics-2.js |
| tickNum | 32591 | 1 | — | 0470-statistics-2.js |
| binStep | 32595 | 10 | — | 0470-statistics-2.js |
| statPoly | 32606 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 32627 | 1 | — | 0470-statistics-2.js |
| fitLocked | 32629 | 1 | — | 0470-statistics-2.js |
| statsNow | 32635 | 1 | — | 0470-statistics-2.js |
| statsWith | 32642 | 7 | — | 0470-statistics-2.js |
| statOneDec | 32654 | 20 | — | 0470-statistics-2.js |
| statSqrt | 32677 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 32691 | 747 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 33442 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 33448 | 5 | — | 0470-statistics-2.js |
| unitKind | 33463 | 1 | — | 0470-statistics-2.js |
| convUnits | 33466 | 1 | — | 0470-statistics-2.js |
| unitShort | 33468 | 1 | — | 0470-statistics-2.js |
| unitName | 33470 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 33472 | 1 | — | 0470-statistics-2.js |
| unitKindName | 33473 | 1 | — | 0470-statistics-2.js |
| unitGroup | 33475 | 1 | — | 0470-statistics-2.js |
| unitBeside | 33477 | 4 | — | 0470-statistics-2.js |
| plainText | 33487 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 33489 | 6 | — | 0470-statistics-2.js |
| currencySign | 33496 | 6 | — | 0470-statistics-2.js |
| unitFlag | 33503 | 1 | — | 0470-statistics-2.js |
| usualUnits | 33505 | 2 | — | 0470-statistics-2.js |
| lastUnits | 33508 | 1 | — | 0470-statistics-2.js |
| unitParts | 33510 | 12 | — | 0470-statistics-2.js |
| unitWords | 33523 | 1 | — | 0470-statistics-2.js |
| unitFind | 33525 | 21 | — | 0470-statistics-2.js |
| pickUnit | 33547 | 33 | — | 0470-statistics-2.js |
| openConverter | 33582 | 5 | — | 0470-statistics-2.js |
| convertPane | 33594 | 6 | — | 0470-statistics-2.js |
| buildConverter | 33601 | 255 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 34062 | 1 | — | 0480-tools-1.js |
| toolMatches | 34063 | 6 | — | 0480-tools-1.js |
| toolTexts | 34074 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 34087 | 1 | — | 0480-tools-1.js |
| loadIT0 | 34096 | 4 | — | 0480-tools-1.js |
| toolMoment | 34105 | 1 | — | 0480-tools-1.js |
| toolCopy | 34106 | 1 | — | 0480-tools-1.js |
| toolKeep | 34107 | 1 | — | 0480-tools-1.js |
| toolMemo | 34109 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 34110 | 1 | — | 0480-tools-1.js |
| itApi | 34111 | 8 | — | 0480-tools-1.js |
| loadCAD | 34120 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 34126 | 4 | — | 0480-tools-1.js |
| cadApi | 34130 | 12 | — | 0480-tools-1.js |
| openCAD | 34142 | 4 | — | 0480-tools-1.js |
| pickCad | 34148 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 34173 | 8 | — | 0480-tools-1.js |
| cadArrived | 34181 | 26 | — | 0480-tools-1.js |
| loadAR | 34208 | 1 | — | 0480-tools-1.js |
| loadAR0 | 34211 | 4 | — | 0480-tools-1.js |
| arApi | 34217 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 34224 | 3 | — | 0480-tools-1.js |
| loadTech | 34230 | 4 | — | 0480-tools-1.js |
| jsonOf | 34234 | 1 | — | 0480-tools-1.js |
| techApi | 34235 | 23 | — | 0480-tools-1.js |
| openTech | 34258 | 3 | — | 0480-tools-1.js |
| openToolLine | 34262 | 1 | — | 0480-tools-1.js |
| itKindOf | 34267 | 17 | — | 0480-tools-1.js |
| itWork | 34284 | 4 | — | 0480-tools-1.js |
| itPreview | 34289 | 8 | — | 0480-tools-1.js |
| itCommit | 34298 | 13 | — | 0480-tools-1.js |
| updateItBand | 34314 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 34330 | 3 | — | 0480-tools-1.js |
| useTool | 34333 | 11 | — | 0480-tools-1.js |
| toolRow | 34344 | 5 | — | 0480-tools-1.js |
| openTools | 34349 | 57 | — | 0480-tools-1.js |
| PH_CATS | 34415 | 2 | — | 0480-tools-1.js |
| PV | 34418 | 23 | — | 0480-tools-1.js |
| PHYS | 34443 | 146 | — | 0480-tools-1.js |
| sigDigits | 34590 | 8 | — | 0480-tools-1.js |
| sigRound | 34602 | 16 | — | 0480-tools-1.js |
| unitShow | 34619 | 1 | — | 0480-tools-1.js |
| supNum | 34620 | 1 | — | 0480-tools-1.js |
| unitDim | 34623 | 8 | — | 0480-tools-1.js |
| closedExpr | 34634 | 1 | — | 0480-tools-1.js |
| physValue | 34635 | 16 | — | 0480-tools-1.js |
| physParse | 34652 | 6 | — | 0480-tools-1.js |
| physAsk | 34671 | 1 | — | 0480-tools-1.js |
| physGate | 34673 | 21 | — | 0480-tools-1.js |
| physSolve | 34694 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 34746 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 34943 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 34944 | 1 | — | 0480-tools-1.js |
| prRng | 34947 | 5 | — | 0480-tools-1.js |
| prGcd | 34952 | 1 | — | 0480-tools-1.js |
| prQ | 34953 | 1 | — | 0480-tools-1.js |
| prQtext | 34954 | 1 | — | 0480-tools-1.js |
| prPoly | 34957 | 9 | — | 0480-tools-1.js |
| prMake | 34967 | 75 | — | 0480-tools-1.js |
| prSteps | 35043 | 1 | — | 0480-tools-1.js |
| prAsk | 35044 | 6 | — | 0480-tools-1.js |
| prAnswer | 35051 | 8 | — | 0480-tools-1.js |
| prParts | 35060 | 7 | — | 0480-tools-1.js |
| prJudge | 35068 | 23 | — | 0480-tools-1.js |
| prHint | 35092 | 11 | — | 0480-tools-1.js |
| prRedo | 35103 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 35104 | 1 | — | 0480-tools-1.js |
| prRedoDel | 35105 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 35109 | 2 | — | 0480-tools-1.js |
| prIsIT | 35111 | 1 | — | 0480-tools-1.js |
| prSub | 35112 | 1 | — | 0480-tools-1.js |
| prGroup4 | 35113 | 1 | — | 0480-tools-1.js |
| prMakeIT | 35114 | 76 | — | 0480-tools-1.js |
| prAskIT | 35190 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 35216 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 35228 | 18 | — | 0480-tools-1.js |
| prHintIT | 35247 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 35275 | 32 | — | 0480-tools-1.js |
| itGoName | 35423 | 6 | — | 0490-tools-2.js |
| itGo | 35429 | 4 | — | 0490-tools-2.js |
| itIndexInto | 35434 | 23 | — | 0490-tools-2.js |
| openITIndex | 35457 | 12 | — | 0490-tools-2.js |
| prPrintPage | 35471 | 13 | — | 0490-tools-2.js |
| prPrint | 35484 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 35494 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 35604 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 35688 | 1 | — | 0490-tools-2.js |
| cardOf | 35697 | 1 | — | 0490-tools-2.js |
| levelName | 35698 | 1 | — | 0490-tools-2.js |
| openLearn | 35699 | 30 | — | 0490-tools-2.js |
| cardGraph | 35730 | 37 | — | 0490-tools-2.js |
| cardExample | 35771 | 18 | — | 0490-tools-2.js |
| cardSection | 35789 | 1 | — | 0490-tools-2.js |
| symLearned | 35806 | 1 | — | 0490-tools-2.js |
| symDictInto | 35807 | 25 | — | 0490-tools-2.js |
| symExample | 35836 | 7 | — | 0490-tools-2.js |
| symSlider | 35844 | 28 | — | 0490-tools-2.js |
| openSymCard | 35873 | 25 | — | 0490-tools-2.js |
| openSymPractice | 35900 | 33 | — | 0490-tools-2.js |
| openCard | 35934 | 34 | — | 0490-tools-2.js |
| autoArgs | 35969 | 1 | — | 0490-tools-2.js |
| openAutoCard | 35970 | 27 | — | 0490-tools-2.js |
| keyWhere | 36001 | 8 | — | 0490-tools-2.js |
| howShown | 36009 | 1 | — | 0490-tools-2.js |
| howGo | 36010 | 1 | — | 0490-tools-2.js |
| howRow | 36011 | 9 | — | 0490-tools-2.js |
| cardForLine | 36021 | 24 | — | 0490-tools-2.js |
| cardKeys | 36046 | 1 | — | 0490-tools-2.js |
| cardHow | 36051 | 7 | — | 0490-tools-2.js |
| lsE | 36059 | 1 | — | 0490-tools-2.js |
| lsS | 36060 | 1 | — | 0490-tools-2.js |
| ownText | 36062 | 1 | — | 0490-tools-2.js |
| lessonFill | 36073 | 10 | — | 0490-tools-2.js |
| prHow | 36085 | 1 | — | 0490-tools-2.js |
| unitSheet | 36088 | 10 | — | 0490-tools-2.js |
| newestLine | 36101 | 1 | — | 0490-tools-2.js |
| openToolId | 36102 | 1 | — | 0490-tools-2.js |
| open3dTry | 36103 | 7 | — | 0490-tools-2.js |
| needLine | 36110 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 36111 | 36 | — | 0490-tools-2.js |
| openAppCard | 36147 | 9 | — | 0490-tools-2.js |
| ownFormulas | 36166 | 4 | — | 0490-tools-2.js |
| openAreaTool | 36171 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 36179 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 36191 | 8 | — | 0500-lists.js |
| openLists | 36199 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 36223 | 2 | — | 0510-result-actions.js |
| copyActs | 36225 | 1 | — | 0510-result-actions.js |
| valueSheet | 36226 | 6 | — | 0510-result-actions.js |
| resultSheet | 36240 | 11 | — | 0510-result-actions.js |
| shownToEngine | 36253 | 7 | — | 0510-result-actions.js |
| keepResult | 36268 | 8 | — | 0510-result-actions.js |
| keepResultLine | 36278 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 36454 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 36662 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 36704 | 1 | — | 0520-settings.js |
| updateChips | 36705 | 12 | — | 0520-settings.js |
| fitBar | 36725 | 6 | — | 0520-settings.js |
| fitEntry | 36750 | 27 | — | 0520-settings.js |
| fieldInSight | 36779 | 6 | — | 0520-settings.js |
| setPrecisionNow | 36789 | 10 | — | 0520-settings.js |
| precisionOther | 36800 | 6 | — | 0520-settings.js |
| cycle | 36806 | 7 | — | 0520-settings.js |
| quickNow | 36817 | 1 | — | 0520-settings.js |
| quickSheet | 36818 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 36840 | 6 | — | 0520-settings.js |
| saveSettings | 36851 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 36869 | 5 | — | 0530-about.js |
| shareApp | 36875 | 6 | — | 0530-about.js |
| sendFeedback | 36883 | 9 | — | 0530-about.js |
| openAbout | 36892 | 51 | — | 0530-about.js |
| loadLicenses | 36944 | 10 | — | 0530-about.js |
| openLicenses | 36954 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 36983 | 1 | — | 0540-pro.js |
| proPrompt | 36989 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 37026 | 5 | — | 0540-pro.js |
| openTerms | 37034 | 1 | — | 0540-pro.js |
| cautionLine | 37040 | 4 | — | 0540-pro.js |
| joinSentences | 37045 | 4 | — | 0540-pro.js |
| PRO_FIXED | 37050 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 37062 | 1 | — | 0540-pro.js |
| PRO_LINE | 37064 | 24 | — | 0540-pro.js |
| PRO_INFO | 37089 | 32 | — | 0540-pro.js |
| proFeatures | 37125 | 7 | — | 0540-pro.js |
| proIco | 37155 | 6 | — | 0540-pro.js |
| freeFeatures | 37162 | 6 | — | 0540-pro.js |
| openPro | 37168 | 7 | — | 0540-pro.js |
| proStrip | 37179 | 18 | — | 0540-pro.js |
| fillPro | 37197 | 78 | — | 0540-pro.js |
| buyPro | 37275 | 4 | — | 0540-pro.js |
| restorePro | 37279 | 5 | — | 0540-pro.js |
| proChanged | 37285 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 37301 | 30 | — | 0550-export.js |
| plainNumber | 37336 | 4 | — | 0550-export.js |
| clearHistImport | 37348 | 4 | histImport | 0550-export.js |
| importHistory | 37352 | 6 | histImport | 0550-export.js |
| csvContext | 37373 | 6 | — | 0550-export.js |
| readContext | 37379 | 13 | — | 0550-export.js |
| mapSnapshot | 37392 | 1 | — | 0550-export.js |
| fitFormOk | 37397 | 1 | — | 0550-export.js |
| histArith | 37398 | 1 | — | 0550-export.js |
| histValueOk | 37399 | 1 | — | 0550-export.js |
| saysExact | 37402 | 1 | — | 0550-export.js |
| keptValueOk | 37403 | 1 | — | 0550-export.js |
| histDec | 37411 | 1 | — | 0550-export.js |
| histKindCell | 37419 | 1 | — | 0550-export.js |
| histValueCell | 37427 | 1 | — | 0550-export.js |
| histSolFits | 37430 | 9 | — | 0550-export.js |
| histValueFits | 37442 | 21 | — | 0550-export.js |
| histToolFromFile | 37467 | 15 | — | 0550-export.js |
| exprForm | 37486 | 1 | — | 0550-export.js |
| histKeyExpr | 37487 | 1 | — | 0550-export.js |
| histFromComma | 37489 | 7 | — | 0550-export.js |
| histFromFile | 37500 | 6 | — | 0550-export.js |
| histExprFromFile | 37509 | 4 | — | 0550-export.js |
| histMinute | 37515 | 1 | — | 0550-export.js |
| histFileSame | 37528 | 23 | — | 0550-export.js |
| histAnswerKey | 37554 | 6 | — | 0550-export.js |
| histSameLine | 37563 | 2 | — | 0550-export.js |
| renumberRead | 37569 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 37584 | 6 | — | 0550-export.js |
| parseHistoryFile | 37591 | 94 | — | 0550-export.js |
| histCsvKey | 37710 | 1 | — | 0550-export.js |
| readHistoryFile | 37719 | 85 | histPinned | 0550-export.js |
| historyFileText | 37808 | 1 | — | 0550-export.js |
| exportHistory | 37811 | 18 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 37835 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 37840 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 37848 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 37858 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 37864 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 37873 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 37891 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 37921 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 37944 | 7 | — | 0560-quick-ways-into-the.js |
| saveText | 37956 | 11 | savingWhat | 0560-quick-ways-into-the.js |
| fileSaved | 37967 | 15 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 38005 | 7 | — | 0570-back-pause.js |
| resetKeys | 38016 | 5 | — | 0570-back-pause.js |
| resetSheet | 38021 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 38046 | 12 | — | 0570-back-pause.js |
| undoReady | 38060 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 38064 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 38066 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 38069 | 7 | — | 0570-back-pause.js |
| resetAll | 38076 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 38106 | 5 | — | 0570-back-pause.js |
| putBackDefs | 38115 | 23 | — | 0570-back-pause.js |
| defsOf | 38138 | 1 | — | 0570-back-pause.js |
| namesGone | 38140 | 10 | — | 0570-back-pause.js |
| putBackLater | 38153 | 7 | — | 0570-back-pause.js |
| lostSheet | 38162 | 10 | — | 0570-back-pause.js |
| resetUndo | 38172 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 38233 | 7 | — | 0570-back-pause.js |
| backupPartOf | 38242 | 4 | — | 0570-back-pause.js |
| plainObj | 38246 | 1 | — | 0570-back-pause.js |
| keptInner | 38248 | 1 | — | 0570-back-pause.js |
| nameOk | 38250 | 1 | — | 0570-back-pause.js |
| textOk | 38251 | 1 | — | 0570-back-pause.js |
| defVarOk | 38252 | 1 | — | 0570-back-pause.js |
| defFuncOk | 38253 | 1 | — | 0570-back-pause.js |
| symIdsOk | 38256 | 2 | — | 0570-back-pause.js |
| backupValue | 38259 | 57 | — | 0570-back-pause.js |
| backupCheck | 38319 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 38368 | 4 | — | 0570-back-pause.js |
| utf8Size | 38393 | 10 | — | 0570-back-pause.js |
| megabytes | 38403 | 1 | — | 0570-back-pause.js |
| groupedInt | 38404 | 1 | — | 0570-back-pause.js |
| backupOver | 38406 | 35 | — | 0570-back-pause.js |
| backupData | 38442 | 24 | — | 0570-back-pause.js |
| backupExport | 38466 | 31 | — | 0570-back-pause.js |
| backupSaved | 38498 | 12 | — | 0570-back-pause.js |
| backupImportPick | 38512 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 38530 | 13 | — | 0570-back-pause.js |
| backupArrived | 38544 | 7 | — | 0570-back-pause.js |
| backupSheet | 38552 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 38582 | 1 | — | 0570-back-pause.js |
| defineEach | 38584 | 13 | — | 0570-back-pause.js |
| backupApply | 38597 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 38648 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 38649 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 38682 | 3 | — | 0580-boot.js |
| activeSkin | 38685 | 1 | — | 0580-boot.js |
| skinFace | 38687 | 6 | — | 0580-boot.js |
| openSettingAt | 38694 | 8 | — | 0580-boot.js |
| openThemes | 38703 | 5 | — | 0580-boot.js |
| closeSkinTip | 38713 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 38714 | 21 | skinTip | 0580-boot.js |
| tellBars | 38738 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 38748 | 7 | — | 0580-boot.js |
| addKeyHint | 38756 | 4 | — | 0580-boot.js |
| syncKeyHints | 38760 | 6 | — | 0580-boot.js |
| fitKeyHints | 38768 | 13 | — | 0580-boot.js |
| applyTheme | 38782 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 38813 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 38838 | 19 | — | 0580-boot.js |
| chooseLanguage | 38860 | 5 | — | 0580-boot.js |
| langAutoLabel | 38866 | 5 | — | 0580-boot.js |
| langAutoNote | 38871 | 1 | — | 0580-boot.js |
| setLanguage | 38872 | 25 | — | 0580-boot.js |
| boot | 38921 | 29 | — | 0580-boot.js |
| startupMark | 38955 | 8 | — | 0580-boot.js |
| startEngine | 38963 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
