# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 39,947、ページの関数の一番上の関数 1,835、共有の変数（let）121。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 25086 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 33421 | 752 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 32416 | 708 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 26521 | 534 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5992 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 34346 | 260 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| modelOverlay | 24830 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 27976 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 30163 | 238 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 15110 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 37253 | 208 | settings | 0520-settings.js |
| curveSolidShape | 18536 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 27191 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23915 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9952 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 21219 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 35506 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22908 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21991 | 172 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18759 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 12491 | 161 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| liquidMesh | 23707 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 32009 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 28417 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 19323 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 35197 | 146 | tools | 0480-tools-1.js |
| revShells | 18015 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 18279 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5290 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15830 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12661 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1955 | 8 | 10 | addToolLine, commitWork, keepResultLine, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2952 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| histNo | 1776 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11692 | 41 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1962 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2455 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 28598 | 5 | 3 | autoUpdateRates, openRates, tryEngine |
| olderLeft | 9087 | 4 | 3 | commitWork, drawOlder, renderHistory |
| selLast | 28724 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 32288 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1959 | 60 | 2 | keepLine, releaseKept |
| histSel | 1936 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1964 | 8 | 2 | liveCell, liveCellOff |
| page | 2247 | 8 | 2 | setPage, settingsChanged |
| sugData | 13851 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1938 | 5 | 2 | memAdd, memOp |
| backupTip | 39471 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1936 | 4 | 2 | closeNews, showNews |
| fromBand | 1965 | 4 | 2 | hideFromBand, showFromBand |
| committing | 5914 | 4 | 2 | commit, commitWork |
| stopping | 5914 | 4 | 2 | commit, commitWork |
| ansLater | 584 | 3 | 2 | ansAgain, ansBack |
| skinTip | 39536 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 352 | 2 | 2 | hideToast, toast |
| liveComposing | 1964 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 2034 | 2 | 2 | autoFold, foldKeys |
| refitT | 917 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 1003 | 1 | 2 | openSettings, saveSettings |
| previewAgain | 3751 | 1 | 2 | runPreview, stopPreview |
| commitWaiting | 5914 | 1 | 2 | commitWork, tryEngine |
| nextOpts | 13172 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13851 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 38152 | 1 | 2 | clearHistImport, importHistory |
| savingWhat | 38776 | 1 | 2 | fileSaved, saveText |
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
| digitsSeen | 29572 | 4 | 1 | digitsMark |
| histQuery | 1936 | 3 | 1 | closeHistSearch |
| histReveal | 1968 | 3 | 1 | revealHistLine |
| pinch | 2096 | 3 | 1 | bindPinch |
| engineName | 37664 | 3 | 1 | tryEngine |
| ansFromPage | 594 | 2 | 1 | setAnsFromPage |
| progEl | 2627 | 2 | 1 | progBand |
| rpnEl | 2827 | 2 | 1 | rpnPaint |
| previewTimer | 3751 | 2 | 1 | exprChanged |
| busyTimer | 5914 | 2 | 1 | commitWork |
| flashTimer | 6285 | 2 | 1 | flashRecorded |
| iRad | 16245 | 2 | 1 | computeCurveSolid |
| engineError | 37664 | 2 | 1 | tryEngine |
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
| addToolLine | 11793 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11809 | 47 | — | 0150-a-line-of-the.js |
| liveCell | 11863 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11905 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11914 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11923 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11932 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11942 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11958 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11966 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11972 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11988 | 1 | — | 0150-a-line-of-the.js |
| endHistEdit | 11992 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 12004 | 1 | — | 0150-a-line-of-the.js |
| escRe | 12005 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 12007 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 12010 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 12016 | 12 | — | 0150-a-line-of-the.js |
| mayHide | 12032 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 12033 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 12035 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 12042 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 12063 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 12074 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 12085 | 19 | — | 0150-a-line-of-the.js |
| ownAns | 12108 | 9 | — | 0150-a-line-of-the.js |
| heldFor | 12118 | 6 | — | 0150-a-line-of-the.js |
| memValue | 12128 | 6 | — | 0150-a-line-of-the.js |
| memPut | 12135 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 12143 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 12144 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 12193 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 12197 | 12 | — | 0150-a-line-of-the.js |
| recalcNamed | 12209 | 45 | — | 0150-a-line-of-the.js |
| spreadAsked | 12263 | 7 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 12275 | 14 | — | 0150-a-line-of-the.js |
| defAbove | 12293 | 1 | — | 0150-a-line-of-the.js |
| namesOf | 12294 | 1 | — | 0150-a-line-of-the.js |
| usedInDef | 12295 | 1 | — | 0150-a-line-of-the.js |
| namesPast | 12295 | 1 | — | 0150-a-line-of-the.js |
| nameGone | 12295 | 1 | — | 0150-a-line-of-the.js |
| ownNames | 12299 | 11 | — | 0150-a-line-of-the.js |
| staleNote | 12310 | 1 | — | 0150-a-line-of-the.js |
| goneMessage | 12311 | 1 | — | 0150-a-line-of-the.js |
| giveLine | 12317 | 16 | — | 0150-a-line-of-the.js |
| giveNames | 12334 | 6 | — | 0150-a-line-of-the.js |
| namesBack | 12341 | 7 | — | 0150-a-line-of-the.js |
| editDependents | 12352 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 12360 | 25 | — | 0150-a-line-of-the.js |
| isAnsNow | 12388 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 12390 | 14 | — | 0150-a-line-of-the.js |
| redrawEntries | 12404 | 11 | — | 0150-a-line-of-the.js |
| revealHistLine | 12419 | 32 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12452 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12466 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12473 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12474 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12486 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12491 | 161 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12653 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12663 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12681 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12690 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12711 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12717 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12738 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12744 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12754 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12769 | 25 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12802 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12807 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12846 | 12 | — | 0150-a-line-of-the.js |
| sheetName | 12874 | 4 | — | 0150-a-line-of-the.js |
| layers | 12878 | 17 | — | 0150-a-line-of-the.js |
| panel | 12897 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12942 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 13017 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 13048 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 13065 | 50 | — | 0150-a-line-of-the.js |
| openRates | 13116 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 13146 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 13173 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 13178 | 14 | — | 0160-examples.js |
| runStarter | 13192 | 6 | nextOpts | 0160-examples.js |
| inRadians | 13202 | 1 | — | 0160-examples.js |
| useExample | 13344 | 4 | — | 0160-examples.js |
| openExamples | 13348 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 13384 | 8 | — | 0170-catalogs.js |
| readCatalog | 13399 | 33 | — | 0170-catalogs.js |
| addPrefixed | 13465 | 8 | — | 0170-catalogs.js |
| addCurrencies | 13473 | 7 | — | 0170-catalogs.js |
| catName | 13521 | 1 | — | 0170-catalogs.js |
| openCatalog | 13691 | 67 | — | 0170-catalogs.js |
| localName | 13763 | 8 | — | 0170-catalogs.js |
| catalogRow | 13771 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13811 | 6 | — | 0170-catalogs.js |
| argSep | 13819 | 1 | — | 0170-catalogs.js |
| syntaxText | 13820 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13831 | 4 | — | 0170-catalogs.js |
| useItem | 13835 | 5 | — | 0170-catalogs.js |
| unitText | 13878 | 5 | — | 0170-catalogs.js |
| loadSugData | 13883 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13890 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13918 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13934 | 15 | — | 0170-catalogs.js |
| unitsIn | 13951 | 14 | — | 0170-catalogs.js |
| unitNote | 13965 | 1 | — | 0170-catalogs.js |
| conversionChips | 14005 | 13 | — | 0170-catalogs.js |
| nameChips | 14020 | 40 | — | 0170-catalogs.js |
| unitCategory | 14061 | 4 | — | 0170-catalogs.js |
| showSuggest | 14065 | 11 | — | 0170-catalogs.js |
| applySuggest | 14077 | 21 | — | 0170-catalogs.js |
| ARG_WORDS | 14103 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 14145 | 62 | — | 0170-catalogs.js |
| argContext | 14213 | 18 | — | 0170-catalogs.js |
| updateArgHint | 14231 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 14268 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 14300 | 1 | — | 0180-plot.js |
| topParts | 14302 | 12 | — | 0180-plot.js |
| topEquals | 14315 | 9 | — | 0180-plot.js |
| polarText | 14325 | 1 | — | 0180-plot.js |
| lineItems | 14327 | 28 | — | 0180-plot.js |
| equal2dKey | 14359 | 1 | — | 0180-plot.js |
| equal2dFor | 14360 | 9 | — | 0180-plot.js |
| plotItems | 14369 | 7 | — | 0180-plot.js |
| itemDefines | 14379 | 1 | — | 0180-plot.js |
| boxKind | 14394 | 1 | — | 0180-plot.js |
| tRange | 14396 | 1 | — | 0180-plot.js |
| sampleCurve | 14398 | 28 | — | 0180-plot.js |
| marchCells | 14428 | 48 | — | 0180-plot.js |
| gridAxis | 14476 | 1 | — | 0180-plot.js |
| computeImplicit | 14478 | 50 | — | 0180-plot.js |
| implicitWindow | 14529 | 8 | — | 0180-plot.js |
| shownExpr | 14540 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14552 | 1 | — | 0190-sliders.js |
| fkLetters | 14555 | 4 | — | 0190-sliders.js |
| sliderLetters | 14559 | 10 | — | 0190-sliders.js |
| withSliders | 14570 | 4 | — | 0190-sliders.js |
| sliderOf | 14577 | 9 | — | 0190-sliders.js |
| sliderSet | 14586 | 5 | — | 0190-sliders.js |
| sliderValues | 14591 | 5 | — | 0190-sliders.js |
| sliderShown | 14596 | 1 | — | 0190-sliders.js |
| sliderBox | 14599 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14727 | 22 | — | 0190-sliders.js |
| sliderGif | 14751 | 39 | — | 0190-sliders.js |
| frameWithBand | 14791 | 12 | — | 0190-sliders.js |
| closedCurve | 14805 | 6 | — | 0190-sliders.js |
| selfCrossings | 14817 | 35 | — | 0190-sliders.js |
| crossesItself | 14852 | 40 | — | 0190-sliders.js |
| polarCover | 14901 | 42 | — | 0190-sliders.js |
| overlapShare | 14943 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14983 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 15014 | 1 | — | 0190-sliders.js |
| curveValue | 15015 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 15036 | 23 | — | 0190-sliders.js |
| computeCurves | 15059 | 12 | — | 0190-sliders.js |
| curvesBox | 15072 | 8 | — | 0190-sliders.js |
| drawCurves | 15080 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 15100 | 10 | — | 0190-sliders.js |
| openPlot | 15110 | 213 | — | 0190-sliders.js |
| openPlotWith | 15331 | 30 | — | 0190-sliders.js |
| askEngine | 15366 | 4 | — | 0190-sliders.js |
| askNumber | 15375 | 4 | — | 0190-sliders.js |
| askText | 15381 | 1 | — | 0190-sliders.js |
| withoutC | 15385 | 8 | — | 0190-sliders.js |
| applyPending | 15394 | 45 | — | 0190-sliders.js |
| compute | 15453 | 100 | — | 0190-sliders.js |
| autoView | 15553 | 50 | — | 0190-sliders.js |
| ctlRoom | 15604 | 4 | — | 0190-sliders.js |
| withoutRoom | 15609 | 5 | — | 0190-sliders.js |
| gifRoom | 15615 | 5 | — | 0190-sliders.js |
| niceStep | 15620 | 6 | — | 0190-sliders.js |
| fmt | 15627 | 7 | — | 0190-sliders.js |
| gridValues | 15636 | 8 | — | 0190-sliders.js |
| viewOk | 15645 | 4 | — | 0190-sliders.js |
| draw | 15649 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15760 | 27 | — | 0190-sliders.js |
| shortValue | 15789 | 10 | — | 0190-sliders.js |
| zoom | 15799 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15830 | 134 | — | 0190-sliders.js |
| showPoint | 15964 | 22 | — | 0190-sliders.js |
| setItems | 15987 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 16019 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 16067 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 16068 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 16073 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 16092 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 16096 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 16097 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 16112 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 16141 | 10 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 16155 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 16180 | 53 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 16243 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 16248 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 16249 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 16251 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 16255 | 10 | — | 0210-integrals-for-lengths-areas.js |
| arcText | 16267 | 13 | — | 0210-integrals-for-lengths-areas.js |
| symText | 16281 | 5 | — | 0210-integrals-for-lengths-areas.js |
| surfaceText | 16287 | 4 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 16296 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 16322 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 16340 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 16364 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 16376 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 16385 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 16388 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 16390 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 16398 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 16418 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 16441 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 16449 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 16451 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 16465 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 16491 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 16493 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 16499 | 15 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16521 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16523 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16543 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16566 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16572 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16580 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16602 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16633 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16639 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16649 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16681 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16701 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16703 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16713 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16731 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16739 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16748 | 27 | — | 0220-only-where-the-functions.js |
| intersectParts | 16778 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16790 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16803 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16805 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16810 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16816 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16817 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16819 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16820 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16827 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16837 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16845 | 51 | — | 0220-only-where-the-functions.js |
| cuspsOf | 16897 | 19 | — | 0220-only-where-the-functions.js |
| arcByValues | 16918 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16923 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16931 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16946 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16978 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 17047 | 65 | — | 0230-area.js |
| syncAreaBox | 17113 | 8 | — | 0230-area.js |
| setAreaOpen | 17123 | 11 | — | 0230-area.js |
| revToggled | 17136 | 11 | — | 0230-area.js |
| revFailed | 17155 | 6 | — | 0230-area.js |
| revLit | 17161 | 1 | — | 0230-area.js |
| revTo3d | 17162 | 25 | — | 0230-area.js |
| revHint | 17189 | 13 | — | 0230-area.js |
| revReady | 17204 | 7 | — | 0230-area.js |
| buildShapes | 17215 | 27 | — | 0230-area.js |
| buildShapes2d | 17242 | 1 | — | 0230-area.js |
| drawShape2d | 17245 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 17257 | 23 | — | 0230-area.js |
| areaG | 17280 | 1 | — | 0230-area.js |
| areaTyped | 17284 | 1 | — | 0230-area.js |
| areaPairChanged | 17285 | 69 | — | 0230-area.js |
| areaEdgeMoved | 17357 | 16 | — | 0230-area.js |
| findCrossings | 17377 | 52 | — | 0230-area.js |
| crossingsOver | 17432 | 12 | — | 0230-area.js |
| short | 17445 | 1 | — | 0230-area.js |
| splitRoots | 17447 | 8 | — | 0230-area.js |
| computeArea | 17458 | 12 | — | 0230-area.js |
| areaNotDrawn | 17471 | 10 | — | 0230-area.js |
| areaKey | 17482 | 4 | — | 0230-area.js |
| showAreaMode | 17486 | 7 | — | 0230-area.js |
| setAreaMode | 17493 | 11 | — | 0230-area.js |
| revealArea | 17505 | 9 | — | 0230-area.js |
| computeAreaOnly | 17515 | 95 | — | 0230-area.js |
| seriesY | 17612 | 11 | — | 0230-area.js |
| drawArea | 17623 | 88 | — | 0230-area.js |
| fmtK | 17712 | 5 | — | 0230-area.js |
| revState | 17718 | 4 | — | 0230-area.js |
| revUndoable | 17722 | 12 | — | 0230-area.js |
| revRestore | 17734 | 7 | — | 0230-area.js |
| revOpen | 17742 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17761 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17762 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17764 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17769 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17781 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17784 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17797 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17812 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17861 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17868 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17875 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17886 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17909 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17930 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17944 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17954 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17958 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 18013 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 18015 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 18161 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 18188 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 18279 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 18425 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 18457 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 18470 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 18486 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 18487 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 18489 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 18501 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 18514 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 18521 | 4 | — | 0240-solids-of-revolution.js |
| radText | 18525 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18536 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18742 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18759 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18925 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18943 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18946 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18970 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18990 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18997 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 19022 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 19035 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 19101 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 19214 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 19249 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 19262 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 19292 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 19314 | 1 | — | 0260-volume.js |
| shapeTo3d | 19316 | 7 | — | 0260-volume.js |
| buildVolume3d | 19323 | 146 | — | 0260-volume.js |
| volumeAuto | 19471 | 10 | — | 0260-volume.js |
| volumeAndSurface | 19483 | 7 | — | 0260-volume.js |
| drawSphere | 19492 | 26 | — | 0260-volume.js |
| clearVolume | 19519 | 8 | — | 0260-volume.js |
| setVolumeShade | 19529 | 15 | — | 0260-volume.js |
| solidNow | 19552 | 7 | — | 0260-volume.js |
| showSolidValues | 19559 | 17 | — | 0260-volume.js |
| solidRefresh | 19577 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19582 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19589 | 30 | — | 0260-volume.js |
| volumeSetup | 19620 | 10 | — | 0260-volume.js |
| realRegion | 19640 | 10 | — | 0260-volume.js |
| findRealRegion | 19650 | 58 | — | 0260-volume.js |
| signChanges | 19709 | 9 | — | 0260-volume.js |
| polar | 19718 | 1 | — | 0260-volume.js |
| regionExpr | 19721 | 6 | — | 0260-volume.js |
| regionNumeric | 19729 | 10 | — | 0260-volume.js |
| regionDigits | 19740 | 1 | — | 0260-volume.js |
| regionExact | 19746 | 1 | — | 0260-volume.js |
| regionIntegral | 19749 | 8 | — | 0260-volume.js |
| aboutValue | 19758 | 1 | — | 0260-volume.js |
| computeVolume | 19761 | 32 | — | 0260-volume.js |
| encOffer | 19796 | 9 | — | 0260-volume.js |
| computeSurface | 19807 | 71 | — | 0260-volume.js |
| encD | 19901 | 1 | — | 0260-volume.js |
| encGrid | 19903 | 5 | — | 0260-volume.js |
| encParts | 19909 | 22 | — | 0260-volume.js |
| encEdge | 19933 | 14 | — | 0260-volume.js |
| nearSimples | 19948 | 12 | — | 0260-volume.js |
| nearSimple | 19960 | 1 | — | 0260-volume.js |
| shiftSq | 19962 | 1 | — | 0260-volume.js |
| encValues | 19964 | 1 | — | 0260-volume.js |
| encRound | 19966 | 39 | — | 0260-volume.js |
| encRect | 20007 | 33 | — | 0260-volume.js |
| encSum | 20042 | 28 | — | 0260-volume.js |
| encNumeric | 20072 | 6 | — | 0260-volume.js |
| encText | 20079 | 12 | — | 0260-volume.js |
| encExpr | 20093 | 13 | — | 0260-volume.js |
| encIntegral | 20108 | 20 | — | 0260-volume.js |
| encRegion | 20131 | 34 | — | 0260-volume.js |
| computeEnclosed | 20166 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 20256 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 20257 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 20270 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 20282 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 20303 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 20305 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 20405 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 20478 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 20495 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 20495 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 20497 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 20505 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 20520 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 20528 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20534 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20569 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20579 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20591 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20675 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20681 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20690 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20769 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20771 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20780 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20805 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20836 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20902 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20922 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20935 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20946 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20947 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20953 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 21011 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 21012 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 21012 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 21013 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 21014 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 21015 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 21016 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 21053 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 21067 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 21068 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 21074 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 21098 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 21107 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 21142 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 21149 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 21152 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 21159 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 21177 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 21184 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 21212 | 6 | — | 0290-3d-plot-1.js |
| hexRgb | 21218 | 1 | — | 0290-3d-plot-1.js |
| build3d | 21219 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 21409 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 21422 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 21472 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 21480 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 21496 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21530 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21548 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21549 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21556 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21562 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21574 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21579 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21594 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21613 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21634 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21684 | 10 | — | 0290-3d-plot-1.js |
| labText | 21695 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21698 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21699 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21710 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21725 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21730 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21749 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21764 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21793 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21795 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21797 | 1 | — | 0290-3d-plot-1.js |
| digits | 21799 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21809 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21813 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21820 | 29 | — | 0290-3d-plot-1.js |
| digText | 21850 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21859 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21861 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21863 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21867 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21879 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21959 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21968 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21984 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21991 | 172 | — | 0290-3d-plot-1.js |
| legend3d | 22166 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 22193 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 22222 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 22243 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 22255 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 22268 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 22281 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 22339 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 22342 | 12 | — | 0290-3d-plot-1.js |
| specRims | 22371 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 22449 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 22480 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 22521 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22566 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22573 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22579 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22588 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22593 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22599 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22600 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22601 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22605 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22606 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22607 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22615 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22667 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22691 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22748 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22778 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22811 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22835 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22842 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22901 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22908 | 177 | — | 0300-3d-plot-2.js |
| matLook | 23119 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 23138 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 23181 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 23184 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 23185 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 23187 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 23191 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 23197 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 23312 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 23361 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 23381 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 23516 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23529 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23586 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23707 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23872 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23915 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 24116 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 24137 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 24139 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 24150 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 24169 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 24200 | 1 | — | 0310-3d-plot-3.js |
| pp | 24202 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 24205 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 24212 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 24222 | 5 | — | 0310-3d-plot-3.js |
| earClip | 24229 | 32 | — | 0310-3d-plot-3.js |
| revolve | 24267 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 24307 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 24315 | 5 | — | 0310-3d-plot-3.js |
| extrude | 24322 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 24352 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 24354 | 5 | — | 0310-3d-plot-3.js |
| headPts | 24361 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 24378 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 24392 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 24467 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24582 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24652 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24681 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24734 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24759 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24818 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24830 | 251 | — | 0310-3d-plot-3.js |
| modelData | 25082 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 25086 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25873 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25886 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25907 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25938 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 26158 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 26159 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 26161 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 26170 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 26171 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 26175 | 6 | — | 0330-shapes-area-length-volume.js |
| headVolume | 26183 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 26184 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 26190 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 26201 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 26202 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 26215 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 26248 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 26262 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 26282 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 26305 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 26329 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 26349 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 26366 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 26371 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 26377 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 26391 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 26392 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 26417 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 26443 | 11 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 26457 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 26481 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 26494 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 26521 | 534 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 27065 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 27071 | 1 | — | 0340-solid-from-a-profile.js |
| pfRises | 27075 | 1 | — | 0340-solid-from-a-profile.js |
| pfDec | 27076 | 1 | — | 0340-solid-from-a-profile.js |
| pfFrom | 27077 | 5 | — | 0340-solid-from-a-profile.js |
| pfPoints | 27083 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 27102 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 27160 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 27164 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 27170 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 27178 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 27191 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 27396 | 50 | sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 27453 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 27456 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 27459 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 27460 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 27461 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 27487 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 27494 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 27506 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 27515 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 27535 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27558 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27564 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27568 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27587 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27625 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27669 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27703 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27705 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27706 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27712 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27714 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27726 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27739 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27751 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27762 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27781 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27794 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27816 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27823 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27835 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27840 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27885 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27913 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27928 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27976 | 247 | — | 0370-volume-from-measured-values.js |
| showSphere | 28224 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 28249 | 14 | — | 0380-user-definitions.js |
| noteNames | 28264 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 28283 | 8 | — | 0380-user-definitions.js |
| noArgument | 28292 | 1 | — | 0380-user-definitions.js |
| savedForm | 28294 | 5 | — | 0380-user-definitions.js |
| defineAgain | 28299 | 30 | — | 0380-user-definitions.js |
| renameDef | 28333 | 9 | — | 0380-user-definitions.js |
| keepSaved | 28344 | 5 | — | 0380-user-definitions.js |
| defsNow | 28394 | 4 | — | 0380-user-definitions.js |
| definitionBack | 28400 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 28416 | 1 | — | 0380-user-definitions.js |
| openDefs | 28417 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 28572 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 28580 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 28599 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28627 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28638 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28639 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 28651 | 6 | — | 0400-history-search-selection.js |
| closeHistSearch | 28658 | 7 | histQuery | 0400-history-search-selection.js |
| filterSoon | 28667 | 4 | — | 0400-history-search-selection.js |
| filterHistory | 28671 | 27 | — | 0400-history-search-selection.js |
| fitSelBar | 28717 | 5 | — | 0400-history-search-selection.js |
| openHistSelect | 28725 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28746 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28758 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28771 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28784 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28785 | 28 | — | 0400-history-search-selection.js |
| selKey | 28818 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28819 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28843 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28868 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28876 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28905 | 6 | — | 0400-history-search-selection.js |
| sameUnit | 28912 | 12 | — | 0400-history-search-selection.js |
| numbersOf | 28926 | 15 | — | 0400-history-search-selection.js |
| selMore | 28941 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 29014 | 5 | — | 0400-history-search-selection.js |
| copySelected | 29019 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 29031 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 29032 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 29048 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 29057 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 29094 | 12 | — | 0410-memory-keys.js |
| memDecimal | 29108 | 7 | — | 0410-memory-keys.js |
| showMemory | 29115 | 12 | — | 0410-memory-keys.js |
| memOp | 29133 | 19 | memory | 0410-memory-keys.js |
| unitNow | 29153 | 1 | — | 0410-memory-keys.js |
| memRecall | 29162 | 3 | — | 0410-memory-keys.js |
| memAdd | 29167 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_24 | 29239 | 17 | — | 0420-what-is-new.js |
| NEWS_231 | 29257 | 15 | — | 0420-what-is-new.js |
| NEWS_23 | 29272 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 29289 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 29294 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 29311 | 9 | — | 0420-what-is-new.js |
| newsOlder | 29321 | 5 | — | 0420-what-is-new.js |
| CARDS | 29328 | 8 | — | 0420-what-is-new.js |
| tryTextbook | 29337 | 5 | — | 0420-what-is-new.js |
| closeNews | 29344 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 29345 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 29389 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 29412 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 29413 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 29416 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 29427 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 29429 | 4 | — | 0430-display-digits-per-screen.js |
| deviceRegion | 29457 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 29463 | 7 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 29471 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 29476 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 29485 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 29535 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 29537 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 29553 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 29563 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 29573 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 29581 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 29583 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 29604 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 29626 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 29644 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 29653 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 29670 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 29673 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 29679 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 29688 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 29698 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 29709 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29734 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29738 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29745 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29766 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29767 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29781 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29787 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29793 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29808 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29912 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29919 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 29947 | 4 | — | 0440-everyday-calculations.js |
| readBox | 29953 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 29962 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 29969 | 4 | — | 0440-everyday-calculations.js |
| monthsOf | 29976 | 1 | — | 0440-everyday-calculations.js |
| decOf | 29982 | 3 | — | 0440-everyday-calculations.js |
| decShown | 29987 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 29992 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 29993 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 29994 | 7 | — | 0440-everyday-calculations.js |
| numBox | 30003 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 30008 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 30019 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 30026 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 30050 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 30053 | 12 | — | 0440-everyday-calculations.js |
| notNumber | 30067 | 1 | — | 0440-everyday-calculations.js |
| oddBox | 30068 | 4 | — | 0440-everyday-calculations.js |
| toolSaved | 30077 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 30108 | 1 | — | 0440-everyday-calculations.js |
| taxRates | 30118 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 30123 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 30126 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 30129 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 30133 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 30144 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 30163 | 238 | — | 0440-everyday-calculations.js |
| showTable | 30403 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 30420 | 1 | — | 0440-everyday-calculations.js |
| csvText | 30422 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 30430 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 30434 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 30441 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 30450 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 30457 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 30464 | 14 | — | 0440-everyday-calculations.js |
| ROUNDING | 30487 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 30488 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 30492 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 30504 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 30518 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 30580 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 30613 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 30700 | 13 | — | 0440-everyday-calculations.js |
| moneyExamples | 30717 | 4 | — | 0440-everyday-calculations.js |
| amountSaid | 30722 | 6 | — | 0440-everyday-calculations.js |
| openSplitTool | 30728 | 33 | — | 0440-everyday-calculations.js |
| fxOf | 30766 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 30768 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30770 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30773 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30780 | 1 | — | 0440-everyday-calculations.js |
| grown | 30783 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30785 | 77 | — | 0440-everyday-calculations.js |
| yearLabel | 30865 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30867 | 34 | — | 0440-everyday-calculations.js |
| investLine | 30907 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 30914 | 1 | — | 0445-everyday-calculations-2.js |
| money | 30916 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 30917 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 30919 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 30919 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 30921 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 30923 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 30926 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 30930 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 30930 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 30932 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 30933 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 30934 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 30936 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 30938 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 30951 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 30955 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 30956 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 30960 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 31019 | 12 | — | 0445-everyday-calculations-2.js |
| buyLines | 31031 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 31041 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 31139 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 31213 | 49 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 31264 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 31341 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 31385 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 31395 | 58 | — | 0445-everyday-calculations-2.js |
| eraOf | 31457 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 31464 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 31466 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 31486 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 31487 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 31488 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 31490 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 31493 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 31494 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 31540 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 31555 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 31559 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 31565 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 31571 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 31618 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 31634 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 31636 | 5 | — | 0460-statistics-1.js |
| statNum | 31642 | 12 | — | 0460-statistics-1.js |
| statNumAll | 31657 | 5 | — | 0460-statistics-1.js |
| statVal | 31666 | 4 | — | 0460-statistics-1.js |
| statPlain | 31678 | 3 | — | 0460-statistics-1.js |
| statTextTo | 31689 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 31701 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 31713 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 31726 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 31733 | 4 | — | 0460-statistics-1.js |
| statMedian | 31743 | 1 | — | 0460-statistics-1.js |
| statSum | 31747 | 5 | — | 0460-statistics-1.js |
| statDevs | 31754 | 4 | — | 0460-statistics-1.js |
| statOne | 31759 | 17 | — | 0460-statistics-1.js |
| allSame | 31779 | 1 | — | 0460-statistics-1.js |
| statLine | 31782 | 17 | — | 0460-statistics-1.js |
| statR2 | 31802 | 9 | — | 0460-statistics-1.js |
| statModels | 31812 | 112 | — | 0460-statistics-1.js |
| NOTE_EX | 31937 | 5 | — | 0460-statistics-1.js |
| noteAmount | 31951 | 1 | — | 0460-statistics-1.js |
| notePut | 31952 | 1 | — | 0460-statistics-1.js |
| noteSum | 31953 | 1 | — | 0460-statistics-1.js |
| cellPut | 31956 | 1 | — | 0460-statistics-1.js |
| cellSum | 31957 | 1 | — | 0460-statistics-1.js |
| noteExpand | 31958 | 21 | — | 0460-statistics-1.js |
| slipKey | 32007 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 32009 | 155 | — | 0460-statistics-1.js |
| importDecode | 32181 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 32199 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 32220 | 7 | — | 0460-statistics-1.js |
| importParse | 32228 | 33 | — | 0460-statistics-1.js |
| importFailText | 32261 | 12 | — | 0460-statistics-1.js |
| messageSheet | 32275 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 32290 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 32366 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 32390 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 32396 | 2 | — | 0460-statistics-1.js |
| noteWord | 32400 | 1 | — | 0460-statistics-1.js |
| noteUses | 32402 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 32416 | 708 | statImport | 0460-statistics-1.js |
| statLgamma | 33129 | 9 | — | 0470-statistics-2.js |
| DISTS | 33139 | 7 | — | 0470-statistics-2.js |
| distCheck | 33148 | 7 | — | 0470-statistics-2.js |
| distPdf | 33156 | 14 | — | 0470-statistics-2.js |
| distMoments | 33191 | 7 | — | 0470-statistics-2.js |
| distRange | 33198 | 8 | — | 0470-statistics-2.js |
| distExpr | 33212 | 14 | — | 0470-statistics-2.js |
| chisqQuantile | 33227 | 12 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 33247 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 33290 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 33318 | 15 | — | 0470-statistics-2.js |
| niceTicks | 33334 | 8 | — | 0470-statistics-2.js |
| tickNum | 33342 | 1 | — | 0470-statistics-2.js |
| binStep | 33346 | 10 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 33357 | 1 | — | 0470-statistics-2.js |
| fitLocked | 33359 | 1 | — | 0470-statistics-2.js |
| statsNow | 33365 | 1 | — | 0470-statistics-2.js |
| statsWith | 33372 | 7 | — | 0470-statistics-2.js |
| statOneDec | 33384 | 20 | — | 0470-statistics-2.js |
| statSqrt | 33407 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 33421 | 752 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 34177 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 34183 | 5 | — | 0470-statistics-2.js |
| unitKind | 34201 | 1 | — | 0470-statistics-2.js |
| convUnits | 34204 | 1 | — | 0470-statistics-2.js |
| unitShort | 34206 | 1 | — | 0470-statistics-2.js |
| unitName | 34208 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 34210 | 1 | — | 0470-statistics-2.js |
| unitKindName | 34211 | 1 | — | 0470-statistics-2.js |
| unitGroup | 34213 | 1 | — | 0470-statistics-2.js |
| unitBeside | 34215 | 4 | — | 0470-statistics-2.js |
| plainText | 34225 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 34227 | 6 | — | 0470-statistics-2.js |
| currencySign | 34234 | 6 | — | 0470-statistics-2.js |
| currencyOtherSigns | 34241 | 5 | — | 0470-statistics-2.js |
| unitFlag | 34247 | 1 | — | 0470-statistics-2.js |
| usualUnits | 34249 | 2 | — | 0470-statistics-2.js |
| lastUnits | 34252 | 1 | — | 0470-statistics-2.js |
| unitParts | 34254 | 13 | — | 0470-statistics-2.js |
| unitWords | 34268 | 1 | — | 0470-statistics-2.js |
| unitFind | 34270 | 21 | — | 0470-statistics-2.js |
| pickUnit | 34292 | 33 | — | 0470-statistics-2.js |
| openConverter | 34327 | 5 | — | 0470-statistics-2.js |
| convertPane | 34339 | 6 | — | 0470-statistics-2.js |
| buildConverter | 34346 | 260 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolMatches | 34810 | 7 | — | 0480-tools-1.js |
| toolTexts | 34822 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 34835 | 1 | — | 0480-tools-1.js |
| loadIT0 | 34844 | 4 | — | 0480-tools-1.js |
| toolMoment | 34853 | 1 | — | 0480-tools-1.js |
| toolCopy | 34854 | 1 | — | 0480-tools-1.js |
| toolKeep | 34855 | 1 | — | 0480-tools-1.js |
| toolMemo | 34857 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 34858 | 1 | — | 0480-tools-1.js |
| itApi | 34859 | 8 | — | 0480-tools-1.js |
| loadCAD | 34868 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 34874 | 4 | — | 0480-tools-1.js |
| cadApi | 34878 | 12 | — | 0480-tools-1.js |
| openCAD | 34890 | 4 | — | 0480-tools-1.js |
| pickCad | 34896 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 34921 | 8 | — | 0480-tools-1.js |
| cadArrived | 34929 | 26 | — | 0480-tools-1.js |
| loadAR | 34956 | 1 | — | 0480-tools-1.js |
| loadAR0 | 34959 | 4 | — | 0480-tools-1.js |
| arApi | 34965 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 34972 | 3 | — | 0480-tools-1.js |
| loadTech | 34978 | 4 | — | 0480-tools-1.js |
| jsonOf | 34982 | 1 | — | 0480-tools-1.js |
| techApi | 34983 | 23 | — | 0480-tools-1.js |
| openTech | 35006 | 3 | — | 0480-tools-1.js |
| openToolLine | 35010 | 1 | — | 0480-tools-1.js |
| itKindOf | 35015 | 17 | — | 0480-tools-1.js |
| itWork | 35032 | 4 | — | 0480-tools-1.js |
| itPreview | 35037 | 8 | — | 0480-tools-1.js |
| itCommit | 35046 | 13 | — | 0480-tools-1.js |
| updateItBand | 35062 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 35078 | 3 | — | 0480-tools-1.js |
| useTool | 35081 | 12 | — | 0480-tools-1.js |
| toolRow | 35093 | 5 | — | 0480-tools-1.js |
| openTools | 35099 | 61 | — | 0480-tools-1.js |
| PH_CATS | 35169 | 2 | — | 0480-tools-1.js |
| PV | 35172 | 23 | — | 0480-tools-1.js |
| PHYS | 35197 | 146 | — | 0480-tools-1.js |
| typedSig | 35345 | 8 | — | 0480-tools-1.js |
| sigRound | 35357 | 17 | — | 0480-tools-1.js |
| unitShow | 35375 | 1 | — | 0480-tools-1.js |
| supNum | 35376 | 1 | — | 0480-tools-1.js |
| unitDim | 35379 | 8 | — | 0480-tools-1.js |
| closedExpr | 35390 | 1 | — | 0480-tools-1.js |
| physValue | 35391 | 16 | — | 0480-tools-1.js |
| physParse | 35408 | 6 | — | 0480-tools-1.js |
| physAsk | 35427 | 1 | — | 0480-tools-1.js |
| physGate | 35429 | 25 | — | 0480-tools-1.js |
| physSolve | 35454 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 35506 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 35703 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 35704 | 1 | — | 0480-tools-1.js |
| prRng | 35707 | 5 | — | 0480-tools-1.js |
| prGcd | 35712 | 1 | — | 0480-tools-1.js |
| prQ | 35713 | 1 | — | 0480-tools-1.js |
| prQtext | 35714 | 1 | — | 0480-tools-1.js |
| prPoly | 35717 | 9 | — | 0480-tools-1.js |
| prMake | 35727 | 75 | — | 0480-tools-1.js |
| prSteps | 35803 | 1 | — | 0480-tools-1.js |
| prAsk | 35804 | 6 | — | 0480-tools-1.js |
| prAnswer | 35811 | 8 | — | 0480-tools-1.js |
| prParts | 35820 | 7 | — | 0480-tools-1.js |
| prJudge | 35828 | 23 | — | 0480-tools-1.js |
| prHint | 35852 | 11 | — | 0480-tools-1.js |
| prRedo | 35863 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 35864 | 1 | — | 0480-tools-1.js |
| prRedoDel | 35865 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 35869 | 2 | — | 0480-tools-1.js |
| prIsIT | 35871 | 1 | — | 0480-tools-1.js |
| prSub | 35872 | 1 | — | 0480-tools-1.js |
| prGroup4 | 35873 | 1 | — | 0480-tools-1.js |
| prMakeIT | 35874 | 76 | — | 0480-tools-1.js |
| prAskIT | 35950 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 35976 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 35988 | 18 | — | 0480-tools-1.js |
| prHintIT | 36007 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 36035 | 32 | — | 0480-tools-1.js |
| itGoName | 36183 | 6 | — | 0490-tools-2.js |
| itGo | 36189 | 4 | — | 0490-tools-2.js |
| itIndexInto | 36194 | 23 | — | 0490-tools-2.js |
| openITIndex | 36217 | 12 | — | 0490-tools-2.js |
| prPrintPage | 36231 | 13 | — | 0490-tools-2.js |
| prPrint | 36244 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 36254 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 36364 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 36448 | 1 | — | 0490-tools-2.js |
| cardOf | 36457 | 1 | — | 0490-tools-2.js |
| levelName | 36458 | 1 | — | 0490-tools-2.js |
| openLearn | 36459 | 31 | — | 0490-tools-2.js |
| cardGraph | 36491 | 37 | — | 0490-tools-2.js |
| cardExample | 36532 | 18 | — | 0490-tools-2.js |
| cardSection | 36550 | 1 | — | 0490-tools-2.js |
| symLearned | 36567 | 1 | — | 0490-tools-2.js |
| symDictInto | 36568 | 25 | — | 0490-tools-2.js |
| symExample | 36597 | 7 | — | 0490-tools-2.js |
| symSlider | 36605 | 28 | — | 0490-tools-2.js |
| openSymCard | 36634 | 25 | — | 0490-tools-2.js |
| openSymPractice | 36661 | 33 | — | 0490-tools-2.js |
| openCard | 36695 | 35 | — | 0490-tools-2.js |
| autoArgs | 36731 | 1 | — | 0490-tools-2.js |
| openAutoCard | 36732 | 27 | — | 0490-tools-2.js |
| keyWhere | 36763 | 8 | — | 0490-tools-2.js |
| howShown | 36771 | 1 | — | 0490-tools-2.js |
| howGo | 36772 | 1 | — | 0490-tools-2.js |
| howRow | 36773 | 9 | — | 0490-tools-2.js |
| cardForLine | 36783 | 24 | — | 0490-tools-2.js |
| cardKeys | 36808 | 1 | — | 0490-tools-2.js |
| cardHow | 36813 | 7 | — | 0490-tools-2.js |
| lsE | 36821 | 1 | — | 0490-tools-2.js |
| lsS | 36822 | 1 | — | 0490-tools-2.js |
| ownText | 36824 | 1 | — | 0490-tools-2.js |
| lessonFill | 36835 | 10 | — | 0490-tools-2.js |
| prHow | 36847 | 1 | — | 0490-tools-2.js |
| unitSheet | 36850 | 10 | — | 0490-tools-2.js |
| newestLine | 36863 | 1 | — | 0490-tools-2.js |
| openToolId | 36864 | 1 | — | 0490-tools-2.js |
| open3dTry | 36866 | 7 | — | 0490-tools-2.js |
| needLine | 36873 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 36874 | 36 | — | 0490-tools-2.js |
| openAppCard | 36910 | 9 | — | 0490-tools-2.js |
| ownFormulas | 36929 | 4 | — | 0490-tools-2.js |
| openAreaTool | 36934 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 36942 | 7 | — | 0490-tools-2.js |
| TYPED_FORMS | 36952 | 22 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 36986 | 8 | — | 0500-lists.js |
| openLists | 36994 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 37018 | 2 | — | 0510-result-actions.js |
| copyActs | 37020 | 1 | — | 0510-result-actions.js |
| valueSheet | 37021 | 6 | — | 0510-result-actions.js |
| resultSheet | 37035 | 11 | — | 0510-result-actions.js |
| shownToEngine | 37048 | 7 | — | 0510-result-actions.js |
| keepResult | 37063 | 8 | — | 0510-result-actions.js |
| keepResultLine | 37073 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 37253 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 37461 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 37503 | 1 | — | 0520-settings.js |
| updateChips | 37504 | 12 | — | 0520-settings.js |
| fitBar | 37524 | 6 | — | 0520-settings.js |
| fitEntry | 37549 | 33 | — | 0520-settings.js |
| fieldInSight | 37584 | 6 | — | 0520-settings.js |
| setPrecisionNow | 37594 | 10 | — | 0520-settings.js |
| precisionOther | 37605 | 6 | — | 0520-settings.js |
| cycle | 37611 | 7 | — | 0520-settings.js |
| quickNow | 37622 | 1 | — | 0520-settings.js |
| quickSheet | 37623 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 37645 | 6 | — | 0520-settings.js |
| saveSettings | 37656 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 37674 | 5 | — | 0530-about.js |
| shareApp | 37680 | 6 | — | 0530-about.js |
| sendFeedback | 37688 | 9 | — | 0530-about.js |
| openAbout | 37697 | 53 | — | 0530-about.js |
| loadLicenses | 37751 | 10 | — | 0530-about.js |
| openLicenses | 37761 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 37790 | 1 | — | 0540-pro.js |
| proPrompt | 37796 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 37833 | 5 | — | 0540-pro.js |
| openTerms | 37841 | 1 | — | 0540-pro.js |
| cautionLine | 37847 | 4 | — | 0540-pro.js |
| joinSentences | 37852 | 4 | — | 0540-pro.js |
| PRO_FIXED | 37857 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 37869 | 1 | — | 0540-pro.js |
| PRO_LINE | 37871 | 24 | — | 0540-pro.js |
| PRO_INFO | 37896 | 32 | — | 0540-pro.js |
| proFeatures | 37932 | 7 | — | 0540-pro.js |
| proIco | 37962 | 6 | — | 0540-pro.js |
| freeFeatures | 37969 | 6 | — | 0540-pro.js |
| openPro | 37975 | 7 | — | 0540-pro.js |
| proStrip | 37986 | 18 | — | 0540-pro.js |
| fillPro | 38004 | 78 | — | 0540-pro.js |
| buyPro | 38082 | 4 | — | 0540-pro.js |
| restorePro | 38086 | 5 | — | 0540-pro.js |
| proChanged | 38092 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 38108 | 30 | — | 0550-export.js |
| plainNumber | 38143 | 4 | — | 0550-export.js |
| clearHistImport | 38155 | 4 | histImport | 0550-export.js |
| importHistory | 38159 | 6 | histImport | 0550-export.js |
| csvContext | 38180 | 6 | — | 0550-export.js |
| readContext | 38186 | 13 | — | 0550-export.js |
| mapSnapshot | 38199 | 1 | — | 0550-export.js |
| fitFormOk | 38204 | 1 | — | 0550-export.js |
| histArith | 38205 | 1 | — | 0550-export.js |
| histValueOk | 38206 | 1 | — | 0550-export.js |
| saysExact | 38209 | 1 | — | 0550-export.js |
| keptValueOk | 38210 | 1 | — | 0550-export.js |
| histDec | 38218 | 1 | — | 0550-export.js |
| histStale | 38229 | 1 | — | 0550-export.js |
| histOwn | 38231 | 1 | — | 0550-export.js |
| histKindCell | 38232 | 1 | — | 0550-export.js |
| histValueCell | 38240 | 1 | — | 0550-export.js |
| histSolFits | 38243 | 9 | — | 0550-export.js |
| histValueFits | 38255 | 21 | — | 0550-export.js |
| histToolFromFile | 38280 | 15 | — | 0550-export.js |
| exprForm | 38299 | 1 | — | 0550-export.js |
| histKeyExpr | 38300 | 1 | — | 0550-export.js |
| histFromComma | 38302 | 7 | — | 0550-export.js |
| histFromFile | 38313 | 6 | — | 0550-export.js |
| histExprFromFile | 38322 | 4 | — | 0550-export.js |
| histMinute | 38328 | 1 | — | 0550-export.js |
| histFileSame | 38341 | 23 | — | 0550-export.js |
| histAnswerKey | 38367 | 6 | — | 0550-export.js |
| histSameLine | 38376 | 2 | — | 0550-export.js |
| renumberRead | 38382 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 38397 | 6 | — | 0550-export.js |
| parseHistoryFile | 38404 | 102 | — | 0550-export.js |
| histCsvKey | 38531 | 1 | — | 0550-export.js |
| readHistoryFile | 38540 | 85 | histPinned | 0550-export.js |
| historyFileText | 38629 | 1 | — | 0550-export.js |
| exportHistory | 38632 | 18 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 38656 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 38661 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 38669 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 38679 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 38685 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 38694 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 38712 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 38742 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 38765 | 7 | — | 0560-quick-ways-into-the.js |
| saveText | 38777 | 11 | savingWhat | 0560-quick-ways-into-the.js |
| fileSaved | 38788 | 15 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 38829 | 7 | — | 0570-back-pause.js |
| resetKeys | 38840 | 5 | — | 0570-back-pause.js |
| resetSheet | 38845 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 38870 | 12 | — | 0570-back-pause.js |
| undoReady | 38884 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 38888 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 38890 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 38893 | 7 | — | 0570-back-pause.js |
| resetAll | 38900 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 38930 | 5 | — | 0570-back-pause.js |
| putBackDefs | 38939 | 23 | — | 0570-back-pause.js |
| defsOf | 38962 | 1 | — | 0570-back-pause.js |
| namesGone | 38964 | 10 | — | 0570-back-pause.js |
| putBackLater | 38977 | 7 | — | 0570-back-pause.js |
| lostSheet | 38986 | 10 | — | 0570-back-pause.js |
| resetUndo | 38996 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 39057 | 7 | — | 0570-back-pause.js |
| backupPartOf | 39066 | 4 | — | 0570-back-pause.js |
| plainObj | 39070 | 1 | — | 0570-back-pause.js |
| keptInner | 39072 | 1 | — | 0570-back-pause.js |
| nameOk | 39074 | 1 | — | 0570-back-pause.js |
| textOk | 39075 | 1 | — | 0570-back-pause.js |
| defVarOk | 39076 | 1 | — | 0570-back-pause.js |
| defFuncOk | 39077 | 1 | — | 0570-back-pause.js |
| symIdsOk | 39080 | 2 | — | 0570-back-pause.js |
| backupValue | 39083 | 57 | — | 0570-back-pause.js |
| backupCheck | 39143 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 39192 | 4 | — | 0570-back-pause.js |
| utf8Size | 39217 | 10 | — | 0570-back-pause.js |
| megabytes | 39227 | 1 | — | 0570-back-pause.js |
| groupedInt | 39228 | 1 | — | 0570-back-pause.js |
| backupOver | 39230 | 35 | — | 0570-back-pause.js |
| backupData | 39266 | 24 | — | 0570-back-pause.js |
| backupExport | 39290 | 31 | — | 0570-back-pause.js |
| backupSaved | 39322 | 12 | — | 0570-back-pause.js |
| backupImportPick | 39336 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 39354 | 13 | — | 0570-back-pause.js |
| backupArrived | 39368 | 7 | — | 0570-back-pause.js |
| backupSheet | 39376 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 39406 | 1 | — | 0570-back-pause.js |
| defineEach | 39408 | 13 | — | 0570-back-pause.js |
| backupApply | 39421 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 39472 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 39473 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 39506 | 3 | — | 0580-boot.js |
| activeSkin | 39509 | 1 | — | 0580-boot.js |
| skinFace | 39511 | 6 | — | 0580-boot.js |
| openSettingAt | 39518 | 8 | — | 0580-boot.js |
| openThemes | 39527 | 5 | — | 0580-boot.js |
| closeSkinTip | 39537 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 39538 | 21 | skinTip | 0580-boot.js |
| tellBars | 39562 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 39572 | 7 | — | 0580-boot.js |
| addKeyHint | 39580 | 4 | — | 0580-boot.js |
| syncKeyHints | 39584 | 6 | — | 0580-boot.js |
| fitKeyHints | 39592 | 13 | — | 0580-boot.js |
| applyTheme | 39606 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 39637 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 39662 | 18 | — | 0580-boot.js |
| chooseLanguage | 39683 | 5 | — | 0580-boot.js |
| langAutoLabel | 39689 | 5 | — | 0580-boot.js |
| langAutoNote | 39694 | 1 | — | 0580-boot.js |
| setLanguage | 39695 | 27 | — | 0580-boot.js |
| laterScript | 39751 | 23 | — | 0580-boot.js |
| holdTaps | 39776 | 18 | — | 0580-boot.js |
| readKatex | 39795 | 19 | — | 0580-boot.js |
| wordsMoved | 39818 | 7 | — | 0580-boot.js |
| afterStart | 39825 | 1 | — | 0580-boot.js |
| boot | 39826 | 37 | — | 0580-boot.js |
| startEngine | 39865 | 1 | engineTry | 0580-boot.js |
| tryEngine | 39867 | 47 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
| bootInTwo | 39914 | 7 | — | 0580-boot.js |
