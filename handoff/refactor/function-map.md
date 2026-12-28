# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 39,429、ページの関数の一番上の関数 1,808、共有の変数（let）123。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 24818 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 33008 | 750 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 32026 | 685 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 26238 | 534 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5794 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 33931 | 258 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| modelOverlay | 24562 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 27693 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 29829 | 220 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 14888 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 36789 | 208 | settings | 0520-settings.js |
| curveSolidShape | 18270 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 26908 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23647 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9768 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 20953 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 35080 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22640 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21725 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18493 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 12292 | 161 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| liquidMesh | 23439 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 31619 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 28122 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 19057 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 34775 | 146 | tools | 0480-tools-1.js |
| revShells | 17749 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 18013 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5090 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15592 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12462 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1905 | 7 | 10 | addToolLine, commitWork, keepResultLine, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2900 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| histNo | 1726 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11510 | 40 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1912 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2405 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 28303 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8883 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2867 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 28416 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 31898 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1909 | 58 | 2 | keepLine, releaseKept |
| histSel | 1886 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1914 | 8 | 2 | liveCell, liveCellOff |
| page | 2196 | 8 | 2 | setPage, settingsChanged |
| sugData | 13630 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1888 | 5 | 2 | memAdd, memOp |
| backupTip | 38989 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1886 | 4 | 2 | closeNews, showNews |
| fromBand | 1915 | 4 | 2 | hideFromBand, showFromBand |
| committing | 5716 | 4 | 2 | commit, commitWork |
| stopping | 5716 | 4 | 2 | commit, commitWork |
| ansLater | 581 | 3 | 2 | ansAgain, ansBack |
| skinTip | 39054 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 352 | 2 | 2 | hideToast, toast |
| histQuery | 1886 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1914 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1985 | 2 | 2 | autoFold, foldKeys |
| refitT | 881 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 965 | 1 | 2 | openSettings, saveSettings |
| livePending | 1913 | 1 | 2 | exprChanged, showPreview |
| previewAgain | 3630 | 1 | 2 | runPreview, stopPreview |
| commitWaiting | 5716 | 1 | 2 | commitWork, startEngine |
| nextOpts | 12951 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13630 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 37683 | 1 | 2 | clearHistImport, importHistory |
| savingWhat | 38297 | 1 | 2 | fileSaved, saveText |
| S | 930 | 81 | 1 | openSettings |
| NF | 997 | 46 | 1 | applyNumFmt |
| commaMode | 997 | 30 | 1 | applyNumFmt |
| engineReady | 3630 | 12 | 1 | startEngine |
| ansNos | 1744 | 10 | 1 | setAnsNos |
| PRO | 1284 | 6 | 1 | proChanged |
| dualKeys | 2405 | 6 | 1 | applyDualKeys |
| keysFolded | 2449 | 6 | 1 | foldKeys |
| rpnKeys | 2360 | 5 | 1 | buildKeypad |
| histTouching | 1928 | 4 | 1 | histTouchEnd |
| digitsSeen | 29245 | 4 | 1 | digitsMark |
| histReveal | 1918 | 3 | 1 | revealHistLine |
| pinch | 2045 | 3 | 1 | bindPinch |
| engineName | 37195 | 3 | 1 | startEngine |
| ansFromPage | 591 | 2 | 1 | setAnsFromPage |
| liveRes | 1913 | 2 | 1 | showPreview |
| progEl | 2577 | 2 | 1 | progBand |
| rpnEl | 2777 | 2 | 1 | rpnPaint |
| previewTimer | 3630 | 2 | 1 | exprChanged |
| busyTimer | 5716 | 2 | 1 | commitWork |
| flashTimer | 6087 | 2 | 1 | flashRecorded |
| iRad | 16003 | 2 | 1 | computeCurveSolid |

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
| setAnsFromPage | 597 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 859 | 1 | — | 0040-settings.js |
| clampText | 860 | 1 | — | 0040-settings.js |
| textFactor | 861 | 1 | — | 0040-settings.js |
| textScale | 862 | 1 | — | 0040-settings.js |
| histScale | 863 | 1 | — | 0040-settings.js |
| wrapMode | 871 | 1 | — | 0040-settings.js |
| wrapChars | 872 | 1 | — | 0040-settings.js |
| applyWrap | 873 | 5 | — | 0040-settings.js |
| applyTextSize | 882 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 898 | 5 | refitT | 0040-settings.js |
| setTextFactor | 905 | 8 | — | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 979 | 4 | — | 0050-number-format.js |
| localeFormat | 986 | 11 | — | 0050-number-format.js |
| groupLike | 1004 | 14 | — | 0050-number-format.js |
| applyNumFmt | 1019 | 6 | NF, commaMode | 0050-number-format.js |
| mapSeps | 1059 | 14 | — | 0050-number-format.js |
| isDigit | 1073 | 1 | — | 0050-number-format.js |
| ungroupDots | 1079 | 5 | — | 0050-number-format.js |
| unApart | 1087 | 1 | — | 0050-number-format.js |
| toInternal | 1088 | 12 | — | 0050-number-format.js |
| basedPoint | 1101 | 1 | — | 0050-number-format.js |
| toDisplay | 1106 | 1 | — | 0050-number-format.js |
| answerDisplay | 1108 | 1 | — | 0050-number-format.js |
| withSigns | 1109 | 7 | — | 0050-number-format.js |
| displayed | 1116 | 8 | — | 0050-number-format.js |
| mathSource | 1141 | 13 | — | 0050-number-format.js |
| commaMath | 1155 | 17 | — | 0050-number-format.js |
| decSign | 1173 | 1 | — | 0050-number-format.js |
| digitSpaces | 1185 | 27 | — | 0050-number-format.js |
| groupedRun | 1215 | 11 | — | 0050-number-format.js |
| barsProblem | 1229 | 5 | — | 0050-number-format.js |
| formatProblem | 1235 | 37 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1285 | 8 | — | 0060-pro.js |
| proOffered | 1293 | 1 | — | 0060-pro.js |
| hasPro | 1294 | 1 | — | 0060-pro.js |
| proGate | 1365 | 6 | — | 0060-pro.js |
| maxPrecision | 1371 | 1 | — | 0060-pro.js |
| try3dLeft | 1381 | 4 | — | 0060-pro.js |
| can3d | 1385 | 1 | — | 0060-pro.js |
| may3d | 1387 | 1 | — | 0060-pro.js |
| open3dOk | 1389 | 6 | — | 0060-pro.js |
| startTry3d | 1395 | 6 | — | 0060-pro.js |
| endTry3d | 1402 | 7 | — | 0060-pro.js |
| showTry3d | 1409 | 1 | — | 0060-pro.js |
| trycadLeft | 1414 | 1 | — | 0060-pro.js |
| trycadMark | 1418 | 1 | — | 0060-pro.js |
| trycadWasOn | 1419 | 1 | — | 0060-pro.js |
| cadOk | 1420 | 12 | — | 0060-pro.js |
| endTrycad | 1432 | 6 | — | 0060-pro.js |
| left3d | 1440 | 6 | — | 0060-pro.js |
| reviewApi | 1470 | 4 | — | 0060-pro.js |
| reviewRec | 1474 | 1 | — | 0060-pro.js |
| installTime | 1482 | 6 | — | 0060-pro.js |
| reviewWhy | 1489 | 22 | — | 0060-pro.js |
| reviewMoment | 1512 | 6 | — | 0060-pro.js |
| askReview | 1518 | 6 | — | 0060-pro.js |
| reviewNote | 1524 | 1 | — | 0060-pro.js |
| noteUse | 1530 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1535 | 9 | — | 0060-pro.js |
| reviewDone | 1545 | 7 | — | 0060-pro.js |
| decimalsOnly | 1559 | 1 | — | 0060-pro.js |
| withFraction | 1561 | 1 | — | 0060-pro.js |
| optsFor | 1562 | 4 | — | 0060-pro.js |
| addNotes | 1569 | 4 | — | 0060-pro.js |
| exactBeside | 1576 | 4 | — | 0060-pro.js |
| plainerForms | 1580 | 19 | — | 0060-pro.js |
| engineOpts | 1599 | 7 | — | 0060-pro.js |
| timeLimit | 1631 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1649 | 14 | — | 0070-history.js |
| histLineCheck | 1691 | 16 | — | 0070-history.js |
| validAnsNo | 1707 | 1 | — | 0070-history.js |
| histNoOf | 1725 | 1 | — | 0070-history.js |
| numberLines | 1728 | 6 | histNo | 0070-history.js |
| ansSkip | 1743 | 1 | — | 0070-history.js |
| setAnsNos | 1752 | 4 | ansNos | 0070-history.js |
| ansOf | 1758 | 13 | — | 0070-history.js |
| ansFollowHistory | 1773 | 9 | — | 0070-history.js |
| ansOfNow | 1783 | 7 | — | 0070-history.js |
| keepAsAns | 1792 | 15 | — | 0070-history.js |
| ansAgain | 1807 | 22 | ansLater | 0070-history.js |
| ansNowIndex | 1830 | 6 | — | 0070-history.js |
| ansNowAt | 1837 | 6 | — | 0070-history.js |
| toAsk | 1858 | 1 | — | 0070-history.js |
| askUses | 1859 | 16 | — | 0070-history.js |
| saveHistoryNow | 1876 | 1 | — | 0070-history.js |
| trimHistory | 1879 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1939 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1945 | 1 | — | 0080-elements-1.js |
| histUser | 1946 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1947 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1973 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1988 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1999 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 2021 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 2027 | 5 | — | 0080-elements-1.js |
| pinchBusy | 2046 | 1 | — | 0080-elements-1.js |
| pinchApply | 2049 | 9 | — | 0080-elements-1.js |
| freezeLong | 2062 | 9 | — | 0080-elements-1.js |
| thawLong | 2071 | 1 | — | 0080-elements-1.js |
| bindPinch | 2072 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 2182 | 1 | — | 0080-elements-1.js |
| makeKey | 2221 | 46 | — | 0080-elements-1.js |
| bindPress | 2270 | 25 | — | 0080-elements-1.js |
| openVarPop | 2298 | 12 | — | 0080-elements-1.js |
| placeVarPop | 2310 | 6 | — | 0080-elements-1.js |
| closeVarPop | 2316 | 1 | — | 0080-elements-1.js |
| symPage | 2320 | 23 | — | 0080-elements-1.js |
| symFields | 2344 | 12 | — | 0080-elements-1.js |
| buildKeypad | 2361 | 39 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2407 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2430 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2431 | 12 | — | 0080-elements-1.js |
| foldKeys | 2450 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2466 | 35 | — | 0080-elements-1.js |
| setPage | 2501 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2514 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2527 | 9 | — | 0080-elements-1.js |
| progOn | 2547 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2548 | 4 | — | 0080-elements-1.js |
| progType | 2553 | 7 | — | 0080-elements-1.js |
| progInt | 2561 | 5 | — | 0080-elements-1.js |
| progParts | 2566 | 11 | — | 0080-elements-1.js |
| progBand | 2578 | 10 | progEl | 0080-elements-1.js |
| progSave | 2588 | 1 | — | 0080-elements-1.js |
| rpnClean | 2604 | 10 | — | 0080-elements-1.js |
| rpnItem | 2615 | 8 | — | 0080-elements-1.js |
| rpnLine | 2624 | 1 | — | 0080-elements-1.js |
| rpnFill | 2626 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2633 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2640 | 1 | — | 0080-elements-1.js |
| rpnSave | 2642 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2643 | 1 | — | 0080-elements-1.js |
| rpnKey | 2647 | 7 | — | 0080-elements-1.js |
| rpnArg | 2657 | 14 | — | 0080-elements-1.js |
| rpnWork | 2674 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2684 | 1 | — | 0080-elements-1.js |
| rpnTake | 2685 | 16 | — | 0080-elements-1.js |
| rpnOp | 2701 | 25 | — | 0080-elements-1.js |
| rpnEnter | 2726 | 11 | — | 0080-elements-1.js |
| rpnSwap | 2737 | 11 | — | 0080-elements-1.js |
| rpnDrop | 2748 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2754 | 7 | — | 0080-elements-1.js |
| rpnShown | 2765 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2778 | 29 | rpnEl | 0080-elements-1.js |
| fitRpn | 2807 | 1 | — | 0080-elements-1.js |
| openProgKeys | 2810 | 6 | — | 0080-elements-1.js |
| progRefresh | 2817 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2822 | 37 | — | 0080-elements-1.js |
| offerUndo | 2868 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2873 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2891 | 6 | — | 0080-elements-1.js |
| nfOpts | 2901 | 1 | — | 0080-elements-1.js |
| tgt | 2905 | 1 | — | 0080-elements-1.js |
| boxed | 2905 | 1 | — | 0080-elements-1.js |
| targetChanged | 2908 | 1 | — | 0080-elements-1.js |
| boxSelected | 2910 | 1 | — | 0080-elements-1.js |
| stepOver | 2912 | 1 | — | 0080-elements-1.js |
| insert | 2913 | 34 | — | 0080-elements-1.js |
| naturalKey | 2952 | 17 | — | 0080-elements-1.js |
| naturalMove | 2971 | 11 | — | 0080-elements-1.js |
| mlOn | 2990 | 1 | — | 0080-elements-1.js |
| mlSetup | 3001 | 31 | — | 0080-elements-1.js |
| mlTakeFocus | 3032 | 1 | — | 0080-elements-1.js |
| mlDrawn | 3034 | 1 | — | 0080-elements-1.js |
| mlFromField | 3038 | 22 | — | 0080-elements-1.js |
| mlPlain | 3060 | 5 | — | 0080-elements-1.js |
| mlChanged | 3067 | 9 | — | 0080-elements-1.js |
| mlText | 3076 | 1 | — | 0080-elements-1.js |
| mlKeyboard | 3077 | 2 | — | 0080-elements-1.js |
| mlWords | 3080 | 5 | — | 0080-elements-1.js |
| mlInsert | 3086 | 14 | — | 0080-elements-1.js |
| mlAction | 3101 | 8 | — | 0080-elements-1.js |
| action | 3109 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 3199 | 13 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3318 | 14 | — | 0080-elements-1.js |
| autosize | 3332 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3354 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3361 | 15 | — | 0080-elements-1.js |
| revealX | 3376 | 15 | — | 0080-elements-1.js |
| fitKeyTabs | 3399 | 20 | — | 0085-key-tabs-fit.js |
| lowScreen | 3434 | 1 | — | 0085-key-tabs-fit.js |
| fitLowKeys | 3435 | 19 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3471 | 1 | — | 0086-key-modes.js |
| kmParen | 3473 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3479 | 5 | — | 0086-key-modes.js |
| kmBuild | 3484 | 12 | — | 0086-key-modes.js |
| firstModes | 3497 | 5 | — | 0086-key-modes.js |
| kmTitle | 3502 | 1 | — | 0086-key-modes.js |
| kmChoose | 3503 | 5 | — | 0086-key-modes.js |
| kmSet | 3508 | 4 | — | 0086-key-modes.js |
| kmSync | 3513 | 23 | — | 0086-key-modes.js |
| kmLeave | 3537 | 1 | — | 0086-key-modes.js |
| focusExpr | 3538 | 11 | — | 0090-elements-2.js |
| normalizeJa | 3552 | 9 | — | 0090-elements-2.js |
| normalizeExpr | 3571 | 9 | — | 0090-elements-2.js |
| givenExpr | 3587 | 33 | — | 0090-elements-2.js |
| normalizeField | 3620 | 7 | — | 0090-elements-2.js |
| noteField | 3637 | 9 | — | 0090-elements-2.js |
| stepField | 3646 | 13 | — | 0090-elements-2.js |
| syncTyping | 3661 | 1 | — | 0090-elements-2.js |
| exprChanged | 3662 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3683 | 1 | — | 0090-elements-2.js |
| asRead | 3684 | 1 | — | 0090-elements-2.js |
| treeProblem | 3686 | 26 | — | 0090-elements-2.js |
| isOpen | 3713 | 1 | — | 0090-elements-2.js |
| updateMathView | 3717 | 32 | — | 0090-elements-2.js |
| sameAsNotation | 3750 | 9 | — | 0090-elements-2.js |
| mathMarks | 3762 | 9 | — | 0090-elements-2.js |
| naturalSource | 3777 | 8 | — | 0090-elements-2.js |
| revealAt | 3785 | 10 | — | 0090-elements-2.js |
| revealIn | 3796 | 5 | — | 0090-elements-2.js |
| inputNotes | 3847 | 72 | — | 0090-elements-2.js |
| withNotes | 3921 | 10 | — | 0090-elements-2.js |
| previewFor | 3933 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3958 | 9 | — | 0090-elements-2.js |
| previewRefs | 3970 | 9 | — | 0090-elements-2.js |
| stopPreview | 3981 | 1 | previewAgain | 0090-elements-2.js |
| runPreview | 3982 | 32 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 4021 | 17 | — | 0090-elements-2.js |
| resultOf | 4040 | 1 | — | 0090-elements-2.js |
| shownText | 4041 | 6 | — | 0090-elements-2.js |
| displayResult | 4047 | 7 | — | 0090-elements-2.js |
| typedAgain | 4058 | 5 | — | 0090-elements-2.js |
| copyResultText | 4063 | 5 | — | 0090-elements-2.js |
| latexOf | 4071 | 31 | — | 0090-elements-2.js |
| unitsTeX | 4105 | 20 | — | 0090-elements-2.js |
| ungroupText | 4127 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 4133 | 4 | — | 0090-elements-2.js |
| resultText | 4137 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4148 | 40 | — | 0090-elements-2.js |
| supText | 4201 | 1 | — | 0090-elements-2.js |
| topApprox | 4203 | 13 | — | 0090-elements-2.js |
| answerWords | 4219 | 6 | — | 0090-elements-2.js |
| resultLines | 4226 | 7 | — | 0090-elements-2.js |
| hasUnits | 4234 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4242 | 7 | — | 0090-elements-2.js |
| numberNodes | 4252 | 41 | — | 0090-elements-2.js |
| plainInto | 4294 | 14 | — | 0090-elements-2.js |
| groupText | 4314 | 14 | — | 0090-elements-2.js |
| mathWords | 4332 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4396 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4427 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4464 | 7 | — | 0090-elements-2.js |
| showResult | 4471 | 20 | — | 0090-elements-2.js |
| showReply | 4491 | 1 | — | 0090-elements-2.js |
| fitLines | 4494 | 34 | — | 0090-elements-2.js |
| isMathWord | 4531 | 1 | — | 0090-elements-2.js |
| mathResult | 4534 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4747 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4748 | 6 | — | 0090-elements-2.js |
| argName | 4834 | 8 | — | 0090-elements-2.js |
| argNames | 4842 | 1 | — | 0090-elements-2.js |
| kindText | 4843 | 7 | — | 0090-elements-2.js |
| localMessage | 4852 | 16 | — | 0090-elements-2.js |
| sayable | 4876 | 1 | — | 0090-elements-2.js |
| POLE | 4877 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4878 | 1 | — | 0090-elements-2.js |
| typedCall | 4880 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4884 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4895 | 1 | — | 0100-giac-1.js |
| casKind | 4899 | 4 | — | 0100-giac-1.js |
| lateReply | 4903 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4905 | 10 | — | 0100-giac-1.js |
| typedDecimal | 4918 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4919 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4929 | 7 | — | 0100-giac-1.js |
| casHint | 4937 | 13 | — | 0100-giac-1.js |
| casLoad | 4953 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4957 | 9 | — | 0100-giac-1.js |
| casFailText | 4968 | 1 | — | 0100-giac-1.js |
| casPlain | 4975 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4976 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4981 | 6 | — | 0100-giac-1.js |
| casChecks | 4990 | 1 | — | 0100-giac-1.js |
| casSame | 4991 | 1 | — | 0100-giac-1.js |
| casClose | 4991 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4992 | 1 | — | 0100-giac-1.js |
| casCheck | 4992 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4999 | 26 | — | 0100-giac-1.js |
| casSidesFail | 5029 | 21 | — | 0100-giac-1.js |
| casAngled | 5055 | 1 | — | 0100-giac-1.js |
| giacPairExact | 5061 | 16 | — | 0100-giac-1.js |
| casSigned | 5080 | 9 | — | 0100-giac-1.js |
| casTry | 5090 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5238 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5261 | 65 | — | 0100-giac-1.js |
| whyNone | 5327 | 6 | — | 0100-giac-1.js |
| topArgs | 5334 | 10 | — | 0100-giac-1.js |
| orderNote | 5346 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5349 | 1 | — | 0100-giac-1.js |
| engineForm | 5350 | 1 | — | 0100-giac-1.js |
| exactAgain | 5361 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5372 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5410 | 15 | — | 0100-giac-1.js |
| quantityName | 5425 | 1 | — | 0100-giac-1.js |
| dimText | 5427 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5439 | 4 | — | 0100-giac-1.js |
| unitsNamed | 5449 | 11 | — | 0100-giac-1.js |
| targetOf | 5461 | 19 | — | 0100-giac-1.js |
| dimSum | 5481 | 1 | — | 0100-giac-1.js |
| powersOf | 5482 | 1 | — | 0100-giac-1.js |
| sourceOf | 5484 | 17 | — | 0100-giac-1.js |
| KIND_NAME | 5503 | 1 | — | 0100-giac-1.js |
| oneOfKinds | 5504 | 1 | — | 0100-giac-1.js |
| otherKind | 5505 | 1 | — | 0100-giac-1.js |
| nearKind | 5508 | 2 | — | 0100-giac-1.js |
| showUnitLine | 5566 | 25 | — | 0100-giac-1.js |
| showPreview | 5599 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5611 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5612 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5613 | 39 | — | 0100-giac-1.js |
| inchHint | 5655 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5669 | 1 | — | 0100-giac-1.js |
| symbolNote | 5672 | 21 | — | 0100-giac-1.js |
| inNote | 5694 | 4 | — | 0100-giac-1.js |
| inchNote | 5698 | 10 | — | 0100-giac-1.js |
| cutMessage | 5709 | 6 | — | 0100-giac-1.js |
| fieldEnd | 5731 | 1 | — | 0100-giac-1.js |
| fieldStep | 5732 | 1 | — | 0100-giac-1.js |
| later | 5733 | 1 | — | 0100-giac-1.js |
| waits | 5734 | 1 | — | 0100-giac-1.js |
| commit | 5755 | 17 | committing, stopping | 0100-giac-1.js |
| sayNote | 5774 | 5 | — | 0100-giac-1.js |
| unanswered | 5781 | 7 | — | 0100-giac-1.js |
| exactCame | 5791 | 3 | — | 0100-giac-1.js |
| commitWork | 5794 | 270 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 6079 | 1 | — | 0100-giac-1.js |
| keptStale | 6080 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 6084 | 1 | — | 0100-giac-1.js |
| flashRecorded | 6088 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 6098 | 12 | — | 0100-giac-1.js |
| keepLine | 6110 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 6151 | 20 | — | 0100-giac-1.js |
| releaseKept | 6173 | 31 | kept | 0100-giac-1.js |
| keptRoom | 6205 | 1 | — | 0100-giac-1.js |
| keptCut | 6212 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6263 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6288 | 15 | defCount | 0100-giac-1.js |
| saveArgs | 6321 | 16 | — | 0100-giac-1.js |
| definitionKept | 6339 | 23 | — | 0100-giac-1.js |
| definitionMade | 6362 | 11 | — | 0100-giac-1.js |
| setInput | 6373 | 12 | — | 0100-giac-1.js |
| hasAns | 6391 | 1 | — | 0110-giac-2.js |
| ansResolved | 6392 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6413 | 7 | — | 0110-giac-2.js |
| announce | 6445 | 7 | — | 0110-giac-2.js |
| formBoxes | 6478 | 1 | — | 0110-giac-2.js |
| cfRow | 6480 | 1 | — | 0110-giac-2.js |
| cfCol | 6481 | 1 | — | 0110-giac-2.js |
| cfOp | 6482 | 1 | — | 0110-giac-2.js |
| cfBig | 6483 | 1 | — | 0110-giac-2.js |
| cfT | 6484 | 1 | — | 0110-giac-2.js |
| cfLbl | 6485 | 1 | — | 0110-giac-2.js |
| textWidth | 6585 | 1 | — | 0110-giac-2.js |
| cfTeX | 6587 | 1 | — | 0110-giac-2.js |
| renderTeX | 6588 | 4 | — | 0110-giac-2.js |
| scanBox | 6596 | 11 | — | 0110-giac-2.js |
| boxText | 6608 | 5 | — | 0110-giac-2.js |
| asUnknown | 6616 | 5 | — | 0110-giac-2.js |
| formUnknown | 6624 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6626 | 9 | — | 0110-giac-2.js |
| formVar | 6636 | 5 | — | 0110-giac-2.js |
| formValue | 6641 | 10 | — | 0110-giac-2.js |
| eqNames | 6652 | 4 | — | 0110-giac-2.js |
| countEq | 6656 | 1 | — | 0110-giac-2.js |
| formProblems | 6658 | 36 | — | 0110-giac-2.js |
| formMissing | 6695 | 9 | — | 0110-giac-2.js |
| openForm | 6705 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6828 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6890 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6914 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6964 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6968 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 7003 | 7 | — | 0110-giac-2.js |
| showCellPos | 7010 | 5 | — | 0110-giac-2.js |
| matrixExpr | 7015 | 27 | — | 0110-giac-2.js |
| equationsLayout | 7044 | 10 | — | 0110-giac-2.js |
| saveEqCells | 7054 | 1 | — | 0110-giac-2.js |
| buildEquations | 7055 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 7089 | 2 | — | 0110-giac-2.js |
| removeEquation | 7091 | 10 | — | 0110-giac-2.js |
| eqVarNames | 7102 | 6 | — | 0110-giac-2.js |
| eqSide | 7109 | 5 | — | 0110-giac-2.js |
| solveExpr | 7114 | 13 | — | 0110-giac-2.js |
| matrixProblem | 7128 | 4 | — | 0110-giac-2.js |
| closeForm | 7132 | 11 | editTarget | 0110-giac-2.js |
| formNext | 7144 | 4 | — | 0110-giac-2.js |
| focusBox | 7151 | 8 | editTarget | 0110-giac-2.js |
| formMove | 7160 | 11 | — | 0110-giac-2.js |
| formEnter | 7174 | 17 | — | 0110-giac-2.js |
| formChanged | 7191 | 68 | — | 0110-giac-2.js |
| revealResult | 7263 | 14 | — | 0110-giac-2.js |
| formInsert | 7278 | 17 | — | 0110-giac-2.js |
| formCalculate | 7295 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7328 | 8 | — | 0110-giac-2.js |
| formRestore | 7336 | 8 | — | 0110-giac-2.js |
| formRemember | 7345 | 19 | — | 0110-giac-2.js |
| keepDraft | 7367 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7372 | 5 | — | 0110-giac-2.js |
| formStep | 7378 | 14 | — | 0110-giac-2.js |
| formClear | 7392 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7403 | 23 | — | 0110-giac-2.js |
| matrixCells | 7427 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7437 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7450 | 8 | — | 0110-giac-2.js |
| tableIn | 7467 | 18 | — | 0110-giac-2.js |
| splitRow | 7485 | 1 | — | 0110-giac-2.js |
| pasteValue | 7501 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7509 | 10 | — | 0110-giac-2.js |
| pastedValues | 7520 | 7 | — | 0110-giac-2.js |
| pastedCells | 7528 | 8 | — | 0110-giac-2.js |
| pasteText | 7538 | 6 | — | 0110-giac-2.js |
| clipApi | 7547 | 1 | — | 0110-giac-2.js |
| clipShow | 7550 | 4 | — | 0110-giac-2.js |
| clipLook | 7554 | 8 | — | 0110-giac-2.js |
| clipPaste | 7562 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7575 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7644 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7653 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7682 | 27 | — | 0110-giac-2.js |
| parseBlock | 7710 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7724 | 21 | — | 0110-giac-2.js |
| formPaste | 7745 | 28 | — | 0110-giac-2.js |
| splitTop | 7775 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7786 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7829 | 9 | — | 0110-giac-2.js |
| hasX | 7844 | 1 | — | 0110-giac-2.js |
| r6 | 7845 | 1 | — | 0110-giac-2.js |
| eqVars | 7846 | 4 | — | 0110-giac-2.js |
| formGraphable | 7850 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7870 | 12 | — | 0110-giac-2.js |
| around | 7882 | 1 | — | 0110-giac-2.js |
| pairText | 7884 | 1 | — | 0110-giac-2.js |
| formGraph | 7885 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7969 | 11 | — | 0120-giac-3.js |
| plotSystem | 7981 | 15 | — | 0120-giac-3.js |
| matrixRows | 8007 | 15 | — | 0120-giac-3.js |
| graphRoute | 8022 | 39 | — | 0120-giac-3.js |
| graphOf | 8061 | 23 | — | 0120-giac-3.js |
| graphLabel | 8085 | 2 | — | 0120-giac-3.js |
| plottable | 8092 | 3 | — | 0120-giac-3.js |
| updateNextBox | 8101 | 1 | — | 0120-giac-3.js |
| beforeClose | 8103 | 4 | — | 0120-giac-3.js |
| selectBox | 8109 | 17 | — | 0120-giac-3.js |
| firstPart | 8128 | 1 | — | 0120-giac-3.js |
| referenceParts | 8142 | 1 | — | 0120-giac-3.js |
| referenceText | 8143 | 1 | — | 0120-giac-3.js |
| replaceRefs | 8144 | 1 | — | 0120-giac-3.js |
| lineRefs | 8146 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 8147 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 8174 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8196 | 1 | — | 0120-giac-3.js |
| asValue | 8199 | 1 | — | 0120-giac-3.js |
| refsPut | 8201 | 23 | — | 0120-giac-3.js |
| putAns | 8230 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8241 | 1 | — | 0120-giac-3.js |
| isOwnName | 8252 | 1 | — | 0120-giac-3.js |
| ansApart | 8253 | 1 | — | 0120-giac-3.js |
| ansFixed | 8254 | 12 | — | 0120-giac-3.js |
| ansNot | 8266 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8280 | 1 | — | 0120-giac-3.js |
| hasConstant | 8313 | 4 | — | 0120-giac-3.js |
| rowValue | 8318 | 9 | — | 0120-giac-3.js |
| wrapValue | 8332 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8335 | 7 | — | 0120-giac-3.js |
| roundHowText | 8343 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8349 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8355 | 1 | — | 0120-giac-3.js |
| sureZeros | 8360 | 5 | — | 0120-giac-3.js |
| farFrom | 8366 | 8 | — | 0120-giac-3.js |
| halfUlp | 8375 | 1 | — | 0120-giac-3.js |
| keptValue | 8383 | 11 | — | 0120-giac-3.js |
| applyUnc | 8396 | 1 | — | 0120-giac-3.js |
| settlePM | 8401 | 1 | — | 0120-giac-3.js |
| settleUnc | 8406 | 24 | — | 0120-giac-3.js |
| pmRight | 8447 | 1 | — | 0120-giac-3.js |
| lossKind | 8448 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8463 | 1 | — | 0120-giac-3.js |
| lossFound | 8467 | 18 | — | 0120-giac-3.js |
| settleLoss | 8487 | 35 | — | 0120-giac-3.js |
| lossPreview | 8524 | 6 | — | 0120-giac-3.js |
| decParts | 8532 | 1 | — | 0120-giac-3.js |
| sigDigits | 8534 | 1 | — | 0120-giac-3.js |
| roundSig | 8536 | 1 | — | 0120-giac-3.js |
| decAgree | 8538 | 1 | — | 0120-giac-3.js |
| curPrecision | 8540 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8544 | 1 | — | 0120-giac-3.js |
| ansBack | 8560 | 10 | ansLater | 0120-giac-3.js |
| isSure | 8578 | 1 | — | 0120-giac-3.js |
| bigGet | 8584 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8587 | 1 | — | 0120-giac-3.js |
| bigTried | 8588 | 1 | — | 0120-giac-3.js |
| hpGet | 8589 | 1 | — | 0120-giac-3.js |
| selUnc | 8593 | 5 | — | 0120-giac-3.js |
| lineUsable | 8599 | 1 | — | 0120-giac-3.js |
| refApprox | 8601 | 7 | — | 0120-giac-3.js |
| refineRefs | 8612 | 36 | — | 0120-giac-3.js |
| askExact | 8658 | 8 | — | 0120-giac-3.js |
| askValue | 8666 | 14 | — | 0120-giac-3.js |
| sameAsShown | 8682 | 23 | — | 0120-giac-3.js |
| knowSure | 8707 | 26 | — | 0120-giac-3.js |
| sureRefs | 8734 | 6 | — | 0120-giac-3.js |
| lineAgain | 8745 | 1 | — | 0120-giac-3.js |
| ungrouped | 8746 | 1 | — | 0120-giac-3.js |
| bigExact | 8747 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8788 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8800 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8806 | 4 | — | 0120-giac-3.js |
| insertResult | 8811 | 37 | tapRef | 0120-giac-3.js |
| addTapMark | 8850 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8859 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8861 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8867 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8868 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8876 | 1 | — | 0120-giac-3.js |
| renderHistory | 8884 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8923 | 4 | — | 0120-giac-3.js |
| drawOlder | 8927 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8942 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8946 | 12 | — | 0120-giac-3.js |
| historyItem | 8959 | 61 | — | 0120-giac-3.js |
| fitResultBox | 9022 | 21 | — | 0120-giac-3.js |
| fitMatrices | 9048 | 16 | — | 0120-giac-3.js |
| oneItems | 9071 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 9072 | 1 | — | 0120-giac-3.js |
| oneLineMay | 9073 | 11 | — | 0120-giac-3.js |
| oneLines | 9084 | 14 | — | 0120-giac-3.js |
| edgeFade | 9100 | 6 | — | 0120-giac-3.js |
| fadeSel | 9110 | 1 | — | 0120-giac-3.js |
| fadesIn | 9111 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 9124 | 9 | — | 0120-giac-3.js |
| bindLongPress | 9136 | 27 | — | 0120-giac-3.js |
| placeNumbers | 9167 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 9219 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9220 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9228 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9263 | 1 | — | 0120-giac-3.js |
| historyMenu | 9264 | 93 | — | 0120-giac-3.js |
| functionOfX | 9360 | 8 | — | 0120-giac-3.js |
| outerParens | 9369 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9388 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9447 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9457 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9467 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 9480 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9485 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 9497 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9499 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9512 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9515 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9535 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9541 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9542 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9549 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9579 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9580 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9584 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9602 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9720 | 41 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9768 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9959 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 10021 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 10056 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 10077 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 11191 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11205 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11208 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11214 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11215 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11232 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11236 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11237 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11249 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11259 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11321 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11361 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11494 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11536 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11543 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11544 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11556 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11557 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11558 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11559 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11565 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11591 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11605 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11612 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11628 | 62 | — | 0150-a-line-of-the.js |
| liveCell | 11697 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11739 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11748 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11757 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11766 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11776 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11792 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11800 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11806 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11822 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11827 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11839 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11840 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11842 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11845 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11851 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11864 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11865 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11867 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11874 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11895 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11906 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11917 | 17 | — | 0150-a-line-of-the.js |
| ownAns | 11938 | 9 | — | 0150-a-line-of-the.js |
| heldFor | 11948 | 6 | — | 0150-a-line-of-the.js |
| memValue | 11958 | 6 | — | 0150-a-line-of-the.js |
| memPut | 11965 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 11973 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11974 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 12023 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 12027 | 10 | — | 0150-a-line-of-the.js |
| recalcNamed | 12037 | 44 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 12086 | 14 | — | 0150-a-line-of-the.js |
| defAbove | 12104 | 1 | — | 0150-a-line-of-the.js |
| usedNames | 12105 | 1 | — | 0150-a-line-of-the.js |
| namesOf | 12106 | 1 | — | 0150-a-line-of-the.js |
| isFunction | 12107 | 1 | — | 0150-a-line-of-the.js |
| usedInDef | 12110 | 4 | — | 0150-a-line-of-the.js |
| namesAt | 12115 | 6 | — | 0150-a-line-of-the.js |
| namesPast | 12122 | 1 | — | 0150-a-line-of-the.js |
| giveLine | 12125 | 13 | — | 0150-a-line-of-the.js |
| giveNames | 12138 | 1 | — | 0150-a-line-of-the.js |
| namesBack | 12140 | 7 | — | 0150-a-line-of-the.js |
| editDependents | 12151 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 12159 | 25 | — | 0150-a-line-of-the.js |
| isAnsNow | 12187 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 12189 | 14 | — | 0150-a-line-of-the.js |
| redrawEntries | 12203 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 12219 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12253 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12267 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12274 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12275 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12287 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12292 | 161 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12454 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12464 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12482 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12491 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12512 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12518 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12539 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12545 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12555 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12570 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12602 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12607 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12646 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12676 | 4 | — | 0150-a-line-of-the.js |
| layers | 12680 | 17 | — | 0150-a-line-of-the.js |
| panel | 12699 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12744 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12819 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12827 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 12844 | 50 | — | 0150-a-line-of-the.js |
| openRates | 12895 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 12925 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 12952 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 12957 | 14 | — | 0160-examples.js |
| runStarter | 12971 | 6 | nextOpts | 0160-examples.js |
| inRadians | 12981 | 1 | — | 0160-examples.js |
| useExample | 13123 | 4 | — | 0160-examples.js |
| openExamples | 13127 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 13163 | 8 | — | 0170-catalogs.js |
| readCatalog | 13178 | 33 | — | 0170-catalogs.js |
| addPrefixed | 13244 | 8 | — | 0170-catalogs.js |
| addCurrencies | 13252 | 7 | — | 0170-catalogs.js |
| catName | 13300 | 1 | — | 0170-catalogs.js |
| openCatalog | 13470 | 67 | — | 0170-catalogs.js |
| localName | 13542 | 8 | — | 0170-catalogs.js |
| catalogRow | 13550 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13590 | 6 | — | 0170-catalogs.js |
| argSep | 13598 | 1 | — | 0170-catalogs.js |
| syntaxText | 13599 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13610 | 4 | — | 0170-catalogs.js |
| useItem | 13614 | 5 | — | 0170-catalogs.js |
| unitText | 13657 | 5 | — | 0170-catalogs.js |
| loadSugData | 13662 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13669 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13697 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13713 | 15 | — | 0170-catalogs.js |
| unitsIn | 13730 | 14 | — | 0170-catalogs.js |
| unitNote | 13744 | 1 | — | 0170-catalogs.js |
| conversionChips | 13782 | 13 | — | 0170-catalogs.js |
| nameChips | 13797 | 40 | — | 0170-catalogs.js |
| unitCategory | 13838 | 4 | — | 0170-catalogs.js |
| showSuggest | 13842 | 11 | — | 0170-catalogs.js |
| applySuggest | 13854 | 22 | — | 0170-catalogs.js |
| ARG_WORDS | 13881 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 13923 | 62 | — | 0170-catalogs.js |
| argContext | 13991 | 18 | — | 0170-catalogs.js |
| updateArgHint | 14009 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 14046 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 14078 | 1 | — | 0180-plot.js |
| topParts | 14080 | 12 | — | 0180-plot.js |
| topEquals | 14093 | 9 | — | 0180-plot.js |
| polarText | 14103 | 1 | — | 0180-plot.js |
| lineItems | 14105 | 28 | — | 0180-plot.js |
| equal2dKey | 14137 | 1 | — | 0180-plot.js |
| equal2dFor | 14138 | 9 | — | 0180-plot.js |
| plotItems | 14147 | 7 | — | 0180-plot.js |
| itemDefines | 14157 | 1 | — | 0180-plot.js |
| boxKind | 14172 | 1 | — | 0180-plot.js |
| tRange | 14174 | 1 | — | 0180-plot.js |
| sampleCurve | 14176 | 28 | — | 0180-plot.js |
| marchCells | 14206 | 48 | — | 0180-plot.js |
| gridAxis | 14254 | 1 | — | 0180-plot.js |
| computeImplicit | 14256 | 50 | — | 0180-plot.js |
| implicitWindow | 14307 | 8 | — | 0180-plot.js |
| shownExpr | 14318 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14330 | 1 | — | 0190-sliders.js |
| fkLetters | 14333 | 4 | — | 0190-sliders.js |
| sliderLetters | 14337 | 10 | — | 0190-sliders.js |
| withSliders | 14348 | 4 | — | 0190-sliders.js |
| sliderOf | 14355 | 9 | — | 0190-sliders.js |
| sliderSet | 14364 | 5 | — | 0190-sliders.js |
| sliderValues | 14369 | 5 | — | 0190-sliders.js |
| sliderShown | 14374 | 1 | — | 0190-sliders.js |
| sliderBox | 14377 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14505 | 22 | — | 0190-sliders.js |
| sliderGif | 14529 | 39 | — | 0190-sliders.js |
| frameWithBand | 14569 | 12 | — | 0190-sliders.js |
| closedCurve | 14583 | 6 | — | 0190-sliders.js |
| selfCrossings | 14595 | 35 | — | 0190-sliders.js |
| crossesItself | 14630 | 40 | — | 0190-sliders.js |
| polarCover | 14679 | 42 | — | 0190-sliders.js |
| overlapShare | 14721 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14761 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14792 | 1 | — | 0190-sliders.js |
| curveValue | 14793 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 14814 | 23 | — | 0190-sliders.js |
| computeCurves | 14837 | 12 | — | 0190-sliders.js |
| curvesBox | 14850 | 8 | — | 0190-sliders.js |
| drawCurves | 14858 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 14878 | 10 | — | 0190-sliders.js |
| openPlot | 14888 | 213 | — | 0190-sliders.js |
| openPlotWith | 15109 | 30 | — | 0190-sliders.js |
| askEngine | 15144 | 4 | — | 0190-sliders.js |
| askNumber | 15153 | 4 | — | 0190-sliders.js |
| askText | 15159 | 1 | — | 0190-sliders.js |
| withoutC | 15163 | 8 | — | 0190-sliders.js |
| applyPending | 15172 | 45 | — | 0190-sliders.js |
| compute | 15217 | 98 | — | 0190-sliders.js |
| autoView | 15315 | 50 | — | 0190-sliders.js |
| ctlRoom | 15366 | 4 | — | 0190-sliders.js |
| withoutRoom | 15371 | 5 | — | 0190-sliders.js |
| gifRoom | 15377 | 5 | — | 0190-sliders.js |
| niceStep | 15382 | 6 | — | 0190-sliders.js |
| fmt | 15389 | 7 | — | 0190-sliders.js |
| gridValues | 15398 | 8 | — | 0190-sliders.js |
| viewOk | 15407 | 4 | — | 0190-sliders.js |
| draw | 15411 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15522 | 27 | — | 0190-sliders.js |
| shortValue | 15551 | 10 | — | 0190-sliders.js |
| zoom | 15561 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15592 | 134 | — | 0190-sliders.js |
| showPoint | 15726 | 22 | — | 0190-sliders.js |
| setItems | 15749 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15781 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 15829 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 15830 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 15835 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 15851 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 15855 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 15856 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 15871 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 15900 | 10 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 15914 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 15939 | 52 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 16001 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 16006 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 16007 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 16009 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 16013 | 10 | — | 0210-integrals-for-lengths-areas.js |
| arcText | 16025 | 13 | — | 0210-integrals-for-lengths-areas.js |
| symText | 16039 | 5 | — | 0210-integrals-for-lengths-areas.js |
| surfaceText | 16045 | 4 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 16054 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 16080 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 16098 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 16122 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 16134 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 16143 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 16146 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 16148 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 16156 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 16176 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 16199 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 16207 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 16209 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 16223 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 16249 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 16251 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 16257 | 15 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16279 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16281 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16301 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16324 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16330 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16337 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16359 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16390 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16396 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16406 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16438 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16458 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16460 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16470 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16488 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16496 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16503 | 14 | — | 0220-only-where-the-functions.js |
| intersectParts | 16520 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16532 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16545 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16547 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16552 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16558 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16559 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16561 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16562 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16569 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16579 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16587 | 51 | — | 0220-only-where-the-functions.js |
| cuspsOf | 16639 | 19 | — | 0220-only-where-the-functions.js |
| arcByValues | 16660 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16665 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16673 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16688 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16720 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 16789 | 65 | — | 0230-area.js |
| syncAreaBox | 16855 | 8 | — | 0230-area.js |
| setAreaOpen | 16865 | 11 | — | 0230-area.js |
| revToggled | 16878 | 11 | — | 0230-area.js |
| revFailed | 16897 | 6 | — | 0230-area.js |
| revLit | 16903 | 1 | — | 0230-area.js |
| revTo3d | 16904 | 25 | — | 0230-area.js |
| revHint | 16931 | 13 | — | 0230-area.js |
| revReady | 16946 | 7 | — | 0230-area.js |
| buildShapes | 16957 | 27 | — | 0230-area.js |
| buildShapes2d | 16984 | 1 | — | 0230-area.js |
| drawShape2d | 16987 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 16999 | 23 | — | 0230-area.js |
| areaG | 17022 | 1 | — | 0230-area.js |
| areaTyped | 17026 | 1 | — | 0230-area.js |
| areaPairChanged | 17027 | 69 | — | 0230-area.js |
| areaEdgeMoved | 17099 | 16 | — | 0230-area.js |
| findCrossings | 17119 | 44 | — | 0230-area.js |
| crossingsOver | 17166 | 12 | — | 0230-area.js |
| short | 17179 | 1 | — | 0230-area.js |
| splitRoots | 17181 | 8 | — | 0230-area.js |
| computeArea | 17192 | 12 | — | 0230-area.js |
| areaNotDrawn | 17205 | 10 | — | 0230-area.js |
| areaKey | 17216 | 4 | — | 0230-area.js |
| showAreaMode | 17220 | 7 | — | 0230-area.js |
| setAreaMode | 17227 | 11 | — | 0230-area.js |
| revealArea | 17239 | 9 | — | 0230-area.js |
| computeAreaOnly | 17249 | 95 | — | 0230-area.js |
| seriesY | 17346 | 11 | — | 0230-area.js |
| drawArea | 17357 | 88 | — | 0230-area.js |
| fmtK | 17446 | 5 | — | 0230-area.js |
| revState | 17452 | 4 | — | 0230-area.js |
| revUndoable | 17456 | 12 | — | 0230-area.js |
| revRestore | 17468 | 7 | — | 0230-area.js |
| revOpen | 17476 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17495 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17496 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17498 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17503 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17515 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17518 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17531 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17546 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17595 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17602 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17609 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17620 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17643 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17664 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17678 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17688 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17692 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 17747 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 17749 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 17895 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 17922 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 18013 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 18159 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 18191 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 18204 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 18220 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 18221 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 18223 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 18235 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 18248 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 18255 | 4 | — | 0240-solids-of-revolution.js |
| radText | 18259 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18270 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18476 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18493 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18659 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18677 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18680 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18704 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18724 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18731 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 18756 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 18769 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 18835 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 18948 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 18983 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 18996 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 19026 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 19048 | 1 | — | 0260-volume.js |
| shapeTo3d | 19050 | 7 | — | 0260-volume.js |
| buildVolume3d | 19057 | 146 | — | 0260-volume.js |
| volumeAuto | 19205 | 10 | — | 0260-volume.js |
| volumeAndSurface | 19217 | 7 | — | 0260-volume.js |
| drawSphere | 19226 | 26 | — | 0260-volume.js |
| clearVolume | 19253 | 8 | — | 0260-volume.js |
| setVolumeShade | 19263 | 15 | — | 0260-volume.js |
| solidNow | 19286 | 7 | — | 0260-volume.js |
| showSolidValues | 19293 | 17 | — | 0260-volume.js |
| solidRefresh | 19311 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19316 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19323 | 30 | — | 0260-volume.js |
| volumeSetup | 19354 | 10 | — | 0260-volume.js |
| realRegion | 19374 | 10 | — | 0260-volume.js |
| findRealRegion | 19384 | 58 | — | 0260-volume.js |
| signChanges | 19443 | 9 | — | 0260-volume.js |
| polar | 19452 | 1 | — | 0260-volume.js |
| regionExpr | 19455 | 6 | — | 0260-volume.js |
| regionNumeric | 19463 | 10 | — | 0260-volume.js |
| regionDigits | 19474 | 1 | — | 0260-volume.js |
| regionExact | 19480 | 1 | — | 0260-volume.js |
| regionIntegral | 19483 | 8 | — | 0260-volume.js |
| aboutValue | 19492 | 1 | — | 0260-volume.js |
| computeVolume | 19495 | 32 | — | 0260-volume.js |
| encOffer | 19530 | 9 | — | 0260-volume.js |
| computeSurface | 19541 | 71 | — | 0260-volume.js |
| encD | 19635 | 1 | — | 0260-volume.js |
| encGrid | 19637 | 5 | — | 0260-volume.js |
| encParts | 19643 | 22 | — | 0260-volume.js |
| encEdge | 19667 | 14 | — | 0260-volume.js |
| nearSimples | 19682 | 12 | — | 0260-volume.js |
| nearSimple | 19694 | 1 | — | 0260-volume.js |
| shiftSq | 19696 | 1 | — | 0260-volume.js |
| encValues | 19698 | 1 | — | 0260-volume.js |
| encRound | 19700 | 39 | — | 0260-volume.js |
| encRect | 19741 | 33 | — | 0260-volume.js |
| encSum | 19776 | 28 | — | 0260-volume.js |
| encNumeric | 19806 | 6 | — | 0260-volume.js |
| encText | 19813 | 12 | — | 0260-volume.js |
| encExpr | 19827 | 13 | — | 0260-volume.js |
| encIntegral | 19842 | 20 | — | 0260-volume.js |
| encRegion | 19865 | 34 | — | 0260-volume.js |
| computeEnclosed | 19900 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 19990 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 19991 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 20004 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 20016 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 20037 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 20039 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 20139 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 20212 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 20229 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 20229 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 20231 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 20239 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 20254 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 20262 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20268 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20303 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20313 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20325 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20409 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20415 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20424 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20503 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20505 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20514 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20539 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20570 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20636 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20656 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20669 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20680 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20681 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20687 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20745 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 20746 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 20746 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 20747 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 20748 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 20749 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 20750 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 20787 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 20801 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 20802 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 20808 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 20832 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 20841 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 20876 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 20883 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 20886 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 20893 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 20911 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 20918 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 20946 | 6 | — | 0290-3d-plot-1.js |
| hexRgb | 20952 | 1 | — | 0290-3d-plot-1.js |
| build3d | 20953 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 21143 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 21156 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 21206 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 21214 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 21230 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21264 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21282 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21283 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21290 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21296 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21308 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21313 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21328 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21347 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21368 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21418 | 10 | — | 0290-3d-plot-1.js |
| labText | 21429 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21432 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21433 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21444 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21459 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21464 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21483 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21498 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21527 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21529 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21531 | 1 | — | 0290-3d-plot-1.js |
| digits | 21533 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21543 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21547 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21554 | 29 | — | 0290-3d-plot-1.js |
| digText | 21584 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21593 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21595 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21597 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21601 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21613 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21693 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21702 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21718 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21725 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 21898 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 21925 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 21954 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 21975 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 21987 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 22000 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 22013 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 22071 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 22074 | 12 | — | 0290-3d-plot-1.js |
| specRims | 22103 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 22181 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 22212 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 22253 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22298 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22305 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22311 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22320 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22325 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22331 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22332 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22333 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22337 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22338 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22339 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22347 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22399 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22423 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22480 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22510 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22543 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22567 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22574 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22633 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22640 | 177 | — | 0300-3d-plot-2.js |
| matLook | 22851 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 22870 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 22913 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 22916 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 22917 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 22919 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 22923 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 22929 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 23044 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 23093 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 23113 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 23248 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23261 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23318 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23439 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23604 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23647 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 23848 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 23869 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 23871 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 23882 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 23901 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 23932 | 1 | — | 0310-3d-plot-3.js |
| pp | 23934 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 23937 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 23944 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 23954 | 5 | — | 0310-3d-plot-3.js |
| earClip | 23961 | 32 | — | 0310-3d-plot-3.js |
| revolve | 23999 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 24039 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 24047 | 5 | — | 0310-3d-plot-3.js |
| extrude | 24054 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 24084 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 24086 | 5 | — | 0310-3d-plot-3.js |
| headPts | 24093 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 24110 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 24124 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 24199 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24314 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24384 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24413 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24466 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24491 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24550 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24562 | 251 | — | 0310-3d-plot-3.js |
| modelData | 24814 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 24818 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25605 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25618 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25639 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25670 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 25890 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 25891 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 25893 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 25902 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 25903 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 25905 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 25908 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 25909 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 25915 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 25926 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 25927 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 25940 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 25973 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 25987 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 26007 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 26030 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 26054 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 26074 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 26091 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 26096 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 26102 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 26116 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 26117 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 26134 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 26160 | 11 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 26174 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 26198 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 26211 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 26238 | 534 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 26782 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 26788 | 1 | — | 0340-solid-from-a-profile.js |
| pfRises | 26792 | 1 | — | 0340-solid-from-a-profile.js |
| pfDec | 26793 | 1 | — | 0340-solid-from-a-profile.js |
| pfFrom | 26794 | 5 | — | 0340-solid-from-a-profile.js |
| pfPoints | 26800 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 26819 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 26877 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 26881 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 26887 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 26895 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 26908 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 27113 | 50 | sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 27170 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 27173 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 27176 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 27177 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 27178 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 27204 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 27211 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 27223 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 27232 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 27252 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27275 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27281 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27285 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27304 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27342 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27386 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27420 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27422 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27423 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27429 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27431 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27443 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27456 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27468 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27479 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27498 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27511 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27533 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27540 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27552 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27557 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27602 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27630 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27645 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27693 | 247 | — | 0370-volume-from-measured-values.js |
| showSphere | 27941 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 27966 | 14 | — | 0380-user-definitions.js |
| noteNames | 27981 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 28000 | 8 | — | 0380-user-definitions.js |
| noArgument | 28009 | 1 | — | 0380-user-definitions.js |
| savedForm | 28011 | 5 | — | 0380-user-definitions.js |
| defineAgain | 28016 | 30 | — | 0380-user-definitions.js |
| renameDef | 28050 | 9 | — | 0380-user-definitions.js |
| keepSaved | 28061 | 5 | — | 0380-user-definitions.js |
| defsNow | 28099 | 4 | — | 0380-user-definitions.js |
| definitionBack | 28105 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 28121 | 1 | — | 0380-user-definitions.js |
| openDefs | 28122 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 28277 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 28285 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 28304 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28332 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28342 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28343 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 28352 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 28363 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 28373 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 28417 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28438 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28450 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28463 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28476 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28477 | 28 | — | 0400-history-search-selection.js |
| selKey | 28510 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28511 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28535 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28560 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28568 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28597 | 6 | — | 0400-history-search-selection.js |
| sameUnit | 28604 | 12 | — | 0400-history-search-selection.js |
| numbersOf | 28618 | 15 | — | 0400-history-search-selection.js |
| selMore | 28633 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 28706 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28711 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 28723 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 28724 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 28740 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 28749 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 28779 | 12 | — | 0410-memory-keys.js |
| memDecimal | 28793 | 7 | — | 0410-memory-keys.js |
| showMemory | 28800 | 11 | — | 0410-memory-keys.js |
| memOp | 28817 | 18 | memory | 0410-memory-keys.js |
| unitNow | 28836 | 1 | — | 0410-memory-keys.js |
| memRecall | 28845 | 3 | — | 0410-memory-keys.js |
| memAdd | 28850 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_232 | 28921 | 10 | — | 0420-what-is-new.js |
| NEWS_231 | 28931 | 14 | — | 0420-what-is-new.js |
| NEWS_23 | 28945 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 28962 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 28967 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 28984 | 9 | — | 0420-what-is-new.js |
| newsOlder | 28994 | 5 | — | 0420-what-is-new.js |
| CARDS | 29001 | 8 | — | 0420-what-is-new.js |
| tryTextbook | 29010 | 5 | — | 0420-what-is-new.js |
| closeNews | 29017 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 29018 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 29062 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 29085 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 29086 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 29089 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 29100 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 29102 | 4 | — | 0430-display-digits-per-screen.js |
| deviceRegion | 29130 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 29136 | 7 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 29144 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 29149 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 29158 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 29208 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 29210 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 29226 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 29236 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 29246 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 29254 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 29256 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 29277 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 29299 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 29317 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 29326 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 29343 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 29346 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 29352 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 29361 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 29371 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 29382 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29407 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29411 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29418 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29439 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29440 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29454 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29460 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29466 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29481 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29585 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29592 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 29620 | 4 | — | 0440-everyday-calculations.js |
| readBox | 29626 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 29635 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 29642 | 4 | — | 0440-everyday-calculations.js |
| monthsOf | 29649 | 1 | — | 0440-everyday-calculations.js |
| decOf | 29655 | 3 | — | 0440-everyday-calculations.js |
| decShown | 29660 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 29665 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 29666 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 29667 | 7 | — | 0440-everyday-calculations.js |
| numBox | 29676 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 29681 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 29692 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 29699 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 29723 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 29726 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 29743 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 29774 | 1 | — | 0440-everyday-calculations.js |
| taxRates | 29784 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 29789 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 29792 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 29795 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 29799 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 29810 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 29829 | 220 | — | 0440-everyday-calculations.js |
| showTable | 30051 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 30068 | 1 | — | 0440-everyday-calculations.js |
| csvText | 30070 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 30078 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 30082 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 30089 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 30098 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 30105 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 30112 | 14 | — | 0440-everyday-calculations.js |
| ROUNDING | 30135 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 30136 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 30140 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 30152 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 30166 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 30228 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 30261 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 30348 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 30361 | 32 | — | 0440-everyday-calculations.js |
| fxOf | 30398 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 30400 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30402 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30405 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30412 | 1 | — | 0440-everyday-calculations.js |
| grown | 30415 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30417 | 76 | — | 0440-everyday-calculations.js |
| yearLabel | 30496 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30498 | 33 | — | 0440-everyday-calculations.js |
| investLine | 30537 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 30544 | 1 | — | 0445-everyday-calculations-2.js |
| money | 30546 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 30547 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 30549 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 30549 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 30551 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 30553 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 30556 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 30560 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 30560 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 30562 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 30563 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 30564 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 30566 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 30568 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 30581 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 30585 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 30586 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 30590 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 30649 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 30659 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 30669 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 30767 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 30841 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 30890 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 30967 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 31011 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 31021 | 56 | — | 0445-everyday-calculations-2.js |
| eraOf | 31081 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 31088 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 31090 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 31110 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 31111 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 31112 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 31114 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 31117 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 31118 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 31164 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 31179 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 31183 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 31189 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 31195 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 31242 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 31258 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 31260 | 5 | — | 0460-statistics-1.js |
| statNum | 31266 | 12 | — | 0460-statistics-1.js |
| statNumAll | 31281 | 5 | — | 0460-statistics-1.js |
| statVal | 31290 | 4 | — | 0460-statistics-1.js |
| statPlain | 31302 | 3 | — | 0460-statistics-1.js |
| statTextTo | 31313 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 31325 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 31337 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 31350 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 31357 | 4 | — | 0460-statistics-1.js |
| statMedian | 31367 | 1 | — | 0460-statistics-1.js |
| statSum | 31371 | 5 | — | 0460-statistics-1.js |
| statOne | 31377 | 17 | — | 0460-statistics-1.js |
| allSame | 31397 | 1 | — | 0460-statistics-1.js |
| statLine | 31400 | 17 | — | 0460-statistics-1.js |
| statR2 | 31419 | 10 | — | 0460-statistics-1.js |
| statModels | 31430 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 31547 | 5 | — | 0460-statistics-1.js |
| noteAmount | 31561 | 1 | — | 0460-statistics-1.js |
| notePut | 31562 | 1 | — | 0460-statistics-1.js |
| noteSum | 31563 | 1 | — | 0460-statistics-1.js |
| cellPut | 31566 | 1 | — | 0460-statistics-1.js |
| cellSum | 31567 | 1 | — | 0460-statistics-1.js |
| noteExpand | 31568 | 21 | — | 0460-statistics-1.js |
| slipKey | 31617 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 31619 | 155 | — | 0460-statistics-1.js |
| importDecode | 31791 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 31809 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 31830 | 7 | — | 0460-statistics-1.js |
| importParse | 31838 | 33 | — | 0460-statistics-1.js |
| importFailText | 31871 | 12 | — | 0460-statistics-1.js |
| messageSheet | 31885 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 31900 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 31976 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 32000 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 32006 | 2 | — | 0460-statistics-1.js |
| noteWord | 32010 | 1 | — | 0460-statistics-1.js |
| noteUses | 32012 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 32026 | 685 | statImport | 0460-statistics-1.js |
| statLgamma | 32716 | 9 | — | 0470-statistics-2.js |
| DISTS | 32726 | 7 | — | 0470-statistics-2.js |
| distCheck | 32735 | 7 | — | 0470-statistics-2.js |
| distPdf | 32743 | 14 | — | 0470-statistics-2.js |
| distMoments | 32778 | 7 | — | 0470-statistics-2.js |
| distRange | 32785 | 8 | — | 0470-statistics-2.js |
| distExpr | 32799 | 14 | — | 0470-statistics-2.js |
| chisqQuantile | 32814 | 12 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 32834 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 32877 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 32905 | 15 | — | 0470-statistics-2.js |
| niceTicks | 32921 | 8 | — | 0470-statistics-2.js |
| tickNum | 32929 | 1 | — | 0470-statistics-2.js |
| binStep | 32933 | 10 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 32944 | 1 | — | 0470-statistics-2.js |
| fitLocked | 32946 | 1 | — | 0470-statistics-2.js |
| statsNow | 32952 | 1 | — | 0470-statistics-2.js |
| statsWith | 32959 | 7 | — | 0470-statistics-2.js |
| statOneDec | 32971 | 20 | — | 0470-statistics-2.js |
| statSqrt | 32994 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 33008 | 750 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 33762 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 33768 | 5 | — | 0470-statistics-2.js |
| unitKind | 33786 | 1 | — | 0470-statistics-2.js |
| convUnits | 33789 | 1 | — | 0470-statistics-2.js |
| unitShort | 33791 | 1 | — | 0470-statistics-2.js |
| unitName | 33793 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 33795 | 1 | — | 0470-statistics-2.js |
| unitKindName | 33796 | 1 | — | 0470-statistics-2.js |
| unitGroup | 33798 | 1 | — | 0470-statistics-2.js |
| unitBeside | 33800 | 4 | — | 0470-statistics-2.js |
| plainText | 33810 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 33812 | 6 | — | 0470-statistics-2.js |
| currencySign | 33819 | 6 | — | 0470-statistics-2.js |
| currencyOtherSigns | 33826 | 5 | — | 0470-statistics-2.js |
| unitFlag | 33832 | 1 | — | 0470-statistics-2.js |
| usualUnits | 33834 | 2 | — | 0470-statistics-2.js |
| lastUnits | 33837 | 1 | — | 0470-statistics-2.js |
| unitParts | 33839 | 13 | — | 0470-statistics-2.js |
| unitWords | 33853 | 1 | — | 0470-statistics-2.js |
| unitFind | 33855 | 21 | — | 0470-statistics-2.js |
| pickUnit | 33877 | 33 | — | 0470-statistics-2.js |
| openConverter | 33912 | 5 | — | 0470-statistics-2.js |
| convertPane | 33924 | 6 | — | 0470-statistics-2.js |
| buildConverter | 33931 | 258 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolMatches | 34393 | 6 | — | 0480-tools-1.js |
| toolTexts | 34404 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 34417 | 1 | — | 0480-tools-1.js |
| loadIT0 | 34426 | 4 | — | 0480-tools-1.js |
| toolMoment | 34435 | 1 | — | 0480-tools-1.js |
| toolCopy | 34436 | 1 | — | 0480-tools-1.js |
| toolKeep | 34437 | 1 | — | 0480-tools-1.js |
| toolMemo | 34439 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 34440 | 1 | — | 0480-tools-1.js |
| itApi | 34441 | 8 | — | 0480-tools-1.js |
| loadCAD | 34450 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 34456 | 4 | — | 0480-tools-1.js |
| cadApi | 34460 | 12 | — | 0480-tools-1.js |
| openCAD | 34472 | 4 | — | 0480-tools-1.js |
| pickCad | 34478 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 34503 | 8 | — | 0480-tools-1.js |
| cadArrived | 34511 | 26 | — | 0480-tools-1.js |
| loadAR | 34538 | 1 | — | 0480-tools-1.js |
| loadAR0 | 34541 | 4 | — | 0480-tools-1.js |
| arApi | 34547 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 34554 | 3 | — | 0480-tools-1.js |
| loadTech | 34560 | 4 | — | 0480-tools-1.js |
| jsonOf | 34564 | 1 | — | 0480-tools-1.js |
| techApi | 34565 | 23 | — | 0480-tools-1.js |
| openTech | 34588 | 3 | — | 0480-tools-1.js |
| openToolLine | 34592 | 1 | — | 0480-tools-1.js |
| itKindOf | 34597 | 17 | — | 0480-tools-1.js |
| itWork | 34614 | 4 | — | 0480-tools-1.js |
| itPreview | 34619 | 8 | — | 0480-tools-1.js |
| itCommit | 34628 | 13 | — | 0480-tools-1.js |
| updateItBand | 34644 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 34660 | 3 | — | 0480-tools-1.js |
| useTool | 34663 | 11 | — | 0480-tools-1.js |
| toolRow | 34674 | 5 | — | 0480-tools-1.js |
| openTools | 34679 | 59 | — | 0480-tools-1.js |
| PH_CATS | 34747 | 2 | — | 0480-tools-1.js |
| PV | 34750 | 23 | — | 0480-tools-1.js |
| PHYS | 34775 | 146 | — | 0480-tools-1.js |
| typedSig | 34923 | 8 | — | 0480-tools-1.js |
| sigRound | 34935 | 17 | — | 0480-tools-1.js |
| unitShow | 34953 | 1 | — | 0480-tools-1.js |
| supNum | 34954 | 1 | — | 0480-tools-1.js |
| unitDim | 34957 | 8 | — | 0480-tools-1.js |
| closedExpr | 34968 | 1 | — | 0480-tools-1.js |
| physValue | 34969 | 16 | — | 0480-tools-1.js |
| physParse | 34986 | 6 | — | 0480-tools-1.js |
| physAsk | 35005 | 1 | — | 0480-tools-1.js |
| physGate | 35007 | 21 | — | 0480-tools-1.js |
| physSolve | 35028 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 35080 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 35277 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 35278 | 1 | — | 0480-tools-1.js |
| prRng | 35281 | 5 | — | 0480-tools-1.js |
| prGcd | 35286 | 1 | — | 0480-tools-1.js |
| prQ | 35287 | 1 | — | 0480-tools-1.js |
| prQtext | 35288 | 1 | — | 0480-tools-1.js |
| prPoly | 35291 | 9 | — | 0480-tools-1.js |
| prMake | 35301 | 75 | — | 0480-tools-1.js |
| prSteps | 35377 | 1 | — | 0480-tools-1.js |
| prAsk | 35378 | 6 | — | 0480-tools-1.js |
| prAnswer | 35385 | 8 | — | 0480-tools-1.js |
| prParts | 35394 | 7 | — | 0480-tools-1.js |
| prJudge | 35402 | 23 | — | 0480-tools-1.js |
| prHint | 35426 | 11 | — | 0480-tools-1.js |
| prRedo | 35437 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 35438 | 1 | — | 0480-tools-1.js |
| prRedoDel | 35439 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 35443 | 2 | — | 0480-tools-1.js |
| prIsIT | 35445 | 1 | — | 0480-tools-1.js |
| prSub | 35446 | 1 | — | 0480-tools-1.js |
| prGroup4 | 35447 | 1 | — | 0480-tools-1.js |
| prMakeIT | 35448 | 76 | — | 0480-tools-1.js |
| prAskIT | 35524 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 35550 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 35562 | 18 | — | 0480-tools-1.js |
| prHintIT | 35581 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 35609 | 32 | — | 0480-tools-1.js |
| itGoName | 35757 | 6 | — | 0490-tools-2.js |
| itGo | 35763 | 4 | — | 0490-tools-2.js |
| itIndexInto | 35768 | 23 | — | 0490-tools-2.js |
| openITIndex | 35791 | 12 | — | 0490-tools-2.js |
| prPrintPage | 35805 | 13 | — | 0490-tools-2.js |
| prPrint | 35818 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 35828 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 35938 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 36022 | 1 | — | 0490-tools-2.js |
| cardOf | 36031 | 1 | — | 0490-tools-2.js |
| levelName | 36032 | 1 | — | 0490-tools-2.js |
| openLearn | 36033 | 31 | — | 0490-tools-2.js |
| cardGraph | 36065 | 37 | — | 0490-tools-2.js |
| cardExample | 36106 | 18 | — | 0490-tools-2.js |
| cardSection | 36124 | 1 | — | 0490-tools-2.js |
| symLearned | 36141 | 1 | — | 0490-tools-2.js |
| symDictInto | 36142 | 25 | — | 0490-tools-2.js |
| symExample | 36171 | 7 | — | 0490-tools-2.js |
| symSlider | 36179 | 28 | — | 0490-tools-2.js |
| openSymCard | 36208 | 25 | — | 0490-tools-2.js |
| openSymPractice | 36235 | 33 | — | 0490-tools-2.js |
| openCard | 36269 | 34 | — | 0490-tools-2.js |
| autoArgs | 36304 | 1 | — | 0490-tools-2.js |
| openAutoCard | 36305 | 27 | — | 0490-tools-2.js |
| keyWhere | 36336 | 8 | — | 0490-tools-2.js |
| howShown | 36344 | 1 | — | 0490-tools-2.js |
| howGo | 36345 | 1 | — | 0490-tools-2.js |
| howRow | 36346 | 9 | — | 0490-tools-2.js |
| cardForLine | 36356 | 24 | — | 0490-tools-2.js |
| cardKeys | 36381 | 1 | — | 0490-tools-2.js |
| cardHow | 36386 | 7 | — | 0490-tools-2.js |
| lsE | 36394 | 1 | — | 0490-tools-2.js |
| lsS | 36395 | 1 | — | 0490-tools-2.js |
| ownText | 36397 | 1 | — | 0490-tools-2.js |
| lessonFill | 36408 | 10 | — | 0490-tools-2.js |
| prHow | 36420 | 1 | — | 0490-tools-2.js |
| unitSheet | 36423 | 10 | — | 0490-tools-2.js |
| newestLine | 36436 | 1 | — | 0490-tools-2.js |
| openToolId | 36437 | 1 | — | 0490-tools-2.js |
| open3dTry | 36438 | 7 | — | 0490-tools-2.js |
| needLine | 36445 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 36446 | 36 | — | 0490-tools-2.js |
| openAppCard | 36482 | 9 | — | 0490-tools-2.js |
| ownFormulas | 36501 | 4 | — | 0490-tools-2.js |
| openAreaTool | 36506 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 36514 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 36526 | 8 | — | 0500-lists.js |
| openLists | 36534 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 36558 | 2 | — | 0510-result-actions.js |
| copyActs | 36560 | 1 | — | 0510-result-actions.js |
| valueSheet | 36561 | 6 | — | 0510-result-actions.js |
| resultSheet | 36575 | 11 | — | 0510-result-actions.js |
| shownToEngine | 36588 | 7 | — | 0510-result-actions.js |
| keepResult | 36603 | 8 | — | 0510-result-actions.js |
| keepResultLine | 36613 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 36789 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 36997 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 37039 | 1 | — | 0520-settings.js |
| updateChips | 37040 | 12 | — | 0520-settings.js |
| fitBar | 37060 | 6 | — | 0520-settings.js |
| fitEntry | 37085 | 28 | — | 0520-settings.js |
| fieldInSight | 37115 | 6 | — | 0520-settings.js |
| setPrecisionNow | 37125 | 10 | — | 0520-settings.js |
| precisionOther | 37136 | 6 | — | 0520-settings.js |
| cycle | 37142 | 7 | — | 0520-settings.js |
| quickNow | 37153 | 1 | — | 0520-settings.js |
| quickSheet | 37154 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 37176 | 6 | — | 0520-settings.js |
| saveSettings | 37187 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 37205 | 5 | — | 0530-about.js |
| shareApp | 37211 | 6 | — | 0530-about.js |
| sendFeedback | 37219 | 9 | — | 0530-about.js |
| openAbout | 37228 | 53 | — | 0530-about.js |
| loadLicenses | 37282 | 10 | — | 0530-about.js |
| openLicenses | 37292 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 37321 | 1 | — | 0540-pro.js |
| proPrompt | 37327 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 37364 | 5 | — | 0540-pro.js |
| openTerms | 37372 | 1 | — | 0540-pro.js |
| cautionLine | 37378 | 4 | — | 0540-pro.js |
| joinSentences | 37383 | 4 | — | 0540-pro.js |
| PRO_FIXED | 37388 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 37400 | 1 | — | 0540-pro.js |
| PRO_LINE | 37402 | 24 | — | 0540-pro.js |
| PRO_INFO | 37427 | 32 | — | 0540-pro.js |
| proFeatures | 37463 | 7 | — | 0540-pro.js |
| proIco | 37493 | 6 | — | 0540-pro.js |
| freeFeatures | 37500 | 6 | — | 0540-pro.js |
| openPro | 37506 | 7 | — | 0540-pro.js |
| proStrip | 37517 | 18 | — | 0540-pro.js |
| fillPro | 37535 | 78 | — | 0540-pro.js |
| buyPro | 37613 | 4 | — | 0540-pro.js |
| restorePro | 37617 | 5 | — | 0540-pro.js |
| proChanged | 37623 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 37639 | 30 | — | 0550-export.js |
| plainNumber | 37674 | 4 | — | 0550-export.js |
| clearHistImport | 37686 | 4 | histImport | 0550-export.js |
| importHistory | 37690 | 6 | histImport | 0550-export.js |
| csvContext | 37711 | 6 | — | 0550-export.js |
| readContext | 37717 | 13 | — | 0550-export.js |
| mapSnapshot | 37730 | 1 | — | 0550-export.js |
| fitFormOk | 37735 | 1 | — | 0550-export.js |
| histArith | 37736 | 1 | — | 0550-export.js |
| histValueOk | 37737 | 1 | — | 0550-export.js |
| saysExact | 37740 | 1 | — | 0550-export.js |
| keptValueOk | 37741 | 1 | — | 0550-export.js |
| histDec | 37749 | 1 | — | 0550-export.js |
| histKindCell | 37757 | 1 | — | 0550-export.js |
| histValueCell | 37765 | 1 | — | 0550-export.js |
| histSolFits | 37768 | 9 | — | 0550-export.js |
| histValueFits | 37780 | 21 | — | 0550-export.js |
| histToolFromFile | 37805 | 15 | — | 0550-export.js |
| exprForm | 37824 | 1 | — | 0550-export.js |
| histKeyExpr | 37825 | 1 | — | 0550-export.js |
| histFromComma | 37827 | 7 | — | 0550-export.js |
| histFromFile | 37838 | 6 | — | 0550-export.js |
| histExprFromFile | 37847 | 4 | — | 0550-export.js |
| histMinute | 37853 | 1 | — | 0550-export.js |
| histFileSame | 37866 | 23 | — | 0550-export.js |
| histAnswerKey | 37892 | 6 | — | 0550-export.js |
| histSameLine | 37901 | 2 | — | 0550-export.js |
| renumberRead | 37907 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 37922 | 6 | — | 0550-export.js |
| parseHistoryFile | 37929 | 98 | — | 0550-export.js |
| histCsvKey | 38052 | 1 | — | 0550-export.js |
| readHistoryFile | 38061 | 85 | histPinned | 0550-export.js |
| historyFileText | 38150 | 1 | — | 0550-export.js |
| exportHistory | 38153 | 18 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 38177 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 38182 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 38190 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 38200 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 38206 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 38215 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 38233 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 38263 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 38286 | 7 | — | 0560-quick-ways-into-the.js |
| saveText | 38298 | 11 | savingWhat | 0560-quick-ways-into-the.js |
| fileSaved | 38309 | 15 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 38347 | 7 | — | 0570-back-pause.js |
| resetKeys | 38358 | 5 | — | 0570-back-pause.js |
| resetSheet | 38363 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 38388 | 12 | — | 0570-back-pause.js |
| undoReady | 38402 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 38406 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 38408 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 38411 | 7 | — | 0570-back-pause.js |
| resetAll | 38418 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 38448 | 5 | — | 0570-back-pause.js |
| putBackDefs | 38457 | 23 | — | 0570-back-pause.js |
| defsOf | 38480 | 1 | — | 0570-back-pause.js |
| namesGone | 38482 | 10 | — | 0570-back-pause.js |
| putBackLater | 38495 | 7 | — | 0570-back-pause.js |
| lostSheet | 38504 | 10 | — | 0570-back-pause.js |
| resetUndo | 38514 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 38575 | 7 | — | 0570-back-pause.js |
| backupPartOf | 38584 | 4 | — | 0570-back-pause.js |
| plainObj | 38588 | 1 | — | 0570-back-pause.js |
| keptInner | 38590 | 1 | — | 0570-back-pause.js |
| nameOk | 38592 | 1 | — | 0570-back-pause.js |
| textOk | 38593 | 1 | — | 0570-back-pause.js |
| defVarOk | 38594 | 1 | — | 0570-back-pause.js |
| defFuncOk | 38595 | 1 | — | 0570-back-pause.js |
| symIdsOk | 38598 | 2 | — | 0570-back-pause.js |
| backupValue | 38601 | 57 | — | 0570-back-pause.js |
| backupCheck | 38661 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 38710 | 4 | — | 0570-back-pause.js |
| utf8Size | 38735 | 10 | — | 0570-back-pause.js |
| megabytes | 38745 | 1 | — | 0570-back-pause.js |
| groupedInt | 38746 | 1 | — | 0570-back-pause.js |
| backupOver | 38748 | 35 | — | 0570-back-pause.js |
| backupData | 38784 | 24 | — | 0570-back-pause.js |
| backupExport | 38808 | 31 | — | 0570-back-pause.js |
| backupSaved | 38840 | 12 | — | 0570-back-pause.js |
| backupImportPick | 38854 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 38872 | 13 | — | 0570-back-pause.js |
| backupArrived | 38886 | 7 | — | 0570-back-pause.js |
| backupSheet | 38894 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 38924 | 1 | — | 0570-back-pause.js |
| defineEach | 38926 | 13 | — | 0570-back-pause.js |
| backupApply | 38939 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 38990 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 38991 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 39024 | 3 | — | 0580-boot.js |
| activeSkin | 39027 | 1 | — | 0580-boot.js |
| skinFace | 39029 | 6 | — | 0580-boot.js |
| openSettingAt | 39036 | 8 | — | 0580-boot.js |
| openThemes | 39045 | 5 | — | 0580-boot.js |
| closeSkinTip | 39055 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 39056 | 21 | skinTip | 0580-boot.js |
| tellBars | 39080 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 39090 | 7 | — | 0580-boot.js |
| addKeyHint | 39098 | 4 | — | 0580-boot.js |
| syncKeyHints | 39102 | 6 | — | 0580-boot.js |
| fitKeyHints | 39110 | 13 | — | 0580-boot.js |
| applyTheme | 39124 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 39155 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 39180 | 19 | — | 0580-boot.js |
| chooseLanguage | 39202 | 5 | — | 0580-boot.js |
| langAutoLabel | 39208 | 5 | — | 0580-boot.js |
| langAutoNote | 39213 | 1 | — | 0580-boot.js |
| setLanguage | 39214 | 25 | — | 0580-boot.js |
| laterScript | 39267 | 19 | — | 0580-boot.js |
| holdTaps | 39287 | 14 | — | 0580-boot.js |
| readKatex | 39302 | 13 | — | 0580-boot.js |
| afterStart | 39316 | 1 | — | 0580-boot.js |
| boot | 39317 | 33 | — | 0580-boot.js |
| startEngine | 39350 | 45 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
| bootInTwo | 39395 | 8 | — | 0580-boot.js |
