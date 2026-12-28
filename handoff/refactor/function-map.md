# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 39,202、ページの関数の一番上の関数 1,800、共有の変数（let）123。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 24737 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 32862 | 747 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 31899 | 684 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 26157 | 533 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5741 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 33776 | 255 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| modelOverlay | 24481 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 27611 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 29709 | 220 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 14806 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 36630 | 208 | settings | 0520-settings.js |
| curveSolidShape | 18183 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 26826 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23566 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9710 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 20872 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 34922 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22559 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21644 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18406 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 12225 | 161 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| liquidMesh | 23358 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 31495 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 28040 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 18970 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 34618 | 146 | tools | 0480-tools-1.js |
| revShells | 17662 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 17926 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5047 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15510 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12395 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1874 | 7 | 10 | addToolLine, commitWork, keepResultLine, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2869 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| histNo | 1696 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11452 | 40 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1881 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2374 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 28221 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8825 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2836 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 28334 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 31771 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1878 | 57 | 2 | keepLine, releaseKept |
| histSel | 1856 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1883 | 8 | 2 | liveCell, liveCellOff |
| page | 2165 | 8 | 2 | setPage, settingsChanged |
| sugData | 13556 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1858 | 5 | 2 | memAdd, memOp |
| backupTip | 38823 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1856 | 4 | 2 | closeNews, showNews |
| fromBand | 1884 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5670 | 4 | 2 | commit, commitWork |
| ansLater | 569 | 3 | 2 | ansAgain, ansBack |
| committing | 5670 | 3 | 2 | commit, commitWork |
| skinTip | 38888 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 347 | 2 | 2 | hideToast, toast |
| histQuery | 1856 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1883 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1954 | 2 | 2 | autoFold, foldKeys |
| refitT | 852 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 936 | 1 | 2 | openSettings, saveSettings |
| livePending | 1882 | 1 | 2 | exprChanged, showPreview |
| previewAgain | 3594 | 1 | 2 | runPreview, stopPreview |
| commitWaiting | 5670 | 1 | 2 | commitWork, startEngine |
| nextOpts | 12884 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13556 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 37521 | 1 | 2 | clearHistImport, importHistory |
| savingWhat | 38131 | 1 | 2 | fileSaved, saveText |
| S | 901 | 81 | 1 | openSettings |
| NF | 968 | 46 | 1 | applyNumFmt |
| commaMode | 968 | 30 | 1 | applyNumFmt |
| engineReady | 3594 | 11 | 1 | startEngine |
| ansNos | 1714 | 10 | 1 | setAnsNos |
| PRO | 1256 | 6 | 1 | proChanged |
| dualKeys | 2374 | 6 | 1 | applyDualKeys |
| keysFolded | 2418 | 6 | 1 | foldKeys |
| rpnKeys | 2329 | 5 | 1 | buildKeypad |
| histTouching | 1897 | 4 | 1 | histTouchEnd |
| digitsSeen | 29131 | 4 | 1 | digitsMark |
| histReveal | 1887 | 3 | 1 | revealHistLine |
| pinch | 2014 | 3 | 1 | bindPinch |
| engineName | 37035 | 3 | 1 | startEngine |
| ansFromPage | 579 | 2 | 1 | setAnsFromPage |
| liveRes | 1882 | 2 | 1 | showPreview |
| progEl | 2546 | 2 | 1 | progBand |
| rpnEl | 2746 | 2 | 1 | rpnPaint |
| previewTimer | 3594 | 2 | 1 | exprChanged |
| busyTimer | 5670 | 2 | 1 | commitWork |
| flashTimer | 6034 | 2 | 1 | flashRecorded |
| iRad | 15921 | 2 | 1 | computeCurveSolid |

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
| givenExpr | 3556 | 28 | — | 0090-elements-2.js |
| normalizeField | 3584 | 7 | — | 0090-elements-2.js |
| noteField | 3601 | 9 | — | 0090-elements-2.js |
| stepField | 3610 | 13 | — | 0090-elements-2.js |
| syncTyping | 3625 | 1 | — | 0090-elements-2.js |
| exprChanged | 3626 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3647 | 1 | — | 0090-elements-2.js |
| asRead | 3648 | 1 | — | 0090-elements-2.js |
| treeProblem | 3650 | 23 | — | 0090-elements-2.js |
| isOpen | 3674 | 1 | — | 0090-elements-2.js |
| updateMathView | 3678 | 32 | — | 0090-elements-2.js |
| sameAsNotation | 3711 | 9 | — | 0090-elements-2.js |
| mathMarks | 3723 | 9 | — | 0090-elements-2.js |
| naturalSource | 3736 | 8 | — | 0090-elements-2.js |
| revealAt | 3744 | 10 | — | 0090-elements-2.js |
| revealIn | 3755 | 5 | — | 0090-elements-2.js |
| inputNotes | 3806 | 72 | — | 0090-elements-2.js |
| withNotes | 3880 | 10 | — | 0090-elements-2.js |
| previewFor | 3892 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3917 | 9 | — | 0090-elements-2.js |
| previewRefs | 3929 | 9 | — | 0090-elements-2.js |
| stopPreview | 3940 | 1 | previewAgain | 0090-elements-2.js |
| runPreview | 3941 | 32 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3980 | 17 | — | 0090-elements-2.js |
| resultOf | 3999 | 1 | — | 0090-elements-2.js |
| shownText | 4000 | 6 | — | 0090-elements-2.js |
| displayResult | 4006 | 7 | — | 0090-elements-2.js |
| typedAgain | 4017 | 5 | — | 0090-elements-2.js |
| copyResultText | 4022 | 5 | — | 0090-elements-2.js |
| latexOf | 4030 | 31 | — | 0090-elements-2.js |
| unitsTeX | 4064 | 20 | — | 0090-elements-2.js |
| ungroupText | 4086 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 4092 | 4 | — | 0090-elements-2.js |
| resultText | 4096 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4107 | 40 | — | 0090-elements-2.js |
| supText | 4160 | 1 | — | 0090-elements-2.js |
| topApprox | 4162 | 13 | — | 0090-elements-2.js |
| answerWords | 4178 | 6 | — | 0090-elements-2.js |
| resultLines | 4185 | 7 | — | 0090-elements-2.js |
| hasUnits | 4193 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4201 | 7 | — | 0090-elements-2.js |
| numberNodes | 4211 | 41 | — | 0090-elements-2.js |
| plainInto | 4253 | 14 | — | 0090-elements-2.js |
| groupText | 4273 | 14 | — | 0090-elements-2.js |
| mathWords | 4291 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4355 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4386 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4423 | 7 | — | 0090-elements-2.js |
| showResult | 4430 | 20 | — | 0090-elements-2.js |
| showReply | 4450 | 1 | — | 0090-elements-2.js |
| fitLines | 4453 | 34 | — | 0090-elements-2.js |
| isMathWord | 4490 | 1 | — | 0090-elements-2.js |
| mathResult | 4493 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4704 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4705 | 6 | — | 0090-elements-2.js |
| argName | 4791 | 8 | — | 0090-elements-2.js |
| argNames | 4799 | 1 | — | 0090-elements-2.js |
| kindText | 4800 | 7 | — | 0090-elements-2.js |
| localMessage | 4809 | 16 | — | 0090-elements-2.js |
| sayable | 4833 | 1 | — | 0090-elements-2.js |
| POLE | 4834 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4835 | 1 | — | 0090-elements-2.js |
| typedCall | 4837 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4841 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4852 | 1 | — | 0100-giac-1.js |
| casKind | 4856 | 4 | — | 0100-giac-1.js |
| lateReply | 4860 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4862 | 10 | — | 0100-giac-1.js |
| typedDecimal | 4875 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4876 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4886 | 7 | — | 0100-giac-1.js |
| casHint | 4894 | 13 | — | 0100-giac-1.js |
| casLoad | 4910 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4914 | 9 | — | 0100-giac-1.js |
| casFailText | 4925 | 1 | — | 0100-giac-1.js |
| casPlain | 4932 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4933 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4938 | 6 | — | 0100-giac-1.js |
| casChecks | 4947 | 1 | — | 0100-giac-1.js |
| casSame | 4948 | 1 | — | 0100-giac-1.js |
| casClose | 4948 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4949 | 1 | — | 0100-giac-1.js |
| casCheck | 4949 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4956 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4986 | 21 | — | 0100-giac-1.js |
| casAngled | 5012 | 1 | — | 0100-giac-1.js |
| giacPairExact | 5018 | 16 | — | 0100-giac-1.js |
| casSigned | 5037 | 9 | — | 0100-giac-1.js |
| casTry | 5047 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5195 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5218 | 64 | — | 0100-giac-1.js |
| whyNone | 5283 | 6 | — | 0100-giac-1.js |
| topArgs | 5290 | 10 | — | 0100-giac-1.js |
| orderNote | 5302 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5305 | 1 | — | 0100-giac-1.js |
| engineForm | 5306 | 1 | — | 0100-giac-1.js |
| exactAgain | 5317 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5328 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5366 | 15 | — | 0100-giac-1.js |
| quantityName | 5381 | 1 | — | 0100-giac-1.js |
| dimText | 5383 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5395 | 4 | — | 0100-giac-1.js |
| unitsNamed | 5405 | 11 | — | 0100-giac-1.js |
| targetOf | 5417 | 19 | — | 0100-giac-1.js |
| dimSum | 5437 | 1 | — | 0100-giac-1.js |
| powersOf | 5438 | 1 | — | 0100-giac-1.js |
| sourceOf | 5440 | 17 | — | 0100-giac-1.js |
| KIND_NAME | 5459 | 1 | — | 0100-giac-1.js |
| oneOfKinds | 5460 | 1 | — | 0100-giac-1.js |
| otherKind | 5461 | 1 | — | 0100-giac-1.js |
| nearKind | 5464 | 2 | — | 0100-giac-1.js |
| showUnitLine | 5520 | 25 | — | 0100-giac-1.js |
| showPreview | 5553 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5565 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5566 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5567 | 39 | — | 0100-giac-1.js |
| inchHint | 5609 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5623 | 1 | — | 0100-giac-1.js |
| symbolNote | 5626 | 21 | — | 0100-giac-1.js |
| inNote | 5648 | 4 | — | 0100-giac-1.js |
| inchNote | 5652 | 10 | — | 0100-giac-1.js |
| cutMessage | 5663 | 6 | — | 0100-giac-1.js |
| fieldEnd | 5685 | 1 | — | 0100-giac-1.js |
| fieldStep | 5686 | 1 | — | 0100-giac-1.js |
| later | 5687 | 1 | — | 0100-giac-1.js |
| waits | 5688 | 1 | — | 0100-giac-1.js |
| commit | 5709 | 17 | committing, stopping | 0100-giac-1.js |
| unanswered | 5728 | 7 | — | 0100-giac-1.js |
| exactCame | 5738 | 3 | — | 0100-giac-1.js |
| commitWork | 5741 | 270 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 6026 | 1 | — | 0100-giac-1.js |
| keptStale | 6027 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 6031 | 1 | — | 0100-giac-1.js |
| flashRecorded | 6035 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 6045 | 12 | — | 0100-giac-1.js |
| keepLine | 6057 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 6098 | 20 | — | 0100-giac-1.js |
| releaseKept | 6120 | 31 | kept | 0100-giac-1.js |
| keptRoom | 6152 | 1 | — | 0100-giac-1.js |
| keptCut | 6159 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6210 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6235 | 15 | defCount | 0100-giac-1.js |
| saveArgs | 6268 | 16 | — | 0100-giac-1.js |
| definitionKept | 6286 | 23 | — | 0100-giac-1.js |
| definitionMade | 6309 | 11 | — | 0100-giac-1.js |
| setInput | 6320 | 12 | — | 0100-giac-1.js |
| hasAns | 6338 | 1 | — | 0110-giac-2.js |
| ansResolved | 6339 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6360 | 7 | — | 0110-giac-2.js |
| announce | 6392 | 7 | — | 0110-giac-2.js |
| formBoxes | 6425 | 1 | — | 0110-giac-2.js |
| cfRow | 6427 | 1 | — | 0110-giac-2.js |
| cfCol | 6428 | 1 | — | 0110-giac-2.js |
| cfOp | 6429 | 1 | — | 0110-giac-2.js |
| cfBig | 6430 | 1 | — | 0110-giac-2.js |
| cfT | 6431 | 1 | — | 0110-giac-2.js |
| cfLbl | 6432 | 1 | — | 0110-giac-2.js |
| textWidth | 6532 | 1 | — | 0110-giac-2.js |
| cfTeX | 6534 | 1 | — | 0110-giac-2.js |
| renderTeX | 6535 | 4 | — | 0110-giac-2.js |
| scanBox | 6543 | 11 | — | 0110-giac-2.js |
| boxText | 6555 | 5 | — | 0110-giac-2.js |
| asUnknown | 6563 | 5 | — | 0110-giac-2.js |
| formUnknown | 6571 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6573 | 9 | — | 0110-giac-2.js |
| formVar | 6583 | 5 | — | 0110-giac-2.js |
| formValue | 6588 | 10 | — | 0110-giac-2.js |
| eqNames | 6599 | 4 | — | 0110-giac-2.js |
| countEq | 6603 | 1 | — | 0110-giac-2.js |
| formProblems | 6605 | 36 | — | 0110-giac-2.js |
| formMissing | 6642 | 9 | — | 0110-giac-2.js |
| openForm | 6652 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6775 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6837 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6861 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6911 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6915 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6950 | 7 | — | 0110-giac-2.js |
| showCellPos | 6957 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6962 | 27 | — | 0110-giac-2.js |
| equationsLayout | 6991 | 10 | — | 0110-giac-2.js |
| saveEqCells | 7001 | 1 | — | 0110-giac-2.js |
| buildEquations | 7002 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 7036 | 2 | — | 0110-giac-2.js |
| removeEquation | 7038 | 10 | — | 0110-giac-2.js |
| eqVarNames | 7049 | 6 | — | 0110-giac-2.js |
| eqSide | 7056 | 5 | — | 0110-giac-2.js |
| solveExpr | 7061 | 13 | — | 0110-giac-2.js |
| matrixProblem | 7075 | 4 | — | 0110-giac-2.js |
| closeForm | 7079 | 11 | editTarget | 0110-giac-2.js |
| formNext | 7091 | 4 | — | 0110-giac-2.js |
| focusBox | 7098 | 8 | editTarget | 0110-giac-2.js |
| formMove | 7107 | 11 | — | 0110-giac-2.js |
| formEnter | 7121 | 17 | — | 0110-giac-2.js |
| formChanged | 7138 | 68 | — | 0110-giac-2.js |
| revealResult | 7210 | 14 | — | 0110-giac-2.js |
| formInsert | 7225 | 17 | — | 0110-giac-2.js |
| formCalculate | 7242 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7275 | 8 | — | 0110-giac-2.js |
| formRestore | 7283 | 8 | — | 0110-giac-2.js |
| formRemember | 7292 | 19 | — | 0110-giac-2.js |
| keepDraft | 7314 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7319 | 5 | — | 0110-giac-2.js |
| formStep | 7325 | 14 | — | 0110-giac-2.js |
| formClear | 7339 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7350 | 23 | — | 0110-giac-2.js |
| matrixCells | 7374 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7384 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7397 | 8 | — | 0110-giac-2.js |
| tableIn | 7414 | 18 | — | 0110-giac-2.js |
| splitRow | 7432 | 1 | — | 0110-giac-2.js |
| pasteValue | 7448 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7456 | 10 | — | 0110-giac-2.js |
| pastedValues | 7467 | 7 | — | 0110-giac-2.js |
| pastedCells | 7475 | 8 | — | 0110-giac-2.js |
| pasteText | 7485 | 6 | — | 0110-giac-2.js |
| clipApi | 7494 | 1 | — | 0110-giac-2.js |
| clipShow | 7497 | 4 | — | 0110-giac-2.js |
| clipLook | 7501 | 8 | — | 0110-giac-2.js |
| clipPaste | 7509 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7522 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7591 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7600 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7629 | 27 | — | 0110-giac-2.js |
| parseBlock | 7657 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7671 | 21 | — | 0110-giac-2.js |
| formPaste | 7692 | 28 | — | 0110-giac-2.js |
| splitTop | 7722 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7733 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7776 | 9 | — | 0110-giac-2.js |
| hasX | 7791 | 1 | — | 0110-giac-2.js |
| r6 | 7792 | 1 | — | 0110-giac-2.js |
| eqVars | 7793 | 4 | — | 0110-giac-2.js |
| formGraphable | 7797 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7817 | 12 | — | 0110-giac-2.js |
| around | 7829 | 1 | — | 0110-giac-2.js |
| pairText | 7830 | 1 | — | 0110-giac-2.js |
| formGraph | 7831 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7915 | 11 | — | 0120-giac-3.js |
| plotSystem | 7927 | 15 | — | 0120-giac-3.js |
| matrixRows | 7953 | 15 | — | 0120-giac-3.js |
| graphRoute | 7968 | 39 | — | 0120-giac-3.js |
| graphOf | 8007 | 23 | — | 0120-giac-3.js |
| graphLabel | 8031 | 2 | — | 0120-giac-3.js |
| plottable | 8038 | 3 | — | 0120-giac-3.js |
| updateNextBox | 8047 | 1 | — | 0120-giac-3.js |
| beforeClose | 8049 | 4 | — | 0120-giac-3.js |
| selectBox | 8055 | 17 | — | 0120-giac-3.js |
| firstPart | 8074 | 1 | — | 0120-giac-3.js |
| referenceParts | 8088 | 1 | — | 0120-giac-3.js |
| referenceText | 8089 | 1 | — | 0120-giac-3.js |
| replaceRefs | 8090 | 1 | — | 0120-giac-3.js |
| lineRefs | 8092 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 8093 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 8120 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8142 | 1 | — | 0120-giac-3.js |
| asValue | 8145 | 1 | — | 0120-giac-3.js |
| refsPut | 8147 | 23 | — | 0120-giac-3.js |
| putAns | 8176 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8187 | 1 | — | 0120-giac-3.js |
| isOwnName | 8198 | 1 | — | 0120-giac-3.js |
| ansApart | 8199 | 1 | — | 0120-giac-3.js |
| ansFixed | 8200 | 12 | — | 0120-giac-3.js |
| ansNot | 8212 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8226 | 1 | — | 0120-giac-3.js |
| hasConstant | 8259 | 4 | — | 0120-giac-3.js |
| rowValue | 8264 | 9 | — | 0120-giac-3.js |
| insertText | 8277 | 1 | — | 0120-giac-3.js |
| wrapValue | 8278 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8281 | 7 | — | 0120-giac-3.js |
| roundHowText | 8289 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8295 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8301 | 1 | — | 0120-giac-3.js |
| sureZeros | 8306 | 5 | — | 0120-giac-3.js |
| farFrom | 8312 | 8 | — | 0120-giac-3.js |
| halfUlp | 8321 | 1 | — | 0120-giac-3.js |
| keptValue | 8329 | 10 | — | 0120-giac-3.js |
| applyUnc | 8341 | 1 | — | 0120-giac-3.js |
| settlePM | 8346 | 1 | — | 0120-giac-3.js |
| settleUnc | 8351 | 23 | — | 0120-giac-3.js |
| pmRight | 8391 | 1 | — | 0120-giac-3.js |
| lossKind | 8392 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8407 | 1 | — | 0120-giac-3.js |
| lossFound | 8411 | 18 | — | 0120-giac-3.js |
| settleLoss | 8431 | 35 | — | 0120-giac-3.js |
| lossPreview | 8468 | 6 | — | 0120-giac-3.js |
| decParts | 8476 | 1 | — | 0120-giac-3.js |
| sigDigits | 8478 | 1 | — | 0120-giac-3.js |
| roundSig | 8480 | 1 | — | 0120-giac-3.js |
| decAgree | 8482 | 1 | — | 0120-giac-3.js |
| curPrecision | 8484 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8488 | 1 | — | 0120-giac-3.js |
| ansBack | 8504 | 10 | ansLater | 0120-giac-3.js |
| isSure | 8522 | 1 | — | 0120-giac-3.js |
| bigGet | 8528 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8531 | 1 | — | 0120-giac-3.js |
| bigTried | 8532 | 1 | — | 0120-giac-3.js |
| hpGet | 8533 | 1 | — | 0120-giac-3.js |
| selUnc | 8537 | 5 | — | 0120-giac-3.js |
| lineUsable | 8543 | 1 | — | 0120-giac-3.js |
| refApprox | 8545 | 7 | — | 0120-giac-3.js |
| refineRefs | 8556 | 36 | — | 0120-giac-3.js |
| askExact | 8602 | 8 | — | 0120-giac-3.js |
| askValue | 8610 | 12 | — | 0120-giac-3.js |
| sameAsShown | 8624 | 23 | — | 0120-giac-3.js |
| knowSure | 8649 | 26 | — | 0120-giac-3.js |
| sureRefs | 8676 | 6 | — | 0120-giac-3.js |
| lineAgain | 8687 | 1 | — | 0120-giac-3.js |
| ungrouped | 8688 | 1 | — | 0120-giac-3.js |
| bigExact | 8689 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8730 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8742 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8748 | 4 | — | 0120-giac-3.js |
| insertResult | 8753 | 37 | tapRef | 0120-giac-3.js |
| addTapMark | 8792 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8801 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8803 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8809 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8810 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8818 | 1 | — | 0120-giac-3.js |
| renderHistory | 8826 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8865 | 4 | — | 0120-giac-3.js |
| drawOlder | 8869 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8884 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8888 | 12 | — | 0120-giac-3.js |
| historyItem | 8901 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8964 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8990 | 16 | — | 0120-giac-3.js |
| oneItems | 9013 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 9014 | 1 | — | 0120-giac-3.js |
| oneLineMay | 9015 | 11 | — | 0120-giac-3.js |
| oneLines | 9026 | 14 | — | 0120-giac-3.js |
| edgeFade | 9042 | 6 | — | 0120-giac-3.js |
| fadeSel | 9052 | 1 | — | 0120-giac-3.js |
| fadesIn | 9053 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 9066 | 9 | — | 0120-giac-3.js |
| bindLongPress | 9078 | 27 | — | 0120-giac-3.js |
| placeNumbers | 9109 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 9161 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9162 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9170 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9205 | 1 | — | 0120-giac-3.js |
| historyMenu | 9206 | 93 | — | 0120-giac-3.js |
| functionOfX | 9302 | 8 | — | 0120-giac-3.js |
| outerParens | 9311 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9330 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9389 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9399 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9409 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 9422 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9427 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 9439 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9441 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9454 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9457 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9477 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9483 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9484 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9491 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9521 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9522 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9526 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9544 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9662 | 41 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9710 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9901 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9963 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9998 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 10019 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 11133 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11147 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11150 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11156 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11157 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11174 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11178 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11179 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11191 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11201 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11263 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11303 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11436 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11478 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11485 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11486 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11498 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11499 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11500 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11501 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11507 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11533 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11547 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11554 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11570 | 62 | — | 0150-a-line-of-the.js |
| liveCell | 11639 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11681 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11690 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11699 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11708 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11718 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11734 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11742 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11748 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11764 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11769 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11781 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11782 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11784 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11787 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11793 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11806 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11807 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11809 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11816 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11834 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11845 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11850 | 17 | — | 0150-a-line-of-the.js |
| ownAns | 11871 | 9 | — | 0150-a-line-of-the.js |
| heldFor | 11881 | 6 | — | 0150-a-line-of-the.js |
| memValue | 11891 | 6 | — | 0150-a-line-of-the.js |
| memPut | 11898 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 11906 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11907 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 11956 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11960 | 10 | — | 0150-a-line-of-the.js |
| recalcNamed | 11970 | 44 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 12019 | 14 | — | 0150-a-line-of-the.js |
| defAbove | 12037 | 1 | — | 0150-a-line-of-the.js |
| usedNames | 12038 | 1 | — | 0150-a-line-of-the.js |
| namesOf | 12039 | 1 | — | 0150-a-line-of-the.js |
| isFunction | 12040 | 1 | — | 0150-a-line-of-the.js |
| usedInDef | 12043 | 4 | — | 0150-a-line-of-the.js |
| namesAt | 12048 | 6 | — | 0150-a-line-of-the.js |
| namesPast | 12055 | 1 | — | 0150-a-line-of-the.js |
| giveLine | 12058 | 13 | — | 0150-a-line-of-the.js |
| giveNames | 12071 | 1 | — | 0150-a-line-of-the.js |
| namesBack | 12073 | 7 | — | 0150-a-line-of-the.js |
| editDependents | 12084 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 12092 | 25 | — | 0150-a-line-of-the.js |
| isAnsNow | 12120 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 12122 | 14 | — | 0150-a-line-of-the.js |
| redrawEntries | 12136 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 12152 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12186 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12200 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12207 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12208 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12220 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12225 | 161 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12387 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12397 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12415 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12424 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12445 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12451 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12472 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12478 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12488 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12503 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12535 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12540 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12579 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12609 | 4 | — | 0150-a-line-of-the.js |
| layers | 12613 | 17 | — | 0150-a-line-of-the.js |
| panel | 12632 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12677 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12752 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12760 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 12777 | 50 | — | 0150-a-line-of-the.js |
| openRates | 12828 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 12858 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 12885 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 12890 | 14 | — | 0160-examples.js |
| runStarter | 12904 | 6 | nextOpts | 0160-examples.js |
| inRadians | 12914 | 1 | — | 0160-examples.js |
| useExample | 13056 | 4 | — | 0160-examples.js |
| openExamples | 13060 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 13096 | 8 | — | 0170-catalogs.js |
| readCatalog | 13104 | 32 | — | 0170-catalogs.js |
| addPrefixed | 13169 | 8 | — | 0170-catalogs.js |
| addCurrencies | 13177 | 7 | — | 0170-catalogs.js |
| catName | 13225 | 1 | — | 0170-catalogs.js |
| openCatalog | 13395 | 68 | — | 0170-catalogs.js |
| localName | 13468 | 8 | — | 0170-catalogs.js |
| catalogRow | 13476 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13516 | 6 | — | 0170-catalogs.js |
| argSep | 13524 | 1 | — | 0170-catalogs.js |
| syntaxText | 13525 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13536 | 4 | — | 0170-catalogs.js |
| useItem | 13540 | 5 | — | 0170-catalogs.js |
| unitText | 13583 | 5 | — | 0170-catalogs.js |
| loadSugData | 13588 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13595 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13623 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13639 | 15 | — | 0170-catalogs.js |
| unitsIn | 13656 | 14 | — | 0170-catalogs.js |
| unitNote | 13670 | 1 | — | 0170-catalogs.js |
| conversionChips | 13700 | 13 | — | 0170-catalogs.js |
| nameChips | 13715 | 40 | — | 0170-catalogs.js |
| unitCategory | 13756 | 4 | — | 0170-catalogs.js |
| showSuggest | 13760 | 11 | — | 0170-catalogs.js |
| applySuggest | 13772 | 22 | — | 0170-catalogs.js |
| ARG_WORDS | 13799 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 13841 | 62 | — | 0170-catalogs.js |
| argContext | 13909 | 18 | — | 0170-catalogs.js |
| updateArgHint | 13927 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 13964 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 13996 | 1 | — | 0180-plot.js |
| topParts | 13998 | 12 | — | 0180-plot.js |
| topEquals | 14011 | 9 | — | 0180-plot.js |
| polarText | 14021 | 1 | — | 0180-plot.js |
| lineItems | 14023 | 28 | — | 0180-plot.js |
| equal2dKey | 14055 | 1 | — | 0180-plot.js |
| equal2dFor | 14056 | 9 | — | 0180-plot.js |
| plotItems | 14065 | 7 | — | 0180-plot.js |
| itemDefines | 14075 | 1 | — | 0180-plot.js |
| boxKind | 14090 | 1 | — | 0180-plot.js |
| tRange | 14092 | 1 | — | 0180-plot.js |
| sampleCurve | 14094 | 28 | — | 0180-plot.js |
| marchCells | 14124 | 48 | — | 0180-plot.js |
| gridAxis | 14172 | 1 | — | 0180-plot.js |
| computeImplicit | 14174 | 50 | — | 0180-plot.js |
| implicitWindow | 14225 | 8 | — | 0180-plot.js |
| shownExpr | 14236 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14248 | 1 | — | 0190-sliders.js |
| fkLetters | 14251 | 4 | — | 0190-sliders.js |
| sliderLetters | 14255 | 10 | — | 0190-sliders.js |
| withSliders | 14266 | 4 | — | 0190-sliders.js |
| sliderOf | 14273 | 9 | — | 0190-sliders.js |
| sliderSet | 14282 | 5 | — | 0190-sliders.js |
| sliderValues | 14287 | 5 | — | 0190-sliders.js |
| sliderShown | 14292 | 1 | — | 0190-sliders.js |
| sliderBox | 14295 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14423 | 22 | — | 0190-sliders.js |
| sliderGif | 14447 | 39 | — | 0190-sliders.js |
| frameWithBand | 14487 | 12 | — | 0190-sliders.js |
| closedCurve | 14501 | 6 | — | 0190-sliders.js |
| selfCrossings | 14513 | 35 | — | 0190-sliders.js |
| crossesItself | 14548 | 40 | — | 0190-sliders.js |
| polarCover | 14597 | 42 | — | 0190-sliders.js |
| overlapShare | 14639 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14679 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14710 | 1 | — | 0190-sliders.js |
| curveValue | 14711 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 14732 | 23 | — | 0190-sliders.js |
| computeCurves | 14755 | 12 | — | 0190-sliders.js |
| curvesBox | 14768 | 8 | — | 0190-sliders.js |
| drawCurves | 14776 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 14796 | 10 | — | 0190-sliders.js |
| openPlot | 14806 | 213 | — | 0190-sliders.js |
| openPlotWith | 15027 | 30 | — | 0190-sliders.js |
| askEngine | 15062 | 4 | — | 0190-sliders.js |
| askNumber | 15071 | 4 | — | 0190-sliders.js |
| askText | 15077 | 1 | — | 0190-sliders.js |
| withoutC | 15081 | 8 | — | 0190-sliders.js |
| applyPending | 15090 | 45 | — | 0190-sliders.js |
| compute | 15135 | 98 | — | 0190-sliders.js |
| autoView | 15233 | 50 | — | 0190-sliders.js |
| ctlRoom | 15284 | 4 | — | 0190-sliders.js |
| withoutRoom | 15289 | 5 | — | 0190-sliders.js |
| gifRoom | 15295 | 5 | — | 0190-sliders.js |
| niceStep | 15300 | 6 | — | 0190-sliders.js |
| fmt | 15307 | 7 | — | 0190-sliders.js |
| gridValues | 15316 | 8 | — | 0190-sliders.js |
| viewOk | 15325 | 4 | — | 0190-sliders.js |
| draw | 15329 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15440 | 27 | — | 0190-sliders.js |
| shortValue | 15469 | 10 | — | 0190-sliders.js |
| zoom | 15479 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15510 | 134 | — | 0190-sliders.js |
| showPoint | 15644 | 22 | — | 0190-sliders.js |
| setItems | 15667 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15699 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 15747 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 15748 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 15753 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 15769 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 15773 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 15774 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 15789 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 15818 | 10 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 15832 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 15857 | 52 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 15919 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 15924 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 15925 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 15927 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 15931 | 10 | — | 0210-integrals-for-lengths-areas.js |
| arcText | 15943 | 13 | — | 0210-integrals-for-lengths-areas.js |
| symText | 15957 | 5 | — | 0210-integrals-for-lengths-areas.js |
| surfaceText | 15963 | 4 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 15972 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 15998 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 16016 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 16040 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 16052 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 16061 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 16064 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 16066 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 16074 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 16094 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 16117 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 16125 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 16127 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 16141 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 16167 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 16169 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 16175 | 15 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 16190 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16198 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16200 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16220 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16243 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16249 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16256 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16278 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16309 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16315 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16325 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16357 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16377 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16379 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16389 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16407 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16415 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16422 | 14 | — | 0220-only-where-the-functions.js |
| intersectParts | 16439 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16451 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16464 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16466 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16471 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16477 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16478 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16480 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16481 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16488 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16498 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16506 | 50 | — | 0220-only-where-the-functions.js |
| arcByValues | 16558 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16563 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16571 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16586 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16618 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 16687 | 65 | — | 0230-area.js |
| syncAreaBox | 16753 | 8 | — | 0230-area.js |
| setAreaOpen | 16763 | 11 | — | 0230-area.js |
| revToggled | 16776 | 11 | — | 0230-area.js |
| revFailed | 16795 | 6 | — | 0230-area.js |
| revLit | 16801 | 1 | — | 0230-area.js |
| revTo3d | 16802 | 25 | — | 0230-area.js |
| revHint | 16829 | 13 | — | 0230-area.js |
| revReady | 16844 | 7 | — | 0230-area.js |
| buildShapes | 16855 | 27 | — | 0230-area.js |
| buildShapes2d | 16882 | 1 | — | 0230-area.js |
| drawShape2d | 16885 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 16897 | 23 | — | 0230-area.js |
| areaG | 16920 | 1 | — | 0230-area.js |
| areaTyped | 16924 | 1 | — | 0230-area.js |
| areaPairChanged | 16925 | 69 | — | 0230-area.js |
| areaEdgeMoved | 16997 | 16 | — | 0230-area.js |
| findCrossings | 17017 | 44 | — | 0230-area.js |
| crossingsOver | 17064 | 12 | — | 0230-area.js |
| niceNumber | 17078 | 14 | — | 0230-area.js |
| short | 17092 | 1 | — | 0230-area.js |
| splitRoots | 17094 | 8 | — | 0230-area.js |
| computeArea | 17105 | 12 | — | 0230-area.js |
| areaNotDrawn | 17118 | 10 | — | 0230-area.js |
| areaKey | 17129 | 4 | — | 0230-area.js |
| showAreaMode | 17133 | 7 | — | 0230-area.js |
| setAreaMode | 17140 | 11 | — | 0230-area.js |
| revealArea | 17152 | 9 | — | 0230-area.js |
| computeAreaOnly | 17162 | 95 | — | 0230-area.js |
| seriesY | 17259 | 11 | — | 0230-area.js |
| drawArea | 17270 | 88 | — | 0230-area.js |
| fmtK | 17359 | 5 | — | 0230-area.js |
| revState | 17365 | 4 | — | 0230-area.js |
| revUndoable | 17369 | 12 | — | 0230-area.js |
| revRestore | 17381 | 7 | — | 0230-area.js |
| revOpen | 17389 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17408 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17409 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17411 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17416 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17428 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17431 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17444 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17459 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17508 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17515 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17522 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17533 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17556 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17577 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17591 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17601 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17605 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 17660 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 17662 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 17808 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 17835 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 17926 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 18072 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 18104 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 18117 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 18133 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 18134 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 18136 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 18148 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 18161 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 18168 | 4 | — | 0240-solids-of-revolution.js |
| radText | 18172 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18183 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18389 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18406 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18572 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18590 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18593 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18617 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18637 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18644 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 18669 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 18682 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 18748 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 18861 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 18896 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 18909 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 18939 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 18961 | 1 | — | 0260-volume.js |
| shapeTo3d | 18963 | 7 | — | 0260-volume.js |
| buildVolume3d | 18970 | 146 | — | 0260-volume.js |
| volumeAuto | 19118 | 10 | — | 0260-volume.js |
| volumeAndSurface | 19130 | 7 | — | 0260-volume.js |
| drawSphere | 19139 | 26 | — | 0260-volume.js |
| clearVolume | 19166 | 8 | — | 0260-volume.js |
| setVolumeShade | 19176 | 15 | — | 0260-volume.js |
| solidNow | 19199 | 7 | — | 0260-volume.js |
| showSolidValues | 19206 | 17 | — | 0260-volume.js |
| solidRefresh | 19224 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19229 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19236 | 30 | — | 0260-volume.js |
| volumeSetup | 19267 | 10 | — | 0260-volume.js |
| realRegion | 19287 | 10 | — | 0260-volume.js |
| findRealRegion | 19297 | 58 | — | 0260-volume.js |
| signChanges | 19356 | 9 | — | 0260-volume.js |
| polar | 19365 | 1 | — | 0260-volume.js |
| regionExpr | 19368 | 6 | — | 0260-volume.js |
| regionNumeric | 19376 | 10 | — | 0260-volume.js |
| regionDigits | 19387 | 1 | — | 0260-volume.js |
| regionExact | 19393 | 1 | — | 0260-volume.js |
| regionIntegral | 19396 | 8 | — | 0260-volume.js |
| aboutValue | 19405 | 1 | — | 0260-volume.js |
| computeVolume | 19408 | 32 | — | 0260-volume.js |
| encOffer | 19443 | 9 | — | 0260-volume.js |
| computeSurface | 19454 | 71 | — | 0260-volume.js |
| encD | 19548 | 1 | — | 0260-volume.js |
| encGrid | 19550 | 5 | — | 0260-volume.js |
| encParts | 19556 | 22 | — | 0260-volume.js |
| encEdge | 19580 | 14 | — | 0260-volume.js |
| nearSimples | 19595 | 12 | — | 0260-volume.js |
| nearSimple | 19607 | 1 | — | 0260-volume.js |
| shiftSq | 19609 | 1 | — | 0260-volume.js |
| encValues | 19611 | 1 | — | 0260-volume.js |
| encRound | 19613 | 39 | — | 0260-volume.js |
| encRect | 19654 | 33 | — | 0260-volume.js |
| encSum | 19689 | 28 | — | 0260-volume.js |
| encNumeric | 19719 | 6 | — | 0260-volume.js |
| encText | 19726 | 12 | — | 0260-volume.js |
| encExpr | 19740 | 13 | — | 0260-volume.js |
| encIntegral | 19755 | 20 | — | 0260-volume.js |
| encRegion | 19778 | 34 | — | 0260-volume.js |
| computeEnclosed | 19813 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 19903 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 19904 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 19917 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 19929 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 19950 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 19952 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 20052 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 20125 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 20142 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 20142 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 20144 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 20152 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 20167 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 20175 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20181 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20216 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20226 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20238 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20322 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20328 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20337 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20416 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20418 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20427 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20452 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20483 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20549 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20569 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20582 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20593 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20594 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20600 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20658 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 20659 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 20659 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 20660 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 20661 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 20662 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 20663 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 20700 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 20714 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 20715 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 20721 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 20745 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 20754 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 20789 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 20796 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 20799 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 20806 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 20824 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 20831 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 20859 | 6 | — | 0290-3d-plot-1.js |
| viridis | 20866 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 20871 | 1 | — | 0290-3d-plot-1.js |
| build3d | 20872 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 21062 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 21075 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 21125 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 21133 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 21149 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21183 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21201 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21202 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21209 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21215 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21227 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21232 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21247 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21266 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21287 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21337 | 10 | — | 0290-3d-plot-1.js |
| labText | 21348 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21351 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21352 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21363 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21378 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21383 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21402 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21417 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21446 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21448 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21450 | 1 | — | 0290-3d-plot-1.js |
| digits | 21452 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21462 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21466 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21473 | 29 | — | 0290-3d-plot-1.js |
| digText | 21503 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21512 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21514 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21516 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21520 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21532 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21612 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21621 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21637 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21644 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 21817 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 21844 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 21873 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 21894 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 21906 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 21919 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 21932 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 21990 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 21993 | 12 | — | 0290-3d-plot-1.js |
| specRims | 22022 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 22100 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 22131 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 22172 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22217 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22224 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22230 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22239 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22244 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22250 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22251 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22252 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22256 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22257 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22258 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22266 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22318 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22342 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22399 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22429 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22462 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22486 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22493 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22552 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22559 | 177 | — | 0300-3d-plot-2.js |
| matLook | 22770 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 22789 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 22832 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 22835 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 22836 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 22838 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 22842 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 22848 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 22963 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 23012 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 23032 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 23167 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23180 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23237 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23358 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23523 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23566 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 23767 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 23788 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 23790 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 23801 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 23820 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 23851 | 1 | — | 0310-3d-plot-3.js |
| pp | 23853 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 23856 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 23863 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 23873 | 5 | — | 0310-3d-plot-3.js |
| earClip | 23880 | 32 | — | 0310-3d-plot-3.js |
| revolve | 23918 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 23958 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 23966 | 5 | — | 0310-3d-plot-3.js |
| extrude | 23973 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 24003 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 24005 | 5 | — | 0310-3d-plot-3.js |
| headPts | 24012 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 24029 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 24043 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 24118 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24233 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24303 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24332 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24385 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24410 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24469 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24481 | 251 | — | 0310-3d-plot-3.js |
| modelData | 24733 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 24737 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25524 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25537 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25558 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25589 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 25809 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 25810 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 25812 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 25821 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 25822 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 25824 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 25827 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 25828 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 25834 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 25845 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 25846 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 25859 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 25892 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 25906 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 25926 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 25949 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 25973 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 25993 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 26010 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 26015 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 26021 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 26035 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 26036 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 26053 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 26079 | 11 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 26093 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 26117 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 26130 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 26157 | 533 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 26700 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 26706 | 1 | — | 0340-solid-from-a-profile.js |
| pfRises | 26710 | 1 | — | 0340-solid-from-a-profile.js |
| pfDec | 26711 | 1 | — | 0340-solid-from-a-profile.js |
| pfFrom | 26712 | 5 | — | 0340-solid-from-a-profile.js |
| pfPoints | 26718 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 26737 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 26795 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 26799 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 26805 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 26813 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 26826 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 27031 | 50 | sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 27088 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 27091 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 27094 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 27095 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 27096 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 27122 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 27129 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 27141 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 27150 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 27170 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27193 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27199 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27203 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27222 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27260 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27304 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27338 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27340 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27341 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27347 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27349 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27361 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27374 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27386 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27397 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27416 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27429 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27451 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27458 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27470 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27475 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27520 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27548 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27563 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27611 | 247 | — | 0370-volume-from-measured-values.js |
| showSphere | 27859 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 27884 | 14 | — | 0380-user-definitions.js |
| noteNames | 27899 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 27918 | 8 | — | 0380-user-definitions.js |
| noArgument | 27927 | 1 | — | 0380-user-definitions.js |
| savedForm | 27929 | 5 | — | 0380-user-definitions.js |
| defineAgain | 27934 | 30 | — | 0380-user-definitions.js |
| renameDef | 27968 | 9 | — | 0380-user-definitions.js |
| keepSaved | 27979 | 5 | — | 0380-user-definitions.js |
| defsNow | 28017 | 4 | — | 0380-user-definitions.js |
| definitionBack | 28023 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 28039 | 1 | — | 0380-user-definitions.js |
| openDefs | 28040 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 28195 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 28203 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 28222 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28250 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28260 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28261 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 28270 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 28281 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 28291 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 28335 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28356 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28368 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28381 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28394 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28395 | 28 | — | 0400-history-search-selection.js |
| selKey | 28428 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28429 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28453 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28478 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28486 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28515 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 28523 | 12 | — | 0400-history-search-selection.js |
| selMore | 28535 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 28608 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28613 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 28625 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 28626 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 28642 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 28651 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 28681 | 12 | — | 0410-memory-keys.js |
| memDecimal | 28695 | 7 | — | 0410-memory-keys.js |
| showMemory | 28702 | 10 | — | 0410-memory-keys.js |
| memOp | 28718 | 18 | memory | 0410-memory-keys.js |
| unitNow | 28737 | 1 | — | 0410-memory-keys.js |
| memRecall | 28746 | 3 | — | 0410-memory-keys.js |
| memAdd | 28751 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_231 | 28821 | 14 | — | 0420-what-is-new.js |
| NEWS_23 | 28835 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 28852 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 28857 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 28874 | 9 | — | 0420-what-is-new.js |
| newsOlder | 28884 | 5 | — | 0420-what-is-new.js |
| CARDS | 28891 | 7 | — | 0420-what-is-new.js |
| tryTextbook | 28899 | 5 | — | 0420-what-is-new.js |
| closeNews | 28906 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 28907 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 28951 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 28974 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 28975 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 28978 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 28989 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 28991 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 29020 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 29030 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 29035 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 29044 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 29094 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 29096 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 29112 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 29122 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 29132 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 29140 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 29142 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 29163 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 29185 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 29203 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 29212 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 29229 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 29232 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 29238 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 29247 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 29257 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 29268 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29293 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29297 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29304 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29325 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29326 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29340 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29346 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29352 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29367 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29471 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29478 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 29506 | 4 | — | 0440-everyday-calculations.js |
| readBox | 29512 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 29521 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 29528 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 29535 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 29537 | 1 | — | 0440-everyday-calculations.js |
| decOf | 29543 | 3 | — | 0440-everyday-calculations.js |
| decShown | 29548 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 29553 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 29554 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 29555 | 7 | — | 0440-everyday-calculations.js |
| numBox | 29564 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 29569 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 29580 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 29587 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 29611 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 29614 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 29631 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 29662 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 29669 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 29672 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 29675 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 29679 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 29690 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 29709 | 220 | — | 0440-everyday-calculations.js |
| showTable | 29931 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 29948 | 1 | — | 0440-everyday-calculations.js |
| csvText | 29950 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 29958 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 29962 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 29969 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 29978 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 29985 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 29992 | 14 | — | 0440-everyday-calculations.js |
| ROUNDING | 30015 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 30016 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 30020 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 30032 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 30046 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 30108 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 30141 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 30228 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 30241 | 32 | — | 0440-everyday-calculations.js |
| fxOf | 30278 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 30280 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30282 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30285 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30292 | 1 | — | 0440-everyday-calculations.js |
| grown | 30295 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30297 | 76 | — | 0440-everyday-calculations.js |
| yearLabel | 30376 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30378 | 33 | — | 0440-everyday-calculations.js |
| investLine | 30417 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 30424 | 1 | — | 0445-everyday-calculations-2.js |
| money | 30426 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 30427 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 30429 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 30429 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 30431 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 30433 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 30436 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 30440 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 30440 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 30442 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 30443 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 30444 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 30446 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 30448 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 30461 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 30465 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 30466 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 30470 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 30529 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 30539 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 30549 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 30647 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 30721 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 30770 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 30847 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 30891 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 30901 | 56 | — | 0445-everyday-calculations-2.js |
| eraOf | 30961 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 30968 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 30970 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 30990 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 30991 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 30992 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 30994 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 30997 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 30998 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 31044 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 31059 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 31063 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 31069 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 31075 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 31122 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 31138 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 31140 | 5 | — | 0460-statistics-1.js |
| statNum | 31146 | 12 | — | 0460-statistics-1.js |
| statNumAll | 31161 | 5 | — | 0460-statistics-1.js |
| statVal | 31170 | 4 | — | 0460-statistics-1.js |
| statPlain | 31182 | 3 | — | 0460-statistics-1.js |
| statTextTo | 31193 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 31205 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 31217 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 31230 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 31237 | 4 | — | 0460-statistics-1.js |
| statMedian | 31247 | 1 | — | 0460-statistics-1.js |
| statSum | 31251 | 5 | — | 0460-statistics-1.js |
| statOne | 31257 | 17 | — | 0460-statistics-1.js |
| allSame | 31277 | 1 | — | 0460-statistics-1.js |
| statLine | 31280 | 17 | — | 0460-statistics-1.js |
| statR2 | 31299 | 10 | — | 0460-statistics-1.js |
| statModels | 31310 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 31427 | 5 | — | 0460-statistics-1.js |
| noteAmount | 31441 | 1 | — | 0460-statistics-1.js |
| notePut | 31442 | 1 | — | 0460-statistics-1.js |
| noteSum | 31443 | 1 | — | 0460-statistics-1.js |
| noteExpand | 31444 | 21 | — | 0460-statistics-1.js |
| slipKey | 31493 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 31495 | 155 | — | 0460-statistics-1.js |
| importDecode | 31665 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 31683 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 31704 | 7 | — | 0460-statistics-1.js |
| importParse | 31712 | 33 | — | 0460-statistics-1.js |
| importFailText | 31745 | 11 | — | 0460-statistics-1.js |
| messageSheet | 31758 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 31773 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 31849 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 31873 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 31879 | 2 | — | 0460-statistics-1.js |
| noteWord | 31883 | 1 | — | 0460-statistics-1.js |
| noteUses | 31885 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 31899 | 684 | statImport | 0460-statistics-1.js |
| statLgamma | 32588 | 9 | — | 0470-statistics-2.js |
| DISTS | 32598 | 7 | — | 0470-statistics-2.js |
| distCheck | 32607 | 7 | — | 0470-statistics-2.js |
| distPdf | 32615 | 14 | — | 0470-statistics-2.js |
| distMoments | 32650 | 7 | — | 0470-statistics-2.js |
| distRange | 32657 | 8 | — | 0470-statistics-2.js |
| distExpr | 32671 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 32688 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 32731 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 32759 | 15 | — | 0470-statistics-2.js |
| niceTicks | 32775 | 8 | — | 0470-statistics-2.js |
| tickNum | 32783 | 1 | — | 0470-statistics-2.js |
| binStep | 32787 | 10 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 32798 | 1 | — | 0470-statistics-2.js |
| fitLocked | 32800 | 1 | — | 0470-statistics-2.js |
| statsNow | 32806 | 1 | — | 0470-statistics-2.js |
| statsWith | 32813 | 7 | — | 0470-statistics-2.js |
| statOneDec | 32825 | 20 | — | 0470-statistics-2.js |
| statSqrt | 32848 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 32862 | 747 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 33613 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 33619 | 5 | — | 0470-statistics-2.js |
| unitKind | 33637 | 1 | — | 0470-statistics-2.js |
| convUnits | 33640 | 1 | — | 0470-statistics-2.js |
| unitShort | 33642 | 1 | — | 0470-statistics-2.js |
| unitName | 33644 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 33646 | 1 | — | 0470-statistics-2.js |
| unitKindName | 33647 | 1 | — | 0470-statistics-2.js |
| unitGroup | 33649 | 1 | — | 0470-statistics-2.js |
| unitBeside | 33651 | 4 | — | 0470-statistics-2.js |
| plainText | 33661 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 33663 | 6 | — | 0470-statistics-2.js |
| currencySign | 33670 | 6 | — | 0470-statistics-2.js |
| unitFlag | 33677 | 1 | — | 0470-statistics-2.js |
| usualUnits | 33679 | 2 | — | 0470-statistics-2.js |
| lastUnits | 33682 | 1 | — | 0470-statistics-2.js |
| unitParts | 33684 | 13 | — | 0470-statistics-2.js |
| unitWords | 33698 | 1 | — | 0470-statistics-2.js |
| unitFind | 33700 | 21 | — | 0470-statistics-2.js |
| pickUnit | 33722 | 33 | — | 0470-statistics-2.js |
| openConverter | 33757 | 5 | — | 0470-statistics-2.js |
| convertPane | 33769 | 6 | — | 0470-statistics-2.js |
| buildConverter | 33776 | 255 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 34237 | 1 | — | 0480-tools-1.js |
| toolMatches | 34238 | 6 | — | 0480-tools-1.js |
| toolTexts | 34249 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 34262 | 1 | — | 0480-tools-1.js |
| loadIT0 | 34271 | 4 | — | 0480-tools-1.js |
| toolMoment | 34280 | 1 | — | 0480-tools-1.js |
| toolCopy | 34281 | 1 | — | 0480-tools-1.js |
| toolKeep | 34282 | 1 | — | 0480-tools-1.js |
| toolMemo | 34284 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 34285 | 1 | — | 0480-tools-1.js |
| itApi | 34286 | 8 | — | 0480-tools-1.js |
| loadCAD | 34295 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 34301 | 4 | — | 0480-tools-1.js |
| cadApi | 34305 | 12 | — | 0480-tools-1.js |
| openCAD | 34317 | 4 | — | 0480-tools-1.js |
| pickCad | 34323 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 34348 | 8 | — | 0480-tools-1.js |
| cadArrived | 34356 | 26 | — | 0480-tools-1.js |
| loadAR | 34383 | 1 | — | 0480-tools-1.js |
| loadAR0 | 34386 | 4 | — | 0480-tools-1.js |
| arApi | 34392 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 34399 | 3 | — | 0480-tools-1.js |
| loadTech | 34405 | 4 | — | 0480-tools-1.js |
| jsonOf | 34409 | 1 | — | 0480-tools-1.js |
| techApi | 34410 | 23 | — | 0480-tools-1.js |
| openTech | 34433 | 3 | — | 0480-tools-1.js |
| openToolLine | 34437 | 1 | — | 0480-tools-1.js |
| itKindOf | 34442 | 17 | — | 0480-tools-1.js |
| itWork | 34459 | 4 | — | 0480-tools-1.js |
| itPreview | 34464 | 8 | — | 0480-tools-1.js |
| itCommit | 34473 | 13 | — | 0480-tools-1.js |
| updateItBand | 34489 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 34505 | 3 | — | 0480-tools-1.js |
| useTool | 34508 | 11 | — | 0480-tools-1.js |
| toolRow | 34519 | 5 | — | 0480-tools-1.js |
| openTools | 34524 | 57 | — | 0480-tools-1.js |
| PH_CATS | 34590 | 2 | — | 0480-tools-1.js |
| PV | 34593 | 23 | — | 0480-tools-1.js |
| PHYS | 34618 | 146 | — | 0480-tools-1.js |
| sigDigits | 34765 | 8 | — | 0480-tools-1.js |
| sigRound | 34777 | 17 | — | 0480-tools-1.js |
| unitShow | 34795 | 1 | — | 0480-tools-1.js |
| supNum | 34796 | 1 | — | 0480-tools-1.js |
| unitDim | 34799 | 8 | — | 0480-tools-1.js |
| closedExpr | 34810 | 1 | — | 0480-tools-1.js |
| physValue | 34811 | 16 | — | 0480-tools-1.js |
| physParse | 34828 | 6 | — | 0480-tools-1.js |
| physAsk | 34847 | 1 | — | 0480-tools-1.js |
| physGate | 34849 | 21 | — | 0480-tools-1.js |
| physSolve | 34870 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 34922 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 35119 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 35120 | 1 | — | 0480-tools-1.js |
| prRng | 35123 | 5 | — | 0480-tools-1.js |
| prGcd | 35128 | 1 | — | 0480-tools-1.js |
| prQ | 35129 | 1 | — | 0480-tools-1.js |
| prQtext | 35130 | 1 | — | 0480-tools-1.js |
| prPoly | 35133 | 9 | — | 0480-tools-1.js |
| prMake | 35143 | 75 | — | 0480-tools-1.js |
| prSteps | 35219 | 1 | — | 0480-tools-1.js |
| prAsk | 35220 | 6 | — | 0480-tools-1.js |
| prAnswer | 35227 | 8 | — | 0480-tools-1.js |
| prParts | 35236 | 7 | — | 0480-tools-1.js |
| prJudge | 35244 | 23 | — | 0480-tools-1.js |
| prHint | 35268 | 11 | — | 0480-tools-1.js |
| prRedo | 35279 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 35280 | 1 | — | 0480-tools-1.js |
| prRedoDel | 35281 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 35285 | 2 | — | 0480-tools-1.js |
| prIsIT | 35287 | 1 | — | 0480-tools-1.js |
| prSub | 35288 | 1 | — | 0480-tools-1.js |
| prGroup4 | 35289 | 1 | — | 0480-tools-1.js |
| prMakeIT | 35290 | 76 | — | 0480-tools-1.js |
| prAskIT | 35366 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 35392 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 35404 | 18 | — | 0480-tools-1.js |
| prHintIT | 35423 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 35451 | 32 | — | 0480-tools-1.js |
| itGoName | 35599 | 6 | — | 0490-tools-2.js |
| itGo | 35605 | 4 | — | 0490-tools-2.js |
| itIndexInto | 35610 | 23 | — | 0490-tools-2.js |
| openITIndex | 35633 | 12 | — | 0490-tools-2.js |
| prPrintPage | 35647 | 13 | — | 0490-tools-2.js |
| prPrint | 35660 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 35670 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 35780 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 35864 | 1 | — | 0490-tools-2.js |
| cardOf | 35873 | 1 | — | 0490-tools-2.js |
| levelName | 35874 | 1 | — | 0490-tools-2.js |
| openLearn | 35875 | 30 | — | 0490-tools-2.js |
| cardGraph | 35906 | 37 | — | 0490-tools-2.js |
| cardExample | 35947 | 18 | — | 0490-tools-2.js |
| cardSection | 35965 | 1 | — | 0490-tools-2.js |
| symLearned | 35982 | 1 | — | 0490-tools-2.js |
| symDictInto | 35983 | 25 | — | 0490-tools-2.js |
| symExample | 36012 | 7 | — | 0490-tools-2.js |
| symSlider | 36020 | 28 | — | 0490-tools-2.js |
| openSymCard | 36049 | 25 | — | 0490-tools-2.js |
| openSymPractice | 36076 | 33 | — | 0490-tools-2.js |
| openCard | 36110 | 34 | — | 0490-tools-2.js |
| autoArgs | 36145 | 1 | — | 0490-tools-2.js |
| openAutoCard | 36146 | 27 | — | 0490-tools-2.js |
| keyWhere | 36177 | 8 | — | 0490-tools-2.js |
| howShown | 36185 | 1 | — | 0490-tools-2.js |
| howGo | 36186 | 1 | — | 0490-tools-2.js |
| howRow | 36187 | 9 | — | 0490-tools-2.js |
| cardForLine | 36197 | 24 | — | 0490-tools-2.js |
| cardKeys | 36222 | 1 | — | 0490-tools-2.js |
| cardHow | 36227 | 7 | — | 0490-tools-2.js |
| lsE | 36235 | 1 | — | 0490-tools-2.js |
| lsS | 36236 | 1 | — | 0490-tools-2.js |
| ownText | 36238 | 1 | — | 0490-tools-2.js |
| lessonFill | 36249 | 10 | — | 0490-tools-2.js |
| prHow | 36261 | 1 | — | 0490-tools-2.js |
| unitSheet | 36264 | 10 | — | 0490-tools-2.js |
| newestLine | 36277 | 1 | — | 0490-tools-2.js |
| openToolId | 36278 | 1 | — | 0490-tools-2.js |
| open3dTry | 36279 | 7 | — | 0490-tools-2.js |
| needLine | 36286 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 36287 | 36 | — | 0490-tools-2.js |
| openAppCard | 36323 | 9 | — | 0490-tools-2.js |
| ownFormulas | 36342 | 4 | — | 0490-tools-2.js |
| openAreaTool | 36347 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 36355 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 36367 | 8 | — | 0500-lists.js |
| openLists | 36375 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 36399 | 2 | — | 0510-result-actions.js |
| copyActs | 36401 | 1 | — | 0510-result-actions.js |
| valueSheet | 36402 | 6 | — | 0510-result-actions.js |
| resultSheet | 36416 | 11 | — | 0510-result-actions.js |
| shownToEngine | 36429 | 7 | — | 0510-result-actions.js |
| keepResult | 36444 | 8 | — | 0510-result-actions.js |
| keepResultLine | 36454 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 36630 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 36838 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 36880 | 1 | — | 0520-settings.js |
| updateChips | 36881 | 12 | — | 0520-settings.js |
| fitBar | 36901 | 6 | — | 0520-settings.js |
| fitEntry | 36926 | 27 | — | 0520-settings.js |
| fieldInSight | 36955 | 6 | — | 0520-settings.js |
| setPrecisionNow | 36965 | 10 | — | 0520-settings.js |
| precisionOther | 36976 | 6 | — | 0520-settings.js |
| cycle | 36982 | 7 | — | 0520-settings.js |
| quickNow | 36993 | 1 | — | 0520-settings.js |
| quickSheet | 36994 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 37016 | 6 | — | 0520-settings.js |
| saveSettings | 37027 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 37045 | 5 | — | 0530-about.js |
| shareApp | 37051 | 6 | — | 0530-about.js |
| sendFeedback | 37059 | 9 | — | 0530-about.js |
| openAbout | 37068 | 51 | — | 0530-about.js |
| loadLicenses | 37120 | 10 | — | 0530-about.js |
| openLicenses | 37130 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 37159 | 1 | — | 0540-pro.js |
| proPrompt | 37165 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 37202 | 5 | — | 0540-pro.js |
| openTerms | 37210 | 1 | — | 0540-pro.js |
| cautionLine | 37216 | 4 | — | 0540-pro.js |
| joinSentences | 37221 | 4 | — | 0540-pro.js |
| PRO_FIXED | 37226 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 37238 | 1 | — | 0540-pro.js |
| PRO_LINE | 37240 | 24 | — | 0540-pro.js |
| PRO_INFO | 37265 | 32 | — | 0540-pro.js |
| proFeatures | 37301 | 7 | — | 0540-pro.js |
| proIco | 37331 | 6 | — | 0540-pro.js |
| freeFeatures | 37338 | 6 | — | 0540-pro.js |
| openPro | 37344 | 7 | — | 0540-pro.js |
| proStrip | 37355 | 18 | — | 0540-pro.js |
| fillPro | 37373 | 78 | — | 0540-pro.js |
| buyPro | 37451 | 4 | — | 0540-pro.js |
| restorePro | 37455 | 5 | — | 0540-pro.js |
| proChanged | 37461 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 37477 | 30 | — | 0550-export.js |
| plainNumber | 37512 | 4 | — | 0550-export.js |
| clearHistImport | 37524 | 4 | histImport | 0550-export.js |
| importHistory | 37528 | 6 | histImport | 0550-export.js |
| csvContext | 37549 | 6 | — | 0550-export.js |
| readContext | 37555 | 13 | — | 0550-export.js |
| mapSnapshot | 37568 | 1 | — | 0550-export.js |
| fitFormOk | 37573 | 1 | — | 0550-export.js |
| histArith | 37574 | 1 | — | 0550-export.js |
| histValueOk | 37575 | 1 | — | 0550-export.js |
| saysExact | 37578 | 1 | — | 0550-export.js |
| keptValueOk | 37579 | 1 | — | 0550-export.js |
| histDec | 37587 | 1 | — | 0550-export.js |
| histKindCell | 37595 | 1 | — | 0550-export.js |
| histValueCell | 37603 | 1 | — | 0550-export.js |
| histSolFits | 37606 | 9 | — | 0550-export.js |
| histValueFits | 37618 | 21 | — | 0550-export.js |
| histToolFromFile | 37643 | 15 | — | 0550-export.js |
| exprForm | 37662 | 1 | — | 0550-export.js |
| histKeyExpr | 37663 | 1 | — | 0550-export.js |
| histFromComma | 37665 | 7 | — | 0550-export.js |
| histFromFile | 37676 | 6 | — | 0550-export.js |
| histExprFromFile | 37685 | 4 | — | 0550-export.js |
| histMinute | 37691 | 1 | — | 0550-export.js |
| histFileSame | 37704 | 23 | — | 0550-export.js |
| histAnswerKey | 37730 | 6 | — | 0550-export.js |
| histSameLine | 37739 | 2 | — | 0550-export.js |
| renumberRead | 37745 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 37760 | 6 | — | 0550-export.js |
| parseHistoryFile | 37767 | 94 | — | 0550-export.js |
| histCsvKey | 37886 | 1 | — | 0550-export.js |
| readHistoryFile | 37895 | 85 | histPinned | 0550-export.js |
| historyFileText | 37984 | 1 | — | 0550-export.js |
| exportHistory | 37987 | 18 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 38011 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 38016 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 38024 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 38034 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 38040 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 38049 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 38067 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 38097 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 38120 | 7 | — | 0560-quick-ways-into-the.js |
| saveText | 38132 | 11 | savingWhat | 0560-quick-ways-into-the.js |
| fileSaved | 38143 | 15 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 38181 | 7 | — | 0570-back-pause.js |
| resetKeys | 38192 | 5 | — | 0570-back-pause.js |
| resetSheet | 38197 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 38222 | 12 | — | 0570-back-pause.js |
| undoReady | 38236 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 38240 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 38242 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 38245 | 7 | — | 0570-back-pause.js |
| resetAll | 38252 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 38282 | 5 | — | 0570-back-pause.js |
| putBackDefs | 38291 | 23 | — | 0570-back-pause.js |
| defsOf | 38314 | 1 | — | 0570-back-pause.js |
| namesGone | 38316 | 10 | — | 0570-back-pause.js |
| putBackLater | 38329 | 7 | — | 0570-back-pause.js |
| lostSheet | 38338 | 10 | — | 0570-back-pause.js |
| resetUndo | 38348 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 38409 | 7 | — | 0570-back-pause.js |
| backupPartOf | 38418 | 4 | — | 0570-back-pause.js |
| plainObj | 38422 | 1 | — | 0570-back-pause.js |
| keptInner | 38424 | 1 | — | 0570-back-pause.js |
| nameOk | 38426 | 1 | — | 0570-back-pause.js |
| textOk | 38427 | 1 | — | 0570-back-pause.js |
| defVarOk | 38428 | 1 | — | 0570-back-pause.js |
| defFuncOk | 38429 | 1 | — | 0570-back-pause.js |
| symIdsOk | 38432 | 2 | — | 0570-back-pause.js |
| backupValue | 38435 | 57 | — | 0570-back-pause.js |
| backupCheck | 38495 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 38544 | 4 | — | 0570-back-pause.js |
| utf8Size | 38569 | 10 | — | 0570-back-pause.js |
| megabytes | 38579 | 1 | — | 0570-back-pause.js |
| groupedInt | 38580 | 1 | — | 0570-back-pause.js |
| backupOver | 38582 | 35 | — | 0570-back-pause.js |
| backupData | 38618 | 24 | — | 0570-back-pause.js |
| backupExport | 38642 | 31 | — | 0570-back-pause.js |
| backupSaved | 38674 | 12 | — | 0570-back-pause.js |
| backupImportPick | 38688 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 38706 | 13 | — | 0570-back-pause.js |
| backupArrived | 38720 | 7 | — | 0570-back-pause.js |
| backupSheet | 38728 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 38758 | 1 | — | 0570-back-pause.js |
| defineEach | 38760 | 13 | — | 0570-back-pause.js |
| backupApply | 38773 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 38824 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 38825 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 38858 | 3 | — | 0580-boot.js |
| activeSkin | 38861 | 1 | — | 0580-boot.js |
| skinFace | 38863 | 6 | — | 0580-boot.js |
| openSettingAt | 38870 | 8 | — | 0580-boot.js |
| openThemes | 38879 | 5 | — | 0580-boot.js |
| closeSkinTip | 38889 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 38890 | 21 | skinTip | 0580-boot.js |
| tellBars | 38914 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 38924 | 7 | — | 0580-boot.js |
| addKeyHint | 38932 | 4 | — | 0580-boot.js |
| syncKeyHints | 38936 | 6 | — | 0580-boot.js |
| fitKeyHints | 38944 | 13 | — | 0580-boot.js |
| applyTheme | 38958 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 38989 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 39014 | 19 | — | 0580-boot.js |
| chooseLanguage | 39036 | 5 | — | 0580-boot.js |
| langAutoLabel | 39042 | 5 | — | 0580-boot.js |
| langAutoNote | 39047 | 1 | — | 0580-boot.js |
| setLanguage | 39048 | 25 | — | 0580-boot.js |
| boot | 39097 | 29 | — | 0580-boot.js |
| startupMark | 39131 | 8 | — | 0580-boot.js |
| startEngine | 39139 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
