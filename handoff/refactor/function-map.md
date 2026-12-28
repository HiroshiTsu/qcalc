# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 39,606、ページの関数の一番上の関数 1,815、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 24971 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 33152 | 750 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 32170 | 685 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 26391 | 534 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5908 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 34075 | 258 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| modelOverlay | 24715 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 27846 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 29973 | 220 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 15041 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 36944 | 208 | settings | 0520-settings.js |
| curveSolidShape | 18423 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 27061 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23800 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9895 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 21106 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 35226 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22793 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21878 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18646 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 12419 | 161 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| liquidMesh | 23592 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 31763 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 28275 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 19210 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 34921 | 146 | tools | 0480-tools-1.js |
| revShells | 17902 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 18166 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5204 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15745 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12589 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1933 | 7 | 10 | addToolLine, commitWork, keepResultLine, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2928 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| histNo | 1754 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11637 | 40 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1940 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2433 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 28456 | 5 | 3 | autoUpdateRates, openRates, tryEngine |
| olderLeft | 9003 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2895 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 28569 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 32042 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1937 | 61 | 2 | keepLine, releaseKept |
| histSel | 1914 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1942 | 8 | 2 | liveCell, liveCellOff |
| page | 2224 | 8 | 2 | setPage, settingsChanged |
| sugData | 13781 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1916 | 5 | 2 | memAdd, memOp |
| backupTip | 39144 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1914 | 4 | 2 | closeNews, showNews |
| fromBand | 1943 | 4 | 2 | hideFromBand, showFromBand |
| committing | 5830 | 4 | 2 | commit, commitWork |
| stopping | 5830 | 4 | 2 | commit, commitWork |
| ansLater | 582 | 3 | 2 | ansAgain, ansBack |
| skinTip | 39209 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 352 | 2 | 2 | hideToast, toast |
| histQuery | 1914 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1942 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 2013 | 2 | 2 | autoFold, foldKeys |
| refitT | 903 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 989 | 1 | 2 | openSettings, saveSettings |
| livePending | 1941 | 1 | 2 | exprChanged, showPreview |
| previewAgain | 3711 | 1 | 2 | runPreview, stopPreview |
| commitWaiting | 5830 | 1 | 2 | commitWork, tryEngine |
| nextOpts | 13102 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13781 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 37838 | 1 | 2 | clearHistImport, importHistory |
| savingWhat | 38452 | 1 | 2 | fileSaved, saveText |
| S | 952 | 81 | 1 | openSettings |
| NF | 1021 | 46 | 1 | applyNumFmt |
| commaMode | 1021 | 30 | 1 | applyNumFmt |
| engineReady | 3711 | 13 | 1 | tryEngine |
| ansNos | 1772 | 10 | 1 | setAnsNos |
| PRO | 1312 | 6 | 1 | proChanged |
| dualKeys | 2433 | 6 | 1 | applyDualKeys |
| keysFolded | 2477 | 6 | 1 | foldKeys |
| rpnKeys | 2388 | 5 | 1 | buildKeypad |
| histTouching | 1956 | 4 | 1 | histTouchEnd |
| digitsSeen | 29389 | 4 | 1 | digitsMark |
| histReveal | 1946 | 3 | 1 | revealHistLine |
| pinch | 2073 | 3 | 1 | bindPinch |
| engineName | 37350 | 3 | 1 | tryEngine |
| ansFromPage | 592 | 2 | 1 | setAnsFromPage |
| liveRes | 1941 | 2 | 1 | showPreview |
| progEl | 2605 | 2 | 1 | progBand |
| rpnEl | 2805 | 2 | 1 | rpnPaint |
| previewTimer | 3711 | 2 | 1 | exprChanged |
| busyTimer | 5830 | 2 | 1 | commitWork |
| flashTimer | 6201 | 2 | 1 | flashRecorded |
| iRad | 16156 | 2 | 1 | computeCurveSolid |

## 部分ごとの関数


### helpers

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| tr | 341 | 1 | — | 0020-helpers.js |
| trf | 345 | 1 | — | 0020-helpers.js |
| vibrate | 350 | 1 | — | 0020-helpers.js |
| toast | 355 | 10 | toastTimer | 0020-helpers.js |
| heldNote | 384 | 5 | heldTimer | 0020-helpers.js |
| hideToast | 389 | 7 | toastTimer | 0020-helpers.js |
| copyText | 398 | 4 | — | 0020-helpers.js |
| openUrl | 402 | 4 | — | 0020-helpers.js |
| manualLang | 416 | 1 | — | 0020-helpers.js |
| manualUrl | 417 | 1 | — | 0020-helpers.js |
| manualPdf | 418 | 1 | — | 0020-helpers.js |
| loadManual | 419 | 11 | — | 0020-helpers.js |
| openManualWeb | 431 | 4 | — | 0020-helpers.js |
| openManual | 436 | 13 | — | 0020-helpers.js |
| toolNorm | 451 | 1 | — | 0020-helpers.js |
| renderManual | 452 | 35 | — | 0020-helpers.js |
| manualGo | 487 | 6 | — | 0020-helpers.js |

