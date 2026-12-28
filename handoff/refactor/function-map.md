# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 39,201、ページの関数の一番上の関数 1,800、共有の変数（let）123。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 24736 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 32861 | 747 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 31898 | 684 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 26156 | 533 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5740 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 33775 | 255 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| modelOverlay | 24480 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 27610 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 29708 | 220 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 14805 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 36629 | 208 | settings | 0520-settings.js |
| curveSolidShape | 18182 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 26825 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23565 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9709 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 20871 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 34921 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22558 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21643 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18405 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 12224 | 161 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| liquidMesh | 23357 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 31494 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 28039 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 18969 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 34617 | 146 | tools | 0480-tools-1.js |
| revShells | 17661 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 17925 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5046 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15509 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12394 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1874 | 7 | 10 | addToolLine, commitWork, keepResultLine, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2869 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| histNo | 1696 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11451 | 40 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1881 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2374 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 28220 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8824 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2836 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 28333 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 31770 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1878 | 57 | 2 | keepLine, releaseKept |
| histSel | 1856 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1883 | 8 | 2 | liveCell, liveCellOff |
| page | 2165 | 8 | 2 | setPage, settingsChanged |
| sugData | 13555 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1858 | 5 | 2 | memAdd, memOp |
| backupTip | 38822 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1856 | 4 | 2 | closeNews, showNews |
| fromBand | 1884 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5669 | 4 | 2 | commit, commitWork |
| ansLater | 569 | 3 | 2 | ansAgain, ansBack |
| committing | 5669 | 3 | 2 | commit, commitWork |
| skinTip | 38887 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 347 | 2 | 2 | hideToast, toast |
| histQuery | 1856 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1883 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1954 | 2 | 2 | autoFold, foldKeys |
| refitT | 852 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 936 | 1 | 2 | openSettings, saveSettings |
| livePending | 1882 | 1 | 2 | exprChanged, showPreview |
| previewAgain | 3593 | 1 | 2 | runPreview, stopPreview |
| commitWaiting | 5669 | 1 | 2 | commitWork, startEngine |
| nextOpts | 12883 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13555 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 37520 | 1 | 2 | clearHistImport, importHistory |
| savingWhat | 38130 | 1 | 2 | fileSaved, saveText |
| S | 901 | 81 | 1 | openSettings |
| NF | 968 | 46 | 1 | applyNumFmt |
| commaMode | 968 | 30 | 1 | applyNumFmt |
| engineReady | 3593 | 11 | 1 | startEngine |
| ansNos | 1714 | 10 | 1 | setAnsNos |
| PRO | 1256 | 6 | 1 | proChanged |
| dualKeys | 2374 | 6 | 1 | applyDualKeys |
| keysFolded | 2418 | 6 | 1 | foldKeys |
| rpnKeys | 2329 | 5 | 1 | buildKeypad |
| histTouching | 1897 | 4 | 1 | histTouchEnd |
| digitsSeen | 29130 | 4 | 1 | digitsMark |
| histReveal | 1887 | 3 | 1 | revealHistLine |
| pinch | 2014 | 3 | 1 | bindPinch |
| engineName | 37034 | 3 | 1 | startEngine |
| ansFromPage | 579 | 2 | 1 | setAnsFromPage |
| liveRes | 1882 | 2 | 1 | showPreview |
| progEl | 2546 | 2 | 1 | progBand |
| rpnEl | 2746 | 2 | 1 | rpnPaint |
| previewTimer | 3593 | 2 | 1 | exprChanged |
| busyTimer | 5669 | 2 | 1 | commitWork |
| flashTimer | 6033 | 2 | 1 | flashRecorded |
| iRad | 15920 | 2 | 1 | computeCurveSolid |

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
| givenExpr | 3556 | 27 | — | 0090-elements-2.js |
| normalizeField | 3583 | 7 | — | 0090-elements-2.js |
| noteField | 3600 | 9 | — | 0090-elements-2.js |
| stepField | 3609 | 13 | — | 0090-elements-2.js |
| syncTyping | 3624 | 1 | — | 0090-elements-2.js |
| exprChanged | 3625 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3646 | 1 | — | 0090-elements-2.js |
| asRead | 3647 | 1 | — | 0090-elements-2.js |
| treeProblem | 3649 | 23 | — | 0090-elements-2.js |
| isOpen | 3673 | 1 | — | 0090-elements-2.js |
| updateMathView | 3677 | 32 | — | 0090-elements-2.js |
| sameAsNotation | 3710 | 9 | — | 0090-elements-2.js |
| mathMarks | 3722 | 9 | — | 0090-elements-2.js |
| naturalSource | 3735 | 8 | — | 0090-elements-2.js |
| revealAt | 3743 | 10 | — | 0090-elements-2.js |
| revealIn | 3754 | 5 | — | 0090-elements-2.js |
| inputNotes | 3805 | 72 | — | 0090-elements-2.js |
| withNotes | 3879 | 10 | — | 0090-elements-2.js |
| previewFor | 3891 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3916 | 9 | — | 0090-elements-2.js |
| previewRefs | 3928 | 9 | — | 0090-elements-2.js |
| stopPreview | 3939 | 1 | previewAgain | 0090-elements-2.js |
| runPreview | 3940 | 32 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3979 | 17 | — | 0090-elements-2.js |
| resultOf | 3998 | 1 | — | 0090-elements-2.js |
| shownText | 3999 | 6 | — | 0090-elements-2.js |
| displayResult | 4005 | 7 | — | 0090-elements-2.js |
| typedAgain | 4016 | 5 | — | 0090-elements-2.js |
| copyResultText | 4021 | 5 | — | 0090-elements-2.js |
| latexOf | 4029 | 31 | — | 0090-elements-2.js |
| unitsTeX | 4063 | 20 | — | 0090-elements-2.js |
| ungroupText | 4085 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 4091 | 4 | — | 0090-elements-2.js |
| resultText | 4095 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4106 | 40 | — | 0090-elements-2.js |
| supText | 4159 | 1 | — | 0090-elements-2.js |
| topApprox | 4161 | 13 | — | 0090-elements-2.js |
| answerWords | 4177 | 6 | — | 0090-elements-2.js |
| resultLines | 4184 | 7 | — | 0090-elements-2.js |
| hasUnits | 4192 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4200 | 7 | — | 0090-elements-2.js |
| numberNodes | 4210 | 41 | — | 0090-elements-2.js |
| plainInto | 4252 | 14 | — | 0090-elements-2.js |
| groupText | 4272 | 14 | — | 0090-elements-2.js |
| mathWords | 4290 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4354 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4385 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4422 | 7 | — | 0090-elements-2.js |
| showResult | 4429 | 20 | — | 0090-elements-2.js |
| showReply | 4449 | 1 | — | 0090-elements-2.js |
| fitLines | 4452 | 34 | — | 0090-elements-2.js |
| isMathWord | 4489 | 1 | — | 0090-elements-2.js |
| mathResult | 4492 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4703 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4704 | 6 | — | 0090-elements-2.js |
| argName | 4790 | 8 | — | 0090-elements-2.js |
| argNames | 4798 | 1 | — | 0090-elements-2.js |
| kindText | 4799 | 7 | — | 0090-elements-2.js |
| localMessage | 4808 | 16 | — | 0090-elements-2.js |
| sayable | 4832 | 1 | — | 0090-elements-2.js |
| POLE | 4833 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4834 | 1 | — | 0090-elements-2.js |
| typedCall | 4836 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4840 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4851 | 1 | — | 0100-giac-1.js |
| casKind | 4855 | 4 | — | 0100-giac-1.js |
| lateReply | 4859 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4861 | 10 | — | 0100-giac-1.js |
| typedDecimal | 4874 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4875 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4885 | 7 | — | 0100-giac-1.js |
| casHint | 4893 | 13 | — | 0100-giac-1.js |
| casLoad | 4909 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4913 | 9 | — | 0100-giac-1.js |
| casFailText | 4924 | 1 | — | 0100-giac-1.js |
| casPlain | 4931 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4932 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4937 | 6 | — | 0100-giac-1.js |
| casChecks | 4946 | 1 | — | 0100-giac-1.js |
| casSame | 4947 | 1 | — | 0100-giac-1.js |
| casClose | 4947 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4948 | 1 | — | 0100-giac-1.js |
| casCheck | 4948 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4955 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4985 | 21 | — | 0100-giac-1.js |
| casAngled | 5011 | 1 | — | 0100-giac-1.js |
| giacPairExact | 5017 | 16 | — | 0100-giac-1.js |
| casSigned | 5036 | 9 | — | 0100-giac-1.js |
| casTry | 5046 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5194 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5217 | 64 | — | 0100-giac-1.js |
| whyNone | 5282 | 6 | — | 0100-giac-1.js |
| topArgs | 5289 | 10 | — | 0100-giac-1.js |
| orderNote | 5301 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5304 | 1 | — | 0100-giac-1.js |
| engineForm | 5305 | 1 | — | 0100-giac-1.js |
| exactAgain | 5316 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5327 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5365 | 15 | — | 0100-giac-1.js |
| quantityName | 5380 | 1 | — | 0100-giac-1.js |
| dimText | 5382 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5394 | 4 | — | 0100-giac-1.js |
| unitsNamed | 5404 | 11 | — | 0100-giac-1.js |
| targetOf | 5416 | 19 | — | 0100-giac-1.js |
| dimSum | 5436 | 1 | — | 0100-giac-1.js |
| powersOf | 5437 | 1 | — | 0100-giac-1.js |
| sourceOf | 5439 | 17 | — | 0100-giac-1.js |
| KIND_NAME | 5458 | 1 | — | 0100-giac-1.js |
| oneOfKinds | 5459 | 1 | — | 0100-giac-1.js |
| otherKind | 5460 | 1 | — | 0100-giac-1.js |
| nearKind | 5463 | 2 | — | 0100-giac-1.js |
| showUnitLine | 5519 | 25 | — | 0100-giac-1.js |
| showPreview | 5552 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5564 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5565 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5566 | 39 | — | 0100-giac-1.js |
| inchHint | 5608 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5622 | 1 | — | 0100-giac-1.js |
| symbolNote | 5625 | 21 | — | 0100-giac-1.js |
| inNote | 5647 | 4 | — | 0100-giac-1.js |
| inchNote | 5651 | 10 | — | 0100-giac-1.js |
| cutMessage | 5662 | 6 | — | 0100-giac-1.js |
| fieldEnd | 5684 | 1 | — | 0100-giac-1.js |
| fieldStep | 5685 | 1 | — | 0100-giac-1.js |
| later | 5686 | 1 | — | 0100-giac-1.js |
| waits | 5687 | 1 | — | 0100-giac-1.js |
| commit | 5708 | 17 | committing, stopping | 0100-giac-1.js |
| unanswered | 5727 | 7 | — | 0100-giac-1.js |
| exactCame | 5737 | 3 | — | 0100-giac-1.js |
| commitWork | 5740 | 270 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 6025 | 1 | — | 0100-giac-1.js |
| keptStale | 6026 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 6030 | 1 | — | 0100-giac-1.js |
| flashRecorded | 6034 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 6044 | 12 | — | 0100-giac-1.js |
| keepLine | 6056 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 6097 | 20 | — | 0100-giac-1.js |
| releaseKept | 6119 | 31 | kept | 0100-giac-1.js |
| keptRoom | 6151 | 1 | — | 0100-giac-1.js |
| keptCut | 6158 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6209 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6234 | 15 | defCount | 0100-giac-1.js |
| saveArgs | 6267 | 16 | — | 0100-giac-1.js |
| definitionKept | 6285 | 23 | — | 0100-giac-1.js |
| definitionMade | 6308 | 11 | — | 0100-giac-1.js |
| setInput | 6319 | 12 | — | 0100-giac-1.js |
| hasAns | 6337 | 1 | — | 0110-giac-2.js |
| ansResolved | 6338 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6359 | 7 | — | 0110-giac-2.js |
| announce | 6391 | 7 | — | 0110-giac-2.js |
| formBoxes | 6424 | 1 | — | 0110-giac-2.js |
| cfRow | 6426 | 1 | — | 0110-giac-2.js |
| cfCol | 6427 | 1 | — | 0110-giac-2.js |
| cfOp | 6428 | 1 | — | 0110-giac-2.js |
| cfBig | 6429 | 1 | — | 0110-giac-2.js |
| cfT | 6430 | 1 | — | 0110-giac-2.js |
| cfLbl | 6431 | 1 | — | 0110-giac-2.js |
| textWidth | 6531 | 1 | — | 0110-giac-2.js |
| cfTeX | 6533 | 1 | — | 0110-giac-2.js |
| renderTeX | 6534 | 4 | — | 0110-giac-2.js |
| scanBox | 6542 | 11 | — | 0110-giac-2.js |
| boxText | 6554 | 5 | — | 0110-giac-2.js |
| asUnknown | 6562 | 5 | — | 0110-giac-2.js |
| formUnknown | 6570 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6572 | 9 | — | 0110-giac-2.js |
| formVar | 6582 | 5 | — | 0110-giac-2.js |
| formValue | 6587 | 10 | — | 0110-giac-2.js |
| eqNames | 6598 | 4 | — | 0110-giac-2.js |
| countEq | 6602 | 1 | — | 0110-giac-2.js |
| formProblems | 6604 | 36 | — | 0110-giac-2.js |
| formMissing | 6641 | 9 | — | 0110-giac-2.js |
| openForm | 6651 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6774 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6836 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6860 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6910 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6914 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6949 | 7 | — | 0110-giac-2.js |
| showCellPos | 6956 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6961 | 27 | — | 0110-giac-2.js |
| equationsLayout | 6990 | 10 | — | 0110-giac-2.js |
| saveEqCells | 7000 | 1 | — | 0110-giac-2.js |
| buildEquations | 7001 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 7035 | 2 | — | 0110-giac-2.js |
| removeEquation | 7037 | 10 | — | 0110-giac-2.js |
| eqVarNames | 7048 | 6 | — | 0110-giac-2.js |
| eqSide | 7055 | 5 | — | 0110-giac-2.js |
| solveExpr | 7060 | 13 | — | 0110-giac-2.js |
| matrixProblem | 7074 | 4 | — | 0110-giac-2.js |
| closeForm | 7078 | 11 | editTarget | 0110-giac-2.js |
| formNext | 7090 | 4 | — | 0110-giac-2.js |
| focusBox | 7097 | 8 | editTarget | 0110-giac-2.js |
| formMove | 7106 | 11 | — | 0110-giac-2.js |
| formEnter | 7120 | 17 | — | 0110-giac-2.js |
| formChanged | 7137 | 68 | — | 0110-giac-2.js |
| revealResult | 7209 | 14 | — | 0110-giac-2.js |
| formInsert | 7224 | 17 | — | 0110-giac-2.js |
| formCalculate | 7241 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7274 | 8 | — | 0110-giac-2.js |
| formRestore | 7282 | 8 | — | 0110-giac-2.js |
| formRemember | 7291 | 19 | — | 0110-giac-2.js |
| keepDraft | 7313 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7318 | 5 | — | 0110-giac-2.js |
| formStep | 7324 | 14 | — | 0110-giac-2.js |
| formClear | 7338 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7349 | 23 | — | 0110-giac-2.js |
| matrixCells | 7373 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7383 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7396 | 8 | — | 0110-giac-2.js |
| tableIn | 7413 | 18 | — | 0110-giac-2.js |
| splitRow | 7431 | 1 | — | 0110-giac-2.js |
| pasteValue | 7447 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7455 | 10 | — | 0110-giac-2.js |
| pastedValues | 7466 | 7 | — | 0110-giac-2.js |
| pastedCells | 7474 | 8 | — | 0110-giac-2.js |
| pasteText | 7484 | 6 | — | 0110-giac-2.js |
| clipApi | 7493 | 1 | — | 0110-giac-2.js |
| clipShow | 7496 | 4 | — | 0110-giac-2.js |
| clipLook | 7500 | 8 | — | 0110-giac-2.js |
| clipPaste | 7508 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7521 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7590 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7599 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7628 | 27 | — | 0110-giac-2.js |
| parseBlock | 7656 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7670 | 21 | — | 0110-giac-2.js |
| formPaste | 7691 | 28 | — | 0110-giac-2.js |
| splitTop | 7721 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7732 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7775 | 9 | — | 0110-giac-2.js |
| hasX | 7790 | 1 | — | 0110-giac-2.js |
| r6 | 7791 | 1 | — | 0110-giac-2.js |
| eqVars | 7792 | 4 | — | 0110-giac-2.js |
| formGraphable | 7796 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7816 | 12 | — | 0110-giac-2.js |
| around | 7828 | 1 | — | 0110-giac-2.js |
| pairText | 7829 | 1 | — | 0110-giac-2.js |
| formGraph | 7830 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7914 | 11 | — | 0120-giac-3.js |
| plotSystem | 7926 | 15 | — | 0120-giac-3.js |
| matrixRows | 7952 | 15 | — | 0120-giac-3.js |
| graphRoute | 7967 | 39 | — | 0120-giac-3.js |
| graphOf | 8006 | 23 | — | 0120-giac-3.js |
| graphLabel | 8030 | 2 | — | 0120-giac-3.js |
| plottable | 8037 | 3 | — | 0120-giac-3.js |
| updateNextBox | 8046 | 1 | — | 0120-giac-3.js |
| beforeClose | 8048 | 4 | — | 0120-giac-3.js |
| selectBox | 8054 | 17 | — | 0120-giac-3.js |
| firstPart | 8073 | 1 | — | 0120-giac-3.js |
| referenceParts | 8087 | 1 | — | 0120-giac-3.js |
| referenceText | 8088 | 1 | — | 0120-giac-3.js |
| replaceRefs | 8089 | 1 | — | 0120-giac-3.js |
| lineRefs | 8091 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 8092 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 8119 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8141 | 1 | — | 0120-giac-3.js |
| asValue | 8144 | 1 | — | 0120-giac-3.js |
| refsPut | 8146 | 23 | — | 0120-giac-3.js |
| putAns | 8175 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8186 | 1 | — | 0120-giac-3.js |
| isOwnName | 8197 | 1 | — | 0120-giac-3.js |
| ansApart | 8198 | 1 | — | 0120-giac-3.js |
| ansFixed | 8199 | 12 | — | 0120-giac-3.js |
| ansNot | 8211 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8225 | 1 | — | 0120-giac-3.js |
| hasConstant | 8258 | 4 | — | 0120-giac-3.js |
| rowValue | 8263 | 9 | — | 0120-giac-3.js |
| insertText | 8276 | 1 | — | 0120-giac-3.js |
| wrapValue | 8277 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8280 | 7 | — | 0120-giac-3.js |
| roundHowText | 8288 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8294 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8300 | 1 | — | 0120-giac-3.js |
| sureZeros | 8305 | 5 | — | 0120-giac-3.js |
| farFrom | 8311 | 8 | — | 0120-giac-3.js |
| halfUlp | 8320 | 1 | — | 0120-giac-3.js |
| keptValue | 8328 | 10 | — | 0120-giac-3.js |
| applyUnc | 8340 | 1 | — | 0120-giac-3.js |
| settlePM | 8345 | 1 | — | 0120-giac-3.js |
| settleUnc | 8350 | 23 | — | 0120-giac-3.js |
| pmRight | 8390 | 1 | — | 0120-giac-3.js |
| lossKind | 8391 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8406 | 1 | — | 0120-giac-3.js |
| lossFound | 8410 | 18 | — | 0120-giac-3.js |
| settleLoss | 8430 | 35 | — | 0120-giac-3.js |
| lossPreview | 8467 | 6 | — | 0120-giac-3.js |
| decParts | 8475 | 1 | — | 0120-giac-3.js |
| sigDigits | 8477 | 1 | — | 0120-giac-3.js |
| roundSig | 8479 | 1 | — | 0120-giac-3.js |
| decAgree | 8481 | 1 | — | 0120-giac-3.js |
| curPrecision | 8483 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8487 | 1 | — | 0120-giac-3.js |
| ansBack | 8503 | 10 | ansLater | 0120-giac-3.js |
| isSure | 8521 | 1 | — | 0120-giac-3.js |
| bigGet | 8527 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8530 | 1 | — | 0120-giac-3.js |
| bigTried | 8531 | 1 | — | 0120-giac-3.js |
| hpGet | 8532 | 1 | — | 0120-giac-3.js |
| selUnc | 8536 | 5 | — | 0120-giac-3.js |
| lineUsable | 8542 | 1 | — | 0120-giac-3.js |
| refApprox | 8544 | 7 | — | 0120-giac-3.js |
| refineRefs | 8555 | 36 | — | 0120-giac-3.js |
| askExact | 8601 | 8 | — | 0120-giac-3.js |
| askValue | 8609 | 12 | — | 0120-giac-3.js |
| sameAsShown | 8623 | 23 | — | 0120-giac-3.js |
| knowSure | 8648 | 26 | — | 0120-giac-3.js |
| sureRefs | 8675 | 6 | — | 0120-giac-3.js |
| lineAgain | 8686 | 1 | — | 0120-giac-3.js |
| ungrouped | 8687 | 1 | — | 0120-giac-3.js |
| bigExact | 8688 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8729 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8741 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8747 | 4 | — | 0120-giac-3.js |
| insertResult | 8752 | 37 | tapRef | 0120-giac-3.js |
| addTapMark | 8791 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8800 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8802 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8808 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8809 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8817 | 1 | — | 0120-giac-3.js |
| renderHistory | 8825 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8864 | 4 | — | 0120-giac-3.js |
| drawOlder | 8868 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8883 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8887 | 12 | — | 0120-giac-3.js |
| historyItem | 8900 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8963 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8989 | 16 | — | 0120-giac-3.js |
| oneItems | 9012 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 9013 | 1 | — | 0120-giac-3.js |
| oneLineMay | 9014 | 11 | — | 0120-giac-3.js |
| oneLines | 9025 | 14 | — | 0120-giac-3.js |
| edgeFade | 9041 | 6 | — | 0120-giac-3.js |
| fadeSel | 9051 | 1 | — | 0120-giac-3.js |
| fadesIn | 9052 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 9065 | 9 | — | 0120-giac-3.js |
| bindLongPress | 9077 | 27 | — | 0120-giac-3.js |
| placeNumbers | 9108 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 9160 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9161 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9169 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9204 | 1 | — | 0120-giac-3.js |
| historyMenu | 9205 | 93 | — | 0120-giac-3.js |
| functionOfX | 9301 | 8 | — | 0120-giac-3.js |
| outerParens | 9310 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9329 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9388 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9398 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9408 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 9421 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9426 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 9438 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9440 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9453 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9456 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9476 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9482 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9483 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9490 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9520 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9521 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9525 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9543 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9661 | 41 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9709 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9900 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9962 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9997 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 10018 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 11132 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11146 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11149 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11155 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11156 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11173 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11177 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11178 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11190 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11200 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11262 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11302 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11435 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11477 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11484 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11485 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11497 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11498 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11499 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11500 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11506 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11532 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11546 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11553 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11569 | 62 | — | 0150-a-line-of-the.js |
| liveCell | 11638 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11680 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11689 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11698 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11707 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11717 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11733 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11741 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11747 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11763 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11768 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11780 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11781 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11783 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11786 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11792 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11805 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11806 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11808 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11815 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11833 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11844 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11849 | 17 | — | 0150-a-line-of-the.js |
| ownAns | 11870 | 9 | — | 0150-a-line-of-the.js |
| heldFor | 11880 | 6 | — | 0150-a-line-of-the.js |
| memValue | 11890 | 6 | — | 0150-a-line-of-the.js |
| memPut | 11897 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 11905 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11906 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 11955 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11959 | 10 | — | 0150-a-line-of-the.js |
| recalcNamed | 11969 | 44 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 12018 | 14 | — | 0150-a-line-of-the.js |
| defAbove | 12036 | 1 | — | 0150-a-line-of-the.js |
| usedNames | 12037 | 1 | — | 0150-a-line-of-the.js |
| namesOf | 12038 | 1 | — | 0150-a-line-of-the.js |
| isFunction | 12039 | 1 | — | 0150-a-line-of-the.js |
| usedInDef | 12042 | 4 | — | 0150-a-line-of-the.js |
| namesAt | 12047 | 6 | — | 0150-a-line-of-the.js |
| namesPast | 12054 | 1 | — | 0150-a-line-of-the.js |
| giveLine | 12057 | 13 | — | 0150-a-line-of-the.js |
| giveNames | 12070 | 1 | — | 0150-a-line-of-the.js |
| namesBack | 12072 | 7 | — | 0150-a-line-of-the.js |
| editDependents | 12083 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 12091 | 25 | — | 0150-a-line-of-the.js |
| isAnsNow | 12119 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 12121 | 14 | — | 0150-a-line-of-the.js |
| redrawEntries | 12135 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 12151 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12185 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12199 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12206 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12207 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12219 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12224 | 161 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12386 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12396 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12414 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12423 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12444 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12450 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12471 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12477 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12487 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12502 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12534 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12539 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12578 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12608 | 4 | — | 0150-a-line-of-the.js |
| layers | 12612 | 17 | — | 0150-a-line-of-the.js |
| panel | 12631 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12676 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12751 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12759 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 12776 | 50 | — | 0150-a-line-of-the.js |
| openRates | 12827 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 12857 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 12884 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 12889 | 14 | — | 0160-examples.js |
| runStarter | 12903 | 6 | nextOpts | 0160-examples.js |
| inRadians | 12913 | 1 | — | 0160-examples.js |
| useExample | 13055 | 4 | — | 0160-examples.js |
| openExamples | 13059 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 13095 | 8 | — | 0170-catalogs.js |
| readCatalog | 13103 | 32 | — | 0170-catalogs.js |
| addPrefixed | 13168 | 8 | — | 0170-catalogs.js |
| addCurrencies | 13176 | 7 | — | 0170-catalogs.js |
| catName | 13224 | 1 | — | 0170-catalogs.js |
| openCatalog | 13394 | 68 | — | 0170-catalogs.js |
| localName | 13467 | 8 | — | 0170-catalogs.js |
| catalogRow | 13475 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13515 | 6 | — | 0170-catalogs.js |
| argSep | 13523 | 1 | — | 0170-catalogs.js |
| syntaxText | 13524 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13535 | 4 | — | 0170-catalogs.js |
| useItem | 13539 | 5 | — | 0170-catalogs.js |
| unitText | 13582 | 5 | — | 0170-catalogs.js |
| loadSugData | 13587 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13594 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13622 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13638 | 15 | — | 0170-catalogs.js |
| unitsIn | 13655 | 14 | — | 0170-catalogs.js |
| unitNote | 13669 | 1 | — | 0170-catalogs.js |
| conversionChips | 13699 | 13 | — | 0170-catalogs.js |
| nameChips | 13714 | 40 | — | 0170-catalogs.js |
| unitCategory | 13755 | 4 | — | 0170-catalogs.js |
| showSuggest | 13759 | 11 | — | 0170-catalogs.js |
| applySuggest | 13771 | 22 | — | 0170-catalogs.js |
| ARG_WORDS | 13798 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 13840 | 62 | — | 0170-catalogs.js |
| argContext | 13908 | 18 | — | 0170-catalogs.js |
| updateArgHint | 13926 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 13963 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 13995 | 1 | — | 0180-plot.js |
| topParts | 13997 | 12 | — | 0180-plot.js |
| topEquals | 14010 | 9 | — | 0180-plot.js |
| polarText | 14020 | 1 | — | 0180-plot.js |
| lineItems | 14022 | 28 | — | 0180-plot.js |
| equal2dKey | 14054 | 1 | — | 0180-plot.js |
| equal2dFor | 14055 | 9 | — | 0180-plot.js |
| plotItems | 14064 | 7 | — | 0180-plot.js |
| itemDefines | 14074 | 1 | — | 0180-plot.js |
| boxKind | 14089 | 1 | — | 0180-plot.js |
| tRange | 14091 | 1 | — | 0180-plot.js |
| sampleCurve | 14093 | 28 | — | 0180-plot.js |
| marchCells | 14123 | 48 | — | 0180-plot.js |
| gridAxis | 14171 | 1 | — | 0180-plot.js |
| computeImplicit | 14173 | 50 | — | 0180-plot.js |
| implicitWindow | 14224 | 8 | — | 0180-plot.js |
| shownExpr | 14235 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14247 | 1 | — | 0190-sliders.js |
| fkLetters | 14250 | 4 | — | 0190-sliders.js |
| sliderLetters | 14254 | 10 | — | 0190-sliders.js |
| withSliders | 14265 | 4 | — | 0190-sliders.js |
| sliderOf | 14272 | 9 | — | 0190-sliders.js |
| sliderSet | 14281 | 5 | — | 0190-sliders.js |
| sliderValues | 14286 | 5 | — | 0190-sliders.js |
| sliderShown | 14291 | 1 | — | 0190-sliders.js |
| sliderBox | 14294 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14422 | 22 | — | 0190-sliders.js |
| sliderGif | 14446 | 39 | — | 0190-sliders.js |
| frameWithBand | 14486 | 12 | — | 0190-sliders.js |
| closedCurve | 14500 | 6 | — | 0190-sliders.js |
| selfCrossings | 14512 | 35 | — | 0190-sliders.js |
| crossesItself | 14547 | 40 | — | 0190-sliders.js |
| polarCover | 14596 | 42 | — | 0190-sliders.js |
| overlapShare | 14638 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14678 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14709 | 1 | — | 0190-sliders.js |
| curveValue | 14710 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 14731 | 23 | — | 0190-sliders.js |
| computeCurves | 14754 | 12 | — | 0190-sliders.js |
| curvesBox | 14767 | 8 | — | 0190-sliders.js |
| drawCurves | 14775 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 14795 | 10 | — | 0190-sliders.js |
| openPlot | 14805 | 213 | — | 0190-sliders.js |
| openPlotWith | 15026 | 30 | — | 0190-sliders.js |
| askEngine | 15061 | 4 | — | 0190-sliders.js |
| askNumber | 15070 | 4 | — | 0190-sliders.js |
| askText | 15076 | 1 | — | 0190-sliders.js |
| withoutC | 15080 | 8 | — | 0190-sliders.js |
| applyPending | 15089 | 45 | — | 0190-sliders.js |
| compute | 15134 | 98 | — | 0190-sliders.js |
| autoView | 15232 | 50 | — | 0190-sliders.js |
| ctlRoom | 15283 | 4 | — | 0190-sliders.js |
| withoutRoom | 15288 | 5 | — | 0190-sliders.js |
| gifRoom | 15294 | 5 | — | 0190-sliders.js |
| niceStep | 15299 | 6 | — | 0190-sliders.js |
| fmt | 15306 | 7 | — | 0190-sliders.js |
| gridValues | 15315 | 8 | — | 0190-sliders.js |
| viewOk | 15324 | 4 | — | 0190-sliders.js |
| draw | 15328 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15439 | 27 | — | 0190-sliders.js |
| shortValue | 15468 | 10 | — | 0190-sliders.js |
| zoom | 15478 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15509 | 134 | — | 0190-sliders.js |
| showPoint | 15643 | 22 | — | 0190-sliders.js |
| setItems | 15666 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15698 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 15746 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 15747 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 15752 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 15768 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 15772 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 15773 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 15788 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 15817 | 10 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 15831 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 15856 | 52 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 15918 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 15923 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 15924 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 15926 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 15930 | 10 | — | 0210-integrals-for-lengths-areas.js |
| arcText | 15942 | 13 | — | 0210-integrals-for-lengths-areas.js |
| symText | 15956 | 5 | — | 0210-integrals-for-lengths-areas.js |
| surfaceText | 15962 | 4 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 15971 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 15997 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 16015 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 16039 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 16051 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 16060 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 16063 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 16065 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 16073 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 16093 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 16116 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 16124 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 16126 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 16140 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 16166 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 16168 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 16174 | 15 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 16189 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16197 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16199 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16219 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16242 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16248 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16255 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16277 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16308 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16314 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16324 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16356 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16376 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16378 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16388 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16406 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16414 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16421 | 14 | — | 0220-only-where-the-functions.js |
| intersectParts | 16438 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16450 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16463 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16465 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16470 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16476 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16477 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16479 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16480 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16487 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16497 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16505 | 50 | — | 0220-only-where-the-functions.js |
| arcByValues | 16557 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16562 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16570 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16585 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16617 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 16686 | 65 | — | 0230-area.js |
| syncAreaBox | 16752 | 8 | — | 0230-area.js |
| setAreaOpen | 16762 | 11 | — | 0230-area.js |
| revToggled | 16775 | 11 | — | 0230-area.js |
| revFailed | 16794 | 6 | — | 0230-area.js |
| revLit | 16800 | 1 | — | 0230-area.js |
| revTo3d | 16801 | 25 | — | 0230-area.js |
| revHint | 16828 | 13 | — | 0230-area.js |
| revReady | 16843 | 7 | — | 0230-area.js |
| buildShapes | 16854 | 27 | — | 0230-area.js |
| buildShapes2d | 16881 | 1 | — | 0230-area.js |
| drawShape2d | 16884 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 16896 | 23 | — | 0230-area.js |
| areaG | 16919 | 1 | — | 0230-area.js |
| areaTyped | 16923 | 1 | — | 0230-area.js |
| areaPairChanged | 16924 | 69 | — | 0230-area.js |
| areaEdgeMoved | 16996 | 16 | — | 0230-area.js |
| findCrossings | 17016 | 44 | — | 0230-area.js |
| crossingsOver | 17063 | 12 | — | 0230-area.js |
| niceNumber | 17077 | 14 | — | 0230-area.js |
| short | 17091 | 1 | — | 0230-area.js |
| splitRoots | 17093 | 8 | — | 0230-area.js |
| computeArea | 17104 | 12 | — | 0230-area.js |
| areaNotDrawn | 17117 | 10 | — | 0230-area.js |
| areaKey | 17128 | 4 | — | 0230-area.js |
| showAreaMode | 17132 | 7 | — | 0230-area.js |
| setAreaMode | 17139 | 11 | — | 0230-area.js |
| revealArea | 17151 | 9 | — | 0230-area.js |
| computeAreaOnly | 17161 | 95 | — | 0230-area.js |
| seriesY | 17258 | 11 | — | 0230-area.js |
| drawArea | 17269 | 88 | — | 0230-area.js |
| fmtK | 17358 | 5 | — | 0230-area.js |
| revState | 17364 | 4 | — | 0230-area.js |
| revUndoable | 17368 | 12 | — | 0230-area.js |
| revRestore | 17380 | 7 | — | 0230-area.js |
| revOpen | 17388 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17407 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17408 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17410 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17415 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17427 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17430 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17443 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17458 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17507 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17514 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17521 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17532 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17555 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17576 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17590 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17600 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17604 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 17659 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 17661 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 17807 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 17834 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 17925 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 18071 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 18103 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 18116 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 18132 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 18133 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 18135 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 18147 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 18160 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 18167 | 4 | — | 0240-solids-of-revolution.js |
| radText | 18171 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18182 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18388 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18405 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18571 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18589 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18592 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18616 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18636 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18643 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 18668 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 18681 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 18747 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 18860 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 18895 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 18908 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 18938 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 18960 | 1 | — | 0260-volume.js |
| shapeTo3d | 18962 | 7 | — | 0260-volume.js |
| buildVolume3d | 18969 | 146 | — | 0260-volume.js |
| volumeAuto | 19117 | 10 | — | 0260-volume.js |
| volumeAndSurface | 19129 | 7 | — | 0260-volume.js |
| drawSphere | 19138 | 26 | — | 0260-volume.js |
| clearVolume | 19165 | 8 | — | 0260-volume.js |
| setVolumeShade | 19175 | 15 | — | 0260-volume.js |
| solidNow | 19198 | 7 | — | 0260-volume.js |
| showSolidValues | 19205 | 17 | — | 0260-volume.js |
| solidRefresh | 19223 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19228 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19235 | 30 | — | 0260-volume.js |
| volumeSetup | 19266 | 10 | — | 0260-volume.js |
| realRegion | 19286 | 10 | — | 0260-volume.js |
| findRealRegion | 19296 | 58 | — | 0260-volume.js |
| signChanges | 19355 | 9 | — | 0260-volume.js |
| polar | 19364 | 1 | — | 0260-volume.js |
| regionExpr | 19367 | 6 | — | 0260-volume.js |
| regionNumeric | 19375 | 10 | — | 0260-volume.js |
| regionDigits | 19386 | 1 | — | 0260-volume.js |
| regionExact | 19392 | 1 | — | 0260-volume.js |
| regionIntegral | 19395 | 8 | — | 0260-volume.js |
| aboutValue | 19404 | 1 | — | 0260-volume.js |
| computeVolume | 19407 | 32 | — | 0260-volume.js |
| encOffer | 19442 | 9 | — | 0260-volume.js |
| computeSurface | 19453 | 71 | — | 0260-volume.js |
| encD | 19547 | 1 | — | 0260-volume.js |
| encGrid | 19549 | 5 | — | 0260-volume.js |
| encParts | 19555 | 22 | — | 0260-volume.js |
| encEdge | 19579 | 14 | — | 0260-volume.js |
| nearSimples | 19594 | 12 | — | 0260-volume.js |
| nearSimple | 19606 | 1 | — | 0260-volume.js |
| shiftSq | 19608 | 1 | — | 0260-volume.js |
| encValues | 19610 | 1 | — | 0260-volume.js |
| encRound | 19612 | 39 | — | 0260-volume.js |
| encRect | 19653 | 33 | — | 0260-volume.js |
| encSum | 19688 | 28 | — | 0260-volume.js |
| encNumeric | 19718 | 6 | — | 0260-volume.js |
| encText | 19725 | 12 | — | 0260-volume.js |
| encExpr | 19739 | 13 | — | 0260-volume.js |
| encIntegral | 19754 | 20 | — | 0260-volume.js |
| encRegion | 19777 | 34 | — | 0260-volume.js |
| computeEnclosed | 19812 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 19902 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 19903 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 19916 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 19928 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 19949 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 19951 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 20051 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 20124 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 20141 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 20141 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 20143 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 20151 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 20166 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 20174 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20180 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20215 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20225 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20237 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20321 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20327 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20336 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20415 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20417 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20426 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20451 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20482 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20548 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20568 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20581 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20592 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20593 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20599 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20657 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 20658 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 20658 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 20659 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 20660 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 20661 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 20662 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 20699 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 20713 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 20714 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 20720 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 20744 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 20753 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 20788 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 20795 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 20798 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 20805 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 20823 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 20830 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 20858 | 6 | — | 0290-3d-plot-1.js |
| viridis | 20865 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 20870 | 1 | — | 0290-3d-plot-1.js |
| build3d | 20871 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 21061 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 21074 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 21124 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 21132 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 21148 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21182 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21200 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21201 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21208 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21214 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21226 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21231 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21246 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21265 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21286 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21336 | 10 | — | 0290-3d-plot-1.js |
| labText | 21347 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21350 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21351 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21362 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21377 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21382 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21401 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21416 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21445 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21447 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21449 | 1 | — | 0290-3d-plot-1.js |
| digits | 21451 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21461 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21465 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21472 | 29 | — | 0290-3d-plot-1.js |
| digText | 21502 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21511 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21513 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21515 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21519 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21531 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21611 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21620 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21636 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21643 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 21816 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 21843 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 21872 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 21893 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 21905 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 21918 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 21931 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 21989 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 21992 | 12 | — | 0290-3d-plot-1.js |
| specRims | 22021 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 22099 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 22130 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 22171 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22216 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22223 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22229 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22238 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22243 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22249 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22250 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22251 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22255 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22256 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22257 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22265 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22317 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22341 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22398 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22428 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22461 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22485 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22492 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22551 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22558 | 177 | — | 0300-3d-plot-2.js |
| matLook | 22769 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 22788 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 22831 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 22834 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 22835 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 22837 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 22841 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 22847 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 22962 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 23011 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 23031 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 23166 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23179 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23236 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23357 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23522 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23565 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 23766 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 23787 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 23789 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 23800 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 23819 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 23850 | 1 | — | 0310-3d-plot-3.js |
| pp | 23852 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 23855 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 23862 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 23872 | 5 | — | 0310-3d-plot-3.js |
| earClip | 23879 | 32 | — | 0310-3d-plot-3.js |
| revolve | 23917 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 23957 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 23965 | 5 | — | 0310-3d-plot-3.js |
| extrude | 23972 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 24002 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 24004 | 5 | — | 0310-3d-plot-3.js |
| headPts | 24011 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 24028 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 24042 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 24117 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24232 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24302 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24331 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24384 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24409 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24468 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24480 | 251 | — | 0310-3d-plot-3.js |
| modelData | 24732 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 24736 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25523 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25536 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25557 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25588 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 25808 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 25809 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 25811 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 25820 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 25821 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 25823 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 25826 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 25827 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 25833 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 25844 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 25845 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 25858 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 25891 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 25905 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 25925 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 25948 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 25972 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 25992 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 26009 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 26014 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 26020 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 26034 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 26035 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 26052 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 26078 | 11 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 26092 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 26116 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 26129 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 26156 | 533 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 26699 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 26705 | 1 | — | 0340-solid-from-a-profile.js |
| pfRises | 26709 | 1 | — | 0340-solid-from-a-profile.js |
| pfDec | 26710 | 1 | — | 0340-solid-from-a-profile.js |
| pfFrom | 26711 | 5 | — | 0340-solid-from-a-profile.js |
| pfPoints | 26717 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 26736 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 26794 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 26798 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 26804 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 26812 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 26825 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 27030 | 50 | sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 27087 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 27090 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 27093 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 27094 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 27095 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 27121 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 27128 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 27140 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 27149 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 27169 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27192 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27198 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27202 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27221 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27259 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27303 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27337 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27339 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27340 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27346 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27348 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27360 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27373 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27385 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27396 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27415 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27428 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27450 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27457 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27469 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27474 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27519 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27547 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27562 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27610 | 247 | — | 0370-volume-from-measured-values.js |
| showSphere | 27858 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 27883 | 14 | — | 0380-user-definitions.js |
| noteNames | 27898 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 27917 | 8 | — | 0380-user-definitions.js |
| noArgument | 27926 | 1 | — | 0380-user-definitions.js |
| savedForm | 27928 | 5 | — | 0380-user-definitions.js |
| defineAgain | 27933 | 30 | — | 0380-user-definitions.js |
| renameDef | 27967 | 9 | — | 0380-user-definitions.js |
| keepSaved | 27978 | 5 | — | 0380-user-definitions.js |
| defsNow | 28016 | 4 | — | 0380-user-definitions.js |
| definitionBack | 28022 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 28038 | 1 | — | 0380-user-definitions.js |
| openDefs | 28039 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 28194 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 28202 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 28221 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28249 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28259 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28260 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 28269 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 28280 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 28290 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 28334 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28355 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28367 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28380 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28393 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28394 | 28 | — | 0400-history-search-selection.js |
| selKey | 28427 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28428 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28452 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28477 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28485 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28514 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 28522 | 12 | — | 0400-history-search-selection.js |
| selMore | 28534 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 28607 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28612 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 28624 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 28625 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 28641 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 28650 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 28680 | 12 | — | 0410-memory-keys.js |
| memDecimal | 28694 | 7 | — | 0410-memory-keys.js |
| showMemory | 28701 | 10 | — | 0410-memory-keys.js |
| memOp | 28717 | 18 | memory | 0410-memory-keys.js |
| unitNow | 28736 | 1 | — | 0410-memory-keys.js |
| memRecall | 28745 | 3 | — | 0410-memory-keys.js |
| memAdd | 28750 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_231 | 28820 | 14 | — | 0420-what-is-new.js |
| NEWS_23 | 28834 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 28851 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 28856 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 28873 | 9 | — | 0420-what-is-new.js |
| newsOlder | 28883 | 5 | — | 0420-what-is-new.js |
| CARDS | 28890 | 7 | — | 0420-what-is-new.js |
| tryTextbook | 28898 | 5 | — | 0420-what-is-new.js |
| closeNews | 28905 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 28906 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 28950 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 28973 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 28974 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 28977 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 28988 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 28990 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 29019 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 29029 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 29034 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 29043 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 29093 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 29095 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 29111 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 29121 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 29131 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 29139 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 29141 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 29162 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 29184 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 29202 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 29211 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 29228 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 29231 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 29237 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 29246 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 29256 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 29267 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29292 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29296 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29303 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29324 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29325 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29339 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29345 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29351 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29366 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29470 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29477 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 29505 | 4 | — | 0440-everyday-calculations.js |
| readBox | 29511 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 29520 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 29527 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 29534 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 29536 | 1 | — | 0440-everyday-calculations.js |
| decOf | 29542 | 3 | — | 0440-everyday-calculations.js |
| decShown | 29547 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 29552 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 29553 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 29554 | 7 | — | 0440-everyday-calculations.js |
| numBox | 29563 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 29568 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 29579 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 29586 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 29610 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 29613 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 29630 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 29661 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 29668 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 29671 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 29674 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 29678 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 29689 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 29708 | 220 | — | 0440-everyday-calculations.js |
| showTable | 29930 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 29947 | 1 | — | 0440-everyday-calculations.js |
| csvText | 29949 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 29957 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 29961 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 29968 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 29977 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 29984 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 29991 | 14 | — | 0440-everyday-calculations.js |
| ROUNDING | 30014 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 30015 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 30019 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 30031 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 30045 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 30107 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 30140 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 30227 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 30240 | 32 | — | 0440-everyday-calculations.js |
| fxOf | 30277 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 30279 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30281 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30284 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30291 | 1 | — | 0440-everyday-calculations.js |
| grown | 30294 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30296 | 76 | — | 0440-everyday-calculations.js |
| yearLabel | 30375 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30377 | 33 | — | 0440-everyday-calculations.js |
| investLine | 30416 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 30423 | 1 | — | 0445-everyday-calculations-2.js |
| money | 30425 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 30426 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 30428 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 30428 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 30430 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 30432 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 30435 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 30439 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 30439 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 30441 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 30442 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 30443 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 30445 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 30447 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 30460 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 30464 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 30465 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 30469 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 30528 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 30538 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 30548 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 30646 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 30720 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 30769 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 30846 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 30890 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 30900 | 56 | — | 0445-everyday-calculations-2.js |
| eraOf | 30960 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 30967 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 30969 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 30989 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 30990 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 30991 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 30993 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 30996 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 30997 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 31043 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 31058 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 31062 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 31068 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 31074 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 31121 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 31137 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 31139 | 5 | — | 0460-statistics-1.js |
| statNum | 31145 | 12 | — | 0460-statistics-1.js |
| statNumAll | 31160 | 5 | — | 0460-statistics-1.js |
| statVal | 31169 | 4 | — | 0460-statistics-1.js |
| statPlain | 31181 | 3 | — | 0460-statistics-1.js |
| statTextTo | 31192 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 31204 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 31216 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 31229 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 31236 | 4 | — | 0460-statistics-1.js |
| statMedian | 31246 | 1 | — | 0460-statistics-1.js |
| statSum | 31250 | 5 | — | 0460-statistics-1.js |
| statOne | 31256 | 17 | — | 0460-statistics-1.js |
| allSame | 31276 | 1 | — | 0460-statistics-1.js |
| statLine | 31279 | 17 | — | 0460-statistics-1.js |
| statR2 | 31298 | 10 | — | 0460-statistics-1.js |
| statModels | 31309 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 31426 | 5 | — | 0460-statistics-1.js |
| noteAmount | 31440 | 1 | — | 0460-statistics-1.js |
| notePut | 31441 | 1 | — | 0460-statistics-1.js |
| noteSum | 31442 | 1 | — | 0460-statistics-1.js |
| noteExpand | 31443 | 21 | — | 0460-statistics-1.js |
| slipKey | 31492 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 31494 | 155 | — | 0460-statistics-1.js |
| importDecode | 31664 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 31682 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 31703 | 7 | — | 0460-statistics-1.js |
| importParse | 31711 | 33 | — | 0460-statistics-1.js |
| importFailText | 31744 | 11 | — | 0460-statistics-1.js |
| messageSheet | 31757 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 31772 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 31848 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 31872 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 31878 | 2 | — | 0460-statistics-1.js |
| noteWord | 31882 | 1 | — | 0460-statistics-1.js |
| noteUses | 31884 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 31898 | 684 | statImport | 0460-statistics-1.js |
| statLgamma | 32587 | 9 | — | 0470-statistics-2.js |
| DISTS | 32597 | 7 | — | 0470-statistics-2.js |
| distCheck | 32606 | 7 | — | 0470-statistics-2.js |
| distPdf | 32614 | 14 | — | 0470-statistics-2.js |
| distMoments | 32649 | 7 | — | 0470-statistics-2.js |
| distRange | 32656 | 8 | — | 0470-statistics-2.js |
| distExpr | 32670 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 32687 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 32730 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 32758 | 15 | — | 0470-statistics-2.js |
| niceTicks | 32774 | 8 | — | 0470-statistics-2.js |
| tickNum | 32782 | 1 | — | 0470-statistics-2.js |
| binStep | 32786 | 10 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 32797 | 1 | — | 0470-statistics-2.js |
| fitLocked | 32799 | 1 | — | 0470-statistics-2.js |
| statsNow | 32805 | 1 | — | 0470-statistics-2.js |
| statsWith | 32812 | 7 | — | 0470-statistics-2.js |
| statOneDec | 32824 | 20 | — | 0470-statistics-2.js |
| statSqrt | 32847 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 32861 | 747 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 33612 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 33618 | 5 | — | 0470-statistics-2.js |
| unitKind | 33636 | 1 | — | 0470-statistics-2.js |
| convUnits | 33639 | 1 | — | 0470-statistics-2.js |
| unitShort | 33641 | 1 | — | 0470-statistics-2.js |
| unitName | 33643 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 33645 | 1 | — | 0470-statistics-2.js |
| unitKindName | 33646 | 1 | — | 0470-statistics-2.js |
| unitGroup | 33648 | 1 | — | 0470-statistics-2.js |
| unitBeside | 33650 | 4 | — | 0470-statistics-2.js |
| plainText | 33660 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 33662 | 6 | — | 0470-statistics-2.js |
| currencySign | 33669 | 6 | — | 0470-statistics-2.js |
| unitFlag | 33676 | 1 | — | 0470-statistics-2.js |
| usualUnits | 33678 | 2 | — | 0470-statistics-2.js |
| lastUnits | 33681 | 1 | — | 0470-statistics-2.js |
| unitParts | 33683 | 13 | — | 0470-statistics-2.js |
| unitWords | 33697 | 1 | — | 0470-statistics-2.js |
| unitFind | 33699 | 21 | — | 0470-statistics-2.js |
| pickUnit | 33721 | 33 | — | 0470-statistics-2.js |
| openConverter | 33756 | 5 | — | 0470-statistics-2.js |
| convertPane | 33768 | 6 | — | 0470-statistics-2.js |
| buildConverter | 33775 | 255 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 34236 | 1 | — | 0480-tools-1.js |
| toolMatches | 34237 | 6 | — | 0480-tools-1.js |
| toolTexts | 34248 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 34261 | 1 | — | 0480-tools-1.js |
| loadIT0 | 34270 | 4 | — | 0480-tools-1.js |
| toolMoment | 34279 | 1 | — | 0480-tools-1.js |
| toolCopy | 34280 | 1 | — | 0480-tools-1.js |
| toolKeep | 34281 | 1 | — | 0480-tools-1.js |
| toolMemo | 34283 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 34284 | 1 | — | 0480-tools-1.js |
| itApi | 34285 | 8 | — | 0480-tools-1.js |
| loadCAD | 34294 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 34300 | 4 | — | 0480-tools-1.js |
| cadApi | 34304 | 12 | — | 0480-tools-1.js |
| openCAD | 34316 | 4 | — | 0480-tools-1.js |
| pickCad | 34322 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 34347 | 8 | — | 0480-tools-1.js |
| cadArrived | 34355 | 26 | — | 0480-tools-1.js |
| loadAR | 34382 | 1 | — | 0480-tools-1.js |
| loadAR0 | 34385 | 4 | — | 0480-tools-1.js |
| arApi | 34391 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 34398 | 3 | — | 0480-tools-1.js |
| loadTech | 34404 | 4 | — | 0480-tools-1.js |
| jsonOf | 34408 | 1 | — | 0480-tools-1.js |
| techApi | 34409 | 23 | — | 0480-tools-1.js |
| openTech | 34432 | 3 | — | 0480-tools-1.js |
| openToolLine | 34436 | 1 | — | 0480-tools-1.js |
| itKindOf | 34441 | 17 | — | 0480-tools-1.js |
| itWork | 34458 | 4 | — | 0480-tools-1.js |
| itPreview | 34463 | 8 | — | 0480-tools-1.js |
| itCommit | 34472 | 13 | — | 0480-tools-1.js |
| updateItBand | 34488 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 34504 | 3 | — | 0480-tools-1.js |
| useTool | 34507 | 11 | — | 0480-tools-1.js |
| toolRow | 34518 | 5 | — | 0480-tools-1.js |
| openTools | 34523 | 57 | — | 0480-tools-1.js |
| PH_CATS | 34589 | 2 | — | 0480-tools-1.js |
| PV | 34592 | 23 | — | 0480-tools-1.js |
| PHYS | 34617 | 146 | — | 0480-tools-1.js |
| sigDigits | 34764 | 8 | — | 0480-tools-1.js |
| sigRound | 34776 | 17 | — | 0480-tools-1.js |
| unitShow | 34794 | 1 | — | 0480-tools-1.js |
| supNum | 34795 | 1 | — | 0480-tools-1.js |
| unitDim | 34798 | 8 | — | 0480-tools-1.js |
| closedExpr | 34809 | 1 | — | 0480-tools-1.js |
| physValue | 34810 | 16 | — | 0480-tools-1.js |
| physParse | 34827 | 6 | — | 0480-tools-1.js |
| physAsk | 34846 | 1 | — | 0480-tools-1.js |
| physGate | 34848 | 21 | — | 0480-tools-1.js |
| physSolve | 34869 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 34921 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 35118 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 35119 | 1 | — | 0480-tools-1.js |
| prRng | 35122 | 5 | — | 0480-tools-1.js |
| prGcd | 35127 | 1 | — | 0480-tools-1.js |
| prQ | 35128 | 1 | — | 0480-tools-1.js |
| prQtext | 35129 | 1 | — | 0480-tools-1.js |
| prPoly | 35132 | 9 | — | 0480-tools-1.js |
| prMake | 35142 | 75 | — | 0480-tools-1.js |
| prSteps | 35218 | 1 | — | 0480-tools-1.js |
| prAsk | 35219 | 6 | — | 0480-tools-1.js |
| prAnswer | 35226 | 8 | — | 0480-tools-1.js |
| prParts | 35235 | 7 | — | 0480-tools-1.js |
| prJudge | 35243 | 23 | — | 0480-tools-1.js |
| prHint | 35267 | 11 | — | 0480-tools-1.js |
| prRedo | 35278 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 35279 | 1 | — | 0480-tools-1.js |
| prRedoDel | 35280 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 35284 | 2 | — | 0480-tools-1.js |
| prIsIT | 35286 | 1 | — | 0480-tools-1.js |
| prSub | 35287 | 1 | — | 0480-tools-1.js |
| prGroup4 | 35288 | 1 | — | 0480-tools-1.js |
| prMakeIT | 35289 | 76 | — | 0480-tools-1.js |
| prAskIT | 35365 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 35391 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 35403 | 18 | — | 0480-tools-1.js |
| prHintIT | 35422 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 35450 | 32 | — | 0480-tools-1.js |
| itGoName | 35598 | 6 | — | 0490-tools-2.js |
| itGo | 35604 | 4 | — | 0490-tools-2.js |
| itIndexInto | 35609 | 23 | — | 0490-tools-2.js |
| openITIndex | 35632 | 12 | — | 0490-tools-2.js |
| prPrintPage | 35646 | 13 | — | 0490-tools-2.js |
| prPrint | 35659 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 35669 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 35779 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 35863 | 1 | — | 0490-tools-2.js |
| cardOf | 35872 | 1 | — | 0490-tools-2.js |
| levelName | 35873 | 1 | — | 0490-tools-2.js |
| openLearn | 35874 | 30 | — | 0490-tools-2.js |
| cardGraph | 35905 | 37 | — | 0490-tools-2.js |
| cardExample | 35946 | 18 | — | 0490-tools-2.js |
| cardSection | 35964 | 1 | — | 0490-tools-2.js |
| symLearned | 35981 | 1 | — | 0490-tools-2.js |
| symDictInto | 35982 | 25 | — | 0490-tools-2.js |
| symExample | 36011 | 7 | — | 0490-tools-2.js |
| symSlider | 36019 | 28 | — | 0490-tools-2.js |
| openSymCard | 36048 | 25 | — | 0490-tools-2.js |
| openSymPractice | 36075 | 33 | — | 0490-tools-2.js |
| openCard | 36109 | 34 | — | 0490-tools-2.js |
| autoArgs | 36144 | 1 | — | 0490-tools-2.js |
| openAutoCard | 36145 | 27 | — | 0490-tools-2.js |
| keyWhere | 36176 | 8 | — | 0490-tools-2.js |
| howShown | 36184 | 1 | — | 0490-tools-2.js |
| howGo | 36185 | 1 | — | 0490-tools-2.js |
| howRow | 36186 | 9 | — | 0490-tools-2.js |
| cardForLine | 36196 | 24 | — | 0490-tools-2.js |
| cardKeys | 36221 | 1 | — | 0490-tools-2.js |
| cardHow | 36226 | 7 | — | 0490-tools-2.js |
| lsE | 36234 | 1 | — | 0490-tools-2.js |
| lsS | 36235 | 1 | — | 0490-tools-2.js |
| ownText | 36237 | 1 | — | 0490-tools-2.js |
| lessonFill | 36248 | 10 | — | 0490-tools-2.js |
| prHow | 36260 | 1 | — | 0490-tools-2.js |
| unitSheet | 36263 | 10 | — | 0490-tools-2.js |
| newestLine | 36276 | 1 | — | 0490-tools-2.js |
| openToolId | 36277 | 1 | — | 0490-tools-2.js |
| open3dTry | 36278 | 7 | — | 0490-tools-2.js |
| needLine | 36285 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 36286 | 36 | — | 0490-tools-2.js |
| openAppCard | 36322 | 9 | — | 0490-tools-2.js |
| ownFormulas | 36341 | 4 | — | 0490-tools-2.js |
| openAreaTool | 36346 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 36354 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 36366 | 8 | — | 0500-lists.js |
| openLists | 36374 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 36398 | 2 | — | 0510-result-actions.js |
| copyActs | 36400 | 1 | — | 0510-result-actions.js |
| valueSheet | 36401 | 6 | — | 0510-result-actions.js |
| resultSheet | 36415 | 11 | — | 0510-result-actions.js |
| shownToEngine | 36428 | 7 | — | 0510-result-actions.js |
| keepResult | 36443 | 8 | — | 0510-result-actions.js |
| keepResultLine | 36453 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 36629 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 36837 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 36879 | 1 | — | 0520-settings.js |
| updateChips | 36880 | 12 | — | 0520-settings.js |
| fitBar | 36900 | 6 | — | 0520-settings.js |
| fitEntry | 36925 | 27 | — | 0520-settings.js |
| fieldInSight | 36954 | 6 | — | 0520-settings.js |
| setPrecisionNow | 36964 | 10 | — | 0520-settings.js |
| precisionOther | 36975 | 6 | — | 0520-settings.js |
| cycle | 36981 | 7 | — | 0520-settings.js |
| quickNow | 36992 | 1 | — | 0520-settings.js |
| quickSheet | 36993 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 37015 | 6 | — | 0520-settings.js |
| saveSettings | 37026 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 37044 | 5 | — | 0530-about.js |
| shareApp | 37050 | 6 | — | 0530-about.js |
| sendFeedback | 37058 | 9 | — | 0530-about.js |
| openAbout | 37067 | 51 | — | 0530-about.js |
| loadLicenses | 37119 | 10 | — | 0530-about.js |
| openLicenses | 37129 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 37158 | 1 | — | 0540-pro.js |
| proPrompt | 37164 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 37201 | 5 | — | 0540-pro.js |
| openTerms | 37209 | 1 | — | 0540-pro.js |
| cautionLine | 37215 | 4 | — | 0540-pro.js |
| joinSentences | 37220 | 4 | — | 0540-pro.js |
| PRO_FIXED | 37225 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 37237 | 1 | — | 0540-pro.js |
| PRO_LINE | 37239 | 24 | — | 0540-pro.js |
| PRO_INFO | 37264 | 32 | — | 0540-pro.js |
| proFeatures | 37300 | 7 | — | 0540-pro.js |
| proIco | 37330 | 6 | — | 0540-pro.js |
| freeFeatures | 37337 | 6 | — | 0540-pro.js |
| openPro | 37343 | 7 | — | 0540-pro.js |
| proStrip | 37354 | 18 | — | 0540-pro.js |
| fillPro | 37372 | 78 | — | 0540-pro.js |
| buyPro | 37450 | 4 | — | 0540-pro.js |
| restorePro | 37454 | 5 | — | 0540-pro.js |
| proChanged | 37460 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 37476 | 30 | — | 0550-export.js |
| plainNumber | 37511 | 4 | — | 0550-export.js |
| clearHistImport | 37523 | 4 | histImport | 0550-export.js |
| importHistory | 37527 | 6 | histImport | 0550-export.js |
| csvContext | 37548 | 6 | — | 0550-export.js |
| readContext | 37554 | 13 | — | 0550-export.js |
| mapSnapshot | 37567 | 1 | — | 0550-export.js |
| fitFormOk | 37572 | 1 | — | 0550-export.js |
| histArith | 37573 | 1 | — | 0550-export.js |
| histValueOk | 37574 | 1 | — | 0550-export.js |
| saysExact | 37577 | 1 | — | 0550-export.js |
| keptValueOk | 37578 | 1 | — | 0550-export.js |
| histDec | 37586 | 1 | — | 0550-export.js |
| histKindCell | 37594 | 1 | — | 0550-export.js |
| histValueCell | 37602 | 1 | — | 0550-export.js |
| histSolFits | 37605 | 9 | — | 0550-export.js |
| histValueFits | 37617 | 21 | — | 0550-export.js |
| histToolFromFile | 37642 | 15 | — | 0550-export.js |
| exprForm | 37661 | 1 | — | 0550-export.js |
| histKeyExpr | 37662 | 1 | — | 0550-export.js |
| histFromComma | 37664 | 7 | — | 0550-export.js |
| histFromFile | 37675 | 6 | — | 0550-export.js |
| histExprFromFile | 37684 | 4 | — | 0550-export.js |
| histMinute | 37690 | 1 | — | 0550-export.js |
| histFileSame | 37703 | 23 | — | 0550-export.js |
| histAnswerKey | 37729 | 6 | — | 0550-export.js |
| histSameLine | 37738 | 2 | — | 0550-export.js |
| renumberRead | 37744 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 37759 | 6 | — | 0550-export.js |
| parseHistoryFile | 37766 | 94 | — | 0550-export.js |
| histCsvKey | 37885 | 1 | — | 0550-export.js |
| readHistoryFile | 37894 | 85 | histPinned | 0550-export.js |
| historyFileText | 37983 | 1 | — | 0550-export.js |
| exportHistory | 37986 | 18 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 38010 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 38015 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 38023 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 38033 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 38039 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 38048 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 38066 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 38096 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 38119 | 7 | — | 0560-quick-ways-into-the.js |
| saveText | 38131 | 11 | savingWhat | 0560-quick-ways-into-the.js |
| fileSaved | 38142 | 15 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 38180 | 7 | — | 0570-back-pause.js |
| resetKeys | 38191 | 5 | — | 0570-back-pause.js |
| resetSheet | 38196 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 38221 | 12 | — | 0570-back-pause.js |
| undoReady | 38235 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 38239 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 38241 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 38244 | 7 | — | 0570-back-pause.js |
| resetAll | 38251 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 38281 | 5 | — | 0570-back-pause.js |
| putBackDefs | 38290 | 23 | — | 0570-back-pause.js |
| defsOf | 38313 | 1 | — | 0570-back-pause.js |
| namesGone | 38315 | 10 | — | 0570-back-pause.js |
| putBackLater | 38328 | 7 | — | 0570-back-pause.js |
| lostSheet | 38337 | 10 | — | 0570-back-pause.js |
| resetUndo | 38347 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 38408 | 7 | — | 0570-back-pause.js |
| backupPartOf | 38417 | 4 | — | 0570-back-pause.js |
| plainObj | 38421 | 1 | — | 0570-back-pause.js |
| keptInner | 38423 | 1 | — | 0570-back-pause.js |
| nameOk | 38425 | 1 | — | 0570-back-pause.js |
| textOk | 38426 | 1 | — | 0570-back-pause.js |
| defVarOk | 38427 | 1 | — | 0570-back-pause.js |
| defFuncOk | 38428 | 1 | — | 0570-back-pause.js |
| symIdsOk | 38431 | 2 | — | 0570-back-pause.js |
| backupValue | 38434 | 57 | — | 0570-back-pause.js |
| backupCheck | 38494 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 38543 | 4 | — | 0570-back-pause.js |
| utf8Size | 38568 | 10 | — | 0570-back-pause.js |
| megabytes | 38578 | 1 | — | 0570-back-pause.js |
| groupedInt | 38579 | 1 | — | 0570-back-pause.js |
| backupOver | 38581 | 35 | — | 0570-back-pause.js |
| backupData | 38617 | 24 | — | 0570-back-pause.js |
| backupExport | 38641 | 31 | — | 0570-back-pause.js |
| backupSaved | 38673 | 12 | — | 0570-back-pause.js |
| backupImportPick | 38687 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 38705 | 13 | — | 0570-back-pause.js |
| backupArrived | 38719 | 7 | — | 0570-back-pause.js |
| backupSheet | 38727 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 38757 | 1 | — | 0570-back-pause.js |
| defineEach | 38759 | 13 | — | 0570-back-pause.js |
| backupApply | 38772 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 38823 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 38824 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 38857 | 3 | — | 0580-boot.js |
| activeSkin | 38860 | 1 | — | 0580-boot.js |
| skinFace | 38862 | 6 | — | 0580-boot.js |
| openSettingAt | 38869 | 8 | — | 0580-boot.js |
| openThemes | 38878 | 5 | — | 0580-boot.js |
| closeSkinTip | 38888 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 38889 | 21 | skinTip | 0580-boot.js |
| tellBars | 38913 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 38923 | 7 | — | 0580-boot.js |
| addKeyHint | 38931 | 4 | — | 0580-boot.js |
| syncKeyHints | 38935 | 6 | — | 0580-boot.js |
| fitKeyHints | 38943 | 13 | — | 0580-boot.js |
| applyTheme | 38957 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 38988 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 39013 | 19 | — | 0580-boot.js |
| chooseLanguage | 39035 | 5 | — | 0580-boot.js |
| langAutoLabel | 39041 | 5 | — | 0580-boot.js |
| langAutoNote | 39046 | 1 | — | 0580-boot.js |
| setLanguage | 39047 | 25 | — | 0580-boot.js |
| boot | 39096 | 29 | — | 0580-boot.js |
| startupMark | 39130 | 8 | — | 0580-boot.js |
| startEngine | 39138 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
