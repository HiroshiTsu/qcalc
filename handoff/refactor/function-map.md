# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 39,208、ページの関数の一番上の関数 1,799、共有の変数（let）123。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 24743 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 32868 | 747 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 31905 | 684 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 26163 | 533 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5747 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 33782 | 255 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| modelOverlay | 24487 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 27617 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 29715 | 220 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 14812 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 36636 | 208 | settings | 0520-settings.js |
| curveSolidShape | 18189 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 26832 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23572 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9716 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 20878 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 34928 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22565 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21650 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18412 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 12231 | 161 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| liquidMesh | 23364 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 31501 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 28046 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 18976 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 34624 | 146 | tools | 0480-tools-1.js |
| revShells | 17668 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 17932 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5043 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15516 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12401 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1874 | 7 | 10 | addToolLine, commitWork, keepResultLine, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2869 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| histNo | 1696 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11458 | 40 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1881 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2374 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 28227 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8831 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2836 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 28340 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 31777 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1878 | 57 | 2 | keepLine, releaseKept |
| histSel | 1856 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1883 | 8 | 2 | liveCell, liveCellOff |
| page | 2165 | 8 | 2 | setPage, settingsChanged |
| sugData | 13562 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1858 | 5 | 2 | memAdd, memOp |
| backupTip | 38829 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1856 | 4 | 2 | closeNews, showNews |
| fromBand | 1884 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5676 | 4 | 2 | commit, commitWork |
| ansLater | 569 | 3 | 2 | ansAgain, ansBack |
| committing | 5676 | 3 | 2 | commit, commitWork |
| skinTip | 38894 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 347 | 2 | 2 | hideToast, toast |
| histQuery | 1856 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1883 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1954 | 2 | 2 | autoFold, foldKeys |
| refitT | 854 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 938 | 1 | 2 | openSettings, saveSettings |
| livePending | 1882 | 1 | 2 | exprChanged, showPreview |
| previewAgain | 3590 | 1 | 2 | runPreview, stopPreview |
| commitWaiting | 5676 | 1 | 2 | commitWork, startEngine |
| nextOpts | 12890 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13562 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 37527 | 1 | 2 | clearHistImport, importHistory |
| savingWhat | 38137 | 1 | 2 | fileSaved, saveText |
| S | 903 | 81 | 1 | openSettings |
| NF | 970 | 46 | 1 | applyNumFmt |
| commaMode | 970 | 30 | 1 | applyNumFmt |
| engineReady | 3590 | 11 | 1 | startEngine |
| ansNos | 1714 | 10 | 1 | setAnsNos |
| PRO | 1256 | 6 | 1 | proChanged |
| dualKeys | 2374 | 6 | 1 | applyDualKeys |
| keysFolded | 2418 | 6 | 1 | foldKeys |
| rpnKeys | 2329 | 5 | 1 | buildKeypad |
| histTouching | 1897 | 4 | 1 | histTouchEnd |
| digitsSeen | 29137 | 4 | 1 | digitsMark |
| histReveal | 1887 | 3 | 1 | revealHistLine |
| pinch | 2014 | 3 | 1 | bindPinch |
| engineName | 37041 | 3 | 1 | startEngine |
| ansFromPage | 579 | 2 | 1 | setAnsFromPage |
| liveRes | 1882 | 2 | 1 | showPreview |
| progEl | 2546 | 2 | 1 | progBand |
| rpnEl | 2746 | 2 | 1 | rpnPaint |
| previewTimer | 3590 | 2 | 1 | exprChanged |
| busyTimer | 5676 | 2 | 1 | commitWork |
| flashTimer | 6040 | 2 | 1 | flashRecorded |
| iRad | 15927 | 2 | 1 | computeCurveSolid |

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
| textMax | 832 | 1 | — | 0040-settings.js |
| clampText | 833 | 1 | — | 0040-settings.js |
| textFactor | 834 | 1 | — | 0040-settings.js |
| textScale | 835 | 1 | — | 0040-settings.js |
| histScale | 836 | 1 | — | 0040-settings.js |
| wrapMode | 844 | 1 | — | 0040-settings.js |
| wrapChars | 845 | 1 | — | 0040-settings.js |
| applyWrap | 846 | 5 | — | 0040-settings.js |
| applyTextSize | 855 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 871 | 5 | refitT | 0040-settings.js |
| setTextFactor | 878 | 8 | — | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 952 | 4 | — | 0050-number-format.js |
| localeFormat | 959 | 11 | — | 0050-number-format.js |
| groupLike | 977 | 14 | — | 0050-number-format.js |
| applyNumFmt | 992 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 1031 | 14 | — | 0050-number-format.js |
| isDigit | 1045 | 1 | — | 0050-number-format.js |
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
| givenExpr | 3556 | 24 | — | 0090-elements-2.js |
| normalizeField | 3580 | 7 | — | 0090-elements-2.js |
| noteField | 3597 | 9 | — | 0090-elements-2.js |
| stepField | 3606 | 13 | — | 0090-elements-2.js |
| syncTyping | 3621 | 1 | — | 0090-elements-2.js |
| exprChanged | 3622 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3643 | 1 | — | 0090-elements-2.js |
| asRead | 3644 | 1 | — | 0090-elements-2.js |
| treeProblem | 3646 | 23 | — | 0090-elements-2.js |
| isOpen | 3670 | 1 | — | 0090-elements-2.js |
| updateMathView | 3674 | 32 | — | 0090-elements-2.js |
| sameAsNotation | 3707 | 9 | — | 0090-elements-2.js |
| mathMarks | 3719 | 9 | — | 0090-elements-2.js |
| naturalSource | 3732 | 8 | — | 0090-elements-2.js |
| revealAt | 3740 | 10 | — | 0090-elements-2.js |
| revealIn | 3751 | 5 | — | 0090-elements-2.js |
| inputNotes | 3802 | 72 | — | 0090-elements-2.js |
| withNotes | 3876 | 10 | — | 0090-elements-2.js |
| previewFor | 3888 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3913 | 9 | — | 0090-elements-2.js |
| previewRefs | 3925 | 9 | — | 0090-elements-2.js |
| stopPreview | 3936 | 1 | previewAgain | 0090-elements-2.js |
| runPreview | 3937 | 32 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3976 | 17 | — | 0090-elements-2.js |
| resultOf | 3995 | 1 | — | 0090-elements-2.js |
| shownText | 3996 | 6 | — | 0090-elements-2.js |
| displayResult | 4002 | 7 | — | 0090-elements-2.js |
| typedAgain | 4013 | 5 | — | 0090-elements-2.js |
| copyResultText | 4018 | 5 | — | 0090-elements-2.js |
| latexOf | 4026 | 31 | — | 0090-elements-2.js |
| unitsTeX | 4060 | 20 | — | 0090-elements-2.js |
| ungroupText | 4082 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 4088 | 4 | — | 0090-elements-2.js |
| resultText | 4092 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4103 | 40 | — | 0090-elements-2.js |
| supText | 4156 | 1 | — | 0090-elements-2.js |
| topApprox | 4158 | 13 | — | 0090-elements-2.js |
| answerWords | 4174 | 6 | — | 0090-elements-2.js |
| resultLines | 4181 | 7 | — | 0090-elements-2.js |
| hasUnits | 4189 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4197 | 7 | — | 0090-elements-2.js |
| numberNodes | 4207 | 41 | — | 0090-elements-2.js |
| plainInto | 4249 | 14 | — | 0090-elements-2.js |
| groupText | 4269 | 14 | — | 0090-elements-2.js |
| mathWords | 4287 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4351 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4382 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4419 | 7 | — | 0090-elements-2.js |
| showResult | 4426 | 20 | — | 0090-elements-2.js |
| showReply | 4446 | 1 | — | 0090-elements-2.js |
| fitLines | 4449 | 34 | — | 0090-elements-2.js |
| isMathWord | 4486 | 1 | — | 0090-elements-2.js |
| mathResult | 4489 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4700 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4701 | 6 | — | 0090-elements-2.js |
| argName | 4787 | 8 | — | 0090-elements-2.js |
| argNames | 4795 | 1 | — | 0090-elements-2.js |
| kindText | 4796 | 7 | — | 0090-elements-2.js |
| localMessage | 4805 | 16 | — | 0090-elements-2.js |
| sayable | 4829 | 1 | — | 0090-elements-2.js |
| POLE | 4830 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4831 | 1 | — | 0090-elements-2.js |
| typedCall | 4833 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4837 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4848 | 1 | — | 0100-giac-1.js |
| casKind | 4852 | 4 | — | 0100-giac-1.js |
| lateReply | 4856 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4858 | 10 | — | 0100-giac-1.js |
| typedDecimal | 4871 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4872 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4882 | 7 | — | 0100-giac-1.js |
| casHint | 4890 | 13 | — | 0100-giac-1.js |
| casLoad | 4906 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4910 | 9 | — | 0100-giac-1.js |
| casFailText | 4921 | 1 | — | 0100-giac-1.js |
| casPlain | 4928 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4929 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4934 | 6 | — | 0100-giac-1.js |
| casChecks | 4943 | 1 | — | 0100-giac-1.js |
| casSame | 4944 | 1 | — | 0100-giac-1.js |
| casClose | 4944 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4945 | 1 | — | 0100-giac-1.js |
| casCheck | 4945 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4952 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4982 | 21 | — | 0100-giac-1.js |
| casAngled | 5008 | 1 | — | 0100-giac-1.js |
| giacPairExact | 5014 | 16 | — | 0100-giac-1.js |
| casSigned | 5033 | 9 | — | 0100-giac-1.js |
| casTry | 5043 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5191 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5214 | 69 | — | 0100-giac-1.js |
| whyNone | 5284 | 6 | — | 0100-giac-1.js |
| topArgs | 5291 | 10 | — | 0100-giac-1.js |
| orderNote | 5303 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5306 | 1 | — | 0100-giac-1.js |
| engineForm | 5307 | 1 | — | 0100-giac-1.js |
| exactAgain | 5318 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5329 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5367 | 15 | — | 0100-giac-1.js |
| quantityName | 5382 | 1 | — | 0100-giac-1.js |
| dimText | 5384 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5396 | 4 | — | 0100-giac-1.js |
| unitsNamed | 5406 | 11 | — | 0100-giac-1.js |
| targetOf | 5418 | 19 | — | 0100-giac-1.js |
| dimSum | 5438 | 1 | — | 0100-giac-1.js |
| powersOf | 5439 | 1 | — | 0100-giac-1.js |
| sourceOf | 5441 | 17 | — | 0100-giac-1.js |
| KIND_NAME | 5460 | 1 | — | 0100-giac-1.js |
| oneOfKinds | 5461 | 1 | — | 0100-giac-1.js |
| otherKind | 5462 | 1 | — | 0100-giac-1.js |
| nearKind | 5465 | 2 | — | 0100-giac-1.js |
| showUnitLine | 5526 | 25 | — | 0100-giac-1.js |
| showPreview | 5559 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5571 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5572 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5573 | 39 | — | 0100-giac-1.js |
| inchHint | 5615 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5629 | 1 | — | 0100-giac-1.js |
| symbolNote | 5632 | 21 | — | 0100-giac-1.js |
| inNote | 5654 | 4 | — | 0100-giac-1.js |
| inchNote | 5658 | 10 | — | 0100-giac-1.js |
| cutMessage | 5669 | 6 | — | 0100-giac-1.js |
| fieldEnd | 5691 | 1 | — | 0100-giac-1.js |
| fieldStep | 5692 | 1 | — | 0100-giac-1.js |
| later | 5693 | 1 | — | 0100-giac-1.js |
| waits | 5694 | 1 | — | 0100-giac-1.js |
| commit | 5715 | 17 | committing, stopping | 0100-giac-1.js |
| unanswered | 5734 | 7 | — | 0100-giac-1.js |
| exactCame | 5744 | 3 | — | 0100-giac-1.js |
| commitWork | 5747 | 270 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 6032 | 1 | — | 0100-giac-1.js |
| keptStale | 6033 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 6037 | 1 | — | 0100-giac-1.js |
| flashRecorded | 6041 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 6051 | 12 | — | 0100-giac-1.js |
| keepLine | 6063 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 6104 | 20 | — | 0100-giac-1.js |
| releaseKept | 6126 | 31 | kept | 0100-giac-1.js |
| keptRoom | 6158 | 1 | — | 0100-giac-1.js |
| keptCut | 6165 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6216 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6241 | 15 | defCount | 0100-giac-1.js |
| saveArgs | 6274 | 16 | — | 0100-giac-1.js |
| definitionKept | 6292 | 23 | — | 0100-giac-1.js |
| definitionMade | 6315 | 11 | — | 0100-giac-1.js |
| setInput | 6326 | 12 | — | 0100-giac-1.js |
| hasAns | 6344 | 1 | — | 0110-giac-2.js |
| ansResolved | 6345 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6366 | 7 | — | 0110-giac-2.js |
| announce | 6398 | 7 | — | 0110-giac-2.js |
| formBoxes | 6431 | 1 | — | 0110-giac-2.js |
| cfRow | 6433 | 1 | — | 0110-giac-2.js |
| cfCol | 6434 | 1 | — | 0110-giac-2.js |
| cfOp | 6435 | 1 | — | 0110-giac-2.js |
| cfBig | 6436 | 1 | — | 0110-giac-2.js |
| cfT | 6437 | 1 | — | 0110-giac-2.js |
| cfLbl | 6438 | 1 | — | 0110-giac-2.js |
| textWidth | 6538 | 1 | — | 0110-giac-2.js |
| cfTeX | 6540 | 1 | — | 0110-giac-2.js |
| renderTeX | 6541 | 4 | — | 0110-giac-2.js |
| scanBox | 6549 | 11 | — | 0110-giac-2.js |
| boxText | 6561 | 5 | — | 0110-giac-2.js |
| asUnknown | 6569 | 5 | — | 0110-giac-2.js |
| formUnknown | 6577 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6579 | 9 | — | 0110-giac-2.js |
| formVar | 6589 | 5 | — | 0110-giac-2.js |
| formValue | 6594 | 10 | — | 0110-giac-2.js |
| eqNames | 6605 | 4 | — | 0110-giac-2.js |
| countEq | 6609 | 1 | — | 0110-giac-2.js |
| formProblems | 6611 | 36 | — | 0110-giac-2.js |
| formMissing | 6648 | 9 | — | 0110-giac-2.js |
| openForm | 6658 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6781 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6843 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6867 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6917 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6921 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6956 | 7 | — | 0110-giac-2.js |
| showCellPos | 6963 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6968 | 27 | — | 0110-giac-2.js |
| equationsLayout | 6997 | 10 | — | 0110-giac-2.js |
| saveEqCells | 7007 | 1 | — | 0110-giac-2.js |
| buildEquations | 7008 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 7042 | 2 | — | 0110-giac-2.js |
| removeEquation | 7044 | 10 | — | 0110-giac-2.js |
| eqVarNames | 7055 | 6 | — | 0110-giac-2.js |
| eqSide | 7062 | 5 | — | 0110-giac-2.js |
| solveExpr | 7067 | 13 | — | 0110-giac-2.js |
| matrixProblem | 7081 | 4 | — | 0110-giac-2.js |
| closeForm | 7085 | 11 | editTarget | 0110-giac-2.js |
| formNext | 7097 | 4 | — | 0110-giac-2.js |
| focusBox | 7104 | 8 | editTarget | 0110-giac-2.js |
| formMove | 7113 | 11 | — | 0110-giac-2.js |
| formEnter | 7127 | 17 | — | 0110-giac-2.js |
| formChanged | 7144 | 68 | — | 0110-giac-2.js |
| revealResult | 7216 | 14 | — | 0110-giac-2.js |
| formInsert | 7231 | 17 | — | 0110-giac-2.js |
| formCalculate | 7248 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7281 | 8 | — | 0110-giac-2.js |
| formRestore | 7289 | 8 | — | 0110-giac-2.js |
| formRemember | 7298 | 19 | — | 0110-giac-2.js |
| keepDraft | 7320 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7325 | 5 | — | 0110-giac-2.js |
| formStep | 7331 | 14 | — | 0110-giac-2.js |
| formClear | 7345 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7356 | 23 | — | 0110-giac-2.js |
| matrixCells | 7380 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7390 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7403 | 8 | — | 0110-giac-2.js |
| tableIn | 7420 | 18 | — | 0110-giac-2.js |
| splitRow | 7438 | 1 | — | 0110-giac-2.js |
| pasteValue | 7454 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7462 | 10 | — | 0110-giac-2.js |
| pastedValues | 7473 | 7 | — | 0110-giac-2.js |
| pastedCells | 7481 | 8 | — | 0110-giac-2.js |
| pasteText | 7491 | 6 | — | 0110-giac-2.js |
| clipApi | 7500 | 1 | — | 0110-giac-2.js |
| clipShow | 7503 | 4 | — | 0110-giac-2.js |
| clipLook | 7507 | 8 | — | 0110-giac-2.js |
| clipPaste | 7515 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7528 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7597 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7606 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7635 | 27 | — | 0110-giac-2.js |
| parseBlock | 7663 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7677 | 21 | — | 0110-giac-2.js |
| formPaste | 7698 | 28 | — | 0110-giac-2.js |
| splitTop | 7728 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7739 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7782 | 9 | — | 0110-giac-2.js |
| hasX | 7797 | 1 | — | 0110-giac-2.js |
| r6 | 7798 | 1 | — | 0110-giac-2.js |
| eqVars | 7799 | 4 | — | 0110-giac-2.js |
| formGraphable | 7803 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7823 | 12 | — | 0110-giac-2.js |
| around | 7835 | 1 | — | 0110-giac-2.js |
| pairText | 7836 | 1 | — | 0110-giac-2.js |
| formGraph | 7837 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7921 | 11 | — | 0120-giac-3.js |
| plotSystem | 7933 | 15 | — | 0120-giac-3.js |
| matrixRows | 7959 | 15 | — | 0120-giac-3.js |
| graphRoute | 7974 | 39 | — | 0120-giac-3.js |
| graphOf | 8013 | 23 | — | 0120-giac-3.js |
| graphLabel | 8037 | 2 | — | 0120-giac-3.js |
| plottable | 8044 | 3 | — | 0120-giac-3.js |
| updateNextBox | 8053 | 1 | — | 0120-giac-3.js |
| beforeClose | 8055 | 4 | — | 0120-giac-3.js |
| selectBox | 8061 | 17 | — | 0120-giac-3.js |
| firstPart | 8080 | 1 | — | 0120-giac-3.js |
| referenceParts | 8094 | 1 | — | 0120-giac-3.js |
| referenceText | 8095 | 1 | — | 0120-giac-3.js |
| replaceRefs | 8096 | 1 | — | 0120-giac-3.js |
| lineRefs | 8098 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 8099 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 8126 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8148 | 1 | — | 0120-giac-3.js |
| asValue | 8151 | 1 | — | 0120-giac-3.js |
| refsPut | 8153 | 23 | — | 0120-giac-3.js |
| putAns | 8182 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8193 | 1 | — | 0120-giac-3.js |
| isOwnName | 8204 | 1 | — | 0120-giac-3.js |
| ansApart | 8205 | 1 | — | 0120-giac-3.js |
| ansFixed | 8206 | 12 | — | 0120-giac-3.js |
| ansNot | 8218 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8232 | 1 | — | 0120-giac-3.js |
| hasConstant | 8265 | 4 | — | 0120-giac-3.js |
| rowValue | 8270 | 9 | — | 0120-giac-3.js |
| insertText | 8283 | 1 | — | 0120-giac-3.js |
| wrapValue | 8284 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8287 | 7 | — | 0120-giac-3.js |
| roundHowText | 8295 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8301 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8307 | 1 | — | 0120-giac-3.js |
| sureZeros | 8312 | 5 | — | 0120-giac-3.js |
| farFrom | 8318 | 8 | — | 0120-giac-3.js |
| halfUlp | 8327 | 1 | — | 0120-giac-3.js |
| keptValue | 8335 | 10 | — | 0120-giac-3.js |
| applyUnc | 8347 | 1 | — | 0120-giac-3.js |
| settlePM | 8352 | 1 | — | 0120-giac-3.js |
| settleUnc | 8357 | 23 | — | 0120-giac-3.js |
| pmRight | 8397 | 1 | — | 0120-giac-3.js |
| lossKind | 8398 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8413 | 1 | — | 0120-giac-3.js |
| lossFound | 8417 | 18 | — | 0120-giac-3.js |
| settleLoss | 8437 | 35 | — | 0120-giac-3.js |
| lossPreview | 8474 | 6 | — | 0120-giac-3.js |
| decParts | 8482 | 1 | — | 0120-giac-3.js |
| sigDigits | 8484 | 1 | — | 0120-giac-3.js |
| roundSig | 8486 | 1 | — | 0120-giac-3.js |
| decAgree | 8488 | 1 | — | 0120-giac-3.js |
| curPrecision | 8490 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8494 | 1 | — | 0120-giac-3.js |
| ansBack | 8510 | 10 | ansLater | 0120-giac-3.js |
| isSure | 8528 | 1 | — | 0120-giac-3.js |
| bigGet | 8534 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8537 | 1 | — | 0120-giac-3.js |
| bigTried | 8538 | 1 | — | 0120-giac-3.js |
| hpGet | 8539 | 1 | — | 0120-giac-3.js |
| selUnc | 8543 | 5 | — | 0120-giac-3.js |
| lineUsable | 8549 | 1 | — | 0120-giac-3.js |
| refApprox | 8551 | 7 | — | 0120-giac-3.js |
| refineRefs | 8562 | 36 | — | 0120-giac-3.js |
| askExact | 8608 | 8 | — | 0120-giac-3.js |
| askValue | 8616 | 12 | — | 0120-giac-3.js |
| sameAsShown | 8630 | 23 | — | 0120-giac-3.js |
| knowSure | 8655 | 26 | — | 0120-giac-3.js |
| sureRefs | 8682 | 6 | — | 0120-giac-3.js |
| lineAgain | 8693 | 1 | — | 0120-giac-3.js |
| ungrouped | 8694 | 1 | — | 0120-giac-3.js |
| bigExact | 8695 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8736 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8748 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8754 | 4 | — | 0120-giac-3.js |
| insertResult | 8759 | 37 | tapRef | 0120-giac-3.js |
| addTapMark | 8798 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8807 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8809 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8815 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8816 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8824 | 1 | — | 0120-giac-3.js |
| renderHistory | 8832 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8871 | 4 | — | 0120-giac-3.js |
| drawOlder | 8875 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8890 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8894 | 12 | — | 0120-giac-3.js |
| historyItem | 8907 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8970 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8996 | 16 | — | 0120-giac-3.js |
| oneItems | 9019 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 9020 | 1 | — | 0120-giac-3.js |
| oneLineMay | 9021 | 11 | — | 0120-giac-3.js |
| oneLines | 9032 | 14 | — | 0120-giac-3.js |
| edgeFade | 9048 | 6 | — | 0120-giac-3.js |
| fadeSel | 9058 | 1 | — | 0120-giac-3.js |
| fadesIn | 9059 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 9072 | 9 | — | 0120-giac-3.js |
| bindLongPress | 9084 | 27 | — | 0120-giac-3.js |
| placeNumbers | 9115 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 9167 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9168 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9176 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9211 | 1 | — | 0120-giac-3.js |
| historyMenu | 9212 | 93 | — | 0120-giac-3.js |
| functionOfX | 9308 | 8 | — | 0120-giac-3.js |
| outerParens | 9317 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9336 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9395 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9405 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9415 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 9428 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9433 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 9445 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9447 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9460 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9463 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9483 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9489 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9490 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9497 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9527 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9528 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9532 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9550 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9668 | 41 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9716 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9907 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9969 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 10004 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 10025 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 11139 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11153 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11156 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11162 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11163 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11180 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11184 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11185 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11197 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11207 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11269 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11309 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11442 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11484 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11491 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11492 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11504 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11505 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11506 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11507 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11513 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11539 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11553 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11560 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11576 | 62 | — | 0150-a-line-of-the.js |
| liveCell | 11645 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11687 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11696 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11705 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11714 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11724 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11740 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11748 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11754 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11770 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11775 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11787 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11788 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11790 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11793 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11799 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11812 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11813 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11815 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11822 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11840 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11851 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11856 | 17 | — | 0150-a-line-of-the.js |
| ownAns | 11877 | 9 | — | 0150-a-line-of-the.js |
| heldFor | 11887 | 6 | — | 0150-a-line-of-the.js |
| memValue | 11897 | 6 | — | 0150-a-line-of-the.js |
| memPut | 11904 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 11912 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11913 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 11962 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11966 | 10 | — | 0150-a-line-of-the.js |
| recalcNamed | 11976 | 44 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 12025 | 14 | — | 0150-a-line-of-the.js |
| defAbove | 12043 | 1 | — | 0150-a-line-of-the.js |
| usedNames | 12044 | 1 | — | 0150-a-line-of-the.js |
| namesOf | 12045 | 1 | — | 0150-a-line-of-the.js |
| isFunction | 12046 | 1 | — | 0150-a-line-of-the.js |
| usedInDef | 12049 | 4 | — | 0150-a-line-of-the.js |
| namesAt | 12054 | 6 | — | 0150-a-line-of-the.js |
| namesPast | 12061 | 1 | — | 0150-a-line-of-the.js |
| giveLine | 12064 | 13 | — | 0150-a-line-of-the.js |
| giveNames | 12077 | 1 | — | 0150-a-line-of-the.js |
| namesBack | 12079 | 7 | — | 0150-a-line-of-the.js |
| editDependents | 12090 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 12098 | 25 | — | 0150-a-line-of-the.js |
| isAnsNow | 12126 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 12128 | 14 | — | 0150-a-line-of-the.js |
| redrawEntries | 12142 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 12158 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12192 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12206 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12213 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12214 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12226 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12231 | 161 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12393 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12403 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12421 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12430 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12451 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12457 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12478 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12484 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12494 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12509 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12541 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12546 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12585 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12615 | 4 | — | 0150-a-line-of-the.js |
| layers | 12619 | 17 | — | 0150-a-line-of-the.js |
| panel | 12638 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12683 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12758 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12766 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 12783 | 50 | — | 0150-a-line-of-the.js |
| openRates | 12834 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 12864 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 12891 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 12896 | 14 | — | 0160-examples.js |
| runStarter | 12910 | 6 | nextOpts | 0160-examples.js |
| inRadians | 12920 | 1 | — | 0160-examples.js |
| useExample | 13062 | 4 | — | 0160-examples.js |
| openExamples | 13066 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 13102 | 8 | — | 0170-catalogs.js |
| readCatalog | 13110 | 32 | — | 0170-catalogs.js |
| addPrefixed | 13175 | 8 | — | 0170-catalogs.js |
| addCurrencies | 13183 | 7 | — | 0170-catalogs.js |
| catName | 13231 | 1 | — | 0170-catalogs.js |
| openCatalog | 13401 | 68 | — | 0170-catalogs.js |
| localName | 13474 | 8 | — | 0170-catalogs.js |
| catalogRow | 13482 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13522 | 6 | — | 0170-catalogs.js |
| argSep | 13530 | 1 | — | 0170-catalogs.js |
| syntaxText | 13531 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13542 | 4 | — | 0170-catalogs.js |
| useItem | 13546 | 5 | — | 0170-catalogs.js |
| unitText | 13589 | 5 | — | 0170-catalogs.js |
| loadSugData | 13594 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13601 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13629 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13645 | 15 | — | 0170-catalogs.js |
| unitsIn | 13662 | 14 | — | 0170-catalogs.js |
| unitNote | 13676 | 1 | — | 0170-catalogs.js |
| conversionChips | 13706 | 13 | — | 0170-catalogs.js |
| nameChips | 13721 | 40 | — | 0170-catalogs.js |
| unitCategory | 13762 | 4 | — | 0170-catalogs.js |
| showSuggest | 13766 | 11 | — | 0170-catalogs.js |
| applySuggest | 13778 | 22 | — | 0170-catalogs.js |
| ARG_WORDS | 13805 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 13847 | 62 | — | 0170-catalogs.js |
| argContext | 13915 | 18 | — | 0170-catalogs.js |
| updateArgHint | 13933 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 13970 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 14002 | 1 | — | 0180-plot.js |
| topParts | 14004 | 12 | — | 0180-plot.js |
| topEquals | 14017 | 9 | — | 0180-plot.js |
| polarText | 14027 | 1 | — | 0180-plot.js |
| lineItems | 14029 | 28 | — | 0180-plot.js |
| equal2dKey | 14061 | 1 | — | 0180-plot.js |
| equal2dFor | 14062 | 9 | — | 0180-plot.js |
| plotItems | 14071 | 7 | — | 0180-plot.js |
| itemDefines | 14081 | 1 | — | 0180-plot.js |
| boxKind | 14096 | 1 | — | 0180-plot.js |
| tRange | 14098 | 1 | — | 0180-plot.js |
| sampleCurve | 14100 | 28 | — | 0180-plot.js |
| marchCells | 14130 | 48 | — | 0180-plot.js |
| gridAxis | 14178 | 1 | — | 0180-plot.js |
| computeImplicit | 14180 | 50 | — | 0180-plot.js |
| implicitWindow | 14231 | 8 | — | 0180-plot.js |
| shownExpr | 14242 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14254 | 1 | — | 0190-sliders.js |
| fkLetters | 14257 | 4 | — | 0190-sliders.js |
| sliderLetters | 14261 | 10 | — | 0190-sliders.js |
| withSliders | 14272 | 4 | — | 0190-sliders.js |
| sliderOf | 14279 | 9 | — | 0190-sliders.js |
| sliderSet | 14288 | 5 | — | 0190-sliders.js |
| sliderValues | 14293 | 5 | — | 0190-sliders.js |
| sliderShown | 14298 | 1 | — | 0190-sliders.js |
| sliderBox | 14301 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14429 | 22 | — | 0190-sliders.js |
| sliderGif | 14453 | 39 | — | 0190-sliders.js |
| frameWithBand | 14493 | 12 | — | 0190-sliders.js |
| closedCurve | 14507 | 6 | — | 0190-sliders.js |
| selfCrossings | 14519 | 35 | — | 0190-sliders.js |
| crossesItself | 14554 | 40 | — | 0190-sliders.js |
| polarCover | 14603 | 42 | — | 0190-sliders.js |
| overlapShare | 14645 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14685 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14716 | 1 | — | 0190-sliders.js |
| curveValue | 14717 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 14738 | 23 | — | 0190-sliders.js |
| computeCurves | 14761 | 12 | — | 0190-sliders.js |
| curvesBox | 14774 | 8 | — | 0190-sliders.js |
| drawCurves | 14782 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 14802 | 10 | — | 0190-sliders.js |
| openPlot | 14812 | 213 | — | 0190-sliders.js |
| openPlotWith | 15033 | 30 | — | 0190-sliders.js |
| askEngine | 15068 | 4 | — | 0190-sliders.js |
| askNumber | 15077 | 4 | — | 0190-sliders.js |
| askText | 15083 | 1 | — | 0190-sliders.js |
| withoutC | 15087 | 8 | — | 0190-sliders.js |
| applyPending | 15096 | 45 | — | 0190-sliders.js |
| compute | 15141 | 98 | — | 0190-sliders.js |
| autoView | 15239 | 50 | — | 0190-sliders.js |
| ctlRoom | 15290 | 4 | — | 0190-sliders.js |
| withoutRoom | 15295 | 5 | — | 0190-sliders.js |
| gifRoom | 15301 | 5 | — | 0190-sliders.js |
| niceStep | 15306 | 6 | — | 0190-sliders.js |
| fmt | 15313 | 7 | — | 0190-sliders.js |
| gridValues | 15322 | 8 | — | 0190-sliders.js |
| viewOk | 15331 | 4 | — | 0190-sliders.js |
| draw | 15335 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15446 | 27 | — | 0190-sliders.js |
| shortValue | 15475 | 10 | — | 0190-sliders.js |
| zoom | 15485 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15516 | 134 | — | 0190-sliders.js |
| showPoint | 15650 | 22 | — | 0190-sliders.js |
| setItems | 15673 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15705 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 15753 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 15754 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 15759 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 15775 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 15779 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 15780 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 15795 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 15824 | 10 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 15838 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 15863 | 52 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 15925 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 15930 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 15931 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 15933 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 15937 | 10 | — | 0210-integrals-for-lengths-areas.js |
| arcText | 15949 | 13 | — | 0210-integrals-for-lengths-areas.js |
| symText | 15963 | 5 | — | 0210-integrals-for-lengths-areas.js |
| surfaceText | 15969 | 4 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 15978 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 16004 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 16022 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 16046 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 16058 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 16067 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 16070 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 16072 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 16080 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 16100 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 16123 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 16131 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 16133 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 16147 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 16173 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 16175 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 16181 | 15 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 16196 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16204 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16206 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16226 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16249 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16255 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16262 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16284 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16315 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16321 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16331 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16363 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16383 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16385 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16395 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16413 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16421 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16428 | 14 | — | 0220-only-where-the-functions.js |
| intersectParts | 16445 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16457 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16470 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16472 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16477 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16483 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16484 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16486 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16487 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16494 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16504 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16512 | 50 | — | 0220-only-where-the-functions.js |
| arcByValues | 16564 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16569 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16577 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16592 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16624 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 16693 | 65 | — | 0230-area.js |
| syncAreaBox | 16759 | 8 | — | 0230-area.js |
| setAreaOpen | 16769 | 11 | — | 0230-area.js |
| revToggled | 16782 | 11 | — | 0230-area.js |
| revFailed | 16801 | 6 | — | 0230-area.js |
| revLit | 16807 | 1 | — | 0230-area.js |
| revTo3d | 16808 | 25 | — | 0230-area.js |
| revHint | 16835 | 13 | — | 0230-area.js |
| revReady | 16850 | 7 | — | 0230-area.js |
| buildShapes | 16861 | 27 | — | 0230-area.js |
| buildShapes2d | 16888 | 1 | — | 0230-area.js |
| drawShape2d | 16891 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 16903 | 23 | — | 0230-area.js |
| areaG | 16926 | 1 | — | 0230-area.js |
| areaTyped | 16930 | 1 | — | 0230-area.js |
| areaPairChanged | 16931 | 69 | — | 0230-area.js |
| areaEdgeMoved | 17003 | 16 | — | 0230-area.js |
| findCrossings | 17023 | 44 | — | 0230-area.js |
| crossingsOver | 17070 | 12 | — | 0230-area.js |
| niceNumber | 17084 | 14 | — | 0230-area.js |
| short | 17098 | 1 | — | 0230-area.js |
| splitRoots | 17100 | 8 | — | 0230-area.js |
| computeArea | 17111 | 12 | — | 0230-area.js |
| areaNotDrawn | 17124 | 10 | — | 0230-area.js |
| areaKey | 17135 | 4 | — | 0230-area.js |
| showAreaMode | 17139 | 7 | — | 0230-area.js |
| setAreaMode | 17146 | 11 | — | 0230-area.js |
| revealArea | 17158 | 9 | — | 0230-area.js |
| computeAreaOnly | 17168 | 95 | — | 0230-area.js |
| seriesY | 17265 | 11 | — | 0230-area.js |
| drawArea | 17276 | 88 | — | 0230-area.js |
| fmtK | 17365 | 5 | — | 0230-area.js |
| revState | 17371 | 4 | — | 0230-area.js |
| revUndoable | 17375 | 12 | — | 0230-area.js |
| revRestore | 17387 | 7 | — | 0230-area.js |
| revOpen | 17395 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17414 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17415 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17417 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17422 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17434 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17437 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17450 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17465 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17514 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17521 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17528 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17539 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17562 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17583 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17597 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17607 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17611 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 17666 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 17668 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 17814 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 17841 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 17932 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 18078 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 18110 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 18123 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 18139 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 18140 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 18142 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 18154 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 18167 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 18174 | 4 | — | 0240-solids-of-revolution.js |
| radText | 18178 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18189 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18395 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18412 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18578 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18596 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18599 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18623 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18643 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18650 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 18675 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 18688 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 18754 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 18867 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 18902 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 18915 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 18945 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 18967 | 1 | — | 0260-volume.js |
| shapeTo3d | 18969 | 7 | — | 0260-volume.js |
| buildVolume3d | 18976 | 146 | — | 0260-volume.js |
| volumeAuto | 19124 | 10 | — | 0260-volume.js |
| volumeAndSurface | 19136 | 7 | — | 0260-volume.js |
| drawSphere | 19145 | 26 | — | 0260-volume.js |
| clearVolume | 19172 | 8 | — | 0260-volume.js |
| setVolumeShade | 19182 | 15 | — | 0260-volume.js |
| solidNow | 19205 | 7 | — | 0260-volume.js |
| showSolidValues | 19212 | 17 | — | 0260-volume.js |
| solidRefresh | 19230 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19235 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19242 | 30 | — | 0260-volume.js |
| volumeSetup | 19273 | 10 | — | 0260-volume.js |
| realRegion | 19293 | 10 | — | 0260-volume.js |
| findRealRegion | 19303 | 58 | — | 0260-volume.js |
| signChanges | 19362 | 9 | — | 0260-volume.js |
| polar | 19371 | 1 | — | 0260-volume.js |
| regionExpr | 19374 | 6 | — | 0260-volume.js |
| regionNumeric | 19382 | 10 | — | 0260-volume.js |
| regionDigits | 19393 | 1 | — | 0260-volume.js |
| regionExact | 19399 | 1 | — | 0260-volume.js |
| regionIntegral | 19402 | 8 | — | 0260-volume.js |
| aboutValue | 19411 | 1 | — | 0260-volume.js |
| computeVolume | 19414 | 32 | — | 0260-volume.js |
| encOffer | 19449 | 9 | — | 0260-volume.js |
| computeSurface | 19460 | 71 | — | 0260-volume.js |
| encD | 19554 | 1 | — | 0260-volume.js |
| encGrid | 19556 | 5 | — | 0260-volume.js |
| encParts | 19562 | 22 | — | 0260-volume.js |
| encEdge | 19586 | 14 | — | 0260-volume.js |
| nearSimples | 19601 | 12 | — | 0260-volume.js |
| nearSimple | 19613 | 1 | — | 0260-volume.js |
| shiftSq | 19615 | 1 | — | 0260-volume.js |
| encValues | 19617 | 1 | — | 0260-volume.js |
| encRound | 19619 | 39 | — | 0260-volume.js |
| encRect | 19660 | 33 | — | 0260-volume.js |
| encSum | 19695 | 28 | — | 0260-volume.js |
| encNumeric | 19725 | 6 | — | 0260-volume.js |
| encText | 19732 | 12 | — | 0260-volume.js |
| encExpr | 19746 | 13 | — | 0260-volume.js |
| encIntegral | 19761 | 20 | — | 0260-volume.js |
| encRegion | 19784 | 34 | — | 0260-volume.js |
| computeEnclosed | 19819 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 19909 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 19910 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 19923 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 19935 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 19956 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 19958 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 20058 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 20131 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 20148 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 20148 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 20150 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 20158 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 20173 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 20181 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20187 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20222 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20232 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20244 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20328 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20334 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20343 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20422 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20424 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20433 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20458 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20489 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20555 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20575 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20588 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20599 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20600 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20606 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20664 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 20665 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 20665 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 20666 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 20667 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 20668 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 20669 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 20706 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 20720 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 20721 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 20727 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 20751 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 20760 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 20795 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 20802 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 20805 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 20812 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 20830 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 20837 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 20865 | 6 | — | 0290-3d-plot-1.js |
| viridis | 20872 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 20877 | 1 | — | 0290-3d-plot-1.js |
| build3d | 20878 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 21068 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 21081 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 21131 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 21139 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 21155 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21189 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21207 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21208 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21215 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21221 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21233 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21238 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21253 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21272 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21293 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21343 | 10 | — | 0290-3d-plot-1.js |
| labText | 21354 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21357 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21358 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21369 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21384 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21389 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21408 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21423 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21452 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21454 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21456 | 1 | — | 0290-3d-plot-1.js |
| digits | 21458 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21468 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21472 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21479 | 29 | — | 0290-3d-plot-1.js |
| digText | 21509 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21518 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21520 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21522 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21526 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21538 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21618 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21627 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21643 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21650 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 21823 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 21850 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 21879 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 21900 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 21912 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 21925 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 21938 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 21996 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 21999 | 12 | — | 0290-3d-plot-1.js |
| specRims | 22028 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 22106 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 22137 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 22178 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22223 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22230 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22236 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22245 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22250 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22256 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22257 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22258 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22262 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22263 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22264 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22272 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22324 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22348 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22405 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22435 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22468 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22492 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22499 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22558 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22565 | 177 | — | 0300-3d-plot-2.js |
| matLook | 22776 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 22795 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 22838 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 22841 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 22842 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 22844 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 22848 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 22854 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 22969 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 23018 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 23038 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 23173 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23186 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23243 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23364 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23529 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23572 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 23773 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 23794 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 23796 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 23807 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 23826 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 23857 | 1 | — | 0310-3d-plot-3.js |
| pp | 23859 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 23862 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 23869 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 23879 | 5 | — | 0310-3d-plot-3.js |
| earClip | 23886 | 32 | — | 0310-3d-plot-3.js |
| revolve | 23924 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 23964 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 23972 | 5 | — | 0310-3d-plot-3.js |
| extrude | 23979 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 24009 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 24011 | 5 | — | 0310-3d-plot-3.js |
| headPts | 24018 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 24035 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 24049 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 24124 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24239 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24309 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24338 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24391 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24416 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24475 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24487 | 251 | — | 0310-3d-plot-3.js |
| modelData | 24739 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 24743 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25530 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25543 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25564 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25595 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 25815 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 25816 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 25818 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 25827 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 25828 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 25830 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 25833 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 25834 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 25840 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 25851 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 25852 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 25865 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 25898 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 25912 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 25932 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 25955 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 25979 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 25999 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 26016 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 26021 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 26027 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 26041 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 26042 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 26059 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 26085 | 11 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 26099 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 26123 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 26136 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 26163 | 533 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 26706 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 26712 | 1 | — | 0340-solid-from-a-profile.js |
| pfRises | 26716 | 1 | — | 0340-solid-from-a-profile.js |
| pfDec | 26717 | 1 | — | 0340-solid-from-a-profile.js |
| pfFrom | 26718 | 5 | — | 0340-solid-from-a-profile.js |
| pfPoints | 26724 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 26743 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 26801 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 26805 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 26811 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 26819 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 26832 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 27037 | 50 | sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 27094 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 27097 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 27100 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 27101 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 27102 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 27128 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 27135 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 27147 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 27156 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 27176 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27199 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27205 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27209 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27228 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27266 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27310 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27344 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27346 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27347 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27353 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27355 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27367 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27380 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27392 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27403 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27422 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27435 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27457 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27464 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27476 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27481 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27526 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27554 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27569 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27617 | 247 | — | 0370-volume-from-measured-values.js |
| showSphere | 27865 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 27890 | 14 | — | 0380-user-definitions.js |
| noteNames | 27905 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 27924 | 8 | — | 0380-user-definitions.js |
| noArgument | 27933 | 1 | — | 0380-user-definitions.js |
| savedForm | 27935 | 5 | — | 0380-user-definitions.js |
| defineAgain | 27940 | 30 | — | 0380-user-definitions.js |
| renameDef | 27974 | 9 | — | 0380-user-definitions.js |
| keepSaved | 27985 | 5 | — | 0380-user-definitions.js |
| defsNow | 28023 | 4 | — | 0380-user-definitions.js |
| definitionBack | 28029 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 28045 | 1 | — | 0380-user-definitions.js |
| openDefs | 28046 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 28201 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 28209 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 28228 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28256 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28266 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28267 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 28276 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 28287 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 28297 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 28341 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28362 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28374 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28387 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28400 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28401 | 28 | — | 0400-history-search-selection.js |
| selKey | 28434 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28435 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28459 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28484 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28492 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28521 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 28529 | 12 | — | 0400-history-search-selection.js |
| selMore | 28541 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 28614 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28619 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 28631 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 28632 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 28648 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 28657 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 28687 | 12 | — | 0410-memory-keys.js |
| memDecimal | 28701 | 7 | — | 0410-memory-keys.js |
| showMemory | 28708 | 10 | — | 0410-memory-keys.js |
| memOp | 28724 | 18 | memory | 0410-memory-keys.js |
| unitNow | 28743 | 1 | — | 0410-memory-keys.js |
| memRecall | 28752 | 3 | — | 0410-memory-keys.js |
| memAdd | 28757 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_231 | 28827 | 14 | — | 0420-what-is-new.js |
| NEWS_23 | 28841 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 28858 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 28863 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 28880 | 9 | — | 0420-what-is-new.js |
| newsOlder | 28890 | 5 | — | 0420-what-is-new.js |
| CARDS | 28897 | 7 | — | 0420-what-is-new.js |
| tryTextbook | 28905 | 5 | — | 0420-what-is-new.js |
| closeNews | 28912 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 28913 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 28957 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 28980 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 28981 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 28984 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 28995 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 28997 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 29026 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 29036 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 29041 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 29050 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 29100 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 29102 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 29118 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 29128 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 29138 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 29146 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 29148 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 29169 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 29191 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 29209 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 29218 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 29235 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 29238 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 29244 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 29253 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 29263 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 29274 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29299 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29303 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29310 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29331 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29332 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29346 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29352 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29358 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29373 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29477 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29484 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 29512 | 4 | — | 0440-everyday-calculations.js |
| readBox | 29518 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 29527 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 29534 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 29541 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 29543 | 1 | — | 0440-everyday-calculations.js |
| decOf | 29549 | 3 | — | 0440-everyday-calculations.js |
| decShown | 29554 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 29559 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 29560 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 29561 | 7 | — | 0440-everyday-calculations.js |
| numBox | 29570 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 29575 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 29586 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 29593 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 29617 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 29620 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 29637 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 29668 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 29675 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 29678 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 29681 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 29685 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 29696 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 29715 | 220 | — | 0440-everyday-calculations.js |
| showTable | 29937 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 29954 | 1 | — | 0440-everyday-calculations.js |
| csvText | 29956 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 29964 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 29968 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 29975 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 29984 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 29991 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 29998 | 14 | — | 0440-everyday-calculations.js |
| ROUNDING | 30021 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 30022 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 30026 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 30038 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 30052 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 30114 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 30147 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 30234 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 30247 | 32 | — | 0440-everyday-calculations.js |
| fxOf | 30284 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 30286 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30288 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30291 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30298 | 1 | — | 0440-everyday-calculations.js |
| grown | 30301 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30303 | 76 | — | 0440-everyday-calculations.js |
| yearLabel | 30382 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30384 | 33 | — | 0440-everyday-calculations.js |
| investLine | 30423 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 30430 | 1 | — | 0445-everyday-calculations-2.js |
| money | 30432 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 30433 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 30435 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 30435 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 30437 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 30439 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 30442 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 30446 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 30446 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 30448 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 30449 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 30450 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 30452 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 30454 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 30467 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 30471 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 30472 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 30476 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 30535 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 30545 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 30555 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 30653 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 30727 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 30776 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 30853 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 30897 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 30907 | 56 | — | 0445-everyday-calculations-2.js |
| eraOf | 30967 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 30974 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 30976 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 30996 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 30997 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 30998 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 31000 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 31003 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 31004 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 31050 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 31065 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 31069 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 31075 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 31081 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 31128 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 31144 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 31146 | 5 | — | 0460-statistics-1.js |
| statNum | 31152 | 12 | — | 0460-statistics-1.js |
| statNumAll | 31167 | 5 | — | 0460-statistics-1.js |
| statVal | 31176 | 4 | — | 0460-statistics-1.js |
| statPlain | 31188 | 3 | — | 0460-statistics-1.js |
| statTextTo | 31199 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 31211 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 31223 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 31236 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 31243 | 4 | — | 0460-statistics-1.js |
| statMedian | 31253 | 1 | — | 0460-statistics-1.js |
| statSum | 31257 | 5 | — | 0460-statistics-1.js |
| statOne | 31263 | 17 | — | 0460-statistics-1.js |
| allSame | 31283 | 1 | — | 0460-statistics-1.js |
| statLine | 31286 | 17 | — | 0460-statistics-1.js |
| statR2 | 31305 | 10 | — | 0460-statistics-1.js |
| statModels | 31316 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 31433 | 5 | — | 0460-statistics-1.js |
| noteAmount | 31447 | 1 | — | 0460-statistics-1.js |
| notePut | 31448 | 1 | — | 0460-statistics-1.js |
| noteSum | 31449 | 1 | — | 0460-statistics-1.js |
| noteExpand | 31450 | 21 | — | 0460-statistics-1.js |
| slipKey | 31499 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 31501 | 155 | — | 0460-statistics-1.js |
| importDecode | 31671 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 31689 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 31710 | 7 | — | 0460-statistics-1.js |
| importParse | 31718 | 33 | — | 0460-statistics-1.js |
| importFailText | 31751 | 11 | — | 0460-statistics-1.js |
| messageSheet | 31764 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 31779 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 31855 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 31879 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 31885 | 2 | — | 0460-statistics-1.js |
| noteWord | 31889 | 1 | — | 0460-statistics-1.js |
| noteUses | 31891 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 31905 | 684 | statImport | 0460-statistics-1.js |
| statLgamma | 32594 | 9 | — | 0470-statistics-2.js |
| DISTS | 32604 | 7 | — | 0470-statistics-2.js |
| distCheck | 32613 | 7 | — | 0470-statistics-2.js |
| distPdf | 32621 | 14 | — | 0470-statistics-2.js |
| distMoments | 32656 | 7 | — | 0470-statistics-2.js |
| distRange | 32663 | 8 | — | 0470-statistics-2.js |
| distExpr | 32677 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 32694 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 32737 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 32765 | 15 | — | 0470-statistics-2.js |
| niceTicks | 32781 | 8 | — | 0470-statistics-2.js |
| tickNum | 32789 | 1 | — | 0470-statistics-2.js |
| binStep | 32793 | 10 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 32804 | 1 | — | 0470-statistics-2.js |
| fitLocked | 32806 | 1 | — | 0470-statistics-2.js |
| statsNow | 32812 | 1 | — | 0470-statistics-2.js |
| statsWith | 32819 | 7 | — | 0470-statistics-2.js |
| statOneDec | 32831 | 20 | — | 0470-statistics-2.js |
| statSqrt | 32854 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 32868 | 747 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 33619 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 33625 | 5 | — | 0470-statistics-2.js |
| unitKind | 33643 | 1 | — | 0470-statistics-2.js |
| convUnits | 33646 | 1 | — | 0470-statistics-2.js |
| unitShort | 33648 | 1 | — | 0470-statistics-2.js |
| unitName | 33650 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 33652 | 1 | — | 0470-statistics-2.js |
| unitKindName | 33653 | 1 | — | 0470-statistics-2.js |
| unitGroup | 33655 | 1 | — | 0470-statistics-2.js |
| unitBeside | 33657 | 4 | — | 0470-statistics-2.js |
| plainText | 33667 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 33669 | 6 | — | 0470-statistics-2.js |
| currencySign | 33676 | 6 | — | 0470-statistics-2.js |
| unitFlag | 33683 | 1 | — | 0470-statistics-2.js |
| usualUnits | 33685 | 2 | — | 0470-statistics-2.js |
| lastUnits | 33688 | 1 | — | 0470-statistics-2.js |
| unitParts | 33690 | 13 | — | 0470-statistics-2.js |
| unitWords | 33704 | 1 | — | 0470-statistics-2.js |
| unitFind | 33706 | 21 | — | 0470-statistics-2.js |
| pickUnit | 33728 | 33 | — | 0470-statistics-2.js |
| openConverter | 33763 | 5 | — | 0470-statistics-2.js |
| convertPane | 33775 | 6 | — | 0470-statistics-2.js |
| buildConverter | 33782 | 255 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 34243 | 1 | — | 0480-tools-1.js |
| toolMatches | 34244 | 6 | — | 0480-tools-1.js |
| toolTexts | 34255 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 34268 | 1 | — | 0480-tools-1.js |
| loadIT0 | 34277 | 4 | — | 0480-tools-1.js |
| toolMoment | 34286 | 1 | — | 0480-tools-1.js |
| toolCopy | 34287 | 1 | — | 0480-tools-1.js |
| toolKeep | 34288 | 1 | — | 0480-tools-1.js |
| toolMemo | 34290 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 34291 | 1 | — | 0480-tools-1.js |
| itApi | 34292 | 8 | — | 0480-tools-1.js |
| loadCAD | 34301 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 34307 | 4 | — | 0480-tools-1.js |
| cadApi | 34311 | 12 | — | 0480-tools-1.js |
| openCAD | 34323 | 4 | — | 0480-tools-1.js |
| pickCad | 34329 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 34354 | 8 | — | 0480-tools-1.js |
| cadArrived | 34362 | 26 | — | 0480-tools-1.js |
| loadAR | 34389 | 1 | — | 0480-tools-1.js |
| loadAR0 | 34392 | 4 | — | 0480-tools-1.js |
| arApi | 34398 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 34405 | 3 | — | 0480-tools-1.js |
| loadTech | 34411 | 4 | — | 0480-tools-1.js |
| jsonOf | 34415 | 1 | — | 0480-tools-1.js |
| techApi | 34416 | 23 | — | 0480-tools-1.js |
| openTech | 34439 | 3 | — | 0480-tools-1.js |
| openToolLine | 34443 | 1 | — | 0480-tools-1.js |
| itKindOf | 34448 | 17 | — | 0480-tools-1.js |
| itWork | 34465 | 4 | — | 0480-tools-1.js |
| itPreview | 34470 | 8 | — | 0480-tools-1.js |
| itCommit | 34479 | 13 | — | 0480-tools-1.js |
| updateItBand | 34495 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 34511 | 3 | — | 0480-tools-1.js |
| useTool | 34514 | 11 | — | 0480-tools-1.js |
| toolRow | 34525 | 5 | — | 0480-tools-1.js |
| openTools | 34530 | 57 | — | 0480-tools-1.js |
| PH_CATS | 34596 | 2 | — | 0480-tools-1.js |
| PV | 34599 | 23 | — | 0480-tools-1.js |
| PHYS | 34624 | 146 | — | 0480-tools-1.js |
| sigDigits | 34771 | 8 | — | 0480-tools-1.js |
| sigRound | 34783 | 17 | — | 0480-tools-1.js |
| unitShow | 34801 | 1 | — | 0480-tools-1.js |
| supNum | 34802 | 1 | — | 0480-tools-1.js |
| unitDim | 34805 | 8 | — | 0480-tools-1.js |
| closedExpr | 34816 | 1 | — | 0480-tools-1.js |
| physValue | 34817 | 16 | — | 0480-tools-1.js |
| physParse | 34834 | 6 | — | 0480-tools-1.js |
| physAsk | 34853 | 1 | — | 0480-tools-1.js |
| physGate | 34855 | 21 | — | 0480-tools-1.js |
| physSolve | 34876 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 34928 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 35125 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 35126 | 1 | — | 0480-tools-1.js |
| prRng | 35129 | 5 | — | 0480-tools-1.js |
| prGcd | 35134 | 1 | — | 0480-tools-1.js |
| prQ | 35135 | 1 | — | 0480-tools-1.js |
| prQtext | 35136 | 1 | — | 0480-tools-1.js |
| prPoly | 35139 | 9 | — | 0480-tools-1.js |
| prMake | 35149 | 75 | — | 0480-tools-1.js |
| prSteps | 35225 | 1 | — | 0480-tools-1.js |
| prAsk | 35226 | 6 | — | 0480-tools-1.js |
| prAnswer | 35233 | 8 | — | 0480-tools-1.js |
| prParts | 35242 | 7 | — | 0480-tools-1.js |
| prJudge | 35250 | 23 | — | 0480-tools-1.js |
| prHint | 35274 | 11 | — | 0480-tools-1.js |
| prRedo | 35285 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 35286 | 1 | — | 0480-tools-1.js |
| prRedoDel | 35287 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 35291 | 2 | — | 0480-tools-1.js |
| prIsIT | 35293 | 1 | — | 0480-tools-1.js |
| prSub | 35294 | 1 | — | 0480-tools-1.js |
| prGroup4 | 35295 | 1 | — | 0480-tools-1.js |
| prMakeIT | 35296 | 76 | — | 0480-tools-1.js |
| prAskIT | 35372 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 35398 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 35410 | 18 | — | 0480-tools-1.js |
| prHintIT | 35429 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 35457 | 32 | — | 0480-tools-1.js |
| itGoName | 35605 | 6 | — | 0490-tools-2.js |
| itGo | 35611 | 4 | — | 0490-tools-2.js |
| itIndexInto | 35616 | 23 | — | 0490-tools-2.js |
| openITIndex | 35639 | 12 | — | 0490-tools-2.js |
| prPrintPage | 35653 | 13 | — | 0490-tools-2.js |
| prPrint | 35666 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 35676 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 35786 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 35870 | 1 | — | 0490-tools-2.js |
| cardOf | 35879 | 1 | — | 0490-tools-2.js |
| levelName | 35880 | 1 | — | 0490-tools-2.js |
| openLearn | 35881 | 30 | — | 0490-tools-2.js |
| cardGraph | 35912 | 37 | — | 0490-tools-2.js |
| cardExample | 35953 | 18 | — | 0490-tools-2.js |
| cardSection | 35971 | 1 | — | 0490-tools-2.js |
| symLearned | 35988 | 1 | — | 0490-tools-2.js |
| symDictInto | 35989 | 25 | — | 0490-tools-2.js |
| symExample | 36018 | 7 | — | 0490-tools-2.js |
| symSlider | 36026 | 28 | — | 0490-tools-2.js |
| openSymCard | 36055 | 25 | — | 0490-tools-2.js |
| openSymPractice | 36082 | 33 | — | 0490-tools-2.js |
| openCard | 36116 | 34 | — | 0490-tools-2.js |
| autoArgs | 36151 | 1 | — | 0490-tools-2.js |
| openAutoCard | 36152 | 27 | — | 0490-tools-2.js |
| keyWhere | 36183 | 8 | — | 0490-tools-2.js |
| howShown | 36191 | 1 | — | 0490-tools-2.js |
| howGo | 36192 | 1 | — | 0490-tools-2.js |
| howRow | 36193 | 9 | — | 0490-tools-2.js |
| cardForLine | 36203 | 24 | — | 0490-tools-2.js |
| cardKeys | 36228 | 1 | — | 0490-tools-2.js |
| cardHow | 36233 | 7 | — | 0490-tools-2.js |
| lsE | 36241 | 1 | — | 0490-tools-2.js |
| lsS | 36242 | 1 | — | 0490-tools-2.js |
| ownText | 36244 | 1 | — | 0490-tools-2.js |
| lessonFill | 36255 | 10 | — | 0490-tools-2.js |
| prHow | 36267 | 1 | — | 0490-tools-2.js |
| unitSheet | 36270 | 10 | — | 0490-tools-2.js |
| newestLine | 36283 | 1 | — | 0490-tools-2.js |
| openToolId | 36284 | 1 | — | 0490-tools-2.js |
| open3dTry | 36285 | 7 | — | 0490-tools-2.js |
| needLine | 36292 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 36293 | 36 | — | 0490-tools-2.js |
| openAppCard | 36329 | 9 | — | 0490-tools-2.js |
| ownFormulas | 36348 | 4 | — | 0490-tools-2.js |
| openAreaTool | 36353 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 36361 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 36373 | 8 | — | 0500-lists.js |
| openLists | 36381 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 36405 | 2 | — | 0510-result-actions.js |
| copyActs | 36407 | 1 | — | 0510-result-actions.js |
| valueSheet | 36408 | 6 | — | 0510-result-actions.js |
| resultSheet | 36422 | 11 | — | 0510-result-actions.js |
| shownToEngine | 36435 | 7 | — | 0510-result-actions.js |
| keepResult | 36450 | 8 | — | 0510-result-actions.js |
| keepResultLine | 36460 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 36636 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 36844 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 36886 | 1 | — | 0520-settings.js |
| updateChips | 36887 | 12 | — | 0520-settings.js |
| fitBar | 36907 | 6 | — | 0520-settings.js |
| fitEntry | 36932 | 27 | — | 0520-settings.js |
| fieldInSight | 36961 | 6 | — | 0520-settings.js |
| setPrecisionNow | 36971 | 10 | — | 0520-settings.js |
| precisionOther | 36982 | 6 | — | 0520-settings.js |
| cycle | 36988 | 7 | — | 0520-settings.js |
| quickNow | 36999 | 1 | — | 0520-settings.js |
| quickSheet | 37000 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 37022 | 6 | — | 0520-settings.js |
| saveSettings | 37033 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 37051 | 5 | — | 0530-about.js |
| shareApp | 37057 | 6 | — | 0530-about.js |
| sendFeedback | 37065 | 9 | — | 0530-about.js |
| openAbout | 37074 | 51 | — | 0530-about.js |
| loadLicenses | 37126 | 10 | — | 0530-about.js |
| openLicenses | 37136 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 37165 | 1 | — | 0540-pro.js |
| proPrompt | 37171 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 37208 | 5 | — | 0540-pro.js |
| openTerms | 37216 | 1 | — | 0540-pro.js |
| cautionLine | 37222 | 4 | — | 0540-pro.js |
| joinSentences | 37227 | 4 | — | 0540-pro.js |
| PRO_FIXED | 37232 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 37244 | 1 | — | 0540-pro.js |
| PRO_LINE | 37246 | 24 | — | 0540-pro.js |
| PRO_INFO | 37271 | 32 | — | 0540-pro.js |
| proFeatures | 37307 | 7 | — | 0540-pro.js |
| proIco | 37337 | 6 | — | 0540-pro.js |
| freeFeatures | 37344 | 6 | — | 0540-pro.js |
| openPro | 37350 | 7 | — | 0540-pro.js |
| proStrip | 37361 | 18 | — | 0540-pro.js |
| fillPro | 37379 | 78 | — | 0540-pro.js |
| buyPro | 37457 | 4 | — | 0540-pro.js |
| restorePro | 37461 | 5 | — | 0540-pro.js |
| proChanged | 37467 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 37483 | 30 | — | 0550-export.js |
| plainNumber | 37518 | 4 | — | 0550-export.js |
| clearHistImport | 37530 | 4 | histImport | 0550-export.js |
| importHistory | 37534 | 6 | histImport | 0550-export.js |
| csvContext | 37555 | 6 | — | 0550-export.js |
| readContext | 37561 | 13 | — | 0550-export.js |
| mapSnapshot | 37574 | 1 | — | 0550-export.js |
| fitFormOk | 37579 | 1 | — | 0550-export.js |
| histArith | 37580 | 1 | — | 0550-export.js |
| histValueOk | 37581 | 1 | — | 0550-export.js |
| saysExact | 37584 | 1 | — | 0550-export.js |
| keptValueOk | 37585 | 1 | — | 0550-export.js |
| histDec | 37593 | 1 | — | 0550-export.js |
| histKindCell | 37601 | 1 | — | 0550-export.js |
| histValueCell | 37609 | 1 | — | 0550-export.js |
| histSolFits | 37612 | 9 | — | 0550-export.js |
| histValueFits | 37624 | 21 | — | 0550-export.js |
| histToolFromFile | 37649 | 15 | — | 0550-export.js |
| exprForm | 37668 | 1 | — | 0550-export.js |
| histKeyExpr | 37669 | 1 | — | 0550-export.js |
| histFromComma | 37671 | 7 | — | 0550-export.js |
| histFromFile | 37682 | 6 | — | 0550-export.js |
| histExprFromFile | 37691 | 4 | — | 0550-export.js |
| histMinute | 37697 | 1 | — | 0550-export.js |
| histFileSame | 37710 | 23 | — | 0550-export.js |
| histAnswerKey | 37736 | 6 | — | 0550-export.js |
| histSameLine | 37745 | 2 | — | 0550-export.js |
| renumberRead | 37751 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 37766 | 6 | — | 0550-export.js |
| parseHistoryFile | 37773 | 94 | — | 0550-export.js |
| histCsvKey | 37892 | 1 | — | 0550-export.js |
| readHistoryFile | 37901 | 85 | histPinned | 0550-export.js |
| historyFileText | 37990 | 1 | — | 0550-export.js |
| exportHistory | 37993 | 18 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 38017 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 38022 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 38030 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 38040 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 38046 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 38055 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 38073 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 38103 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 38126 | 7 | — | 0560-quick-ways-into-the.js |
| saveText | 38138 | 11 | savingWhat | 0560-quick-ways-into-the.js |
| fileSaved | 38149 | 15 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 38187 | 7 | — | 0570-back-pause.js |
| resetKeys | 38198 | 5 | — | 0570-back-pause.js |
| resetSheet | 38203 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 38228 | 12 | — | 0570-back-pause.js |
| undoReady | 38242 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 38246 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 38248 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 38251 | 7 | — | 0570-back-pause.js |
| resetAll | 38258 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 38288 | 5 | — | 0570-back-pause.js |
| putBackDefs | 38297 | 23 | — | 0570-back-pause.js |
| defsOf | 38320 | 1 | — | 0570-back-pause.js |
| namesGone | 38322 | 10 | — | 0570-back-pause.js |
| putBackLater | 38335 | 7 | — | 0570-back-pause.js |
| lostSheet | 38344 | 10 | — | 0570-back-pause.js |
| resetUndo | 38354 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 38415 | 7 | — | 0570-back-pause.js |
| backupPartOf | 38424 | 4 | — | 0570-back-pause.js |
| plainObj | 38428 | 1 | — | 0570-back-pause.js |
| keptInner | 38430 | 1 | — | 0570-back-pause.js |
| nameOk | 38432 | 1 | — | 0570-back-pause.js |
| textOk | 38433 | 1 | — | 0570-back-pause.js |
| defVarOk | 38434 | 1 | — | 0570-back-pause.js |
| defFuncOk | 38435 | 1 | — | 0570-back-pause.js |
| symIdsOk | 38438 | 2 | — | 0570-back-pause.js |
| backupValue | 38441 | 57 | — | 0570-back-pause.js |
| backupCheck | 38501 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 38550 | 4 | — | 0570-back-pause.js |
| utf8Size | 38575 | 10 | — | 0570-back-pause.js |
| megabytes | 38585 | 1 | — | 0570-back-pause.js |
| groupedInt | 38586 | 1 | — | 0570-back-pause.js |
| backupOver | 38588 | 35 | — | 0570-back-pause.js |
| backupData | 38624 | 24 | — | 0570-back-pause.js |
| backupExport | 38648 | 31 | — | 0570-back-pause.js |
| backupSaved | 38680 | 12 | — | 0570-back-pause.js |
| backupImportPick | 38694 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 38712 | 13 | — | 0570-back-pause.js |
| backupArrived | 38726 | 7 | — | 0570-back-pause.js |
| backupSheet | 38734 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 38764 | 1 | — | 0570-back-pause.js |
| defineEach | 38766 | 13 | — | 0570-back-pause.js |
| backupApply | 38779 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 38830 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 38831 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 38864 | 3 | — | 0580-boot.js |
| activeSkin | 38867 | 1 | — | 0580-boot.js |
| skinFace | 38869 | 6 | — | 0580-boot.js |
| openSettingAt | 38876 | 8 | — | 0580-boot.js |
| openThemes | 38885 | 5 | — | 0580-boot.js |
| closeSkinTip | 38895 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 38896 | 21 | skinTip | 0580-boot.js |
| tellBars | 38920 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 38930 | 7 | — | 0580-boot.js |
| addKeyHint | 38938 | 4 | — | 0580-boot.js |
| syncKeyHints | 38942 | 6 | — | 0580-boot.js |
| fitKeyHints | 38950 | 13 | — | 0580-boot.js |
| applyTheme | 38964 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 38995 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 39020 | 19 | — | 0580-boot.js |
| chooseLanguage | 39042 | 5 | — | 0580-boot.js |
| langAutoLabel | 39048 | 5 | — | 0580-boot.js |
| langAutoNote | 39053 | 1 | — | 0580-boot.js |
| setLanguage | 39054 | 25 | — | 0580-boot.js |
| boot | 39103 | 29 | — | 0580-boot.js |
| startupMark | 39137 | 8 | — | 0580-boot.js |
| startEngine | 39145 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
