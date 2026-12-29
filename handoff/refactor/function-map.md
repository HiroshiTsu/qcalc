# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 39,742、ページの関数の一番上の関数 1,825、共有の変数（let）121。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 24994 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 33273 | 750 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 32268 | 708 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 26414 | 534 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5989 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 34196 | 260 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| modelOverlay | 24738 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 27869 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 30046 | 223 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 15061 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 37061 | 208 | settings | 0520-settings.js |
| curveSolidShape | 18446 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 27084 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23823 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9948 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 21129 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 35350 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22816 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21901 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18669 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 12442 | 161 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| liquidMesh | 23615 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 31861 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 28308 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 19233 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 35045 | 146 | tools | 0480-tools-1.js |
| revShells | 17925 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 18189 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5287 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15765 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12612 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1955 | 8 | 10 | addToolLine, commitWork, keepResultLine, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2952 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| histNo | 1776 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11688 | 41 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1962 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2455 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 28489 | 5 | 3 | autoUpdateRates, openRates, tryEngine |
| olderLeft | 9083 | 4 | 3 | commitWork, drawOlder, renderHistory |
| selLast | 28607 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 32140 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1959 | 60 | 2 | keepLine, releaseKept |
| histSel | 1936 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1964 | 8 | 2 | liveCell, liveCellOff |
| page | 2246 | 8 | 2 | setPage, settingsChanged |
| sugData | 13802 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1938 | 5 | 2 | memAdd, memOp |
| backupTip | 39267 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1936 | 4 | 2 | closeNews, showNews |
| fromBand | 1965 | 4 | 2 | hideFromBand, showFromBand |
| committing | 5911 | 4 | 2 | commit, commitWork |
| stopping | 5911 | 4 | 2 | commit, commitWork |
| ansLater | 584 | 3 | 2 | ansAgain, ansBack |
| skinTip | 39332 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 352 | 2 | 2 | hideToast, toast |
| liveComposing | 1964 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 2035 | 2 | 2 | autoFold, foldKeys |
| refitT | 917 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 1003 | 1 | 2 | openSettings, saveSettings |
| previewAgain | 3751 | 1 | 2 | runPreview, stopPreview |
| commitWaiting | 5911 | 1 | 2 | commitWork, tryEngine |
| nextOpts | 13123 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13802 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 37958 | 1 | 2 | clearHistImport, importHistory |
| savingWhat | 38572 | 1 | 2 | fileSaved, saveText |
| S | 966 | 80 | 1 | openSettings |
| NF | 1035 | 46 | 1 | applyNumFmt |
| commaMode | 1035 | 30 | 1 | applyNumFmt |
| engineReady | 3751 | 13 | 1 | tryEngine |
| ansNos | 1794 | 10 | 1 | setAnsNos |
| PRO | 1334 | 6 | 1 | proChanged |
| dualKeys | 2455 | 6 | 1 | applyDualKeys |
| keysFolded | 2499 | 6 | 1 | foldKeys |
| rpnKeys | 2410 | 5 | 1 | buildKeypad |
| histTouching | 1978 | 4 | 1 | histTouchEnd |
| digitsSeen | 29455 | 4 | 1 | digitsMark |
| histQuery | 1936 | 3 | 1 | closeHistSearch |
| histReveal | 1968 | 3 | 1 | revealHistLine |
| pinch | 2095 | 3 | 1 | bindPinch |
| engineName | 37470 | 3 | 1 | tryEngine |
| ansFromPage | 594 | 2 | 1 | setAnsFromPage |
| progEl | 2627 | 2 | 1 | progBand |
| rpnEl | 2827 | 2 | 1 | rpnPaint |
| previewTimer | 3751 | 2 | 1 | exprChanged |
| busyTimer | 5911 | 2 | 1 | commitWork |
| flashTimer | 6282 | 2 | 1 | flashRecorded |
| iRad | 16179 | 2 | 1 | computeCurveSolid |
| engineError | 37470 | 2 | 1 | tryEngine |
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
| insert | 2965 | 37 | — | 0080-elements-1.js |
| naturalKey | 3007 | 17 | — | 0080-elements-1.js |
| naturalMove | 3026 | 11 | — | 0080-elements-1.js |
| mlOn | 3045 | 1 | — | 0080-elements-1.js |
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
| localMessage | 5049 | 16 | — | 0090-elements-2.js |
| sayable | 5073 | 1 | — | 0090-elements-2.js |
| POLE | 5074 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 5075 | 1 | — | 0090-elements-2.js |
| typedCall | 5077 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 5081 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 5092 | 1 | — | 0100-giac-1.js |
| casKind | 5096 | 4 | — | 0100-giac-1.js |
| lateReply | 5100 | 1 | — | 0100-giac-1.js |
| casUnsolved | 5102 | 10 | — | 0100-giac-1.js |
| typedDecimal | 5115 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 5116 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 5126 | 7 | — | 0100-giac-1.js |
| casHint | 5134 | 13 | — | 0100-giac-1.js |
| casLoad | 5150 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 5154 | 9 | — | 0100-giac-1.js |
| casFailText | 5165 | 1 | — | 0100-giac-1.js |
| casPlain | 5172 | 1 | — | 0100-giac-1.js |
| casShownPlain | 5173 | 1 | — | 0100-giac-1.js |
| casPlainReply | 5178 | 6 | — | 0100-giac-1.js |
| casChecks | 5187 | 1 | — | 0100-giac-1.js |
| casSame | 5188 | 1 | — | 0100-giac-1.js |
| casClose | 5188 | 1 | — | 0100-giac-1.js |
| casBoolNum | 5189 | 1 | — | 0100-giac-1.js |
| casCheck | 5189 | 1 | — | 0100-giac-1.js |
| casPoleFail | 5196 | 26 | — | 0100-giac-1.js |
| casSidesFail | 5226 | 21 | — | 0100-giac-1.js |
| casAngled | 5252 | 1 | — | 0100-giac-1.js |
| giacPairExact | 5258 | 16 | — | 0100-giac-1.js |
| casSigned | 5277 | 9 | — | 0100-giac-1.js |
| casTry | 5287 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5435 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5458 | 65 | — | 0100-giac-1.js |
| whyNone | 5524 | 6 | — | 0100-giac-1.js |
| topArgs | 5531 | 10 | — | 0100-giac-1.js |
| orderNote | 5543 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5546 | 1 | — | 0100-giac-1.js |
| engineForm | 5547 | 1 | — | 0100-giac-1.js |
| exactAgain | 5558 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5569 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5607 | 15 | — | 0100-giac-1.js |
| quantityName | 5622 | 1 | — | 0100-giac-1.js |
| dimText | 5624 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5636 | 4 | — | 0100-giac-1.js |
| unitsNamed | 5646 | 11 | — | 0100-giac-1.js |
| targetOf | 5658 | 19 | — | 0100-giac-1.js |
| dimSum | 5678 | 1 | — | 0100-giac-1.js |
| powersOf | 5679 | 1 | — | 0100-giac-1.js |
| sourceOf | 5681 | 17 | — | 0100-giac-1.js |
| KIND_NAME | 5700 | 1 | — | 0100-giac-1.js |
| oneOfKinds | 5701 | 1 | — | 0100-giac-1.js |
| otherKind | 5702 | 1 | — | 0100-giac-1.js |
| nearKind | 5705 | 2 | — | 0100-giac-1.js |
| showUnitLine | 5763 | 25 | — | 0100-giac-1.js |
| showPreview | 5796 | 6 | liveRes | 0100-giac-1.js |
| squashExpr | 5806 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5807 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5808 | 39 | — | 0100-giac-1.js |
| inchHint | 5850 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5864 | 1 | — | 0100-giac-1.js |
| symbolNote | 5867 | 21 | — | 0100-giac-1.js |
| inNote | 5889 | 4 | — | 0100-giac-1.js |
| inchNote | 5893 | 10 | — | 0100-giac-1.js |
| cutMessage | 5904 | 6 | — | 0100-giac-1.js |
| STARTING | 5911 | 1 | — | 0100-giac-1.js |
| fieldEnd | 5926 | 1 | — | 0100-giac-1.js |
| fieldStep | 5927 | 1 | — | 0100-giac-1.js |
| later | 5928 | 1 | — | 0100-giac-1.js |
| waits | 5929 | 1 | — | 0100-giac-1.js |
| commit | 5950 | 17 | committing, stopping | 0100-giac-1.js |
| sayNote | 5969 | 5 | — | 0100-giac-1.js |
| unanswered | 5976 | 7 | — | 0100-giac-1.js |
| exactCame | 5986 | 3 | — | 0100-giac-1.js |
| commitWork | 5989 | 270 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 6274 | 1 | — | 0100-giac-1.js |
| keptStale | 6275 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 6279 | 1 | — | 0100-giac-1.js |
| flashRecorded | 6283 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 6294 | 11 | — | 0100-giac-1.js |
| keepLine | 6305 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 6346 | 20 | — | 0100-giac-1.js |
| releaseKept | 6368 | 32 | kept | 0100-giac-1.js |
| keptRoom | 6401 | 1 | — | 0100-giac-1.js |
| keptCut | 6408 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6459 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6484 | 15 | defCount | 0100-giac-1.js |
| saveArgs | 6517 | 16 | — | 0100-giac-1.js |
| definitionKept | 6535 | 23 | — | 0100-giac-1.js |
| definitionMade | 6558 | 11 | — | 0100-giac-1.js |
| setInput | 6569 | 12 | — | 0100-giac-1.js |
| hasAns | 6587 | 1 | — | 0110-giac-2.js |
| ansResolved | 6588 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6609 | 7 | — | 0110-giac-2.js |
| announce | 6641 | 7 | — | 0110-giac-2.js |
| formBoxes | 6674 | 1 | — | 0110-giac-2.js |
| cfRow | 6676 | 1 | — | 0110-giac-2.js |
| cfCol | 6677 | 1 | — | 0110-giac-2.js |
| cfOp | 6678 | 1 | — | 0110-giac-2.js |
| cfBig | 6679 | 1 | — | 0110-giac-2.js |
| cfT | 6680 | 1 | — | 0110-giac-2.js |
| cfLbl | 6681 | 1 | — | 0110-giac-2.js |
| textWidth | 6781 | 1 | — | 0110-giac-2.js |
| cfTeX | 6783 | 1 | — | 0110-giac-2.js |
| renderTeX | 6784 | 4 | — | 0110-giac-2.js |
| scanBox | 6792 | 11 | — | 0110-giac-2.js |
| boxText | 6804 | 5 | — | 0110-giac-2.js |
| asUnknown | 6812 | 5 | — | 0110-giac-2.js |
| formUnknown | 6820 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6822 | 9 | — | 0110-giac-2.js |
| formVar | 6832 | 5 | — | 0110-giac-2.js |
| formValue | 6837 | 10 | — | 0110-giac-2.js |
| eqNames | 6848 | 4 | — | 0110-giac-2.js |
| countEq | 6852 | 1 | — | 0110-giac-2.js |
| formProblems | 6854 | 36 | — | 0110-giac-2.js |
| formMissing | 6891 | 9 | — | 0110-giac-2.js |
| openForm | 6901 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 7024 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 7086 | 24 | — | 0110-giac-2.js |
| matrixLayout | 7110 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 7160 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 7164 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 7199 | 7 | — | 0110-giac-2.js |
| showCellPos | 7206 | 5 | — | 0110-giac-2.js |
| matrixExpr | 7211 | 27 | — | 0110-giac-2.js |
| equationsLayout | 7240 | 10 | — | 0110-giac-2.js |
| saveEqCells | 7250 | 1 | — | 0110-giac-2.js |
| buildEquations | 7251 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 7285 | 2 | — | 0110-giac-2.js |
| removeEquation | 7287 | 10 | — | 0110-giac-2.js |
| eqVarNames | 7298 | 6 | — | 0110-giac-2.js |
| eqSide | 7305 | 5 | — | 0110-giac-2.js |
| solveExpr | 7310 | 13 | — | 0110-giac-2.js |
| matrixProblem | 7324 | 4 | — | 0110-giac-2.js |
| closeForm | 7328 | 11 | editTarget | 0110-giac-2.js |
| formNext | 7340 | 4 | — | 0110-giac-2.js |
| focusBox | 7347 | 8 | editTarget | 0110-giac-2.js |
| formMove | 7356 | 11 | — | 0110-giac-2.js |
| formEnter | 7370 | 17 | — | 0110-giac-2.js |
| formChanged | 7387 | 68 | — | 0110-giac-2.js |
| revealResult | 7459 | 14 | — | 0110-giac-2.js |
| formInsert | 7474 | 16 | — | 0110-giac-2.js |
| formCalculate | 7490 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7523 | 8 | — | 0110-giac-2.js |
| formRestore | 7531 | 8 | — | 0110-giac-2.js |
| formRemember | 7540 | 19 | — | 0110-giac-2.js |
| keepDraft | 7562 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7567 | 5 | — | 0110-giac-2.js |
| formStep | 7573 | 14 | — | 0110-giac-2.js |
| formClear | 7587 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7598 | 23 | — | 0110-giac-2.js |
| matrixCells | 7622 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7632 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7645 | 8 | — | 0110-giac-2.js |
| tableIn | 7662 | 18 | — | 0110-giac-2.js |
| splitRow | 7680 | 1 | — | 0110-giac-2.js |
| pasteValue | 7696 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7704 | 10 | — | 0110-giac-2.js |
| pastedValues | 7715 | 7 | — | 0110-giac-2.js |
| pastedCells | 7723 | 8 | — | 0110-giac-2.js |
| pasteText | 7733 | 6 | — | 0110-giac-2.js |
| clipApi | 7742 | 1 | — | 0110-giac-2.js |
| clipShow | 7745 | 4 | — | 0110-giac-2.js |
| clipLook | 7749 | 8 | — | 0110-giac-2.js |
| clipPaste | 7757 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7770 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7839 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7848 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7877 | 27 | — | 0110-giac-2.js |
| parseBlock | 7905 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7919 | 21 | — | 0110-giac-2.js |
| formPaste | 7940 | 28 | — | 0110-giac-2.js |
| splitTop | 7970 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7981 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 8024 | 9 | — | 0110-giac-2.js |
| hasX | 8039 | 1 | — | 0110-giac-2.js |
| r6 | 8040 | 1 | — | 0110-giac-2.js |
| eqVars | 8041 | 4 | — | 0110-giac-2.js |
| formGraphable | 8045 | 19 | — | 0110-giac-2.js |
| resultNumbers | 8065 | 12 | — | 0110-giac-2.js |
| around | 8077 | 1 | — | 0110-giac-2.js |
| pairText | 8079 | 1 | — | 0110-giac-2.js |
| formGraph | 8080 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 8164 | 11 | — | 0120-giac-3.js |
| plotSystem | 8176 | 15 | — | 0120-giac-3.js |
| matrixRows | 8202 | 15 | — | 0120-giac-3.js |
| graphRoute | 8217 | 39 | — | 0120-giac-3.js |
| graphOf | 8256 | 23 | — | 0120-giac-3.js |
| graphLabel | 8280 | 2 | — | 0120-giac-3.js |
| plottable | 8287 | 3 | — | 0120-giac-3.js |
| updateNextBox | 8296 | 1 | — | 0120-giac-3.js |
| beforeClose | 8298 | 4 | — | 0120-giac-3.js |
| selectBox | 8304 | 17 | — | 0120-giac-3.js |
| firstPart | 8323 | 1 | — | 0120-giac-3.js |
| referenceParts | 8337 | 1 | — | 0120-giac-3.js |
| referenceText | 8338 | 1 | — | 0120-giac-3.js |
| replaceRefs | 8339 | 1 | — | 0120-giac-3.js |
| lineRefs | 8341 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 8342 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 8369 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8391 | 1 | — | 0120-giac-3.js |
| asValue | 8394 | 1 | — | 0120-giac-3.js |
| refsPut | 8396 | 23 | — | 0120-giac-3.js |
| putAns | 8425 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8436 | 1 | — | 0120-giac-3.js |
| isOwnName | 8447 | 1 | — | 0120-giac-3.js |
| ansApart | 8448 | 1 | — | 0120-giac-3.js |
| ansFixed | 8449 | 12 | — | 0120-giac-3.js |
| ansNot | 8461 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8475 | 1 | — | 0120-giac-3.js |
| hasConstant | 8508 | 4 | — | 0120-giac-3.js |
| rowValue | 8513 | 9 | — | 0120-giac-3.js |
| wrapValue | 8527 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8530 | 7 | — | 0120-giac-3.js |
| roundHowText | 8538 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8544 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8550 | 1 | — | 0120-giac-3.js |
| sureZeros | 8555 | 6 | — | 0120-giac-3.js |
| endsOf | 8562 | 4 | — | 0120-giac-3.js |
| endsOfEach | 8566 | 1 | — | 0120-giac-3.js |
| farFrom | 8568 | 8 | — | 0120-giac-3.js |
| halfUlp | 8577 | 1 | — | 0120-giac-3.js |
| keptValue | 8585 | 11 | — | 0120-giac-3.js |
| applyUnc | 8598 | 1 | — | 0120-giac-3.js |
| settlePM | 8603 | 1 | — | 0120-giac-3.js |
| settleUnc | 8608 | 24 | — | 0120-giac-3.js |
| pmRight | 8649 | 1 | — | 0120-giac-3.js |
| lossKind | 8650 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8665 | 1 | — | 0120-giac-3.js |
| lossFound | 8669 | 18 | — | 0120-giac-3.js |
| settleLoss | 8689 | 35 | — | 0120-giac-3.js |
| lossPreview | 8726 | 6 | — | 0120-giac-3.js |
| decParts | 8734 | 1 | — | 0120-giac-3.js |
| sigDigits | 8736 | 1 | — | 0120-giac-3.js |
| roundSig | 8738 | 1 | — | 0120-giac-3.js |
| decAgree | 8740 | 1 | — | 0120-giac-3.js |
| curPrecision | 8742 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8746 | 1 | — | 0120-giac-3.js |
| ansBack | 8762 | 9 | ansLater | 0120-giac-3.js |
| isSure | 8779 | 1 | — | 0120-giac-3.js |
| bigGet | 8785 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8788 | 1 | — | 0120-giac-3.js |
| bigTried | 8789 | 1 | — | 0120-giac-3.js |
| hpGet | 8790 | 1 | — | 0120-giac-3.js |
| selUnc | 8794 | 5 | — | 0120-giac-3.js |
| lineUsable | 8800 | 1 | — | 0120-giac-3.js |
| refApprox | 8802 | 7 | — | 0120-giac-3.js |
| refineRefs | 8813 | 36 | — | 0120-giac-3.js |
| askExact | 8859 | 8 | — | 0120-giac-3.js |
| askValue | 8867 | 14 | — | 0120-giac-3.js |
| sameAsShown | 8883 | 23 | — | 0120-giac-3.js |
| knowSure | 8908 | 26 | — | 0120-giac-3.js |
| sureRefs | 8935 | 6 | — | 0120-giac-3.js |
| lineAgain | 8946 | 1 | — | 0120-giac-3.js |
| ungrouped | 8947 | 1 | — | 0120-giac-3.js |
| bigExact | 8948 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8989 | 11 | — | 0120-giac-3.js |
| startsWithValue | 9001 | 6 | — | 0120-giac-3.js |
| isFunctionName | 9007 | 4 | — | 0120-giac-3.js |
| insertResult | 9012 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 9050 | 9 | — | 0120-giac-3.js |
| dropTapMark | 9059 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 9061 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 9067 | 1 | — | 0120-giac-3.js |
| paintTapMark | 9068 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 9076 | 1 | — | 0120-giac-3.js |
| renderHistory | 9084 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 9123 | 6 | — | 0120-giac-3.js |
| drawOlder | 9129 | 16 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 9146 | 1 | — | 0120-giac-3.js |
| prettyExpr | 9150 | 12 | — | 0120-giac-3.js |
| historyItem | 9163 | 62 | — | 0120-giac-3.js |
| fitResultBox | 9227 | 21 | — | 0120-giac-3.js |
| fitMatrices | 9253 | 16 | — | 0120-giac-3.js |
| oneItems | 9276 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 9277 | 1 | — | 0120-giac-3.js |
| oneLineMay | 9278 | 11 | — | 0120-giac-3.js |
| oneLines | 9289 | 14 | — | 0120-giac-3.js |
| edgeFade | 9305 | 6 | — | 0120-giac-3.js |
| fadeSel | 9315 | 1 | — | 0120-giac-3.js |
| fadesIn | 9316 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 9329 | 9 | — | 0120-giac-3.js |
| bindLongPress | 9342 | 27 | — | 0120-giac-3.js |
| placeNumbers | 9376 | 16 | numQ | 0120-giac-3.js |
| lineFsMax | 9398 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9399 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9407 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9442 | 1 | — | 0120-giac-3.js |
| historyMenu | 9443 | 93 | — | 0120-giac-3.js |
| functionOfX | 9538 | 8 | — | 0120-giac-3.js |
| outerParens | 9547 | 5 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9562 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9621 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9631 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9643 | 15 | — | 0130-next-steps-and-details-1.js |
| runStep | 9658 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9663 | 12 | — | 0130-next-steps-and-details-1.js |
| formSays | 9676 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9678 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9691 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9694 | 14 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9715 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9721 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9722 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9729 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9759 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9760 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9764 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9782 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9900 | 41 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9948 | 189 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 10137 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 10199 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 10234 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 10255 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 11369 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11383 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11386 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11392 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11393 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11410 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11414 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11415 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11427 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11437 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11499 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11539 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11672 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11709 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11716 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11717 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11729 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11730 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11731 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11732 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11738 | 27 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11765 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11777 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11784 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11800 | 47 | — | 0150-a-line-of-the.js |
| liveCell | 11854 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11896 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11905 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11914 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11923 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11933 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11949 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11957 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11963 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11979 | 1 | — | 0150-a-line-of-the.js |
| endHistEdit | 11983 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11995 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11996 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11998 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 12001 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 12007 | 12 | — | 0150-a-line-of-the.js |
| mayHide | 12023 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 12024 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 12026 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 12033 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 12054 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 12065 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 12076 | 19 | — | 0150-a-line-of-the.js |
| ownAns | 12099 | 9 | — | 0150-a-line-of-the.js |
| heldFor | 12109 | 6 | — | 0150-a-line-of-the.js |
| memValue | 12119 | 6 | — | 0150-a-line-of-the.js |
| memPut | 12126 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 12134 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 12135 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 12184 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 12188 | 11 | — | 0150-a-line-of-the.js |
| recalcNamed | 12199 | 44 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 12248 | 14 | — | 0150-a-line-of-the.js |
| defAbove | 12266 | 1 | — | 0150-a-line-of-the.js |
| namesOf | 12267 | 1 | — | 0150-a-line-of-the.js |
| usedInDef | 12268 | 1 | — | 0150-a-line-of-the.js |
| namesPast | 12268 | 1 | — | 0150-a-line-of-the.js |
| nameGone | 12268 | 1 | — | 0150-a-line-of-the.js |
| goneMessage | 12269 | 1 | — | 0150-a-line-of-the.js |
| giveLine | 12272 | 13 | — | 0150-a-line-of-the.js |
| giveNames | 12286 | 5 | — | 0150-a-line-of-the.js |
| namesBack | 12292 | 7 | — | 0150-a-line-of-the.js |
| editDependents | 12303 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 12311 | 25 | — | 0150-a-line-of-the.js |
| isAnsNow | 12339 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 12341 | 14 | — | 0150-a-line-of-the.js |
| redrawEntries | 12355 | 11 | — | 0150-a-line-of-the.js |
| revealHistLine | 12370 | 32 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12403 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12417 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12424 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12425 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12437 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12442 | 161 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12604 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12614 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12632 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12641 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12662 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12668 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12689 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12695 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12705 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12720 | 25 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12753 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12758 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12797 | 12 | — | 0150-a-line-of-the.js |
| sheetName | 12825 | 4 | — | 0150-a-line-of-the.js |
| layers | 12829 | 17 | — | 0150-a-line-of-the.js |
| panel | 12848 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12893 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12968 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12999 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 13016 | 50 | — | 0150-a-line-of-the.js |
| openRates | 13067 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 13097 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 13124 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 13129 | 14 | — | 0160-examples.js |
| runStarter | 13143 | 6 | nextOpts | 0160-examples.js |
| inRadians | 13153 | 1 | — | 0160-examples.js |
| useExample | 13295 | 4 | — | 0160-examples.js |
| openExamples | 13299 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 13335 | 8 | — | 0170-catalogs.js |
| readCatalog | 13350 | 33 | — | 0170-catalogs.js |
| addPrefixed | 13416 | 8 | — | 0170-catalogs.js |
| addCurrencies | 13424 | 7 | — | 0170-catalogs.js |
| catName | 13472 | 1 | — | 0170-catalogs.js |
| openCatalog | 13642 | 67 | — | 0170-catalogs.js |
| localName | 13714 | 8 | — | 0170-catalogs.js |
| catalogRow | 13722 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13762 | 6 | — | 0170-catalogs.js |
| argSep | 13770 | 1 | — | 0170-catalogs.js |
| syntaxText | 13771 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13782 | 4 | — | 0170-catalogs.js |
| useItem | 13786 | 5 | — | 0170-catalogs.js |
| unitText | 13829 | 5 | — | 0170-catalogs.js |
| loadSugData | 13834 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13841 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13869 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13885 | 15 | — | 0170-catalogs.js |
| unitsIn | 13902 | 14 | — | 0170-catalogs.js |
| unitNote | 13916 | 1 | — | 0170-catalogs.js |
| conversionChips | 13956 | 13 | — | 0170-catalogs.js |
| nameChips | 13971 | 40 | — | 0170-catalogs.js |
| unitCategory | 14012 | 4 | — | 0170-catalogs.js |
| showSuggest | 14016 | 11 | — | 0170-catalogs.js |
| applySuggest | 14028 | 21 | — | 0170-catalogs.js |
| ARG_WORDS | 14054 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 14096 | 62 | — | 0170-catalogs.js |
| argContext | 14164 | 18 | — | 0170-catalogs.js |
| updateArgHint | 14182 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 14219 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 14251 | 1 | — | 0180-plot.js |
| topParts | 14253 | 12 | — | 0180-plot.js |
| topEquals | 14266 | 9 | — | 0180-plot.js |
| polarText | 14276 | 1 | — | 0180-plot.js |
| lineItems | 14278 | 28 | — | 0180-plot.js |
| equal2dKey | 14310 | 1 | — | 0180-plot.js |
| equal2dFor | 14311 | 9 | — | 0180-plot.js |
| plotItems | 14320 | 7 | — | 0180-plot.js |
| itemDefines | 14330 | 1 | — | 0180-plot.js |
| boxKind | 14345 | 1 | — | 0180-plot.js |
| tRange | 14347 | 1 | — | 0180-plot.js |
| sampleCurve | 14349 | 28 | — | 0180-plot.js |
| marchCells | 14379 | 48 | — | 0180-plot.js |
| gridAxis | 14427 | 1 | — | 0180-plot.js |
| computeImplicit | 14429 | 50 | — | 0180-plot.js |
| implicitWindow | 14480 | 8 | — | 0180-plot.js |
| shownExpr | 14491 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14503 | 1 | — | 0190-sliders.js |
| fkLetters | 14506 | 4 | — | 0190-sliders.js |
| sliderLetters | 14510 | 10 | — | 0190-sliders.js |
| withSliders | 14521 | 4 | — | 0190-sliders.js |
| sliderOf | 14528 | 9 | — | 0190-sliders.js |
| sliderSet | 14537 | 5 | — | 0190-sliders.js |
| sliderValues | 14542 | 5 | — | 0190-sliders.js |
| sliderShown | 14547 | 1 | — | 0190-sliders.js |
| sliderBox | 14550 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14678 | 22 | — | 0190-sliders.js |
| sliderGif | 14702 | 39 | — | 0190-sliders.js |
| frameWithBand | 14742 | 12 | — | 0190-sliders.js |
| closedCurve | 14756 | 6 | — | 0190-sliders.js |
| selfCrossings | 14768 | 35 | — | 0190-sliders.js |
| crossesItself | 14803 | 40 | — | 0190-sliders.js |
| polarCover | 14852 | 42 | — | 0190-sliders.js |
| overlapShare | 14894 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14934 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14965 | 1 | — | 0190-sliders.js |
| curveValue | 14966 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 14987 | 23 | — | 0190-sliders.js |
| computeCurves | 15010 | 12 | — | 0190-sliders.js |
| curvesBox | 15023 | 8 | — | 0190-sliders.js |
| drawCurves | 15031 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 15051 | 10 | — | 0190-sliders.js |
| openPlot | 15061 | 213 | — | 0190-sliders.js |
| openPlotWith | 15282 | 30 | — | 0190-sliders.js |
| askEngine | 15317 | 4 | — | 0190-sliders.js |
| askNumber | 15326 | 4 | — | 0190-sliders.js |
| askText | 15332 | 1 | — | 0190-sliders.js |
| withoutC | 15336 | 8 | — | 0190-sliders.js |
| applyPending | 15345 | 45 | — | 0190-sliders.js |
| compute | 15390 | 98 | — | 0190-sliders.js |
| autoView | 15488 | 50 | — | 0190-sliders.js |
| ctlRoom | 15539 | 4 | — | 0190-sliders.js |
| withoutRoom | 15544 | 5 | — | 0190-sliders.js |
| gifRoom | 15550 | 5 | — | 0190-sliders.js |
| niceStep | 15555 | 6 | — | 0190-sliders.js |
| fmt | 15562 | 7 | — | 0190-sliders.js |
| gridValues | 15571 | 8 | — | 0190-sliders.js |
| viewOk | 15580 | 4 | — | 0190-sliders.js |
| draw | 15584 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15695 | 27 | — | 0190-sliders.js |
| shortValue | 15724 | 10 | — | 0190-sliders.js |
| zoom | 15734 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15765 | 134 | — | 0190-sliders.js |
| showPoint | 15899 | 22 | — | 0190-sliders.js |
| setItems | 15922 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15954 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 16002 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 16003 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 16008 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 16027 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 16031 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 16032 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 16047 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 16076 | 10 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 16090 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 16115 | 52 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 16177 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 16182 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 16183 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 16185 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 16189 | 10 | — | 0210-integrals-for-lengths-areas.js |
| arcText | 16201 | 13 | — | 0210-integrals-for-lengths-areas.js |
| symText | 16215 | 5 | — | 0210-integrals-for-lengths-areas.js |
| surfaceText | 16221 | 4 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 16230 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 16256 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 16274 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 16298 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 16310 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 16319 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 16322 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 16324 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 16332 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 16352 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 16375 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 16383 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 16385 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 16399 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 16425 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 16427 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 16433 | 15 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16455 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16457 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16477 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16500 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16506 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16513 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16535 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16566 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16572 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16582 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16614 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16634 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16636 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16646 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16664 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16672 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16679 | 14 | — | 0220-only-where-the-functions.js |
| intersectParts | 16696 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16708 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16721 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16723 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16728 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16734 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16735 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16737 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16738 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16745 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16755 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16763 | 51 | — | 0220-only-where-the-functions.js |
| cuspsOf | 16815 | 19 | — | 0220-only-where-the-functions.js |
| arcByValues | 16836 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16841 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16849 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16864 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16896 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 16965 | 65 | — | 0230-area.js |
| syncAreaBox | 17031 | 8 | — | 0230-area.js |
| setAreaOpen | 17041 | 11 | — | 0230-area.js |
| revToggled | 17054 | 11 | — | 0230-area.js |
| revFailed | 17073 | 6 | — | 0230-area.js |
| revLit | 17079 | 1 | — | 0230-area.js |
| revTo3d | 17080 | 25 | — | 0230-area.js |
| revHint | 17107 | 13 | — | 0230-area.js |
| revReady | 17122 | 7 | — | 0230-area.js |
| buildShapes | 17133 | 27 | — | 0230-area.js |
| buildShapes2d | 17160 | 1 | — | 0230-area.js |
| drawShape2d | 17163 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 17175 | 23 | — | 0230-area.js |
| areaG | 17198 | 1 | — | 0230-area.js |
| areaTyped | 17202 | 1 | — | 0230-area.js |
| areaPairChanged | 17203 | 69 | — | 0230-area.js |
| areaEdgeMoved | 17275 | 16 | — | 0230-area.js |
| findCrossings | 17295 | 44 | — | 0230-area.js |
| crossingsOver | 17342 | 12 | — | 0230-area.js |
| short | 17355 | 1 | — | 0230-area.js |
| splitRoots | 17357 | 8 | — | 0230-area.js |
| computeArea | 17368 | 12 | — | 0230-area.js |
| areaNotDrawn | 17381 | 10 | — | 0230-area.js |
| areaKey | 17392 | 4 | — | 0230-area.js |
| showAreaMode | 17396 | 7 | — | 0230-area.js |
| setAreaMode | 17403 | 11 | — | 0230-area.js |
| revealArea | 17415 | 9 | — | 0230-area.js |
| computeAreaOnly | 17425 | 95 | — | 0230-area.js |
| seriesY | 17522 | 11 | — | 0230-area.js |
| drawArea | 17533 | 88 | — | 0230-area.js |
| fmtK | 17622 | 5 | — | 0230-area.js |
| revState | 17628 | 4 | — | 0230-area.js |
| revUndoable | 17632 | 12 | — | 0230-area.js |
| revRestore | 17644 | 7 | — | 0230-area.js |
| revOpen | 17652 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17671 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17672 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17674 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17679 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17691 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17694 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17707 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17722 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17771 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17778 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17785 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17796 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17819 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17840 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17854 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17864 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17868 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 17923 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 17925 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 18071 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 18098 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 18189 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 18335 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 18367 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 18380 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 18396 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 18397 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 18399 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 18411 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 18424 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 18431 | 4 | — | 0240-solids-of-revolution.js |
| radText | 18435 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18446 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18652 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18669 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18835 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18853 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18856 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18880 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18900 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18907 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 18932 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 18945 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 19011 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 19124 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 19159 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 19172 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 19202 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 19224 | 1 | — | 0260-volume.js |
| shapeTo3d | 19226 | 7 | — | 0260-volume.js |
| buildVolume3d | 19233 | 146 | — | 0260-volume.js |
| volumeAuto | 19381 | 10 | — | 0260-volume.js |
| volumeAndSurface | 19393 | 7 | — | 0260-volume.js |
| drawSphere | 19402 | 26 | — | 0260-volume.js |
| clearVolume | 19429 | 8 | — | 0260-volume.js |
| setVolumeShade | 19439 | 15 | — | 0260-volume.js |
| solidNow | 19462 | 7 | — | 0260-volume.js |
| showSolidValues | 19469 | 17 | — | 0260-volume.js |
| solidRefresh | 19487 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19492 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19499 | 30 | — | 0260-volume.js |
| volumeSetup | 19530 | 10 | — | 0260-volume.js |
| realRegion | 19550 | 10 | — | 0260-volume.js |
| findRealRegion | 19560 | 58 | — | 0260-volume.js |
| signChanges | 19619 | 9 | — | 0260-volume.js |
| polar | 19628 | 1 | — | 0260-volume.js |
| regionExpr | 19631 | 6 | — | 0260-volume.js |
| regionNumeric | 19639 | 10 | — | 0260-volume.js |
| regionDigits | 19650 | 1 | — | 0260-volume.js |
| regionExact | 19656 | 1 | — | 0260-volume.js |
| regionIntegral | 19659 | 8 | — | 0260-volume.js |
| aboutValue | 19668 | 1 | — | 0260-volume.js |
| computeVolume | 19671 | 32 | — | 0260-volume.js |
| encOffer | 19706 | 9 | — | 0260-volume.js |
| computeSurface | 19717 | 71 | — | 0260-volume.js |
| encD | 19811 | 1 | — | 0260-volume.js |
| encGrid | 19813 | 5 | — | 0260-volume.js |
| encParts | 19819 | 22 | — | 0260-volume.js |
| encEdge | 19843 | 14 | — | 0260-volume.js |
| nearSimples | 19858 | 12 | — | 0260-volume.js |
| nearSimple | 19870 | 1 | — | 0260-volume.js |
| shiftSq | 19872 | 1 | — | 0260-volume.js |
| encValues | 19874 | 1 | — | 0260-volume.js |
| encRound | 19876 | 39 | — | 0260-volume.js |
| encRect | 19917 | 33 | — | 0260-volume.js |
| encSum | 19952 | 28 | — | 0260-volume.js |
| encNumeric | 19982 | 6 | — | 0260-volume.js |
| encText | 19989 | 12 | — | 0260-volume.js |
| encExpr | 20003 | 13 | — | 0260-volume.js |
| encIntegral | 20018 | 20 | — | 0260-volume.js |
| encRegion | 20041 | 34 | — | 0260-volume.js |
| computeEnclosed | 20076 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 20166 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 20167 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 20180 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 20192 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 20213 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 20215 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 20315 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 20388 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 20405 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 20405 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 20407 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 20415 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 20430 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 20438 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20444 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20479 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20489 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20501 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20585 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20591 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20600 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20679 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20681 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20690 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20715 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20746 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20812 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20832 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20845 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20856 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20857 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20863 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20921 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 20922 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 20922 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 20923 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 20924 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 20925 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 20926 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 20963 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 20977 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 20978 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 20984 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 21008 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 21017 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 21052 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 21059 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 21062 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 21069 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 21087 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 21094 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 21122 | 6 | — | 0290-3d-plot-1.js |
| hexRgb | 21128 | 1 | — | 0290-3d-plot-1.js |
| build3d | 21129 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 21319 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 21332 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 21382 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 21390 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 21406 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21440 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21458 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21459 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21466 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21472 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21484 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21489 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21504 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21523 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21544 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21594 | 10 | — | 0290-3d-plot-1.js |
| labText | 21605 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21608 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21609 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21620 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21635 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21640 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21659 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21674 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21703 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21705 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21707 | 1 | — | 0290-3d-plot-1.js |
| digits | 21709 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21719 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21723 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21730 | 29 | — | 0290-3d-plot-1.js |
| digText | 21760 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21769 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21771 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21773 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21777 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21789 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21869 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21878 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21894 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21901 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 22074 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 22101 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 22130 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 22151 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 22163 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 22176 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 22189 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 22247 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 22250 | 12 | — | 0290-3d-plot-1.js |
| specRims | 22279 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 22357 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 22388 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 22429 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22474 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22481 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22487 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22496 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22501 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22507 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22508 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22509 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22513 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22514 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22515 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22523 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22575 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22599 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22656 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22686 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22719 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22743 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22750 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22809 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22816 | 177 | — | 0300-3d-plot-2.js |
| matLook | 23027 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 23046 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 23089 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 23092 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 23093 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 23095 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 23099 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 23105 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 23220 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 23269 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 23289 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 23424 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23437 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23494 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23615 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23780 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23823 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 24024 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 24045 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 24047 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 24058 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 24077 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 24108 | 1 | — | 0310-3d-plot-3.js |
| pp | 24110 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 24113 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 24120 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 24130 | 5 | — | 0310-3d-plot-3.js |
| earClip | 24137 | 32 | — | 0310-3d-plot-3.js |
| revolve | 24175 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 24215 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 24223 | 5 | — | 0310-3d-plot-3.js |
| extrude | 24230 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 24260 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 24262 | 5 | — | 0310-3d-plot-3.js |
| headPts | 24269 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 24286 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 24300 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 24375 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24490 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24560 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24589 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24642 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24667 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24726 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24738 | 251 | — | 0310-3d-plot-3.js |
| modelData | 24990 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 24994 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25781 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25794 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25815 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25846 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 26066 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 26067 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 26069 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 26078 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 26079 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 26081 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 26084 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 26085 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 26091 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 26102 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 26103 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 26116 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 26149 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 26163 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 26183 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 26206 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 26230 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 26250 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 26267 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 26272 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 26278 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 26292 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 26293 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 26310 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 26336 | 11 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 26350 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 26374 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 26387 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 26414 | 534 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 26958 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 26964 | 1 | — | 0340-solid-from-a-profile.js |
| pfRises | 26968 | 1 | — | 0340-solid-from-a-profile.js |
| pfDec | 26969 | 1 | — | 0340-solid-from-a-profile.js |
| pfFrom | 26970 | 5 | — | 0340-solid-from-a-profile.js |
| pfPoints | 26976 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 26995 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 27053 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 27057 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 27063 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 27071 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 27084 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 27289 | 50 | sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 27346 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 27349 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 27352 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 27353 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 27354 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 27380 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 27387 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 27399 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 27408 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 27428 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27451 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27457 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27461 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27480 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27518 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27562 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27596 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27598 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27599 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27605 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27607 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27619 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27632 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27644 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27655 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27674 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27687 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27709 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27716 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27728 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27733 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27778 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27806 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27821 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27869 | 247 | — | 0370-volume-from-measured-values.js |
| showSphere | 28117 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 28142 | 14 | — | 0380-user-definitions.js |
| noteNames | 28157 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 28176 | 8 | — | 0380-user-definitions.js |
| noArgument | 28185 | 1 | — | 0380-user-definitions.js |
| savedForm | 28187 | 5 | — | 0380-user-definitions.js |
| defineAgain | 28192 | 30 | — | 0380-user-definitions.js |
| renameDef | 28226 | 9 | — | 0380-user-definitions.js |
| keepSaved | 28237 | 5 | — | 0380-user-definitions.js |
| defsNow | 28285 | 4 | — | 0380-user-definitions.js |
| definitionBack | 28291 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 28307 | 1 | — | 0380-user-definitions.js |
| openDefs | 28308 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 28463 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 28471 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 28490 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28518 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28529 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28530 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 28542 | 6 | — | 0400-history-search-selection.js |
| closeHistSearch | 28549 | 7 | histQuery | 0400-history-search-selection.js |
| filterSoon | 28558 | 4 | — | 0400-history-search-selection.js |
| filterHistory | 28562 | 27 | — | 0400-history-search-selection.js |
| openHistSelect | 28608 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28629 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28641 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28654 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28667 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28668 | 28 | — | 0400-history-search-selection.js |
| selKey | 28701 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28702 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28726 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28751 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28759 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28788 | 6 | — | 0400-history-search-selection.js |
| sameUnit | 28795 | 12 | — | 0400-history-search-selection.js |
| numbersOf | 28809 | 15 | — | 0400-history-search-selection.js |
| selMore | 28824 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 28897 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28902 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 28914 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 28915 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 28931 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 28940 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 28977 | 12 | — | 0410-memory-keys.js |
| memDecimal | 28991 | 7 | — | 0410-memory-keys.js |
| showMemory | 28998 | 12 | — | 0410-memory-keys.js |
| memOp | 29016 | 19 | memory | 0410-memory-keys.js |
| unitNow | 29036 | 1 | — | 0410-memory-keys.js |
| memRecall | 29045 | 3 | — | 0410-memory-keys.js |
| memAdd | 29050 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_24 | 29122 | 17 | — | 0420-what-is-new.js |
| NEWS_231 | 29140 | 15 | — | 0420-what-is-new.js |
| NEWS_23 | 29155 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 29172 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 29177 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 29194 | 9 | — | 0420-what-is-new.js |
| newsOlder | 29204 | 5 | — | 0420-what-is-new.js |
| CARDS | 29211 | 8 | — | 0420-what-is-new.js |
| tryTextbook | 29220 | 5 | — | 0420-what-is-new.js |
| closeNews | 29227 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 29228 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 29272 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 29295 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 29296 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 29299 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 29310 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 29312 | 4 | — | 0430-display-digits-per-screen.js |
| deviceRegion | 29340 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 29346 | 7 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 29354 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 29359 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 29368 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 29418 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 29420 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 29436 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 29446 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 29456 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 29464 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 29466 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 29487 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 29509 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 29527 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 29536 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 29553 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 29556 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 29562 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 29571 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 29581 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 29592 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29617 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29621 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29628 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29649 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29650 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29664 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29670 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29676 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29691 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29795 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29802 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 29830 | 4 | — | 0440-everyday-calculations.js |
| readBox | 29836 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 29845 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 29852 | 4 | — | 0440-everyday-calculations.js |
| monthsOf | 29859 | 1 | — | 0440-everyday-calculations.js |
| decOf | 29865 | 3 | — | 0440-everyday-calculations.js |
| decShown | 29870 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 29875 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 29876 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 29877 | 7 | — | 0440-everyday-calculations.js |
| numBox | 29886 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 29891 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 29902 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 29909 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 29933 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 29936 | 12 | — | 0440-everyday-calculations.js |
| notNumber | 29950 | 1 | — | 0440-everyday-calculations.js |
| oddBox | 29951 | 4 | — | 0440-everyday-calculations.js |
| toolSaved | 29960 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 29991 | 1 | — | 0440-everyday-calculations.js |
| taxRates | 30001 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 30006 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 30009 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 30012 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 30016 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 30027 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 30046 | 223 | — | 0440-everyday-calculations.js |
| showTable | 30271 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 30288 | 1 | — | 0440-everyday-calculations.js |
| csvText | 30290 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 30298 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 30302 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 30309 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 30318 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 30325 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 30332 | 14 | — | 0440-everyday-calculations.js |
| ROUNDING | 30355 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 30356 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 30360 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 30372 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 30386 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 30448 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 30481 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 30568 | 13 | — | 0440-everyday-calculations.js |
| moneyExamples | 30585 | 4 | — | 0440-everyday-calculations.js |
| amountSaid | 30590 | 6 | — | 0440-everyday-calculations.js |
| openSplitTool | 30596 | 33 | — | 0440-everyday-calculations.js |
| fxOf | 30634 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 30636 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30638 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30641 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30648 | 1 | — | 0440-everyday-calculations.js |
| grown | 30651 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30653 | 77 | — | 0440-everyday-calculations.js |
| yearLabel | 30733 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30735 | 34 | — | 0440-everyday-calculations.js |
| investLine | 30775 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 30782 | 1 | — | 0445-everyday-calculations-2.js |
| money | 30784 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 30785 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 30787 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 30787 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 30789 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 30791 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 30794 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 30798 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 30798 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 30800 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 30801 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 30802 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 30804 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 30806 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 30819 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 30823 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 30824 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 30828 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 30887 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 30897 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 30907 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 31005 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 31079 | 49 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 31130 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 31207 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 31251 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 31261 | 58 | — | 0445-everyday-calculations-2.js |
| eraOf | 31323 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 31330 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 31332 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 31352 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 31353 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 31354 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 31356 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 31359 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 31360 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 31406 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 31421 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 31425 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 31431 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 31437 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 31484 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 31500 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 31502 | 5 | — | 0460-statistics-1.js |
| statNum | 31508 | 12 | — | 0460-statistics-1.js |
| statNumAll | 31523 | 5 | — | 0460-statistics-1.js |
| statVal | 31532 | 4 | — | 0460-statistics-1.js |
| statPlain | 31544 | 3 | — | 0460-statistics-1.js |
| statTextTo | 31555 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 31567 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 31579 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 31592 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 31599 | 4 | — | 0460-statistics-1.js |
| statMedian | 31609 | 1 | — | 0460-statistics-1.js |
| statSum | 31613 | 5 | — | 0460-statistics-1.js |
| statOne | 31619 | 17 | — | 0460-statistics-1.js |
| allSame | 31639 | 1 | — | 0460-statistics-1.js |
| statLine | 31642 | 17 | — | 0460-statistics-1.js |
| statR2 | 31661 | 10 | — | 0460-statistics-1.js |
| statModels | 31672 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 31789 | 5 | — | 0460-statistics-1.js |
| noteAmount | 31803 | 1 | — | 0460-statistics-1.js |
| notePut | 31804 | 1 | — | 0460-statistics-1.js |
| noteSum | 31805 | 1 | — | 0460-statistics-1.js |
| cellPut | 31808 | 1 | — | 0460-statistics-1.js |
| cellSum | 31809 | 1 | — | 0460-statistics-1.js |
| noteExpand | 31810 | 21 | — | 0460-statistics-1.js |
| slipKey | 31859 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 31861 | 155 | — | 0460-statistics-1.js |
| importDecode | 32033 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 32051 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 32072 | 7 | — | 0460-statistics-1.js |
| importParse | 32080 | 33 | — | 0460-statistics-1.js |
| importFailText | 32113 | 12 | — | 0460-statistics-1.js |
| messageSheet | 32127 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 32142 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 32218 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 32242 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 32248 | 2 | — | 0460-statistics-1.js |
| noteWord | 32252 | 1 | — | 0460-statistics-1.js |
| noteUses | 32254 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 32268 | 708 | statImport | 0460-statistics-1.js |
| statLgamma | 32981 | 9 | — | 0470-statistics-2.js |
| DISTS | 32991 | 7 | — | 0470-statistics-2.js |
| distCheck | 33000 | 7 | — | 0470-statistics-2.js |
| distPdf | 33008 | 14 | — | 0470-statistics-2.js |
| distMoments | 33043 | 7 | — | 0470-statistics-2.js |
| distRange | 33050 | 8 | — | 0470-statistics-2.js |
| distExpr | 33064 | 14 | — | 0470-statistics-2.js |
| chisqQuantile | 33079 | 12 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 33099 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 33142 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 33170 | 15 | — | 0470-statistics-2.js |
| niceTicks | 33186 | 8 | — | 0470-statistics-2.js |
| tickNum | 33194 | 1 | — | 0470-statistics-2.js |
| binStep | 33198 | 10 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 33209 | 1 | — | 0470-statistics-2.js |
| fitLocked | 33211 | 1 | — | 0470-statistics-2.js |
| statsNow | 33217 | 1 | — | 0470-statistics-2.js |
| statsWith | 33224 | 7 | — | 0470-statistics-2.js |
| statOneDec | 33236 | 20 | — | 0470-statistics-2.js |
| statSqrt | 33259 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 33273 | 750 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 34027 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 34033 | 5 | — | 0470-statistics-2.js |
| unitKind | 34051 | 1 | — | 0470-statistics-2.js |
| convUnits | 34054 | 1 | — | 0470-statistics-2.js |
| unitShort | 34056 | 1 | — | 0470-statistics-2.js |
| unitName | 34058 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 34060 | 1 | — | 0470-statistics-2.js |
| unitKindName | 34061 | 1 | — | 0470-statistics-2.js |
| unitGroup | 34063 | 1 | — | 0470-statistics-2.js |
| unitBeside | 34065 | 4 | — | 0470-statistics-2.js |
| plainText | 34075 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 34077 | 6 | — | 0470-statistics-2.js |
| currencySign | 34084 | 6 | — | 0470-statistics-2.js |
| currencyOtherSigns | 34091 | 5 | — | 0470-statistics-2.js |
| unitFlag | 34097 | 1 | — | 0470-statistics-2.js |
| usualUnits | 34099 | 2 | — | 0470-statistics-2.js |
| lastUnits | 34102 | 1 | — | 0470-statistics-2.js |
| unitParts | 34104 | 13 | — | 0470-statistics-2.js |
| unitWords | 34118 | 1 | — | 0470-statistics-2.js |
| unitFind | 34120 | 21 | — | 0470-statistics-2.js |
| pickUnit | 34142 | 33 | — | 0470-statistics-2.js |
| openConverter | 34177 | 5 | — | 0470-statistics-2.js |
| convertPane | 34189 | 6 | — | 0470-statistics-2.js |
| buildConverter | 34196 | 260 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolMatches | 34660 | 7 | — | 0480-tools-1.js |
| toolTexts | 34672 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 34685 | 1 | — | 0480-tools-1.js |
| loadIT0 | 34694 | 4 | — | 0480-tools-1.js |
| toolMoment | 34703 | 1 | — | 0480-tools-1.js |
| toolCopy | 34704 | 1 | — | 0480-tools-1.js |
| toolKeep | 34705 | 1 | — | 0480-tools-1.js |
| toolMemo | 34707 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 34708 | 1 | — | 0480-tools-1.js |
| itApi | 34709 | 8 | — | 0480-tools-1.js |
| loadCAD | 34718 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 34724 | 4 | — | 0480-tools-1.js |
| cadApi | 34728 | 12 | — | 0480-tools-1.js |
| openCAD | 34740 | 4 | — | 0480-tools-1.js |
| pickCad | 34746 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 34771 | 8 | — | 0480-tools-1.js |
| cadArrived | 34779 | 26 | — | 0480-tools-1.js |
| loadAR | 34806 | 1 | — | 0480-tools-1.js |
| loadAR0 | 34809 | 4 | — | 0480-tools-1.js |
| arApi | 34815 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 34822 | 3 | — | 0480-tools-1.js |
| loadTech | 34828 | 4 | — | 0480-tools-1.js |
| jsonOf | 34832 | 1 | — | 0480-tools-1.js |
| techApi | 34833 | 23 | — | 0480-tools-1.js |
| openTech | 34856 | 3 | — | 0480-tools-1.js |
| openToolLine | 34860 | 1 | — | 0480-tools-1.js |
| itKindOf | 34865 | 17 | — | 0480-tools-1.js |
| itWork | 34882 | 4 | — | 0480-tools-1.js |
| itPreview | 34887 | 8 | — | 0480-tools-1.js |
| itCommit | 34896 | 13 | — | 0480-tools-1.js |
| updateItBand | 34912 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 34928 | 3 | — | 0480-tools-1.js |
| useTool | 34931 | 12 | — | 0480-tools-1.js |
| toolRow | 34943 | 5 | — | 0480-tools-1.js |
| openTools | 34949 | 59 | — | 0480-tools-1.js |
| PH_CATS | 35017 | 2 | — | 0480-tools-1.js |
| PV | 35020 | 23 | — | 0480-tools-1.js |
| PHYS | 35045 | 146 | — | 0480-tools-1.js |
| typedSig | 35193 | 8 | — | 0480-tools-1.js |
| sigRound | 35205 | 17 | — | 0480-tools-1.js |
| unitShow | 35223 | 1 | — | 0480-tools-1.js |
| supNum | 35224 | 1 | — | 0480-tools-1.js |
| unitDim | 35227 | 8 | — | 0480-tools-1.js |
| closedExpr | 35238 | 1 | — | 0480-tools-1.js |
| physValue | 35239 | 16 | — | 0480-tools-1.js |
| physParse | 35256 | 6 | — | 0480-tools-1.js |
| physAsk | 35275 | 1 | — | 0480-tools-1.js |
| physGate | 35277 | 21 | — | 0480-tools-1.js |
| physSolve | 35298 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 35350 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 35547 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 35548 | 1 | — | 0480-tools-1.js |
| prRng | 35551 | 5 | — | 0480-tools-1.js |
| prGcd | 35556 | 1 | — | 0480-tools-1.js |
| prQ | 35557 | 1 | — | 0480-tools-1.js |
| prQtext | 35558 | 1 | — | 0480-tools-1.js |
| prPoly | 35561 | 9 | — | 0480-tools-1.js |
| prMake | 35571 | 75 | — | 0480-tools-1.js |
| prSteps | 35647 | 1 | — | 0480-tools-1.js |
| prAsk | 35648 | 6 | — | 0480-tools-1.js |
| prAnswer | 35655 | 8 | — | 0480-tools-1.js |
| prParts | 35664 | 7 | — | 0480-tools-1.js |
| prJudge | 35672 | 23 | — | 0480-tools-1.js |
| prHint | 35696 | 11 | — | 0480-tools-1.js |
| prRedo | 35707 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 35708 | 1 | — | 0480-tools-1.js |
| prRedoDel | 35709 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 35713 | 2 | — | 0480-tools-1.js |
| prIsIT | 35715 | 1 | — | 0480-tools-1.js |
| prSub | 35716 | 1 | — | 0480-tools-1.js |
| prGroup4 | 35717 | 1 | — | 0480-tools-1.js |
| prMakeIT | 35718 | 76 | — | 0480-tools-1.js |
| prAskIT | 35794 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 35820 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 35832 | 18 | — | 0480-tools-1.js |
| prHintIT | 35851 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 35879 | 32 | — | 0480-tools-1.js |
| itGoName | 36027 | 6 | — | 0490-tools-2.js |
| itGo | 36033 | 4 | — | 0490-tools-2.js |
| itIndexInto | 36038 | 23 | — | 0490-tools-2.js |
| openITIndex | 36061 | 12 | — | 0490-tools-2.js |
| prPrintPage | 36075 | 13 | — | 0490-tools-2.js |
| prPrint | 36088 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 36098 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 36208 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 36292 | 1 | — | 0490-tools-2.js |
| cardOf | 36301 | 1 | — | 0490-tools-2.js |
| levelName | 36302 | 1 | — | 0490-tools-2.js |
| openLearn | 36303 | 31 | — | 0490-tools-2.js |
| cardGraph | 36335 | 37 | — | 0490-tools-2.js |
| cardExample | 36376 | 18 | — | 0490-tools-2.js |
| cardSection | 36394 | 1 | — | 0490-tools-2.js |
| symLearned | 36411 | 1 | — | 0490-tools-2.js |
| symDictInto | 36412 | 25 | — | 0490-tools-2.js |
| symExample | 36441 | 7 | — | 0490-tools-2.js |
| symSlider | 36449 | 28 | — | 0490-tools-2.js |
| openSymCard | 36478 | 25 | — | 0490-tools-2.js |
| openSymPractice | 36505 | 33 | — | 0490-tools-2.js |
| openCard | 36539 | 35 | — | 0490-tools-2.js |
| autoArgs | 36575 | 1 | — | 0490-tools-2.js |
| openAutoCard | 36576 | 27 | — | 0490-tools-2.js |
| keyWhere | 36607 | 8 | — | 0490-tools-2.js |
| howShown | 36615 | 1 | — | 0490-tools-2.js |
| howGo | 36616 | 1 | — | 0490-tools-2.js |
| howRow | 36617 | 9 | — | 0490-tools-2.js |
| cardForLine | 36627 | 24 | — | 0490-tools-2.js |
| cardKeys | 36652 | 1 | — | 0490-tools-2.js |
| cardHow | 36657 | 7 | — | 0490-tools-2.js |
| lsE | 36665 | 1 | — | 0490-tools-2.js |
| lsS | 36666 | 1 | — | 0490-tools-2.js |
| ownText | 36668 | 1 | — | 0490-tools-2.js |
| lessonFill | 36679 | 10 | — | 0490-tools-2.js |
| prHow | 36691 | 1 | — | 0490-tools-2.js |
| unitSheet | 36694 | 10 | — | 0490-tools-2.js |
| newestLine | 36707 | 1 | — | 0490-tools-2.js |
| openToolId | 36708 | 1 | — | 0490-tools-2.js |
| open3dTry | 36710 | 7 | — | 0490-tools-2.js |
| needLine | 36717 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 36718 | 36 | — | 0490-tools-2.js |
| openAppCard | 36754 | 9 | — | 0490-tools-2.js |
| ownFormulas | 36773 | 4 | — | 0490-tools-2.js |
| openAreaTool | 36778 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 36786 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 36798 | 8 | — | 0500-lists.js |
| openLists | 36806 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 36830 | 2 | — | 0510-result-actions.js |
| copyActs | 36832 | 1 | — | 0510-result-actions.js |
| valueSheet | 36833 | 6 | — | 0510-result-actions.js |
| resultSheet | 36847 | 11 | — | 0510-result-actions.js |
| shownToEngine | 36860 | 7 | — | 0510-result-actions.js |
| keepResult | 36875 | 8 | — | 0510-result-actions.js |
| keepResultLine | 36885 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 37061 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 37269 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 37311 | 1 | — | 0520-settings.js |
| updateChips | 37312 | 12 | — | 0520-settings.js |
| fitBar | 37332 | 6 | — | 0520-settings.js |
| fitEntry | 37357 | 31 | — | 0520-settings.js |
| fieldInSight | 37390 | 6 | — | 0520-settings.js |
| setPrecisionNow | 37400 | 10 | — | 0520-settings.js |
| precisionOther | 37411 | 6 | — | 0520-settings.js |
| cycle | 37417 | 7 | — | 0520-settings.js |
| quickNow | 37428 | 1 | — | 0520-settings.js |
| quickSheet | 37429 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 37451 | 6 | — | 0520-settings.js |
| saveSettings | 37462 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 37480 | 5 | — | 0530-about.js |
| shareApp | 37486 | 6 | — | 0530-about.js |
| sendFeedback | 37494 | 9 | — | 0530-about.js |
| openAbout | 37503 | 53 | — | 0530-about.js |
| loadLicenses | 37557 | 10 | — | 0530-about.js |
| openLicenses | 37567 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 37596 | 1 | — | 0540-pro.js |
| proPrompt | 37602 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 37639 | 5 | — | 0540-pro.js |
| openTerms | 37647 | 1 | — | 0540-pro.js |
| cautionLine | 37653 | 4 | — | 0540-pro.js |
| joinSentences | 37658 | 4 | — | 0540-pro.js |
| PRO_FIXED | 37663 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 37675 | 1 | — | 0540-pro.js |
| PRO_LINE | 37677 | 24 | — | 0540-pro.js |
| PRO_INFO | 37702 | 32 | — | 0540-pro.js |
| proFeatures | 37738 | 7 | — | 0540-pro.js |
| proIco | 37768 | 6 | — | 0540-pro.js |
| freeFeatures | 37775 | 6 | — | 0540-pro.js |
| openPro | 37781 | 7 | — | 0540-pro.js |
| proStrip | 37792 | 18 | — | 0540-pro.js |
| fillPro | 37810 | 78 | — | 0540-pro.js |
| buyPro | 37888 | 4 | — | 0540-pro.js |
| restorePro | 37892 | 5 | — | 0540-pro.js |
| proChanged | 37898 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 37914 | 30 | — | 0550-export.js |
| plainNumber | 37949 | 4 | — | 0550-export.js |
| clearHistImport | 37961 | 4 | histImport | 0550-export.js |
| importHistory | 37965 | 6 | histImport | 0550-export.js |
| csvContext | 37986 | 6 | — | 0550-export.js |
| readContext | 37992 | 13 | — | 0550-export.js |
| mapSnapshot | 38005 | 1 | — | 0550-export.js |
| fitFormOk | 38010 | 1 | — | 0550-export.js |
| histArith | 38011 | 1 | — | 0550-export.js |
| histValueOk | 38012 | 1 | — | 0550-export.js |
| saysExact | 38015 | 1 | — | 0550-export.js |
| keptValueOk | 38016 | 1 | — | 0550-export.js |
| histDec | 38024 | 1 | — | 0550-export.js |
| histKindCell | 38032 | 1 | — | 0550-export.js |
| histValueCell | 38040 | 1 | — | 0550-export.js |
| histSolFits | 38043 | 9 | — | 0550-export.js |
| histValueFits | 38055 | 21 | — | 0550-export.js |
| histToolFromFile | 38080 | 15 | — | 0550-export.js |
| exprForm | 38099 | 1 | — | 0550-export.js |
| histKeyExpr | 38100 | 1 | — | 0550-export.js |
| histFromComma | 38102 | 7 | — | 0550-export.js |
| histFromFile | 38113 | 6 | — | 0550-export.js |
| histExprFromFile | 38122 | 4 | — | 0550-export.js |
| histMinute | 38128 | 1 | — | 0550-export.js |
| histFileSame | 38141 | 23 | — | 0550-export.js |
| histAnswerKey | 38167 | 6 | — | 0550-export.js |
| histSameLine | 38176 | 2 | — | 0550-export.js |
| renumberRead | 38182 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 38197 | 6 | — | 0550-export.js |
| parseHistoryFile | 38204 | 98 | — | 0550-export.js |
| histCsvKey | 38327 | 1 | — | 0550-export.js |
| readHistoryFile | 38336 | 85 | histPinned | 0550-export.js |
| historyFileText | 38425 | 1 | — | 0550-export.js |
| exportHistory | 38428 | 18 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 38452 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 38457 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 38465 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 38475 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 38481 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 38490 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 38508 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 38538 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 38561 | 7 | — | 0560-quick-ways-into-the.js |
| saveText | 38573 | 11 | savingWhat | 0560-quick-ways-into-the.js |
| fileSaved | 38584 | 15 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 38625 | 7 | — | 0570-back-pause.js |
| resetKeys | 38636 | 5 | — | 0570-back-pause.js |
| resetSheet | 38641 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 38666 | 12 | — | 0570-back-pause.js |
| undoReady | 38680 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 38684 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 38686 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 38689 | 7 | — | 0570-back-pause.js |
| resetAll | 38696 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 38726 | 5 | — | 0570-back-pause.js |
| putBackDefs | 38735 | 23 | — | 0570-back-pause.js |
| defsOf | 38758 | 1 | — | 0570-back-pause.js |
| namesGone | 38760 | 10 | — | 0570-back-pause.js |
| putBackLater | 38773 | 7 | — | 0570-back-pause.js |
| lostSheet | 38782 | 10 | — | 0570-back-pause.js |
| resetUndo | 38792 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 38853 | 7 | — | 0570-back-pause.js |
| backupPartOf | 38862 | 4 | — | 0570-back-pause.js |
| plainObj | 38866 | 1 | — | 0570-back-pause.js |
| keptInner | 38868 | 1 | — | 0570-back-pause.js |
| nameOk | 38870 | 1 | — | 0570-back-pause.js |
| textOk | 38871 | 1 | — | 0570-back-pause.js |
| defVarOk | 38872 | 1 | — | 0570-back-pause.js |
| defFuncOk | 38873 | 1 | — | 0570-back-pause.js |
| symIdsOk | 38876 | 2 | — | 0570-back-pause.js |
| backupValue | 38879 | 57 | — | 0570-back-pause.js |
| backupCheck | 38939 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 38988 | 4 | — | 0570-back-pause.js |
| utf8Size | 39013 | 10 | — | 0570-back-pause.js |
| megabytes | 39023 | 1 | — | 0570-back-pause.js |
| groupedInt | 39024 | 1 | — | 0570-back-pause.js |
| backupOver | 39026 | 35 | — | 0570-back-pause.js |
| backupData | 39062 | 24 | — | 0570-back-pause.js |
| backupExport | 39086 | 31 | — | 0570-back-pause.js |
| backupSaved | 39118 | 12 | — | 0570-back-pause.js |
| backupImportPick | 39132 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 39150 | 13 | — | 0570-back-pause.js |
| backupArrived | 39164 | 7 | — | 0570-back-pause.js |
| backupSheet | 39172 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 39202 | 1 | — | 0570-back-pause.js |
| defineEach | 39204 | 13 | — | 0570-back-pause.js |
| backupApply | 39217 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 39268 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 39269 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 39302 | 3 | — | 0580-boot.js |
| activeSkin | 39305 | 1 | — | 0580-boot.js |
| skinFace | 39307 | 6 | — | 0580-boot.js |
| openSettingAt | 39314 | 8 | — | 0580-boot.js |
| openThemes | 39323 | 5 | — | 0580-boot.js |
| closeSkinTip | 39333 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 39334 | 21 | skinTip | 0580-boot.js |
| tellBars | 39358 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 39368 | 7 | — | 0580-boot.js |
| addKeyHint | 39376 | 4 | — | 0580-boot.js |
| syncKeyHints | 39380 | 6 | — | 0580-boot.js |
| fitKeyHints | 39388 | 13 | — | 0580-boot.js |
| applyTheme | 39402 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 39433 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 39458 | 18 | — | 0580-boot.js |
| chooseLanguage | 39479 | 5 | — | 0580-boot.js |
| langAutoLabel | 39485 | 5 | — | 0580-boot.js |
| langAutoNote | 39490 | 1 | — | 0580-boot.js |
| setLanguage | 39491 | 27 | — | 0580-boot.js |
| laterScript | 39547 | 23 | — | 0580-boot.js |
| holdTaps | 39572 | 18 | — | 0580-boot.js |
| readKatex | 39591 | 19 | — | 0580-boot.js |
| wordsMoved | 39614 | 7 | — | 0580-boot.js |
| afterStart | 39621 | 1 | — | 0580-boot.js |
| boot | 39622 | 36 | — | 0580-boot.js |
| startEngine | 39660 | 1 | engineTry | 0580-boot.js |
| tryEngine | 39662 | 47 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
| bootInTwo | 39709 | 7 | — | 0580-boot.js |
