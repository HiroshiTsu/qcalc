# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 39,846、ページの関数の一番上の関数 1,834、共有の変数（let）121。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 25063 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 33364 | 750 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 32359 | 708 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 26491 | 534 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5994 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 34287 | 260 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| modelOverlay | 24807 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 27946 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 30131 | 223 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 15107 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 37156 | 208 | settings | 0520-settings.js |
| curveSolidShape | 18515 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 27161 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23892 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9954 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 21198 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 35445 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22885 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21970 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18738 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 12488 | 161 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| liquidMesh | 23684 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 31952 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 28385 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 19302 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 35136 | 146 | tools | 0480-tools-1.js |
| revShells | 17994 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 18258 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5292 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15811 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12658 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1955 | 8 | 10 | addToolLine, commitWork, keepResultLine, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2954 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| histNo | 1776 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11694 | 41 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1962 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2457 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 28566 | 5 | 3 | autoUpdateRates, openRates, tryEngine |
| olderLeft | 9089 | 4 | 3 | commitWork, drawOlder, renderHistory |
| selLast | 28692 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 32231 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1959 | 60 | 2 | keepLine, releaseKept |
| histSel | 1936 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1964 | 8 | 2 | liveCell, liveCellOff |
| page | 2248 | 8 | 2 | setPage, settingsChanged |
| sugData | 13848 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1938 | 5 | 2 | memAdd, memOp |
| backupTip | 39370 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1936 | 4 | 2 | closeNews, showNews |
| fromBand | 1965 | 4 | 2 | hideFromBand, showFromBand |
| committing | 5916 | 4 | 2 | commit, commitWork |
| stopping | 5916 | 4 | 2 | commit, commitWork |
| ansLater | 584 | 3 | 2 | ansAgain, ansBack |
| skinTip | 39435 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 352 | 2 | 2 | hideToast, toast |
| liveComposing | 1964 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 2035 | 2 | 2 | autoFold, foldKeys |
| refitT | 917 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 1003 | 1 | 2 | openSettings, saveSettings |
| previewAgain | 3753 | 1 | 2 | runPreview, stopPreview |
| commitWaiting | 5916 | 1 | 2 | commitWork, tryEngine |
| nextOpts | 13169 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13848 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 38053 | 1 | 2 | clearHistImport, importHistory |
| savingWhat | 38675 | 1 | 2 | fileSaved, saveText |
| S | 966 | 80 | 1 | openSettings |
| NF | 1035 | 46 | 1 | applyNumFmt |
| commaMode | 1035 | 30 | 1 | applyNumFmt |
| engineReady | 3753 | 13 | 1 | tryEngine |
| ansNos | 1794 | 10 | 1 | setAnsNos |
| PRO | 1334 | 6 | 1 | proChanged |
| dualKeys | 2457 | 6 | 1 | applyDualKeys |
| keysFolded | 2501 | 6 | 1 | foldKeys |
| rpnKeys | 2412 | 5 | 1 | buildKeypad |
| histTouching | 1978 | 4 | 1 | histTouchEnd |
| digitsSeen | 29540 | 4 | 1 | digitsMark |
| histQuery | 1936 | 3 | 1 | closeHistSearch |
| histReveal | 1968 | 3 | 1 | revealHistLine |
| pinch | 2097 | 3 | 1 | bindPinch |
| engineName | 37565 | 3 | 1 | tryEngine |
| ansFromPage | 594 | 2 | 1 | setAnsFromPage |
| progEl | 2629 | 2 | 1 | progBand |
| rpnEl | 2829 | 2 | 1 | rpnPaint |
| previewTimer | 3753 | 2 | 1 | exprChanged |
| busyTimer | 5916 | 2 | 1 | commitWork |
| flashTimer | 6287 | 2 | 1 | flashRecorded |
| iRad | 16226 | 2 | 1 | computeCurveSolid |
| engineError | 37565 | 2 | 1 | tryEngine |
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
| pinchBusy | 2098 | 1 | — | 0080-elements-1.js |
| pinchApply | 2101 | 9 | — | 0080-elements-1.js |
| freezeLong | 2114 | 9 | — | 0080-elements-1.js |
| thawLong | 2123 | 1 | — | 0080-elements-1.js |
| bindPinch | 2124 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 2234 | 1 | — | 0080-elements-1.js |
| makeKey | 2273 | 46 | — | 0080-elements-1.js |
| bindPress | 2322 | 25 | — | 0080-elements-1.js |
| openVarPop | 2350 | 12 | — | 0080-elements-1.js |
| placeVarPop | 2362 | 6 | — | 0080-elements-1.js |
| closeVarPop | 2368 | 1 | — | 0080-elements-1.js |
| symPage | 2372 | 23 | — | 0080-elements-1.js |
| symFields | 2396 | 12 | — | 0080-elements-1.js |
| buildKeypad | 2413 | 39 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2459 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2482 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2483 | 12 | — | 0080-elements-1.js |
| foldKeys | 2502 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2518 | 35 | — | 0080-elements-1.js |
| setPage | 2553 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2566 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2579 | 9 | — | 0080-elements-1.js |
| progOn | 2599 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2600 | 4 | — | 0080-elements-1.js |
| progType | 2605 | 7 | — | 0080-elements-1.js |
| progInt | 2613 | 5 | — | 0080-elements-1.js |
| progParts | 2618 | 11 | — | 0080-elements-1.js |
| progBand | 2630 | 10 | progEl | 0080-elements-1.js |
| progSave | 2640 | 1 | — | 0080-elements-1.js |
| rpnClean | 2656 | 10 | — | 0080-elements-1.js |
| rpnItem | 2667 | 8 | — | 0080-elements-1.js |
| rpnLine | 2676 | 1 | — | 0080-elements-1.js |
| rpnFill | 2678 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2685 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2692 | 1 | — | 0080-elements-1.js |
| rpnSave | 2694 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2695 | 1 | — | 0080-elements-1.js |
| rpnKey | 2699 | 7 | — | 0080-elements-1.js |
| rpnArg | 2709 | 14 | — | 0080-elements-1.js |
| rpnWork | 2726 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2736 | 1 | — | 0080-elements-1.js |
| rpnTake | 2737 | 16 | — | 0080-elements-1.js |
| rpnOp | 2753 | 25 | — | 0080-elements-1.js |
| rpnEnter | 2778 | 11 | — | 0080-elements-1.js |
| rpnSwap | 2789 | 11 | — | 0080-elements-1.js |
| rpnDrop | 2800 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2806 | 7 | — | 0080-elements-1.js |
| rpnShown | 2817 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2830 | 29 | rpnEl | 0080-elements-1.js |
| fitRpn | 2859 | 1 | — | 0080-elements-1.js |
| openProgKeys | 2862 | 6 | — | 0080-elements-1.js |
| progRefresh | 2869 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2874 | 37 | — | 0080-elements-1.js |
| stepArrow | 2914 | 1 | — | 0080-elements-1.js |
| setExpr | 2946 | 5 | — | 0080-elements-1.js |
| nfOpts | 2955 | 1 | — | 0080-elements-1.js |
| tgt | 2959 | 1 | — | 0080-elements-1.js |
| boxed | 2959 | 1 | — | 0080-elements-1.js |
| targetChanged | 2962 | 1 | — | 0080-elements-1.js |
| boxSelected | 2964 | 1 | — | 0080-elements-1.js |
| stepOver | 2966 | 1 | — | 0080-elements-1.js |
| insert | 2967 | 37 | — | 0080-elements-1.js |
| naturalKey | 3009 | 17 | — | 0080-elements-1.js |
| naturalMove | 3028 | 11 | — | 0080-elements-1.js |
| mlOn | 3047 | 1 | — | 0080-elements-1.js |
| mlSetup | 3058 | 31 | — | 0080-elements-1.js |
| mlTakeFocus | 3089 | 1 | — | 0080-elements-1.js |
| mlDrawn | 3091 | 1 | — | 0080-elements-1.js |
| mlFromField | 3095 | 22 | — | 0080-elements-1.js |
| mlPlain | 3117 | 5 | — | 0080-elements-1.js |
| mlChanged | 3124 | 9 | — | 0080-elements-1.js |
| mlText | 3133 | 1 | — | 0080-elements-1.js |
| mlKeyboard | 3134 | 2 | — | 0080-elements-1.js |
| mlWords | 3137 | 5 | — | 0080-elements-1.js |
| mlInsert | 3143 | 15 | — | 0080-elements-1.js |
| mlAction | 3159 | 8 | — | 0080-elements-1.js |
| action | 3167 | 87 | — | 0080-elements-1.js |
| toggleKeyboard | 3255 | 13 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3370 | 14 | — | 0080-elements-1.js |
| autosize | 3384 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3406 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3413 | 15 | — | 0080-elements-1.js |
| revealX | 3428 | 15 | — | 0080-elements-1.js |
| fitKeyTabs | 3451 | 20 | — | 0085-key-tabs-fit.js |
| lowScreen | 3486 | 1 | — | 0085-key-tabs-fit.js |
| fitLowKeys | 3487 | 19 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3523 | 1 | — | 0086-key-modes.js |
| kmParen | 3525 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3531 | 5 | — | 0086-key-modes.js |
| kmBuild | 3536 | 12 | — | 0086-key-modes.js |
| firstModes | 3557 | 5 | — | 0086-key-modes.js |
| kmTitle | 3570 | 1 | — | 0086-key-modes.js |
| kmChoose | 3571 | 5 | — | 0086-key-modes.js |
| kmSet | 3576 | 5 | — | 0086-key-modes.js |
| kmSync | 3582 | 23 | — | 0086-key-modes.js |
| kmLeave | 3606 | 1 | — | 0086-key-modes.js |
| focusExpr | 3607 | 11 | — | 0090-elements-2.js |
| normalizeJa | 3621 | 10 | — | 0090-elements-2.js |
| normalizeExpr | 3641 | 9 | — | 0090-elements-2.js |
| givenRead | 3657 | 61 | — | 0090-elements-2.js |
| stopped | 3719 | 1 | — | 0090-elements-2.js |
| partOnly | 3721 | 14 | — | 0090-elements-2.js |
| leftOver | 3736 | 4 | — | 0090-elements-2.js |
| normalizeField | 3743 | 7 | — | 0090-elements-2.js |
| draftNow | 3755 | 1 | — | 0090-elements-2.js |
| syncTyping | 3796 | 1 | — | 0090-elements-2.js |
| widthsNow | 3801 | 1 | — | 0090-elements-2.js |
| exprChanged | 3804 | 22 | previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3828 | 1 | — | 0090-elements-2.js |
| asRead | 3829 | 1 | — | 0090-elements-2.js |
| treeProblem | 3837 | 30 | — | 0090-elements-2.js |
| isOpen | 3868 | 1 | — | 0090-elements-2.js |
| updateMathView | 3872 | 32 | — | 0090-elements-2.js |
| sameAsNotation | 3905 | 9 | — | 0090-elements-2.js |
| mathMarks | 3917 | 9 | — | 0090-elements-2.js |
| naturalSource | 3932 | 8 | — | 0090-elements-2.js |
| revealAt | 3940 | 10 | — | 0090-elements-2.js |
| revealIn | 3951 | 5 | — | 0090-elements-2.js |
| inputNotes | 4002 | 72 | — | 0090-elements-2.js |
| withNotes | 4076 | 10 | — | 0090-elements-2.js |
| previewFor | 4088 | 24 | — | 0090-elements-2.js |
| previewAnswer | 4113 | 9 | — | 0090-elements-2.js |
| previewRefs | 4125 | 9 | — | 0090-elements-2.js |
| stopPreview | 4136 | 1 | previewAgain | 0090-elements-2.js |
| runPreview | 4137 | 32 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 4176 | 17 | — | 0090-elements-2.js |
| resultOf | 4195 | 1 | — | 0090-elements-2.js |
| shownText | 4196 | 6 | — | 0090-elements-2.js |
| displayResult | 4202 | 7 | — | 0090-elements-2.js |
| typedAgain | 4213 | 5 | — | 0090-elements-2.js |
| copyResultText | 4218 | 5 | — | 0090-elements-2.js |
| latexOf | 4226 | 31 | — | 0090-elements-2.js |
| unitsTeX | 4260 | 20 | — | 0090-elements-2.js |
| ungroupText | 4282 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 4288 | 4 | — | 0090-elements-2.js |
| resultText | 4292 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4303 | 40 | — | 0090-elements-2.js |
| supText | 4356 | 1 | — | 0090-elements-2.js |
| topApprox | 4358 | 13 | — | 0090-elements-2.js |
| answerWords | 4374 | 6 | — | 0090-elements-2.js |
| LIST_SEP | 4382 | 1 | — | 0090-elements-2.js |
| solved | 4383 | 1 | — | 0090-elements-2.js |
| resultLines | 4392 | 7 | — | 0090-elements-2.js |
| hasUnits | 4400 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4408 | 7 | — | 0090-elements-2.js |
| numberNodes | 4418 | 41 | — | 0090-elements-2.js |
| plainInto | 4460 | 14 | — | 0090-elements-2.js |
| groupText | 4480 | 14 | — | 0090-elements-2.js |
| mathWords | 4498 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4562 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4593 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4630 | 13 | — | 0090-elements-2.js |
| showResult | 4644 | 9 | — | 0090-elements-2.js |
| nearFit | 4653 | 12 | — | 0090-elements-2.js |
| showOnly | 4665 | 20 | — | 0090-elements-2.js |
| showReply | 4685 | 1 | — | 0090-elements-2.js |
| fitLines | 4688 | 37 | — | 0090-elements-2.js |
| isMathWord | 4728 | 1 | — | 0090-elements-2.js |
| mathResult | 4731 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4946 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4947 | 6 | — | 0090-elements-2.js |
| argName | 5033 | 8 | — | 0090-elements-2.js |
| argNames | 5041 | 1 | — | 0090-elements-2.js |
| kindText | 5042 | 7 | — | 0090-elements-2.js |
| lineMessage | 5052 | 1 | — | 0090-elements-2.js |
| localMessage | 5053 | 1 | — | 0090-elements-2.js |
| engineMessage | 5054 | 16 | — | 0090-elements-2.js |
| sayable | 5078 | 1 | — | 0090-elements-2.js |
| POLE | 5079 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 5080 | 1 | — | 0090-elements-2.js |
| typedCall | 5082 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 5086 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 5097 | 1 | — | 0100-giac-1.js |
| casKind | 5101 | 4 | — | 0100-giac-1.js |
| lateReply | 5105 | 1 | — | 0100-giac-1.js |
| casUnsolved | 5107 | 10 | — | 0100-giac-1.js |
| typedDecimal | 5120 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 5121 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 5131 | 7 | — | 0100-giac-1.js |
| casHint | 5139 | 13 | — | 0100-giac-1.js |
| casLoad | 5155 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 5159 | 9 | — | 0100-giac-1.js |
| casFailText | 5170 | 1 | — | 0100-giac-1.js |
| casPlain | 5177 | 1 | — | 0100-giac-1.js |
| casShownPlain | 5178 | 1 | — | 0100-giac-1.js |
| casPlainReply | 5183 | 6 | — | 0100-giac-1.js |
| casChecks | 5192 | 1 | — | 0100-giac-1.js |
| casSame | 5193 | 1 | — | 0100-giac-1.js |
| casClose | 5193 | 1 | — | 0100-giac-1.js |
| casBoolNum | 5194 | 1 | — | 0100-giac-1.js |
| casCheck | 5194 | 1 | — | 0100-giac-1.js |
| casPoleFail | 5201 | 26 | — | 0100-giac-1.js |
| casSidesFail | 5231 | 21 | — | 0100-giac-1.js |
| casAngled | 5257 | 1 | — | 0100-giac-1.js |
| giacPairExact | 5263 | 16 | — | 0100-giac-1.js |
| casSigned | 5282 | 9 | — | 0100-giac-1.js |
| casTry | 5292 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5440 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5463 | 65 | — | 0100-giac-1.js |
| whyNone | 5529 | 6 | — | 0100-giac-1.js |
| topArgs | 5536 | 10 | — | 0100-giac-1.js |
| orderNote | 5548 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5551 | 1 | — | 0100-giac-1.js |
| engineForm | 5552 | 1 | — | 0100-giac-1.js |
| exactAgain | 5563 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5574 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5612 | 15 | — | 0100-giac-1.js |
| quantityName | 5627 | 1 | — | 0100-giac-1.js |
| dimText | 5629 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5641 | 4 | — | 0100-giac-1.js |
| unitsNamed | 5651 | 11 | — | 0100-giac-1.js |
| targetOf | 5663 | 19 | — | 0100-giac-1.js |
| dimSum | 5683 | 1 | — | 0100-giac-1.js |
| powersOf | 5684 | 1 | — | 0100-giac-1.js |
| sourceOf | 5686 | 17 | — | 0100-giac-1.js |
| KIND_NAME | 5705 | 1 | — | 0100-giac-1.js |
| oneOfKinds | 5706 | 1 | — | 0100-giac-1.js |
| otherKind | 5707 | 1 | — | 0100-giac-1.js |
| nearKind | 5710 | 2 | — | 0100-giac-1.js |
| showUnitLine | 5768 | 25 | — | 0100-giac-1.js |
| showPreview | 5801 | 6 | liveRes | 0100-giac-1.js |
| squashExpr | 5811 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5812 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5813 | 39 | — | 0100-giac-1.js |
| inchHint | 5855 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5869 | 1 | — | 0100-giac-1.js |
| symbolNote | 5872 | 21 | — | 0100-giac-1.js |
| inNote | 5894 | 4 | — | 0100-giac-1.js |
| inchNote | 5898 | 10 | — | 0100-giac-1.js |
| cutMessage | 5909 | 6 | — | 0100-giac-1.js |
| STARTING | 5916 | 1 | — | 0100-giac-1.js |
| fieldEnd | 5931 | 1 | — | 0100-giac-1.js |
| fieldStep | 5932 | 1 | — | 0100-giac-1.js |
| later | 5933 | 1 | — | 0100-giac-1.js |
| waits | 5934 | 1 | — | 0100-giac-1.js |
| commit | 5955 | 17 | committing, stopping | 0100-giac-1.js |
| sayNote | 5974 | 5 | — | 0100-giac-1.js |
| unanswered | 5981 | 7 | — | 0100-giac-1.js |
| exactCame | 5991 | 3 | — | 0100-giac-1.js |
| commitWork | 5994 | 270 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 6279 | 1 | — | 0100-giac-1.js |
| keptStale | 6280 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 6284 | 1 | — | 0100-giac-1.js |
| flashRecorded | 6288 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 6299 | 11 | — | 0100-giac-1.js |
| keepLine | 6310 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 6351 | 20 | — | 0100-giac-1.js |
| releaseKept | 6373 | 32 | kept | 0100-giac-1.js |
| keptRoom | 6406 | 1 | — | 0100-giac-1.js |
| keptCut | 6413 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6464 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6489 | 15 | defCount | 0100-giac-1.js |
| saveArgs | 6522 | 16 | — | 0100-giac-1.js |
| definitionKept | 6540 | 23 | — | 0100-giac-1.js |
| definitionMade | 6563 | 11 | — | 0100-giac-1.js |
| setInput | 6574 | 13 | — | 0100-giac-1.js |
| hasAns | 6593 | 1 | — | 0110-giac-2.js |
| ansResolved | 6594 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6615 | 7 | — | 0110-giac-2.js |
| announce | 6647 | 7 | — | 0110-giac-2.js |
| formBoxes | 6680 | 1 | — | 0110-giac-2.js |
| cfRow | 6682 | 1 | — | 0110-giac-2.js |
| cfCol | 6683 | 1 | — | 0110-giac-2.js |
| cfOp | 6684 | 1 | — | 0110-giac-2.js |
| cfBig | 6685 | 1 | — | 0110-giac-2.js |
| cfT | 6686 | 1 | — | 0110-giac-2.js |
| cfLbl | 6687 | 1 | — | 0110-giac-2.js |
| textWidth | 6787 | 1 | — | 0110-giac-2.js |
| cfTeX | 6789 | 1 | — | 0110-giac-2.js |
| renderTeX | 6790 | 4 | — | 0110-giac-2.js |
| scanBox | 6798 | 11 | — | 0110-giac-2.js |
| boxText | 6810 | 5 | — | 0110-giac-2.js |
| asUnknown | 6818 | 5 | — | 0110-giac-2.js |
| formUnknown | 6826 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6828 | 9 | — | 0110-giac-2.js |
| formVar | 6838 | 5 | — | 0110-giac-2.js |
| formValue | 6843 | 10 | — | 0110-giac-2.js |
| eqNames | 6854 | 4 | — | 0110-giac-2.js |
| countEq | 6858 | 1 | — | 0110-giac-2.js |
| formProblems | 6860 | 36 | — | 0110-giac-2.js |
| formMissing | 6897 | 9 | — | 0110-giac-2.js |
| openForm | 6907 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 7030 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 7092 | 24 | — | 0110-giac-2.js |
| matrixLayout | 7116 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 7166 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 7170 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 7205 | 7 | — | 0110-giac-2.js |
| showCellPos | 7212 | 5 | — | 0110-giac-2.js |
| matrixExpr | 7217 | 27 | — | 0110-giac-2.js |
| equationsLayout | 7246 | 10 | — | 0110-giac-2.js |
| saveEqCells | 7256 | 1 | — | 0110-giac-2.js |
| buildEquations | 7257 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 7291 | 2 | — | 0110-giac-2.js |
| removeEquation | 7293 | 10 | — | 0110-giac-2.js |
| eqVarNames | 7304 | 6 | — | 0110-giac-2.js |
| eqSide | 7311 | 5 | — | 0110-giac-2.js |
| solveExpr | 7316 | 13 | — | 0110-giac-2.js |
| matrixProblem | 7330 | 4 | — | 0110-giac-2.js |
| closeForm | 7334 | 11 | editTarget | 0110-giac-2.js |
| formNext | 7346 | 4 | — | 0110-giac-2.js |
| focusBox | 7353 | 8 | editTarget | 0110-giac-2.js |
| formMove | 7362 | 11 | — | 0110-giac-2.js |
| formEnter | 7376 | 17 | — | 0110-giac-2.js |
| formChanged | 7393 | 68 | — | 0110-giac-2.js |
| revealResult | 7465 | 14 | — | 0110-giac-2.js |
| formInsert | 7480 | 16 | — | 0110-giac-2.js |
| formCalculate | 7496 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7529 | 8 | — | 0110-giac-2.js |
| formRestore | 7537 | 8 | — | 0110-giac-2.js |
| formRemember | 7546 | 19 | — | 0110-giac-2.js |
| keepDraft | 7568 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7573 | 5 | — | 0110-giac-2.js |
| formStep | 7579 | 14 | — | 0110-giac-2.js |
| formClear | 7593 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7604 | 23 | — | 0110-giac-2.js |
| matrixCells | 7628 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7638 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7651 | 8 | — | 0110-giac-2.js |
| tableIn | 7668 | 18 | — | 0110-giac-2.js |
| splitRow | 7686 | 1 | — | 0110-giac-2.js |
| pasteValue | 7702 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7710 | 10 | — | 0110-giac-2.js |
| pastedValues | 7721 | 7 | — | 0110-giac-2.js |
| pastedCells | 7729 | 8 | — | 0110-giac-2.js |
| pasteText | 7739 | 6 | — | 0110-giac-2.js |
| clipApi | 7748 | 1 | — | 0110-giac-2.js |
| clipShow | 7751 | 4 | — | 0110-giac-2.js |
| clipLook | 7755 | 8 | — | 0110-giac-2.js |
| clipPaste | 7763 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7776 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7845 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7854 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7883 | 27 | — | 0110-giac-2.js |
| parseBlock | 7911 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7925 | 21 | — | 0110-giac-2.js |
| formPaste | 7946 | 28 | — | 0110-giac-2.js |
| splitTop | 7976 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7987 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 8030 | 9 | — | 0110-giac-2.js |
| hasX | 8045 | 1 | — | 0110-giac-2.js |
| r6 | 8046 | 1 | — | 0110-giac-2.js |
| eqVars | 8047 | 4 | — | 0110-giac-2.js |
| formGraphable | 8051 | 19 | — | 0110-giac-2.js |
| resultNumbers | 8071 | 12 | — | 0110-giac-2.js |
| around | 8083 | 1 | — | 0110-giac-2.js |
| pairText | 8085 | 1 | — | 0110-giac-2.js |
| formGraph | 8086 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 8170 | 11 | — | 0120-giac-3.js |
| plotSystem | 8182 | 15 | — | 0120-giac-3.js |
| matrixRows | 8208 | 15 | — | 0120-giac-3.js |
| graphRoute | 8223 | 39 | — | 0120-giac-3.js |
| graphOf | 8262 | 23 | — | 0120-giac-3.js |
| graphLabel | 8286 | 2 | — | 0120-giac-3.js |
| plottable | 8293 | 3 | — | 0120-giac-3.js |
| updateNextBox | 8302 | 1 | — | 0120-giac-3.js |
| beforeClose | 8304 | 4 | — | 0120-giac-3.js |
| selectBox | 8310 | 17 | — | 0120-giac-3.js |
| firstPart | 8329 | 1 | — | 0120-giac-3.js |
| referenceParts | 8343 | 1 | — | 0120-giac-3.js |
| referenceText | 8344 | 1 | — | 0120-giac-3.js |
| replaceRefs | 8345 | 1 | — | 0120-giac-3.js |
| lineRefs | 8347 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 8348 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 8375 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8397 | 1 | — | 0120-giac-3.js |
| asValue | 8400 | 1 | — | 0120-giac-3.js |
| refsPut | 8402 | 23 | — | 0120-giac-3.js |
| putAns | 8431 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8442 | 1 | — | 0120-giac-3.js |
| isOwnName | 8453 | 1 | — | 0120-giac-3.js |
| ansApart | 8454 | 1 | — | 0120-giac-3.js |
| ansFixed | 8455 | 12 | — | 0120-giac-3.js |
| ansNot | 8467 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8481 | 1 | — | 0120-giac-3.js |
| hasConstant | 8514 | 4 | — | 0120-giac-3.js |
| rowValue | 8519 | 9 | — | 0120-giac-3.js |
| wrapValue | 8533 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8536 | 7 | — | 0120-giac-3.js |
| roundHowText | 8544 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8550 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8556 | 1 | — | 0120-giac-3.js |
| sureZeros | 8561 | 6 | — | 0120-giac-3.js |
| endsOf | 8568 | 4 | — | 0120-giac-3.js |
| endsOfEach | 8572 | 1 | — | 0120-giac-3.js |
| farFrom | 8574 | 8 | — | 0120-giac-3.js |
| halfUlp | 8583 | 1 | — | 0120-giac-3.js |
| keptValue | 8591 | 11 | — | 0120-giac-3.js |
| applyUnc | 8604 | 1 | — | 0120-giac-3.js |
| settlePM | 8609 | 1 | — | 0120-giac-3.js |
| settleUnc | 8614 | 24 | — | 0120-giac-3.js |
| pmRight | 8655 | 1 | — | 0120-giac-3.js |
| lossKind | 8656 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8671 | 1 | — | 0120-giac-3.js |
| lossFound | 8675 | 18 | — | 0120-giac-3.js |
| settleLoss | 8695 | 35 | — | 0120-giac-3.js |
| lossPreview | 8732 | 6 | — | 0120-giac-3.js |
| decParts | 8740 | 1 | — | 0120-giac-3.js |
| sigDigits | 8742 | 1 | — | 0120-giac-3.js |
| roundSig | 8744 | 1 | — | 0120-giac-3.js |
| decAgree | 8746 | 1 | — | 0120-giac-3.js |
| curPrecision | 8748 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8752 | 1 | — | 0120-giac-3.js |
| ansBack | 8768 | 9 | ansLater | 0120-giac-3.js |
| isSure | 8785 | 1 | — | 0120-giac-3.js |
| bigGet | 8791 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8794 | 1 | — | 0120-giac-3.js |
| bigTried | 8795 | 1 | — | 0120-giac-3.js |
| hpGet | 8796 | 1 | — | 0120-giac-3.js |
| selUnc | 8800 | 5 | — | 0120-giac-3.js |
| lineUsable | 8806 | 1 | — | 0120-giac-3.js |
| refApprox | 8808 | 7 | — | 0120-giac-3.js |
| refineRefs | 8819 | 36 | — | 0120-giac-3.js |
| askExact | 8865 | 8 | — | 0120-giac-3.js |
| askValue | 8873 | 14 | — | 0120-giac-3.js |
| sameAsShown | 8889 | 23 | — | 0120-giac-3.js |
| knowSure | 8914 | 26 | — | 0120-giac-3.js |
| sureRefs | 8941 | 6 | — | 0120-giac-3.js |
| lineAgain | 8952 | 1 | — | 0120-giac-3.js |
| ungrouped | 8953 | 1 | — | 0120-giac-3.js |
| bigExact | 8954 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8995 | 11 | — | 0120-giac-3.js |
| startsWithValue | 9007 | 6 | — | 0120-giac-3.js |
| isFunctionName | 9013 | 4 | — | 0120-giac-3.js |
| insertResult | 9018 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 9056 | 9 | — | 0120-giac-3.js |
| dropTapMark | 9065 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 9067 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 9073 | 1 | — | 0120-giac-3.js |
| paintTapMark | 9074 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 9082 | 1 | — | 0120-giac-3.js |
| renderHistory | 9090 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 9129 | 6 | — | 0120-giac-3.js |
| drawOlder | 9135 | 16 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 9152 | 1 | — | 0120-giac-3.js |
| prettyExpr | 9156 | 12 | — | 0120-giac-3.js |
| historyItem | 9169 | 62 | — | 0120-giac-3.js |
| fitResultBox | 9233 | 21 | — | 0120-giac-3.js |
| fitMatrices | 9259 | 16 | — | 0120-giac-3.js |
| oneItems | 9282 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 9283 | 1 | — | 0120-giac-3.js |
| oneLineMay | 9284 | 11 | — | 0120-giac-3.js |
| oneLines | 9295 | 14 | — | 0120-giac-3.js |
| edgeFade | 9311 | 6 | — | 0120-giac-3.js |
| fadeSel | 9321 | 1 | — | 0120-giac-3.js |
| fadesIn | 9322 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 9335 | 9 | — | 0120-giac-3.js |
| bindLongPress | 9348 | 27 | — | 0120-giac-3.js |
| placeNumbers | 9382 | 16 | numQ | 0120-giac-3.js |
| lineFsMax | 9404 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9405 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9413 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9448 | 1 | — | 0120-giac-3.js |
| historyMenu | 9449 | 93 | — | 0120-giac-3.js |
| functionOfX | 9544 | 8 | — | 0120-giac-3.js |
| outerParens | 9553 | 5 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9568 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9627 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9637 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9649 | 15 | — | 0130-next-steps-and-details-1.js |
| runStep | 9664 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9669 | 12 | — | 0130-next-steps-and-details-1.js |
| formSays | 9682 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9684 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9697 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9700 | 14 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9721 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9727 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9728 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9735 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9765 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9766 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9770 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9788 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9906 | 41 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9954 | 189 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 10143 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 10205 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 10240 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 10261 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 11375 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11389 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11392 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11398 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11399 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11416 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11420 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11421 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11433 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11443 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11505 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11545 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11678 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11715 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11722 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11723 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11735 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11736 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11737 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11738 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11744 | 27 | histEdit | 0150-a-line-of-the.js |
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
| zerosTouched | 16729 | 25 | — | 0220-only-where-the-functions.js |
| intersectParts | 16757 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16769 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16782 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16784 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16789 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16795 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16796 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16798 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16799 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16806 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16816 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16824 | 51 | — | 0220-only-where-the-functions.js |
| cuspsOf | 16876 | 19 | — | 0220-only-where-the-functions.js |
| arcByValues | 16897 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16902 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16910 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16925 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16957 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 17026 | 65 | — | 0230-area.js |
| syncAreaBox | 17092 | 8 | — | 0230-area.js |
| setAreaOpen | 17102 | 11 | — | 0230-area.js |
| revToggled | 17115 | 11 | — | 0230-area.js |
| revFailed | 17134 | 6 | — | 0230-area.js |
| revLit | 17140 | 1 | — | 0230-area.js |
| revTo3d | 17141 | 25 | — | 0230-area.js |
| revHint | 17168 | 13 | — | 0230-area.js |
| revReady | 17183 | 7 | — | 0230-area.js |
| buildShapes | 17194 | 27 | — | 0230-area.js |
| buildShapes2d | 17221 | 1 | — | 0230-area.js |
| drawShape2d | 17224 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 17236 | 23 | — | 0230-area.js |
| areaG | 17259 | 1 | — | 0230-area.js |
| areaTyped | 17263 | 1 | — | 0230-area.js |
| areaPairChanged | 17264 | 69 | — | 0230-area.js |
| areaEdgeMoved | 17336 | 16 | — | 0230-area.js |
| findCrossings | 17356 | 52 | — | 0230-area.js |
| crossingsOver | 17411 | 12 | — | 0230-area.js |
| short | 17424 | 1 | — | 0230-area.js |
| splitRoots | 17426 | 8 | — | 0230-area.js |
| computeArea | 17437 | 12 | — | 0230-area.js |
| areaNotDrawn | 17450 | 10 | — | 0230-area.js |
| areaKey | 17461 | 4 | — | 0230-area.js |
| showAreaMode | 17465 | 7 | — | 0230-area.js |
| setAreaMode | 17472 | 11 | — | 0230-area.js |
| revealArea | 17484 | 9 | — | 0230-area.js |
| computeAreaOnly | 17494 | 95 | — | 0230-area.js |
| seriesY | 17591 | 11 | — | 0230-area.js |
| drawArea | 17602 | 88 | — | 0230-area.js |
| fmtK | 17691 | 5 | — | 0230-area.js |
| revState | 17697 | 4 | — | 0230-area.js |
| revUndoable | 17701 | 12 | — | 0230-area.js |
| revRestore | 17713 | 7 | — | 0230-area.js |
| revOpen | 17721 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17740 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17741 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17743 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17748 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17760 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17763 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17776 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17791 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17840 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17847 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17854 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17865 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17888 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17909 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17923 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17933 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17937 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 17992 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 17994 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 18140 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 18167 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 18258 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 18404 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 18436 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 18449 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 18465 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 18466 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 18468 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 18480 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 18493 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 18500 | 4 | — | 0240-solids-of-revolution.js |
| radText | 18504 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18515 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18721 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18738 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18904 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18922 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18925 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18949 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18969 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18976 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 19001 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 19014 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 19080 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 19193 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 19228 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 19241 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 19271 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 19293 | 1 | — | 0260-volume.js |
| shapeTo3d | 19295 | 7 | — | 0260-volume.js |
| buildVolume3d | 19302 | 146 | — | 0260-volume.js |
| volumeAuto | 19450 | 10 | — | 0260-volume.js |
| volumeAndSurface | 19462 | 7 | — | 0260-volume.js |
| drawSphere | 19471 | 26 | — | 0260-volume.js |
| clearVolume | 19498 | 8 | — | 0260-volume.js |
| setVolumeShade | 19508 | 15 | — | 0260-volume.js |
| solidNow | 19531 | 7 | — | 0260-volume.js |
| showSolidValues | 19538 | 17 | — | 0260-volume.js |
| solidRefresh | 19556 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19561 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19568 | 30 | — | 0260-volume.js |
| volumeSetup | 19599 | 10 | — | 0260-volume.js |
| realRegion | 19619 | 10 | — | 0260-volume.js |
| findRealRegion | 19629 | 58 | — | 0260-volume.js |
| signChanges | 19688 | 9 | — | 0260-volume.js |
| polar | 19697 | 1 | — | 0260-volume.js |
| regionExpr | 19700 | 6 | — | 0260-volume.js |
| regionNumeric | 19708 | 10 | — | 0260-volume.js |
| regionDigits | 19719 | 1 | — | 0260-volume.js |
| regionExact | 19725 | 1 | — | 0260-volume.js |
| regionIntegral | 19728 | 8 | — | 0260-volume.js |
| aboutValue | 19737 | 1 | — | 0260-volume.js |
| computeVolume | 19740 | 32 | — | 0260-volume.js |
| encOffer | 19775 | 9 | — | 0260-volume.js |
| computeSurface | 19786 | 71 | — | 0260-volume.js |
| encD | 19880 | 1 | — | 0260-volume.js |
| encGrid | 19882 | 5 | — | 0260-volume.js |
| encParts | 19888 | 22 | — | 0260-volume.js |
| encEdge | 19912 | 14 | — | 0260-volume.js |
| nearSimples | 19927 | 12 | — | 0260-volume.js |
| nearSimple | 19939 | 1 | — | 0260-volume.js |
| shiftSq | 19941 | 1 | — | 0260-volume.js |
| encValues | 19943 | 1 | — | 0260-volume.js |
| encRound | 19945 | 39 | — | 0260-volume.js |
| encRect | 19986 | 33 | — | 0260-volume.js |
| encSum | 20021 | 28 | — | 0260-volume.js |
| encNumeric | 20051 | 6 | — | 0260-volume.js |
| encText | 20058 | 12 | — | 0260-volume.js |
| encExpr | 20072 | 13 | — | 0260-volume.js |
| encIntegral | 20087 | 20 | — | 0260-volume.js |
| encRegion | 20110 | 34 | — | 0260-volume.js |
| computeEnclosed | 20145 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 20235 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 20236 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 20249 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 20261 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 20282 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 20284 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 20384 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 20457 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 20474 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 20474 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 20476 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 20484 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 20499 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 20507 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20513 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20548 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20558 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20570 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20654 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20660 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20669 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20748 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20750 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20759 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20784 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20815 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20881 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20901 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20914 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20925 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20926 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20932 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20990 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 20991 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 20991 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 20992 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 20993 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 20994 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 20995 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 21032 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 21046 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 21047 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 21053 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 21077 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 21086 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 21121 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 21128 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 21131 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 21138 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 21156 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 21163 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 21191 | 6 | — | 0290-3d-plot-1.js |
| hexRgb | 21197 | 1 | — | 0290-3d-plot-1.js |
| build3d | 21198 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 21388 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 21401 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 21451 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 21459 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 21475 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21509 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21527 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21528 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21535 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21541 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21553 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21558 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21573 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21592 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21613 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21663 | 10 | — | 0290-3d-plot-1.js |
| labText | 21674 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21677 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21678 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21689 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21704 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21709 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21728 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21743 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21772 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21774 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21776 | 1 | — | 0290-3d-plot-1.js |
| digits | 21778 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21788 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21792 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21799 | 29 | — | 0290-3d-plot-1.js |
| digText | 21829 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21838 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21840 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21842 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21846 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21858 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21938 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21947 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21963 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21970 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 22143 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 22170 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 22199 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 22220 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 22232 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 22245 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 22258 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 22316 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 22319 | 12 | — | 0290-3d-plot-1.js |
| specRims | 22348 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 22426 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 22457 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 22498 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22543 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22550 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22556 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22565 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22570 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22576 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22577 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22578 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22582 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22583 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22584 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22592 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22644 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22668 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22725 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22755 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22788 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22812 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22819 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22878 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22885 | 177 | — | 0300-3d-plot-2.js |
| matLook | 23096 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 23115 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 23158 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 23161 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 23162 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 23164 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 23168 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 23174 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 23289 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 23338 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 23358 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 23493 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23506 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23563 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23684 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23849 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23892 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 24093 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 24114 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 24116 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 24127 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 24146 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 24177 | 1 | — | 0310-3d-plot-3.js |
| pp | 24179 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 24182 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 24189 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 24199 | 5 | — | 0310-3d-plot-3.js |
| earClip | 24206 | 32 | — | 0310-3d-plot-3.js |
| revolve | 24244 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 24284 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 24292 | 5 | — | 0310-3d-plot-3.js |
| extrude | 24299 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 24329 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 24331 | 5 | — | 0310-3d-plot-3.js |
| headPts | 24338 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 24355 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 24369 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 24444 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24559 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24629 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24658 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24711 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24736 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24795 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24807 | 251 | — | 0310-3d-plot-3.js |
| modelData | 25059 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 25063 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25850 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25863 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25884 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25915 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 26135 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 26136 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 26138 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 26147 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 26148 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 26150 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 26153 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 26154 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 26160 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 26171 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 26172 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 26185 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 26218 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 26232 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 26252 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 26275 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 26299 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 26319 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 26336 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 26341 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 26347 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 26361 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 26362 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 26387 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 26413 | 11 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 26427 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 26451 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 26464 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 26491 | 534 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 27035 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 27041 | 1 | — | 0340-solid-from-a-profile.js |
| pfRises | 27045 | 1 | — | 0340-solid-from-a-profile.js |
| pfDec | 27046 | 1 | — | 0340-solid-from-a-profile.js |
| pfFrom | 27047 | 5 | — | 0340-solid-from-a-profile.js |
| pfPoints | 27053 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 27072 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 27130 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 27134 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 27140 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 27148 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 27161 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 27366 | 50 | sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 27423 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 27426 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 27429 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 27430 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 27431 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 27457 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 27464 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 27476 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 27485 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 27505 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27528 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27534 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27538 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27557 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27595 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27639 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27673 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27675 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27676 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27682 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27684 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27696 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27709 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27721 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27732 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27751 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27764 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27786 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27793 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27805 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27810 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27855 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27883 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27898 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27946 | 247 | — | 0370-volume-from-measured-values.js |
| showSphere | 28194 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 28219 | 14 | — | 0380-user-definitions.js |
| noteNames | 28234 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 28253 | 8 | — | 0380-user-definitions.js |
| noArgument | 28262 | 1 | — | 0380-user-definitions.js |
| savedForm | 28264 | 5 | — | 0380-user-definitions.js |
| defineAgain | 28269 | 30 | — | 0380-user-definitions.js |
| renameDef | 28303 | 9 | — | 0380-user-definitions.js |
| keepSaved | 28314 | 5 | — | 0380-user-definitions.js |
| defsNow | 28362 | 4 | — | 0380-user-definitions.js |
| definitionBack | 28368 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 28384 | 1 | — | 0380-user-definitions.js |
| openDefs | 28385 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 28540 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 28548 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 28567 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28595 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28606 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28607 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 28619 | 6 | — | 0400-history-search-selection.js |
| closeHistSearch | 28626 | 7 | histQuery | 0400-history-search-selection.js |
| filterSoon | 28635 | 4 | — | 0400-history-search-selection.js |
| filterHistory | 28639 | 27 | — | 0400-history-search-selection.js |
| fitSelBar | 28685 | 5 | — | 0400-history-search-selection.js |
| openHistSelect | 28693 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28714 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28726 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28739 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28752 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28753 | 28 | — | 0400-history-search-selection.js |
| selKey | 28786 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28787 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28811 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28836 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28844 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28873 | 6 | — | 0400-history-search-selection.js |
| sameUnit | 28880 | 12 | — | 0400-history-search-selection.js |
| numbersOf | 28894 | 15 | — | 0400-history-search-selection.js |
| selMore | 28909 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 28982 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28987 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 28999 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 29000 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 29016 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 29025 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 29062 | 12 | — | 0410-memory-keys.js |
| memDecimal | 29076 | 7 | — | 0410-memory-keys.js |
| showMemory | 29083 | 12 | — | 0410-memory-keys.js |
| memOp | 29101 | 19 | memory | 0410-memory-keys.js |
| unitNow | 29121 | 1 | — | 0410-memory-keys.js |
| memRecall | 29130 | 3 | — | 0410-memory-keys.js |
| memAdd | 29135 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_24 | 29207 | 17 | — | 0420-what-is-new.js |
| NEWS_231 | 29225 | 15 | — | 0420-what-is-new.js |
| NEWS_23 | 29240 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 29257 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 29262 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 29279 | 9 | — | 0420-what-is-new.js |
| newsOlder | 29289 | 5 | — | 0420-what-is-new.js |
| CARDS | 29296 | 8 | — | 0420-what-is-new.js |
| tryTextbook | 29305 | 5 | — | 0420-what-is-new.js |
| closeNews | 29312 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 29313 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 29357 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 29380 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 29381 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 29384 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 29395 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 29397 | 4 | — | 0430-display-digits-per-screen.js |
| deviceRegion | 29425 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 29431 | 7 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 29439 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 29444 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 29453 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 29503 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 29505 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 29521 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 29531 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 29541 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 29549 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 29551 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 29572 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 29594 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 29612 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 29621 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 29638 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 29641 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 29647 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 29656 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 29666 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 29677 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29702 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29706 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29713 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29734 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29735 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29749 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29755 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29761 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29776 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29880 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29887 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 29915 | 4 | — | 0440-everyday-calculations.js |
| readBox | 29921 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 29930 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 29937 | 4 | — | 0440-everyday-calculations.js |
| monthsOf | 29944 | 1 | — | 0440-everyday-calculations.js |
| decOf | 29950 | 3 | — | 0440-everyday-calculations.js |
| decShown | 29955 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 29960 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 29961 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 29962 | 7 | — | 0440-everyday-calculations.js |
| numBox | 29971 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 29976 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 29987 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 29994 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 30018 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 30021 | 12 | — | 0440-everyday-calculations.js |
| notNumber | 30035 | 1 | — | 0440-everyday-calculations.js |
| oddBox | 30036 | 4 | — | 0440-everyday-calculations.js |
| toolSaved | 30045 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 30076 | 1 | — | 0440-everyday-calculations.js |
| taxRates | 30086 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 30091 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 30094 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 30097 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 30101 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 30112 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 30131 | 223 | — | 0440-everyday-calculations.js |
| showTable | 30356 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 30373 | 1 | — | 0440-everyday-calculations.js |
| csvText | 30375 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 30383 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 30387 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 30394 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 30403 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 30410 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 30417 | 14 | — | 0440-everyday-calculations.js |
| ROUNDING | 30440 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 30441 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 30445 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 30457 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 30471 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 30533 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 30566 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 30653 | 13 | — | 0440-everyday-calculations.js |
| moneyExamples | 30670 | 4 | — | 0440-everyday-calculations.js |
| amountSaid | 30675 | 6 | — | 0440-everyday-calculations.js |
| openSplitTool | 30681 | 33 | — | 0440-everyday-calculations.js |
| fxOf | 30719 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 30721 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30723 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30726 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30733 | 1 | — | 0440-everyday-calculations.js |
| grown | 30736 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30738 | 77 | — | 0440-everyday-calculations.js |
| yearLabel | 30818 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30820 | 34 | — | 0440-everyday-calculations.js |
| investLine | 30860 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 30867 | 1 | — | 0445-everyday-calculations-2.js |
| money | 30869 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 30870 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 30872 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 30872 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 30874 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 30876 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 30879 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 30883 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 30883 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 30885 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 30886 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 30887 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 30889 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 30891 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 30904 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 30908 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 30909 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 30913 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 30972 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 30982 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 30992 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 31090 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 31164 | 49 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 31215 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 31292 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 31336 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 31346 | 58 | — | 0445-everyday-calculations-2.js |
| eraOf | 31408 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 31415 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 31417 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 31437 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 31438 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 31439 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 31441 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 31444 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 31445 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 31491 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 31506 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 31510 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 31516 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 31522 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 31569 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 31585 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 31587 | 5 | — | 0460-statistics-1.js |
| statNum | 31593 | 12 | — | 0460-statistics-1.js |
| statNumAll | 31608 | 5 | — | 0460-statistics-1.js |
| statVal | 31617 | 4 | — | 0460-statistics-1.js |
| statPlain | 31629 | 3 | — | 0460-statistics-1.js |
| statTextTo | 31640 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 31652 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 31664 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 31677 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 31684 | 4 | — | 0460-statistics-1.js |
| statMedian | 31694 | 1 | — | 0460-statistics-1.js |
| statSum | 31698 | 5 | — | 0460-statistics-1.js |
| statDevs | 31705 | 4 | — | 0460-statistics-1.js |
| statOne | 31710 | 17 | — | 0460-statistics-1.js |
| allSame | 31730 | 1 | — | 0460-statistics-1.js |
| statLine | 31733 | 17 | — | 0460-statistics-1.js |
| statR2 | 31752 | 10 | — | 0460-statistics-1.js |
| statModels | 31763 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 31880 | 5 | — | 0460-statistics-1.js |
| noteAmount | 31894 | 1 | — | 0460-statistics-1.js |
| notePut | 31895 | 1 | — | 0460-statistics-1.js |
| noteSum | 31896 | 1 | — | 0460-statistics-1.js |
| cellPut | 31899 | 1 | — | 0460-statistics-1.js |
| cellSum | 31900 | 1 | — | 0460-statistics-1.js |
| noteExpand | 31901 | 21 | — | 0460-statistics-1.js |
| slipKey | 31950 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 31952 | 155 | — | 0460-statistics-1.js |
| importDecode | 32124 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 32142 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 32163 | 7 | — | 0460-statistics-1.js |
| importParse | 32171 | 33 | — | 0460-statistics-1.js |
| importFailText | 32204 | 12 | — | 0460-statistics-1.js |
| messageSheet | 32218 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 32233 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 32309 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 32333 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 32339 | 2 | — | 0460-statistics-1.js |
| noteWord | 32343 | 1 | — | 0460-statistics-1.js |
| noteUses | 32345 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 32359 | 708 | statImport | 0460-statistics-1.js |
| statLgamma | 33072 | 9 | — | 0470-statistics-2.js |
| DISTS | 33082 | 7 | — | 0470-statistics-2.js |
| distCheck | 33091 | 7 | — | 0470-statistics-2.js |
| distPdf | 33099 | 14 | — | 0470-statistics-2.js |
| distMoments | 33134 | 7 | — | 0470-statistics-2.js |
| distRange | 33141 | 8 | — | 0470-statistics-2.js |
| distExpr | 33155 | 14 | — | 0470-statistics-2.js |
| chisqQuantile | 33170 | 12 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 33190 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 33233 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 33261 | 15 | — | 0470-statistics-2.js |
| niceTicks | 33277 | 8 | — | 0470-statistics-2.js |
| tickNum | 33285 | 1 | — | 0470-statistics-2.js |
| binStep | 33289 | 10 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 33300 | 1 | — | 0470-statistics-2.js |
| fitLocked | 33302 | 1 | — | 0470-statistics-2.js |
| statsNow | 33308 | 1 | — | 0470-statistics-2.js |
| statsWith | 33315 | 7 | — | 0470-statistics-2.js |
| statOneDec | 33327 | 20 | — | 0470-statistics-2.js |
| statSqrt | 33350 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 33364 | 750 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 34118 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 34124 | 5 | — | 0470-statistics-2.js |
| unitKind | 34142 | 1 | — | 0470-statistics-2.js |
| convUnits | 34145 | 1 | — | 0470-statistics-2.js |
| unitShort | 34147 | 1 | — | 0470-statistics-2.js |
| unitName | 34149 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 34151 | 1 | — | 0470-statistics-2.js |
| unitKindName | 34152 | 1 | — | 0470-statistics-2.js |
| unitGroup | 34154 | 1 | — | 0470-statistics-2.js |
| unitBeside | 34156 | 4 | — | 0470-statistics-2.js |
| plainText | 34166 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 34168 | 6 | — | 0470-statistics-2.js |
| currencySign | 34175 | 6 | — | 0470-statistics-2.js |
| currencyOtherSigns | 34182 | 5 | — | 0470-statistics-2.js |
| unitFlag | 34188 | 1 | — | 0470-statistics-2.js |
| usualUnits | 34190 | 2 | — | 0470-statistics-2.js |
| lastUnits | 34193 | 1 | — | 0470-statistics-2.js |
| unitParts | 34195 | 13 | — | 0470-statistics-2.js |
| unitWords | 34209 | 1 | — | 0470-statistics-2.js |
| unitFind | 34211 | 21 | — | 0470-statistics-2.js |
| pickUnit | 34233 | 33 | — | 0470-statistics-2.js |
| openConverter | 34268 | 5 | — | 0470-statistics-2.js |
| convertPane | 34280 | 6 | — | 0470-statistics-2.js |
| buildConverter | 34287 | 260 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolMatches | 34751 | 7 | — | 0480-tools-1.js |
| toolTexts | 34763 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 34776 | 1 | — | 0480-tools-1.js |
| loadIT0 | 34785 | 4 | — | 0480-tools-1.js |
| toolMoment | 34794 | 1 | — | 0480-tools-1.js |
| toolCopy | 34795 | 1 | — | 0480-tools-1.js |
| toolKeep | 34796 | 1 | — | 0480-tools-1.js |
| toolMemo | 34798 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 34799 | 1 | — | 0480-tools-1.js |
| itApi | 34800 | 8 | — | 0480-tools-1.js |
| loadCAD | 34809 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 34815 | 4 | — | 0480-tools-1.js |
| cadApi | 34819 | 12 | — | 0480-tools-1.js |
| openCAD | 34831 | 4 | — | 0480-tools-1.js |
| pickCad | 34837 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 34862 | 8 | — | 0480-tools-1.js |
| cadArrived | 34870 | 26 | — | 0480-tools-1.js |
| loadAR | 34897 | 1 | — | 0480-tools-1.js |
| loadAR0 | 34900 | 4 | — | 0480-tools-1.js |
| arApi | 34906 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 34913 | 3 | — | 0480-tools-1.js |
| loadTech | 34919 | 4 | — | 0480-tools-1.js |
| jsonOf | 34923 | 1 | — | 0480-tools-1.js |
| techApi | 34924 | 23 | — | 0480-tools-1.js |
| openTech | 34947 | 3 | — | 0480-tools-1.js |
| openToolLine | 34951 | 1 | — | 0480-tools-1.js |
| itKindOf | 34956 | 17 | — | 0480-tools-1.js |
| itWork | 34973 | 4 | — | 0480-tools-1.js |
| itPreview | 34978 | 8 | — | 0480-tools-1.js |
| itCommit | 34987 | 13 | — | 0480-tools-1.js |
| updateItBand | 35003 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 35019 | 3 | — | 0480-tools-1.js |
| useTool | 35022 | 12 | — | 0480-tools-1.js |
| toolRow | 35034 | 5 | — | 0480-tools-1.js |
| openTools | 35040 | 59 | — | 0480-tools-1.js |
| PH_CATS | 35108 | 2 | — | 0480-tools-1.js |
| PV | 35111 | 23 | — | 0480-tools-1.js |
| PHYS | 35136 | 146 | — | 0480-tools-1.js |
| typedSig | 35284 | 8 | — | 0480-tools-1.js |
| sigRound | 35296 | 17 | — | 0480-tools-1.js |
| unitShow | 35314 | 1 | — | 0480-tools-1.js |
| supNum | 35315 | 1 | — | 0480-tools-1.js |
| unitDim | 35318 | 8 | — | 0480-tools-1.js |
| closedExpr | 35329 | 1 | — | 0480-tools-1.js |
| physValue | 35330 | 16 | — | 0480-tools-1.js |
| physParse | 35347 | 6 | — | 0480-tools-1.js |
| physAsk | 35366 | 1 | — | 0480-tools-1.js |
| physGate | 35368 | 25 | — | 0480-tools-1.js |
| physSolve | 35393 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 35445 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 35642 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 35643 | 1 | — | 0480-tools-1.js |
| prRng | 35646 | 5 | — | 0480-tools-1.js |
| prGcd | 35651 | 1 | — | 0480-tools-1.js |
| prQ | 35652 | 1 | — | 0480-tools-1.js |
| prQtext | 35653 | 1 | — | 0480-tools-1.js |
| prPoly | 35656 | 9 | — | 0480-tools-1.js |
| prMake | 35666 | 75 | — | 0480-tools-1.js |
| prSteps | 35742 | 1 | — | 0480-tools-1.js |
| prAsk | 35743 | 6 | — | 0480-tools-1.js |
| prAnswer | 35750 | 8 | — | 0480-tools-1.js |
| prParts | 35759 | 7 | — | 0480-tools-1.js |
| prJudge | 35767 | 23 | — | 0480-tools-1.js |
| prHint | 35791 | 11 | — | 0480-tools-1.js |
| prRedo | 35802 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 35803 | 1 | — | 0480-tools-1.js |
| prRedoDel | 35804 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 35808 | 2 | — | 0480-tools-1.js |
| prIsIT | 35810 | 1 | — | 0480-tools-1.js |
| prSub | 35811 | 1 | — | 0480-tools-1.js |
| prGroup4 | 35812 | 1 | — | 0480-tools-1.js |
| prMakeIT | 35813 | 76 | — | 0480-tools-1.js |
| prAskIT | 35889 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 35915 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 35927 | 18 | — | 0480-tools-1.js |
| prHintIT | 35946 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 35974 | 32 | — | 0480-tools-1.js |
| itGoName | 36122 | 6 | — | 0490-tools-2.js |
| itGo | 36128 | 4 | — | 0490-tools-2.js |
| itIndexInto | 36133 | 23 | — | 0490-tools-2.js |
| openITIndex | 36156 | 12 | — | 0490-tools-2.js |
| prPrintPage | 36170 | 13 | — | 0490-tools-2.js |
| prPrint | 36183 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 36193 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 36303 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 36387 | 1 | — | 0490-tools-2.js |
| cardOf | 36396 | 1 | — | 0490-tools-2.js |
| levelName | 36397 | 1 | — | 0490-tools-2.js |
| openLearn | 36398 | 31 | — | 0490-tools-2.js |
| cardGraph | 36430 | 37 | — | 0490-tools-2.js |
| cardExample | 36471 | 18 | — | 0490-tools-2.js |
| cardSection | 36489 | 1 | — | 0490-tools-2.js |
| symLearned | 36506 | 1 | — | 0490-tools-2.js |
| symDictInto | 36507 | 25 | — | 0490-tools-2.js |
| symExample | 36536 | 7 | — | 0490-tools-2.js |
| symSlider | 36544 | 28 | — | 0490-tools-2.js |
| openSymCard | 36573 | 25 | — | 0490-tools-2.js |
| openSymPractice | 36600 | 33 | — | 0490-tools-2.js |
| openCard | 36634 | 35 | — | 0490-tools-2.js |
| autoArgs | 36670 | 1 | — | 0490-tools-2.js |
| openAutoCard | 36671 | 27 | — | 0490-tools-2.js |
| keyWhere | 36702 | 8 | — | 0490-tools-2.js |
| howShown | 36710 | 1 | — | 0490-tools-2.js |
| howGo | 36711 | 1 | — | 0490-tools-2.js |
| howRow | 36712 | 9 | — | 0490-tools-2.js |
| cardForLine | 36722 | 24 | — | 0490-tools-2.js |
| cardKeys | 36747 | 1 | — | 0490-tools-2.js |
| cardHow | 36752 | 7 | — | 0490-tools-2.js |
| lsE | 36760 | 1 | — | 0490-tools-2.js |
| lsS | 36761 | 1 | — | 0490-tools-2.js |
| ownText | 36763 | 1 | — | 0490-tools-2.js |
| lessonFill | 36774 | 10 | — | 0490-tools-2.js |
| prHow | 36786 | 1 | — | 0490-tools-2.js |
| unitSheet | 36789 | 10 | — | 0490-tools-2.js |
| newestLine | 36802 | 1 | — | 0490-tools-2.js |
| openToolId | 36803 | 1 | — | 0490-tools-2.js |
| open3dTry | 36805 | 7 | — | 0490-tools-2.js |
| needLine | 36812 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 36813 | 36 | — | 0490-tools-2.js |
| openAppCard | 36849 | 9 | — | 0490-tools-2.js |
| ownFormulas | 36868 | 4 | — | 0490-tools-2.js |
| openAreaTool | 36873 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 36881 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 36893 | 8 | — | 0500-lists.js |
| openLists | 36901 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 36925 | 2 | — | 0510-result-actions.js |
| copyActs | 36927 | 1 | — | 0510-result-actions.js |
| valueSheet | 36928 | 6 | — | 0510-result-actions.js |
| resultSheet | 36942 | 11 | — | 0510-result-actions.js |
| shownToEngine | 36955 | 7 | — | 0510-result-actions.js |
| keepResult | 36970 | 8 | — | 0510-result-actions.js |
| keepResultLine | 36980 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 37156 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 37364 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 37406 | 1 | — | 0520-settings.js |
| updateChips | 37407 | 12 | — | 0520-settings.js |
| fitBar | 37427 | 6 | — | 0520-settings.js |
| fitEntry | 37452 | 31 | — | 0520-settings.js |
| fieldInSight | 37485 | 6 | — | 0520-settings.js |
| setPrecisionNow | 37495 | 10 | — | 0520-settings.js |
| precisionOther | 37506 | 6 | — | 0520-settings.js |
| cycle | 37512 | 7 | — | 0520-settings.js |
| quickNow | 37523 | 1 | — | 0520-settings.js |
| quickSheet | 37524 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 37546 | 6 | — | 0520-settings.js |
| saveSettings | 37557 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 37575 | 5 | — | 0530-about.js |
| shareApp | 37581 | 6 | — | 0530-about.js |
| sendFeedback | 37589 | 9 | — | 0530-about.js |
| openAbout | 37598 | 53 | — | 0530-about.js |
| loadLicenses | 37652 | 10 | — | 0530-about.js |
| openLicenses | 37662 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 37691 | 1 | — | 0540-pro.js |
| proPrompt | 37697 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 37734 | 5 | — | 0540-pro.js |
| openTerms | 37742 | 1 | — | 0540-pro.js |
| cautionLine | 37748 | 4 | — | 0540-pro.js |
| joinSentences | 37753 | 4 | — | 0540-pro.js |
| PRO_FIXED | 37758 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 37770 | 1 | — | 0540-pro.js |
| PRO_LINE | 37772 | 24 | — | 0540-pro.js |
| PRO_INFO | 37797 | 32 | — | 0540-pro.js |
| proFeatures | 37833 | 7 | — | 0540-pro.js |
| proIco | 37863 | 6 | — | 0540-pro.js |
| freeFeatures | 37870 | 6 | — | 0540-pro.js |
| openPro | 37876 | 7 | — | 0540-pro.js |
| proStrip | 37887 | 18 | — | 0540-pro.js |
| fillPro | 37905 | 78 | — | 0540-pro.js |
| buyPro | 37983 | 4 | — | 0540-pro.js |
| restorePro | 37987 | 5 | — | 0540-pro.js |
| proChanged | 37993 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 38009 | 30 | — | 0550-export.js |
| plainNumber | 38044 | 4 | — | 0550-export.js |
| clearHistImport | 38056 | 4 | histImport | 0550-export.js |
| importHistory | 38060 | 6 | histImport | 0550-export.js |
| csvContext | 38081 | 6 | — | 0550-export.js |
| readContext | 38087 | 13 | — | 0550-export.js |
| mapSnapshot | 38100 | 1 | — | 0550-export.js |
| fitFormOk | 38105 | 1 | — | 0550-export.js |
| histArith | 38106 | 1 | — | 0550-export.js |
| histValueOk | 38107 | 1 | — | 0550-export.js |
| saysExact | 38110 | 1 | — | 0550-export.js |
| keptValueOk | 38111 | 1 | — | 0550-export.js |
| histDec | 38119 | 1 | — | 0550-export.js |
| histStale | 38130 | 1 | — | 0550-export.js |
| histOwn | 38132 | 1 | — | 0550-export.js |
| histKindCell | 38133 | 1 | — | 0550-export.js |
| histValueCell | 38141 | 1 | — | 0550-export.js |
| histSolFits | 38144 | 9 | — | 0550-export.js |
| histValueFits | 38156 | 21 | — | 0550-export.js |
| histToolFromFile | 38181 | 15 | — | 0550-export.js |
| exprForm | 38200 | 1 | — | 0550-export.js |
| histKeyExpr | 38201 | 1 | — | 0550-export.js |
| histFromComma | 38203 | 7 | — | 0550-export.js |
| histFromFile | 38214 | 6 | — | 0550-export.js |
| histExprFromFile | 38223 | 4 | — | 0550-export.js |
| histMinute | 38229 | 1 | — | 0550-export.js |
| histFileSame | 38242 | 23 | — | 0550-export.js |
| histAnswerKey | 38268 | 6 | — | 0550-export.js |
| histSameLine | 38277 | 2 | — | 0550-export.js |
| renumberRead | 38283 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 38298 | 6 | — | 0550-export.js |
| parseHistoryFile | 38305 | 100 | — | 0550-export.js |
| histCsvKey | 38430 | 1 | — | 0550-export.js |
| readHistoryFile | 38439 | 85 | histPinned | 0550-export.js |
| historyFileText | 38528 | 1 | — | 0550-export.js |
| exportHistory | 38531 | 18 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 38555 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 38560 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 38568 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 38578 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 38584 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 38593 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 38611 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 38641 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 38664 | 7 | — | 0560-quick-ways-into-the.js |
| saveText | 38676 | 11 | savingWhat | 0560-quick-ways-into-the.js |
| fileSaved | 38687 | 15 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 38728 | 7 | — | 0570-back-pause.js |
| resetKeys | 38739 | 5 | — | 0570-back-pause.js |
| resetSheet | 38744 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 38769 | 12 | — | 0570-back-pause.js |
| undoReady | 38783 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 38787 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 38789 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 38792 | 7 | — | 0570-back-pause.js |
| resetAll | 38799 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 38829 | 5 | — | 0570-back-pause.js |
| putBackDefs | 38838 | 23 | — | 0570-back-pause.js |
| defsOf | 38861 | 1 | — | 0570-back-pause.js |
| namesGone | 38863 | 10 | — | 0570-back-pause.js |
| putBackLater | 38876 | 7 | — | 0570-back-pause.js |
| lostSheet | 38885 | 10 | — | 0570-back-pause.js |
| resetUndo | 38895 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 38956 | 7 | — | 0570-back-pause.js |
| backupPartOf | 38965 | 4 | — | 0570-back-pause.js |
| plainObj | 38969 | 1 | — | 0570-back-pause.js |
| keptInner | 38971 | 1 | — | 0570-back-pause.js |
| nameOk | 38973 | 1 | — | 0570-back-pause.js |
| textOk | 38974 | 1 | — | 0570-back-pause.js |
| defVarOk | 38975 | 1 | — | 0570-back-pause.js |
| defFuncOk | 38976 | 1 | — | 0570-back-pause.js |
| symIdsOk | 38979 | 2 | — | 0570-back-pause.js |
| backupValue | 38982 | 57 | — | 0570-back-pause.js |
| backupCheck | 39042 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 39091 | 4 | — | 0570-back-pause.js |
| utf8Size | 39116 | 10 | — | 0570-back-pause.js |
| megabytes | 39126 | 1 | — | 0570-back-pause.js |
| groupedInt | 39127 | 1 | — | 0570-back-pause.js |
| backupOver | 39129 | 35 | — | 0570-back-pause.js |
| backupData | 39165 | 24 | — | 0570-back-pause.js |
| backupExport | 39189 | 31 | — | 0570-back-pause.js |
| backupSaved | 39221 | 12 | — | 0570-back-pause.js |
| backupImportPick | 39235 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 39253 | 13 | — | 0570-back-pause.js |
| backupArrived | 39267 | 7 | — | 0570-back-pause.js |
| backupSheet | 39275 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 39305 | 1 | — | 0570-back-pause.js |
| defineEach | 39307 | 13 | — | 0570-back-pause.js |
| backupApply | 39320 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 39371 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 39372 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 39405 | 3 | — | 0580-boot.js |
| activeSkin | 39408 | 1 | — | 0580-boot.js |
| skinFace | 39410 | 6 | — | 0580-boot.js |
| openSettingAt | 39417 | 8 | — | 0580-boot.js |
| openThemes | 39426 | 5 | — | 0580-boot.js |
| closeSkinTip | 39436 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 39437 | 21 | skinTip | 0580-boot.js |
| tellBars | 39461 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 39471 | 7 | — | 0580-boot.js |
| addKeyHint | 39479 | 4 | — | 0580-boot.js |
| syncKeyHints | 39483 | 6 | — | 0580-boot.js |
| fitKeyHints | 39491 | 13 | — | 0580-boot.js |
| applyTheme | 39505 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 39536 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 39561 | 18 | — | 0580-boot.js |
| chooseLanguage | 39582 | 5 | — | 0580-boot.js |
| langAutoLabel | 39588 | 5 | — | 0580-boot.js |
| langAutoNote | 39593 | 1 | — | 0580-boot.js |
| setLanguage | 39594 | 27 | — | 0580-boot.js |
| laterScript | 39650 | 23 | — | 0580-boot.js |
| holdTaps | 39675 | 18 | — | 0580-boot.js |
| readKatex | 39694 | 19 | — | 0580-boot.js |
| wordsMoved | 39717 | 7 | — | 0580-boot.js |
| afterStart | 39724 | 1 | — | 0580-boot.js |
| boot | 39725 | 37 | — | 0580-boot.js |
| startEngine | 39764 | 1 | engineTry | 0580-boot.js |
| tryEngine | 39766 | 47 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
| bootInTwo | 39813 | 7 | — | 0580-boot.js |
