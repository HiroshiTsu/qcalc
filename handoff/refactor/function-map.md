# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 39,879、ページの関数の一番上の関数 1,835、共有の変数（let）121。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 25069 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 33389 | 752 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 32384 | 708 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 26504 | 534 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5996 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 34314 | 260 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| modelOverlay | 24813 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 27959 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 30146 | 223 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 15111 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 37187 | 208 | settings | 0520-settings.js |
| curveSolidShape | 18521 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 27174 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23898 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9956 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 21204 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 35472 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22891 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21976 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18744 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 12492 | 161 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| liquidMesh | 23690 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 31977 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 28400 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 19308 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 35163 | 146 | tools | 0480-tools-1.js |
| revShells | 18000 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 18264 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5294 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15815 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12662 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1955 | 8 | 10 | addToolLine, commitWork, keepResultLine, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2952 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| histNo | 1776 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11696 | 41 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1962 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2455 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 28581 | 5 | 3 | autoUpdateRates, openRates, tryEngine |
| olderLeft | 9091 | 4 | 3 | commitWork, drawOlder, renderHistory |
| selLast | 28707 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 32256 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1959 | 60 | 2 | keepLine, releaseKept |
| histSel | 1936 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1964 | 8 | 2 | liveCell, liveCellOff |
| page | 2247 | 8 | 2 | setPage, settingsChanged |
| sugData | 13852 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1938 | 5 | 2 | memAdd, memOp |
| backupTip | 39403 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1936 | 4 | 2 | closeNews, showNews |
| fromBand | 1965 | 4 | 2 | hideFromBand, showFromBand |
| committing | 5918 | 4 | 2 | commit, commitWork |
| stopping | 5918 | 4 | 2 | commit, commitWork |
| ansLater | 584 | 3 | 2 | ansAgain, ansBack |
| skinTip | 39468 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 352 | 2 | 2 | hideToast, toast |
| liveComposing | 1964 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 2034 | 2 | 2 | autoFold, foldKeys |
| refitT | 917 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 1003 | 1 | 2 | openSettings, saveSettings |
| previewAgain | 3751 | 1 | 2 | runPreview, stopPreview |
| commitWaiting | 5918 | 1 | 2 | commitWork, tryEngine |
| nextOpts | 13173 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13852 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 38086 | 1 | 2 | clearHistImport, importHistory |
| savingWhat | 38708 | 1 | 2 | fileSaved, saveText |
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
| digitsSeen | 29555 | 4 | 1 | digitsMark |
| histQuery | 1936 | 3 | 1 | closeHistSearch |
| histReveal | 1968 | 3 | 1 | revealHistLine |
| pinch | 2096 | 3 | 1 | bindPinch |
| engineName | 37598 | 3 | 1 | tryEngine |
| ansFromPage | 594 | 2 | 1 | setAnsFromPage |
| progEl | 2627 | 2 | 1 | progBand |
| rpnEl | 2827 | 2 | 1 | rpnPaint |
| previewTimer | 3751 | 2 | 1 | exprChanged |
| busyTimer | 5918 | 2 | 1 | commitWork |
| flashTimer | 6289 | 2 | 1 | flashRecorded |
| iRad | 16230 | 2 | 1 | computeCurveSolid |
| engineError | 37598 | 2 | 1 | tryEngine |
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
| historyItem | 9171 | 62 | — | 0120-giac-3.js |
| fitResultBox | 9235 | 21 | — | 0120-giac-3.js |
| fitMatrices | 9261 | 16 | — | 0120-giac-3.js |
| oneItems | 9284 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 9285 | 1 | — | 0120-giac-3.js |
| oneLineMay | 9286 | 11 | — | 0120-giac-3.js |
| oneLines | 9297 | 14 | — | 0120-giac-3.js |
| edgeFade | 9313 | 6 | — | 0120-giac-3.js |
| fadeSel | 9323 | 1 | — | 0120-giac-3.js |
| fadesIn | 9324 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 9337 | 9 | — | 0120-giac-3.js |
| bindLongPress | 9350 | 27 | — | 0120-giac-3.js |
| placeNumbers | 9384 | 16 | numQ | 0120-giac-3.js |
| lineFsMax | 9406 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9407 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9415 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9450 | 1 | — | 0120-giac-3.js |
| historyMenu | 9451 | 93 | — | 0120-giac-3.js |
| functionOfX | 9546 | 8 | — | 0120-giac-3.js |
| outerParens | 9555 | 5 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9570 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9629 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9639 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9651 | 15 | — | 0130-next-steps-and-details-1.js |
| runStep | 9666 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9671 | 12 | — | 0130-next-steps-and-details-1.js |
| formSays | 9684 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9686 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9699 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9702 | 14 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9723 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9729 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9730 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9737 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9767 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9768 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9772 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9790 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9908 | 41 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9956 | 189 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 10145 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 10207 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 10242 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 10263 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 11377 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11391 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11394 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11400 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11401 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11418 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11422 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11423 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11435 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11445 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11507 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11547 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11680 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11717 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11724 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11725 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11737 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11738 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11739 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11740 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11746 | 29 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11775 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11787 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11794 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11810 | 47 | — | 0150-a-line-of-the.js |
| liveCell | 11864 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11906 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11915 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11924 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11933 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11943 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11959 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11967 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11973 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11989 | 1 | — | 0150-a-line-of-the.js |
| endHistEdit | 11993 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 12005 | 1 | — | 0150-a-line-of-the.js |
| escRe | 12006 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 12008 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 12011 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 12017 | 12 | — | 0150-a-line-of-the.js |
| mayHide | 12033 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 12034 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 12036 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 12043 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 12064 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 12075 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 12086 | 19 | — | 0150-a-line-of-the.js |
| ownAns | 12109 | 9 | — | 0150-a-line-of-the.js |
| heldFor | 12119 | 6 | — | 0150-a-line-of-the.js |
| memValue | 12129 | 6 | — | 0150-a-line-of-the.js |
| memPut | 12136 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 12144 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 12145 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 12194 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 12198 | 12 | — | 0150-a-line-of-the.js |
| recalcNamed | 12210 | 45 | — | 0150-a-line-of-the.js |
| spreadAsked | 12264 | 7 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 12276 | 14 | — | 0150-a-line-of-the.js |
| defAbove | 12294 | 1 | — | 0150-a-line-of-the.js |
| namesOf | 12295 | 1 | — | 0150-a-line-of-the.js |
| usedInDef | 12296 | 1 | — | 0150-a-line-of-the.js |
| namesPast | 12296 | 1 | — | 0150-a-line-of-the.js |
| nameGone | 12296 | 1 | — | 0150-a-line-of-the.js |
| ownNames | 12300 | 11 | — | 0150-a-line-of-the.js |
| staleNote | 12311 | 1 | — | 0150-a-line-of-the.js |
| goneMessage | 12312 | 1 | — | 0150-a-line-of-the.js |
| giveLine | 12318 | 16 | — | 0150-a-line-of-the.js |
| giveNames | 12335 | 6 | — | 0150-a-line-of-the.js |
| namesBack | 12342 | 7 | — | 0150-a-line-of-the.js |
| editDependents | 12353 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 12361 | 25 | — | 0150-a-line-of-the.js |
| isAnsNow | 12389 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 12391 | 14 | — | 0150-a-line-of-the.js |
| redrawEntries | 12405 | 11 | — | 0150-a-line-of-the.js |
| revealHistLine | 12420 | 32 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12453 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12467 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12474 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12475 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12487 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12492 | 161 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12654 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12664 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12682 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12691 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12712 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12718 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12739 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12745 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12755 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12770 | 25 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12803 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12808 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12847 | 12 | — | 0150-a-line-of-the.js |
| sheetName | 12875 | 4 | — | 0150-a-line-of-the.js |
| layers | 12879 | 17 | — | 0150-a-line-of-the.js |
| panel | 12898 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12943 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 13018 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 13049 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 13066 | 50 | — | 0150-a-line-of-the.js |
| openRates | 13117 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 13147 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 13174 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 13179 | 14 | — | 0160-examples.js |
| runStarter | 13193 | 6 | nextOpts | 0160-examples.js |
| inRadians | 13203 | 1 | — | 0160-examples.js |
| useExample | 13345 | 4 | — | 0160-examples.js |
| openExamples | 13349 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 13385 | 8 | — | 0170-catalogs.js |
| readCatalog | 13400 | 33 | — | 0170-catalogs.js |
| addPrefixed | 13466 | 8 | — | 0170-catalogs.js |
| addCurrencies | 13474 | 7 | — | 0170-catalogs.js |
| catName | 13522 | 1 | — | 0170-catalogs.js |
| openCatalog | 13692 | 67 | — | 0170-catalogs.js |
| localName | 13764 | 8 | — | 0170-catalogs.js |
| catalogRow | 13772 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13812 | 6 | — | 0170-catalogs.js |
| argSep | 13820 | 1 | — | 0170-catalogs.js |
| syntaxText | 13821 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13832 | 4 | — | 0170-catalogs.js |
| useItem | 13836 | 5 | — | 0170-catalogs.js |
| unitText | 13879 | 5 | — | 0170-catalogs.js |
| loadSugData | 13884 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13891 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13919 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13935 | 15 | — | 0170-catalogs.js |
| unitsIn | 13952 | 14 | — | 0170-catalogs.js |
| unitNote | 13966 | 1 | — | 0170-catalogs.js |
| conversionChips | 14006 | 13 | — | 0170-catalogs.js |
| nameChips | 14021 | 40 | — | 0170-catalogs.js |
| unitCategory | 14062 | 4 | — | 0170-catalogs.js |
| showSuggest | 14066 | 11 | — | 0170-catalogs.js |
| applySuggest | 14078 | 21 | — | 0170-catalogs.js |
| ARG_WORDS | 14104 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 14146 | 62 | — | 0170-catalogs.js |
| argContext | 14214 | 18 | — | 0170-catalogs.js |
| updateArgHint | 14232 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 14269 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 14301 | 1 | — | 0180-plot.js |
| topParts | 14303 | 12 | — | 0180-plot.js |
| topEquals | 14316 | 9 | — | 0180-plot.js |
| polarText | 14326 | 1 | — | 0180-plot.js |
| lineItems | 14328 | 28 | — | 0180-plot.js |
| equal2dKey | 14360 | 1 | — | 0180-plot.js |
| equal2dFor | 14361 | 9 | — | 0180-plot.js |
| plotItems | 14370 | 7 | — | 0180-plot.js |
| itemDefines | 14380 | 1 | — | 0180-plot.js |
| boxKind | 14395 | 1 | — | 0180-plot.js |
| tRange | 14397 | 1 | — | 0180-plot.js |
| sampleCurve | 14399 | 28 | — | 0180-plot.js |
| marchCells | 14429 | 48 | — | 0180-plot.js |
| gridAxis | 14477 | 1 | — | 0180-plot.js |
| computeImplicit | 14479 | 50 | — | 0180-plot.js |
| implicitWindow | 14530 | 8 | — | 0180-plot.js |
| shownExpr | 14541 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14553 | 1 | — | 0190-sliders.js |
| fkLetters | 14556 | 4 | — | 0190-sliders.js |
| sliderLetters | 14560 | 10 | — | 0190-sliders.js |
| withSliders | 14571 | 4 | — | 0190-sliders.js |
| sliderOf | 14578 | 9 | — | 0190-sliders.js |
| sliderSet | 14587 | 5 | — | 0190-sliders.js |
| sliderValues | 14592 | 5 | — | 0190-sliders.js |
| sliderShown | 14597 | 1 | — | 0190-sliders.js |
| sliderBox | 14600 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14728 | 22 | — | 0190-sliders.js |
| sliderGif | 14752 | 39 | — | 0190-sliders.js |
| frameWithBand | 14792 | 12 | — | 0190-sliders.js |
| closedCurve | 14806 | 6 | — | 0190-sliders.js |
| selfCrossings | 14818 | 35 | — | 0190-sliders.js |
| crossesItself | 14853 | 40 | — | 0190-sliders.js |
| polarCover | 14902 | 42 | — | 0190-sliders.js |
| overlapShare | 14944 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14984 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 15015 | 1 | — | 0190-sliders.js |
| curveValue | 15016 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 15037 | 23 | — | 0190-sliders.js |
| computeCurves | 15060 | 12 | — | 0190-sliders.js |
| curvesBox | 15073 | 8 | — | 0190-sliders.js |
| drawCurves | 15081 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 15101 | 10 | — | 0190-sliders.js |
| openPlot | 15111 | 213 | — | 0190-sliders.js |
| openPlotWith | 15332 | 30 | — | 0190-sliders.js |
| askEngine | 15367 | 4 | — | 0190-sliders.js |
| askNumber | 15376 | 4 | — | 0190-sliders.js |
| askText | 15382 | 1 | — | 0190-sliders.js |
| withoutC | 15386 | 8 | — | 0190-sliders.js |
| applyPending | 15395 | 45 | — | 0190-sliders.js |
| compute | 15440 | 98 | — | 0190-sliders.js |
| autoView | 15538 | 50 | — | 0190-sliders.js |
| ctlRoom | 15589 | 4 | — | 0190-sliders.js |
| withoutRoom | 15594 | 5 | — | 0190-sliders.js |
| gifRoom | 15600 | 5 | — | 0190-sliders.js |
| niceStep | 15605 | 6 | — | 0190-sliders.js |
| fmt | 15612 | 7 | — | 0190-sliders.js |
| gridValues | 15621 | 8 | — | 0190-sliders.js |
| viewOk | 15630 | 4 | — | 0190-sliders.js |
| draw | 15634 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15745 | 27 | — | 0190-sliders.js |
| shortValue | 15774 | 10 | — | 0190-sliders.js |
| zoom | 15784 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15815 | 134 | — | 0190-sliders.js |
| showPoint | 15949 | 22 | — | 0190-sliders.js |
| setItems | 15972 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 16004 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 16052 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 16053 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 16058 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 16077 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 16081 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 16082 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 16097 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 16126 | 10 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 16140 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 16165 | 53 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 16228 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 16233 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 16234 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 16236 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 16240 | 10 | — | 0210-integrals-for-lengths-areas.js |
| arcText | 16252 | 13 | — | 0210-integrals-for-lengths-areas.js |
| symText | 16266 | 5 | — | 0210-integrals-for-lengths-areas.js |
| surfaceText | 16272 | 4 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 16281 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 16307 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 16325 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 16349 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 16361 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 16370 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 16373 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 16375 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 16383 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 16403 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 16426 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 16434 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 16436 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 16450 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 16476 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 16478 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 16484 | 15 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16506 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16508 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16528 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16551 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16557 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16565 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16587 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16618 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16624 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16634 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16666 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16686 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16688 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16698 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16716 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16724 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16733 | 27 | — | 0220-only-where-the-functions.js |
| intersectParts | 16763 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16775 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16788 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16790 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16795 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16801 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16802 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16804 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16805 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16812 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16822 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16830 | 51 | — | 0220-only-where-the-functions.js |
| cuspsOf | 16882 | 19 | — | 0220-only-where-the-functions.js |
| arcByValues | 16903 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16908 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16916 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16931 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16963 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 17032 | 65 | — | 0230-area.js |
| syncAreaBox | 17098 | 8 | — | 0230-area.js |
| setAreaOpen | 17108 | 11 | — | 0230-area.js |
| revToggled | 17121 | 11 | — | 0230-area.js |
| revFailed | 17140 | 6 | — | 0230-area.js |
| revLit | 17146 | 1 | — | 0230-area.js |
| revTo3d | 17147 | 25 | — | 0230-area.js |
| revHint | 17174 | 13 | — | 0230-area.js |
| revReady | 17189 | 7 | — | 0230-area.js |
| buildShapes | 17200 | 27 | — | 0230-area.js |
| buildShapes2d | 17227 | 1 | — | 0230-area.js |
| drawShape2d | 17230 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 17242 | 23 | — | 0230-area.js |
| areaG | 17265 | 1 | — | 0230-area.js |
| areaTyped | 17269 | 1 | — | 0230-area.js |
| areaPairChanged | 17270 | 69 | — | 0230-area.js |
| areaEdgeMoved | 17342 | 16 | — | 0230-area.js |
| findCrossings | 17362 | 52 | — | 0230-area.js |
| crossingsOver | 17417 | 12 | — | 0230-area.js |
| short | 17430 | 1 | — | 0230-area.js |
| splitRoots | 17432 | 8 | — | 0230-area.js |
| computeArea | 17443 | 12 | — | 0230-area.js |
| areaNotDrawn | 17456 | 10 | — | 0230-area.js |
| areaKey | 17467 | 4 | — | 0230-area.js |
| showAreaMode | 17471 | 7 | — | 0230-area.js |
| setAreaMode | 17478 | 11 | — | 0230-area.js |
| revealArea | 17490 | 9 | — | 0230-area.js |
| computeAreaOnly | 17500 | 95 | — | 0230-area.js |
| seriesY | 17597 | 11 | — | 0230-area.js |
| drawArea | 17608 | 88 | — | 0230-area.js |
| fmtK | 17697 | 5 | — | 0230-area.js |
| revState | 17703 | 4 | — | 0230-area.js |
| revUndoable | 17707 | 12 | — | 0230-area.js |
| revRestore | 17719 | 7 | — | 0230-area.js |
| revOpen | 17727 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17746 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17747 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17749 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17754 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17766 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17769 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17782 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17797 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17846 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17853 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17860 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17871 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17894 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17915 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17929 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17939 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17943 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 17998 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 18000 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 18146 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 18173 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 18264 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 18410 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 18442 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 18455 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 18471 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 18472 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 18474 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 18486 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 18499 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 18506 | 4 | — | 0240-solids-of-revolution.js |
| radText | 18510 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18521 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18727 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18744 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18910 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18928 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18931 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18955 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18975 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18982 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 19007 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 19020 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 19086 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 19199 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 19234 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 19247 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 19277 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 19299 | 1 | — | 0260-volume.js |
| shapeTo3d | 19301 | 7 | — | 0260-volume.js |
| buildVolume3d | 19308 | 146 | — | 0260-volume.js |
| volumeAuto | 19456 | 10 | — | 0260-volume.js |
| volumeAndSurface | 19468 | 7 | — | 0260-volume.js |
| drawSphere | 19477 | 26 | — | 0260-volume.js |
| clearVolume | 19504 | 8 | — | 0260-volume.js |
| setVolumeShade | 19514 | 15 | — | 0260-volume.js |
| solidNow | 19537 | 7 | — | 0260-volume.js |
| showSolidValues | 19544 | 17 | — | 0260-volume.js |
| solidRefresh | 19562 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19567 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19574 | 30 | — | 0260-volume.js |
| volumeSetup | 19605 | 10 | — | 0260-volume.js |
| realRegion | 19625 | 10 | — | 0260-volume.js |
| findRealRegion | 19635 | 58 | — | 0260-volume.js |
| signChanges | 19694 | 9 | — | 0260-volume.js |
| polar | 19703 | 1 | — | 0260-volume.js |
| regionExpr | 19706 | 6 | — | 0260-volume.js |
| regionNumeric | 19714 | 10 | — | 0260-volume.js |
| regionDigits | 19725 | 1 | — | 0260-volume.js |
| regionExact | 19731 | 1 | — | 0260-volume.js |
| regionIntegral | 19734 | 8 | — | 0260-volume.js |
| aboutValue | 19743 | 1 | — | 0260-volume.js |
| computeVolume | 19746 | 32 | — | 0260-volume.js |
| encOffer | 19781 | 9 | — | 0260-volume.js |
| computeSurface | 19792 | 71 | — | 0260-volume.js |
| encD | 19886 | 1 | — | 0260-volume.js |
| encGrid | 19888 | 5 | — | 0260-volume.js |
| encParts | 19894 | 22 | — | 0260-volume.js |
| encEdge | 19918 | 14 | — | 0260-volume.js |
| nearSimples | 19933 | 12 | — | 0260-volume.js |
| nearSimple | 19945 | 1 | — | 0260-volume.js |
| shiftSq | 19947 | 1 | — | 0260-volume.js |
| encValues | 19949 | 1 | — | 0260-volume.js |
| encRound | 19951 | 39 | — | 0260-volume.js |
| encRect | 19992 | 33 | — | 0260-volume.js |
| encSum | 20027 | 28 | — | 0260-volume.js |
| encNumeric | 20057 | 6 | — | 0260-volume.js |
| encText | 20064 | 12 | — | 0260-volume.js |
| encExpr | 20078 | 13 | — | 0260-volume.js |
| encIntegral | 20093 | 20 | — | 0260-volume.js |
| encRegion | 20116 | 34 | — | 0260-volume.js |
| computeEnclosed | 20151 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 20241 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 20242 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 20255 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 20267 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 20288 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 20290 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 20390 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 20463 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 20480 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 20480 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 20482 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 20490 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 20505 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 20513 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20519 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20554 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20564 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20576 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20660 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20666 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20675 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20754 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20756 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20765 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20790 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20821 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20887 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20907 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20920 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20931 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20932 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20938 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20996 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 20997 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 20997 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 20998 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 20999 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 21000 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 21001 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 21038 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 21052 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 21053 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 21059 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 21083 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 21092 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 21127 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 21134 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 21137 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 21144 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 21162 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 21169 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 21197 | 6 | — | 0290-3d-plot-1.js |
| hexRgb | 21203 | 1 | — | 0290-3d-plot-1.js |
| build3d | 21204 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 21394 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 21407 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 21457 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 21465 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 21481 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21515 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21533 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21534 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21541 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21547 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21559 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21564 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21579 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21598 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21619 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21669 | 10 | — | 0290-3d-plot-1.js |
| labText | 21680 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21683 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21684 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21695 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21710 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21715 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21734 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21749 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21778 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21780 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21782 | 1 | — | 0290-3d-plot-1.js |
| digits | 21784 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21794 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21798 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21805 | 29 | — | 0290-3d-plot-1.js |
| digText | 21835 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21844 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21846 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21848 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21852 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21864 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21944 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21953 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21969 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21976 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 22149 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 22176 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 22205 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 22226 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 22238 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 22251 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 22264 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 22322 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 22325 | 12 | — | 0290-3d-plot-1.js |
| specRims | 22354 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 22432 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 22463 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 22504 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22549 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22556 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22562 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22571 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22576 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22582 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22583 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22584 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22588 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22589 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22590 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22598 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22650 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22674 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22731 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22761 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22794 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22818 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22825 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22884 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22891 | 177 | — | 0300-3d-plot-2.js |
| matLook | 23102 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 23121 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 23164 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 23167 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 23168 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 23170 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 23174 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 23180 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 23295 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 23344 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 23364 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 23499 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23512 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23569 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23690 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23855 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23898 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 24099 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 24120 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 24122 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 24133 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 24152 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 24183 | 1 | — | 0310-3d-plot-3.js |
| pp | 24185 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 24188 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 24195 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 24205 | 5 | — | 0310-3d-plot-3.js |
| earClip | 24212 | 32 | — | 0310-3d-plot-3.js |
| revolve | 24250 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 24290 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 24298 | 5 | — | 0310-3d-plot-3.js |
| extrude | 24305 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 24335 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 24337 | 5 | — | 0310-3d-plot-3.js |
| headPts | 24344 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 24361 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 24375 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 24450 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24565 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24635 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24664 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24717 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24742 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24801 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24813 | 251 | — | 0310-3d-plot-3.js |
| modelData | 25065 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 25069 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25856 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25869 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25890 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25921 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 26141 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 26142 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 26144 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 26153 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 26154 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 26158 | 6 | — | 0330-shapes-area-length-volume.js |
| headVolume | 26166 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 26167 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 26173 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 26184 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 26185 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 26198 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 26231 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 26245 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 26265 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 26288 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 26312 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 26332 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 26349 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 26354 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 26360 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 26374 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 26375 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 26400 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 26426 | 11 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 26440 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 26464 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 26477 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 26504 | 534 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 27048 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 27054 | 1 | — | 0340-solid-from-a-profile.js |
| pfRises | 27058 | 1 | — | 0340-solid-from-a-profile.js |
| pfDec | 27059 | 1 | — | 0340-solid-from-a-profile.js |
| pfFrom | 27060 | 5 | — | 0340-solid-from-a-profile.js |
| pfPoints | 27066 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 27085 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 27143 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 27147 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 27153 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 27161 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 27174 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 27379 | 50 | sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 27436 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 27439 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 27442 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 27443 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 27444 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 27470 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 27477 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 27489 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 27498 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 27518 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27541 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27547 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27551 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27570 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27608 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27652 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27686 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27688 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27689 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27695 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27697 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27709 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27722 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27734 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27745 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27764 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27777 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27799 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27806 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27818 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27823 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27868 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27896 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27911 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27959 | 247 | — | 0370-volume-from-measured-values.js |
| showSphere | 28207 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 28232 | 14 | — | 0380-user-definitions.js |
| noteNames | 28247 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 28266 | 8 | — | 0380-user-definitions.js |
| noArgument | 28275 | 1 | — | 0380-user-definitions.js |
| savedForm | 28277 | 5 | — | 0380-user-definitions.js |
| defineAgain | 28282 | 30 | — | 0380-user-definitions.js |
| renameDef | 28316 | 9 | — | 0380-user-definitions.js |
| keepSaved | 28327 | 5 | — | 0380-user-definitions.js |
| defsNow | 28377 | 4 | — | 0380-user-definitions.js |
| definitionBack | 28383 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 28399 | 1 | — | 0380-user-definitions.js |
| openDefs | 28400 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 28555 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 28563 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 28582 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28610 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28621 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28622 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 28634 | 6 | — | 0400-history-search-selection.js |
| closeHistSearch | 28641 | 7 | histQuery | 0400-history-search-selection.js |
| filterSoon | 28650 | 4 | — | 0400-history-search-selection.js |
| filterHistory | 28654 | 27 | — | 0400-history-search-selection.js |
| fitSelBar | 28700 | 5 | — | 0400-history-search-selection.js |
| openHistSelect | 28708 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28729 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28741 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28754 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28767 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28768 | 28 | — | 0400-history-search-selection.js |
| selKey | 28801 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28802 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28826 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28851 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28859 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28888 | 6 | — | 0400-history-search-selection.js |
| sameUnit | 28895 | 12 | — | 0400-history-search-selection.js |
| numbersOf | 28909 | 15 | — | 0400-history-search-selection.js |
| selMore | 28924 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 28997 | 5 | — | 0400-history-search-selection.js |
| copySelected | 29002 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 29014 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 29015 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 29031 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 29040 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 29077 | 12 | — | 0410-memory-keys.js |
| memDecimal | 29091 | 7 | — | 0410-memory-keys.js |
| showMemory | 29098 | 12 | — | 0410-memory-keys.js |
| memOp | 29116 | 19 | memory | 0410-memory-keys.js |
| unitNow | 29136 | 1 | — | 0410-memory-keys.js |
| memRecall | 29145 | 3 | — | 0410-memory-keys.js |
| memAdd | 29150 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_24 | 29222 | 17 | — | 0420-what-is-new.js |
| NEWS_231 | 29240 | 15 | — | 0420-what-is-new.js |
| NEWS_23 | 29255 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 29272 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 29277 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 29294 | 9 | — | 0420-what-is-new.js |
| newsOlder | 29304 | 5 | — | 0420-what-is-new.js |
| CARDS | 29311 | 8 | — | 0420-what-is-new.js |
| tryTextbook | 29320 | 5 | — | 0420-what-is-new.js |
| closeNews | 29327 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 29328 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 29372 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 29395 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 29396 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 29399 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 29410 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 29412 | 4 | — | 0430-display-digits-per-screen.js |
| deviceRegion | 29440 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 29446 | 7 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 29454 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 29459 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 29468 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 29518 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 29520 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 29536 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 29546 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 29556 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 29564 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 29566 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 29587 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 29609 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 29627 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 29636 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 29653 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 29656 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 29662 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 29671 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 29681 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 29692 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29717 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29721 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29728 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29749 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29750 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29764 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29770 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29776 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29791 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29895 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29902 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 29930 | 4 | — | 0440-everyday-calculations.js |
| readBox | 29936 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 29945 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 29952 | 4 | — | 0440-everyday-calculations.js |
| monthsOf | 29959 | 1 | — | 0440-everyday-calculations.js |
| decOf | 29965 | 3 | — | 0440-everyday-calculations.js |
| decShown | 29970 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 29975 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 29976 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 29977 | 7 | — | 0440-everyday-calculations.js |
| numBox | 29986 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 29991 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 30002 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 30009 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 30033 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 30036 | 12 | — | 0440-everyday-calculations.js |
| notNumber | 30050 | 1 | — | 0440-everyday-calculations.js |
| oddBox | 30051 | 4 | — | 0440-everyday-calculations.js |
| toolSaved | 30060 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 30091 | 1 | — | 0440-everyday-calculations.js |
| taxRates | 30101 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 30106 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 30109 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 30112 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 30116 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 30127 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 30146 | 223 | — | 0440-everyday-calculations.js |
| showTable | 30371 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 30388 | 1 | — | 0440-everyday-calculations.js |
| csvText | 30390 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 30398 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 30402 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 30409 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 30418 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 30425 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 30432 | 14 | — | 0440-everyday-calculations.js |
| ROUNDING | 30455 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 30456 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 30460 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 30472 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 30486 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 30548 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 30581 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 30668 | 13 | — | 0440-everyday-calculations.js |
| moneyExamples | 30685 | 4 | — | 0440-everyday-calculations.js |
| amountSaid | 30690 | 6 | — | 0440-everyday-calculations.js |
| openSplitTool | 30696 | 33 | — | 0440-everyday-calculations.js |
| fxOf | 30734 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 30736 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30738 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30741 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30748 | 1 | — | 0440-everyday-calculations.js |
| grown | 30751 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30753 | 77 | — | 0440-everyday-calculations.js |
| yearLabel | 30833 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30835 | 34 | — | 0440-everyday-calculations.js |
| investLine | 30875 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 30882 | 1 | — | 0445-everyday-calculations-2.js |
| money | 30884 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 30885 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 30887 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 30887 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 30889 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 30891 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 30894 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 30898 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 30898 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 30900 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 30901 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 30902 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 30904 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 30906 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 30919 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 30923 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 30924 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 30928 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 30987 | 12 | — | 0445-everyday-calculations-2.js |
| buyLines | 30999 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 31009 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 31107 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 31181 | 49 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 31232 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 31309 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 31353 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 31363 | 58 | — | 0445-everyday-calculations-2.js |
| eraOf | 31425 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 31432 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 31434 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 31454 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 31455 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 31456 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 31458 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 31461 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 31462 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 31508 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 31523 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 31527 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 31533 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 31539 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 31586 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 31602 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 31604 | 5 | — | 0460-statistics-1.js |
| statNum | 31610 | 12 | — | 0460-statistics-1.js |
| statNumAll | 31625 | 5 | — | 0460-statistics-1.js |
| statVal | 31634 | 4 | — | 0460-statistics-1.js |
| statPlain | 31646 | 3 | — | 0460-statistics-1.js |
| statTextTo | 31657 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 31669 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 31681 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 31694 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 31701 | 4 | — | 0460-statistics-1.js |
| statMedian | 31711 | 1 | — | 0460-statistics-1.js |
| statSum | 31715 | 5 | — | 0460-statistics-1.js |
| statDevs | 31722 | 4 | — | 0460-statistics-1.js |
| statOne | 31727 | 17 | — | 0460-statistics-1.js |
| allSame | 31747 | 1 | — | 0460-statistics-1.js |
| statLine | 31750 | 17 | — | 0460-statistics-1.js |
| statR2 | 31770 | 9 | — | 0460-statistics-1.js |
| statModels | 31780 | 112 | — | 0460-statistics-1.js |
| NOTE_EX | 31905 | 5 | — | 0460-statistics-1.js |
| noteAmount | 31919 | 1 | — | 0460-statistics-1.js |
| notePut | 31920 | 1 | — | 0460-statistics-1.js |
| noteSum | 31921 | 1 | — | 0460-statistics-1.js |
| cellPut | 31924 | 1 | — | 0460-statistics-1.js |
| cellSum | 31925 | 1 | — | 0460-statistics-1.js |
| noteExpand | 31926 | 21 | — | 0460-statistics-1.js |
| slipKey | 31975 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 31977 | 155 | — | 0460-statistics-1.js |
| importDecode | 32149 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 32167 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 32188 | 7 | — | 0460-statistics-1.js |
| importParse | 32196 | 33 | — | 0460-statistics-1.js |
| importFailText | 32229 | 12 | — | 0460-statistics-1.js |
| messageSheet | 32243 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 32258 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 32334 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 32358 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 32364 | 2 | — | 0460-statistics-1.js |
| noteWord | 32368 | 1 | — | 0460-statistics-1.js |
| noteUses | 32370 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 32384 | 708 | statImport | 0460-statistics-1.js |
| statLgamma | 33097 | 9 | — | 0470-statistics-2.js |
| DISTS | 33107 | 7 | — | 0470-statistics-2.js |
| distCheck | 33116 | 7 | — | 0470-statistics-2.js |
| distPdf | 33124 | 14 | — | 0470-statistics-2.js |
| distMoments | 33159 | 7 | — | 0470-statistics-2.js |
| distRange | 33166 | 8 | — | 0470-statistics-2.js |
| distExpr | 33180 | 14 | — | 0470-statistics-2.js |
| chisqQuantile | 33195 | 12 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 33215 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 33258 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 33286 | 15 | — | 0470-statistics-2.js |
| niceTicks | 33302 | 8 | — | 0470-statistics-2.js |
| tickNum | 33310 | 1 | — | 0470-statistics-2.js |
| binStep | 33314 | 10 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 33325 | 1 | — | 0470-statistics-2.js |
| fitLocked | 33327 | 1 | — | 0470-statistics-2.js |
| statsNow | 33333 | 1 | — | 0470-statistics-2.js |
| statsWith | 33340 | 7 | — | 0470-statistics-2.js |
| statOneDec | 33352 | 20 | — | 0470-statistics-2.js |
| statSqrt | 33375 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 33389 | 752 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 34145 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 34151 | 5 | — | 0470-statistics-2.js |
| unitKind | 34169 | 1 | — | 0470-statistics-2.js |
| convUnits | 34172 | 1 | — | 0470-statistics-2.js |
| unitShort | 34174 | 1 | — | 0470-statistics-2.js |
| unitName | 34176 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 34178 | 1 | — | 0470-statistics-2.js |
| unitKindName | 34179 | 1 | — | 0470-statistics-2.js |
| unitGroup | 34181 | 1 | — | 0470-statistics-2.js |
| unitBeside | 34183 | 4 | — | 0470-statistics-2.js |
| plainText | 34193 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 34195 | 6 | — | 0470-statistics-2.js |
| currencySign | 34202 | 6 | — | 0470-statistics-2.js |
| currencyOtherSigns | 34209 | 5 | — | 0470-statistics-2.js |
| unitFlag | 34215 | 1 | — | 0470-statistics-2.js |
| usualUnits | 34217 | 2 | — | 0470-statistics-2.js |
| lastUnits | 34220 | 1 | — | 0470-statistics-2.js |
| unitParts | 34222 | 13 | — | 0470-statistics-2.js |
| unitWords | 34236 | 1 | — | 0470-statistics-2.js |
| unitFind | 34238 | 21 | — | 0470-statistics-2.js |
| pickUnit | 34260 | 33 | — | 0470-statistics-2.js |
| openConverter | 34295 | 5 | — | 0470-statistics-2.js |
| convertPane | 34307 | 6 | — | 0470-statistics-2.js |
| buildConverter | 34314 | 260 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolMatches | 34778 | 7 | — | 0480-tools-1.js |
| toolTexts | 34790 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 34803 | 1 | — | 0480-tools-1.js |
| loadIT0 | 34812 | 4 | — | 0480-tools-1.js |
| toolMoment | 34821 | 1 | — | 0480-tools-1.js |
| toolCopy | 34822 | 1 | — | 0480-tools-1.js |
| toolKeep | 34823 | 1 | — | 0480-tools-1.js |
| toolMemo | 34825 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 34826 | 1 | — | 0480-tools-1.js |
| itApi | 34827 | 8 | — | 0480-tools-1.js |
| loadCAD | 34836 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 34842 | 4 | — | 0480-tools-1.js |
| cadApi | 34846 | 12 | — | 0480-tools-1.js |
| openCAD | 34858 | 4 | — | 0480-tools-1.js |
| pickCad | 34864 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 34889 | 8 | — | 0480-tools-1.js |
| cadArrived | 34897 | 26 | — | 0480-tools-1.js |
| loadAR | 34924 | 1 | — | 0480-tools-1.js |
| loadAR0 | 34927 | 4 | — | 0480-tools-1.js |
| arApi | 34933 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 34940 | 3 | — | 0480-tools-1.js |
| loadTech | 34946 | 4 | — | 0480-tools-1.js |
| jsonOf | 34950 | 1 | — | 0480-tools-1.js |
| techApi | 34951 | 23 | — | 0480-tools-1.js |
| openTech | 34974 | 3 | — | 0480-tools-1.js |
| openToolLine | 34978 | 1 | — | 0480-tools-1.js |
| itKindOf | 34983 | 17 | — | 0480-tools-1.js |
| itWork | 35000 | 4 | — | 0480-tools-1.js |
| itPreview | 35005 | 8 | — | 0480-tools-1.js |
| itCommit | 35014 | 13 | — | 0480-tools-1.js |
| updateItBand | 35030 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 35046 | 3 | — | 0480-tools-1.js |
| useTool | 35049 | 12 | — | 0480-tools-1.js |
| toolRow | 35061 | 5 | — | 0480-tools-1.js |
| openTools | 35067 | 59 | — | 0480-tools-1.js |
| PH_CATS | 35135 | 2 | — | 0480-tools-1.js |
| PV | 35138 | 23 | — | 0480-tools-1.js |
| PHYS | 35163 | 146 | — | 0480-tools-1.js |
| typedSig | 35311 | 8 | — | 0480-tools-1.js |
| sigRound | 35323 | 17 | — | 0480-tools-1.js |
| unitShow | 35341 | 1 | — | 0480-tools-1.js |
| supNum | 35342 | 1 | — | 0480-tools-1.js |
| unitDim | 35345 | 8 | — | 0480-tools-1.js |
| closedExpr | 35356 | 1 | — | 0480-tools-1.js |
| physValue | 35357 | 16 | — | 0480-tools-1.js |
| physParse | 35374 | 6 | — | 0480-tools-1.js |
| physAsk | 35393 | 1 | — | 0480-tools-1.js |
| physGate | 35395 | 25 | — | 0480-tools-1.js |
| physSolve | 35420 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 35472 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 35669 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 35670 | 1 | — | 0480-tools-1.js |
| prRng | 35673 | 5 | — | 0480-tools-1.js |
| prGcd | 35678 | 1 | — | 0480-tools-1.js |
| prQ | 35679 | 1 | — | 0480-tools-1.js |
| prQtext | 35680 | 1 | — | 0480-tools-1.js |
| prPoly | 35683 | 9 | — | 0480-tools-1.js |
| prMake | 35693 | 75 | — | 0480-tools-1.js |
| prSteps | 35769 | 1 | — | 0480-tools-1.js |
| prAsk | 35770 | 6 | — | 0480-tools-1.js |
| prAnswer | 35777 | 8 | — | 0480-tools-1.js |
| prParts | 35786 | 7 | — | 0480-tools-1.js |
| prJudge | 35794 | 23 | — | 0480-tools-1.js |
| prHint | 35818 | 11 | — | 0480-tools-1.js |
| prRedo | 35829 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 35830 | 1 | — | 0480-tools-1.js |
| prRedoDel | 35831 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 35835 | 2 | — | 0480-tools-1.js |
| prIsIT | 35837 | 1 | — | 0480-tools-1.js |
| prSub | 35838 | 1 | — | 0480-tools-1.js |
| prGroup4 | 35839 | 1 | — | 0480-tools-1.js |
| prMakeIT | 35840 | 76 | — | 0480-tools-1.js |
| prAskIT | 35916 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 35942 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 35954 | 18 | — | 0480-tools-1.js |
| prHintIT | 35973 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 36001 | 32 | — | 0480-tools-1.js |
| itGoName | 36149 | 6 | — | 0490-tools-2.js |
| itGo | 36155 | 4 | — | 0490-tools-2.js |
| itIndexInto | 36160 | 23 | — | 0490-tools-2.js |
| openITIndex | 36183 | 12 | — | 0490-tools-2.js |
| prPrintPage | 36197 | 13 | — | 0490-tools-2.js |
| prPrint | 36210 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 36220 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 36330 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 36414 | 1 | — | 0490-tools-2.js |
| cardOf | 36423 | 1 | — | 0490-tools-2.js |
| levelName | 36424 | 1 | — | 0490-tools-2.js |
| openLearn | 36425 | 31 | — | 0490-tools-2.js |
| cardGraph | 36457 | 37 | — | 0490-tools-2.js |
| cardExample | 36498 | 18 | — | 0490-tools-2.js |
| cardSection | 36516 | 1 | — | 0490-tools-2.js |
| symLearned | 36533 | 1 | — | 0490-tools-2.js |
| symDictInto | 36534 | 25 | — | 0490-tools-2.js |
| symExample | 36563 | 7 | — | 0490-tools-2.js |
| symSlider | 36571 | 28 | — | 0490-tools-2.js |
| openSymCard | 36600 | 25 | — | 0490-tools-2.js |
| openSymPractice | 36627 | 33 | — | 0490-tools-2.js |
| openCard | 36661 | 35 | — | 0490-tools-2.js |
| autoArgs | 36697 | 1 | — | 0490-tools-2.js |
| openAutoCard | 36698 | 27 | — | 0490-tools-2.js |
| keyWhere | 36729 | 8 | — | 0490-tools-2.js |
| howShown | 36737 | 1 | — | 0490-tools-2.js |
| howGo | 36738 | 1 | — | 0490-tools-2.js |
| howRow | 36739 | 9 | — | 0490-tools-2.js |
| cardForLine | 36749 | 24 | — | 0490-tools-2.js |
| cardKeys | 36774 | 1 | — | 0490-tools-2.js |
| cardHow | 36779 | 7 | — | 0490-tools-2.js |
| lsE | 36787 | 1 | — | 0490-tools-2.js |
| lsS | 36788 | 1 | — | 0490-tools-2.js |
| ownText | 36790 | 1 | — | 0490-tools-2.js |
| lessonFill | 36801 | 10 | — | 0490-tools-2.js |
| prHow | 36813 | 1 | — | 0490-tools-2.js |
| unitSheet | 36816 | 10 | — | 0490-tools-2.js |
| newestLine | 36829 | 1 | — | 0490-tools-2.js |
| openToolId | 36830 | 1 | — | 0490-tools-2.js |
| open3dTry | 36832 | 7 | — | 0490-tools-2.js |
| needLine | 36839 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 36840 | 36 | — | 0490-tools-2.js |
| openAppCard | 36876 | 9 | — | 0490-tools-2.js |
| ownFormulas | 36895 | 4 | — | 0490-tools-2.js |
| openAreaTool | 36900 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 36908 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 36920 | 8 | — | 0500-lists.js |
| openLists | 36928 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 36952 | 2 | — | 0510-result-actions.js |
| copyActs | 36954 | 1 | — | 0510-result-actions.js |
| valueSheet | 36955 | 6 | — | 0510-result-actions.js |
| resultSheet | 36969 | 11 | — | 0510-result-actions.js |
| shownToEngine | 36982 | 7 | — | 0510-result-actions.js |
| keepResult | 36997 | 8 | — | 0510-result-actions.js |
| keepResultLine | 37007 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 37187 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 37395 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 37437 | 1 | — | 0520-settings.js |
| updateChips | 37438 | 12 | — | 0520-settings.js |
| fitBar | 37458 | 6 | — | 0520-settings.js |
| fitEntry | 37483 | 33 | — | 0520-settings.js |
| fieldInSight | 37518 | 6 | — | 0520-settings.js |
| setPrecisionNow | 37528 | 10 | — | 0520-settings.js |
| precisionOther | 37539 | 6 | — | 0520-settings.js |
| cycle | 37545 | 7 | — | 0520-settings.js |
| quickNow | 37556 | 1 | — | 0520-settings.js |
| quickSheet | 37557 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 37579 | 6 | — | 0520-settings.js |
| saveSettings | 37590 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 37608 | 5 | — | 0530-about.js |
| shareApp | 37614 | 6 | — | 0530-about.js |
| sendFeedback | 37622 | 9 | — | 0530-about.js |
| openAbout | 37631 | 53 | — | 0530-about.js |
| loadLicenses | 37685 | 10 | — | 0530-about.js |
| openLicenses | 37695 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 37724 | 1 | — | 0540-pro.js |
| proPrompt | 37730 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 37767 | 5 | — | 0540-pro.js |
| openTerms | 37775 | 1 | — | 0540-pro.js |
| cautionLine | 37781 | 4 | — | 0540-pro.js |
| joinSentences | 37786 | 4 | — | 0540-pro.js |
| PRO_FIXED | 37791 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 37803 | 1 | — | 0540-pro.js |
| PRO_LINE | 37805 | 24 | — | 0540-pro.js |
| PRO_INFO | 37830 | 32 | — | 0540-pro.js |
| proFeatures | 37866 | 7 | — | 0540-pro.js |
| proIco | 37896 | 6 | — | 0540-pro.js |
| freeFeatures | 37903 | 6 | — | 0540-pro.js |
| openPro | 37909 | 7 | — | 0540-pro.js |
| proStrip | 37920 | 18 | — | 0540-pro.js |
| fillPro | 37938 | 78 | — | 0540-pro.js |
| buyPro | 38016 | 4 | — | 0540-pro.js |
| restorePro | 38020 | 5 | — | 0540-pro.js |
| proChanged | 38026 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 38042 | 30 | — | 0550-export.js |
| plainNumber | 38077 | 4 | — | 0550-export.js |
| clearHistImport | 38089 | 4 | histImport | 0550-export.js |
| importHistory | 38093 | 6 | histImport | 0550-export.js |
| csvContext | 38114 | 6 | — | 0550-export.js |
| readContext | 38120 | 13 | — | 0550-export.js |
| mapSnapshot | 38133 | 1 | — | 0550-export.js |
| fitFormOk | 38138 | 1 | — | 0550-export.js |
| histArith | 38139 | 1 | — | 0550-export.js |
| histValueOk | 38140 | 1 | — | 0550-export.js |
| saysExact | 38143 | 1 | — | 0550-export.js |
| keptValueOk | 38144 | 1 | — | 0550-export.js |
| histDec | 38152 | 1 | — | 0550-export.js |
| histStale | 38163 | 1 | — | 0550-export.js |
| histOwn | 38165 | 1 | — | 0550-export.js |
| histKindCell | 38166 | 1 | — | 0550-export.js |
| histValueCell | 38174 | 1 | — | 0550-export.js |
| histSolFits | 38177 | 9 | — | 0550-export.js |
| histValueFits | 38189 | 21 | — | 0550-export.js |
| histToolFromFile | 38214 | 15 | — | 0550-export.js |
| exprForm | 38233 | 1 | — | 0550-export.js |
| histKeyExpr | 38234 | 1 | — | 0550-export.js |
| histFromComma | 38236 | 7 | — | 0550-export.js |
| histFromFile | 38247 | 6 | — | 0550-export.js |
| histExprFromFile | 38256 | 4 | — | 0550-export.js |
| histMinute | 38262 | 1 | — | 0550-export.js |
| histFileSame | 38275 | 23 | — | 0550-export.js |
| histAnswerKey | 38301 | 6 | — | 0550-export.js |
| histSameLine | 38310 | 2 | — | 0550-export.js |
| renumberRead | 38316 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 38331 | 6 | — | 0550-export.js |
| parseHistoryFile | 38338 | 100 | — | 0550-export.js |
| histCsvKey | 38463 | 1 | — | 0550-export.js |
| readHistoryFile | 38472 | 85 | histPinned | 0550-export.js |
| historyFileText | 38561 | 1 | — | 0550-export.js |
| exportHistory | 38564 | 18 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 38588 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 38593 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 38601 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 38611 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 38617 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 38626 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 38644 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 38674 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 38697 | 7 | — | 0560-quick-ways-into-the.js |
| saveText | 38709 | 11 | savingWhat | 0560-quick-ways-into-the.js |
| fileSaved | 38720 | 15 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 38761 | 7 | — | 0570-back-pause.js |
| resetKeys | 38772 | 5 | — | 0570-back-pause.js |
| resetSheet | 38777 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 38802 | 12 | — | 0570-back-pause.js |
| undoReady | 38816 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 38820 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 38822 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 38825 | 7 | — | 0570-back-pause.js |
| resetAll | 38832 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 38862 | 5 | — | 0570-back-pause.js |
| putBackDefs | 38871 | 23 | — | 0570-back-pause.js |
| defsOf | 38894 | 1 | — | 0570-back-pause.js |
| namesGone | 38896 | 10 | — | 0570-back-pause.js |
| putBackLater | 38909 | 7 | — | 0570-back-pause.js |
| lostSheet | 38918 | 10 | — | 0570-back-pause.js |
| resetUndo | 38928 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 38989 | 7 | — | 0570-back-pause.js |
| backupPartOf | 38998 | 4 | — | 0570-back-pause.js |
| plainObj | 39002 | 1 | — | 0570-back-pause.js |
| keptInner | 39004 | 1 | — | 0570-back-pause.js |
| nameOk | 39006 | 1 | — | 0570-back-pause.js |
| textOk | 39007 | 1 | — | 0570-back-pause.js |
| defVarOk | 39008 | 1 | — | 0570-back-pause.js |
| defFuncOk | 39009 | 1 | — | 0570-back-pause.js |
| symIdsOk | 39012 | 2 | — | 0570-back-pause.js |
| backupValue | 39015 | 57 | — | 0570-back-pause.js |
| backupCheck | 39075 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 39124 | 4 | — | 0570-back-pause.js |
| utf8Size | 39149 | 10 | — | 0570-back-pause.js |
| megabytes | 39159 | 1 | — | 0570-back-pause.js |
| groupedInt | 39160 | 1 | — | 0570-back-pause.js |
| backupOver | 39162 | 35 | — | 0570-back-pause.js |
| backupData | 39198 | 24 | — | 0570-back-pause.js |
| backupExport | 39222 | 31 | — | 0570-back-pause.js |
| backupSaved | 39254 | 12 | — | 0570-back-pause.js |
| backupImportPick | 39268 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 39286 | 13 | — | 0570-back-pause.js |
| backupArrived | 39300 | 7 | — | 0570-back-pause.js |
| backupSheet | 39308 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 39338 | 1 | — | 0570-back-pause.js |
| defineEach | 39340 | 13 | — | 0570-back-pause.js |
| backupApply | 39353 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 39404 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 39405 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 39438 | 3 | — | 0580-boot.js |
| activeSkin | 39441 | 1 | — | 0580-boot.js |
| skinFace | 39443 | 6 | — | 0580-boot.js |
| openSettingAt | 39450 | 8 | — | 0580-boot.js |
| openThemes | 39459 | 5 | — | 0580-boot.js |
| closeSkinTip | 39469 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 39470 | 21 | skinTip | 0580-boot.js |
| tellBars | 39494 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 39504 | 7 | — | 0580-boot.js |
| addKeyHint | 39512 | 4 | — | 0580-boot.js |
| syncKeyHints | 39516 | 6 | — | 0580-boot.js |
| fitKeyHints | 39524 | 13 | — | 0580-boot.js |
| applyTheme | 39538 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 39569 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 39594 | 18 | — | 0580-boot.js |
| chooseLanguage | 39615 | 5 | — | 0580-boot.js |
| langAutoLabel | 39621 | 5 | — | 0580-boot.js |
| langAutoNote | 39626 | 1 | — | 0580-boot.js |
| setLanguage | 39627 | 27 | — | 0580-boot.js |
| laterScript | 39683 | 23 | — | 0580-boot.js |
| holdTaps | 39708 | 18 | — | 0580-boot.js |
| readKatex | 39727 | 19 | — | 0580-boot.js |
| wordsMoved | 39750 | 7 | — | 0580-boot.js |
| afterStart | 39757 | 1 | — | 0580-boot.js |
| boot | 39758 | 37 | — | 0580-boot.js |
| startEngine | 39797 | 1 | engineTry | 0580-boot.js |
| tryEngine | 39799 | 47 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
| bootInTwo | 39846 | 7 | — | 0580-boot.js |
