# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 39,895、ページの関数の一番上の関数 1,836、共有の変数（let）121。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 25078 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 33405 | 752 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 32400 | 708 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 26513 | 534 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5996 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 34330 | 260 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| modelOverlay | 24822 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 27968 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 30162 | 223 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 15120 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 37203 | 208 | settings | 0520-settings.js |
| curveSolidShape | 18530 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 27183 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23907 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9964 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 21213 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 35488 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22900 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21985 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18753 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 12501 | 161 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| liquidMesh | 23699 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 31993 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 28409 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 19317 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 35179 | 146 | tools | 0480-tools-1.js |
| revShells | 18009 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 18273 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5294 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15824 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12671 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1955 | 8 | 10 | addToolLine, commitWork, keepResultLine, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2952 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| histNo | 1776 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11705 | 41 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1962 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2455 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 28590 | 5 | 3 | autoUpdateRates, openRates, tryEngine |
| olderLeft | 9091 | 4 | 3 | commitWork, drawOlder, renderHistory |
| selLast | 28723 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 32272 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1959 | 60 | 2 | keepLine, releaseKept |
| histSel | 1936 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1964 | 8 | 2 | liveCell, liveCellOff |
| page | 2247 | 8 | 2 | setPage, settingsChanged |
| sugData | 13861 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1938 | 5 | 2 | memAdd, memOp |
| backupTip | 39419 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1936 | 4 | 2 | closeNews, showNews |
| fromBand | 1965 | 4 | 2 | hideFromBand, showFromBand |
| committing | 5918 | 4 | 2 | commit, commitWork |
| stopping | 5918 | 4 | 2 | commit, commitWork |
| ansLater | 584 | 3 | 2 | ansAgain, ansBack |
| skinTip | 39484 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 352 | 2 | 2 | hideToast, toast |
| liveComposing | 1964 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 2034 | 2 | 2 | autoFold, foldKeys |
| refitT | 917 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 1003 | 1 | 2 | openSettings, saveSettings |
| previewAgain | 3751 | 1 | 2 | runPreview, stopPreview |
| commitWaiting | 5918 | 1 | 2 | commitWork, tryEngine |
| nextOpts | 13182 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13861 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 38102 | 1 | 2 | clearHistImport, importHistory |
| savingWhat | 38724 | 1 | 2 | fileSaved, saveText |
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
| digitsSeen | 29571 | 4 | 1 | digitsMark |
| histQuery | 1936 | 3 | 1 | closeHistSearch |
| histReveal | 1968 | 3 | 1 | revealHistLine |
| pinch | 2096 | 3 | 1 | bindPinch |
| engineName | 37614 | 3 | 1 | tryEngine |
| ansFromPage | 594 | 2 | 1 | setAnsFromPage |
| progEl | 2627 | 2 | 1 | progBand |
| rpnEl | 2827 | 2 | 1 | rpnPaint |
| previewTimer | 3751 | 2 | 1 | exprChanged |
| busyTimer | 5918 | 2 | 1 | commitWork |
| flashTimer | 6289 | 2 | 1 | flashRecorded |
| iRad | 16239 | 2 | 1 | computeCurveSolid |
| engineError | 37614 | 2 | 1 | tryEngine |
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
| historyItem | 9173 | 63 | — | 0120-giac-3.js |
| fitResultBox | 9238 | 21 | — | 0120-giac-3.js |
| fitMatrices | 9264 | 16 | — | 0120-giac-3.js |
| oneItems | 9287 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 9288 | 1 | — | 0120-giac-3.js |
| oneLineMay | 9289 | 11 | — | 0120-giac-3.js |
| oneLines | 9300 | 19 | — | 0120-giac-3.js |
| edgeFade | 9321 | 6 | — | 0120-giac-3.js |
| fadeSel | 9331 | 1 | — | 0120-giac-3.js |
| fadesIn | 9332 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 9345 | 9 | — | 0120-giac-3.js |
| bindLongPress | 9358 | 27 | — | 0120-giac-3.js |
| placeNumbers | 9392 | 16 | numQ | 0120-giac-3.js |
| lineFsMax | 9414 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9415 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9423 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9458 | 1 | — | 0120-giac-3.js |
| historyMenu | 9459 | 93 | — | 0120-giac-3.js |
| functionOfX | 9554 | 8 | — | 0120-giac-3.js |
| outerParens | 9563 | 5 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9578 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9637 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9647 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9659 | 15 | — | 0130-next-steps-and-details-1.js |
| runStep | 9674 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9679 | 12 | — | 0130-next-steps-and-details-1.js |
| formSays | 9692 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9694 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9707 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9710 | 14 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9731 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9737 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9738 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9745 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9775 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9776 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9780 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9798 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9916 | 41 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9964 | 189 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 10153 | 62 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 10216 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 10251 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 10272 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 11386 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11400 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11403 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11409 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11410 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11427 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11431 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11432 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11444 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11454 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11516 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11556 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11689 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11726 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11733 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11734 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11746 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11747 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11748 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11749 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11755 | 29 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11784 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11796 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11803 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11819 | 47 | — | 0150-a-line-of-the.js |
| liveCell | 11873 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11915 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11924 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11933 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11942 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11952 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11968 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11976 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11982 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11998 | 1 | — | 0150-a-line-of-the.js |
| endHistEdit | 12002 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 12014 | 1 | — | 0150-a-line-of-the.js |
| escRe | 12015 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 12017 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 12020 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 12026 | 12 | — | 0150-a-line-of-the.js |
| mayHide | 12042 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 12043 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 12045 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 12052 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 12073 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 12084 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 12095 | 19 | — | 0150-a-line-of-the.js |
| ownAns | 12118 | 9 | — | 0150-a-line-of-the.js |
| heldFor | 12128 | 6 | — | 0150-a-line-of-the.js |
| memValue | 12138 | 6 | — | 0150-a-line-of-the.js |
| memPut | 12145 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 12153 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 12154 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 12203 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 12207 | 12 | — | 0150-a-line-of-the.js |
| recalcNamed | 12219 | 45 | — | 0150-a-line-of-the.js |
| spreadAsked | 12273 | 7 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 12285 | 14 | — | 0150-a-line-of-the.js |
| defAbove | 12303 | 1 | — | 0150-a-line-of-the.js |
| namesOf | 12304 | 1 | — | 0150-a-line-of-the.js |
| usedInDef | 12305 | 1 | — | 0150-a-line-of-the.js |
| namesPast | 12305 | 1 | — | 0150-a-line-of-the.js |
| nameGone | 12305 | 1 | — | 0150-a-line-of-the.js |
| ownNames | 12309 | 11 | — | 0150-a-line-of-the.js |
| staleNote | 12320 | 1 | — | 0150-a-line-of-the.js |
| goneMessage | 12321 | 1 | — | 0150-a-line-of-the.js |
| giveLine | 12327 | 16 | — | 0150-a-line-of-the.js |
| giveNames | 12344 | 6 | — | 0150-a-line-of-the.js |
| namesBack | 12351 | 7 | — | 0150-a-line-of-the.js |
| editDependents | 12362 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 12370 | 25 | — | 0150-a-line-of-the.js |
| isAnsNow | 12398 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 12400 | 14 | — | 0150-a-line-of-the.js |
| redrawEntries | 12414 | 11 | — | 0150-a-line-of-the.js |
| revealHistLine | 12429 | 32 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12462 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12476 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12483 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12484 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12496 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12501 | 161 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12663 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12673 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12691 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12700 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12721 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12727 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12748 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12754 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12764 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12779 | 25 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12812 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12817 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12856 | 12 | — | 0150-a-line-of-the.js |
| sheetName | 12884 | 4 | — | 0150-a-line-of-the.js |
| layers | 12888 | 17 | — | 0150-a-line-of-the.js |
| panel | 12907 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12952 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 13027 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 13058 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 13075 | 50 | — | 0150-a-line-of-the.js |
| openRates | 13126 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 13156 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 13183 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 13188 | 14 | — | 0160-examples.js |
| runStarter | 13202 | 6 | nextOpts | 0160-examples.js |
| inRadians | 13212 | 1 | — | 0160-examples.js |
| useExample | 13354 | 4 | — | 0160-examples.js |
| openExamples | 13358 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 13394 | 8 | — | 0170-catalogs.js |
| readCatalog | 13409 | 33 | — | 0170-catalogs.js |
| addPrefixed | 13475 | 8 | — | 0170-catalogs.js |
| addCurrencies | 13483 | 7 | — | 0170-catalogs.js |
| catName | 13531 | 1 | — | 0170-catalogs.js |
| openCatalog | 13701 | 67 | — | 0170-catalogs.js |
| localName | 13773 | 8 | — | 0170-catalogs.js |
| catalogRow | 13781 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13821 | 6 | — | 0170-catalogs.js |
| argSep | 13829 | 1 | — | 0170-catalogs.js |
| syntaxText | 13830 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13841 | 4 | — | 0170-catalogs.js |
| useItem | 13845 | 5 | — | 0170-catalogs.js |
| unitText | 13888 | 5 | — | 0170-catalogs.js |
| loadSugData | 13893 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13900 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13928 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13944 | 15 | — | 0170-catalogs.js |
| unitsIn | 13961 | 14 | — | 0170-catalogs.js |
| unitNote | 13975 | 1 | — | 0170-catalogs.js |
| conversionChips | 14015 | 13 | — | 0170-catalogs.js |
| nameChips | 14030 | 40 | — | 0170-catalogs.js |
| unitCategory | 14071 | 4 | — | 0170-catalogs.js |
| showSuggest | 14075 | 11 | — | 0170-catalogs.js |
| applySuggest | 14087 | 21 | — | 0170-catalogs.js |
| ARG_WORDS | 14113 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 14155 | 62 | — | 0170-catalogs.js |
| argContext | 14223 | 18 | — | 0170-catalogs.js |
| updateArgHint | 14241 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 14278 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 14310 | 1 | — | 0180-plot.js |
| topParts | 14312 | 12 | — | 0180-plot.js |
| topEquals | 14325 | 9 | — | 0180-plot.js |
| polarText | 14335 | 1 | — | 0180-plot.js |
| lineItems | 14337 | 28 | — | 0180-plot.js |
| equal2dKey | 14369 | 1 | — | 0180-plot.js |
| equal2dFor | 14370 | 9 | — | 0180-plot.js |
| plotItems | 14379 | 7 | — | 0180-plot.js |
| itemDefines | 14389 | 1 | — | 0180-plot.js |
| boxKind | 14404 | 1 | — | 0180-plot.js |
| tRange | 14406 | 1 | — | 0180-plot.js |
| sampleCurve | 14408 | 28 | — | 0180-plot.js |
| marchCells | 14438 | 48 | — | 0180-plot.js |
| gridAxis | 14486 | 1 | — | 0180-plot.js |
| computeImplicit | 14488 | 50 | — | 0180-plot.js |
| implicitWindow | 14539 | 8 | — | 0180-plot.js |
| shownExpr | 14550 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14562 | 1 | — | 0190-sliders.js |
| fkLetters | 14565 | 4 | — | 0190-sliders.js |
| sliderLetters | 14569 | 10 | — | 0190-sliders.js |
| withSliders | 14580 | 4 | — | 0190-sliders.js |
| sliderOf | 14587 | 9 | — | 0190-sliders.js |
| sliderSet | 14596 | 5 | — | 0190-sliders.js |
| sliderValues | 14601 | 5 | — | 0190-sliders.js |
| sliderShown | 14606 | 1 | — | 0190-sliders.js |
| sliderBox | 14609 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14737 | 22 | — | 0190-sliders.js |
| sliderGif | 14761 | 39 | — | 0190-sliders.js |
| frameWithBand | 14801 | 12 | — | 0190-sliders.js |
| closedCurve | 14815 | 6 | — | 0190-sliders.js |
| selfCrossings | 14827 | 35 | — | 0190-sliders.js |
| crossesItself | 14862 | 40 | — | 0190-sliders.js |
| polarCover | 14911 | 42 | — | 0190-sliders.js |
| overlapShare | 14953 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14993 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 15024 | 1 | — | 0190-sliders.js |
| curveValue | 15025 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 15046 | 23 | — | 0190-sliders.js |
| computeCurves | 15069 | 12 | — | 0190-sliders.js |
| curvesBox | 15082 | 8 | — | 0190-sliders.js |
| drawCurves | 15090 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 15110 | 10 | — | 0190-sliders.js |
| openPlot | 15120 | 213 | — | 0190-sliders.js |
| openPlotWith | 15341 | 30 | — | 0190-sliders.js |
| askEngine | 15376 | 4 | — | 0190-sliders.js |
| askNumber | 15385 | 4 | — | 0190-sliders.js |
| askText | 15391 | 1 | — | 0190-sliders.js |
| withoutC | 15395 | 8 | — | 0190-sliders.js |
| applyPending | 15404 | 45 | — | 0190-sliders.js |
| compute | 15449 | 98 | — | 0190-sliders.js |
| autoView | 15547 | 50 | — | 0190-sliders.js |
| ctlRoom | 15598 | 4 | — | 0190-sliders.js |
| withoutRoom | 15603 | 5 | — | 0190-sliders.js |
| gifRoom | 15609 | 5 | — | 0190-sliders.js |
| niceStep | 15614 | 6 | — | 0190-sliders.js |
| fmt | 15621 | 7 | — | 0190-sliders.js |
| gridValues | 15630 | 8 | — | 0190-sliders.js |
| viewOk | 15639 | 4 | — | 0190-sliders.js |
| draw | 15643 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15754 | 27 | — | 0190-sliders.js |
| shortValue | 15783 | 10 | — | 0190-sliders.js |
| zoom | 15793 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15824 | 134 | — | 0190-sliders.js |
| showPoint | 15958 | 22 | — | 0190-sliders.js |
| setItems | 15981 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 16013 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 16061 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 16062 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 16067 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 16086 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 16090 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 16091 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 16106 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 16135 | 10 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 16149 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 16174 | 53 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 16237 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 16242 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 16243 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 16245 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 16249 | 10 | — | 0210-integrals-for-lengths-areas.js |
| arcText | 16261 | 13 | — | 0210-integrals-for-lengths-areas.js |
| symText | 16275 | 5 | — | 0210-integrals-for-lengths-areas.js |
| surfaceText | 16281 | 4 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 16290 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 16316 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 16334 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 16358 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 16370 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 16379 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 16382 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 16384 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 16392 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 16412 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 16435 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 16443 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 16445 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 16459 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 16485 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 16487 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 16493 | 15 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16515 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16517 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16537 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16560 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16566 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16574 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16596 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16627 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16633 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16643 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16675 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16695 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16697 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16707 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16725 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16733 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16742 | 27 | — | 0220-only-where-the-functions.js |
| intersectParts | 16772 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16784 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16797 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16799 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16804 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16810 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16811 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16813 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16814 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16821 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16831 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16839 | 51 | — | 0220-only-where-the-functions.js |
| cuspsOf | 16891 | 19 | — | 0220-only-where-the-functions.js |
| arcByValues | 16912 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16917 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16925 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16940 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16972 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 17041 | 65 | — | 0230-area.js |
| syncAreaBox | 17107 | 8 | — | 0230-area.js |
| setAreaOpen | 17117 | 11 | — | 0230-area.js |
| revToggled | 17130 | 11 | — | 0230-area.js |
| revFailed | 17149 | 6 | — | 0230-area.js |
| revLit | 17155 | 1 | — | 0230-area.js |
| revTo3d | 17156 | 25 | — | 0230-area.js |
| revHint | 17183 | 13 | — | 0230-area.js |
| revReady | 17198 | 7 | — | 0230-area.js |
| buildShapes | 17209 | 27 | — | 0230-area.js |
| buildShapes2d | 17236 | 1 | — | 0230-area.js |
| drawShape2d | 17239 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 17251 | 23 | — | 0230-area.js |
| areaG | 17274 | 1 | — | 0230-area.js |
| areaTyped | 17278 | 1 | — | 0230-area.js |
| areaPairChanged | 17279 | 69 | — | 0230-area.js |
| areaEdgeMoved | 17351 | 16 | — | 0230-area.js |
| findCrossings | 17371 | 52 | — | 0230-area.js |
| crossingsOver | 17426 | 12 | — | 0230-area.js |
| short | 17439 | 1 | — | 0230-area.js |
| splitRoots | 17441 | 8 | — | 0230-area.js |
| computeArea | 17452 | 12 | — | 0230-area.js |
| areaNotDrawn | 17465 | 10 | — | 0230-area.js |
| areaKey | 17476 | 4 | — | 0230-area.js |
| showAreaMode | 17480 | 7 | — | 0230-area.js |
| setAreaMode | 17487 | 11 | — | 0230-area.js |
| revealArea | 17499 | 9 | — | 0230-area.js |
| computeAreaOnly | 17509 | 95 | — | 0230-area.js |
| seriesY | 17606 | 11 | — | 0230-area.js |
| drawArea | 17617 | 88 | — | 0230-area.js |
| fmtK | 17706 | 5 | — | 0230-area.js |
| revState | 17712 | 4 | — | 0230-area.js |
| revUndoable | 17716 | 12 | — | 0230-area.js |
| revRestore | 17728 | 7 | — | 0230-area.js |
| revOpen | 17736 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17755 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17756 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17758 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17763 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17775 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17778 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17791 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17806 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17855 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17862 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17869 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17880 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17903 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17924 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17938 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17948 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17952 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 18007 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 18009 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 18155 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 18182 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 18273 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 18419 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 18451 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 18464 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 18480 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 18481 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 18483 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 18495 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 18508 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 18515 | 4 | — | 0240-solids-of-revolution.js |
| radText | 18519 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18530 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18736 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18753 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18919 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18937 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18940 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18964 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18984 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18991 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 19016 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 19029 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 19095 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 19208 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 19243 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 19256 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 19286 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 19308 | 1 | — | 0260-volume.js |
| shapeTo3d | 19310 | 7 | — | 0260-volume.js |
| buildVolume3d | 19317 | 146 | — | 0260-volume.js |
| volumeAuto | 19465 | 10 | — | 0260-volume.js |
| volumeAndSurface | 19477 | 7 | — | 0260-volume.js |
| drawSphere | 19486 | 26 | — | 0260-volume.js |
| clearVolume | 19513 | 8 | — | 0260-volume.js |
| setVolumeShade | 19523 | 15 | — | 0260-volume.js |
| solidNow | 19546 | 7 | — | 0260-volume.js |
| showSolidValues | 19553 | 17 | — | 0260-volume.js |
| solidRefresh | 19571 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19576 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19583 | 30 | — | 0260-volume.js |
| volumeSetup | 19614 | 10 | — | 0260-volume.js |
| realRegion | 19634 | 10 | — | 0260-volume.js |
| findRealRegion | 19644 | 58 | — | 0260-volume.js |
| signChanges | 19703 | 9 | — | 0260-volume.js |
| polar | 19712 | 1 | — | 0260-volume.js |
| regionExpr | 19715 | 6 | — | 0260-volume.js |
| regionNumeric | 19723 | 10 | — | 0260-volume.js |
| regionDigits | 19734 | 1 | — | 0260-volume.js |
| regionExact | 19740 | 1 | — | 0260-volume.js |
| regionIntegral | 19743 | 8 | — | 0260-volume.js |
| aboutValue | 19752 | 1 | — | 0260-volume.js |
| computeVolume | 19755 | 32 | — | 0260-volume.js |
| encOffer | 19790 | 9 | — | 0260-volume.js |
| computeSurface | 19801 | 71 | — | 0260-volume.js |
| encD | 19895 | 1 | — | 0260-volume.js |
| encGrid | 19897 | 5 | — | 0260-volume.js |
| encParts | 19903 | 22 | — | 0260-volume.js |
| encEdge | 19927 | 14 | — | 0260-volume.js |
| nearSimples | 19942 | 12 | — | 0260-volume.js |
| nearSimple | 19954 | 1 | — | 0260-volume.js |
| shiftSq | 19956 | 1 | — | 0260-volume.js |
| encValues | 19958 | 1 | — | 0260-volume.js |
| encRound | 19960 | 39 | — | 0260-volume.js |
| encRect | 20001 | 33 | — | 0260-volume.js |
| encSum | 20036 | 28 | — | 0260-volume.js |
| encNumeric | 20066 | 6 | — | 0260-volume.js |
| encText | 20073 | 12 | — | 0260-volume.js |
| encExpr | 20087 | 13 | — | 0260-volume.js |
| encIntegral | 20102 | 20 | — | 0260-volume.js |
| encRegion | 20125 | 34 | — | 0260-volume.js |
| computeEnclosed | 20160 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 20250 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 20251 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 20264 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 20276 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 20297 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 20299 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 20399 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 20472 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 20489 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 20489 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 20491 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 20499 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 20514 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 20522 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20528 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20563 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20573 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20585 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20669 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20675 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20684 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20763 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20765 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20774 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20799 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20830 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20896 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20916 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20929 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20940 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20941 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20947 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 21005 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 21006 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 21006 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 21007 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 21008 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 21009 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 21010 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 21047 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 21061 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 21062 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 21068 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 21092 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 21101 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 21136 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 21143 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 21146 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 21153 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 21171 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 21178 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 21206 | 6 | — | 0290-3d-plot-1.js |
| hexRgb | 21212 | 1 | — | 0290-3d-plot-1.js |
| build3d | 21213 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 21403 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 21416 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 21466 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 21474 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 21490 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21524 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21542 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21543 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21550 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21556 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21568 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21573 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21588 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21607 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21628 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21678 | 10 | — | 0290-3d-plot-1.js |
| labText | 21689 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21692 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21693 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21704 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21719 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21724 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21743 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21758 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21787 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21789 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21791 | 1 | — | 0290-3d-plot-1.js |
| digits | 21793 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21803 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21807 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21814 | 29 | — | 0290-3d-plot-1.js |
| digText | 21844 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21853 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21855 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21857 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21861 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21873 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21953 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21962 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21978 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21985 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 22158 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 22185 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 22214 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 22235 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 22247 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 22260 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 22273 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 22331 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 22334 | 12 | — | 0290-3d-plot-1.js |
| specRims | 22363 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 22441 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 22472 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 22513 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22558 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22565 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22571 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22580 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22585 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22591 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22592 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22593 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22597 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22598 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22599 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22607 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22659 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22683 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22740 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22770 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22803 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22827 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22834 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22893 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22900 | 177 | — | 0300-3d-plot-2.js |
| matLook | 23111 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 23130 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 23173 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 23176 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 23177 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 23179 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 23183 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 23189 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 23304 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 23353 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 23373 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 23508 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23521 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23578 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23699 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23864 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23907 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 24108 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 24129 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 24131 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 24142 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 24161 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 24192 | 1 | — | 0310-3d-plot-3.js |
| pp | 24194 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 24197 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 24204 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 24214 | 5 | — | 0310-3d-plot-3.js |
| earClip | 24221 | 32 | — | 0310-3d-plot-3.js |
| revolve | 24259 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 24299 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 24307 | 5 | — | 0310-3d-plot-3.js |
| extrude | 24314 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 24344 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 24346 | 5 | — | 0310-3d-plot-3.js |
| headPts | 24353 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 24370 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 24384 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 24459 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24574 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24644 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24673 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24726 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24751 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24810 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24822 | 251 | — | 0310-3d-plot-3.js |
| modelData | 25074 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 25078 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25865 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25878 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25899 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25930 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 26150 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 26151 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 26153 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 26162 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 26163 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 26167 | 6 | — | 0330-shapes-area-length-volume.js |
| headVolume | 26175 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 26176 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 26182 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 26193 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 26194 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 26207 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 26240 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 26254 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 26274 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 26297 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 26321 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 26341 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 26358 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 26363 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 26369 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 26383 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 26384 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 26409 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 26435 | 11 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 26449 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 26473 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 26486 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 26513 | 534 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 27057 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 27063 | 1 | — | 0340-solid-from-a-profile.js |
| pfRises | 27067 | 1 | — | 0340-solid-from-a-profile.js |
| pfDec | 27068 | 1 | — | 0340-solid-from-a-profile.js |
| pfFrom | 27069 | 5 | — | 0340-solid-from-a-profile.js |
| pfPoints | 27075 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 27094 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 27152 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 27156 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 27162 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 27170 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 27183 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 27388 | 50 | sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 27445 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 27448 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 27451 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 27452 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 27453 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 27479 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 27486 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 27498 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 27507 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 27527 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27550 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27556 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27560 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27579 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27617 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27661 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27695 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27697 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27698 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27704 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27706 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27718 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27731 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27743 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27754 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27773 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27786 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27808 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27815 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27827 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27832 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27877 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27905 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27920 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27968 | 247 | — | 0370-volume-from-measured-values.js |
| showSphere | 28216 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 28241 | 14 | — | 0380-user-definitions.js |
| noteNames | 28256 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 28275 | 8 | — | 0380-user-definitions.js |
| noArgument | 28284 | 1 | — | 0380-user-definitions.js |
| savedForm | 28286 | 5 | — | 0380-user-definitions.js |
| defineAgain | 28291 | 30 | — | 0380-user-definitions.js |
| renameDef | 28325 | 9 | — | 0380-user-definitions.js |
| keepSaved | 28336 | 5 | — | 0380-user-definitions.js |
| defsNow | 28386 | 4 | — | 0380-user-definitions.js |
| definitionBack | 28392 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 28408 | 1 | — | 0380-user-definitions.js |
| openDefs | 28409 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 28564 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 28572 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 28591 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28626 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28637 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28638 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 28650 | 6 | — | 0400-history-search-selection.js |
| closeHistSearch | 28657 | 7 | histQuery | 0400-history-search-selection.js |
| filterSoon | 28666 | 4 | — | 0400-history-search-selection.js |
| filterHistory | 28670 | 27 | — | 0400-history-search-selection.js |
| fitSelBar | 28716 | 5 | — | 0400-history-search-selection.js |
| openHistSelect | 28724 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28745 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28757 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28770 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28783 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28784 | 28 | — | 0400-history-search-selection.js |
| selKey | 28817 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28818 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28842 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28867 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28875 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28904 | 6 | — | 0400-history-search-selection.js |
| sameUnit | 28911 | 12 | — | 0400-history-search-selection.js |
| numbersOf | 28925 | 15 | — | 0400-history-search-selection.js |
| selMore | 28940 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 29013 | 5 | — | 0400-history-search-selection.js |
| copySelected | 29018 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 29030 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 29031 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 29047 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 29056 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 29093 | 12 | — | 0410-memory-keys.js |
| memDecimal | 29107 | 7 | — | 0410-memory-keys.js |
| showMemory | 29114 | 12 | — | 0410-memory-keys.js |
| memOp | 29132 | 19 | memory | 0410-memory-keys.js |
| unitNow | 29152 | 1 | — | 0410-memory-keys.js |
| memRecall | 29161 | 3 | — | 0410-memory-keys.js |
| memAdd | 29166 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_24 | 29238 | 17 | — | 0420-what-is-new.js |
| NEWS_231 | 29256 | 15 | — | 0420-what-is-new.js |
| NEWS_23 | 29271 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 29288 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 29293 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 29310 | 9 | — | 0420-what-is-new.js |
| newsOlder | 29320 | 5 | — | 0420-what-is-new.js |
| CARDS | 29327 | 8 | — | 0420-what-is-new.js |
| tryTextbook | 29336 | 5 | — | 0420-what-is-new.js |
| closeNews | 29343 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 29344 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 29388 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 29411 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 29412 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 29415 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 29426 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 29428 | 4 | — | 0430-display-digits-per-screen.js |
| deviceRegion | 29456 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 29462 | 7 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 29470 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 29475 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 29484 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 29534 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 29536 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 29552 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 29562 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 29572 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 29580 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 29582 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 29603 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 29625 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 29643 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 29652 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 29669 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 29672 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 29678 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 29687 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 29697 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 29708 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29733 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29737 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29744 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29765 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29766 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29780 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29786 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29792 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29807 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29911 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29918 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 29946 | 4 | — | 0440-everyday-calculations.js |
| readBox | 29952 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 29961 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 29968 | 4 | — | 0440-everyday-calculations.js |
| monthsOf | 29975 | 1 | — | 0440-everyday-calculations.js |
| decOf | 29981 | 3 | — | 0440-everyday-calculations.js |
| decShown | 29986 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 29991 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 29992 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 29993 | 7 | — | 0440-everyday-calculations.js |
| numBox | 30002 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 30007 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 30018 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 30025 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 30049 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 30052 | 12 | — | 0440-everyday-calculations.js |
| notNumber | 30066 | 1 | — | 0440-everyday-calculations.js |
| oddBox | 30067 | 4 | — | 0440-everyday-calculations.js |
| toolSaved | 30076 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 30107 | 1 | — | 0440-everyday-calculations.js |
| taxRates | 30117 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 30122 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 30125 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 30128 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 30132 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 30143 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 30162 | 223 | — | 0440-everyday-calculations.js |
| showTable | 30387 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 30404 | 1 | — | 0440-everyday-calculations.js |
| csvText | 30406 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 30414 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 30418 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 30425 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 30434 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 30441 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 30448 | 14 | — | 0440-everyday-calculations.js |
| ROUNDING | 30471 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 30472 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 30476 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 30488 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 30502 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 30564 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 30597 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 30684 | 13 | — | 0440-everyday-calculations.js |
| moneyExamples | 30701 | 4 | — | 0440-everyday-calculations.js |
| amountSaid | 30706 | 6 | — | 0440-everyday-calculations.js |
| openSplitTool | 30712 | 33 | — | 0440-everyday-calculations.js |
| fxOf | 30750 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 30752 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30754 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30757 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30764 | 1 | — | 0440-everyday-calculations.js |
| grown | 30767 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30769 | 77 | — | 0440-everyday-calculations.js |
| yearLabel | 30849 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30851 | 34 | — | 0440-everyday-calculations.js |
| investLine | 30891 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 30898 | 1 | — | 0445-everyday-calculations-2.js |
| money | 30900 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 30901 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 30903 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 30903 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 30905 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 30907 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 30910 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 30914 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 30914 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 30916 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 30917 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 30918 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 30920 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 30922 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 30935 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 30939 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 30940 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 30944 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 31003 | 12 | — | 0445-everyday-calculations-2.js |
| buyLines | 31015 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 31025 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 31123 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 31197 | 49 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 31248 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 31325 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 31369 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 31379 | 58 | — | 0445-everyday-calculations-2.js |
| eraOf | 31441 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 31448 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 31450 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 31470 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 31471 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 31472 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 31474 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 31477 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 31478 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 31524 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 31539 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 31543 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 31549 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 31555 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 31602 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 31618 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 31620 | 5 | — | 0460-statistics-1.js |
| statNum | 31626 | 12 | — | 0460-statistics-1.js |
| statNumAll | 31641 | 5 | — | 0460-statistics-1.js |
| statVal | 31650 | 4 | — | 0460-statistics-1.js |
| statPlain | 31662 | 3 | — | 0460-statistics-1.js |
| statTextTo | 31673 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 31685 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 31697 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 31710 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 31717 | 4 | — | 0460-statistics-1.js |
| statMedian | 31727 | 1 | — | 0460-statistics-1.js |
| statSum | 31731 | 5 | — | 0460-statistics-1.js |
| statDevs | 31738 | 4 | — | 0460-statistics-1.js |
| statOne | 31743 | 17 | — | 0460-statistics-1.js |
| allSame | 31763 | 1 | — | 0460-statistics-1.js |
| statLine | 31766 | 17 | — | 0460-statistics-1.js |
| statR2 | 31786 | 9 | — | 0460-statistics-1.js |
| statModels | 31796 | 112 | — | 0460-statistics-1.js |
| NOTE_EX | 31921 | 5 | — | 0460-statistics-1.js |
| noteAmount | 31935 | 1 | — | 0460-statistics-1.js |
| notePut | 31936 | 1 | — | 0460-statistics-1.js |
| noteSum | 31937 | 1 | — | 0460-statistics-1.js |
| cellPut | 31940 | 1 | — | 0460-statistics-1.js |
| cellSum | 31941 | 1 | — | 0460-statistics-1.js |
| noteExpand | 31942 | 21 | — | 0460-statistics-1.js |
| slipKey | 31991 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 31993 | 155 | — | 0460-statistics-1.js |
| importDecode | 32165 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 32183 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 32204 | 7 | — | 0460-statistics-1.js |
| importParse | 32212 | 33 | — | 0460-statistics-1.js |
| importFailText | 32245 | 12 | — | 0460-statistics-1.js |
| messageSheet | 32259 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 32274 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 32350 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 32374 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 32380 | 2 | — | 0460-statistics-1.js |
| noteWord | 32384 | 1 | — | 0460-statistics-1.js |
| noteUses | 32386 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 32400 | 708 | statImport | 0460-statistics-1.js |
| statLgamma | 33113 | 9 | — | 0470-statistics-2.js |
| DISTS | 33123 | 7 | — | 0470-statistics-2.js |
| distCheck | 33132 | 7 | — | 0470-statistics-2.js |
| distPdf | 33140 | 14 | — | 0470-statistics-2.js |
| distMoments | 33175 | 7 | — | 0470-statistics-2.js |
| distRange | 33182 | 8 | — | 0470-statistics-2.js |
| distExpr | 33196 | 14 | — | 0470-statistics-2.js |
| chisqQuantile | 33211 | 12 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 33231 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 33274 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 33302 | 15 | — | 0470-statistics-2.js |
| niceTicks | 33318 | 8 | — | 0470-statistics-2.js |
| tickNum | 33326 | 1 | — | 0470-statistics-2.js |
| binStep | 33330 | 10 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 33341 | 1 | — | 0470-statistics-2.js |
| fitLocked | 33343 | 1 | — | 0470-statistics-2.js |
| statsNow | 33349 | 1 | — | 0470-statistics-2.js |
| statsWith | 33356 | 7 | — | 0470-statistics-2.js |
| statOneDec | 33368 | 20 | — | 0470-statistics-2.js |
| statSqrt | 33391 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 33405 | 752 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 34161 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 34167 | 5 | — | 0470-statistics-2.js |
| unitKind | 34185 | 1 | — | 0470-statistics-2.js |
| convUnits | 34188 | 1 | — | 0470-statistics-2.js |
| unitShort | 34190 | 1 | — | 0470-statistics-2.js |
| unitName | 34192 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 34194 | 1 | — | 0470-statistics-2.js |
| unitKindName | 34195 | 1 | — | 0470-statistics-2.js |
| unitGroup | 34197 | 1 | — | 0470-statistics-2.js |
| unitBeside | 34199 | 4 | — | 0470-statistics-2.js |
| plainText | 34209 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 34211 | 6 | — | 0470-statistics-2.js |
| currencySign | 34218 | 6 | — | 0470-statistics-2.js |
| currencyOtherSigns | 34225 | 5 | — | 0470-statistics-2.js |
| unitFlag | 34231 | 1 | — | 0470-statistics-2.js |
| usualUnits | 34233 | 2 | — | 0470-statistics-2.js |
| lastUnits | 34236 | 1 | — | 0470-statistics-2.js |
| unitParts | 34238 | 13 | — | 0470-statistics-2.js |
| unitWords | 34252 | 1 | — | 0470-statistics-2.js |
| unitFind | 34254 | 21 | — | 0470-statistics-2.js |
| pickUnit | 34276 | 33 | — | 0470-statistics-2.js |
| openConverter | 34311 | 5 | — | 0470-statistics-2.js |
| convertPane | 34323 | 6 | — | 0470-statistics-2.js |
| buildConverter | 34330 | 260 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolMatches | 34794 | 7 | — | 0480-tools-1.js |
| toolTexts | 34806 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 34819 | 1 | — | 0480-tools-1.js |
| loadIT0 | 34828 | 4 | — | 0480-tools-1.js |
| toolMoment | 34837 | 1 | — | 0480-tools-1.js |
| toolCopy | 34838 | 1 | — | 0480-tools-1.js |
| toolKeep | 34839 | 1 | — | 0480-tools-1.js |
| toolMemo | 34841 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 34842 | 1 | — | 0480-tools-1.js |
| itApi | 34843 | 8 | — | 0480-tools-1.js |
| loadCAD | 34852 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 34858 | 4 | — | 0480-tools-1.js |
| cadApi | 34862 | 12 | — | 0480-tools-1.js |
| openCAD | 34874 | 4 | — | 0480-tools-1.js |
| pickCad | 34880 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 34905 | 8 | — | 0480-tools-1.js |
| cadArrived | 34913 | 26 | — | 0480-tools-1.js |
| loadAR | 34940 | 1 | — | 0480-tools-1.js |
| loadAR0 | 34943 | 4 | — | 0480-tools-1.js |
| arApi | 34949 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 34956 | 3 | — | 0480-tools-1.js |
| loadTech | 34962 | 4 | — | 0480-tools-1.js |
| jsonOf | 34966 | 1 | — | 0480-tools-1.js |
| techApi | 34967 | 23 | — | 0480-tools-1.js |
| openTech | 34990 | 3 | — | 0480-tools-1.js |
| openToolLine | 34994 | 1 | — | 0480-tools-1.js |
| itKindOf | 34999 | 17 | — | 0480-tools-1.js |
| itWork | 35016 | 4 | — | 0480-tools-1.js |
| itPreview | 35021 | 8 | — | 0480-tools-1.js |
| itCommit | 35030 | 13 | — | 0480-tools-1.js |
| updateItBand | 35046 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 35062 | 3 | — | 0480-tools-1.js |
| useTool | 35065 | 12 | — | 0480-tools-1.js |
| toolRow | 35077 | 5 | — | 0480-tools-1.js |
| openTools | 35083 | 59 | — | 0480-tools-1.js |
| PH_CATS | 35151 | 2 | — | 0480-tools-1.js |
| PV | 35154 | 23 | — | 0480-tools-1.js |
| PHYS | 35179 | 146 | — | 0480-tools-1.js |
| typedSig | 35327 | 8 | — | 0480-tools-1.js |
| sigRound | 35339 | 17 | — | 0480-tools-1.js |
| unitShow | 35357 | 1 | — | 0480-tools-1.js |
| supNum | 35358 | 1 | — | 0480-tools-1.js |
| unitDim | 35361 | 8 | — | 0480-tools-1.js |
| closedExpr | 35372 | 1 | — | 0480-tools-1.js |
| physValue | 35373 | 16 | — | 0480-tools-1.js |
| physParse | 35390 | 6 | — | 0480-tools-1.js |
| physAsk | 35409 | 1 | — | 0480-tools-1.js |
| physGate | 35411 | 25 | — | 0480-tools-1.js |
| physSolve | 35436 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 35488 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 35685 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 35686 | 1 | — | 0480-tools-1.js |
| prRng | 35689 | 5 | — | 0480-tools-1.js |
| prGcd | 35694 | 1 | — | 0480-tools-1.js |
| prQ | 35695 | 1 | — | 0480-tools-1.js |
| prQtext | 35696 | 1 | — | 0480-tools-1.js |
| prPoly | 35699 | 9 | — | 0480-tools-1.js |
| prMake | 35709 | 75 | — | 0480-tools-1.js |
| prSteps | 35785 | 1 | — | 0480-tools-1.js |
| prAsk | 35786 | 6 | — | 0480-tools-1.js |
| prAnswer | 35793 | 8 | — | 0480-tools-1.js |
| prParts | 35802 | 7 | — | 0480-tools-1.js |
| prJudge | 35810 | 23 | — | 0480-tools-1.js |
| prHint | 35834 | 11 | — | 0480-tools-1.js |
| prRedo | 35845 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 35846 | 1 | — | 0480-tools-1.js |
| prRedoDel | 35847 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 35851 | 2 | — | 0480-tools-1.js |
| prIsIT | 35853 | 1 | — | 0480-tools-1.js |
| prSub | 35854 | 1 | — | 0480-tools-1.js |
| prGroup4 | 35855 | 1 | — | 0480-tools-1.js |
| prMakeIT | 35856 | 76 | — | 0480-tools-1.js |
| prAskIT | 35932 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 35958 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 35970 | 18 | — | 0480-tools-1.js |
| prHintIT | 35989 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 36017 | 32 | — | 0480-tools-1.js |
| itGoName | 36165 | 6 | — | 0490-tools-2.js |
| itGo | 36171 | 4 | — | 0490-tools-2.js |
| itIndexInto | 36176 | 23 | — | 0490-tools-2.js |
| openITIndex | 36199 | 12 | — | 0490-tools-2.js |
| prPrintPage | 36213 | 13 | — | 0490-tools-2.js |
| prPrint | 36226 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 36236 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 36346 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 36430 | 1 | — | 0490-tools-2.js |
| cardOf | 36439 | 1 | — | 0490-tools-2.js |
| levelName | 36440 | 1 | — | 0490-tools-2.js |
| openLearn | 36441 | 31 | — | 0490-tools-2.js |
| cardGraph | 36473 | 37 | — | 0490-tools-2.js |
| cardExample | 36514 | 18 | — | 0490-tools-2.js |
| cardSection | 36532 | 1 | — | 0490-tools-2.js |
| symLearned | 36549 | 1 | — | 0490-tools-2.js |
| symDictInto | 36550 | 25 | — | 0490-tools-2.js |
| symExample | 36579 | 7 | — | 0490-tools-2.js |
| symSlider | 36587 | 28 | — | 0490-tools-2.js |
| openSymCard | 36616 | 25 | — | 0490-tools-2.js |
| openSymPractice | 36643 | 33 | — | 0490-tools-2.js |
| openCard | 36677 | 35 | — | 0490-tools-2.js |
| autoArgs | 36713 | 1 | — | 0490-tools-2.js |
| openAutoCard | 36714 | 27 | — | 0490-tools-2.js |
| keyWhere | 36745 | 8 | — | 0490-tools-2.js |
| howShown | 36753 | 1 | — | 0490-tools-2.js |
| howGo | 36754 | 1 | — | 0490-tools-2.js |
| howRow | 36755 | 9 | — | 0490-tools-2.js |
| cardForLine | 36765 | 24 | — | 0490-tools-2.js |
| cardKeys | 36790 | 1 | — | 0490-tools-2.js |
| cardHow | 36795 | 7 | — | 0490-tools-2.js |
| lsE | 36803 | 1 | — | 0490-tools-2.js |
| lsS | 36804 | 1 | — | 0490-tools-2.js |
| ownText | 36806 | 1 | — | 0490-tools-2.js |
| lessonFill | 36817 | 10 | — | 0490-tools-2.js |
| prHow | 36829 | 1 | — | 0490-tools-2.js |
| unitSheet | 36832 | 10 | — | 0490-tools-2.js |
| newestLine | 36845 | 1 | — | 0490-tools-2.js |
| openToolId | 36846 | 1 | — | 0490-tools-2.js |
| open3dTry | 36848 | 7 | — | 0490-tools-2.js |
| needLine | 36855 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 36856 | 36 | — | 0490-tools-2.js |
| openAppCard | 36892 | 9 | — | 0490-tools-2.js |
| ownFormulas | 36911 | 4 | — | 0490-tools-2.js |
| openAreaTool | 36916 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 36924 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 36936 | 8 | — | 0500-lists.js |
| openLists | 36944 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 36968 | 2 | — | 0510-result-actions.js |
| copyActs | 36970 | 1 | — | 0510-result-actions.js |
| valueSheet | 36971 | 6 | — | 0510-result-actions.js |
| resultSheet | 36985 | 11 | — | 0510-result-actions.js |
| shownToEngine | 36998 | 7 | — | 0510-result-actions.js |
| keepResult | 37013 | 8 | — | 0510-result-actions.js |
| keepResultLine | 37023 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 37203 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 37411 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 37453 | 1 | — | 0520-settings.js |
| updateChips | 37454 | 12 | — | 0520-settings.js |
| fitBar | 37474 | 6 | — | 0520-settings.js |
| fitEntry | 37499 | 33 | — | 0520-settings.js |
| fieldInSight | 37534 | 6 | — | 0520-settings.js |
| setPrecisionNow | 37544 | 10 | — | 0520-settings.js |
| precisionOther | 37555 | 6 | — | 0520-settings.js |
| cycle | 37561 | 7 | — | 0520-settings.js |
| quickNow | 37572 | 1 | — | 0520-settings.js |
| quickSheet | 37573 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 37595 | 6 | — | 0520-settings.js |
| saveSettings | 37606 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 37624 | 5 | — | 0530-about.js |
| shareApp | 37630 | 6 | — | 0530-about.js |
| sendFeedback | 37638 | 9 | — | 0530-about.js |
| openAbout | 37647 | 53 | — | 0530-about.js |
| loadLicenses | 37701 | 10 | — | 0530-about.js |
| openLicenses | 37711 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 37740 | 1 | — | 0540-pro.js |
| proPrompt | 37746 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 37783 | 5 | — | 0540-pro.js |
| openTerms | 37791 | 1 | — | 0540-pro.js |
| cautionLine | 37797 | 4 | — | 0540-pro.js |
| joinSentences | 37802 | 4 | — | 0540-pro.js |
| PRO_FIXED | 37807 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 37819 | 1 | — | 0540-pro.js |
| PRO_LINE | 37821 | 24 | — | 0540-pro.js |
| PRO_INFO | 37846 | 32 | — | 0540-pro.js |
| proFeatures | 37882 | 7 | — | 0540-pro.js |
| proIco | 37912 | 6 | — | 0540-pro.js |
| freeFeatures | 37919 | 6 | — | 0540-pro.js |
| openPro | 37925 | 7 | — | 0540-pro.js |
| proStrip | 37936 | 18 | — | 0540-pro.js |
| fillPro | 37954 | 78 | — | 0540-pro.js |
| buyPro | 38032 | 4 | — | 0540-pro.js |
| restorePro | 38036 | 5 | — | 0540-pro.js |
| proChanged | 38042 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 38058 | 30 | — | 0550-export.js |
| plainNumber | 38093 | 4 | — | 0550-export.js |
| clearHistImport | 38105 | 4 | histImport | 0550-export.js |
| importHistory | 38109 | 6 | histImport | 0550-export.js |
| csvContext | 38130 | 6 | — | 0550-export.js |
| readContext | 38136 | 13 | — | 0550-export.js |
| mapSnapshot | 38149 | 1 | — | 0550-export.js |
| fitFormOk | 38154 | 1 | — | 0550-export.js |
| histArith | 38155 | 1 | — | 0550-export.js |
| histValueOk | 38156 | 1 | — | 0550-export.js |
| saysExact | 38159 | 1 | — | 0550-export.js |
| keptValueOk | 38160 | 1 | — | 0550-export.js |
| histDec | 38168 | 1 | — | 0550-export.js |
| histStale | 38179 | 1 | — | 0550-export.js |
| histOwn | 38181 | 1 | — | 0550-export.js |
| histKindCell | 38182 | 1 | — | 0550-export.js |
| histValueCell | 38190 | 1 | — | 0550-export.js |
| histSolFits | 38193 | 9 | — | 0550-export.js |
| histValueFits | 38205 | 21 | — | 0550-export.js |
| histToolFromFile | 38230 | 15 | — | 0550-export.js |
| exprForm | 38249 | 1 | — | 0550-export.js |
| histKeyExpr | 38250 | 1 | — | 0550-export.js |
| histFromComma | 38252 | 7 | — | 0550-export.js |
| histFromFile | 38263 | 6 | — | 0550-export.js |
| histExprFromFile | 38272 | 4 | — | 0550-export.js |
| histMinute | 38278 | 1 | — | 0550-export.js |
| histFileSame | 38291 | 23 | — | 0550-export.js |
| histAnswerKey | 38317 | 6 | — | 0550-export.js |
| histSameLine | 38326 | 2 | — | 0550-export.js |
| renumberRead | 38332 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 38347 | 6 | — | 0550-export.js |
| parseHistoryFile | 38354 | 100 | — | 0550-export.js |
| histCsvKey | 38479 | 1 | — | 0550-export.js |
| readHistoryFile | 38488 | 85 | histPinned | 0550-export.js |
| historyFileText | 38577 | 1 | — | 0550-export.js |
| exportHistory | 38580 | 18 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 38604 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 38609 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 38617 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 38627 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 38633 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 38642 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 38660 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 38690 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 38713 | 7 | — | 0560-quick-ways-into-the.js |
| saveText | 38725 | 11 | savingWhat | 0560-quick-ways-into-the.js |
| fileSaved | 38736 | 15 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 38777 | 7 | — | 0570-back-pause.js |
| resetKeys | 38788 | 5 | — | 0570-back-pause.js |
| resetSheet | 38793 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 38818 | 12 | — | 0570-back-pause.js |
| undoReady | 38832 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 38836 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 38838 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 38841 | 7 | — | 0570-back-pause.js |
| resetAll | 38848 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 38878 | 5 | — | 0570-back-pause.js |
| putBackDefs | 38887 | 23 | — | 0570-back-pause.js |
| defsOf | 38910 | 1 | — | 0570-back-pause.js |
| namesGone | 38912 | 10 | — | 0570-back-pause.js |
| putBackLater | 38925 | 7 | — | 0570-back-pause.js |
| lostSheet | 38934 | 10 | — | 0570-back-pause.js |
| resetUndo | 38944 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 39005 | 7 | — | 0570-back-pause.js |
| backupPartOf | 39014 | 4 | — | 0570-back-pause.js |
| plainObj | 39018 | 1 | — | 0570-back-pause.js |
| keptInner | 39020 | 1 | — | 0570-back-pause.js |
| nameOk | 39022 | 1 | — | 0570-back-pause.js |
| textOk | 39023 | 1 | — | 0570-back-pause.js |
| defVarOk | 39024 | 1 | — | 0570-back-pause.js |
| defFuncOk | 39025 | 1 | — | 0570-back-pause.js |
| symIdsOk | 39028 | 2 | — | 0570-back-pause.js |
| backupValue | 39031 | 57 | — | 0570-back-pause.js |
| backupCheck | 39091 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 39140 | 4 | — | 0570-back-pause.js |
| utf8Size | 39165 | 10 | — | 0570-back-pause.js |
| megabytes | 39175 | 1 | — | 0570-back-pause.js |
| groupedInt | 39176 | 1 | — | 0570-back-pause.js |
| backupOver | 39178 | 35 | — | 0570-back-pause.js |
| backupData | 39214 | 24 | — | 0570-back-pause.js |
| backupExport | 39238 | 31 | — | 0570-back-pause.js |
| backupSaved | 39270 | 12 | — | 0570-back-pause.js |
| backupImportPick | 39284 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 39302 | 13 | — | 0570-back-pause.js |
| backupArrived | 39316 | 7 | — | 0570-back-pause.js |
| backupSheet | 39324 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 39354 | 1 | — | 0570-back-pause.js |
| defineEach | 39356 | 13 | — | 0570-back-pause.js |
| backupApply | 39369 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 39420 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 39421 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 39454 | 3 | — | 0580-boot.js |
| activeSkin | 39457 | 1 | — | 0580-boot.js |
| skinFace | 39459 | 6 | — | 0580-boot.js |
| openSettingAt | 39466 | 8 | — | 0580-boot.js |
| openThemes | 39475 | 5 | — | 0580-boot.js |
| closeSkinTip | 39485 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 39486 | 21 | skinTip | 0580-boot.js |
| tellBars | 39510 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 39520 | 7 | — | 0580-boot.js |
| addKeyHint | 39528 | 4 | — | 0580-boot.js |
| syncKeyHints | 39532 | 6 | — | 0580-boot.js |
| fitKeyHints | 39540 | 13 | — | 0580-boot.js |
| applyTheme | 39554 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 39585 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 39610 | 18 | — | 0580-boot.js |
| chooseLanguage | 39631 | 5 | — | 0580-boot.js |
| langAutoLabel | 39637 | 5 | — | 0580-boot.js |
| langAutoNote | 39642 | 1 | — | 0580-boot.js |
| setLanguage | 39643 | 27 | — | 0580-boot.js |
| laterScript | 39699 | 23 | — | 0580-boot.js |
| holdTaps | 39724 | 18 | — | 0580-boot.js |
| readKatex | 39743 | 19 | — | 0580-boot.js |
| wordsMoved | 39766 | 7 | — | 0580-boot.js |
| afterStart | 39773 | 1 | — | 0580-boot.js |
| boot | 39774 | 37 | — | 0580-boot.js |
| startEngine | 39813 | 1 | engineTry | 0580-boot.js |
| tryEngine | 39815 | 47 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
| bootInTwo | 39862 | 7 | — | 0580-boot.js |
