# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 39,645、ページの関数の一番上の関数 1,817、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 24999 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 33180 | 750 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 32198 | 685 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 26419 | 534 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5936 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 34103 | 258 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| modelOverlay | 24743 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 27874 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 30001 | 220 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 15069 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 36972 | 208 | settings | 0520-settings.js |
| curveSolidShape | 18451 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 27089 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23828 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9923 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 21134 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 35254 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22821 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21906 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18674 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 12447 | 161 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| liquidMesh | 23620 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 31791 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 28303 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 19238 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 34949 | 146 | tools | 0480-tools-1.js |
| revShells | 17930 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 18194 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5232 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15773 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12617 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1933 | 7 | 10 | addToolLine, commitWork, keepResultLine, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2928 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| histNo | 1754 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11665 | 40 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1940 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2433 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 28484 | 5 | 3 | autoUpdateRates, openRates, tryEngine |
| olderLeft | 9031 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2895 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 28597 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 32070 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1937 | 61 | 2 | keepLine, releaseKept |
| histSel | 1914 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1942 | 8 | 2 | liveCell, liveCellOff |
| page | 2224 | 8 | 2 | setPage, settingsChanged |
| sugData | 13809 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1916 | 5 | 2 | memAdd, memOp |
| backupTip | 39172 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1914 | 4 | 2 | closeNews, showNews |
| fromBand | 1943 | 4 | 2 | hideFromBand, showFromBand |
| committing | 5858 | 4 | 2 | commit, commitWork |
| stopping | 5858 | 4 | 2 | commit, commitWork |
| ansLater | 582 | 3 | 2 | ansAgain, ansBack |
| skinTip | 39237 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 352 | 2 | 2 | hideToast, toast |
| histQuery | 1914 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1942 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 2013 | 2 | 2 | autoFold, foldKeys |
| refitT | 903 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 989 | 1 | 2 | openSettings, saveSettings |
| livePending | 1941 | 1 | 2 | exprChanged, showPreview |
| previewAgain | 3716 | 1 | 2 | runPreview, stopPreview |
| commitWaiting | 5858 | 1 | 2 | commitWork, tryEngine |
| nextOpts | 13130 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13809 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 37866 | 1 | 2 | clearHistImport, importHistory |
| savingWhat | 38480 | 1 | 2 | fileSaved, saveText |
| S | 952 | 81 | 1 | openSettings |
| NF | 1021 | 46 | 1 | applyNumFmt |
| commaMode | 1021 | 30 | 1 | applyNumFmt |
| engineReady | 3716 | 13 | 1 | tryEngine |
| ansNos | 1772 | 10 | 1 | setAnsNos |
| PRO | 1312 | 6 | 1 | proChanged |
| dualKeys | 2433 | 6 | 1 | applyDualKeys |
| keysFolded | 2477 | 6 | 1 | foldKeys |
| rpnKeys | 2388 | 5 | 1 | buildKeypad |
| histTouching | 1956 | 4 | 1 | histTouchEnd |
| digitsSeen | 29417 | 4 | 1 | digitsMark |
| histReveal | 1946 | 3 | 1 | revealHistLine |
| pinch | 2073 | 3 | 1 | bindPinch |
| engineName | 37378 | 3 | 1 | tryEngine |
| ansFromPage | 592 | 2 | 1 | setAnsFromPage |
| liveRes | 1941 | 2 | 1 | showPreview |
| progEl | 2605 | 2 | 1 | progBand |
| rpnEl | 2805 | 2 | 1 | rpnPaint |
| previewTimer | 3716 | 2 | 1 | exprChanged |
| busyTimer | 5858 | 2 | 1 | commitWork |
| flashTimer | 6229 | 2 | 1 | flashRecorded |
| iRad | 16184 | 2 | 1 | computeCurveSolid |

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
| givenExpr | 3624 | 57 | — | 0090-elements-2.js |
| stopped | 3682 | 1 | — | 0090-elements-2.js |
| partOnly | 3684 | 14 | — | 0090-elements-2.js |
| leftOver | 3699 | 4 | — | 0090-elements-2.js |
| normalizeField | 3706 | 7 | — | 0090-elements-2.js |
| draftNow | 3718 | 1 | — | 0090-elements-2.js |
| noteField | 3723 | 9 | — | 0090-elements-2.js |
| stepField | 3732 | 13 | — | 0090-elements-2.js |
| syncTyping | 3784 | 1 | — | 0090-elements-2.js |
| widthsNow | 3788 | 1 | — | 0090-elements-2.js |
| exprChanged | 3791 | 22 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3815 | 1 | — | 0090-elements-2.js |
| asRead | 3816 | 1 | — | 0090-elements-2.js |
| treeProblem | 3824 | 28 | — | 0090-elements-2.js |
| isOpen | 3853 | 1 | — | 0090-elements-2.js |
| updateMathView | 3857 | 32 | — | 0090-elements-2.js |
| sameAsNotation | 3890 | 9 | — | 0090-elements-2.js |
| mathMarks | 3902 | 9 | — | 0090-elements-2.js |
| naturalSource | 3917 | 8 | — | 0090-elements-2.js |
| revealAt | 3925 | 10 | — | 0090-elements-2.js |
| revealIn | 3936 | 5 | — | 0090-elements-2.js |
| inputNotes | 3987 | 72 | — | 0090-elements-2.js |
| withNotes | 4061 | 10 | — | 0090-elements-2.js |
| previewFor | 4073 | 24 | — | 0090-elements-2.js |
| previewAnswer | 4098 | 9 | — | 0090-elements-2.js |
| previewRefs | 4110 | 9 | — | 0090-elements-2.js |
| stopPreview | 4121 | 1 | previewAgain | 0090-elements-2.js |
| runPreview | 4122 | 32 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 4161 | 17 | — | 0090-elements-2.js |
| resultOf | 4180 | 1 | — | 0090-elements-2.js |
| shownText | 4181 | 6 | — | 0090-elements-2.js |
| displayResult | 4187 | 7 | — | 0090-elements-2.js |
| typedAgain | 4198 | 5 | — | 0090-elements-2.js |
| copyResultText | 4203 | 5 | — | 0090-elements-2.js |
| latexOf | 4211 | 31 | — | 0090-elements-2.js |
| unitsTeX | 4245 | 20 | — | 0090-elements-2.js |
| ungroupText | 4267 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 4273 | 4 | — | 0090-elements-2.js |
| resultText | 4277 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4288 | 40 | — | 0090-elements-2.js |
| supText | 4341 | 1 | — | 0090-elements-2.js |
| topApprox | 4343 | 13 | — | 0090-elements-2.js |
| answerWords | 4359 | 6 | — | 0090-elements-2.js |
| resultLines | 4366 | 7 | — | 0090-elements-2.js |
| hasUnits | 4374 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4382 | 7 | — | 0090-elements-2.js |
| numberNodes | 4392 | 41 | — | 0090-elements-2.js |
| plainInto | 4434 | 14 | — | 0090-elements-2.js |
| groupText | 4454 | 14 | — | 0090-elements-2.js |
| mathWords | 4472 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4536 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4567 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4604 | 7 | — | 0090-elements-2.js |
| showResult | 4611 | 20 | — | 0090-elements-2.js |
| showReply | 4631 | 1 | — | 0090-elements-2.js |
| fitLines | 4634 | 34 | — | 0090-elements-2.js |
| isMathWord | 4671 | 1 | — | 0090-elements-2.js |
| mathResult | 4674 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4889 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4890 | 6 | — | 0090-elements-2.js |
| argName | 4976 | 8 | — | 0090-elements-2.js |
| argNames | 4984 | 1 | — | 0090-elements-2.js |
| kindText | 4985 | 7 | — | 0090-elements-2.js |
| localMessage | 4994 | 16 | — | 0090-elements-2.js |
| sayable | 5018 | 1 | — | 0090-elements-2.js |
| POLE | 5019 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 5020 | 1 | — | 0090-elements-2.js |
| typedCall | 5022 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 5026 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 5037 | 1 | — | 0100-giac-1.js |
| casKind | 5041 | 4 | — | 0100-giac-1.js |
| lateReply | 5045 | 1 | — | 0100-giac-1.js |
| casUnsolved | 5047 | 10 | — | 0100-giac-1.js |
| typedDecimal | 5060 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 5061 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 5071 | 7 | — | 0100-giac-1.js |
| casHint | 5079 | 13 | — | 0100-giac-1.js |
| casLoad | 5095 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 5099 | 9 | — | 0100-giac-1.js |
| casFailText | 5110 | 1 | — | 0100-giac-1.js |
| casPlain | 5117 | 1 | — | 0100-giac-1.js |
| casShownPlain | 5118 | 1 | — | 0100-giac-1.js |
| casPlainReply | 5123 | 6 | — | 0100-giac-1.js |
| casChecks | 5132 | 1 | — | 0100-giac-1.js |
| casSame | 5133 | 1 | — | 0100-giac-1.js |
| casClose | 5133 | 1 | — | 0100-giac-1.js |
| casBoolNum | 5134 | 1 | — | 0100-giac-1.js |
| casCheck | 5134 | 1 | — | 0100-giac-1.js |
| casPoleFail | 5141 | 26 | — | 0100-giac-1.js |
| casSidesFail | 5171 | 21 | — | 0100-giac-1.js |
| casAngled | 5197 | 1 | — | 0100-giac-1.js |
| giacPairExact | 5203 | 16 | — | 0100-giac-1.js |
| casSigned | 5222 | 9 | — | 0100-giac-1.js |
| casTry | 5232 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5380 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5403 | 65 | — | 0100-giac-1.js |
| whyNone | 5469 | 6 | — | 0100-giac-1.js |
| topArgs | 5476 | 10 | — | 0100-giac-1.js |
| orderNote | 5488 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5491 | 1 | — | 0100-giac-1.js |
| engineForm | 5492 | 1 | — | 0100-giac-1.js |
| exactAgain | 5503 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5514 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5552 | 15 | — | 0100-giac-1.js |
| quantityName | 5567 | 1 | — | 0100-giac-1.js |
| dimText | 5569 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5581 | 4 | — | 0100-giac-1.js |
| unitsNamed | 5591 | 11 | — | 0100-giac-1.js |
| targetOf | 5603 | 19 | — | 0100-giac-1.js |
| dimSum | 5623 | 1 | — | 0100-giac-1.js |
| powersOf | 5624 | 1 | — | 0100-giac-1.js |
| sourceOf | 5626 | 17 | — | 0100-giac-1.js |
| KIND_NAME | 5645 | 1 | — | 0100-giac-1.js |
| oneOfKinds | 5646 | 1 | — | 0100-giac-1.js |
| otherKind | 5647 | 1 | — | 0100-giac-1.js |
| nearKind | 5650 | 2 | — | 0100-giac-1.js |
| showUnitLine | 5708 | 25 | — | 0100-giac-1.js |
| showPreview | 5741 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5753 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5754 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5755 | 39 | — | 0100-giac-1.js |
| inchHint | 5797 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5811 | 1 | — | 0100-giac-1.js |
| symbolNote | 5814 | 21 | — | 0100-giac-1.js |
| inNote | 5836 | 4 | — | 0100-giac-1.js |
| inchNote | 5840 | 10 | — | 0100-giac-1.js |
| cutMessage | 5851 | 6 | — | 0100-giac-1.js |
| STARTING | 5858 | 1 | — | 0100-giac-1.js |
| fieldEnd | 5873 | 1 | — | 0100-giac-1.js |
| fieldStep | 5874 | 1 | — | 0100-giac-1.js |
| later | 5875 | 1 | — | 0100-giac-1.js |
| waits | 5876 | 1 | — | 0100-giac-1.js |
| commit | 5897 | 17 | committing, stopping | 0100-giac-1.js |
| sayNote | 5916 | 5 | — | 0100-giac-1.js |
| unanswered | 5923 | 7 | — | 0100-giac-1.js |
| exactCame | 5933 | 3 | — | 0100-giac-1.js |
| commitWork | 5936 | 270 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 6221 | 1 | — | 0100-giac-1.js |
| keptStale | 6222 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 6226 | 1 | — | 0100-giac-1.js |
| flashRecorded | 6230 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 6241 | 11 | — | 0100-giac-1.js |
| keepLine | 6252 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 6293 | 20 | — | 0100-giac-1.js |
| releaseKept | 6315 | 31 | kept | 0100-giac-1.js |
| keptRoom | 6347 | 1 | — | 0100-giac-1.js |
| keptCut | 6354 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6405 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6430 | 15 | defCount | 0100-giac-1.js |
| saveArgs | 6463 | 16 | — | 0100-giac-1.js |
| definitionKept | 6481 | 23 | — | 0100-giac-1.js |
| definitionMade | 6504 | 11 | — | 0100-giac-1.js |
| setInput | 6515 | 12 | — | 0100-giac-1.js |
| hasAns | 6533 | 1 | — | 0110-giac-2.js |
| ansResolved | 6534 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6555 | 7 | — | 0110-giac-2.js |
| announce | 6587 | 7 | — | 0110-giac-2.js |
| formBoxes | 6620 | 1 | — | 0110-giac-2.js |
| cfRow | 6622 | 1 | — | 0110-giac-2.js |
| cfCol | 6623 | 1 | — | 0110-giac-2.js |
| cfOp | 6624 | 1 | — | 0110-giac-2.js |
| cfBig | 6625 | 1 | — | 0110-giac-2.js |
| cfT | 6626 | 1 | — | 0110-giac-2.js |
| cfLbl | 6627 | 1 | — | 0110-giac-2.js |
| textWidth | 6727 | 1 | — | 0110-giac-2.js |
| cfTeX | 6729 | 1 | — | 0110-giac-2.js |
| renderTeX | 6730 | 4 | — | 0110-giac-2.js |
| scanBox | 6738 | 11 | — | 0110-giac-2.js |
| boxText | 6750 | 5 | — | 0110-giac-2.js |
| asUnknown | 6758 | 5 | — | 0110-giac-2.js |
| formUnknown | 6766 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6768 | 9 | — | 0110-giac-2.js |
| formVar | 6778 | 5 | — | 0110-giac-2.js |
| formValue | 6783 | 10 | — | 0110-giac-2.js |
| eqNames | 6794 | 4 | — | 0110-giac-2.js |
| countEq | 6798 | 1 | — | 0110-giac-2.js |
| formProblems | 6800 | 36 | — | 0110-giac-2.js |
| formMissing | 6837 | 9 | — | 0110-giac-2.js |
| openForm | 6847 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6970 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 7032 | 24 | — | 0110-giac-2.js |
| matrixLayout | 7056 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 7106 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 7110 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 7145 | 7 | — | 0110-giac-2.js |
| showCellPos | 7152 | 5 | — | 0110-giac-2.js |
| matrixExpr | 7157 | 27 | — | 0110-giac-2.js |
| equationsLayout | 7186 | 10 | — | 0110-giac-2.js |
| saveEqCells | 7196 | 1 | — | 0110-giac-2.js |
| buildEquations | 7197 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 7231 | 2 | — | 0110-giac-2.js |
| removeEquation | 7233 | 10 | — | 0110-giac-2.js |
| eqVarNames | 7244 | 6 | — | 0110-giac-2.js |
| eqSide | 7251 | 5 | — | 0110-giac-2.js |
| solveExpr | 7256 | 13 | — | 0110-giac-2.js |
| matrixProblem | 7270 | 4 | — | 0110-giac-2.js |
| closeForm | 7274 | 11 | editTarget | 0110-giac-2.js |
| formNext | 7286 | 4 | — | 0110-giac-2.js |
| focusBox | 7293 | 8 | editTarget | 0110-giac-2.js |
| formMove | 7302 | 11 | — | 0110-giac-2.js |
| formEnter | 7316 | 17 | — | 0110-giac-2.js |
| formChanged | 7333 | 68 | — | 0110-giac-2.js |
| revealResult | 7405 | 14 | — | 0110-giac-2.js |
| formInsert | 7420 | 17 | — | 0110-giac-2.js |
| formCalculate | 7437 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7470 | 8 | — | 0110-giac-2.js |
| formRestore | 7478 | 8 | — | 0110-giac-2.js |
| formRemember | 7487 | 19 | — | 0110-giac-2.js |
| keepDraft | 7509 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7514 | 5 | — | 0110-giac-2.js |
| formStep | 7520 | 14 | — | 0110-giac-2.js |
| formClear | 7534 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7545 | 23 | — | 0110-giac-2.js |
| matrixCells | 7569 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7579 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7592 | 8 | — | 0110-giac-2.js |
| tableIn | 7609 | 18 | — | 0110-giac-2.js |
| splitRow | 7627 | 1 | — | 0110-giac-2.js |
| pasteValue | 7643 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7651 | 10 | — | 0110-giac-2.js |
| pastedValues | 7662 | 7 | — | 0110-giac-2.js |
| pastedCells | 7670 | 8 | — | 0110-giac-2.js |
| pasteText | 7680 | 6 | — | 0110-giac-2.js |
| clipApi | 7689 | 1 | — | 0110-giac-2.js |
| clipShow | 7692 | 4 | — | 0110-giac-2.js |
| clipLook | 7696 | 8 | — | 0110-giac-2.js |
| clipPaste | 7704 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7717 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7786 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7795 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7824 | 27 | — | 0110-giac-2.js |
| parseBlock | 7852 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7866 | 21 | — | 0110-giac-2.js |
| formPaste | 7887 | 28 | — | 0110-giac-2.js |
| splitTop | 7917 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7928 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7971 | 9 | — | 0110-giac-2.js |
| hasX | 7986 | 1 | — | 0110-giac-2.js |
| r6 | 7987 | 1 | — | 0110-giac-2.js |
| eqVars | 7988 | 4 | — | 0110-giac-2.js |
| formGraphable | 7992 | 19 | — | 0110-giac-2.js |
| resultNumbers | 8012 | 12 | — | 0110-giac-2.js |
| around | 8024 | 1 | — | 0110-giac-2.js |
| pairText | 8026 | 1 | — | 0110-giac-2.js |
| formGraph | 8027 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 8111 | 11 | — | 0120-giac-3.js |
| plotSystem | 8123 | 15 | — | 0120-giac-3.js |
| matrixRows | 8149 | 15 | — | 0120-giac-3.js |
| graphRoute | 8164 | 39 | — | 0120-giac-3.js |
| graphOf | 8203 | 23 | — | 0120-giac-3.js |
| graphLabel | 8227 | 2 | — | 0120-giac-3.js |
| plottable | 8234 | 3 | — | 0120-giac-3.js |
| updateNextBox | 8243 | 1 | — | 0120-giac-3.js |
| beforeClose | 8245 | 4 | — | 0120-giac-3.js |
| selectBox | 8251 | 17 | — | 0120-giac-3.js |
| firstPart | 8270 | 1 | — | 0120-giac-3.js |
| referenceParts | 8284 | 1 | — | 0120-giac-3.js |
| referenceText | 8285 | 1 | — | 0120-giac-3.js |
| replaceRefs | 8286 | 1 | — | 0120-giac-3.js |
| lineRefs | 8288 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 8289 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 8316 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8338 | 1 | — | 0120-giac-3.js |
| asValue | 8341 | 1 | — | 0120-giac-3.js |
| refsPut | 8343 | 23 | — | 0120-giac-3.js |
| putAns | 8372 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8383 | 1 | — | 0120-giac-3.js |
| isOwnName | 8394 | 1 | — | 0120-giac-3.js |
| ansApart | 8395 | 1 | — | 0120-giac-3.js |
| ansFixed | 8396 | 12 | — | 0120-giac-3.js |
| ansNot | 8408 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8422 | 1 | — | 0120-giac-3.js |
| hasConstant | 8455 | 4 | — | 0120-giac-3.js |
| rowValue | 8460 | 9 | — | 0120-giac-3.js |
| wrapValue | 8474 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8477 | 7 | — | 0120-giac-3.js |
| roundHowText | 8485 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8491 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8497 | 1 | — | 0120-giac-3.js |
| sureZeros | 8502 | 6 | — | 0120-giac-3.js |
| endsOf | 8509 | 4 | — | 0120-giac-3.js |
| farFrom | 8514 | 8 | — | 0120-giac-3.js |
| halfUlp | 8523 | 1 | — | 0120-giac-3.js |
| keptValue | 8531 | 11 | — | 0120-giac-3.js |
| applyUnc | 8544 | 1 | — | 0120-giac-3.js |
| settlePM | 8549 | 1 | — | 0120-giac-3.js |
| settleUnc | 8554 | 24 | — | 0120-giac-3.js |
| pmRight | 8595 | 1 | — | 0120-giac-3.js |
| lossKind | 8596 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8611 | 1 | — | 0120-giac-3.js |
| lossFound | 8615 | 18 | — | 0120-giac-3.js |
| settleLoss | 8635 | 35 | — | 0120-giac-3.js |
| lossPreview | 8672 | 6 | — | 0120-giac-3.js |
| decParts | 8680 | 1 | — | 0120-giac-3.js |
| sigDigits | 8682 | 1 | — | 0120-giac-3.js |
| roundSig | 8684 | 1 | — | 0120-giac-3.js |
| decAgree | 8686 | 1 | — | 0120-giac-3.js |
| curPrecision | 8688 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8692 | 1 | — | 0120-giac-3.js |
| ansBack | 8708 | 10 | ansLater | 0120-giac-3.js |
| isSure | 8726 | 1 | — | 0120-giac-3.js |
| bigGet | 8732 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8735 | 1 | — | 0120-giac-3.js |
| bigTried | 8736 | 1 | — | 0120-giac-3.js |
| hpGet | 8737 | 1 | — | 0120-giac-3.js |
| selUnc | 8741 | 5 | — | 0120-giac-3.js |
| lineUsable | 8747 | 1 | — | 0120-giac-3.js |
| refApprox | 8749 | 7 | — | 0120-giac-3.js |
| refineRefs | 8760 | 36 | — | 0120-giac-3.js |
| askExact | 8806 | 8 | — | 0120-giac-3.js |
| askValue | 8814 | 14 | — | 0120-giac-3.js |
| sameAsShown | 8830 | 23 | — | 0120-giac-3.js |
| knowSure | 8855 | 26 | — | 0120-giac-3.js |
| sureRefs | 8882 | 6 | — | 0120-giac-3.js |
| lineAgain | 8893 | 1 | — | 0120-giac-3.js |
| ungrouped | 8894 | 1 | — | 0120-giac-3.js |
| bigExact | 8895 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8936 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8948 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8954 | 4 | — | 0120-giac-3.js |
| insertResult | 8959 | 37 | tapRef | 0120-giac-3.js |
| addTapMark | 8998 | 9 | — | 0120-giac-3.js |
| dropTapMark | 9007 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 9009 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 9015 | 1 | — | 0120-giac-3.js |
| paintTapMark | 9016 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 9024 | 1 | — | 0120-giac-3.js |
| renderHistory | 9032 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 9071 | 6 | — | 0120-giac-3.js |
| drawOlder | 9077 | 17 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 9095 | 1 | — | 0120-giac-3.js |
| prettyExpr | 9099 | 12 | — | 0120-giac-3.js |
| historyItem | 9112 | 61 | — | 0120-giac-3.js |
| fitResultBox | 9175 | 21 | — | 0120-giac-3.js |
| fitMatrices | 9201 | 16 | — | 0120-giac-3.js |
| oneItems | 9224 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 9225 | 1 | — | 0120-giac-3.js |
| oneLineMay | 9226 | 11 | — | 0120-giac-3.js |
| oneLines | 9237 | 14 | — | 0120-giac-3.js |
| edgeFade | 9253 | 6 | — | 0120-giac-3.js |
| fadeSel | 9263 | 1 | — | 0120-giac-3.js |
| fadesIn | 9264 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 9277 | 9 | — | 0120-giac-3.js |
| bindLongPress | 9290 | 27 | — | 0120-giac-3.js |
| placeNumbers | 9321 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 9373 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9374 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9382 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9417 | 1 | — | 0120-giac-3.js |
| historyMenu | 9418 | 93 | — | 0120-giac-3.js |
| functionOfX | 9513 | 8 | — | 0120-giac-3.js |
| outerParens | 9522 | 5 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9537 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9596 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9606 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9618 | 15 | — | 0130-next-steps-and-details-1.js |
| runStep | 9633 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9638 | 12 | — | 0130-next-steps-and-details-1.js |
| formSays | 9651 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9653 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9666 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9669 | 14 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9690 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9696 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9697 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9704 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9734 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9735 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9739 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9757 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9875 | 41 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9923 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 10114 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 10176 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 10211 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 10232 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 11346 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11360 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11363 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11369 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11370 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11387 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11391 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11392 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11404 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11414 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11476 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11516 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11649 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11691 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11698 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11699 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11711 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11712 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11713 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11714 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11720 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11746 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11760 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11767 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11783 | 62 | — | 0150-a-line-of-the.js |
| liveCell | 11852 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11894 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11903 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11912 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11921 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11931 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11947 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11955 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11961 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11977 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11982 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11994 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11995 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11997 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 12000 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 12006 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 12019 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 12020 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 12022 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 12029 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 12050 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 12061 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 12072 | 17 | — | 0150-a-line-of-the.js |
| ownAns | 12093 | 9 | — | 0150-a-line-of-the.js |
| heldFor | 12103 | 6 | — | 0150-a-line-of-the.js |
| memValue | 12113 | 6 | — | 0150-a-line-of-the.js |
| memPut | 12120 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 12128 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 12129 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 12178 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 12182 | 10 | — | 0150-a-line-of-the.js |
| recalcNamed | 12192 | 44 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 12241 | 14 | — | 0150-a-line-of-the.js |
| defAbove | 12259 | 1 | — | 0150-a-line-of-the.js |
| usedNames | 12260 | 1 | — | 0150-a-line-of-the.js |
| namesOf | 12261 | 1 | — | 0150-a-line-of-the.js |
| isFunction | 12262 | 1 | — | 0150-a-line-of-the.js |
| usedInDef | 12265 | 4 | — | 0150-a-line-of-the.js |
| namesAt | 12270 | 6 | — | 0150-a-line-of-the.js |
| namesPast | 12277 | 1 | — | 0150-a-line-of-the.js |
| giveLine | 12280 | 13 | — | 0150-a-line-of-the.js |
| giveNames | 12293 | 1 | — | 0150-a-line-of-the.js |
| namesBack | 12295 | 7 | — | 0150-a-line-of-the.js |
| editDependents | 12306 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 12314 | 25 | — | 0150-a-line-of-the.js |
| isAnsNow | 12342 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 12344 | 14 | — | 0150-a-line-of-the.js |
| redrawEntries | 12358 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 12374 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12408 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12422 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12429 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12430 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12442 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12447 | 161 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12609 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12619 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12637 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12646 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12667 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12673 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12694 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12700 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12710 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12725 | 25 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12758 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12763 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12802 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12832 | 4 | — | 0150-a-line-of-the.js |
| layers | 12836 | 17 | — | 0150-a-line-of-the.js |
| panel | 12855 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12900 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12975 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 13006 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 13023 | 50 | — | 0150-a-line-of-the.js |
| openRates | 13074 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 13104 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 13131 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 13136 | 14 | — | 0160-examples.js |
| runStarter | 13150 | 6 | nextOpts | 0160-examples.js |
| inRadians | 13160 | 1 | — | 0160-examples.js |
| useExample | 13302 | 4 | — | 0160-examples.js |
| openExamples | 13306 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 13342 | 8 | — | 0170-catalogs.js |
| readCatalog | 13357 | 33 | — | 0170-catalogs.js |
| addPrefixed | 13423 | 8 | — | 0170-catalogs.js |
| addCurrencies | 13431 | 7 | — | 0170-catalogs.js |
| catName | 13479 | 1 | — | 0170-catalogs.js |
| openCatalog | 13649 | 67 | — | 0170-catalogs.js |
| localName | 13721 | 8 | — | 0170-catalogs.js |
| catalogRow | 13729 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13769 | 6 | — | 0170-catalogs.js |
| argSep | 13777 | 1 | — | 0170-catalogs.js |
| syntaxText | 13778 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13789 | 4 | — | 0170-catalogs.js |
| useItem | 13793 | 5 | — | 0170-catalogs.js |
| unitText | 13836 | 5 | — | 0170-catalogs.js |
| loadSugData | 13841 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13848 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13876 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13892 | 15 | — | 0170-catalogs.js |
| unitsIn | 13909 | 14 | — | 0170-catalogs.js |
| unitNote | 13923 | 1 | — | 0170-catalogs.js |
| conversionChips | 13963 | 13 | — | 0170-catalogs.js |
| nameChips | 13978 | 40 | — | 0170-catalogs.js |
| unitCategory | 14019 | 4 | — | 0170-catalogs.js |
| showSuggest | 14023 | 11 | — | 0170-catalogs.js |
| applySuggest | 14035 | 22 | — | 0170-catalogs.js |
| ARG_WORDS | 14062 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 14104 | 62 | — | 0170-catalogs.js |
| argContext | 14172 | 18 | — | 0170-catalogs.js |
| updateArgHint | 14190 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 14227 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 14259 | 1 | — | 0180-plot.js |
| topParts | 14261 | 12 | — | 0180-plot.js |
| topEquals | 14274 | 9 | — | 0180-plot.js |
| polarText | 14284 | 1 | — | 0180-plot.js |
| lineItems | 14286 | 28 | — | 0180-plot.js |
| equal2dKey | 14318 | 1 | — | 0180-plot.js |
| equal2dFor | 14319 | 9 | — | 0180-plot.js |
| plotItems | 14328 | 7 | — | 0180-plot.js |
| itemDefines | 14338 | 1 | — | 0180-plot.js |
| boxKind | 14353 | 1 | — | 0180-plot.js |
| tRange | 14355 | 1 | — | 0180-plot.js |
| sampleCurve | 14357 | 28 | — | 0180-plot.js |
| marchCells | 14387 | 48 | — | 0180-plot.js |
| gridAxis | 14435 | 1 | — | 0180-plot.js |
| computeImplicit | 14437 | 50 | — | 0180-plot.js |
| implicitWindow | 14488 | 8 | — | 0180-plot.js |
| shownExpr | 14499 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14511 | 1 | — | 0190-sliders.js |
| fkLetters | 14514 | 4 | — | 0190-sliders.js |
| sliderLetters | 14518 | 10 | — | 0190-sliders.js |
| withSliders | 14529 | 4 | — | 0190-sliders.js |
| sliderOf | 14536 | 9 | — | 0190-sliders.js |
| sliderSet | 14545 | 5 | — | 0190-sliders.js |
| sliderValues | 14550 | 5 | — | 0190-sliders.js |
| sliderShown | 14555 | 1 | — | 0190-sliders.js |
| sliderBox | 14558 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14686 | 22 | — | 0190-sliders.js |
| sliderGif | 14710 | 39 | — | 0190-sliders.js |
| frameWithBand | 14750 | 12 | — | 0190-sliders.js |
| closedCurve | 14764 | 6 | — | 0190-sliders.js |
| selfCrossings | 14776 | 35 | — | 0190-sliders.js |
| crossesItself | 14811 | 40 | — | 0190-sliders.js |
| polarCover | 14860 | 42 | — | 0190-sliders.js |
| overlapShare | 14902 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14942 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14973 | 1 | — | 0190-sliders.js |
| curveValue | 14974 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 14995 | 23 | — | 0190-sliders.js |
| computeCurves | 15018 | 12 | — | 0190-sliders.js |
| curvesBox | 15031 | 8 | — | 0190-sliders.js |
| drawCurves | 15039 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 15059 | 10 | — | 0190-sliders.js |
| openPlot | 15069 | 213 | — | 0190-sliders.js |
| openPlotWith | 15290 | 30 | — | 0190-sliders.js |
| askEngine | 15325 | 4 | — | 0190-sliders.js |
| askNumber | 15334 | 4 | — | 0190-sliders.js |
| askText | 15340 | 1 | — | 0190-sliders.js |
| withoutC | 15344 | 8 | — | 0190-sliders.js |
| applyPending | 15353 | 45 | — | 0190-sliders.js |
| compute | 15398 | 98 | — | 0190-sliders.js |
| autoView | 15496 | 50 | — | 0190-sliders.js |
| ctlRoom | 15547 | 4 | — | 0190-sliders.js |
| withoutRoom | 15552 | 5 | — | 0190-sliders.js |
| gifRoom | 15558 | 5 | — | 0190-sliders.js |
| niceStep | 15563 | 6 | — | 0190-sliders.js |
| fmt | 15570 | 7 | — | 0190-sliders.js |
| gridValues | 15579 | 8 | — | 0190-sliders.js |
| viewOk | 15588 | 4 | — | 0190-sliders.js |
| draw | 15592 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15703 | 27 | — | 0190-sliders.js |
| shortValue | 15732 | 10 | — | 0190-sliders.js |
| zoom | 15742 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15773 | 134 | — | 0190-sliders.js |
| showPoint | 15907 | 22 | — | 0190-sliders.js |
| setItems | 15930 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15962 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 16010 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 16011 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 16016 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 16032 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 16036 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 16037 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 16052 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 16081 | 10 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 16095 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 16120 | 52 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 16182 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 16187 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 16188 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 16190 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 16194 | 10 | — | 0210-integrals-for-lengths-areas.js |
| arcText | 16206 | 13 | — | 0210-integrals-for-lengths-areas.js |
| symText | 16220 | 5 | — | 0210-integrals-for-lengths-areas.js |
| surfaceText | 16226 | 4 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 16235 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 16261 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 16279 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 16303 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 16315 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 16324 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 16327 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 16329 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 16337 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 16357 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 16380 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 16388 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 16390 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 16404 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 16430 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 16432 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 16438 | 15 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16460 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16462 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16482 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16505 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16511 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16518 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16540 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16571 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16577 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16587 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16619 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16639 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16641 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16651 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16669 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16677 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16684 | 14 | — | 0220-only-where-the-functions.js |
| intersectParts | 16701 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16713 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16726 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16728 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16733 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16739 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16740 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16742 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16743 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16750 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16760 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16768 | 51 | — | 0220-only-where-the-functions.js |
| cuspsOf | 16820 | 19 | — | 0220-only-where-the-functions.js |
| arcByValues | 16841 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16846 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16854 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16869 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16901 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 16970 | 65 | — | 0230-area.js |
| syncAreaBox | 17036 | 8 | — | 0230-area.js |
| setAreaOpen | 17046 | 11 | — | 0230-area.js |
| revToggled | 17059 | 11 | — | 0230-area.js |
| revFailed | 17078 | 6 | — | 0230-area.js |
| revLit | 17084 | 1 | — | 0230-area.js |
| revTo3d | 17085 | 25 | — | 0230-area.js |
| revHint | 17112 | 13 | — | 0230-area.js |
| revReady | 17127 | 7 | — | 0230-area.js |
| buildShapes | 17138 | 27 | — | 0230-area.js |
| buildShapes2d | 17165 | 1 | — | 0230-area.js |
| drawShape2d | 17168 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 17180 | 23 | — | 0230-area.js |
| areaG | 17203 | 1 | — | 0230-area.js |
| areaTyped | 17207 | 1 | — | 0230-area.js |
| areaPairChanged | 17208 | 69 | — | 0230-area.js |
| areaEdgeMoved | 17280 | 16 | — | 0230-area.js |
| findCrossings | 17300 | 44 | — | 0230-area.js |
| crossingsOver | 17347 | 12 | — | 0230-area.js |
| short | 17360 | 1 | — | 0230-area.js |
| splitRoots | 17362 | 8 | — | 0230-area.js |
| computeArea | 17373 | 12 | — | 0230-area.js |
| areaNotDrawn | 17386 | 10 | — | 0230-area.js |
| areaKey | 17397 | 4 | — | 0230-area.js |
| showAreaMode | 17401 | 7 | — | 0230-area.js |
| setAreaMode | 17408 | 11 | — | 0230-area.js |
| revealArea | 17420 | 9 | — | 0230-area.js |
| computeAreaOnly | 17430 | 95 | — | 0230-area.js |
| seriesY | 17527 | 11 | — | 0230-area.js |
| drawArea | 17538 | 88 | — | 0230-area.js |
| fmtK | 17627 | 5 | — | 0230-area.js |
| revState | 17633 | 4 | — | 0230-area.js |
| revUndoable | 17637 | 12 | — | 0230-area.js |
| revRestore | 17649 | 7 | — | 0230-area.js |
| revOpen | 17657 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17676 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17677 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17679 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17684 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17696 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17699 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17712 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17727 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17776 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17783 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17790 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17801 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17824 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17845 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17859 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17869 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17873 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 17928 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 17930 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 18076 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 18103 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 18194 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 18340 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 18372 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 18385 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 18401 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 18402 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 18404 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 18416 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 18429 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 18436 | 4 | — | 0240-solids-of-revolution.js |
| radText | 18440 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18451 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18657 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18674 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18840 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18858 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18861 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18885 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18905 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18912 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 18937 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 18950 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 19016 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 19129 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 19164 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 19177 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 19207 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 19229 | 1 | — | 0260-volume.js |
| shapeTo3d | 19231 | 7 | — | 0260-volume.js |
| buildVolume3d | 19238 | 146 | — | 0260-volume.js |
| volumeAuto | 19386 | 10 | — | 0260-volume.js |
| volumeAndSurface | 19398 | 7 | — | 0260-volume.js |
| drawSphere | 19407 | 26 | — | 0260-volume.js |
| clearVolume | 19434 | 8 | — | 0260-volume.js |
| setVolumeShade | 19444 | 15 | — | 0260-volume.js |
| solidNow | 19467 | 7 | — | 0260-volume.js |
| showSolidValues | 19474 | 17 | — | 0260-volume.js |
| solidRefresh | 19492 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19497 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19504 | 30 | — | 0260-volume.js |
| volumeSetup | 19535 | 10 | — | 0260-volume.js |
| realRegion | 19555 | 10 | — | 0260-volume.js |
| findRealRegion | 19565 | 58 | — | 0260-volume.js |
| signChanges | 19624 | 9 | — | 0260-volume.js |
| polar | 19633 | 1 | — | 0260-volume.js |
| regionExpr | 19636 | 6 | — | 0260-volume.js |
| regionNumeric | 19644 | 10 | — | 0260-volume.js |
| regionDigits | 19655 | 1 | — | 0260-volume.js |
| regionExact | 19661 | 1 | — | 0260-volume.js |
| regionIntegral | 19664 | 8 | — | 0260-volume.js |
| aboutValue | 19673 | 1 | — | 0260-volume.js |
| computeVolume | 19676 | 32 | — | 0260-volume.js |
| encOffer | 19711 | 9 | — | 0260-volume.js |
| computeSurface | 19722 | 71 | — | 0260-volume.js |
| encD | 19816 | 1 | — | 0260-volume.js |
| encGrid | 19818 | 5 | — | 0260-volume.js |
| encParts | 19824 | 22 | — | 0260-volume.js |
| encEdge | 19848 | 14 | — | 0260-volume.js |
| nearSimples | 19863 | 12 | — | 0260-volume.js |
| nearSimple | 19875 | 1 | — | 0260-volume.js |
| shiftSq | 19877 | 1 | — | 0260-volume.js |
| encValues | 19879 | 1 | — | 0260-volume.js |
| encRound | 19881 | 39 | — | 0260-volume.js |
| encRect | 19922 | 33 | — | 0260-volume.js |
| encSum | 19957 | 28 | — | 0260-volume.js |
| encNumeric | 19987 | 6 | — | 0260-volume.js |
| encText | 19994 | 12 | — | 0260-volume.js |
| encExpr | 20008 | 13 | — | 0260-volume.js |
| encIntegral | 20023 | 20 | — | 0260-volume.js |
| encRegion | 20046 | 34 | — | 0260-volume.js |
| computeEnclosed | 20081 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 20171 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 20172 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 20185 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 20197 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 20218 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 20220 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 20320 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 20393 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 20410 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 20410 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 20412 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 20420 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 20435 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 20443 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20449 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20484 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20494 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20506 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20590 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20596 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20605 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20684 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20686 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20695 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20720 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20751 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20817 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20837 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20850 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20861 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20862 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20868 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20926 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 20927 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 20927 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 20928 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 20929 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 20930 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 20931 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 20968 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 20982 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 20983 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 20989 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 21013 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 21022 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 21057 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 21064 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 21067 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 21074 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 21092 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 21099 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 21127 | 6 | — | 0290-3d-plot-1.js |
| hexRgb | 21133 | 1 | — | 0290-3d-plot-1.js |
| build3d | 21134 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 21324 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 21337 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 21387 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 21395 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 21411 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21445 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21463 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21464 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21471 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21477 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21489 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21494 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21509 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21528 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21549 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21599 | 10 | — | 0290-3d-plot-1.js |
| labText | 21610 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21613 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21614 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21625 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21640 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21645 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21664 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21679 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21708 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21710 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21712 | 1 | — | 0290-3d-plot-1.js |
| digits | 21714 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21724 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21728 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21735 | 29 | — | 0290-3d-plot-1.js |
| digText | 21765 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21774 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21776 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21778 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21782 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21794 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21874 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21883 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21899 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21906 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 22079 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 22106 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 22135 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 22156 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 22168 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 22181 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 22194 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 22252 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 22255 | 12 | — | 0290-3d-plot-1.js |
| specRims | 22284 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 22362 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 22393 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 22434 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22479 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22486 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22492 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22501 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22506 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22512 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22513 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22514 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22518 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22519 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22520 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22528 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22580 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22604 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22661 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22691 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22724 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22748 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22755 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22814 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22821 | 177 | — | 0300-3d-plot-2.js |
| matLook | 23032 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 23051 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 23094 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 23097 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 23098 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 23100 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 23104 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 23110 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 23225 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 23274 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 23294 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 23429 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23442 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23499 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23620 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23785 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23828 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 24029 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 24050 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 24052 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 24063 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 24082 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 24113 | 1 | — | 0310-3d-plot-3.js |
| pp | 24115 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 24118 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 24125 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 24135 | 5 | — | 0310-3d-plot-3.js |
| earClip | 24142 | 32 | — | 0310-3d-plot-3.js |
| revolve | 24180 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 24220 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 24228 | 5 | — | 0310-3d-plot-3.js |
| extrude | 24235 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 24265 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 24267 | 5 | — | 0310-3d-plot-3.js |
| headPts | 24274 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 24291 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 24305 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 24380 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24495 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24565 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24594 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24647 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24672 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24731 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24743 | 251 | — | 0310-3d-plot-3.js |
| modelData | 24995 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 24999 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25786 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25799 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25820 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25851 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 26071 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 26072 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 26074 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 26083 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 26084 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 26086 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 26089 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 26090 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 26096 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 26107 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 26108 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 26121 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 26154 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 26168 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 26188 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 26211 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 26235 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 26255 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 26272 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 26277 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 26283 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 26297 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 26298 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 26315 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 26341 | 11 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 26355 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 26379 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 26392 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 26419 | 534 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 26963 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 26969 | 1 | — | 0340-solid-from-a-profile.js |
| pfRises | 26973 | 1 | — | 0340-solid-from-a-profile.js |
| pfDec | 26974 | 1 | — | 0340-solid-from-a-profile.js |
| pfFrom | 26975 | 5 | — | 0340-solid-from-a-profile.js |
| pfPoints | 26981 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 27000 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 27058 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 27062 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 27068 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 27076 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 27089 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 27294 | 50 | sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 27351 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 27354 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 27357 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 27358 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 27359 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 27385 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 27392 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 27404 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 27413 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 27433 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27456 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27462 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27466 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27485 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27523 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27567 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27601 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27603 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27604 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27610 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27612 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27624 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27637 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27649 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27660 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27679 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27692 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27714 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27721 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27733 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27738 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27783 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27811 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27826 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27874 | 247 | — | 0370-volume-from-measured-values.js |
| showSphere | 28122 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 28147 | 14 | — | 0380-user-definitions.js |
| noteNames | 28162 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 28181 | 8 | — | 0380-user-definitions.js |
| noArgument | 28190 | 1 | — | 0380-user-definitions.js |
| savedForm | 28192 | 5 | — | 0380-user-definitions.js |
| defineAgain | 28197 | 30 | — | 0380-user-definitions.js |
| renameDef | 28231 | 9 | — | 0380-user-definitions.js |
| keepSaved | 28242 | 5 | — | 0380-user-definitions.js |
| defsNow | 28280 | 4 | — | 0380-user-definitions.js |
| definitionBack | 28286 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 28302 | 1 | — | 0380-user-definitions.js |
| openDefs | 28303 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 28458 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 28466 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 28485 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28513 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28523 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28524 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 28533 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 28544 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 28554 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 28598 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28619 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28631 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28644 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28657 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28658 | 28 | — | 0400-history-search-selection.js |
| selKey | 28691 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28692 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28716 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28741 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28749 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28778 | 6 | — | 0400-history-search-selection.js |
| sameUnit | 28785 | 12 | — | 0400-history-search-selection.js |
| numbersOf | 28799 | 15 | — | 0400-history-search-selection.js |
| selMore | 28814 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 28887 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28892 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 28904 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 28905 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 28921 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 28930 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 28960 | 12 | — | 0410-memory-keys.js |
| memDecimal | 28974 | 7 | — | 0410-memory-keys.js |
| showMemory | 28981 | 12 | — | 0410-memory-keys.js |
| memOp | 28999 | 19 | memory | 0410-memory-keys.js |
| unitNow | 29019 | 1 | — | 0410-memory-keys.js |
| memRecall | 29028 | 3 | — | 0410-memory-keys.js |
| memAdd | 29033 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_231 | 29103 | 15 | — | 0420-what-is-new.js |
| NEWS_23 | 29118 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 29135 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 29140 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 29157 | 9 | — | 0420-what-is-new.js |
| newsOlder | 29167 | 5 | — | 0420-what-is-new.js |
| CARDS | 29174 | 7 | — | 0420-what-is-new.js |
| tryTextbook | 29182 | 5 | — | 0420-what-is-new.js |
| closeNews | 29189 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 29190 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 29234 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 29257 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 29258 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 29261 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 29272 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 29274 | 4 | — | 0430-display-digits-per-screen.js |
| deviceRegion | 29302 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 29308 | 7 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 29316 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 29321 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 29330 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 29380 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 29382 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 29398 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 29408 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 29418 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 29426 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 29428 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 29449 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 29471 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 29489 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 29498 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 29515 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 29518 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 29524 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 29533 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 29543 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 29554 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29579 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29583 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29590 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29611 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29612 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29626 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29632 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29638 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29653 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29757 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29764 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 29792 | 4 | — | 0440-everyday-calculations.js |
| readBox | 29798 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 29807 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 29814 | 4 | — | 0440-everyday-calculations.js |
| monthsOf | 29821 | 1 | — | 0440-everyday-calculations.js |
| decOf | 29827 | 3 | — | 0440-everyday-calculations.js |
| decShown | 29832 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 29837 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 29838 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 29839 | 7 | — | 0440-everyday-calculations.js |
| numBox | 29848 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 29853 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 29864 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 29871 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 29895 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 29898 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 29915 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 29946 | 1 | — | 0440-everyday-calculations.js |
| taxRates | 29956 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 29961 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 29964 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 29967 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 29971 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 29982 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 30001 | 220 | — | 0440-everyday-calculations.js |
| showTable | 30223 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 30240 | 1 | — | 0440-everyday-calculations.js |
| csvText | 30242 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 30250 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 30254 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 30261 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 30270 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 30277 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 30284 | 14 | — | 0440-everyday-calculations.js |
| ROUNDING | 30307 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 30308 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 30312 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 30324 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 30338 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 30400 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 30433 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 30520 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 30533 | 32 | — | 0440-everyday-calculations.js |
| fxOf | 30570 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 30572 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30574 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30577 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30584 | 1 | — | 0440-everyday-calculations.js |
| grown | 30587 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30589 | 76 | — | 0440-everyday-calculations.js |
| yearLabel | 30668 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30670 | 33 | — | 0440-everyday-calculations.js |
| investLine | 30709 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 30716 | 1 | — | 0445-everyday-calculations-2.js |
| money | 30718 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 30719 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 30721 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 30721 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 30723 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 30725 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 30728 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 30732 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 30732 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 30734 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 30735 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 30736 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 30738 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 30740 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 30753 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 30757 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 30758 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 30762 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 30821 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 30831 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 30841 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 30939 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 31013 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 31062 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 31139 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 31183 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 31193 | 56 | — | 0445-everyday-calculations-2.js |
| eraOf | 31253 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 31260 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 31262 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 31282 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 31283 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 31284 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 31286 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 31289 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 31290 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 31336 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 31351 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 31355 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 31361 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 31367 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 31414 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 31430 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 31432 | 5 | — | 0460-statistics-1.js |
| statNum | 31438 | 12 | — | 0460-statistics-1.js |
| statNumAll | 31453 | 5 | — | 0460-statistics-1.js |
| statVal | 31462 | 4 | — | 0460-statistics-1.js |
| statPlain | 31474 | 3 | — | 0460-statistics-1.js |
| statTextTo | 31485 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 31497 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 31509 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 31522 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 31529 | 4 | — | 0460-statistics-1.js |
| statMedian | 31539 | 1 | — | 0460-statistics-1.js |
| statSum | 31543 | 5 | — | 0460-statistics-1.js |
| statOne | 31549 | 17 | — | 0460-statistics-1.js |
| allSame | 31569 | 1 | — | 0460-statistics-1.js |
| statLine | 31572 | 17 | — | 0460-statistics-1.js |
| statR2 | 31591 | 10 | — | 0460-statistics-1.js |
| statModels | 31602 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 31719 | 5 | — | 0460-statistics-1.js |
| noteAmount | 31733 | 1 | — | 0460-statistics-1.js |
| notePut | 31734 | 1 | — | 0460-statistics-1.js |
| noteSum | 31735 | 1 | — | 0460-statistics-1.js |
| cellPut | 31738 | 1 | — | 0460-statistics-1.js |
| cellSum | 31739 | 1 | — | 0460-statistics-1.js |
| noteExpand | 31740 | 21 | — | 0460-statistics-1.js |
| slipKey | 31789 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 31791 | 155 | — | 0460-statistics-1.js |
| importDecode | 31963 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 31981 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 32002 | 7 | — | 0460-statistics-1.js |
| importParse | 32010 | 33 | — | 0460-statistics-1.js |
| importFailText | 32043 | 12 | — | 0460-statistics-1.js |
| messageSheet | 32057 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 32072 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 32148 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 32172 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 32178 | 2 | — | 0460-statistics-1.js |
| noteWord | 32182 | 1 | — | 0460-statistics-1.js |
| noteUses | 32184 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 32198 | 685 | statImport | 0460-statistics-1.js |
| statLgamma | 32888 | 9 | — | 0470-statistics-2.js |
| DISTS | 32898 | 7 | — | 0470-statistics-2.js |
| distCheck | 32907 | 7 | — | 0470-statistics-2.js |
| distPdf | 32915 | 14 | — | 0470-statistics-2.js |
| distMoments | 32950 | 7 | — | 0470-statistics-2.js |
| distRange | 32957 | 8 | — | 0470-statistics-2.js |
| distExpr | 32971 | 14 | — | 0470-statistics-2.js |
| chisqQuantile | 32986 | 12 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 33006 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 33049 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 33077 | 15 | — | 0470-statistics-2.js |
| niceTicks | 33093 | 8 | — | 0470-statistics-2.js |
| tickNum | 33101 | 1 | — | 0470-statistics-2.js |
| binStep | 33105 | 10 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 33116 | 1 | — | 0470-statistics-2.js |
| fitLocked | 33118 | 1 | — | 0470-statistics-2.js |
| statsNow | 33124 | 1 | — | 0470-statistics-2.js |
| statsWith | 33131 | 7 | — | 0470-statistics-2.js |
| statOneDec | 33143 | 20 | — | 0470-statistics-2.js |
| statSqrt | 33166 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 33180 | 750 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 33934 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 33940 | 5 | — | 0470-statistics-2.js |
| unitKind | 33958 | 1 | — | 0470-statistics-2.js |
| convUnits | 33961 | 1 | — | 0470-statistics-2.js |
| unitShort | 33963 | 1 | — | 0470-statistics-2.js |
| unitName | 33965 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 33967 | 1 | — | 0470-statistics-2.js |
| unitKindName | 33968 | 1 | — | 0470-statistics-2.js |
| unitGroup | 33970 | 1 | — | 0470-statistics-2.js |
| unitBeside | 33972 | 4 | — | 0470-statistics-2.js |
| plainText | 33982 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 33984 | 6 | — | 0470-statistics-2.js |
| currencySign | 33991 | 6 | — | 0470-statistics-2.js |
| currencyOtherSigns | 33998 | 5 | — | 0470-statistics-2.js |
| unitFlag | 34004 | 1 | — | 0470-statistics-2.js |
| usualUnits | 34006 | 2 | — | 0470-statistics-2.js |
| lastUnits | 34009 | 1 | — | 0470-statistics-2.js |
| unitParts | 34011 | 13 | — | 0470-statistics-2.js |
| unitWords | 34025 | 1 | — | 0470-statistics-2.js |
| unitFind | 34027 | 21 | — | 0470-statistics-2.js |
| pickUnit | 34049 | 33 | — | 0470-statistics-2.js |
| openConverter | 34084 | 5 | — | 0470-statistics-2.js |
| convertPane | 34096 | 6 | — | 0470-statistics-2.js |
| buildConverter | 34103 | 258 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolMatches | 34565 | 6 | — | 0480-tools-1.js |
| toolTexts | 34576 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 34589 | 1 | — | 0480-tools-1.js |
| loadIT0 | 34598 | 4 | — | 0480-tools-1.js |
| toolMoment | 34607 | 1 | — | 0480-tools-1.js |
| toolCopy | 34608 | 1 | — | 0480-tools-1.js |
| toolKeep | 34609 | 1 | — | 0480-tools-1.js |
| toolMemo | 34611 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 34612 | 1 | — | 0480-tools-1.js |
| itApi | 34613 | 8 | — | 0480-tools-1.js |
| loadCAD | 34622 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 34628 | 4 | — | 0480-tools-1.js |
| cadApi | 34632 | 12 | — | 0480-tools-1.js |
| openCAD | 34644 | 4 | — | 0480-tools-1.js |
| pickCad | 34650 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 34675 | 8 | — | 0480-tools-1.js |
| cadArrived | 34683 | 26 | — | 0480-tools-1.js |
| loadAR | 34710 | 1 | — | 0480-tools-1.js |
| loadAR0 | 34713 | 4 | — | 0480-tools-1.js |
| arApi | 34719 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 34726 | 3 | — | 0480-tools-1.js |
| loadTech | 34732 | 4 | — | 0480-tools-1.js |
| jsonOf | 34736 | 1 | — | 0480-tools-1.js |
| techApi | 34737 | 23 | — | 0480-tools-1.js |
| openTech | 34760 | 3 | — | 0480-tools-1.js |
| openToolLine | 34764 | 1 | — | 0480-tools-1.js |
| itKindOf | 34769 | 17 | — | 0480-tools-1.js |
| itWork | 34786 | 4 | — | 0480-tools-1.js |
| itPreview | 34791 | 8 | — | 0480-tools-1.js |
| itCommit | 34800 | 13 | — | 0480-tools-1.js |
| updateItBand | 34816 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 34832 | 3 | — | 0480-tools-1.js |
| useTool | 34835 | 12 | — | 0480-tools-1.js |
| toolRow | 34847 | 5 | — | 0480-tools-1.js |
| openTools | 34853 | 59 | — | 0480-tools-1.js |
| PH_CATS | 34921 | 2 | — | 0480-tools-1.js |
| PV | 34924 | 23 | — | 0480-tools-1.js |
| PHYS | 34949 | 146 | — | 0480-tools-1.js |
| typedSig | 35097 | 8 | — | 0480-tools-1.js |
| sigRound | 35109 | 17 | — | 0480-tools-1.js |
| unitShow | 35127 | 1 | — | 0480-tools-1.js |
| supNum | 35128 | 1 | — | 0480-tools-1.js |
| unitDim | 35131 | 8 | — | 0480-tools-1.js |
| closedExpr | 35142 | 1 | — | 0480-tools-1.js |
| physValue | 35143 | 16 | — | 0480-tools-1.js |
| physParse | 35160 | 6 | — | 0480-tools-1.js |
| physAsk | 35179 | 1 | — | 0480-tools-1.js |
| physGate | 35181 | 21 | — | 0480-tools-1.js |
| physSolve | 35202 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 35254 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 35451 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 35452 | 1 | — | 0480-tools-1.js |
| prRng | 35455 | 5 | — | 0480-tools-1.js |
| prGcd | 35460 | 1 | — | 0480-tools-1.js |
| prQ | 35461 | 1 | — | 0480-tools-1.js |
| prQtext | 35462 | 1 | — | 0480-tools-1.js |
| prPoly | 35465 | 9 | — | 0480-tools-1.js |
| prMake | 35475 | 75 | — | 0480-tools-1.js |
| prSteps | 35551 | 1 | — | 0480-tools-1.js |
| prAsk | 35552 | 6 | — | 0480-tools-1.js |
| prAnswer | 35559 | 8 | — | 0480-tools-1.js |
| prParts | 35568 | 7 | — | 0480-tools-1.js |
| prJudge | 35576 | 23 | — | 0480-tools-1.js |
| prHint | 35600 | 11 | — | 0480-tools-1.js |
| prRedo | 35611 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 35612 | 1 | — | 0480-tools-1.js |
| prRedoDel | 35613 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 35617 | 2 | — | 0480-tools-1.js |
| prIsIT | 35619 | 1 | — | 0480-tools-1.js |
| prSub | 35620 | 1 | — | 0480-tools-1.js |
| prGroup4 | 35621 | 1 | — | 0480-tools-1.js |
| prMakeIT | 35622 | 76 | — | 0480-tools-1.js |
| prAskIT | 35698 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 35724 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 35736 | 18 | — | 0480-tools-1.js |
| prHintIT | 35755 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 35783 | 32 | — | 0480-tools-1.js |
| itGoName | 35931 | 6 | — | 0490-tools-2.js |
| itGo | 35937 | 4 | — | 0490-tools-2.js |
| itIndexInto | 35942 | 23 | — | 0490-tools-2.js |
| openITIndex | 35965 | 12 | — | 0490-tools-2.js |
| prPrintPage | 35979 | 13 | — | 0490-tools-2.js |
| prPrint | 35992 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 36002 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 36112 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 36196 | 1 | — | 0490-tools-2.js |
| cardOf | 36205 | 1 | — | 0490-tools-2.js |
| levelName | 36206 | 1 | — | 0490-tools-2.js |
| openLearn | 36207 | 31 | — | 0490-tools-2.js |
| cardGraph | 36239 | 37 | — | 0490-tools-2.js |
| cardExample | 36280 | 18 | — | 0490-tools-2.js |
| cardSection | 36298 | 1 | — | 0490-tools-2.js |
| symLearned | 36315 | 1 | — | 0490-tools-2.js |
| symDictInto | 36316 | 25 | — | 0490-tools-2.js |
| symExample | 36345 | 7 | — | 0490-tools-2.js |
| symSlider | 36353 | 28 | — | 0490-tools-2.js |
| openSymCard | 36382 | 25 | — | 0490-tools-2.js |
| openSymPractice | 36409 | 33 | — | 0490-tools-2.js |
| openCard | 36443 | 35 | — | 0490-tools-2.js |
| autoArgs | 36479 | 1 | — | 0490-tools-2.js |
| openAutoCard | 36480 | 27 | — | 0490-tools-2.js |
| keyWhere | 36511 | 8 | — | 0490-tools-2.js |
| howShown | 36519 | 1 | — | 0490-tools-2.js |
| howGo | 36520 | 1 | — | 0490-tools-2.js |
| howRow | 36521 | 9 | — | 0490-tools-2.js |
| cardForLine | 36531 | 24 | — | 0490-tools-2.js |
| cardKeys | 36556 | 1 | — | 0490-tools-2.js |
| cardHow | 36561 | 7 | — | 0490-tools-2.js |
| lsE | 36569 | 1 | — | 0490-tools-2.js |
| lsS | 36570 | 1 | — | 0490-tools-2.js |
| ownText | 36572 | 1 | — | 0490-tools-2.js |
| lessonFill | 36583 | 10 | — | 0490-tools-2.js |
| prHow | 36595 | 1 | — | 0490-tools-2.js |
| unitSheet | 36598 | 10 | — | 0490-tools-2.js |
| newestLine | 36611 | 1 | — | 0490-tools-2.js |
| openToolId | 36612 | 1 | — | 0490-tools-2.js |
| open3dTry | 36621 | 7 | — | 0490-tools-2.js |
| needLine | 36628 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 36629 | 36 | — | 0490-tools-2.js |
| openAppCard | 36665 | 9 | — | 0490-tools-2.js |
| ownFormulas | 36684 | 4 | — | 0490-tools-2.js |
| openAreaTool | 36689 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 36697 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 36709 | 8 | — | 0500-lists.js |
| openLists | 36717 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 36741 | 2 | — | 0510-result-actions.js |
| copyActs | 36743 | 1 | — | 0510-result-actions.js |
| valueSheet | 36744 | 6 | — | 0510-result-actions.js |
| resultSheet | 36758 | 11 | — | 0510-result-actions.js |
| shownToEngine | 36771 | 7 | — | 0510-result-actions.js |
| keepResult | 36786 | 8 | — | 0510-result-actions.js |
| keepResultLine | 36796 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 36972 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 37180 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 37222 | 1 | — | 0520-settings.js |
| updateChips | 37223 | 12 | — | 0520-settings.js |
| fitBar | 37243 | 6 | — | 0520-settings.js |
| fitEntry | 37268 | 28 | — | 0520-settings.js |
| fieldInSight | 37298 | 6 | — | 0520-settings.js |
| setPrecisionNow | 37308 | 10 | — | 0520-settings.js |
| precisionOther | 37319 | 6 | — | 0520-settings.js |
| cycle | 37325 | 7 | — | 0520-settings.js |
| quickNow | 37336 | 1 | — | 0520-settings.js |
| quickSheet | 37337 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 37359 | 6 | — | 0520-settings.js |
| saveSettings | 37370 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 37388 | 5 | — | 0530-about.js |
| shareApp | 37394 | 6 | — | 0530-about.js |
| sendFeedback | 37402 | 9 | — | 0530-about.js |
| openAbout | 37411 | 53 | — | 0530-about.js |
| loadLicenses | 37465 | 10 | — | 0530-about.js |
| openLicenses | 37475 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 37504 | 1 | — | 0540-pro.js |
| proPrompt | 37510 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 37547 | 5 | — | 0540-pro.js |
| openTerms | 37555 | 1 | — | 0540-pro.js |
| cautionLine | 37561 | 4 | — | 0540-pro.js |
| joinSentences | 37566 | 4 | — | 0540-pro.js |
| PRO_FIXED | 37571 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 37583 | 1 | — | 0540-pro.js |
| PRO_LINE | 37585 | 24 | — | 0540-pro.js |
| PRO_INFO | 37610 | 32 | — | 0540-pro.js |
| proFeatures | 37646 | 7 | — | 0540-pro.js |
| proIco | 37676 | 6 | — | 0540-pro.js |
| freeFeatures | 37683 | 6 | — | 0540-pro.js |
| openPro | 37689 | 7 | — | 0540-pro.js |
| proStrip | 37700 | 18 | — | 0540-pro.js |
| fillPro | 37718 | 78 | — | 0540-pro.js |
| buyPro | 37796 | 4 | — | 0540-pro.js |
| restorePro | 37800 | 5 | — | 0540-pro.js |
| proChanged | 37806 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 37822 | 30 | — | 0550-export.js |
| plainNumber | 37857 | 4 | — | 0550-export.js |
| clearHistImport | 37869 | 4 | histImport | 0550-export.js |
| importHistory | 37873 | 6 | histImport | 0550-export.js |
| csvContext | 37894 | 6 | — | 0550-export.js |
| readContext | 37900 | 13 | — | 0550-export.js |
| mapSnapshot | 37913 | 1 | — | 0550-export.js |
| fitFormOk | 37918 | 1 | — | 0550-export.js |
| histArith | 37919 | 1 | — | 0550-export.js |
| histValueOk | 37920 | 1 | — | 0550-export.js |
| saysExact | 37923 | 1 | — | 0550-export.js |
| keptValueOk | 37924 | 1 | — | 0550-export.js |
| histDec | 37932 | 1 | — | 0550-export.js |
| histKindCell | 37940 | 1 | — | 0550-export.js |
| histValueCell | 37948 | 1 | — | 0550-export.js |
| histSolFits | 37951 | 9 | — | 0550-export.js |
| histValueFits | 37963 | 21 | — | 0550-export.js |
| histToolFromFile | 37988 | 15 | — | 0550-export.js |
| exprForm | 38007 | 1 | — | 0550-export.js |
| histKeyExpr | 38008 | 1 | — | 0550-export.js |
| histFromComma | 38010 | 7 | — | 0550-export.js |
| histFromFile | 38021 | 6 | — | 0550-export.js |
| histExprFromFile | 38030 | 4 | — | 0550-export.js |
| histMinute | 38036 | 1 | — | 0550-export.js |
| histFileSame | 38049 | 23 | — | 0550-export.js |
| histAnswerKey | 38075 | 6 | — | 0550-export.js |
| histSameLine | 38084 | 2 | — | 0550-export.js |
| renumberRead | 38090 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 38105 | 6 | — | 0550-export.js |
| parseHistoryFile | 38112 | 98 | — | 0550-export.js |
| histCsvKey | 38235 | 1 | — | 0550-export.js |
| readHistoryFile | 38244 | 85 | histPinned | 0550-export.js |
| historyFileText | 38333 | 1 | — | 0550-export.js |
| exportHistory | 38336 | 18 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 38360 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 38365 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 38373 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 38383 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 38389 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 38398 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 38416 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 38446 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 38469 | 7 | — | 0560-quick-ways-into-the.js |
| saveText | 38481 | 11 | savingWhat | 0560-quick-ways-into-the.js |
| fileSaved | 38492 | 15 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 38530 | 7 | — | 0570-back-pause.js |
| resetKeys | 38541 | 5 | — | 0570-back-pause.js |
| resetSheet | 38546 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 38571 | 12 | — | 0570-back-pause.js |
| undoReady | 38585 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 38589 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 38591 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 38594 | 7 | — | 0570-back-pause.js |
| resetAll | 38601 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 38631 | 5 | — | 0570-back-pause.js |
| putBackDefs | 38640 | 23 | — | 0570-back-pause.js |
| defsOf | 38663 | 1 | — | 0570-back-pause.js |
| namesGone | 38665 | 10 | — | 0570-back-pause.js |
| putBackLater | 38678 | 7 | — | 0570-back-pause.js |
| lostSheet | 38687 | 10 | — | 0570-back-pause.js |
| resetUndo | 38697 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 38758 | 7 | — | 0570-back-pause.js |
| backupPartOf | 38767 | 4 | — | 0570-back-pause.js |
| plainObj | 38771 | 1 | — | 0570-back-pause.js |
| keptInner | 38773 | 1 | — | 0570-back-pause.js |
| nameOk | 38775 | 1 | — | 0570-back-pause.js |
| textOk | 38776 | 1 | — | 0570-back-pause.js |
| defVarOk | 38777 | 1 | — | 0570-back-pause.js |
| defFuncOk | 38778 | 1 | — | 0570-back-pause.js |
| symIdsOk | 38781 | 2 | — | 0570-back-pause.js |
| backupValue | 38784 | 57 | — | 0570-back-pause.js |
| backupCheck | 38844 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 38893 | 4 | — | 0570-back-pause.js |
| utf8Size | 38918 | 10 | — | 0570-back-pause.js |
| megabytes | 38928 | 1 | — | 0570-back-pause.js |
| groupedInt | 38929 | 1 | — | 0570-back-pause.js |
| backupOver | 38931 | 35 | — | 0570-back-pause.js |
| backupData | 38967 | 24 | — | 0570-back-pause.js |
| backupExport | 38991 | 31 | — | 0570-back-pause.js |
| backupSaved | 39023 | 12 | — | 0570-back-pause.js |
| backupImportPick | 39037 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 39055 | 13 | — | 0570-back-pause.js |
| backupArrived | 39069 | 7 | — | 0570-back-pause.js |
| backupSheet | 39077 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 39107 | 1 | — | 0570-back-pause.js |
| defineEach | 39109 | 13 | — | 0570-back-pause.js |
| backupApply | 39122 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 39173 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 39174 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 39207 | 3 | — | 0580-boot.js |
| activeSkin | 39210 | 1 | — | 0580-boot.js |
| skinFace | 39212 | 6 | — | 0580-boot.js |
| openSettingAt | 39219 | 8 | — | 0580-boot.js |
| openThemes | 39228 | 5 | — | 0580-boot.js |
| closeSkinTip | 39238 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 39239 | 21 | skinTip | 0580-boot.js |
| tellBars | 39263 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 39273 | 7 | — | 0580-boot.js |
| addKeyHint | 39281 | 4 | — | 0580-boot.js |
| syncKeyHints | 39285 | 6 | — | 0580-boot.js |
| fitKeyHints | 39293 | 13 | — | 0580-boot.js |
| applyTheme | 39307 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 39338 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 39363 | 19 | — | 0580-boot.js |
| chooseLanguage | 39385 | 5 | — | 0580-boot.js |
| langAutoLabel | 39391 | 5 | — | 0580-boot.js |
| langAutoNote | 39396 | 1 | — | 0580-boot.js |
| setLanguage | 39397 | 27 | — | 0580-boot.js |
| laterScript | 39453 | 23 | — | 0580-boot.js |
| holdTaps | 39478 | 18 | — | 0580-boot.js |
| readKatex | 39497 | 19 | — | 0580-boot.js |
| wordsMoved | 39520 | 7 | — | 0580-boot.js |
| afterStart | 39527 | 1 | — | 0580-boot.js |
| boot | 39528 | 34 | — | 0580-boot.js |
| startEngine | 39564 | 1 | engineTry | 0580-boot.js |
| tryEngine | 39566 | 46 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
| bootInTwo | 39612 | 7 | — | 0580-boot.js |
