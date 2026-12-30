# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 39,942、ページの関数の一番上の関数 1,836、共有の変数（let）121。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 25083 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 33418 | 752 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 32413 | 708 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 26518 | 534 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5992 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 34343 | 260 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| modelOverlay | 24827 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 27973 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 30160 | 238 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 15107 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 37250 | 208 | settings | 0520-settings.js |
| curveSolidShape | 18533 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 27188 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23912 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9952 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 21216 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 35503 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22905 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21988 | 172 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18756 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 12488 | 161 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| liquidMesh | 23704 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 32006 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 28414 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 19320 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 35194 | 146 | tools | 0480-tools-1.js |
| revShells | 18012 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 18276 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5290 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15827 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12658 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1955 | 8 | 10 | addToolLine, commitWork, keepResultLine, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2952 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| histNo | 1776 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11692 | 41 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1962 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2455 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 28595 | 5 | 3 | autoUpdateRates, openRates, tryEngine |
| olderLeft | 9087 | 4 | 3 | commitWork, drawOlder, renderHistory |
| selLast | 28721 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 32285 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1959 | 60 | 2 | keepLine, releaseKept |
| histSel | 1936 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1964 | 8 | 2 | liveCell, liveCellOff |
| page | 2247 | 8 | 2 | setPage, settingsChanged |
| sugData | 13848 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1938 | 5 | 2 | memAdd, memOp |
| backupTip | 39466 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1936 | 4 | 2 | closeNews, showNews |
| fromBand | 1965 | 4 | 2 | hideFromBand, showFromBand |
| committing | 5914 | 4 | 2 | commit, commitWork |
| stopping | 5914 | 4 | 2 | commit, commitWork |
| ansLater | 584 | 3 | 2 | ansAgain, ansBack |
| skinTip | 39531 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 352 | 2 | 2 | hideToast, toast |
| liveComposing | 1964 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 2034 | 2 | 2 | autoFold, foldKeys |
| refitT | 917 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 1003 | 1 | 2 | openSettings, saveSettings |
| previewAgain | 3751 | 1 | 2 | runPreview, stopPreview |
| commitWaiting | 5914 | 1 | 2 | commitWork, tryEngine |
| nextOpts | 13169 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13848 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 38149 | 1 | 2 | clearHistImport, importHistory |
| savingWhat | 38771 | 1 | 2 | fileSaved, saveText |
| S | 966 | 81 | 1 | openSettings |
| NF | 1035 | 46 | 1 | applyNumFmt |
| commaMode | 1035 | 30 | 1 | applyNumFmt |
| engineReady | 3751 | 13 | 1 | tryEngine |
| ansNos | 1794 | 10 | 1 | setAnsNos |
| PRO | 1334 | 6 | 1 | proChanged |
| dualKeys | 2455 | 6 | 1 | applyDualKeys |
| keysFolded | 2499 | 6 | 1 | foldKeys |
| rpnKeys | 2411 | 5 | 1 | buildKeypad |
| histTouching | 1978 | 4 | 1 | histTouchEnd |
| digitsSeen | 29569 | 4 | 1 | digitsMark |
| histQuery | 1936 | 3 | 1 | closeHistSearch |
| histReveal | 1968 | 3 | 1 | revealHistLine |
| pinch | 2096 | 3 | 1 | bindPinch |
| engineName | 37661 | 3 | 1 | tryEngine |
| ansFromPage | 594 | 2 | 1 | setAnsFromPage |
| progEl | 2627 | 2 | 1 | progBand |
| rpnEl | 2827 | 2 | 1 | rpnPaint |
| previewTimer | 3751 | 2 | 1 | exprChanged |
| busyTimer | 5914 | 2 | 1 | commitWork |
| flashTimer | 6285 | 2 | 1 | flashRecorded |
| iRad | 16242 | 2 | 1 | computeCurveSolid |
| engineError | 37661 | 2 | 1 | tryEngine |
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
| insert | 2965 | 38 | — | 0080-elements-1.js |
| naturalKey | 3008 | 17 | — | 0080-elements-1.js |
| naturalMove | 3027 | 11 | — | 0080-elements-1.js |
| mlOn | 3046 | 1 | — | 0080-elements-1.js |
| mlSetup | 3056 | 31 | — | 0080-elements-1.js |
| mlTakeFocus | 3087 | 1 | — | 0080-elements-1.js |
| mlDrawn | 3089 | 1 | — | 0080-elements-1.js |
| mlFromField | 3093 | 22 | — | 0080-elements-1.js |
| mlPlain | 3115 | 5 | — | 0080-elements-1.js |
| mlChanged | 3122 | 9 | — | 0080-elements-1.js |
| mlText | 3131 | 1 | — | 0080-elements-1.js |
| mlKeyboard | 3132 | 2 | — | 0080-elements-1.js |
| mlWords | 3135 | 5 | — | 0080-elements-1.js |
| mlInsert | 3141 | 15 | — | 0080-elements-1.js |
| mlAction | 3157 | 8 | — | 0080-elements-1.js |
| action | 3165 | 87 | — | 0080-elements-1.js |
| toggleKeyboard | 3253 | 13 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3368 | 14 | — | 0080-elements-1.js |
| autosize | 3382 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3404 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3411 | 15 | — | 0080-elements-1.js |
| revealX | 3426 | 15 | — | 0080-elements-1.js |
| fitKeyTabs | 3449 | 20 | — | 0085-key-tabs-fit.js |
| lowScreen | 3484 | 1 | — | 0085-key-tabs-fit.js |
| fitLowKeys | 3485 | 19 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3521 | 1 | — | 0086-key-modes.js |
| kmParen | 3523 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3529 | 5 | — | 0086-key-modes.js |
| kmBuild | 3534 | 12 | — | 0086-key-modes.js |
| firstModes | 3555 | 5 | — | 0086-key-modes.js |
| kmTitle | 3568 | 1 | — | 0086-key-modes.js |
| kmChoose | 3569 | 5 | — | 0086-key-modes.js |
| kmSet | 3574 | 5 | — | 0086-key-modes.js |
| kmSync | 3580 | 23 | — | 0086-key-modes.js |
| kmLeave | 3604 | 1 | — | 0086-key-modes.js |
| focusExpr | 3605 | 11 | — | 0090-elements-2.js |
| normalizeJa | 3619 | 10 | — | 0090-elements-2.js |
| normalizeExpr | 3639 | 9 | — | 0090-elements-2.js |
| givenRead | 3655 | 61 | — | 0090-elements-2.js |
| stopped | 3717 | 1 | — | 0090-elements-2.js |
| partOnly | 3719 | 14 | — | 0090-elements-2.js |
| leftOver | 3734 | 4 | — | 0090-elements-2.js |
| normalizeField | 3741 | 7 | — | 0090-elements-2.js |
| draftNow | 3753 | 1 | — | 0090-elements-2.js |
| syncTyping | 3794 | 1 | — | 0090-elements-2.js |
| widthsNow | 3799 | 1 | — | 0090-elements-2.js |
| exprChanged | 3802 | 22 | previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3826 | 1 | — | 0090-elements-2.js |
| asRead | 3827 | 1 | — | 0090-elements-2.js |
| treeProblem | 3835 | 30 | — | 0090-elements-2.js |
| isOpen | 3866 | 1 | — | 0090-elements-2.js |
| updateMathView | 3870 | 32 | — | 0090-elements-2.js |
| sameAsNotation | 3903 | 9 | — | 0090-elements-2.js |
| mathMarks | 3915 | 9 | — | 0090-elements-2.js |
| naturalSource | 3930 | 8 | — | 0090-elements-2.js |
| revealAt | 3938 | 10 | — | 0090-elements-2.js |
| revealIn | 3949 | 5 | — | 0090-elements-2.js |
| inputNotes | 4000 | 72 | — | 0090-elements-2.js |
| withNotes | 4074 | 10 | — | 0090-elements-2.js |
| previewFor | 4086 | 24 | — | 0090-elements-2.js |
| previewAnswer | 4111 | 9 | — | 0090-elements-2.js |
| previewRefs | 4123 | 9 | — | 0090-elements-2.js |
| stopPreview | 4134 | 1 | previewAgain | 0090-elements-2.js |
| runPreview | 4135 | 32 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 4174 | 17 | — | 0090-elements-2.js |
| resultOf | 4193 | 1 | — | 0090-elements-2.js |
| shownText | 4194 | 6 | — | 0090-elements-2.js |
| displayResult | 4200 | 7 | — | 0090-elements-2.js |
| typedAgain | 4211 | 5 | — | 0090-elements-2.js |
| copyResultText | 4216 | 5 | — | 0090-elements-2.js |
| latexOf | 4224 | 31 | — | 0090-elements-2.js |
| unitsTeX | 4258 | 20 | — | 0090-elements-2.js |
| ungroupText | 4280 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 4286 | 4 | — | 0090-elements-2.js |
| resultText | 4290 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4301 | 40 | — | 0090-elements-2.js |
| supText | 4354 | 1 | — | 0090-elements-2.js |
| topApprox | 4356 | 13 | — | 0090-elements-2.js |
| answerWords | 4372 | 6 | — | 0090-elements-2.js |
| LIST_SEP | 4380 | 1 | — | 0090-elements-2.js |
| solved | 4381 | 1 | — | 0090-elements-2.js |
| resultLines | 4390 | 7 | — | 0090-elements-2.js |
| hasUnits | 4398 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4406 | 7 | — | 0090-elements-2.js |
| numberNodes | 4416 | 41 | — | 0090-elements-2.js |
| plainInto | 4458 | 14 | — | 0090-elements-2.js |
| groupText | 4478 | 14 | — | 0090-elements-2.js |
| mathWords | 4496 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4560 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4591 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4628 | 13 | — | 0090-elements-2.js |
| showResult | 4642 | 9 | — | 0090-elements-2.js |
| nearFit | 4651 | 12 | — | 0090-elements-2.js |
| showOnly | 4663 | 20 | — | 0090-elements-2.js |
| showReply | 4683 | 1 | — | 0090-elements-2.js |
| fitLines | 4686 | 37 | — | 0090-elements-2.js |
| isMathWord | 4726 | 1 | — | 0090-elements-2.js |
| mathResult | 4729 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4944 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4945 | 6 | — | 0090-elements-2.js |
| argName | 5031 | 8 | — | 0090-elements-2.js |
| argNames | 5039 | 1 | — | 0090-elements-2.js |
| kindText | 5040 | 7 | — | 0090-elements-2.js |
| lineMessage | 5050 | 1 | — | 0090-elements-2.js |
| localMessage | 5051 | 1 | — | 0090-elements-2.js |
| engineMessage | 5052 | 16 | — | 0090-elements-2.js |
| sayable | 5076 | 1 | — | 0090-elements-2.js |
| POLE | 5077 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 5078 | 1 | — | 0090-elements-2.js |
| typedCall | 5080 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 5084 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 5095 | 1 | — | 0100-giac-1.js |
| casKind | 5099 | 4 | — | 0100-giac-1.js |
| lateReply | 5103 | 1 | — | 0100-giac-1.js |
| casUnsolved | 5105 | 10 | — | 0100-giac-1.js |
| typedDecimal | 5118 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 5119 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 5129 | 7 | — | 0100-giac-1.js |
| casHint | 5137 | 13 | — | 0100-giac-1.js |
| casLoad | 5153 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 5157 | 9 | — | 0100-giac-1.js |
| casFailText | 5168 | 1 | — | 0100-giac-1.js |
| casPlain | 5175 | 1 | — | 0100-giac-1.js |
| casShownPlain | 5176 | 1 | — | 0100-giac-1.js |
| casPlainReply | 5181 | 6 | — | 0100-giac-1.js |
| casChecks | 5190 | 1 | — | 0100-giac-1.js |
| casSame | 5191 | 1 | — | 0100-giac-1.js |
| casClose | 5191 | 1 | — | 0100-giac-1.js |
| casBoolNum | 5192 | 1 | — | 0100-giac-1.js |
| casCheck | 5192 | 1 | — | 0100-giac-1.js |
| casPoleFail | 5199 | 26 | — | 0100-giac-1.js |
| casSidesFail | 5229 | 21 | — | 0100-giac-1.js |
| casAngled | 5255 | 1 | — | 0100-giac-1.js |
| giacPairExact | 5261 | 16 | — | 0100-giac-1.js |
| casSigned | 5280 | 9 | — | 0100-giac-1.js |
| casTry | 5290 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5438 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5461 | 65 | — | 0100-giac-1.js |
| whyNone | 5527 | 6 | — | 0100-giac-1.js |
| topArgs | 5534 | 10 | — | 0100-giac-1.js |
| orderNote | 5546 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5549 | 1 | — | 0100-giac-1.js |
| engineForm | 5550 | 1 | — | 0100-giac-1.js |
| exactAgain | 5561 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5572 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5610 | 15 | — | 0100-giac-1.js |
| quantityName | 5625 | 1 | — | 0100-giac-1.js |
| dimText | 5627 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5639 | 4 | — | 0100-giac-1.js |
| unitsNamed | 5649 | 11 | — | 0100-giac-1.js |
| targetOf | 5661 | 19 | — | 0100-giac-1.js |
| dimSum | 5681 | 1 | — | 0100-giac-1.js |
| powersOf | 5682 | 1 | — | 0100-giac-1.js |
| sourceOf | 5684 | 17 | — | 0100-giac-1.js |
| KIND_NAME | 5703 | 1 | — | 0100-giac-1.js |
| oneOfKinds | 5704 | 1 | — | 0100-giac-1.js |
| otherKind | 5705 | 1 | — | 0100-giac-1.js |
| nearKind | 5708 | 2 | — | 0100-giac-1.js |
| showUnitLine | 5766 | 25 | — | 0100-giac-1.js |
| showPreview | 5799 | 6 | liveRes | 0100-giac-1.js |
| squashExpr | 5809 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5810 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5811 | 39 | — | 0100-giac-1.js |
| inchHint | 5853 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5867 | 1 | — | 0100-giac-1.js |
| symbolNote | 5870 | 21 | — | 0100-giac-1.js |
| inNote | 5892 | 4 | — | 0100-giac-1.js |
| inchNote | 5896 | 10 | — | 0100-giac-1.js |
| cutMessage | 5907 | 6 | — | 0100-giac-1.js |
| STARTING | 5914 | 1 | — | 0100-giac-1.js |
| fieldEnd | 5929 | 1 | — | 0100-giac-1.js |
| fieldStep | 5930 | 1 | — | 0100-giac-1.js |
| later | 5931 | 1 | — | 0100-giac-1.js |
| waits | 5932 | 1 | — | 0100-giac-1.js |
| commit | 5953 | 17 | committing, stopping | 0100-giac-1.js |
| sayNote | 5972 | 5 | — | 0100-giac-1.js |
| unanswered | 5979 | 7 | — | 0100-giac-1.js |
| exactCame | 5989 | 3 | — | 0100-giac-1.js |
| commitWork | 5992 | 270 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 6277 | 1 | — | 0100-giac-1.js |
| keptStale | 6278 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 6282 | 1 | — | 0100-giac-1.js |
| flashRecorded | 6286 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 6297 | 11 | — | 0100-giac-1.js |
| keepLine | 6308 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 6349 | 20 | — | 0100-giac-1.js |
| releaseKept | 6371 | 32 | kept | 0100-giac-1.js |
| keptRoom | 6404 | 1 | — | 0100-giac-1.js |
| keptCut | 6411 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6462 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6487 | 15 | defCount | 0100-giac-1.js |
| saveArgs | 6520 | 16 | — | 0100-giac-1.js |
| definitionKept | 6538 | 23 | — | 0100-giac-1.js |
| definitionMade | 6561 | 11 | — | 0100-giac-1.js |
| setInput | 6572 | 13 | — | 0100-giac-1.js |
| hasAns | 6591 | 1 | — | 0110-giac-2.js |
| ansResolved | 6592 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6613 | 7 | — | 0110-giac-2.js |
| announce | 6645 | 7 | — | 0110-giac-2.js |
| formBoxes | 6678 | 1 | — | 0110-giac-2.js |
| cfRow | 6680 | 1 | — | 0110-giac-2.js |
| cfCol | 6681 | 1 | — | 0110-giac-2.js |
| cfOp | 6682 | 1 | — | 0110-giac-2.js |
| cfBig | 6683 | 1 | — | 0110-giac-2.js |
| cfT | 6684 | 1 | — | 0110-giac-2.js |
| cfLbl | 6685 | 1 | — | 0110-giac-2.js |
| textWidth | 6785 | 1 | — | 0110-giac-2.js |
| cfTeX | 6787 | 1 | — | 0110-giac-2.js |
| renderTeX | 6788 | 4 | — | 0110-giac-2.js |
| scanBox | 6796 | 11 | — | 0110-giac-2.js |
| boxText | 6808 | 5 | — | 0110-giac-2.js |
| asUnknown | 6816 | 5 | — | 0110-giac-2.js |
| formUnknown | 6824 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6826 | 9 | — | 0110-giac-2.js |
| formVar | 6836 | 5 | — | 0110-giac-2.js |
| formValue | 6841 | 10 | — | 0110-giac-2.js |
| eqNames | 6852 | 4 | — | 0110-giac-2.js |
| countEq | 6856 | 1 | — | 0110-giac-2.js |
| formProblems | 6858 | 36 | — | 0110-giac-2.js |
| formMissing | 6895 | 9 | — | 0110-giac-2.js |
| openForm | 6905 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 7028 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 7090 | 24 | — | 0110-giac-2.js |
| matrixLayout | 7114 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 7164 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 7168 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 7203 | 7 | — | 0110-giac-2.js |
| showCellPos | 7210 | 5 | — | 0110-giac-2.js |
| matrixExpr | 7215 | 27 | — | 0110-giac-2.js |
| equationsLayout | 7244 | 10 | — | 0110-giac-2.js |
| saveEqCells | 7254 | 1 | — | 0110-giac-2.js |
| buildEquations | 7255 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 7289 | 2 | — | 0110-giac-2.js |
| removeEquation | 7291 | 10 | — | 0110-giac-2.js |
| eqVarNames | 7302 | 6 | — | 0110-giac-2.js |
| eqSide | 7309 | 5 | — | 0110-giac-2.js |
| solveExpr | 7314 | 13 | — | 0110-giac-2.js |
| matrixProblem | 7328 | 4 | — | 0110-giac-2.js |
| closeForm | 7332 | 11 | editTarget | 0110-giac-2.js |
| formNext | 7344 | 4 | — | 0110-giac-2.js |
| focusBox | 7351 | 8 | editTarget | 0110-giac-2.js |
| formMove | 7360 | 11 | — | 0110-giac-2.js |
| formEnter | 7374 | 17 | — | 0110-giac-2.js |
| formChanged | 7391 | 68 | — | 0110-giac-2.js |
| revealResult | 7463 | 14 | — | 0110-giac-2.js |
| formInsert | 7478 | 16 | — | 0110-giac-2.js |
| formCalculate | 7494 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7527 | 8 | — | 0110-giac-2.js |
| formRestore | 7535 | 8 | — | 0110-giac-2.js |
| formRemember | 7544 | 19 | — | 0110-giac-2.js |
| keepDraft | 7566 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7571 | 5 | — | 0110-giac-2.js |
| formStep | 7577 | 14 | — | 0110-giac-2.js |
| formClear | 7591 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7602 | 23 | — | 0110-giac-2.js |
| matrixCells | 7626 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7636 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7649 | 8 | — | 0110-giac-2.js |
| tableIn | 7666 | 18 | — | 0110-giac-2.js |
| splitRow | 7684 | 1 | — | 0110-giac-2.js |
| pasteValue | 7700 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7708 | 10 | — | 0110-giac-2.js |
| pastedValues | 7719 | 7 | — | 0110-giac-2.js |
| pastedCells | 7727 | 8 | — | 0110-giac-2.js |
| pasteText | 7737 | 6 | — | 0110-giac-2.js |
| clipApi | 7746 | 1 | — | 0110-giac-2.js |
| clipShow | 7749 | 4 | — | 0110-giac-2.js |
| clipLook | 7753 | 8 | — | 0110-giac-2.js |
| clipPaste | 7761 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7774 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7843 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7852 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7881 | 27 | — | 0110-giac-2.js |
| parseBlock | 7909 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7923 | 21 | — | 0110-giac-2.js |
| formPaste | 7944 | 28 | — | 0110-giac-2.js |
| splitTop | 7974 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7985 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 8028 | 9 | — | 0110-giac-2.js |
| hasX | 8043 | 1 | — | 0110-giac-2.js |
| r6 | 8044 | 1 | — | 0110-giac-2.js |
| eqVars | 8045 | 4 | — | 0110-giac-2.js |
| formGraphable | 8049 | 19 | — | 0110-giac-2.js |
| resultNumbers | 8069 | 12 | — | 0110-giac-2.js |
| around | 8081 | 1 | — | 0110-giac-2.js |
| pairText | 8083 | 1 | — | 0110-giac-2.js |
| formGraph | 8084 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 8168 | 11 | — | 0120-giac-3.js |
| plotSystem | 8180 | 15 | — | 0120-giac-3.js |
| matrixRows | 8206 | 15 | — | 0120-giac-3.js |
| graphRoute | 8221 | 39 | — | 0120-giac-3.js |
| graphOf | 8260 | 23 | — | 0120-giac-3.js |
| graphLabel | 8284 | 2 | — | 0120-giac-3.js |
| plottable | 8291 | 3 | — | 0120-giac-3.js |
| updateNextBox | 8300 | 1 | — | 0120-giac-3.js |
| beforeClose | 8302 | 4 | — | 0120-giac-3.js |
| selectBox | 8308 | 17 | — | 0120-giac-3.js |
| firstPart | 8327 | 1 | — | 0120-giac-3.js |
| referenceParts | 8341 | 1 | — | 0120-giac-3.js |
| referenceText | 8342 | 1 | — | 0120-giac-3.js |
| replaceRefs | 8343 | 1 | — | 0120-giac-3.js |
| lineRefs | 8345 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 8346 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 8373 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8395 | 1 | — | 0120-giac-3.js |
| asValue | 8398 | 1 | — | 0120-giac-3.js |
| refsPut | 8400 | 23 | — | 0120-giac-3.js |
| putAns | 8429 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8440 | 1 | — | 0120-giac-3.js |
| isOwnName | 8451 | 1 | — | 0120-giac-3.js |
| ansApart | 8452 | 1 | — | 0120-giac-3.js |
| ansFixed | 8453 | 12 | — | 0120-giac-3.js |
| ansNot | 8465 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8479 | 1 | — | 0120-giac-3.js |
| hasConstant | 8512 | 4 | — | 0120-giac-3.js |
| rowValue | 8517 | 9 | — | 0120-giac-3.js |
| wrapValue | 8531 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8534 | 7 | — | 0120-giac-3.js |
| roundHowText | 8542 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8548 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8554 | 1 | — | 0120-giac-3.js |
| sureZeros | 8559 | 6 | — | 0120-giac-3.js |
| endsOf | 8566 | 4 | — | 0120-giac-3.js |
| endsOfEach | 8570 | 1 | — | 0120-giac-3.js |
| farFrom | 8572 | 8 | — | 0120-giac-3.js |
| halfUlp | 8581 | 1 | — | 0120-giac-3.js |
| keptValue | 8589 | 11 | — | 0120-giac-3.js |
| applyUnc | 8602 | 1 | — | 0120-giac-3.js |
| settlePM | 8607 | 1 | — | 0120-giac-3.js |
| settleUnc | 8612 | 24 | — | 0120-giac-3.js |
| pmRight | 8653 | 1 | — | 0120-giac-3.js |
| lossKind | 8654 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8669 | 1 | — | 0120-giac-3.js |
| lossFound | 8673 | 18 | — | 0120-giac-3.js |
| settleLoss | 8693 | 35 | — | 0120-giac-3.js |
| lossPreview | 8730 | 6 | — | 0120-giac-3.js |
| decParts | 8738 | 1 | — | 0120-giac-3.js |
| sigDigits | 8740 | 1 | — | 0120-giac-3.js |
| roundSig | 8742 | 1 | — | 0120-giac-3.js |
| decAgree | 8744 | 1 | — | 0120-giac-3.js |
| curPrecision | 8746 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8750 | 1 | — | 0120-giac-3.js |
| ansBack | 8766 | 9 | ansLater | 0120-giac-3.js |
| isSure | 8783 | 1 | — | 0120-giac-3.js |
| bigGet | 8789 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8792 | 1 | — | 0120-giac-3.js |
| bigTried | 8793 | 1 | — | 0120-giac-3.js |
| hpGet | 8794 | 1 | — | 0120-giac-3.js |
| selUnc | 8798 | 5 | — | 0120-giac-3.js |
| lineUsable | 8804 | 1 | — | 0120-giac-3.js |
| refApprox | 8806 | 7 | — | 0120-giac-3.js |
| refineRefs | 8817 | 36 | — | 0120-giac-3.js |
| askExact | 8863 | 8 | — | 0120-giac-3.js |
| askValue | 8871 | 14 | — | 0120-giac-3.js |
| sameAsShown | 8887 | 23 | — | 0120-giac-3.js |
| knowSure | 8912 | 26 | — | 0120-giac-3.js |
| sureRefs | 8939 | 6 | — | 0120-giac-3.js |
| lineAgain | 8950 | 1 | — | 0120-giac-3.js |
| ungrouped | 8951 | 1 | — | 0120-giac-3.js |
| bigExact | 8952 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8993 | 11 | — | 0120-giac-3.js |
| startsWithValue | 9005 | 6 | — | 0120-giac-3.js |
| isFunctionName | 9011 | 4 | — | 0120-giac-3.js |
| insertResult | 9016 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 9054 | 9 | — | 0120-giac-3.js |
| dropTapMark | 9063 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 9065 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 9071 | 1 | — | 0120-giac-3.js |
| paintTapMark | 9072 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 9080 | 1 | — | 0120-giac-3.js |
| renderHistory | 9088 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 9127 | 6 | — | 0120-giac-3.js |
| drawOlder | 9133 | 16 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 9150 | 1 | — | 0120-giac-3.js |
| prettyExpr | 9154 | 12 | — | 0120-giac-3.js |
| historyItem | 9167 | 62 | — | 0120-giac-3.js |
| fitResultBox | 9231 | 21 | — | 0120-giac-3.js |
| fitMatrices | 9257 | 16 | — | 0120-giac-3.js |
| oneItems | 9280 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 9281 | 1 | — | 0120-giac-3.js |
| oneLineMay | 9282 | 11 | — | 0120-giac-3.js |
| oneLines | 9293 | 14 | — | 0120-giac-3.js |
| edgeFade | 9309 | 6 | — | 0120-giac-3.js |
| fadeSel | 9319 | 1 | — | 0120-giac-3.js |
| fadesIn | 9320 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 9333 | 9 | — | 0120-giac-3.js |
| bindLongPress | 9346 | 27 | — | 0120-giac-3.js |
| placeNumbers | 9380 | 16 | numQ | 0120-giac-3.js |
| lineFsMax | 9402 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9403 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9411 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9446 | 1 | — | 0120-giac-3.js |
| historyMenu | 9447 | 93 | — | 0120-giac-3.js |
| functionOfX | 9542 | 8 | — | 0120-giac-3.js |
| outerParens | 9551 | 5 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9566 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9625 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9635 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9647 | 15 | — | 0130-next-steps-and-details-1.js |
| runStep | 9662 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9667 | 12 | — | 0130-next-steps-and-details-1.js |
| formSays | 9680 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9682 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9695 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9698 | 14 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9719 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9725 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9726 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9733 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9763 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9764 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9768 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9786 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9904 | 41 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9952 | 189 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 10141 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 10203 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 10238 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 10259 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 11373 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11387 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11390 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11396 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11397 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11414 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11418 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11419 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11431 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11441 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11503 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11543 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11676 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11713 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11720 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11721 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11733 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11734 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11735 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11736 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11742 | 29 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11771 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11783 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11790 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11806 | 47 | — | 0150-a-line-of-the.js |
| liveCell | 11860 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11902 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11911 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11920 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11929 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11939 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11955 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11963 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11969 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11985 | 1 | — | 0150-a-line-of-the.js |
| endHistEdit | 11989 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 12001 | 1 | — | 0150-a-line-of-the.js |
| escRe | 12002 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 12004 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 12007 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 12013 | 12 | — | 0150-a-line-of-the.js |
| mayHide | 12029 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 12030 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 12032 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 12039 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 12060 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 12071 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 12082 | 19 | — | 0150-a-line-of-the.js |
| ownAns | 12105 | 9 | — | 0150-a-line-of-the.js |
| heldFor | 12115 | 6 | — | 0150-a-line-of-the.js |
| memValue | 12125 | 6 | — | 0150-a-line-of-the.js |
| memPut | 12132 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 12140 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 12141 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 12190 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 12194 | 12 | — | 0150-a-line-of-the.js |
| recalcNamed | 12206 | 45 | — | 0150-a-line-of-the.js |
| spreadAsked | 12260 | 7 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 12272 | 14 | — | 0150-a-line-of-the.js |
| defAbove | 12290 | 1 | — | 0150-a-line-of-the.js |
| namesOf | 12291 | 1 | — | 0150-a-line-of-the.js |
| usedInDef | 12292 | 1 | — | 0150-a-line-of-the.js |
| namesPast | 12292 | 1 | — | 0150-a-line-of-the.js |
| nameGone | 12292 | 1 | — | 0150-a-line-of-the.js |
| ownNames | 12296 | 11 | — | 0150-a-line-of-the.js |
| staleNote | 12307 | 1 | — | 0150-a-line-of-the.js |
| goneMessage | 12308 | 1 | — | 0150-a-line-of-the.js |
| giveLine | 12314 | 16 | — | 0150-a-line-of-the.js |
| giveNames | 12331 | 6 | — | 0150-a-line-of-the.js |
| namesBack | 12338 | 7 | — | 0150-a-line-of-the.js |
| editDependents | 12349 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 12357 | 25 | — | 0150-a-line-of-the.js |
| isAnsNow | 12385 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 12387 | 14 | — | 0150-a-line-of-the.js |
| redrawEntries | 12401 | 11 | — | 0150-a-line-of-the.js |
| revealHistLine | 12416 | 32 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12449 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12463 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12470 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12471 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12483 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12488 | 161 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12650 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12660 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12678 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12687 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12708 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12714 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12735 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12741 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12751 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12766 | 25 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12799 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12804 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12843 | 12 | — | 0150-a-line-of-the.js |
| sheetName | 12871 | 4 | — | 0150-a-line-of-the.js |
| layers | 12875 | 17 | — | 0150-a-line-of-the.js |
| panel | 12894 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12939 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 13014 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 13045 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 13062 | 50 | — | 0150-a-line-of-the.js |
| openRates | 13113 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 13143 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 13170 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 13175 | 14 | — | 0160-examples.js |
| runStarter | 13189 | 6 | nextOpts | 0160-examples.js |
| inRadians | 13199 | 1 | — | 0160-examples.js |
| useExample | 13341 | 4 | — | 0160-examples.js |
| openExamples | 13345 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 13381 | 8 | — | 0170-catalogs.js |
| readCatalog | 13396 | 33 | — | 0170-catalogs.js |
| addPrefixed | 13462 | 8 | — | 0170-catalogs.js |
| addCurrencies | 13470 | 7 | — | 0170-catalogs.js |
| catName | 13518 | 1 | — | 0170-catalogs.js |
| openCatalog | 13688 | 67 | — | 0170-catalogs.js |
| localName | 13760 | 8 | — | 0170-catalogs.js |
| catalogRow | 13768 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13808 | 6 | — | 0170-catalogs.js |
| argSep | 13816 | 1 | — | 0170-catalogs.js |
| syntaxText | 13817 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13828 | 4 | — | 0170-catalogs.js |
| useItem | 13832 | 5 | — | 0170-catalogs.js |
| unitText | 13875 | 5 | — | 0170-catalogs.js |
| loadSugData | 13880 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13887 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13915 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13931 | 15 | — | 0170-catalogs.js |
| unitsIn | 13948 | 14 | — | 0170-catalogs.js |
| unitNote | 13962 | 1 | — | 0170-catalogs.js |
| conversionChips | 14002 | 13 | — | 0170-catalogs.js |
| nameChips | 14017 | 40 | — | 0170-catalogs.js |
| unitCategory | 14058 | 4 | — | 0170-catalogs.js |
| showSuggest | 14062 | 11 | — | 0170-catalogs.js |
| applySuggest | 14074 | 21 | — | 0170-catalogs.js |
| ARG_WORDS | 14100 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 14142 | 62 | — | 0170-catalogs.js |
| argContext | 14210 | 18 | — | 0170-catalogs.js |
| updateArgHint | 14228 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 14265 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 14297 | 1 | — | 0180-plot.js |
| topParts | 14299 | 12 | — | 0180-plot.js |
| topEquals | 14312 | 9 | — | 0180-plot.js |
| polarText | 14322 | 1 | — | 0180-plot.js |
| lineItems | 14324 | 28 | — | 0180-plot.js |
| equal2dKey | 14356 | 1 | — | 0180-plot.js |
| equal2dFor | 14357 | 9 | — | 0180-plot.js |
| plotItems | 14366 | 7 | — | 0180-plot.js |
| itemDefines | 14376 | 1 | — | 0180-plot.js |
| boxKind | 14391 | 1 | — | 0180-plot.js |
| tRange | 14393 | 1 | — | 0180-plot.js |
| sampleCurve | 14395 | 28 | — | 0180-plot.js |
| marchCells | 14425 | 48 | — | 0180-plot.js |
| gridAxis | 14473 | 1 | — | 0180-plot.js |
| computeImplicit | 14475 | 50 | — | 0180-plot.js |
| implicitWindow | 14526 | 8 | — | 0180-plot.js |
| shownExpr | 14537 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14549 | 1 | — | 0190-sliders.js |
| fkLetters | 14552 | 4 | — | 0190-sliders.js |
| sliderLetters | 14556 | 10 | — | 0190-sliders.js |
| withSliders | 14567 | 4 | — | 0190-sliders.js |
| sliderOf | 14574 | 9 | — | 0190-sliders.js |
| sliderSet | 14583 | 5 | — | 0190-sliders.js |
| sliderValues | 14588 | 5 | — | 0190-sliders.js |
| sliderShown | 14593 | 1 | — | 0190-sliders.js |
| sliderBox | 14596 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14724 | 22 | — | 0190-sliders.js |
| sliderGif | 14748 | 39 | — | 0190-sliders.js |
| frameWithBand | 14788 | 12 | — | 0190-sliders.js |
| closedCurve | 14802 | 6 | — | 0190-sliders.js |
| selfCrossings | 14814 | 35 | — | 0190-sliders.js |
| crossesItself | 14849 | 40 | — | 0190-sliders.js |
| polarCover | 14898 | 42 | — | 0190-sliders.js |
| overlapShare | 14940 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14980 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 15011 | 1 | — | 0190-sliders.js |
| curveValue | 15012 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 15033 | 23 | — | 0190-sliders.js |
| computeCurves | 15056 | 12 | — | 0190-sliders.js |
| curvesBox | 15069 | 8 | — | 0190-sliders.js |
| drawCurves | 15077 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 15097 | 10 | — | 0190-sliders.js |
| openPlot | 15107 | 213 | — | 0190-sliders.js |
| openPlotWith | 15328 | 30 | — | 0190-sliders.js |
| askEngine | 15363 | 4 | — | 0190-sliders.js |
| askNumber | 15372 | 4 | — | 0190-sliders.js |
| askText | 15378 | 1 | — | 0190-sliders.js |
| withoutC | 15382 | 8 | — | 0190-sliders.js |
| applyPending | 15391 | 45 | — | 0190-sliders.js |
| compute | 15450 | 100 | — | 0190-sliders.js |
| autoView | 15550 | 50 | — | 0190-sliders.js |
| ctlRoom | 15601 | 4 | — | 0190-sliders.js |
| withoutRoom | 15606 | 5 | — | 0190-sliders.js |
| gifRoom | 15612 | 5 | — | 0190-sliders.js |
| niceStep | 15617 | 6 | — | 0190-sliders.js |
| fmt | 15624 | 7 | — | 0190-sliders.js |
| gridValues | 15633 | 8 | — | 0190-sliders.js |
| viewOk | 15642 | 4 | — | 0190-sliders.js |
| draw | 15646 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15757 | 27 | — | 0190-sliders.js |
| shortValue | 15786 | 10 | — | 0190-sliders.js |
| zoom | 15796 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15827 | 134 | — | 0190-sliders.js |
| showPoint | 15961 | 22 | — | 0190-sliders.js |
| setItems | 15984 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 16016 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 16064 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 16065 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 16070 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 16089 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 16093 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 16094 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 16109 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 16138 | 10 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 16152 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 16177 | 53 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 16240 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 16245 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 16246 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 16248 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 16252 | 10 | — | 0210-integrals-for-lengths-areas.js |
| arcText | 16264 | 13 | — | 0210-integrals-for-lengths-areas.js |
| symText | 16278 | 5 | — | 0210-integrals-for-lengths-areas.js |
| surfaceText | 16284 | 4 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 16293 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 16319 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 16337 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 16361 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 16373 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 16382 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 16385 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 16387 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 16395 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 16415 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 16438 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 16446 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 16448 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 16462 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 16488 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 16490 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 16496 | 15 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16518 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16520 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16540 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16563 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16569 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16577 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16599 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16630 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16636 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16646 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16678 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16698 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16700 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16710 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16728 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16736 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16745 | 27 | — | 0220-only-where-the-functions.js |
| intersectParts | 16775 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16787 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16800 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16802 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16807 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16813 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16814 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16816 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16817 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16824 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16834 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16842 | 51 | — | 0220-only-where-the-functions.js |
| cuspsOf | 16894 | 19 | — | 0220-only-where-the-functions.js |
| arcByValues | 16915 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16920 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16928 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16943 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16975 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 17044 | 65 | — | 0230-area.js |
| syncAreaBox | 17110 | 8 | — | 0230-area.js |
| setAreaOpen | 17120 | 11 | — | 0230-area.js |
| revToggled | 17133 | 11 | — | 0230-area.js |
| revFailed | 17152 | 6 | — | 0230-area.js |
| revLit | 17158 | 1 | — | 0230-area.js |
| revTo3d | 17159 | 25 | — | 0230-area.js |
| revHint | 17186 | 13 | — | 0230-area.js |
| revReady | 17201 | 7 | — | 0230-area.js |
| buildShapes | 17212 | 27 | — | 0230-area.js |
| buildShapes2d | 17239 | 1 | — | 0230-area.js |
| drawShape2d | 17242 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 17254 | 23 | — | 0230-area.js |
| areaG | 17277 | 1 | — | 0230-area.js |
| areaTyped | 17281 | 1 | — | 0230-area.js |
| areaPairChanged | 17282 | 69 | — | 0230-area.js |
| areaEdgeMoved | 17354 | 16 | — | 0230-area.js |
| findCrossings | 17374 | 52 | — | 0230-area.js |
| crossingsOver | 17429 | 12 | — | 0230-area.js |
| short | 17442 | 1 | — | 0230-area.js |
| splitRoots | 17444 | 8 | — | 0230-area.js |
| computeArea | 17455 | 12 | — | 0230-area.js |
| areaNotDrawn | 17468 | 10 | — | 0230-area.js |
| areaKey | 17479 | 4 | — | 0230-area.js |
| showAreaMode | 17483 | 7 | — | 0230-area.js |
| setAreaMode | 17490 | 11 | — | 0230-area.js |
| revealArea | 17502 | 9 | — | 0230-area.js |
| computeAreaOnly | 17512 | 95 | — | 0230-area.js |
| seriesY | 17609 | 11 | — | 0230-area.js |
| drawArea | 17620 | 88 | — | 0230-area.js |
| fmtK | 17709 | 5 | — | 0230-area.js |
| revState | 17715 | 4 | — | 0230-area.js |
| revUndoable | 17719 | 12 | — | 0230-area.js |
| revRestore | 17731 | 7 | — | 0230-area.js |
| revOpen | 17739 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17758 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17759 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17761 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17766 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17778 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17781 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17794 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17809 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17858 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17865 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17872 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17883 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17906 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17927 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17941 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17951 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17955 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 18010 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 18012 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 18158 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 18185 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 18276 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 18422 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 18454 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 18467 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 18483 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 18484 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 18486 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 18498 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 18511 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 18518 | 4 | — | 0240-solids-of-revolution.js |
| radText | 18522 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18533 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18739 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18756 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18922 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18940 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18943 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18967 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18987 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18994 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 19019 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 19032 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 19098 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 19211 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 19246 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 19259 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 19289 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 19311 | 1 | — | 0260-volume.js |
| shapeTo3d | 19313 | 7 | — | 0260-volume.js |
| buildVolume3d | 19320 | 146 | — | 0260-volume.js |
| volumeAuto | 19468 | 10 | — | 0260-volume.js |
| volumeAndSurface | 19480 | 7 | — | 0260-volume.js |
| drawSphere | 19489 | 26 | — | 0260-volume.js |
| clearVolume | 19516 | 8 | — | 0260-volume.js |
| setVolumeShade | 19526 | 15 | — | 0260-volume.js |
| solidNow | 19549 | 7 | — | 0260-volume.js |
| showSolidValues | 19556 | 17 | — | 0260-volume.js |
| solidRefresh | 19574 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19579 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19586 | 30 | — | 0260-volume.js |
| volumeSetup | 19617 | 10 | — | 0260-volume.js |
| realRegion | 19637 | 10 | — | 0260-volume.js |
| findRealRegion | 19647 | 58 | — | 0260-volume.js |
| signChanges | 19706 | 9 | — | 0260-volume.js |
| polar | 19715 | 1 | — | 0260-volume.js |
| regionExpr | 19718 | 6 | — | 0260-volume.js |
| regionNumeric | 19726 | 10 | — | 0260-volume.js |
| regionDigits | 19737 | 1 | — | 0260-volume.js |
| regionExact | 19743 | 1 | — | 0260-volume.js |
| regionIntegral | 19746 | 8 | — | 0260-volume.js |
| aboutValue | 19755 | 1 | — | 0260-volume.js |
| computeVolume | 19758 | 32 | — | 0260-volume.js |
| encOffer | 19793 | 9 | — | 0260-volume.js |
| computeSurface | 19804 | 71 | — | 0260-volume.js |
| encD | 19898 | 1 | — | 0260-volume.js |
| encGrid | 19900 | 5 | — | 0260-volume.js |
| encParts | 19906 | 22 | — | 0260-volume.js |
| encEdge | 19930 | 14 | — | 0260-volume.js |
| nearSimples | 19945 | 12 | — | 0260-volume.js |
| nearSimple | 19957 | 1 | — | 0260-volume.js |
| shiftSq | 19959 | 1 | — | 0260-volume.js |
| encValues | 19961 | 1 | — | 0260-volume.js |
| encRound | 19963 | 39 | — | 0260-volume.js |
| encRect | 20004 | 33 | — | 0260-volume.js |
| encSum | 20039 | 28 | — | 0260-volume.js |
| encNumeric | 20069 | 6 | — | 0260-volume.js |
| encText | 20076 | 12 | — | 0260-volume.js |
| encExpr | 20090 | 13 | — | 0260-volume.js |
| encIntegral | 20105 | 20 | — | 0260-volume.js |
| encRegion | 20128 | 34 | — | 0260-volume.js |
| computeEnclosed | 20163 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 20253 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 20254 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 20267 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 20279 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 20300 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 20302 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 20402 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 20475 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 20492 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 20492 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 20494 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 20502 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 20517 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 20525 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20531 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20566 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20576 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20588 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20672 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20678 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20687 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20766 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20768 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20777 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20802 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20833 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20899 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20919 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20932 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20943 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20944 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20950 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 21008 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 21009 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 21009 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 21010 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 21011 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 21012 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 21013 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 21050 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 21064 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 21065 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 21071 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 21095 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 21104 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 21139 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 21146 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 21149 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 21156 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 21174 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 21181 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 21209 | 6 | — | 0290-3d-plot-1.js |
| hexRgb | 21215 | 1 | — | 0290-3d-plot-1.js |
| build3d | 21216 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 21406 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 21419 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 21469 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 21477 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 21493 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21527 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21545 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21546 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21553 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21559 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21571 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21576 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21591 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21610 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21631 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21681 | 10 | — | 0290-3d-plot-1.js |
| labText | 21692 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21695 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21696 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21707 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21722 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21727 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21746 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21761 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21790 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21792 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21794 | 1 | — | 0290-3d-plot-1.js |
| digits | 21796 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21806 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21810 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21817 | 29 | — | 0290-3d-plot-1.js |
| digText | 21847 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21856 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21858 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21860 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21864 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21876 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21956 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21965 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21981 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21988 | 172 | — | 0290-3d-plot-1.js |
| legend3d | 22163 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 22190 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 22219 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 22240 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 22252 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 22265 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 22278 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 22336 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 22339 | 12 | — | 0290-3d-plot-1.js |
| specRims | 22368 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 22446 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 22477 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 22518 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22563 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22570 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22576 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22585 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22590 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22596 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22597 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22598 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22602 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22603 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22604 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22612 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22664 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22688 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22745 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22775 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22808 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22832 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22839 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22898 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22905 | 177 | — | 0300-3d-plot-2.js |
| matLook | 23116 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 23135 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 23178 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 23181 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 23182 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 23184 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 23188 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 23194 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 23309 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 23358 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 23378 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 23513 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23526 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23583 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23704 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23869 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23912 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 24113 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 24134 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 24136 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 24147 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 24166 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 24197 | 1 | — | 0310-3d-plot-3.js |
| pp | 24199 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 24202 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 24209 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 24219 | 5 | — | 0310-3d-plot-3.js |
| earClip | 24226 | 32 | — | 0310-3d-plot-3.js |
| revolve | 24264 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 24304 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 24312 | 5 | — | 0310-3d-plot-3.js |
| extrude | 24319 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 24349 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 24351 | 5 | — | 0310-3d-plot-3.js |
| headPts | 24358 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 24375 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 24389 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 24464 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24579 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24649 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24678 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24731 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24756 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24815 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24827 | 251 | — | 0310-3d-plot-3.js |
| modelData | 25079 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 25083 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25870 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25883 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25904 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25935 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 26155 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 26156 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 26158 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 26167 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 26168 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 26172 | 6 | — | 0330-shapes-area-length-volume.js |
| headVolume | 26180 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 26181 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 26187 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 26198 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 26199 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 26212 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 26245 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 26259 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 26279 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 26302 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 26326 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 26346 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 26363 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 26368 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 26374 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 26388 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 26389 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 26414 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 26440 | 11 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 26454 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 26478 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 26491 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 26518 | 534 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 27062 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 27068 | 1 | — | 0340-solid-from-a-profile.js |
| pfRises | 27072 | 1 | — | 0340-solid-from-a-profile.js |
| pfDec | 27073 | 1 | — | 0340-solid-from-a-profile.js |
| pfFrom | 27074 | 5 | — | 0340-solid-from-a-profile.js |
| pfPoints | 27080 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 27099 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 27157 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 27161 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 27167 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 27175 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 27188 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 27393 | 50 | sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 27450 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 27453 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 27456 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 27457 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 27458 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 27484 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 27491 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 27503 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 27512 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 27532 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27555 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27561 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27565 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27584 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27622 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27666 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27700 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27702 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27703 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27709 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27711 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27723 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27736 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27748 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27759 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27778 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27791 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27813 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27820 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27832 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27837 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27882 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27910 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27925 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27973 | 247 | — | 0370-volume-from-measured-values.js |
| showSphere | 28221 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 28246 | 14 | — | 0380-user-definitions.js |
| noteNames | 28261 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 28280 | 8 | — | 0380-user-definitions.js |
| noArgument | 28289 | 1 | — | 0380-user-definitions.js |
| savedForm | 28291 | 5 | — | 0380-user-definitions.js |
| defineAgain | 28296 | 30 | — | 0380-user-definitions.js |
| renameDef | 28330 | 9 | — | 0380-user-definitions.js |
| keepSaved | 28341 | 5 | — | 0380-user-definitions.js |
| defsNow | 28391 | 4 | — | 0380-user-definitions.js |
| definitionBack | 28397 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 28413 | 1 | — | 0380-user-definitions.js |
| openDefs | 28414 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 28569 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 28577 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 28596 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28624 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28635 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28636 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 28648 | 6 | — | 0400-history-search-selection.js |
| closeHistSearch | 28655 | 7 | histQuery | 0400-history-search-selection.js |
| filterSoon | 28664 | 4 | — | 0400-history-search-selection.js |
| filterHistory | 28668 | 27 | — | 0400-history-search-selection.js |
| fitSelBar | 28714 | 5 | — | 0400-history-search-selection.js |
| openHistSelect | 28722 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28743 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28755 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28768 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28781 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28782 | 28 | — | 0400-history-search-selection.js |
| selKey | 28815 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28816 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28840 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28865 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28873 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28902 | 6 | — | 0400-history-search-selection.js |
| sameUnit | 28909 | 12 | — | 0400-history-search-selection.js |
| numbersOf | 28923 | 15 | — | 0400-history-search-selection.js |
| selMore | 28938 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 29011 | 5 | — | 0400-history-search-selection.js |
| copySelected | 29016 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 29028 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 29029 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 29045 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 29054 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 29091 | 12 | — | 0410-memory-keys.js |
| memDecimal | 29105 | 7 | — | 0410-memory-keys.js |
| showMemory | 29112 | 12 | — | 0410-memory-keys.js |
| memOp | 29130 | 19 | memory | 0410-memory-keys.js |
| unitNow | 29150 | 1 | — | 0410-memory-keys.js |
| memRecall | 29159 | 3 | — | 0410-memory-keys.js |
| memAdd | 29164 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_24 | 29236 | 17 | — | 0420-what-is-new.js |
| NEWS_231 | 29254 | 15 | — | 0420-what-is-new.js |
| NEWS_23 | 29269 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 29286 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 29291 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 29308 | 9 | — | 0420-what-is-new.js |
| newsOlder | 29318 | 5 | — | 0420-what-is-new.js |
| CARDS | 29325 | 8 | — | 0420-what-is-new.js |
| tryTextbook | 29334 | 5 | — | 0420-what-is-new.js |
| closeNews | 29341 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 29342 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 29386 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 29409 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 29410 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 29413 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 29424 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 29426 | 4 | — | 0430-display-digits-per-screen.js |
| deviceRegion | 29454 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 29460 | 7 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 29468 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 29473 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 29482 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 29532 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 29534 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 29550 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 29560 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 29570 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 29578 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 29580 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 29601 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 29623 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 29641 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 29650 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 29667 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 29670 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 29676 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 29685 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 29695 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 29706 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29731 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29735 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29742 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29763 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29764 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29778 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29784 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29790 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29805 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29909 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29916 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 29944 | 4 | — | 0440-everyday-calculations.js |
| readBox | 29950 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 29959 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 29966 | 4 | — | 0440-everyday-calculations.js |
| monthsOf | 29973 | 1 | — | 0440-everyday-calculations.js |
| decOf | 29979 | 3 | — | 0440-everyday-calculations.js |
| decShown | 29984 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 29989 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 29990 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 29991 | 7 | — | 0440-everyday-calculations.js |
| numBox | 30000 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 30005 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 30016 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 30023 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 30047 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 30050 | 12 | — | 0440-everyday-calculations.js |
| notNumber | 30064 | 1 | — | 0440-everyday-calculations.js |
| oddBox | 30065 | 4 | — | 0440-everyday-calculations.js |
| toolSaved | 30074 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 30105 | 1 | — | 0440-everyday-calculations.js |
| taxRates | 30115 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 30120 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 30123 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 30126 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 30130 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 30141 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 30160 | 238 | — | 0440-everyday-calculations.js |
| showTable | 30400 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 30417 | 1 | — | 0440-everyday-calculations.js |
| csvText | 30419 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 30427 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 30431 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 30438 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 30447 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 30454 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 30461 | 14 | — | 0440-everyday-calculations.js |
| ROUNDING | 30484 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 30485 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 30489 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 30501 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 30515 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 30577 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 30610 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 30697 | 13 | — | 0440-everyday-calculations.js |
| moneyExamples | 30714 | 4 | — | 0440-everyday-calculations.js |
| amountSaid | 30719 | 6 | — | 0440-everyday-calculations.js |
| openSplitTool | 30725 | 33 | — | 0440-everyday-calculations.js |
| fxOf | 30763 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 30765 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30767 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30770 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30777 | 1 | — | 0440-everyday-calculations.js |
| grown | 30780 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30782 | 77 | — | 0440-everyday-calculations.js |
| yearLabel | 30862 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30864 | 34 | — | 0440-everyday-calculations.js |
| investLine | 30904 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 30911 | 1 | — | 0445-everyday-calculations-2.js |
| money | 30913 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 30914 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 30916 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 30916 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 30918 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 30920 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 30923 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 30927 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 30927 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 30929 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 30930 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 30931 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 30933 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 30935 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 30948 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 30952 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 30953 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 30957 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 31016 | 12 | — | 0445-everyday-calculations-2.js |
| buyLines | 31028 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 31038 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 31136 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 31210 | 49 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 31261 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 31338 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 31382 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 31392 | 58 | — | 0445-everyday-calculations-2.js |
| eraOf | 31454 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 31461 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 31463 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 31483 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 31484 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 31485 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 31487 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 31490 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 31491 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 31537 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 31552 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 31556 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 31562 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 31568 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 31615 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 31631 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 31633 | 5 | — | 0460-statistics-1.js |
| statNum | 31639 | 12 | — | 0460-statistics-1.js |
| statNumAll | 31654 | 5 | — | 0460-statistics-1.js |
| statVal | 31663 | 4 | — | 0460-statistics-1.js |
| statPlain | 31675 | 3 | — | 0460-statistics-1.js |
| statTextTo | 31686 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 31698 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 31710 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 31723 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 31730 | 4 | — | 0460-statistics-1.js |
| statMedian | 31740 | 1 | — | 0460-statistics-1.js |
| statSum | 31744 | 5 | — | 0460-statistics-1.js |
| statDevs | 31751 | 4 | — | 0460-statistics-1.js |
| statOne | 31756 | 17 | — | 0460-statistics-1.js |
| allSame | 31776 | 1 | — | 0460-statistics-1.js |
| statLine | 31779 | 17 | — | 0460-statistics-1.js |
| statR2 | 31799 | 9 | — | 0460-statistics-1.js |
| statModels | 31809 | 112 | — | 0460-statistics-1.js |
| NOTE_EX | 31934 | 5 | — | 0460-statistics-1.js |
| noteAmount | 31948 | 1 | — | 0460-statistics-1.js |
| notePut | 31949 | 1 | — | 0460-statistics-1.js |
| noteSum | 31950 | 1 | — | 0460-statistics-1.js |
| cellPut | 31953 | 1 | — | 0460-statistics-1.js |
| cellSum | 31954 | 1 | — | 0460-statistics-1.js |
| noteExpand | 31955 | 21 | — | 0460-statistics-1.js |
| slipKey | 32004 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 32006 | 155 | — | 0460-statistics-1.js |
| importDecode | 32178 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 32196 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 32217 | 7 | — | 0460-statistics-1.js |
| importParse | 32225 | 33 | — | 0460-statistics-1.js |
| importFailText | 32258 | 12 | — | 0460-statistics-1.js |
| messageSheet | 32272 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 32287 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 32363 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 32387 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 32393 | 2 | — | 0460-statistics-1.js |
| noteWord | 32397 | 1 | — | 0460-statistics-1.js |
| noteUses | 32399 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 32413 | 708 | statImport | 0460-statistics-1.js |
| statLgamma | 33126 | 9 | — | 0470-statistics-2.js |
| DISTS | 33136 | 7 | — | 0470-statistics-2.js |
| distCheck | 33145 | 7 | — | 0470-statistics-2.js |
| distPdf | 33153 | 14 | — | 0470-statistics-2.js |
| distMoments | 33188 | 7 | — | 0470-statistics-2.js |
| distRange | 33195 | 8 | — | 0470-statistics-2.js |
| distExpr | 33209 | 14 | — | 0470-statistics-2.js |
| chisqQuantile | 33224 | 12 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 33244 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 33287 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 33315 | 15 | — | 0470-statistics-2.js |
| niceTicks | 33331 | 8 | — | 0470-statistics-2.js |
| tickNum | 33339 | 1 | — | 0470-statistics-2.js |
| binStep | 33343 | 10 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 33354 | 1 | — | 0470-statistics-2.js |
| fitLocked | 33356 | 1 | — | 0470-statistics-2.js |
| statsNow | 33362 | 1 | — | 0470-statistics-2.js |
| statsWith | 33369 | 7 | — | 0470-statistics-2.js |
| statOneDec | 33381 | 20 | — | 0470-statistics-2.js |
| statSqrt | 33404 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 33418 | 752 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 34174 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 34180 | 5 | — | 0470-statistics-2.js |
| unitKind | 34198 | 1 | — | 0470-statistics-2.js |
| convUnits | 34201 | 1 | — | 0470-statistics-2.js |
| unitShort | 34203 | 1 | — | 0470-statistics-2.js |
| unitName | 34205 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 34207 | 1 | — | 0470-statistics-2.js |
| unitKindName | 34208 | 1 | — | 0470-statistics-2.js |
| unitGroup | 34210 | 1 | — | 0470-statistics-2.js |
| unitBeside | 34212 | 4 | — | 0470-statistics-2.js |
| plainText | 34222 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 34224 | 6 | — | 0470-statistics-2.js |
| currencySign | 34231 | 6 | — | 0470-statistics-2.js |
| currencyOtherSigns | 34238 | 5 | — | 0470-statistics-2.js |
| unitFlag | 34244 | 1 | — | 0470-statistics-2.js |
| usualUnits | 34246 | 2 | — | 0470-statistics-2.js |
| lastUnits | 34249 | 1 | — | 0470-statistics-2.js |
| unitParts | 34251 | 13 | — | 0470-statistics-2.js |
| unitWords | 34265 | 1 | — | 0470-statistics-2.js |
| unitFind | 34267 | 21 | — | 0470-statistics-2.js |
| pickUnit | 34289 | 33 | — | 0470-statistics-2.js |
| openConverter | 34324 | 5 | — | 0470-statistics-2.js |
| convertPane | 34336 | 6 | — | 0470-statistics-2.js |
| buildConverter | 34343 | 260 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolMatches | 34807 | 7 | — | 0480-tools-1.js |
| toolTexts | 34819 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 34832 | 1 | — | 0480-tools-1.js |
| loadIT0 | 34841 | 4 | — | 0480-tools-1.js |
| toolMoment | 34850 | 1 | — | 0480-tools-1.js |
| toolCopy | 34851 | 1 | — | 0480-tools-1.js |
| toolKeep | 34852 | 1 | — | 0480-tools-1.js |
| toolMemo | 34854 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 34855 | 1 | — | 0480-tools-1.js |
| itApi | 34856 | 8 | — | 0480-tools-1.js |
| loadCAD | 34865 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 34871 | 4 | — | 0480-tools-1.js |
| cadApi | 34875 | 12 | — | 0480-tools-1.js |
| openCAD | 34887 | 4 | — | 0480-tools-1.js |
| pickCad | 34893 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 34918 | 8 | — | 0480-tools-1.js |
| cadArrived | 34926 | 26 | — | 0480-tools-1.js |
| loadAR | 34953 | 1 | — | 0480-tools-1.js |
| loadAR0 | 34956 | 4 | — | 0480-tools-1.js |
| arApi | 34962 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 34969 | 3 | — | 0480-tools-1.js |
| loadTech | 34975 | 4 | — | 0480-tools-1.js |
| jsonOf | 34979 | 1 | — | 0480-tools-1.js |
| techApi | 34980 | 23 | — | 0480-tools-1.js |
| openTech | 35003 | 3 | — | 0480-tools-1.js |
| openToolLine | 35007 | 1 | — | 0480-tools-1.js |
| itKindOf | 35012 | 17 | — | 0480-tools-1.js |
| itWork | 35029 | 4 | — | 0480-tools-1.js |
| itPreview | 35034 | 8 | — | 0480-tools-1.js |
| itCommit | 35043 | 13 | — | 0480-tools-1.js |
| updateItBand | 35059 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 35075 | 3 | — | 0480-tools-1.js |
| useTool | 35078 | 12 | — | 0480-tools-1.js |
| toolRow | 35090 | 5 | — | 0480-tools-1.js |
| openTools | 35096 | 61 | — | 0480-tools-1.js |
| PH_CATS | 35166 | 2 | — | 0480-tools-1.js |
| PV | 35169 | 23 | — | 0480-tools-1.js |
| PHYS | 35194 | 146 | — | 0480-tools-1.js |
| typedSig | 35342 | 8 | — | 0480-tools-1.js |
| sigRound | 35354 | 17 | — | 0480-tools-1.js |
| unitShow | 35372 | 1 | — | 0480-tools-1.js |
| supNum | 35373 | 1 | — | 0480-tools-1.js |
| unitDim | 35376 | 8 | — | 0480-tools-1.js |
| closedExpr | 35387 | 1 | — | 0480-tools-1.js |
| physValue | 35388 | 16 | — | 0480-tools-1.js |
| physParse | 35405 | 6 | — | 0480-tools-1.js |
| physAsk | 35424 | 1 | — | 0480-tools-1.js |
| physGate | 35426 | 25 | — | 0480-tools-1.js |
| physSolve | 35451 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 35503 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 35700 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 35701 | 1 | — | 0480-tools-1.js |
| prRng | 35704 | 5 | — | 0480-tools-1.js |
| prGcd | 35709 | 1 | — | 0480-tools-1.js |
| prQ | 35710 | 1 | — | 0480-tools-1.js |
| prQtext | 35711 | 1 | — | 0480-tools-1.js |
| prPoly | 35714 | 9 | — | 0480-tools-1.js |
| prMake | 35724 | 75 | — | 0480-tools-1.js |
| prSteps | 35800 | 1 | — | 0480-tools-1.js |
| prAsk | 35801 | 6 | — | 0480-tools-1.js |
| prAnswer | 35808 | 8 | — | 0480-tools-1.js |
| prParts | 35817 | 7 | — | 0480-tools-1.js |
| prJudge | 35825 | 23 | — | 0480-tools-1.js |
| prHint | 35849 | 11 | — | 0480-tools-1.js |
| prRedo | 35860 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 35861 | 1 | — | 0480-tools-1.js |
| prRedoDel | 35862 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 35866 | 2 | — | 0480-tools-1.js |
| prIsIT | 35868 | 1 | — | 0480-tools-1.js |
| prSub | 35869 | 1 | — | 0480-tools-1.js |
| prGroup4 | 35870 | 1 | — | 0480-tools-1.js |
| prMakeIT | 35871 | 76 | — | 0480-tools-1.js |
| prAskIT | 35947 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 35973 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 35985 | 18 | — | 0480-tools-1.js |
| prHintIT | 36004 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 36032 | 32 | — | 0480-tools-1.js |
| itGoName | 36180 | 6 | — | 0490-tools-2.js |
| itGo | 36186 | 4 | — | 0490-tools-2.js |
| itIndexInto | 36191 | 23 | — | 0490-tools-2.js |
| openITIndex | 36214 | 12 | — | 0490-tools-2.js |
| prPrintPage | 36228 | 13 | — | 0490-tools-2.js |
| prPrint | 36241 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 36251 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 36361 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 36445 | 1 | — | 0490-tools-2.js |
| cardOf | 36454 | 1 | — | 0490-tools-2.js |
| levelName | 36455 | 1 | — | 0490-tools-2.js |
| openLearn | 36456 | 31 | — | 0490-tools-2.js |
| cardGraph | 36488 | 37 | — | 0490-tools-2.js |
| cardExample | 36529 | 18 | — | 0490-tools-2.js |
| cardSection | 36547 | 1 | — | 0490-tools-2.js |
| symLearned | 36564 | 1 | — | 0490-tools-2.js |
| symDictInto | 36565 | 25 | — | 0490-tools-2.js |
| symExample | 36594 | 7 | — | 0490-tools-2.js |
| symSlider | 36602 | 28 | — | 0490-tools-2.js |
| openSymCard | 36631 | 25 | — | 0490-tools-2.js |
| openSymPractice | 36658 | 33 | — | 0490-tools-2.js |
| openCard | 36692 | 35 | — | 0490-tools-2.js |
| autoArgs | 36728 | 1 | — | 0490-tools-2.js |
| openAutoCard | 36729 | 27 | — | 0490-tools-2.js |
| keyWhere | 36760 | 8 | — | 0490-tools-2.js |
| howShown | 36768 | 1 | — | 0490-tools-2.js |
| howGo | 36769 | 1 | — | 0490-tools-2.js |
| howRow | 36770 | 9 | — | 0490-tools-2.js |
| cardForLine | 36780 | 24 | — | 0490-tools-2.js |
| cardKeys | 36805 | 1 | — | 0490-tools-2.js |
| cardHow | 36810 | 7 | — | 0490-tools-2.js |
| lsE | 36818 | 1 | — | 0490-tools-2.js |
| lsS | 36819 | 1 | — | 0490-tools-2.js |
| ownText | 36821 | 1 | — | 0490-tools-2.js |
| lessonFill | 36832 | 10 | — | 0490-tools-2.js |
| prHow | 36844 | 1 | — | 0490-tools-2.js |
| unitSheet | 36847 | 10 | — | 0490-tools-2.js |
| newestLine | 36860 | 1 | — | 0490-tools-2.js |
| openToolId | 36861 | 1 | — | 0490-tools-2.js |
| open3dTry | 36863 | 7 | — | 0490-tools-2.js |
| needLine | 36870 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 36871 | 36 | — | 0490-tools-2.js |
| openAppCard | 36907 | 9 | — | 0490-tools-2.js |
| ownFormulas | 36926 | 4 | — | 0490-tools-2.js |
| openAreaTool | 36931 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 36939 | 7 | — | 0490-tools-2.js |
| TYPED_FORMS | 36949 | 22 | — | 0490-tools-2.js |
| typedForms | 36971 | 8 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 36983 | 8 | — | 0500-lists.js |
| openLists | 36991 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 37015 | 2 | — | 0510-result-actions.js |
| copyActs | 37017 | 1 | — | 0510-result-actions.js |
| valueSheet | 37018 | 6 | — | 0510-result-actions.js |
| resultSheet | 37032 | 11 | — | 0510-result-actions.js |
| shownToEngine | 37045 | 7 | — | 0510-result-actions.js |
| keepResult | 37060 | 8 | — | 0510-result-actions.js |
| keepResultLine | 37070 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 37250 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 37458 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 37500 | 1 | — | 0520-settings.js |
| updateChips | 37501 | 12 | — | 0520-settings.js |
| fitBar | 37521 | 6 | — | 0520-settings.js |
| fitEntry | 37546 | 33 | — | 0520-settings.js |
| fieldInSight | 37581 | 6 | — | 0520-settings.js |
| setPrecisionNow | 37591 | 10 | — | 0520-settings.js |
| precisionOther | 37602 | 6 | — | 0520-settings.js |
| cycle | 37608 | 7 | — | 0520-settings.js |
| quickNow | 37619 | 1 | — | 0520-settings.js |
| quickSheet | 37620 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 37642 | 6 | — | 0520-settings.js |
| saveSettings | 37653 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 37671 | 5 | — | 0530-about.js |
| shareApp | 37677 | 6 | — | 0530-about.js |
| sendFeedback | 37685 | 9 | — | 0530-about.js |
| openAbout | 37694 | 53 | — | 0530-about.js |
| loadLicenses | 37748 | 10 | — | 0530-about.js |
| openLicenses | 37758 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 37787 | 1 | — | 0540-pro.js |
| proPrompt | 37793 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 37830 | 5 | — | 0540-pro.js |
| openTerms | 37838 | 1 | — | 0540-pro.js |
| cautionLine | 37844 | 4 | — | 0540-pro.js |
| joinSentences | 37849 | 4 | — | 0540-pro.js |
| PRO_FIXED | 37854 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 37866 | 1 | — | 0540-pro.js |
| PRO_LINE | 37868 | 24 | — | 0540-pro.js |
| PRO_INFO | 37893 | 32 | — | 0540-pro.js |
| proFeatures | 37929 | 7 | — | 0540-pro.js |
| proIco | 37959 | 6 | — | 0540-pro.js |
| freeFeatures | 37966 | 6 | — | 0540-pro.js |
| openPro | 37972 | 7 | — | 0540-pro.js |
| proStrip | 37983 | 18 | — | 0540-pro.js |
| fillPro | 38001 | 78 | — | 0540-pro.js |
| buyPro | 38079 | 4 | — | 0540-pro.js |
| restorePro | 38083 | 5 | — | 0540-pro.js |
| proChanged | 38089 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 38105 | 30 | — | 0550-export.js |
| plainNumber | 38140 | 4 | — | 0550-export.js |
| clearHistImport | 38152 | 4 | histImport | 0550-export.js |
| importHistory | 38156 | 6 | histImport | 0550-export.js |
| csvContext | 38177 | 6 | — | 0550-export.js |
| readContext | 38183 | 13 | — | 0550-export.js |
| mapSnapshot | 38196 | 1 | — | 0550-export.js |
| fitFormOk | 38201 | 1 | — | 0550-export.js |
| histArith | 38202 | 1 | — | 0550-export.js |
| histValueOk | 38203 | 1 | — | 0550-export.js |
| saysExact | 38206 | 1 | — | 0550-export.js |
| keptValueOk | 38207 | 1 | — | 0550-export.js |
| histDec | 38215 | 1 | — | 0550-export.js |
| histStale | 38226 | 1 | — | 0550-export.js |
| histOwn | 38228 | 1 | — | 0550-export.js |
| histKindCell | 38229 | 1 | — | 0550-export.js |
| histValueCell | 38237 | 1 | — | 0550-export.js |
| histSolFits | 38240 | 9 | — | 0550-export.js |
| histValueFits | 38252 | 21 | — | 0550-export.js |
| histToolFromFile | 38277 | 15 | — | 0550-export.js |
| exprForm | 38296 | 1 | — | 0550-export.js |
| histKeyExpr | 38297 | 1 | — | 0550-export.js |
| histFromComma | 38299 | 7 | — | 0550-export.js |
| histFromFile | 38310 | 6 | — | 0550-export.js |
| histExprFromFile | 38319 | 4 | — | 0550-export.js |
| histMinute | 38325 | 1 | — | 0550-export.js |
| histFileSame | 38338 | 23 | — | 0550-export.js |
| histAnswerKey | 38364 | 6 | — | 0550-export.js |
| histSameLine | 38373 | 2 | — | 0550-export.js |
| renumberRead | 38379 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 38394 | 6 | — | 0550-export.js |
| parseHistoryFile | 38401 | 100 | — | 0550-export.js |
| histCsvKey | 38526 | 1 | — | 0550-export.js |
| readHistoryFile | 38535 | 85 | histPinned | 0550-export.js |
| historyFileText | 38624 | 1 | — | 0550-export.js |
| exportHistory | 38627 | 18 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 38651 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 38656 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 38664 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 38674 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 38680 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 38689 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 38707 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 38737 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 38760 | 7 | — | 0560-quick-ways-into-the.js |
| saveText | 38772 | 11 | savingWhat | 0560-quick-ways-into-the.js |
| fileSaved | 38783 | 15 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 38824 | 7 | — | 0570-back-pause.js |
| resetKeys | 38835 | 5 | — | 0570-back-pause.js |
| resetSheet | 38840 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 38865 | 12 | — | 0570-back-pause.js |
| undoReady | 38879 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 38883 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 38885 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 38888 | 7 | — | 0570-back-pause.js |
| resetAll | 38895 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 38925 | 5 | — | 0570-back-pause.js |
| putBackDefs | 38934 | 23 | — | 0570-back-pause.js |
| defsOf | 38957 | 1 | — | 0570-back-pause.js |
| namesGone | 38959 | 10 | — | 0570-back-pause.js |
| putBackLater | 38972 | 7 | — | 0570-back-pause.js |
| lostSheet | 38981 | 10 | — | 0570-back-pause.js |
| resetUndo | 38991 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 39052 | 7 | — | 0570-back-pause.js |
| backupPartOf | 39061 | 4 | — | 0570-back-pause.js |
| plainObj | 39065 | 1 | — | 0570-back-pause.js |
| keptInner | 39067 | 1 | — | 0570-back-pause.js |
| nameOk | 39069 | 1 | — | 0570-back-pause.js |
| textOk | 39070 | 1 | — | 0570-back-pause.js |
| defVarOk | 39071 | 1 | — | 0570-back-pause.js |
| defFuncOk | 39072 | 1 | — | 0570-back-pause.js |
| symIdsOk | 39075 | 2 | — | 0570-back-pause.js |
| backupValue | 39078 | 57 | — | 0570-back-pause.js |
| backupCheck | 39138 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 39187 | 4 | — | 0570-back-pause.js |
| utf8Size | 39212 | 10 | — | 0570-back-pause.js |
| megabytes | 39222 | 1 | — | 0570-back-pause.js |
| groupedInt | 39223 | 1 | — | 0570-back-pause.js |
| backupOver | 39225 | 35 | — | 0570-back-pause.js |
| backupData | 39261 | 24 | — | 0570-back-pause.js |
| backupExport | 39285 | 31 | — | 0570-back-pause.js |
| backupSaved | 39317 | 12 | — | 0570-back-pause.js |
| backupImportPick | 39331 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 39349 | 13 | — | 0570-back-pause.js |
| backupArrived | 39363 | 7 | — | 0570-back-pause.js |
| backupSheet | 39371 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 39401 | 1 | — | 0570-back-pause.js |
| defineEach | 39403 | 13 | — | 0570-back-pause.js |
| backupApply | 39416 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 39467 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 39468 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 39501 | 3 | — | 0580-boot.js |
| activeSkin | 39504 | 1 | — | 0580-boot.js |
| skinFace | 39506 | 6 | — | 0580-boot.js |
| openSettingAt | 39513 | 8 | — | 0580-boot.js |
| openThemes | 39522 | 5 | — | 0580-boot.js |
| closeSkinTip | 39532 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 39533 | 21 | skinTip | 0580-boot.js |
| tellBars | 39557 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 39567 | 7 | — | 0580-boot.js |
| addKeyHint | 39575 | 4 | — | 0580-boot.js |
| syncKeyHints | 39579 | 6 | — | 0580-boot.js |
| fitKeyHints | 39587 | 13 | — | 0580-boot.js |
| applyTheme | 39601 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 39632 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 39657 | 18 | — | 0580-boot.js |
| chooseLanguage | 39678 | 5 | — | 0580-boot.js |
| langAutoLabel | 39684 | 5 | — | 0580-boot.js |
| langAutoNote | 39689 | 1 | — | 0580-boot.js |
| setLanguage | 39690 | 27 | — | 0580-boot.js |
| laterScript | 39746 | 23 | — | 0580-boot.js |
| holdTaps | 39771 | 18 | — | 0580-boot.js |
| readKatex | 39790 | 19 | — | 0580-boot.js |
| wordsMoved | 39813 | 7 | — | 0580-boot.js |
| afterStart | 39820 | 1 | — | 0580-boot.js |
| boot | 39821 | 37 | — | 0580-boot.js |
| startEngine | 39860 | 1 | engineTry | 0580-boot.js |
| tryEngine | 39862 | 47 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
| bootInTwo | 39909 | 7 | — | 0580-boot.js |
