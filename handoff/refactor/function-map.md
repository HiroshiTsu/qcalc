# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 40,053、ページの関数の一番上の関数 1,843、共有の変数（let）119。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 25123 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 33500 | 752 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 32495 | 708 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 26558 | 534 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5981 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 34425 | 260 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| modelOverlay | 24867 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 28013 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 30241 | 239 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 15147 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 37357 | 209 | settings | 0520-settings.js |
| curveSolidShape | 18573 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 27228 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23952 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9979 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 21256 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 35585 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22945 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 22028 | 172 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18796 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 12518 | 161 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| liquidMesh | 23744 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 32088 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 28454 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 19360 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 35276 | 146 | tools | 0480-tools-1.js |
| revShells | 18052 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 18316 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5279 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15867 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12688 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| editTarget | 2911 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| histPinned | 1955 | 7 | 9 | addToolLine, commitWork, keepResultLine, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| histNo | 1776 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11720 | 39 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1962 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2472 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 28635 | 5 | 3 | autoUpdateRates, openRates, tryEngine |
| olderLeft | 9106 | 4 | 3 | commitWork, drawOlder, renderHistory |
| selLast | 28774 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 32367 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1959 | 63 | 2 | keepLine, releaseKept |
| histSel | 1936 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1964 | 8 | 2 | liveCell, liveCellOff |
| page | 2240 | 8 | 2 | setPage, settingsChanged |
| sugData | 13878 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1938 | 5 | 2 | memAdd, memOp |
| backupTip | 39576 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1936 | 4 | 2 | closeNews, showNews |
| fromBand | 1965 | 4 | 2 | hideFromBand, showFromBand |
| committing | 5903 | 4 | 2 | commit, commitWork |
| stopping | 5903 | 4 | 2 | commit, commitWork |
| ansLater | 584 | 3 | 2 | ansAgain, ansBack |
| skinTip | 39641 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 352 | 2 | 2 | hideToast, toast |
| liveComposing | 1964 | 2 | 2 | liveCell, liveCellOff |
| refitT | 917 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 1003 | 1 | 2 | openSettings, saveSettings |
| previewAgain | 3721 | 1 | 2 | runPreview, stopPreview |
| commitWaiting | 5903 | 1 | 2 | commitWork, tryEngine |
| nextOpts | 13199 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13878 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 38257 | 1 | 2 | clearHistImport, importHistory |
| savingWhat | 38881 | 1 | 2 | fileSaved, saveText |
| S | 966 | 80 | 1 | openSettings |
| NF | 1035 | 46 | 1 | applyNumFmt |
| commaMode | 1035 | 32 | 1 | applyNumFmt |
| engineReady | 3721 | 13 | 1 | tryEngine |
| ansNos | 1794 | 10 | 1 | setAnsNos |
| PRO | 1334 | 6 | 1 | proChanged |
| dualKeys | 2472 | 6 | 1 | applyDualKeys |
| rpnKeys | 2427 | 5 | 1 | buildKeypad |
| digitsSeen | 29650 | 4 | 1 | digitsMark |
| histQuery | 1936 | 3 | 1 | closeHistSearch |
| histReveal | 1968 | 3 | 1 | revealHistLine |
| histTouching | 1978 | 3 | 1 | histTouchEnd |
| pinch | 2089 | 3 | 1 | bindPinch |
| engineName | 37769 | 3 | 1 | tryEngine |
| ansFromPage | 594 | 2 | 1 | setAnsFromPage |
| progEl | 2586 | 2 | 1 | progBand |
| rpnEl | 2786 | 2 | 1 | rpnPaint |
| previewTimer | 3721 | 2 | 1 | exprChanged |
| busyTimer | 5903 | 2 | 1 | commitWork |
| flashTimer | 6274 | 2 | 1 | flashRecorded |
| iRad | 16282 | 2 | 1 | computeCurveSolid |
| engineError | 37769 | 2 | 1 | tryEngine |
| heldTimer | 383 | 1 | 1 | heldNote |
| fitScales | 917 | 1 | 1 | applyTextSize |
| tapRef | 1962 | 1 | 1 | insertResult |
| liveRes | 1963 | 1 | 1 | showPreview |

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
| histTouchEnd | 2063 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 2069 | 5 | — | 0080-elements-1.js |
| pinchBusy | 2090 | 1 | — | 0080-elements-1.js |
| pinchApply | 2093 | 9 | — | 0080-elements-1.js |
| freezeLong | 2106 | 9 | — | 0080-elements-1.js |
| thawLong | 2115 | 1 | — | 0080-elements-1.js |
| bindPinch | 2116 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 2226 | 1 | — | 0080-elements-1.js |
| makeKey | 2265 | 49 | — | 0080-elements-1.js |
| bindPress | 2317 | 25 | — | 0080-elements-1.js |
| openVarPop | 2345 | 13 | — | 0080-elements-1.js |
| placeVarPop | 2358 | 6 | — | 0080-elements-1.js |
| closeVarPop | 2364 | 1 | — | 0080-elements-1.js |
| symPage | 2368 | 23 | — | 0080-elements-1.js |
| symFindKey | 2393 | 1 | — | 0080-elements-1.js |
| openSymFind | 2394 | 14 | — | 0080-elements-1.js |
| symFields | 2410 | 13 | — | 0080-elements-1.js |
| buildKeypad | 2428 | 40 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2474 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2497 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2498 | 12 | — | 0080-elements-1.js |
| setPage | 2510 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2523 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2536 | 9 | — | 0080-elements-1.js |
| progOn | 2556 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2557 | 4 | — | 0080-elements-1.js |
| progType | 2562 | 7 | — | 0080-elements-1.js |
| progInt | 2570 | 5 | — | 0080-elements-1.js |
| progParts | 2575 | 11 | — | 0080-elements-1.js |
| progBand | 2587 | 10 | progEl | 0080-elements-1.js |
| progSave | 2597 | 1 | — | 0080-elements-1.js |
| rpnClean | 2613 | 10 | — | 0080-elements-1.js |
| rpnItem | 2624 | 8 | — | 0080-elements-1.js |
| rpnLine | 2633 | 1 | — | 0080-elements-1.js |
| rpnFill | 2635 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2642 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2649 | 1 | — | 0080-elements-1.js |
| rpnSave | 2651 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2652 | 1 | — | 0080-elements-1.js |
| rpnKey | 2656 | 7 | — | 0080-elements-1.js |
| rpnArg | 2666 | 14 | — | 0080-elements-1.js |
| rpnWork | 2683 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2693 | 1 | — | 0080-elements-1.js |
| rpnTake | 2694 | 16 | — | 0080-elements-1.js |
| rpnOp | 2710 | 25 | — | 0080-elements-1.js |
| rpnEnter | 2735 | 11 | — | 0080-elements-1.js |
| rpnSwap | 2746 | 11 | — | 0080-elements-1.js |
| rpnDrop | 2757 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2763 | 7 | — | 0080-elements-1.js |
| rpnShown | 2774 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2787 | 29 | rpnEl | 0080-elements-1.js |
| fitRpn | 2816 | 1 | — | 0080-elements-1.js |
| openProgKeys | 2819 | 6 | — | 0080-elements-1.js |
| progRefresh | 2826 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2831 | 37 | — | 0080-elements-1.js |
| stepArrow | 2871 | 1 | — | 0080-elements-1.js |
| setExpr | 2903 | 5 | — | 0080-elements-1.js |
| nfOpts | 2912 | 1 | — | 0080-elements-1.js |
| tgt | 2916 | 1 | — | 0080-elements-1.js |
| boxed | 2916 | 1 | — | 0080-elements-1.js |
| targetChanged | 2919 | 1 | — | 0080-elements-1.js |
| boxSelected | 2921 | 1 | — | 0080-elements-1.js |
| stepOver | 2923 | 1 | — | 0080-elements-1.js |
| insert | 2924 | 41 | — | 0080-elements-1.js |
| naturalKey | 2970 | 17 | — | 0080-elements-1.js |
| naturalMove | 2989 | 11 | — | 0080-elements-1.js |
| mlOn | 3008 | 1 | — | 0080-elements-1.js |
| mlSetup | 3018 | 31 | — | 0080-elements-1.js |
| mlTakeFocus | 3049 | 1 | — | 0080-elements-1.js |
| mlDrawn | 3051 | 1 | — | 0080-elements-1.js |
| mlFromField | 3055 | 23 | — | 0080-elements-1.js |
| mlPlain | 3078 | 5 | — | 0080-elements-1.js |
| mlChanged | 3085 | 9 | — | 0080-elements-1.js |
| mlText | 3094 | 1 | — | 0080-elements-1.js |
| mlKeyboard | 3095 | 2 | — | 0080-elements-1.js |
| mlWords | 3098 | 5 | — | 0080-elements-1.js |
| mlInsert | 3104 | 15 | — | 0080-elements-1.js |
| mlAction | 3120 | 8 | — | 0080-elements-1.js |
| action | 3128 | 90 | — | 0080-elements-1.js |
| toggleKeyboard | 3219 | 13 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3333 | 14 | — | 0080-elements-1.js |
| autosize | 3347 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3369 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3376 | 15 | — | 0080-elements-1.js |
| revealX | 3391 | 15 | — | 0080-elements-1.js |
| fitKeyTabs | 3414 | 24 | — | 0085-key-tabs-fit.js |
| lowScreen | 3453 | 1 | — | 0085-key-tabs-fit.js |
| fitLowKeys | 3454 | 19 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3490 | 1 | — | 0086-key-modes.js |
| kmParen | 3492 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3498 | 5 | — | 0086-key-modes.js |
| kmBuild | 3503 | 12 | — | 0086-key-modes.js |
| firstModes | 3524 | 5 | — | 0086-key-modes.js |
| kmTitle | 3537 | 1 | — | 0086-key-modes.js |
| kmChoose | 3538 | 5 | — | 0086-key-modes.js |
| kmSet | 3543 | 5 | — | 0086-key-modes.js |
| kmSync | 3549 | 24 | — | 0086-key-modes.js |
| kmLeave | 3574 | 1 | — | 0086-key-modes.js |
| focusExpr | 3575 | 11 | — | 0090-elements-2.js |
| normalizeJa | 3589 | 10 | — | 0090-elements-2.js |
| normalizeExpr | 3609 | 9 | — | 0090-elements-2.js |
| givenRead | 3625 | 61 | — | 0090-elements-2.js |
| stopped | 3687 | 1 | — | 0090-elements-2.js |
| partOnly | 3689 | 14 | — | 0090-elements-2.js |
| leftOver | 3704 | 4 | — | 0090-elements-2.js |
| normalizeField | 3711 | 7 | — | 0090-elements-2.js |
| draftNow | 3723 | 1 | — | 0090-elements-2.js |
| syncTyping | 3764 | 1 | — | 0090-elements-2.js |
| widthsNow | 3769 | 1 | — | 0090-elements-2.js |
| exprChanged | 3772 | 22 | previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3796 | 1 | — | 0090-elements-2.js |
| asRead | 3797 | 1 | — | 0090-elements-2.js |
| treeProblem | 3820 | 30 | — | 0090-elements-2.js |
| isOpen | 3851 | 1 | — | 0090-elements-2.js |
| updateMathView | 3855 | 32 | — | 0090-elements-2.js |
| sameAsNotation | 3888 | 9 | — | 0090-elements-2.js |
| mathMarks | 3900 | 9 | — | 0090-elements-2.js |
| naturalSource | 3915 | 8 | — | 0090-elements-2.js |
| revealAt | 3923 | 10 | — | 0090-elements-2.js |
| revealIn | 3934 | 5 | — | 0090-elements-2.js |
| inputNotes | 3985 | 72 | — | 0090-elements-2.js |
| withNotes | 4059 | 10 | — | 0090-elements-2.js |
| previewFor | 4071 | 24 | — | 0090-elements-2.js |
| previewAnswer | 4096 | 9 | — | 0090-elements-2.js |
| previewRefs | 4108 | 9 | — | 0090-elements-2.js |
| stopPreview | 4119 | 1 | previewAgain | 0090-elements-2.js |
| runPreview | 4120 | 32 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 4159 | 17 | — | 0090-elements-2.js |
| resultOf | 4178 | 1 | — | 0090-elements-2.js |
| shownText | 4179 | 6 | — | 0090-elements-2.js |
| displayResult | 4185 | 7 | — | 0090-elements-2.js |
| typedAgain | 4196 | 5 | — | 0090-elements-2.js |
| copyResultText | 4201 | 5 | — | 0090-elements-2.js |
| latexOf | 4209 | 31 | — | 0090-elements-2.js |
| unitsTeX | 4243 | 20 | — | 0090-elements-2.js |
| ungroupText | 4265 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 4271 | 4 | — | 0090-elements-2.js |
| resultText | 4275 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4286 | 40 | — | 0090-elements-2.js |
| supText | 4339 | 1 | — | 0090-elements-2.js |
| topApprox | 4341 | 13 | — | 0090-elements-2.js |
| answerWords | 4357 | 6 | — | 0090-elements-2.js |
| LIST_SEP | 4365 | 1 | — | 0090-elements-2.js |
| solved | 4366 | 1 | — | 0090-elements-2.js |
| plainDecimal | 4369 | 1 | — | 0090-elements-2.js |
| resultLines | 4379 | 7 | — | 0090-elements-2.js |
| hasUnits | 4387 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4395 | 7 | — | 0090-elements-2.js |
| numberNodes | 4405 | 41 | — | 0090-elements-2.js |
| plainInto | 4447 | 14 | — | 0090-elements-2.js |
| groupText | 4467 | 14 | — | 0090-elements-2.js |
| mathWords | 4485 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4549 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4580 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4617 | 13 | — | 0090-elements-2.js |
| showResult | 4631 | 9 | — | 0090-elements-2.js |
| nearFit | 4640 | 12 | — | 0090-elements-2.js |
| showOnly | 4652 | 20 | — | 0090-elements-2.js |
| showReply | 4672 | 1 | — | 0090-elements-2.js |
| fitLines | 4675 | 37 | — | 0090-elements-2.js |
| isMathWord | 4715 | 1 | — | 0090-elements-2.js |
| mathResult | 4718 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4933 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4934 | 6 | — | 0090-elements-2.js |
| argName | 5020 | 8 | — | 0090-elements-2.js |
| argNames | 5028 | 1 | — | 0090-elements-2.js |
| kindText | 5029 | 7 | — | 0090-elements-2.js |
| lineMessage | 5039 | 1 | — | 0090-elements-2.js |
| localMessage | 5040 | 1 | — | 0090-elements-2.js |
| engineMessage | 5041 | 16 | — | 0090-elements-2.js |
| sayable | 5065 | 1 | — | 0090-elements-2.js |
| POLE | 5066 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 5067 | 1 | — | 0090-elements-2.js |
| typedCall | 5069 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 5073 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 5084 | 1 | — | 0100-giac-1.js |
| casKind | 5088 | 4 | — | 0100-giac-1.js |
| lateReply | 5092 | 1 | — | 0100-giac-1.js |
| casUnsolved | 5094 | 10 | — | 0100-giac-1.js |
| typedDecimal | 5107 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 5108 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 5118 | 7 | — | 0100-giac-1.js |
| casHint | 5126 | 13 | — | 0100-giac-1.js |
| casLoad | 5142 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 5146 | 9 | — | 0100-giac-1.js |
| casFailText | 5157 | 1 | — | 0100-giac-1.js |
| casPlain | 5164 | 1 | — | 0100-giac-1.js |
| casShownPlain | 5165 | 1 | — | 0100-giac-1.js |
| casPlainReply | 5170 | 6 | — | 0100-giac-1.js |
| casChecks | 5179 | 1 | — | 0100-giac-1.js |
| casSame | 5180 | 1 | — | 0100-giac-1.js |
| casClose | 5180 | 1 | — | 0100-giac-1.js |
| casBoolNum | 5181 | 1 | — | 0100-giac-1.js |
| casCheck | 5181 | 1 | — | 0100-giac-1.js |
| casPoleFail | 5188 | 26 | — | 0100-giac-1.js |
| casSidesFail | 5218 | 21 | — | 0100-giac-1.js |
| casAngled | 5244 | 1 | — | 0100-giac-1.js |
| giacPairExact | 5250 | 16 | — | 0100-giac-1.js |
| casSigned | 5269 | 9 | — | 0100-giac-1.js |
| casTry | 5279 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5427 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5450 | 65 | — | 0100-giac-1.js |
| whyNone | 5516 | 6 | — | 0100-giac-1.js |
| topArgs | 5523 | 10 | — | 0100-giac-1.js |
| orderNote | 5535 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5538 | 1 | — | 0100-giac-1.js |
| engineForm | 5539 | 1 | — | 0100-giac-1.js |
| exactAgain | 5550 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5561 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5599 | 15 | — | 0100-giac-1.js |
| quantityName | 5614 | 1 | — | 0100-giac-1.js |
| dimText | 5616 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5628 | 4 | — | 0100-giac-1.js |
| unitsNamed | 5638 | 11 | — | 0100-giac-1.js |
| targetOf | 5650 | 19 | — | 0100-giac-1.js |
| dimSum | 5670 | 1 | — | 0100-giac-1.js |
| powersOf | 5671 | 1 | — | 0100-giac-1.js |
| sourceOf | 5673 | 17 | — | 0100-giac-1.js |
| KIND_NAME | 5692 | 1 | — | 0100-giac-1.js |
| oneOfKinds | 5693 | 1 | — | 0100-giac-1.js |
| otherKind | 5694 | 1 | — | 0100-giac-1.js |
| nearKind | 5697 | 2 | — | 0100-giac-1.js |
| showUnitLine | 5755 | 25 | — | 0100-giac-1.js |
| showPreview | 5788 | 6 | liveRes | 0100-giac-1.js |
| squashExpr | 5798 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5799 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5800 | 39 | — | 0100-giac-1.js |
| inchHint | 5842 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5856 | 1 | — | 0100-giac-1.js |
| symbolNote | 5859 | 21 | — | 0100-giac-1.js |
| inNote | 5881 | 4 | — | 0100-giac-1.js |
| inchNote | 5885 | 10 | — | 0100-giac-1.js |
| cutMessage | 5896 | 6 | — | 0100-giac-1.js |
| STARTING | 5903 | 1 | — | 0100-giac-1.js |
| fieldEnd | 5918 | 1 | — | 0100-giac-1.js |
| fieldStep | 5919 | 1 | — | 0100-giac-1.js |
| later | 5920 | 1 | — | 0100-giac-1.js |
| waits | 5921 | 1 | — | 0100-giac-1.js |
| commit | 5942 | 17 | committing, stopping | 0100-giac-1.js |
| sayNote | 5961 | 5 | — | 0100-giac-1.js |
| unanswered | 5968 | 7 | — | 0100-giac-1.js |
| exactCame | 5978 | 3 | — | 0100-giac-1.js |
| commitWork | 5981 | 270 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 6266 | 1 | — | 0100-giac-1.js |
| keptStale | 6267 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 6271 | 1 | — | 0100-giac-1.js |
| flashRecorded | 6275 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 6286 | 11 | — | 0100-giac-1.js |
| keepLine | 6297 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 6338 | 20 | — | 0100-giac-1.js |
| releaseKept | 6360 | 32 | kept | 0100-giac-1.js |
| keptRoom | 6393 | 1 | — | 0100-giac-1.js |
| keptCut | 6400 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6451 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6476 | 15 | defCount | 0100-giac-1.js |
| saveArgs | 6509 | 16 | — | 0100-giac-1.js |
| definitionKept | 6527 | 23 | — | 0100-giac-1.js |
| definitionMade | 6550 | 11 | — | 0100-giac-1.js |
| setInput | 6561 | 13 | — | 0100-giac-1.js |
| hasAns | 6580 | 1 | — | 0110-giac-2.js |
| ansResolved | 6581 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6602 | 7 | — | 0110-giac-2.js |
| announce | 6634 | 7 | — | 0110-giac-2.js |
| formBoxes | 6667 | 1 | — | 0110-giac-2.js |
| cfRow | 6669 | 1 | — | 0110-giac-2.js |
| cfCol | 6670 | 1 | — | 0110-giac-2.js |
| cfOp | 6671 | 1 | — | 0110-giac-2.js |
| cfBig | 6672 | 1 | — | 0110-giac-2.js |
| cfT | 6673 | 1 | — | 0110-giac-2.js |
| cfLbl | 6674 | 1 | — | 0110-giac-2.js |
| textWidth | 6774 | 1 | — | 0110-giac-2.js |
| cfTeX | 6776 | 1 | — | 0110-giac-2.js |
| renderTeX | 6777 | 4 | — | 0110-giac-2.js |
| scanBox | 6785 | 11 | — | 0110-giac-2.js |
| boxText | 6797 | 5 | — | 0110-giac-2.js |
| asUnknown | 6805 | 5 | — | 0110-giac-2.js |
| formUnknown | 6813 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6815 | 9 | — | 0110-giac-2.js |
| formVar | 6825 | 5 | — | 0110-giac-2.js |
| formValue | 6830 | 10 | — | 0110-giac-2.js |
| eqNames | 6841 | 4 | — | 0110-giac-2.js |
| countEq | 6845 | 1 | — | 0110-giac-2.js |
| formProblems | 6847 | 36 | — | 0110-giac-2.js |
| formMissing | 6884 | 9 | — | 0110-giac-2.js |
| openForm | 6894 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 7017 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 7079 | 24 | — | 0110-giac-2.js |
| matrixLayout | 7103 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 7153 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 7157 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 7192 | 7 | — | 0110-giac-2.js |
| showCellPos | 7199 | 5 | — | 0110-giac-2.js |
| matrixExpr | 7204 | 27 | — | 0110-giac-2.js |
| equationsLayout | 7233 | 10 | — | 0110-giac-2.js |
| saveEqCells | 7243 | 1 | — | 0110-giac-2.js |
| buildEquations | 7244 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 7278 | 2 | — | 0110-giac-2.js |
| removeEquation | 7280 | 10 | — | 0110-giac-2.js |
| eqVarNames | 7291 | 6 | — | 0110-giac-2.js |
| eqSide | 7298 | 5 | — | 0110-giac-2.js |
| solveExpr | 7303 | 13 | — | 0110-giac-2.js |
| matrixProblem | 7317 | 4 | — | 0110-giac-2.js |
| closeForm | 7321 | 11 | editTarget | 0110-giac-2.js |
| formNext | 7333 | 4 | — | 0110-giac-2.js |
| focusBox | 7340 | 8 | editTarget | 0110-giac-2.js |
| formMove | 7349 | 11 | — | 0110-giac-2.js |
| formEnter | 7363 | 17 | — | 0110-giac-2.js |
| formChanged | 7380 | 68 | — | 0110-giac-2.js |
| revealResult | 7452 | 14 | — | 0110-giac-2.js |
| formInsert | 7467 | 16 | — | 0110-giac-2.js |
| formCalculate | 7483 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7516 | 8 | — | 0110-giac-2.js |
| formRestore | 7524 | 8 | — | 0110-giac-2.js |
| formRemember | 7533 | 19 | — | 0110-giac-2.js |
| keepDraft | 7555 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7560 | 5 | — | 0110-giac-2.js |
| formStep | 7566 | 14 | — | 0110-giac-2.js |
| formClear | 7580 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7591 | 23 | — | 0110-giac-2.js |
| matrixCells | 7615 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7625 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7638 | 8 | — | 0110-giac-2.js |
| tableIn | 7655 | 18 | — | 0110-giac-2.js |
| splitRow | 7673 | 1 | — | 0110-giac-2.js |
| pasteValue | 7689 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7697 | 10 | — | 0110-giac-2.js |
| pastedValues | 7708 | 7 | — | 0110-giac-2.js |
| pastedCells | 7716 | 8 | — | 0110-giac-2.js |
| pasteText | 7726 | 6 | — | 0110-giac-2.js |
| clipApi | 7735 | 1 | — | 0110-giac-2.js |
| clipShow | 7738 | 4 | — | 0110-giac-2.js |
| clipLook | 7742 | 8 | — | 0110-giac-2.js |
| clipPaste | 7750 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7763 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7832 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7841 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7870 | 27 | — | 0110-giac-2.js |
| parseBlock | 7898 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7912 | 21 | — | 0110-giac-2.js |
| formPaste | 7933 | 28 | — | 0110-giac-2.js |
| splitTop | 7963 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7974 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 8017 | 9 | — | 0110-giac-2.js |
| hasX | 8032 | 1 | — | 0110-giac-2.js |
| r6 | 8033 | 1 | — | 0110-giac-2.js |
| eqVars | 8034 | 4 | — | 0110-giac-2.js |
| formGraphable | 8038 | 19 | — | 0110-giac-2.js |
| resultNumbers | 8058 | 12 | — | 0110-giac-2.js |
| around | 8070 | 1 | — | 0110-giac-2.js |
| pairText | 8072 | 1 | — | 0110-giac-2.js |
| formGraph | 8073 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 8157 | 11 | — | 0120-giac-3.js |
| plotSystem | 8169 | 15 | — | 0120-giac-3.js |
| matrixRows | 8195 | 15 | — | 0120-giac-3.js |
| graphRoute | 8210 | 39 | — | 0120-giac-3.js |
| graphOf | 8249 | 23 | — | 0120-giac-3.js |
| graphLabel | 8273 | 2 | — | 0120-giac-3.js |
| plottable | 8280 | 3 | — | 0120-giac-3.js |
| lastNumberAt | 8292 | 4 | — | 0120-giac-3.js |
| lastNumRoom | 8309 | 5 | — | 0120-giac-3.js |
| updateNextBox | 8316 | 1 | — | 0120-giac-3.js |
| beforeClose | 8318 | 4 | — | 0120-giac-3.js |
| selectBox | 8324 | 17 | — | 0120-giac-3.js |
| firstPart | 8343 | 1 | — | 0120-giac-3.js |
| referenceParts | 8357 | 1 | — | 0120-giac-3.js |
| referenceText | 8358 | 1 | — | 0120-giac-3.js |
| replaceRefs | 8359 | 1 | — | 0120-giac-3.js |
| lineRefs | 8361 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 8362 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 8389 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8411 | 1 | — | 0120-giac-3.js |
| asValue | 8414 | 1 | — | 0120-giac-3.js |
| refsPut | 8416 | 23 | — | 0120-giac-3.js |
| putAns | 8445 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8456 | 1 | — | 0120-giac-3.js |
| isOwnName | 8467 | 1 | — | 0120-giac-3.js |
| ansApart | 8468 | 1 | — | 0120-giac-3.js |
| ansFixed | 8469 | 12 | — | 0120-giac-3.js |
| ansNot | 8481 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8495 | 1 | — | 0120-giac-3.js |
| hasConstant | 8528 | 4 | — | 0120-giac-3.js |
| madeFunction | 8533 | 1 | — | 0120-giac-3.js |
| rowValue | 8535 | 10 | — | 0120-giac-3.js |
| wrapValue | 8550 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8553 | 7 | — | 0120-giac-3.js |
| roundHowText | 8561 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8567 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8573 | 1 | — | 0120-giac-3.js |
| sureZeros | 8578 | 6 | — | 0120-giac-3.js |
| endsOf | 8585 | 4 | — | 0120-giac-3.js |
| endsOfEach | 8589 | 1 | — | 0120-giac-3.js |
| farFrom | 8591 | 8 | — | 0120-giac-3.js |
| halfUlp | 8600 | 1 | — | 0120-giac-3.js |
| keptValue | 8608 | 11 | — | 0120-giac-3.js |
| applyUnc | 8621 | 1 | — | 0120-giac-3.js |
| settlePM | 8626 | 1 | — | 0120-giac-3.js |
| settleUnc | 8631 | 24 | — | 0120-giac-3.js |
| pmRight | 8672 | 1 | — | 0120-giac-3.js |
| lossKind | 8673 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8688 | 1 | — | 0120-giac-3.js |
| lossFound | 8692 | 18 | — | 0120-giac-3.js |
| settleLoss | 8712 | 35 | — | 0120-giac-3.js |
| lossPreview | 8749 | 6 | — | 0120-giac-3.js |
| decParts | 8757 | 1 | — | 0120-giac-3.js |
| sigDigits | 8759 | 1 | — | 0120-giac-3.js |
| roundSig | 8761 | 1 | — | 0120-giac-3.js |
| decAgree | 8763 | 1 | — | 0120-giac-3.js |
| curPrecision | 8765 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8769 | 1 | — | 0120-giac-3.js |
| ansBack | 8785 | 9 | ansLater | 0120-giac-3.js |
| isSure | 8802 | 1 | — | 0120-giac-3.js |
| bigGet | 8808 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8811 | 1 | — | 0120-giac-3.js |
| bigTried | 8812 | 1 | — | 0120-giac-3.js |
| hpGet | 8813 | 1 | — | 0120-giac-3.js |
| selUnc | 8817 | 5 | — | 0120-giac-3.js |
| lineUsable | 8823 | 1 | — | 0120-giac-3.js |
| refApprox | 8825 | 7 | — | 0120-giac-3.js |
| refineRefs | 8836 | 36 | — | 0120-giac-3.js |
| askExact | 8882 | 8 | — | 0120-giac-3.js |
| askValue | 8890 | 14 | — | 0120-giac-3.js |
| sameAsShown | 8906 | 23 | — | 0120-giac-3.js |
| knowSure | 8931 | 26 | — | 0120-giac-3.js |
| sureRefs | 8958 | 6 | — | 0120-giac-3.js |
| lineAgain | 8969 | 1 | — | 0120-giac-3.js |
| ungrouped | 8970 | 1 | — | 0120-giac-3.js |
| bigExact | 8971 | 28 | — | 0120-giac-3.js |
| endsWithValue | 9012 | 11 | — | 0120-giac-3.js |
| startsWithValue | 9024 | 6 | — | 0120-giac-3.js |
| isFunctionName | 9030 | 4 | — | 0120-giac-3.js |
| insertResult | 9035 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 9073 | 9 | — | 0120-giac-3.js |
| dropTapMark | 9082 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 9084 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 9090 | 1 | — | 0120-giac-3.js |
| paintTapMark | 9091 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 9099 | 1 | — | 0120-giac-3.js |
| renderHistory | 9107 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 9146 | 6 | — | 0120-giac-3.js |
| drawOlder | 9152 | 16 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 9169 | 1 | — | 0120-giac-3.js |
| prettyExpr | 9173 | 12 | — | 0120-giac-3.js |
| seenExpr | 9186 | 1 | — | 0120-giac-3.js |
| historyItem | 9188 | 63 | — | 0120-giac-3.js |
| fitResultBox | 9253 | 21 | — | 0120-giac-3.js |
| fitMatrices | 9279 | 16 | — | 0120-giac-3.js |
| oneItems | 9302 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 9303 | 1 | — | 0120-giac-3.js |
| oneLineMay | 9304 | 11 | — | 0120-giac-3.js |
| oneLines | 9315 | 19 | — | 0120-giac-3.js |
| edgeFade | 9336 | 6 | — | 0120-giac-3.js |
| fadeSel | 9346 | 1 | — | 0120-giac-3.js |
| fadesIn | 9347 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 9360 | 9 | — | 0120-giac-3.js |
| bindLongPress | 9373 | 27 | — | 0120-giac-3.js |
| placeNumbers | 9407 | 16 | numQ | 0120-giac-3.js |
| lineFsMax | 9429 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9430 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9438 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9473 | 1 | — | 0120-giac-3.js |
| historyMenu | 9474 | 93 | — | 0120-giac-3.js |
| functionOfX | 9569 | 8 | — | 0130-next-steps-and-details-1.js |
| outerParens | 9578 | 5 | — | 0130-next-steps-and-details-1.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9593 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9652 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9662 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9674 | 15 | — | 0130-next-steps-and-details-1.js |
| runStep | 9689 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9694 | 12 | — | 0130-next-steps-and-details-1.js |
| formSays | 9707 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9709 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9722 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9725 | 14 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9746 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9752 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9753 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9760 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9790 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9791 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9795 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9813 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9931 | 41 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9979 | 189 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 10168 | 62 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 10231 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 10266 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 10287 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 11401 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11415 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11418 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11424 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11425 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11442 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11446 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11447 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11459 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11469 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11531 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11571 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11704 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11741 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11748 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11749 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11761 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11762 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11763 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11764 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11770 | 29 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11799 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11811 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11821 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11837 | 47 | — | 0150-a-line-of-the.js |
| liveCell | 11891 | 40 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11932 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11941 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11950 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11959 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11969 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11985 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11993 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11999 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 12015 | 1 | — | 0150-a-line-of-the.js |
| endHistEdit | 12019 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 12031 | 1 | — | 0150-a-line-of-the.js |
| escRe | 12032 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 12034 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 12037 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 12043 | 12 | — | 0150-a-line-of-the.js |
| mayHide | 12059 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 12060 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 12062 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 12069 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 12090 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 12101 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 12112 | 19 | — | 0150-a-line-of-the.js |
| ownAns | 12135 | 9 | — | 0150-a-line-of-the.js |
| heldFor | 12145 | 6 | — | 0150-a-line-of-the.js |
| memValue | 12155 | 6 | — | 0150-a-line-of-the.js |
| memPut | 12162 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 12170 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 12171 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 12220 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 12224 | 12 | — | 0150-a-line-of-the.js |
| recalcNamed | 12236 | 45 | — | 0150-a-line-of-the.js |
| spreadAsked | 12290 | 7 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 12302 | 14 | — | 0150-a-line-of-the.js |
| defAbove | 12320 | 1 | — | 0150-a-line-of-the.js |
| namesOf | 12321 | 1 | — | 0150-a-line-of-the.js |
| usedInDef | 12322 | 1 | — | 0150-a-line-of-the.js |
| namesPast | 12322 | 1 | — | 0150-a-line-of-the.js |
| nameGone | 12322 | 1 | — | 0150-a-line-of-the.js |
| ownNames | 12326 | 11 | — | 0150-a-line-of-the.js |
| staleNote | 12337 | 1 | — | 0150-a-line-of-the.js |
| goneMessage | 12338 | 1 | — | 0150-a-line-of-the.js |
| giveLine | 12344 | 16 | — | 0150-a-line-of-the.js |
| giveNames | 12361 | 6 | — | 0150-a-line-of-the.js |
| namesBack | 12368 | 7 | — | 0150-a-line-of-the.js |
| editDependents | 12379 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 12387 | 25 | — | 0150-a-line-of-the.js |
| isAnsNow | 12415 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 12417 | 14 | — | 0150-a-line-of-the.js |
| redrawEntries | 12431 | 11 | — | 0150-a-line-of-the.js |
| revealHistLine | 12446 | 32 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12479 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12493 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12500 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12501 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12513 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12518 | 161 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12680 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12690 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12708 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12717 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12738 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12744 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12765 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12771 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12781 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12796 | 25 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12829 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12834 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12873 | 12 | — | 0150-a-line-of-the.js |
| sheetName | 12901 | 4 | — | 0150-a-line-of-the.js |
| layers | 12905 | 17 | — | 0150-a-line-of-the.js |
| panel | 12924 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12969 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 13044 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 13075 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 13092 | 50 | — | 0150-a-line-of-the.js |
| openRates | 13143 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 13173 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 13200 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 13205 | 14 | — | 0160-examples.js |
| runStarter | 13219 | 6 | nextOpts | 0160-examples.js |
| inRadians | 13229 | 1 | — | 0160-examples.js |
| useExample | 13371 | 4 | — | 0160-examples.js |
| openExamples | 13375 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 13411 | 8 | — | 0170-catalogs.js |
| readCatalog | 13426 | 33 | — | 0170-catalogs.js |
| addPrefixed | 13492 | 8 | — | 0170-catalogs.js |
| addCurrencies | 13500 | 7 | — | 0170-catalogs.js |
| catName | 13548 | 1 | — | 0170-catalogs.js |
| openCatalog | 13718 | 67 | — | 0170-catalogs.js |
| localName | 13790 | 8 | — | 0170-catalogs.js |
| catalogRow | 13798 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13838 | 6 | — | 0170-catalogs.js |
| argSep | 13846 | 1 | — | 0170-catalogs.js |
| syntaxText | 13847 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13858 | 4 | — | 0170-catalogs.js |
| useItem | 13862 | 5 | — | 0170-catalogs.js |
| unitText | 13905 | 5 | — | 0170-catalogs.js |
| loadSugData | 13910 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13917 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13945 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13961 | 15 | — | 0170-catalogs.js |
| unitsIn | 13978 | 14 | — | 0170-catalogs.js |
| unitNote | 13992 | 1 | — | 0170-catalogs.js |
| conversionChips | 14032 | 13 | — | 0170-catalogs.js |
| nameChips | 14047 | 40 | — | 0170-catalogs.js |
| ownChips | 14088 | 7 | — | 0170-catalogs.js |
| unitCategory | 14096 | 4 | — | 0170-catalogs.js |
| showSuggest | 14100 | 11 | — | 0170-catalogs.js |
| applySuggest | 14112 | 21 | — | 0170-catalogs.js |
| ARG_WORDS | 14138 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 14180 | 62 | — | 0170-catalogs.js |
| argContext | 14248 | 18 | — | 0170-catalogs.js |
| updateArgHint | 14266 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 14303 | 18 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 14337 | 1 | — | 0180-plot.js |
| topParts | 14339 | 12 | — | 0180-plot.js |
| topEquals | 14352 | 9 | — | 0180-plot.js |
| polarText | 14362 | 1 | — | 0180-plot.js |
| lineItems | 14364 | 28 | — | 0180-plot.js |
| equal2dKey | 14396 | 1 | — | 0180-plot.js |
| equal2dFor | 14397 | 9 | — | 0180-plot.js |
| plotItems | 14406 | 7 | — | 0180-plot.js |
| itemDefines | 14416 | 1 | — | 0180-plot.js |
| boxKind | 14431 | 1 | — | 0180-plot.js |
| tRange | 14433 | 1 | — | 0180-plot.js |
| sampleCurve | 14435 | 28 | — | 0180-plot.js |
| marchCells | 14465 | 48 | — | 0180-plot.js |
| gridAxis | 14513 | 1 | — | 0180-plot.js |
| computeImplicit | 14515 | 50 | — | 0180-plot.js |
| implicitWindow | 14566 | 8 | — | 0180-plot.js |
| shownExpr | 14577 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14589 | 1 | — | 0190-sliders.js |
| fkLetters | 14592 | 4 | — | 0190-sliders.js |
| sliderLetters | 14596 | 10 | — | 0190-sliders.js |
| withSliders | 14607 | 4 | — | 0190-sliders.js |
| sliderOf | 14614 | 9 | — | 0190-sliders.js |
| sliderSet | 14623 | 5 | — | 0190-sliders.js |
| sliderValues | 14628 | 5 | — | 0190-sliders.js |
| sliderShown | 14633 | 1 | — | 0190-sliders.js |
| sliderBox | 14636 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14764 | 22 | — | 0190-sliders.js |
| sliderGif | 14788 | 39 | — | 0190-sliders.js |
| frameWithBand | 14828 | 12 | — | 0190-sliders.js |
| closedCurve | 14842 | 6 | — | 0190-sliders.js |
| selfCrossings | 14854 | 35 | — | 0190-sliders.js |
| crossesItself | 14889 | 40 | — | 0190-sliders.js |
| polarCover | 14938 | 42 | — | 0190-sliders.js |
| overlapShare | 14980 | 38 | — | 0190-sliders.js |
| polarAreaParts | 15020 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 15051 | 1 | — | 0190-sliders.js |
| curveValue | 15052 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 15073 | 23 | — | 0190-sliders.js |
| computeCurves | 15096 | 12 | — | 0190-sliders.js |
| curvesBox | 15109 | 8 | — | 0190-sliders.js |
| drawCurves | 15117 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 15137 | 10 | — | 0190-sliders.js |
| openPlot | 15147 | 213 | — | 0190-sliders.js |
| openPlotWith | 15368 | 30 | — | 0190-sliders.js |
| askEngine | 15403 | 4 | — | 0190-sliders.js |
| askNumber | 15412 | 4 | — | 0190-sliders.js |
| askText | 15418 | 1 | — | 0190-sliders.js |
| withoutC | 15422 | 8 | — | 0190-sliders.js |
| applyPending | 15431 | 45 | — | 0190-sliders.js |
| compute | 15490 | 100 | — | 0190-sliders.js |
| autoView | 15590 | 50 | — | 0190-sliders.js |
| ctlRoom | 15641 | 4 | — | 0190-sliders.js |
| withoutRoom | 15646 | 5 | — | 0190-sliders.js |
| gifRoom | 15652 | 5 | — | 0190-sliders.js |
| niceStep | 15657 | 6 | — | 0190-sliders.js |
| fmt | 15664 | 7 | — | 0190-sliders.js |
| gridValues | 15673 | 8 | — | 0190-sliders.js |
| viewOk | 15682 | 4 | — | 0190-sliders.js |
| draw | 15686 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15797 | 27 | — | 0190-sliders.js |
| shortValue | 15826 | 10 | — | 0190-sliders.js |
| zoom | 15836 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15867 | 134 | — | 0190-sliders.js |
| showPoint | 16001 | 22 | — | 0190-sliders.js |
| setItems | 16024 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 16056 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 16104 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 16105 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 16110 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 16129 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 16133 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 16134 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 16149 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 16178 | 10 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 16192 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 16217 | 53 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 16280 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 16285 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 16286 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 16288 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 16292 | 10 | — | 0210-integrals-for-lengths-areas.js |
| arcText | 16304 | 13 | — | 0210-integrals-for-lengths-areas.js |
| symText | 16318 | 5 | — | 0210-integrals-for-lengths-areas.js |
| surfaceText | 16324 | 4 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 16333 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 16359 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 16377 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 16401 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 16413 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 16422 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 16425 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 16427 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 16435 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 16455 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 16478 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 16486 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 16488 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 16502 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 16528 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 16530 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 16536 | 15 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16558 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16560 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16580 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16603 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16609 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16617 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16639 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16670 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16676 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16686 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16718 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16738 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16740 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16750 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16768 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16776 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16785 | 27 | — | 0220-only-where-the-functions.js |
| intersectParts | 16815 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16827 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16840 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16842 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16847 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16853 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16854 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16856 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16857 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16864 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16874 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16882 | 51 | — | 0220-only-where-the-functions.js |
| cuspsOf | 16934 | 19 | — | 0220-only-where-the-functions.js |
| arcByValues | 16955 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16960 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16968 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16983 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 17015 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 17084 | 65 | — | 0230-area.js |
| syncAreaBox | 17150 | 8 | — | 0230-area.js |
| setAreaOpen | 17160 | 11 | — | 0230-area.js |
| revToggled | 17173 | 11 | — | 0230-area.js |
| revFailed | 17192 | 6 | — | 0230-area.js |
| revLit | 17198 | 1 | — | 0230-area.js |
| revTo3d | 17199 | 25 | — | 0230-area.js |
| revHint | 17226 | 13 | — | 0230-area.js |
| revReady | 17241 | 7 | — | 0230-area.js |
| buildShapes | 17252 | 27 | — | 0230-area.js |
| buildShapes2d | 17279 | 1 | — | 0230-area.js |
| drawShape2d | 17282 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 17294 | 23 | — | 0230-area.js |
| areaG | 17317 | 1 | — | 0230-area.js |
| areaTyped | 17321 | 1 | — | 0230-area.js |
| areaPairChanged | 17322 | 69 | — | 0230-area.js |
| areaEdgeMoved | 17394 | 16 | — | 0230-area.js |
| findCrossings | 17414 | 52 | — | 0230-area.js |
| crossingsOver | 17469 | 12 | — | 0230-area.js |
| short | 17482 | 1 | — | 0230-area.js |
| splitRoots | 17484 | 8 | — | 0230-area.js |
| computeArea | 17495 | 12 | — | 0230-area.js |
| areaNotDrawn | 17508 | 10 | — | 0230-area.js |
| areaKey | 17519 | 4 | — | 0230-area.js |
| showAreaMode | 17523 | 7 | — | 0230-area.js |
| setAreaMode | 17530 | 11 | — | 0230-area.js |
| revealArea | 17542 | 9 | — | 0230-area.js |
| computeAreaOnly | 17552 | 95 | — | 0230-area.js |
| seriesY | 17649 | 11 | — | 0230-area.js |
| drawArea | 17660 | 88 | — | 0230-area.js |
| fmtK | 17749 | 5 | — | 0230-area.js |
| revState | 17755 | 4 | — | 0230-area.js |
| revUndoable | 17759 | 12 | — | 0230-area.js |
| revRestore | 17771 | 7 | — | 0230-area.js |
| revOpen | 17779 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17798 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17799 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17801 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17806 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17818 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17821 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17834 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17849 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17898 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17905 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17912 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17923 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17946 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17967 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17981 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17991 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17995 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 18050 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 18052 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 18198 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 18225 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 18316 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 18462 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 18494 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 18507 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 18523 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 18524 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 18526 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 18538 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 18551 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 18558 | 4 | — | 0240-solids-of-revolution.js |
| radText | 18562 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18573 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18779 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18796 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18962 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18980 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18983 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 19007 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 19027 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 19034 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 19059 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 19072 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 19138 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 19251 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 19286 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 19299 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 19329 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 19351 | 1 | — | 0260-volume.js |
| shapeTo3d | 19353 | 7 | — | 0260-volume.js |
| buildVolume3d | 19360 | 146 | — | 0260-volume.js |
| volumeAuto | 19508 | 10 | — | 0260-volume.js |
| volumeAndSurface | 19520 | 7 | — | 0260-volume.js |
| drawSphere | 19529 | 26 | — | 0260-volume.js |
| clearVolume | 19556 | 8 | — | 0260-volume.js |
| setVolumeShade | 19566 | 15 | — | 0260-volume.js |
| solidNow | 19589 | 7 | — | 0260-volume.js |
| showSolidValues | 19596 | 17 | — | 0260-volume.js |
| solidRefresh | 19614 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19619 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19626 | 30 | — | 0260-volume.js |
| volumeSetup | 19657 | 10 | — | 0260-volume.js |
| realRegion | 19677 | 10 | — | 0260-volume.js |
| findRealRegion | 19687 | 58 | — | 0260-volume.js |
| signChanges | 19746 | 9 | — | 0260-volume.js |
| polar | 19755 | 1 | — | 0260-volume.js |
| regionExpr | 19758 | 6 | — | 0260-volume.js |
| regionNumeric | 19766 | 10 | — | 0260-volume.js |
| regionDigits | 19777 | 1 | — | 0260-volume.js |
| regionExact | 19783 | 1 | — | 0260-volume.js |
| regionIntegral | 19786 | 8 | — | 0260-volume.js |
| aboutValue | 19795 | 1 | — | 0260-volume.js |
| computeVolume | 19798 | 32 | — | 0260-volume.js |
| encOffer | 19833 | 9 | — | 0260-volume.js |
| computeSurface | 19844 | 71 | — | 0260-volume.js |
| encD | 19938 | 1 | — | 0260-volume.js |
| encGrid | 19940 | 5 | — | 0260-volume.js |
| encParts | 19946 | 22 | — | 0260-volume.js |
| encEdge | 19970 | 14 | — | 0260-volume.js |
| nearSimples | 19985 | 12 | — | 0260-volume.js |
| nearSimple | 19997 | 1 | — | 0260-volume.js |
| shiftSq | 19999 | 1 | — | 0260-volume.js |
| encValues | 20001 | 1 | — | 0260-volume.js |
| encRound | 20003 | 39 | — | 0260-volume.js |
| encRect | 20044 | 33 | — | 0260-volume.js |
| encSum | 20079 | 28 | — | 0260-volume.js |
| encNumeric | 20109 | 6 | — | 0260-volume.js |
| encText | 20116 | 12 | — | 0260-volume.js |
| encExpr | 20130 | 13 | — | 0260-volume.js |
| encIntegral | 20145 | 20 | — | 0260-volume.js |
| encRegion | 20168 | 34 | — | 0260-volume.js |
| computeEnclosed | 20203 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 20293 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 20294 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 20307 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 20319 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 20340 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 20342 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 20442 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 20515 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 20532 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 20532 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 20534 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 20542 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 20557 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 20565 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20571 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20606 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20616 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20628 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20712 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20718 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20727 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20806 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20808 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20817 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20842 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20873 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20939 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20959 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20972 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20983 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20984 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20990 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 21048 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 21049 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 21049 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 21050 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 21051 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 21052 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 21053 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 21090 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 21104 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 21105 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 21111 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 21135 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 21144 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 21179 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 21186 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 21189 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 21196 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 21214 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 21221 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 21249 | 6 | — | 0290-3d-plot-1.js |
| hexRgb | 21255 | 1 | — | 0290-3d-plot-1.js |
| build3d | 21256 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 21446 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 21459 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 21509 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 21517 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 21533 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21567 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21585 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21586 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21593 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21599 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21611 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21616 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21631 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21650 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21671 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21721 | 10 | — | 0290-3d-plot-1.js |
| labText | 21732 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21735 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21736 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21747 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21762 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21767 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21786 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21801 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21830 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21832 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21834 | 1 | — | 0290-3d-plot-1.js |
| digits | 21836 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21846 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21850 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21857 | 29 | — | 0290-3d-plot-1.js |
| digText | 21887 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21896 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21898 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21900 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21904 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21916 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21996 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 22005 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 22021 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 22028 | 172 | — | 0290-3d-plot-1.js |
| legend3d | 22203 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 22230 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 22259 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 22280 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 22292 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 22305 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 22318 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 22376 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 22379 | 12 | — | 0290-3d-plot-1.js |
| specRims | 22408 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 22486 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 22517 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 22558 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22603 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22610 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22616 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22625 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22630 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22636 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22637 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22638 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22642 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22643 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22644 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22652 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22704 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22728 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22785 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22815 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22848 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22872 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22879 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22938 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22945 | 177 | — | 0300-3d-plot-2.js |
| matLook | 23156 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 23175 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 23218 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 23221 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 23222 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 23224 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 23228 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 23234 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 23349 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 23398 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 23418 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 23553 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23566 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23623 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23744 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23909 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23952 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 24153 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 24174 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 24176 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 24187 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 24206 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 24237 | 1 | — | 0310-3d-plot-3.js |
| pp | 24239 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 24242 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 24249 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 24259 | 5 | — | 0310-3d-plot-3.js |
| earClip | 24266 | 32 | — | 0310-3d-plot-3.js |
| revolve | 24304 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 24344 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 24352 | 5 | — | 0310-3d-plot-3.js |
| extrude | 24359 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 24389 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 24391 | 5 | — | 0310-3d-plot-3.js |
| headPts | 24398 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 24415 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 24429 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 24504 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24619 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24689 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24718 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24771 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24796 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24855 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24867 | 251 | — | 0310-3d-plot-3.js |
| modelData | 25119 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 25123 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25910 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25923 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25944 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25975 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 26195 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 26196 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 26198 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 26207 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 26208 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 26212 | 6 | — | 0330-shapes-area-length-volume.js |
| headVolume | 26220 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 26221 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 26227 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 26238 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 26239 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 26252 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 26285 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 26299 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 26319 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 26342 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 26366 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 26386 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 26403 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 26408 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 26414 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 26428 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 26429 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 26454 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 26480 | 11 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 26494 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 26518 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 26531 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 26558 | 534 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 27102 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 27108 | 1 | — | 0340-solid-from-a-profile.js |
| pfRises | 27112 | 1 | — | 0340-solid-from-a-profile.js |
| pfDec | 27113 | 1 | — | 0340-solid-from-a-profile.js |
| pfFrom | 27114 | 5 | — | 0340-solid-from-a-profile.js |
| pfPoints | 27120 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 27139 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 27197 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 27201 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 27207 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 27215 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 27228 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 27433 | 50 | sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 27490 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 27493 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 27496 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 27497 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 27498 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 27524 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 27531 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 27543 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 27552 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 27572 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27595 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27601 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27605 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27624 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27662 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27706 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27740 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27742 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27743 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27749 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27751 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27763 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27776 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27788 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27799 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27818 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27831 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27853 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27860 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27872 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27877 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27922 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27950 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27965 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 28013 | 247 | — | 0370-volume-from-measured-values.js |
| showSphere | 28261 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 28286 | 14 | — | 0380-user-definitions.js |
| noteNames | 28301 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 28320 | 8 | — | 0380-user-definitions.js |
| noArgument | 28329 | 1 | — | 0380-user-definitions.js |
| savedForm | 28331 | 5 | — | 0380-user-definitions.js |
| defineAgain | 28336 | 30 | — | 0380-user-definitions.js |
| renameDef | 28370 | 9 | — | 0380-user-definitions.js |
| keepSaved | 28381 | 5 | — | 0380-user-definitions.js |
| defsNow | 28431 | 4 | — | 0380-user-definitions.js |
| definitionBack | 28437 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 28453 | 1 | — | 0380-user-definitions.js |
| openDefs | 28454 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 28609 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 28617 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 28636 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28671 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28682 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28683 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 28695 | 6 | — | 0400-history-search-selection.js |
| closeHistSearch | 28702 | 7 | histQuery | 0400-history-search-selection.js |
| filterSoon | 28711 | 4 | — | 0400-history-search-selection.js |
| filterHistory | 28715 | 27 | — | 0400-history-search-selection.js |
| fitSelBar | 28763 | 9 | — | 0400-history-search-selection.js |
| openHistSelect | 28775 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28796 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28808 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28821 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28834 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28835 | 31 | — | 0400-history-search-selection.js |
| selKey | 28871 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28872 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28896 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28921 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28929 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28958 | 6 | — | 0400-history-search-selection.js |
| sameUnit | 28965 | 12 | — | 0400-history-search-selection.js |
| numbersOf | 28979 | 15 | — | 0400-history-search-selection.js |
| putSum | 28995 | 35 | — | 0400-history-search-selection.js |
| selMore | 29030 | 37 | — | 0400-history-search-selection.js |
| numbersTo | 29068 | 5 | — | 0400-history-search-selection.js |
| copySelected | 29073 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 29085 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 29086 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 29102 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 29111 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 29148 | 12 | — | 0410-memory-keys.js |
| memDecimal | 29162 | 7 | — | 0410-memory-keys.js |
| showMemory | 29169 | 12 | — | 0410-memory-keys.js |
| memOp | 29187 | 19 | memory | 0410-memory-keys.js |
| unitNow | 29207 | 1 | — | 0410-memory-keys.js |
| memRecall | 29216 | 3 | — | 0410-memory-keys.js |
| memAdd | 29221 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_251 | 29295 | 5 | — | 0420-what-is-new.js |
| NEWS_25 | 29300 | 13 | — | 0420-what-is-new.js |
| NEWS_24 | 29315 | 17 | — | 0420-what-is-new.js |
| NEWS_231 | 29333 | 15 | — | 0420-what-is-new.js |
| NEWS_23 | 29348 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 29365 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 29370 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 29387 | 9 | — | 0420-what-is-new.js |
| newsOlder | 29397 | 5 | — | 0420-what-is-new.js |
| CARDS | 29404 | 10 | — | 0420-what-is-new.js |
| tryTextbook | 29415 | 5 | — | 0420-what-is-new.js |
| closeNews | 29422 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 29423 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 29467 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 29490 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 29491 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 29494 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 29505 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 29507 | 4 | — | 0430-display-digits-per-screen.js |
| deviceRegion | 29535 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 29541 | 7 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 29549 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 29554 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 29563 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 29613 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 29615 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 29631 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 29641 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 29651 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 29659 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 29661 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 29682 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 29704 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 29722 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 29731 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 29748 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 29751 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 29757 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 29766 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 29776 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 29787 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29812 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29816 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29823 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29844 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29845 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29859 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29865 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29871 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29886 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29990 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29997 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 30025 | 4 | — | 0440-everyday-calculations.js |
| readBox | 30031 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 30040 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 30047 | 4 | — | 0440-everyday-calculations.js |
| monthsOf | 30054 | 1 | — | 0440-everyday-calculations.js |
| decOf | 30060 | 3 | — | 0440-everyday-calculations.js |
| decShown | 30065 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 30070 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 30071 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 30072 | 7 | — | 0440-everyday-calculations.js |
| numBox | 30081 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 30086 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 30097 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 30104 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 30128 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 30131 | 12 | — | 0440-everyday-calculations.js |
| notNumber | 30145 | 1 | — | 0440-everyday-calculations.js |
| oddBox | 30146 | 4 | — | 0440-everyday-calculations.js |
| toolSaved | 30155 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 30186 | 1 | — | 0440-everyday-calculations.js |
| taxRates | 30196 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 30201 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 30204 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 30207 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 30211 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 30222 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 30241 | 239 | — | 0440-everyday-calculations.js |
| showTable | 30482 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 30499 | 1 | — | 0440-everyday-calculations.js |
| csvText | 30501 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 30509 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 30513 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 30520 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 30529 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 30536 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 30543 | 14 | — | 0440-everyday-calculations.js |
| ROUNDING | 30566 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 30567 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 30571 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 30583 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 30597 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 30659 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 30692 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 30779 | 13 | — | 0440-everyday-calculations.js |
| moneyExamples | 30796 | 4 | — | 0440-everyday-calculations.js |
| amountSaid | 30801 | 6 | — | 0440-everyday-calculations.js |
| openSplitTool | 30807 | 33 | — | 0440-everyday-calculations.js |
| fxOf | 30845 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 30847 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30849 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30852 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30859 | 1 | — | 0440-everyday-calculations.js |
| grown | 30862 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30864 | 77 | — | 0440-everyday-calculations.js |
| yearLabel | 30944 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30946 | 34 | — | 0440-everyday-calculations.js |
| investLine | 30986 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 30993 | 1 | — | 0445-everyday-calculations-2.js |
| money | 30995 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 30996 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 30998 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 30998 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 31000 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 31002 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 31005 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 31009 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 31009 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 31011 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 31012 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 31013 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 31015 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 31017 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 31030 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 31034 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 31035 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 31039 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 31098 | 12 | — | 0445-everyday-calculations-2.js |
| buyLines | 31110 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 31120 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 31218 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 31292 | 49 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 31343 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 31420 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 31464 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 31474 | 58 | — | 0445-everyday-calculations-2.js |
| eraOf | 31536 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 31543 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 31545 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 31565 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 31566 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 31567 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 31569 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 31572 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 31573 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 31619 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 31634 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 31638 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 31644 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 31650 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 31697 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 31713 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 31715 | 5 | — | 0460-statistics-1.js |
| statNum | 31721 | 12 | — | 0460-statistics-1.js |
| statNumAll | 31736 | 5 | — | 0460-statistics-1.js |
| statVal | 31745 | 4 | — | 0460-statistics-1.js |
| statPlain | 31757 | 3 | — | 0460-statistics-1.js |
| statTextTo | 31768 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 31780 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 31792 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 31805 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 31812 | 4 | — | 0460-statistics-1.js |
| statMedian | 31822 | 1 | — | 0460-statistics-1.js |
| statSum | 31826 | 5 | — | 0460-statistics-1.js |
| statDevs | 31833 | 4 | — | 0460-statistics-1.js |
| statOne | 31838 | 17 | — | 0460-statistics-1.js |
| allSame | 31858 | 1 | — | 0460-statistics-1.js |
| statLine | 31861 | 17 | — | 0460-statistics-1.js |
| statR2 | 31881 | 9 | — | 0460-statistics-1.js |
| statModels | 31891 | 112 | — | 0460-statistics-1.js |
| NOTE_EX | 32016 | 5 | — | 0460-statistics-1.js |
| noteAmount | 32030 | 1 | — | 0460-statistics-1.js |
| notePut | 32031 | 1 | — | 0460-statistics-1.js |
| noteSum | 32032 | 1 | — | 0460-statistics-1.js |
| cellPut | 32035 | 1 | — | 0460-statistics-1.js |
| cellSum | 32036 | 1 | — | 0460-statistics-1.js |
| noteExpand | 32037 | 21 | — | 0460-statistics-1.js |
| slipKey | 32086 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 32088 | 155 | — | 0460-statistics-1.js |
| importDecode | 32260 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 32278 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 32299 | 7 | — | 0460-statistics-1.js |
| importParse | 32307 | 33 | — | 0460-statistics-1.js |
| importFailText | 32340 | 12 | — | 0460-statistics-1.js |
| messageSheet | 32354 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 32369 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 32445 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 32469 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 32475 | 2 | — | 0460-statistics-1.js |
| noteWord | 32479 | 1 | — | 0460-statistics-1.js |
| noteUses | 32481 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 32495 | 708 | statImport | 0460-statistics-1.js |
| statLgamma | 33208 | 9 | — | 0470-statistics-2.js |
| DISTS | 33218 | 7 | — | 0470-statistics-2.js |
| distCheck | 33227 | 7 | — | 0470-statistics-2.js |
| distPdf | 33235 | 14 | — | 0470-statistics-2.js |
| distMoments | 33270 | 7 | — | 0470-statistics-2.js |
| distRange | 33277 | 8 | — | 0470-statistics-2.js |
| distExpr | 33291 | 14 | — | 0470-statistics-2.js |
| chisqQuantile | 33306 | 12 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 33326 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 33369 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 33397 | 15 | — | 0470-statistics-2.js |
| niceTicks | 33413 | 8 | — | 0470-statistics-2.js |
| tickNum | 33421 | 1 | — | 0470-statistics-2.js |
| binStep | 33425 | 10 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 33436 | 1 | — | 0470-statistics-2.js |
| fitLocked | 33438 | 1 | — | 0470-statistics-2.js |
| statsNow | 33444 | 1 | — | 0470-statistics-2.js |
| statsWith | 33451 | 7 | — | 0470-statistics-2.js |
| statOneDec | 33463 | 20 | — | 0470-statistics-2.js |
| statSqrt | 33486 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 33500 | 752 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 34256 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 34262 | 5 | — | 0470-statistics-2.js |
| unitKind | 34280 | 1 | — | 0470-statistics-2.js |
| convUnits | 34283 | 1 | — | 0470-statistics-2.js |
| unitShort | 34285 | 1 | — | 0470-statistics-2.js |
| unitName | 34287 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 34289 | 1 | — | 0470-statistics-2.js |
| unitKindName | 34290 | 1 | — | 0470-statistics-2.js |
| unitGroup | 34292 | 1 | — | 0470-statistics-2.js |
| unitBeside | 34294 | 4 | — | 0470-statistics-2.js |
| plainText | 34304 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 34306 | 6 | — | 0470-statistics-2.js |
| currencySign | 34313 | 6 | — | 0470-statistics-2.js |
| currencyOtherSigns | 34320 | 5 | — | 0470-statistics-2.js |
| unitFlag | 34326 | 1 | — | 0470-statistics-2.js |
| usualUnits | 34328 | 2 | — | 0470-statistics-2.js |
| lastUnits | 34331 | 1 | — | 0470-statistics-2.js |
| unitParts | 34333 | 13 | — | 0470-statistics-2.js |
| unitWords | 34347 | 1 | — | 0470-statistics-2.js |
| unitFind | 34349 | 21 | — | 0470-statistics-2.js |
| pickUnit | 34371 | 33 | — | 0470-statistics-2.js |
| openConverter | 34406 | 5 | — | 0470-statistics-2.js |
| convertPane | 34418 | 6 | — | 0470-statistics-2.js |
| buildConverter | 34425 | 260 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolMatches | 34889 | 7 | — | 0480-tools-1.js |
| toolTexts | 34901 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 34914 | 1 | — | 0480-tools-1.js |
| loadIT0 | 34923 | 4 | — | 0480-tools-1.js |
| toolMoment | 34932 | 1 | — | 0480-tools-1.js |
| toolCopy | 34933 | 1 | — | 0480-tools-1.js |
| toolKeep | 34934 | 1 | — | 0480-tools-1.js |
| toolMemo | 34936 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 34937 | 1 | — | 0480-tools-1.js |
| itApi | 34938 | 8 | — | 0480-tools-1.js |
| loadCAD | 34947 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 34953 | 4 | — | 0480-tools-1.js |
| cadApi | 34957 | 12 | — | 0480-tools-1.js |
| openCAD | 34969 | 4 | — | 0480-tools-1.js |
| pickCad | 34975 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 35000 | 8 | — | 0480-tools-1.js |
| cadArrived | 35008 | 26 | — | 0480-tools-1.js |
| loadAR | 35035 | 1 | — | 0480-tools-1.js |
| loadAR0 | 35038 | 4 | — | 0480-tools-1.js |
| arApi | 35044 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 35051 | 3 | — | 0480-tools-1.js |
| loadTech | 35057 | 4 | — | 0480-tools-1.js |
| jsonOf | 35061 | 1 | — | 0480-tools-1.js |
| techApi | 35062 | 23 | — | 0480-tools-1.js |
| openTech | 35085 | 3 | — | 0480-tools-1.js |
| openToolLine | 35089 | 1 | — | 0480-tools-1.js |
| itKindOf | 35094 | 17 | — | 0480-tools-1.js |
| itWork | 35111 | 4 | — | 0480-tools-1.js |
| itPreview | 35116 | 8 | — | 0480-tools-1.js |
| itCommit | 35125 | 13 | — | 0480-tools-1.js |
| updateItBand | 35141 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 35157 | 3 | — | 0480-tools-1.js |
| useTool | 35160 | 12 | — | 0480-tools-1.js |
| toolRow | 35172 | 5 | — | 0480-tools-1.js |
| openTools | 35178 | 61 | — | 0480-tools-1.js |
| PH_CATS | 35248 | 2 | — | 0480-tools-1.js |
| PV | 35251 | 23 | — | 0480-tools-1.js |
| PHYS | 35276 | 146 | — | 0480-tools-1.js |
| typedSig | 35424 | 8 | — | 0480-tools-1.js |
| sigRound | 35436 | 17 | — | 0480-tools-1.js |
| unitShow | 35454 | 1 | — | 0480-tools-1.js |
| supNum | 35455 | 1 | — | 0480-tools-1.js |
| unitDim | 35458 | 8 | — | 0480-tools-1.js |
| closedExpr | 35469 | 1 | — | 0480-tools-1.js |
| physValue | 35470 | 16 | — | 0480-tools-1.js |
| physParse | 35487 | 6 | — | 0480-tools-1.js |
| physAsk | 35506 | 1 | — | 0480-tools-1.js |
| physGate | 35508 | 25 | — | 0480-tools-1.js |
| physSolve | 35533 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 35585 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 35782 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 35783 | 1 | — | 0480-tools-1.js |
| prRng | 35786 | 5 | — | 0480-tools-1.js |
| prGcd | 35791 | 1 | — | 0480-tools-1.js |
| prQ | 35792 | 1 | — | 0480-tools-1.js |
| prQtext | 35793 | 1 | — | 0480-tools-1.js |
| prPoly | 35796 | 9 | — | 0480-tools-1.js |
| prMake | 35806 | 75 | — | 0480-tools-1.js |
| prSteps | 35882 | 1 | — | 0480-tools-1.js |
| prAsk | 35883 | 6 | — | 0480-tools-1.js |
| prAnswer | 35890 | 8 | — | 0480-tools-1.js |
| prParts | 35899 | 7 | — | 0480-tools-1.js |
| prJudge | 35907 | 23 | — | 0480-tools-1.js |
| prHint | 35931 | 11 | — | 0480-tools-1.js |
| prRedo | 35942 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 35943 | 1 | — | 0480-tools-1.js |
| prRedoDel | 35944 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 35948 | 2 | — | 0480-tools-1.js |
| prIsIT | 35950 | 1 | — | 0480-tools-1.js |
| prSub | 35951 | 1 | — | 0480-tools-1.js |
| prGroup4 | 35952 | 1 | — | 0480-tools-1.js |
| prMakeIT | 35953 | 76 | — | 0480-tools-1.js |
| prAskIT | 36029 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 36055 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 36067 | 18 | — | 0480-tools-1.js |
| prHintIT | 36086 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 36114 | 32 | — | 0480-tools-1.js |
| itGoName | 36262 | 6 | — | 0490-tools-2.js |
| itGo | 36268 | 4 | — | 0490-tools-2.js |
| itIndexInto | 36273 | 23 | — | 0490-tools-2.js |
| openITIndex | 36296 | 12 | — | 0490-tools-2.js |
| prPrintPage | 36310 | 13 | — | 0490-tools-2.js |
| prPrint | 36323 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 36333 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 36443 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 36527 | 1 | — | 0490-tools-2.js |
| cardOf | 36536 | 1 | — | 0490-tools-2.js |
| levelName | 36537 | 1 | — | 0490-tools-2.js |
| openLearn | 36538 | 31 | — | 0490-tools-2.js |
| cardGraph | 36570 | 37 | — | 0490-tools-2.js |
| cardExample | 36611 | 18 | — | 0490-tools-2.js |
| cardSection | 36629 | 1 | — | 0490-tools-2.js |
| symLearned | 36646 | 1 | — | 0490-tools-2.js |
| symDictInto | 36647 | 25 | — | 0490-tools-2.js |
| symExample | 36676 | 7 | — | 0490-tools-2.js |
| symSlider | 36684 | 28 | — | 0490-tools-2.js |
| openSymCard | 36713 | 25 | — | 0490-tools-2.js |
| openSymPractice | 36740 | 33 | — | 0490-tools-2.js |
| openCard | 36774 | 35 | — | 0490-tools-2.js |
| autoArgs | 36810 | 1 | — | 0490-tools-2.js |
| openAutoCard | 36811 | 27 | — | 0490-tools-2.js |
| keyWhere | 36842 | 8 | — | 0490-tools-2.js |
| howShown | 36850 | 1 | — | 0490-tools-2.js |
| howGo | 36851 | 1 | — | 0490-tools-2.js |
| howRow | 36852 | 9 | — | 0490-tools-2.js |
| cardForLine | 36862 | 24 | — | 0490-tools-2.js |
| cardKeys | 36887 | 1 | — | 0490-tools-2.js |
| cardHow | 36892 | 7 | — | 0490-tools-2.js |
| lsE | 36900 | 1 | — | 0490-tools-2.js |
| lsS | 36901 | 1 | — | 0490-tools-2.js |
| ownText | 36903 | 1 | — | 0490-tools-2.js |
| lessonFill | 36914 | 10 | — | 0490-tools-2.js |
| prHow | 36926 | 1 | — | 0490-tools-2.js |
| unitSheet | 36929 | 10 | — | 0490-tools-2.js |
| newestLine | 36942 | 1 | — | 0490-tools-2.js |
| openToolId | 36943 | 1 | — | 0490-tools-2.js |
| open3dTry | 36945 | 7 | — | 0490-tools-2.js |
| needLine | 36952 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 36953 | 36 | — | 0490-tools-2.js |
| openAppCard | 36989 | 9 | — | 0490-tools-2.js |
| ownFormulas | 37008 | 4 | — | 0490-tools-2.js |
| openAreaTool | 37013 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 37021 | 7 | — | 0490-tools-2.js |
| TYPED_FORMS | 37031 | 22 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 37065 | 8 | — | 0500-lists.js |
| openLists | 37073 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 37097 | 2 | — | 0510-result-actions.js |
| copyActs | 37099 | 1 | — | 0510-result-actions.js |
| valueSheet | 37100 | 6 | — | 0510-result-actions.js |
| resultSheet | 37114 | 11 | — | 0510-result-actions.js |
| shownToEngine | 37127 | 7 | — | 0510-result-actions.js |
| keepResult | 37142 | 8 | — | 0510-result-actions.js |
| keepResultLine | 37152 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| settingsSearch | 37333 | 24 | — | 0520-settings.js |
| openSettings | 37357 | 209 | S, lastSaved | 0520-settings.js |
| settingsChanged | 37566 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 37608 | 1 | — | 0520-settings.js |
| updateChips | 37609 | 12 | — | 0520-settings.js |
| fitBar | 37629 | 6 | — | 0520-settings.js |
| fitEntry | 37654 | 33 | — | 0520-settings.js |
| fieldInSight | 37689 | 6 | — | 0520-settings.js |
| setPrecisionNow | 37699 | 10 | — | 0520-settings.js |
| precisionOther | 37710 | 6 | — | 0520-settings.js |
| cycle | 37716 | 7 | — | 0520-settings.js |
| quickNow | 37727 | 1 | — | 0520-settings.js |
| quickSheet | 37728 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 37750 | 6 | — | 0520-settings.js |
| saveSettings | 37761 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 37779 | 5 | — | 0530-about.js |
| shareApp | 37785 | 6 | — | 0530-about.js |
| sendFeedback | 37793 | 9 | — | 0530-about.js |
| openAbout | 37802 | 53 | — | 0530-about.js |
| loadLicenses | 37856 | 10 | — | 0530-about.js |
| openLicenses | 37866 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 37895 | 1 | — | 0540-pro.js |
| proPrompt | 37901 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 37938 | 5 | — | 0540-pro.js |
| openTerms | 37946 | 1 | — | 0540-pro.js |
| cautionLine | 37952 | 4 | — | 0540-pro.js |
| joinSentences | 37957 | 4 | — | 0540-pro.js |
| PRO_FIXED | 37962 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 37974 | 1 | — | 0540-pro.js |
| PRO_LINE | 37976 | 24 | — | 0540-pro.js |
| PRO_INFO | 38001 | 32 | — | 0540-pro.js |
| proFeatures | 38037 | 7 | — | 0540-pro.js |
| proIco | 38067 | 6 | — | 0540-pro.js |
| freeFeatures | 38074 | 6 | — | 0540-pro.js |
| openPro | 38080 | 7 | — | 0540-pro.js |
| proStrip | 38091 | 18 | — | 0540-pro.js |
| fillPro | 38109 | 78 | — | 0540-pro.js |
| buyPro | 38187 | 4 | — | 0540-pro.js |
| restorePro | 38191 | 5 | — | 0540-pro.js |
| proChanged | 38197 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 38213 | 30 | — | 0550-export.js |
| plainNumber | 38248 | 4 | — | 0550-export.js |
| clearHistImport | 38260 | 4 | histImport | 0550-export.js |
| importHistory | 38264 | 6 | histImport | 0550-export.js |
| csvContext | 38285 | 6 | — | 0550-export.js |
| readContext | 38291 | 13 | — | 0550-export.js |
| mapSnapshot | 38304 | 1 | — | 0550-export.js |
| fitFormOk | 38309 | 1 | — | 0550-export.js |
| histArith | 38310 | 1 | — | 0550-export.js |
| histValueOk | 38311 | 1 | — | 0550-export.js |
| saysExact | 38314 | 1 | — | 0550-export.js |
| keptValueOk | 38315 | 1 | — | 0550-export.js |
| histDec | 38323 | 1 | — | 0550-export.js |
| histStale | 38334 | 1 | — | 0550-export.js |
| histOwn | 38336 | 1 | — | 0550-export.js |
| histKindCell | 38337 | 1 | — | 0550-export.js |
| histValueCell | 38345 | 1 | — | 0550-export.js |
| histSolFits | 38348 | 9 | — | 0550-export.js |
| histValueFits | 38360 | 21 | — | 0550-export.js |
| histToolFromFile | 38385 | 15 | — | 0550-export.js |
| exprForm | 38404 | 1 | — | 0550-export.js |
| histKeyExpr | 38405 | 1 | — | 0550-export.js |
| histFromComma | 38407 | 7 | — | 0550-export.js |
| histFromFile | 38418 | 6 | — | 0550-export.js |
| histExprFromFile | 38427 | 4 | — | 0550-export.js |
| histMinute | 38433 | 1 | — | 0550-export.js |
| histFileSame | 38446 | 23 | — | 0550-export.js |
| histAnswerKey | 38472 | 6 | — | 0550-export.js |
| histSameLine | 38481 | 2 | — | 0550-export.js |
| renumberRead | 38487 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 38502 | 6 | — | 0550-export.js |
| parseHistoryFile | 38509 | 102 | — | 0550-export.js |
| histCsvKey | 38636 | 1 | — | 0550-export.js |
| readHistoryFile | 38645 | 85 | histPinned | 0550-export.js |
| historyFileText | 38734 | 1 | — | 0550-export.js |
| exportHistory | 38737 | 18 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 38761 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 38766 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 38774 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 38784 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 38790 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 38799 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 38817 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 38847 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 38870 | 7 | — | 0560-quick-ways-into-the.js |
| saveText | 38882 | 11 | savingWhat | 0560-quick-ways-into-the.js |
| fileSaved | 38893 | 15 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 38934 | 7 | — | 0570-back-pause.js |
| resetKeys | 38945 | 5 | — | 0570-back-pause.js |
| resetSheet | 38950 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 38975 | 12 | — | 0570-back-pause.js |
| undoReady | 38989 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 38993 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 38995 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 38998 | 7 | — | 0570-back-pause.js |
| resetAll | 39005 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 39035 | 5 | — | 0570-back-pause.js |
| putBackDefs | 39044 | 23 | — | 0570-back-pause.js |
| defsOf | 39067 | 1 | — | 0570-back-pause.js |
| namesGone | 39069 | 10 | — | 0570-back-pause.js |
| putBackLater | 39082 | 7 | — | 0570-back-pause.js |
| lostSheet | 39091 | 10 | — | 0570-back-pause.js |
| resetUndo | 39101 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 39162 | 7 | — | 0570-back-pause.js |
| backupPartOf | 39171 | 4 | — | 0570-back-pause.js |
| plainObj | 39175 | 1 | — | 0570-back-pause.js |
| keptInner | 39177 | 1 | — | 0570-back-pause.js |
| nameOk | 39179 | 1 | — | 0570-back-pause.js |
| textOk | 39180 | 1 | — | 0570-back-pause.js |
| defVarOk | 39181 | 1 | — | 0570-back-pause.js |
| defFuncOk | 39182 | 1 | — | 0570-back-pause.js |
| symIdsOk | 39185 | 2 | — | 0570-back-pause.js |
| backupValue | 39188 | 57 | — | 0570-back-pause.js |
| backupCheck | 39248 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 39297 | 4 | — | 0570-back-pause.js |
| utf8Size | 39322 | 10 | — | 0570-back-pause.js |
| megabytes | 39332 | 1 | — | 0570-back-pause.js |
| groupedInt | 39333 | 1 | — | 0570-back-pause.js |
| backupOver | 39335 | 35 | — | 0570-back-pause.js |
| backupData | 39371 | 24 | — | 0570-back-pause.js |
| backupExport | 39395 | 31 | — | 0570-back-pause.js |
| backupSaved | 39427 | 12 | — | 0570-back-pause.js |
| backupImportPick | 39441 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 39459 | 13 | — | 0570-back-pause.js |
| backupArrived | 39473 | 7 | — | 0570-back-pause.js |
| backupSheet | 39481 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 39511 | 1 | — | 0570-back-pause.js |
| defineEach | 39513 | 13 | — | 0570-back-pause.js |
| backupApply | 39526 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 39577 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 39578 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 39611 | 3 | — | 0580-boot.js |
| activeSkin | 39614 | 1 | — | 0580-boot.js |
| skinFace | 39616 | 6 | — | 0580-boot.js |
| openSettingAt | 39623 | 8 | — | 0580-boot.js |
| openThemes | 39632 | 5 | — | 0580-boot.js |
| closeSkinTip | 39642 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 39643 | 21 | skinTip | 0580-boot.js |
| tellBars | 39667 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 39677 | 7 | — | 0580-boot.js |
| addKeyHint | 39685 | 4 | — | 0580-boot.js |
| syncKeyHints | 39689 | 6 | — | 0580-boot.js |
| fitKeyHints | 39697 | 13 | — | 0580-boot.js |
| applyTheme | 39711 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 39742 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 39767 | 18 | — | 0580-boot.js |
| chooseLanguage | 39788 | 5 | — | 0580-boot.js |
| langAutoLabel | 39794 | 5 | — | 0580-boot.js |
| langAutoNote | 39799 | 1 | — | 0580-boot.js |
| setLanguage | 39800 | 27 | — | 0580-boot.js |
| laterScript | 39856 | 23 | — | 0580-boot.js |
| holdTaps | 39881 | 18 | — | 0580-boot.js |
| readKatex | 39900 | 19 | — | 0580-boot.js |
| wordsMoved | 39923 | 7 | — | 0580-boot.js |
| afterStart | 39930 | 1 | — | 0580-boot.js |
| boot | 39931 | 38 | — | 0580-boot.js |
| startEngine | 39971 | 1 | engineTry | 0580-boot.js |
| tryEngine | 39973 | 47 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
| bootInTwo | 40020 | 7 | — | 0580-boot.js |
