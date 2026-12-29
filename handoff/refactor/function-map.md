# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 39,802、ページの関数の一番上の関数 1,833、共有の変数（let）121。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 25038 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 33325 | 750 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 32320 | 708 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 26458 | 534 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5992 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 34248 | 260 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| modelOverlay | 24782 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 27913 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 30098 | 223 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 15105 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 37113 | 208 | settings | 0520-settings.js |
| curveSolidShape | 18490 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 27128 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23867 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9952 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 21173 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 35402 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22860 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21945 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18713 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 12486 | 161 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| liquidMesh | 23659 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 31913 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 28352 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 19277 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 35097 | 146 | tools | 0480-tools-1.js |
| revShells | 17969 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 18233 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5290 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15809 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12656 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1955 | 8 | 10 | addToolLine, commitWork, keepResultLine, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2952 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| histNo | 1776 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11692 | 41 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1962 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2455 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 28533 | 5 | 3 | autoUpdateRates, openRates, tryEngine |
| olderLeft | 9087 | 4 | 3 | commitWork, drawOlder, renderHistory |
| selLast | 28659 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 32192 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1959 | 60 | 2 | keepLine, releaseKept |
| histSel | 1936 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1964 | 8 | 2 | liveCell, liveCellOff |
| page | 2246 | 8 | 2 | setPage, settingsChanged |
| sugData | 13846 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1938 | 5 | 2 | memAdd, memOp |
| backupTip | 39327 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1936 | 4 | 2 | closeNews, showNews |
| fromBand | 1965 | 4 | 2 | hideFromBand, showFromBand |
| committing | 5914 | 4 | 2 | commit, commitWork |
| stopping | 5914 | 4 | 2 | commit, commitWork |
| ansLater | 584 | 3 | 2 | ansAgain, ansBack |
| skinTip | 39392 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 352 | 2 | 2 | hideToast, toast |
| liveComposing | 1964 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 2035 | 2 | 2 | autoFold, foldKeys |
| refitT | 917 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 1003 | 1 | 2 | openSettings, saveSettings |
| previewAgain | 3751 | 1 | 2 | runPreview, stopPreview |
| commitWaiting | 5914 | 1 | 2 | commitWork, tryEngine |
| nextOpts | 13167 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13846 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 38010 | 1 | 2 | clearHistImport, importHistory |
| savingWhat | 38632 | 1 | 2 | fileSaved, saveText |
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
| digitsSeen | 29507 | 4 | 1 | digitsMark |
| histQuery | 1936 | 3 | 1 | closeHistSearch |
| histReveal | 1968 | 3 | 1 | revealHistLine |
| pinch | 2095 | 3 | 1 | bindPinch |
| engineName | 37522 | 3 | 1 | tryEngine |
| ansFromPage | 594 | 2 | 1 | setAnsFromPage |
| progEl | 2627 | 2 | 1 | progBand |
| rpnEl | 2827 | 2 | 1 | rpnPaint |
| previewTimer | 3751 | 2 | 1 | exprChanged |
| busyTimer | 5914 | 2 | 1 | commitWork |
| flashTimer | 6285 | 2 | 1 | flashRecorded |
| iRad | 16223 | 2 | 1 | computeCurveSolid |
| engineError | 37522 | 2 | 1 | tryEngine |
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
| startHistEdit | 11742 | 27 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11769 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11781 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11788 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11804 | 47 | — | 0150-a-line-of-the.js |
| liveCell | 11858 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11900 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11909 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11918 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11927 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11937 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11953 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11961 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11967 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11983 | 1 | — | 0150-a-line-of-the.js |
| endHistEdit | 11987 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11999 | 1 | — | 0150-a-line-of-the.js |
| escRe | 12000 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 12002 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 12005 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 12011 | 12 | — | 0150-a-line-of-the.js |
| mayHide | 12027 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 12028 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 12030 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 12037 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 12058 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 12069 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 12080 | 19 | — | 0150-a-line-of-the.js |
| ownAns | 12103 | 9 | — | 0150-a-line-of-the.js |
| heldFor | 12113 | 6 | — | 0150-a-line-of-the.js |
| memValue | 12123 | 6 | — | 0150-a-line-of-the.js |
| memPut | 12130 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 12138 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 12139 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 12188 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 12192 | 12 | — | 0150-a-line-of-the.js |
| recalcNamed | 12204 | 45 | — | 0150-a-line-of-the.js |
| spreadAsked | 12258 | 7 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 12270 | 14 | — | 0150-a-line-of-the.js |
| defAbove | 12288 | 1 | — | 0150-a-line-of-the.js |
| namesOf | 12289 | 1 | — | 0150-a-line-of-the.js |
| usedInDef | 12290 | 1 | — | 0150-a-line-of-the.js |
| namesPast | 12290 | 1 | — | 0150-a-line-of-the.js |
| nameGone | 12290 | 1 | — | 0150-a-line-of-the.js |
| ownNames | 12294 | 11 | — | 0150-a-line-of-the.js |
| staleNote | 12305 | 1 | — | 0150-a-line-of-the.js |
| goneMessage | 12306 | 1 | — | 0150-a-line-of-the.js |
| giveLine | 12312 | 16 | — | 0150-a-line-of-the.js |
| giveNames | 12329 | 6 | — | 0150-a-line-of-the.js |
| namesBack | 12336 | 7 | — | 0150-a-line-of-the.js |
| editDependents | 12347 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 12355 | 25 | — | 0150-a-line-of-the.js |
| isAnsNow | 12383 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 12385 | 14 | — | 0150-a-line-of-the.js |
| redrawEntries | 12399 | 11 | — | 0150-a-line-of-the.js |
| revealHistLine | 12414 | 32 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12447 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12461 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12468 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12469 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12481 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12486 | 161 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12648 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12658 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12676 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12685 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12706 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12712 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12733 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12739 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12749 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12764 | 25 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12797 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12802 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12841 | 12 | — | 0150-a-line-of-the.js |
| sheetName | 12869 | 4 | — | 0150-a-line-of-the.js |
| layers | 12873 | 17 | — | 0150-a-line-of-the.js |
| panel | 12892 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12937 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 13012 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 13043 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 13060 | 50 | — | 0150-a-line-of-the.js |
| openRates | 13111 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 13141 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 13168 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 13173 | 14 | — | 0160-examples.js |
| runStarter | 13187 | 6 | nextOpts | 0160-examples.js |
| inRadians | 13197 | 1 | — | 0160-examples.js |
| useExample | 13339 | 4 | — | 0160-examples.js |
| openExamples | 13343 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 13379 | 8 | — | 0170-catalogs.js |
| readCatalog | 13394 | 33 | — | 0170-catalogs.js |
| addPrefixed | 13460 | 8 | — | 0170-catalogs.js |
| addCurrencies | 13468 | 7 | — | 0170-catalogs.js |
| catName | 13516 | 1 | — | 0170-catalogs.js |
| openCatalog | 13686 | 67 | — | 0170-catalogs.js |
| localName | 13758 | 8 | — | 0170-catalogs.js |
| catalogRow | 13766 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13806 | 6 | — | 0170-catalogs.js |
| argSep | 13814 | 1 | — | 0170-catalogs.js |
| syntaxText | 13815 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13826 | 4 | — | 0170-catalogs.js |
| useItem | 13830 | 5 | — | 0170-catalogs.js |
| unitText | 13873 | 5 | — | 0170-catalogs.js |
| loadSugData | 13878 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13885 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13913 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13929 | 15 | — | 0170-catalogs.js |
| unitsIn | 13946 | 14 | — | 0170-catalogs.js |
| unitNote | 13960 | 1 | — | 0170-catalogs.js |
| conversionChips | 14000 | 13 | — | 0170-catalogs.js |
| nameChips | 14015 | 40 | — | 0170-catalogs.js |
| unitCategory | 14056 | 4 | — | 0170-catalogs.js |
| showSuggest | 14060 | 11 | — | 0170-catalogs.js |
| applySuggest | 14072 | 21 | — | 0170-catalogs.js |
| ARG_WORDS | 14098 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 14140 | 62 | — | 0170-catalogs.js |
| argContext | 14208 | 18 | — | 0170-catalogs.js |
| updateArgHint | 14226 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 14263 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 14295 | 1 | — | 0180-plot.js |
| topParts | 14297 | 12 | — | 0180-plot.js |
| topEquals | 14310 | 9 | — | 0180-plot.js |
| polarText | 14320 | 1 | — | 0180-plot.js |
| lineItems | 14322 | 28 | — | 0180-plot.js |
| equal2dKey | 14354 | 1 | — | 0180-plot.js |
| equal2dFor | 14355 | 9 | — | 0180-plot.js |
| plotItems | 14364 | 7 | — | 0180-plot.js |
| itemDefines | 14374 | 1 | — | 0180-plot.js |
| boxKind | 14389 | 1 | — | 0180-plot.js |
| tRange | 14391 | 1 | — | 0180-plot.js |
| sampleCurve | 14393 | 28 | — | 0180-plot.js |
| marchCells | 14423 | 48 | — | 0180-plot.js |
| gridAxis | 14471 | 1 | — | 0180-plot.js |
| computeImplicit | 14473 | 50 | — | 0180-plot.js |
| implicitWindow | 14524 | 8 | — | 0180-plot.js |
| shownExpr | 14535 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14547 | 1 | — | 0190-sliders.js |
| fkLetters | 14550 | 4 | — | 0190-sliders.js |
| sliderLetters | 14554 | 10 | — | 0190-sliders.js |
| withSliders | 14565 | 4 | — | 0190-sliders.js |
| sliderOf | 14572 | 9 | — | 0190-sliders.js |
| sliderSet | 14581 | 5 | — | 0190-sliders.js |
| sliderValues | 14586 | 5 | — | 0190-sliders.js |
| sliderShown | 14591 | 1 | — | 0190-sliders.js |
| sliderBox | 14594 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14722 | 22 | — | 0190-sliders.js |
| sliderGif | 14746 | 39 | — | 0190-sliders.js |
| frameWithBand | 14786 | 12 | — | 0190-sliders.js |
| closedCurve | 14800 | 6 | — | 0190-sliders.js |
| selfCrossings | 14812 | 35 | — | 0190-sliders.js |
| crossesItself | 14847 | 40 | — | 0190-sliders.js |
| polarCover | 14896 | 42 | — | 0190-sliders.js |
| overlapShare | 14938 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14978 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 15009 | 1 | — | 0190-sliders.js |
| curveValue | 15010 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 15031 | 23 | — | 0190-sliders.js |
| computeCurves | 15054 | 12 | — | 0190-sliders.js |
| curvesBox | 15067 | 8 | — | 0190-sliders.js |
| drawCurves | 15075 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 15095 | 10 | — | 0190-sliders.js |
| openPlot | 15105 | 213 | — | 0190-sliders.js |
| openPlotWith | 15326 | 30 | — | 0190-sliders.js |
| askEngine | 15361 | 4 | — | 0190-sliders.js |
| askNumber | 15370 | 4 | — | 0190-sliders.js |
| askText | 15376 | 1 | — | 0190-sliders.js |
| withoutC | 15380 | 8 | — | 0190-sliders.js |
| applyPending | 15389 | 45 | — | 0190-sliders.js |
| compute | 15434 | 98 | — | 0190-sliders.js |
| autoView | 15532 | 50 | — | 0190-sliders.js |
| ctlRoom | 15583 | 4 | — | 0190-sliders.js |
| withoutRoom | 15588 | 5 | — | 0190-sliders.js |
| gifRoom | 15594 | 5 | — | 0190-sliders.js |
| niceStep | 15599 | 6 | — | 0190-sliders.js |
| fmt | 15606 | 7 | — | 0190-sliders.js |
| gridValues | 15615 | 8 | — | 0190-sliders.js |
| viewOk | 15624 | 4 | — | 0190-sliders.js |
| draw | 15628 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15739 | 27 | — | 0190-sliders.js |
| shortValue | 15768 | 10 | — | 0190-sliders.js |
| zoom | 15778 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15809 | 134 | — | 0190-sliders.js |
| showPoint | 15943 | 22 | — | 0190-sliders.js |
| setItems | 15966 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15998 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 16046 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 16047 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 16052 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 16071 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 16075 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 16076 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 16091 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 16120 | 10 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 16134 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 16159 | 52 | — | 0200-calculus-in-the-2d.js |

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
| realEdge | 16557 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16579 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16610 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16616 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16626 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16658 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16678 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16680 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16690 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16708 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16716 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16723 | 14 | — | 0220-only-where-the-functions.js |
| intersectParts | 16740 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16752 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16765 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16767 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16772 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16778 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16779 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16781 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16782 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16789 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16799 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16807 | 51 | — | 0220-only-where-the-functions.js |
| cuspsOf | 16859 | 19 | — | 0220-only-where-the-functions.js |
| arcByValues | 16880 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16885 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16893 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16908 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16940 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 17009 | 65 | — | 0230-area.js |
| syncAreaBox | 17075 | 8 | — | 0230-area.js |
| setAreaOpen | 17085 | 11 | — | 0230-area.js |
| revToggled | 17098 | 11 | — | 0230-area.js |
| revFailed | 17117 | 6 | — | 0230-area.js |
| revLit | 17123 | 1 | — | 0230-area.js |
| revTo3d | 17124 | 25 | — | 0230-area.js |
| revHint | 17151 | 13 | — | 0230-area.js |
| revReady | 17166 | 7 | — | 0230-area.js |
| buildShapes | 17177 | 27 | — | 0230-area.js |
| buildShapes2d | 17204 | 1 | — | 0230-area.js |
| drawShape2d | 17207 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 17219 | 23 | — | 0230-area.js |
| areaG | 17242 | 1 | — | 0230-area.js |
| areaTyped | 17246 | 1 | — | 0230-area.js |
| areaPairChanged | 17247 | 69 | — | 0230-area.js |
| areaEdgeMoved | 17319 | 16 | — | 0230-area.js |
| findCrossings | 17339 | 44 | — | 0230-area.js |
| crossingsOver | 17386 | 12 | — | 0230-area.js |
| short | 17399 | 1 | — | 0230-area.js |
| splitRoots | 17401 | 8 | — | 0230-area.js |
| computeArea | 17412 | 12 | — | 0230-area.js |
| areaNotDrawn | 17425 | 10 | — | 0230-area.js |
| areaKey | 17436 | 4 | — | 0230-area.js |
| showAreaMode | 17440 | 7 | — | 0230-area.js |
| setAreaMode | 17447 | 11 | — | 0230-area.js |
| revealArea | 17459 | 9 | — | 0230-area.js |
| computeAreaOnly | 17469 | 95 | — | 0230-area.js |
| seriesY | 17566 | 11 | — | 0230-area.js |
| drawArea | 17577 | 88 | — | 0230-area.js |
| fmtK | 17666 | 5 | — | 0230-area.js |
| revState | 17672 | 4 | — | 0230-area.js |
| revUndoable | 17676 | 12 | — | 0230-area.js |
| revRestore | 17688 | 7 | — | 0230-area.js |
| revOpen | 17696 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17715 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17716 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17718 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17723 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17735 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17738 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17751 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17766 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17815 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17822 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17829 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17840 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17863 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17884 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17898 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17908 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17912 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 17967 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 17969 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 18115 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 18142 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 18233 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 18379 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 18411 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 18424 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 18440 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 18441 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 18443 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 18455 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 18468 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 18475 | 4 | — | 0240-solids-of-revolution.js |
| radText | 18479 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18490 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18696 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18713 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18879 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18897 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18900 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18924 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18944 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18951 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 18976 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 18989 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 19055 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 19168 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 19203 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 19216 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 19246 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 19268 | 1 | — | 0260-volume.js |
| shapeTo3d | 19270 | 7 | — | 0260-volume.js |
| buildVolume3d | 19277 | 146 | — | 0260-volume.js |
| volumeAuto | 19425 | 10 | — | 0260-volume.js |
| volumeAndSurface | 19437 | 7 | — | 0260-volume.js |
| drawSphere | 19446 | 26 | — | 0260-volume.js |
| clearVolume | 19473 | 8 | — | 0260-volume.js |
| setVolumeShade | 19483 | 15 | — | 0260-volume.js |
| solidNow | 19506 | 7 | — | 0260-volume.js |
| showSolidValues | 19513 | 17 | — | 0260-volume.js |
| solidRefresh | 19531 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19536 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19543 | 30 | — | 0260-volume.js |
| volumeSetup | 19574 | 10 | — | 0260-volume.js |
| realRegion | 19594 | 10 | — | 0260-volume.js |
| findRealRegion | 19604 | 58 | — | 0260-volume.js |
| signChanges | 19663 | 9 | — | 0260-volume.js |
| polar | 19672 | 1 | — | 0260-volume.js |
| regionExpr | 19675 | 6 | — | 0260-volume.js |
| regionNumeric | 19683 | 10 | — | 0260-volume.js |
| regionDigits | 19694 | 1 | — | 0260-volume.js |
| regionExact | 19700 | 1 | — | 0260-volume.js |
| regionIntegral | 19703 | 8 | — | 0260-volume.js |
| aboutValue | 19712 | 1 | — | 0260-volume.js |
| computeVolume | 19715 | 32 | — | 0260-volume.js |
| encOffer | 19750 | 9 | — | 0260-volume.js |
| computeSurface | 19761 | 71 | — | 0260-volume.js |
| encD | 19855 | 1 | — | 0260-volume.js |
| encGrid | 19857 | 5 | — | 0260-volume.js |
| encParts | 19863 | 22 | — | 0260-volume.js |
| encEdge | 19887 | 14 | — | 0260-volume.js |
| nearSimples | 19902 | 12 | — | 0260-volume.js |
| nearSimple | 19914 | 1 | — | 0260-volume.js |
| shiftSq | 19916 | 1 | — | 0260-volume.js |
| encValues | 19918 | 1 | — | 0260-volume.js |
| encRound | 19920 | 39 | — | 0260-volume.js |
| encRect | 19961 | 33 | — | 0260-volume.js |
| encSum | 19996 | 28 | — | 0260-volume.js |
| encNumeric | 20026 | 6 | — | 0260-volume.js |
| encText | 20033 | 12 | — | 0260-volume.js |
| encExpr | 20047 | 13 | — | 0260-volume.js |
| encIntegral | 20062 | 20 | — | 0260-volume.js |
| encRegion | 20085 | 34 | — | 0260-volume.js |
| computeEnclosed | 20120 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 20210 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 20211 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 20224 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 20236 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 20257 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 20259 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 20359 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 20432 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 20449 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 20449 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 20451 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 20459 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 20474 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 20482 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20488 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20523 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20533 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20545 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20629 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20635 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20644 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20723 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20725 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20734 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20759 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20790 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20856 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20876 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20889 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20900 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20901 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20907 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20965 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 20966 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 20966 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 20967 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 20968 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 20969 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 20970 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 21007 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 21021 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 21022 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 21028 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 21052 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 21061 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 21096 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 21103 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 21106 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 21113 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 21131 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 21138 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 21166 | 6 | — | 0290-3d-plot-1.js |
| hexRgb | 21172 | 1 | — | 0290-3d-plot-1.js |
| build3d | 21173 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 21363 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 21376 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 21426 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 21434 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 21450 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21484 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21502 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21503 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21510 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21516 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21528 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21533 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21548 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21567 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21588 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21638 | 10 | — | 0290-3d-plot-1.js |
| labText | 21649 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21652 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21653 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21664 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21679 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21684 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21703 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21718 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21747 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21749 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21751 | 1 | — | 0290-3d-plot-1.js |
| digits | 21753 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21763 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21767 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21774 | 29 | — | 0290-3d-plot-1.js |
| digText | 21804 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21813 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21815 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21817 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21821 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21833 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21913 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21922 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21938 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21945 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 22118 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 22145 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 22174 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 22195 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 22207 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 22220 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 22233 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 22291 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 22294 | 12 | — | 0290-3d-plot-1.js |
| specRims | 22323 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 22401 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 22432 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 22473 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22518 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22525 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22531 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22540 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22545 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22551 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22552 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22553 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22557 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22558 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22559 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22567 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22619 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22643 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22700 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22730 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22763 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22787 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22794 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22853 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22860 | 177 | — | 0300-3d-plot-2.js |
| matLook | 23071 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 23090 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 23133 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 23136 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 23137 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 23139 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 23143 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 23149 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 23264 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 23313 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 23333 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 23468 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23481 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23538 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23659 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23824 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23867 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 24068 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 24089 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 24091 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 24102 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 24121 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 24152 | 1 | — | 0310-3d-plot-3.js |
| pp | 24154 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 24157 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 24164 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 24174 | 5 | — | 0310-3d-plot-3.js |
| earClip | 24181 | 32 | — | 0310-3d-plot-3.js |
| revolve | 24219 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 24259 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 24267 | 5 | — | 0310-3d-plot-3.js |
| extrude | 24274 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 24304 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 24306 | 5 | — | 0310-3d-plot-3.js |
| headPts | 24313 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 24330 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 24344 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 24419 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24534 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24604 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24633 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24686 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24711 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24770 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24782 | 251 | — | 0310-3d-plot-3.js |
| modelData | 25034 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 25038 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25825 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25838 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25859 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25890 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 26110 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 26111 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 26113 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 26122 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 26123 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 26125 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 26128 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 26129 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 26135 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 26146 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 26147 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 26160 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 26193 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 26207 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 26227 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 26250 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 26274 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 26294 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 26311 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 26316 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 26322 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 26336 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 26337 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 26354 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 26380 | 11 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 26394 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 26418 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 26431 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 26458 | 534 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 27002 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 27008 | 1 | — | 0340-solid-from-a-profile.js |
| pfRises | 27012 | 1 | — | 0340-solid-from-a-profile.js |
| pfDec | 27013 | 1 | — | 0340-solid-from-a-profile.js |
| pfFrom | 27014 | 5 | — | 0340-solid-from-a-profile.js |
| pfPoints | 27020 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 27039 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 27097 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 27101 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 27107 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 27115 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 27128 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 27333 | 50 | sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 27390 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 27393 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 27396 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 27397 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 27398 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 27424 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 27431 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 27443 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 27452 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 27472 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27495 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27501 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27505 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27524 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27562 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27606 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27640 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27642 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27643 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27649 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27651 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27663 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27676 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27688 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27699 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27718 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27731 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27753 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27760 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27772 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27777 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27822 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27850 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27865 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27913 | 247 | — | 0370-volume-from-measured-values.js |
| showSphere | 28161 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 28186 | 14 | — | 0380-user-definitions.js |
| noteNames | 28201 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 28220 | 8 | — | 0380-user-definitions.js |
| noArgument | 28229 | 1 | — | 0380-user-definitions.js |
| savedForm | 28231 | 5 | — | 0380-user-definitions.js |
| defineAgain | 28236 | 30 | — | 0380-user-definitions.js |
| renameDef | 28270 | 9 | — | 0380-user-definitions.js |
| keepSaved | 28281 | 5 | — | 0380-user-definitions.js |
| defsNow | 28329 | 4 | — | 0380-user-definitions.js |
| definitionBack | 28335 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 28351 | 1 | — | 0380-user-definitions.js |
| openDefs | 28352 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 28507 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 28515 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 28534 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28562 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28573 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28574 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 28586 | 6 | — | 0400-history-search-selection.js |
| closeHistSearch | 28593 | 7 | histQuery | 0400-history-search-selection.js |
| filterSoon | 28602 | 4 | — | 0400-history-search-selection.js |
| filterHistory | 28606 | 27 | — | 0400-history-search-selection.js |
| fitSelBar | 28652 | 5 | — | 0400-history-search-selection.js |
| openHistSelect | 28660 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28681 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28693 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28706 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28719 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28720 | 28 | — | 0400-history-search-selection.js |
| selKey | 28753 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28754 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28778 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28803 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28811 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28840 | 6 | — | 0400-history-search-selection.js |
| sameUnit | 28847 | 12 | — | 0400-history-search-selection.js |
| numbersOf | 28861 | 15 | — | 0400-history-search-selection.js |
| selMore | 28876 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 28949 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28954 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 28966 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 28967 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 28983 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 28992 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 29029 | 12 | — | 0410-memory-keys.js |
| memDecimal | 29043 | 7 | — | 0410-memory-keys.js |
| showMemory | 29050 | 12 | — | 0410-memory-keys.js |
| memOp | 29068 | 19 | memory | 0410-memory-keys.js |
| unitNow | 29088 | 1 | — | 0410-memory-keys.js |
| memRecall | 29097 | 3 | — | 0410-memory-keys.js |
| memAdd | 29102 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_24 | 29174 | 17 | — | 0420-what-is-new.js |
| NEWS_231 | 29192 | 15 | — | 0420-what-is-new.js |
| NEWS_23 | 29207 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 29224 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 29229 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 29246 | 9 | — | 0420-what-is-new.js |
| newsOlder | 29256 | 5 | — | 0420-what-is-new.js |
| CARDS | 29263 | 8 | — | 0420-what-is-new.js |
| tryTextbook | 29272 | 5 | — | 0420-what-is-new.js |
| closeNews | 29279 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 29280 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 29324 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 29347 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 29348 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 29351 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 29362 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 29364 | 4 | — | 0430-display-digits-per-screen.js |
| deviceRegion | 29392 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 29398 | 7 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 29406 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 29411 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 29420 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 29470 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 29472 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 29488 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 29498 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 29508 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 29516 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 29518 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 29539 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 29561 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 29579 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 29588 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 29605 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 29608 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 29614 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 29623 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 29633 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 29644 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29669 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29673 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29680 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29701 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29702 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29716 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29722 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29728 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29743 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29847 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29854 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 29882 | 4 | — | 0440-everyday-calculations.js |
| readBox | 29888 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 29897 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 29904 | 4 | — | 0440-everyday-calculations.js |
| monthsOf | 29911 | 1 | — | 0440-everyday-calculations.js |
| decOf | 29917 | 3 | — | 0440-everyday-calculations.js |
| decShown | 29922 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 29927 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 29928 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 29929 | 7 | — | 0440-everyday-calculations.js |
| numBox | 29938 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 29943 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 29954 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 29961 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 29985 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 29988 | 12 | — | 0440-everyday-calculations.js |
| notNumber | 30002 | 1 | — | 0440-everyday-calculations.js |
| oddBox | 30003 | 4 | — | 0440-everyday-calculations.js |
| toolSaved | 30012 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 30043 | 1 | — | 0440-everyday-calculations.js |
| taxRates | 30053 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 30058 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 30061 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 30064 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 30068 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 30079 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 30098 | 223 | — | 0440-everyday-calculations.js |
| showTable | 30323 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 30340 | 1 | — | 0440-everyday-calculations.js |
| csvText | 30342 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 30350 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 30354 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 30361 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 30370 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 30377 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 30384 | 14 | — | 0440-everyday-calculations.js |
| ROUNDING | 30407 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 30408 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 30412 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 30424 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 30438 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 30500 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 30533 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 30620 | 13 | — | 0440-everyday-calculations.js |
| moneyExamples | 30637 | 4 | — | 0440-everyday-calculations.js |
| amountSaid | 30642 | 6 | — | 0440-everyday-calculations.js |
| openSplitTool | 30648 | 33 | — | 0440-everyday-calculations.js |
| fxOf | 30686 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 30688 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30690 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30693 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30700 | 1 | — | 0440-everyday-calculations.js |
| grown | 30703 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30705 | 77 | — | 0440-everyday-calculations.js |
| yearLabel | 30785 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30787 | 34 | — | 0440-everyday-calculations.js |
| investLine | 30827 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 30834 | 1 | — | 0445-everyday-calculations-2.js |
| money | 30836 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 30837 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 30839 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 30839 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 30841 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 30843 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 30846 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 30850 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 30850 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 30852 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 30853 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 30854 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 30856 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 30858 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 30871 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 30875 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 30876 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 30880 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 30939 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 30949 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 30959 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 31057 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 31131 | 49 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 31182 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 31259 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 31303 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 31313 | 58 | — | 0445-everyday-calculations-2.js |
| eraOf | 31375 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 31382 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 31384 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 31404 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 31405 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 31406 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 31408 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 31411 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 31412 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 31458 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 31473 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 31477 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 31483 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 31489 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 31536 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 31552 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 31554 | 5 | — | 0460-statistics-1.js |
| statNum | 31560 | 12 | — | 0460-statistics-1.js |
| statNumAll | 31575 | 5 | — | 0460-statistics-1.js |
| statVal | 31584 | 4 | — | 0460-statistics-1.js |
| statPlain | 31596 | 3 | — | 0460-statistics-1.js |
| statTextTo | 31607 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 31619 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 31631 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 31644 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 31651 | 4 | — | 0460-statistics-1.js |
| statMedian | 31661 | 1 | — | 0460-statistics-1.js |
| statSum | 31665 | 5 | — | 0460-statistics-1.js |
| statOne | 31671 | 17 | — | 0460-statistics-1.js |
| allSame | 31691 | 1 | — | 0460-statistics-1.js |
| statLine | 31694 | 17 | — | 0460-statistics-1.js |
| statR2 | 31713 | 10 | — | 0460-statistics-1.js |
| statModels | 31724 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 31841 | 5 | — | 0460-statistics-1.js |
| noteAmount | 31855 | 1 | — | 0460-statistics-1.js |
| notePut | 31856 | 1 | — | 0460-statistics-1.js |
| noteSum | 31857 | 1 | — | 0460-statistics-1.js |
| cellPut | 31860 | 1 | — | 0460-statistics-1.js |
| cellSum | 31861 | 1 | — | 0460-statistics-1.js |
| noteExpand | 31862 | 21 | — | 0460-statistics-1.js |
| slipKey | 31911 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 31913 | 155 | — | 0460-statistics-1.js |
| importDecode | 32085 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 32103 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 32124 | 7 | — | 0460-statistics-1.js |
| importParse | 32132 | 33 | — | 0460-statistics-1.js |
| importFailText | 32165 | 12 | — | 0460-statistics-1.js |
| messageSheet | 32179 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 32194 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 32270 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 32294 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 32300 | 2 | — | 0460-statistics-1.js |
| noteWord | 32304 | 1 | — | 0460-statistics-1.js |
| noteUses | 32306 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 32320 | 708 | statImport | 0460-statistics-1.js |
| statLgamma | 33033 | 9 | — | 0470-statistics-2.js |
| DISTS | 33043 | 7 | — | 0470-statistics-2.js |
| distCheck | 33052 | 7 | — | 0470-statistics-2.js |
| distPdf | 33060 | 14 | — | 0470-statistics-2.js |
| distMoments | 33095 | 7 | — | 0470-statistics-2.js |
| distRange | 33102 | 8 | — | 0470-statistics-2.js |
| distExpr | 33116 | 14 | — | 0470-statistics-2.js |
| chisqQuantile | 33131 | 12 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 33151 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 33194 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 33222 | 15 | — | 0470-statistics-2.js |
| niceTicks | 33238 | 8 | — | 0470-statistics-2.js |
| tickNum | 33246 | 1 | — | 0470-statistics-2.js |
| binStep | 33250 | 10 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 33261 | 1 | — | 0470-statistics-2.js |
| fitLocked | 33263 | 1 | — | 0470-statistics-2.js |
| statsNow | 33269 | 1 | — | 0470-statistics-2.js |
| statsWith | 33276 | 7 | — | 0470-statistics-2.js |
| statOneDec | 33288 | 20 | — | 0470-statistics-2.js |
| statSqrt | 33311 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 33325 | 750 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 34079 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 34085 | 5 | — | 0470-statistics-2.js |
| unitKind | 34103 | 1 | — | 0470-statistics-2.js |
| convUnits | 34106 | 1 | — | 0470-statistics-2.js |
| unitShort | 34108 | 1 | — | 0470-statistics-2.js |
| unitName | 34110 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 34112 | 1 | — | 0470-statistics-2.js |
| unitKindName | 34113 | 1 | — | 0470-statistics-2.js |
| unitGroup | 34115 | 1 | — | 0470-statistics-2.js |
| unitBeside | 34117 | 4 | — | 0470-statistics-2.js |
| plainText | 34127 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 34129 | 6 | — | 0470-statistics-2.js |
| currencySign | 34136 | 6 | — | 0470-statistics-2.js |
| currencyOtherSigns | 34143 | 5 | — | 0470-statistics-2.js |
| unitFlag | 34149 | 1 | — | 0470-statistics-2.js |
| usualUnits | 34151 | 2 | — | 0470-statistics-2.js |
| lastUnits | 34154 | 1 | — | 0470-statistics-2.js |
| unitParts | 34156 | 13 | — | 0470-statistics-2.js |
| unitWords | 34170 | 1 | — | 0470-statistics-2.js |
| unitFind | 34172 | 21 | — | 0470-statistics-2.js |
| pickUnit | 34194 | 33 | — | 0470-statistics-2.js |
| openConverter | 34229 | 5 | — | 0470-statistics-2.js |
| convertPane | 34241 | 6 | — | 0470-statistics-2.js |
| buildConverter | 34248 | 260 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolMatches | 34712 | 7 | — | 0480-tools-1.js |
| toolTexts | 34724 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 34737 | 1 | — | 0480-tools-1.js |
| loadIT0 | 34746 | 4 | — | 0480-tools-1.js |
| toolMoment | 34755 | 1 | — | 0480-tools-1.js |
| toolCopy | 34756 | 1 | — | 0480-tools-1.js |
| toolKeep | 34757 | 1 | — | 0480-tools-1.js |
| toolMemo | 34759 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 34760 | 1 | — | 0480-tools-1.js |
| itApi | 34761 | 8 | — | 0480-tools-1.js |
| loadCAD | 34770 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 34776 | 4 | — | 0480-tools-1.js |
| cadApi | 34780 | 12 | — | 0480-tools-1.js |
| openCAD | 34792 | 4 | — | 0480-tools-1.js |
| pickCad | 34798 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 34823 | 8 | — | 0480-tools-1.js |
| cadArrived | 34831 | 26 | — | 0480-tools-1.js |
| loadAR | 34858 | 1 | — | 0480-tools-1.js |
| loadAR0 | 34861 | 4 | — | 0480-tools-1.js |
| arApi | 34867 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 34874 | 3 | — | 0480-tools-1.js |
| loadTech | 34880 | 4 | — | 0480-tools-1.js |
| jsonOf | 34884 | 1 | — | 0480-tools-1.js |
| techApi | 34885 | 23 | — | 0480-tools-1.js |
| openTech | 34908 | 3 | — | 0480-tools-1.js |
| openToolLine | 34912 | 1 | — | 0480-tools-1.js |
| itKindOf | 34917 | 17 | — | 0480-tools-1.js |
| itWork | 34934 | 4 | — | 0480-tools-1.js |
| itPreview | 34939 | 8 | — | 0480-tools-1.js |
| itCommit | 34948 | 13 | — | 0480-tools-1.js |
| updateItBand | 34964 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 34980 | 3 | — | 0480-tools-1.js |
| useTool | 34983 | 12 | — | 0480-tools-1.js |
| toolRow | 34995 | 5 | — | 0480-tools-1.js |
| openTools | 35001 | 59 | — | 0480-tools-1.js |
| PH_CATS | 35069 | 2 | — | 0480-tools-1.js |
| PV | 35072 | 23 | — | 0480-tools-1.js |
| PHYS | 35097 | 146 | — | 0480-tools-1.js |
| typedSig | 35245 | 8 | — | 0480-tools-1.js |
| sigRound | 35257 | 17 | — | 0480-tools-1.js |
| unitShow | 35275 | 1 | — | 0480-tools-1.js |
| supNum | 35276 | 1 | — | 0480-tools-1.js |
| unitDim | 35279 | 8 | — | 0480-tools-1.js |
| closedExpr | 35290 | 1 | — | 0480-tools-1.js |
| physValue | 35291 | 16 | — | 0480-tools-1.js |
| physParse | 35308 | 6 | — | 0480-tools-1.js |
| physAsk | 35327 | 1 | — | 0480-tools-1.js |
| physGate | 35329 | 21 | — | 0480-tools-1.js |
| physSolve | 35350 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 35402 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 35599 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 35600 | 1 | — | 0480-tools-1.js |
| prRng | 35603 | 5 | — | 0480-tools-1.js |
| prGcd | 35608 | 1 | — | 0480-tools-1.js |
| prQ | 35609 | 1 | — | 0480-tools-1.js |
| prQtext | 35610 | 1 | — | 0480-tools-1.js |
| prPoly | 35613 | 9 | — | 0480-tools-1.js |
| prMake | 35623 | 75 | — | 0480-tools-1.js |
| prSteps | 35699 | 1 | — | 0480-tools-1.js |
| prAsk | 35700 | 6 | — | 0480-tools-1.js |
| prAnswer | 35707 | 8 | — | 0480-tools-1.js |
| prParts | 35716 | 7 | — | 0480-tools-1.js |
| prJudge | 35724 | 23 | — | 0480-tools-1.js |
| prHint | 35748 | 11 | — | 0480-tools-1.js |
| prRedo | 35759 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 35760 | 1 | — | 0480-tools-1.js |
| prRedoDel | 35761 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 35765 | 2 | — | 0480-tools-1.js |
| prIsIT | 35767 | 1 | — | 0480-tools-1.js |
| prSub | 35768 | 1 | — | 0480-tools-1.js |
| prGroup4 | 35769 | 1 | — | 0480-tools-1.js |
| prMakeIT | 35770 | 76 | — | 0480-tools-1.js |
| prAskIT | 35846 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 35872 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 35884 | 18 | — | 0480-tools-1.js |
| prHintIT | 35903 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 35931 | 32 | — | 0480-tools-1.js |
| itGoName | 36079 | 6 | — | 0490-tools-2.js |
| itGo | 36085 | 4 | — | 0490-tools-2.js |
| itIndexInto | 36090 | 23 | — | 0490-tools-2.js |
| openITIndex | 36113 | 12 | — | 0490-tools-2.js |
| prPrintPage | 36127 | 13 | — | 0490-tools-2.js |
| prPrint | 36140 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 36150 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 36260 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 36344 | 1 | — | 0490-tools-2.js |
| cardOf | 36353 | 1 | — | 0490-tools-2.js |
| levelName | 36354 | 1 | — | 0490-tools-2.js |
| openLearn | 36355 | 31 | — | 0490-tools-2.js |
| cardGraph | 36387 | 37 | — | 0490-tools-2.js |
| cardExample | 36428 | 18 | — | 0490-tools-2.js |
| cardSection | 36446 | 1 | — | 0490-tools-2.js |
| symLearned | 36463 | 1 | — | 0490-tools-2.js |
| symDictInto | 36464 | 25 | — | 0490-tools-2.js |
| symExample | 36493 | 7 | — | 0490-tools-2.js |
| symSlider | 36501 | 28 | — | 0490-tools-2.js |
| openSymCard | 36530 | 25 | — | 0490-tools-2.js |
| openSymPractice | 36557 | 33 | — | 0490-tools-2.js |
| openCard | 36591 | 35 | — | 0490-tools-2.js |
| autoArgs | 36627 | 1 | — | 0490-tools-2.js |
| openAutoCard | 36628 | 27 | — | 0490-tools-2.js |
| keyWhere | 36659 | 8 | — | 0490-tools-2.js |
| howShown | 36667 | 1 | — | 0490-tools-2.js |
| howGo | 36668 | 1 | — | 0490-tools-2.js |
| howRow | 36669 | 9 | — | 0490-tools-2.js |
| cardForLine | 36679 | 24 | — | 0490-tools-2.js |
| cardKeys | 36704 | 1 | — | 0490-tools-2.js |
| cardHow | 36709 | 7 | — | 0490-tools-2.js |
| lsE | 36717 | 1 | — | 0490-tools-2.js |
| lsS | 36718 | 1 | — | 0490-tools-2.js |
| ownText | 36720 | 1 | — | 0490-tools-2.js |
| lessonFill | 36731 | 10 | — | 0490-tools-2.js |
| prHow | 36743 | 1 | — | 0490-tools-2.js |
| unitSheet | 36746 | 10 | — | 0490-tools-2.js |
| newestLine | 36759 | 1 | — | 0490-tools-2.js |
| openToolId | 36760 | 1 | — | 0490-tools-2.js |
| open3dTry | 36762 | 7 | — | 0490-tools-2.js |
| needLine | 36769 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 36770 | 36 | — | 0490-tools-2.js |
| openAppCard | 36806 | 9 | — | 0490-tools-2.js |
| ownFormulas | 36825 | 4 | — | 0490-tools-2.js |
| openAreaTool | 36830 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 36838 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 36850 | 8 | — | 0500-lists.js |
| openLists | 36858 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 36882 | 2 | — | 0510-result-actions.js |
| copyActs | 36884 | 1 | — | 0510-result-actions.js |
| valueSheet | 36885 | 6 | — | 0510-result-actions.js |
| resultSheet | 36899 | 11 | — | 0510-result-actions.js |
| shownToEngine | 36912 | 7 | — | 0510-result-actions.js |
| keepResult | 36927 | 8 | — | 0510-result-actions.js |
| keepResultLine | 36937 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 37113 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 37321 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 37363 | 1 | — | 0520-settings.js |
| updateChips | 37364 | 12 | — | 0520-settings.js |
| fitBar | 37384 | 6 | — | 0520-settings.js |
| fitEntry | 37409 | 31 | — | 0520-settings.js |
| fieldInSight | 37442 | 6 | — | 0520-settings.js |
| setPrecisionNow | 37452 | 10 | — | 0520-settings.js |
| precisionOther | 37463 | 6 | — | 0520-settings.js |
| cycle | 37469 | 7 | — | 0520-settings.js |
| quickNow | 37480 | 1 | — | 0520-settings.js |
| quickSheet | 37481 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 37503 | 6 | — | 0520-settings.js |
| saveSettings | 37514 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 37532 | 5 | — | 0530-about.js |
| shareApp | 37538 | 6 | — | 0530-about.js |
| sendFeedback | 37546 | 9 | — | 0530-about.js |
| openAbout | 37555 | 53 | — | 0530-about.js |
| loadLicenses | 37609 | 10 | — | 0530-about.js |
| openLicenses | 37619 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 37648 | 1 | — | 0540-pro.js |
| proPrompt | 37654 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 37691 | 5 | — | 0540-pro.js |
| openTerms | 37699 | 1 | — | 0540-pro.js |
| cautionLine | 37705 | 4 | — | 0540-pro.js |
| joinSentences | 37710 | 4 | — | 0540-pro.js |
| PRO_FIXED | 37715 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 37727 | 1 | — | 0540-pro.js |
| PRO_LINE | 37729 | 24 | — | 0540-pro.js |
| PRO_INFO | 37754 | 32 | — | 0540-pro.js |
| proFeatures | 37790 | 7 | — | 0540-pro.js |
| proIco | 37820 | 6 | — | 0540-pro.js |
| freeFeatures | 37827 | 6 | — | 0540-pro.js |
| openPro | 37833 | 7 | — | 0540-pro.js |
| proStrip | 37844 | 18 | — | 0540-pro.js |
| fillPro | 37862 | 78 | — | 0540-pro.js |
| buyPro | 37940 | 4 | — | 0540-pro.js |
| restorePro | 37944 | 5 | — | 0540-pro.js |
| proChanged | 37950 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 37966 | 30 | — | 0550-export.js |
| plainNumber | 38001 | 4 | — | 0550-export.js |
| clearHistImport | 38013 | 4 | histImport | 0550-export.js |
| importHistory | 38017 | 6 | histImport | 0550-export.js |
| csvContext | 38038 | 6 | — | 0550-export.js |
| readContext | 38044 | 13 | — | 0550-export.js |
| mapSnapshot | 38057 | 1 | — | 0550-export.js |
| fitFormOk | 38062 | 1 | — | 0550-export.js |
| histArith | 38063 | 1 | — | 0550-export.js |
| histValueOk | 38064 | 1 | — | 0550-export.js |
| saysExact | 38067 | 1 | — | 0550-export.js |
| keptValueOk | 38068 | 1 | — | 0550-export.js |
| histDec | 38076 | 1 | — | 0550-export.js |
| histStale | 38087 | 1 | — | 0550-export.js |
| histOwn | 38089 | 1 | — | 0550-export.js |
| histKindCell | 38090 | 1 | — | 0550-export.js |
| histValueCell | 38098 | 1 | — | 0550-export.js |
| histSolFits | 38101 | 9 | — | 0550-export.js |
| histValueFits | 38113 | 21 | — | 0550-export.js |
| histToolFromFile | 38138 | 15 | — | 0550-export.js |
| exprForm | 38157 | 1 | — | 0550-export.js |
| histKeyExpr | 38158 | 1 | — | 0550-export.js |
| histFromComma | 38160 | 7 | — | 0550-export.js |
| histFromFile | 38171 | 6 | — | 0550-export.js |
| histExprFromFile | 38180 | 4 | — | 0550-export.js |
| histMinute | 38186 | 1 | — | 0550-export.js |
| histFileSame | 38199 | 23 | — | 0550-export.js |
| histAnswerKey | 38225 | 6 | — | 0550-export.js |
| histSameLine | 38234 | 2 | — | 0550-export.js |
| renumberRead | 38240 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 38255 | 6 | — | 0550-export.js |
| parseHistoryFile | 38262 | 100 | — | 0550-export.js |
| histCsvKey | 38387 | 1 | — | 0550-export.js |
| readHistoryFile | 38396 | 85 | histPinned | 0550-export.js |
| historyFileText | 38485 | 1 | — | 0550-export.js |
| exportHistory | 38488 | 18 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 38512 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 38517 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 38525 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 38535 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 38541 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 38550 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 38568 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 38598 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 38621 | 7 | — | 0560-quick-ways-into-the.js |
| saveText | 38633 | 11 | savingWhat | 0560-quick-ways-into-the.js |
| fileSaved | 38644 | 15 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 38685 | 7 | — | 0570-back-pause.js |
| resetKeys | 38696 | 5 | — | 0570-back-pause.js |
| resetSheet | 38701 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 38726 | 12 | — | 0570-back-pause.js |
| undoReady | 38740 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 38744 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 38746 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 38749 | 7 | — | 0570-back-pause.js |
| resetAll | 38756 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 38786 | 5 | — | 0570-back-pause.js |
| putBackDefs | 38795 | 23 | — | 0570-back-pause.js |
| defsOf | 38818 | 1 | — | 0570-back-pause.js |
| namesGone | 38820 | 10 | — | 0570-back-pause.js |
| putBackLater | 38833 | 7 | — | 0570-back-pause.js |
| lostSheet | 38842 | 10 | — | 0570-back-pause.js |
| resetUndo | 38852 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 38913 | 7 | — | 0570-back-pause.js |
| backupPartOf | 38922 | 4 | — | 0570-back-pause.js |
| plainObj | 38926 | 1 | — | 0570-back-pause.js |
| keptInner | 38928 | 1 | — | 0570-back-pause.js |
| nameOk | 38930 | 1 | — | 0570-back-pause.js |
| textOk | 38931 | 1 | — | 0570-back-pause.js |
| defVarOk | 38932 | 1 | — | 0570-back-pause.js |
| defFuncOk | 38933 | 1 | — | 0570-back-pause.js |
| symIdsOk | 38936 | 2 | — | 0570-back-pause.js |
| backupValue | 38939 | 57 | — | 0570-back-pause.js |
| backupCheck | 38999 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 39048 | 4 | — | 0570-back-pause.js |
| utf8Size | 39073 | 10 | — | 0570-back-pause.js |
| megabytes | 39083 | 1 | — | 0570-back-pause.js |
| groupedInt | 39084 | 1 | — | 0570-back-pause.js |
| backupOver | 39086 | 35 | — | 0570-back-pause.js |
| backupData | 39122 | 24 | — | 0570-back-pause.js |
| backupExport | 39146 | 31 | — | 0570-back-pause.js |
| backupSaved | 39178 | 12 | — | 0570-back-pause.js |
| backupImportPick | 39192 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 39210 | 13 | — | 0570-back-pause.js |
| backupArrived | 39224 | 7 | — | 0570-back-pause.js |
| backupSheet | 39232 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 39262 | 1 | — | 0570-back-pause.js |
| defineEach | 39264 | 13 | — | 0570-back-pause.js |
| backupApply | 39277 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 39328 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 39329 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 39362 | 3 | — | 0580-boot.js |
| activeSkin | 39365 | 1 | — | 0580-boot.js |
| skinFace | 39367 | 6 | — | 0580-boot.js |
| openSettingAt | 39374 | 8 | — | 0580-boot.js |
| openThemes | 39383 | 5 | — | 0580-boot.js |
| closeSkinTip | 39393 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 39394 | 21 | skinTip | 0580-boot.js |
| tellBars | 39418 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 39428 | 7 | — | 0580-boot.js |
| addKeyHint | 39436 | 4 | — | 0580-boot.js |
| syncKeyHints | 39440 | 6 | — | 0580-boot.js |
| fitKeyHints | 39448 | 13 | — | 0580-boot.js |
| applyTheme | 39462 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 39493 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 39518 | 18 | — | 0580-boot.js |
| chooseLanguage | 39539 | 5 | — | 0580-boot.js |
| langAutoLabel | 39545 | 5 | — | 0580-boot.js |
| langAutoNote | 39550 | 1 | — | 0580-boot.js |
| setLanguage | 39551 | 27 | — | 0580-boot.js |
| laterScript | 39607 | 23 | — | 0580-boot.js |
| holdTaps | 39632 | 18 | — | 0580-boot.js |
| readKatex | 39651 | 19 | — | 0580-boot.js |
| wordsMoved | 39674 | 7 | — | 0580-boot.js |
| afterStart | 39681 | 1 | — | 0580-boot.js |
| boot | 39682 | 36 | — | 0580-boot.js |
| startEngine | 39720 | 1 | engineTry | 0580-boot.js |
| tryEngine | 39722 | 47 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
| bootInTwo | 39769 | 7 | — | 0580-boot.js |