### bridge

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| pass | 545 | 1 | — | 0030-bridge.js |
| setAnsFromPage | 598 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 881 | 1 | — | 0040-settings.js |
| clampText | 882 | 1 | — | 0040-settings.js |
| textFactor | 883 | 1 | — | 0040-settings.js |
| textScale | 884 | 1 | — | 0040-settings.js |
| histScale | 885 | 1 | — | 0040-settings.js |
| wrapMode | 893 | 1 | — | 0040-settings.js |
| wrapChars | 894 | 1 | — | 0040-settings.js |
| applyWrap | 895 | 5 | — | 0040-settings.js |
| applyTextSize | 904 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 920 | 5 | refitT | 0040-settings.js |
| setTextFactor | 927 | 8 | — | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 1003 | 4 | — | 0050-number-format.js |
| localeFormat | 1010 | 11 | — | 0050-number-format.js |
| groupLike | 1028 | 14 | — | 0050-number-format.js |
| applyNumFmt | 1043 | 6 | NF, commaMode | 0050-number-format.js |
| mapSeps | 1085 | 14 | — | 0050-number-format.js |
| isDigit | 1099 | 1 | — | 0050-number-format.js |
| dotInComma | 1101 | 1 | — | 0050-number-format.js |
| ungroupDots | 1107 | 5 | — | 0050-number-format.js |
| unApart | 1115 | 1 | — | 0050-number-format.js |
| toInternal | 1116 | 12 | — | 0050-number-format.js |
| basedPoint | 1129 | 1 | — | 0050-number-format.js |
| toDisplay | 1134 | 1 | — | 0050-number-format.js |
| answerDisplay | 1136 | 1 | — | 0050-number-format.js |
| withSigns | 1137 | 7 | — | 0050-number-format.js |
| displayed | 1144 | 8 | — | 0050-number-format.js |
| mathSource | 1169 | 13 | — | 0050-number-format.js |
| commaMath | 1183 | 17 | — | 0050-number-format.js |
| decSign | 1201 | 1 | — | 0050-number-format.js |
| digitSpaces | 1213 | 27 | — | 0050-number-format.js |
| groupedRun | 1243 | 11 | — | 0050-number-format.js |
| barsProblem | 1257 | 5 | — | 0050-number-format.js |
| formatProblem | 1263 | 37 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1313 | 8 | — | 0060-pro.js |
| proOffered | 1321 | 1 | — | 0060-pro.js |
| hasPro | 1322 | 1 | — | 0060-pro.js |
| proGate | 1393 | 6 | — | 0060-pro.js |
| maxPrecision | 1399 | 1 | — | 0060-pro.js |
| try3dLeft | 1409 | 4 | — | 0060-pro.js |
| can3d | 1413 | 1 | — | 0060-pro.js |
| may3d | 1415 | 1 | — | 0060-pro.js |
| open3dOk | 1417 | 6 | — | 0060-pro.js |
| startTry3d | 1423 | 6 | — | 0060-pro.js |
| endTry3d | 1430 | 7 | — | 0060-pro.js |
| showTry3d | 1437 | 1 | — | 0060-pro.js |
| trycadLeft | 1442 | 1 | — | 0060-pro.js |
| trycadMark | 1446 | 1 | — | 0060-pro.js |
| trycadWasOn | 1447 | 1 | — | 0060-pro.js |
| cadOk | 1448 | 12 | — | 0060-pro.js |
| endTrycad | 1460 | 6 | — | 0060-pro.js |
| left3d | 1468 | 6 | — | 0060-pro.js |
| reviewApi | 1498 | 4 | — | 0060-pro.js |
| reviewRec | 1502 | 1 | — | 0060-pro.js |
| installTime | 1510 | 6 | — | 0060-pro.js |
| reviewWhy | 1517 | 22 | — | 0060-pro.js |
| reviewMoment | 1540 | 6 | — | 0060-pro.js |
| askReview | 1546 | 6 | — | 0060-pro.js |
| reviewNote | 1552 | 1 | — | 0060-pro.js |
| noteUse | 1558 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1563 | 9 | — | 0060-pro.js |
| reviewDone | 1573 | 7 | — | 0060-pro.js |
| decimalsOnly | 1587 | 1 | — | 0060-pro.js |
| withFraction | 1589 | 1 | — | 0060-pro.js |
| optsFor | 1590 | 4 | — | 0060-pro.js |
| addNotes | 1597 | 4 | — | 0060-pro.js |
| exactBeside | 1604 | 4 | — | 0060-pro.js |
| plainerForms | 1608 | 19 | — | 0060-pro.js |
| engineOpts | 1627 | 7 | — | 0060-pro.js |
| timeLimit | 1659 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1677 | 14 | — | 0070-history.js |
| histLineCheck | 1719 | 16 | — | 0070-history.js |
| validAnsNo | 1735 | 1 | — | 0070-history.js |
| histNoOf | 1753 | 1 | — | 0070-history.js |
| numberLines | 1756 | 6 | histNo | 0070-history.js |
| ansSkip | 1771 | 1 | — | 0070-history.js |
| setAnsNos | 1780 | 4 | ansNos | 0070-history.js |
| ansOf | 1786 | 13 | — | 0070-history.js |
| ansFollowHistory | 1801 | 9 | — | 0070-history.js |
| ansOfNow | 1811 | 7 | — | 0070-history.js |
| keepAsAns | 1820 | 15 | — | 0070-history.js |
| ansAgain | 1835 | 22 | ansLater | 0070-history.js |
| ansNowIndex | 1858 | 6 | — | 0070-history.js |
| ansNowAt | 1865 | 6 | — | 0070-history.js |
| toAsk | 1886 | 1 | — | 0070-history.js |
| askUses | 1887 | 16 | — | 0070-history.js |
| saveHistoryNow | 1904 | 1 | — | 0070-history.js |
| trimHistory | 1907 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1967 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1973 | 1 | — | 0080-elements-1.js |
| histUser | 1974 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1975 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 2001 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 2016 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 2027 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 2049 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 2055 | 5 | — | 0080-elements-1.js |
| pinchBusy | 2074 | 1 | — | 0080-elements-1.js |
| pinchApply | 2077 | 9 | — | 0080-elements-1.js |
| freezeLong | 2090 | 9 | — | 0080-elements-1.js |
| thawLong | 2099 | 1 | — | 0080-elements-1.js |
| bindPinch | 2100 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 2210 | 1 | — | 0080-elements-1.js |
| makeKey | 2249 | 46 | — | 0080-elements-1.js |
| bindPress | 2298 | 25 | — | 0080-elements-1.js |
| openVarPop | 2326 | 12 | — | 0080-elements-1.js |
| placeVarPop | 2338 | 6 | — | 0080-elements-1.js |
| closeVarPop | 2344 | 1 | — | 0080-elements-1.js |
| symPage | 2348 | 23 | — | 0080-elements-1.js |
| symFields | 2372 | 12 | — | 0080-elements-1.js |
| buildKeypad | 2389 | 39 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2435 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2458 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2459 | 12 | — | 0080-elements-1.js |
| foldKeys | 2478 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2494 | 35 | — | 0080-elements-1.js |
| setPage | 2529 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2542 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2555 | 9 | — | 0080-elements-1.js |
| progOn | 2575 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2576 | 4 | — | 0080-elements-1.js |
| progType | 2581 | 7 | — | 0080-elements-1.js |
| progInt | 2589 | 5 | — | 0080-elements-1.js |
| progParts | 2594 | 11 | — | 0080-elements-1.js |
| progBand | 2606 | 10 | progEl | 0080-elements-1.js |
| progSave | 2616 | 1 | — | 0080-elements-1.js |
| rpnClean | 2632 | 10 | — | 0080-elements-1.js |
| rpnItem | 2643 | 8 | — | 0080-elements-1.js |
| rpnLine | 2652 | 1 | — | 0080-elements-1.js |
| rpnFill | 2654 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2661 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2668 | 1 | — | 0080-elements-1.js |
| rpnSave | 2670 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2671 | 1 | — | 0080-elements-1.js |
| rpnKey | 2675 | 7 | — | 0080-elements-1.js |
| rpnArg | 2685 | 14 | — | 0080-elements-1.js |
| rpnWork | 2702 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2712 | 1 | — | 0080-elements-1.js |
| rpnTake | 2713 | 16 | — | 0080-elements-1.js |
| rpnOp | 2729 | 25 | — | 0080-elements-1.js |
| rpnEnter | 2754 | 11 | — | 0080-elements-1.js |
| rpnSwap | 2765 | 11 | — | 0080-elements-1.js |
| rpnDrop | 2776 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2782 | 7 | — | 0080-elements-1.js |
| rpnShown | 2793 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2806 | 29 | rpnEl | 0080-elements-1.js |
| fitRpn | 2835 | 1 | — | 0080-elements-1.js |
| openProgKeys | 2838 | 6 | — | 0080-elements-1.js |
| progRefresh | 2845 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2850 | 37 | — | 0080-elements-1.js |
| offerUndo | 2896 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2901 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2919 | 6 | — | 0080-elements-1.js |
| nfOpts | 2929 | 1 | — | 0080-elements-1.js |
| tgt | 2933 | 1 | — | 0080-elements-1.js |
| boxed | 2933 | 1 | — | 0080-elements-1.js |
| targetChanged | 2936 | 1 | — | 0080-elements-1.js |
| boxSelected | 2938 | 1 | — | 0080-elements-1.js |
| stepOver | 2940 | 1 | — | 0080-elements-1.js |
| insert | 2941 | 34 | — | 0080-elements-1.js |
| naturalKey | 2980 | 17 | — | 0080-elements-1.js |
| naturalMove | 2999 | 11 | — | 0080-elements-1.js |
| mlOn | 3018 | 1 | — | 0080-elements-1.js |
| mlSetup | 3029 | 31 | — | 0080-elements-1.js |
| mlTakeFocus | 3060 | 1 | — | 0080-elements-1.js |
| mlDrawn | 3062 | 1 | — | 0080-elements-1.js |
| mlFromField | 3066 | 22 | — | 0080-elements-1.js |
| mlPlain | 3088 | 5 | — | 0080-elements-1.js |
| mlChanged | 3095 | 9 | — | 0080-elements-1.js |
| mlText | 3104 | 1 | — | 0080-elements-1.js |
| mlKeyboard | 3105 | 2 | — | 0080-elements-1.js |
| mlWords | 3108 | 5 | — | 0080-elements-1.js |
| mlInsert | 3114 | 14 | — | 0080-elements-1.js |
| mlAction | 3129 | 8 | — | 0080-elements-1.js |
| action | 3137 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 3227 | 13 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3346 | 14 | — | 0080-elements-1.js |
| autosize | 3360 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3382 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3389 | 15 | — | 0080-elements-1.js |
| revealX | 3404 | 15 | — | 0080-elements-1.js |
| fitKeyTabs | 3427 | 20 | — | 0085-key-tabs-fit.js |
| lowScreen | 3462 | 1 | — | 0085-key-tabs-fit.js |
| fitLowKeys | 3463 | 19 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3499 | 1 | — | 0086-key-modes.js |
| kmParen | 3501 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3507 | 5 | — | 0086-key-modes.js |
| kmBuild | 3512 | 12 | — | 0086-key-modes.js |
| firstModes | 3525 | 5 | — | 0086-key-modes.js |
| kmTitle | 3538 | 1 | — | 0086-key-modes.js |
| kmChoose | 3539 | 5 | — | 0086-key-modes.js |
| kmSet | 3544 | 4 | — | 0086-key-modes.js |
| kmSync | 3549 | 23 | — | 0086-key-modes.js |
| kmLeave | 3573 | 1 | — | 0086-key-modes.js |
| focusExpr | 3574 | 11 | — | 0090-elements-2.js |
| normalizeJa | 3588 | 10 | — | 0090-elements-2.js |
| normalizeExpr | 3608 | 9 | — | 0090-elements-2.js |
| givenExpr | 3624 | 52 | — | 0090-elements-2.js |
| stopped | 3677 | 1 | — | 0090-elements-2.js |
| partOnly | 3679 | 14 | — | 0090-elements-2.js |
| leftOver | 3694 | 4 | — | 0090-elements-2.js |
| normalizeField | 3701 | 7 | — | 0090-elements-2.js |
| draftNow | 3713 | 1 | — | 0090-elements-2.js |
| noteField | 3718 | 9 | — | 0090-elements-2.js |
| stepField | 3727 | 13 | — | 0090-elements-2.js |
| syncTyping | 3763 | 1 | — | 0090-elements-2.js |
| exprChanged | 3764 | 21 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3787 | 1 | — | 0090-elements-2.js |
| asRead | 3788 | 1 | — | 0090-elements-2.js |
| treeProblem | 3796 | 28 | — | 0090-elements-2.js |
| isOpen | 3825 | 1 | — | 0090-elements-2.js |
| updateMathView | 3829 | 32 | — | 0090-elements-2.js |
| sameAsNotation | 3862 | 9 | — | 0090-elements-2.js |
| mathMarks | 3874 | 9 | — | 0090-elements-2.js |
| naturalSource | 3889 | 8 | — | 0090-elements-2.js |
| revealAt | 3897 | 10 | — | 0090-elements-2.js |
| revealIn | 3908 | 5 | — | 0090-elements-2.js |
| inputNotes | 3959 | 72 | — | 0090-elements-2.js |
| withNotes | 4033 | 10 | — | 0090-elements-2.js |
| previewFor | 4045 | 24 | — | 0090-elements-2.js |
| previewAnswer | 4070 | 9 | — | 0090-elements-2.js |
| previewRefs | 4082 | 9 | — | 0090-elements-2.js |
| stopPreview | 4093 | 1 | previewAgain | 0090-elements-2.js |
| runPreview | 4094 | 32 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 4133 | 17 | — | 0090-elements-2.js |
| resultOf | 4152 | 1 | — | 0090-elements-2.js |
| shownText | 4153 | 6 | — | 0090-elements-2.js |
| displayResult | 4159 | 7 | — | 0090-elements-2.js |
| typedAgain | 4170 | 5 | — | 0090-elements-2.js |
| copyResultText | 4175 | 5 | — | 0090-elements-2.js |
| latexOf | 4183 | 31 | — | 0090-elements-2.js |
| unitsTeX | 4217 | 20 | — | 0090-elements-2.js |
| ungroupText | 4239 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 4245 | 4 | — | 0090-elements-2.js |
| resultText | 4249 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4260 | 40 | — | 0090-elements-2.js |
| supText | 4313 | 1 | — | 0090-elements-2.js |
| topApprox | 4315 | 13 | — | 0090-elements-2.js |
| answerWords | 4331 | 6 | — | 0090-elements-2.js |
| resultLines | 4338 | 7 | — | 0090-elements-2.js |
| hasUnits | 4346 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4354 | 7 | — | 0090-elements-2.js |
| numberNodes | 4364 | 41 | — | 0090-elements-2.js |
| plainInto | 4406 | 14 | — | 0090-elements-2.js |
| groupText | 4426 | 14 | — | 0090-elements-2.js |
| mathWords | 4444 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4508 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4539 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4576 | 7 | — | 0090-elements-2.js |
| showResult | 4583 | 20 | — | 0090-elements-2.js |
| showReply | 4603 | 1 | — | 0090-elements-2.js |
| fitLines | 4606 | 34 | — | 0090-elements-2.js |
| isMathWord | 4643 | 1 | — | 0090-elements-2.js |
| mathResult | 4646 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4861 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4862 | 6 | — | 0090-elements-2.js |
| argName | 4948 | 8 | — | 0090-elements-2.js |
| argNames | 4956 | 1 | — | 0090-elements-2.js |
| kindText | 4957 | 7 | — | 0090-elements-2.js |
| localMessage | 4966 | 16 | — | 0090-elements-2.js |
| sayable | 4990 | 1 | — | 0090-elements-2.js |
| POLE | 4991 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4992 | 1 | — | 0090-elements-2.js |
| typedCall | 4994 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4998 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 5009 | 1 | — | 0100-giac-1.js |
| casKind | 5013 | 4 | — | 0100-giac-1.js |
| lateReply | 5017 | 1 | — | 0100-giac-1.js |
| casUnsolved | 5019 | 10 | — | 0100-giac-1.js |
| typedDecimal | 5032 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 5033 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 5043 | 7 | — | 0100-giac-1.js |
| casHint | 5051 | 13 | — | 0100-giac-1.js |
| casLoad | 5067 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 5071 | 9 | — | 0100-giac-1.js |
| casFailText | 5082 | 1 | — | 0100-giac-1.js |
| casPlain | 5089 | 1 | — | 0100-giac-1.js |
| casShownPlain | 5090 | 1 | — | 0100-giac-1.js |
| casPlainReply | 5095 | 6 | — | 0100-giac-1.js |
| casChecks | 5104 | 1 | — | 0100-giac-1.js |
| casSame | 5105 | 1 | — | 0100-giac-1.js |
| casClose | 5105 | 1 | — | 0100-giac-1.js |
| casBoolNum | 5106 | 1 | — | 0100-giac-1.js |
| casCheck | 5106 | 1 | — | 0100-giac-1.js |
| casPoleFail | 5113 | 26 | — | 0100-giac-1.js |
| casSidesFail | 5143 | 21 | — | 0100-giac-1.js |
| casAngled | 5169 | 1 | — | 0100-giac-1.js |
| giacPairExact | 5175 | 16 | — | 0100-giac-1.js |
| casSigned | 5194 | 9 | — | 0100-giac-1.js |
| casTry | 5204 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5352 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5375 | 65 | — | 0100-giac-1.js |
| whyNone | 5441 | 6 | — | 0100-giac-1.js |
| topArgs | 5448 | 10 | — | 0100-giac-1.js |
| orderNote | 5460 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5463 | 1 | — | 0100-giac-1.js |
| engineForm | 5464 | 1 | — | 0100-giac-1.js |
| exactAgain | 5475 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5486 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5524 | 15 | — | 0100-giac-1.js |
| quantityName | 5539 | 1 | — | 0100-giac-1.js |
| dimText | 5541 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5553 | 4 | — | 0100-giac-1.js |
| unitsNamed | 5563 | 11 | — | 0100-giac-1.js |
| targetOf | 5575 | 19 | — | 0100-giac-1.js |
| dimSum | 5595 | 1 | — | 0100-giac-1.js |
| powersOf | 5596 | 1 | — | 0100-giac-1.js |
| sourceOf | 5598 | 17 | — | 0100-giac-1.js |
| KIND_NAME | 5617 | 1 | — | 0100-giac-1.js |
| oneOfKinds | 5618 | 1 | — | 0100-giac-1.js |
| otherKind | 5619 | 1 | — | 0100-giac-1.js |
| nearKind | 5622 | 2 | — | 0100-giac-1.js |
| showUnitLine | 5680 | 25 | — | 0100-giac-1.js |
| showPreview | 5713 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5725 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5726 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5727 | 39 | — | 0100-giac-1.js |
| inchHint | 5769 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5783 | 1 | — | 0100-giac-1.js |
| symbolNote | 5786 | 21 | — | 0100-giac-1.js |
| inNote | 5808 | 4 | — | 0100-giac-1.js |
| inchNote | 5812 | 10 | — | 0100-giac-1.js |
| cutMessage | 5823 | 6 | — | 0100-giac-1.js |
| STARTING | 5830 | 1 | — | 0100-giac-1.js |
| fieldEnd | 5845 | 1 | — | 0100-giac-1.js |
| fieldStep | 5846 | 1 | — | 0100-giac-1.js |
| later | 5847 | 1 | — | 0100-giac-1.js |
| waits | 5848 | 1 | — | 0100-giac-1.js |
| commit | 5869 | 17 | committing, stopping | 0100-giac-1.js |
| sayNote | 5888 | 5 | — | 0100-giac-1.js |
| unanswered | 5895 | 7 | — | 0100-giac-1.js |
| exactCame | 5905 | 3 | — | 0100-giac-1.js |
| commitWork | 5908 | 270 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 6193 | 1 | — | 0100-giac-1.js |
| keptStale | 6194 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 6198 | 1 | — | 0100-giac-1.js |
| flashRecorded | 6202 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 6213 | 11 | — | 0100-giac-1.js |
| keepLine | 6224 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 6265 | 20 | — | 0100-giac-1.js |
| releaseKept | 6287 | 31 | kept | 0100-giac-1.js |
| keptRoom | 6319 | 1 | — | 0100-giac-1.js |
| keptCut | 6326 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6377 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6402 | 15 | defCount | 0100-giac-1.js |
| saveArgs | 6435 | 16 | — | 0100-giac-1.js |
| definitionKept | 6453 | 23 | — | 0100-giac-1.js |
| definitionMade | 6476 | 11 | — | 0100-giac-1.js |
| setInput | 6487 | 12 | — | 0100-giac-1.js |
| hasAns | 6505 | 1 | — | 0110-giac-2.js |
| ansResolved | 6506 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6527 | 7 | — | 0110-giac-2.js |
| announce | 6559 | 7 | — | 0110-giac-2.js |
| formBoxes | 6592 | 1 | — | 0110-giac-2.js |
| cfRow | 6594 | 1 | — | 0110-giac-2.js |
| cfCol | 6595 | 1 | — | 0110-giac-2.js |
| cfOp | 6596 | 1 | — | 0110-giac-2.js |
| cfBig | 6597 | 1 | — | 0110-giac-2.js |
| cfT | 6598 | 1 | — | 0110-giac-2.js |
| cfLbl | 6599 | 1 | — | 0110-giac-2.js |
| textWidth | 6699 | 1 | — | 0110-giac-2.js |
| cfTeX | 6701 | 1 | — | 0110-giac-2.js |
| renderTeX | 6702 | 4 | — | 0110-giac-2.js |
| scanBox | 6710 | 11 | — | 0110-giac-2.js |
| boxText | 6722 | 5 | — | 0110-giac-2.js |
| asUnknown | 6730 | 5 | — | 0110-giac-2.js |
| formUnknown | 6738 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6740 | 9 | — | 0110-giac-2.js |
| formVar | 6750 | 5 | — | 0110-giac-2.js |
| formValue | 6755 | 10 | — | 0110-giac-2.js |
| eqNames | 6766 | 4 | — | 0110-giac-2.js |
| countEq | 6770 | 1 | — | 0110-giac-2.js |
| formProblems | 6772 | 36 | — | 0110-giac-2.js |
| formMissing | 6809 | 9 | — | 0110-giac-2.js |
| openForm | 6819 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6942 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 7004 | 24 | — | 0110-giac-2.js |
| matrixLayout | 7028 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 7078 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 7082 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 7117 | 7 | — | 0110-giac-2.js |
| showCellPos | 7124 | 5 | — | 0110-giac-2.js |
| matrixExpr | 7129 | 27 | — | 0110-giac-2.js |
| equationsLayout | 7158 | 10 | — | 0110-giac-2.js |
| saveEqCells | 7168 | 1 | — | 0110-giac-2.js |
| buildEquations | 7169 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 7203 | 2 | — | 0110-giac-2.js |
| removeEquation | 7205 | 10 | — | 0110-giac-2.js |
| eqVarNames | 7216 | 6 | — | 0110-giac-2.js |
| eqSide | 7223 | 5 | — | 0110-giac-2.js |
| solveExpr | 7228 | 13 | — | 0110-giac-2.js |
| matrixProblem | 7242 | 4 | — | 0110-giac-2.js |
| closeForm | 7246 | 11 | editTarget | 0110-giac-2.js |
| formNext | 7258 | 4 | — | 0110-giac-2.js |
| focusBox | 7265 | 8 | editTarget | 0110-giac-2.js |
| formMove | 7274 | 11 | — | 0110-giac-2.js |
| formEnter | 7288 | 17 | — | 0110-giac-2.js |
| formChanged | 7305 | 68 | — | 0110-giac-2.js |
| revealResult | 7377 | 14 | — | 0110-giac-2.js |
| formInsert | 7392 | 17 | — | 0110-giac-2.js |
| formCalculate | 7409 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7442 | 8 | — | 0110-giac-2.js |
| formRestore | 7450 | 8 | — | 0110-giac-2.js |
| formRemember | 7459 | 19 | — | 0110-giac-2.js |
| keepDraft | 7481 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7486 | 5 | — | 0110-giac-2.js |
| formStep | 7492 | 14 | — | 0110-giac-2.js |
| formClear | 7506 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7517 | 23 | — | 0110-giac-2.js |
| matrixCells | 7541 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7551 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7564 | 8 | — | 0110-giac-2.js |
| tableIn | 7581 | 18 | — | 0110-giac-2.js |
| splitRow | 7599 | 1 | — | 0110-giac-2.js |
| pasteValue | 7615 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7623 | 10 | — | 0110-giac-2.js |
| pastedValues | 7634 | 7 | — | 0110-giac-2.js |
| pastedCells | 7642 | 8 | — | 0110-giac-2.js |
| pasteText | 7652 | 6 | — | 0110-giac-2.js |
| clipApi | 7661 | 1 | — | 0110-giac-2.js |
| clipShow | 7664 | 4 | — | 0110-giac-2.js |
| clipLook | 7668 | 8 | — | 0110-giac-2.js |
| clipPaste | 7676 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7689 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7758 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7767 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7796 | 27 | — | 0110-giac-2.js |
| parseBlock | 7824 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7838 | 21 | — | 0110-giac-2.js |
| formPaste | 7859 | 28 | — | 0110-giac-2.js |
| splitTop | 7889 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7900 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7943 | 9 | — | 0110-giac-2.js |
| hasX | 7958 | 1 | — | 0110-giac-2.js |
| r6 | 7959 | 1 | — | 0110-giac-2.js |
| eqVars | 7960 | 4 | — | 0110-giac-2.js |
| formGraphable | 7964 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7984 | 12 | — | 0110-giac-2.js |
| around | 7996 | 1 | — | 0110-giac-2.js |
| pairText | 7998 | 1 | — | 0110-giac-2.js |
| formGraph | 7999 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 8083 | 11 | — | 0120-giac-3.js |
| plotSystem | 8095 | 15 | — | 0120-giac-3.js |
| matrixRows | 8121 | 15 | — | 0120-giac-3.js |
| graphRoute | 8136 | 39 | — | 0120-giac-3.js |
| graphOf | 8175 | 23 | — | 0120-giac-3.js |
| graphLabel | 8199 | 2 | — | 0120-giac-3.js |
| plottable | 8206 | 3 | — | 0120-giac-3.js |
| updateNextBox | 8215 | 1 | — | 0120-giac-3.js |
| beforeClose | 8217 | 4 | — | 0120-giac-3.js |
| selectBox | 8223 | 17 | — | 0120-giac-3.js |
| firstPart | 8242 | 1 | — | 0120-giac-3.js |
| referenceParts | 8256 | 1 | — | 0120-giac-3.js |
| referenceText | 8257 | 1 | — | 0120-giac-3.js |
| replaceRefs | 8258 | 1 | — | 0120-giac-3.js |
| lineRefs | 8260 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 8261 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 8288 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8310 | 1 | — | 0120-giac-3.js |
| asValue | 8313 | 1 | — | 0120-giac-3.js |
| refsPut | 8315 | 23 | — | 0120-giac-3.js |
| putAns | 8344 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8355 | 1 | — | 0120-giac-3.js |
| isOwnName | 8366 | 1 | — | 0120-giac-3.js |
| ansApart | 8367 | 1 | — | 0120-giac-3.js |
| ansFixed | 8368 | 12 | — | 0120-giac-3.js |
| ansNot | 8380 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8394 | 1 | — | 0120-giac-3.js |
| hasConstant | 8427 | 4 | — | 0120-giac-3.js |
| rowValue | 8432 | 9 | — | 0120-giac-3.js |
| wrapValue | 8446 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8449 | 7 | — | 0120-giac-3.js |
| roundHowText | 8457 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8463 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8469 | 1 | — | 0120-giac-3.js |
| sureZeros | 8474 | 6 | — | 0120-giac-3.js |
| endsOf | 8481 | 4 | — | 0120-giac-3.js |
| farFrom | 8486 | 8 | — | 0120-giac-3.js |
| halfUlp | 8495 | 1 | — | 0120-giac-3.js |
| keptValue | 8503 | 11 | — | 0120-giac-3.js |
| applyUnc | 8516 | 1 | — | 0120-giac-3.js |
| settlePM | 8521 | 1 | — | 0120-giac-3.js |
| settleUnc | 8526 | 24 | — | 0120-giac-3.js |
| pmRight | 8567 | 1 | — | 0120-giac-3.js |
| lossKind | 8568 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8583 | 1 | — | 0120-giac-3.js |
| lossFound | 8587 | 18 | — | 0120-giac-3.js |
| settleLoss | 8607 | 35 | — | 0120-giac-3.js |
| lossPreview | 8644 | 6 | — | 0120-giac-3.js |
| decParts | 8652 | 1 | — | 0120-giac-3.js |
| sigDigits | 8654 | 1 | — | 0120-giac-3.js |
| roundSig | 8656 | 1 | — | 0120-giac-3.js |
| decAgree | 8658 | 1 | — | 0120-giac-3.js |
| curPrecision | 8660 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8664 | 1 | — | 0120-giac-3.js |
| ansBack | 8680 | 10 | ansLater | 0120-giac-3.js |
| isSure | 8698 | 1 | — | 0120-giac-3.js |
| bigGet | 8704 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8707 | 1 | — | 0120-giac-3.js |
| bigTried | 8708 | 1 | — | 0120-giac-3.js |
| hpGet | 8709 | 1 | — | 0120-giac-3.js |
| selUnc | 8713 | 5 | — | 0120-giac-3.js |
| lineUsable | 8719 | 1 | — | 0120-giac-3.js |
| refApprox | 8721 | 7 | — | 0120-giac-3.js |
| refineRefs | 8732 | 36 | — | 0120-giac-3.js |
| askExact | 8778 | 8 | — | 0120-giac-3.js |
| askValue | 8786 | 14 | — | 0120-giac-3.js |
| sameAsShown | 8802 | 23 | — | 0120-giac-3.js |
| knowSure | 8827 | 26 | — | 0120-giac-3.js |
| sureRefs | 8854 | 6 | — | 0120-giac-3.js |
| lineAgain | 8865 | 1 | — | 0120-giac-3.js |
| ungrouped | 8866 | 1 | — | 0120-giac-3.js |
| bigExact | 8867 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8908 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8920 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8926 | 4 | — | 0120-giac-3.js |
| insertResult | 8931 | 37 | tapRef | 0120-giac-3.js |
| addTapMark | 8970 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8979 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8981 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8987 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8988 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8996 | 1 | — | 0120-giac-3.js |
| renderHistory | 9004 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 9043 | 6 | — | 0120-giac-3.js |
| drawOlder | 9049 | 17 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 9067 | 1 | — | 0120-giac-3.js |
| prettyExpr | 9071 | 12 | — | 0120-giac-3.js |
| historyItem | 9084 | 61 | — | 0120-giac-3.js |
| fitResultBox | 9147 | 21 | — | 0120-giac-3.js |
| fitMatrices | 9173 | 16 | — | 0120-giac-3.js |
| oneItems | 9196 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 9197 | 1 | — | 0120-giac-3.js |
| oneLineMay | 9198 | 11 | — | 0120-giac-3.js |
| oneLines | 9209 | 14 | — | 0120-giac-3.js |
| edgeFade | 9225 | 6 | — | 0120-giac-3.js |
| fadeSel | 9235 | 1 | — | 0120-giac-3.js |
| fadesIn | 9236 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 9249 | 9 | — | 0120-giac-3.js |
| bindLongPress | 9262 | 27 | — | 0120-giac-3.js |
| placeNumbers | 9293 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 9345 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9346 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9354 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9389 | 1 | — | 0120-giac-3.js |
| historyMenu | 9390 | 93 | — | 0120-giac-3.js |
| functionOfX | 9485 | 8 | — | 0120-giac-3.js |
| outerParens | 9494 | 5 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9509 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9568 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9578 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9590 | 15 | — | 0130-next-steps-and-details-1.js |
| runStep | 9605 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9610 | 12 | — | 0130-next-steps-and-details-1.js |
| formSays | 9623 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9625 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9638 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9641 | 14 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9662 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9668 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9669 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9676 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9706 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9707 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9711 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9729 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9847 | 41 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9895 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 10086 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 10148 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 10183 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 10204 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 11318 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11332 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11335 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11341 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11342 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11359 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11363 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11364 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11376 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11386 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11448 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11488 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11621 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11663 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11670 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11671 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11683 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11684 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11685 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11686 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11692 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11718 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11732 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11739 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11755 | 62 | — | 0150-a-line-of-the.js |
| liveCell | 11824 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11866 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11875 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11884 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11893 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11903 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11919 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11927 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11933 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11949 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11954 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11966 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11967 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11969 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11972 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11978 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11991 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11992 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11994 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 12001 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 12022 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 12033 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 12044 | 17 | — | 0150-a-line-of-the.js |
| ownAns | 12065 | 9 | — | 0150-a-line-of-the.js |
| heldFor | 12075 | 6 | — | 0150-a-line-of-the.js |
| memValue | 12085 | 6 | — | 0150-a-line-of-the.js |
| memPut | 12092 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 12100 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 12101 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 12150 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 12154 | 10 | — | 0150-a-line-of-the.js |
| recalcNamed | 12164 | 44 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 12213 | 14 | — | 0150-a-line-of-the.js |
| defAbove | 12231 | 1 | — | 0150-a-line-of-the.js |
| usedNames | 12232 | 1 | — | 0150-a-line-of-the.js |
| namesOf | 12233 | 1 | — | 0150-a-line-of-the.js |
| isFunction | 12234 | 1 | — | 0150-a-line-of-the.js |
| usedInDef | 12237 | 4 | — | 0150-a-line-of-the.js |
| namesAt | 12242 | 6 | — | 0150-a-line-of-the.js |
| namesPast | 12249 | 1 | — | 0150-a-line-of-the.js |
| giveLine | 12252 | 13 | — | 0150-a-line-of-the.js |
| giveNames | 12265 | 1 | — | 0150-a-line-of-the.js |
| namesBack | 12267 | 7 | — | 0150-a-line-of-the.js |
| editDependents | 12278 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 12286 | 25 | — | 0150-a-line-of-the.js |
| isAnsNow | 12314 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 12316 | 14 | — | 0150-a-line-of-the.js |
| redrawEntries | 12330 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 12346 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12380 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12394 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12401 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12402 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12414 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12419 | 161 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12581 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12591 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12609 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12618 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12639 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12645 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12666 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12672 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12682 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12697 | 25 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12730 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12735 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12774 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12804 | 4 | — | 0150-a-line-of-the.js |
| layers | 12808 | 17 | — | 0150-a-line-of-the.js |
| panel | 12827 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12872 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12947 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12978 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 12995 | 50 | — | 0150-a-line-of-the.js |
| openRates | 13046 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 13076 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 13103 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 13108 | 14 | — | 0160-examples.js |
| runStarter | 13122 | 6 | nextOpts | 0160-examples.js |
| inRadians | 13132 | 1 | — | 0160-examples.js |
| useExample | 13274 | 4 | — | 0160-examples.js |
| openExamples | 13278 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 13314 | 8 | — | 0170-catalogs.js |
| readCatalog | 13329 | 33 | — | 0170-catalogs.js |
| addPrefixed | 13395 | 8 | — | 0170-catalogs.js |
| addCurrencies | 13403 | 7 | — | 0170-catalogs.js |
| catName | 13451 | 1 | — | 0170-catalogs.js |
| openCatalog | 13621 | 67 | — | 0170-catalogs.js |
| localName | 13693 | 8 | — | 0170-catalogs.js |
| catalogRow | 13701 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13741 | 6 | — | 0170-catalogs.js |
| argSep | 13749 | 1 | — | 0170-catalogs.js |
| syntaxText | 13750 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13761 | 4 | — | 0170-catalogs.js |
| useItem | 13765 | 5 | — | 0170-catalogs.js |
| unitText | 13808 | 5 | — | 0170-catalogs.js |
| loadSugData | 13813 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13820 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13848 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13864 | 15 | — | 0170-catalogs.js |
| unitsIn | 13881 | 14 | — | 0170-catalogs.js |
| unitNote | 13895 | 1 | — | 0170-catalogs.js |
| conversionChips | 13935 | 13 | — | 0170-catalogs.js |
| nameChips | 13950 | 40 | — | 0170-catalogs.js |
| unitCategory | 13991 | 4 | — | 0170-catalogs.js |
| showSuggest | 13995 | 11 | — | 0170-catalogs.js |
| applySuggest | 14007 | 22 | — | 0170-catalogs.js |
| ARG_WORDS | 14034 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 14076 | 62 | — | 0170-catalogs.js |
| argContext | 14144 | 18 | — | 0170-catalogs.js |
| updateArgHint | 14162 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 14199 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 14231 | 1 | — | 0180-plot.js |
| topParts | 14233 | 12 | — | 0180-plot.js |
| topEquals | 14246 | 9 | — | 0180-plot.js |
| polarText | 14256 | 1 | — | 0180-plot.js |
| lineItems | 14258 | 28 | — | 0180-plot.js |
| equal2dKey | 14290 | 1 | — | 0180-plot.js |
| equal2dFor | 14291 | 9 | — | 0180-plot.js |
| plotItems | 14300 | 7 | — | 0180-plot.js |
| itemDefines | 14310 | 1 | — | 0180-plot.js |
| boxKind | 14325 | 1 | — | 0180-plot.js |
| tRange | 14327 | 1 | — | 0180-plot.js |
| sampleCurve | 14329 | 28 | — | 0180-plot.js |
| marchCells | 14359 | 48 | — | 0180-plot.js |
| gridAxis | 14407 | 1 | — | 0180-plot.js |
| computeImplicit | 14409 | 50 | — | 0180-plot.js |
| implicitWindow | 14460 | 8 | — | 0180-plot.js |
| shownExpr | 14471 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14483 | 1 | — | 0190-sliders.js |
| fkLetters | 14486 | 4 | — | 0190-sliders.js |
| sliderLetters | 14490 | 10 | — | 0190-sliders.js |
| withSliders | 14501 | 4 | — | 0190-sliders.js |
| sliderOf | 14508 | 9 | — | 0190-sliders.js |
| sliderSet | 14517 | 5 | — | 0190-sliders.js |
| sliderValues | 14522 | 5 | — | 0190-sliders.js |
| sliderShown | 14527 | 1 | — | 0190-sliders.js |
| sliderBox | 14530 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14658 | 22 | — | 0190-sliders.js |
| sliderGif | 14682 | 39 | — | 0190-sliders.js |
| frameWithBand | 14722 | 12 | — | 0190-sliders.js |
| closedCurve | 14736 | 6 | — | 0190-sliders.js |
| selfCrossings | 14748 | 35 | — | 0190-sliders.js |
| crossesItself | 14783 | 40 | — | 0190-sliders.js |
| polarCover | 14832 | 42 | — | 0190-sliders.js |
| overlapShare | 14874 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14914 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14945 | 1 | — | 0190-sliders.js |
| curveValue | 14946 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 14967 | 23 | — | 0190-sliders.js |
| computeCurves | 14990 | 12 | — | 0190-sliders.js |
| curvesBox | 15003 | 8 | — | 0190-sliders.js |
| drawCurves | 15011 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 15031 | 10 | — | 0190-sliders.js |
| openPlot | 15041 | 213 | — | 0190-sliders.js |
| openPlotWith | 15262 | 30 | — | 0190-sliders.js |
| askEngine | 15297 | 4 | — | 0190-sliders.js |
| askNumber | 15306 | 4 | — | 0190-sliders.js |
| askText | 15312 | 1 | — | 0190-sliders.js |
| withoutC | 15316 | 8 | — | 0190-sliders.js |
| applyPending | 15325 | 45 | — | 0190-sliders.js |
| compute | 15370 | 98 | — | 0190-sliders.js |
| autoView | 15468 | 50 | — | 0190-sliders.js |
| ctlRoom | 15519 | 4 | — | 0190-sliders.js |
| withoutRoom | 15524 | 5 | — | 0190-sliders.js |
| gifRoom | 15530 | 5 | — | 0190-sliders.js |
| niceStep | 15535 | 6 | — | 0190-sliders.js |
| fmt | 15542 | 7 | — | 0190-sliders.js |
| gridValues | 15551 | 8 | — | 0190-sliders.js |
| viewOk | 15560 | 4 | — | 0190-sliders.js |
| draw | 15564 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15675 | 27 | — | 0190-sliders.js |
| shortValue | 15704 | 10 | — | 0190-sliders.js |
| zoom | 15714 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15745 | 134 | — | 0190-sliders.js |
| showPoint | 15879 | 22 | — | 0190-sliders.js |
| setItems | 15902 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15934 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 15982 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 15983 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 15988 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 16004 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 16008 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 16009 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 16024 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 16053 | 10 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 16067 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 16092 | 52 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 16154 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 16159 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 16160 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 16162 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 16166 | 10 | — | 0210-integrals-for-lengths-areas.js |
| arcText | 16178 | 13 | — | 0210-integrals-for-lengths-areas.js |
| symText | 16192 | 5 | — | 0210-integrals-for-lengths-areas.js |
| surfaceText | 16198 | 4 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 16207 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 16233 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 16251 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 16275 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 16287 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 16296 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 16299 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 16301 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 16309 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 16329 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 16352 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 16360 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 16362 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 16376 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 16402 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 16404 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 16410 | 15 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16432 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16434 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16454 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16477 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16483 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16490 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16512 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16543 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16549 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16559 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16591 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16611 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16613 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16623 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16641 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16649 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16656 | 14 | — | 0220-only-where-the-functions.js |
| intersectParts | 16673 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16685 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16698 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16700 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16705 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16711 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16712 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16714 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16715 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16722 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16732 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16740 | 51 | — | 0220-only-where-the-functions.js |
| cuspsOf | 16792 | 19 | — | 0220-only-where-the-functions.js |
| arcByValues | 16813 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16818 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16826 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16841 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16873 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 16942 | 65 | — | 0230-area.js |
| syncAreaBox | 17008 | 8 | — | 0230-area.js |
| setAreaOpen | 17018 | 11 | — | 0230-area.js |
| revToggled | 17031 | 11 | — | 0230-area.js |
| revFailed | 17050 | 6 | — | 0230-area.js |
| revLit | 17056 | 1 | — | 0230-area.js |
| revTo3d | 17057 | 25 | — | 0230-area.js |
| revHint | 17084 | 13 | — | 0230-area.js |
| revReady | 17099 | 7 | — | 0230-area.js |
| buildShapes | 17110 | 27 | — | 0230-area.js |
| buildShapes2d | 17137 | 1 | — | 0230-area.js |
| drawShape2d | 17140 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 17152 | 23 | — | 0230-area.js |
| areaG | 17175 | 1 | — | 0230-area.js |
| areaTyped | 17179 | 1 | — | 0230-area.js |
| areaPairChanged | 17180 | 69 | — | 0230-area.js |
| areaEdgeMoved | 17252 | 16 | — | 0230-area.js |
| findCrossings | 17272 | 44 | — | 0230-area.js |
| crossingsOver | 17319 | 12 | — | 0230-area.js |
| short | 17332 | 1 | — | 0230-area.js |
| splitRoots | 17334 | 8 | — | 0230-area.js |
| computeArea | 17345 | 12 | — | 0230-area.js |
| areaNotDrawn | 17358 | 10 | — | 0230-area.js |
| areaKey | 17369 | 4 | — | 0230-area.js |
| showAreaMode | 17373 | 7 | — | 0230-area.js |
| setAreaMode | 17380 | 11 | — | 0230-area.js |
| revealArea | 17392 | 9 | — | 0230-area.js |
| computeAreaOnly | 17402 | 95 | — | 0230-area.js |
| seriesY | 17499 | 11 | — | 0230-area.js |
| drawArea | 17510 | 88 | — | 0230-area.js |
| fmtK | 17599 | 5 | — | 0230-area.js |
| revState | 17605 | 4 | — | 0230-area.js |
| revUndoable | 17609 | 12 | — | 0230-area.js |
| revRestore | 17621 | 7 | — | 0230-area.js |
| revOpen | 17629 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17648 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17649 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17651 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17656 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17668 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17671 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17684 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17699 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17748 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17755 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17762 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17773 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17796 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17817 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17831 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17841 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17845 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 17900 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 17902 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 18048 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 18075 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 18166 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 18312 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 18344 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 18357 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 18373 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 18374 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 18376 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 18388 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 18401 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 18408 | 4 | — | 0240-solids-of-revolution.js |
| radText | 18412 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18423 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18629 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18646 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18812 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18830 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18833 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18857 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18877 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18884 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 18909 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 18922 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 18988 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 19101 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 19136 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 19149 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 19179 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 19201 | 1 | — | 0260-volume.js |
| shapeTo3d | 19203 | 7 | — | 0260-volume.js |
| buildVolume3d | 19210 | 146 | — | 0260-volume.js |
| volumeAuto | 19358 | 10 | — | 0260-volume.js |
| volumeAndSurface | 19370 | 7 | — | 0260-volume.js |
| drawSphere | 19379 | 26 | — | 0260-volume.js |
| clearVolume | 19406 | 8 | — | 0260-volume.js |
| setVolumeShade | 19416 | 15 | — | 0260-volume.js |
| solidNow | 19439 | 7 | — | 0260-volume.js |
| showSolidValues | 19446 | 17 | — | 0260-volume.js |
| solidRefresh | 19464 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19469 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19476 | 30 | — | 0260-volume.js |
| volumeSetup | 19507 | 10 | — | 0260-volume.js |
| realRegion | 19527 | 10 | — | 0260-volume.js |
| findRealRegion | 19537 | 58 | — | 0260-volume.js |
| signChanges | 19596 | 9 | — | 0260-volume.js |
| polar | 19605 | 1 | — | 0260-volume.js |
| regionExpr | 19608 | 6 | — | 0260-volume.js |
| regionNumeric | 19616 | 10 | — | 0260-volume.js |
| regionDigits | 19627 | 1 | — | 0260-volume.js |
| regionExact | 19633 | 1 | — | 0260-volume.js |
| regionIntegral | 19636 | 8 | — | 0260-volume.js |
| aboutValue | 19645 | 1 | — | 0260-volume.js |
| computeVolume | 19648 | 32 | — | 0260-volume.js |
| encOffer | 19683 | 9 | — | 0260-volume.js |
| computeSurface | 19694 | 71 | — | 0260-volume.js |
| encD | 19788 | 1 | — | 0260-volume.js |
| encGrid | 19790 | 5 | — | 0260-volume.js |
| encParts | 19796 | 22 | — | 0260-volume.js |
| encEdge | 19820 | 14 | — | 0260-volume.js |
| nearSimples | 19835 | 12 | — | 0260-volume.js |
| nearSimple | 19847 | 1 | — | 0260-volume.js |
| shiftSq | 19849 | 1 | — | 0260-volume.js |
| encValues | 19851 | 1 | — | 0260-volume.js |
| encRound | 19853 | 39 | — | 0260-volume.js |
| encRect | 19894 | 33 | — | 0260-volume.js |
| encSum | 19929 | 28 | — | 0260-volume.js |
| encNumeric | 19959 | 6 | — | 0260-volume.js |
| encText | 19966 | 12 | — | 0260-volume.js |
| encExpr | 19980 | 13 | — | 0260-volume.js |
| encIntegral | 19995 | 20 | — | 0260-volume.js |
| encRegion | 20018 | 34 | — | 0260-volume.js |
| computeEnclosed | 20053 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 20143 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 20144 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 20157 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 20169 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 20190 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 20192 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 20292 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 20365 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 20382 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 20382 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 20384 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 20392 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 20407 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 20415 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20421 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20456 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20466 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20478 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20562 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20568 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20577 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20656 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20658 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20667 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20692 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20723 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20789 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20809 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20822 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20833 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20834 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20840 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20898 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 20899 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 20899 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 20900 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 20901 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 20902 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 20903 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 20940 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 20954 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 20955 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 20961 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 20985 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 20994 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 21029 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 21036 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 21039 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 21046 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 21064 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 21071 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 21099 | 6 | — | 0290-3d-plot-1.js |
| hexRgb | 21105 | 1 | — | 0290-3d-plot-1.js |
| build3d | 21106 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 21296 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 21309 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 21359 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 21367 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 21383 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21417 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21435 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21436 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21443 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21449 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21461 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21466 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21481 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21500 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21521 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21571 | 10 | — | 0290-3d-plot-1.js |
| labText | 21582 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21585 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21586 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21597 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21612 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21617 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21636 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21651 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21680 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21682 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21684 | 1 | — | 0290-3d-plot-1.js |
| digits | 21686 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21696 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21700 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21707 | 29 | — | 0290-3d-plot-1.js |
| digText | 21737 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21746 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21748 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21750 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21754 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21766 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21846 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21855 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21871 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21878 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 22051 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 22078 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 22107 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 22128 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 22140 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 22153 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 22166 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 22224 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 22227 | 12 | — | 0290-3d-plot-1.js |
| specRims | 22256 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 22334 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 22365 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 22406 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22451 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22458 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22464 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22473 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22478 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22484 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22485 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22486 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22490 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22491 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22492 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22500 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22552 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22576 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22633 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22663 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22696 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22720 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22727 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22786 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22793 | 177 | — | 0300-3d-plot-2.js |
| matLook | 23004 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 23023 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 23066 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 23069 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 23070 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 23072 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 23076 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 23082 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 23197 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 23246 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 23266 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 23401 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23414 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23471 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23592 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23757 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23800 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 24001 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 24022 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 24024 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 24035 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 24054 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 24085 | 1 | — | 0310-3d-plot-3.js |
| pp | 24087 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 24090 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 24097 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 24107 | 5 | — | 0310-3d-plot-3.js |
| earClip | 24114 | 32 | — | 0310-3d-plot-3.js |
| revolve | 24152 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 24192 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 24200 | 5 | — | 0310-3d-plot-3.js |
| extrude | 24207 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 24237 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 24239 | 5 | — | 0310-3d-plot-3.js |
| headPts | 24246 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 24263 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 24277 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 24352 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24467 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24537 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24566 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24619 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24644 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24703 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24715 | 251 | — | 0310-3d-plot-3.js |
| modelData | 24967 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 24971 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25758 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25771 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25792 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25823 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 26043 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 26044 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 26046 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 26055 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 26056 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 26058 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 26061 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 26062 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 26068 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 26079 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 26080 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 26093 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 26126 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 26140 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 26160 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 26183 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 26207 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 26227 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 26244 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 26249 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 26255 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 26269 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 26270 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 26287 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 26313 | 11 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 26327 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 26351 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 26364 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 26391 | 534 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 26935 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 26941 | 1 | — | 0340-solid-from-a-profile.js |
| pfRises | 26945 | 1 | — | 0340-solid-from-a-profile.js |
| pfDec | 26946 | 1 | — | 0340-solid-from-a-profile.js |
| pfFrom | 26947 | 5 | — | 0340-solid-from-a-profile.js |
| pfPoints | 26953 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 26972 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 27030 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 27034 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 27040 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 27048 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 27061 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 27266 | 50 | sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 27323 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 27326 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 27329 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 27330 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 27331 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 27357 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 27364 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 27376 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 27385 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 27405 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27428 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27434 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27438 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27457 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27495 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27539 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27573 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27575 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27576 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27582 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27584 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27596 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27609 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27621 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27632 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27651 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27664 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27686 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27693 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27705 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27710 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27755 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27783 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27798 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27846 | 247 | — | 0370-volume-from-measured-values.js |
| showSphere | 28094 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 28119 | 14 | — | 0380-user-definitions.js |
| noteNames | 28134 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 28153 | 8 | — | 0380-user-definitions.js |
| noArgument | 28162 | 1 | — | 0380-user-definitions.js |
| savedForm | 28164 | 5 | — | 0380-user-definitions.js |
| defineAgain | 28169 | 30 | — | 0380-user-definitions.js |
| renameDef | 28203 | 9 | — | 0380-user-definitions.js |
| keepSaved | 28214 | 5 | — | 0380-user-definitions.js |
| defsNow | 28252 | 4 | — | 0380-user-definitions.js |
| definitionBack | 28258 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 28274 | 1 | — | 0380-user-definitions.js |
| openDefs | 28275 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 28430 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 28438 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 28457 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28485 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28495 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28496 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 28505 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 28516 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 28526 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 28570 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28591 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28603 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28616 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28629 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28630 | 28 | — | 0400-history-search-selection.js |
| selKey | 28663 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28664 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28688 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28713 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28721 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28750 | 6 | — | 0400-history-search-selection.js |
| sameUnit | 28757 | 12 | — | 0400-history-search-selection.js |
| numbersOf | 28771 | 15 | — | 0400-history-search-selection.js |
| selMore | 28786 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 28859 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28864 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 28876 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 28877 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 28893 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 28902 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 28932 | 12 | — | 0410-memory-keys.js |
| memDecimal | 28946 | 7 | — | 0410-memory-keys.js |
| showMemory | 28953 | 12 | — | 0410-memory-keys.js |
| memOp | 28971 | 19 | memory | 0410-memory-keys.js |
| unitNow | 28991 | 1 | — | 0410-memory-keys.js |
| memRecall | 29000 | 3 | — | 0410-memory-keys.js |
| memAdd | 29005 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_231 | 29075 | 15 | — | 0420-what-is-new.js |
| NEWS_23 | 29090 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 29107 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 29112 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 29129 | 9 | — | 0420-what-is-new.js |
| newsOlder | 29139 | 5 | — | 0420-what-is-new.js |
| CARDS | 29146 | 7 | — | 0420-what-is-new.js |
| tryTextbook | 29154 | 5 | — | 0420-what-is-new.js |
| closeNews | 29161 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 29162 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 29206 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 29229 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 29230 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 29233 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 29244 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 29246 | 4 | — | 0430-display-digits-per-screen.js |
| deviceRegion | 29274 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 29280 | 7 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 29288 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 29293 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 29302 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 29352 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 29354 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 29370 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 29380 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 29390 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 29398 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 29400 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 29421 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 29443 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 29461 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 29470 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 29487 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 29490 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 29496 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 29505 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 29515 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 29526 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29551 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29555 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29562 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29583 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29584 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29598 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29604 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29610 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29625 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29729 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29736 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 29764 | 4 | — | 0440-everyday-calculations.js |
| readBox | 29770 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 29779 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 29786 | 4 | — | 0440-everyday-calculations.js |
| monthsOf | 29793 | 1 | — | 0440-everyday-calculations.js |
| decOf | 29799 | 3 | — | 0440-everyday-calculations.js |
| decShown | 29804 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 29809 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 29810 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 29811 | 7 | — | 0440-everyday-calculations.js |
| numBox | 29820 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 29825 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 29836 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 29843 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 29867 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 29870 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 29887 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 29918 | 1 | — | 0440-everyday-calculations.js |
| taxRates | 29928 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 29933 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 29936 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 29939 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 29943 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 29954 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 29973 | 220 | — | 0440-everyday-calculations.js |
| showTable | 30195 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 30212 | 1 | — | 0440-everyday-calculations.js |
| csvText | 30214 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 30222 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 30226 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 30233 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 30242 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 30249 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 30256 | 14 | — | 0440-everyday-calculations.js |
| ROUNDING | 30279 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 30280 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 30284 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 30296 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 30310 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 30372 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 30405 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 30492 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 30505 | 32 | — | 0440-everyday-calculations.js |
| fxOf | 30542 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 30544 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30546 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30549 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30556 | 1 | — | 0440-everyday-calculations.js |
| grown | 30559 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30561 | 76 | — | 0440-everyday-calculations.js |
| yearLabel | 30640 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30642 | 33 | — | 0440-everyday-calculations.js |
| investLine | 30681 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 30688 | 1 | — | 0445-everyday-calculations-2.js |
| money | 30690 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 30691 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 30693 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 30693 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 30695 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 30697 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 30700 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 30704 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 30704 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 30706 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 30707 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 30708 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 30710 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 30712 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 30725 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 30729 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 30730 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 30734 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 30793 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 30803 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 30813 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 30911 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 30985 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 31034 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 31111 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 31155 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 31165 | 56 | — | 0445-everyday-calculations-2.js |
| eraOf | 31225 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 31232 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 31234 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 31254 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 31255 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 31256 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 31258 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 31261 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 31262 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 31308 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 31323 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 31327 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 31333 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 31339 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 31386 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 31402 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 31404 | 5 | — | 0460-statistics-1.js |
| statNum | 31410 | 12 | — | 0460-statistics-1.js |
| statNumAll | 31425 | 5 | — | 0460-statistics-1.js |
| statVal | 31434 | 4 | — | 0460-statistics-1.js |
| statPlain | 31446 | 3 | — | 0460-statistics-1.js |
| statTextTo | 31457 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 31469 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 31481 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 31494 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 31501 | 4 | — | 0460-statistics-1.js |
| statMedian | 31511 | 1 | — | 0460-statistics-1.js |
| statSum | 31515 | 5 | — | 0460-statistics-1.js |
| statOne | 31521 | 17 | — | 0460-statistics-1.js |
| allSame | 31541 | 1 | — | 0460-statistics-1.js |
| statLine | 31544 | 17 | — | 0460-statistics-1.js |
| statR2 | 31563 | 10 | — | 0460-statistics-1.js |
| statModels | 31574 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 31691 | 5 | — | 0460-statistics-1.js |
| noteAmount | 31705 | 1 | — | 0460-statistics-1.js |
| notePut | 31706 | 1 | — | 0460-statistics-1.js |
| noteSum | 31707 | 1 | — | 0460-statistics-1.js |
| cellPut | 31710 | 1 | — | 0460-statistics-1.js |
| cellSum | 31711 | 1 | — | 0460-statistics-1.js |
| noteExpand | 31712 | 21 | — | 0460-statistics-1.js |
| slipKey | 31761 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 31763 | 155 | — | 0460-statistics-1.js |
| importDecode | 31935 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 31953 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 31974 | 7 | — | 0460-statistics-1.js |
| importParse | 31982 | 33 | — | 0460-statistics-1.js |
| importFailText | 32015 | 12 | — | 0460-statistics-1.js |
| messageSheet | 32029 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 32044 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 32120 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 32144 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 32150 | 2 | — | 0460-statistics-1.js |
| noteWord | 32154 | 1 | — | 0460-statistics-1.js |
| noteUses | 32156 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 32170 | 685 | statImport | 0460-statistics-1.js |
| statLgamma | 32860 | 9 | — | 0470-statistics-2.js |
| DISTS | 32870 | 7 | — | 0470-statistics-2.js |
| distCheck | 32879 | 7 | — | 0470-statistics-2.js |
| distPdf | 32887 | 14 | — | 0470-statistics-2.js |
| distMoments | 32922 | 7 | — | 0470-statistics-2.js |
| distRange | 32929 | 8 | — | 0470-statistics-2.js |
| distExpr | 32943 | 14 | — | 0470-statistics-2.js |
| chisqQuantile | 32958 | 12 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 32978 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 33021 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 33049 | 15 | — | 0470-statistics-2.js |
| niceTicks | 33065 | 8 | — | 0470-statistics-2.js |
| tickNum | 33073 | 1 | — | 0470-statistics-2.js |
| binStep | 33077 | 10 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 33088 | 1 | — | 0470-statistics-2.js |
| fitLocked | 33090 | 1 | — | 0470-statistics-2.js |
| statsNow | 33096 | 1 | — | 0470-statistics-2.js |
| statsWith | 33103 | 7 | — | 0470-statistics-2.js |
| statOneDec | 33115 | 20 | — | 0470-statistics-2.js |
| statSqrt | 33138 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 33152 | 750 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 33906 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 33912 | 5 | — | 0470-statistics-2.js |
| unitKind | 33930 | 1 | — | 0470-statistics-2.js |
| convUnits | 33933 | 1 | — | 0470-statistics-2.js |
| unitShort | 33935 | 1 | — | 0470-statistics-2.js |
| unitName | 33937 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 33939 | 1 | — | 0470-statistics-2.js |
| unitKindName | 33940 | 1 | — | 0470-statistics-2.js |
| unitGroup | 33942 | 1 | — | 0470-statistics-2.js |
| unitBeside | 33944 | 4 | — | 0470-statistics-2.js |
| plainText | 33954 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 33956 | 6 | — | 0470-statistics-2.js |
| currencySign | 33963 | 6 | — | 0470-statistics-2.js |
| currencyOtherSigns | 33970 | 5 | — | 0470-statistics-2.js |
| unitFlag | 33976 | 1 | — | 0470-statistics-2.js |
| usualUnits | 33978 | 2 | — | 0470-statistics-2.js |
| lastUnits | 33981 | 1 | — | 0470-statistics-2.js |
| unitParts | 33983 | 13 | — | 0470-statistics-2.js |
| unitWords | 33997 | 1 | — | 0470-statistics-2.js |
| unitFind | 33999 | 21 | — | 0470-statistics-2.js |
| pickUnit | 34021 | 33 | — | 0470-statistics-2.js |
| openConverter | 34056 | 5 | — | 0470-statistics-2.js |
| convertPane | 34068 | 6 | — | 0470-statistics-2.js |
| buildConverter | 34075 | 258 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolMatches | 34537 | 6 | — | 0480-tools-1.js |
| toolTexts | 34548 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 34561 | 1 | — | 0480-tools-1.js |
| loadIT0 | 34570 | 4 | — | 0480-tools-1.js |
| toolMoment | 34579 | 1 | — | 0480-tools-1.js |
| toolCopy | 34580 | 1 | — | 0480-tools-1.js |
| toolKeep | 34581 | 1 | — | 0480-tools-1.js |
| toolMemo | 34583 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 34584 | 1 | — | 0480-tools-1.js |
| itApi | 34585 | 8 | — | 0480-tools-1.js |
| loadCAD | 34594 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 34600 | 4 | — | 0480-tools-1.js |
| cadApi | 34604 | 12 | — | 0480-tools-1.js |
| openCAD | 34616 | 4 | — | 0480-tools-1.js |
| pickCad | 34622 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 34647 | 8 | — | 0480-tools-1.js |
| cadArrived | 34655 | 26 | — | 0480-tools-1.js |
| loadAR | 34682 | 1 | — | 0480-tools-1.js |
| loadAR0 | 34685 | 4 | — | 0480-tools-1.js |
| arApi | 34691 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 34698 | 3 | — | 0480-tools-1.js |
| loadTech | 34704 | 4 | — | 0480-tools-1.js |
| jsonOf | 34708 | 1 | — | 0480-tools-1.js |
| techApi | 34709 | 23 | — | 0480-tools-1.js |
| openTech | 34732 | 3 | — | 0480-tools-1.js |
| openToolLine | 34736 | 1 | — | 0480-tools-1.js |
| itKindOf | 34741 | 17 | — | 0480-tools-1.js |
| itWork | 34758 | 4 | — | 0480-tools-1.js |
| itPreview | 34763 | 8 | — | 0480-tools-1.js |
| itCommit | 34772 | 13 | — | 0480-tools-1.js |
| updateItBand | 34788 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 34804 | 3 | — | 0480-tools-1.js |
| useTool | 34807 | 12 | — | 0480-tools-1.js |
| toolRow | 34819 | 5 | — | 0480-tools-1.js |
| openTools | 34825 | 59 | — | 0480-tools-1.js |
| PH_CATS | 34893 | 2 | — | 0480-tools-1.js |
| PV | 34896 | 23 | — | 0480-tools-1.js |
| PHYS | 34921 | 146 | — | 0480-tools-1.js |
| typedSig | 35069 | 8 | — | 0480-tools-1.js |
| sigRound | 35081 | 17 | — | 0480-tools-1.js |
| unitShow | 35099 | 1 | — | 0480-tools-1.js |
| supNum | 35100 | 1 | — | 0480-tools-1.js |
| unitDim | 35103 | 8 | — | 0480-tools-1.js |
| closedExpr | 35114 | 1 | — | 0480-tools-1.js |
| physValue | 35115 | 16 | — | 0480-tools-1.js |
| physParse | 35132 | 6 | — | 0480-tools-1.js |
| physAsk | 35151 | 1 | — | 0480-tools-1.js |
| physGate | 35153 | 21 | — | 0480-tools-1.js |
| physSolve | 35174 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 35226 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 35423 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 35424 | 1 | — | 0480-tools-1.js |
| prRng | 35427 | 5 | — | 0480-tools-1.js |
| prGcd | 35432 | 1 | — | 0480-tools-1.js |
| prQ | 35433 | 1 | — | 0480-tools-1.js |
| prQtext | 35434 | 1 | — | 0480-tools-1.js |
| prPoly | 35437 | 9 | — | 0480-tools-1.js |
| prMake | 35447 | 75 | — | 0480-tools-1.js |
| prSteps | 35523 | 1 | — | 0480-tools-1.js |
| prAsk | 35524 | 6 | — | 0480-tools-1.js |
| prAnswer | 35531 | 8 | — | 0480-tools-1.js |
| prParts | 35540 | 7 | — | 0480-tools-1.js |
| prJudge | 35548 | 23 | — | 0480-tools-1.js |
| prHint | 35572 | 11 | — | 0480-tools-1.js |
| prRedo | 35583 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 35584 | 1 | — | 0480-tools-1.js |
| prRedoDel | 35585 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 35589 | 2 | — | 0480-tools-1.js |
| prIsIT | 35591 | 1 | — | 0480-tools-1.js |
| prSub | 35592 | 1 | — | 0480-tools-1.js |
| prGroup4 | 35593 | 1 | — | 0480-tools-1.js |
| prMakeIT | 35594 | 76 | — | 0480-tools-1.js |
| prAskIT | 35670 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 35696 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 35708 | 18 | — | 0480-tools-1.js |
| prHintIT | 35727 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 35755 | 32 | — | 0480-tools-1.js |
| itGoName | 35903 | 6 | — | 0490-tools-2.js |
| itGo | 35909 | 4 | — | 0490-tools-2.js |
| itIndexInto | 35914 | 23 | — | 0490-tools-2.js |
| openITIndex | 35937 | 12 | — | 0490-tools-2.js |
| prPrintPage | 35951 | 13 | — | 0490-tools-2.js |
| prPrint | 35964 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 35974 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 36084 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 36168 | 1 | — | 0490-tools-2.js |
| cardOf | 36177 | 1 | — | 0490-tools-2.js |
| levelName | 36178 | 1 | — | 0490-tools-2.js |
| openLearn | 36179 | 31 | — | 0490-tools-2.js |
| cardGraph | 36211 | 37 | — | 0490-tools-2.js |
| cardExample | 36252 | 18 | — | 0490-tools-2.js |
| cardSection | 36270 | 1 | — | 0490-tools-2.js |
| symLearned | 36287 | 1 | — | 0490-tools-2.js |
| symDictInto | 36288 | 25 | — | 0490-tools-2.js |
| symExample | 36317 | 7 | — | 0490-tools-2.js |
| symSlider | 36325 | 28 | — | 0490-tools-2.js |
| openSymCard | 36354 | 25 | — | 0490-tools-2.js |
| openSymPractice | 36381 | 33 | — | 0490-tools-2.js |
| openCard | 36415 | 35 | — | 0490-tools-2.js |
| autoArgs | 36451 | 1 | — | 0490-tools-2.js |
| openAutoCard | 36452 | 27 | — | 0490-tools-2.js |
| keyWhere | 36483 | 8 | — | 0490-tools-2.js |
| howShown | 36491 | 1 | — | 0490-tools-2.js |
| howGo | 36492 | 1 | — | 0490-tools-2.js |
| howRow | 36493 | 9 | — | 0490-tools-2.js |
| cardForLine | 36503 | 24 | — | 0490-tools-2.js |
| cardKeys | 36528 | 1 | — | 0490-tools-2.js |
| cardHow | 36533 | 7 | — | 0490-tools-2.js |
| lsE | 36541 | 1 | — | 0490-tools-2.js |
| lsS | 36542 | 1 | — | 0490-tools-2.js |
| ownText | 36544 | 1 | — | 0490-tools-2.js |
| lessonFill | 36555 | 10 | — | 0490-tools-2.js |
| prHow | 36567 | 1 | — | 0490-tools-2.js |
| unitSheet | 36570 | 10 | — | 0490-tools-2.js |
| newestLine | 36583 | 1 | — | 0490-tools-2.js |
| openToolId | 36584 | 1 | — | 0490-tools-2.js |
| open3dTry | 36593 | 7 | — | 0490-tools-2.js |
| needLine | 36600 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 36601 | 36 | — | 0490-tools-2.js |
| openAppCard | 36637 | 9 | — | 0490-tools-2.js |
| ownFormulas | 36656 | 4 | — | 0490-tools-2.js |
| openAreaTool | 36661 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 36669 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 36681 | 8 | — | 0500-lists.js |
| openLists | 36689 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 36713 | 2 | — | 0510-result-actions.js |
| copyActs | 36715 | 1 | — | 0510-result-actions.js |
| valueSheet | 36716 | 6 | — | 0510-result-actions.js |
| resultSheet | 36730 | 11 | — | 0510-result-actions.js |
| shownToEngine | 36743 | 7 | — | 0510-result-actions.js |
| keepResult | 36758 | 8 | — | 0510-result-actions.js |
| keepResultLine | 36768 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 36944 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 37152 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 37194 | 1 | — | 0520-settings.js |
| updateChips | 37195 | 12 | — | 0520-settings.js |
| fitBar | 37215 | 6 | — | 0520-settings.js |
| fitEntry | 37240 | 28 | — | 0520-settings.js |
| fieldInSight | 37270 | 6 | — | 0520-settings.js |
| setPrecisionNow | 37280 | 10 | — | 0520-settings.js |
| precisionOther | 37291 | 6 | — | 0520-settings.js |
| cycle | 37297 | 7 | — | 0520-settings.js |
| quickNow | 37308 | 1 | — | 0520-settings.js |
| quickSheet | 37309 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 37331 | 6 | — | 0520-settings.js |
| saveSettings | 37342 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 37360 | 5 | — | 0530-about.js |
| shareApp | 37366 | 6 | — | 0530-about.js |
| sendFeedback | 37374 | 9 | — | 0530-about.js |
| openAbout | 37383 | 53 | — | 0530-about.js |
| loadLicenses | 37437 | 10 | — | 0530-about.js |
| openLicenses | 37447 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 37476 | 1 | — | 0540-pro.js |
| proPrompt | 37482 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 37519 | 5 | — | 0540-pro.js |
| openTerms | 37527 | 1 | — | 0540-pro.js |
| cautionLine | 37533 | 4 | — | 0540-pro.js |
| joinSentences | 37538 | 4 | — | 0540-pro.js |
| PRO_FIXED | 37543 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 37555 | 1 | — | 0540-pro.js |
| PRO_LINE | 37557 | 24 | — | 0540-pro.js |
| PRO_INFO | 37582 | 32 | — | 0540-pro.js |
| proFeatures | 37618 | 7 | — | 0540-pro.js |
| proIco | 37648 | 6 | — | 0540-pro.js |
| freeFeatures | 37655 | 6 | — | 0540-pro.js |
| openPro | 37661 | 7 | — | 0540-pro.js |
| proStrip | 37672 | 18 | — | 0540-pro.js |
| fillPro | 37690 | 78 | — | 0540-pro.js |
| buyPro | 37768 | 4 | — | 0540-pro.js |
| restorePro | 37772 | 5 | — | 0540-pro.js |
| proChanged | 37778 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 37794 | 30 | — | 0550-export.js |
| plainNumber | 37829 | 4 | — | 0550-export.js |
| clearHistImport | 37841 | 4 | histImport | 0550-export.js |
| importHistory | 37845 | 6 | histImport | 0550-export.js |
| csvContext | 37866 | 6 | — | 0550-export.js |
| readContext | 37872 | 13 | — | 0550-export.js |
| mapSnapshot | 37885 | 1 | — | 0550-export.js |
| fitFormOk | 37890 | 1 | — | 0550-export.js |
| histArith | 37891 | 1 | — | 0550-export.js |
| histValueOk | 37892 | 1 | — | 0550-export.js |
| saysExact | 37895 | 1 | — | 0550-export.js |
| keptValueOk | 37896 | 1 | — | 0550-export.js |
| histDec | 37904 | 1 | — | 0550-export.js |
| histKindCell | 37912 | 1 | — | 0550-export.js |
| histValueCell | 37920 | 1 | — | 0550-export.js |
| histSolFits | 37923 | 9 | — | 0550-export.js |
| histValueFits | 37935 | 21 | — | 0550-export.js |
| histToolFromFile | 37960 | 15 | — | 0550-export.js |
| exprForm | 37979 | 1 | — | 0550-export.js |
| histKeyExpr | 37980 | 1 | — | 0550-export.js |
| histFromComma | 37982 | 7 | — | 0550-export.js |
| histFromFile | 37993 | 6 | — | 0550-export.js |
| histExprFromFile | 38002 | 4 | — | 0550-export.js |
| histMinute | 38008 | 1 | — | 0550-export.js |
| histFileSame | 38021 | 23 | — | 0550-export.js |
| histAnswerKey | 38047 | 6 | — | 0550-export.js |
| histSameLine | 38056 | 2 | — | 0550-export.js |
| renumberRead | 38062 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 38077 | 6 | — | 0550-export.js |
| parseHistoryFile | 38084 | 98 | — | 0550-export.js |
| histCsvKey | 38207 | 1 | — | 0550-export.js |
| readHistoryFile | 38216 | 85 | histPinned | 0550-export.js |
| historyFileText | 38305 | 1 | — | 0550-export.js |
| exportHistory | 38308 | 18 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 38332 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 38337 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 38345 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 38355 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 38361 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 38370 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 38388 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 38418 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 38441 | 7 | — | 0560-quick-ways-into-the.js |
| saveText | 38453 | 11 | savingWhat | 0560-quick-ways-into-the.js |
| fileSaved | 38464 | 15 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 38502 | 7 | — | 0570-back-pause.js |
| resetKeys | 38513 | 5 | — | 0570-back-pause.js |
| resetSheet | 38518 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 38543 | 12 | — | 0570-back-pause.js |
| undoReady | 38557 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 38561 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 38563 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 38566 | 7 | — | 0570-back-pause.js |
| resetAll | 38573 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 38603 | 5 | — | 0570-back-pause.js |
| putBackDefs | 38612 | 23 | — | 0570-back-pause.js |
| defsOf | 38635 | 1 | — | 0570-back-pause.js |
| namesGone | 38637 | 10 | — | 0570-back-pause.js |
| putBackLater | 38650 | 7 | — | 0570-back-pause.js |
| lostSheet | 38659 | 10 | — | 0570-back-pause.js |
| resetUndo | 38669 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 38730 | 7 | — | 0570-back-pause.js |
| backupPartOf | 38739 | 4 | — | 0570-back-pause.js |
| plainObj | 38743 | 1 | — | 0570-back-pause.js |
| keptInner | 38745 | 1 | — | 0570-back-pause.js |
| nameOk | 38747 | 1 | — | 0570-back-pause.js |
| textOk | 38748 | 1 | — | 0570-back-pause.js |
| defVarOk | 38749 | 1 | — | 0570-back-pause.js |
| defFuncOk | 38750 | 1 | — | 0570-back-pause.js |
| symIdsOk | 38753 | 2 | — | 0570-back-pause.js |
| backupValue | 38756 | 57 | — | 0570-back-pause.js |
| backupCheck | 38816 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 38865 | 4 | — | 0570-back-pause.js |
| utf8Size | 38890 | 10 | — | 0570-back-pause.js |
| megabytes | 38900 | 1 | — | 0570-back-pause.js |
| groupedInt | 38901 | 1 | — | 0570-back-pause.js |
| backupOver | 38903 | 35 | — | 0570-back-pause.js |
| backupData | 38939 | 24 | — | 0570-back-pause.js |
| backupExport | 38963 | 31 | — | 0570-back-pause.js |
| backupSaved | 38995 | 12 | — | 0570-back-pause.js |
| backupImportPick | 39009 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 39027 | 13 | — | 0570-back-pause.js |
| backupArrived | 39041 | 7 | — | 0570-back-pause.js |
| backupSheet | 39049 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 39079 | 1 | — | 0570-back-pause.js |
| defineEach | 39081 | 13 | — | 0570-back-pause.js |
| backupApply | 39094 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 39145 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 39146 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 39179 | 3 | — | 0580-boot.js |
| activeSkin | 39182 | 1 | — | 0580-boot.js |
| skinFace | 39184 | 6 | — | 0580-boot.js |
| openSettingAt | 39191 | 8 | — | 0580-boot.js |
| openThemes | 39200 | 5 | — | 0580-boot.js |
| closeSkinTip | 39210 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 39211 | 21 | skinTip | 0580-boot.js |
| tellBars | 39235 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 39245 | 7 | — | 0580-boot.js |
| addKeyHint | 39253 | 4 | — | 0580-boot.js |
| syncKeyHints | 39257 | 6 | — | 0580-boot.js |
| fitKeyHints | 39265 | 13 | — | 0580-boot.js |
| applyTheme | 39279 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 39310 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 39335 | 19 | — | 0580-boot.js |
| chooseLanguage | 39357 | 5 | — | 0580-boot.js |
| langAutoLabel | 39363 | 5 | — | 0580-boot.js |
| langAutoNote | 39368 | 1 | — | 0580-boot.js |
| setLanguage | 39369 | 27 | — | 0580-boot.js |
| laterScript | 39425 | 23 | — | 0580-boot.js |
| holdTaps | 39450 | 18 | — | 0580-boot.js |
| readKatex | 39469 | 19 | — | 0580-boot.js |
| afterStart | 39489 | 1 | — | 0580-boot.js |
| boot | 39490 | 34 | — | 0580-boot.js |
| startEngine | 39526 | 1 | engineTry | 0580-boot.js |
| tryEngine | 39528 | 45 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
| bootInTwo | 39573 | 7 | — | 0580-boot.js |
