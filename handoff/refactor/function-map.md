# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 39,749、ページの関数の一番上の関数 1,827、共有の変数（let）121。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 24996 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 33275 | 750 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 32270 | 708 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 26416 | 534 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5983 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 34198 | 260 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| modelOverlay | 24740 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 27871 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 30048 | 223 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 15063 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 37063 | 208 | settings | 0520-settings.js |
| curveSolidShape | 18448 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 27086 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23825 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9942 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 21131 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 35352 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22818 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21903 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18671 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 12444 | 161 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| liquidMesh | 23617 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 31863 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 28310 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 19235 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 35047 | 146 | tools | 0480-tools-1.js |
| revShells | 17927 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 18191 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5281 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15767 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12614 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1955 | 8 | 10 | addToolLine, commitWork, keepResultLine, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2952 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| histNo | 1776 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11682 | 41 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1962 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2455 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 28491 | 5 | 3 | autoUpdateRates, openRates, tryEngine |
| olderLeft | 9077 | 4 | 3 | commitWork, drawOlder, renderHistory |
| selLast | 28609 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 32142 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1959 | 60 | 2 | keepLine, releaseKept |
| histSel | 1936 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1964 | 8 | 2 | liveCell, liveCellOff |
| page | 2246 | 8 | 2 | setPage, settingsChanged |
| sugData | 13804 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1938 | 5 | 2 | memAdd, memOp |
| backupTip | 39274 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1936 | 4 | 2 | closeNews, showNews |
| fromBand | 1965 | 4 | 2 | hideFromBand, showFromBand |
| committing | 5905 | 4 | 2 | commit, commitWork |
| stopping | 5905 | 4 | 2 | commit, commitWork |
| ansLater | 584 | 3 | 2 | ansAgain, ansBack |
| skinTip | 39339 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 352 | 2 | 2 | hideToast, toast |
| liveComposing | 1964 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 2035 | 2 | 2 | autoFold, foldKeys |
| refitT | 917 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 1003 | 1 | 2 | openSettings, saveSettings |
| previewAgain | 3747 | 1 | 2 | runPreview, stopPreview |
| commitWaiting | 5905 | 1 | 2 | commitWork, tryEngine |
| nextOpts | 13125 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13804 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 37960 | 1 | 2 | clearHistImport, importHistory |
| savingWhat | 38579 | 1 | 2 | fileSaved, saveText |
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
| digitsSeen | 29457 | 4 | 1 | digitsMark |
| histQuery | 1936 | 3 | 1 | closeHistSearch |
| histReveal | 1968 | 3 | 1 | revealHistLine |
| pinch | 2095 | 3 | 1 | bindPinch |
| engineName | 37472 | 3 | 1 | tryEngine |
| ansFromPage | 594 | 2 | 1 | setAnsFromPage |
| progEl | 2627 | 2 | 1 | progBand |
| rpnEl | 2827 | 2 | 1 | rpnPaint |
| previewTimer | 3747 | 2 | 1 | exprChanged |
| busyTimer | 5905 | 2 | 1 | commitWork |
| flashTimer | 6276 | 2 | 1 | flashRecorded |
| iRad | 16181 | 2 | 1 | computeCurveSolid |
| engineError | 37472 | 2 | 1 | tryEngine |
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
| staleNote | 12263 | 1 | — | 0150-a-line-of-the.js |
| goneMessage | 12264 | 1 | — | 0150-a-line-of-the.js |
| giveLine | 12270 | 16 | — | 0150-a-line-of-the.js |
| giveNames | 12287 | 6 | — | 0150-a-line-of-the.js |
| namesBack | 12294 | 7 | — | 0150-a-line-of-the.js |
| editDependents | 12305 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 12313 | 25 | — | 0150-a-line-of-the.js |
| isAnsNow | 12341 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 12343 | 14 | — | 0150-a-line-of-the.js |
| redrawEntries | 12357 | 11 | — | 0150-a-line-of-the.js |
| revealHistLine | 12372 | 32 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12405 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12419 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12426 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12427 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12439 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12444 | 161 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12606 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12616 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12634 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12643 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12664 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12670 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12691 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12697 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12707 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12722 | 25 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12755 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12760 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12799 | 12 | — | 0150-a-line-of-the.js |
| sheetName | 12827 | 4 | — | 0150-a-line-of-the.js |
| layers | 12831 | 17 | — | 0150-a-line-of-the.js |
| panel | 12850 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12895 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12970 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 13001 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 13018 | 50 | — | 0150-a-line-of-the.js |
| openRates | 13069 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 13099 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 13126 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 13131 | 14 | — | 0160-examples.js |
| runStarter | 13145 | 6 | nextOpts | 0160-examples.js |
| inRadians | 13155 | 1 | — | 0160-examples.js |
| useExample | 13297 | 4 | — | 0160-examples.js |
| openExamples | 13301 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 13337 | 8 | — | 0170-catalogs.js |
| readCatalog | 13352 | 33 | — | 0170-catalogs.js |
| addPrefixed | 13418 | 8 | — | 0170-catalogs.js |
| addCurrencies | 13426 | 7 | — | 0170-catalogs.js |
| catName | 13474 | 1 | — | 0170-catalogs.js |
| openCatalog | 13644 | 67 | — | 0170-catalogs.js |
| localName | 13716 | 8 | — | 0170-catalogs.js |
| catalogRow | 13724 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13764 | 6 | — | 0170-catalogs.js |
| argSep | 13772 | 1 | — | 0170-catalogs.js |
| syntaxText | 13773 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13784 | 4 | — | 0170-catalogs.js |
| useItem | 13788 | 5 | — | 0170-catalogs.js |
| unitText | 13831 | 5 | — | 0170-catalogs.js |
| loadSugData | 13836 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13843 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13871 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13887 | 15 | — | 0170-catalogs.js |
| unitsIn | 13904 | 14 | — | 0170-catalogs.js |
| unitNote | 13918 | 1 | — | 0170-catalogs.js |
| conversionChips | 13958 | 13 | — | 0170-catalogs.js |
| nameChips | 13973 | 40 | — | 0170-catalogs.js |
| unitCategory | 14014 | 4 | — | 0170-catalogs.js |
| showSuggest | 14018 | 11 | — | 0170-catalogs.js |
| applySuggest | 14030 | 21 | — | 0170-catalogs.js |
| ARG_WORDS | 14056 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 14098 | 62 | — | 0170-catalogs.js |
| argContext | 14166 | 18 | — | 0170-catalogs.js |
| updateArgHint | 14184 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 14221 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 14253 | 1 | — | 0180-plot.js |
| topParts | 14255 | 12 | — | 0180-plot.js |
| topEquals | 14268 | 9 | — | 0180-plot.js |
| polarText | 14278 | 1 | — | 0180-plot.js |
| lineItems | 14280 | 28 | — | 0180-plot.js |
| equal2dKey | 14312 | 1 | — | 0180-plot.js |
| equal2dFor | 14313 | 9 | — | 0180-plot.js |
| plotItems | 14322 | 7 | — | 0180-plot.js |
| itemDefines | 14332 | 1 | — | 0180-plot.js |
| boxKind | 14347 | 1 | — | 0180-plot.js |
| tRange | 14349 | 1 | — | 0180-plot.js |
| sampleCurve | 14351 | 28 | — | 0180-plot.js |
| marchCells | 14381 | 48 | — | 0180-plot.js |
| gridAxis | 14429 | 1 | — | 0180-plot.js |
| computeImplicit | 14431 | 50 | — | 0180-plot.js |
| implicitWindow | 14482 | 8 | — | 0180-plot.js |
| shownExpr | 14493 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14505 | 1 | — | 0190-sliders.js |
| fkLetters | 14508 | 4 | — | 0190-sliders.js |
| sliderLetters | 14512 | 10 | — | 0190-sliders.js |
| withSliders | 14523 | 4 | — | 0190-sliders.js |
| sliderOf | 14530 | 9 | — | 0190-sliders.js |
| sliderSet | 14539 | 5 | — | 0190-sliders.js |
| sliderValues | 14544 | 5 | — | 0190-sliders.js |
| sliderShown | 14549 | 1 | — | 0190-sliders.js |
| sliderBox | 14552 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14680 | 22 | — | 0190-sliders.js |
| sliderGif | 14704 | 39 | — | 0190-sliders.js |
| frameWithBand | 14744 | 12 | — | 0190-sliders.js |
| closedCurve | 14758 | 6 | — | 0190-sliders.js |
| selfCrossings | 14770 | 35 | — | 0190-sliders.js |
| crossesItself | 14805 | 40 | — | 0190-sliders.js |
| polarCover | 14854 | 42 | — | 0190-sliders.js |
| overlapShare | 14896 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14936 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14967 | 1 | — | 0190-sliders.js |
| curveValue | 14968 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 14989 | 23 | — | 0190-sliders.js |
| computeCurves | 15012 | 12 | — | 0190-sliders.js |
| curvesBox | 15025 | 8 | — | 0190-sliders.js |
| drawCurves | 15033 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 15053 | 10 | — | 0190-sliders.js |
| openPlot | 15063 | 213 | — | 0190-sliders.js |
| openPlotWith | 15284 | 30 | — | 0190-sliders.js |
| askEngine | 15319 | 4 | — | 0190-sliders.js |
| askNumber | 15328 | 4 | — | 0190-sliders.js |
| askText | 15334 | 1 | — | 0190-sliders.js |
| withoutC | 15338 | 8 | — | 0190-sliders.js |
| applyPending | 15347 | 45 | — | 0190-sliders.js |
| compute | 15392 | 98 | — | 0190-sliders.js |
| autoView | 15490 | 50 | — | 0190-sliders.js |
| ctlRoom | 15541 | 4 | — | 0190-sliders.js |
| withoutRoom | 15546 | 5 | — | 0190-sliders.js |
| gifRoom | 15552 | 5 | — | 0190-sliders.js |
| niceStep | 15557 | 6 | — | 0190-sliders.js |
| fmt | 15564 | 7 | — | 0190-sliders.js |
| gridValues | 15573 | 8 | — | 0190-sliders.js |
| viewOk | 15582 | 4 | — | 0190-sliders.js |
| draw | 15586 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15697 | 27 | — | 0190-sliders.js |
| shortValue | 15726 | 10 | — | 0190-sliders.js |
| zoom | 15736 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15767 | 134 | — | 0190-sliders.js |
| showPoint | 15901 | 22 | — | 0190-sliders.js |
| setItems | 15924 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15956 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 16004 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 16005 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 16010 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 16029 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 16033 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 16034 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 16049 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 16078 | 10 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 16092 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 16117 | 52 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 16179 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 16184 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 16185 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 16187 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 16191 | 10 | — | 0210-integrals-for-lengths-areas.js |
| arcText | 16203 | 13 | — | 0210-integrals-for-lengths-areas.js |
| symText | 16217 | 5 | — | 0210-integrals-for-lengths-areas.js |
| surfaceText | 16223 | 4 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 16232 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 16258 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 16276 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 16300 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 16312 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 16321 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 16324 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 16326 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 16334 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 16354 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 16377 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 16385 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 16387 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 16401 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 16427 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 16429 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 16435 | 15 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16457 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16459 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16479 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16502 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16508 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16515 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16537 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16568 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16574 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16584 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16616 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16636 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16638 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16648 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16666 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16674 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16681 | 14 | — | 0220-only-where-the-functions.js |
| intersectParts | 16698 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16710 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16723 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16725 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16730 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16736 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16737 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16739 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16740 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16747 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16757 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16765 | 51 | — | 0220-only-where-the-functions.js |
| cuspsOf | 16817 | 19 | — | 0220-only-where-the-functions.js |
| arcByValues | 16838 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16843 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16851 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16866 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16898 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 16967 | 65 | — | 0230-area.js |
| syncAreaBox | 17033 | 8 | — | 0230-area.js |
| setAreaOpen | 17043 | 11 | — | 0230-area.js |
| revToggled | 17056 | 11 | — | 0230-area.js |
| revFailed | 17075 | 6 | — | 0230-area.js |
| revLit | 17081 | 1 | — | 0230-area.js |
| revTo3d | 17082 | 25 | — | 0230-area.js |
| revHint | 17109 | 13 | — | 0230-area.js |
| revReady | 17124 | 7 | — | 0230-area.js |
| buildShapes | 17135 | 27 | — | 0230-area.js |
| buildShapes2d | 17162 | 1 | — | 0230-area.js |
| drawShape2d | 17165 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 17177 | 23 | — | 0230-area.js |
| areaG | 17200 | 1 | — | 0230-area.js |
| areaTyped | 17204 | 1 | — | 0230-area.js |
| areaPairChanged | 17205 | 69 | — | 0230-area.js |
| areaEdgeMoved | 17277 | 16 | — | 0230-area.js |
| findCrossings | 17297 | 44 | — | 0230-area.js |
| crossingsOver | 17344 | 12 | — | 0230-area.js |
| short | 17357 | 1 | — | 0230-area.js |
| splitRoots | 17359 | 8 | — | 0230-area.js |
| computeArea | 17370 | 12 | — | 0230-area.js |
| areaNotDrawn | 17383 | 10 | — | 0230-area.js |
| areaKey | 17394 | 4 | — | 0230-area.js |
| showAreaMode | 17398 | 7 | — | 0230-area.js |
| setAreaMode | 17405 | 11 | — | 0230-area.js |
| revealArea | 17417 | 9 | — | 0230-area.js |
| computeAreaOnly | 17427 | 95 | — | 0230-area.js |
| seriesY | 17524 | 11 | — | 0230-area.js |
| drawArea | 17535 | 88 | — | 0230-area.js |
| fmtK | 17624 | 5 | — | 0230-area.js |
| revState | 17630 | 4 | — | 0230-area.js |
| revUndoable | 17634 | 12 | — | 0230-area.js |
| revRestore | 17646 | 7 | — | 0230-area.js |
| revOpen | 17654 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17673 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17674 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17676 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17681 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17693 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17696 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17709 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17724 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17773 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17780 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17787 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17798 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17821 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17842 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17856 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17866 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17870 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 17925 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 17927 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 18073 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 18100 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 18191 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 18337 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 18369 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 18382 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 18398 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 18399 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 18401 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 18413 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 18426 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 18433 | 4 | — | 0240-solids-of-revolution.js |
| radText | 18437 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18448 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18654 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18671 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18837 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18855 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18858 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18882 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18902 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18909 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 18934 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 18947 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 19013 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 19126 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 19161 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 19174 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 19204 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 19226 | 1 | — | 0260-volume.js |
| shapeTo3d | 19228 | 7 | — | 0260-volume.js |
| buildVolume3d | 19235 | 146 | — | 0260-volume.js |
| volumeAuto | 19383 | 10 | — | 0260-volume.js |
| volumeAndSurface | 19395 | 7 | — | 0260-volume.js |
| drawSphere | 19404 | 26 | — | 0260-volume.js |
| clearVolume | 19431 | 8 | — | 0260-volume.js |
| setVolumeShade | 19441 | 15 | — | 0260-volume.js |
| solidNow | 19464 | 7 | — | 0260-volume.js |
| showSolidValues | 19471 | 17 | — | 0260-volume.js |
| solidRefresh | 19489 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19494 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19501 | 30 | — | 0260-volume.js |
| volumeSetup | 19532 | 10 | — | 0260-volume.js |
| realRegion | 19552 | 10 | — | 0260-volume.js |
| findRealRegion | 19562 | 58 | — | 0260-volume.js |
| signChanges | 19621 | 9 | — | 0260-volume.js |
| polar | 19630 | 1 | — | 0260-volume.js |
| regionExpr | 19633 | 6 | — | 0260-volume.js |
| regionNumeric | 19641 | 10 | — | 0260-volume.js |
| regionDigits | 19652 | 1 | — | 0260-volume.js |
| regionExact | 19658 | 1 | — | 0260-volume.js |
| regionIntegral | 19661 | 8 | — | 0260-volume.js |
| aboutValue | 19670 | 1 | — | 0260-volume.js |
| computeVolume | 19673 | 32 | — | 0260-volume.js |
| encOffer | 19708 | 9 | — | 0260-volume.js |
| computeSurface | 19719 | 71 | — | 0260-volume.js |
| encD | 19813 | 1 | — | 0260-volume.js |
| encGrid | 19815 | 5 | — | 0260-volume.js |
| encParts | 19821 | 22 | — | 0260-volume.js |
| encEdge | 19845 | 14 | — | 0260-volume.js |
| nearSimples | 19860 | 12 | — | 0260-volume.js |
| nearSimple | 19872 | 1 | — | 0260-volume.js |
| shiftSq | 19874 | 1 | — | 0260-volume.js |
| encValues | 19876 | 1 | — | 0260-volume.js |
| encRound | 19878 | 39 | — | 0260-volume.js |
| encRect | 19919 | 33 | — | 0260-volume.js |
| encSum | 19954 | 28 | — | 0260-volume.js |
| encNumeric | 19984 | 6 | — | 0260-volume.js |
| encText | 19991 | 12 | — | 0260-volume.js |
| encExpr | 20005 | 13 | — | 0260-volume.js |
| encIntegral | 20020 | 20 | — | 0260-volume.js |
| encRegion | 20043 | 34 | — | 0260-volume.js |
| computeEnclosed | 20078 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 20168 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 20169 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 20182 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 20194 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 20215 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 20217 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 20317 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 20390 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 20407 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 20407 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 20409 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 20417 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 20432 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 20440 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20446 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20481 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20491 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20503 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20587 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20593 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20602 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20681 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20683 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20692 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20717 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20748 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20814 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20834 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20847 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20858 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20859 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20865 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20923 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 20924 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 20924 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 20925 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 20926 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 20927 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 20928 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 20965 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 20979 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 20980 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 20986 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 21010 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 21019 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 21054 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 21061 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 21064 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 21071 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 21089 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 21096 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 21124 | 6 | — | 0290-3d-plot-1.js |
| hexRgb | 21130 | 1 | — | 0290-3d-plot-1.js |
| build3d | 21131 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 21321 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 21334 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 21384 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 21392 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 21408 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21442 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21460 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21461 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21468 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21474 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21486 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21491 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21506 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21525 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21546 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21596 | 10 | — | 0290-3d-plot-1.js |
| labText | 21607 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21610 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21611 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21622 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21637 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21642 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21661 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21676 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21705 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21707 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21709 | 1 | — | 0290-3d-plot-1.js |
| digits | 21711 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21721 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21725 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21732 | 29 | — | 0290-3d-plot-1.js |
| digText | 21762 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21771 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21773 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21775 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21779 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21791 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21871 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21880 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21896 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21903 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 22076 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 22103 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 22132 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 22153 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 22165 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 22178 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 22191 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 22249 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 22252 | 12 | — | 0290-3d-plot-1.js |
| specRims | 22281 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 22359 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 22390 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 22431 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22476 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22483 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22489 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22498 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22503 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22509 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22510 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22511 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22515 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22516 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22517 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22525 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22577 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22601 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22658 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22688 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22721 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22745 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22752 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22811 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22818 | 177 | — | 0300-3d-plot-2.js |
| matLook | 23029 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 23048 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 23091 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 23094 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 23095 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 23097 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 23101 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 23107 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 23222 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 23271 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 23291 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 23426 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23439 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23496 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23617 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23782 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23825 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 24026 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 24047 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 24049 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 24060 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 24079 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 24110 | 1 | — | 0310-3d-plot-3.js |
| pp | 24112 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 24115 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 24122 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 24132 | 5 | — | 0310-3d-plot-3.js |
| earClip | 24139 | 32 | — | 0310-3d-plot-3.js |
| revolve | 24177 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 24217 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 24225 | 5 | — | 0310-3d-plot-3.js |
| extrude | 24232 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 24262 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 24264 | 5 | — | 0310-3d-plot-3.js |
| headPts | 24271 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 24288 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 24302 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 24377 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24492 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24562 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24591 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24644 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24669 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24728 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24740 | 251 | — | 0310-3d-plot-3.js |
| modelData | 24992 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 24996 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25783 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25796 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25817 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25848 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 26068 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 26069 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 26071 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 26080 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 26081 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 26083 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 26086 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 26087 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 26093 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 26104 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 26105 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 26118 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 26151 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 26165 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 26185 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 26208 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 26232 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 26252 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 26269 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 26274 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 26280 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 26294 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 26295 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 26312 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 26338 | 11 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 26352 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 26376 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 26389 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 26416 | 534 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 26960 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 26966 | 1 | — | 0340-solid-from-a-profile.js |
| pfRises | 26970 | 1 | — | 0340-solid-from-a-profile.js |
| pfDec | 26971 | 1 | — | 0340-solid-from-a-profile.js |
| pfFrom | 26972 | 5 | — | 0340-solid-from-a-profile.js |
| pfPoints | 26978 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 26997 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 27055 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 27059 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 27065 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 27073 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 27086 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 27291 | 50 | sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 27348 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 27351 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 27354 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 27355 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 27356 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 27382 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 27389 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 27401 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 27410 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 27430 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27453 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27459 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27463 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27482 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27520 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27564 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27598 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27600 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27601 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27607 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27609 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27621 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27634 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27646 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27657 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27676 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27689 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27711 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27718 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27730 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27735 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27780 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27808 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27823 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27871 | 247 | — | 0370-volume-from-measured-values.js |
| showSphere | 28119 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 28144 | 14 | — | 0380-user-definitions.js |
| noteNames | 28159 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 28178 | 8 | — | 0380-user-definitions.js |
| noArgument | 28187 | 1 | — | 0380-user-definitions.js |
| savedForm | 28189 | 5 | — | 0380-user-definitions.js |
| defineAgain | 28194 | 30 | — | 0380-user-definitions.js |
| renameDef | 28228 | 9 | — | 0380-user-definitions.js |
| keepSaved | 28239 | 5 | — | 0380-user-definitions.js |
| defsNow | 28287 | 4 | — | 0380-user-definitions.js |
| definitionBack | 28293 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 28309 | 1 | — | 0380-user-definitions.js |
| openDefs | 28310 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 28465 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 28473 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 28492 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28520 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28531 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28532 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 28544 | 6 | — | 0400-history-search-selection.js |
| closeHistSearch | 28551 | 7 | histQuery | 0400-history-search-selection.js |
| filterSoon | 28560 | 4 | — | 0400-history-search-selection.js |
| filterHistory | 28564 | 27 | — | 0400-history-search-selection.js |
| openHistSelect | 28610 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28631 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28643 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28656 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28669 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28670 | 28 | — | 0400-history-search-selection.js |
| selKey | 28703 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28704 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28728 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28753 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28761 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28790 | 6 | — | 0400-history-search-selection.js |
| sameUnit | 28797 | 12 | — | 0400-history-search-selection.js |
| numbersOf | 28811 | 15 | — | 0400-history-search-selection.js |
| selMore | 28826 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 28899 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28904 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 28916 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 28917 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 28933 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 28942 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 28979 | 12 | — | 0410-memory-keys.js |
| memDecimal | 28993 | 7 | — | 0410-memory-keys.js |
| showMemory | 29000 | 12 | — | 0410-memory-keys.js |
| memOp | 29018 | 19 | memory | 0410-memory-keys.js |
| unitNow | 29038 | 1 | — | 0410-memory-keys.js |
| memRecall | 29047 | 3 | — | 0410-memory-keys.js |
| memAdd | 29052 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_24 | 29124 | 17 | — | 0420-what-is-new.js |
| NEWS_231 | 29142 | 15 | — | 0420-what-is-new.js |
| NEWS_23 | 29157 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 29174 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 29179 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 29196 | 9 | — | 0420-what-is-new.js |
| newsOlder | 29206 | 5 | — | 0420-what-is-new.js |
| CARDS | 29213 | 8 | — | 0420-what-is-new.js |
| tryTextbook | 29222 | 5 | — | 0420-what-is-new.js |
| closeNews | 29229 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 29230 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 29274 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 29297 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 29298 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 29301 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 29312 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 29314 | 4 | — | 0430-display-digits-per-screen.js |
| deviceRegion | 29342 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 29348 | 7 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 29356 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 29361 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 29370 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 29420 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 29422 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 29438 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 29448 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 29458 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 29466 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 29468 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 29489 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 29511 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 29529 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 29538 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 29555 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 29558 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 29564 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 29573 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 29583 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 29594 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29619 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29623 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29630 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29651 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29652 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29666 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29672 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29678 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29693 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29797 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29804 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 29832 | 4 | — | 0440-everyday-calculations.js |
| readBox | 29838 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 29847 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 29854 | 4 | — | 0440-everyday-calculations.js |
| monthsOf | 29861 | 1 | — | 0440-everyday-calculations.js |
| decOf | 29867 | 3 | — | 0440-everyday-calculations.js |
| decShown | 29872 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 29877 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 29878 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 29879 | 7 | — | 0440-everyday-calculations.js |
| numBox | 29888 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 29893 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 29904 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 29911 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 29935 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 29938 | 12 | — | 0440-everyday-calculations.js |
| notNumber | 29952 | 1 | — | 0440-everyday-calculations.js |
| oddBox | 29953 | 4 | — | 0440-everyday-calculations.js |
| toolSaved | 29962 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 29993 | 1 | — | 0440-everyday-calculations.js |
| taxRates | 30003 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 30008 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 30011 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 30014 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 30018 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 30029 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 30048 | 223 | — | 0440-everyday-calculations.js |
| showTable | 30273 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 30290 | 1 | — | 0440-everyday-calculations.js |
| csvText | 30292 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 30300 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 30304 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 30311 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 30320 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 30327 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 30334 | 14 | — | 0440-everyday-calculations.js |
| ROUNDING | 30357 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 30358 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 30362 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 30374 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 30388 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 30450 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 30483 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 30570 | 13 | — | 0440-everyday-calculations.js |
| moneyExamples | 30587 | 4 | — | 0440-everyday-calculations.js |
| amountSaid | 30592 | 6 | — | 0440-everyday-calculations.js |
| openSplitTool | 30598 | 33 | — | 0440-everyday-calculations.js |
| fxOf | 30636 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 30638 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30640 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30643 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30650 | 1 | — | 0440-everyday-calculations.js |
| grown | 30653 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30655 | 77 | — | 0440-everyday-calculations.js |
| yearLabel | 30735 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30737 | 34 | — | 0440-everyday-calculations.js |
| investLine | 30777 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 30784 | 1 | — | 0445-everyday-calculations-2.js |
| money | 30786 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 30787 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 30789 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 30789 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 30791 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 30793 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 30796 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 30800 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 30800 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 30802 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 30803 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 30804 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 30806 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 30808 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 30821 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 30825 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 30826 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 30830 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 30889 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 30899 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 30909 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 31007 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 31081 | 49 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 31132 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 31209 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 31253 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 31263 | 58 | — | 0445-everyday-calculations-2.js |
| eraOf | 31325 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 31332 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 31334 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 31354 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 31355 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 31356 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 31358 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 31361 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 31362 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 31408 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 31423 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 31427 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 31433 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 31439 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 31486 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 31502 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 31504 | 5 | — | 0460-statistics-1.js |
| statNum | 31510 | 12 | — | 0460-statistics-1.js |
| statNumAll | 31525 | 5 | — | 0460-statistics-1.js |
| statVal | 31534 | 4 | — | 0460-statistics-1.js |
| statPlain | 31546 | 3 | — | 0460-statistics-1.js |
| statTextTo | 31557 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 31569 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 31581 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 31594 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 31601 | 4 | — | 0460-statistics-1.js |
| statMedian | 31611 | 1 | — | 0460-statistics-1.js |
| statSum | 31615 | 5 | — | 0460-statistics-1.js |
| statOne | 31621 | 17 | — | 0460-statistics-1.js |
| allSame | 31641 | 1 | — | 0460-statistics-1.js |
| statLine | 31644 | 17 | — | 0460-statistics-1.js |
| statR2 | 31663 | 10 | — | 0460-statistics-1.js |
| statModels | 31674 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 31791 | 5 | — | 0460-statistics-1.js |
| noteAmount | 31805 | 1 | — | 0460-statistics-1.js |
| notePut | 31806 | 1 | — | 0460-statistics-1.js |
| noteSum | 31807 | 1 | — | 0460-statistics-1.js |
| cellPut | 31810 | 1 | — | 0460-statistics-1.js |
| cellSum | 31811 | 1 | — | 0460-statistics-1.js |
| noteExpand | 31812 | 21 | — | 0460-statistics-1.js |
| slipKey | 31861 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 31863 | 155 | — | 0460-statistics-1.js |
| importDecode | 32035 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 32053 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 32074 | 7 | — | 0460-statistics-1.js |
| importParse | 32082 | 33 | — | 0460-statistics-1.js |
| importFailText | 32115 | 12 | — | 0460-statistics-1.js |
| messageSheet | 32129 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 32144 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 32220 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 32244 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 32250 | 2 | — | 0460-statistics-1.js |
| noteWord | 32254 | 1 | — | 0460-statistics-1.js |
| noteUses | 32256 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 32270 | 708 | statImport | 0460-statistics-1.js |
| statLgamma | 32983 | 9 | — | 0470-statistics-2.js |
| DISTS | 32993 | 7 | — | 0470-statistics-2.js |
| distCheck | 33002 | 7 | — | 0470-statistics-2.js |
| distPdf | 33010 | 14 | — | 0470-statistics-2.js |
| distMoments | 33045 | 7 | — | 0470-statistics-2.js |
| distRange | 33052 | 8 | — | 0470-statistics-2.js |
| distExpr | 33066 | 14 | — | 0470-statistics-2.js |
| chisqQuantile | 33081 | 12 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 33101 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 33144 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 33172 | 15 | — | 0470-statistics-2.js |
| niceTicks | 33188 | 8 | — | 0470-statistics-2.js |
| tickNum | 33196 | 1 | — | 0470-statistics-2.js |
| binStep | 33200 | 10 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 33211 | 1 | — | 0470-statistics-2.js |
| fitLocked | 33213 | 1 | — | 0470-statistics-2.js |
| statsNow | 33219 | 1 | — | 0470-statistics-2.js |
| statsWith | 33226 | 7 | — | 0470-statistics-2.js |
| statOneDec | 33238 | 20 | — | 0470-statistics-2.js |
| statSqrt | 33261 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 33275 | 750 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 34029 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 34035 | 5 | — | 0470-statistics-2.js |
| unitKind | 34053 | 1 | — | 0470-statistics-2.js |
| convUnits | 34056 | 1 | — | 0470-statistics-2.js |
| unitShort | 34058 | 1 | — | 0470-statistics-2.js |
| unitName | 34060 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 34062 | 1 | — | 0470-statistics-2.js |
| unitKindName | 34063 | 1 | — | 0470-statistics-2.js |
| unitGroup | 34065 | 1 | — | 0470-statistics-2.js |
| unitBeside | 34067 | 4 | — | 0470-statistics-2.js |
| plainText | 34077 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 34079 | 6 | — | 0470-statistics-2.js |
| currencySign | 34086 | 6 | — | 0470-statistics-2.js |
| currencyOtherSigns | 34093 | 5 | — | 0470-statistics-2.js |
| unitFlag | 34099 | 1 | — | 0470-statistics-2.js |
| usualUnits | 34101 | 2 | — | 0470-statistics-2.js |
| lastUnits | 34104 | 1 | — | 0470-statistics-2.js |
| unitParts | 34106 | 13 | — | 0470-statistics-2.js |
| unitWords | 34120 | 1 | — | 0470-statistics-2.js |
| unitFind | 34122 | 21 | — | 0470-statistics-2.js |
| pickUnit | 34144 | 33 | — | 0470-statistics-2.js |
| openConverter | 34179 | 5 | — | 0470-statistics-2.js |
| convertPane | 34191 | 6 | — | 0470-statistics-2.js |
| buildConverter | 34198 | 260 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolMatches | 34662 | 7 | — | 0480-tools-1.js |
| toolTexts | 34674 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 34687 | 1 | — | 0480-tools-1.js |
| loadIT0 | 34696 | 4 | — | 0480-tools-1.js |
| toolMoment | 34705 | 1 | — | 0480-tools-1.js |
| toolCopy | 34706 | 1 | — | 0480-tools-1.js |
| toolKeep | 34707 | 1 | — | 0480-tools-1.js |
| toolMemo | 34709 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 34710 | 1 | — | 0480-tools-1.js |
| itApi | 34711 | 8 | — | 0480-tools-1.js |
| loadCAD | 34720 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 34726 | 4 | — | 0480-tools-1.js |
| cadApi | 34730 | 12 | — | 0480-tools-1.js |
| openCAD | 34742 | 4 | — | 0480-tools-1.js |
| pickCad | 34748 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 34773 | 8 | — | 0480-tools-1.js |
| cadArrived | 34781 | 26 | — | 0480-tools-1.js |
| loadAR | 34808 | 1 | — | 0480-tools-1.js |
| loadAR0 | 34811 | 4 | — | 0480-tools-1.js |
| arApi | 34817 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 34824 | 3 | — | 0480-tools-1.js |
| loadTech | 34830 | 4 | — | 0480-tools-1.js |
| jsonOf | 34834 | 1 | — | 0480-tools-1.js |
| techApi | 34835 | 23 | — | 0480-tools-1.js |
| openTech | 34858 | 3 | — | 0480-tools-1.js |
| openToolLine | 34862 | 1 | — | 0480-tools-1.js |
| itKindOf | 34867 | 17 | — | 0480-tools-1.js |
| itWork | 34884 | 4 | — | 0480-tools-1.js |
| itPreview | 34889 | 8 | — | 0480-tools-1.js |
| itCommit | 34898 | 13 | — | 0480-tools-1.js |
| updateItBand | 34914 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 34930 | 3 | — | 0480-tools-1.js |
| useTool | 34933 | 12 | — | 0480-tools-1.js |
| toolRow | 34945 | 5 | — | 0480-tools-1.js |
| openTools | 34951 | 59 | — | 0480-tools-1.js |
| PH_CATS | 35019 | 2 | — | 0480-tools-1.js |
| PV | 35022 | 23 | — | 0480-tools-1.js |
| PHYS | 35047 | 146 | — | 0480-tools-1.js |
| typedSig | 35195 | 8 | — | 0480-tools-1.js |
| sigRound | 35207 | 17 | — | 0480-tools-1.js |
| unitShow | 35225 | 1 | — | 0480-tools-1.js |
| supNum | 35226 | 1 | — | 0480-tools-1.js |
| unitDim | 35229 | 8 | — | 0480-tools-1.js |
| closedExpr | 35240 | 1 | — | 0480-tools-1.js |
| physValue | 35241 | 16 | — | 0480-tools-1.js |
| physParse | 35258 | 6 | — | 0480-tools-1.js |
| physAsk | 35277 | 1 | — | 0480-tools-1.js |
| physGate | 35279 | 21 | — | 0480-tools-1.js |
| physSolve | 35300 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 35352 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 35549 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 35550 | 1 | — | 0480-tools-1.js |
| prRng | 35553 | 5 | — | 0480-tools-1.js |
| prGcd | 35558 | 1 | — | 0480-tools-1.js |
| prQ | 35559 | 1 | — | 0480-tools-1.js |
| prQtext | 35560 | 1 | — | 0480-tools-1.js |
| prPoly | 35563 | 9 | — | 0480-tools-1.js |
| prMake | 35573 | 75 | — | 0480-tools-1.js |
| prSteps | 35649 | 1 | — | 0480-tools-1.js |
| prAsk | 35650 | 6 | — | 0480-tools-1.js |
| prAnswer | 35657 | 8 | — | 0480-tools-1.js |
| prParts | 35666 | 7 | — | 0480-tools-1.js |
| prJudge | 35674 | 23 | — | 0480-tools-1.js |
| prHint | 35698 | 11 | — | 0480-tools-1.js |
| prRedo | 35709 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 35710 | 1 | — | 0480-tools-1.js |
| prRedoDel | 35711 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 35715 | 2 | — | 0480-tools-1.js |
| prIsIT | 35717 | 1 | — | 0480-tools-1.js |
| prSub | 35718 | 1 | — | 0480-tools-1.js |
| prGroup4 | 35719 | 1 | — | 0480-tools-1.js |
| prMakeIT | 35720 | 76 | — | 0480-tools-1.js |
| prAskIT | 35796 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 35822 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 35834 | 18 | — | 0480-tools-1.js |
| prHintIT | 35853 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 35881 | 32 | — | 0480-tools-1.js |
| itGoName | 36029 | 6 | — | 0490-tools-2.js |
| itGo | 36035 | 4 | — | 0490-tools-2.js |
| itIndexInto | 36040 | 23 | — | 0490-tools-2.js |
| openITIndex | 36063 | 12 | — | 0490-tools-2.js |
| prPrintPage | 36077 | 13 | — | 0490-tools-2.js |
| prPrint | 36090 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 36100 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 36210 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 36294 | 1 | — | 0490-tools-2.js |
| cardOf | 36303 | 1 | — | 0490-tools-2.js |
| levelName | 36304 | 1 | — | 0490-tools-2.js |
| openLearn | 36305 | 31 | — | 0490-tools-2.js |
| cardGraph | 36337 | 37 | — | 0490-tools-2.js |
| cardExample | 36378 | 18 | — | 0490-tools-2.js |
| cardSection | 36396 | 1 | — | 0490-tools-2.js |
| symLearned | 36413 | 1 | — | 0490-tools-2.js |
| symDictInto | 36414 | 25 | — | 0490-tools-2.js |
| symExample | 36443 | 7 | — | 0490-tools-2.js |
| symSlider | 36451 | 28 | — | 0490-tools-2.js |
| openSymCard | 36480 | 25 | — | 0490-tools-2.js |
| openSymPractice | 36507 | 33 | — | 0490-tools-2.js |
| openCard | 36541 | 35 | — | 0490-tools-2.js |
| autoArgs | 36577 | 1 | — | 0490-tools-2.js |
| openAutoCard | 36578 | 27 | — | 0490-tools-2.js |
| keyWhere | 36609 | 8 | — | 0490-tools-2.js |
| howShown | 36617 | 1 | — | 0490-tools-2.js |
| howGo | 36618 | 1 | — | 0490-tools-2.js |
| howRow | 36619 | 9 | — | 0490-tools-2.js |
| cardForLine | 36629 | 24 | — | 0490-tools-2.js |
| cardKeys | 36654 | 1 | — | 0490-tools-2.js |
| cardHow | 36659 | 7 | — | 0490-tools-2.js |
| lsE | 36667 | 1 | — | 0490-tools-2.js |
| lsS | 36668 | 1 | — | 0490-tools-2.js |
| ownText | 36670 | 1 | — | 0490-tools-2.js |
| lessonFill | 36681 | 10 | — | 0490-tools-2.js |
| prHow | 36693 | 1 | — | 0490-tools-2.js |
| unitSheet | 36696 | 10 | — | 0490-tools-2.js |
| newestLine | 36709 | 1 | — | 0490-tools-2.js |
| openToolId | 36710 | 1 | — | 0490-tools-2.js |
| open3dTry | 36712 | 7 | — | 0490-tools-2.js |
| needLine | 36719 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 36720 | 36 | — | 0490-tools-2.js |
| openAppCard | 36756 | 9 | — | 0490-tools-2.js |
| ownFormulas | 36775 | 4 | — | 0490-tools-2.js |
| openAreaTool | 36780 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 36788 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 36800 | 8 | — | 0500-lists.js |
| openLists | 36808 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 36832 | 2 | — | 0510-result-actions.js |
| copyActs | 36834 | 1 | — | 0510-result-actions.js |
| valueSheet | 36835 | 6 | — | 0510-result-actions.js |
| resultSheet | 36849 | 11 | — | 0510-result-actions.js |
| shownToEngine | 36862 | 7 | — | 0510-result-actions.js |
| keepResult | 36877 | 8 | — | 0510-result-actions.js |
| keepResultLine | 36887 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 37063 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 37271 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 37313 | 1 | — | 0520-settings.js |
| updateChips | 37314 | 12 | — | 0520-settings.js |
| fitBar | 37334 | 6 | — | 0520-settings.js |
| fitEntry | 37359 | 31 | — | 0520-settings.js |
| fieldInSight | 37392 | 6 | — | 0520-settings.js |
| setPrecisionNow | 37402 | 10 | — | 0520-settings.js |
| precisionOther | 37413 | 6 | — | 0520-settings.js |
| cycle | 37419 | 7 | — | 0520-settings.js |
| quickNow | 37430 | 1 | — | 0520-settings.js |
| quickSheet | 37431 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 37453 | 6 | — | 0520-settings.js |
| saveSettings | 37464 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 37482 | 5 | — | 0530-about.js |
| shareApp | 37488 | 6 | — | 0530-about.js |
| sendFeedback | 37496 | 9 | — | 0530-about.js |
| openAbout | 37505 | 53 | — | 0530-about.js |
| loadLicenses | 37559 | 10 | — | 0530-about.js |
| openLicenses | 37569 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 37598 | 1 | — | 0540-pro.js |
| proPrompt | 37604 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 37641 | 5 | — | 0540-pro.js |
| openTerms | 37649 | 1 | — | 0540-pro.js |
| cautionLine | 37655 | 4 | — | 0540-pro.js |
| joinSentences | 37660 | 4 | — | 0540-pro.js |
| PRO_FIXED | 37665 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 37677 | 1 | — | 0540-pro.js |
| PRO_LINE | 37679 | 24 | — | 0540-pro.js |
| PRO_INFO | 37704 | 32 | — | 0540-pro.js |
| proFeatures | 37740 | 7 | — | 0540-pro.js |
| proIco | 37770 | 6 | — | 0540-pro.js |
| freeFeatures | 37777 | 6 | — | 0540-pro.js |
| openPro | 37783 | 7 | — | 0540-pro.js |
| proStrip | 37794 | 18 | — | 0540-pro.js |
| fillPro | 37812 | 78 | — | 0540-pro.js |
| buyPro | 37890 | 4 | — | 0540-pro.js |
| restorePro | 37894 | 5 | — | 0540-pro.js |
| proChanged | 37900 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 37916 | 30 | — | 0550-export.js |
| plainNumber | 37951 | 4 | — | 0550-export.js |
| clearHistImport | 37963 | 4 | histImport | 0550-export.js |
| importHistory | 37967 | 6 | histImport | 0550-export.js |
| csvContext | 37988 | 6 | — | 0550-export.js |
| readContext | 37994 | 13 | — | 0550-export.js |
| mapSnapshot | 38007 | 1 | — | 0550-export.js |
| fitFormOk | 38012 | 1 | — | 0550-export.js |
| histArith | 38013 | 1 | — | 0550-export.js |
| histValueOk | 38014 | 1 | — | 0550-export.js |
| saysExact | 38017 | 1 | — | 0550-export.js |
| keptValueOk | 38018 | 1 | — | 0550-export.js |
| histDec | 38026 | 1 | — | 0550-export.js |
| histStale | 38037 | 1 | — | 0550-export.js |
| histKindCell | 38038 | 1 | — | 0550-export.js |
| histValueCell | 38046 | 1 | — | 0550-export.js |
| histSolFits | 38049 | 9 | — | 0550-export.js |
| histValueFits | 38061 | 21 | — | 0550-export.js |
| histToolFromFile | 38086 | 15 | — | 0550-export.js |
| exprForm | 38105 | 1 | — | 0550-export.js |
| histKeyExpr | 38106 | 1 | — | 0550-export.js |
| histFromComma | 38108 | 7 | — | 0550-export.js |
| histFromFile | 38119 | 6 | — | 0550-export.js |
| histExprFromFile | 38128 | 4 | — | 0550-export.js |
| histMinute | 38134 | 1 | — | 0550-export.js |
| histFileSame | 38147 | 23 | — | 0550-export.js |
| histAnswerKey | 38173 | 6 | — | 0550-export.js |
| histSameLine | 38182 | 2 | — | 0550-export.js |
| renumberRead | 38188 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 38203 | 6 | — | 0550-export.js |
| parseHistoryFile | 38210 | 99 | — | 0550-export.js |
| histCsvKey | 38334 | 1 | — | 0550-export.js |
| readHistoryFile | 38343 | 85 | histPinned | 0550-export.js |
| historyFileText | 38432 | 1 | — | 0550-export.js |
| exportHistory | 38435 | 18 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 38459 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 38464 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 38472 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 38482 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 38488 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 38497 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 38515 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 38545 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 38568 | 7 | — | 0560-quick-ways-into-the.js |
| saveText | 38580 | 11 | savingWhat | 0560-quick-ways-into-the.js |
| fileSaved | 38591 | 15 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 38632 | 7 | — | 0570-back-pause.js |
| resetKeys | 38643 | 5 | — | 0570-back-pause.js |
| resetSheet | 38648 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 38673 | 12 | — | 0570-back-pause.js |
| undoReady | 38687 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 38691 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 38693 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 38696 | 7 | — | 0570-back-pause.js |
| resetAll | 38703 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 38733 | 5 | — | 0570-back-pause.js |
| putBackDefs | 38742 | 23 | — | 0570-back-pause.js |
| defsOf | 38765 | 1 | — | 0570-back-pause.js |
| namesGone | 38767 | 10 | — | 0570-back-pause.js |
| putBackLater | 38780 | 7 | — | 0570-back-pause.js |
| lostSheet | 38789 | 10 | — | 0570-back-pause.js |
| resetUndo | 38799 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 38860 | 7 | — | 0570-back-pause.js |
| backupPartOf | 38869 | 4 | — | 0570-back-pause.js |
| plainObj | 38873 | 1 | — | 0570-back-pause.js |
| keptInner | 38875 | 1 | — | 0570-back-pause.js |
| nameOk | 38877 | 1 | — | 0570-back-pause.js |
| textOk | 38878 | 1 | — | 0570-back-pause.js |
| defVarOk | 38879 | 1 | — | 0570-back-pause.js |
| defFuncOk | 38880 | 1 | — | 0570-back-pause.js |
| symIdsOk | 38883 | 2 | — | 0570-back-pause.js |
| backupValue | 38886 | 57 | — | 0570-back-pause.js |
| backupCheck | 38946 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 38995 | 4 | — | 0570-back-pause.js |
| utf8Size | 39020 | 10 | — | 0570-back-pause.js |
| megabytes | 39030 | 1 | — | 0570-back-pause.js |
| groupedInt | 39031 | 1 | — | 0570-back-pause.js |
| backupOver | 39033 | 35 | — | 0570-back-pause.js |
| backupData | 39069 | 24 | — | 0570-back-pause.js |
| backupExport | 39093 | 31 | — | 0570-back-pause.js |
| backupSaved | 39125 | 12 | — | 0570-back-pause.js |
| backupImportPick | 39139 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 39157 | 13 | — | 0570-back-pause.js |
| backupArrived | 39171 | 7 | — | 0570-back-pause.js |
| backupSheet | 39179 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 39209 | 1 | — | 0570-back-pause.js |
| defineEach | 39211 | 13 | — | 0570-back-pause.js |
| backupApply | 39224 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 39275 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 39276 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 39309 | 3 | — | 0580-boot.js |
| activeSkin | 39312 | 1 | — | 0580-boot.js |
| skinFace | 39314 | 6 | — | 0580-boot.js |
| openSettingAt | 39321 | 8 | — | 0580-boot.js |
| openThemes | 39330 | 5 | — | 0580-boot.js |
| closeSkinTip | 39340 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 39341 | 21 | skinTip | 0580-boot.js |
| tellBars | 39365 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 39375 | 7 | — | 0580-boot.js |
| addKeyHint | 39383 | 4 | — | 0580-boot.js |
| syncKeyHints | 39387 | 6 | — | 0580-boot.js |
| fitKeyHints | 39395 | 13 | — | 0580-boot.js |
| applyTheme | 39409 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 39440 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 39465 | 18 | — | 0580-boot.js |
| chooseLanguage | 39486 | 5 | — | 0580-boot.js |
| langAutoLabel | 39492 | 5 | — | 0580-boot.js |
| langAutoNote | 39497 | 1 | — | 0580-boot.js |
| setLanguage | 39498 | 27 | — | 0580-boot.js |
| laterScript | 39554 | 23 | — | 0580-boot.js |
| holdTaps | 39579 | 18 | — | 0580-boot.js |
| readKatex | 39598 | 19 | — | 0580-boot.js |
| wordsMoved | 39621 | 7 | — | 0580-boot.js |
| afterStart | 39628 | 1 | — | 0580-boot.js |
| boot | 39629 | 36 | — | 0580-boot.js |
| startEngine | 39667 | 1 | engineTry | 0580-boot.js |
| tryEngine | 39669 | 47 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
| bootInTwo | 39716 | 7 | — | 0580-boot.js |
