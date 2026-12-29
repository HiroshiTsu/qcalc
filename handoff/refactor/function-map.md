# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 39,788、ページの関数の一番上の関数 1,832、共有の変数（let）121。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 25032 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 33311 | 750 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 32306 | 708 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 26452 | 534 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5986 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 34234 | 260 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| modelOverlay | 24776 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 27907 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 30084 | 223 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 15099 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 37099 | 208 | settings | 0520-settings.js |
| curveSolidShape | 18484 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 27122 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23861 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9946 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 21167 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 35388 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22854 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21939 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18707 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 12480 | 161 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| liquidMesh | 23653 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 31899 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 28346 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 19271 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 35083 | 146 | tools | 0480-tools-1.js |
| revShells | 17963 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 18227 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5284 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15803 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12650 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1955 | 8 | 10 | addToolLine, commitWork, keepResultLine, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2952 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| histNo | 1776 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11686 | 41 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1962 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2455 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 28527 | 5 | 3 | autoUpdateRates, openRates, tryEngine |
| olderLeft | 9081 | 4 | 3 | commitWork, drawOlder, renderHistory |
| selLast | 28645 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 32178 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1959 | 60 | 2 | keepLine, releaseKept |
| histSel | 1936 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1964 | 8 | 2 | liveCell, liveCellOff |
| page | 2246 | 8 | 2 | setPage, settingsChanged |
| sugData | 13840 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1938 | 5 | 2 | memAdd, memOp |
| backupTip | 39313 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1936 | 4 | 2 | closeNews, showNews |
| fromBand | 1965 | 4 | 2 | hideFromBand, showFromBand |
| committing | 5908 | 4 | 2 | commit, commitWork |
| stopping | 5908 | 4 | 2 | commit, commitWork |
| ansLater | 584 | 3 | 2 | ansAgain, ansBack |
| skinTip | 39378 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 352 | 2 | 2 | hideToast, toast |
| liveComposing | 1964 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 2035 | 2 | 2 | autoFold, foldKeys |
| refitT | 917 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 1003 | 1 | 2 | openSettings, saveSettings |
| previewAgain | 3747 | 1 | 2 | runPreview, stopPreview |
| commitWaiting | 5908 | 1 | 2 | commitWork, tryEngine |
| nextOpts | 13161 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13840 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 37996 | 1 | 2 | clearHistImport, importHistory |
| savingWhat | 38618 | 1 | 2 | fileSaved, saveText |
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
| digitsSeen | 29493 | 4 | 1 | digitsMark |
| histQuery | 1936 | 3 | 1 | closeHistSearch |
| histReveal | 1968 | 3 | 1 | revealHistLine |
| pinch | 2095 | 3 | 1 | bindPinch |
| engineName | 37508 | 3 | 1 | tryEngine |
| ansFromPage | 594 | 2 | 1 | setAnsFromPage |
| progEl | 2627 | 2 | 1 | progBand |
| rpnEl | 2827 | 2 | 1 | rpnPaint |
| previewTimer | 3747 | 2 | 1 | exprChanged |
| busyTimer | 5908 | 2 | 1 | commitWork |
| flashTimer | 6279 | 2 | 1 | flashRecorded |
| iRad | 16217 | 2 | 1 | computeCurveSolid |
| engineError | 37508 | 2 | 1 | tryEngine |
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
| lineMessage | 5044 | 1 | — | 0090-elements-2.js |
| localMessage | 5045 | 1 | — | 0090-elements-2.js |
| engineMessage | 5046 | 16 | — | 0090-elements-2.js |
| sayable | 5070 | 1 | — | 0090-elements-2.js |
| POLE | 5071 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 5072 | 1 | — | 0090-elements-2.js |
| typedCall | 5074 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 5078 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 5089 | 1 | — | 0100-giac-1.js |
| casKind | 5093 | 4 | — | 0100-giac-1.js |
| lateReply | 5097 | 1 | — | 0100-giac-1.js |
| casUnsolved | 5099 | 10 | — | 0100-giac-1.js |
| typedDecimal | 5112 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 5113 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 5123 | 7 | — | 0100-giac-1.js |
| casHint | 5131 | 13 | — | 0100-giac-1.js |
| casLoad | 5147 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 5151 | 9 | — | 0100-giac-1.js |
| casFailText | 5162 | 1 | — | 0100-giac-1.js |
| casPlain | 5169 | 1 | — | 0100-giac-1.js |
| casShownPlain | 5170 | 1 | — | 0100-giac-1.js |
| casPlainReply | 5175 | 6 | — | 0100-giac-1.js |
| casChecks | 5184 | 1 | — | 0100-giac-1.js |
| casSame | 5185 | 1 | — | 0100-giac-1.js |
| casClose | 5185 | 1 | — | 0100-giac-1.js |
| casBoolNum | 5186 | 1 | — | 0100-giac-1.js |
| casCheck | 5186 | 1 | — | 0100-giac-1.js |
| casPoleFail | 5193 | 26 | — | 0100-giac-1.js |
| casSidesFail | 5223 | 21 | — | 0100-giac-1.js |
| casAngled | 5249 | 1 | — | 0100-giac-1.js |
| giacPairExact | 5255 | 16 | — | 0100-giac-1.js |
| casSigned | 5274 | 9 | — | 0100-giac-1.js |
| casTry | 5284 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5432 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5455 | 65 | — | 0100-giac-1.js |
| whyNone | 5521 | 6 | — | 0100-giac-1.js |
| topArgs | 5528 | 10 | — | 0100-giac-1.js |
| orderNote | 5540 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5543 | 1 | — | 0100-giac-1.js |
| engineForm | 5544 | 1 | — | 0100-giac-1.js |
| exactAgain | 5555 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5566 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5604 | 15 | — | 0100-giac-1.js |
| quantityName | 5619 | 1 | — | 0100-giac-1.js |
| dimText | 5621 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5633 | 4 | — | 0100-giac-1.js |
| unitsNamed | 5643 | 11 | — | 0100-giac-1.js |
| targetOf | 5655 | 19 | — | 0100-giac-1.js |
| dimSum | 5675 | 1 | — | 0100-giac-1.js |
| powersOf | 5676 | 1 | — | 0100-giac-1.js |
| sourceOf | 5678 | 17 | — | 0100-giac-1.js |
| KIND_NAME | 5697 | 1 | — | 0100-giac-1.js |
| oneOfKinds | 5698 | 1 | — | 0100-giac-1.js |
| otherKind | 5699 | 1 | — | 0100-giac-1.js |
| nearKind | 5702 | 2 | — | 0100-giac-1.js |
| showUnitLine | 5760 | 25 | — | 0100-giac-1.js |
| showPreview | 5793 | 6 | liveRes | 0100-giac-1.js |
| squashExpr | 5803 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5804 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5805 | 39 | — | 0100-giac-1.js |
| inchHint | 5847 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5861 | 1 | — | 0100-giac-1.js |
| symbolNote | 5864 | 21 | — | 0100-giac-1.js |
| inNote | 5886 | 4 | — | 0100-giac-1.js |
| inchNote | 5890 | 10 | — | 0100-giac-1.js |
| cutMessage | 5901 | 6 | — | 0100-giac-1.js |
| STARTING | 5908 | 1 | — | 0100-giac-1.js |
| fieldEnd | 5923 | 1 | — | 0100-giac-1.js |
| fieldStep | 5924 | 1 | — | 0100-giac-1.js |
| later | 5925 | 1 | — | 0100-giac-1.js |
| waits | 5926 | 1 | — | 0100-giac-1.js |
| commit | 5947 | 17 | committing, stopping | 0100-giac-1.js |
| sayNote | 5966 | 5 | — | 0100-giac-1.js |
| unanswered | 5973 | 7 | — | 0100-giac-1.js |
| exactCame | 5983 | 3 | — | 0100-giac-1.js |
| commitWork | 5986 | 270 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 6271 | 1 | — | 0100-giac-1.js |
| keptStale | 6272 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 6276 | 1 | — | 0100-giac-1.js |
| flashRecorded | 6280 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 6291 | 11 | — | 0100-giac-1.js |
| keepLine | 6302 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 6343 | 20 | — | 0100-giac-1.js |
| releaseKept | 6365 | 32 | kept | 0100-giac-1.js |
| keptRoom | 6398 | 1 | — | 0100-giac-1.js |
| keptCut | 6405 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6456 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6481 | 15 | defCount | 0100-giac-1.js |
| saveArgs | 6514 | 16 | — | 0100-giac-1.js |
| definitionKept | 6532 | 23 | — | 0100-giac-1.js |
| definitionMade | 6555 | 11 | — | 0100-giac-1.js |
| setInput | 6566 | 13 | — | 0100-giac-1.js |
| hasAns | 6585 | 1 | — | 0110-giac-2.js |
| ansResolved | 6586 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6607 | 7 | — | 0110-giac-2.js |
| announce | 6639 | 7 | — | 0110-giac-2.js |
| formBoxes | 6672 | 1 | — | 0110-giac-2.js |
| cfRow | 6674 | 1 | — | 0110-giac-2.js |
| cfCol | 6675 | 1 | — | 0110-giac-2.js |
| cfOp | 6676 | 1 | — | 0110-giac-2.js |
| cfBig | 6677 | 1 | — | 0110-giac-2.js |
| cfT | 6678 | 1 | — | 0110-giac-2.js |
| cfLbl | 6679 | 1 | — | 0110-giac-2.js |
| textWidth | 6779 | 1 | — | 0110-giac-2.js |
| cfTeX | 6781 | 1 | — | 0110-giac-2.js |
| renderTeX | 6782 | 4 | — | 0110-giac-2.js |
| scanBox | 6790 | 11 | — | 0110-giac-2.js |
| boxText | 6802 | 5 | — | 0110-giac-2.js |
| asUnknown | 6810 | 5 | — | 0110-giac-2.js |
| formUnknown | 6818 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6820 | 9 | — | 0110-giac-2.js |
| formVar | 6830 | 5 | — | 0110-giac-2.js |
| formValue | 6835 | 10 | — | 0110-giac-2.js |
| eqNames | 6846 | 4 | — | 0110-giac-2.js |
| countEq | 6850 | 1 | — | 0110-giac-2.js |
| formProblems | 6852 | 36 | — | 0110-giac-2.js |
| formMissing | 6889 | 9 | — | 0110-giac-2.js |
| openForm | 6899 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 7022 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 7084 | 24 | — | 0110-giac-2.js |
| matrixLayout | 7108 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 7158 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 7162 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 7197 | 7 | — | 0110-giac-2.js |
| showCellPos | 7204 | 5 | — | 0110-giac-2.js |
| matrixExpr | 7209 | 27 | — | 0110-giac-2.js |
| equationsLayout | 7238 | 10 | — | 0110-giac-2.js |
| saveEqCells | 7248 | 1 | — | 0110-giac-2.js |
| buildEquations | 7249 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 7283 | 2 | — | 0110-giac-2.js |
| removeEquation | 7285 | 10 | — | 0110-giac-2.js |
| eqVarNames | 7296 | 6 | — | 0110-giac-2.js |
| eqSide | 7303 | 5 | — | 0110-giac-2.js |
| solveExpr | 7308 | 13 | — | 0110-giac-2.js |
| matrixProblem | 7322 | 4 | — | 0110-giac-2.js |
| closeForm | 7326 | 11 | editTarget | 0110-giac-2.js |
| formNext | 7338 | 4 | — | 0110-giac-2.js |
| focusBox | 7345 | 8 | editTarget | 0110-giac-2.js |
| formMove | 7354 | 11 | — | 0110-giac-2.js |
| formEnter | 7368 | 17 | — | 0110-giac-2.js |
| formChanged | 7385 | 68 | — | 0110-giac-2.js |
| revealResult | 7457 | 14 | — | 0110-giac-2.js |
| formInsert | 7472 | 16 | — | 0110-giac-2.js |
| formCalculate | 7488 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7521 | 8 | — | 0110-giac-2.js |
| formRestore | 7529 | 8 | — | 0110-giac-2.js |
| formRemember | 7538 | 19 | — | 0110-giac-2.js |
| keepDraft | 7560 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7565 | 5 | — | 0110-giac-2.js |
| formStep | 7571 | 14 | — | 0110-giac-2.js |
| formClear | 7585 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7596 | 23 | — | 0110-giac-2.js |
| matrixCells | 7620 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7630 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7643 | 8 | — | 0110-giac-2.js |
| tableIn | 7660 | 18 | — | 0110-giac-2.js |
| splitRow | 7678 | 1 | — | 0110-giac-2.js |
| pasteValue | 7694 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7702 | 10 | — | 0110-giac-2.js |
| pastedValues | 7713 | 7 | — | 0110-giac-2.js |
| pastedCells | 7721 | 8 | — | 0110-giac-2.js |
| pasteText | 7731 | 6 | — | 0110-giac-2.js |
| clipApi | 7740 | 1 | — | 0110-giac-2.js |
| clipShow | 7743 | 4 | — | 0110-giac-2.js |
| clipLook | 7747 | 8 | — | 0110-giac-2.js |
| clipPaste | 7755 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7768 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7837 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7846 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7875 | 27 | — | 0110-giac-2.js |
| parseBlock | 7903 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7917 | 21 | — | 0110-giac-2.js |
| formPaste | 7938 | 28 | — | 0110-giac-2.js |
| splitTop | 7968 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7979 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 8022 | 9 | — | 0110-giac-2.js |
| hasX | 8037 | 1 | — | 0110-giac-2.js |
| r6 | 8038 | 1 | — | 0110-giac-2.js |
| eqVars | 8039 | 4 | — | 0110-giac-2.js |
| formGraphable | 8043 | 19 | — | 0110-giac-2.js |
| resultNumbers | 8063 | 12 | — | 0110-giac-2.js |
| around | 8075 | 1 | — | 0110-giac-2.js |
| pairText | 8077 | 1 | — | 0110-giac-2.js |
| formGraph | 8078 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 8162 | 11 | — | 0120-giac-3.js |
| plotSystem | 8174 | 15 | — | 0120-giac-3.js |
| matrixRows | 8200 | 15 | — | 0120-giac-3.js |
| graphRoute | 8215 | 39 | — | 0120-giac-3.js |
| graphOf | 8254 | 23 | — | 0120-giac-3.js |
| graphLabel | 8278 | 2 | — | 0120-giac-3.js |
| plottable | 8285 | 3 | — | 0120-giac-3.js |
| updateNextBox | 8294 | 1 | — | 0120-giac-3.js |
| beforeClose | 8296 | 4 | — | 0120-giac-3.js |
| selectBox | 8302 | 17 | — | 0120-giac-3.js |
| firstPart | 8321 | 1 | — | 0120-giac-3.js |
| referenceParts | 8335 | 1 | — | 0120-giac-3.js |
| referenceText | 8336 | 1 | — | 0120-giac-3.js |
| replaceRefs | 8337 | 1 | — | 0120-giac-3.js |
| lineRefs | 8339 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 8340 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 8367 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8389 | 1 | — | 0120-giac-3.js |
| asValue | 8392 | 1 | — | 0120-giac-3.js |
| refsPut | 8394 | 23 | — | 0120-giac-3.js |
| putAns | 8423 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8434 | 1 | — | 0120-giac-3.js |
| isOwnName | 8445 | 1 | — | 0120-giac-3.js |
| ansApart | 8446 | 1 | — | 0120-giac-3.js |
| ansFixed | 8447 | 12 | — | 0120-giac-3.js |
| ansNot | 8459 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8473 | 1 | — | 0120-giac-3.js |
| hasConstant | 8506 | 4 | — | 0120-giac-3.js |
| rowValue | 8511 | 9 | — | 0120-giac-3.js |
| wrapValue | 8525 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8528 | 7 | — | 0120-giac-3.js |
| roundHowText | 8536 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8542 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8548 | 1 | — | 0120-giac-3.js |
| sureZeros | 8553 | 6 | — | 0120-giac-3.js |
| endsOf | 8560 | 4 | — | 0120-giac-3.js |
| endsOfEach | 8564 | 1 | — | 0120-giac-3.js |
| farFrom | 8566 | 8 | — | 0120-giac-3.js |
| halfUlp | 8575 | 1 | — | 0120-giac-3.js |
| keptValue | 8583 | 11 | — | 0120-giac-3.js |
| applyUnc | 8596 | 1 | — | 0120-giac-3.js |
| settlePM | 8601 | 1 | — | 0120-giac-3.js |
| settleUnc | 8606 | 24 | — | 0120-giac-3.js |
| pmRight | 8647 | 1 | — | 0120-giac-3.js |
| lossKind | 8648 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8663 | 1 | — | 0120-giac-3.js |
| lossFound | 8667 | 18 | — | 0120-giac-3.js |
| settleLoss | 8687 | 35 | — | 0120-giac-3.js |
| lossPreview | 8724 | 6 | — | 0120-giac-3.js |
| decParts | 8732 | 1 | — | 0120-giac-3.js |
| sigDigits | 8734 | 1 | — | 0120-giac-3.js |
| roundSig | 8736 | 1 | — | 0120-giac-3.js |
| decAgree | 8738 | 1 | — | 0120-giac-3.js |
| curPrecision | 8740 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8744 | 1 | — | 0120-giac-3.js |
| ansBack | 8760 | 9 | ansLater | 0120-giac-3.js |
| isSure | 8777 | 1 | — | 0120-giac-3.js |
| bigGet | 8783 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8786 | 1 | — | 0120-giac-3.js |
| bigTried | 8787 | 1 | — | 0120-giac-3.js |
| hpGet | 8788 | 1 | — | 0120-giac-3.js |
| selUnc | 8792 | 5 | — | 0120-giac-3.js |
| lineUsable | 8798 | 1 | — | 0120-giac-3.js |
| refApprox | 8800 | 7 | — | 0120-giac-3.js |
| refineRefs | 8811 | 36 | — | 0120-giac-3.js |
| askExact | 8857 | 8 | — | 0120-giac-3.js |
| askValue | 8865 | 14 | — | 0120-giac-3.js |
| sameAsShown | 8881 | 23 | — | 0120-giac-3.js |
| knowSure | 8906 | 26 | — | 0120-giac-3.js |
| sureRefs | 8933 | 6 | — | 0120-giac-3.js |
| lineAgain | 8944 | 1 | — | 0120-giac-3.js |
| ungrouped | 8945 | 1 | — | 0120-giac-3.js |
| bigExact | 8946 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8987 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8999 | 6 | — | 0120-giac-3.js |
| isFunctionName | 9005 | 4 | — | 0120-giac-3.js |
| insertResult | 9010 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 9048 | 9 | — | 0120-giac-3.js |
| dropTapMark | 9057 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 9059 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 9065 | 1 | — | 0120-giac-3.js |
| paintTapMark | 9066 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 9074 | 1 | — | 0120-giac-3.js |
| renderHistory | 9082 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 9121 | 6 | — | 0120-giac-3.js |
| drawOlder | 9127 | 16 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 9144 | 1 | — | 0120-giac-3.js |
| prettyExpr | 9148 | 12 | — | 0120-giac-3.js |
| historyItem | 9161 | 62 | — | 0120-giac-3.js |
| fitResultBox | 9225 | 21 | — | 0120-giac-3.js |
| fitMatrices | 9251 | 16 | — | 0120-giac-3.js |
| oneItems | 9274 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 9275 | 1 | — | 0120-giac-3.js |
| oneLineMay | 9276 | 11 | — | 0120-giac-3.js |
| oneLines | 9287 | 14 | — | 0120-giac-3.js |
| edgeFade | 9303 | 6 | — | 0120-giac-3.js |
| fadeSel | 9313 | 1 | — | 0120-giac-3.js |
| fadesIn | 9314 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 9327 | 9 | — | 0120-giac-3.js |
| bindLongPress | 9340 | 27 | — | 0120-giac-3.js |
| placeNumbers | 9374 | 16 | numQ | 0120-giac-3.js |
| lineFsMax | 9396 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9397 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9405 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9440 | 1 | — | 0120-giac-3.js |
| historyMenu | 9441 | 93 | — | 0120-giac-3.js |
| functionOfX | 9536 | 8 | — | 0120-giac-3.js |
| outerParens | 9545 | 5 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9560 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9619 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9629 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9641 | 15 | — | 0130-next-steps-and-details-1.js |
| runStep | 9656 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9661 | 12 | — | 0130-next-steps-and-details-1.js |
| formSays | 9674 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9676 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9689 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9692 | 14 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9713 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9719 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9720 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9727 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9757 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9758 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9762 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9780 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9898 | 41 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9946 | 189 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 10135 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 10197 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 10232 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 10253 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 11367 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11381 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11384 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11390 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11391 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11408 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11412 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11413 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11425 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11435 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11497 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11537 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11670 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11707 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11714 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11715 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11727 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11728 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11729 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11730 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11736 | 27 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11763 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11775 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11782 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11798 | 47 | — | 0150-a-line-of-the.js |
| liveCell | 11852 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11894 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11903 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11912 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11921 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11931 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11947 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11955 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11961 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11977 | 1 | — | 0150-a-line-of-the.js |
| endHistEdit | 11981 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11993 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11994 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11996 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11999 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 12005 | 12 | — | 0150-a-line-of-the.js |
| mayHide | 12021 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 12022 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 12024 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 12031 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 12052 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 12063 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 12074 | 19 | — | 0150-a-line-of-the.js |
| ownAns | 12097 | 9 | — | 0150-a-line-of-the.js |
| heldFor | 12107 | 6 | — | 0150-a-line-of-the.js |
| memValue | 12117 | 6 | — | 0150-a-line-of-the.js |
| memPut | 12124 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 12132 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 12133 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 12182 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 12186 | 12 | — | 0150-a-line-of-the.js |
| recalcNamed | 12198 | 45 | — | 0150-a-line-of-the.js |
| spreadAsked | 12252 | 7 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 12264 | 14 | — | 0150-a-line-of-the.js |
| defAbove | 12282 | 1 | — | 0150-a-line-of-the.js |
| namesOf | 12283 | 1 | — | 0150-a-line-of-the.js |
| usedInDef | 12284 | 1 | — | 0150-a-line-of-the.js |
| namesPast | 12284 | 1 | — | 0150-a-line-of-the.js |
| nameGone | 12284 | 1 | — | 0150-a-line-of-the.js |
| ownNames | 12288 | 11 | — | 0150-a-line-of-the.js |
| staleNote | 12299 | 1 | — | 0150-a-line-of-the.js |
| goneMessage | 12300 | 1 | — | 0150-a-line-of-the.js |
| giveLine | 12306 | 16 | — | 0150-a-line-of-the.js |
| giveNames | 12323 | 6 | — | 0150-a-line-of-the.js |
| namesBack | 12330 | 7 | — | 0150-a-line-of-the.js |
| editDependents | 12341 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 12349 | 25 | — | 0150-a-line-of-the.js |
| isAnsNow | 12377 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 12379 | 14 | — | 0150-a-line-of-the.js |
| redrawEntries | 12393 | 11 | — | 0150-a-line-of-the.js |
| revealHistLine | 12408 | 32 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12441 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12455 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12462 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12463 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12475 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12480 | 161 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12642 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12652 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12670 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12679 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12700 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12706 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12727 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12733 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12743 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12758 | 25 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12791 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12796 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12835 | 12 | — | 0150-a-line-of-the.js |
| sheetName | 12863 | 4 | — | 0150-a-line-of-the.js |
| layers | 12867 | 17 | — | 0150-a-line-of-the.js |
| panel | 12886 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12931 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 13006 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 13037 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 13054 | 50 | — | 0150-a-line-of-the.js |
| openRates | 13105 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 13135 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 13162 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 13167 | 14 | — | 0160-examples.js |
| runStarter | 13181 | 6 | nextOpts | 0160-examples.js |
| inRadians | 13191 | 1 | — | 0160-examples.js |
| useExample | 13333 | 4 | — | 0160-examples.js |
| openExamples | 13337 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 13373 | 8 | — | 0170-catalogs.js |
| readCatalog | 13388 | 33 | — | 0170-catalogs.js |
| addPrefixed | 13454 | 8 | — | 0170-catalogs.js |
| addCurrencies | 13462 | 7 | — | 0170-catalogs.js |
| catName | 13510 | 1 | — | 0170-catalogs.js |
| openCatalog | 13680 | 67 | — | 0170-catalogs.js |
| localName | 13752 | 8 | — | 0170-catalogs.js |
| catalogRow | 13760 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13800 | 6 | — | 0170-catalogs.js |
| argSep | 13808 | 1 | — | 0170-catalogs.js |
| syntaxText | 13809 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13820 | 4 | — | 0170-catalogs.js |
| useItem | 13824 | 5 | — | 0170-catalogs.js |
| unitText | 13867 | 5 | — | 0170-catalogs.js |
| loadSugData | 13872 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13879 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13907 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13923 | 15 | — | 0170-catalogs.js |
| unitsIn | 13940 | 14 | — | 0170-catalogs.js |
| unitNote | 13954 | 1 | — | 0170-catalogs.js |
| conversionChips | 13994 | 13 | — | 0170-catalogs.js |
| nameChips | 14009 | 40 | — | 0170-catalogs.js |
| unitCategory | 14050 | 4 | — | 0170-catalogs.js |
| showSuggest | 14054 | 11 | — | 0170-catalogs.js |
| applySuggest | 14066 | 21 | — | 0170-catalogs.js |
| ARG_WORDS | 14092 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 14134 | 62 | — | 0170-catalogs.js |
| argContext | 14202 | 18 | — | 0170-catalogs.js |
| updateArgHint | 14220 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 14257 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 14289 | 1 | — | 0180-plot.js |
| topParts | 14291 | 12 | — | 0180-plot.js |
| topEquals | 14304 | 9 | — | 0180-plot.js |
| polarText | 14314 | 1 | — | 0180-plot.js |
| lineItems | 14316 | 28 | — | 0180-plot.js |
| equal2dKey | 14348 | 1 | — | 0180-plot.js |
| equal2dFor | 14349 | 9 | — | 0180-plot.js |
| plotItems | 14358 | 7 | — | 0180-plot.js |
| itemDefines | 14368 | 1 | — | 0180-plot.js |
| boxKind | 14383 | 1 | — | 0180-plot.js |
| tRange | 14385 | 1 | — | 0180-plot.js |
| sampleCurve | 14387 | 28 | — | 0180-plot.js |
| marchCells | 14417 | 48 | — | 0180-plot.js |
| gridAxis | 14465 | 1 | — | 0180-plot.js |
| computeImplicit | 14467 | 50 | — | 0180-plot.js |
| implicitWindow | 14518 | 8 | — | 0180-plot.js |
| shownExpr | 14529 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14541 | 1 | — | 0190-sliders.js |
| fkLetters | 14544 | 4 | — | 0190-sliders.js |
| sliderLetters | 14548 | 10 | — | 0190-sliders.js |
| withSliders | 14559 | 4 | — | 0190-sliders.js |
| sliderOf | 14566 | 9 | — | 0190-sliders.js |
| sliderSet | 14575 | 5 | — | 0190-sliders.js |
| sliderValues | 14580 | 5 | — | 0190-sliders.js |
| sliderShown | 14585 | 1 | — | 0190-sliders.js |
| sliderBox | 14588 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14716 | 22 | — | 0190-sliders.js |
| sliderGif | 14740 | 39 | — | 0190-sliders.js |
| frameWithBand | 14780 | 12 | — | 0190-sliders.js |
| closedCurve | 14794 | 6 | — | 0190-sliders.js |
| selfCrossings | 14806 | 35 | — | 0190-sliders.js |
| crossesItself | 14841 | 40 | — | 0190-sliders.js |
| polarCover | 14890 | 42 | — | 0190-sliders.js |
| overlapShare | 14932 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14972 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 15003 | 1 | — | 0190-sliders.js |
| curveValue | 15004 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 15025 | 23 | — | 0190-sliders.js |
| computeCurves | 15048 | 12 | — | 0190-sliders.js |
| curvesBox | 15061 | 8 | — | 0190-sliders.js |
| drawCurves | 15069 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 15089 | 10 | — | 0190-sliders.js |
| openPlot | 15099 | 213 | — | 0190-sliders.js |
| openPlotWith | 15320 | 30 | — | 0190-sliders.js |
| askEngine | 15355 | 4 | — | 0190-sliders.js |
| askNumber | 15364 | 4 | — | 0190-sliders.js |
| askText | 15370 | 1 | — | 0190-sliders.js |
| withoutC | 15374 | 8 | — | 0190-sliders.js |
| applyPending | 15383 | 45 | — | 0190-sliders.js |
| compute | 15428 | 98 | — | 0190-sliders.js |
| autoView | 15526 | 50 | — | 0190-sliders.js |
| ctlRoom | 15577 | 4 | — | 0190-sliders.js |
| withoutRoom | 15582 | 5 | — | 0190-sliders.js |
| gifRoom | 15588 | 5 | — | 0190-sliders.js |
| niceStep | 15593 | 6 | — | 0190-sliders.js |
| fmt | 15600 | 7 | — | 0190-sliders.js |
| gridValues | 15609 | 8 | — | 0190-sliders.js |
| viewOk | 15618 | 4 | — | 0190-sliders.js |
| draw | 15622 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15733 | 27 | — | 0190-sliders.js |
| shortValue | 15762 | 10 | — | 0190-sliders.js |
| zoom | 15772 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15803 | 134 | — | 0190-sliders.js |
| showPoint | 15937 | 22 | — | 0190-sliders.js |
| setItems | 15960 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15992 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 16040 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 16041 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 16046 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 16065 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 16069 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 16070 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 16085 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 16114 | 10 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 16128 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 16153 | 52 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 16215 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 16220 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 16221 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 16223 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 16227 | 10 | — | 0210-integrals-for-lengths-areas.js |
| arcText | 16239 | 13 | — | 0210-integrals-for-lengths-areas.js |
| symText | 16253 | 5 | — | 0210-integrals-for-lengths-areas.js |
| surfaceText | 16259 | 4 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 16268 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 16294 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 16312 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 16336 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 16348 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 16357 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 16360 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 16362 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 16370 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 16390 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 16413 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 16421 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 16423 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 16437 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 16463 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 16465 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 16471 | 15 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16493 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16495 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16515 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16538 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16544 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16551 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16573 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16604 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16610 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16620 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16652 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16672 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16674 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16684 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16702 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16710 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16717 | 14 | — | 0220-only-where-the-functions.js |
| intersectParts | 16734 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16746 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16759 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16761 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16766 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16772 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16773 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16775 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16776 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16783 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16793 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16801 | 51 | — | 0220-only-where-the-functions.js |
| cuspsOf | 16853 | 19 | — | 0220-only-where-the-functions.js |
| arcByValues | 16874 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16879 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16887 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16902 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16934 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 17003 | 65 | — | 0230-area.js |
| syncAreaBox | 17069 | 8 | — | 0230-area.js |
| setAreaOpen | 17079 | 11 | — | 0230-area.js |
| revToggled | 17092 | 11 | — | 0230-area.js |
| revFailed | 17111 | 6 | — | 0230-area.js |
| revLit | 17117 | 1 | — | 0230-area.js |
| revTo3d | 17118 | 25 | — | 0230-area.js |
| revHint | 17145 | 13 | — | 0230-area.js |
| revReady | 17160 | 7 | — | 0230-area.js |
| buildShapes | 17171 | 27 | — | 0230-area.js |
| buildShapes2d | 17198 | 1 | — | 0230-area.js |
| drawShape2d | 17201 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 17213 | 23 | — | 0230-area.js |
| areaG | 17236 | 1 | — | 0230-area.js |
| areaTyped | 17240 | 1 | — | 0230-area.js |
| areaPairChanged | 17241 | 69 | — | 0230-area.js |
| areaEdgeMoved | 17313 | 16 | — | 0230-area.js |
| findCrossings | 17333 | 44 | — | 0230-area.js |
| crossingsOver | 17380 | 12 | — | 0230-area.js |
| short | 17393 | 1 | — | 0230-area.js |
| splitRoots | 17395 | 8 | — | 0230-area.js |
| computeArea | 17406 | 12 | — | 0230-area.js |
| areaNotDrawn | 17419 | 10 | — | 0230-area.js |
| areaKey | 17430 | 4 | — | 0230-area.js |
| showAreaMode | 17434 | 7 | — | 0230-area.js |
| setAreaMode | 17441 | 11 | — | 0230-area.js |
| revealArea | 17453 | 9 | — | 0230-area.js |
| computeAreaOnly | 17463 | 95 | — | 0230-area.js |
| seriesY | 17560 | 11 | — | 0230-area.js |
| drawArea | 17571 | 88 | — | 0230-area.js |
| fmtK | 17660 | 5 | — | 0230-area.js |
| revState | 17666 | 4 | — | 0230-area.js |
| revUndoable | 17670 | 12 | — | 0230-area.js |
| revRestore | 17682 | 7 | — | 0230-area.js |
| revOpen | 17690 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17709 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17710 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17712 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17717 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17729 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17732 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17745 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17760 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17809 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17816 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17823 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17834 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17857 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17878 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17892 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17902 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17906 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 17961 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 17963 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 18109 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 18136 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 18227 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 18373 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 18405 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 18418 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 18434 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 18435 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 18437 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 18449 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 18462 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 18469 | 4 | — | 0240-solids-of-revolution.js |
| radText | 18473 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18484 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18690 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18707 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18873 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18891 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18894 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18918 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18938 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18945 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 18970 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 18983 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 19049 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 19162 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 19197 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 19210 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 19240 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 19262 | 1 | — | 0260-volume.js |
| shapeTo3d | 19264 | 7 | — | 0260-volume.js |
| buildVolume3d | 19271 | 146 | — | 0260-volume.js |
| volumeAuto | 19419 | 10 | — | 0260-volume.js |
| volumeAndSurface | 19431 | 7 | — | 0260-volume.js |
| drawSphere | 19440 | 26 | — | 0260-volume.js |
| clearVolume | 19467 | 8 | — | 0260-volume.js |
| setVolumeShade | 19477 | 15 | — | 0260-volume.js |
| solidNow | 19500 | 7 | — | 0260-volume.js |
| showSolidValues | 19507 | 17 | — | 0260-volume.js |
| solidRefresh | 19525 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19530 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19537 | 30 | — | 0260-volume.js |
| volumeSetup | 19568 | 10 | — | 0260-volume.js |
| realRegion | 19588 | 10 | — | 0260-volume.js |
| findRealRegion | 19598 | 58 | — | 0260-volume.js |
| signChanges | 19657 | 9 | — | 0260-volume.js |
| polar | 19666 | 1 | — | 0260-volume.js |
| regionExpr | 19669 | 6 | — | 0260-volume.js |
| regionNumeric | 19677 | 10 | — | 0260-volume.js |
| regionDigits | 19688 | 1 | — | 0260-volume.js |
| regionExact | 19694 | 1 | — | 0260-volume.js |
| regionIntegral | 19697 | 8 | — | 0260-volume.js |
| aboutValue | 19706 | 1 | — | 0260-volume.js |
| computeVolume | 19709 | 32 | — | 0260-volume.js |
| encOffer | 19744 | 9 | — | 0260-volume.js |
| computeSurface | 19755 | 71 | — | 0260-volume.js |
| encD | 19849 | 1 | — | 0260-volume.js |
| encGrid | 19851 | 5 | — | 0260-volume.js |
| encParts | 19857 | 22 | — | 0260-volume.js |
| encEdge | 19881 | 14 | — | 0260-volume.js |
| nearSimples | 19896 | 12 | — | 0260-volume.js |
| nearSimple | 19908 | 1 | — | 0260-volume.js |
| shiftSq | 19910 | 1 | — | 0260-volume.js |
| encValues | 19912 | 1 | — | 0260-volume.js |
| encRound | 19914 | 39 | — | 0260-volume.js |
| encRect | 19955 | 33 | — | 0260-volume.js |
| encSum | 19990 | 28 | — | 0260-volume.js |
| encNumeric | 20020 | 6 | — | 0260-volume.js |
| encText | 20027 | 12 | — | 0260-volume.js |
| encExpr | 20041 | 13 | — | 0260-volume.js |
| encIntegral | 20056 | 20 | — | 0260-volume.js |
| encRegion | 20079 | 34 | — | 0260-volume.js |
| computeEnclosed | 20114 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 20204 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 20205 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 20218 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 20230 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 20251 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 20253 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 20353 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 20426 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 20443 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 20443 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 20445 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 20453 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 20468 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 20476 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20482 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20517 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20527 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20539 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20623 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20629 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20638 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20717 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20719 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20728 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20753 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20784 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20850 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20870 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20883 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20894 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20895 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20901 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20959 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 20960 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 20960 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 20961 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 20962 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 20963 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 20964 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 21001 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 21015 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 21016 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 21022 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 21046 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 21055 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 21090 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 21097 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 21100 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 21107 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 21125 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 21132 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 21160 | 6 | — | 0290-3d-plot-1.js |
| hexRgb | 21166 | 1 | — | 0290-3d-plot-1.js |
| build3d | 21167 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 21357 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 21370 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 21420 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 21428 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 21444 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21478 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21496 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21497 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21504 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21510 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21522 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21527 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21542 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21561 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21582 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21632 | 10 | — | 0290-3d-plot-1.js |
| labText | 21643 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21646 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21647 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21658 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21673 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21678 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21697 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21712 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21741 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21743 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21745 | 1 | — | 0290-3d-plot-1.js |
| digits | 21747 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21757 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21761 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21768 | 29 | — | 0290-3d-plot-1.js |
| digText | 21798 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21807 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21809 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21811 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21815 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21827 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21907 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21916 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21932 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21939 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 22112 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 22139 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 22168 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 22189 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 22201 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 22214 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 22227 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 22285 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 22288 | 12 | — | 0290-3d-plot-1.js |
| specRims | 22317 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 22395 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 22426 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 22467 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22512 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22519 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22525 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22534 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22539 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22545 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22546 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22547 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22551 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22552 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22553 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22561 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22613 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22637 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22694 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22724 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22757 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22781 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22788 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22847 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22854 | 177 | — | 0300-3d-plot-2.js |
| matLook | 23065 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 23084 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 23127 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 23130 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 23131 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 23133 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 23137 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 23143 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 23258 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 23307 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 23327 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 23462 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23475 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23532 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23653 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23818 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23861 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 24062 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 24083 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 24085 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 24096 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 24115 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 24146 | 1 | — | 0310-3d-plot-3.js |
| pp | 24148 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 24151 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 24158 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 24168 | 5 | — | 0310-3d-plot-3.js |
| earClip | 24175 | 32 | — | 0310-3d-plot-3.js |
| revolve | 24213 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 24253 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 24261 | 5 | — | 0310-3d-plot-3.js |
| extrude | 24268 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 24298 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 24300 | 5 | — | 0310-3d-plot-3.js |
| headPts | 24307 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 24324 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 24338 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 24413 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24528 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24598 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24627 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24680 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24705 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24764 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24776 | 251 | — | 0310-3d-plot-3.js |
| modelData | 25028 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 25032 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25819 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25832 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25853 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25884 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 26104 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 26105 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 26107 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 26116 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 26117 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 26119 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 26122 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 26123 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 26129 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 26140 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 26141 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 26154 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 26187 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 26201 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 26221 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 26244 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 26268 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 26288 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 26305 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 26310 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 26316 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 26330 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 26331 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 26348 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 26374 | 11 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 26388 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 26412 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 26425 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 26452 | 534 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 26996 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 27002 | 1 | — | 0340-solid-from-a-profile.js |
| pfRises | 27006 | 1 | — | 0340-solid-from-a-profile.js |
| pfDec | 27007 | 1 | — | 0340-solid-from-a-profile.js |
| pfFrom | 27008 | 5 | — | 0340-solid-from-a-profile.js |
| pfPoints | 27014 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 27033 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 27091 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 27095 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 27101 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 27109 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 27122 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 27327 | 50 | sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 27384 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 27387 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 27390 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 27391 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 27392 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 27418 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 27425 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 27437 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 27446 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 27466 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27489 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27495 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27499 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27518 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27556 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27600 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27634 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27636 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27637 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27643 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27645 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27657 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27670 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27682 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27693 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27712 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27725 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27747 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27754 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27766 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27771 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27816 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27844 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27859 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27907 | 247 | — | 0370-volume-from-measured-values.js |
| showSphere | 28155 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 28180 | 14 | — | 0380-user-definitions.js |
| noteNames | 28195 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 28214 | 8 | — | 0380-user-definitions.js |
| noArgument | 28223 | 1 | — | 0380-user-definitions.js |
| savedForm | 28225 | 5 | — | 0380-user-definitions.js |
| defineAgain | 28230 | 30 | — | 0380-user-definitions.js |
| renameDef | 28264 | 9 | — | 0380-user-definitions.js |
| keepSaved | 28275 | 5 | — | 0380-user-definitions.js |
| defsNow | 28323 | 4 | — | 0380-user-definitions.js |
| definitionBack | 28329 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 28345 | 1 | — | 0380-user-definitions.js |
| openDefs | 28346 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 28501 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 28509 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 28528 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28556 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28567 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28568 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 28580 | 6 | — | 0400-history-search-selection.js |
| closeHistSearch | 28587 | 7 | histQuery | 0400-history-search-selection.js |
| filterSoon | 28596 | 4 | — | 0400-history-search-selection.js |
| filterHistory | 28600 | 27 | — | 0400-history-search-selection.js |
| openHistSelect | 28646 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28667 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28679 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28692 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28705 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28706 | 28 | — | 0400-history-search-selection.js |
| selKey | 28739 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28740 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28764 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28789 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28797 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28826 | 6 | — | 0400-history-search-selection.js |
| sameUnit | 28833 | 12 | — | 0400-history-search-selection.js |
| numbersOf | 28847 | 15 | — | 0400-history-search-selection.js |
| selMore | 28862 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 28935 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28940 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 28952 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 28953 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 28969 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 28978 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 29015 | 12 | — | 0410-memory-keys.js |
| memDecimal | 29029 | 7 | — | 0410-memory-keys.js |
| showMemory | 29036 | 12 | — | 0410-memory-keys.js |
| memOp | 29054 | 19 | memory | 0410-memory-keys.js |
| unitNow | 29074 | 1 | — | 0410-memory-keys.js |
| memRecall | 29083 | 3 | — | 0410-memory-keys.js |
| memAdd | 29088 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_24 | 29160 | 17 | — | 0420-what-is-new.js |
| NEWS_231 | 29178 | 15 | — | 0420-what-is-new.js |
| NEWS_23 | 29193 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 29210 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 29215 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 29232 | 9 | — | 0420-what-is-new.js |
| newsOlder | 29242 | 5 | — | 0420-what-is-new.js |
| CARDS | 29249 | 8 | — | 0420-what-is-new.js |
| tryTextbook | 29258 | 5 | — | 0420-what-is-new.js |
| closeNews | 29265 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 29266 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 29310 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 29333 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 29334 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 29337 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 29348 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 29350 | 4 | — | 0430-display-digits-per-screen.js |
| deviceRegion | 29378 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 29384 | 7 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 29392 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 29397 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 29406 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 29456 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 29458 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 29474 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 29484 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 29494 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 29502 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 29504 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 29525 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 29547 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 29565 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 29574 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 29591 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 29594 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 29600 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 29609 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 29619 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 29630 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29655 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29659 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29666 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29687 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29688 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29702 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29708 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29714 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29729 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29833 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29840 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 29868 | 4 | — | 0440-everyday-calculations.js |
| readBox | 29874 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 29883 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 29890 | 4 | — | 0440-everyday-calculations.js |
| monthsOf | 29897 | 1 | — | 0440-everyday-calculations.js |
| decOf | 29903 | 3 | — | 0440-everyday-calculations.js |
| decShown | 29908 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 29913 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 29914 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 29915 | 7 | — | 0440-everyday-calculations.js |
| numBox | 29924 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 29929 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 29940 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 29947 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 29971 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 29974 | 12 | — | 0440-everyday-calculations.js |
| notNumber | 29988 | 1 | — | 0440-everyday-calculations.js |
| oddBox | 29989 | 4 | — | 0440-everyday-calculations.js |
| toolSaved | 29998 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 30029 | 1 | — | 0440-everyday-calculations.js |
| taxRates | 30039 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 30044 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 30047 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 30050 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 30054 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 30065 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 30084 | 223 | — | 0440-everyday-calculations.js |
| showTable | 30309 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 30326 | 1 | — | 0440-everyday-calculations.js |
| csvText | 30328 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 30336 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 30340 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 30347 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 30356 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 30363 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 30370 | 14 | — | 0440-everyday-calculations.js |
| ROUNDING | 30393 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 30394 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 30398 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 30410 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 30424 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 30486 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 30519 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 30606 | 13 | — | 0440-everyday-calculations.js |
| moneyExamples | 30623 | 4 | — | 0440-everyday-calculations.js |
| amountSaid | 30628 | 6 | — | 0440-everyday-calculations.js |
| openSplitTool | 30634 | 33 | — | 0440-everyday-calculations.js |
| fxOf | 30672 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 30674 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30676 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30679 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30686 | 1 | — | 0440-everyday-calculations.js |
| grown | 30689 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30691 | 77 | — | 0440-everyday-calculations.js |
| yearLabel | 30771 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30773 | 34 | — | 0440-everyday-calculations.js |
| investLine | 30813 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 30820 | 1 | — | 0445-everyday-calculations-2.js |
| money | 30822 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 30823 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 30825 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 30825 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 30827 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 30829 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 30832 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 30836 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 30836 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 30838 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 30839 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 30840 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 30842 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 30844 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 30857 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 30861 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 30862 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 30866 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 30925 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 30935 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 30945 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 31043 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 31117 | 49 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 31168 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 31245 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 31289 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 31299 | 58 | — | 0445-everyday-calculations-2.js |
| eraOf | 31361 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 31368 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 31370 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 31390 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 31391 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 31392 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 31394 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 31397 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 31398 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 31444 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 31459 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 31463 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 31469 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 31475 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 31522 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 31538 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 31540 | 5 | — | 0460-statistics-1.js |
| statNum | 31546 | 12 | — | 0460-statistics-1.js |
| statNumAll | 31561 | 5 | — | 0460-statistics-1.js |
| statVal | 31570 | 4 | — | 0460-statistics-1.js |
| statPlain | 31582 | 3 | — | 0460-statistics-1.js |
| statTextTo | 31593 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 31605 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 31617 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 31630 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 31637 | 4 | — | 0460-statistics-1.js |
| statMedian | 31647 | 1 | — | 0460-statistics-1.js |
| statSum | 31651 | 5 | — | 0460-statistics-1.js |
| statOne | 31657 | 17 | — | 0460-statistics-1.js |
| allSame | 31677 | 1 | — | 0460-statistics-1.js |
| statLine | 31680 | 17 | — | 0460-statistics-1.js |
| statR2 | 31699 | 10 | — | 0460-statistics-1.js |
| statModels | 31710 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 31827 | 5 | — | 0460-statistics-1.js |
| noteAmount | 31841 | 1 | — | 0460-statistics-1.js |
| notePut | 31842 | 1 | — | 0460-statistics-1.js |
| noteSum | 31843 | 1 | — | 0460-statistics-1.js |
| cellPut | 31846 | 1 | — | 0460-statistics-1.js |
| cellSum | 31847 | 1 | — | 0460-statistics-1.js |
| noteExpand | 31848 | 21 | — | 0460-statistics-1.js |
| slipKey | 31897 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 31899 | 155 | — | 0460-statistics-1.js |
| importDecode | 32071 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 32089 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 32110 | 7 | — | 0460-statistics-1.js |
| importParse | 32118 | 33 | — | 0460-statistics-1.js |
| importFailText | 32151 | 12 | — | 0460-statistics-1.js |
| messageSheet | 32165 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 32180 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 32256 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 32280 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 32286 | 2 | — | 0460-statistics-1.js |
| noteWord | 32290 | 1 | — | 0460-statistics-1.js |
| noteUses | 32292 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 32306 | 708 | statImport | 0460-statistics-1.js |
| statLgamma | 33019 | 9 | — | 0470-statistics-2.js |
| DISTS | 33029 | 7 | — | 0470-statistics-2.js |
| distCheck | 33038 | 7 | — | 0470-statistics-2.js |
| distPdf | 33046 | 14 | — | 0470-statistics-2.js |
| distMoments | 33081 | 7 | — | 0470-statistics-2.js |
| distRange | 33088 | 8 | — | 0470-statistics-2.js |
| distExpr | 33102 | 14 | — | 0470-statistics-2.js |
| chisqQuantile | 33117 | 12 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 33137 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 33180 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 33208 | 15 | — | 0470-statistics-2.js |
| niceTicks | 33224 | 8 | — | 0470-statistics-2.js |
| tickNum | 33232 | 1 | — | 0470-statistics-2.js |
| binStep | 33236 | 10 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 33247 | 1 | — | 0470-statistics-2.js |
| fitLocked | 33249 | 1 | — | 0470-statistics-2.js |
| statsNow | 33255 | 1 | — | 0470-statistics-2.js |
| statsWith | 33262 | 7 | — | 0470-statistics-2.js |
| statOneDec | 33274 | 20 | — | 0470-statistics-2.js |
| statSqrt | 33297 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 33311 | 750 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 34065 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 34071 | 5 | — | 0470-statistics-2.js |
| unitKind | 34089 | 1 | — | 0470-statistics-2.js |
| convUnits | 34092 | 1 | — | 0470-statistics-2.js |
| unitShort | 34094 | 1 | — | 0470-statistics-2.js |
| unitName | 34096 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 34098 | 1 | — | 0470-statistics-2.js |
| unitKindName | 34099 | 1 | — | 0470-statistics-2.js |
| unitGroup | 34101 | 1 | — | 0470-statistics-2.js |
| unitBeside | 34103 | 4 | — | 0470-statistics-2.js |
| plainText | 34113 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 34115 | 6 | — | 0470-statistics-2.js |
| currencySign | 34122 | 6 | — | 0470-statistics-2.js |
| currencyOtherSigns | 34129 | 5 | — | 0470-statistics-2.js |
| unitFlag | 34135 | 1 | — | 0470-statistics-2.js |
| usualUnits | 34137 | 2 | — | 0470-statistics-2.js |
| lastUnits | 34140 | 1 | — | 0470-statistics-2.js |
| unitParts | 34142 | 13 | — | 0470-statistics-2.js |
| unitWords | 34156 | 1 | — | 0470-statistics-2.js |
| unitFind | 34158 | 21 | — | 0470-statistics-2.js |
| pickUnit | 34180 | 33 | — | 0470-statistics-2.js |
| openConverter | 34215 | 5 | — | 0470-statistics-2.js |
| convertPane | 34227 | 6 | — | 0470-statistics-2.js |
| buildConverter | 34234 | 260 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolMatches | 34698 | 7 | — | 0480-tools-1.js |
| toolTexts | 34710 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 34723 | 1 | — | 0480-tools-1.js |
| loadIT0 | 34732 | 4 | — | 0480-tools-1.js |
| toolMoment | 34741 | 1 | — | 0480-tools-1.js |
| toolCopy | 34742 | 1 | — | 0480-tools-1.js |
| toolKeep | 34743 | 1 | — | 0480-tools-1.js |
| toolMemo | 34745 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 34746 | 1 | — | 0480-tools-1.js |
| itApi | 34747 | 8 | — | 0480-tools-1.js |
| loadCAD | 34756 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 34762 | 4 | — | 0480-tools-1.js |
| cadApi | 34766 | 12 | — | 0480-tools-1.js |
| openCAD | 34778 | 4 | — | 0480-tools-1.js |
| pickCad | 34784 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 34809 | 8 | — | 0480-tools-1.js |
| cadArrived | 34817 | 26 | — | 0480-tools-1.js |
| loadAR | 34844 | 1 | — | 0480-tools-1.js |
| loadAR0 | 34847 | 4 | — | 0480-tools-1.js |
| arApi | 34853 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 34860 | 3 | — | 0480-tools-1.js |
| loadTech | 34866 | 4 | — | 0480-tools-1.js |
| jsonOf | 34870 | 1 | — | 0480-tools-1.js |
| techApi | 34871 | 23 | — | 0480-tools-1.js |
| openTech | 34894 | 3 | — | 0480-tools-1.js |
| openToolLine | 34898 | 1 | — | 0480-tools-1.js |
| itKindOf | 34903 | 17 | — | 0480-tools-1.js |
| itWork | 34920 | 4 | — | 0480-tools-1.js |
| itPreview | 34925 | 8 | — | 0480-tools-1.js |
| itCommit | 34934 | 13 | — | 0480-tools-1.js |
| updateItBand | 34950 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 34966 | 3 | — | 0480-tools-1.js |
| useTool | 34969 | 12 | — | 0480-tools-1.js |
| toolRow | 34981 | 5 | — | 0480-tools-1.js |
| openTools | 34987 | 59 | — | 0480-tools-1.js |
| PH_CATS | 35055 | 2 | — | 0480-tools-1.js |
| PV | 35058 | 23 | — | 0480-tools-1.js |
| PHYS | 35083 | 146 | — | 0480-tools-1.js |
| typedSig | 35231 | 8 | — | 0480-tools-1.js |
| sigRound | 35243 | 17 | — | 0480-tools-1.js |
| unitShow | 35261 | 1 | — | 0480-tools-1.js |
| supNum | 35262 | 1 | — | 0480-tools-1.js |
| unitDim | 35265 | 8 | — | 0480-tools-1.js |
| closedExpr | 35276 | 1 | — | 0480-tools-1.js |
| physValue | 35277 | 16 | — | 0480-tools-1.js |
| physParse | 35294 | 6 | — | 0480-tools-1.js |
| physAsk | 35313 | 1 | — | 0480-tools-1.js |
| physGate | 35315 | 21 | — | 0480-tools-1.js |
| physSolve | 35336 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 35388 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 35585 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 35586 | 1 | — | 0480-tools-1.js |
| prRng | 35589 | 5 | — | 0480-tools-1.js |
| prGcd | 35594 | 1 | — | 0480-tools-1.js |
| prQ | 35595 | 1 | — | 0480-tools-1.js |
| prQtext | 35596 | 1 | — | 0480-tools-1.js |
| prPoly | 35599 | 9 | — | 0480-tools-1.js |
| prMake | 35609 | 75 | — | 0480-tools-1.js |
| prSteps | 35685 | 1 | — | 0480-tools-1.js |
| prAsk | 35686 | 6 | — | 0480-tools-1.js |
| prAnswer | 35693 | 8 | — | 0480-tools-1.js |
| prParts | 35702 | 7 | — | 0480-tools-1.js |
| prJudge | 35710 | 23 | — | 0480-tools-1.js |
| prHint | 35734 | 11 | — | 0480-tools-1.js |
| prRedo | 35745 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 35746 | 1 | — | 0480-tools-1.js |
| prRedoDel | 35747 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 35751 | 2 | — | 0480-tools-1.js |
| prIsIT | 35753 | 1 | — | 0480-tools-1.js |
| prSub | 35754 | 1 | — | 0480-tools-1.js |
| prGroup4 | 35755 | 1 | — | 0480-tools-1.js |
| prMakeIT | 35756 | 76 | — | 0480-tools-1.js |
| prAskIT | 35832 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 35858 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 35870 | 18 | — | 0480-tools-1.js |
| prHintIT | 35889 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 35917 | 32 | — | 0480-tools-1.js |
| itGoName | 36065 | 6 | — | 0490-tools-2.js |
| itGo | 36071 | 4 | — | 0490-tools-2.js |
| itIndexInto | 36076 | 23 | — | 0490-tools-2.js |
| openITIndex | 36099 | 12 | — | 0490-tools-2.js |
| prPrintPage | 36113 | 13 | — | 0490-tools-2.js |
| prPrint | 36126 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 36136 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 36246 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 36330 | 1 | — | 0490-tools-2.js |
| cardOf | 36339 | 1 | — | 0490-tools-2.js |
| levelName | 36340 | 1 | — | 0490-tools-2.js |
| openLearn | 36341 | 31 | — | 0490-tools-2.js |
| cardGraph | 36373 | 37 | — | 0490-tools-2.js |
| cardExample | 36414 | 18 | — | 0490-tools-2.js |
| cardSection | 36432 | 1 | — | 0490-tools-2.js |
| symLearned | 36449 | 1 | — | 0490-tools-2.js |
| symDictInto | 36450 | 25 | — | 0490-tools-2.js |
| symExample | 36479 | 7 | — | 0490-tools-2.js |
| symSlider | 36487 | 28 | — | 0490-tools-2.js |
| openSymCard | 36516 | 25 | — | 0490-tools-2.js |
| openSymPractice | 36543 | 33 | — | 0490-tools-2.js |
| openCard | 36577 | 35 | — | 0490-tools-2.js |
| autoArgs | 36613 | 1 | — | 0490-tools-2.js |
| openAutoCard | 36614 | 27 | — | 0490-tools-2.js |
| keyWhere | 36645 | 8 | — | 0490-tools-2.js |
| howShown | 36653 | 1 | — | 0490-tools-2.js |
| howGo | 36654 | 1 | — | 0490-tools-2.js |
| howRow | 36655 | 9 | — | 0490-tools-2.js |
| cardForLine | 36665 | 24 | — | 0490-tools-2.js |
| cardKeys | 36690 | 1 | — | 0490-tools-2.js |
| cardHow | 36695 | 7 | — | 0490-tools-2.js |
| lsE | 36703 | 1 | — | 0490-tools-2.js |
| lsS | 36704 | 1 | — | 0490-tools-2.js |
| ownText | 36706 | 1 | — | 0490-tools-2.js |
| lessonFill | 36717 | 10 | — | 0490-tools-2.js |
| prHow | 36729 | 1 | — | 0490-tools-2.js |
| unitSheet | 36732 | 10 | — | 0490-tools-2.js |
| newestLine | 36745 | 1 | — | 0490-tools-2.js |
| openToolId | 36746 | 1 | — | 0490-tools-2.js |
| open3dTry | 36748 | 7 | — | 0490-tools-2.js |
| needLine | 36755 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 36756 | 36 | — | 0490-tools-2.js |
| openAppCard | 36792 | 9 | — | 0490-tools-2.js |
| ownFormulas | 36811 | 4 | — | 0490-tools-2.js |
| openAreaTool | 36816 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 36824 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 36836 | 8 | — | 0500-lists.js |
| openLists | 36844 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 36868 | 2 | — | 0510-result-actions.js |
| copyActs | 36870 | 1 | — | 0510-result-actions.js |
| valueSheet | 36871 | 6 | — | 0510-result-actions.js |
| resultSheet | 36885 | 11 | — | 0510-result-actions.js |
| shownToEngine | 36898 | 7 | — | 0510-result-actions.js |
| keepResult | 36913 | 8 | — | 0510-result-actions.js |
| keepResultLine | 36923 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 37099 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 37307 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 37349 | 1 | — | 0520-settings.js |
| updateChips | 37350 | 12 | — | 0520-settings.js |
| fitBar | 37370 | 6 | — | 0520-settings.js |
| fitEntry | 37395 | 31 | — | 0520-settings.js |
| fieldInSight | 37428 | 6 | — | 0520-settings.js |
| setPrecisionNow | 37438 | 10 | — | 0520-settings.js |
| precisionOther | 37449 | 6 | — | 0520-settings.js |
| cycle | 37455 | 7 | — | 0520-settings.js |
| quickNow | 37466 | 1 | — | 0520-settings.js |
| quickSheet | 37467 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 37489 | 6 | — | 0520-settings.js |
| saveSettings | 37500 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 37518 | 5 | — | 0530-about.js |
| shareApp | 37524 | 6 | — | 0530-about.js |
| sendFeedback | 37532 | 9 | — | 0530-about.js |
| openAbout | 37541 | 53 | — | 0530-about.js |
| loadLicenses | 37595 | 10 | — | 0530-about.js |
| openLicenses | 37605 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 37634 | 1 | — | 0540-pro.js |
| proPrompt | 37640 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 37677 | 5 | — | 0540-pro.js |
| openTerms | 37685 | 1 | — | 0540-pro.js |
| cautionLine | 37691 | 4 | — | 0540-pro.js |
| joinSentences | 37696 | 4 | — | 0540-pro.js |
| PRO_FIXED | 37701 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 37713 | 1 | — | 0540-pro.js |
| PRO_LINE | 37715 | 24 | — | 0540-pro.js |
| PRO_INFO | 37740 | 32 | — | 0540-pro.js |
| proFeatures | 37776 | 7 | — | 0540-pro.js |
| proIco | 37806 | 6 | — | 0540-pro.js |
| freeFeatures | 37813 | 6 | — | 0540-pro.js |
| openPro | 37819 | 7 | — | 0540-pro.js |
| proStrip | 37830 | 18 | — | 0540-pro.js |
| fillPro | 37848 | 78 | — | 0540-pro.js |
| buyPro | 37926 | 4 | — | 0540-pro.js |
| restorePro | 37930 | 5 | — | 0540-pro.js |
| proChanged | 37936 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 37952 | 30 | — | 0550-export.js |
| plainNumber | 37987 | 4 | — | 0550-export.js |
| clearHistImport | 37999 | 4 | histImport | 0550-export.js |
| importHistory | 38003 | 6 | histImport | 0550-export.js |
| csvContext | 38024 | 6 | — | 0550-export.js |
| readContext | 38030 | 13 | — | 0550-export.js |
| mapSnapshot | 38043 | 1 | — | 0550-export.js |
| fitFormOk | 38048 | 1 | — | 0550-export.js |
| histArith | 38049 | 1 | — | 0550-export.js |
| histValueOk | 38050 | 1 | — | 0550-export.js |
| saysExact | 38053 | 1 | — | 0550-export.js |
| keptValueOk | 38054 | 1 | — | 0550-export.js |
| histDec | 38062 | 1 | — | 0550-export.js |
| histStale | 38073 | 1 | — | 0550-export.js |
| histOwn | 38075 | 1 | — | 0550-export.js |
| histKindCell | 38076 | 1 | — | 0550-export.js |
| histValueCell | 38084 | 1 | — | 0550-export.js |
| histSolFits | 38087 | 9 | — | 0550-export.js |
| histValueFits | 38099 | 21 | — | 0550-export.js |
| histToolFromFile | 38124 | 15 | — | 0550-export.js |
| exprForm | 38143 | 1 | — | 0550-export.js |
| histKeyExpr | 38144 | 1 | — | 0550-export.js |
| histFromComma | 38146 | 7 | — | 0550-export.js |
| histFromFile | 38157 | 6 | — | 0550-export.js |
| histExprFromFile | 38166 | 4 | — | 0550-export.js |
| histMinute | 38172 | 1 | — | 0550-export.js |
| histFileSame | 38185 | 23 | — | 0550-export.js |
| histAnswerKey | 38211 | 6 | — | 0550-export.js |
| histSameLine | 38220 | 2 | — | 0550-export.js |
| renumberRead | 38226 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 38241 | 6 | — | 0550-export.js |
| parseHistoryFile | 38248 | 100 | — | 0550-export.js |
| histCsvKey | 38373 | 1 | — | 0550-export.js |
| readHistoryFile | 38382 | 85 | histPinned | 0550-export.js |
| historyFileText | 38471 | 1 | — | 0550-export.js |
| exportHistory | 38474 | 18 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 38498 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 38503 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 38511 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 38521 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 38527 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 38536 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 38554 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 38584 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 38607 | 7 | — | 0560-quick-ways-into-the.js |
| saveText | 38619 | 11 | savingWhat | 0560-quick-ways-into-the.js |
| fileSaved | 38630 | 15 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 38671 | 7 | — | 0570-back-pause.js |
| resetKeys | 38682 | 5 | — | 0570-back-pause.js |
| resetSheet | 38687 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 38712 | 12 | — | 0570-back-pause.js |
| undoReady | 38726 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 38730 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 38732 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 38735 | 7 | — | 0570-back-pause.js |
| resetAll | 38742 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 38772 | 5 | — | 0570-back-pause.js |
| putBackDefs | 38781 | 23 | — | 0570-back-pause.js |
| defsOf | 38804 | 1 | — | 0570-back-pause.js |
| namesGone | 38806 | 10 | — | 0570-back-pause.js |
| putBackLater | 38819 | 7 | — | 0570-back-pause.js |
| lostSheet | 38828 | 10 | — | 0570-back-pause.js |
| resetUndo | 38838 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 38899 | 7 | — | 0570-back-pause.js |
| backupPartOf | 38908 | 4 | — | 0570-back-pause.js |
| plainObj | 38912 | 1 | — | 0570-back-pause.js |
| keptInner | 38914 | 1 | — | 0570-back-pause.js |
| nameOk | 38916 | 1 | — | 0570-back-pause.js |
| textOk | 38917 | 1 | — | 0570-back-pause.js |
| defVarOk | 38918 | 1 | — | 0570-back-pause.js |
| defFuncOk | 38919 | 1 | — | 0570-back-pause.js |
| symIdsOk | 38922 | 2 | — | 0570-back-pause.js |
| backupValue | 38925 | 57 | — | 0570-back-pause.js |
| backupCheck | 38985 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 39034 | 4 | — | 0570-back-pause.js |
| utf8Size | 39059 | 10 | — | 0570-back-pause.js |
| megabytes | 39069 | 1 | — | 0570-back-pause.js |
| groupedInt | 39070 | 1 | — | 0570-back-pause.js |
| backupOver | 39072 | 35 | — | 0570-back-pause.js |
| backupData | 39108 | 24 | — | 0570-back-pause.js |
| backupExport | 39132 | 31 | — | 0570-back-pause.js |
| backupSaved | 39164 | 12 | — | 0570-back-pause.js |
| backupImportPick | 39178 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 39196 | 13 | — | 0570-back-pause.js |
| backupArrived | 39210 | 7 | — | 0570-back-pause.js |
| backupSheet | 39218 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 39248 | 1 | — | 0570-back-pause.js |
| defineEach | 39250 | 13 | — | 0570-back-pause.js |
| backupApply | 39263 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 39314 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 39315 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 39348 | 3 | — | 0580-boot.js |
| activeSkin | 39351 | 1 | — | 0580-boot.js |
| skinFace | 39353 | 6 | — | 0580-boot.js |
| openSettingAt | 39360 | 8 | — | 0580-boot.js |
| openThemes | 39369 | 5 | — | 0580-boot.js |
| closeSkinTip | 39379 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 39380 | 21 | skinTip | 0580-boot.js |
| tellBars | 39404 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 39414 | 7 | — | 0580-boot.js |
| addKeyHint | 39422 | 4 | — | 0580-boot.js |
| syncKeyHints | 39426 | 6 | — | 0580-boot.js |
| fitKeyHints | 39434 | 13 | — | 0580-boot.js |
| applyTheme | 39448 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 39479 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 39504 | 18 | — | 0580-boot.js |
| chooseLanguage | 39525 | 5 | — | 0580-boot.js |
| langAutoLabel | 39531 | 5 | — | 0580-boot.js |
| langAutoNote | 39536 | 1 | — | 0580-boot.js |
| setLanguage | 39537 | 27 | — | 0580-boot.js |
| laterScript | 39593 | 23 | — | 0580-boot.js |
| holdTaps | 39618 | 18 | — | 0580-boot.js |
| readKatex | 39637 | 19 | — | 0580-boot.js |
| wordsMoved | 39660 | 7 | — | 0580-boot.js |
| afterStart | 39667 | 1 | — | 0580-boot.js |
| boot | 39668 | 36 | — | 0580-boot.js |
| startEngine | 39706 | 1 | engineTry | 0580-boot.js |
| tryEngine | 39708 | 47 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
| bootInTwo | 39755 | 7 | — | 0580-boot.js |
