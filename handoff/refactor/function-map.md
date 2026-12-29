# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 39,809、ページの関数の一番上の関数 1,830、共有の変数（let）122。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 24993 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 33343 | 750 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 32338 | 708 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 26413 | 534 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5983 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 34266 | 258 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| modelOverlay | 24737 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 27868 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 30123 | 220 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 15060 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 37128 | 208 | settings | 0520-settings.js |
| curveSolidShape | 18445 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 27083 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23822 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9942 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 21128 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 35417 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22815 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21900 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18668 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 12441 | 161 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| liquidMesh | 23614 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 31931 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 28304 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 19232 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 35112 | 146 | tools | 0480-tools-1.js |
| revShells | 17924 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 18188 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5281 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15764 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12611 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1955 | 10 | 11 | addToolLine, closeHistWide, commitWork, keepResultLine, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret |
| editTarget | 2952 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| histNo | 1776 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11682 | 42 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1962 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2455 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 28485 | 5 | 3 | autoUpdateRates, openRates, tryEngine |
| olderLeft | 9077 | 4 | 3 | commitWork, drawOlder, renderHistory |
| selLast | 28597 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 32210 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1959 | 60 | 2 | keepLine, releaseKept |
| histSel | 1936 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1964 | 8 | 2 | liveCell, liveCellOff |
| page | 2246 | 8 | 2 | setPage, settingsChanged |
| histWide | 1936 | 7 | 2 | closeHistWide, openHistWide |
| sugData | 13801 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1938 | 5 | 2 | memAdd, memOp |
| backupTip | 39334 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1936 | 4 | 2 | closeNews, showNews |
| fromBand | 1965 | 4 | 2 | hideFromBand, showFromBand |
| committing | 5905 | 4 | 2 | commit, commitWork |
| stopping | 5905 | 4 | 2 | commit, commitWork |
| ansLater | 584 | 3 | 2 | ansAgain, ansBack |
| autoFolded | 2035 | 3 | 2 | autoFold, foldKeys |
| skinTip | 39399 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 352 | 2 | 2 | hideToast, toast |
| liveComposing | 1964 | 2 | 2 | liveCell, liveCellOff |
| refitT | 917 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 1003 | 1 | 2 | openSettings, saveSettings |
| previewAgain | 3747 | 1 | 2 | runPreview, stopPreview |
| commitWaiting | 5905 | 1 | 2 | commitWork, tryEngine |
| nextOpts | 13122 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13801 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 38025 | 1 | 2 | clearHistImport, importHistory |
| savingWhat | 38639 | 1 | 2 | fileSaved, saveText |
| S | 966 | 80 | 1 | openSettings |
| NF | 1035 | 46 | 1 | applyNumFmt |
| commaMode | 1035 | 32 | 1 | applyNumFmt |
| engineReady | 3747 | 13 | 1 | tryEngine |
| ansNos | 1794 | 10 | 1 | setAnsNos |
| keysFolded | 2499 | 7 | 1 | foldKeys |
| PRO | 1334 | 6 | 1 | proChanged |
| dualKeys | 2455 | 6 | 1 | applyDualKeys |
| rpnKeys | 2410 | 5 | 1 | buildKeypad |
| histTouching | 1978 | 4 | 1 | histTouchEnd |
| digitsSeen | 29539 | 4 | 1 | digitsMark |
| histQuery | 1936 | 3 | 1 | closeHistSearch |
| histReveal | 1968 | 3 | 1 | revealHistLine |
| pinch | 2095 | 3 | 1 | bindPinch |
| engineName | 37537 | 3 | 1 | tryEngine |
| ansFromPage | 594 | 2 | 1 | setAnsFromPage |
| progEl | 2627 | 2 | 1 | progBand |
| rpnEl | 2827 | 2 | 1 | rpnPaint |
| previewTimer | 3747 | 2 | 1 | exprChanged |
| busyTimer | 5905 | 2 | 1 | commitWork |
| flashTimer | 6276 | 2 | 1 | flashRecorded |
| iRad | 16178 | 2 | 1 | computeCurveSolid |
| engineError | 37537 | 2 | 1 | tryEngine |
| heldTimer | 383 | 1 | 1 | heldNote |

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
| drawOlder | 9123 | 17 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 9141 | 1 | — | 0120-giac-3.js |
| prettyExpr | 9145 | 12 | — | 0120-giac-3.js |
| historyItem | 9158 | 61 | — | 0120-giac-3.js |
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
| askUsesOf | 12001 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 12014 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 12015 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 12017 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 12024 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 12045 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 12056 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 12067 | 17 | — | 0150-a-line-of-the.js |
| ownAns | 12088 | 9 | — | 0150-a-line-of-the.js |
| heldFor | 12098 | 6 | — | 0150-a-line-of-the.js |
| memValue | 12108 | 6 | — | 0150-a-line-of-the.js |
| memPut | 12115 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 12123 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 12124 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 12173 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 12177 | 10 | — | 0150-a-line-of-the.js |
| recalcNamed | 12187 | 44 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 12236 | 14 | — | 0150-a-line-of-the.js |
| defAbove | 12254 | 1 | — | 0150-a-line-of-the.js |
| usedNames | 12255 | 1 | — | 0150-a-line-of-the.js |
| namesOf | 12256 | 1 | — | 0150-a-line-of-the.js |
| isFunction | 12257 | 1 | — | 0150-a-line-of-the.js |
| usedInDef | 12260 | 4 | — | 0150-a-line-of-the.js |
| namesAt | 12265 | 6 | — | 0150-a-line-of-the.js |
| namesPast | 12272 | 1 | — | 0150-a-line-of-the.js |
| giveLine | 12275 | 13 | — | 0150-a-line-of-the.js |
| giveNames | 12288 | 1 | — | 0150-a-line-of-the.js |
| namesBack | 12290 | 7 | — | 0150-a-line-of-the.js |
| editDependents | 12301 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 12309 | 25 | — | 0150-a-line-of-the.js |
| isAnsNow | 12337 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 12339 | 14 | — | 0150-a-line-of-the.js |
| redrawEntries | 12353 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 12369 | 32 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12402 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12416 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12423 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12424 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12436 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12441 | 161 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12603 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12613 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12631 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12640 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12661 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12667 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12688 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12694 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12704 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12719 | 25 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12752 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12757 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12796 | 12 | — | 0150-a-line-of-the.js |
| sheetName | 12824 | 4 | — | 0150-a-line-of-the.js |
| layers | 12828 | 17 | — | 0150-a-line-of-the.js |
| panel | 12847 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12892 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12967 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12998 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 13015 | 50 | — | 0150-a-line-of-the.js |
| openRates | 13066 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 13096 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 13123 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 13128 | 14 | — | 0160-examples.js |
| runStarter | 13142 | 6 | nextOpts | 0160-examples.js |
| inRadians | 13152 | 1 | — | 0160-examples.js |
| useExample | 13294 | 4 | — | 0160-examples.js |
| openExamples | 13298 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 13334 | 8 | — | 0170-catalogs.js |
| readCatalog | 13349 | 33 | — | 0170-catalogs.js |
| addPrefixed | 13415 | 8 | — | 0170-catalogs.js |
| addCurrencies | 13423 | 7 | — | 0170-catalogs.js |
| catName | 13471 | 1 | — | 0170-catalogs.js |
| openCatalog | 13641 | 67 | — | 0170-catalogs.js |
| localName | 13713 | 8 | — | 0170-catalogs.js |
| catalogRow | 13721 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13761 | 6 | — | 0170-catalogs.js |
| argSep | 13769 | 1 | — | 0170-catalogs.js |
| syntaxText | 13770 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13781 | 4 | — | 0170-catalogs.js |
| useItem | 13785 | 5 | — | 0170-catalogs.js |
| unitText | 13828 | 5 | — | 0170-catalogs.js |
| loadSugData | 13833 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13840 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13868 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13884 | 15 | — | 0170-catalogs.js |
| unitsIn | 13901 | 14 | — | 0170-catalogs.js |
| unitNote | 13915 | 1 | — | 0170-catalogs.js |
| conversionChips | 13955 | 13 | — | 0170-catalogs.js |
| nameChips | 13970 | 40 | — | 0170-catalogs.js |
| unitCategory | 14011 | 4 | — | 0170-catalogs.js |
| showSuggest | 14015 | 11 | — | 0170-catalogs.js |
| applySuggest | 14027 | 21 | — | 0170-catalogs.js |
| ARG_WORDS | 14053 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 14095 | 62 | — | 0170-catalogs.js |
| argContext | 14163 | 18 | — | 0170-catalogs.js |
| updateArgHint | 14181 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 14218 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 14250 | 1 | — | 0180-plot.js |
| topParts | 14252 | 12 | — | 0180-plot.js |
| topEquals | 14265 | 9 | — | 0180-plot.js |
| polarText | 14275 | 1 | — | 0180-plot.js |
| lineItems | 14277 | 28 | — | 0180-plot.js |
| equal2dKey | 14309 | 1 | — | 0180-plot.js |
| equal2dFor | 14310 | 9 | — | 0180-plot.js |
| plotItems | 14319 | 7 | — | 0180-plot.js |
| itemDefines | 14329 | 1 | — | 0180-plot.js |
| boxKind | 14344 | 1 | — | 0180-plot.js |
| tRange | 14346 | 1 | — | 0180-plot.js |
| sampleCurve | 14348 | 28 | — | 0180-plot.js |
| marchCells | 14378 | 48 | — | 0180-plot.js |
| gridAxis | 14426 | 1 | — | 0180-plot.js |
| computeImplicit | 14428 | 50 | — | 0180-plot.js |
| implicitWindow | 14479 | 8 | — | 0180-plot.js |
| shownExpr | 14490 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14502 | 1 | — | 0190-sliders.js |
| fkLetters | 14505 | 4 | — | 0190-sliders.js |
| sliderLetters | 14509 | 10 | — | 0190-sliders.js |
| withSliders | 14520 | 4 | — | 0190-sliders.js |
| sliderOf | 14527 | 9 | — | 0190-sliders.js |
| sliderSet | 14536 | 5 | — | 0190-sliders.js |
| sliderValues | 14541 | 5 | — | 0190-sliders.js |
| sliderShown | 14546 | 1 | — | 0190-sliders.js |
| sliderBox | 14549 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14677 | 22 | — | 0190-sliders.js |
| sliderGif | 14701 | 39 | — | 0190-sliders.js |
| frameWithBand | 14741 | 12 | — | 0190-sliders.js |
| closedCurve | 14755 | 6 | — | 0190-sliders.js |
| selfCrossings | 14767 | 35 | — | 0190-sliders.js |
| crossesItself | 14802 | 40 | — | 0190-sliders.js |
| polarCover | 14851 | 42 | — | 0190-sliders.js |
| overlapShare | 14893 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14933 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14964 | 1 | — | 0190-sliders.js |
| curveValue | 14965 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 14986 | 23 | — | 0190-sliders.js |
| computeCurves | 15009 | 12 | — | 0190-sliders.js |
| curvesBox | 15022 | 8 | — | 0190-sliders.js |
| drawCurves | 15030 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 15050 | 10 | — | 0190-sliders.js |
| openPlot | 15060 | 213 | — | 0190-sliders.js |
| openPlotWith | 15281 | 30 | — | 0190-sliders.js |
| askEngine | 15316 | 4 | — | 0190-sliders.js |
| askNumber | 15325 | 4 | — | 0190-sliders.js |
| askText | 15331 | 1 | — | 0190-sliders.js |
| withoutC | 15335 | 8 | — | 0190-sliders.js |
| applyPending | 15344 | 45 | — | 0190-sliders.js |
| compute | 15389 | 98 | — | 0190-sliders.js |
| autoView | 15487 | 50 | — | 0190-sliders.js |
| ctlRoom | 15538 | 4 | — | 0190-sliders.js |
| withoutRoom | 15543 | 5 | — | 0190-sliders.js |
| gifRoom | 15549 | 5 | — | 0190-sliders.js |
| niceStep | 15554 | 6 | — | 0190-sliders.js |
| fmt | 15561 | 7 | — | 0190-sliders.js |
| gridValues | 15570 | 8 | — | 0190-sliders.js |
| viewOk | 15579 | 4 | — | 0190-sliders.js |
| draw | 15583 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15694 | 27 | — | 0190-sliders.js |
| shortValue | 15723 | 10 | — | 0190-sliders.js |
| zoom | 15733 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15764 | 134 | — | 0190-sliders.js |
| showPoint | 15898 | 22 | — | 0190-sliders.js |
| setItems | 15921 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15953 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 16001 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 16002 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 16007 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 16026 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 16030 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 16031 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 16046 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 16075 | 10 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 16089 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 16114 | 52 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 16176 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 16181 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 16182 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 16184 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 16188 | 10 | — | 0210-integrals-for-lengths-areas.js |
| arcText | 16200 | 13 | — | 0210-integrals-for-lengths-areas.js |
| symText | 16214 | 5 | — | 0210-integrals-for-lengths-areas.js |
| surfaceText | 16220 | 4 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 16229 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 16255 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 16273 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 16297 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 16309 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 16318 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 16321 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 16323 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 16331 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 16351 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 16374 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 16382 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 16384 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 16398 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 16424 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 16426 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 16432 | 15 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16454 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16456 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16476 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16499 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16505 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16512 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16534 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16565 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16571 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16581 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16613 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16633 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16635 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16645 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16663 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16671 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16678 | 14 | — | 0220-only-where-the-functions.js |
| intersectParts | 16695 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16707 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16720 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16722 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16727 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16733 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16734 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16736 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16737 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16744 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16754 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16762 | 51 | — | 0220-only-where-the-functions.js |
| cuspsOf | 16814 | 19 | — | 0220-only-where-the-functions.js |
| arcByValues | 16835 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16840 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16848 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16863 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16895 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 16964 | 65 | — | 0230-area.js |
| syncAreaBox | 17030 | 8 | — | 0230-area.js |
| setAreaOpen | 17040 | 11 | — | 0230-area.js |
| revToggled | 17053 | 11 | — | 0230-area.js |
| revFailed | 17072 | 6 | — | 0230-area.js |
| revLit | 17078 | 1 | — | 0230-area.js |
| revTo3d | 17079 | 25 | — | 0230-area.js |
| revHint | 17106 | 13 | — | 0230-area.js |
| revReady | 17121 | 7 | — | 0230-area.js |
| buildShapes | 17132 | 27 | — | 0230-area.js |
| buildShapes2d | 17159 | 1 | — | 0230-area.js |
| drawShape2d | 17162 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 17174 | 23 | — | 0230-area.js |
| areaG | 17197 | 1 | — | 0230-area.js |
| areaTyped | 17201 | 1 | — | 0230-area.js |
| areaPairChanged | 17202 | 69 | — | 0230-area.js |
| areaEdgeMoved | 17274 | 16 | — | 0230-area.js |
| findCrossings | 17294 | 44 | — | 0230-area.js |
| crossingsOver | 17341 | 12 | — | 0230-area.js |
| short | 17354 | 1 | — | 0230-area.js |
| splitRoots | 17356 | 8 | — | 0230-area.js |
| computeArea | 17367 | 12 | — | 0230-area.js |
| areaNotDrawn | 17380 | 10 | — | 0230-area.js |
| areaKey | 17391 | 4 | — | 0230-area.js |
| showAreaMode | 17395 | 7 | — | 0230-area.js |
| setAreaMode | 17402 | 11 | — | 0230-area.js |
| revealArea | 17414 | 9 | — | 0230-area.js |
| computeAreaOnly | 17424 | 95 | — | 0230-area.js |
| seriesY | 17521 | 11 | — | 0230-area.js |
| drawArea | 17532 | 88 | — | 0230-area.js |
| fmtK | 17621 | 5 | — | 0230-area.js |
| revState | 17627 | 4 | — | 0230-area.js |
| revUndoable | 17631 | 12 | — | 0230-area.js |
| revRestore | 17643 | 7 | — | 0230-area.js |
| revOpen | 17651 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17670 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17671 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17673 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17678 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17690 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17693 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17706 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17721 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17770 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17777 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17784 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17795 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17818 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17839 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17853 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17863 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17867 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 17922 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 17924 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 18070 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 18097 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 18188 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 18334 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 18366 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 18379 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 18395 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 18396 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 18398 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 18410 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 18423 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 18430 | 4 | — | 0240-solids-of-revolution.js |
| radText | 18434 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18445 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18651 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18668 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18834 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18852 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18855 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18879 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18899 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18906 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 18931 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 18944 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 19010 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 19123 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 19158 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 19171 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 19201 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 19223 | 1 | — | 0260-volume.js |
| shapeTo3d | 19225 | 7 | — | 0260-volume.js |
| buildVolume3d | 19232 | 146 | — | 0260-volume.js |
| volumeAuto | 19380 | 10 | — | 0260-volume.js |
| volumeAndSurface | 19392 | 7 | — | 0260-volume.js |
| drawSphere | 19401 | 26 | — | 0260-volume.js |
| clearVolume | 19428 | 8 | — | 0260-volume.js |
| setVolumeShade | 19438 | 15 | — | 0260-volume.js |
| solidNow | 19461 | 7 | — | 0260-volume.js |
| showSolidValues | 19468 | 17 | — | 0260-volume.js |
| solidRefresh | 19486 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19491 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19498 | 30 | — | 0260-volume.js |
| volumeSetup | 19529 | 10 | — | 0260-volume.js |
| realRegion | 19549 | 10 | — | 0260-volume.js |
| findRealRegion | 19559 | 58 | — | 0260-volume.js |
| signChanges | 19618 | 9 | — | 0260-volume.js |
| polar | 19627 | 1 | — | 0260-volume.js |
| regionExpr | 19630 | 6 | — | 0260-volume.js |
| regionNumeric | 19638 | 10 | — | 0260-volume.js |
| regionDigits | 19649 | 1 | — | 0260-volume.js |
| regionExact | 19655 | 1 | — | 0260-volume.js |
| regionIntegral | 19658 | 8 | — | 0260-volume.js |
| aboutValue | 19667 | 1 | — | 0260-volume.js |
| computeVolume | 19670 | 32 | — | 0260-volume.js |
| encOffer | 19705 | 9 | — | 0260-volume.js |
| computeSurface | 19716 | 71 | — | 0260-volume.js |
| encD | 19810 | 1 | — | 0260-volume.js |
| encGrid | 19812 | 5 | — | 0260-volume.js |
| encParts | 19818 | 22 | — | 0260-volume.js |
| encEdge | 19842 | 14 | — | 0260-volume.js |
| nearSimples | 19857 | 12 | — | 0260-volume.js |
| nearSimple | 19869 | 1 | — | 0260-volume.js |
| shiftSq | 19871 | 1 | — | 0260-volume.js |
| encValues | 19873 | 1 | — | 0260-volume.js |
| encRound | 19875 | 39 | — | 0260-volume.js |
| encRect | 19916 | 33 | — | 0260-volume.js |
| encSum | 19951 | 28 | — | 0260-volume.js |
| encNumeric | 19981 | 6 | — | 0260-volume.js |
| encText | 19988 | 12 | — | 0260-volume.js |
| encExpr | 20002 | 13 | — | 0260-volume.js |
| encIntegral | 20017 | 20 | — | 0260-volume.js |
| encRegion | 20040 | 34 | — | 0260-volume.js |
| computeEnclosed | 20075 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 20165 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 20166 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 20179 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 20191 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 20212 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 20214 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 20314 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 20387 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 20404 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 20404 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 20406 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 20414 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 20429 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 20437 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20443 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20478 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20488 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20500 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20584 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20590 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20599 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20678 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20680 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20689 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20714 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20745 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20811 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20831 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20844 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20855 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20856 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20862 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20920 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 20921 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 20921 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 20922 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 20923 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 20924 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 20925 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 20962 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 20976 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 20977 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 20983 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 21007 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 21016 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 21051 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 21058 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 21061 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 21068 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 21086 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 21093 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 21121 | 6 | — | 0290-3d-plot-1.js |
| hexRgb | 21127 | 1 | — | 0290-3d-plot-1.js |
| build3d | 21128 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 21318 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 21331 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 21381 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 21389 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 21405 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21439 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21457 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21458 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21465 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21471 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21483 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21488 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21503 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21522 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21543 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21593 | 10 | — | 0290-3d-plot-1.js |
| labText | 21604 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21607 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21608 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21619 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21634 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21639 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21658 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21673 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21702 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21704 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21706 | 1 | — | 0290-3d-plot-1.js |
| digits | 21708 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21718 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21722 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21729 | 29 | — | 0290-3d-plot-1.js |
| digText | 21759 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21768 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21770 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21772 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21776 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21788 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21868 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21877 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21893 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21900 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 22073 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 22100 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 22129 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 22150 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 22162 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 22175 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 22188 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 22246 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 22249 | 12 | — | 0290-3d-plot-1.js |
| specRims | 22278 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 22356 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 22387 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 22428 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22473 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22480 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22486 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22495 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22500 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22506 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22507 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22508 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22512 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22513 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22514 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22522 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22574 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22598 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22655 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22685 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22718 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22742 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22749 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22808 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22815 | 177 | — | 0300-3d-plot-2.js |
| matLook | 23026 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 23045 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 23088 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 23091 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 23092 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 23094 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 23098 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 23104 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 23219 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 23268 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 23288 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 23423 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23436 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23493 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23614 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23779 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23822 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 24023 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 24044 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 24046 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 24057 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 24076 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 24107 | 1 | — | 0310-3d-plot-3.js |
| pp | 24109 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 24112 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 24119 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 24129 | 5 | — | 0310-3d-plot-3.js |
| earClip | 24136 | 32 | — | 0310-3d-plot-3.js |
| revolve | 24174 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 24214 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 24222 | 5 | — | 0310-3d-plot-3.js |
| extrude | 24229 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 24259 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 24261 | 5 | — | 0310-3d-plot-3.js |
| headPts | 24268 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 24285 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 24299 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 24374 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24489 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24559 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24588 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24641 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24666 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24725 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24737 | 251 | — | 0310-3d-plot-3.js |
| modelData | 24989 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 24993 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25780 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25793 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25814 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25845 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 26065 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 26066 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 26068 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 26077 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 26078 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 26080 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 26083 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 26084 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 26090 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 26101 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 26102 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 26115 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 26148 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 26162 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 26182 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 26205 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 26229 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 26249 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 26266 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 26271 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 26277 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 26291 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 26292 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 26309 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 26335 | 11 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 26349 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 26373 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 26386 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 26413 | 534 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 26957 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 26963 | 1 | — | 0340-solid-from-a-profile.js |
| pfRises | 26967 | 1 | — | 0340-solid-from-a-profile.js |
| pfDec | 26968 | 1 | — | 0340-solid-from-a-profile.js |
| pfFrom | 26969 | 5 | — | 0340-solid-from-a-profile.js |
| pfPoints | 26975 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 26994 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 27052 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 27056 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 27062 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 27070 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 27083 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 27288 | 50 | sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 27345 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 27348 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 27351 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 27352 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 27353 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 27379 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 27386 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 27398 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 27407 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 27427 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27450 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27456 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27460 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27479 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27517 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27561 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27595 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27597 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27598 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27604 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27606 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27618 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27631 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27643 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27654 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27673 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27686 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27708 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27715 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27727 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27732 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27777 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27805 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27820 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27868 | 247 | — | 0370-volume-from-measured-values.js |
| showSphere | 28116 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 28141 | 14 | — | 0380-user-definitions.js |
| noteNames | 28156 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 28175 | 8 | — | 0380-user-definitions.js |
| noArgument | 28184 | 1 | — | 0380-user-definitions.js |
| savedForm | 28186 | 5 | — | 0380-user-definitions.js |
| defineAgain | 28191 | 30 | — | 0380-user-definitions.js |
| renameDef | 28225 | 9 | — | 0380-user-definitions.js |
| keepSaved | 28236 | 5 | — | 0380-user-definitions.js |
| defsNow | 28281 | 4 | — | 0380-user-definitions.js |
| definitionBack | 28287 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 28303 | 1 | — | 0380-user-definitions.js |
| openDefs | 28304 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 28459 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 28467 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 28486 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28514 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28525 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28526 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 28538 | 6 | — | 0400-history-search-selection.js |
| closeHistSearch | 28545 | 7 | histQuery | 0400-history-search-selection.js |
| filterHistory | 28552 | 27 | — | 0400-history-search-selection.js |
| openHistSelect | 28598 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28619 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28631 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28644 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28657 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28658 | 28 | — | 0400-history-search-selection.js |
| selKey | 28691 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28692 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28716 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28741 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28749 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28778 | 6 | — | 0400-history-search-selection.js |
| sameUnit | 28785 | 12 | — | 0400-history-search-selection.js |
| numbersOf | 28799 | 15 | — | 0400-history-search-selection.js |
| selMore | 28814 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 28887 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28892 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 28904 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 28905 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 28921 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 28930 | 24 | — | 0400-history-search-selection.js |

