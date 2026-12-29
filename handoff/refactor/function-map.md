# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 39,776、ページの関数の一番上の関数 1,826、共有の変数（let）121。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 25010 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 33303 | 750 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 32298 | 708 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 26438 | 534 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5983 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 34226 | 260 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| modelOverlay | 24754 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 27893 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 30070 | 223 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 15055 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 37095 | 208 | settings | 0520-settings.js |
| curveSolidShape | 18462 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 27108 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23839 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9942 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 21145 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 35384 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22832 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21917 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18685 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 12436 | 161 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| liquidMesh | 23631 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 31891 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 28332 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 19249 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 35075 | 146 | tools | 0480-tools-1.js |
| revShells | 17941 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 18205 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5281 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15759 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12606 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1955 | 8 | 10 | addToolLine, commitWork, keepResultLine, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2952 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| histNo | 1776 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11682 | 41 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1962 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2455 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 28513 | 5 | 3 | autoUpdateRates, openRates, tryEngine |
| olderLeft | 9077 | 4 | 3 | commitWork, drawOlder, renderHistory |
| selLast | 28631 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 32170 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1959 | 60 | 2 | keepLine, releaseKept |
| histSel | 1936 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1964 | 8 | 2 | liveCell, liveCellOff |
| page | 2246 | 8 | 2 | setPage, settingsChanged |
| sugData | 13796 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1938 | 5 | 2 | memAdd, memOp |
| backupTip | 39301 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1936 | 4 | 2 | closeNews, showNews |
| fromBand | 1965 | 4 | 2 | hideFromBand, showFromBand |
| committing | 5905 | 4 | 2 | commit, commitWork |
| stopping | 5905 | 4 | 2 | commit, commitWork |
| ansLater | 584 | 3 | 2 | ansAgain, ansBack |
| skinTip | 39366 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 352 | 2 | 2 | hideToast, toast |
| liveComposing | 1964 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 2035 | 2 | 2 | autoFold, foldKeys |
| refitT | 917 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 1003 | 1 | 2 | openSettings, saveSettings |
| previewAgain | 3747 | 1 | 2 | runPreview, stopPreview |
| commitWaiting | 5905 | 1 | 2 | commitWork, tryEngine |
| nextOpts | 13117 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13796 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 37992 | 1 | 2 | clearHistImport, importHistory |
| savingWhat | 38606 | 1 | 2 | fileSaved, saveText |
| S | 966 | 80 | 1 | openSettings |
| NF | 1035 | 46 | 1 | applyNumFmt |
| commaMode | 1035 | 30 | 1 | applyNumFmt |
| engineReady | 3747 | 13 | 1 | tryEngine |
| ansNos | 1794 | 10 | 1 | setAnsNos |
| PRO | 1334 | 6 | 1 | proChanged |
| dualKeys | 2455 | 6 | 1 | applyDualKeys |
| keysFolded | 2499 | 6 | 1 | foldKeys |
| rpnKeys | 2410 | 5 | 1 | buildKeypad |
| histTouching | 1978 | 4 | 1 | histTouchEnd |
| digitsSeen | 29479 | 4 | 1 | digitsMark |
| histQuery | 1936 | 3 | 1 | closeHistSearch |
| histReveal | 1968 | 3 | 1 | revealHistLine |
| pinch | 2095 | 3 | 1 | bindPinch |
| engineName | 37504 | 3 | 1 | tryEngine |
| ansFromPage | 594 | 2 | 1 | setAnsFromPage |
| progEl | 2627 | 2 | 1 | progBand |
| rpnEl | 2827 | 2 | 1 | rpnPaint |
| previewTimer | 3747 | 2 | 1 | exprChanged |
| busyTimer | 5905 | 2 | 1 | commitWork |
| flashTimer | 6276 | 2 | 1 | flashRecorded |
| iRad | 16174 | 2 | 1 | computeCurveSolid |
| engineError | 37504 | 2 | 1 | tryEngine |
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
| stickEnd | 1989 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1995 | 1 | — | 0080-elements-1.js |
| histUser | 1996 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1997 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 2023 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 2038 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 2049 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 2071 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 2077 | 5 | — | 0080-elements-1.js |
| pinchBusy | 2096 | 1 | — | 0080-elements-1.js |
| pinchApply | 2099 | 9 | — | 0080-elements-1.js |
| freezeLong | 2112 | 9 | — | 0080-elements-1.js |
| thawLong | 2121 | 1 | — | 0080-elements-1.js |
| bindPinch | 2122 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 2232 | 1 | — | 0080-elements-1.js |
| makeKey | 2271 | 46 | — | 0080-elements-1.js |
| bindPress | 2320 | 25 | — | 0080-elements-1.js |
| openVarPop | 2348 | 12 | — | 0080-elements-1.js |
| placeVarPop | 2360 | 6 | — | 0080-elements-1.js |
| closeVarPop | 2366 | 1 | — | 0080-elements-1.js |
| symPage | 2370 | 23 | — | 0080-elements-1.js |
| symFields | 2394 | 12 | — | 0080-elements-1.js |
| buildKeypad | 2411 | 39 | naturalRow, rpnKeys | 0080-elements-1.js |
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
| insert | 2965 | 34 | — | 0080-elements-1.js |
| naturalKey | 3004 | 17 | — | 0080-elements-1.js |
| naturalMove | 3023 | 11 | — | 0080-elements-1.js |
| mlOn | 3042 | 1 | — | 0080-elements-1.js |
| mlSetup | 3053 | 31 | — | 0080-elements-1.js |
| mlTakeFocus | 3084 | 1 | — | 0080-elements-1.js |
| mlDrawn | 3086 | 1 | — | 0080-elements-1.js |
| mlFromField | 3090 | 22 | — | 0080-elements-1.js |
| mlPlain | 3112 | 5 | — | 0080-elements-1.js |
| mlChanged | 3119 | 9 | — | 0080-elements-1.js |
| mlText | 3128 | 1 | — | 0080-elements-1.js |
| mlKeyboard | 3129 | 2 | — | 0080-elements-1.js |
| mlWords | 3132 | 5 | — | 0080-elements-1.js |
| mlInsert | 3138 | 14 | — | 0080-elements-1.js |
| mlAction | 3153 | 8 | — | 0080-elements-1.js |
| action | 3161 | 87 | — | 0080-elements-1.js |
| toggleKeyboard | 3249 | 13 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3364 | 14 | — | 0080-elements-1.js |
| autosize | 3378 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3400 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3407 | 15 | — | 0080-elements-1.js |
| revealX | 3422 | 15 | — | 0080-elements-1.js |
| fitKeyTabs | 3445 | 20 | — | 0085-key-tabs-fit.js |
| lowScreen | 3480 | 1 | — | 0085-key-tabs-fit.js |
| fitLowKeys | 3481 | 19 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3517 | 1 | — | 0086-key-modes.js |
| kmParen | 3519 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3525 | 5 | — | 0086-key-modes.js |
| kmBuild | 3530 | 12 | — | 0086-key-modes.js |
| firstModes | 3551 | 5 | — | 0086-key-modes.js |
| kmTitle | 3564 | 1 | — | 0086-key-modes.js |
| kmChoose | 3565 | 5 | — | 0086-key-modes.js |
| kmSet | 3570 | 5 | — | 0086-key-modes.js |
| kmSync | 3576 | 23 | — | 0086-key-modes.js |
| kmLeave | 3600 | 1 | — | 0086-key-modes.js |
| focusExpr | 3601 | 11 | — | 0090-elements-2.js |
| normalizeJa | 3615 | 10 | — | 0090-elements-2.js |
| normalizeExpr | 3635 | 9 | — | 0090-elements-2.js |
| givenRead | 3651 | 61 | — | 0090-elements-2.js |
| stopped | 3713 | 1 | — | 0090-elements-2.js |
| partOnly | 3715 | 14 | — | 0090-elements-2.js |
| leftOver | 3730 | 4 | — | 0090-elements-2.js |
| normalizeField | 3737 | 7 | — | 0090-elements-2.js |
| draftNow | 3749 | 1 | — | 0090-elements-2.js |
| syncTyping | 3790 | 1 | — | 0090-elements-2.js |
| widthsNow | 3795 | 1 | — | 0090-elements-2.js |
| exprChanged | 3798 | 22 | previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3822 | 1 | — | 0090-elements-2.js |
| asRead | 3823 | 1 | — | 0090-elements-2.js |
| treeProblem | 3831 | 28 | — | 0090-elements-2.js |
| isOpen | 3860 | 1 | — | 0090-elements-2.js |
| updateMathView | 3864 | 32 | — | 0090-elements-2.js |
| sameAsNotation | 3897 | 9 | — | 0090-elements-2.js |
| mathMarks | 3909 | 9 | — | 0090-elements-2.js |
| naturalSource | 3924 | 8 | — | 0090-elements-2.js |
| revealAt | 3932 | 10 | — | 0090-elements-2.js |
| revealIn | 3943 | 5 | — | 0090-elements-2.js |
| inputNotes | 3994 | 72 | — | 0090-elements-2.js |
| withNotes | 4068 | 10 | — | 0090-elements-2.js |
| previewFor | 4080 | 24 | — | 0090-elements-2.js |
| previewAnswer | 4105 | 9 | — | 0090-elements-2.js |
| previewRefs | 4117 | 9 | — | 0090-elements-2.js |
| stopPreview | 4128 | 1 | previewAgain | 0090-elements-2.js |
| runPreview | 4129 | 32 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 4168 | 17 | — | 0090-elements-2.js |
| resultOf | 4187 | 1 | — | 0090-elements-2.js |
| shownText | 4188 | 6 | — | 0090-elements-2.js |
| displayResult | 4194 | 7 | — | 0090-elements-2.js |
| typedAgain | 4205 | 5 | — | 0090-elements-2.js |
| copyResultText | 4210 | 5 | — | 0090-elements-2.js |
| latexOf | 4218 | 31 | — | 0090-elements-2.js |
| unitsTeX | 4252 | 20 | — | 0090-elements-2.js |
| ungroupText | 4274 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 4280 | 4 | — | 0090-elements-2.js |
| resultText | 4284 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4295 | 40 | — | 0090-elements-2.js |
| supText | 4348 | 1 | — | 0090-elements-2.js |
| topApprox | 4350 | 13 | — | 0090-elements-2.js |
| answerWords | 4366 | 6 | — | 0090-elements-2.js |
| LIST_SEP | 4374 | 1 | — | 0090-elements-2.js |
| solved | 4375 | 1 | — | 0090-elements-2.js |
| resultLines | 4384 | 7 | — | 0090-elements-2.js |
| hasUnits | 4392 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4400 | 7 | — | 0090-elements-2.js |
| numberNodes | 4410 | 41 | — | 0090-elements-2.js |
| plainInto | 4452 | 14 | — | 0090-elements-2.js |
| groupText | 4472 | 14 | — | 0090-elements-2.js |
| mathWords | 4490 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4554 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4585 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4622 | 13 | — | 0090-elements-2.js |
| showResult | 4636 | 9 | — | 0090-elements-2.js |
| nearFit | 4645 | 12 | — | 0090-elements-2.js |
| showOnly | 4657 | 20 | — | 0090-elements-2.js |
| showReply | 4677 | 1 | — | 0090-elements-2.js |
| fitLines | 4680 | 37 | — | 0090-elements-2.js |
| isMathWord | 4720 | 1 | — | 0090-elements-2.js |
| mathResult | 4723 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4938 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4939 | 6 | — | 0090-elements-2.js |
| argName | 5025 | 8 | — | 0090-elements-2.js |
| argNames | 5033 | 1 | — | 0090-elements-2.js |
| kindText | 5034 | 7 | — | 0090-elements-2.js |
| localMessage | 5043 | 16 | — | 0090-elements-2.js |
| sayable | 5067 | 1 | — | 0090-elements-2.js |
| POLE | 5068 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 5069 | 1 | — | 0090-elements-2.js |
| typedCall | 5071 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 5075 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 5086 | 1 | — | 0100-giac-1.js |
| casKind | 5090 | 4 | — | 0100-giac-1.js |
| lateReply | 5094 | 1 | — | 0100-giac-1.js |
| casUnsolved | 5096 | 10 | — | 0100-giac-1.js |
| typedDecimal | 5109 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 5110 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 5120 | 7 | — | 0100-giac-1.js |
| casHint | 5128 | 13 | — | 0100-giac-1.js |
| casLoad | 5144 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 5148 | 9 | — | 0100-giac-1.js |
| casFailText | 5159 | 1 | — | 0100-giac-1.js |
| casPlain | 5166 | 1 | — | 0100-giac-1.js |
| casShownPlain | 5167 | 1 | — | 0100-giac-1.js |
| casPlainReply | 5172 | 6 | — | 0100-giac-1.js |
| casChecks | 5181 | 1 | — | 0100-giac-1.js |
| casSame | 5182 | 1 | — | 0100-giac-1.js |
| casClose | 5182 | 1 | — | 0100-giac-1.js |
| casBoolNum | 5183 | 1 | — | 0100-giac-1.js |
| casCheck | 5183 | 1 | — | 0100-giac-1.js |
| casPoleFail | 5190 | 26 | — | 0100-giac-1.js |
| casSidesFail | 5220 | 21 | — | 0100-giac-1.js |
| casAngled | 5246 | 1 | — | 0100-giac-1.js |
| giacPairExact | 5252 | 16 | — | 0100-giac-1.js |
| casSigned | 5271 | 9 | — | 0100-giac-1.js |
| casTry | 5281 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5429 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5452 | 65 | — | 0100-giac-1.js |
| whyNone | 5518 | 6 | — | 0100-giac-1.js |
| topArgs | 5525 | 10 | — | 0100-giac-1.js |
| orderNote | 5537 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5540 | 1 | — | 0100-giac-1.js |
| engineForm | 5541 | 1 | — | 0100-giac-1.js |
| exactAgain | 5552 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5563 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5601 | 15 | — | 0100-giac-1.js |
| quantityName | 5616 | 1 | — | 0100-giac-1.js |
| dimText | 5618 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5630 | 4 | — | 0100-giac-1.js |
| unitsNamed | 5640 | 11 | — | 0100-giac-1.js |
| targetOf | 5652 | 19 | — | 0100-giac-1.js |
| dimSum | 5672 | 1 | — | 0100-giac-1.js |
| powersOf | 5673 | 1 | — | 0100-giac-1.js |
| sourceOf | 5675 | 17 | — | 0100-giac-1.js |
| KIND_NAME | 5694 | 1 | — | 0100-giac-1.js |
| oneOfKinds | 5695 | 1 | — | 0100-giac-1.js |
| otherKind | 5696 | 1 | — | 0100-giac-1.js |
| nearKind | 5699 | 2 | — | 0100-giac-1.js |
| showUnitLine | 5757 | 25 | — | 0100-giac-1.js |
| showPreview | 5790 | 6 | liveRes | 0100-giac-1.js |
| squashExpr | 5800 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5801 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5802 | 39 | — | 0100-giac-1.js |
| inchHint | 5844 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5858 | 1 | — | 0100-giac-1.js |
| symbolNote | 5861 | 21 | — | 0100-giac-1.js |
| inNote | 5883 | 4 | — | 0100-giac-1.js |
| inchNote | 5887 | 10 | — | 0100-giac-1.js |
| cutMessage | 5898 | 6 | — | 0100-giac-1.js |
| STARTING | 5905 | 1 | — | 0100-giac-1.js |
| fieldEnd | 5920 | 1 | — | 0100-giac-1.js |
| fieldStep | 5921 | 1 | — | 0100-giac-1.js |
| later | 5922 | 1 | — | 0100-giac-1.js |
| waits | 5923 | 1 | — | 0100-giac-1.js |
| commit | 5944 | 17 | committing, stopping | 0100-giac-1.js |
| sayNote | 5963 | 5 | — | 0100-giac-1.js |
| unanswered | 5970 | 7 | — | 0100-giac-1.js |
| exactCame | 5980 | 3 | — | 0100-giac-1.js |
| commitWork | 5983 | 270 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 6268 | 1 | — | 0100-giac-1.js |
| keptStale | 6269 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 6273 | 1 | — | 0100-giac-1.js |
| flashRecorded | 6277 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 6288 | 11 | — | 0100-giac-1.js |
| keepLine | 6299 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 6340 | 20 | — | 0100-giac-1.js |
| releaseKept | 6362 | 32 | kept | 0100-giac-1.js |
| keptRoom | 6395 | 1 | — | 0100-giac-1.js |
| keptCut | 6402 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6453 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6478 | 15 | defCount | 0100-giac-1.js |
| saveArgs | 6511 | 16 | — | 0100-giac-1.js |
| definitionKept | 6529 | 23 | — | 0100-giac-1.js |
| definitionMade | 6552 | 11 | — | 0100-giac-1.js |
| setInput | 6563 | 12 | — | 0100-giac-1.js |
| hasAns | 6581 | 1 | — | 0110-giac-2.js |
| ansResolved | 6582 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6603 | 7 | — | 0110-giac-2.js |
| announce | 6635 | 7 | — | 0110-giac-2.js |
| formBoxes | 6668 | 1 | — | 0110-giac-2.js |
| cfRow | 6670 | 1 | — | 0110-giac-2.js |
| cfCol | 6671 | 1 | — | 0110-giac-2.js |
| cfOp | 6672 | 1 | — | 0110-giac-2.js |
| cfBig | 6673 | 1 | — | 0110-giac-2.js |
| cfT | 6674 | 1 | — | 0110-giac-2.js |
| cfLbl | 6675 | 1 | — | 0110-giac-2.js |
| textWidth | 6775 | 1 | — | 0110-giac-2.js |
| cfTeX | 6777 | 1 | — | 0110-giac-2.js |
| renderTeX | 6778 | 4 | — | 0110-giac-2.js |
| scanBox | 6786 | 11 | — | 0110-giac-2.js |
| boxText | 6798 | 5 | — | 0110-giac-2.js |
| asUnknown | 6806 | 5 | — | 0110-giac-2.js |
| formUnknown | 6814 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6816 | 9 | — | 0110-giac-2.js |
| formVar | 6826 | 5 | — | 0110-giac-2.js |
| formValue | 6831 | 10 | — | 0110-giac-2.js |
| eqNames | 6842 | 4 | — | 0110-giac-2.js |
| countEq | 6846 | 1 | — | 0110-giac-2.js |
| formProblems | 6848 | 36 | — | 0110-giac-2.js |
| formMissing | 6885 | 9 | — | 0110-giac-2.js |
| openForm | 6895 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 7018 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 7080 | 24 | — | 0110-giac-2.js |
| matrixLayout | 7104 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 7154 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 7158 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 7193 | 7 | — | 0110-giac-2.js |
| showCellPos | 7200 | 5 | — | 0110-giac-2.js |
| matrixExpr | 7205 | 27 | — | 0110-giac-2.js |
| equationsLayout | 7234 | 10 | — | 0110-giac-2.js |
| saveEqCells | 7244 | 1 | — | 0110-giac-2.js |
| buildEquations | 7245 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 7279 | 2 | — | 0110-giac-2.js |
| removeEquation | 7281 | 10 | — | 0110-giac-2.js |
| eqVarNames | 7292 | 6 | — | 0110-giac-2.js |
| eqSide | 7299 | 5 | — | 0110-giac-2.js |
| solveExpr | 7304 | 13 | — | 0110-giac-2.js |
| matrixProblem | 7318 | 4 | — | 0110-giac-2.js |
| closeForm | 7322 | 11 | editTarget | 0110-giac-2.js |
| formNext | 7334 | 4 | — | 0110-giac-2.js |
| focusBox | 7341 | 8 | editTarget | 0110-giac-2.js |
| formMove | 7350 | 11 | — | 0110-giac-2.js |
| formEnter | 7364 | 17 | — | 0110-giac-2.js |
| formChanged | 7381 | 68 | — | 0110-giac-2.js |
| revealResult | 7453 | 14 | — | 0110-giac-2.js |
| formInsert | 7468 | 16 | — | 0110-giac-2.js |
| formCalculate | 7484 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7517 | 8 | — | 0110-giac-2.js |
| formRestore | 7525 | 8 | — | 0110-giac-2.js |
| formRemember | 7534 | 19 | — | 0110-giac-2.js |
| keepDraft | 7556 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7561 | 5 | — | 0110-giac-2.js |
| formStep | 7567 | 14 | — | 0110-giac-2.js |
| formClear | 7581 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7592 | 23 | — | 0110-giac-2.js |
| matrixCells | 7616 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7626 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7639 | 8 | — | 0110-giac-2.js |
| tableIn | 7656 | 18 | — | 0110-giac-2.js |
| splitRow | 7674 | 1 | — | 0110-giac-2.js |
| pasteValue | 7690 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7698 | 10 | — | 0110-giac-2.js |
| pastedValues | 7709 | 7 | — | 0110-giac-2.js |
| pastedCells | 7717 | 8 | — | 0110-giac-2.js |
| pasteText | 7727 | 6 | — | 0110-giac-2.js |
| clipApi | 7736 | 1 | — | 0110-giac-2.js |
| clipShow | 7739 | 4 | — | 0110-giac-2.js |
| clipLook | 7743 | 8 | — | 0110-giac-2.js |
| clipPaste | 7751 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7764 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7833 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7842 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7871 | 27 | — | 0110-giac-2.js |
| parseBlock | 7899 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7913 | 21 | — | 0110-giac-2.js |
| formPaste | 7934 | 28 | — | 0110-giac-2.js |
| splitTop | 7964 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7975 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 8018 | 9 | — | 0110-giac-2.js |
| hasX | 8033 | 1 | — | 0110-giac-2.js |
| r6 | 8034 | 1 | — | 0110-giac-2.js |
| eqVars | 8035 | 4 | — | 0110-giac-2.js |
| formGraphable | 8039 | 19 | — | 0110-giac-2.js |
| resultNumbers | 8059 | 12 | — | 0110-giac-2.js |
| around | 8071 | 1 | — | 0110-giac-2.js |
| pairText | 8073 | 1 | — | 0110-giac-2.js |
| formGraph | 8074 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 8158 | 11 | — | 0120-giac-3.js |
| plotSystem | 8170 | 15 | — | 0120-giac-3.js |
| matrixRows | 8196 | 15 | — | 0120-giac-3.js |
| graphRoute | 8211 | 39 | — | 0120-giac-3.js |
| graphOf | 8250 | 23 | — | 0120-giac-3.js |
| graphLabel | 8274 | 2 | — | 0120-giac-3.js |
| plottable | 8281 | 3 | — | 0120-giac-3.js |
| updateNextBox | 8290 | 1 | — | 0120-giac-3.js |
| beforeClose | 8292 | 4 | — | 0120-giac-3.js |
| selectBox | 8298 | 17 | — | 0120-giac-3.js |
| firstPart | 8317 | 1 | — | 0120-giac-3.js |
| referenceParts | 8331 | 1 | — | 0120-giac-3.js |
| referenceText | 8332 | 1 | — | 0120-giac-3.js |
| replaceRefs | 8333 | 1 | — | 0120-giac-3.js |
| lineRefs | 8335 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 8336 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 8363 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8385 | 1 | — | 0120-giac-3.js |
| asValue | 8388 | 1 | — | 0120-giac-3.js |
| refsPut | 8390 | 23 | — | 0120-giac-3.js |
| putAns | 8419 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8430 | 1 | — | 0120-giac-3.js |
| isOwnName | 8441 | 1 | — | 0120-giac-3.js |
| ansApart | 8442 | 1 | — | 0120-giac-3.js |
| ansFixed | 8443 | 12 | — | 0120-giac-3.js |
| ansNot | 8455 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8469 | 1 | — | 0120-giac-3.js |
| hasConstant | 8502 | 4 | — | 0120-giac-3.js |
| rowValue | 8507 | 9 | — | 0120-giac-3.js |
| wrapValue | 8521 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8524 | 7 | — | 0120-giac-3.js |
| roundHowText | 8532 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8538 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8544 | 1 | — | 0120-giac-3.js |
| sureZeros | 8549 | 6 | — | 0120-giac-3.js |
| endsOf | 8556 | 4 | — | 0120-giac-3.js |
| endsOfEach | 8560 | 1 | — | 0120-giac-3.js |
| farFrom | 8562 | 8 | — | 0120-giac-3.js |
| halfUlp | 8571 | 1 | — | 0120-giac-3.js |
| keptValue | 8579 | 11 | — | 0120-giac-3.js |
| applyUnc | 8592 | 1 | — | 0120-giac-3.js |
| settlePM | 8597 | 1 | — | 0120-giac-3.js |
| settleUnc | 8602 | 24 | — | 0120-giac-3.js |
| pmRight | 8643 | 1 | — | 0120-giac-3.js |
| lossKind | 8644 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8659 | 1 | — | 0120-giac-3.js |
| lossFound | 8663 | 18 | — | 0120-giac-3.js |
| settleLoss | 8683 | 35 | — | 0120-giac-3.js |
| lossPreview | 8720 | 6 | — | 0120-giac-3.js |
| decParts | 8728 | 1 | — | 0120-giac-3.js |
| sigDigits | 8730 | 1 | — | 0120-giac-3.js |
| roundSig | 8732 | 1 | — | 0120-giac-3.js |
| decAgree | 8734 | 1 | — | 0120-giac-3.js |
| curPrecision | 8736 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8740 | 1 | — | 0120-giac-3.js |
| ansBack | 8756 | 9 | ansLater | 0120-giac-3.js |
| isSure | 8773 | 1 | — | 0120-giac-3.js |
| bigGet | 8779 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8782 | 1 | — | 0120-giac-3.js |
| bigTried | 8783 | 1 | — | 0120-giac-3.js |
| hpGet | 8784 | 1 | — | 0120-giac-3.js |
| selUnc | 8788 | 5 | — | 0120-giac-3.js |
| lineUsable | 8794 | 1 | — | 0120-giac-3.js |
| refApprox | 8796 | 7 | — | 0120-giac-3.js |
| refineRefs | 8807 | 36 | — | 0120-giac-3.js |
| askExact | 8853 | 8 | — | 0120-giac-3.js |
| askValue | 8861 | 14 | — | 0120-giac-3.js |
| sameAsShown | 8877 | 23 | — | 0120-giac-3.js |
| knowSure | 8902 | 26 | — | 0120-giac-3.js |
| sureRefs | 8929 | 6 | — | 0120-giac-3.js |
| lineAgain | 8940 | 1 | — | 0120-giac-3.js |
| ungrouped | 8941 | 1 | — | 0120-giac-3.js |
| bigExact | 8942 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8983 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8995 | 6 | — | 0120-giac-3.js |
| isFunctionName | 9001 | 4 | — | 0120-giac-3.js |
| insertResult | 9006 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 9044 | 9 | — | 0120-giac-3.js |
| dropTapMark | 9053 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 9055 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 9061 | 1 | — | 0120-giac-3.js |
| paintTapMark | 9062 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 9070 | 1 | — | 0120-giac-3.js |
| renderHistory | 9078 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 9117 | 6 | — | 0120-giac-3.js |
| drawOlder | 9123 | 16 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 9140 | 1 | — | 0120-giac-3.js |
| prettyExpr | 9144 | 12 | — | 0120-giac-3.js |
| historyItem | 9157 | 62 | — | 0120-giac-3.js |
| fitResultBox | 9221 | 21 | — | 0120-giac-3.js |
| fitMatrices | 9247 | 16 | — | 0120-giac-3.js |
| oneItems | 9270 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 9271 | 1 | — | 0120-giac-3.js |
| oneLineMay | 9272 | 11 | — | 0120-giac-3.js |
| oneLines | 9283 | 14 | — | 0120-giac-3.js |
| edgeFade | 9299 | 6 | — | 0120-giac-3.js |
| fadeSel | 9309 | 1 | — | 0120-giac-3.js |
| fadesIn | 9310 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 9323 | 9 | — | 0120-giac-3.js |
| bindLongPress | 9336 | 27 | — | 0120-giac-3.js |
| placeNumbers | 9370 | 16 | numQ | 0120-giac-3.js |
| lineFsMax | 9392 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9393 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9401 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9436 | 1 | — | 0120-giac-3.js |
| historyMenu | 9437 | 93 | — | 0120-giac-3.js |
| functionOfX | 9532 | 8 | — | 0120-giac-3.js |
| outerParens | 9541 | 5 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9556 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9615 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9625 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9637 | 15 | — | 0130-next-steps-and-details-1.js |
| runStep | 9652 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9657 | 12 | — | 0130-next-steps-and-details-1.js |
| formSays | 9670 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9672 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9685 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9688 | 14 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9709 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9715 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9716 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9723 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9753 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9754 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9758 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9776 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9894 | 41 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9942 | 189 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 10131 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 10193 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 10228 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 10249 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 11363 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11377 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11380 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11386 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11387 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11404 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11408 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11409 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11421 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11431 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11493 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11533 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11666 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11703 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11710 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11711 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11723 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11724 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11725 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11726 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11732 | 27 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11759 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11771 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11778 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11794 | 47 | — | 0150-a-line-of-the.js |
| liveCell | 11848 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11890 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11899 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11908 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11917 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11927 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11943 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11951 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11957 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11973 | 1 | — | 0150-a-line-of-the.js |
| endHistEdit | 11977 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11989 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11990 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11992 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11995 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 12001 | 12 | — | 0150-a-line-of-the.js |
| mayHide | 12017 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 12018 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 12020 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 12027 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 12048 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 12059 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 12070 | 19 | — | 0150-a-line-of-the.js |
| ownAns | 12093 | 9 | — | 0150-a-line-of-the.js |
| heldFor | 12103 | 6 | — | 0150-a-line-of-the.js |
| memValue | 12113 | 6 | — | 0150-a-line-of-the.js |
| memPut | 12120 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 12128 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 12129 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 12178 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 12182 | 11 | — | 0150-a-line-of-the.js |
| recalcNamed | 12193 | 44 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 12242 | 14 | — | 0150-a-line-of-the.js |
| defAbove | 12260 | 1 | — | 0150-a-line-of-the.js |
| namesOf | 12261 | 1 | — | 0150-a-line-of-the.js |
| usedInDef | 12262 | 1 | — | 0150-a-line-of-the.js |
| namesPast | 12262 | 1 | — | 0150-a-line-of-the.js |
| nameGone | 12262 | 1 | — | 0150-a-line-of-the.js |
| goneMessage | 12263 | 1 | — | 0150-a-line-of-the.js |
| giveLine | 12266 | 13 | — | 0150-a-line-of-the.js |
| giveNames | 12280 | 5 | — | 0150-a-line-of-the.js |
| namesBack | 12286 | 7 | — | 0150-a-line-of-the.js |
| editDependents | 12297 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 12305 | 25 | — | 0150-a-line-of-the.js |
| isAnsNow | 12333 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 12335 | 14 | — | 0150-a-line-of-the.js |
| redrawEntries | 12349 | 11 | — | 0150-a-line-of-the.js |
| revealHistLine | 12364 | 32 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12397 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12411 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12418 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12419 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12431 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12436 | 161 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12598 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12608 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12626 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12635 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12656 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12662 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12683 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12689 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12699 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12714 | 25 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12747 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12752 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12791 | 12 | — | 0150-a-line-of-the.js |
| sheetName | 12819 | 4 | — | 0150-a-line-of-the.js |
| layers | 12823 | 17 | — | 0150-a-line-of-the.js |
| panel | 12842 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12887 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12962 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12993 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 13010 | 50 | — | 0150-a-line-of-the.js |
| openRates | 13061 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 13091 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 13118 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 13123 | 14 | — | 0160-examples.js |
| runStarter | 13137 | 6 | nextOpts | 0160-examples.js |
| inRadians | 13147 | 1 | — | 0160-examples.js |
| useExample | 13289 | 4 | — | 0160-examples.js |
| openExamples | 13293 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 13329 | 8 | — | 0170-catalogs.js |
| readCatalog | 13344 | 33 | — | 0170-catalogs.js |
| addPrefixed | 13410 | 8 | — | 0170-catalogs.js |
| addCurrencies | 13418 | 7 | — | 0170-catalogs.js |
| catName | 13466 | 1 | — | 0170-catalogs.js |
| openCatalog | 13636 | 67 | — | 0170-catalogs.js |
| localName | 13708 | 8 | — | 0170-catalogs.js |
| catalogRow | 13716 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13756 | 6 | — | 0170-catalogs.js |
| argSep | 13764 | 1 | — | 0170-catalogs.js |
| syntaxText | 13765 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13776 | 4 | — | 0170-catalogs.js |
| useItem | 13780 | 5 | — | 0170-catalogs.js |
| unitText | 13823 | 5 | — | 0170-catalogs.js |
| loadSugData | 13828 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13835 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13863 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13879 | 15 | — | 0170-catalogs.js |
| unitsIn | 13896 | 14 | — | 0170-catalogs.js |
| unitNote | 13910 | 1 | — | 0170-catalogs.js |
| conversionChips | 13950 | 13 | — | 0170-catalogs.js |
| nameChips | 13965 | 40 | — | 0170-catalogs.js |
| unitCategory | 14006 | 4 | — | 0170-catalogs.js |
| showSuggest | 14010 | 11 | — | 0170-catalogs.js |
| applySuggest | 14022 | 21 | — | 0170-catalogs.js |
| ARG_WORDS | 14048 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 14090 | 62 | — | 0170-catalogs.js |
| argContext | 14158 | 18 | — | 0170-catalogs.js |
| updateArgHint | 14176 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 14213 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 14245 | 1 | — | 0180-plot.js |
| topParts | 14247 | 12 | — | 0180-plot.js |
| topEquals | 14260 | 9 | — | 0180-plot.js |
| polarText | 14270 | 1 | — | 0180-plot.js |
| lineItems | 14272 | 28 | — | 0180-plot.js |
| equal2dKey | 14304 | 1 | — | 0180-plot.js |
| equal2dFor | 14305 | 9 | — | 0180-plot.js |
| plotItems | 14314 | 7 | — | 0180-plot.js |
| itemDefines | 14324 | 1 | — | 0180-plot.js |
| boxKind | 14339 | 1 | — | 0180-plot.js |
| tRange | 14341 | 1 | — | 0180-plot.js |
| sampleCurve | 14343 | 28 | — | 0180-plot.js |
| marchCells | 14373 | 48 | — | 0180-plot.js |
| gridAxis | 14421 | 1 | — | 0180-plot.js |
| computeImplicit | 14423 | 50 | — | 0180-plot.js |
| implicitWindow | 14474 | 8 | — | 0180-plot.js |
| shownExpr | 14485 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14497 | 1 | — | 0190-sliders.js |
| fkLetters | 14500 | 4 | — | 0190-sliders.js |
| sliderLetters | 14504 | 10 | — | 0190-sliders.js |
| withSliders | 14515 | 4 | — | 0190-sliders.js |
| sliderOf | 14522 | 9 | — | 0190-sliders.js |
| sliderSet | 14531 | 5 | — | 0190-sliders.js |
| sliderValues | 14536 | 5 | — | 0190-sliders.js |
| sliderShown | 14541 | 1 | — | 0190-sliders.js |
| sliderBox | 14544 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14672 | 22 | — | 0190-sliders.js |
| sliderGif | 14696 | 39 | — | 0190-sliders.js |
| frameWithBand | 14736 | 12 | — | 0190-sliders.js |
| closedCurve | 14750 | 6 | — | 0190-sliders.js |
| selfCrossings | 14762 | 35 | — | 0190-sliders.js |
| crossesItself | 14797 | 40 | — | 0190-sliders.js |
| polarCover | 14846 | 42 | — | 0190-sliders.js |
| overlapShare | 14888 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14928 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14959 | 1 | — | 0190-sliders.js |
| curveValue | 14960 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 14981 | 23 | — | 0190-sliders.js |
| computeCurves | 15004 | 12 | — | 0190-sliders.js |
| curvesBox | 15017 | 8 | — | 0190-sliders.js |
| drawCurves | 15025 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 15045 | 10 | — | 0190-sliders.js |
| openPlot | 15055 | 213 | — | 0190-sliders.js |
| openPlotWith | 15276 | 30 | — | 0190-sliders.js |
| askEngine | 15311 | 4 | — | 0190-sliders.js |
| askNumber | 15320 | 4 | — | 0190-sliders.js |
| askText | 15326 | 1 | — | 0190-sliders.js |
| withoutC | 15330 | 8 | — | 0190-sliders.js |
| applyPending | 15339 | 45 | — | 0190-sliders.js |
| compute | 15384 | 98 | — | 0190-sliders.js |
| autoView | 15482 | 50 | — | 0190-sliders.js |
| ctlRoom | 15533 | 4 | — | 0190-sliders.js |
| withoutRoom | 15538 | 5 | — | 0190-sliders.js |
| gifRoom | 15544 | 5 | — | 0190-sliders.js |
| niceStep | 15549 | 6 | — | 0190-sliders.js |
| fmt | 15556 | 7 | — | 0190-sliders.js |
| gridValues | 15565 | 8 | — | 0190-sliders.js |
| viewOk | 15574 | 4 | — | 0190-sliders.js |
| draw | 15578 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15689 | 27 | — | 0190-sliders.js |
| shortValue | 15718 | 10 | — | 0190-sliders.js |
| zoom | 15728 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15759 | 134 | — | 0190-sliders.js |
| showPoint | 15893 | 22 | — | 0190-sliders.js |
| setItems | 15916 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15948 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 15996 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 15997 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 16002 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 16021 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 16025 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 16026 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 16041 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 16070 | 10 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 16084 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 16109 | 53 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 16172 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 16177 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 16178 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 16180 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 16184 | 10 | — | 0210-integrals-for-lengths-areas.js |
| arcText | 16196 | 13 | — | 0210-integrals-for-lengths-areas.js |
| symText | 16210 | 5 | — | 0210-integrals-for-lengths-areas.js |
| surfaceText | 16216 | 4 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 16225 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 16251 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 16269 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 16293 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 16305 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 16314 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 16317 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 16319 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 16327 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 16347 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 16370 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 16378 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 16380 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 16394 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 16420 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 16422 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 16428 | 15 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16450 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16452 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16472 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16495 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16501 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16508 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16530 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16561 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16567 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16577 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16609 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16629 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16631 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16641 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16659 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16667 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16676 | 25 | — | 0220-only-where-the-functions.js |
| intersectParts | 16704 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16716 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16729 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16731 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16736 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16742 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16743 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16745 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16746 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16753 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16763 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16771 | 51 | — | 0220-only-where-the-functions.js |
| cuspsOf | 16823 | 19 | — | 0220-only-where-the-functions.js |
| arcByValues | 16844 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16849 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16857 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16872 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16904 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 16973 | 65 | — | 0230-area.js |
| syncAreaBox | 17039 | 8 | — | 0230-area.js |
| setAreaOpen | 17049 | 11 | — | 0230-area.js |
| revToggled | 17062 | 11 | — | 0230-area.js |
| revFailed | 17081 | 6 | — | 0230-area.js |
| revLit | 17087 | 1 | — | 0230-area.js |
| revTo3d | 17088 | 25 | — | 0230-area.js |
| revHint | 17115 | 13 | — | 0230-area.js |
| revReady | 17130 | 7 | — | 0230-area.js |
| buildShapes | 17141 | 27 | — | 0230-area.js |
| buildShapes2d | 17168 | 1 | — | 0230-area.js |
| drawShape2d | 17171 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 17183 | 23 | — | 0230-area.js |
| areaG | 17206 | 1 | — | 0230-area.js |
| areaTyped | 17210 | 1 | — | 0230-area.js |
| areaPairChanged | 17211 | 69 | — | 0230-area.js |
| areaEdgeMoved | 17283 | 16 | — | 0230-area.js |
| findCrossings | 17303 | 52 | — | 0230-area.js |
| crossingsOver | 17358 | 12 | — | 0230-area.js |
| short | 17371 | 1 | — | 0230-area.js |
| splitRoots | 17373 | 8 | — | 0230-area.js |
| computeArea | 17384 | 12 | — | 0230-area.js |
| areaNotDrawn | 17397 | 10 | — | 0230-area.js |
| areaKey | 17408 | 4 | — | 0230-area.js |
| showAreaMode | 17412 | 7 | — | 0230-area.js |
| setAreaMode | 17419 | 11 | — | 0230-area.js |
| revealArea | 17431 | 9 | — | 0230-area.js |
| computeAreaOnly | 17441 | 95 | — | 0230-area.js |
| seriesY | 17538 | 11 | — | 0230-area.js |
| drawArea | 17549 | 88 | — | 0230-area.js |
| fmtK | 17638 | 5 | — | 0230-area.js |
| revState | 17644 | 4 | — | 0230-area.js |
| revUndoable | 17648 | 12 | — | 0230-area.js |
| revRestore | 17660 | 7 | — | 0230-area.js |
| revOpen | 17668 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17687 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17688 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17690 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17695 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17707 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17710 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17723 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17738 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17787 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17794 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17801 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17812 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17835 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17856 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17870 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17880 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17884 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 17939 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 17941 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 18087 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 18114 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 18205 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 18351 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 18383 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 18396 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 18412 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 18413 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 18415 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 18427 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 18440 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 18447 | 4 | — | 0240-solids-of-revolution.js |
| radText | 18451 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18462 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18668 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18685 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18851 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18869 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18872 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18896 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18916 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18923 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 18948 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 18961 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 19027 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 19140 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 19175 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 19188 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 19218 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 19240 | 1 | — | 0260-volume.js |
| shapeTo3d | 19242 | 7 | — | 0260-volume.js |
| buildVolume3d | 19249 | 146 | — | 0260-volume.js |
| volumeAuto | 19397 | 10 | — | 0260-volume.js |
| volumeAndSurface | 19409 | 7 | — | 0260-volume.js |
| drawSphere | 19418 | 26 | — | 0260-volume.js |
| clearVolume | 19445 | 8 | — | 0260-volume.js |
| setVolumeShade | 19455 | 15 | — | 0260-volume.js |
| solidNow | 19478 | 7 | — | 0260-volume.js |
| showSolidValues | 19485 | 17 | — | 0260-volume.js |
| solidRefresh | 19503 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19508 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19515 | 30 | — | 0260-volume.js |
| volumeSetup | 19546 | 10 | — | 0260-volume.js |
| realRegion | 19566 | 10 | — | 0260-volume.js |
| findRealRegion | 19576 | 58 | — | 0260-volume.js |
| signChanges | 19635 | 9 | — | 0260-volume.js |
| polar | 19644 | 1 | — | 0260-volume.js |
| regionExpr | 19647 | 6 | — | 0260-volume.js |
| regionNumeric | 19655 | 10 | — | 0260-volume.js |
| regionDigits | 19666 | 1 | — | 0260-volume.js |
| regionExact | 19672 | 1 | — | 0260-volume.js |
| regionIntegral | 19675 | 8 | — | 0260-volume.js |
| aboutValue | 19684 | 1 | — | 0260-volume.js |
| computeVolume | 19687 | 32 | — | 0260-volume.js |
| encOffer | 19722 | 9 | — | 0260-volume.js |
| computeSurface | 19733 | 71 | — | 0260-volume.js |
| encD | 19827 | 1 | — | 0260-volume.js |
| encGrid | 19829 | 5 | — | 0260-volume.js |
| encParts | 19835 | 22 | — | 0260-volume.js |
| encEdge | 19859 | 14 | — | 0260-volume.js |
| nearSimples | 19874 | 12 | — | 0260-volume.js |
| nearSimple | 19886 | 1 | — | 0260-volume.js |
| shiftSq | 19888 | 1 | — | 0260-volume.js |
| encValues | 19890 | 1 | — | 0260-volume.js |
| encRound | 19892 | 39 | — | 0260-volume.js |
| encRect | 19933 | 33 | — | 0260-volume.js |
| encSum | 19968 | 28 | — | 0260-volume.js |
| encNumeric | 19998 | 6 | — | 0260-volume.js |
| encText | 20005 | 12 | — | 0260-volume.js |
| encExpr | 20019 | 13 | — | 0260-volume.js |
| encIntegral | 20034 | 20 | — | 0260-volume.js |
| encRegion | 20057 | 34 | — | 0260-volume.js |
| computeEnclosed | 20092 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 20182 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 20183 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 20196 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 20208 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 20229 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 20231 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 20331 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 20404 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 20421 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 20421 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 20423 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 20431 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 20446 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 20454 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20460 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20495 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20505 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20517 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20601 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20607 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20616 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20695 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20697 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20706 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20731 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20762 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20828 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20848 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20861 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20872 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20873 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20879 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20937 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 20938 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 20938 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 20939 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 20940 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 20941 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 20942 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 20979 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 20993 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 20994 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 21000 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 21024 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 21033 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 21068 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 21075 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 21078 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 21085 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 21103 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 21110 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 21138 | 6 | — | 0290-3d-plot-1.js |
| hexRgb | 21144 | 1 | — | 0290-3d-plot-1.js |
| build3d | 21145 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 21335 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 21348 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 21398 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 21406 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 21422 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21456 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21474 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21475 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21482 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21488 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21500 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21505 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21520 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21539 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21560 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21610 | 10 | — | 0290-3d-plot-1.js |
| labText | 21621 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21624 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21625 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21636 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21651 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21656 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21675 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21690 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21719 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21721 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21723 | 1 | — | 0290-3d-plot-1.js |
| digits | 21725 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21735 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21739 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21746 | 29 | — | 0290-3d-plot-1.js |
| digText | 21776 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21785 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21787 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21789 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21793 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21805 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21885 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21894 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21910 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21917 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 22090 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 22117 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 22146 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 22167 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 22179 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 22192 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 22205 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 22263 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 22266 | 12 | — | 0290-3d-plot-1.js |
| specRims | 22295 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 22373 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 22404 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 22445 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22490 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22497 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22503 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22512 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22517 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22523 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22524 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22525 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22529 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22530 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22531 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22539 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22591 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22615 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22672 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22702 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22735 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22759 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22766 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22825 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22832 | 177 | — | 0300-3d-plot-2.js |
| matLook | 23043 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 23062 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 23105 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 23108 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 23109 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 23111 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 23115 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 23121 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 23236 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 23285 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 23305 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 23440 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23453 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23510 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23631 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23796 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23839 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 24040 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 24061 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 24063 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 24074 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 24093 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 24124 | 1 | — | 0310-3d-plot-3.js |
| pp | 24126 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 24129 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 24136 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 24146 | 5 | — | 0310-3d-plot-3.js |
| earClip | 24153 | 32 | — | 0310-3d-plot-3.js |
| revolve | 24191 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 24231 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 24239 | 5 | — | 0310-3d-plot-3.js |
| extrude | 24246 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 24276 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 24278 | 5 | — | 0310-3d-plot-3.js |
| headPts | 24285 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 24302 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 24316 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 24391 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24506 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24576 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24605 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24658 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24683 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24742 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24754 | 251 | — | 0310-3d-plot-3.js |
| modelData | 25006 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 25010 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25797 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25810 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25831 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25862 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 26082 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 26083 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 26085 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 26094 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 26095 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 26097 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 26100 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 26101 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 26107 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 26118 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 26119 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 26132 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 26165 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 26179 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 26199 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 26222 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 26246 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 26266 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 26283 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 26288 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 26294 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 26308 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 26309 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 26334 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 26360 | 11 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 26374 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 26398 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 26411 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 26438 | 534 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 26982 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 26988 | 1 | — | 0340-solid-from-a-profile.js |
| pfRises | 26992 | 1 | — | 0340-solid-from-a-profile.js |
| pfDec | 26993 | 1 | — | 0340-solid-from-a-profile.js |
| pfFrom | 26994 | 5 | — | 0340-solid-from-a-profile.js |
| pfPoints | 27000 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 27019 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 27077 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 27081 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 27087 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 27095 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 27108 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 27313 | 50 | sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 27370 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 27373 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 27376 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 27377 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 27378 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 27404 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 27411 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 27423 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 27432 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 27452 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27475 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27481 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27485 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27504 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27542 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27586 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27620 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27622 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27623 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27629 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27631 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27643 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27656 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27668 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27679 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27698 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27711 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27733 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27740 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27752 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27757 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27802 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27830 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27845 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27893 | 247 | — | 0370-volume-from-measured-values.js |
| showSphere | 28141 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 28166 | 14 | — | 0380-user-definitions.js |
| noteNames | 28181 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 28200 | 8 | — | 0380-user-definitions.js |
| noArgument | 28209 | 1 | — | 0380-user-definitions.js |
| savedForm | 28211 | 5 | — | 0380-user-definitions.js |
| defineAgain | 28216 | 30 | — | 0380-user-definitions.js |
| renameDef | 28250 | 9 | — | 0380-user-definitions.js |
| keepSaved | 28261 | 5 | — | 0380-user-definitions.js |
| defsNow | 28309 | 4 | — | 0380-user-definitions.js |
| definitionBack | 28315 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 28331 | 1 | — | 0380-user-definitions.js |
| openDefs | 28332 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 28487 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 28495 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 28514 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28542 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28553 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28554 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 28566 | 6 | — | 0400-history-search-selection.js |
| closeHistSearch | 28573 | 7 | histQuery | 0400-history-search-selection.js |
| filterSoon | 28582 | 4 | — | 0400-history-search-selection.js |
| filterHistory | 28586 | 27 | — | 0400-history-search-selection.js |
| openHistSelect | 28632 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28653 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28665 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28678 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28691 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28692 | 28 | — | 0400-history-search-selection.js |
| selKey | 28725 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28726 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28750 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28775 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28783 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28812 | 6 | — | 0400-history-search-selection.js |
| sameUnit | 28819 | 12 | — | 0400-history-search-selection.js |
| numbersOf | 28833 | 15 | — | 0400-history-search-selection.js |
| selMore | 28848 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 28921 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28926 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 28938 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 28939 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 28955 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 28964 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 29001 | 12 | — | 0410-memory-keys.js |
| memDecimal | 29015 | 7 | — | 0410-memory-keys.js |
| showMemory | 29022 | 12 | — | 0410-memory-keys.js |
| memOp | 29040 | 19 | memory | 0410-memory-keys.js |
| unitNow | 29060 | 1 | — | 0410-memory-keys.js |
| memRecall | 29069 | 3 | — | 0410-memory-keys.js |
| memAdd | 29074 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_24 | 29146 | 17 | — | 0420-what-is-new.js |
| NEWS_231 | 29164 | 15 | — | 0420-what-is-new.js |
| NEWS_23 | 29179 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 29196 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 29201 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 29218 | 9 | — | 0420-what-is-new.js |
| newsOlder | 29228 | 5 | — | 0420-what-is-new.js |
| CARDS | 29235 | 8 | — | 0420-what-is-new.js |
| tryTextbook | 29244 | 5 | — | 0420-what-is-new.js |
| closeNews | 29251 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 29252 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 29296 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 29319 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 29320 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 29323 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 29334 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 29336 | 4 | — | 0430-display-digits-per-screen.js |
| deviceRegion | 29364 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 29370 | 7 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 29378 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 29383 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 29392 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 29442 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 29444 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 29460 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 29470 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 29480 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 29488 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 29490 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 29511 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 29533 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 29551 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 29560 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 29577 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 29580 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 29586 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 29595 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 29605 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 29616 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29641 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29645 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29652 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29673 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29674 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29688 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29694 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29700 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29715 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29819 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29826 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 29854 | 4 | — | 0440-everyday-calculations.js |
| readBox | 29860 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 29869 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 29876 | 4 | — | 0440-everyday-calculations.js |
| monthsOf | 29883 | 1 | — | 0440-everyday-calculations.js |
| decOf | 29889 | 3 | — | 0440-everyday-calculations.js |
| decShown | 29894 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 29899 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 29900 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 29901 | 7 | — | 0440-everyday-calculations.js |
| numBox | 29910 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 29915 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 29926 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 29933 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 29957 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 29960 | 12 | — | 0440-everyday-calculations.js |
| notNumber | 29974 | 1 | — | 0440-everyday-calculations.js |
| oddBox | 29975 | 4 | — | 0440-everyday-calculations.js |
| toolSaved | 29984 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 30015 | 1 | — | 0440-everyday-calculations.js |
| taxRates | 30025 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 30030 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 30033 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 30036 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 30040 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 30051 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 30070 | 223 | — | 0440-everyday-calculations.js |
| showTable | 30295 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 30312 | 1 | — | 0440-everyday-calculations.js |
| csvText | 30314 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 30322 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 30326 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 30333 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 30342 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 30349 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 30356 | 14 | — | 0440-everyday-calculations.js |
| ROUNDING | 30379 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 30380 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 30384 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 30396 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 30410 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 30472 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 30505 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 30592 | 13 | — | 0440-everyday-calculations.js |
| moneyExamples | 30609 | 4 | — | 0440-everyday-calculations.js |
| amountSaid | 30614 | 6 | — | 0440-everyday-calculations.js |
| openSplitTool | 30620 | 33 | — | 0440-everyday-calculations.js |
| fxOf | 30658 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 30660 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30662 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30665 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30672 | 1 | — | 0440-everyday-calculations.js |
| grown | 30675 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30677 | 77 | — | 0440-everyday-calculations.js |
| yearLabel | 30757 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30759 | 34 | — | 0440-everyday-calculations.js |
| investLine | 30799 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 30806 | 1 | — | 0445-everyday-calculations-2.js |
| money | 30808 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 30809 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 30811 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 30811 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 30813 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 30815 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 30818 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 30822 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 30822 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 30824 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 30825 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 30826 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 30828 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 30830 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 30843 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 30847 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 30848 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 30852 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 30911 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 30921 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 30931 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 31029 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 31103 | 49 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 31154 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 31231 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 31275 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 31285 | 58 | — | 0445-everyday-calculations-2.js |
| eraOf | 31347 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 31354 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 31356 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 31376 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 31377 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 31378 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 31380 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 31383 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 31384 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 31430 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 31445 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 31449 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 31455 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 31461 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 31508 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 31524 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 31526 | 5 | — | 0460-statistics-1.js |
| statNum | 31532 | 12 | — | 0460-statistics-1.js |
| statNumAll | 31547 | 5 | — | 0460-statistics-1.js |
| statVal | 31556 | 4 | — | 0460-statistics-1.js |
| statPlain | 31568 | 3 | — | 0460-statistics-1.js |
| statTextTo | 31579 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 31591 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 31603 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 31616 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 31623 | 4 | — | 0460-statistics-1.js |
| statMedian | 31633 | 1 | — | 0460-statistics-1.js |
| statSum | 31637 | 5 | — | 0460-statistics-1.js |
| statDevs | 31644 | 4 | — | 0460-statistics-1.js |
| statOne | 31649 | 17 | — | 0460-statistics-1.js |
| allSame | 31669 | 1 | — | 0460-statistics-1.js |
| statLine | 31672 | 17 | — | 0460-statistics-1.js |
| statR2 | 31691 | 10 | — | 0460-statistics-1.js |
| statModels | 31702 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 31819 | 5 | — | 0460-statistics-1.js |
| noteAmount | 31833 | 1 | — | 0460-statistics-1.js |
| notePut | 31834 | 1 | — | 0460-statistics-1.js |
| noteSum | 31835 | 1 | — | 0460-statistics-1.js |
| cellPut | 31838 | 1 | — | 0460-statistics-1.js |
| cellSum | 31839 | 1 | — | 0460-statistics-1.js |
| noteExpand | 31840 | 21 | — | 0460-statistics-1.js |
| slipKey | 31889 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 31891 | 155 | — | 0460-statistics-1.js |
| importDecode | 32063 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 32081 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 32102 | 7 | — | 0460-statistics-1.js |
| importParse | 32110 | 33 | — | 0460-statistics-1.js |
| importFailText | 32143 | 12 | — | 0460-statistics-1.js |
| messageSheet | 32157 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 32172 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 32248 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 32272 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 32278 | 2 | — | 0460-statistics-1.js |
| noteWord | 32282 | 1 | — | 0460-statistics-1.js |
| noteUses | 32284 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 32298 | 708 | statImport | 0460-statistics-1.js |
| statLgamma | 33011 | 9 | — | 0470-statistics-2.js |
| DISTS | 33021 | 7 | — | 0470-statistics-2.js |
| distCheck | 33030 | 7 | — | 0470-statistics-2.js |
| distPdf | 33038 | 14 | — | 0470-statistics-2.js |
| distMoments | 33073 | 7 | — | 0470-statistics-2.js |
| distRange | 33080 | 8 | — | 0470-statistics-2.js |
| distExpr | 33094 | 14 | — | 0470-statistics-2.js |
| chisqQuantile | 33109 | 12 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 33129 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 33172 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 33200 | 15 | — | 0470-statistics-2.js |
| niceTicks | 33216 | 8 | — | 0470-statistics-2.js |
| tickNum | 33224 | 1 | — | 0470-statistics-2.js |
| binStep | 33228 | 10 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 33239 | 1 | — | 0470-statistics-2.js |
| fitLocked | 33241 | 1 | — | 0470-statistics-2.js |
| statsNow | 33247 | 1 | — | 0470-statistics-2.js |
| statsWith | 33254 | 7 | — | 0470-statistics-2.js |
| statOneDec | 33266 | 20 | — | 0470-statistics-2.js |
| statSqrt | 33289 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 33303 | 750 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 34057 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 34063 | 5 | — | 0470-statistics-2.js |
| unitKind | 34081 | 1 | — | 0470-statistics-2.js |
| convUnits | 34084 | 1 | — | 0470-statistics-2.js |
| unitShort | 34086 | 1 | — | 0470-statistics-2.js |
| unitName | 34088 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 34090 | 1 | — | 0470-statistics-2.js |
| unitKindName | 34091 | 1 | — | 0470-statistics-2.js |
| unitGroup | 34093 | 1 | — | 0470-statistics-2.js |
| unitBeside | 34095 | 4 | — | 0470-statistics-2.js |
| plainText | 34105 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 34107 | 6 | — | 0470-statistics-2.js |
| currencySign | 34114 | 6 | — | 0470-statistics-2.js |
| currencyOtherSigns | 34121 | 5 | — | 0470-statistics-2.js |
| unitFlag | 34127 | 1 | — | 0470-statistics-2.js |
| usualUnits | 34129 | 2 | — | 0470-statistics-2.js |
| lastUnits | 34132 | 1 | — | 0470-statistics-2.js |
| unitParts | 34134 | 13 | — | 0470-statistics-2.js |
| unitWords | 34148 | 1 | — | 0470-statistics-2.js |
| unitFind | 34150 | 21 | — | 0470-statistics-2.js |
| pickUnit | 34172 | 33 | — | 0470-statistics-2.js |
| openConverter | 34207 | 5 | — | 0470-statistics-2.js |
| convertPane | 34219 | 6 | — | 0470-statistics-2.js |
| buildConverter | 34226 | 260 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolMatches | 34690 | 7 | — | 0480-tools-1.js |
| toolTexts | 34702 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 34715 | 1 | — | 0480-tools-1.js |
| loadIT0 | 34724 | 4 | — | 0480-tools-1.js |
| toolMoment | 34733 | 1 | — | 0480-tools-1.js |
| toolCopy | 34734 | 1 | — | 0480-tools-1.js |
| toolKeep | 34735 | 1 | — | 0480-tools-1.js |
| toolMemo | 34737 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 34738 | 1 | — | 0480-tools-1.js |
| itApi | 34739 | 8 | — | 0480-tools-1.js |
| loadCAD | 34748 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 34754 | 4 | — | 0480-tools-1.js |
| cadApi | 34758 | 12 | — | 0480-tools-1.js |
| openCAD | 34770 | 4 | — | 0480-tools-1.js |
| pickCad | 34776 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 34801 | 8 | — | 0480-tools-1.js |
| cadArrived | 34809 | 26 | — | 0480-tools-1.js |
| loadAR | 34836 | 1 | — | 0480-tools-1.js |
| loadAR0 | 34839 | 4 | — | 0480-tools-1.js |
| arApi | 34845 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 34852 | 3 | — | 0480-tools-1.js |
| loadTech | 34858 | 4 | — | 0480-tools-1.js |
| jsonOf | 34862 | 1 | — | 0480-tools-1.js |
| techApi | 34863 | 23 | — | 0480-tools-1.js |
| openTech | 34886 | 3 | — | 0480-tools-1.js |
| openToolLine | 34890 | 1 | — | 0480-tools-1.js |
| itKindOf | 34895 | 17 | — | 0480-tools-1.js |
| itWork | 34912 | 4 | — | 0480-tools-1.js |
| itPreview | 34917 | 8 | — | 0480-tools-1.js |
| itCommit | 34926 | 13 | — | 0480-tools-1.js |
| updateItBand | 34942 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 34958 | 3 | — | 0480-tools-1.js |
| useTool | 34961 | 12 | — | 0480-tools-1.js |
| toolRow | 34973 | 5 | — | 0480-tools-1.js |
| openTools | 34979 | 59 | — | 0480-tools-1.js |
| PH_CATS | 35047 | 2 | — | 0480-tools-1.js |
| PV | 35050 | 23 | — | 0480-tools-1.js |
| PHYS | 35075 | 146 | — | 0480-tools-1.js |
| typedSig | 35223 | 8 | — | 0480-tools-1.js |
| sigRound | 35235 | 17 | — | 0480-tools-1.js |
| unitShow | 35253 | 1 | — | 0480-tools-1.js |
| supNum | 35254 | 1 | — | 0480-tools-1.js |
| unitDim | 35257 | 8 | — | 0480-tools-1.js |
| closedExpr | 35268 | 1 | — | 0480-tools-1.js |
| physValue | 35269 | 16 | — | 0480-tools-1.js |
| physParse | 35286 | 6 | — | 0480-tools-1.js |
| physAsk | 35305 | 1 | — | 0480-tools-1.js |
| physGate | 35307 | 25 | — | 0480-tools-1.js |
| physSolve | 35332 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 35384 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 35581 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 35582 | 1 | — | 0480-tools-1.js |
| prRng | 35585 | 5 | — | 0480-tools-1.js |
| prGcd | 35590 | 1 | — | 0480-tools-1.js |
| prQ | 35591 | 1 | — | 0480-tools-1.js |
| prQtext | 35592 | 1 | — | 0480-tools-1.js |
| prPoly | 35595 | 9 | — | 0480-tools-1.js |
| prMake | 35605 | 75 | — | 0480-tools-1.js |
| prSteps | 35681 | 1 | — | 0480-tools-1.js |
| prAsk | 35682 | 6 | — | 0480-tools-1.js |
| prAnswer | 35689 | 8 | — | 0480-tools-1.js |
| prParts | 35698 | 7 | — | 0480-tools-1.js |
| prJudge | 35706 | 23 | — | 0480-tools-1.js |
| prHint | 35730 | 11 | — | 0480-tools-1.js |
| prRedo | 35741 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 35742 | 1 | — | 0480-tools-1.js |
| prRedoDel | 35743 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 35747 | 2 | — | 0480-tools-1.js |
| prIsIT | 35749 | 1 | — | 0480-tools-1.js |
| prSub | 35750 | 1 | — | 0480-tools-1.js |
| prGroup4 | 35751 | 1 | — | 0480-tools-1.js |
| prMakeIT | 35752 | 76 | — | 0480-tools-1.js |
| prAskIT | 35828 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 35854 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 35866 | 18 | — | 0480-tools-1.js |
| prHintIT | 35885 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 35913 | 32 | — | 0480-tools-1.js |
| itGoName | 36061 | 6 | — | 0490-tools-2.js |
| itGo | 36067 | 4 | — | 0490-tools-2.js |
| itIndexInto | 36072 | 23 | — | 0490-tools-2.js |
| openITIndex | 36095 | 12 | — | 0490-tools-2.js |
| prPrintPage | 36109 | 13 | — | 0490-tools-2.js |
| prPrint | 36122 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 36132 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 36242 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 36326 | 1 | — | 0490-tools-2.js |
| cardOf | 36335 | 1 | — | 0490-tools-2.js |
| levelName | 36336 | 1 | — | 0490-tools-2.js |
| openLearn | 36337 | 31 | — | 0490-tools-2.js |
| cardGraph | 36369 | 37 | — | 0490-tools-2.js |
| cardExample | 36410 | 18 | — | 0490-tools-2.js |
| cardSection | 36428 | 1 | — | 0490-tools-2.js |
| symLearned | 36445 | 1 | — | 0490-tools-2.js |
| symDictInto | 36446 | 25 | — | 0490-tools-2.js |
| symExample | 36475 | 7 | — | 0490-tools-2.js |
| symSlider | 36483 | 28 | — | 0490-tools-2.js |
| openSymCard | 36512 | 25 | — | 0490-tools-2.js |
| openSymPractice | 36539 | 33 | — | 0490-tools-2.js |
| openCard | 36573 | 35 | — | 0490-tools-2.js |
| autoArgs | 36609 | 1 | — | 0490-tools-2.js |
| openAutoCard | 36610 | 27 | — | 0490-tools-2.js |
| keyWhere | 36641 | 8 | — | 0490-tools-2.js |
| howShown | 36649 | 1 | — | 0490-tools-2.js |
| howGo | 36650 | 1 | — | 0490-tools-2.js |
| howRow | 36651 | 9 | — | 0490-tools-2.js |
| cardForLine | 36661 | 24 | — | 0490-tools-2.js |
| cardKeys | 36686 | 1 | — | 0490-tools-2.js |
| cardHow | 36691 | 7 | — | 0490-tools-2.js |
| lsE | 36699 | 1 | — | 0490-tools-2.js |
| lsS | 36700 | 1 | — | 0490-tools-2.js |
| ownText | 36702 | 1 | — | 0490-tools-2.js |
| lessonFill | 36713 | 10 | — | 0490-tools-2.js |
| prHow | 36725 | 1 | — | 0490-tools-2.js |
| unitSheet | 36728 | 10 | — | 0490-tools-2.js |
| newestLine | 36741 | 1 | — | 0490-tools-2.js |
| openToolId | 36742 | 1 | — | 0490-tools-2.js |
| open3dTry | 36744 | 7 | — | 0490-tools-2.js |
| needLine | 36751 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 36752 | 36 | — | 0490-tools-2.js |
| openAppCard | 36788 | 9 | — | 0490-tools-2.js |
| ownFormulas | 36807 | 4 | — | 0490-tools-2.js |
| openAreaTool | 36812 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 36820 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 36832 | 8 | — | 0500-lists.js |
| openLists | 36840 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 36864 | 2 | — | 0510-result-actions.js |
| copyActs | 36866 | 1 | — | 0510-result-actions.js |
| valueSheet | 36867 | 6 | — | 0510-result-actions.js |
| resultSheet | 36881 | 11 | — | 0510-result-actions.js |
| shownToEngine | 36894 | 7 | — | 0510-result-actions.js |
| keepResult | 36909 | 8 | — | 0510-result-actions.js |
| keepResultLine | 36919 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 37095 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 37303 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 37345 | 1 | — | 0520-settings.js |
| updateChips | 37346 | 12 | — | 0520-settings.js |
| fitBar | 37366 | 6 | — | 0520-settings.js |
| fitEntry | 37391 | 31 | — | 0520-settings.js |
| fieldInSight | 37424 | 6 | — | 0520-settings.js |
| setPrecisionNow | 37434 | 10 | — | 0520-settings.js |
| precisionOther | 37445 | 6 | — | 0520-settings.js |
| cycle | 37451 | 7 | — | 0520-settings.js |
| quickNow | 37462 | 1 | — | 0520-settings.js |
| quickSheet | 37463 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 37485 | 6 | — | 0520-settings.js |
| saveSettings | 37496 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 37514 | 5 | — | 0530-about.js |
| shareApp | 37520 | 6 | — | 0530-about.js |
| sendFeedback | 37528 | 9 | — | 0530-about.js |
| openAbout | 37537 | 53 | — | 0530-about.js |
| loadLicenses | 37591 | 10 | — | 0530-about.js |
| openLicenses | 37601 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 37630 | 1 | — | 0540-pro.js |
| proPrompt | 37636 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 37673 | 5 | — | 0540-pro.js |
| openTerms | 37681 | 1 | — | 0540-pro.js |
| cautionLine | 37687 | 4 | — | 0540-pro.js |
| joinSentences | 37692 | 4 | — | 0540-pro.js |
| PRO_FIXED | 37697 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 37709 | 1 | — | 0540-pro.js |
| PRO_LINE | 37711 | 24 | — | 0540-pro.js |
| PRO_INFO | 37736 | 32 | — | 0540-pro.js |
| proFeatures | 37772 | 7 | — | 0540-pro.js |
| proIco | 37802 | 6 | — | 0540-pro.js |
| freeFeatures | 37809 | 6 | — | 0540-pro.js |
| openPro | 37815 | 7 | — | 0540-pro.js |
| proStrip | 37826 | 18 | — | 0540-pro.js |
| fillPro | 37844 | 78 | — | 0540-pro.js |
| buyPro | 37922 | 4 | — | 0540-pro.js |
| restorePro | 37926 | 5 | — | 0540-pro.js |
| proChanged | 37932 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 37948 | 30 | — | 0550-export.js |
| plainNumber | 37983 | 4 | — | 0550-export.js |
| clearHistImport | 37995 | 4 | histImport | 0550-export.js |
| importHistory | 37999 | 6 | histImport | 0550-export.js |
| csvContext | 38020 | 6 | — | 0550-export.js |
| readContext | 38026 | 13 | — | 0550-export.js |
| mapSnapshot | 38039 | 1 | — | 0550-export.js |
| fitFormOk | 38044 | 1 | — | 0550-export.js |
| histArith | 38045 | 1 | — | 0550-export.js |
| histValueOk | 38046 | 1 | — | 0550-export.js |
| saysExact | 38049 | 1 | — | 0550-export.js |
| keptValueOk | 38050 | 1 | — | 0550-export.js |
| histDec | 38058 | 1 | — | 0550-export.js |
| histKindCell | 38066 | 1 | — | 0550-export.js |
| histValueCell | 38074 | 1 | — | 0550-export.js |
| histSolFits | 38077 | 9 | — | 0550-export.js |
| histValueFits | 38089 | 21 | — | 0550-export.js |
| histToolFromFile | 38114 | 15 | — | 0550-export.js |
| exprForm | 38133 | 1 | — | 0550-export.js |
| histKeyExpr | 38134 | 1 | — | 0550-export.js |
| histFromComma | 38136 | 7 | — | 0550-export.js |
| histFromFile | 38147 | 6 | — | 0550-export.js |
| histExprFromFile | 38156 | 4 | — | 0550-export.js |
| histMinute | 38162 | 1 | — | 0550-export.js |
| histFileSame | 38175 | 23 | — | 0550-export.js |
| histAnswerKey | 38201 | 6 | — | 0550-export.js |
| histSameLine | 38210 | 2 | — | 0550-export.js |
| renumberRead | 38216 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 38231 | 6 | — | 0550-export.js |
| parseHistoryFile | 38238 | 98 | — | 0550-export.js |
| histCsvKey | 38361 | 1 | — | 0550-export.js |
| readHistoryFile | 38370 | 85 | histPinned | 0550-export.js |
| historyFileText | 38459 | 1 | — | 0550-export.js |
| exportHistory | 38462 | 18 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 38486 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 38491 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 38499 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 38509 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 38515 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 38524 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 38542 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 38572 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 38595 | 7 | — | 0560-quick-ways-into-the.js |
| saveText | 38607 | 11 | savingWhat | 0560-quick-ways-into-the.js |
| fileSaved | 38618 | 15 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 38659 | 7 | — | 0570-back-pause.js |
| resetKeys | 38670 | 5 | — | 0570-back-pause.js |
| resetSheet | 38675 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 38700 | 12 | — | 0570-back-pause.js |
| undoReady | 38714 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 38718 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 38720 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 38723 | 7 | — | 0570-back-pause.js |
| resetAll | 38730 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 38760 | 5 | — | 0570-back-pause.js |
| putBackDefs | 38769 | 23 | — | 0570-back-pause.js |
| defsOf | 38792 | 1 | — | 0570-back-pause.js |
| namesGone | 38794 | 10 | — | 0570-back-pause.js |
| putBackLater | 38807 | 7 | — | 0570-back-pause.js |
| lostSheet | 38816 | 10 | — | 0570-back-pause.js |
| resetUndo | 38826 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 38887 | 7 | — | 0570-back-pause.js |
| backupPartOf | 38896 | 4 | — | 0570-back-pause.js |
| plainObj | 38900 | 1 | — | 0570-back-pause.js |
| keptInner | 38902 | 1 | — | 0570-back-pause.js |
| nameOk | 38904 | 1 | — | 0570-back-pause.js |
| textOk | 38905 | 1 | — | 0570-back-pause.js |
| defVarOk | 38906 | 1 | — | 0570-back-pause.js |
| defFuncOk | 38907 | 1 | — | 0570-back-pause.js |
| symIdsOk | 38910 | 2 | — | 0570-back-pause.js |
| backupValue | 38913 | 57 | — | 0570-back-pause.js |
| backupCheck | 38973 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 39022 | 4 | — | 0570-back-pause.js |
| utf8Size | 39047 | 10 | — | 0570-back-pause.js |
| megabytes | 39057 | 1 | — | 0570-back-pause.js |
| groupedInt | 39058 | 1 | — | 0570-back-pause.js |
| backupOver | 39060 | 35 | — | 0570-back-pause.js |
| backupData | 39096 | 24 | — | 0570-back-pause.js |
| backupExport | 39120 | 31 | — | 0570-back-pause.js |
| backupSaved | 39152 | 12 | — | 0570-back-pause.js |
| backupImportPick | 39166 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 39184 | 13 | — | 0570-back-pause.js |
| backupArrived | 39198 | 7 | — | 0570-back-pause.js |
| backupSheet | 39206 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 39236 | 1 | — | 0570-back-pause.js |
| defineEach | 39238 | 13 | — | 0570-back-pause.js |
| backupApply | 39251 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 39302 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 39303 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 39336 | 3 | — | 0580-boot.js |
| activeSkin | 39339 | 1 | — | 0580-boot.js |
| skinFace | 39341 | 6 | — | 0580-boot.js |
| openSettingAt | 39348 | 8 | — | 0580-boot.js |
| openThemes | 39357 | 5 | — | 0580-boot.js |
| closeSkinTip | 39367 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 39368 | 21 | skinTip | 0580-boot.js |
| tellBars | 39392 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 39402 | 7 | — | 0580-boot.js |
| addKeyHint | 39410 | 4 | — | 0580-boot.js |
| syncKeyHints | 39414 | 6 | — | 0580-boot.js |
| fitKeyHints | 39422 | 13 | — | 0580-boot.js |
| applyTheme | 39436 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 39467 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 39492 | 18 | — | 0580-boot.js |
| chooseLanguage | 39513 | 5 | — | 0580-boot.js |
| langAutoLabel | 39519 | 5 | — | 0580-boot.js |
| langAutoNote | 39524 | 1 | — | 0580-boot.js |
| setLanguage | 39525 | 27 | — | 0580-boot.js |
| laterScript | 39581 | 23 | — | 0580-boot.js |
| holdTaps | 39606 | 18 | — | 0580-boot.js |
| readKatex | 39625 | 19 | — | 0580-boot.js |
| wordsMoved | 39648 | 7 | — | 0580-boot.js |
| afterStart | 39655 | 1 | — | 0580-boot.js |
| boot | 39656 | 36 | — | 0580-boot.js |
| startEngine | 39694 | 1 | engineTry | 0580-boot.js |
| tryEngine | 39696 | 47 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
| bootInTwo | 39743 | 7 | — | 0580-boot.js |
