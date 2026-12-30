# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 39,886、ページの関数の一番上の関数 1,836、共有の変数（let）121。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 25076 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 33396 | 752 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 32391 | 708 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 26511 | 534 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5996 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 34321 | 260 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| modelOverlay | 24820 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 27966 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 30153 | 223 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 15118 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 37194 | 208 | settings | 0520-settings.js |
| curveSolidShape | 18528 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 27181 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23905 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9963 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 21211 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 35479 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22898 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21983 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18751 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 12499 | 161 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| liquidMesh | 23697 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 31984 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 28407 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 19315 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 35170 | 146 | tools | 0480-tools-1.js |
| revShells | 18007 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 18271 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5294 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15822 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12669 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1955 | 8 | 10 | addToolLine, commitWork, keepResultLine, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2952 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| histNo | 1776 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11703 | 41 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1962 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2455 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 28588 | 5 | 3 | autoUpdateRates, openRates, tryEngine |
| olderLeft | 9091 | 4 | 3 | commitWork, drawOlder, renderHistory |
| selLast | 28714 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 32263 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1959 | 60 | 2 | keepLine, releaseKept |
| histSel | 1936 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1964 | 8 | 2 | liveCell, liveCellOff |
| page | 2247 | 8 | 2 | setPage, settingsChanged |
| sugData | 13859 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1938 | 5 | 2 | memAdd, memOp |
| backupTip | 39410 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1936 | 4 | 2 | closeNews, showNews |
| fromBand | 1965 | 4 | 2 | hideFromBand, showFromBand |
| committing | 5918 | 4 | 2 | commit, commitWork |
| stopping | 5918 | 4 | 2 | commit, commitWork |
| ansLater | 584 | 3 | 2 | ansAgain, ansBack |
| skinTip | 39475 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 352 | 2 | 2 | hideToast, toast |
| liveComposing | 1964 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 2034 | 2 | 2 | autoFold, foldKeys |
| refitT | 917 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 1003 | 1 | 2 | openSettings, saveSettings |
| previewAgain | 3751 | 1 | 2 | runPreview, stopPreview |
| commitWaiting | 5918 | 1 | 2 | commitWork, tryEngine |
| nextOpts | 13180 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13859 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 38093 | 1 | 2 | clearHistImport, importHistory |
| savingWhat | 38715 | 1 | 2 | fileSaved, saveText |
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
| digitsSeen | 29562 | 4 | 1 | digitsMark |
| histQuery | 1936 | 3 | 1 | closeHistSearch |
| histReveal | 1968 | 3 | 1 | revealHistLine |
| pinch | 2096 | 3 | 1 | bindPinch |
| engineName | 37605 | 3 | 1 | tryEngine |
| ansFromPage | 594 | 2 | 1 | setAnsFromPage |
| progEl | 2627 | 2 | 1 | progBand |
| rpnEl | 2827 | 2 | 1 | rpnPaint |
| previewTimer | 3751 | 2 | 1 | exprChanged |
| busyTimer | 5918 | 2 | 1 | commitWork |
| flashTimer | 6289 | 2 | 1 | flashRecorded |
| iRad | 16237 | 2 | 1 | computeCurveSolid |
| engineError | 37605 | 2 | 1 | tryEngine |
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
| plainDecimal | 4384 | 1 | — | 0090-elements-2.js |
| resultLines | 4394 | 7 | — | 0090-elements-2.js |
| hasUnits | 4402 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4410 | 7 | — | 0090-elements-2.js |
| numberNodes | 4420 | 41 | — | 0090-elements-2.js |
| plainInto | 4462 | 14 | — | 0090-elements-2.js |
| groupText | 4482 | 14 | — | 0090-elements-2.js |
| mathWords | 4500 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4564 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4595 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4632 | 13 | — | 0090-elements-2.js |
| showResult | 4646 | 9 | — | 0090-elements-2.js |
| nearFit | 4655 | 12 | — | 0090-elements-2.js |
| showOnly | 4667 | 20 | — | 0090-elements-2.js |
| showReply | 4687 | 1 | — | 0090-elements-2.js |
| fitLines | 4690 | 37 | — | 0090-elements-2.js |
| isMathWord | 4730 | 1 | — | 0090-elements-2.js |
| mathResult | 4733 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4948 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4949 | 6 | — | 0090-elements-2.js |
| argName | 5035 | 8 | — | 0090-elements-2.js |
| argNames | 5043 | 1 | — | 0090-elements-2.js |
| kindText | 5044 | 7 | — | 0090-elements-2.js |
| lineMessage | 5054 | 1 | — | 0090-elements-2.js |
| localMessage | 5055 | 1 | — | 0090-elements-2.js |
| engineMessage | 5056 | 16 | — | 0090-elements-2.js |
| sayable | 5080 | 1 | — | 0090-elements-2.js |
| POLE | 5081 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 5082 | 1 | — | 0090-elements-2.js |
| typedCall | 5084 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 5088 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 5099 | 1 | — | 0100-giac-1.js |
| casKind | 5103 | 4 | — | 0100-giac-1.js |
| lateReply | 5107 | 1 | — | 0100-giac-1.js |
| casUnsolved | 5109 | 10 | — | 0100-giac-1.js |
| typedDecimal | 5122 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 5123 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 5133 | 7 | — | 0100-giac-1.js |
| casHint | 5141 | 13 | — | 0100-giac-1.js |
| casLoad | 5157 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 5161 | 9 | — | 0100-giac-1.js |
| casFailText | 5172 | 1 | — | 0100-giac-1.js |
| casPlain | 5179 | 1 | — | 0100-giac-1.js |
| casShownPlain | 5180 | 1 | — | 0100-giac-1.js |
| casPlainReply | 5185 | 6 | — | 0100-giac-1.js |
| casChecks | 5194 | 1 | — | 0100-giac-1.js |
| casSame | 5195 | 1 | — | 0100-giac-1.js |
| casClose | 5195 | 1 | — | 0100-giac-1.js |
| casBoolNum | 5196 | 1 | — | 0100-giac-1.js |
| casCheck | 5196 | 1 | — | 0100-giac-1.js |
| casPoleFail | 5203 | 26 | — | 0100-giac-1.js |
| casSidesFail | 5233 | 21 | — | 0100-giac-1.js |
| casAngled | 5259 | 1 | — | 0100-giac-1.js |
| giacPairExact | 5265 | 16 | — | 0100-giac-1.js |
| casSigned | 5284 | 9 | — | 0100-giac-1.js |
| casTry | 5294 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5442 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5465 | 65 | — | 0100-giac-1.js |
| whyNone | 5531 | 6 | — | 0100-giac-1.js |
| topArgs | 5538 | 10 | — | 0100-giac-1.js |
| orderNote | 5550 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5553 | 1 | — | 0100-giac-1.js |
| engineForm | 5554 | 1 | — | 0100-giac-1.js |
| exactAgain | 5565 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5576 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5614 | 15 | — | 0100-giac-1.js |
| quantityName | 5629 | 1 | — | 0100-giac-1.js |
| dimText | 5631 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5643 | 4 | — | 0100-giac-1.js |
| unitsNamed | 5653 | 11 | — | 0100-giac-1.js |
| targetOf | 5665 | 19 | — | 0100-giac-1.js |
| dimSum | 5685 | 1 | — | 0100-giac-1.js |
| powersOf | 5686 | 1 | — | 0100-giac-1.js |
| sourceOf | 5688 | 17 | — | 0100-giac-1.js |
| KIND_NAME | 5707 | 1 | — | 0100-giac-1.js |
| oneOfKinds | 5708 | 1 | — | 0100-giac-1.js |
| otherKind | 5709 | 1 | — | 0100-giac-1.js |
| nearKind | 5712 | 2 | — | 0100-giac-1.js |
| showUnitLine | 5770 | 25 | — | 0100-giac-1.js |
| showPreview | 5803 | 6 | liveRes | 0100-giac-1.js |
| squashExpr | 5813 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5814 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5815 | 39 | — | 0100-giac-1.js |
| inchHint | 5857 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5871 | 1 | — | 0100-giac-1.js |
| symbolNote | 5874 | 21 | — | 0100-giac-1.js |
| inNote | 5896 | 4 | — | 0100-giac-1.js |
| inchNote | 5900 | 10 | — | 0100-giac-1.js |
| cutMessage | 5911 | 6 | — | 0100-giac-1.js |
| STARTING | 5918 | 1 | — | 0100-giac-1.js |
| fieldEnd | 5933 | 1 | — | 0100-giac-1.js |
| fieldStep | 5934 | 1 | — | 0100-giac-1.js |
| later | 5935 | 1 | — | 0100-giac-1.js |
| waits | 5936 | 1 | — | 0100-giac-1.js |
| commit | 5957 | 17 | committing, stopping | 0100-giac-1.js |
| sayNote | 5976 | 5 | — | 0100-giac-1.js |
| unanswered | 5983 | 7 | — | 0100-giac-1.js |
| exactCame | 5993 | 3 | — | 0100-giac-1.js |
| commitWork | 5996 | 270 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 6281 | 1 | — | 0100-giac-1.js |
| keptStale | 6282 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 6286 | 1 | — | 0100-giac-1.js |
| flashRecorded | 6290 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 6301 | 11 | — | 0100-giac-1.js |
| keepLine | 6312 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 6353 | 20 | — | 0100-giac-1.js |
| releaseKept | 6375 | 32 | kept | 0100-giac-1.js |
| keptRoom | 6408 | 1 | — | 0100-giac-1.js |
| keptCut | 6415 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6466 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6491 | 15 | defCount | 0100-giac-1.js |
| saveArgs | 6524 | 16 | — | 0100-giac-1.js |
| definitionKept | 6542 | 23 | — | 0100-giac-1.js |
| definitionMade | 6565 | 11 | — | 0100-giac-1.js |
| setInput | 6576 | 13 | — | 0100-giac-1.js |
| hasAns | 6595 | 1 | — | 0110-giac-2.js |
| ansResolved | 6596 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6617 | 7 | — | 0110-giac-2.js |
| announce | 6649 | 7 | — | 0110-giac-2.js |
| formBoxes | 6682 | 1 | — | 0110-giac-2.js |
| cfRow | 6684 | 1 | — | 0110-giac-2.js |
| cfCol | 6685 | 1 | — | 0110-giac-2.js |
| cfOp | 6686 | 1 | — | 0110-giac-2.js |
| cfBig | 6687 | 1 | — | 0110-giac-2.js |
| cfT | 6688 | 1 | — | 0110-giac-2.js |
| cfLbl | 6689 | 1 | — | 0110-giac-2.js |
| textWidth | 6789 | 1 | — | 0110-giac-2.js |
| cfTeX | 6791 | 1 | — | 0110-giac-2.js |
| renderTeX | 6792 | 4 | — | 0110-giac-2.js |
| scanBox | 6800 | 11 | — | 0110-giac-2.js |
| boxText | 6812 | 5 | — | 0110-giac-2.js |
| asUnknown | 6820 | 5 | — | 0110-giac-2.js |
| formUnknown | 6828 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6830 | 9 | — | 0110-giac-2.js |
| formVar | 6840 | 5 | — | 0110-giac-2.js |
| formValue | 6845 | 10 | — | 0110-giac-2.js |
| eqNames | 6856 | 4 | — | 0110-giac-2.js |
| countEq | 6860 | 1 | — | 0110-giac-2.js |
| formProblems | 6862 | 36 | — | 0110-giac-2.js |
| formMissing | 6899 | 9 | — | 0110-giac-2.js |
| openForm | 6909 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 7032 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 7094 | 24 | — | 0110-giac-2.js |
| matrixLayout | 7118 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 7168 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 7172 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 7207 | 7 | — | 0110-giac-2.js |
| showCellPos | 7214 | 5 | — | 0110-giac-2.js |
| matrixExpr | 7219 | 27 | — | 0110-giac-2.js |
| equationsLayout | 7248 | 10 | — | 0110-giac-2.js |
| saveEqCells | 7258 | 1 | — | 0110-giac-2.js |
| buildEquations | 7259 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 7293 | 2 | — | 0110-giac-2.js |
| removeEquation | 7295 | 10 | — | 0110-giac-2.js |
| eqVarNames | 7306 | 6 | — | 0110-giac-2.js |
| eqSide | 7313 | 5 | — | 0110-giac-2.js |
| solveExpr | 7318 | 13 | — | 0110-giac-2.js |
| matrixProblem | 7332 | 4 | — | 0110-giac-2.js |
| closeForm | 7336 | 11 | editTarget | 0110-giac-2.js |
| formNext | 7348 | 4 | — | 0110-giac-2.js |
| focusBox | 7355 | 8 | editTarget | 0110-giac-2.js |
| formMove | 7364 | 11 | — | 0110-giac-2.js |
| formEnter | 7378 | 17 | — | 0110-giac-2.js |
| formChanged | 7395 | 68 | — | 0110-giac-2.js |
| revealResult | 7467 | 14 | — | 0110-giac-2.js |
| formInsert | 7482 | 16 | — | 0110-giac-2.js |
| formCalculate | 7498 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7531 | 8 | — | 0110-giac-2.js |
| formRestore | 7539 | 8 | — | 0110-giac-2.js |
| formRemember | 7548 | 19 | — | 0110-giac-2.js |
| keepDraft | 7570 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7575 | 5 | — | 0110-giac-2.js |
| formStep | 7581 | 14 | — | 0110-giac-2.js |
| formClear | 7595 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7606 | 23 | — | 0110-giac-2.js |
| matrixCells | 7630 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7640 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7653 | 8 | — | 0110-giac-2.js |
| tableIn | 7670 | 18 | — | 0110-giac-2.js |
| splitRow | 7688 | 1 | — | 0110-giac-2.js |
| pasteValue | 7704 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7712 | 10 | — | 0110-giac-2.js |
| pastedValues | 7723 | 7 | — | 0110-giac-2.js |
| pastedCells | 7731 | 8 | — | 0110-giac-2.js |
| pasteText | 7741 | 6 | — | 0110-giac-2.js |
| clipApi | 7750 | 1 | — | 0110-giac-2.js |
| clipShow | 7753 | 4 | — | 0110-giac-2.js |
| clipLook | 7757 | 8 | — | 0110-giac-2.js |
| clipPaste | 7765 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7778 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7847 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7856 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7885 | 27 | — | 0110-giac-2.js |
| parseBlock | 7913 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7927 | 21 | — | 0110-giac-2.js |
| formPaste | 7948 | 28 | — | 0110-giac-2.js |
| splitTop | 7978 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7989 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 8032 | 9 | — | 0110-giac-2.js |
| hasX | 8047 | 1 | — | 0110-giac-2.js |
| r6 | 8048 | 1 | — | 0110-giac-2.js |
| eqVars | 8049 | 4 | — | 0110-giac-2.js |
| formGraphable | 8053 | 19 | — | 0110-giac-2.js |
| resultNumbers | 8073 | 12 | — | 0110-giac-2.js |
| around | 8085 | 1 | — | 0110-giac-2.js |
| pairText | 8087 | 1 | — | 0110-giac-2.js |
| formGraph | 8088 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 8172 | 11 | — | 0120-giac-3.js |
| plotSystem | 8184 | 15 | — | 0120-giac-3.js |
| matrixRows | 8210 | 15 | — | 0120-giac-3.js |
| graphRoute | 8225 | 39 | — | 0120-giac-3.js |
| graphOf | 8264 | 23 | — | 0120-giac-3.js |
| graphLabel | 8288 | 2 | — | 0120-giac-3.js |
| plottable | 8295 | 3 | — | 0120-giac-3.js |
| updateNextBox | 8304 | 1 | — | 0120-giac-3.js |
| beforeClose | 8306 | 4 | — | 0120-giac-3.js |
| selectBox | 8312 | 17 | — | 0120-giac-3.js |
| firstPart | 8331 | 1 | — | 0120-giac-3.js |
| referenceParts | 8345 | 1 | — | 0120-giac-3.js |
| referenceText | 8346 | 1 | — | 0120-giac-3.js |
| replaceRefs | 8347 | 1 | — | 0120-giac-3.js |
| lineRefs | 8349 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 8350 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 8377 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8399 | 1 | — | 0120-giac-3.js |
| asValue | 8402 | 1 | — | 0120-giac-3.js |
| refsPut | 8404 | 23 | — | 0120-giac-3.js |
| putAns | 8433 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8444 | 1 | — | 0120-giac-3.js |
| isOwnName | 8455 | 1 | — | 0120-giac-3.js |
| ansApart | 8456 | 1 | — | 0120-giac-3.js |
| ansFixed | 8457 | 12 | — | 0120-giac-3.js |
| ansNot | 8469 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8483 | 1 | — | 0120-giac-3.js |
| hasConstant | 8516 | 4 | — | 0120-giac-3.js |
| rowValue | 8521 | 9 | — | 0120-giac-3.js |
| wrapValue | 8535 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8538 | 7 | — | 0120-giac-3.js |
| roundHowText | 8546 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8552 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8558 | 1 | — | 0120-giac-3.js |
| sureZeros | 8563 | 6 | — | 0120-giac-3.js |
| endsOf | 8570 | 4 | — | 0120-giac-3.js |
| endsOfEach | 8574 | 1 | — | 0120-giac-3.js |
| farFrom | 8576 | 8 | — | 0120-giac-3.js |
| halfUlp | 8585 | 1 | — | 0120-giac-3.js |
| keptValue | 8593 | 11 | — | 0120-giac-3.js |
| applyUnc | 8606 | 1 | — | 0120-giac-3.js |
| settlePM | 8611 | 1 | — | 0120-giac-3.js |
| settleUnc | 8616 | 24 | — | 0120-giac-3.js |
| pmRight | 8657 | 1 | — | 0120-giac-3.js |
| lossKind | 8658 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8673 | 1 | — | 0120-giac-3.js |
| lossFound | 8677 | 18 | — | 0120-giac-3.js |
| settleLoss | 8697 | 35 | — | 0120-giac-3.js |
| lossPreview | 8734 | 6 | — | 0120-giac-3.js |
| decParts | 8742 | 1 | — | 0120-giac-3.js |
| sigDigits | 8744 | 1 | — | 0120-giac-3.js |
| roundSig | 8746 | 1 | — | 0120-giac-3.js |
| decAgree | 8748 | 1 | — | 0120-giac-3.js |
| curPrecision | 8750 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8754 | 1 | — | 0120-giac-3.js |
| ansBack | 8770 | 9 | ansLater | 0120-giac-3.js |
| isSure | 8787 | 1 | — | 0120-giac-3.js |
| bigGet | 8793 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8796 | 1 | — | 0120-giac-3.js |
| bigTried | 8797 | 1 | — | 0120-giac-3.js |
| hpGet | 8798 | 1 | — | 0120-giac-3.js |
| selUnc | 8802 | 5 | — | 0120-giac-3.js |
| lineUsable | 8808 | 1 | — | 0120-giac-3.js |
| refApprox | 8810 | 7 | — | 0120-giac-3.js |
| refineRefs | 8821 | 36 | — | 0120-giac-3.js |
| askExact | 8867 | 8 | — | 0120-giac-3.js |
| askValue | 8875 | 14 | — | 0120-giac-3.js |
| sameAsShown | 8891 | 23 | — | 0120-giac-3.js |
| knowSure | 8916 | 26 | — | 0120-giac-3.js |
| sureRefs | 8943 | 6 | — | 0120-giac-3.js |
| lineAgain | 8954 | 1 | — | 0120-giac-3.js |
| ungrouped | 8955 | 1 | — | 0120-giac-3.js |
| bigExact | 8956 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8997 | 11 | — | 0120-giac-3.js |
| startsWithValue | 9009 | 6 | — | 0120-giac-3.js |
| isFunctionName | 9015 | 4 | — | 0120-giac-3.js |
| insertResult | 9020 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 9058 | 9 | — | 0120-giac-3.js |
| dropTapMark | 9067 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 9069 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 9075 | 1 | — | 0120-giac-3.js |
| paintTapMark | 9076 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 9084 | 1 | — | 0120-giac-3.js |
| renderHistory | 9092 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 9131 | 6 | — | 0120-giac-3.js |
| drawOlder | 9137 | 16 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 9154 | 1 | — | 0120-giac-3.js |
| prettyExpr | 9158 | 12 | — | 0120-giac-3.js |
| seenExpr | 9171 | 1 | — | 0120-giac-3.js |
| historyItem | 9173 | 62 | — | 0120-giac-3.js |
| fitResultBox | 9237 | 21 | — | 0120-giac-3.js |
| fitMatrices | 9263 | 16 | — | 0120-giac-3.js |
| oneItems | 9286 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 9287 | 1 | — | 0120-giac-3.js |
| oneLineMay | 9288 | 11 | — | 0120-giac-3.js |
| oneLines | 9299 | 19 | — | 0120-giac-3.js |
| edgeFade | 9320 | 6 | — | 0120-giac-3.js |
| fadeSel | 9330 | 1 | — | 0120-giac-3.js |
| fadesIn | 9331 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 9344 | 9 | — | 0120-giac-3.js |
| bindLongPress | 9357 | 27 | — | 0120-giac-3.js |
| placeNumbers | 9391 | 16 | numQ | 0120-giac-3.js |
| lineFsMax | 9413 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9414 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9422 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9457 | 1 | — | 0120-giac-3.js |
| historyMenu | 9458 | 93 | — | 0120-giac-3.js |
| functionOfX | 9553 | 8 | — | 0120-giac-3.js |
| outerParens | 9562 | 5 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9577 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9636 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9646 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9658 | 15 | — | 0130-next-steps-and-details-1.js |
| runStep | 9673 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9678 | 12 | — | 0130-next-steps-and-details-1.js |
| formSays | 9691 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9693 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9706 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9709 | 14 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9730 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9736 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9737 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9744 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9774 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9775 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9779 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9797 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9915 | 41 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9963 | 189 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 10152 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 10214 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 10249 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 10270 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 11384 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11398 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11401 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11407 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11408 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11425 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11429 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11430 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11442 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11452 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11514 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11554 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11687 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11724 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11731 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11732 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11744 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11745 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11746 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11747 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11753 | 29 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11782 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11794 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11801 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11817 | 47 | — | 0150-a-line-of-the.js |
| liveCell | 11871 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11913 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11922 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11931 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11940 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11950 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11966 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11974 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11980 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11996 | 1 | — | 0150-a-line-of-the.js |
| endHistEdit | 12000 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 12012 | 1 | — | 0150-a-line-of-the.js |
| escRe | 12013 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 12015 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 12018 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 12024 | 12 | — | 0150-a-line-of-the.js |
| mayHide | 12040 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 12041 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 12043 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 12050 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 12071 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 12082 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 12093 | 19 | — | 0150-a-line-of-the.js |
| ownAns | 12116 | 9 | — | 0150-a-line-of-the.js |
| heldFor | 12126 | 6 | — | 0150-a-line-of-the.js |
| memValue | 12136 | 6 | — | 0150-a-line-of-the.js |
| memPut | 12143 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 12151 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 12152 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 12201 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 12205 | 12 | — | 0150-a-line-of-the.js |
| recalcNamed | 12217 | 45 | — | 0150-a-line-of-the.js |
| spreadAsked | 12271 | 7 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 12283 | 14 | — | 0150-a-line-of-the.js |
| defAbove | 12301 | 1 | — | 0150-a-line-of-the.js |
| namesOf | 12302 | 1 | — | 0150-a-line-of-the.js |
| usedInDef | 12303 | 1 | — | 0150-a-line-of-the.js |
| namesPast | 12303 | 1 | — | 0150-a-line-of-the.js |
| nameGone | 12303 | 1 | — | 0150-a-line-of-the.js |
| ownNames | 12307 | 11 | — | 0150-a-line-of-the.js |
| staleNote | 12318 | 1 | — | 0150-a-line-of-the.js |
| goneMessage | 12319 | 1 | — | 0150-a-line-of-the.js |
| giveLine | 12325 | 16 | — | 0150-a-line-of-the.js |
| giveNames | 12342 | 6 | — | 0150-a-line-of-the.js |
| namesBack | 12349 | 7 | — | 0150-a-line-of-the.js |
| editDependents | 12360 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 12368 | 25 | — | 0150-a-line-of-the.js |
| isAnsNow | 12396 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 12398 | 14 | — | 0150-a-line-of-the.js |
| redrawEntries | 12412 | 11 | — | 0150-a-line-of-the.js |
| revealHistLine | 12427 | 32 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12460 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12474 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12481 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12482 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12494 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12499 | 161 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12661 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12671 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12689 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12698 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12719 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12725 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12746 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12752 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12762 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12777 | 25 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12810 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12815 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12854 | 12 | — | 0150-a-line-of-the.js |
| sheetName | 12882 | 4 | — | 0150-a-line-of-the.js |
| layers | 12886 | 17 | — | 0150-a-line-of-the.js |
| panel | 12905 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12950 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 13025 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 13056 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 13073 | 50 | — | 0150-a-line-of-the.js |
| openRates | 13124 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 13154 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 13181 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 13186 | 14 | — | 0160-examples.js |
| runStarter | 13200 | 6 | nextOpts | 0160-examples.js |
| inRadians | 13210 | 1 | — | 0160-examples.js |
| useExample | 13352 | 4 | — | 0160-examples.js |
| openExamples | 13356 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 13392 | 8 | — | 0170-catalogs.js |
| readCatalog | 13407 | 33 | — | 0170-catalogs.js |
| addPrefixed | 13473 | 8 | — | 0170-catalogs.js |
| addCurrencies | 13481 | 7 | — | 0170-catalogs.js |
| catName | 13529 | 1 | — | 0170-catalogs.js |
| openCatalog | 13699 | 67 | — | 0170-catalogs.js |
| localName | 13771 | 8 | — | 0170-catalogs.js |
| catalogRow | 13779 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13819 | 6 | — | 0170-catalogs.js |
| argSep | 13827 | 1 | — | 0170-catalogs.js |
| syntaxText | 13828 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13839 | 4 | — | 0170-catalogs.js |
| useItem | 13843 | 5 | — | 0170-catalogs.js |
| unitText | 13886 | 5 | — | 0170-catalogs.js |
| loadSugData | 13891 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13898 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13926 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13942 | 15 | — | 0170-catalogs.js |
| unitsIn | 13959 | 14 | — | 0170-catalogs.js |
| unitNote | 13973 | 1 | — | 0170-catalogs.js |
| conversionChips | 14013 | 13 | — | 0170-catalogs.js |
| nameChips | 14028 | 40 | — | 0170-catalogs.js |
| unitCategory | 14069 | 4 | — | 0170-catalogs.js |
| showSuggest | 14073 | 11 | — | 0170-catalogs.js |
| applySuggest | 14085 | 21 | — | 0170-catalogs.js |
| ARG_WORDS | 14111 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 14153 | 62 | — | 0170-catalogs.js |
| argContext | 14221 | 18 | — | 0170-catalogs.js |
| updateArgHint | 14239 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 14276 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 14308 | 1 | — | 0180-plot.js |
| topParts | 14310 | 12 | — | 0180-plot.js |
| topEquals | 14323 | 9 | — | 0180-plot.js |
| polarText | 14333 | 1 | — | 0180-plot.js |
| lineItems | 14335 | 28 | — | 0180-plot.js |
| equal2dKey | 14367 | 1 | — | 0180-plot.js |
| equal2dFor | 14368 | 9 | — | 0180-plot.js |
| plotItems | 14377 | 7 | — | 0180-plot.js |
| itemDefines | 14387 | 1 | — | 0180-plot.js |
| boxKind | 14402 | 1 | — | 0180-plot.js |
| tRange | 14404 | 1 | — | 0180-plot.js |
| sampleCurve | 14406 | 28 | — | 0180-plot.js |
| marchCells | 14436 | 48 | — | 0180-plot.js |
| gridAxis | 14484 | 1 | — | 0180-plot.js |
| computeImplicit | 14486 | 50 | — | 0180-plot.js |
| implicitWindow | 14537 | 8 | — | 0180-plot.js |
| shownExpr | 14548 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14560 | 1 | — | 0190-sliders.js |
| fkLetters | 14563 | 4 | — | 0190-sliders.js |
| sliderLetters | 14567 | 10 | — | 0190-sliders.js |
| withSliders | 14578 | 4 | — | 0190-sliders.js |
| sliderOf | 14585 | 9 | — | 0190-sliders.js |
| sliderSet | 14594 | 5 | — | 0190-sliders.js |
| sliderValues | 14599 | 5 | — | 0190-sliders.js |
| sliderShown | 14604 | 1 | — | 0190-sliders.js |
| sliderBox | 14607 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14735 | 22 | — | 0190-sliders.js |
| sliderGif | 14759 | 39 | — | 0190-sliders.js |
| frameWithBand | 14799 | 12 | — | 0190-sliders.js |
| closedCurve | 14813 | 6 | — | 0190-sliders.js |
| selfCrossings | 14825 | 35 | — | 0190-sliders.js |
| crossesItself | 14860 | 40 | — | 0190-sliders.js |
| polarCover | 14909 | 42 | — | 0190-sliders.js |
| overlapShare | 14951 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14991 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 15022 | 1 | — | 0190-sliders.js |
| curveValue | 15023 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 15044 | 23 | — | 0190-sliders.js |
| computeCurves | 15067 | 12 | — | 0190-sliders.js |
| curvesBox | 15080 | 8 | — | 0190-sliders.js |
| drawCurves | 15088 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 15108 | 10 | — | 0190-sliders.js |
| openPlot | 15118 | 213 | — | 0190-sliders.js |
| openPlotWith | 15339 | 30 | — | 0190-sliders.js |
| askEngine | 15374 | 4 | — | 0190-sliders.js |
| askNumber | 15383 | 4 | — | 0190-sliders.js |
| askText | 15389 | 1 | — | 0190-sliders.js |
| withoutC | 15393 | 8 | — | 0190-sliders.js |
| applyPending | 15402 | 45 | — | 0190-sliders.js |
| compute | 15447 | 98 | — | 0190-sliders.js |
| autoView | 15545 | 50 | — | 0190-sliders.js |
| ctlRoom | 15596 | 4 | — | 0190-sliders.js |
| withoutRoom | 15601 | 5 | — | 0190-sliders.js |
| gifRoom | 15607 | 5 | — | 0190-sliders.js |
| niceStep | 15612 | 6 | — | 0190-sliders.js |
| fmt | 15619 | 7 | — | 0190-sliders.js |
| gridValues | 15628 | 8 | — | 0190-sliders.js |
| viewOk | 15637 | 4 | — | 0190-sliders.js |
| draw | 15641 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15752 | 27 | — | 0190-sliders.js |
| shortValue | 15781 | 10 | — | 0190-sliders.js |
| zoom | 15791 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15822 | 134 | — | 0190-sliders.js |
| showPoint | 15956 | 22 | — | 0190-sliders.js |
| setItems | 15979 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 16011 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 16059 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 16060 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 16065 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 16084 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 16088 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 16089 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 16104 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 16133 | 10 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 16147 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 16172 | 53 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 16235 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 16240 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 16241 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 16243 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 16247 | 10 | — | 0210-integrals-for-lengths-areas.js |
| arcText | 16259 | 13 | — | 0210-integrals-for-lengths-areas.js |
| symText | 16273 | 5 | — | 0210-integrals-for-lengths-areas.js |
| surfaceText | 16279 | 4 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 16288 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 16314 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 16332 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 16356 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 16368 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 16377 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 16380 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 16382 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 16390 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 16410 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 16433 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 16441 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 16443 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 16457 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 16483 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 16485 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 16491 | 15 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16513 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16515 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16535 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16558 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16564 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16572 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16594 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16625 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16631 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16641 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16673 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16693 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16695 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16705 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16723 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16731 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16740 | 27 | — | 0220-only-where-the-functions.js |
| intersectParts | 16770 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16782 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16795 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16797 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16802 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16808 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16809 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16811 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16812 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16819 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16829 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16837 | 51 | — | 0220-only-where-the-functions.js |
| cuspsOf | 16889 | 19 | — | 0220-only-where-the-functions.js |
| arcByValues | 16910 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16915 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16923 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16938 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16970 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 17039 | 65 | — | 0230-area.js |
| syncAreaBox | 17105 | 8 | — | 0230-area.js |
| setAreaOpen | 17115 | 11 | — | 0230-area.js |
| revToggled | 17128 | 11 | — | 0230-area.js |
| revFailed | 17147 | 6 | — | 0230-area.js |
| revLit | 17153 | 1 | — | 0230-area.js |
| revTo3d | 17154 | 25 | — | 0230-area.js |
| revHint | 17181 | 13 | — | 0230-area.js |
| revReady | 17196 | 7 | — | 0230-area.js |
| buildShapes | 17207 | 27 | — | 0230-area.js |
| buildShapes2d | 17234 | 1 | — | 0230-area.js |
| drawShape2d | 17237 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 17249 | 23 | — | 0230-area.js |
| areaG | 17272 | 1 | — | 0230-area.js |
| areaTyped | 17276 | 1 | — | 0230-area.js |
| areaPairChanged | 17277 | 69 | — | 0230-area.js |
| areaEdgeMoved | 17349 | 16 | — | 0230-area.js |
| findCrossings | 17369 | 52 | — | 0230-area.js |
| crossingsOver | 17424 | 12 | — | 0230-area.js |
| short | 17437 | 1 | — | 0230-area.js |
| splitRoots | 17439 | 8 | — | 0230-area.js |
| computeArea | 17450 | 12 | — | 0230-area.js |
| areaNotDrawn | 17463 | 10 | — | 0230-area.js |
| areaKey | 17474 | 4 | — | 0230-area.js |
| showAreaMode | 17478 | 7 | — | 0230-area.js |
| setAreaMode | 17485 | 11 | — | 0230-area.js |
| revealArea | 17497 | 9 | — | 0230-area.js |
| computeAreaOnly | 17507 | 95 | — | 0230-area.js |
| seriesY | 17604 | 11 | — | 0230-area.js |
| drawArea | 17615 | 88 | — | 0230-area.js |
| fmtK | 17704 | 5 | — | 0230-area.js |
| revState | 17710 | 4 | — | 0230-area.js |
| revUndoable | 17714 | 12 | — | 0230-area.js |
| revRestore | 17726 | 7 | — | 0230-area.js |
| revOpen | 17734 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17753 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17754 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17756 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17761 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17773 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17776 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17789 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17804 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17853 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17860 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17867 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17878 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17901 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17922 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17936 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17946 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17950 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 18005 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 18007 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 18153 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 18180 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 18271 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 18417 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 18449 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 18462 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 18478 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 18479 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 18481 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 18493 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 18506 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 18513 | 4 | — | 0240-solids-of-revolution.js |
| radText | 18517 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18528 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18734 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18751 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18917 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18935 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18938 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18962 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18982 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18989 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 19014 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 19027 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 19093 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 19206 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 19241 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 19254 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 19284 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 19306 | 1 | — | 0260-volume.js |
| shapeTo3d | 19308 | 7 | — | 0260-volume.js |
| buildVolume3d | 19315 | 146 | — | 0260-volume.js |
| volumeAuto | 19463 | 10 | — | 0260-volume.js |
| volumeAndSurface | 19475 | 7 | — | 0260-volume.js |
| drawSphere | 19484 | 26 | — | 0260-volume.js |
| clearVolume | 19511 | 8 | — | 0260-volume.js |
| setVolumeShade | 19521 | 15 | — | 0260-volume.js |
| solidNow | 19544 | 7 | — | 0260-volume.js |
| showSolidValues | 19551 | 17 | — | 0260-volume.js |
| solidRefresh | 19569 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19574 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19581 | 30 | — | 0260-volume.js |
| volumeSetup | 19612 | 10 | — | 0260-volume.js |
| realRegion | 19632 | 10 | — | 0260-volume.js |
| findRealRegion | 19642 | 58 | — | 0260-volume.js |
| signChanges | 19701 | 9 | — | 0260-volume.js |
| polar | 19710 | 1 | — | 0260-volume.js |
| regionExpr | 19713 | 6 | — | 0260-volume.js |
| regionNumeric | 19721 | 10 | — | 0260-volume.js |
| regionDigits | 19732 | 1 | — | 0260-volume.js |
| regionExact | 19738 | 1 | — | 0260-volume.js |
| regionIntegral | 19741 | 8 | — | 0260-volume.js |
| aboutValue | 19750 | 1 | — | 0260-volume.js |
| computeVolume | 19753 | 32 | — | 0260-volume.js |
| encOffer | 19788 | 9 | — | 0260-volume.js |
| computeSurface | 19799 | 71 | — | 0260-volume.js |
| encD | 19893 | 1 | — | 0260-volume.js |
| encGrid | 19895 | 5 | — | 0260-volume.js |
| encParts | 19901 | 22 | — | 0260-volume.js |
| encEdge | 19925 | 14 | — | 0260-volume.js |
| nearSimples | 19940 | 12 | — | 0260-volume.js |
| nearSimple | 19952 | 1 | — | 0260-volume.js |
| shiftSq | 19954 | 1 | — | 0260-volume.js |
| encValues | 19956 | 1 | — | 0260-volume.js |
| encRound | 19958 | 39 | — | 0260-volume.js |
| encRect | 19999 | 33 | — | 0260-volume.js |
| encSum | 20034 | 28 | — | 0260-volume.js |
| encNumeric | 20064 | 6 | — | 0260-volume.js |
| encText | 20071 | 12 | — | 0260-volume.js |
| encExpr | 20085 | 13 | — | 0260-volume.js |
| encIntegral | 20100 | 20 | — | 0260-volume.js |
| encRegion | 20123 | 34 | — | 0260-volume.js |
| computeEnclosed | 20158 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 20248 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 20249 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 20262 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 20274 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 20295 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 20297 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 20397 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 20470 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 20487 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 20487 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 20489 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 20497 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 20512 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 20520 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20526 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20561 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20571 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20583 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20667 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20673 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20682 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20761 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20763 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20772 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20797 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20828 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20894 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20914 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20927 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20938 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20939 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20945 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 21003 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 21004 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 21004 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 21005 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 21006 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 21007 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 21008 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 21045 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 21059 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 21060 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 21066 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 21090 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 21099 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 21134 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 21141 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 21144 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 21151 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 21169 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 21176 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 21204 | 6 | — | 0290-3d-plot-1.js |
| hexRgb | 21210 | 1 | — | 0290-3d-plot-1.js |
| build3d | 21211 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 21401 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 21414 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 21464 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 21472 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 21488 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21522 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21540 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21541 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21548 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21554 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21566 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21571 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21586 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21605 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21626 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21676 | 10 | — | 0290-3d-plot-1.js |
| labText | 21687 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21690 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21691 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21702 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21717 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21722 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21741 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21756 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21785 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21787 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21789 | 1 | — | 0290-3d-plot-1.js |
| digits | 21791 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21801 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21805 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21812 | 29 | — | 0290-3d-plot-1.js |
| digText | 21842 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21851 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21853 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21855 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21859 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21871 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21951 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21960 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21976 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21983 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 22156 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 22183 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 22212 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 22233 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 22245 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 22258 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 22271 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 22329 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 22332 | 12 | — | 0290-3d-plot-1.js |
| specRims | 22361 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 22439 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 22470 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 22511 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22556 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22563 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22569 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22578 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22583 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22589 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22590 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22591 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22595 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22596 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22597 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22605 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22657 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22681 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22738 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22768 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22801 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22825 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22832 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22891 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22898 | 177 | — | 0300-3d-plot-2.js |
| matLook | 23109 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 23128 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 23171 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 23174 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 23175 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 23177 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 23181 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 23187 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 23302 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 23351 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 23371 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 23506 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23519 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23576 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23697 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23862 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23905 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 24106 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 24127 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 24129 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 24140 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 24159 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 24190 | 1 | — | 0310-3d-plot-3.js |
| pp | 24192 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 24195 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 24202 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 24212 | 5 | — | 0310-3d-plot-3.js |
| earClip | 24219 | 32 | — | 0310-3d-plot-3.js |
| revolve | 24257 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 24297 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 24305 | 5 | — | 0310-3d-plot-3.js |
| extrude | 24312 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 24342 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 24344 | 5 | — | 0310-3d-plot-3.js |
| headPts | 24351 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 24368 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 24382 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 24457 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24572 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24642 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24671 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24724 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24749 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24808 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24820 | 251 | — | 0310-3d-plot-3.js |
| modelData | 25072 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 25076 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25863 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25876 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25897 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25928 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 26148 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 26149 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 26151 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 26160 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 26161 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 26165 | 6 | — | 0330-shapes-area-length-volume.js |
| headVolume | 26173 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 26174 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 26180 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 26191 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 26192 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 26205 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 26238 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 26252 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 26272 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 26295 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 26319 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 26339 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 26356 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 26361 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 26367 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 26381 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 26382 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 26407 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 26433 | 11 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 26447 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 26471 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 26484 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 26511 | 534 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 27055 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 27061 | 1 | — | 0340-solid-from-a-profile.js |
| pfRises | 27065 | 1 | — | 0340-solid-from-a-profile.js |
| pfDec | 27066 | 1 | — | 0340-solid-from-a-profile.js |
| pfFrom | 27067 | 5 | — | 0340-solid-from-a-profile.js |
| pfPoints | 27073 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 27092 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 27150 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 27154 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 27160 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 27168 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 27181 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 27386 | 50 | sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 27443 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 27446 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 27449 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 27450 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 27451 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 27477 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 27484 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 27496 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 27505 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 27525 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27548 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27554 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27558 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27577 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27615 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27659 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27693 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27695 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27696 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27702 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27704 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27716 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27729 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27741 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27752 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27771 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27784 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27806 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27813 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27825 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27830 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27875 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27903 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27918 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27966 | 247 | — | 0370-volume-from-measured-values.js |
| showSphere | 28214 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 28239 | 14 | — | 0380-user-definitions.js |
| noteNames | 28254 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 28273 | 8 | — | 0380-user-definitions.js |
| noArgument | 28282 | 1 | — | 0380-user-definitions.js |
| savedForm | 28284 | 5 | — | 0380-user-definitions.js |
| defineAgain | 28289 | 30 | — | 0380-user-definitions.js |
| renameDef | 28323 | 9 | — | 0380-user-definitions.js |
| keepSaved | 28334 | 5 | — | 0380-user-definitions.js |
| defsNow | 28384 | 4 | — | 0380-user-definitions.js |
| definitionBack | 28390 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 28406 | 1 | — | 0380-user-definitions.js |
| openDefs | 28407 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 28562 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 28570 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 28589 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28617 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28628 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28629 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 28641 | 6 | — | 0400-history-search-selection.js |
| closeHistSearch | 28648 | 7 | histQuery | 0400-history-search-selection.js |
| filterSoon | 28657 | 4 | — | 0400-history-search-selection.js |
| filterHistory | 28661 | 27 | — | 0400-history-search-selection.js |
| fitSelBar | 28707 | 5 | — | 0400-history-search-selection.js |
| openHistSelect | 28715 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28736 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28748 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28761 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28774 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28775 | 28 | — | 0400-history-search-selection.js |
| selKey | 28808 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28809 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28833 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28858 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28866 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28895 | 6 | — | 0400-history-search-selection.js |
| sameUnit | 28902 | 12 | — | 0400-history-search-selection.js |
| numbersOf | 28916 | 15 | — | 0400-history-search-selection.js |
| selMore | 28931 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 29004 | 5 | — | 0400-history-search-selection.js |
| copySelected | 29009 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 29021 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 29022 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 29038 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 29047 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 29084 | 12 | — | 0410-memory-keys.js |
| memDecimal | 29098 | 7 | — | 0410-memory-keys.js |
| showMemory | 29105 | 12 | — | 0410-memory-keys.js |
| memOp | 29123 | 19 | memory | 0410-memory-keys.js |
| unitNow | 29143 | 1 | — | 0410-memory-keys.js |
| memRecall | 29152 | 3 | — | 0410-memory-keys.js |
| memAdd | 29157 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_24 | 29229 | 17 | — | 0420-what-is-new.js |
| NEWS_231 | 29247 | 15 | — | 0420-what-is-new.js |
| NEWS_23 | 29262 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 29279 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 29284 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 29301 | 9 | — | 0420-what-is-new.js |
| newsOlder | 29311 | 5 | — | 0420-what-is-new.js |
| CARDS | 29318 | 8 | — | 0420-what-is-new.js |
| tryTextbook | 29327 | 5 | — | 0420-what-is-new.js |
| closeNews | 29334 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 29335 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 29379 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 29402 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 29403 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 29406 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 29417 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 29419 | 4 | — | 0430-display-digits-per-screen.js |
| deviceRegion | 29447 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 29453 | 7 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 29461 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 29466 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 29475 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 29525 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 29527 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 29543 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 29553 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 29563 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 29571 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 29573 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 29594 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 29616 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 29634 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 29643 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 29660 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 29663 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 29669 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 29678 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 29688 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 29699 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29724 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29728 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29735 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29756 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29757 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29771 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29777 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29783 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29798 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29902 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29909 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 29937 | 4 | — | 0440-everyday-calculations.js |
| readBox | 29943 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 29952 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 29959 | 4 | — | 0440-everyday-calculations.js |
| monthsOf | 29966 | 1 | — | 0440-everyday-calculations.js |
| decOf | 29972 | 3 | — | 0440-everyday-calculations.js |
| decShown | 29977 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 29982 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 29983 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 29984 | 7 | — | 0440-everyday-calculations.js |
| numBox | 29993 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 29998 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 30009 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 30016 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 30040 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 30043 | 12 | — | 0440-everyday-calculations.js |
| notNumber | 30057 | 1 | — | 0440-everyday-calculations.js |
| oddBox | 30058 | 4 | — | 0440-everyday-calculations.js |
| toolSaved | 30067 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 30098 | 1 | — | 0440-everyday-calculations.js |
| taxRates | 30108 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 30113 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 30116 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 30119 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 30123 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 30134 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 30153 | 223 | — | 0440-everyday-calculations.js |
| showTable | 30378 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 30395 | 1 | — | 0440-everyday-calculations.js |
| csvText | 30397 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 30405 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 30409 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 30416 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 30425 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 30432 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 30439 | 14 | — | 0440-everyday-calculations.js |
| ROUNDING | 30462 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 30463 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 30467 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 30479 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 30493 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 30555 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 30588 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 30675 | 13 | — | 0440-everyday-calculations.js |
| moneyExamples | 30692 | 4 | — | 0440-everyday-calculations.js |
| amountSaid | 30697 | 6 | — | 0440-everyday-calculations.js |
| openSplitTool | 30703 | 33 | — | 0440-everyday-calculations.js |
| fxOf | 30741 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 30743 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30745 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30748 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30755 | 1 | — | 0440-everyday-calculations.js |
| grown | 30758 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30760 | 77 | — | 0440-everyday-calculations.js |
| yearLabel | 30840 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30842 | 34 | — | 0440-everyday-calculations.js |
| investLine | 30882 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 30889 | 1 | — | 0445-everyday-calculations-2.js |
| money | 30891 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 30892 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 30894 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 30894 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 30896 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 30898 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 30901 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 30905 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 30905 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 30907 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 30908 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 30909 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 30911 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 30913 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 30926 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 30930 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 30931 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 30935 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 30994 | 12 | — | 0445-everyday-calculations-2.js |
| buyLines | 31006 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 31016 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 31114 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 31188 | 49 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 31239 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 31316 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 31360 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 31370 | 58 | — | 0445-everyday-calculations-2.js |
| eraOf | 31432 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 31439 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 31441 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 31461 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 31462 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 31463 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 31465 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 31468 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 31469 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 31515 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 31530 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 31534 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 31540 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 31546 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 31593 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 31609 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 31611 | 5 | — | 0460-statistics-1.js |
| statNum | 31617 | 12 | — | 0460-statistics-1.js |
| statNumAll | 31632 | 5 | — | 0460-statistics-1.js |
| statVal | 31641 | 4 | — | 0460-statistics-1.js |
| statPlain | 31653 | 3 | — | 0460-statistics-1.js |
| statTextTo | 31664 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 31676 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 31688 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 31701 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 31708 | 4 | — | 0460-statistics-1.js |
| statMedian | 31718 | 1 | — | 0460-statistics-1.js |
| statSum | 31722 | 5 | — | 0460-statistics-1.js |
| statDevs | 31729 | 4 | — | 0460-statistics-1.js |
| statOne | 31734 | 17 | — | 0460-statistics-1.js |
| allSame | 31754 | 1 | — | 0460-statistics-1.js |
| statLine | 31757 | 17 | — | 0460-statistics-1.js |
| statR2 | 31777 | 9 | — | 0460-statistics-1.js |
| statModels | 31787 | 112 | — | 0460-statistics-1.js |
| NOTE_EX | 31912 | 5 | — | 0460-statistics-1.js |
| noteAmount | 31926 | 1 | — | 0460-statistics-1.js |
| notePut | 31927 | 1 | — | 0460-statistics-1.js |
| noteSum | 31928 | 1 | — | 0460-statistics-1.js |
| cellPut | 31931 | 1 | — | 0460-statistics-1.js |
| cellSum | 31932 | 1 | — | 0460-statistics-1.js |
| noteExpand | 31933 | 21 | — | 0460-statistics-1.js |
| slipKey | 31982 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 31984 | 155 | — | 0460-statistics-1.js |
| importDecode | 32156 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 32174 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 32195 | 7 | — | 0460-statistics-1.js |
| importParse | 32203 | 33 | — | 0460-statistics-1.js |
| importFailText | 32236 | 12 | — | 0460-statistics-1.js |
| messageSheet | 32250 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 32265 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 32341 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 32365 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 32371 | 2 | — | 0460-statistics-1.js |
| noteWord | 32375 | 1 | — | 0460-statistics-1.js |
| noteUses | 32377 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 32391 | 708 | statImport | 0460-statistics-1.js |
| statLgamma | 33104 | 9 | — | 0470-statistics-2.js |
| DISTS | 33114 | 7 | — | 0470-statistics-2.js |
| distCheck | 33123 | 7 | — | 0470-statistics-2.js |
| distPdf | 33131 | 14 | — | 0470-statistics-2.js |
| distMoments | 33166 | 7 | — | 0470-statistics-2.js |
| distRange | 33173 | 8 | — | 0470-statistics-2.js |
| distExpr | 33187 | 14 | — | 0470-statistics-2.js |
| chisqQuantile | 33202 | 12 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 33222 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 33265 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 33293 | 15 | — | 0470-statistics-2.js |
| niceTicks | 33309 | 8 | — | 0470-statistics-2.js |
| tickNum | 33317 | 1 | — | 0470-statistics-2.js |
| binStep | 33321 | 10 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 33332 | 1 | — | 0470-statistics-2.js |
| fitLocked | 33334 | 1 | — | 0470-statistics-2.js |
| statsNow | 33340 | 1 | — | 0470-statistics-2.js |
| statsWith | 33347 | 7 | — | 0470-statistics-2.js |
| statOneDec | 33359 | 20 | — | 0470-statistics-2.js |
| statSqrt | 33382 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 33396 | 752 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 34152 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 34158 | 5 | — | 0470-statistics-2.js |
| unitKind | 34176 | 1 | — | 0470-statistics-2.js |
| convUnits | 34179 | 1 | — | 0470-statistics-2.js |
| unitShort | 34181 | 1 | — | 0470-statistics-2.js |
| unitName | 34183 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 34185 | 1 | — | 0470-statistics-2.js |
| unitKindName | 34186 | 1 | — | 0470-statistics-2.js |
| unitGroup | 34188 | 1 | — | 0470-statistics-2.js |
| unitBeside | 34190 | 4 | — | 0470-statistics-2.js |
| plainText | 34200 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 34202 | 6 | — | 0470-statistics-2.js |
| currencySign | 34209 | 6 | — | 0470-statistics-2.js |
| currencyOtherSigns | 34216 | 5 | — | 0470-statistics-2.js |
| unitFlag | 34222 | 1 | — | 0470-statistics-2.js |
| usualUnits | 34224 | 2 | — | 0470-statistics-2.js |
| lastUnits | 34227 | 1 | — | 0470-statistics-2.js |
| unitParts | 34229 | 13 | — | 0470-statistics-2.js |
| unitWords | 34243 | 1 | — | 0470-statistics-2.js |
| unitFind | 34245 | 21 | — | 0470-statistics-2.js |
| pickUnit | 34267 | 33 | — | 0470-statistics-2.js |
| openConverter | 34302 | 5 | — | 0470-statistics-2.js |
| convertPane | 34314 | 6 | — | 0470-statistics-2.js |
| buildConverter | 34321 | 260 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolMatches | 34785 | 7 | — | 0480-tools-1.js |
| toolTexts | 34797 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 34810 | 1 | — | 0480-tools-1.js |
| loadIT0 | 34819 | 4 | — | 0480-tools-1.js |
| toolMoment | 34828 | 1 | — | 0480-tools-1.js |
| toolCopy | 34829 | 1 | — | 0480-tools-1.js |
| toolKeep | 34830 | 1 | — | 0480-tools-1.js |
| toolMemo | 34832 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 34833 | 1 | — | 0480-tools-1.js |
| itApi | 34834 | 8 | — | 0480-tools-1.js |
| loadCAD | 34843 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 34849 | 4 | — | 0480-tools-1.js |
| cadApi | 34853 | 12 | — | 0480-tools-1.js |
| openCAD | 34865 | 4 | — | 0480-tools-1.js |
| pickCad | 34871 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 34896 | 8 | — | 0480-tools-1.js |
| cadArrived | 34904 | 26 | — | 0480-tools-1.js |
| loadAR | 34931 | 1 | — | 0480-tools-1.js |
| loadAR0 | 34934 | 4 | — | 0480-tools-1.js |
| arApi | 34940 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 34947 | 3 | — | 0480-tools-1.js |
| loadTech | 34953 | 4 | — | 0480-tools-1.js |
| jsonOf | 34957 | 1 | — | 0480-tools-1.js |
| techApi | 34958 | 23 | — | 0480-tools-1.js |
| openTech | 34981 | 3 | — | 0480-tools-1.js |
| openToolLine | 34985 | 1 | — | 0480-tools-1.js |
| itKindOf | 34990 | 17 | — | 0480-tools-1.js |
| itWork | 35007 | 4 | — | 0480-tools-1.js |
| itPreview | 35012 | 8 | — | 0480-tools-1.js |
| itCommit | 35021 | 13 | — | 0480-tools-1.js |
| updateItBand | 35037 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 35053 | 3 | — | 0480-tools-1.js |
| useTool | 35056 | 12 | — | 0480-tools-1.js |
| toolRow | 35068 | 5 | — | 0480-tools-1.js |
| openTools | 35074 | 59 | — | 0480-tools-1.js |
| PH_CATS | 35142 | 2 | — | 0480-tools-1.js |
| PV | 35145 | 23 | — | 0480-tools-1.js |
| PHYS | 35170 | 146 | — | 0480-tools-1.js |
| typedSig | 35318 | 8 | — | 0480-tools-1.js |
| sigRound | 35330 | 17 | — | 0480-tools-1.js |
| unitShow | 35348 | 1 | — | 0480-tools-1.js |
| supNum | 35349 | 1 | — | 0480-tools-1.js |
| unitDim | 35352 | 8 | — | 0480-tools-1.js |
| closedExpr | 35363 | 1 | — | 0480-tools-1.js |
| physValue | 35364 | 16 | — | 0480-tools-1.js |
| physParse | 35381 | 6 | — | 0480-tools-1.js |
| physAsk | 35400 | 1 | — | 0480-tools-1.js |
| physGate | 35402 | 25 | — | 0480-tools-1.js |
| physSolve | 35427 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 35479 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 35676 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 35677 | 1 | — | 0480-tools-1.js |
| prRng | 35680 | 5 | — | 0480-tools-1.js |
| prGcd | 35685 | 1 | — | 0480-tools-1.js |
| prQ | 35686 | 1 | — | 0480-tools-1.js |
| prQtext | 35687 | 1 | — | 0480-tools-1.js |
| prPoly | 35690 | 9 | — | 0480-tools-1.js |
| prMake | 35700 | 75 | — | 0480-tools-1.js |
| prSteps | 35776 | 1 | — | 0480-tools-1.js |
| prAsk | 35777 | 6 | — | 0480-tools-1.js |
| prAnswer | 35784 | 8 | — | 0480-tools-1.js |
| prParts | 35793 | 7 | — | 0480-tools-1.js |
| prJudge | 35801 | 23 | — | 0480-tools-1.js |
| prHint | 35825 | 11 | — | 0480-tools-1.js |
| prRedo | 35836 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 35837 | 1 | — | 0480-tools-1.js |
| prRedoDel | 35838 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 35842 | 2 | — | 0480-tools-1.js |
| prIsIT | 35844 | 1 | — | 0480-tools-1.js |
| prSub | 35845 | 1 | — | 0480-tools-1.js |
| prGroup4 | 35846 | 1 | — | 0480-tools-1.js |
| prMakeIT | 35847 | 76 | — | 0480-tools-1.js |
| prAskIT | 35923 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 35949 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 35961 | 18 | — | 0480-tools-1.js |
| prHintIT | 35980 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 36008 | 32 | — | 0480-tools-1.js |
| itGoName | 36156 | 6 | — | 0490-tools-2.js |
| itGo | 36162 | 4 | — | 0490-tools-2.js |
| itIndexInto | 36167 | 23 | — | 0490-tools-2.js |
| openITIndex | 36190 | 12 | — | 0490-tools-2.js |
| prPrintPage | 36204 | 13 | — | 0490-tools-2.js |
| prPrint | 36217 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 36227 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 36337 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 36421 | 1 | — | 0490-tools-2.js |
| cardOf | 36430 | 1 | — | 0490-tools-2.js |
| levelName | 36431 | 1 | — | 0490-tools-2.js |
| openLearn | 36432 | 31 | — | 0490-tools-2.js |
| cardGraph | 36464 | 37 | — | 0490-tools-2.js |
| cardExample | 36505 | 18 | — | 0490-tools-2.js |
| cardSection | 36523 | 1 | — | 0490-tools-2.js |
| symLearned | 36540 | 1 | — | 0490-tools-2.js |
| symDictInto | 36541 | 25 | — | 0490-tools-2.js |
| symExample | 36570 | 7 | — | 0490-tools-2.js |
| symSlider | 36578 | 28 | — | 0490-tools-2.js |
| openSymCard | 36607 | 25 | — | 0490-tools-2.js |
| openSymPractice | 36634 | 33 | — | 0490-tools-2.js |
| openCard | 36668 | 35 | — | 0490-tools-2.js |
| autoArgs | 36704 | 1 | — | 0490-tools-2.js |
| openAutoCard | 36705 | 27 | — | 0490-tools-2.js |
| keyWhere | 36736 | 8 | — | 0490-tools-2.js |
| howShown | 36744 | 1 | — | 0490-tools-2.js |
| howGo | 36745 | 1 | — | 0490-tools-2.js |
| howRow | 36746 | 9 | — | 0490-tools-2.js |
| cardForLine | 36756 | 24 | — | 0490-tools-2.js |
| cardKeys | 36781 | 1 | — | 0490-tools-2.js |
| cardHow | 36786 | 7 | — | 0490-tools-2.js |
| lsE | 36794 | 1 | — | 0490-tools-2.js |
| lsS | 36795 | 1 | — | 0490-tools-2.js |
| ownText | 36797 | 1 | — | 0490-tools-2.js |
| lessonFill | 36808 | 10 | — | 0490-tools-2.js |
| prHow | 36820 | 1 | — | 0490-tools-2.js |
| unitSheet | 36823 | 10 | — | 0490-tools-2.js |
| newestLine | 36836 | 1 | — | 0490-tools-2.js |
| openToolId | 36837 | 1 | — | 0490-tools-2.js |
| open3dTry | 36839 | 7 | — | 0490-tools-2.js |
| needLine | 36846 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 36847 | 36 | — | 0490-tools-2.js |
| openAppCard | 36883 | 9 | — | 0490-tools-2.js |
| ownFormulas | 36902 | 4 | — | 0490-tools-2.js |
| openAreaTool | 36907 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 36915 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 36927 | 8 | — | 0500-lists.js |
| openLists | 36935 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 36959 | 2 | — | 0510-result-actions.js |
| copyActs | 36961 | 1 | — | 0510-result-actions.js |
| valueSheet | 36962 | 6 | — | 0510-result-actions.js |
| resultSheet | 36976 | 11 | — | 0510-result-actions.js |
| shownToEngine | 36989 | 7 | — | 0510-result-actions.js |
| keepResult | 37004 | 8 | — | 0510-result-actions.js |
| keepResultLine | 37014 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 37194 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 37402 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 37444 | 1 | — | 0520-settings.js |
| updateChips | 37445 | 12 | — | 0520-settings.js |
| fitBar | 37465 | 6 | — | 0520-settings.js |
| fitEntry | 37490 | 33 | — | 0520-settings.js |
| fieldInSight | 37525 | 6 | — | 0520-settings.js |
| setPrecisionNow | 37535 | 10 | — | 0520-settings.js |
| precisionOther | 37546 | 6 | — | 0520-settings.js |
| cycle | 37552 | 7 | — | 0520-settings.js |
| quickNow | 37563 | 1 | — | 0520-settings.js |
| quickSheet | 37564 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 37586 | 6 | — | 0520-settings.js |
| saveSettings | 37597 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 37615 | 5 | — | 0530-about.js |
| shareApp | 37621 | 6 | — | 0530-about.js |
| sendFeedback | 37629 | 9 | — | 0530-about.js |
| openAbout | 37638 | 53 | — | 0530-about.js |
| loadLicenses | 37692 | 10 | — | 0530-about.js |
| openLicenses | 37702 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 37731 | 1 | — | 0540-pro.js |
| proPrompt | 37737 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 37774 | 5 | — | 0540-pro.js |
| openTerms | 37782 | 1 | — | 0540-pro.js |
| cautionLine | 37788 | 4 | — | 0540-pro.js |
| joinSentences | 37793 | 4 | — | 0540-pro.js |
| PRO_FIXED | 37798 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 37810 | 1 | — | 0540-pro.js |
| PRO_LINE | 37812 | 24 | — | 0540-pro.js |
| PRO_INFO | 37837 | 32 | — | 0540-pro.js |
| proFeatures | 37873 | 7 | — | 0540-pro.js |
| proIco | 37903 | 6 | — | 0540-pro.js |
| freeFeatures | 37910 | 6 | — | 0540-pro.js |
| openPro | 37916 | 7 | — | 0540-pro.js |
| proStrip | 37927 | 18 | — | 0540-pro.js |
| fillPro | 37945 | 78 | — | 0540-pro.js |
| buyPro | 38023 | 4 | — | 0540-pro.js |
| restorePro | 38027 | 5 | — | 0540-pro.js |
| proChanged | 38033 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 38049 | 30 | — | 0550-export.js |
| plainNumber | 38084 | 4 | — | 0550-export.js |
| clearHistImport | 38096 | 4 | histImport | 0550-export.js |
| importHistory | 38100 | 6 | histImport | 0550-export.js |
| csvContext | 38121 | 6 | — | 0550-export.js |
| readContext | 38127 | 13 | — | 0550-export.js |
| mapSnapshot | 38140 | 1 | — | 0550-export.js |
| fitFormOk | 38145 | 1 | — | 0550-export.js |
| histArith | 38146 | 1 | — | 0550-export.js |
| histValueOk | 38147 | 1 | — | 0550-export.js |
| saysExact | 38150 | 1 | — | 0550-export.js |
| keptValueOk | 38151 | 1 | — | 0550-export.js |
| histDec | 38159 | 1 | — | 0550-export.js |
| histStale | 38170 | 1 | — | 0550-export.js |
| histOwn | 38172 | 1 | — | 0550-export.js |
| histKindCell | 38173 | 1 | — | 0550-export.js |
| histValueCell | 38181 | 1 | — | 0550-export.js |
| histSolFits | 38184 | 9 | — | 0550-export.js |
| histValueFits | 38196 | 21 | — | 0550-export.js |
| histToolFromFile | 38221 | 15 | — | 0550-export.js |
| exprForm | 38240 | 1 | — | 0550-export.js |
| histKeyExpr | 38241 | 1 | — | 0550-export.js |
| histFromComma | 38243 | 7 | — | 0550-export.js |
| histFromFile | 38254 | 6 | — | 0550-export.js |
| histExprFromFile | 38263 | 4 | — | 0550-export.js |
| histMinute | 38269 | 1 | — | 0550-export.js |
| histFileSame | 38282 | 23 | — | 0550-export.js |
| histAnswerKey | 38308 | 6 | — | 0550-export.js |
| histSameLine | 38317 | 2 | — | 0550-export.js |
| renumberRead | 38323 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 38338 | 6 | — | 0550-export.js |
| parseHistoryFile | 38345 | 100 | — | 0550-export.js |
| histCsvKey | 38470 | 1 | — | 0550-export.js |
| readHistoryFile | 38479 | 85 | histPinned | 0550-export.js |
| historyFileText | 38568 | 1 | — | 0550-export.js |
| exportHistory | 38571 | 18 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 38595 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 38600 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 38608 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 38618 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 38624 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 38633 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 38651 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 38681 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 38704 | 7 | — | 0560-quick-ways-into-the.js |
| saveText | 38716 | 11 | savingWhat | 0560-quick-ways-into-the.js |
| fileSaved | 38727 | 15 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 38768 | 7 | — | 0570-back-pause.js |
| resetKeys | 38779 | 5 | — | 0570-back-pause.js |
| resetSheet | 38784 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 38809 | 12 | — | 0570-back-pause.js |
| undoReady | 38823 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 38827 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 38829 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 38832 | 7 | — | 0570-back-pause.js |
| resetAll | 38839 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 38869 | 5 | — | 0570-back-pause.js |
| putBackDefs | 38878 | 23 | — | 0570-back-pause.js |
| defsOf | 38901 | 1 | — | 0570-back-pause.js |
| namesGone | 38903 | 10 | — | 0570-back-pause.js |
| putBackLater | 38916 | 7 | — | 0570-back-pause.js |
| lostSheet | 38925 | 10 | — | 0570-back-pause.js |
| resetUndo | 38935 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 38996 | 7 | — | 0570-back-pause.js |
| backupPartOf | 39005 | 4 | — | 0570-back-pause.js |
| plainObj | 39009 | 1 | — | 0570-back-pause.js |
| keptInner | 39011 | 1 | — | 0570-back-pause.js |
| nameOk | 39013 | 1 | — | 0570-back-pause.js |
| textOk | 39014 | 1 | — | 0570-back-pause.js |
| defVarOk | 39015 | 1 | — | 0570-back-pause.js |
| defFuncOk | 39016 | 1 | — | 0570-back-pause.js |
| symIdsOk | 39019 | 2 | — | 0570-back-pause.js |
| backupValue | 39022 | 57 | — | 0570-back-pause.js |
| backupCheck | 39082 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 39131 | 4 | — | 0570-back-pause.js |
| utf8Size | 39156 | 10 | — | 0570-back-pause.js |
| megabytes | 39166 | 1 | — | 0570-back-pause.js |
| groupedInt | 39167 | 1 | — | 0570-back-pause.js |
| backupOver | 39169 | 35 | — | 0570-back-pause.js |
| backupData | 39205 | 24 | — | 0570-back-pause.js |
| backupExport | 39229 | 31 | — | 0570-back-pause.js |
| backupSaved | 39261 | 12 | — | 0570-back-pause.js |
| backupImportPick | 39275 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 39293 | 13 | — | 0570-back-pause.js |
| backupArrived | 39307 | 7 | — | 0570-back-pause.js |
| backupSheet | 39315 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 39345 | 1 | — | 0570-back-pause.js |
| defineEach | 39347 | 13 | — | 0570-back-pause.js |
| backupApply | 39360 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 39411 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 39412 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 39445 | 3 | — | 0580-boot.js |
| activeSkin | 39448 | 1 | — | 0580-boot.js |
| skinFace | 39450 | 6 | — | 0580-boot.js |
| openSettingAt | 39457 | 8 | — | 0580-boot.js |
| openThemes | 39466 | 5 | — | 0580-boot.js |
| closeSkinTip | 39476 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 39477 | 21 | skinTip | 0580-boot.js |
| tellBars | 39501 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 39511 | 7 | — | 0580-boot.js |
| addKeyHint | 39519 | 4 | — | 0580-boot.js |
| syncKeyHints | 39523 | 6 | — | 0580-boot.js |
| fitKeyHints | 39531 | 13 | — | 0580-boot.js |
| applyTheme | 39545 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 39576 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 39601 | 18 | — | 0580-boot.js |
| chooseLanguage | 39622 | 5 | — | 0580-boot.js |
| langAutoLabel | 39628 | 5 | — | 0580-boot.js |
| langAutoNote | 39633 | 1 | — | 0580-boot.js |
| setLanguage | 39634 | 27 | — | 0580-boot.js |
| laterScript | 39690 | 23 | — | 0580-boot.js |
| holdTaps | 39715 | 18 | — | 0580-boot.js |
| readKatex | 39734 | 19 | — | 0580-boot.js |
| wordsMoved | 39757 | 7 | — | 0580-boot.js |
| afterStart | 39764 | 1 | — | 0580-boot.js |
| boot | 39765 | 37 | — | 0580-boot.js |
| startEngine | 39804 | 1 | engineTry | 0580-boot.js |
| tryEngine | 39806 | 47 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
| bootInTwo | 39853 | 7 | — | 0580-boot.js |
