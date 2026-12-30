# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 39,924、ページの関数の一番上の関数 1,836、共有の変数（let）121。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 25065 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 33400 | 752 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 32395 | 708 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 26500 | 534 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5992 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 34325 | 260 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| modelOverlay | 24809 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 27955 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 30142 | 238 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 15107 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 37232 | 208 | settings | 0520-settings.js |
| curveSolidShape | 18517 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 27170 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23894 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9952 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 21200 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 35485 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22887 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21972 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18740 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 12488 | 161 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| liquidMesh | 23686 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 31988 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 28396 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 19304 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 35176 | 146 | tools | 0480-tools-1.js |
| revShells | 17996 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 18260 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5290 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15811 | 134 | sliders (1.15.0) | 0190-sliders.js |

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
| ratesTime | 28577 | 5 | 3 | autoUpdateRates, openRates, tryEngine |
| olderLeft | 9087 | 4 | 3 | commitWork, drawOlder, renderHistory |
| selLast | 28703 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 32267 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1959 | 60 | 2 | keepLine, releaseKept |
| histSel | 1936 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1964 | 8 | 2 | liveCell, liveCellOff |
| page | 2247 | 8 | 2 | setPage, settingsChanged |
| sugData | 13848 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1938 | 5 | 2 | memAdd, memOp |
| backupTip | 39448 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1936 | 4 | 2 | closeNews, showNews |
| fromBand | 1965 | 4 | 2 | hideFromBand, showFromBand |
| committing | 5914 | 4 | 2 | commit, commitWork |
| stopping | 5914 | 4 | 2 | commit, commitWork |
| ansLater | 584 | 3 | 2 | ansAgain, ansBack |
| skinTip | 39513 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 352 | 2 | 2 | hideToast, toast |
| liveComposing | 1964 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 2034 | 2 | 2 | autoFold, foldKeys |
| refitT | 917 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 1003 | 1 | 2 | openSettings, saveSettings |
| previewAgain | 3751 | 1 | 2 | runPreview, stopPreview |
| commitWaiting | 5914 | 1 | 2 | commitWork, tryEngine |
| nextOpts | 13169 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13848 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 38131 | 1 | 2 | clearHistImport, importHistory |
| savingWhat | 38753 | 1 | 2 | fileSaved, saveText |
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
| digitsSeen | 29551 | 4 | 1 | digitsMark |
| histQuery | 1936 | 3 | 1 | closeHistSearch |
| histReveal | 1968 | 3 | 1 | revealHistLine |
| pinch | 2096 | 3 | 1 | bindPinch |
| engineName | 37643 | 3 | 1 | tryEngine |
| ansFromPage | 594 | 2 | 1 | setAnsFromPage |
| progEl | 2627 | 2 | 1 | progBand |
| rpnEl | 2827 | 2 | 1 | rpnPaint |
| previewTimer | 3751 | 2 | 1 | exprChanged |
| busyTimer | 5914 | 2 | 1 | commitWork |
| flashTimer | 6285 | 2 | 1 | flashRecorded |
| iRad | 16226 | 2 | 1 | computeCurveSolid |
| engineError | 37643 | 2 | 1 | tryEngine |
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
| compute | 15436 | 98 | — | 0190-sliders.js |
| autoView | 15534 | 50 | — | 0190-sliders.js |
| ctlRoom | 15585 | 4 | — | 0190-sliders.js |
| withoutRoom | 15590 | 5 | — | 0190-sliders.js |
| gifRoom | 15596 | 5 | — | 0190-sliders.js |
| niceStep | 15601 | 6 | — | 0190-sliders.js |
| fmt | 15608 | 7 | — | 0190-sliders.js |
| gridValues | 15617 | 8 | — | 0190-sliders.js |
| viewOk | 15626 | 4 | — | 0190-sliders.js |
| draw | 15630 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15741 | 27 | — | 0190-sliders.js |
| shortValue | 15770 | 10 | — | 0190-sliders.js |
| zoom | 15780 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15811 | 134 | — | 0190-sliders.js |
| showPoint | 15945 | 22 | — | 0190-sliders.js |
| setItems | 15968 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 16000 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 16048 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 16049 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 16054 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 16073 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 16077 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 16078 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 16093 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 16122 | 10 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 16136 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 16161 | 53 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 16224 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 16229 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 16230 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 16232 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 16236 | 10 | — | 0210-integrals-for-lengths-areas.js |
| arcText | 16248 | 13 | — | 0210-integrals-for-lengths-areas.js |
| symText | 16262 | 5 | — | 0210-integrals-for-lengths-areas.js |
| surfaceText | 16268 | 4 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 16277 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 16303 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 16321 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 16345 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 16357 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 16366 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 16369 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 16371 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 16379 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 16399 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 16422 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 16430 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 16432 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 16446 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 16472 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 16474 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 16480 | 15 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16502 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16504 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16524 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16547 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16553 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16561 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16583 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16614 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16620 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16630 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16662 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16682 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16684 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16694 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16712 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16720 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16729 | 27 | — | 0220-only-where-the-functions.js |
| intersectParts | 16759 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16771 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16784 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16786 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16791 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16797 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16798 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16800 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16801 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16808 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16818 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16826 | 51 | — | 0220-only-where-the-functions.js |
| cuspsOf | 16878 | 19 | — | 0220-only-where-the-functions.js |
| arcByValues | 16899 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16904 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16912 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16927 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16959 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 17028 | 65 | — | 0230-area.js |
| syncAreaBox | 17094 | 8 | — | 0230-area.js |
| setAreaOpen | 17104 | 11 | — | 0230-area.js |
| revToggled | 17117 | 11 | — | 0230-area.js |
| revFailed | 17136 | 6 | — | 0230-area.js |
| revLit | 17142 | 1 | — | 0230-area.js |
| revTo3d | 17143 | 25 | — | 0230-area.js |
| revHint | 17170 | 13 | — | 0230-area.js |
| revReady | 17185 | 7 | — | 0230-area.js |
| buildShapes | 17196 | 27 | — | 0230-area.js |
| buildShapes2d | 17223 | 1 | — | 0230-area.js |
| drawShape2d | 17226 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 17238 | 23 | — | 0230-area.js |
| areaG | 17261 | 1 | — | 0230-area.js |
| areaTyped | 17265 | 1 | — | 0230-area.js |
| areaPairChanged | 17266 | 69 | — | 0230-area.js |
| areaEdgeMoved | 17338 | 16 | — | 0230-area.js |
| findCrossings | 17358 | 52 | — | 0230-area.js |
| crossingsOver | 17413 | 12 | — | 0230-area.js |
| short | 17426 | 1 | — | 0230-area.js |
| splitRoots | 17428 | 8 | — | 0230-area.js |
| computeArea | 17439 | 12 | — | 0230-area.js |
| areaNotDrawn | 17452 | 10 | — | 0230-area.js |
| areaKey | 17463 | 4 | — | 0230-area.js |
| showAreaMode | 17467 | 7 | — | 0230-area.js |
| setAreaMode | 17474 | 11 | — | 0230-area.js |
| revealArea | 17486 | 9 | — | 0230-area.js |
| computeAreaOnly | 17496 | 95 | — | 0230-area.js |
| seriesY | 17593 | 11 | — | 0230-area.js |
| drawArea | 17604 | 88 | — | 0230-area.js |
| fmtK | 17693 | 5 | — | 0230-area.js |
| revState | 17699 | 4 | — | 0230-area.js |
| revUndoable | 17703 | 12 | — | 0230-area.js |
| revRestore | 17715 | 7 | — | 0230-area.js |
| revOpen | 17723 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17742 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17743 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17745 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17750 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17762 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17765 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17778 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17793 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17842 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17849 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17856 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17867 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17890 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17911 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17925 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17935 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17939 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 17994 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 17996 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 18142 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 18169 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 18260 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 18406 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 18438 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 18451 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 18467 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 18468 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 18470 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 18482 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 18495 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 18502 | 4 | — | 0240-solids-of-revolution.js |
| radText | 18506 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18517 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18723 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18740 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18906 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18924 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18927 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18951 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18971 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18978 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 19003 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 19016 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 19082 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 19195 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 19230 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 19243 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 19273 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 19295 | 1 | — | 0260-volume.js |
| shapeTo3d | 19297 | 7 | — | 0260-volume.js |
| buildVolume3d | 19304 | 146 | — | 0260-volume.js |
| volumeAuto | 19452 | 10 | — | 0260-volume.js |
| volumeAndSurface | 19464 | 7 | — | 0260-volume.js |
| drawSphere | 19473 | 26 | — | 0260-volume.js |
| clearVolume | 19500 | 8 | — | 0260-volume.js |
| setVolumeShade | 19510 | 15 | — | 0260-volume.js |
| solidNow | 19533 | 7 | — | 0260-volume.js |
| showSolidValues | 19540 | 17 | — | 0260-volume.js |
| solidRefresh | 19558 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19563 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19570 | 30 | — | 0260-volume.js |
| volumeSetup | 19601 | 10 | — | 0260-volume.js |
| realRegion | 19621 | 10 | — | 0260-volume.js |
| findRealRegion | 19631 | 58 | — | 0260-volume.js |
| signChanges | 19690 | 9 | — | 0260-volume.js |
| polar | 19699 | 1 | — | 0260-volume.js |
| regionExpr | 19702 | 6 | — | 0260-volume.js |
| regionNumeric | 19710 | 10 | — | 0260-volume.js |
| regionDigits | 19721 | 1 | — | 0260-volume.js |
| regionExact | 19727 | 1 | — | 0260-volume.js |
| regionIntegral | 19730 | 8 | — | 0260-volume.js |
| aboutValue | 19739 | 1 | — | 0260-volume.js |
| computeVolume | 19742 | 32 | — | 0260-volume.js |
| encOffer | 19777 | 9 | — | 0260-volume.js |
| computeSurface | 19788 | 71 | — | 0260-volume.js |
| encD | 19882 | 1 | — | 0260-volume.js |
| encGrid | 19884 | 5 | — | 0260-volume.js |
| encParts | 19890 | 22 | — | 0260-volume.js |
| encEdge | 19914 | 14 | — | 0260-volume.js |
| nearSimples | 19929 | 12 | — | 0260-volume.js |
| nearSimple | 19941 | 1 | — | 0260-volume.js |
| shiftSq | 19943 | 1 | — | 0260-volume.js |
| encValues | 19945 | 1 | — | 0260-volume.js |
| encRound | 19947 | 39 | — | 0260-volume.js |
| encRect | 19988 | 33 | — | 0260-volume.js |
| encSum | 20023 | 28 | — | 0260-volume.js |
| encNumeric | 20053 | 6 | — | 0260-volume.js |
| encText | 20060 | 12 | — | 0260-volume.js |
| encExpr | 20074 | 13 | — | 0260-volume.js |
| encIntegral | 20089 | 20 | — | 0260-volume.js |
| encRegion | 20112 | 34 | — | 0260-volume.js |
| computeEnclosed | 20147 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 20237 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 20238 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 20251 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 20263 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 20284 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 20286 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 20386 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 20459 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 20476 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 20476 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 20478 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 20486 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 20501 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 20509 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20515 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20550 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20560 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20572 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20656 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20662 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20671 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20750 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20752 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20761 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20786 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20817 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20883 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20903 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20916 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20927 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20928 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20934 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20992 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 20993 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 20993 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 20994 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 20995 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 20996 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 20997 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 21034 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 21048 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 21049 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 21055 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 21079 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 21088 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 21123 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 21130 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 21133 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 21140 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 21158 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 21165 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 21193 | 6 | — | 0290-3d-plot-1.js |
| hexRgb | 21199 | 1 | — | 0290-3d-plot-1.js |
| build3d | 21200 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 21390 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 21403 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 21453 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 21461 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 21477 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21511 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21529 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21530 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21537 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21543 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21555 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21560 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21575 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21594 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21615 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21665 | 10 | — | 0290-3d-plot-1.js |
| labText | 21676 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21679 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21680 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21691 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21706 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21711 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21730 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21745 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21774 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21776 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21778 | 1 | — | 0290-3d-plot-1.js |
| digits | 21780 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21790 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21794 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21801 | 29 | — | 0290-3d-plot-1.js |
| digText | 21831 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21840 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21842 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21844 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21848 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21860 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21940 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21949 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21965 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21972 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 22145 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 22172 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 22201 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 22222 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 22234 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 22247 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 22260 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 22318 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 22321 | 12 | — | 0290-3d-plot-1.js |
| specRims | 22350 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 22428 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 22459 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 22500 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22545 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22552 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22558 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22567 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22572 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22578 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22579 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22580 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22584 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22585 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22586 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22594 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22646 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22670 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22727 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22757 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22790 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22814 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22821 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22880 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22887 | 177 | — | 0300-3d-plot-2.js |
| matLook | 23098 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 23117 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 23160 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 23163 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 23164 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 23166 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 23170 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 23176 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 23291 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 23340 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 23360 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 23495 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23508 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23565 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23686 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23851 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23894 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 24095 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 24116 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 24118 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 24129 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 24148 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 24179 | 1 | — | 0310-3d-plot-3.js |
| pp | 24181 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 24184 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 24191 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 24201 | 5 | — | 0310-3d-plot-3.js |
| earClip | 24208 | 32 | — | 0310-3d-plot-3.js |
| revolve | 24246 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 24286 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 24294 | 5 | — | 0310-3d-plot-3.js |
| extrude | 24301 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 24331 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 24333 | 5 | — | 0310-3d-plot-3.js |
| headPts | 24340 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 24357 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 24371 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 24446 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24561 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24631 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24660 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24713 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24738 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24797 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24809 | 251 | — | 0310-3d-plot-3.js |
| modelData | 25061 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 25065 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25852 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25865 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25886 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25917 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 26137 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 26138 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 26140 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 26149 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 26150 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 26154 | 6 | — | 0330-shapes-area-length-volume.js |
| headVolume | 26162 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 26163 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 26169 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 26180 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 26181 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 26194 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 26227 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 26241 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 26261 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 26284 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 26308 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 26328 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 26345 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 26350 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 26356 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 26370 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 26371 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 26396 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 26422 | 11 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 26436 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 26460 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 26473 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 26500 | 534 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 27044 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 27050 | 1 | — | 0340-solid-from-a-profile.js |
| pfRises | 27054 | 1 | — | 0340-solid-from-a-profile.js |
| pfDec | 27055 | 1 | — | 0340-solid-from-a-profile.js |
| pfFrom | 27056 | 5 | — | 0340-solid-from-a-profile.js |
| pfPoints | 27062 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 27081 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 27139 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 27143 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 27149 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 27157 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 27170 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 27375 | 50 | sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 27432 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 27435 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 27438 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 27439 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 27440 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 27466 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 27473 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 27485 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 27494 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 27514 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27537 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27543 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27547 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27566 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27604 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27648 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27682 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27684 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27685 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27691 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27693 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27705 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27718 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27730 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27741 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27760 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27773 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27795 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27802 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27814 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27819 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27864 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27892 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27907 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27955 | 247 | — | 0370-volume-from-measured-values.js |
| showSphere | 28203 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 28228 | 14 | — | 0380-user-definitions.js |
| noteNames | 28243 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 28262 | 8 | — | 0380-user-definitions.js |
| noArgument | 28271 | 1 | — | 0380-user-definitions.js |
| savedForm | 28273 | 5 | — | 0380-user-definitions.js |
| defineAgain | 28278 | 30 | — | 0380-user-definitions.js |
| renameDef | 28312 | 9 | — | 0380-user-definitions.js |
| keepSaved | 28323 | 5 | — | 0380-user-definitions.js |
| defsNow | 28373 | 4 | — | 0380-user-definitions.js |
| definitionBack | 28379 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 28395 | 1 | — | 0380-user-definitions.js |
| openDefs | 28396 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 28551 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 28559 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 28578 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28606 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28617 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28618 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 28630 | 6 | — | 0400-history-search-selection.js |
| closeHistSearch | 28637 | 7 | histQuery | 0400-history-search-selection.js |
| filterSoon | 28646 | 4 | — | 0400-history-search-selection.js |
| filterHistory | 28650 | 27 | — | 0400-history-search-selection.js |
| fitSelBar | 28696 | 5 | — | 0400-history-search-selection.js |
| openHistSelect | 28704 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28725 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28737 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28750 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28763 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28764 | 28 | — | 0400-history-search-selection.js |
| selKey | 28797 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28798 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28822 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28847 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28855 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28884 | 6 | — | 0400-history-search-selection.js |
| sameUnit | 28891 | 12 | — | 0400-history-search-selection.js |
| numbersOf | 28905 | 15 | — | 0400-history-search-selection.js |
| selMore | 28920 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 28993 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28998 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 29010 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 29011 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 29027 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 29036 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 29073 | 12 | — | 0410-memory-keys.js |
| memDecimal | 29087 | 7 | — | 0410-memory-keys.js |
| showMemory | 29094 | 12 | — | 0410-memory-keys.js |
| memOp | 29112 | 19 | memory | 0410-memory-keys.js |
| unitNow | 29132 | 1 | — | 0410-memory-keys.js |
| memRecall | 29141 | 3 | — | 0410-memory-keys.js |
| memAdd | 29146 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_24 | 29218 | 17 | — | 0420-what-is-new.js |
| NEWS_231 | 29236 | 15 | — | 0420-what-is-new.js |
| NEWS_23 | 29251 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 29268 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 29273 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 29290 | 9 | — | 0420-what-is-new.js |
| newsOlder | 29300 | 5 | — | 0420-what-is-new.js |
| CARDS | 29307 | 8 | — | 0420-what-is-new.js |
| tryTextbook | 29316 | 5 | — | 0420-what-is-new.js |
| closeNews | 29323 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 29324 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 29368 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 29391 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 29392 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 29395 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 29406 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 29408 | 4 | — | 0430-display-digits-per-screen.js |
| deviceRegion | 29436 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 29442 | 7 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 29450 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 29455 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 29464 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 29514 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 29516 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 29532 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 29542 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 29552 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 29560 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 29562 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 29583 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 29605 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 29623 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 29632 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 29649 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 29652 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 29658 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 29667 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 29677 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 29688 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29713 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29717 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29724 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29745 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29746 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29760 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29766 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29772 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29787 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29891 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29898 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 29926 | 4 | — | 0440-everyday-calculations.js |
| readBox | 29932 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 29941 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 29948 | 4 | — | 0440-everyday-calculations.js |
| monthsOf | 29955 | 1 | — | 0440-everyday-calculations.js |
| decOf | 29961 | 3 | — | 0440-everyday-calculations.js |
| decShown | 29966 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 29971 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 29972 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 29973 | 7 | — | 0440-everyday-calculations.js |
| numBox | 29982 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 29987 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 29998 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 30005 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 30029 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 30032 | 12 | — | 0440-everyday-calculations.js |
| notNumber | 30046 | 1 | — | 0440-everyday-calculations.js |
| oddBox | 30047 | 4 | — | 0440-everyday-calculations.js |
| toolSaved | 30056 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 30087 | 1 | — | 0440-everyday-calculations.js |
| taxRates | 30097 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 30102 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 30105 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 30108 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 30112 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 30123 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 30142 | 238 | — | 0440-everyday-calculations.js |
| showTable | 30382 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 30399 | 1 | — | 0440-everyday-calculations.js |
| csvText | 30401 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 30409 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 30413 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 30420 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 30429 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 30436 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 30443 | 14 | — | 0440-everyday-calculations.js |
| ROUNDING | 30466 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 30467 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 30471 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 30483 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 30497 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 30559 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 30592 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 30679 | 13 | — | 0440-everyday-calculations.js |
| moneyExamples | 30696 | 4 | — | 0440-everyday-calculations.js |
| amountSaid | 30701 | 6 | — | 0440-everyday-calculations.js |
| openSplitTool | 30707 | 33 | — | 0440-everyday-calculations.js |
| fxOf | 30745 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 30747 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30749 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30752 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30759 | 1 | — | 0440-everyday-calculations.js |
| grown | 30762 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30764 | 77 | — | 0440-everyday-calculations.js |
| yearLabel | 30844 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30846 | 34 | — | 0440-everyday-calculations.js |
| investLine | 30886 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 30893 | 1 | — | 0445-everyday-calculations-2.js |
| money | 30895 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 30896 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 30898 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 30898 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 30900 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 30902 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 30905 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 30909 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 30909 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 30911 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 30912 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 30913 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 30915 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 30917 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 30930 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 30934 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 30935 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 30939 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 30998 | 12 | — | 0445-everyday-calculations-2.js |
| buyLines | 31010 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 31020 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 31118 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 31192 | 49 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 31243 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 31320 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 31364 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 31374 | 58 | — | 0445-everyday-calculations-2.js |
| eraOf | 31436 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 31443 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 31445 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 31465 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 31466 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 31467 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 31469 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 31472 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 31473 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 31519 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 31534 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 31538 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 31544 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 31550 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 31597 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 31613 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 31615 | 5 | — | 0460-statistics-1.js |
| statNum | 31621 | 12 | — | 0460-statistics-1.js |
| statNumAll | 31636 | 5 | — | 0460-statistics-1.js |
| statVal | 31645 | 4 | — | 0460-statistics-1.js |
| statPlain | 31657 | 3 | — | 0460-statistics-1.js |
| statTextTo | 31668 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 31680 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 31692 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 31705 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 31712 | 4 | — | 0460-statistics-1.js |
| statMedian | 31722 | 1 | — | 0460-statistics-1.js |
| statSum | 31726 | 5 | — | 0460-statistics-1.js |
| statDevs | 31733 | 4 | — | 0460-statistics-1.js |
| statOne | 31738 | 17 | — | 0460-statistics-1.js |
| allSame | 31758 | 1 | — | 0460-statistics-1.js |
| statLine | 31761 | 17 | — | 0460-statistics-1.js |
| statR2 | 31781 | 9 | — | 0460-statistics-1.js |
| statModels | 31791 | 112 | — | 0460-statistics-1.js |
| NOTE_EX | 31916 | 5 | — | 0460-statistics-1.js |
| noteAmount | 31930 | 1 | — | 0460-statistics-1.js |
| notePut | 31931 | 1 | — | 0460-statistics-1.js |
| noteSum | 31932 | 1 | — | 0460-statistics-1.js |
| cellPut | 31935 | 1 | — | 0460-statistics-1.js |
| cellSum | 31936 | 1 | — | 0460-statistics-1.js |
| noteExpand | 31937 | 21 | — | 0460-statistics-1.js |
| slipKey | 31986 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 31988 | 155 | — | 0460-statistics-1.js |
| importDecode | 32160 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 32178 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 32199 | 7 | — | 0460-statistics-1.js |
| importParse | 32207 | 33 | — | 0460-statistics-1.js |
| importFailText | 32240 | 12 | — | 0460-statistics-1.js |
| messageSheet | 32254 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 32269 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 32345 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 32369 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 32375 | 2 | — | 0460-statistics-1.js |
| noteWord | 32379 | 1 | — | 0460-statistics-1.js |
| noteUses | 32381 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 32395 | 708 | statImport | 0460-statistics-1.js |
| statLgamma | 33108 | 9 | — | 0470-statistics-2.js |
| DISTS | 33118 | 7 | — | 0470-statistics-2.js |
| distCheck | 33127 | 7 | — | 0470-statistics-2.js |
| distPdf | 33135 | 14 | — | 0470-statistics-2.js |
| distMoments | 33170 | 7 | — | 0470-statistics-2.js |
| distRange | 33177 | 8 | — | 0470-statistics-2.js |
| distExpr | 33191 | 14 | — | 0470-statistics-2.js |
| chisqQuantile | 33206 | 12 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 33226 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 33269 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 33297 | 15 | — | 0470-statistics-2.js |
| niceTicks | 33313 | 8 | — | 0470-statistics-2.js |
| tickNum | 33321 | 1 | — | 0470-statistics-2.js |
| binStep | 33325 | 10 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 33336 | 1 | — | 0470-statistics-2.js |
| fitLocked | 33338 | 1 | — | 0470-statistics-2.js |
| statsNow | 33344 | 1 | — | 0470-statistics-2.js |
| statsWith | 33351 | 7 | — | 0470-statistics-2.js |
| statOneDec | 33363 | 20 | — | 0470-statistics-2.js |
| statSqrt | 33386 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 33400 | 752 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 34156 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 34162 | 5 | — | 0470-statistics-2.js |
| unitKind | 34180 | 1 | — | 0470-statistics-2.js |
| convUnits | 34183 | 1 | — | 0470-statistics-2.js |
| unitShort | 34185 | 1 | — | 0470-statistics-2.js |
| unitName | 34187 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 34189 | 1 | — | 0470-statistics-2.js |
| unitKindName | 34190 | 1 | — | 0470-statistics-2.js |
| unitGroup | 34192 | 1 | — | 0470-statistics-2.js |
| unitBeside | 34194 | 4 | — | 0470-statistics-2.js |
| plainText | 34204 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 34206 | 6 | — | 0470-statistics-2.js |
| currencySign | 34213 | 6 | — | 0470-statistics-2.js |
| currencyOtherSigns | 34220 | 5 | — | 0470-statistics-2.js |
| unitFlag | 34226 | 1 | — | 0470-statistics-2.js |
| usualUnits | 34228 | 2 | — | 0470-statistics-2.js |
| lastUnits | 34231 | 1 | — | 0470-statistics-2.js |
| unitParts | 34233 | 13 | — | 0470-statistics-2.js |
| unitWords | 34247 | 1 | — | 0470-statistics-2.js |
| unitFind | 34249 | 21 | — | 0470-statistics-2.js |
| pickUnit | 34271 | 33 | — | 0470-statistics-2.js |
| openConverter | 34306 | 5 | — | 0470-statistics-2.js |
| convertPane | 34318 | 6 | — | 0470-statistics-2.js |
| buildConverter | 34325 | 260 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolMatches | 34789 | 7 | — | 0480-tools-1.js |
| toolTexts | 34801 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 34814 | 1 | — | 0480-tools-1.js |
| loadIT0 | 34823 | 4 | — | 0480-tools-1.js |
| toolMoment | 34832 | 1 | — | 0480-tools-1.js |
| toolCopy | 34833 | 1 | — | 0480-tools-1.js |
| toolKeep | 34834 | 1 | — | 0480-tools-1.js |
| toolMemo | 34836 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 34837 | 1 | — | 0480-tools-1.js |
| itApi | 34838 | 8 | — | 0480-tools-1.js |
| loadCAD | 34847 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 34853 | 4 | — | 0480-tools-1.js |
| cadApi | 34857 | 12 | — | 0480-tools-1.js |
| openCAD | 34869 | 4 | — | 0480-tools-1.js |
| pickCad | 34875 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 34900 | 8 | — | 0480-tools-1.js |
| cadArrived | 34908 | 26 | — | 0480-tools-1.js |
| loadAR | 34935 | 1 | — | 0480-tools-1.js |
| loadAR0 | 34938 | 4 | — | 0480-tools-1.js |
| arApi | 34944 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 34951 | 3 | — | 0480-tools-1.js |
| loadTech | 34957 | 4 | — | 0480-tools-1.js |
| jsonOf | 34961 | 1 | — | 0480-tools-1.js |
| techApi | 34962 | 23 | — | 0480-tools-1.js |
| openTech | 34985 | 3 | — | 0480-tools-1.js |
| openToolLine | 34989 | 1 | — | 0480-tools-1.js |
| itKindOf | 34994 | 17 | — | 0480-tools-1.js |
| itWork | 35011 | 4 | — | 0480-tools-1.js |
| itPreview | 35016 | 8 | — | 0480-tools-1.js |
| itCommit | 35025 | 13 | — | 0480-tools-1.js |
| updateItBand | 35041 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 35057 | 3 | — | 0480-tools-1.js |
| useTool | 35060 | 12 | — | 0480-tools-1.js |
| toolRow | 35072 | 5 | — | 0480-tools-1.js |
| openTools | 35078 | 61 | — | 0480-tools-1.js |
| PH_CATS | 35148 | 2 | — | 0480-tools-1.js |
| PV | 35151 | 23 | — | 0480-tools-1.js |
| PHYS | 35176 | 146 | — | 0480-tools-1.js |
| typedSig | 35324 | 8 | — | 0480-tools-1.js |
| sigRound | 35336 | 17 | — | 0480-tools-1.js |
| unitShow | 35354 | 1 | — | 0480-tools-1.js |
| supNum | 35355 | 1 | — | 0480-tools-1.js |
| unitDim | 35358 | 8 | — | 0480-tools-1.js |
| closedExpr | 35369 | 1 | — | 0480-tools-1.js |
| physValue | 35370 | 16 | — | 0480-tools-1.js |
| physParse | 35387 | 6 | — | 0480-tools-1.js |
| physAsk | 35406 | 1 | — | 0480-tools-1.js |
| physGate | 35408 | 25 | — | 0480-tools-1.js |
| physSolve | 35433 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 35485 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 35682 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 35683 | 1 | — | 0480-tools-1.js |
| prRng | 35686 | 5 | — | 0480-tools-1.js |
| prGcd | 35691 | 1 | — | 0480-tools-1.js |
| prQ | 35692 | 1 | — | 0480-tools-1.js |
| prQtext | 35693 | 1 | — | 0480-tools-1.js |
| prPoly | 35696 | 9 | — | 0480-tools-1.js |
| prMake | 35706 | 75 | — | 0480-tools-1.js |
| prSteps | 35782 | 1 | — | 0480-tools-1.js |
| prAsk | 35783 | 6 | — | 0480-tools-1.js |
| prAnswer | 35790 | 8 | — | 0480-tools-1.js |
| prParts | 35799 | 7 | — | 0480-tools-1.js |
| prJudge | 35807 | 23 | — | 0480-tools-1.js |
| prHint | 35831 | 11 | — | 0480-tools-1.js |
| prRedo | 35842 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 35843 | 1 | — | 0480-tools-1.js |
| prRedoDel | 35844 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 35848 | 2 | — | 0480-tools-1.js |
| prIsIT | 35850 | 1 | — | 0480-tools-1.js |
| prSub | 35851 | 1 | — | 0480-tools-1.js |
| prGroup4 | 35852 | 1 | — | 0480-tools-1.js |
| prMakeIT | 35853 | 76 | — | 0480-tools-1.js |
| prAskIT | 35929 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 35955 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 35967 | 18 | — | 0480-tools-1.js |
| prHintIT | 35986 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 36014 | 32 | — | 0480-tools-1.js |
| itGoName | 36162 | 6 | — | 0490-tools-2.js |
| itGo | 36168 | 4 | — | 0490-tools-2.js |
| itIndexInto | 36173 | 23 | — | 0490-tools-2.js |
| openITIndex | 36196 | 12 | — | 0490-tools-2.js |
| prPrintPage | 36210 | 13 | — | 0490-tools-2.js |
| prPrint | 36223 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 36233 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 36343 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 36427 | 1 | — | 0490-tools-2.js |
| cardOf | 36436 | 1 | — | 0490-tools-2.js |
| levelName | 36437 | 1 | — | 0490-tools-2.js |
| openLearn | 36438 | 31 | — | 0490-tools-2.js |
| cardGraph | 36470 | 37 | — | 0490-tools-2.js |
| cardExample | 36511 | 18 | — | 0490-tools-2.js |
| cardSection | 36529 | 1 | — | 0490-tools-2.js |
| symLearned | 36546 | 1 | — | 0490-tools-2.js |
| symDictInto | 36547 | 25 | — | 0490-tools-2.js |
| symExample | 36576 | 7 | — | 0490-tools-2.js |
| symSlider | 36584 | 28 | — | 0490-tools-2.js |
| openSymCard | 36613 | 25 | — | 0490-tools-2.js |
| openSymPractice | 36640 | 33 | — | 0490-tools-2.js |
| openCard | 36674 | 35 | — | 0490-tools-2.js |
| autoArgs | 36710 | 1 | — | 0490-tools-2.js |
| openAutoCard | 36711 | 27 | — | 0490-tools-2.js |
| keyWhere | 36742 | 8 | — | 0490-tools-2.js |
| howShown | 36750 | 1 | — | 0490-tools-2.js |
| howGo | 36751 | 1 | — | 0490-tools-2.js |
| howRow | 36752 | 9 | — | 0490-tools-2.js |
| cardForLine | 36762 | 24 | — | 0490-tools-2.js |
| cardKeys | 36787 | 1 | — | 0490-tools-2.js |
| cardHow | 36792 | 7 | — | 0490-tools-2.js |
| lsE | 36800 | 1 | — | 0490-tools-2.js |
| lsS | 36801 | 1 | — | 0490-tools-2.js |
| ownText | 36803 | 1 | — | 0490-tools-2.js |
| lessonFill | 36814 | 10 | — | 0490-tools-2.js |
| prHow | 36826 | 1 | — | 0490-tools-2.js |
| unitSheet | 36829 | 10 | — | 0490-tools-2.js |
| newestLine | 36842 | 1 | — | 0490-tools-2.js |
| openToolId | 36843 | 1 | — | 0490-tools-2.js |
| open3dTry | 36845 | 7 | — | 0490-tools-2.js |
| needLine | 36852 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 36853 | 36 | — | 0490-tools-2.js |
| openAppCard | 36889 | 9 | — | 0490-tools-2.js |
| ownFormulas | 36908 | 4 | — | 0490-tools-2.js |
| openAreaTool | 36913 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 36921 | 7 | — | 0490-tools-2.js |
| TYPED_FORMS | 36931 | 22 | — | 0490-tools-2.js |
| typedForms | 36953 | 8 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 36965 | 8 | — | 0500-lists.js |
| openLists | 36973 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 36997 | 2 | — | 0510-result-actions.js |
| copyActs | 36999 | 1 | — | 0510-result-actions.js |
| valueSheet | 37000 | 6 | — | 0510-result-actions.js |
| resultSheet | 37014 | 11 | — | 0510-result-actions.js |
| shownToEngine | 37027 | 7 | — | 0510-result-actions.js |
| keepResult | 37042 | 8 | — | 0510-result-actions.js |
| keepResultLine | 37052 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 37232 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 37440 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 37482 | 1 | — | 0520-settings.js |
| updateChips | 37483 | 12 | — | 0520-settings.js |
| fitBar | 37503 | 6 | — | 0520-settings.js |
| fitEntry | 37528 | 33 | — | 0520-settings.js |
| fieldInSight | 37563 | 6 | — | 0520-settings.js |
| setPrecisionNow | 37573 | 10 | — | 0520-settings.js |
| precisionOther | 37584 | 6 | — | 0520-settings.js |
| cycle | 37590 | 7 | — | 0520-settings.js |
| quickNow | 37601 | 1 | — | 0520-settings.js |
| quickSheet | 37602 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 37624 | 6 | — | 0520-settings.js |
| saveSettings | 37635 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 37653 | 5 | — | 0530-about.js |
| shareApp | 37659 | 6 | — | 0530-about.js |
| sendFeedback | 37667 | 9 | — | 0530-about.js |
| openAbout | 37676 | 53 | — | 0530-about.js |
| loadLicenses | 37730 | 10 | — | 0530-about.js |
| openLicenses | 37740 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 37769 | 1 | — | 0540-pro.js |
| proPrompt | 37775 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 37812 | 5 | — | 0540-pro.js |
| openTerms | 37820 | 1 | — | 0540-pro.js |
| cautionLine | 37826 | 4 | — | 0540-pro.js |
| joinSentences | 37831 | 4 | — | 0540-pro.js |
| PRO_FIXED | 37836 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 37848 | 1 | — | 0540-pro.js |
| PRO_LINE | 37850 | 24 | — | 0540-pro.js |
| PRO_INFO | 37875 | 32 | — | 0540-pro.js |
| proFeatures | 37911 | 7 | — | 0540-pro.js |
| proIco | 37941 | 6 | — | 0540-pro.js |
| freeFeatures | 37948 | 6 | — | 0540-pro.js |
| openPro | 37954 | 7 | — | 0540-pro.js |
| proStrip | 37965 | 18 | — | 0540-pro.js |
| fillPro | 37983 | 78 | — | 0540-pro.js |
| buyPro | 38061 | 4 | — | 0540-pro.js |
| restorePro | 38065 | 5 | — | 0540-pro.js |
| proChanged | 38071 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 38087 | 30 | — | 0550-export.js |
| plainNumber | 38122 | 4 | — | 0550-export.js |
| clearHistImport | 38134 | 4 | histImport | 0550-export.js |
| importHistory | 38138 | 6 | histImport | 0550-export.js |
| csvContext | 38159 | 6 | — | 0550-export.js |
| readContext | 38165 | 13 | — | 0550-export.js |
| mapSnapshot | 38178 | 1 | — | 0550-export.js |
| fitFormOk | 38183 | 1 | — | 0550-export.js |
| histArith | 38184 | 1 | — | 0550-export.js |
| histValueOk | 38185 | 1 | — | 0550-export.js |
| saysExact | 38188 | 1 | — | 0550-export.js |
| keptValueOk | 38189 | 1 | — | 0550-export.js |
| histDec | 38197 | 1 | — | 0550-export.js |
| histStale | 38208 | 1 | — | 0550-export.js |
| histOwn | 38210 | 1 | — | 0550-export.js |
| histKindCell | 38211 | 1 | — | 0550-export.js |
| histValueCell | 38219 | 1 | — | 0550-export.js |
| histSolFits | 38222 | 9 | — | 0550-export.js |
| histValueFits | 38234 | 21 | — | 0550-export.js |
| histToolFromFile | 38259 | 15 | — | 0550-export.js |
| exprForm | 38278 | 1 | — | 0550-export.js |
| histKeyExpr | 38279 | 1 | — | 0550-export.js |
| histFromComma | 38281 | 7 | — | 0550-export.js |
| histFromFile | 38292 | 6 | — | 0550-export.js |
| histExprFromFile | 38301 | 4 | — | 0550-export.js |
| histMinute | 38307 | 1 | — | 0550-export.js |
| histFileSame | 38320 | 23 | — | 0550-export.js |
| histAnswerKey | 38346 | 6 | — | 0550-export.js |
| histSameLine | 38355 | 2 | — | 0550-export.js |
| renumberRead | 38361 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 38376 | 6 | — | 0550-export.js |
| parseHistoryFile | 38383 | 100 | — | 0550-export.js |
| histCsvKey | 38508 | 1 | — | 0550-export.js |
| readHistoryFile | 38517 | 85 | histPinned | 0550-export.js |
| historyFileText | 38606 | 1 | — | 0550-export.js |
| exportHistory | 38609 | 18 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 38633 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 38638 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 38646 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 38656 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 38662 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 38671 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 38689 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 38719 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 38742 | 7 | — | 0560-quick-ways-into-the.js |
| saveText | 38754 | 11 | savingWhat | 0560-quick-ways-into-the.js |
| fileSaved | 38765 | 15 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 38806 | 7 | — | 0570-back-pause.js |
| resetKeys | 38817 | 5 | — | 0570-back-pause.js |
| resetSheet | 38822 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 38847 | 12 | — | 0570-back-pause.js |
| undoReady | 38861 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 38865 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 38867 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 38870 | 7 | — | 0570-back-pause.js |
| resetAll | 38877 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 38907 | 5 | — | 0570-back-pause.js |
| putBackDefs | 38916 | 23 | — | 0570-back-pause.js |
| defsOf | 38939 | 1 | — | 0570-back-pause.js |
| namesGone | 38941 | 10 | — | 0570-back-pause.js |
| putBackLater | 38954 | 7 | — | 0570-back-pause.js |
| lostSheet | 38963 | 10 | — | 0570-back-pause.js |
| resetUndo | 38973 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 39034 | 7 | — | 0570-back-pause.js |
| backupPartOf | 39043 | 4 | — | 0570-back-pause.js |
| plainObj | 39047 | 1 | — | 0570-back-pause.js |
| keptInner | 39049 | 1 | — | 0570-back-pause.js |
| nameOk | 39051 | 1 | — | 0570-back-pause.js |
| textOk | 39052 | 1 | — | 0570-back-pause.js |
| defVarOk | 39053 | 1 | — | 0570-back-pause.js |
| defFuncOk | 39054 | 1 | — | 0570-back-pause.js |
| symIdsOk | 39057 | 2 | — | 0570-back-pause.js |
| backupValue | 39060 | 57 | — | 0570-back-pause.js |
| backupCheck | 39120 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 39169 | 4 | — | 0570-back-pause.js |
| utf8Size | 39194 | 10 | — | 0570-back-pause.js |
| megabytes | 39204 | 1 | — | 0570-back-pause.js |
| groupedInt | 39205 | 1 | — | 0570-back-pause.js |
| backupOver | 39207 | 35 | — | 0570-back-pause.js |
| backupData | 39243 | 24 | — | 0570-back-pause.js |
| backupExport | 39267 | 31 | — | 0570-back-pause.js |
| backupSaved | 39299 | 12 | — | 0570-back-pause.js |
| backupImportPick | 39313 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 39331 | 13 | — | 0570-back-pause.js |
| backupArrived | 39345 | 7 | — | 0570-back-pause.js |
| backupSheet | 39353 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 39383 | 1 | — | 0570-back-pause.js |
| defineEach | 39385 | 13 | — | 0570-back-pause.js |
| backupApply | 39398 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 39449 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 39450 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 39483 | 3 | — | 0580-boot.js |
| activeSkin | 39486 | 1 | — | 0580-boot.js |
| skinFace | 39488 | 6 | — | 0580-boot.js |
| openSettingAt | 39495 | 8 | — | 0580-boot.js |
| openThemes | 39504 | 5 | — | 0580-boot.js |
| closeSkinTip | 39514 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 39515 | 21 | skinTip | 0580-boot.js |
| tellBars | 39539 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 39549 | 7 | — | 0580-boot.js |
| addKeyHint | 39557 | 4 | — | 0580-boot.js |
| syncKeyHints | 39561 | 6 | — | 0580-boot.js |
| fitKeyHints | 39569 | 13 | — | 0580-boot.js |
| applyTheme | 39583 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 39614 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 39639 | 18 | — | 0580-boot.js |
| chooseLanguage | 39660 | 5 | — | 0580-boot.js |
| langAutoLabel | 39666 | 5 | — | 0580-boot.js |
| langAutoNote | 39671 | 1 | — | 0580-boot.js |
| setLanguage | 39672 | 27 | — | 0580-boot.js |
| laterScript | 39728 | 23 | — | 0580-boot.js |
| holdTaps | 39753 | 18 | — | 0580-boot.js |
| readKatex | 39772 | 19 | — | 0580-boot.js |
| wordsMoved | 39795 | 7 | — | 0580-boot.js |
| afterStart | 39802 | 1 | — | 0580-boot.js |
| boot | 39803 | 37 | — | 0580-boot.js |
| startEngine | 39842 | 1 | engineTry | 0580-boot.js |
| tryEngine | 39844 | 47 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
| bootInTwo | 39891 | 7 | — | 0580-boot.js |
