# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 39,845、ページの関数の一番上の関数 1,834、共有の変数（let）121。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 25060 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 33361 | 750 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 32356 | 708 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 26488 | 534 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5991 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 34284 | 260 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| modelOverlay | 24804 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 27943 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 30128 | 223 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 15104 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 37153 | 208 | settings | 0520-settings.js |
| curveSolidShape | 18512 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 27158 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23889 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9951 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 21195 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 35442 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22882 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21967 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18735 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 12485 | 161 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| liquidMesh | 23681 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 31949 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 28382 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 19299 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 35133 | 146 | tools | 0480-tools-1.js |
| revShells | 17991 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 18255 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5289 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15808 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12655 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1955 | 8 | 10 | addToolLine, commitWork, keepResultLine, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2952 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| histNo | 1776 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11691 | 41 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1962 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2455 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 28563 | 5 | 3 | autoUpdateRates, openRates, tryEngine |
| olderLeft | 9086 | 4 | 3 | commitWork, drawOlder, renderHistory |
| selLast | 28689 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 32228 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1959 | 60 | 2 | keepLine, releaseKept |
| histSel | 1936 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1964 | 8 | 2 | liveCell, liveCellOff |
| page | 2247 | 8 | 2 | setPage, settingsChanged |
| sugData | 13845 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1938 | 5 | 2 | memAdd, memOp |
| backupTip | 39369 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1936 | 4 | 2 | closeNews, showNews |
| fromBand | 1965 | 4 | 2 | hideFromBand, showFromBand |
| committing | 5913 | 4 | 2 | commit, commitWork |
| stopping | 5913 | 4 | 2 | commit, commitWork |
| ansLater | 584 | 3 | 2 | ansAgain, ansBack |
| skinTip | 39434 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 352 | 2 | 2 | hideToast, toast |
| liveComposing | 1964 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 2034 | 2 | 2 | autoFold, foldKeys |
| refitT | 917 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 1003 | 1 | 2 | openSettings, saveSettings |
| previewAgain | 3750 | 1 | 2 | runPreview, stopPreview |
| commitWaiting | 5913 | 1 | 2 | commitWork, tryEngine |
| nextOpts | 13166 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13845 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 38052 | 1 | 2 | clearHistImport, importHistory |
| savingWhat | 38674 | 1 | 2 | fileSaved, saveText |
| S | 966 | 80 | 1 | openSettings |
| NF | 1035 | 46 | 1 | applyNumFmt |
| commaMode | 1035 | 30 | 1 | applyNumFmt |
| engineReady | 3750 | 13 | 1 | tryEngine |
| ansNos | 1794 | 10 | 1 | setAnsNos |
| PRO | 1334 | 6 | 1 | proChanged |
| dualKeys | 2455 | 6 | 1 | applyDualKeys |
| keysFolded | 2499 | 6 | 1 | foldKeys |
| rpnKeys | 2411 | 5 | 1 | buildKeypad |
| histTouching | 1978 | 4 | 1 | histTouchEnd |
| digitsSeen | 29537 | 4 | 1 | digitsMark |
| histQuery | 1936 | 3 | 1 | closeHistSearch |
| histReveal | 1968 | 3 | 1 | revealHistLine |
| pinch | 2096 | 3 | 1 | bindPinch |
| engineName | 37564 | 3 | 1 | tryEngine |
| ansFromPage | 594 | 2 | 1 | setAnsFromPage |
| progEl | 2627 | 2 | 1 | progBand |
| rpnEl | 2827 | 2 | 1 | rpnPaint |
| previewTimer | 3750 | 2 | 1 | exprChanged |
| busyTimer | 5913 | 2 | 1 | commitWork |
| flashTimer | 6284 | 2 | 1 | flashRecorded |
| iRad | 16223 | 2 | 1 | computeCurveSolid |
| engineError | 37564 | 2 | 1 | tryEngine |
| heldTimer | 383 | 1 | 1 | heldNote |
| fitScales | 917 | 1 | 1 | applyTextSize |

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
| setAnsFromPage | 600 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 895 | 1 | — | 0040-settings.js |
| clampText | 896 | 1 | — | 0040-settings.js |
| textFactor | 897 | 1 | — | 0040-settings.js |
| textScale | 898 | 1 | — | 0040-settings.js |
| histScale | 899 | 1 | — | 0040-settings.js |
| wrapMode | 907 | 1 | — | 0040-settings.js |
| wrapChars | 908 | 1 | — | 0040-settings.js |
| applyWrap | 909 | 5 | — | 0040-settings.js |
| applyTextSize | 918 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 934 | 5 | refitT | 0040-settings.js |
| setTextFactor | 941 | 8 | — | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 1017 | 4 | — | 0050-number-format.js |
| localeFormat | 1024 | 11 | — | 0050-number-format.js |
| groupLike | 1042 | 14 | — | 0050-number-format.js |
| applyNumFmt | 1057 | 6 | NF, commaMode | 0050-number-format.js |
| mapSeps | 1099 | 14 | — | 0050-number-format.js |
| isDigit | 1113 | 1 | — | 0050-number-format.js |
| dotInComma | 1115 | 1 | — | 0050-number-format.js |
| ungroupDots | 1121 | 5 | — | 0050-number-format.js |
| unApart | 1129 | 1 | — | 0050-number-format.js |
| toInternal | 1130 | 12 | — | 0050-number-format.js |
| basedPoint | 1143 | 1 | — | 0050-number-format.js |
| toDisplay | 1148 | 1 | — | 0050-number-format.js |
| answerDisplay | 1150 | 1 | — | 0050-number-format.js |
| withSigns | 1151 | 7 | — | 0050-number-format.js |
| displayed | 1158 | 8 | — | 0050-number-format.js |
| mathSource | 1183 | 13 | — | 0050-number-format.js |
| commaMath | 1197 | 17 | — | 0050-number-format.js |
| decSign | 1215 | 1 | — | 0050-number-format.js |
| digitSpaces | 1227 | 27 | — | 0050-number-format.js |
| groupedRun | 1257 | 11 | — | 0050-number-format.js |
| barsProblem | 1271 | 5 | — | 0050-number-format.js |
| givenExpr | 1278 | 4 | — | 0050-number-format.js |
| formatProblem | 1283 | 39 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1335 | 8 | — | 0060-pro.js |
| proOffered | 1343 | 1 | — | 0060-pro.js |
| hasPro | 1344 | 1 | — | 0060-pro.js |
| proGate | 1415 | 6 | — | 0060-pro.js |
| maxPrecision | 1421 | 1 | — | 0060-pro.js |
| try3dLeft | 1431 | 4 | — | 0060-pro.js |
| can3d | 1435 | 1 | — | 0060-pro.js |
| may3d | 1437 | 1 | — | 0060-pro.js |
| open3dOk | 1439 | 6 | — | 0060-pro.js |
| startTry3d | 1445 | 6 | — | 0060-pro.js |
| endTry3d | 1452 | 7 | — | 0060-pro.js |
| showTry3d | 1459 | 1 | — | 0060-pro.js |
| trycadLeft | 1464 | 1 | — | 0060-pro.js |
| trycadMark | 1468 | 1 | — | 0060-pro.js |
| trycadWasOn | 1469 | 1 | — | 0060-pro.js |
| cadOk | 1470 | 12 | — | 0060-pro.js |
| endTrycad | 1482 | 6 | — | 0060-pro.js |
| left3d | 1490 | 6 | — | 0060-pro.js |
| reviewApi | 1520 | 4 | — | 0060-pro.js |
| reviewRec | 1524 | 1 | — | 0060-pro.js |
| installTime | 1532 | 6 | — | 0060-pro.js |
| reviewWhy | 1539 | 22 | — | 0060-pro.js |
| reviewMoment | 1562 | 6 | — | 0060-pro.js |
| askReview | 1568 | 6 | — | 0060-pro.js |
| reviewNote | 1574 | 1 | — | 0060-pro.js |
| noteUse | 1580 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1585 | 9 | — | 0060-pro.js |
| reviewDone | 1595 | 7 | — | 0060-pro.js |
| decimalsOnly | 1609 | 1 | — | 0060-pro.js |
| withFraction | 1611 | 1 | — | 0060-pro.js |
| optsFor | 1612 | 4 | — | 0060-pro.js |
| addNotes | 1619 | 4 | — | 0060-pro.js |
| exactBeside | 1626 | 4 | — | 0060-pro.js |
| plainerForms | 1630 | 19 | — | 0060-pro.js |
| engineOpts | 1649 | 7 | — | 0060-pro.js |
| timeLimit | 1681 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1699 | 14 | — | 0070-history.js |
| histLineCheck | 1741 | 16 | — | 0070-history.js |
| validAnsNo | 1757 | 1 | — | 0070-history.js |
| histNoOf | 1775 | 1 | — | 0070-history.js |
| numberLines | 1778 | 6 | histNo | 0070-history.js |
| ansSkip | 1793 | 1 | — | 0070-history.js |
| setAnsNos | 1802 | 4 | ansNos | 0070-history.js |
| ansOf | 1808 | 13 | — | 0070-history.js |
| ansFollowHistory | 1823 | 9 | — | 0070-history.js |
| ansOfNow | 1833 | 7 | — | 0070-history.js |
| keepAsAns | 1842 | 15 | — | 0070-history.js |
| ansAgain | 1857 | 22 | ansLater | 0070-history.js |
| ansNowIndex | 1880 | 6 | — | 0070-history.js |
| ansNowAt | 1887 | 6 | — | 0070-history.js |
| toAsk | 1908 | 1 | — | 0070-history.js |
| askUses | 1909 | 16 | — | 0070-history.js |
| saveHistoryNow | 1926 | 1 | — | 0070-history.js |
| trimHistory | 1929 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1988 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1994 | 1 | — | 0080-elements-1.js |
| histUser | 1995 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1996 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 2022 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 2037 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 2048 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 2070 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 2076 | 5 | — | 0080-elements-1.js |
| pinchBusy | 2097 | 1 | — | 0080-elements-1.js |
| pinchApply | 2100 | 9 | — | 0080-elements-1.js |
| freezeLong | 2113 | 9 | — | 0080-elements-1.js |
| thawLong | 2122 | 1 | — | 0080-elements-1.js |
| bindPinch | 2123 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 2233 | 1 | — | 0080-elements-1.js |
| makeKey | 2272 | 46 | — | 0080-elements-1.js |
| bindPress | 2321 | 25 | — | 0080-elements-1.js |
| openVarPop | 2349 | 12 | — | 0080-elements-1.js |
| placeVarPop | 2361 | 6 | — | 0080-elements-1.js |
| closeVarPop | 2367 | 1 | — | 0080-elements-1.js |
| symPage | 2371 | 23 | — | 0080-elements-1.js |
| symFields | 2395 | 12 | — | 0080-elements-1.js |
| buildKeypad | 2412 | 39 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2457 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2480 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2481 | 12 | — | 0080-elements-1.js |
| foldKeys | 2500 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2516 | 35 | — | 0080-elements-1.js |
| setPage | 2551 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2564 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2577 | 9 | — | 0080-elements-1.js |
| progOn | 2597 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2598 | 4 | — | 0080-elements-1.js |
| progType | 2603 | 7 | — | 0080-elements-1.js |
| progInt | 2611 | 5 | — | 0080-elements-1.js |
| progParts | 2616 | 11 | — | 0080-elements-1.js |
| progBand | 2628 | 10 | progEl | 0080-elements-1.js |
| progSave | 2638 | 1 | — | 0080-elements-1.js |
| rpnClean | 2654 | 10 | — | 0080-elements-1.js |
| rpnItem | 2665 | 8 | — | 0080-elements-1.js |
| rpnLine | 2674 | 1 | — | 0080-elements-1.js |
| rpnFill | 2676 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2683 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2690 | 1 | — | 0080-elements-1.js |
| rpnSave | 2692 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2693 | 1 | — | 0080-elements-1.js |
| rpnKey | 2697 | 7 | — | 0080-elements-1.js |
| rpnArg | 2707 | 14 | — | 0080-elements-1.js |
| rpnWork | 2724 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2734 | 1 | — | 0080-elements-1.js |
| rpnTake | 2735 | 16 | — | 0080-elements-1.js |
| rpnOp | 2751 | 25 | — | 0080-elements-1.js |
| rpnEnter | 2776 | 11 | — | 0080-elements-1.js |
| rpnSwap | 2787 | 11 | — | 0080-elements-1.js |
| rpnDrop | 2798 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2804 | 7 | — | 0080-elements-1.js |
| rpnShown | 2815 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2828 | 29 | rpnEl | 0080-elements-1.js |
| fitRpn | 2857 | 1 | — | 0080-elements-1.js |
| openProgKeys | 2860 | 6 | — | 0080-elements-1.js |
| progRefresh | 2867 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2872 | 37 | — | 0080-elements-1.js |
| stepArrow | 2912 | 1 | — | 0080-elements-1.js |
| setExpr | 2944 | 5 | — | 0080-elements-1.js |
| nfOpts | 2953 | 1 | — | 0080-elements-1.js |
| tgt | 2957 | 1 | — | 0080-elements-1.js |
| boxed | 2957 | 1 | — | 0080-elements-1.js |
| targetChanged | 2960 | 1 | — | 0080-elements-1.js |
| boxSelected | 2962 | 1 | — | 0080-elements-1.js |
| stepOver | 2964 | 1 | — | 0080-elements-1.js |
| insert | 2965 | 37 | — | 0080-elements-1.js |
| naturalKey | 3007 | 17 | — | 0080-elements-1.js |
| naturalMove | 3026 | 11 | — | 0080-elements-1.js |
| mlOn | 3045 | 1 | — | 0080-elements-1.js |
| mlSetup | 3055 | 31 | — | 0080-elements-1.js |
| mlTakeFocus | 3086 | 1 | — | 0080-elements-1.js |
| mlDrawn | 3088 | 1 | — | 0080-elements-1.js |
| mlFromField | 3092 | 22 | — | 0080-elements-1.js |
| mlPlain | 3114 | 5 | — | 0080-elements-1.js |
| mlChanged | 3121 | 9 | — | 0080-elements-1.js |
| mlText | 3130 | 1 | — | 0080-elements-1.js |
| mlKeyboard | 3131 | 2 | — | 0080-elements-1.js |
| mlWords | 3134 | 5 | — | 0080-elements-1.js |
| mlInsert | 3140 | 15 | — | 0080-elements-1.js |
| mlAction | 3156 | 8 | — | 0080-elements-1.js |
| action | 3164 | 87 | — | 0080-elements-1.js |
| toggleKeyboard | 3252 | 13 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3367 | 14 | — | 0080-elements-1.js |
| autosize | 3381 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3403 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3410 | 15 | — | 0080-elements-1.js |
| revealX | 3425 | 15 | — | 0080-elements-1.js |
| fitKeyTabs | 3448 | 20 | — | 0085-key-tabs-fit.js |
| lowScreen | 3483 | 1 | — | 0085-key-tabs-fit.js |
| fitLowKeys | 3484 | 19 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3520 | 1 | — | 0086-key-modes.js |
| kmParen | 3522 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3528 | 5 | — | 0086-key-modes.js |
| kmBuild | 3533 | 12 | — | 0086-key-modes.js |
| firstModes | 3554 | 5 | — | 0086-key-modes.js |
| kmTitle | 3567 | 1 | — | 0086-key-modes.js |
| kmChoose | 3568 | 5 | — | 0086-key-modes.js |
| kmSet | 3573 | 5 | — | 0086-key-modes.js |
| kmSync | 3579 | 23 | — | 0086-key-modes.js |
| kmLeave | 3603 | 1 | — | 0086-key-modes.js |
| focusExpr | 3604 | 11 | — | 0090-elements-2.js |
| normalizeJa | 3618 | 10 | — | 0090-elements-2.js |
| normalizeExpr | 3638 | 9 | — | 0090-elements-2.js |
| givenRead | 3654 | 61 | — | 0090-elements-2.js |
| stopped | 3716 | 1 | — | 0090-elements-2.js |
| partOnly | 3718 | 14 | — | 0090-elements-2.js |
| leftOver | 3733 | 4 | — | 0090-elements-2.js |
| normalizeField | 3740 | 7 | — | 0090-elements-2.js |
| draftNow | 3752 | 1 | — | 0090-elements-2.js |
| syncTyping | 3793 | 1 | — | 0090-elements-2.js |
| widthsNow | 3798 | 1 | — | 0090-elements-2.js |
| exprChanged | 3801 | 22 | previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3825 | 1 | — | 0090-elements-2.js |
| asRead | 3826 | 1 | — | 0090-elements-2.js |
| treeProblem | 3834 | 30 | — | 0090-elements-2.js |
| isOpen | 3865 | 1 | — | 0090-elements-2.js |
| updateMathView | 3869 | 32 | — | 0090-elements-2.js |
| sameAsNotation | 3902 | 9 | — | 0090-elements-2.js |
| mathMarks | 3914 | 9 | — | 0090-elements-2.js |
| naturalSource | 3929 | 8 | — | 0090-elements-2.js |
| revealAt | 3937 | 10 | — | 0090-elements-2.js |
| revealIn | 3948 | 5 | — | 0090-elements-2.js |
| inputNotes | 3999 | 72 | — | 0090-elements-2.js |
| withNotes | 4073 | 10 | — | 0090-elements-2.js |
| previewFor | 4085 | 24 | — | 0090-elements-2.js |
| previewAnswer | 4110 | 9 | — | 0090-elements-2.js |
| previewRefs | 4122 | 9 | — | 0090-elements-2.js |
| stopPreview | 4133 | 1 | previewAgain | 0090-elements-2.js |
| runPreview | 4134 | 32 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 4173 | 17 | — | 0090-elements-2.js |
| resultOf | 4192 | 1 | — | 0090-elements-2.js |
| shownText | 4193 | 6 | — | 0090-elements-2.js |
| displayResult | 4199 | 7 | — | 0090-elements-2.js |
| typedAgain | 4210 | 5 | — | 0090-elements-2.js |
| copyResultText | 4215 | 5 | — | 0090-elements-2.js |
| latexOf | 4223 | 31 | — | 0090-elements-2.js |
| unitsTeX | 4257 | 20 | — | 0090-elements-2.js |
| ungroupText | 4279 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 4285 | 4 | — | 0090-elements-2.js |
| resultText | 4289 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4300 | 40 | — | 0090-elements-2.js |
| supText | 4353 | 1 | — | 0090-elements-2.js |
| topApprox | 4355 | 13 | — | 0090-elements-2.js |
| answerWords | 4371 | 6 | — | 0090-elements-2.js |
| LIST_SEP | 4379 | 1 | — | 0090-elements-2.js |
| solved | 4380 | 1 | — | 0090-elements-2.js |
| resultLines | 4389 | 7 | — | 0090-elements-2.js |
| hasUnits | 4397 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4405 | 7 | — | 0090-elements-2.js |
| numberNodes | 4415 | 41 | — | 0090-elements-2.js |
| plainInto | 4457 | 14 | — | 0090-elements-2.js |
| groupText | 4477 | 14 | — | 0090-elements-2.js |
| mathWords | 4495 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4559 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4590 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4627 | 13 | — | 0090-elements-2.js |
| showResult | 4641 | 9 | — | 0090-elements-2.js |
| nearFit | 4650 | 12 | — | 0090-elements-2.js |
| showOnly | 4662 | 20 | — | 0090-elements-2.js |
| showReply | 4682 | 1 | — | 0090-elements-2.js |
| fitLines | 4685 | 37 | — | 0090-elements-2.js |
| isMathWord | 4725 | 1 | — | 0090-elements-2.js |
| mathResult | 4728 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4943 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4944 | 6 | — | 0090-elements-2.js |
| argName | 5030 | 8 | — | 0090-elements-2.js |
| argNames | 5038 | 1 | — | 0090-elements-2.js |
| kindText | 5039 | 7 | — | 0090-elements-2.js |
| lineMessage | 5049 | 1 | — | 0090-elements-2.js |
| localMessage | 5050 | 1 | — | 0090-elements-2.js |
| engineMessage | 5051 | 16 | — | 0090-elements-2.js |
| sayable | 5075 | 1 | — | 0090-elements-2.js |
| POLE | 5076 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 5077 | 1 | — | 0090-elements-2.js |
| typedCall | 5079 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 5083 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 5094 | 1 | — | 0100-giac-1.js |
| casKind | 5098 | 4 | — | 0100-giac-1.js |
| lateReply | 5102 | 1 | — | 0100-giac-1.js |
| casUnsolved | 5104 | 10 | — | 0100-giac-1.js |
| typedDecimal | 5117 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 5118 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 5128 | 7 | — | 0100-giac-1.js |
| casHint | 5136 | 13 | — | 0100-giac-1.js |
| casLoad | 5152 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 5156 | 9 | — | 0100-giac-1.js |
| casFailText | 5167 | 1 | — | 0100-giac-1.js |
| casPlain | 5174 | 1 | — | 0100-giac-1.js |
| casShownPlain | 5175 | 1 | — | 0100-giac-1.js |
| casPlainReply | 5180 | 6 | — | 0100-giac-1.js |
| casChecks | 5189 | 1 | — | 0100-giac-1.js |
| casSame | 5190 | 1 | — | 0100-giac-1.js |
| casClose | 5190 | 1 | — | 0100-giac-1.js |
| casBoolNum | 5191 | 1 | — | 0100-giac-1.js |
| casCheck | 5191 | 1 | — | 0100-giac-1.js |
| casPoleFail | 5198 | 26 | — | 0100-giac-1.js |
| casSidesFail | 5228 | 21 | — | 0100-giac-1.js |
| casAngled | 5254 | 1 | — | 0100-giac-1.js |
| giacPairExact | 5260 | 16 | — | 0100-giac-1.js |
| casSigned | 5279 | 9 | — | 0100-giac-1.js |
| casTry | 5289 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5437 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5460 | 65 | — | 0100-giac-1.js |
| whyNone | 5526 | 6 | — | 0100-giac-1.js |
| topArgs | 5533 | 10 | — | 0100-giac-1.js |
| orderNote | 5545 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5548 | 1 | — | 0100-giac-1.js |
| engineForm | 5549 | 1 | — | 0100-giac-1.js |
| exactAgain | 5560 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5571 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5609 | 15 | — | 0100-giac-1.js |
| quantityName | 5624 | 1 | — | 0100-giac-1.js |
| dimText | 5626 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5638 | 4 | — | 0100-giac-1.js |
| unitsNamed | 5648 | 11 | — | 0100-giac-1.js |
| targetOf | 5660 | 19 | — | 0100-giac-1.js |
| dimSum | 5680 | 1 | — | 0100-giac-1.js |
| powersOf | 5681 | 1 | — | 0100-giac-1.js |
| sourceOf | 5683 | 17 | — | 0100-giac-1.js |
| KIND_NAME | 5702 | 1 | — | 0100-giac-1.js |
| oneOfKinds | 5703 | 1 | — | 0100-giac-1.js |
| otherKind | 5704 | 1 | — | 0100-giac-1.js |
| nearKind | 5707 | 2 | — | 0100-giac-1.js |
| showUnitLine | 5765 | 25 | — | 0100-giac-1.js |
| showPreview | 5798 | 6 | liveRes | 0100-giac-1.js |
| squashExpr | 5808 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5809 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5810 | 39 | — | 0100-giac-1.js |
| inchHint | 5852 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5866 | 1 | — | 0100-giac-1.js |
| symbolNote | 5869 | 21 | — | 0100-giac-1.js |
| inNote | 5891 | 4 | — | 0100-giac-1.js |
| inchNote | 5895 | 10 | — | 0100-giac-1.js |
| cutMessage | 5906 | 6 | — | 0100-giac-1.js |
| STARTING | 5913 | 1 | — | 0100-giac-1.js |
| fieldEnd | 5928 | 1 | — | 0100-giac-1.js |
| fieldStep | 5929 | 1 | — | 0100-giac-1.js |
| later | 5930 | 1 | — | 0100-giac-1.js |
| waits | 5931 | 1 | — | 0100-giac-1.js |
| commit | 5952 | 17 | committing, stopping | 0100-giac-1.js |
| sayNote | 5971 | 5 | — | 0100-giac-1.js |
| unanswered | 5978 | 7 | — | 0100-giac-1.js |
| exactCame | 5988 | 3 | — | 0100-giac-1.js |
| commitWork | 5991 | 270 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 6276 | 1 | — | 0100-giac-1.js |
| keptStale | 6277 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 6281 | 1 | — | 0100-giac-1.js |
| flashRecorded | 6285 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 6296 | 11 | — | 0100-giac-1.js |
| keepLine | 6307 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 6348 | 20 | — | 0100-giac-1.js |
| releaseKept | 6370 | 32 | kept | 0100-giac-1.js |
| keptRoom | 6403 | 1 | — | 0100-giac-1.js |
| keptCut | 6410 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6461 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6486 | 15 | defCount | 0100-giac-1.js |
| saveArgs | 6519 | 16 | — | 0100-giac-1.js |
| definitionKept | 6537 | 23 | — | 0100-giac-1.js |
| definitionMade | 6560 | 11 | — | 0100-giac-1.js |
| setInput | 6571 | 13 | — | 0100-giac-1.js |
| hasAns | 6590 | 1 | — | 0110-giac-2.js |
| ansResolved | 6591 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6612 | 7 | — | 0110-giac-2.js |
| announce | 6644 | 7 | — | 0110-giac-2.js |
| formBoxes | 6677 | 1 | — | 0110-giac-2.js |
| cfRow | 6679 | 1 | — | 0110-giac-2.js |
| cfCol | 6680 | 1 | — | 0110-giac-2.js |
| cfOp | 6681 | 1 | — | 0110-giac-2.js |
| cfBig | 6682 | 1 | — | 0110-giac-2.js |
| cfT | 6683 | 1 | — | 0110-giac-2.js |
| cfLbl | 6684 | 1 | — | 0110-giac-2.js |
| textWidth | 6784 | 1 | — | 0110-giac-2.js |
| cfTeX | 6786 | 1 | — | 0110-giac-2.js |
| renderTeX | 6787 | 4 | — | 0110-giac-2.js |
| scanBox | 6795 | 11 | — | 0110-giac-2.js |
| boxText | 6807 | 5 | — | 0110-giac-2.js |
| asUnknown | 6815 | 5 | — | 0110-giac-2.js |
| formUnknown | 6823 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6825 | 9 | — | 0110-giac-2.js |
| formVar | 6835 | 5 | — | 0110-giac-2.js |
| formValue | 6840 | 10 | — | 0110-giac-2.js |
| eqNames | 6851 | 4 | — | 0110-giac-2.js |
| countEq | 6855 | 1 | — | 0110-giac-2.js |
| formProblems | 6857 | 36 | — | 0110-giac-2.js |
| formMissing | 6894 | 9 | — | 0110-giac-2.js |
| openForm | 6904 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 7027 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 7089 | 24 | — | 0110-giac-2.js |
| matrixLayout | 7113 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 7163 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 7167 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 7202 | 7 | — | 0110-giac-2.js |
| showCellPos | 7209 | 5 | — | 0110-giac-2.js |
| matrixExpr | 7214 | 27 | — | 0110-giac-2.js |
| equationsLayout | 7243 | 10 | — | 0110-giac-2.js |
| saveEqCells | 7253 | 1 | — | 0110-giac-2.js |
| buildEquations | 7254 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 7288 | 2 | — | 0110-giac-2.js |
| removeEquation | 7290 | 10 | — | 0110-giac-2.js |
| eqVarNames | 7301 | 6 | — | 0110-giac-2.js |
| eqSide | 7308 | 5 | — | 0110-giac-2.js |
| solveExpr | 7313 | 13 | — | 0110-giac-2.js |
| matrixProblem | 7327 | 4 | — | 0110-giac-2.js |
| closeForm | 7331 | 11 | editTarget | 0110-giac-2.js |
| formNext | 7343 | 4 | — | 0110-giac-2.js |
| focusBox | 7350 | 8 | editTarget | 0110-giac-2.js |
| formMove | 7359 | 11 | — | 0110-giac-2.js |
| formEnter | 7373 | 17 | — | 0110-giac-2.js |
| formChanged | 7390 | 68 | — | 0110-giac-2.js |
| revealResult | 7462 | 14 | — | 0110-giac-2.js |
| formInsert | 7477 | 16 | — | 0110-giac-2.js |
| formCalculate | 7493 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7526 | 8 | — | 0110-giac-2.js |
| formRestore | 7534 | 8 | — | 0110-giac-2.js |
| formRemember | 7543 | 19 | — | 0110-giac-2.js |
| keepDraft | 7565 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7570 | 5 | — | 0110-giac-2.js |
| formStep | 7576 | 14 | — | 0110-giac-2.js |
| formClear | 7590 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7601 | 23 | — | 0110-giac-2.js |
| matrixCells | 7625 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7635 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7648 | 8 | — | 0110-giac-2.js |
| tableIn | 7665 | 18 | — | 0110-giac-2.js |
| splitRow | 7683 | 1 | — | 0110-giac-2.js |
| pasteValue | 7699 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7707 | 10 | — | 0110-giac-2.js |
| pastedValues | 7718 | 7 | — | 0110-giac-2.js |
| pastedCells | 7726 | 8 | — | 0110-giac-2.js |
| pasteText | 7736 | 6 | — | 0110-giac-2.js |
| clipApi | 7745 | 1 | — | 0110-giac-2.js |
| clipShow | 7748 | 4 | — | 0110-giac-2.js |
| clipLook | 7752 | 8 | — | 0110-giac-2.js |
| clipPaste | 7760 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7773 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7842 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7851 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7880 | 27 | — | 0110-giac-2.js |
| parseBlock | 7908 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7922 | 21 | — | 0110-giac-2.js |
| formPaste | 7943 | 28 | — | 0110-giac-2.js |
| splitTop | 7973 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7984 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 8027 | 9 | — | 0110-giac-2.js |
| hasX | 8042 | 1 | — | 0110-giac-2.js |
| r6 | 8043 | 1 | — | 0110-giac-2.js |
| eqVars | 8044 | 4 | — | 0110-giac-2.js |
| formGraphable | 8048 | 19 | — | 0110-giac-2.js |
| resultNumbers | 8068 | 12 | — | 0110-giac-2.js |
| around | 8080 | 1 | — | 0110-giac-2.js |
| pairText | 8082 | 1 | — | 0110-giac-2.js |
| formGraph | 8083 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 8167 | 11 | — | 0120-giac-3.js |
| plotSystem | 8179 | 15 | — | 0120-giac-3.js |
| matrixRows | 8205 | 15 | — | 0120-giac-3.js |
| graphRoute | 8220 | 39 | — | 0120-giac-3.js |
| graphOf | 8259 | 23 | — | 0120-giac-3.js |
| graphLabel | 8283 | 2 | — | 0120-giac-3.js |
| plottable | 8290 | 3 | — | 0120-giac-3.js |
| updateNextBox | 8299 | 1 | — | 0120-giac-3.js |
| beforeClose | 8301 | 4 | — | 0120-giac-3.js |
| selectBox | 8307 | 17 | — | 0120-giac-3.js |
| firstPart | 8326 | 1 | — | 0120-giac-3.js |
| referenceParts | 8340 | 1 | — | 0120-giac-3.js |
| referenceText | 8341 | 1 | — | 0120-giac-3.js |
| replaceRefs | 8342 | 1 | — | 0120-giac-3.js |
| lineRefs | 8344 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 8345 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 8372 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8394 | 1 | — | 0120-giac-3.js |
| asValue | 8397 | 1 | — | 0120-giac-3.js |
| refsPut | 8399 | 23 | — | 0120-giac-3.js |
| putAns | 8428 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8439 | 1 | — | 0120-giac-3.js |
| isOwnName | 8450 | 1 | — | 0120-giac-3.js |
| ansApart | 8451 | 1 | — | 0120-giac-3.js |
| ansFixed | 8452 | 12 | — | 0120-giac-3.js |
| ansNot | 8464 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8478 | 1 | — | 0120-giac-3.js |
| hasConstant | 8511 | 4 | — | 0120-giac-3.js |
| rowValue | 8516 | 9 | — | 0120-giac-3.js |
| wrapValue | 8530 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8533 | 7 | — | 0120-giac-3.js |
| roundHowText | 8541 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8547 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8553 | 1 | — | 0120-giac-3.js |
| sureZeros | 8558 | 6 | — | 0120-giac-3.js |
| endsOf | 8565 | 4 | — | 0120-giac-3.js |
| endsOfEach | 8569 | 1 | — | 0120-giac-3.js |
| farFrom | 8571 | 8 | — | 0120-giac-3.js |
| halfUlp | 8580 | 1 | — | 0120-giac-3.js |
| keptValue | 8588 | 11 | — | 0120-giac-3.js |
| applyUnc | 8601 | 1 | — | 0120-giac-3.js |
| settlePM | 8606 | 1 | — | 0120-giac-3.js |
| settleUnc | 8611 | 24 | — | 0120-giac-3.js |
| pmRight | 8652 | 1 | — | 0120-giac-3.js |
| lossKind | 8653 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8668 | 1 | — | 0120-giac-3.js |
| lossFound | 8672 | 18 | — | 0120-giac-3.js |
| settleLoss | 8692 | 35 | — | 0120-giac-3.js |
| lossPreview | 8729 | 6 | — | 0120-giac-3.js |
| decParts | 8737 | 1 | — | 0120-giac-3.js |
| sigDigits | 8739 | 1 | — | 0120-giac-3.js |
| roundSig | 8741 | 1 | — | 0120-giac-3.js |
| decAgree | 8743 | 1 | — | 0120-giac-3.js |
| curPrecision | 8745 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8749 | 1 | — | 0120-giac-3.js |
| ansBack | 8765 | 9 | ansLater | 0120-giac-3.js |
| isSure | 8782 | 1 | — | 0120-giac-3.js |
| bigGet | 8788 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8791 | 1 | — | 0120-giac-3.js |
| bigTried | 8792 | 1 | — | 0120-giac-3.js |
| hpGet | 8793 | 1 | — | 0120-giac-3.js |
| selUnc | 8797 | 5 | — | 0120-giac-3.js |
| lineUsable | 8803 | 1 | — | 0120-giac-3.js |
| refApprox | 8805 | 7 | — | 0120-giac-3.js |
| refineRefs | 8816 | 36 | — | 0120-giac-3.js |
| askExact | 8862 | 8 | — | 0120-giac-3.js |
| askValue | 8870 | 14 | — | 0120-giac-3.js |
| sameAsShown | 8886 | 23 | — | 0120-giac-3.js |
| knowSure | 8911 | 26 | — | 0120-giac-3.js |
| sureRefs | 8938 | 6 | — | 0120-giac-3.js |
| lineAgain | 8949 | 1 | — | 0120-giac-3.js |
| ungrouped | 8950 | 1 | — | 0120-giac-3.js |
| bigExact | 8951 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8992 | 11 | — | 0120-giac-3.js |
| startsWithValue | 9004 | 6 | — | 0120-giac-3.js |
| isFunctionName | 9010 | 4 | — | 0120-giac-3.js |
| insertResult | 9015 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 9053 | 9 | — | 0120-giac-3.js |
| dropTapMark | 9062 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 9064 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 9070 | 1 | — | 0120-giac-3.js |
| paintTapMark | 9071 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 9079 | 1 | — | 0120-giac-3.js |
| renderHistory | 9087 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 9126 | 6 | — | 0120-giac-3.js |
| drawOlder | 9132 | 16 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 9149 | 1 | — | 0120-giac-3.js |
| prettyExpr | 9153 | 12 | — | 0120-giac-3.js |
| historyItem | 9166 | 62 | — | 0120-giac-3.js |
| fitResultBox | 9230 | 21 | — | 0120-giac-3.js |
| fitMatrices | 9256 | 16 | — | 0120-giac-3.js |
| oneItems | 9279 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 9280 | 1 | — | 0120-giac-3.js |
| oneLineMay | 9281 | 11 | — | 0120-giac-3.js |
| oneLines | 9292 | 14 | — | 0120-giac-3.js |
| edgeFade | 9308 | 6 | — | 0120-giac-3.js |
| fadeSel | 9318 | 1 | — | 0120-giac-3.js |
| fadesIn | 9319 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 9332 | 9 | — | 0120-giac-3.js |
| bindLongPress | 9345 | 27 | — | 0120-giac-3.js |
| placeNumbers | 9379 | 16 | numQ | 0120-giac-3.js |
| lineFsMax | 9401 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9402 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9410 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9445 | 1 | — | 0120-giac-3.js |
| historyMenu | 9446 | 93 | — | 0120-giac-3.js |
| functionOfX | 9541 | 8 | — | 0120-giac-3.js |
| outerParens | 9550 | 5 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9565 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9624 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9634 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9646 | 15 | — | 0130-next-steps-and-details-1.js |
| runStep | 9661 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9666 | 12 | — | 0130-next-steps-and-details-1.js |
| formSays | 9679 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9681 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9694 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9697 | 14 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9718 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9724 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9725 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9732 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9762 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9763 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9767 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9785 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9903 | 41 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9951 | 189 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 10140 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 10202 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 10237 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 10258 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 11372 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11386 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11389 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11395 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11396 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11413 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11417 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11418 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11430 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11440 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11502 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11542 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11675 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11712 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11719 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11720 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11732 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11733 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11734 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11735 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11741 | 27 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11768 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11780 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11787 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11803 | 47 | — | 0150-a-line-of-the.js |
| liveCell | 11857 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11899 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11908 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11917 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11926 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11936 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11952 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11960 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11966 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11982 | 1 | — | 0150-a-line-of-the.js |
| endHistEdit | 11986 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11998 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11999 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 12001 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 12004 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 12010 | 12 | — | 0150-a-line-of-the.js |
| mayHide | 12026 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 12027 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 12029 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 12036 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 12057 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 12068 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 12079 | 19 | — | 0150-a-line-of-the.js |
| ownAns | 12102 | 9 | — | 0150-a-line-of-the.js |
| heldFor | 12112 | 6 | — | 0150-a-line-of-the.js |
| memValue | 12122 | 6 | — | 0150-a-line-of-the.js |
| memPut | 12129 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 12137 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 12138 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 12187 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 12191 | 12 | — | 0150-a-line-of-the.js |
| recalcNamed | 12203 | 45 | — | 0150-a-line-of-the.js |
| spreadAsked | 12257 | 7 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 12269 | 14 | — | 0150-a-line-of-the.js |
| defAbove | 12287 | 1 | — | 0150-a-line-of-the.js |
| namesOf | 12288 | 1 | — | 0150-a-line-of-the.js |
| usedInDef | 12289 | 1 | — | 0150-a-line-of-the.js |
| namesPast | 12289 | 1 | — | 0150-a-line-of-the.js |
| nameGone | 12289 | 1 | — | 0150-a-line-of-the.js |
| ownNames | 12293 | 11 | — | 0150-a-line-of-the.js |
| staleNote | 12304 | 1 | — | 0150-a-line-of-the.js |
| goneMessage | 12305 | 1 | — | 0150-a-line-of-the.js |
| giveLine | 12311 | 16 | — | 0150-a-line-of-the.js |
| giveNames | 12328 | 6 | — | 0150-a-line-of-the.js |
| namesBack | 12335 | 7 | — | 0150-a-line-of-the.js |
| editDependents | 12346 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 12354 | 25 | — | 0150-a-line-of-the.js |
| isAnsNow | 12382 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 12384 | 14 | — | 0150-a-line-of-the.js |
| redrawEntries | 12398 | 11 | — | 0150-a-line-of-the.js |
| revealHistLine | 12413 | 32 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12446 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12460 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12467 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12468 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12480 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12485 | 161 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12647 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12657 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12675 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12684 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12705 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12711 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12732 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12738 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12748 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12763 | 25 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12796 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12801 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12840 | 12 | — | 0150-a-line-of-the.js |
| sheetName | 12868 | 4 | — | 0150-a-line-of-the.js |
| layers | 12872 | 17 | — | 0150-a-line-of-the.js |
| panel | 12891 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12936 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 13011 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 13042 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 13059 | 50 | — | 0150-a-line-of-the.js |
| openRates | 13110 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 13140 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 13167 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 13172 | 14 | — | 0160-examples.js |
| runStarter | 13186 | 6 | nextOpts | 0160-examples.js |
| inRadians | 13196 | 1 | — | 0160-examples.js |
| useExample | 13338 | 4 | — | 0160-examples.js |
| openExamples | 13342 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 13378 | 8 | — | 0170-catalogs.js |
| readCatalog | 13393 | 33 | — | 0170-catalogs.js |
| addPrefixed | 13459 | 8 | — | 0170-catalogs.js |
| addCurrencies | 13467 | 7 | — | 0170-catalogs.js |
| catName | 13515 | 1 | — | 0170-catalogs.js |
| openCatalog | 13685 | 67 | — | 0170-catalogs.js |
| localName | 13757 | 8 | — | 0170-catalogs.js |
| catalogRow | 13765 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13805 | 6 | — | 0170-catalogs.js |
| argSep | 13813 | 1 | — | 0170-catalogs.js |
| syntaxText | 13814 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13825 | 4 | — | 0170-catalogs.js |
| useItem | 13829 | 5 | — | 0170-catalogs.js |
| unitText | 13872 | 5 | — | 0170-catalogs.js |
| loadSugData | 13877 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13884 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13912 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13928 | 15 | — | 0170-catalogs.js |
| unitsIn | 13945 | 14 | — | 0170-catalogs.js |
| unitNote | 13959 | 1 | — | 0170-catalogs.js |
| conversionChips | 13999 | 13 | — | 0170-catalogs.js |
| nameChips | 14014 | 40 | — | 0170-catalogs.js |
| unitCategory | 14055 | 4 | — | 0170-catalogs.js |
| showSuggest | 14059 | 11 | — | 0170-catalogs.js |
| applySuggest | 14071 | 21 | — | 0170-catalogs.js |
| ARG_WORDS | 14097 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 14139 | 62 | — | 0170-catalogs.js |
| argContext | 14207 | 18 | — | 0170-catalogs.js |
| updateArgHint | 14225 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 14262 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 14294 | 1 | — | 0180-plot.js |
| topParts | 14296 | 12 | — | 0180-plot.js |
| topEquals | 14309 | 9 | — | 0180-plot.js |
| polarText | 14319 | 1 | — | 0180-plot.js |
| lineItems | 14321 | 28 | — | 0180-plot.js |
| equal2dKey | 14353 | 1 | — | 0180-plot.js |
| equal2dFor | 14354 | 9 | — | 0180-plot.js |
| plotItems | 14363 | 7 | — | 0180-plot.js |
| itemDefines | 14373 | 1 | — | 0180-plot.js |
| boxKind | 14388 | 1 | — | 0180-plot.js |
| tRange | 14390 | 1 | — | 0180-plot.js |
| sampleCurve | 14392 | 28 | — | 0180-plot.js |
| marchCells | 14422 | 48 | — | 0180-plot.js |
| gridAxis | 14470 | 1 | — | 0180-plot.js |
| computeImplicit | 14472 | 50 | — | 0180-plot.js |
| implicitWindow | 14523 | 8 | — | 0180-plot.js |
| shownExpr | 14534 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14546 | 1 | — | 0190-sliders.js |
| fkLetters | 14549 | 4 | — | 0190-sliders.js |
| sliderLetters | 14553 | 10 | — | 0190-sliders.js |
| withSliders | 14564 | 4 | — | 0190-sliders.js |
| sliderOf | 14571 | 9 | — | 0190-sliders.js |
| sliderSet | 14580 | 5 | — | 0190-sliders.js |
| sliderValues | 14585 | 5 | — | 0190-sliders.js |
| sliderShown | 14590 | 1 | — | 0190-sliders.js |
| sliderBox | 14593 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14721 | 22 | — | 0190-sliders.js |
| sliderGif | 14745 | 39 | — | 0190-sliders.js |
| frameWithBand | 14785 | 12 | — | 0190-sliders.js |
| closedCurve | 14799 | 6 | — | 0190-sliders.js |
| selfCrossings | 14811 | 35 | — | 0190-sliders.js |
| crossesItself | 14846 | 40 | — | 0190-sliders.js |
| polarCover | 14895 | 42 | — | 0190-sliders.js |
| overlapShare | 14937 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14977 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 15008 | 1 | — | 0190-sliders.js |
| curveValue | 15009 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 15030 | 23 | — | 0190-sliders.js |
| computeCurves | 15053 | 12 | — | 0190-sliders.js |
| curvesBox | 15066 | 8 | — | 0190-sliders.js |
| drawCurves | 15074 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 15094 | 10 | — | 0190-sliders.js |
| openPlot | 15104 | 213 | — | 0190-sliders.js |
| openPlotWith | 15325 | 30 | — | 0190-sliders.js |
| askEngine | 15360 | 4 | — | 0190-sliders.js |
| askNumber | 15369 | 4 | — | 0190-sliders.js |
| askText | 15375 | 1 | — | 0190-sliders.js |
| withoutC | 15379 | 8 | — | 0190-sliders.js |
| applyPending | 15388 | 45 | — | 0190-sliders.js |
| compute | 15433 | 98 | — | 0190-sliders.js |
| autoView | 15531 | 50 | — | 0190-sliders.js |
| ctlRoom | 15582 | 4 | — | 0190-sliders.js |
| withoutRoom | 15587 | 5 | — | 0190-sliders.js |
| gifRoom | 15593 | 5 | — | 0190-sliders.js |
| niceStep | 15598 | 6 | — | 0190-sliders.js |
| fmt | 15605 | 7 | — | 0190-sliders.js |
| gridValues | 15614 | 8 | — | 0190-sliders.js |
| viewOk | 15623 | 4 | — | 0190-sliders.js |
| draw | 15627 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15738 | 27 | — | 0190-sliders.js |
| shortValue | 15767 | 10 | — | 0190-sliders.js |
| zoom | 15777 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15808 | 134 | — | 0190-sliders.js |
| showPoint | 15942 | 22 | — | 0190-sliders.js |
| setItems | 15965 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15997 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 16045 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 16046 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 16051 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 16070 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 16074 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 16075 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 16090 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 16119 | 10 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 16133 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 16158 | 53 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 16221 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 16226 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 16227 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 16229 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 16233 | 10 | — | 0210-integrals-for-lengths-areas.js |
| arcText | 16245 | 13 | — | 0210-integrals-for-lengths-areas.js |
| symText | 16259 | 5 | — | 0210-integrals-for-lengths-areas.js |
| surfaceText | 16265 | 4 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 16274 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 16300 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 16318 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 16342 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 16354 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 16363 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 16366 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 16368 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 16376 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 16396 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 16419 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 16427 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 16429 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 16443 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 16469 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 16471 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 16477 | 15 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16499 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16501 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16521 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16544 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16550 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16558 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16580 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16611 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16617 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16627 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16659 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16679 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16681 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16691 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16709 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16717 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16726 | 25 | — | 0220-only-where-the-functions.js |
| intersectParts | 16754 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16766 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16779 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16781 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16786 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16792 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16793 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16795 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16796 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16803 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16813 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16821 | 51 | — | 0220-only-where-the-functions.js |
| cuspsOf | 16873 | 19 | — | 0220-only-where-the-functions.js |
| arcByValues | 16894 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16899 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16907 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16922 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16954 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 17023 | 65 | — | 0230-area.js |
| syncAreaBox | 17089 | 8 | — | 0230-area.js |
| setAreaOpen | 17099 | 11 | — | 0230-area.js |
| revToggled | 17112 | 11 | — | 0230-area.js |
| revFailed | 17131 | 6 | — | 0230-area.js |
| revLit | 17137 | 1 | — | 0230-area.js |
| revTo3d | 17138 | 25 | — | 0230-area.js |
| revHint | 17165 | 13 | — | 0230-area.js |
| revReady | 17180 | 7 | — | 0230-area.js |
| buildShapes | 17191 | 27 | — | 0230-area.js |
| buildShapes2d | 17218 | 1 | — | 0230-area.js |
| drawShape2d | 17221 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 17233 | 23 | — | 0230-area.js |
| areaG | 17256 | 1 | — | 0230-area.js |
| areaTyped | 17260 | 1 | — | 0230-area.js |
| areaPairChanged | 17261 | 69 | — | 0230-area.js |
| areaEdgeMoved | 17333 | 16 | — | 0230-area.js |
| findCrossings | 17353 | 52 | — | 0230-area.js |
| crossingsOver | 17408 | 12 | — | 0230-area.js |
| short | 17421 | 1 | — | 0230-area.js |
| splitRoots | 17423 | 8 | — | 0230-area.js |
| computeArea | 17434 | 12 | — | 0230-area.js |
| areaNotDrawn | 17447 | 10 | — | 0230-area.js |
| areaKey | 17458 | 4 | — | 0230-area.js |
| showAreaMode | 17462 | 7 | — | 0230-area.js |
| setAreaMode | 17469 | 11 | — | 0230-area.js |
| revealArea | 17481 | 9 | — | 0230-area.js |
| computeAreaOnly | 17491 | 95 | — | 0230-area.js |
| seriesY | 17588 | 11 | — | 0230-area.js |
| drawArea | 17599 | 88 | — | 0230-area.js |
| fmtK | 17688 | 5 | — | 0230-area.js |
| revState | 17694 | 4 | — | 0230-area.js |
| revUndoable | 17698 | 12 | — | 0230-area.js |
| revRestore | 17710 | 7 | — | 0230-area.js |
| revOpen | 17718 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17737 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17738 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17740 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17745 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17757 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17760 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17773 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17788 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17837 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17844 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17851 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17862 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17885 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17906 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17920 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17930 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17934 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 17989 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 17991 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 18137 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 18164 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 18255 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 18401 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 18433 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 18446 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 18462 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 18463 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 18465 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 18477 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 18490 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 18497 | 4 | — | 0240-solids-of-revolution.js |
| radText | 18501 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18512 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18718 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18735 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18901 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18919 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18922 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18946 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18966 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18973 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 18998 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 19011 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 19077 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 19190 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 19225 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 19238 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 19268 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 19290 | 1 | — | 0260-volume.js |
| shapeTo3d | 19292 | 7 | — | 0260-volume.js |
| buildVolume3d | 19299 | 146 | — | 0260-volume.js |
| volumeAuto | 19447 | 10 | — | 0260-volume.js |
| volumeAndSurface | 19459 | 7 | — | 0260-volume.js |
| drawSphere | 19468 | 26 | — | 0260-volume.js |
| clearVolume | 19495 | 8 | — | 0260-volume.js |
| setVolumeShade | 19505 | 15 | — | 0260-volume.js |
| solidNow | 19528 | 7 | — | 0260-volume.js |
| showSolidValues | 19535 | 17 | — | 0260-volume.js |
| solidRefresh | 19553 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19558 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19565 | 30 | — | 0260-volume.js |
| volumeSetup | 19596 | 10 | — | 0260-volume.js |
| realRegion | 19616 | 10 | — | 0260-volume.js |
| findRealRegion | 19626 | 58 | — | 0260-volume.js |
| signChanges | 19685 | 9 | — | 0260-volume.js |
| polar | 19694 | 1 | — | 0260-volume.js |
| regionExpr | 19697 | 6 | — | 0260-volume.js |
| regionNumeric | 19705 | 10 | — | 0260-volume.js |
| regionDigits | 19716 | 1 | — | 0260-volume.js |
| regionExact | 19722 | 1 | — | 0260-volume.js |
| regionIntegral | 19725 | 8 | — | 0260-volume.js |
| aboutValue | 19734 | 1 | — | 0260-volume.js |
| computeVolume | 19737 | 32 | — | 0260-volume.js |
| encOffer | 19772 | 9 | — | 0260-volume.js |
| computeSurface | 19783 | 71 | — | 0260-volume.js |
| encD | 19877 | 1 | — | 0260-volume.js |
| encGrid | 19879 | 5 | — | 0260-volume.js |
| encParts | 19885 | 22 | — | 0260-volume.js |
| encEdge | 19909 | 14 | — | 0260-volume.js |
| nearSimples | 19924 | 12 | — | 0260-volume.js |
| nearSimple | 19936 | 1 | — | 0260-volume.js |
| shiftSq | 19938 | 1 | — | 0260-volume.js |
| encValues | 19940 | 1 | — | 0260-volume.js |
| encRound | 19942 | 39 | — | 0260-volume.js |
| encRect | 19983 | 33 | — | 0260-volume.js |
| encSum | 20018 | 28 | — | 0260-volume.js |
| encNumeric | 20048 | 6 | — | 0260-volume.js |
| encText | 20055 | 12 | — | 0260-volume.js |
| encExpr | 20069 | 13 | — | 0260-volume.js |
| encIntegral | 20084 | 20 | — | 0260-volume.js |
| encRegion | 20107 | 34 | — | 0260-volume.js |
| computeEnclosed | 20142 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 20232 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 20233 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 20246 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 20258 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 20279 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 20281 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 20381 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 20454 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 20471 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 20471 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 20473 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 20481 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 20496 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 20504 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20510 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20545 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20555 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20567 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20651 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20657 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20666 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20745 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20747 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20756 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20781 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20812 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20878 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20898 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20911 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20922 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20923 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20929 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20987 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 20988 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 20988 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 20989 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 20990 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 20991 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 20992 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 21029 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 21043 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 21044 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 21050 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 21074 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 21083 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 21118 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 21125 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 21128 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 21135 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 21153 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 21160 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 21188 | 6 | — | 0290-3d-plot-1.js |
| hexRgb | 21194 | 1 | — | 0290-3d-plot-1.js |
| build3d | 21195 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 21385 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 21398 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 21448 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 21456 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 21472 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21506 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21524 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21525 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21532 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21538 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21550 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21555 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21570 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21589 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21610 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21660 | 10 | — | 0290-3d-plot-1.js |
| labText | 21671 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21674 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21675 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21686 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21701 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21706 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21725 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21740 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21769 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21771 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21773 | 1 | — | 0290-3d-plot-1.js |
| digits | 21775 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21785 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21789 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21796 | 29 | — | 0290-3d-plot-1.js |
| digText | 21826 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21835 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21837 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21839 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21843 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21855 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21935 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21944 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21960 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21967 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 22140 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 22167 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 22196 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 22217 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 22229 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 22242 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 22255 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 22313 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 22316 | 12 | — | 0290-3d-plot-1.js |
| specRims | 22345 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 22423 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 22454 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 22495 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22540 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22547 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22553 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22562 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22567 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22573 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22574 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22575 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22579 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22580 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22581 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22589 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22641 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22665 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22722 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22752 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22785 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22809 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22816 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22875 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22882 | 177 | — | 0300-3d-plot-2.js |
| matLook | 23093 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 23112 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 23155 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 23158 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 23159 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 23161 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 23165 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 23171 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 23286 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 23335 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 23355 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 23490 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23503 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23560 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23681 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23846 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23889 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 24090 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 24111 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 24113 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 24124 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 24143 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 24174 | 1 | — | 0310-3d-plot-3.js |
| pp | 24176 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 24179 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 24186 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 24196 | 5 | — | 0310-3d-plot-3.js |
| earClip | 24203 | 32 | — | 0310-3d-plot-3.js |
| revolve | 24241 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 24281 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 24289 | 5 | — | 0310-3d-plot-3.js |
| extrude | 24296 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 24326 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 24328 | 5 | — | 0310-3d-plot-3.js |
| headPts | 24335 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 24352 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 24366 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 24441 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24556 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24626 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24655 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24708 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24733 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24792 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24804 | 251 | — | 0310-3d-plot-3.js |
| modelData | 25056 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 25060 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25847 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25860 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25881 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25912 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 26132 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 26133 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 26135 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 26144 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 26145 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 26147 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 26150 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 26151 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 26157 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 26168 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 26169 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 26182 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 26215 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 26229 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 26249 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 26272 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 26296 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 26316 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 26333 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 26338 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 26344 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 26358 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 26359 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 26384 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 26410 | 11 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 26424 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 26448 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 26461 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 26488 | 534 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 27032 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 27038 | 1 | — | 0340-solid-from-a-profile.js |
| pfRises | 27042 | 1 | — | 0340-solid-from-a-profile.js |
| pfDec | 27043 | 1 | — | 0340-solid-from-a-profile.js |
| pfFrom | 27044 | 5 | — | 0340-solid-from-a-profile.js |
| pfPoints | 27050 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 27069 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 27127 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 27131 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 27137 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 27145 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 27158 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 27363 | 50 | sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 27420 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 27423 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 27426 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 27427 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 27428 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 27454 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 27461 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 27473 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 27482 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 27502 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27525 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27531 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27535 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27554 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27592 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27636 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27670 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27672 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27673 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27679 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27681 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27693 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27706 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27718 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27729 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27748 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27761 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27783 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27790 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27802 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27807 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27852 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27880 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27895 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27943 | 247 | — | 0370-volume-from-measured-values.js |
| showSphere | 28191 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 28216 | 14 | — | 0380-user-definitions.js |
| noteNames | 28231 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 28250 | 8 | — | 0380-user-definitions.js |
| noArgument | 28259 | 1 | — | 0380-user-definitions.js |
| savedForm | 28261 | 5 | — | 0380-user-definitions.js |
| defineAgain | 28266 | 30 | — | 0380-user-definitions.js |
| renameDef | 28300 | 9 | — | 0380-user-definitions.js |
| keepSaved | 28311 | 5 | — | 0380-user-definitions.js |
| defsNow | 28359 | 4 | — | 0380-user-definitions.js |
| definitionBack | 28365 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 28381 | 1 | — | 0380-user-definitions.js |
| openDefs | 28382 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 28537 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 28545 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 28564 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28592 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28603 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28604 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 28616 | 6 | — | 0400-history-search-selection.js |
| closeHistSearch | 28623 | 7 | histQuery | 0400-history-search-selection.js |
| filterSoon | 28632 | 4 | — | 0400-history-search-selection.js |
| filterHistory | 28636 | 27 | — | 0400-history-search-selection.js |
| fitSelBar | 28682 | 5 | — | 0400-history-search-selection.js |
| openHistSelect | 28690 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28711 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28723 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28736 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28749 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28750 | 28 | — | 0400-history-search-selection.js |
| selKey | 28783 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28784 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28808 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28833 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28841 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28870 | 6 | — | 0400-history-search-selection.js |
| sameUnit | 28877 | 12 | — | 0400-history-search-selection.js |
| numbersOf | 28891 | 15 | — | 0400-history-search-selection.js |
| selMore | 28906 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 28979 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28984 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 28996 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 28997 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 29013 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 29022 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 29059 | 12 | — | 0410-memory-keys.js |
| memDecimal | 29073 | 7 | — | 0410-memory-keys.js |
| showMemory | 29080 | 12 | — | 0410-memory-keys.js |
| memOp | 29098 | 19 | memory | 0410-memory-keys.js |
| unitNow | 29118 | 1 | — | 0410-memory-keys.js |
| memRecall | 29127 | 3 | — | 0410-memory-keys.js |
| memAdd | 29132 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_24 | 29204 | 17 | — | 0420-what-is-new.js |
| NEWS_231 | 29222 | 15 | — | 0420-what-is-new.js |
| NEWS_23 | 29237 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 29254 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 29259 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 29276 | 9 | — | 0420-what-is-new.js |
| newsOlder | 29286 | 5 | — | 0420-what-is-new.js |
| CARDS | 29293 | 8 | — | 0420-what-is-new.js |
| tryTextbook | 29302 | 5 | — | 0420-what-is-new.js |
| closeNews | 29309 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 29310 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 29354 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 29377 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 29378 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 29381 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 29392 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 29394 | 4 | — | 0430-display-digits-per-screen.js |
| deviceRegion | 29422 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 29428 | 7 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 29436 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 29441 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 29450 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 29500 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 29502 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 29518 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 29528 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 29538 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 29546 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 29548 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 29569 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 29591 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 29609 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 29618 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 29635 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 29638 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 29644 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 29653 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 29663 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 29674 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29699 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29703 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29710 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29731 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29732 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29746 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29752 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29758 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29773 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29877 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29884 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 29912 | 4 | — | 0440-everyday-calculations.js |
| readBox | 29918 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 29927 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 29934 | 4 | — | 0440-everyday-calculations.js |
| monthsOf | 29941 | 1 | — | 0440-everyday-calculations.js |
| decOf | 29947 | 3 | — | 0440-everyday-calculations.js |
| decShown | 29952 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 29957 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 29958 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 29959 | 7 | — | 0440-everyday-calculations.js |
| numBox | 29968 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 29973 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 29984 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 29991 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 30015 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 30018 | 12 | — | 0440-everyday-calculations.js |
| notNumber | 30032 | 1 | — | 0440-everyday-calculations.js |
| oddBox | 30033 | 4 | — | 0440-everyday-calculations.js |
| toolSaved | 30042 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 30073 | 1 | — | 0440-everyday-calculations.js |
| taxRates | 30083 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 30088 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 30091 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 30094 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 30098 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 30109 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 30128 | 223 | — | 0440-everyday-calculations.js |
| showTable | 30353 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 30370 | 1 | — | 0440-everyday-calculations.js |
| csvText | 30372 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 30380 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 30384 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 30391 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 30400 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 30407 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 30414 | 14 | — | 0440-everyday-calculations.js |
| ROUNDING | 30437 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 30438 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 30442 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 30454 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 30468 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 30530 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 30563 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 30650 | 13 | — | 0440-everyday-calculations.js |
| moneyExamples | 30667 | 4 | — | 0440-everyday-calculations.js |
| amountSaid | 30672 | 6 | — | 0440-everyday-calculations.js |
| openSplitTool | 30678 | 33 | — | 0440-everyday-calculations.js |
| fxOf | 30716 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 30718 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30720 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30723 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30730 | 1 | — | 0440-everyday-calculations.js |
| grown | 30733 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30735 | 77 | — | 0440-everyday-calculations.js |
| yearLabel | 30815 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30817 | 34 | — | 0440-everyday-calculations.js |
| investLine | 30857 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 30864 | 1 | — | 0445-everyday-calculations-2.js |
| money | 30866 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 30867 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 30869 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 30869 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 30871 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 30873 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 30876 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 30880 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 30880 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 30882 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 30883 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 30884 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 30886 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 30888 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 30901 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 30905 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 30906 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 30910 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 30969 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 30979 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 30989 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 31087 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 31161 | 49 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 31212 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 31289 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 31333 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 31343 | 58 | — | 0445-everyday-calculations-2.js |
| eraOf | 31405 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 31412 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 31414 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 31434 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 31435 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 31436 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 31438 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 31441 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 31442 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 31488 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 31503 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 31507 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 31513 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 31519 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 31566 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 31582 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 31584 | 5 | — | 0460-statistics-1.js |
| statNum | 31590 | 12 | — | 0460-statistics-1.js |
| statNumAll | 31605 | 5 | — | 0460-statistics-1.js |
| statVal | 31614 | 4 | — | 0460-statistics-1.js |
| statPlain | 31626 | 3 | — | 0460-statistics-1.js |
| statTextTo | 31637 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 31649 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 31661 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 31674 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 31681 | 4 | — | 0460-statistics-1.js |
| statMedian | 31691 | 1 | — | 0460-statistics-1.js |
| statSum | 31695 | 5 | — | 0460-statistics-1.js |
| statDevs | 31702 | 4 | — | 0460-statistics-1.js |
| statOne | 31707 | 17 | — | 0460-statistics-1.js |
| allSame | 31727 | 1 | — | 0460-statistics-1.js |
| statLine | 31730 | 17 | — | 0460-statistics-1.js |
| statR2 | 31749 | 10 | — | 0460-statistics-1.js |
| statModels | 31760 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 31877 | 5 | — | 0460-statistics-1.js |
| noteAmount | 31891 | 1 | — | 0460-statistics-1.js |
| notePut | 31892 | 1 | — | 0460-statistics-1.js |
| noteSum | 31893 | 1 | — | 0460-statistics-1.js |
| cellPut | 31896 | 1 | — | 0460-statistics-1.js |
| cellSum | 31897 | 1 | — | 0460-statistics-1.js |
| noteExpand | 31898 | 21 | — | 0460-statistics-1.js |
| slipKey | 31947 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 31949 | 155 | — | 0460-statistics-1.js |
| importDecode | 32121 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 32139 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 32160 | 7 | — | 0460-statistics-1.js |
| importParse | 32168 | 33 | — | 0460-statistics-1.js |
| importFailText | 32201 | 12 | — | 0460-statistics-1.js |
| messageSheet | 32215 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 32230 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 32306 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 32330 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 32336 | 2 | — | 0460-statistics-1.js |
| noteWord | 32340 | 1 | — | 0460-statistics-1.js |
| noteUses | 32342 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 32356 | 708 | statImport | 0460-statistics-1.js |
| statLgamma | 33069 | 9 | — | 0470-statistics-2.js |
| DISTS | 33079 | 7 | — | 0470-statistics-2.js |
| distCheck | 33088 | 7 | — | 0470-statistics-2.js |
| distPdf | 33096 | 14 | — | 0470-statistics-2.js |
| distMoments | 33131 | 7 | — | 0470-statistics-2.js |
| distRange | 33138 | 8 | — | 0470-statistics-2.js |
| distExpr | 33152 | 14 | — | 0470-statistics-2.js |
| chisqQuantile | 33167 | 12 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 33187 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 33230 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 33258 | 15 | — | 0470-statistics-2.js |
| niceTicks | 33274 | 8 | — | 0470-statistics-2.js |
| tickNum | 33282 | 1 | — | 0470-statistics-2.js |
| binStep | 33286 | 10 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 33297 | 1 | — | 0470-statistics-2.js |
| fitLocked | 33299 | 1 | — | 0470-statistics-2.js |
| statsNow | 33305 | 1 | — | 0470-statistics-2.js |
| statsWith | 33312 | 7 | — | 0470-statistics-2.js |
| statOneDec | 33324 | 20 | — | 0470-statistics-2.js |
| statSqrt | 33347 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 33361 | 750 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 34115 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 34121 | 5 | — | 0470-statistics-2.js |
| unitKind | 34139 | 1 | — | 0470-statistics-2.js |
| convUnits | 34142 | 1 | — | 0470-statistics-2.js |
| unitShort | 34144 | 1 | — | 0470-statistics-2.js |
| unitName | 34146 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 34148 | 1 | — | 0470-statistics-2.js |
| unitKindName | 34149 | 1 | — | 0470-statistics-2.js |
| unitGroup | 34151 | 1 | — | 0470-statistics-2.js |
| unitBeside | 34153 | 4 | — | 0470-statistics-2.js |
| plainText | 34163 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 34165 | 6 | — | 0470-statistics-2.js |
| currencySign | 34172 | 6 | — | 0470-statistics-2.js |
| currencyOtherSigns | 34179 | 5 | — | 0470-statistics-2.js |
| unitFlag | 34185 | 1 | — | 0470-statistics-2.js |
| usualUnits | 34187 | 2 | — | 0470-statistics-2.js |
| lastUnits | 34190 | 1 | — | 0470-statistics-2.js |
| unitParts | 34192 | 13 | — | 0470-statistics-2.js |
| unitWords | 34206 | 1 | — | 0470-statistics-2.js |
| unitFind | 34208 | 21 | — | 0470-statistics-2.js |
| pickUnit | 34230 | 33 | — | 0470-statistics-2.js |
| openConverter | 34265 | 5 | — | 0470-statistics-2.js |
| convertPane | 34277 | 6 | — | 0470-statistics-2.js |
| buildConverter | 34284 | 260 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolMatches | 34748 | 7 | — | 0480-tools-1.js |
| toolTexts | 34760 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 34773 | 1 | — | 0480-tools-1.js |
| loadIT0 | 34782 | 4 | — | 0480-tools-1.js |
| toolMoment | 34791 | 1 | — | 0480-tools-1.js |
| toolCopy | 34792 | 1 | — | 0480-tools-1.js |
| toolKeep | 34793 | 1 | — | 0480-tools-1.js |
| toolMemo | 34795 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 34796 | 1 | — | 0480-tools-1.js |
| itApi | 34797 | 8 | — | 0480-tools-1.js |
| loadCAD | 34806 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 34812 | 4 | — | 0480-tools-1.js |
| cadApi | 34816 | 12 | — | 0480-tools-1.js |
| openCAD | 34828 | 4 | — | 0480-tools-1.js |
| pickCad | 34834 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 34859 | 8 | — | 0480-tools-1.js |
| cadArrived | 34867 | 26 | — | 0480-tools-1.js |
| loadAR | 34894 | 1 | — | 0480-tools-1.js |
| loadAR0 | 34897 | 4 | — | 0480-tools-1.js |
| arApi | 34903 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 34910 | 3 | — | 0480-tools-1.js |
| loadTech | 34916 | 4 | — | 0480-tools-1.js |
| jsonOf | 34920 | 1 | — | 0480-tools-1.js |
| techApi | 34921 | 23 | — | 0480-tools-1.js |
| openTech | 34944 | 3 | — | 0480-tools-1.js |
| openToolLine | 34948 | 1 | — | 0480-tools-1.js |
| itKindOf | 34953 | 17 | — | 0480-tools-1.js |
| itWork | 34970 | 4 | — | 0480-tools-1.js |
| itPreview | 34975 | 8 | — | 0480-tools-1.js |
| itCommit | 34984 | 13 | — | 0480-tools-1.js |
| updateItBand | 35000 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 35016 | 3 | — | 0480-tools-1.js |
| useTool | 35019 | 12 | — | 0480-tools-1.js |
| toolRow | 35031 | 5 | — | 0480-tools-1.js |
| openTools | 35037 | 59 | — | 0480-tools-1.js |
| PH_CATS | 35105 | 2 | — | 0480-tools-1.js |
| PV | 35108 | 23 | — | 0480-tools-1.js |
| PHYS | 35133 | 146 | — | 0480-tools-1.js |
| typedSig | 35281 | 8 | — | 0480-tools-1.js |
| sigRound | 35293 | 17 | — | 0480-tools-1.js |
| unitShow | 35311 | 1 | — | 0480-tools-1.js |
| supNum | 35312 | 1 | — | 0480-tools-1.js |
| unitDim | 35315 | 8 | — | 0480-tools-1.js |
| closedExpr | 35326 | 1 | — | 0480-tools-1.js |
| physValue | 35327 | 16 | — | 0480-tools-1.js |
| physParse | 35344 | 6 | — | 0480-tools-1.js |
| physAsk | 35363 | 1 | — | 0480-tools-1.js |
| physGate | 35365 | 25 | — | 0480-tools-1.js |
| physSolve | 35390 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 35442 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 35639 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 35640 | 1 | — | 0480-tools-1.js |
| prRng | 35643 | 5 | — | 0480-tools-1.js |
| prGcd | 35648 | 1 | — | 0480-tools-1.js |
| prQ | 35649 | 1 | — | 0480-tools-1.js |
| prQtext | 35650 | 1 | — | 0480-tools-1.js |
| prPoly | 35653 | 9 | — | 0480-tools-1.js |
| prMake | 35663 | 75 | — | 0480-tools-1.js |
| prSteps | 35739 | 1 | — | 0480-tools-1.js |
| prAsk | 35740 | 6 | — | 0480-tools-1.js |
| prAnswer | 35747 | 8 | — | 0480-tools-1.js |
| prParts | 35756 | 7 | — | 0480-tools-1.js |
| prJudge | 35764 | 23 | — | 0480-tools-1.js |
| prHint | 35788 | 11 | — | 0480-tools-1.js |
| prRedo | 35799 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 35800 | 1 | — | 0480-tools-1.js |
| prRedoDel | 35801 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 35805 | 2 | — | 0480-tools-1.js |
| prIsIT | 35807 | 1 | — | 0480-tools-1.js |
| prSub | 35808 | 1 | — | 0480-tools-1.js |
| prGroup4 | 35809 | 1 | — | 0480-tools-1.js |
| prMakeIT | 35810 | 76 | — | 0480-tools-1.js |
| prAskIT | 35886 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 35912 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 35924 | 18 | — | 0480-tools-1.js |
| prHintIT | 35943 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 35971 | 32 | — | 0480-tools-1.js |
| itGoName | 36119 | 6 | — | 0490-tools-2.js |
| itGo | 36125 | 4 | — | 0490-tools-2.js |
| itIndexInto | 36130 | 23 | — | 0490-tools-2.js |
| openITIndex | 36153 | 12 | — | 0490-tools-2.js |
| prPrintPage | 36167 | 13 | — | 0490-tools-2.js |
| prPrint | 36180 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 36190 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 36300 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 36384 | 1 | — | 0490-tools-2.js |
| cardOf | 36393 | 1 | — | 0490-tools-2.js |
| levelName | 36394 | 1 | — | 0490-tools-2.js |
| openLearn | 36395 | 31 | — | 0490-tools-2.js |
| cardGraph | 36427 | 37 | — | 0490-tools-2.js |
| cardExample | 36468 | 18 | — | 0490-tools-2.js |
| cardSection | 36486 | 1 | — | 0490-tools-2.js |
| symLearned | 36503 | 1 | — | 0490-tools-2.js |
| symDictInto | 36504 | 25 | — | 0490-tools-2.js |
| symExample | 36533 | 7 | — | 0490-tools-2.js |
| symSlider | 36541 | 28 | — | 0490-tools-2.js |
| openSymCard | 36570 | 25 | — | 0490-tools-2.js |
| openSymPractice | 36597 | 33 | — | 0490-tools-2.js |
| openCard | 36631 | 35 | — | 0490-tools-2.js |
| autoArgs | 36667 | 1 | — | 0490-tools-2.js |
| openAutoCard | 36668 | 27 | — | 0490-tools-2.js |
| keyWhere | 36699 | 8 | — | 0490-tools-2.js |
| howShown | 36707 | 1 | — | 0490-tools-2.js |
| howGo | 36708 | 1 | — | 0490-tools-2.js |
| howRow | 36709 | 9 | — | 0490-tools-2.js |
| cardForLine | 36719 | 24 | — | 0490-tools-2.js |
| cardKeys | 36744 | 1 | — | 0490-tools-2.js |
| cardHow | 36749 | 7 | — | 0490-tools-2.js |
| lsE | 36757 | 1 | — | 0490-tools-2.js |
| lsS | 36758 | 1 | — | 0490-tools-2.js |
| ownText | 36760 | 1 | — | 0490-tools-2.js |
| lessonFill | 36771 | 10 | — | 0490-tools-2.js |
| prHow | 36783 | 1 | — | 0490-tools-2.js |
| unitSheet | 36786 | 10 | — | 0490-tools-2.js |
| newestLine | 36799 | 1 | — | 0490-tools-2.js |
| openToolId | 36800 | 1 | — | 0490-tools-2.js |
| open3dTry | 36802 | 7 | — | 0490-tools-2.js |
| needLine | 36809 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 36810 | 36 | — | 0490-tools-2.js |
| openAppCard | 36846 | 9 | — | 0490-tools-2.js |
| ownFormulas | 36865 | 4 | — | 0490-tools-2.js |
| openAreaTool | 36870 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 36878 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 36890 | 8 | — | 0500-lists.js |
| openLists | 36898 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 36922 | 2 | — | 0510-result-actions.js |
| copyActs | 36924 | 1 | — | 0510-result-actions.js |
| valueSheet | 36925 | 6 | — | 0510-result-actions.js |
| resultSheet | 36939 | 11 | — | 0510-result-actions.js |
| shownToEngine | 36952 | 7 | — | 0510-result-actions.js |
| keepResult | 36967 | 8 | — | 0510-result-actions.js |
| keepResultLine | 36977 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 37153 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 37361 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 37403 | 1 | — | 0520-settings.js |
| updateChips | 37404 | 12 | — | 0520-settings.js |
| fitBar | 37424 | 6 | — | 0520-settings.js |
| fitEntry | 37449 | 33 | — | 0520-settings.js |
| fieldInSight | 37484 | 6 | — | 0520-settings.js |
| setPrecisionNow | 37494 | 10 | — | 0520-settings.js |
| precisionOther | 37505 | 6 | — | 0520-settings.js |
| cycle | 37511 | 7 | — | 0520-settings.js |
| quickNow | 37522 | 1 | — | 0520-settings.js |
| quickSheet | 37523 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 37545 | 6 | — | 0520-settings.js |
| saveSettings | 37556 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 37574 | 5 | — | 0530-about.js |
| shareApp | 37580 | 6 | — | 0530-about.js |
| sendFeedback | 37588 | 9 | — | 0530-about.js |
| openAbout | 37597 | 53 | — | 0530-about.js |
| loadLicenses | 37651 | 10 | — | 0530-about.js |
| openLicenses | 37661 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 37690 | 1 | — | 0540-pro.js |
| proPrompt | 37696 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 37733 | 5 | — | 0540-pro.js |
| openTerms | 37741 | 1 | — | 0540-pro.js |
| cautionLine | 37747 | 4 | — | 0540-pro.js |
| joinSentences | 37752 | 4 | — | 0540-pro.js |
| PRO_FIXED | 37757 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 37769 | 1 | — | 0540-pro.js |
| PRO_LINE | 37771 | 24 | — | 0540-pro.js |
| PRO_INFO | 37796 | 32 | — | 0540-pro.js |
| proFeatures | 37832 | 7 | — | 0540-pro.js |
| proIco | 37862 | 6 | — | 0540-pro.js |
| freeFeatures | 37869 | 6 | — | 0540-pro.js |
| openPro | 37875 | 7 | — | 0540-pro.js |
| proStrip | 37886 | 18 | — | 0540-pro.js |
| fillPro | 37904 | 78 | — | 0540-pro.js |
| buyPro | 37982 | 4 | — | 0540-pro.js |
| restorePro | 37986 | 5 | — | 0540-pro.js |
| proChanged | 37992 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 38008 | 30 | — | 0550-export.js |
| plainNumber | 38043 | 4 | — | 0550-export.js |
| clearHistImport | 38055 | 4 | histImport | 0550-export.js |
| importHistory | 38059 | 6 | histImport | 0550-export.js |
| csvContext | 38080 | 6 | — | 0550-export.js |
| readContext | 38086 | 13 | — | 0550-export.js |
| mapSnapshot | 38099 | 1 | — | 0550-export.js |
| fitFormOk | 38104 | 1 | — | 0550-export.js |
| histArith | 38105 | 1 | — | 0550-export.js |
| histValueOk | 38106 | 1 | — | 0550-export.js |
| saysExact | 38109 | 1 | — | 0550-export.js |
| keptValueOk | 38110 | 1 | — | 0550-export.js |
| histDec | 38118 | 1 | — | 0550-export.js |
| histStale | 38129 | 1 | — | 0550-export.js |
| histOwn | 38131 | 1 | — | 0550-export.js |
| histKindCell | 38132 | 1 | — | 0550-export.js |
| histValueCell | 38140 | 1 | — | 0550-export.js |
| histSolFits | 38143 | 9 | — | 0550-export.js |
| histValueFits | 38155 | 21 | — | 0550-export.js |
| histToolFromFile | 38180 | 15 | — | 0550-export.js |
| exprForm | 38199 | 1 | — | 0550-export.js |
| histKeyExpr | 38200 | 1 | — | 0550-export.js |
| histFromComma | 38202 | 7 | — | 0550-export.js |
| histFromFile | 38213 | 6 | — | 0550-export.js |
| histExprFromFile | 38222 | 4 | — | 0550-export.js |
| histMinute | 38228 | 1 | — | 0550-export.js |
| histFileSame | 38241 | 23 | — | 0550-export.js |
| histAnswerKey | 38267 | 6 | — | 0550-export.js |
| histSameLine | 38276 | 2 | — | 0550-export.js |
| renumberRead | 38282 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 38297 | 6 | — | 0550-export.js |
| parseHistoryFile | 38304 | 100 | — | 0550-export.js |
| histCsvKey | 38429 | 1 | — | 0550-export.js |
| readHistoryFile | 38438 | 85 | histPinned | 0550-export.js |
| historyFileText | 38527 | 1 | — | 0550-export.js |
| exportHistory | 38530 | 18 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 38554 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 38559 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 38567 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 38577 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 38583 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 38592 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 38610 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 38640 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 38663 | 7 | — | 0560-quick-ways-into-the.js |
| saveText | 38675 | 11 | savingWhat | 0560-quick-ways-into-the.js |
| fileSaved | 38686 | 15 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 38727 | 7 | — | 0570-back-pause.js |
| resetKeys | 38738 | 5 | — | 0570-back-pause.js |
| resetSheet | 38743 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 38768 | 12 | — | 0570-back-pause.js |
| undoReady | 38782 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 38786 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 38788 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 38791 | 7 | — | 0570-back-pause.js |
| resetAll | 38798 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 38828 | 5 | — | 0570-back-pause.js |
| putBackDefs | 38837 | 23 | — | 0570-back-pause.js |
| defsOf | 38860 | 1 | — | 0570-back-pause.js |
| namesGone | 38862 | 10 | — | 0570-back-pause.js |
| putBackLater | 38875 | 7 | — | 0570-back-pause.js |
| lostSheet | 38884 | 10 | — | 0570-back-pause.js |
| resetUndo | 38894 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 38955 | 7 | — | 0570-back-pause.js |
| backupPartOf | 38964 | 4 | — | 0570-back-pause.js |
| plainObj | 38968 | 1 | — | 0570-back-pause.js |
| keptInner | 38970 | 1 | — | 0570-back-pause.js |
| nameOk | 38972 | 1 | — | 0570-back-pause.js |
| textOk | 38973 | 1 | — | 0570-back-pause.js |
| defVarOk | 38974 | 1 | — | 0570-back-pause.js |
| defFuncOk | 38975 | 1 | — | 0570-back-pause.js |
| symIdsOk | 38978 | 2 | — | 0570-back-pause.js |
| backupValue | 38981 | 57 | — | 0570-back-pause.js |
| backupCheck | 39041 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 39090 | 4 | — | 0570-back-pause.js |
| utf8Size | 39115 | 10 | — | 0570-back-pause.js |
| megabytes | 39125 | 1 | — | 0570-back-pause.js |
| groupedInt | 39126 | 1 | — | 0570-back-pause.js |
| backupOver | 39128 | 35 | — | 0570-back-pause.js |
| backupData | 39164 | 24 | — | 0570-back-pause.js |
| backupExport | 39188 | 31 | — | 0570-back-pause.js |
| backupSaved | 39220 | 12 | — | 0570-back-pause.js |
| backupImportPick | 39234 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 39252 | 13 | — | 0570-back-pause.js |
| backupArrived | 39266 | 7 | — | 0570-back-pause.js |
| backupSheet | 39274 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 39304 | 1 | — | 0570-back-pause.js |
| defineEach | 39306 | 13 | — | 0570-back-pause.js |
| backupApply | 39319 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 39370 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 39371 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 39404 | 3 | — | 0580-boot.js |
| activeSkin | 39407 | 1 | — | 0580-boot.js |
| skinFace | 39409 | 6 | — | 0580-boot.js |
| openSettingAt | 39416 | 8 | — | 0580-boot.js |
| openThemes | 39425 | 5 | — | 0580-boot.js |
| closeSkinTip | 39435 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 39436 | 21 | skinTip | 0580-boot.js |
| tellBars | 39460 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 39470 | 7 | — | 0580-boot.js |
| addKeyHint | 39478 | 4 | — | 0580-boot.js |
| syncKeyHints | 39482 | 6 | — | 0580-boot.js |
| fitKeyHints | 39490 | 13 | — | 0580-boot.js |
| applyTheme | 39504 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 39535 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 39560 | 18 | — | 0580-boot.js |
| chooseLanguage | 39581 | 5 | — | 0580-boot.js |
| langAutoLabel | 39587 | 5 | — | 0580-boot.js |
| langAutoNote | 39592 | 1 | — | 0580-boot.js |
| setLanguage | 39593 | 27 | — | 0580-boot.js |
| laterScript | 39649 | 23 | — | 0580-boot.js |
| holdTaps | 39674 | 18 | — | 0580-boot.js |
| readKatex | 39693 | 19 | — | 0580-boot.js |
| wordsMoved | 39716 | 7 | — | 0580-boot.js |
| afterStart | 39723 | 1 | — | 0580-boot.js |
| boot | 39724 | 37 | — | 0580-boot.js |
| startEngine | 39763 | 1 | engineTry | 0580-boot.js |
| tryEngine | 39765 | 47 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
| bootInTwo | 39812 | 7 | — | 0580-boot.js |
