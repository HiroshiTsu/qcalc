# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 39,224、ページの関数の一番上の関数 1,803、共有の変数（let）123。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 24759 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 32884 | 747 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 31921 | 684 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 26179 | 533 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5763 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 33798 | 255 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| modelOverlay | 24503 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 27633 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 29731 | 220 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 14828 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 36652 | 208 | settings | 0520-settings.js |
| curveSolidShape | 18205 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 26848 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23588 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9732 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 20894 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 34944 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22581 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21666 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18428 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 12247 | 161 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| liquidMesh | 23380 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 31517 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 28062 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 18992 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 34640 | 146 | tools | 0480-tools-1.js |
| revShells | 17684 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 17948 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5069 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15532 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12417 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1874 | 7 | 10 | addToolLine, commitWork, keepResultLine, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2869 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| histNo | 1696 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11474 | 40 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1881 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2374 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 28243 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8847 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2836 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 28356 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 31793 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1878 | 57 | 2 | keepLine, releaseKept |
| histSel | 1856 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1883 | 8 | 2 | liveCell, liveCellOff |
| page | 2165 | 8 | 2 | setPage, settingsChanged |
| sugData | 13578 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1858 | 5 | 2 | memAdd, memOp |
| backupTip | 38845 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1856 | 4 | 2 | closeNews, showNews |
| fromBand | 1884 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5692 | 4 | 2 | commit, commitWork |
| ansLater | 569 | 3 | 2 | ansAgain, ansBack |
| committing | 5692 | 3 | 2 | commit, commitWork |
| skinTip | 38910 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 347 | 2 | 2 | hideToast, toast |
| histQuery | 1856 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1883 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1954 | 2 | 2 | autoFold, foldKeys |
| refitT | 852 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 936 | 1 | 2 | openSettings, saveSettings |
| livePending | 1882 | 1 | 2 | exprChanged, showPreview |
| previewAgain | 3616 | 1 | 2 | runPreview, stopPreview |
| commitWaiting | 5692 | 1 | 2 | commitWork, startEngine |
| nextOpts | 12906 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13578 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 37543 | 1 | 2 | clearHistImport, importHistory |
| savingWhat | 38153 | 1 | 2 | fileSaved, saveText |
| S | 901 | 81 | 1 | openSettings |
| NF | 968 | 46 | 1 | applyNumFmt |
| commaMode | 968 | 30 | 1 | applyNumFmt |
| engineReady | 3616 | 11 | 1 | startEngine |
| ansNos | 1714 | 10 | 1 | setAnsNos |
| PRO | 1256 | 6 | 1 | proChanged |
| dualKeys | 2374 | 6 | 1 | applyDualKeys |
| keysFolded | 2418 | 6 | 1 | foldKeys |
| rpnKeys | 2329 | 5 | 1 | buildKeypad |
| histTouching | 1897 | 4 | 1 | histTouchEnd |
| digitsSeen | 29153 | 4 | 1 | digitsMark |
| histReveal | 1887 | 3 | 1 | revealHistLine |
| pinch | 2014 | 3 | 1 | bindPinch |
| engineName | 37057 | 3 | 1 | startEngine |
| ansFromPage | 579 | 2 | 1 | setAnsFromPage |
| liveRes | 1882 | 2 | 1 | showPreview |
| progEl | 2546 | 2 | 1 | progBand |
| rpnEl | 2746 | 2 | 1 | rpnPaint |
| previewTimer | 3616 | 2 | 1 | exprChanged |
| busyTimer | 5692 | 2 | 1 | commitWork |
| flashTimer | 6056 | 2 | 1 | flashRecorded |
| iRad | 15943 | 2 | 1 | computeCurveSolid |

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
| textMax | 830 | 1 | — | 0040-settings.js |
| clampText | 831 | 1 | — | 0040-settings.js |
| textFactor | 832 | 1 | — | 0040-settings.js |
| textScale | 833 | 1 | — | 0040-settings.js |
| histScale | 834 | 1 | — | 0040-settings.js |
| wrapMode | 842 | 1 | — | 0040-settings.js |
| wrapChars | 843 | 1 | — | 0040-settings.js |
| applyWrap | 844 | 5 | — | 0040-settings.js |
| applyTextSize | 853 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 869 | 5 | refitT | 0040-settings.js |
| setTextFactor | 876 | 8 | — | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 950 | 4 | — | 0050-number-format.js |
| localeFormat | 957 | 11 | — | 0050-number-format.js |
| groupLike | 975 | 14 | — | 0050-number-format.js |
| applyNumFmt | 990 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 1029 | 14 | — | 0050-number-format.js |
| isDigit | 1043 | 1 | — | 0050-number-format.js |
| dotInComma | 1045 | 1 | — | 0050-number-format.js |
| ungroupDots | 1051 | 5 | — | 0050-number-format.js |
| unApart | 1059 | 1 | — | 0050-number-format.js |
| toInternal | 1060 | 12 | — | 0050-number-format.js |
| basedPoint | 1073 | 1 | — | 0050-number-format.js |
| toDisplay | 1078 | 1 | — | 0050-number-format.js |
| answerDisplay | 1080 | 1 | — | 0050-number-format.js |
| withSigns | 1081 | 7 | — | 0050-number-format.js |
| displayed | 1088 | 8 | — | 0050-number-format.js |
| mathSource | 1113 | 13 | — | 0050-number-format.js |
| commaMath | 1127 | 17 | — | 0050-number-format.js |
| decSign | 1145 | 1 | — | 0050-number-format.js |
| digitSpaces | 1157 | 27 | — | 0050-number-format.js |
| groupedRun | 1187 | 11 | — | 0050-number-format.js |
| barsProblem | 1201 | 5 | — | 0050-number-format.js |
| formatProblem | 1207 | 37 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1257 | 8 | — | 0060-pro.js |
| proOffered | 1265 | 1 | — | 0060-pro.js |
| hasPro | 1266 | 1 | — | 0060-pro.js |
| proGate | 1337 | 6 | — | 0060-pro.js |
| maxPrecision | 1343 | 1 | — | 0060-pro.js |
| try3dLeft | 1353 | 4 | — | 0060-pro.js |
| can3d | 1357 | 1 | — | 0060-pro.js |
| may3d | 1359 | 1 | — | 0060-pro.js |
| open3dOk | 1361 | 6 | — | 0060-pro.js |
| startTry3d | 1367 | 6 | — | 0060-pro.js |
| endTry3d | 1374 | 7 | — | 0060-pro.js |
| showTry3d | 1381 | 1 | — | 0060-pro.js |
| trycadLeft | 1386 | 1 | — | 0060-pro.js |
| trycadMark | 1390 | 1 | — | 0060-pro.js |
| trycadWasOn | 1391 | 1 | — | 0060-pro.js |
| cadOk | 1392 | 12 | — | 0060-pro.js |
| endTrycad | 1404 | 6 | — | 0060-pro.js |
| left3d | 1412 | 6 | — | 0060-pro.js |
| reviewApi | 1442 | 4 | — | 0060-pro.js |
| reviewRec | 1446 | 1 | — | 0060-pro.js |
| installTime | 1454 | 6 | — | 0060-pro.js |
| reviewWhy | 1461 | 22 | — | 0060-pro.js |
| reviewMoment | 1484 | 6 | — | 0060-pro.js |
| askReview | 1490 | 6 | — | 0060-pro.js |
| reviewNote | 1496 | 1 | — | 0060-pro.js |
| noteUse | 1502 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1507 | 9 | — | 0060-pro.js |
| reviewDone | 1517 | 7 | — | 0060-pro.js |
| decimalsOnly | 1531 | 1 | — | 0060-pro.js |
| withFraction | 1533 | 1 | — | 0060-pro.js |
| optsFor | 1534 | 4 | — | 0060-pro.js |
| addNotes | 1541 | 4 | — | 0060-pro.js |
| exactBeside | 1548 | 4 | — | 0060-pro.js |
| plainerForms | 1552 | 18 | — | 0060-pro.js |
| engineOpts | 1570 | 7 | — | 0060-pro.js |
| timeLimit | 1601 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1619 | 14 | — | 0070-history.js |
| histLineCheck | 1661 | 16 | — | 0070-history.js |
| validAnsNo | 1677 | 1 | — | 0070-history.js |
| histNoOf | 1695 | 1 | — | 0070-history.js |
| numberLines | 1698 | 6 | histNo | 0070-history.js |
| ansSkip | 1713 | 1 | — | 0070-history.js |
| setAnsNos | 1722 | 4 | ansNos | 0070-history.js |
| ansOf | 1728 | 13 | — | 0070-history.js |
| ansFollowHistory | 1743 | 9 | — | 0070-history.js |
| ansOfNow | 1753 | 7 | — | 0070-history.js |
| keepAsAns | 1762 | 15 | — | 0070-history.js |
| ansAgain | 1777 | 22 | ansLater | 0070-history.js |
| ansNowIndex | 1800 | 6 | — | 0070-history.js |
| ansNowAt | 1807 | 6 | — | 0070-history.js |
| toAsk | 1828 | 1 | — | 0070-history.js |
| askUses | 1829 | 16 | — | 0070-history.js |
| saveHistoryNow | 1846 | 1 | — | 0070-history.js |
| trimHistory | 1849 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1908 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1914 | 1 | — | 0080-elements-1.js |
| histUser | 1915 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1916 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1942 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1957 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1968 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1990 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1996 | 5 | — | 0080-elements-1.js |
| pinchBusy | 2015 | 1 | — | 0080-elements-1.js |
| pinchApply | 2018 | 9 | — | 0080-elements-1.js |
| freezeLong | 2031 | 9 | — | 0080-elements-1.js |
| thawLong | 2040 | 1 | — | 0080-elements-1.js |
| bindPinch | 2041 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 2151 | 1 | — | 0080-elements-1.js |
| makeKey | 2190 | 46 | — | 0080-elements-1.js |
| bindPress | 2239 | 25 | — | 0080-elements-1.js |
| openVarPop | 2267 | 12 | — | 0080-elements-1.js |
| placeVarPop | 2279 | 6 | — | 0080-elements-1.js |
| closeVarPop | 2285 | 1 | — | 0080-elements-1.js |
| symPage | 2289 | 23 | — | 0080-elements-1.js |
| symFields | 2313 | 12 | — | 0080-elements-1.js |
| buildKeypad | 2330 | 39 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2376 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2399 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2400 | 12 | — | 0080-elements-1.js |
| foldKeys | 2419 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2435 | 35 | — | 0080-elements-1.js |
| setPage | 2470 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2483 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2496 | 9 | — | 0080-elements-1.js |
| progOn | 2516 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2517 | 4 | — | 0080-elements-1.js |
| progType | 2522 | 7 | — | 0080-elements-1.js |
| progInt | 2530 | 5 | — | 0080-elements-1.js |
| progParts | 2535 | 11 | — | 0080-elements-1.js |
| progBand | 2547 | 10 | progEl | 0080-elements-1.js |
| progSave | 2557 | 1 | — | 0080-elements-1.js |
| rpnClean | 2573 | 10 | — | 0080-elements-1.js |
| rpnItem | 2584 | 8 | — | 0080-elements-1.js |
| rpnLine | 2593 | 1 | — | 0080-elements-1.js |
| rpnFill | 2595 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2602 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2609 | 1 | — | 0080-elements-1.js |
| rpnSave | 2611 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2612 | 1 | — | 0080-elements-1.js |
| rpnKey | 2616 | 7 | — | 0080-elements-1.js |
| rpnArg | 2626 | 14 | — | 0080-elements-1.js |
| rpnWork | 2643 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2653 | 1 | — | 0080-elements-1.js |
| rpnTake | 2654 | 16 | — | 0080-elements-1.js |
| rpnOp | 2670 | 25 | — | 0080-elements-1.js |
| rpnEnter | 2695 | 11 | — | 0080-elements-1.js |
| rpnSwap | 2706 | 11 | — | 0080-elements-1.js |
| rpnDrop | 2717 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2723 | 7 | — | 0080-elements-1.js |
| rpnShown | 2734 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2747 | 29 | rpnEl | 0080-elements-1.js |
| fitRpn | 2776 | 1 | — | 0080-elements-1.js |
| openProgKeys | 2779 | 6 | — | 0080-elements-1.js |
| progRefresh | 2786 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2791 | 37 | — | 0080-elements-1.js |
| offerUndo | 2837 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2842 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2860 | 6 | — | 0080-elements-1.js |
| nfOpts | 2870 | 1 | — | 0080-elements-1.js |
| tgt | 2874 | 1 | — | 0080-elements-1.js |
| boxed | 2874 | 1 | — | 0080-elements-1.js |
| targetChanged | 2877 | 1 | — | 0080-elements-1.js |
| boxSelected | 2879 | 1 | — | 0080-elements-1.js |
| stepOver | 2881 | 1 | — | 0080-elements-1.js |
| insert | 2882 | 34 | — | 0080-elements-1.js |
| naturalKey | 2921 | 17 | — | 0080-elements-1.js |
| naturalMove | 2940 | 11 | — | 0080-elements-1.js |
| mlOn | 2959 | 1 | — | 0080-elements-1.js |
| mlSetup | 2970 | 31 | — | 0080-elements-1.js |
| mlTakeFocus | 3001 | 1 | — | 0080-elements-1.js |
| mlDrawn | 3003 | 1 | — | 0080-elements-1.js |
| mlFromField | 3007 | 22 | — | 0080-elements-1.js |
| mlPlain | 3029 | 5 | — | 0080-elements-1.js |
| mlChanged | 3036 | 9 | — | 0080-elements-1.js |
| mlText | 3045 | 1 | — | 0080-elements-1.js |
| mlKeyboard | 3046 | 2 | — | 0080-elements-1.js |
| mlWords | 3049 | 5 | — | 0080-elements-1.js |
| mlInsert | 3055 | 14 | — | 0080-elements-1.js |
| mlAction | 3070 | 8 | — | 0080-elements-1.js |
| action | 3078 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 3168 | 13 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3287 | 14 | — | 0080-elements-1.js |
| autosize | 3301 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3323 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3330 | 15 | — | 0080-elements-1.js |
| revealX | 3345 | 15 | — | 0080-elements-1.js |
| fitKeyTabs | 3368 | 20 | — | 0085-key-tabs-fit.js |
| lowScreen | 3403 | 1 | — | 0085-key-tabs-fit.js |
| fitLowKeys | 3404 | 19 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3440 | 1 | — | 0086-key-modes.js |
| kmParen | 3442 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3448 | 5 | — | 0086-key-modes.js |
| kmBuild | 3453 | 12 | — | 0086-key-modes.js |
| firstModes | 3466 | 5 | — | 0086-key-modes.js |
| kmTitle | 3471 | 1 | — | 0086-key-modes.js |
| kmChoose | 3472 | 5 | — | 0086-key-modes.js |
| kmSet | 3477 | 4 | — | 0086-key-modes.js |
| kmSync | 3482 | 23 | — | 0086-key-modes.js |
| kmLeave | 3506 | 1 | — | 0086-key-modes.js |
| focusExpr | 3507 | 11 | — | 0090-elements-2.js |
| normalizeJa | 3521 | 9 | — | 0090-elements-2.js |
| normalizeExpr | 3540 | 9 | — | 0090-elements-2.js |
| givenExpr | 3556 | 31 | — | 0090-elements-2.js |
| stopped | 3587 | 1 | — | 0090-elements-2.js |
| partOnly | 3589 | 12 | — | 0090-elements-2.js |
| leftOver | 3602 | 4 | — | 0090-elements-2.js |
| normalizeField | 3606 | 7 | — | 0090-elements-2.js |
| noteField | 3623 | 9 | — | 0090-elements-2.js |
| stepField | 3632 | 13 | — | 0090-elements-2.js |
| syncTyping | 3647 | 1 | — | 0090-elements-2.js |
| exprChanged | 3648 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3669 | 1 | — | 0090-elements-2.js |
| asRead | 3670 | 1 | — | 0090-elements-2.js |
| treeProblem | 3672 | 23 | — | 0090-elements-2.js |
| isOpen | 3696 | 1 | — | 0090-elements-2.js |
| updateMathView | 3700 | 32 | — | 0090-elements-2.js |
| sameAsNotation | 3733 | 9 | — | 0090-elements-2.js |
| mathMarks | 3745 | 9 | — | 0090-elements-2.js |
| naturalSource | 3758 | 8 | — | 0090-elements-2.js |
| revealAt | 3766 | 10 | — | 0090-elements-2.js |
| revealIn | 3777 | 5 | — | 0090-elements-2.js |
| inputNotes | 3828 | 72 | — | 0090-elements-2.js |
| withNotes | 3902 | 10 | — | 0090-elements-2.js |
| previewFor | 3914 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3939 | 9 | — | 0090-elements-2.js |
| previewRefs | 3951 | 9 | — | 0090-elements-2.js |
| stopPreview | 3962 | 1 | previewAgain | 0090-elements-2.js |
| runPreview | 3963 | 32 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 4002 | 17 | — | 0090-elements-2.js |
| resultOf | 4021 | 1 | — | 0090-elements-2.js |
| shownText | 4022 | 6 | — | 0090-elements-2.js |
| displayResult | 4028 | 7 | — | 0090-elements-2.js |
| typedAgain | 4039 | 5 | — | 0090-elements-2.js |
| copyResultText | 4044 | 5 | — | 0090-elements-2.js |
| latexOf | 4052 | 31 | — | 0090-elements-2.js |
| unitsTeX | 4086 | 20 | — | 0090-elements-2.js |
| ungroupText | 4108 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 4114 | 4 | — | 0090-elements-2.js |
| resultText | 4118 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4129 | 40 | — | 0090-elements-2.js |
| supText | 4182 | 1 | — | 0090-elements-2.js |
| topApprox | 4184 | 13 | — | 0090-elements-2.js |
| answerWords | 4200 | 6 | — | 0090-elements-2.js |
| resultLines | 4207 | 7 | — | 0090-elements-2.js |
| hasUnits | 4215 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4223 | 7 | — | 0090-elements-2.js |
| numberNodes | 4233 | 41 | — | 0090-elements-2.js |
| plainInto | 4275 | 14 | — | 0090-elements-2.js |
| groupText | 4295 | 14 | — | 0090-elements-2.js |
| mathWords | 4313 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4377 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4408 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4445 | 7 | — | 0090-elements-2.js |
| showResult | 4452 | 20 | — | 0090-elements-2.js |
| showReply | 4472 | 1 | — | 0090-elements-2.js |
| fitLines | 4475 | 34 | — | 0090-elements-2.js |
| isMathWord | 4512 | 1 | — | 0090-elements-2.js |
| mathResult | 4515 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4726 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4727 | 6 | — | 0090-elements-2.js |
| argName | 4813 | 8 | — | 0090-elements-2.js |
| argNames | 4821 | 1 | — | 0090-elements-2.js |
| kindText | 4822 | 7 | — | 0090-elements-2.js |
| localMessage | 4831 | 16 | — | 0090-elements-2.js |
| sayable | 4855 | 1 | — | 0090-elements-2.js |
| POLE | 4856 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4857 | 1 | — | 0090-elements-2.js |
| typedCall | 4859 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4863 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4874 | 1 | — | 0100-giac-1.js |
| casKind | 4878 | 4 | — | 0100-giac-1.js |
| lateReply | 4882 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4884 | 10 | — | 0100-giac-1.js |
| typedDecimal | 4897 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4898 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4908 | 7 | — | 0100-giac-1.js |
| casHint | 4916 | 13 | — | 0100-giac-1.js |
| casLoad | 4932 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4936 | 9 | — | 0100-giac-1.js |
| casFailText | 4947 | 1 | — | 0100-giac-1.js |
| casPlain | 4954 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4955 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4960 | 6 | — | 0100-giac-1.js |
| casChecks | 4969 | 1 | — | 0100-giac-1.js |
| casSame | 4970 | 1 | — | 0100-giac-1.js |
| casClose | 4970 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4971 | 1 | — | 0100-giac-1.js |
| casCheck | 4971 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4978 | 26 | — | 0100-giac-1.js |
| casSidesFail | 5008 | 21 | — | 0100-giac-1.js |
| casAngled | 5034 | 1 | — | 0100-giac-1.js |
| giacPairExact | 5040 | 16 | — | 0100-giac-1.js |
| casSigned | 5059 | 9 | — | 0100-giac-1.js |
| casTry | 5069 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5217 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5240 | 64 | — | 0100-giac-1.js |
| whyNone | 5305 | 6 | — | 0100-giac-1.js |
| topArgs | 5312 | 10 | — | 0100-giac-1.js |
| orderNote | 5324 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5327 | 1 | — | 0100-giac-1.js |
| engineForm | 5328 | 1 | — | 0100-giac-1.js |
| exactAgain | 5339 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5350 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5388 | 15 | — | 0100-giac-1.js |
| quantityName | 5403 | 1 | — | 0100-giac-1.js |
| dimText | 5405 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5417 | 4 | — | 0100-giac-1.js |
| unitsNamed | 5427 | 11 | — | 0100-giac-1.js |
| targetOf | 5439 | 19 | — | 0100-giac-1.js |
| dimSum | 5459 | 1 | — | 0100-giac-1.js |
| powersOf | 5460 | 1 | — | 0100-giac-1.js |
| sourceOf | 5462 | 17 | — | 0100-giac-1.js |
| KIND_NAME | 5481 | 1 | — | 0100-giac-1.js |
| oneOfKinds | 5482 | 1 | — | 0100-giac-1.js |
| otherKind | 5483 | 1 | — | 0100-giac-1.js |
| nearKind | 5486 | 2 | — | 0100-giac-1.js |
| showUnitLine | 5542 | 25 | — | 0100-giac-1.js |
| showPreview | 5575 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5587 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5588 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5589 | 39 | — | 0100-giac-1.js |
| inchHint | 5631 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5645 | 1 | — | 0100-giac-1.js |
| symbolNote | 5648 | 21 | — | 0100-giac-1.js |
| inNote | 5670 | 4 | — | 0100-giac-1.js |
| inchNote | 5674 | 10 | — | 0100-giac-1.js |
| cutMessage | 5685 | 6 | — | 0100-giac-1.js |
| fieldEnd | 5707 | 1 | — | 0100-giac-1.js |
| fieldStep | 5708 | 1 | — | 0100-giac-1.js |
| later | 5709 | 1 | — | 0100-giac-1.js |
| waits | 5710 | 1 | — | 0100-giac-1.js |
| commit | 5731 | 17 | committing, stopping | 0100-giac-1.js |
| unanswered | 5750 | 7 | — | 0100-giac-1.js |
| exactCame | 5760 | 3 | — | 0100-giac-1.js |
| commitWork | 5763 | 270 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 6048 | 1 | — | 0100-giac-1.js |
| keptStale | 6049 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 6053 | 1 | — | 0100-giac-1.js |
| flashRecorded | 6057 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 6067 | 12 | — | 0100-giac-1.js |
| keepLine | 6079 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 6120 | 20 | — | 0100-giac-1.js |
| releaseKept | 6142 | 31 | kept | 0100-giac-1.js |
| keptRoom | 6174 | 1 | — | 0100-giac-1.js |
| keptCut | 6181 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6232 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6257 | 15 | defCount | 0100-giac-1.js |
| saveArgs | 6290 | 16 | — | 0100-giac-1.js |
| definitionKept | 6308 | 23 | — | 0100-giac-1.js |
| definitionMade | 6331 | 11 | — | 0100-giac-1.js |
| setInput | 6342 | 12 | — | 0100-giac-1.js |
| hasAns | 6360 | 1 | — | 0110-giac-2.js |
| ansResolved | 6361 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6382 | 7 | — | 0110-giac-2.js |
| announce | 6414 | 7 | — | 0110-giac-2.js |
| formBoxes | 6447 | 1 | — | 0110-giac-2.js |
| cfRow | 6449 | 1 | — | 0110-giac-2.js |
| cfCol | 6450 | 1 | — | 0110-giac-2.js |
| cfOp | 6451 | 1 | — | 0110-giac-2.js |
| cfBig | 6452 | 1 | — | 0110-giac-2.js |
| cfT | 6453 | 1 | — | 0110-giac-2.js |
| cfLbl | 6454 | 1 | — | 0110-giac-2.js |
| textWidth | 6554 | 1 | — | 0110-giac-2.js |
| cfTeX | 6556 | 1 | — | 0110-giac-2.js |
| renderTeX | 6557 | 4 | — | 0110-giac-2.js |
| scanBox | 6565 | 11 | — | 0110-giac-2.js |
| boxText | 6577 | 5 | — | 0110-giac-2.js |
| asUnknown | 6585 | 5 | — | 0110-giac-2.js |
| formUnknown | 6593 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6595 | 9 | — | 0110-giac-2.js |
| formVar | 6605 | 5 | — | 0110-giac-2.js |
| formValue | 6610 | 10 | — | 0110-giac-2.js |
| eqNames | 6621 | 4 | — | 0110-giac-2.js |
| countEq | 6625 | 1 | — | 0110-giac-2.js |
| formProblems | 6627 | 36 | — | 0110-giac-2.js |
| formMissing | 6664 | 9 | — | 0110-giac-2.js |
| openForm | 6674 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6797 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6859 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6883 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6933 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6937 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6972 | 7 | — | 0110-giac-2.js |
| showCellPos | 6979 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6984 | 27 | — | 0110-giac-2.js |
| equationsLayout | 7013 | 10 | — | 0110-giac-2.js |
| saveEqCells | 7023 | 1 | — | 0110-giac-2.js |
| buildEquations | 7024 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 7058 | 2 | — | 0110-giac-2.js |
| removeEquation | 7060 | 10 | — | 0110-giac-2.js |
| eqVarNames | 7071 | 6 | — | 0110-giac-2.js |
| eqSide | 7078 | 5 | — | 0110-giac-2.js |
| solveExpr | 7083 | 13 | — | 0110-giac-2.js |
| matrixProblem | 7097 | 4 | — | 0110-giac-2.js |
| closeForm | 7101 | 11 | editTarget | 0110-giac-2.js |
| formNext | 7113 | 4 | — | 0110-giac-2.js |
| focusBox | 7120 | 8 | editTarget | 0110-giac-2.js |
| formMove | 7129 | 11 | — | 0110-giac-2.js |
| formEnter | 7143 | 17 | — | 0110-giac-2.js |
| formChanged | 7160 | 68 | — | 0110-giac-2.js |
| revealResult | 7232 | 14 | — | 0110-giac-2.js |
| formInsert | 7247 | 17 | — | 0110-giac-2.js |
| formCalculate | 7264 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7297 | 8 | — | 0110-giac-2.js |
| formRestore | 7305 | 8 | — | 0110-giac-2.js |
| formRemember | 7314 | 19 | — | 0110-giac-2.js |
| keepDraft | 7336 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7341 | 5 | — | 0110-giac-2.js |
| formStep | 7347 | 14 | — | 0110-giac-2.js |
| formClear | 7361 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7372 | 23 | — | 0110-giac-2.js |
| matrixCells | 7396 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7406 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7419 | 8 | — | 0110-giac-2.js |
| tableIn | 7436 | 18 | — | 0110-giac-2.js |
| splitRow | 7454 | 1 | — | 0110-giac-2.js |
| pasteValue | 7470 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7478 | 10 | — | 0110-giac-2.js |
| pastedValues | 7489 | 7 | — | 0110-giac-2.js |
| pastedCells | 7497 | 8 | — | 0110-giac-2.js |
| pasteText | 7507 | 6 | — | 0110-giac-2.js |
| clipApi | 7516 | 1 | — | 0110-giac-2.js |
| clipShow | 7519 | 4 | — | 0110-giac-2.js |
| clipLook | 7523 | 8 | — | 0110-giac-2.js |
| clipPaste | 7531 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7544 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7613 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7622 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7651 | 27 | — | 0110-giac-2.js |
| parseBlock | 7679 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7693 | 21 | — | 0110-giac-2.js |
| formPaste | 7714 | 28 | — | 0110-giac-2.js |
| splitTop | 7744 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7755 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7798 | 9 | — | 0110-giac-2.js |
| hasX | 7813 | 1 | — | 0110-giac-2.js |
| r6 | 7814 | 1 | — | 0110-giac-2.js |
| eqVars | 7815 | 4 | — | 0110-giac-2.js |
| formGraphable | 7819 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7839 | 12 | — | 0110-giac-2.js |
| around | 7851 | 1 | — | 0110-giac-2.js |
| pairText | 7852 | 1 | — | 0110-giac-2.js |
| formGraph | 7853 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7937 | 11 | — | 0120-giac-3.js |
| plotSystem | 7949 | 15 | — | 0120-giac-3.js |
| matrixRows | 7975 | 15 | — | 0120-giac-3.js |
| graphRoute | 7990 | 39 | — | 0120-giac-3.js |
| graphOf | 8029 | 23 | — | 0120-giac-3.js |
| graphLabel | 8053 | 2 | — | 0120-giac-3.js |
| plottable | 8060 | 3 | — | 0120-giac-3.js |
| updateNextBox | 8069 | 1 | — | 0120-giac-3.js |
| beforeClose | 8071 | 4 | — | 0120-giac-3.js |
| selectBox | 8077 | 17 | — | 0120-giac-3.js |
| firstPart | 8096 | 1 | — | 0120-giac-3.js |
| referenceParts | 8110 | 1 | — | 0120-giac-3.js |
| referenceText | 8111 | 1 | — | 0120-giac-3.js |
| replaceRefs | 8112 | 1 | — | 0120-giac-3.js |
| lineRefs | 8114 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 8115 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 8142 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8164 | 1 | — | 0120-giac-3.js |
| asValue | 8167 | 1 | — | 0120-giac-3.js |
| refsPut | 8169 | 23 | — | 0120-giac-3.js |
| putAns | 8198 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8209 | 1 | — | 0120-giac-3.js |
| isOwnName | 8220 | 1 | — | 0120-giac-3.js |
| ansApart | 8221 | 1 | — | 0120-giac-3.js |
| ansFixed | 8222 | 12 | — | 0120-giac-3.js |
| ansNot | 8234 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8248 | 1 | — | 0120-giac-3.js |
| hasConstant | 8281 | 4 | — | 0120-giac-3.js |
| rowValue | 8286 | 9 | — | 0120-giac-3.js |
| insertText | 8299 | 1 | — | 0120-giac-3.js |
| wrapValue | 8300 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8303 | 7 | — | 0120-giac-3.js |
| roundHowText | 8311 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8317 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8323 | 1 | — | 0120-giac-3.js |
| sureZeros | 8328 | 5 | — | 0120-giac-3.js |
| farFrom | 8334 | 8 | — | 0120-giac-3.js |
| halfUlp | 8343 | 1 | — | 0120-giac-3.js |
| keptValue | 8351 | 10 | — | 0120-giac-3.js |
| applyUnc | 8363 | 1 | — | 0120-giac-3.js |
| settlePM | 8368 | 1 | — | 0120-giac-3.js |
| settleUnc | 8373 | 23 | — | 0120-giac-3.js |
| pmRight | 8413 | 1 | — | 0120-giac-3.js |
| lossKind | 8414 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8429 | 1 | — | 0120-giac-3.js |
| lossFound | 8433 | 18 | — | 0120-giac-3.js |
| settleLoss | 8453 | 35 | — | 0120-giac-3.js |
| lossPreview | 8490 | 6 | — | 0120-giac-3.js |
| decParts | 8498 | 1 | — | 0120-giac-3.js |
| sigDigits | 8500 | 1 | — | 0120-giac-3.js |
| roundSig | 8502 | 1 | — | 0120-giac-3.js |
| decAgree | 8504 | 1 | — | 0120-giac-3.js |
| curPrecision | 8506 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8510 | 1 | — | 0120-giac-3.js |
| ansBack | 8526 | 10 | ansLater | 0120-giac-3.js |
| isSure | 8544 | 1 | — | 0120-giac-3.js |
| bigGet | 8550 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8553 | 1 | — | 0120-giac-3.js |
| bigTried | 8554 | 1 | — | 0120-giac-3.js |
| hpGet | 8555 | 1 | — | 0120-giac-3.js |
| selUnc | 8559 | 5 | — | 0120-giac-3.js |
| lineUsable | 8565 | 1 | — | 0120-giac-3.js |
| refApprox | 8567 | 7 | — | 0120-giac-3.js |
| refineRefs | 8578 | 36 | — | 0120-giac-3.js |
| askExact | 8624 | 8 | — | 0120-giac-3.js |
| askValue | 8632 | 12 | — | 0120-giac-3.js |
| sameAsShown | 8646 | 23 | — | 0120-giac-3.js |
| knowSure | 8671 | 26 | — | 0120-giac-3.js |
| sureRefs | 8698 | 6 | — | 0120-giac-3.js |
| lineAgain | 8709 | 1 | — | 0120-giac-3.js |
| ungrouped | 8710 | 1 | — | 0120-giac-3.js |
| bigExact | 8711 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8752 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8764 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8770 | 4 | — | 0120-giac-3.js |
| insertResult | 8775 | 37 | tapRef | 0120-giac-3.js |
| addTapMark | 8814 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8823 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8825 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8831 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8832 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8840 | 1 | — | 0120-giac-3.js |
| renderHistory | 8848 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8887 | 4 | — | 0120-giac-3.js |
| drawOlder | 8891 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8906 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8910 | 12 | — | 0120-giac-3.js |
| historyItem | 8923 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8986 | 21 | — | 0120-giac-3.js |
| fitMatrices | 9012 | 16 | — | 0120-giac-3.js |
| oneItems | 9035 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 9036 | 1 | — | 0120-giac-3.js |
| oneLineMay | 9037 | 11 | — | 0120-giac-3.js |
| oneLines | 9048 | 14 | — | 0120-giac-3.js |
| edgeFade | 9064 | 6 | — | 0120-giac-3.js |
| fadeSel | 9074 | 1 | — | 0120-giac-3.js |
| fadesIn | 9075 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 9088 | 9 | — | 0120-giac-3.js |
| bindLongPress | 9100 | 27 | — | 0120-giac-3.js |
| placeNumbers | 9131 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 9183 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9184 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9192 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9227 | 1 | — | 0120-giac-3.js |
| historyMenu | 9228 | 93 | — | 0120-giac-3.js |
| functionOfX | 9324 | 8 | — | 0120-giac-3.js |
| outerParens | 9333 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9352 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9411 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9421 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9431 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 9444 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9449 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 9461 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9463 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9476 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9479 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9499 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9505 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9506 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9513 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9543 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9544 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9548 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9566 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9684 | 41 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9732 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9923 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9985 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 10020 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 10041 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 11155 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11169 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11172 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11178 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11179 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11196 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11200 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11201 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11213 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11223 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11285 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11325 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11458 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11500 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11507 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11508 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11520 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11521 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11522 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11523 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11529 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11555 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11569 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11576 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11592 | 62 | — | 0150-a-line-of-the.js |
| liveCell | 11661 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11703 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11712 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11721 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11730 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11740 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11756 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11764 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11770 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11786 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11791 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11803 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11804 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11806 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11809 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11815 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11828 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11829 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11831 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11838 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11856 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11867 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11872 | 17 | — | 0150-a-line-of-the.js |
| ownAns | 11893 | 9 | — | 0150-a-line-of-the.js |
| heldFor | 11903 | 6 | — | 0150-a-line-of-the.js |
| memValue | 11913 | 6 | — | 0150-a-line-of-the.js |
| memPut | 11920 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 11928 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11929 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 11978 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11982 | 10 | — | 0150-a-line-of-the.js |
| recalcNamed | 11992 | 44 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 12041 | 14 | — | 0150-a-line-of-the.js |
| defAbove | 12059 | 1 | — | 0150-a-line-of-the.js |
| usedNames | 12060 | 1 | — | 0150-a-line-of-the.js |
| namesOf | 12061 | 1 | — | 0150-a-line-of-the.js |
| isFunction | 12062 | 1 | — | 0150-a-line-of-the.js |
| usedInDef | 12065 | 4 | — | 0150-a-line-of-the.js |
| namesAt | 12070 | 6 | — | 0150-a-line-of-the.js |
| namesPast | 12077 | 1 | — | 0150-a-line-of-the.js |
| giveLine | 12080 | 13 | — | 0150-a-line-of-the.js |
| giveNames | 12093 | 1 | — | 0150-a-line-of-the.js |
| namesBack | 12095 | 7 | — | 0150-a-line-of-the.js |
| editDependents | 12106 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 12114 | 25 | — | 0150-a-line-of-the.js |
| isAnsNow | 12142 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 12144 | 14 | — | 0150-a-line-of-the.js |
| redrawEntries | 12158 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 12174 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12208 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12222 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12229 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12230 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12242 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12247 | 161 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12409 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12419 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12437 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12446 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12467 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12473 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12494 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12500 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12510 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12525 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12557 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12562 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12601 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12631 | 4 | — | 0150-a-line-of-the.js |
| layers | 12635 | 17 | — | 0150-a-line-of-the.js |
| panel | 12654 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12699 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12774 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12782 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 12799 | 50 | — | 0150-a-line-of-the.js |
| openRates | 12850 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 12880 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 12907 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 12912 | 14 | — | 0160-examples.js |
| runStarter | 12926 | 6 | nextOpts | 0160-examples.js |
| inRadians | 12936 | 1 | — | 0160-examples.js |
| useExample | 13078 | 4 | — | 0160-examples.js |
| openExamples | 13082 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 13118 | 8 | — | 0170-catalogs.js |
| readCatalog | 13126 | 32 | — | 0170-catalogs.js |
| addPrefixed | 13191 | 8 | — | 0170-catalogs.js |
| addCurrencies | 13199 | 7 | — | 0170-catalogs.js |
| catName | 13247 | 1 | — | 0170-catalogs.js |
| openCatalog | 13417 | 68 | — | 0170-catalogs.js |
| localName | 13490 | 8 | — | 0170-catalogs.js |
| catalogRow | 13498 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13538 | 6 | — | 0170-catalogs.js |
| argSep | 13546 | 1 | — | 0170-catalogs.js |
| syntaxText | 13547 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13558 | 4 | — | 0170-catalogs.js |
| useItem | 13562 | 5 | — | 0170-catalogs.js |
| unitText | 13605 | 5 | — | 0170-catalogs.js |
| loadSugData | 13610 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13617 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13645 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13661 | 15 | — | 0170-catalogs.js |
| unitsIn | 13678 | 14 | — | 0170-catalogs.js |
| unitNote | 13692 | 1 | — | 0170-catalogs.js |
| conversionChips | 13722 | 13 | — | 0170-catalogs.js |
| nameChips | 13737 | 40 | — | 0170-catalogs.js |
| unitCategory | 13778 | 4 | — | 0170-catalogs.js |
| showSuggest | 13782 | 11 | — | 0170-catalogs.js |
| applySuggest | 13794 | 22 | — | 0170-catalogs.js |
| ARG_WORDS | 13821 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 13863 | 62 | — | 0170-catalogs.js |
| argContext | 13931 | 18 | — | 0170-catalogs.js |
| updateArgHint | 13949 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 13986 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 14018 | 1 | — | 0180-plot.js |
| topParts | 14020 | 12 | — | 0180-plot.js |
| topEquals | 14033 | 9 | — | 0180-plot.js |
| polarText | 14043 | 1 | — | 0180-plot.js |
| lineItems | 14045 | 28 | — | 0180-plot.js |
| equal2dKey | 14077 | 1 | — | 0180-plot.js |
| equal2dFor | 14078 | 9 | — | 0180-plot.js |
| plotItems | 14087 | 7 | — | 0180-plot.js |
| itemDefines | 14097 | 1 | — | 0180-plot.js |
| boxKind | 14112 | 1 | — | 0180-plot.js |
| tRange | 14114 | 1 | — | 0180-plot.js |
| sampleCurve | 14116 | 28 | — | 0180-plot.js |
| marchCells | 14146 | 48 | — | 0180-plot.js |
| gridAxis | 14194 | 1 | — | 0180-plot.js |
| computeImplicit | 14196 | 50 | — | 0180-plot.js |
| implicitWindow | 14247 | 8 | — | 0180-plot.js |
| shownExpr | 14258 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14270 | 1 | — | 0190-sliders.js |
| fkLetters | 14273 | 4 | — | 0190-sliders.js |
| sliderLetters | 14277 | 10 | — | 0190-sliders.js |
| withSliders | 14288 | 4 | — | 0190-sliders.js |
| sliderOf | 14295 | 9 | — | 0190-sliders.js |
| sliderSet | 14304 | 5 | — | 0190-sliders.js |
| sliderValues | 14309 | 5 | — | 0190-sliders.js |
| sliderShown | 14314 | 1 | — | 0190-sliders.js |
| sliderBox | 14317 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14445 | 22 | — | 0190-sliders.js |
| sliderGif | 14469 | 39 | — | 0190-sliders.js |
| frameWithBand | 14509 | 12 | — | 0190-sliders.js |
| closedCurve | 14523 | 6 | — | 0190-sliders.js |
| selfCrossings | 14535 | 35 | — | 0190-sliders.js |
| crossesItself | 14570 | 40 | — | 0190-sliders.js |
| polarCover | 14619 | 42 | — | 0190-sliders.js |
| overlapShare | 14661 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14701 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14732 | 1 | — | 0190-sliders.js |
| curveValue | 14733 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 14754 | 23 | — | 0190-sliders.js |
| computeCurves | 14777 | 12 | — | 0190-sliders.js |
| curvesBox | 14790 | 8 | — | 0190-sliders.js |
| drawCurves | 14798 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 14818 | 10 | — | 0190-sliders.js |
| openPlot | 14828 | 213 | — | 0190-sliders.js |
| openPlotWith | 15049 | 30 | — | 0190-sliders.js |
| askEngine | 15084 | 4 | — | 0190-sliders.js |
| askNumber | 15093 | 4 | — | 0190-sliders.js |
| askText | 15099 | 1 | — | 0190-sliders.js |
| withoutC | 15103 | 8 | — | 0190-sliders.js |
| applyPending | 15112 | 45 | — | 0190-sliders.js |
| compute | 15157 | 98 | — | 0190-sliders.js |
| autoView | 15255 | 50 | — | 0190-sliders.js |
| ctlRoom | 15306 | 4 | — | 0190-sliders.js |
| withoutRoom | 15311 | 5 | — | 0190-sliders.js |
| gifRoom | 15317 | 5 | — | 0190-sliders.js |
| niceStep | 15322 | 6 | — | 0190-sliders.js |
| fmt | 15329 | 7 | — | 0190-sliders.js |
| gridValues | 15338 | 8 | — | 0190-sliders.js |
| viewOk | 15347 | 4 | — | 0190-sliders.js |
| draw | 15351 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15462 | 27 | — | 0190-sliders.js |
| shortValue | 15491 | 10 | — | 0190-sliders.js |
| zoom | 15501 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15532 | 134 | — | 0190-sliders.js |
| showPoint | 15666 | 22 | — | 0190-sliders.js |
| setItems | 15689 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15721 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 15769 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 15770 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 15775 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 15791 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 15795 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 15796 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 15811 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 15840 | 10 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 15854 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 15879 | 52 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 15941 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 15946 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 15947 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 15949 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 15953 | 10 | — | 0210-integrals-for-lengths-areas.js |
| arcText | 15965 | 13 | — | 0210-integrals-for-lengths-areas.js |
| symText | 15979 | 5 | — | 0210-integrals-for-lengths-areas.js |
| surfaceText | 15985 | 4 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 15994 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 16020 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 16038 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 16062 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 16074 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 16083 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 16086 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 16088 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 16096 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 16116 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 16139 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 16147 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 16149 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 16163 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 16189 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 16191 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 16197 | 15 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 16212 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16220 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16222 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16242 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16265 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16271 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16278 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16300 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16331 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16337 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16347 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16379 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16399 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16401 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16411 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16429 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16437 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16444 | 14 | — | 0220-only-where-the-functions.js |
| intersectParts | 16461 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16473 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16486 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16488 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16493 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16499 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16500 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16502 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16503 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16510 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16520 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16528 | 50 | — | 0220-only-where-the-functions.js |
| arcByValues | 16580 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16585 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16593 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16608 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16640 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 16709 | 65 | — | 0230-area.js |
| syncAreaBox | 16775 | 8 | — | 0230-area.js |
| setAreaOpen | 16785 | 11 | — | 0230-area.js |
| revToggled | 16798 | 11 | — | 0230-area.js |
| revFailed | 16817 | 6 | — | 0230-area.js |
| revLit | 16823 | 1 | — | 0230-area.js |
| revTo3d | 16824 | 25 | — | 0230-area.js |
| revHint | 16851 | 13 | — | 0230-area.js |
| revReady | 16866 | 7 | — | 0230-area.js |
| buildShapes | 16877 | 27 | — | 0230-area.js |
| buildShapes2d | 16904 | 1 | — | 0230-area.js |
| drawShape2d | 16907 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 16919 | 23 | — | 0230-area.js |
| areaG | 16942 | 1 | — | 0230-area.js |
| areaTyped | 16946 | 1 | — | 0230-area.js |
| areaPairChanged | 16947 | 69 | — | 0230-area.js |
| areaEdgeMoved | 17019 | 16 | — | 0230-area.js |
| findCrossings | 17039 | 44 | — | 0230-area.js |
| crossingsOver | 17086 | 12 | — | 0230-area.js |
| niceNumber | 17100 | 14 | — | 0230-area.js |
| short | 17114 | 1 | — | 0230-area.js |
| splitRoots | 17116 | 8 | — | 0230-area.js |
| computeArea | 17127 | 12 | — | 0230-area.js |
| areaNotDrawn | 17140 | 10 | — | 0230-area.js |
| areaKey | 17151 | 4 | — | 0230-area.js |
| showAreaMode | 17155 | 7 | — | 0230-area.js |
| setAreaMode | 17162 | 11 | — | 0230-area.js |
| revealArea | 17174 | 9 | — | 0230-area.js |
| computeAreaOnly | 17184 | 95 | — | 0230-area.js |
| seriesY | 17281 | 11 | — | 0230-area.js |
| drawArea | 17292 | 88 | — | 0230-area.js |
| fmtK | 17381 | 5 | — | 0230-area.js |
| revState | 17387 | 4 | — | 0230-area.js |
| revUndoable | 17391 | 12 | — | 0230-area.js |
| revRestore | 17403 | 7 | — | 0230-area.js |
| revOpen | 17411 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17430 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17431 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17433 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17438 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17450 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17453 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17466 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17481 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17530 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17537 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17544 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17555 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17578 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17599 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17613 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17623 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17627 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 17682 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 17684 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 17830 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 17857 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 17948 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 18094 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 18126 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 18139 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 18155 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 18156 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 18158 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 18170 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 18183 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 18190 | 4 | — | 0240-solids-of-revolution.js |
| radText | 18194 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18205 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18411 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18428 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18594 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18612 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18615 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18639 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18659 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18666 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 18691 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 18704 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 18770 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 18883 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 18918 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 18931 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 18961 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 18983 | 1 | — | 0260-volume.js |
| shapeTo3d | 18985 | 7 | — | 0260-volume.js |
| buildVolume3d | 18992 | 146 | — | 0260-volume.js |
| volumeAuto | 19140 | 10 | — | 0260-volume.js |
| volumeAndSurface | 19152 | 7 | — | 0260-volume.js |
| drawSphere | 19161 | 26 | — | 0260-volume.js |
| clearVolume | 19188 | 8 | — | 0260-volume.js |
| setVolumeShade | 19198 | 15 | — | 0260-volume.js |
| solidNow | 19221 | 7 | — | 0260-volume.js |
| showSolidValues | 19228 | 17 | — | 0260-volume.js |
| solidRefresh | 19246 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19251 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19258 | 30 | — | 0260-volume.js |
| volumeSetup | 19289 | 10 | — | 0260-volume.js |
| realRegion | 19309 | 10 | — | 0260-volume.js |
| findRealRegion | 19319 | 58 | — | 0260-volume.js |
| signChanges | 19378 | 9 | — | 0260-volume.js |
| polar | 19387 | 1 | — | 0260-volume.js |
| regionExpr | 19390 | 6 | — | 0260-volume.js |
| regionNumeric | 19398 | 10 | — | 0260-volume.js |
| regionDigits | 19409 | 1 | — | 0260-volume.js |
| regionExact | 19415 | 1 | — | 0260-volume.js |
| regionIntegral | 19418 | 8 | — | 0260-volume.js |
| aboutValue | 19427 | 1 | — | 0260-volume.js |
| computeVolume | 19430 | 32 | — | 0260-volume.js |
| encOffer | 19465 | 9 | — | 0260-volume.js |
| computeSurface | 19476 | 71 | — | 0260-volume.js |
| encD | 19570 | 1 | — | 0260-volume.js |
| encGrid | 19572 | 5 | — | 0260-volume.js |
| encParts | 19578 | 22 | — | 0260-volume.js |
| encEdge | 19602 | 14 | — | 0260-volume.js |
| nearSimples | 19617 | 12 | — | 0260-volume.js |
| nearSimple | 19629 | 1 | — | 0260-volume.js |
| shiftSq | 19631 | 1 | — | 0260-volume.js |
| encValues | 19633 | 1 | — | 0260-volume.js |
| encRound | 19635 | 39 | — | 0260-volume.js |
| encRect | 19676 | 33 | — | 0260-volume.js |
| encSum | 19711 | 28 | — | 0260-volume.js |
| encNumeric | 19741 | 6 | — | 0260-volume.js |
| encText | 19748 | 12 | — | 0260-volume.js |
| encExpr | 19762 | 13 | — | 0260-volume.js |
| encIntegral | 19777 | 20 | — | 0260-volume.js |
| encRegion | 19800 | 34 | — | 0260-volume.js |
| computeEnclosed | 19835 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 19925 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 19926 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 19939 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 19951 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 19972 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 19974 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 20074 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 20147 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 20164 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 20164 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 20166 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 20174 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 20189 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 20197 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20203 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20238 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20248 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20260 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20344 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20350 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20359 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20438 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20440 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20449 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20474 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20505 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20571 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20591 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20604 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20615 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20616 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20622 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20680 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 20681 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 20681 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 20682 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 20683 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 20684 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 20685 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 20722 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 20736 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 20737 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 20743 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 20767 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 20776 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 20811 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 20818 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 20821 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 20828 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 20846 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 20853 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 20881 | 6 | — | 0290-3d-plot-1.js |
| viridis | 20888 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 20893 | 1 | — | 0290-3d-plot-1.js |
| build3d | 20894 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 21084 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 21097 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 21147 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 21155 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 21171 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21205 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21223 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21224 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21231 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21237 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21249 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21254 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21269 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21288 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21309 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21359 | 10 | — | 0290-3d-plot-1.js |
| labText | 21370 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21373 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21374 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21385 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21400 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21405 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21424 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21439 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21468 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21470 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21472 | 1 | — | 0290-3d-plot-1.js |
| digits | 21474 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21484 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21488 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21495 | 29 | — | 0290-3d-plot-1.js |
| digText | 21525 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21534 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21536 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21538 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21542 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21554 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21634 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21643 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21659 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21666 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 21839 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 21866 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 21895 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 21916 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 21928 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 21941 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 21954 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 22012 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 22015 | 12 | — | 0290-3d-plot-1.js |
| specRims | 22044 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 22122 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 22153 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 22194 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22239 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22246 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22252 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22261 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22266 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22272 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22273 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22274 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22278 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22279 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22280 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22288 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22340 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22364 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22421 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22451 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22484 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22508 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22515 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22574 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22581 | 177 | — | 0300-3d-plot-2.js |
| matLook | 22792 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 22811 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 22854 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 22857 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 22858 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 22860 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 22864 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 22870 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 22985 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 23034 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 23054 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 23189 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23202 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23259 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23380 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23545 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23588 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 23789 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 23810 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 23812 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 23823 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 23842 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 23873 | 1 | — | 0310-3d-plot-3.js |
| pp | 23875 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 23878 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 23885 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 23895 | 5 | — | 0310-3d-plot-3.js |
| earClip | 23902 | 32 | — | 0310-3d-plot-3.js |
| revolve | 23940 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 23980 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 23988 | 5 | — | 0310-3d-plot-3.js |
| extrude | 23995 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 24025 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 24027 | 5 | — | 0310-3d-plot-3.js |
| headPts | 24034 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 24051 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 24065 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 24140 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24255 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24325 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24354 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24407 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24432 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24491 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24503 | 251 | — | 0310-3d-plot-3.js |
| modelData | 24755 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 24759 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25546 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25559 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25580 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25611 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 25831 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 25832 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 25834 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 25843 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 25844 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 25846 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 25849 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 25850 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 25856 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 25867 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 25868 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 25881 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 25914 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 25928 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 25948 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 25971 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 25995 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 26015 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 26032 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 26037 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 26043 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 26057 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 26058 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 26075 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 26101 | 11 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 26115 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 26139 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 26152 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 26179 | 533 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 26722 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 26728 | 1 | — | 0340-solid-from-a-profile.js |
| pfRises | 26732 | 1 | — | 0340-solid-from-a-profile.js |
| pfDec | 26733 | 1 | — | 0340-solid-from-a-profile.js |
| pfFrom | 26734 | 5 | — | 0340-solid-from-a-profile.js |
| pfPoints | 26740 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 26759 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 26817 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 26821 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 26827 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 26835 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 26848 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 27053 | 50 | sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 27110 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 27113 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 27116 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 27117 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 27118 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 27144 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 27151 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 27163 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 27172 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 27192 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27215 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27221 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27225 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27244 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27282 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27326 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27360 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27362 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27363 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27369 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27371 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27383 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27396 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27408 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27419 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27438 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27451 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27473 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27480 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27492 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27497 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27542 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27570 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27585 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27633 | 247 | — | 0370-volume-from-measured-values.js |
| showSphere | 27881 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 27906 | 14 | — | 0380-user-definitions.js |
| noteNames | 27921 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 27940 | 8 | — | 0380-user-definitions.js |
| noArgument | 27949 | 1 | — | 0380-user-definitions.js |
| savedForm | 27951 | 5 | — | 0380-user-definitions.js |
| defineAgain | 27956 | 30 | — | 0380-user-definitions.js |
| renameDef | 27990 | 9 | — | 0380-user-definitions.js |
| keepSaved | 28001 | 5 | — | 0380-user-definitions.js |
| defsNow | 28039 | 4 | — | 0380-user-definitions.js |
| definitionBack | 28045 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 28061 | 1 | — | 0380-user-definitions.js |
| openDefs | 28062 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 28217 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 28225 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 28244 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28272 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28282 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28283 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 28292 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 28303 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 28313 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 28357 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28378 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28390 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28403 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28416 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28417 | 28 | — | 0400-history-search-selection.js |
| selKey | 28450 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28451 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28475 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28500 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28508 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28537 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 28545 | 12 | — | 0400-history-search-selection.js |
| selMore | 28557 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 28630 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28635 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 28647 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 28648 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 28664 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 28673 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 28703 | 12 | — | 0410-memory-keys.js |
| memDecimal | 28717 | 7 | — | 0410-memory-keys.js |
| showMemory | 28724 | 10 | — | 0410-memory-keys.js |
| memOp | 28740 | 18 | memory | 0410-memory-keys.js |
| unitNow | 28759 | 1 | — | 0410-memory-keys.js |
| memRecall | 28768 | 3 | — | 0410-memory-keys.js |
| memAdd | 28773 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_231 | 28843 | 14 | — | 0420-what-is-new.js |
| NEWS_23 | 28857 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 28874 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 28879 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 28896 | 9 | — | 0420-what-is-new.js |
| newsOlder | 28906 | 5 | — | 0420-what-is-new.js |
| CARDS | 28913 | 7 | — | 0420-what-is-new.js |
| tryTextbook | 28921 | 5 | — | 0420-what-is-new.js |
| closeNews | 28928 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 28929 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 28973 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 28996 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 28997 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 29000 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 29011 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 29013 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 29042 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 29052 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 29057 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 29066 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 29116 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 29118 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 29134 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 29144 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 29154 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 29162 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 29164 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 29185 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 29207 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 29225 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 29234 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 29251 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 29254 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 29260 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 29269 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 29279 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 29290 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29315 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29319 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29326 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29347 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29348 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29362 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29368 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29374 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29389 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29493 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29500 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 29528 | 4 | — | 0440-everyday-calculations.js |
| readBox | 29534 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 29543 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 29550 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 29557 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 29559 | 1 | — | 0440-everyday-calculations.js |
| decOf | 29565 | 3 | — | 0440-everyday-calculations.js |
| decShown | 29570 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 29575 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 29576 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 29577 | 7 | — | 0440-everyday-calculations.js |
| numBox | 29586 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 29591 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 29602 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 29609 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 29633 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 29636 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 29653 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 29684 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 29691 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 29694 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 29697 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 29701 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 29712 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 29731 | 220 | — | 0440-everyday-calculations.js |
| showTable | 29953 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 29970 | 1 | — | 0440-everyday-calculations.js |
| csvText | 29972 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 29980 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 29984 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 29991 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 30000 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 30007 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 30014 | 14 | — | 0440-everyday-calculations.js |
| ROUNDING | 30037 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 30038 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 30042 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 30054 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 30068 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 30130 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 30163 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 30250 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 30263 | 32 | — | 0440-everyday-calculations.js |
| fxOf | 30300 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 30302 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30304 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30307 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30314 | 1 | — | 0440-everyday-calculations.js |
| grown | 30317 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30319 | 76 | — | 0440-everyday-calculations.js |
| yearLabel | 30398 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30400 | 33 | — | 0440-everyday-calculations.js |
| investLine | 30439 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 30446 | 1 | — | 0445-everyday-calculations-2.js |
| money | 30448 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 30449 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 30451 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 30451 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 30453 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 30455 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 30458 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 30462 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 30462 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 30464 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 30465 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 30466 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 30468 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 30470 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 30483 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 30487 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 30488 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 30492 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 30551 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 30561 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 30571 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 30669 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 30743 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 30792 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 30869 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 30913 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 30923 | 56 | — | 0445-everyday-calculations-2.js |
| eraOf | 30983 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 30990 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 30992 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 31012 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 31013 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 31014 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 31016 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 31019 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 31020 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 31066 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 31081 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 31085 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 31091 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 31097 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 31144 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 31160 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 31162 | 5 | — | 0460-statistics-1.js |
| statNum | 31168 | 12 | — | 0460-statistics-1.js |
| statNumAll | 31183 | 5 | — | 0460-statistics-1.js |
| statVal | 31192 | 4 | — | 0460-statistics-1.js |
| statPlain | 31204 | 3 | — | 0460-statistics-1.js |
| statTextTo | 31215 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 31227 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 31239 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 31252 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 31259 | 4 | — | 0460-statistics-1.js |
| statMedian | 31269 | 1 | — | 0460-statistics-1.js |
| statSum | 31273 | 5 | — | 0460-statistics-1.js |
| statOne | 31279 | 17 | — | 0460-statistics-1.js |
| allSame | 31299 | 1 | — | 0460-statistics-1.js |
| statLine | 31302 | 17 | — | 0460-statistics-1.js |
| statR2 | 31321 | 10 | — | 0460-statistics-1.js |
| statModels | 31332 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 31449 | 5 | — | 0460-statistics-1.js |
| noteAmount | 31463 | 1 | — | 0460-statistics-1.js |
| notePut | 31464 | 1 | — | 0460-statistics-1.js |
| noteSum | 31465 | 1 | — | 0460-statistics-1.js |
| noteExpand | 31466 | 21 | — | 0460-statistics-1.js |
| slipKey | 31515 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 31517 | 155 | — | 0460-statistics-1.js |
| importDecode | 31687 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 31705 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 31726 | 7 | — | 0460-statistics-1.js |
| importParse | 31734 | 33 | — | 0460-statistics-1.js |
| importFailText | 31767 | 11 | — | 0460-statistics-1.js |
| messageSheet | 31780 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 31795 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 31871 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 31895 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 31901 | 2 | — | 0460-statistics-1.js |
| noteWord | 31905 | 1 | — | 0460-statistics-1.js |
| noteUses | 31907 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 31921 | 684 | statImport | 0460-statistics-1.js |
| statLgamma | 32610 | 9 | — | 0470-statistics-2.js |
| DISTS | 32620 | 7 | — | 0470-statistics-2.js |
| distCheck | 32629 | 7 | — | 0470-statistics-2.js |
| distPdf | 32637 | 14 | — | 0470-statistics-2.js |
| distMoments | 32672 | 7 | — | 0470-statistics-2.js |
| distRange | 32679 | 8 | — | 0470-statistics-2.js |
| distExpr | 32693 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 32710 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 32753 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 32781 | 15 | — | 0470-statistics-2.js |
| niceTicks | 32797 | 8 | — | 0470-statistics-2.js |
| tickNum | 32805 | 1 | — | 0470-statistics-2.js |
| binStep | 32809 | 10 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 32820 | 1 | — | 0470-statistics-2.js |
| fitLocked | 32822 | 1 | — | 0470-statistics-2.js |
| statsNow | 32828 | 1 | — | 0470-statistics-2.js |
| statsWith | 32835 | 7 | — | 0470-statistics-2.js |
| statOneDec | 32847 | 20 | — | 0470-statistics-2.js |
| statSqrt | 32870 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 32884 | 747 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 33635 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 33641 | 5 | — | 0470-statistics-2.js |
| unitKind | 33659 | 1 | — | 0470-statistics-2.js |
| convUnits | 33662 | 1 | — | 0470-statistics-2.js |
| unitShort | 33664 | 1 | — | 0470-statistics-2.js |
| unitName | 33666 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 33668 | 1 | — | 0470-statistics-2.js |
| unitKindName | 33669 | 1 | — | 0470-statistics-2.js |
| unitGroup | 33671 | 1 | — | 0470-statistics-2.js |
| unitBeside | 33673 | 4 | — | 0470-statistics-2.js |
| plainText | 33683 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 33685 | 6 | — | 0470-statistics-2.js |
| currencySign | 33692 | 6 | — | 0470-statistics-2.js |
| unitFlag | 33699 | 1 | — | 0470-statistics-2.js |
| usualUnits | 33701 | 2 | — | 0470-statistics-2.js |
| lastUnits | 33704 | 1 | — | 0470-statistics-2.js |
| unitParts | 33706 | 13 | — | 0470-statistics-2.js |
| unitWords | 33720 | 1 | — | 0470-statistics-2.js |
| unitFind | 33722 | 21 | — | 0470-statistics-2.js |
| pickUnit | 33744 | 33 | — | 0470-statistics-2.js |
| openConverter | 33779 | 5 | — | 0470-statistics-2.js |
| convertPane | 33791 | 6 | — | 0470-statistics-2.js |
| buildConverter | 33798 | 255 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 34259 | 1 | — | 0480-tools-1.js |
| toolMatches | 34260 | 6 | — | 0480-tools-1.js |
| toolTexts | 34271 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 34284 | 1 | — | 0480-tools-1.js |
| loadIT0 | 34293 | 4 | — | 0480-tools-1.js |
| toolMoment | 34302 | 1 | — | 0480-tools-1.js |
| toolCopy | 34303 | 1 | — | 0480-tools-1.js |
| toolKeep | 34304 | 1 | — | 0480-tools-1.js |
| toolMemo | 34306 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 34307 | 1 | — | 0480-tools-1.js |
| itApi | 34308 | 8 | — | 0480-tools-1.js |
| loadCAD | 34317 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 34323 | 4 | — | 0480-tools-1.js |
| cadApi | 34327 | 12 | — | 0480-tools-1.js |
| openCAD | 34339 | 4 | — | 0480-tools-1.js |
| pickCad | 34345 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 34370 | 8 | — | 0480-tools-1.js |
| cadArrived | 34378 | 26 | — | 0480-tools-1.js |
| loadAR | 34405 | 1 | — | 0480-tools-1.js |
| loadAR0 | 34408 | 4 | — | 0480-tools-1.js |
| arApi | 34414 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 34421 | 3 | — | 0480-tools-1.js |
| loadTech | 34427 | 4 | — | 0480-tools-1.js |
| jsonOf | 34431 | 1 | — | 0480-tools-1.js |
| techApi | 34432 | 23 | — | 0480-tools-1.js |
| openTech | 34455 | 3 | — | 0480-tools-1.js |
| openToolLine | 34459 | 1 | — | 0480-tools-1.js |
| itKindOf | 34464 | 17 | — | 0480-tools-1.js |
| itWork | 34481 | 4 | — | 0480-tools-1.js |
| itPreview | 34486 | 8 | — | 0480-tools-1.js |
| itCommit | 34495 | 13 | — | 0480-tools-1.js |
| updateItBand | 34511 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 34527 | 3 | — | 0480-tools-1.js |
| useTool | 34530 | 11 | — | 0480-tools-1.js |
| toolRow | 34541 | 5 | — | 0480-tools-1.js |
| openTools | 34546 | 57 | — | 0480-tools-1.js |
| PH_CATS | 34612 | 2 | — | 0480-tools-1.js |
| PV | 34615 | 23 | — | 0480-tools-1.js |
| PHYS | 34640 | 146 | — | 0480-tools-1.js |
| sigDigits | 34787 | 8 | — | 0480-tools-1.js |
| sigRound | 34799 | 17 | — | 0480-tools-1.js |
| unitShow | 34817 | 1 | — | 0480-tools-1.js |
| supNum | 34818 | 1 | — | 0480-tools-1.js |
| unitDim | 34821 | 8 | — | 0480-tools-1.js |
| closedExpr | 34832 | 1 | — | 0480-tools-1.js |
| physValue | 34833 | 16 | — | 0480-tools-1.js |
| physParse | 34850 | 6 | — | 0480-tools-1.js |
| physAsk | 34869 | 1 | — | 0480-tools-1.js |
| physGate | 34871 | 21 | — | 0480-tools-1.js |
| physSolve | 34892 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 34944 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 35141 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 35142 | 1 | — | 0480-tools-1.js |
| prRng | 35145 | 5 | — | 0480-tools-1.js |
| prGcd | 35150 | 1 | — | 0480-tools-1.js |
| prQ | 35151 | 1 | — | 0480-tools-1.js |
| prQtext | 35152 | 1 | — | 0480-tools-1.js |
| prPoly | 35155 | 9 | — | 0480-tools-1.js |
| prMake | 35165 | 75 | — | 0480-tools-1.js |
| prSteps | 35241 | 1 | — | 0480-tools-1.js |
| prAsk | 35242 | 6 | — | 0480-tools-1.js |
| prAnswer | 35249 | 8 | — | 0480-tools-1.js |
| prParts | 35258 | 7 | — | 0480-tools-1.js |
| prJudge | 35266 | 23 | — | 0480-tools-1.js |
| prHint | 35290 | 11 | — | 0480-tools-1.js |
| prRedo | 35301 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 35302 | 1 | — | 0480-tools-1.js |
| prRedoDel | 35303 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 35307 | 2 | — | 0480-tools-1.js |
| prIsIT | 35309 | 1 | — | 0480-tools-1.js |
| prSub | 35310 | 1 | — | 0480-tools-1.js |
| prGroup4 | 35311 | 1 | — | 0480-tools-1.js |
| prMakeIT | 35312 | 76 | — | 0480-tools-1.js |
| prAskIT | 35388 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 35414 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 35426 | 18 | — | 0480-tools-1.js |
| prHintIT | 35445 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 35473 | 32 | — | 0480-tools-1.js |
| itGoName | 35621 | 6 | — | 0490-tools-2.js |
| itGo | 35627 | 4 | — | 0490-tools-2.js |
| itIndexInto | 35632 | 23 | — | 0490-tools-2.js |
| openITIndex | 35655 | 12 | — | 0490-tools-2.js |
| prPrintPage | 35669 | 13 | — | 0490-tools-2.js |
| prPrint | 35682 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 35692 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 35802 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 35886 | 1 | — | 0490-tools-2.js |
| cardOf | 35895 | 1 | — | 0490-tools-2.js |
| levelName | 35896 | 1 | — | 0490-tools-2.js |
| openLearn | 35897 | 30 | — | 0490-tools-2.js |
| cardGraph | 35928 | 37 | — | 0490-tools-2.js |
| cardExample | 35969 | 18 | — | 0490-tools-2.js |
| cardSection | 35987 | 1 | — | 0490-tools-2.js |
| symLearned | 36004 | 1 | — | 0490-tools-2.js |
| symDictInto | 36005 | 25 | — | 0490-tools-2.js |
| symExample | 36034 | 7 | — | 0490-tools-2.js |
| symSlider | 36042 | 28 | — | 0490-tools-2.js |
| openSymCard | 36071 | 25 | — | 0490-tools-2.js |
| openSymPractice | 36098 | 33 | — | 0490-tools-2.js |
| openCard | 36132 | 34 | — | 0490-tools-2.js |
| autoArgs | 36167 | 1 | — | 0490-tools-2.js |
| openAutoCard | 36168 | 27 | — | 0490-tools-2.js |
| keyWhere | 36199 | 8 | — | 0490-tools-2.js |
| howShown | 36207 | 1 | — | 0490-tools-2.js |
| howGo | 36208 | 1 | — | 0490-tools-2.js |
| howRow | 36209 | 9 | — | 0490-tools-2.js |
| cardForLine | 36219 | 24 | — | 0490-tools-2.js |
| cardKeys | 36244 | 1 | — | 0490-tools-2.js |
| cardHow | 36249 | 7 | — | 0490-tools-2.js |
| lsE | 36257 | 1 | — | 0490-tools-2.js |
| lsS | 36258 | 1 | — | 0490-tools-2.js |
| ownText | 36260 | 1 | — | 0490-tools-2.js |
| lessonFill | 36271 | 10 | — | 0490-tools-2.js |
| prHow | 36283 | 1 | — | 0490-tools-2.js |
| unitSheet | 36286 | 10 | — | 0490-tools-2.js |
| newestLine | 36299 | 1 | — | 0490-tools-2.js |
| openToolId | 36300 | 1 | — | 0490-tools-2.js |
| open3dTry | 36301 | 7 | — | 0490-tools-2.js |
| needLine | 36308 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 36309 | 36 | — | 0490-tools-2.js |
| openAppCard | 36345 | 9 | — | 0490-tools-2.js |
| ownFormulas | 36364 | 4 | — | 0490-tools-2.js |
| openAreaTool | 36369 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 36377 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 36389 | 8 | — | 0500-lists.js |
| openLists | 36397 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 36421 | 2 | — | 0510-result-actions.js |
| copyActs | 36423 | 1 | — | 0510-result-actions.js |
| valueSheet | 36424 | 6 | — | 0510-result-actions.js |
| resultSheet | 36438 | 11 | — | 0510-result-actions.js |
| shownToEngine | 36451 | 7 | — | 0510-result-actions.js |
| keepResult | 36466 | 8 | — | 0510-result-actions.js |
| keepResultLine | 36476 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 36652 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 36860 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 36902 | 1 | — | 0520-settings.js |
| updateChips | 36903 | 12 | — | 0520-settings.js |
| fitBar | 36923 | 6 | — | 0520-settings.js |
| fitEntry | 36948 | 27 | — | 0520-settings.js |
| fieldInSight | 36977 | 6 | — | 0520-settings.js |
| setPrecisionNow | 36987 | 10 | — | 0520-settings.js |
| precisionOther | 36998 | 6 | — | 0520-settings.js |
| cycle | 37004 | 7 | — | 0520-settings.js |
| quickNow | 37015 | 1 | — | 0520-settings.js |
| quickSheet | 37016 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 37038 | 6 | — | 0520-settings.js |
| saveSettings | 37049 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 37067 | 5 | — | 0530-about.js |
| shareApp | 37073 | 6 | — | 0530-about.js |
| sendFeedback | 37081 | 9 | — | 0530-about.js |
| openAbout | 37090 | 51 | — | 0530-about.js |
| loadLicenses | 37142 | 10 | — | 0530-about.js |
| openLicenses | 37152 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 37181 | 1 | — | 0540-pro.js |
| proPrompt | 37187 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 37224 | 5 | — | 0540-pro.js |
| openTerms | 37232 | 1 | — | 0540-pro.js |
| cautionLine | 37238 | 4 | — | 0540-pro.js |
| joinSentences | 37243 | 4 | — | 0540-pro.js |
| PRO_FIXED | 37248 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 37260 | 1 | — | 0540-pro.js |
| PRO_LINE | 37262 | 24 | — | 0540-pro.js |
| PRO_INFO | 37287 | 32 | — | 0540-pro.js |
| proFeatures | 37323 | 7 | — | 0540-pro.js |
| proIco | 37353 | 6 | — | 0540-pro.js |
| freeFeatures | 37360 | 6 | — | 0540-pro.js |
| openPro | 37366 | 7 | — | 0540-pro.js |
| proStrip | 37377 | 18 | — | 0540-pro.js |
| fillPro | 37395 | 78 | — | 0540-pro.js |
| buyPro | 37473 | 4 | — | 0540-pro.js |
| restorePro | 37477 | 5 | — | 0540-pro.js |
| proChanged | 37483 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 37499 | 30 | — | 0550-export.js |
| plainNumber | 37534 | 4 | — | 0550-export.js |
| clearHistImport | 37546 | 4 | histImport | 0550-export.js |
| importHistory | 37550 | 6 | histImport | 0550-export.js |
| csvContext | 37571 | 6 | — | 0550-export.js |
| readContext | 37577 | 13 | — | 0550-export.js |
| mapSnapshot | 37590 | 1 | — | 0550-export.js |
| fitFormOk | 37595 | 1 | — | 0550-export.js |
| histArith | 37596 | 1 | — | 0550-export.js |
| histValueOk | 37597 | 1 | — | 0550-export.js |
| saysExact | 37600 | 1 | — | 0550-export.js |
| keptValueOk | 37601 | 1 | — | 0550-export.js |
| histDec | 37609 | 1 | — | 0550-export.js |
| histKindCell | 37617 | 1 | — | 0550-export.js |
| histValueCell | 37625 | 1 | — | 0550-export.js |
| histSolFits | 37628 | 9 | — | 0550-export.js |
| histValueFits | 37640 | 21 | — | 0550-export.js |
| histToolFromFile | 37665 | 15 | — | 0550-export.js |
| exprForm | 37684 | 1 | — | 0550-export.js |
| histKeyExpr | 37685 | 1 | — | 0550-export.js |
| histFromComma | 37687 | 7 | — | 0550-export.js |
| histFromFile | 37698 | 6 | — | 0550-export.js |
| histExprFromFile | 37707 | 4 | — | 0550-export.js |
| histMinute | 37713 | 1 | — | 0550-export.js |
| histFileSame | 37726 | 23 | — | 0550-export.js |
| histAnswerKey | 37752 | 6 | — | 0550-export.js |
| histSameLine | 37761 | 2 | — | 0550-export.js |
| renumberRead | 37767 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 37782 | 6 | — | 0550-export.js |
| parseHistoryFile | 37789 | 94 | — | 0550-export.js |
| histCsvKey | 37908 | 1 | — | 0550-export.js |
| readHistoryFile | 37917 | 85 | histPinned | 0550-export.js |
| historyFileText | 38006 | 1 | — | 0550-export.js |
| exportHistory | 38009 | 18 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 38033 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 38038 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 38046 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 38056 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 38062 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 38071 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 38089 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 38119 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 38142 | 7 | — | 0560-quick-ways-into-the.js |
| saveText | 38154 | 11 | savingWhat | 0560-quick-ways-into-the.js |
| fileSaved | 38165 | 15 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 38203 | 7 | — | 0570-back-pause.js |
| resetKeys | 38214 | 5 | — | 0570-back-pause.js |
| resetSheet | 38219 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 38244 | 12 | — | 0570-back-pause.js |
| undoReady | 38258 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 38262 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 38264 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 38267 | 7 | — | 0570-back-pause.js |
| resetAll | 38274 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 38304 | 5 | — | 0570-back-pause.js |
| putBackDefs | 38313 | 23 | — | 0570-back-pause.js |
| defsOf | 38336 | 1 | — | 0570-back-pause.js |
| namesGone | 38338 | 10 | — | 0570-back-pause.js |
| putBackLater | 38351 | 7 | — | 0570-back-pause.js |
| lostSheet | 38360 | 10 | — | 0570-back-pause.js |
| resetUndo | 38370 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 38431 | 7 | — | 0570-back-pause.js |
| backupPartOf | 38440 | 4 | — | 0570-back-pause.js |
| plainObj | 38444 | 1 | — | 0570-back-pause.js |
| keptInner | 38446 | 1 | — | 0570-back-pause.js |
| nameOk | 38448 | 1 | — | 0570-back-pause.js |
| textOk | 38449 | 1 | — | 0570-back-pause.js |
| defVarOk | 38450 | 1 | — | 0570-back-pause.js |
| defFuncOk | 38451 | 1 | — | 0570-back-pause.js |
| symIdsOk | 38454 | 2 | — | 0570-back-pause.js |
| backupValue | 38457 | 57 | — | 0570-back-pause.js |
| backupCheck | 38517 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 38566 | 4 | — | 0570-back-pause.js |
| utf8Size | 38591 | 10 | — | 0570-back-pause.js |
| megabytes | 38601 | 1 | — | 0570-back-pause.js |
| groupedInt | 38602 | 1 | — | 0570-back-pause.js |
| backupOver | 38604 | 35 | — | 0570-back-pause.js |
| backupData | 38640 | 24 | — | 0570-back-pause.js |
| backupExport | 38664 | 31 | — | 0570-back-pause.js |
| backupSaved | 38696 | 12 | — | 0570-back-pause.js |
| backupImportPick | 38710 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 38728 | 13 | — | 0570-back-pause.js |
| backupArrived | 38742 | 7 | — | 0570-back-pause.js |
| backupSheet | 38750 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 38780 | 1 | — | 0570-back-pause.js |
| defineEach | 38782 | 13 | — | 0570-back-pause.js |
| backupApply | 38795 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 38846 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 38847 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 38880 | 3 | — | 0580-boot.js |
| activeSkin | 38883 | 1 | — | 0580-boot.js |
| skinFace | 38885 | 6 | — | 0580-boot.js |
| openSettingAt | 38892 | 8 | — | 0580-boot.js |
| openThemes | 38901 | 5 | — | 0580-boot.js |
| closeSkinTip | 38911 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 38912 | 21 | skinTip | 0580-boot.js |
| tellBars | 38936 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 38946 | 7 | — | 0580-boot.js |
| addKeyHint | 38954 | 4 | — | 0580-boot.js |
| syncKeyHints | 38958 | 6 | — | 0580-boot.js |
| fitKeyHints | 38966 | 13 | — | 0580-boot.js |
| applyTheme | 38980 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 39011 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 39036 | 19 | — | 0580-boot.js |
| chooseLanguage | 39058 | 5 | — | 0580-boot.js |
| langAutoLabel | 39064 | 5 | — | 0580-boot.js |
| langAutoNote | 39069 | 1 | — | 0580-boot.js |
| setLanguage | 39070 | 25 | — | 0580-boot.js |
| boot | 39119 | 29 | — | 0580-boot.js |
| startupMark | 39153 | 8 | — | 0580-boot.js |
| startEngine | 39161 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