### the wide history (2.4.0, K-4, D-236)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| wideBackBtn | 28964 | 1 | — | 0405-wide-history.js |
| openHistWide | 28972 | 17 | histWide | 0405-wide-history.js |
| closeHistWide | 28990 | 19 | histPinned, histWide | 0405-wide-history.js |
| wideHint | 29010 | 6 | — | 0405-wide-history.js |
| dayNo | 29020 | 1 | — | 0405-wide-history.js |
| dayText | 29021 | 11 | — | 0405-wide-history.js |
| markDays | 29033 | 26 | — | 0405-wide-history.js |
| wideLook | 29061 | 13 | — | 0405-wide-history.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 29082 | 12 | — | 0410-memory-keys.js |
| memDecimal | 29096 | 7 | — | 0410-memory-keys.js |
| showMemory | 29103 | 12 | — | 0410-memory-keys.js |
| memOp | 29121 | 19 | memory | 0410-memory-keys.js |
| unitNow | 29141 | 1 | — | 0410-memory-keys.js |
| memRecall | 29150 | 3 | — | 0410-memory-keys.js |
| memAdd | 29155 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_231 | 29225 | 15 | — | 0420-what-is-new.js |
| NEWS_23 | 29240 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 29257 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 29262 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 29279 | 9 | — | 0420-what-is-new.js |
| newsOlder | 29289 | 5 | — | 0420-what-is-new.js |
| CARDS | 29296 | 7 | — | 0420-what-is-new.js |
| tryTextbook | 29304 | 5 | — | 0420-what-is-new.js |
| closeNews | 29311 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 29312 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 29356 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 29379 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 29380 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 29383 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 29394 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 29396 | 4 | — | 0430-display-digits-per-screen.js |
| deviceRegion | 29424 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 29430 | 7 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 29438 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 29443 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 29452 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 29502 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 29504 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 29520 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 29530 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 29540 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 29548 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 29550 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 29571 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 29593 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 29611 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 29620 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 29637 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 29640 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 29646 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 29655 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 29665 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 29676 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29701 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29705 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29712 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29733 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29734 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29748 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29754 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29760 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29775 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29879 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29886 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 29914 | 4 | — | 0440-everyday-calculations.js |
| readBox | 29920 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 29929 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 29936 | 4 | — | 0440-everyday-calculations.js |
| monthsOf | 29943 | 1 | — | 0440-everyday-calculations.js |
| decOf | 29949 | 3 | — | 0440-everyday-calculations.js |
| decShown | 29954 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 29959 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 29960 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 29961 | 7 | — | 0440-everyday-calculations.js |
| numBox | 29970 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 29975 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 29986 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 29993 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 30017 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 30020 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 30037 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 30068 | 1 | — | 0440-everyday-calculations.js |
| taxRates | 30078 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 30083 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 30086 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 30089 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 30093 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 30104 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 30123 | 220 | — | 0440-everyday-calculations.js |
| showTable | 30345 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 30362 | 1 | — | 0440-everyday-calculations.js |
| csvText | 30364 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 30372 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 30376 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 30383 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 30392 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 30399 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 30406 | 14 | — | 0440-everyday-calculations.js |
| ROUNDING | 30429 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 30430 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 30434 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 30446 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 30460 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 30522 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 30555 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 30642 | 13 | — | 0440-everyday-calculations.js |
| moneyExamples | 30659 | 4 | — | 0440-everyday-calculations.js |
| amountSaid | 30664 | 6 | — | 0440-everyday-calculations.js |
| openSplitTool | 30670 | 33 | — | 0440-everyday-calculations.js |
| fxOf | 30708 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 30710 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30712 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30715 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30722 | 1 | — | 0440-everyday-calculations.js |
| grown | 30725 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30727 | 77 | — | 0440-everyday-calculations.js |
| yearLabel | 30807 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30809 | 34 | — | 0440-everyday-calculations.js |
| investLine | 30849 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 30856 | 1 | — | 0445-everyday-calculations-2.js |
| money | 30858 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 30859 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 30861 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 30861 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 30863 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 30865 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 30868 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 30872 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 30872 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 30874 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 30875 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 30876 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 30878 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 30880 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 30893 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 30897 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 30898 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 30902 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 30961 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 30971 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 30981 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 31079 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 31153 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 31202 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 31279 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 31323 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 31333 | 56 | — | 0445-everyday-calculations-2.js |
| eraOf | 31393 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 31400 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 31402 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 31422 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 31423 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 31424 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 31426 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 31429 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 31430 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 31476 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 31491 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 31495 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 31501 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 31507 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 31554 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 31570 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 31572 | 5 | — | 0460-statistics-1.js |
| statNum | 31578 | 12 | — | 0460-statistics-1.js |
| statNumAll | 31593 | 5 | — | 0460-statistics-1.js |
| statVal | 31602 | 4 | — | 0460-statistics-1.js |
| statPlain | 31614 | 3 | — | 0460-statistics-1.js |
| statTextTo | 31625 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 31637 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 31649 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 31662 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 31669 | 4 | — | 0460-statistics-1.js |
| statMedian | 31679 | 1 | — | 0460-statistics-1.js |
| statSum | 31683 | 5 | — | 0460-statistics-1.js |
| statOne | 31689 | 17 | — | 0460-statistics-1.js |
| allSame | 31709 | 1 | — | 0460-statistics-1.js |
| statLine | 31712 | 17 | — | 0460-statistics-1.js |
| statR2 | 31731 | 10 | — | 0460-statistics-1.js |
| statModels | 31742 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 31859 | 5 | — | 0460-statistics-1.js |
| noteAmount | 31873 | 1 | — | 0460-statistics-1.js |
| notePut | 31874 | 1 | — | 0460-statistics-1.js |
| noteSum | 31875 | 1 | — | 0460-statistics-1.js |
| cellPut | 31878 | 1 | — | 0460-statistics-1.js |
| cellSum | 31879 | 1 | — | 0460-statistics-1.js |
| noteExpand | 31880 | 21 | — | 0460-statistics-1.js |
| slipKey | 31929 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 31931 | 155 | — | 0460-statistics-1.js |
| importDecode | 32103 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 32121 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 32142 | 7 | — | 0460-statistics-1.js |
| importParse | 32150 | 33 | — | 0460-statistics-1.js |
| importFailText | 32183 | 12 | — | 0460-statistics-1.js |
| messageSheet | 32197 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 32212 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 32288 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 32312 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 32318 | 2 | — | 0460-statistics-1.js |
| noteWord | 32322 | 1 | — | 0460-statistics-1.js |
| noteUses | 32324 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 32338 | 708 | statImport | 0460-statistics-1.js |
| statLgamma | 33051 | 9 | — | 0470-statistics-2.js |
| DISTS | 33061 | 7 | — | 0470-statistics-2.js |
| distCheck | 33070 | 7 | — | 0470-statistics-2.js |
| distPdf | 33078 | 14 | — | 0470-statistics-2.js |
| distMoments | 33113 | 7 | — | 0470-statistics-2.js |
| distRange | 33120 | 8 | — | 0470-statistics-2.js |
| distExpr | 33134 | 14 | — | 0470-statistics-2.js |
| chisqQuantile | 33149 | 12 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 33169 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 33212 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 33240 | 15 | — | 0470-statistics-2.js |
| niceTicks | 33256 | 8 | — | 0470-statistics-2.js |
| tickNum | 33264 | 1 | — | 0470-statistics-2.js |
| binStep | 33268 | 10 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 33279 | 1 | — | 0470-statistics-2.js |
| fitLocked | 33281 | 1 | — | 0470-statistics-2.js |
| statsNow | 33287 | 1 | — | 0470-statistics-2.js |
| statsWith | 33294 | 7 | — | 0470-statistics-2.js |
| statOneDec | 33306 | 20 | — | 0470-statistics-2.js |
| statSqrt | 33329 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 33343 | 750 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 34097 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 34103 | 5 | — | 0470-statistics-2.js |
| unitKind | 34121 | 1 | — | 0470-statistics-2.js |
| convUnits | 34124 | 1 | — | 0470-statistics-2.js |
| unitShort | 34126 | 1 | — | 0470-statistics-2.js |
| unitName | 34128 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 34130 | 1 | — | 0470-statistics-2.js |
| unitKindName | 34131 | 1 | — | 0470-statistics-2.js |
| unitGroup | 34133 | 1 | — | 0470-statistics-2.js |
| unitBeside | 34135 | 4 | — | 0470-statistics-2.js |
| plainText | 34145 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 34147 | 6 | — | 0470-statistics-2.js |
| currencySign | 34154 | 6 | — | 0470-statistics-2.js |
| currencyOtherSigns | 34161 | 5 | — | 0470-statistics-2.js |
| unitFlag | 34167 | 1 | — | 0470-statistics-2.js |
| usualUnits | 34169 | 2 | — | 0470-statistics-2.js |
| lastUnits | 34172 | 1 | — | 0470-statistics-2.js |
| unitParts | 34174 | 13 | — | 0470-statistics-2.js |
| unitWords | 34188 | 1 | — | 0470-statistics-2.js |
| unitFind | 34190 | 21 | — | 0470-statistics-2.js |
| pickUnit | 34212 | 33 | — | 0470-statistics-2.js |
| openConverter | 34247 | 5 | — | 0470-statistics-2.js |
| convertPane | 34259 | 6 | — | 0470-statistics-2.js |
| buildConverter | 34266 | 258 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolMatches | 34728 | 6 | — | 0480-tools-1.js |
| toolTexts | 34739 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 34752 | 1 | — | 0480-tools-1.js |
| loadIT0 | 34761 | 4 | — | 0480-tools-1.js |
| toolMoment | 34770 | 1 | — | 0480-tools-1.js |
| toolCopy | 34771 | 1 | — | 0480-tools-1.js |
| toolKeep | 34772 | 1 | — | 0480-tools-1.js |
| toolMemo | 34774 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 34775 | 1 | — | 0480-tools-1.js |
| itApi | 34776 | 8 | — | 0480-tools-1.js |
| loadCAD | 34785 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 34791 | 4 | — | 0480-tools-1.js |
| cadApi | 34795 | 12 | — | 0480-tools-1.js |
| openCAD | 34807 | 4 | — | 0480-tools-1.js |
| pickCad | 34813 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 34838 | 8 | — | 0480-tools-1.js |
| cadArrived | 34846 | 26 | — | 0480-tools-1.js |
| loadAR | 34873 | 1 | — | 0480-tools-1.js |
| loadAR0 | 34876 | 4 | — | 0480-tools-1.js |
| arApi | 34882 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 34889 | 3 | — | 0480-tools-1.js |
| loadTech | 34895 | 4 | — | 0480-tools-1.js |
| jsonOf | 34899 | 1 | — | 0480-tools-1.js |
| techApi | 34900 | 23 | — | 0480-tools-1.js |
| openTech | 34923 | 3 | — | 0480-tools-1.js |
| openToolLine | 34927 | 1 | — | 0480-tools-1.js |
| itKindOf | 34932 | 17 | — | 0480-tools-1.js |
| itWork | 34949 | 4 | — | 0480-tools-1.js |
| itPreview | 34954 | 8 | — | 0480-tools-1.js |
| itCommit | 34963 | 13 | — | 0480-tools-1.js |
| updateItBand | 34979 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 34995 | 3 | — | 0480-tools-1.js |
| useTool | 34998 | 12 | — | 0480-tools-1.js |
| toolRow | 35010 | 5 | — | 0480-tools-1.js |
| openTools | 35016 | 59 | — | 0480-tools-1.js |
| PH_CATS | 35084 | 2 | — | 0480-tools-1.js |
| PV | 35087 | 23 | — | 0480-tools-1.js |
| PHYS | 35112 | 146 | — | 0480-tools-1.js |
| typedSig | 35260 | 8 | — | 0480-tools-1.js |
| sigRound | 35272 | 17 | — | 0480-tools-1.js |
| unitShow | 35290 | 1 | — | 0480-tools-1.js |
| supNum | 35291 | 1 | — | 0480-tools-1.js |
| unitDim | 35294 | 8 | — | 0480-tools-1.js |
| closedExpr | 35305 | 1 | — | 0480-tools-1.js |
| physValue | 35306 | 16 | — | 0480-tools-1.js |
| physParse | 35323 | 6 | — | 0480-tools-1.js |
| physAsk | 35342 | 1 | — | 0480-tools-1.js |
| physGate | 35344 | 21 | — | 0480-tools-1.js |
| physSolve | 35365 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 35417 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 35614 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 35615 | 1 | — | 0480-tools-1.js |
| prRng | 35618 | 5 | — | 0480-tools-1.js |
| prGcd | 35623 | 1 | — | 0480-tools-1.js |
| prQ | 35624 | 1 | — | 0480-tools-1.js |
| prQtext | 35625 | 1 | — | 0480-tools-1.js |
| prPoly | 35628 | 9 | — | 0480-tools-1.js |
| prMake | 35638 | 75 | — | 0480-tools-1.js |
| prSteps | 35714 | 1 | — | 0480-tools-1.js |
| prAsk | 35715 | 6 | — | 0480-tools-1.js |
| prAnswer | 35722 | 8 | — | 0480-tools-1.js |
| prParts | 35731 | 7 | — | 0480-tools-1.js |
| prJudge | 35739 | 23 | — | 0480-tools-1.js |
| prHint | 35763 | 11 | — | 0480-tools-1.js |
| prRedo | 35774 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 35775 | 1 | — | 0480-tools-1.js |
| prRedoDel | 35776 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 35780 | 2 | — | 0480-tools-1.js |
| prIsIT | 35782 | 1 | — | 0480-tools-1.js |
| prSub | 35783 | 1 | — | 0480-tools-1.js |
| prGroup4 | 35784 | 1 | — | 0480-tools-1.js |
| prMakeIT | 35785 | 76 | — | 0480-tools-1.js |
| prAskIT | 35861 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 35887 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 35899 | 18 | — | 0480-tools-1.js |
| prHintIT | 35918 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 35946 | 32 | — | 0480-tools-1.js |
| itGoName | 36094 | 6 | — | 0490-tools-2.js |
| itGo | 36100 | 4 | — | 0490-tools-2.js |
| itIndexInto | 36105 | 23 | — | 0490-tools-2.js |
| openITIndex | 36128 | 12 | — | 0490-tools-2.js |
| prPrintPage | 36142 | 13 | — | 0490-tools-2.js |
| prPrint | 36155 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 36165 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 36275 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 36359 | 1 | — | 0490-tools-2.js |
| cardOf | 36368 | 1 | — | 0490-tools-2.js |
| levelName | 36369 | 1 | — | 0490-tools-2.js |
| openLearn | 36370 | 31 | — | 0490-tools-2.js |
| cardGraph | 36402 | 37 | — | 0490-tools-2.js |
| cardExample | 36443 | 18 | — | 0490-tools-2.js |
| cardSection | 36461 | 1 | — | 0490-tools-2.js |
| symLearned | 36478 | 1 | — | 0490-tools-2.js |
| symDictInto | 36479 | 25 | — | 0490-tools-2.js |
| symExample | 36508 | 7 | — | 0490-tools-2.js |
| symSlider | 36516 | 28 | — | 0490-tools-2.js |
| openSymCard | 36545 | 25 | — | 0490-tools-2.js |
| openSymPractice | 36572 | 33 | — | 0490-tools-2.js |
| openCard | 36606 | 35 | — | 0490-tools-2.js |
| autoArgs | 36642 | 1 | — | 0490-tools-2.js |
| openAutoCard | 36643 | 27 | — | 0490-tools-2.js |
| keyWhere | 36674 | 8 | — | 0490-tools-2.js |
| howShown | 36682 | 1 | — | 0490-tools-2.js |
| howGo | 36683 | 1 | — | 0490-tools-2.js |
| howRow | 36684 | 9 | — | 0490-tools-2.js |
| cardForLine | 36694 | 24 | — | 0490-tools-2.js |
| cardKeys | 36719 | 1 | — | 0490-tools-2.js |
| cardHow | 36724 | 7 | — | 0490-tools-2.js |
| lsE | 36732 | 1 | — | 0490-tools-2.js |
| lsS | 36733 | 1 | — | 0490-tools-2.js |
| ownText | 36735 | 1 | — | 0490-tools-2.js |
| lessonFill | 36746 | 10 | — | 0490-tools-2.js |
| prHow | 36758 | 1 | — | 0490-tools-2.js |
| unitSheet | 36761 | 10 | — | 0490-tools-2.js |
| newestLine | 36774 | 1 | — | 0490-tools-2.js |
| openToolId | 36775 | 1 | — | 0490-tools-2.js |
| open3dTry | 36777 | 7 | — | 0490-tools-2.js |
| needLine | 36784 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 36785 | 36 | — | 0490-tools-2.js |
| openAppCard | 36821 | 9 | — | 0490-tools-2.js |
| ownFormulas | 36840 | 4 | — | 0490-tools-2.js |
| openAreaTool | 36845 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 36853 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 36865 | 8 | — | 0500-lists.js |
| openLists | 36873 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 36897 | 2 | — | 0510-result-actions.js |
| copyActs | 36899 | 1 | — | 0510-result-actions.js |
| valueSheet | 36900 | 6 | — | 0510-result-actions.js |
| resultSheet | 36914 | 11 | — | 0510-result-actions.js |
| shownToEngine | 36927 | 7 | — | 0510-result-actions.js |
| keepResult | 36942 | 8 | — | 0510-result-actions.js |
| keepResultLine | 36952 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 37128 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 37336 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 37378 | 1 | — | 0520-settings.js |
| updateChips | 37379 | 12 | — | 0520-settings.js |
| fitBar | 37399 | 6 | — | 0520-settings.js |
| fitEntry | 37424 | 31 | — | 0520-settings.js |
| fieldInSight | 37457 | 6 | — | 0520-settings.js |
| setPrecisionNow | 37467 | 10 | — | 0520-settings.js |
| precisionOther | 37478 | 6 | — | 0520-settings.js |
| cycle | 37484 | 7 | — | 0520-settings.js |
| quickNow | 37495 | 1 | — | 0520-settings.js |
| quickSheet | 37496 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 37518 | 6 | — | 0520-settings.js |
| saveSettings | 37529 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 37547 | 5 | — | 0530-about.js |
| shareApp | 37553 | 6 | — | 0530-about.js |
| sendFeedback | 37561 | 9 | — | 0530-about.js |
| openAbout | 37570 | 53 | — | 0530-about.js |
| loadLicenses | 37624 | 10 | — | 0530-about.js |
| openLicenses | 37634 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 37663 | 1 | — | 0540-pro.js |
| proPrompt | 37669 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 37706 | 5 | — | 0540-pro.js |
| openTerms | 37714 | 1 | — | 0540-pro.js |
| cautionLine | 37720 | 4 | — | 0540-pro.js |
| joinSentences | 37725 | 4 | — | 0540-pro.js |
| PRO_FIXED | 37730 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 37742 | 1 | — | 0540-pro.js |
| PRO_LINE | 37744 | 24 | — | 0540-pro.js |
| PRO_INFO | 37769 | 32 | — | 0540-pro.js |
| proFeatures | 37805 | 7 | — | 0540-pro.js |
| proIco | 37835 | 6 | — | 0540-pro.js |
| freeFeatures | 37842 | 6 | — | 0540-pro.js |
| openPro | 37848 | 7 | — | 0540-pro.js |
| proStrip | 37859 | 18 | — | 0540-pro.js |
| fillPro | 37877 | 78 | — | 0540-pro.js |
| buyPro | 37955 | 4 | — | 0540-pro.js |
| restorePro | 37959 | 5 | — | 0540-pro.js |
| proChanged | 37965 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 37981 | 30 | — | 0550-export.js |
| plainNumber | 38016 | 4 | — | 0550-export.js |
| clearHistImport | 38028 | 4 | histImport | 0550-export.js |
| importHistory | 38032 | 6 | histImport | 0550-export.js |
| csvContext | 38053 | 6 | — | 0550-export.js |
| readContext | 38059 | 13 | — | 0550-export.js |
| mapSnapshot | 38072 | 1 | — | 0550-export.js |
| fitFormOk | 38077 | 1 | — | 0550-export.js |
| histArith | 38078 | 1 | — | 0550-export.js |
| histValueOk | 38079 | 1 | — | 0550-export.js |
| saysExact | 38082 | 1 | — | 0550-export.js |
| keptValueOk | 38083 | 1 | — | 0550-export.js |
| histDec | 38091 | 1 | — | 0550-export.js |
| histKindCell | 38099 | 1 | — | 0550-export.js |
| histValueCell | 38107 | 1 | — | 0550-export.js |
| histSolFits | 38110 | 9 | — | 0550-export.js |
| histValueFits | 38122 | 21 | — | 0550-export.js |
| histToolFromFile | 38147 | 15 | — | 0550-export.js |
| exprForm | 38166 | 1 | — | 0550-export.js |
| histKeyExpr | 38167 | 1 | — | 0550-export.js |
| histFromComma | 38169 | 7 | — | 0550-export.js |
| histFromFile | 38180 | 6 | — | 0550-export.js |
| histExprFromFile | 38189 | 4 | — | 0550-export.js |
| histMinute | 38195 | 1 | — | 0550-export.js |
| histFileSame | 38208 | 23 | — | 0550-export.js |
| histAnswerKey | 38234 | 6 | — | 0550-export.js |
| histSameLine | 38243 | 2 | — | 0550-export.js |
| renumberRead | 38249 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 38264 | 6 | — | 0550-export.js |
| parseHistoryFile | 38271 | 98 | — | 0550-export.js |
| histCsvKey | 38394 | 1 | — | 0550-export.js |
| readHistoryFile | 38403 | 85 | histPinned | 0550-export.js |
| historyFileText | 38492 | 1 | — | 0550-export.js |
| exportHistory | 38495 | 18 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 38519 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 38524 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 38532 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 38542 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 38548 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 38557 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 38575 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 38605 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 38628 | 7 | — | 0560-quick-ways-into-the.js |
| saveText | 38640 | 11 | savingWhat | 0560-quick-ways-into-the.js |
| fileSaved | 38651 | 15 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 38692 | 7 | — | 0570-back-pause.js |
| resetKeys | 38703 | 5 | — | 0570-back-pause.js |
| resetSheet | 38708 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 38733 | 12 | — | 0570-back-pause.js |
| undoReady | 38747 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 38751 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 38753 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 38756 | 7 | — | 0570-back-pause.js |
| resetAll | 38763 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 38793 | 5 | — | 0570-back-pause.js |
| putBackDefs | 38802 | 23 | — | 0570-back-pause.js |
| defsOf | 38825 | 1 | — | 0570-back-pause.js |
| namesGone | 38827 | 10 | — | 0570-back-pause.js |
| putBackLater | 38840 | 7 | — | 0570-back-pause.js |
| lostSheet | 38849 | 10 | — | 0570-back-pause.js |
| resetUndo | 38859 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 38920 | 7 | — | 0570-back-pause.js |
| backupPartOf | 38929 | 4 | — | 0570-back-pause.js |
| plainObj | 38933 | 1 | — | 0570-back-pause.js |
| keptInner | 38935 | 1 | — | 0570-back-pause.js |
| nameOk | 38937 | 1 | — | 0570-back-pause.js |
| textOk | 38938 | 1 | — | 0570-back-pause.js |
| defVarOk | 38939 | 1 | — | 0570-back-pause.js |
| defFuncOk | 38940 | 1 | — | 0570-back-pause.js |
| symIdsOk | 38943 | 2 | — | 0570-back-pause.js |
| backupValue | 38946 | 57 | — | 0570-back-pause.js |
| backupCheck | 39006 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 39055 | 4 | — | 0570-back-pause.js |
| utf8Size | 39080 | 10 | — | 0570-back-pause.js |
| megabytes | 39090 | 1 | — | 0570-back-pause.js |
| groupedInt | 39091 | 1 | — | 0570-back-pause.js |
| backupOver | 39093 | 35 | — | 0570-back-pause.js |
| backupData | 39129 | 24 | — | 0570-back-pause.js |
| backupExport | 39153 | 31 | — | 0570-back-pause.js |
| backupSaved | 39185 | 12 | — | 0570-back-pause.js |
| backupImportPick | 39199 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 39217 | 13 | — | 0570-back-pause.js |
| backupArrived | 39231 | 7 | — | 0570-back-pause.js |
| backupSheet | 39239 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 39269 | 1 | — | 0570-back-pause.js |
| defineEach | 39271 | 13 | — | 0570-back-pause.js |
| backupApply | 39284 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 39335 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 39336 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 39369 | 3 | — | 0580-boot.js |
| activeSkin | 39372 | 1 | — | 0580-boot.js |
| skinFace | 39374 | 6 | — | 0580-boot.js |
| openSettingAt | 39381 | 8 | — | 0580-boot.js |
| openThemes | 39390 | 5 | — | 0580-boot.js |
| closeSkinTip | 39400 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 39401 | 21 | skinTip | 0580-boot.js |
| tellBars | 39425 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 39435 | 7 | — | 0580-boot.js |
| addKeyHint | 39443 | 4 | — | 0580-boot.js |
| syncKeyHints | 39447 | 6 | — | 0580-boot.js |
| fitKeyHints | 39455 | 13 | — | 0580-boot.js |
| applyTheme | 39469 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 39500 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 39525 | 18 | — | 0580-boot.js |
| chooseLanguage | 39546 | 5 | — | 0580-boot.js |
| langAutoLabel | 39552 | 5 | — | 0580-boot.js |
| langAutoNote | 39557 | 1 | — | 0580-boot.js |
| setLanguage | 39558 | 27 | — | 0580-boot.js |
| laterScript | 39614 | 23 | — | 0580-boot.js |
| holdTaps | 39639 | 18 | — | 0580-boot.js |
| readKatex | 39658 | 19 | — | 0580-boot.js |
| wordsMoved | 39681 | 7 | — | 0580-boot.js |
| afterStart | 39688 | 1 | — | 0580-boot.js |
| boot | 39689 | 36 | — | 0580-boot.js |
| startEngine | 39727 | 1 | engineTry | 0580-boot.js |
| tryEngine | 39729 | 47 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
| bootInTwo | 39776 | 7 | — | 0580-boot.js |
