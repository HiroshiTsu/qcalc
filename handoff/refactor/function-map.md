# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 39,986、ページの関数の一番上の関数 1,839、共有の変数（let）119。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 25091 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 33460 | 752 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 32455 | 708 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 26526 | 534 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5953 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 34385 | 260 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| modelOverlay | 24835 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 27981 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 30202 | 238 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 15115 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 37292 | 208 | settings | 0520-settings.js |
| curveSolidShape | 18541 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 27196 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23920 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9947 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 21224 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 35545 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22913 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21996 | 172 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18764 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 12486 | 161 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| liquidMesh | 23712 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 32048 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 28422 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 19328 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 35236 | 146 | tools | 0480-tools-1.js |
| revShells | 18020 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 18284 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5251 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15835 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12656 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| editTarget | 2885 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| histPinned | 1955 | 7 | 9 | addToolLine, commitWork, keepResultLine, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| histNo | 1776 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11688 | 39 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1962 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2446 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 28603 | 5 | 3 | autoUpdateRates, openRates, tryEngine |
| olderLeft | 9074 | 4 | 3 | commitWork, drawOlder, renderHistory |
| selLast | 28742 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 32327 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1959 | 62 | 2 | keepLine, releaseKept |
| histSel | 1936 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1964 | 8 | 2 | liveCell, liveCellOff |
| page | 2240 | 8 | 2 | setPage, settingsChanged |
| sugData | 13846 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1938 | 5 | 2 | memAdd, memOp |
| backupTip | 39510 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1936 | 4 | 2 | closeNews, showNews |
| fromBand | 1965 | 4 | 2 | hideFromBand, showFromBand |
| committing | 5875 | 4 | 2 | commit, commitWork |
| stopping | 5875 | 4 | 2 | commit, commitWork |
| ansLater | 584 | 3 | 2 | ansAgain, ansBack |
| skinTip | 39575 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 352 | 2 | 2 | hideToast, toast |
| liveComposing | 1964 | 2 | 2 | liveCell, liveCellOff |
| refitT | 917 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 1003 | 1 | 2 | openSettings, saveSettings |
| previewAgain | 3694 | 1 | 2 | runPreview, stopPreview |
| commitWaiting | 5875 | 1 | 2 | commitWork, tryEngine |
| nextOpts | 13167 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13846 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 38191 | 1 | 2 | clearHistImport, importHistory |
| savingWhat | 38815 | 1 | 2 | fileSaved, saveText |
| S | 966 | 80 | 1 | openSettings |
| NF | 1035 | 46 | 1 | applyNumFmt |
| commaMode | 1035 | 32 | 1 | applyNumFmt |
| engineReady | 3694 | 13 | 1 | tryEngine |
| ansNos | 1794 | 10 | 1 | setAnsNos |
| PRO | 1334 | 6 | 1 | proChanged |
| dualKeys | 2446 | 6 | 1 | applyDualKeys |
| rpnKeys | 2405 | 5 | 1 | buildKeypad |
| digitsSeen | 29611 | 4 | 1 | digitsMark |
| histQuery | 1936 | 3 | 1 | closeHistSearch |
| histReveal | 1968 | 3 | 1 | revealHistLine |
| histTouching | 1978 | 3 | 1 | histTouchEnd |
| pinch | 2089 | 3 | 1 | bindPinch |
| engineName | 37703 | 3 | 1 | tryEngine |
| ansFromPage | 594 | 2 | 1 | setAnsFromPage |
| progEl | 2560 | 2 | 1 | progBand |
| rpnEl | 2760 | 2 | 1 | rpnPaint |
| previewTimer | 3694 | 2 | 1 | exprChanged |
| busyTimer | 5875 | 2 | 1 | commitWork |
| flashTimer | 6246 | 2 | 1 | flashRecorded |
| iRad | 16250 | 2 | 1 | computeCurveSolid |
| engineError | 37703 | 2 | 1 | tryEngine |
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
| makeKey | 2265 | 47 | — | 0080-elements-1.js |
| bindPress | 2315 | 25 | — | 0080-elements-1.js |
| openVarPop | 2343 | 12 | — | 0080-elements-1.js |
| placeVarPop | 2355 | 6 | — | 0080-elements-1.js |
| closeVarPop | 2361 | 1 | — | 0080-elements-1.js |
| symPage | 2365 | 23 | — | 0080-elements-1.js |
| symFields | 2389 | 12 | — | 0080-elements-1.js |
| buildKeypad | 2406 | 36 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2448 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2471 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2472 | 12 | — | 0080-elements-1.js |
| setPage | 2484 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2497 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2510 | 9 | — | 0080-elements-1.js |
| progOn | 2530 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2531 | 4 | — | 0080-elements-1.js |
| progType | 2536 | 7 | — | 0080-elements-1.js |
| progInt | 2544 | 5 | — | 0080-elements-1.js |
| progParts | 2549 | 11 | — | 0080-elements-1.js |
| progBand | 2561 | 10 | progEl | 0080-elements-1.js |
| progSave | 2571 | 1 | — | 0080-elements-1.js |
| rpnClean | 2587 | 10 | — | 0080-elements-1.js |
| rpnItem | 2598 | 8 | — | 0080-elements-1.js |
| rpnLine | 2607 | 1 | — | 0080-elements-1.js |
| rpnFill | 2609 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2616 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2623 | 1 | — | 0080-elements-1.js |
| rpnSave | 2625 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2626 | 1 | — | 0080-elements-1.js |
| rpnKey | 2630 | 7 | — | 0080-elements-1.js |
| rpnArg | 2640 | 14 | — | 0080-elements-1.js |
| rpnWork | 2657 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2667 | 1 | — | 0080-elements-1.js |
| rpnTake | 2668 | 16 | — | 0080-elements-1.js |
| rpnOp | 2684 | 25 | — | 0080-elements-1.js |
| rpnEnter | 2709 | 11 | — | 0080-elements-1.js |
| rpnSwap | 2720 | 11 | — | 0080-elements-1.js |
| rpnDrop | 2731 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2737 | 7 | — | 0080-elements-1.js |
| rpnShown | 2748 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2761 | 29 | rpnEl | 0080-elements-1.js |
| fitRpn | 2790 | 1 | — | 0080-elements-1.js |
| openProgKeys | 2793 | 6 | — | 0080-elements-1.js |
| progRefresh | 2800 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2805 | 37 | — | 0080-elements-1.js |
| stepArrow | 2845 | 1 | — | 0080-elements-1.js |
| setExpr | 2877 | 5 | — | 0080-elements-1.js |
| nfOpts | 2886 | 1 | — | 0080-elements-1.js |
| tgt | 2890 | 1 | — | 0080-elements-1.js |
| boxed | 2890 | 1 | — | 0080-elements-1.js |
| targetChanged | 2893 | 1 | — | 0080-elements-1.js |
| boxSelected | 2895 | 1 | — | 0080-elements-1.js |
| stepOver | 2897 | 1 | — | 0080-elements-1.js |
| insert | 2898 | 41 | — | 0080-elements-1.js |
| naturalKey | 2944 | 17 | — | 0080-elements-1.js |
| naturalMove | 2963 | 11 | — | 0080-elements-1.js |
| mlOn | 2982 | 1 | — | 0080-elements-1.js |
| mlSetup | 2992 | 31 | — | 0080-elements-1.js |
| mlTakeFocus | 3023 | 1 | — | 0080-elements-1.js |
| mlDrawn | 3025 | 1 | — | 0080-elements-1.js |
| mlFromField | 3029 | 22 | — | 0080-elements-1.js |
| mlPlain | 3051 | 5 | — | 0080-elements-1.js |
| mlChanged | 3058 | 9 | — | 0080-elements-1.js |
| mlText | 3067 | 1 | — | 0080-elements-1.js |
| mlKeyboard | 3068 | 2 | — | 0080-elements-1.js |
| mlWords | 3071 | 5 | — | 0080-elements-1.js |
| mlInsert | 3077 | 15 | — | 0080-elements-1.js |
| mlAction | 3093 | 8 | — | 0080-elements-1.js |
| action | 3101 | 90 | — | 0080-elements-1.js |
| toggleKeyboard | 3192 | 13 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3306 | 14 | — | 0080-elements-1.js |
| autosize | 3320 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3342 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3349 | 15 | — | 0080-elements-1.js |
| revealX | 3364 | 15 | — | 0080-elements-1.js |
| fitKeyTabs | 3387 | 24 | — | 0085-key-tabs-fit.js |
| lowScreen | 3426 | 1 | — | 0085-key-tabs-fit.js |
| fitLowKeys | 3427 | 19 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3463 | 1 | — | 0086-key-modes.js |
| kmParen | 3465 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3471 | 5 | — | 0086-key-modes.js |
| kmBuild | 3476 | 12 | — | 0086-key-modes.js |
| firstModes | 3497 | 5 | — | 0086-key-modes.js |
| kmTitle | 3510 | 1 | — | 0086-key-modes.js |
| kmChoose | 3511 | 5 | — | 0086-key-modes.js |
| kmSet | 3516 | 5 | — | 0086-key-modes.js |
| kmSync | 3522 | 24 | — | 0086-key-modes.js |
| kmLeave | 3547 | 1 | — | 0086-key-modes.js |
| focusExpr | 3548 | 11 | — | 0090-elements-2.js |
| normalizeJa | 3562 | 10 | — | 0090-elements-2.js |
| normalizeExpr | 3582 | 9 | — | 0090-elements-2.js |
| givenRead | 3598 | 61 | — | 0090-elements-2.js |
| stopped | 3660 | 1 | — | 0090-elements-2.js |
| partOnly | 3662 | 14 | — | 0090-elements-2.js |
| leftOver | 3677 | 4 | — | 0090-elements-2.js |
| normalizeField | 3684 | 7 | — | 0090-elements-2.js |
| draftNow | 3696 | 1 | — | 0090-elements-2.js |
| syncTyping | 3737 | 1 | — | 0090-elements-2.js |
| widthsNow | 3742 | 1 | — | 0090-elements-2.js |
| exprChanged | 3745 | 22 | previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3769 | 1 | — | 0090-elements-2.js |
| asRead | 3770 | 1 | — | 0090-elements-2.js |
| lineGiven | 3775 | 1 | — | 0090-elements-2.js |
| treeProblem | 3792 | 30 | — | 0090-elements-2.js |
| isOpen | 3823 | 1 | — | 0090-elements-2.js |
| updateMathView | 3827 | 32 | — | 0090-elements-2.js |
| sameAsNotation | 3860 | 9 | — | 0090-elements-2.js |
| mathMarks | 3872 | 9 | — | 0090-elements-2.js |
| naturalSource | 3887 | 8 | — | 0090-elements-2.js |
| revealAt | 3895 | 10 | — | 0090-elements-2.js |
| revealIn | 3906 | 5 | — | 0090-elements-2.js |
| inputNotes | 3957 | 72 | — | 0090-elements-2.js |
| withNotes | 4031 | 10 | — | 0090-elements-2.js |
| previewFor | 4043 | 24 | — | 0090-elements-2.js |
| previewAnswer | 4068 | 9 | — | 0090-elements-2.js |
| previewRefs | 4080 | 9 | — | 0090-elements-2.js |
| stopPreview | 4091 | 1 | previewAgain | 0090-elements-2.js |
| runPreview | 4092 | 32 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 4131 | 17 | — | 0090-elements-2.js |
| resultOf | 4150 | 1 | — | 0090-elements-2.js |
| shownText | 4151 | 6 | — | 0090-elements-2.js |
| displayResult | 4157 | 7 | — | 0090-elements-2.js |
| typedAgain | 4168 | 5 | — | 0090-elements-2.js |
| copyResultText | 4173 | 5 | — | 0090-elements-2.js |
| latexOf | 4181 | 31 | — | 0090-elements-2.js |
| unitsTeX | 4215 | 20 | — | 0090-elements-2.js |
| ungroupText | 4237 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 4243 | 4 | — | 0090-elements-2.js |
| resultText | 4247 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4258 | 40 | — | 0090-elements-2.js |
| supText | 4311 | 1 | — | 0090-elements-2.js |
| topApprox | 4313 | 13 | — | 0090-elements-2.js |
| answerWords | 4329 | 6 | — | 0090-elements-2.js |
| LIST_SEP | 4337 | 1 | — | 0090-elements-2.js |
| solved | 4338 | 1 | — | 0090-elements-2.js |
| plainDecimal | 4341 | 1 | — | 0090-elements-2.js |
| resultLines | 4351 | 7 | — | 0090-elements-2.js |
| hasUnits | 4359 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4367 | 7 | — | 0090-elements-2.js |
| numberNodes | 4377 | 41 | — | 0090-elements-2.js |
| plainInto | 4419 | 14 | — | 0090-elements-2.js |
| groupText | 4439 | 14 | — | 0090-elements-2.js |
| mathWords | 4457 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4521 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4552 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4589 | 13 | — | 0090-elements-2.js |
| showResult | 4603 | 9 | — | 0090-elements-2.js |
| nearFit | 4612 | 12 | — | 0090-elements-2.js |
| showOnly | 4624 | 20 | — | 0090-elements-2.js |
| showReply | 4644 | 1 | — | 0090-elements-2.js |
| fitLines | 4647 | 37 | — | 0090-elements-2.js |
| isMathWord | 4687 | 1 | — | 0090-elements-2.js |
| mathResult | 4690 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4905 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4906 | 6 | — | 0090-elements-2.js |
| argName | 4992 | 8 | — | 0090-elements-2.js |
| argNames | 5000 | 1 | — | 0090-elements-2.js |
| kindText | 5001 | 7 | — | 0090-elements-2.js |
| lineMessage | 5011 | 1 | — | 0090-elements-2.js |
| localMessage | 5012 | 1 | — | 0090-elements-2.js |
| engineMessage | 5013 | 16 | — | 0090-elements-2.js |
| sayable | 5037 | 1 | — | 0090-elements-2.js |
| POLE | 5038 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 5039 | 1 | — | 0090-elements-2.js |
| typedCall | 5041 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 5045 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 5056 | 1 | — | 0100-giac-1.js |
| casKind | 5060 | 4 | — | 0100-giac-1.js |
| lateReply | 5064 | 1 | — | 0100-giac-1.js |
| casUnsolved | 5066 | 10 | — | 0100-giac-1.js |
| typedDecimal | 5079 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 5080 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 5090 | 7 | — | 0100-giac-1.js |
| casHint | 5098 | 13 | — | 0100-giac-1.js |
| casLoad | 5114 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 5118 | 9 | — | 0100-giac-1.js |
| casFailText | 5129 | 1 | — | 0100-giac-1.js |
| casPlain | 5136 | 1 | — | 0100-giac-1.js |
| casShownPlain | 5137 | 1 | — | 0100-giac-1.js |
| casPlainReply | 5142 | 6 | — | 0100-giac-1.js |
| casChecks | 5151 | 1 | — | 0100-giac-1.js |
| casSame | 5152 | 1 | — | 0100-giac-1.js |
| casClose | 5152 | 1 | — | 0100-giac-1.js |
| casBoolNum | 5153 | 1 | — | 0100-giac-1.js |
| casCheck | 5153 | 1 | — | 0100-giac-1.js |
| casPoleFail | 5160 | 26 | — | 0100-giac-1.js |
| casSidesFail | 5190 | 21 | — | 0100-giac-1.js |
| casAngled | 5216 | 1 | — | 0100-giac-1.js |
| giacPairExact | 5222 | 16 | — | 0100-giac-1.js |
| casSigned | 5241 | 9 | — | 0100-giac-1.js |
| casTry | 5251 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5399 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5422 | 65 | — | 0100-giac-1.js |
| whyNone | 5488 | 6 | — | 0100-giac-1.js |
| topArgs | 5495 | 10 | — | 0100-giac-1.js |
| orderNote | 5507 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5510 | 1 | — | 0100-giac-1.js |
| engineForm | 5511 | 1 | — | 0100-giac-1.js |
| exactAgain | 5522 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5533 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5571 | 15 | — | 0100-giac-1.js |
| quantityName | 5586 | 1 | — | 0100-giac-1.js |
| dimText | 5588 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5600 | 4 | — | 0100-giac-1.js |
| unitsNamed | 5610 | 11 | — | 0100-giac-1.js |
| targetOf | 5622 | 19 | — | 0100-giac-1.js |
| dimSum | 5642 | 1 | — | 0100-giac-1.js |
| powersOf | 5643 | 1 | — | 0100-giac-1.js |
| sourceOf | 5645 | 17 | — | 0100-giac-1.js |
| KIND_NAME | 5664 | 1 | — | 0100-giac-1.js |
| oneOfKinds | 5665 | 1 | — | 0100-giac-1.js |
| otherKind | 5666 | 1 | — | 0100-giac-1.js |
| nearKind | 5669 | 2 | — | 0100-giac-1.js |
| showUnitLine | 5727 | 25 | — | 0100-giac-1.js |
| showPreview | 5760 | 6 | liveRes | 0100-giac-1.js |
| squashExpr | 5770 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5771 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5772 | 39 | — | 0100-giac-1.js |
| inchHint | 5814 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5828 | 1 | — | 0100-giac-1.js |
| symbolNote | 5831 | 21 | — | 0100-giac-1.js |
| inNote | 5853 | 4 | — | 0100-giac-1.js |
| inchNote | 5857 | 10 | — | 0100-giac-1.js |
| cutMessage | 5868 | 6 | — | 0100-giac-1.js |
| STARTING | 5875 | 1 | — | 0100-giac-1.js |
| fieldEnd | 5890 | 1 | — | 0100-giac-1.js |
| fieldStep | 5891 | 1 | — | 0100-giac-1.js |
| later | 5892 | 1 | — | 0100-giac-1.js |
| waits | 5893 | 1 | — | 0100-giac-1.js |
| commit | 5914 | 17 | committing, stopping | 0100-giac-1.js |
| sayNote | 5933 | 5 | — | 0100-giac-1.js |
| unanswered | 5940 | 7 | — | 0100-giac-1.js |
| exactCame | 5950 | 3 | — | 0100-giac-1.js |
| commitWork | 5953 | 270 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 6238 | 1 | — | 0100-giac-1.js |
| keptStale | 6239 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 6243 | 1 | — | 0100-giac-1.js |
| flashRecorded | 6247 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 6258 | 11 | — | 0100-giac-1.js |
| keepLine | 6269 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 6310 | 20 | — | 0100-giac-1.js |
| releaseKept | 6332 | 32 | kept | 0100-giac-1.js |
| keptRoom | 6365 | 1 | — | 0100-giac-1.js |
| keptCut | 6372 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6423 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6448 | 15 | defCount | 0100-giac-1.js |
| saveArgs | 6481 | 16 | — | 0100-giac-1.js |
| definitionKept | 6499 | 23 | — | 0100-giac-1.js |
| definitionMade | 6522 | 11 | — | 0100-giac-1.js |
| setInput | 6533 | 13 | — | 0100-giac-1.js |
| hasAns | 6552 | 1 | — | 0110-giac-2.js |
| ansResolved | 6553 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6574 | 7 | — | 0110-giac-2.js |
| announce | 6606 | 7 | — | 0110-giac-2.js |
| formBoxes | 6639 | 1 | — | 0110-giac-2.js |
| cfRow | 6641 | 1 | — | 0110-giac-2.js |
| cfCol | 6642 | 1 | — | 0110-giac-2.js |
| cfOp | 6643 | 1 | — | 0110-giac-2.js |
| cfBig | 6644 | 1 | — | 0110-giac-2.js |
| cfT | 6645 | 1 | — | 0110-giac-2.js |
| cfLbl | 6646 | 1 | — | 0110-giac-2.js |
| textWidth | 6746 | 1 | — | 0110-giac-2.js |
| cfTeX | 6748 | 1 | — | 0110-giac-2.js |
| renderTeX | 6749 | 4 | — | 0110-giac-2.js |
| scanBox | 6757 | 11 | — | 0110-giac-2.js |
| boxText | 6769 | 5 | — | 0110-giac-2.js |
| asUnknown | 6777 | 5 | — | 0110-giac-2.js |
| formUnknown | 6785 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6787 | 9 | — | 0110-giac-2.js |
| formVar | 6797 | 5 | — | 0110-giac-2.js |
| formValue | 6802 | 10 | — | 0110-giac-2.js |
| eqNames | 6813 | 4 | — | 0110-giac-2.js |
| countEq | 6817 | 1 | — | 0110-giac-2.js |
| formProblems | 6819 | 36 | — | 0110-giac-2.js |
| formMissing | 6856 | 9 | — | 0110-giac-2.js |
| openForm | 6866 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6989 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 7051 | 24 | — | 0110-giac-2.js |
| matrixLayout | 7075 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 7125 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 7129 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 7164 | 7 | — | 0110-giac-2.js |
| showCellPos | 7171 | 5 | — | 0110-giac-2.js |
| matrixExpr | 7176 | 27 | — | 0110-giac-2.js |
| equationsLayout | 7205 | 10 | — | 0110-giac-2.js |
| saveEqCells | 7215 | 1 | — | 0110-giac-2.js |
| buildEquations | 7216 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 7250 | 2 | — | 0110-giac-2.js |
| removeEquation | 7252 | 10 | — | 0110-giac-2.js |
| eqVarNames | 7263 | 6 | — | 0110-giac-2.js |
| eqSide | 7270 | 5 | — | 0110-giac-2.js |
| solveExpr | 7275 | 13 | — | 0110-giac-2.js |
| matrixProblem | 7289 | 4 | — | 0110-giac-2.js |
| closeForm | 7293 | 11 | editTarget | 0110-giac-2.js |
| formNext | 7305 | 4 | — | 0110-giac-2.js |
| focusBox | 7312 | 8 | editTarget | 0110-giac-2.js |
| formMove | 7321 | 11 | — | 0110-giac-2.js |
| formEnter | 7335 | 17 | — | 0110-giac-2.js |
| formChanged | 7352 | 68 | — | 0110-giac-2.js |
| revealResult | 7424 | 14 | — | 0110-giac-2.js |
| formInsert | 7439 | 16 | — | 0110-giac-2.js |
| formCalculate | 7455 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7488 | 8 | — | 0110-giac-2.js |
| formRestore | 7496 | 8 | — | 0110-giac-2.js |
| formRemember | 7505 | 19 | — | 0110-giac-2.js |
| keepDraft | 7527 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7532 | 5 | — | 0110-giac-2.js |
| formStep | 7538 | 14 | — | 0110-giac-2.js |
| formClear | 7552 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7563 | 23 | — | 0110-giac-2.js |
| matrixCells | 7587 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7597 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7610 | 8 | — | 0110-giac-2.js |
| tableIn | 7627 | 18 | — | 0110-giac-2.js |
| splitRow | 7645 | 1 | — | 0110-giac-2.js |
| pasteValue | 7661 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7669 | 10 | — | 0110-giac-2.js |
| pastedValues | 7680 | 7 | — | 0110-giac-2.js |
| pastedCells | 7688 | 8 | — | 0110-giac-2.js |
| pasteText | 7698 | 6 | — | 0110-giac-2.js |
| clipApi | 7707 | 1 | — | 0110-giac-2.js |
| clipShow | 7710 | 4 | — | 0110-giac-2.js |
| clipLook | 7714 | 8 | — | 0110-giac-2.js |
| clipPaste | 7722 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7735 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7804 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7813 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7842 | 27 | — | 0110-giac-2.js |
| parseBlock | 7870 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7884 | 21 | — | 0110-giac-2.js |
| formPaste | 7905 | 28 | — | 0110-giac-2.js |
| splitTop | 7935 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7946 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7989 | 9 | — | 0110-giac-2.js |
| hasX | 8004 | 1 | — | 0110-giac-2.js |
| r6 | 8005 | 1 | — | 0110-giac-2.js |
| eqVars | 8006 | 4 | — | 0110-giac-2.js |
| formGraphable | 8010 | 19 | — | 0110-giac-2.js |
| resultNumbers | 8030 | 12 | — | 0110-giac-2.js |
| around | 8042 | 1 | — | 0110-giac-2.js |
| pairText | 8044 | 1 | — | 0110-giac-2.js |
| formGraph | 8045 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 8129 | 11 | — | 0120-giac-3.js |
| plotSystem | 8141 | 15 | — | 0120-giac-3.js |
| matrixRows | 8167 | 15 | — | 0120-giac-3.js |
| graphRoute | 8182 | 39 | — | 0120-giac-3.js |
| graphOf | 8221 | 23 | — | 0120-giac-3.js |
| graphLabel | 8245 | 2 | — | 0120-giac-3.js |
| plottable | 8252 | 3 | — | 0120-giac-3.js |
| lastNumberAt | 8264 | 4 | — | 0120-giac-3.js |
| lastNumRoom | 8281 | 5 | — | 0120-giac-3.js |
| updateNextBox | 8287 | 1 | — | 0120-giac-3.js |
| beforeClose | 8289 | 4 | — | 0120-giac-3.js |
| selectBox | 8295 | 17 | — | 0120-giac-3.js |
| firstPart | 8314 | 1 | — | 0120-giac-3.js |
| referenceParts | 8328 | 1 | — | 0120-giac-3.js |
| referenceText | 8329 | 1 | — | 0120-giac-3.js |
| replaceRefs | 8330 | 1 | — | 0120-giac-3.js |
| lineRefs | 8332 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 8333 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 8360 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8382 | 1 | — | 0120-giac-3.js |
| asValue | 8385 | 1 | — | 0120-giac-3.js |
| refsPut | 8387 | 23 | — | 0120-giac-3.js |
| putAns | 8416 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8427 | 1 | — | 0120-giac-3.js |
| isOwnName | 8438 | 1 | — | 0120-giac-3.js |
| ansApart | 8439 | 1 | — | 0120-giac-3.js |
| ansFixed | 8440 | 12 | — | 0120-giac-3.js |
| ansNot | 8452 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8466 | 1 | — | 0120-giac-3.js |
| hasConstant | 8499 | 4 | — | 0120-giac-3.js |
| rowValue | 8504 | 9 | — | 0120-giac-3.js |
| wrapValue | 8518 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8521 | 7 | — | 0120-giac-3.js |
| roundHowText | 8529 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8535 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8541 | 1 | — | 0120-giac-3.js |
| sureZeros | 8546 | 6 | — | 0120-giac-3.js |
| endsOf | 8553 | 4 | — | 0120-giac-3.js |
| endsOfEach | 8557 | 1 | — | 0120-giac-3.js |
| farFrom | 8559 | 8 | — | 0120-giac-3.js |
| halfUlp | 8568 | 1 | — | 0120-giac-3.js |
| keptValue | 8576 | 11 | — | 0120-giac-3.js |
| applyUnc | 8589 | 1 | — | 0120-giac-3.js |
| settlePM | 8594 | 1 | — | 0120-giac-3.js |
| settleUnc | 8599 | 24 | — | 0120-giac-3.js |
| pmRight | 8640 | 1 | — | 0120-giac-3.js |
| lossKind | 8641 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8656 | 1 | — | 0120-giac-3.js |
| lossFound | 8660 | 18 | — | 0120-giac-3.js |
| settleLoss | 8680 | 35 | — | 0120-giac-3.js |
| lossPreview | 8717 | 6 | — | 0120-giac-3.js |
| decParts | 8725 | 1 | — | 0120-giac-3.js |
| sigDigits | 8727 | 1 | — | 0120-giac-3.js |
| roundSig | 8729 | 1 | — | 0120-giac-3.js |
| decAgree | 8731 | 1 | — | 0120-giac-3.js |
| curPrecision | 8733 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8737 | 1 | — | 0120-giac-3.js |
| ansBack | 8753 | 9 | ansLater | 0120-giac-3.js |
| isSure | 8770 | 1 | — | 0120-giac-3.js |
| bigGet | 8776 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8779 | 1 | — | 0120-giac-3.js |
| bigTried | 8780 | 1 | — | 0120-giac-3.js |
| hpGet | 8781 | 1 | — | 0120-giac-3.js |
| selUnc | 8785 | 5 | — | 0120-giac-3.js |
| lineUsable | 8791 | 1 | — | 0120-giac-3.js |
| refApprox | 8793 | 7 | — | 0120-giac-3.js |
| refineRefs | 8804 | 36 | — | 0120-giac-3.js |
| askExact | 8850 | 8 | — | 0120-giac-3.js |
| askValue | 8858 | 14 | — | 0120-giac-3.js |
| sameAsShown | 8874 | 23 | — | 0120-giac-3.js |
| knowSure | 8899 | 26 | — | 0120-giac-3.js |
| sureRefs | 8926 | 6 | — | 0120-giac-3.js |
| lineAgain | 8937 | 1 | — | 0120-giac-3.js |
| ungrouped | 8938 | 1 | — | 0120-giac-3.js |
| bigExact | 8939 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8980 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8992 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8998 | 4 | — | 0120-giac-3.js |
| insertResult | 9003 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 9041 | 9 | — | 0120-giac-3.js |
| dropTapMark | 9050 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 9052 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 9058 | 1 | — | 0120-giac-3.js |
| paintTapMark | 9059 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 9067 | 1 | — | 0120-giac-3.js |
| renderHistory | 9075 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 9114 | 6 | — | 0120-giac-3.js |
| drawOlder | 9120 | 16 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 9137 | 1 | — | 0120-giac-3.js |
| prettyExpr | 9141 | 12 | — | 0120-giac-3.js |
| seenExpr | 9154 | 1 | — | 0120-giac-3.js |
| historyItem | 9156 | 63 | — | 0120-giac-3.js |
| fitResultBox | 9221 | 21 | — | 0120-giac-3.js |
| fitMatrices | 9247 | 16 | — | 0120-giac-3.js |
| oneItems | 9270 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 9271 | 1 | — | 0120-giac-3.js |
| oneLineMay | 9272 | 11 | — | 0120-giac-3.js |
| oneLines | 9283 | 19 | — | 0120-giac-3.js |
| edgeFade | 9304 | 6 | — | 0120-giac-3.js |
| fadeSel | 9314 | 1 | — | 0120-giac-3.js |
| fadesIn | 9315 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 9328 | 9 | — | 0120-giac-3.js |
| bindLongPress | 9341 | 27 | — | 0120-giac-3.js |
| placeNumbers | 9375 | 16 | numQ | 0120-giac-3.js |
| lineFsMax | 9397 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9398 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9406 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9441 | 1 | — | 0120-giac-3.js |
| historyMenu | 9442 | 93 | — | 0120-giac-3.js |
| functionOfX | 9537 | 8 | — | 0130-next-steps-and-details-1.js |
| outerParens | 9546 | 5 | — | 0130-next-steps-and-details-1.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9561 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9620 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9630 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9642 | 15 | — | 0130-next-steps-and-details-1.js |
| runStep | 9657 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9662 | 12 | — | 0130-next-steps-and-details-1.js |
| formSays | 9675 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9677 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9690 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9693 | 14 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9714 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9720 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9721 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9728 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9758 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9759 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9763 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9781 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9899 | 41 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9947 | 189 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 10136 | 62 | sheetResolve | 0130-next-steps-and-details-1.js |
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
| startHistEdit | 11738 | 29 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11767 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11779 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11789 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11805 | 47 | — | 0150-a-line-of-the.js |
| liveCell | 11859 | 40 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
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
| ownChips | 14056 | 7 | — | 0170-catalogs.js |
| unitCategory | 14064 | 4 | — | 0170-catalogs.js |
| showSuggest | 14068 | 11 | — | 0170-catalogs.js |
| applySuggest | 14080 | 21 | — | 0170-catalogs.js |
| ARG_WORDS | 14106 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 14148 | 62 | — | 0170-catalogs.js |
| argContext | 14216 | 18 | — | 0170-catalogs.js |
| updateArgHint | 14234 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 14271 | 18 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 14305 | 1 | — | 0180-plot.js |
| topParts | 14307 | 12 | — | 0180-plot.js |
| topEquals | 14320 | 9 | — | 0180-plot.js |
| polarText | 14330 | 1 | — | 0180-plot.js |
| lineItems | 14332 | 28 | — | 0180-plot.js |
| equal2dKey | 14364 | 1 | — | 0180-plot.js |
| equal2dFor | 14365 | 9 | — | 0180-plot.js |
| plotItems | 14374 | 7 | — | 0180-plot.js |
| itemDefines | 14384 | 1 | — | 0180-plot.js |
| boxKind | 14399 | 1 | — | 0180-plot.js |
| tRange | 14401 | 1 | — | 0180-plot.js |
| sampleCurve | 14403 | 28 | — | 0180-plot.js |
| marchCells | 14433 | 48 | — | 0180-plot.js |
| gridAxis | 14481 | 1 | — | 0180-plot.js |
| computeImplicit | 14483 | 50 | — | 0180-plot.js |
| implicitWindow | 14534 | 8 | — | 0180-plot.js |
| shownExpr | 14545 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14557 | 1 | — | 0190-sliders.js |
| fkLetters | 14560 | 4 | — | 0190-sliders.js |
| sliderLetters | 14564 | 10 | — | 0190-sliders.js |
| withSliders | 14575 | 4 | — | 0190-sliders.js |
| sliderOf | 14582 | 9 | — | 0190-sliders.js |
| sliderSet | 14591 | 5 | — | 0190-sliders.js |
| sliderValues | 14596 | 5 | — | 0190-sliders.js |
| sliderShown | 14601 | 1 | — | 0190-sliders.js |
| sliderBox | 14604 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14732 | 22 | — | 0190-sliders.js |
| sliderGif | 14756 | 39 | — | 0190-sliders.js |
| frameWithBand | 14796 | 12 | — | 0190-sliders.js |
| closedCurve | 14810 | 6 | — | 0190-sliders.js |
| selfCrossings | 14822 | 35 | — | 0190-sliders.js |
| crossesItself | 14857 | 40 | — | 0190-sliders.js |
| polarCover | 14906 | 42 | — | 0190-sliders.js |
| overlapShare | 14948 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14988 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 15019 | 1 | — | 0190-sliders.js |
| curveValue | 15020 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 15041 | 23 | — | 0190-sliders.js |
| computeCurves | 15064 | 12 | — | 0190-sliders.js |
| curvesBox | 15077 | 8 | — | 0190-sliders.js |
| drawCurves | 15085 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 15105 | 10 | — | 0190-sliders.js |
| openPlot | 15115 | 213 | — | 0190-sliders.js |
| openPlotWith | 15336 | 30 | — | 0190-sliders.js |
| askEngine | 15371 | 4 | — | 0190-sliders.js |
| askNumber | 15380 | 4 | — | 0190-sliders.js |
| askText | 15386 | 1 | — | 0190-sliders.js |
| withoutC | 15390 | 8 | — | 0190-sliders.js |
| applyPending | 15399 | 45 | — | 0190-sliders.js |
| compute | 15458 | 100 | — | 0190-sliders.js |
| autoView | 15558 | 50 | — | 0190-sliders.js |
| ctlRoom | 15609 | 4 | — | 0190-sliders.js |
| withoutRoom | 15614 | 5 | — | 0190-sliders.js |
| gifRoom | 15620 | 5 | — | 0190-sliders.js |
| niceStep | 15625 | 6 | — | 0190-sliders.js |
| fmt | 15632 | 7 | — | 0190-sliders.js |
| gridValues | 15641 | 8 | — | 0190-sliders.js |
| viewOk | 15650 | 4 | — | 0190-sliders.js |
| draw | 15654 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15765 | 27 | — | 0190-sliders.js |
| shortValue | 15794 | 10 | — | 0190-sliders.js |
| zoom | 15804 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15835 | 134 | — | 0190-sliders.js |
| showPoint | 15969 | 22 | — | 0190-sliders.js |
| setItems | 15992 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 16024 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 16072 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 16073 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 16078 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 16097 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 16101 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 16102 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 16117 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 16146 | 10 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 16160 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 16185 | 53 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 16248 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 16253 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 16254 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 16256 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 16260 | 10 | — | 0210-integrals-for-lengths-areas.js |
| arcText | 16272 | 13 | — | 0210-integrals-for-lengths-areas.js |
| symText | 16286 | 5 | — | 0210-integrals-for-lengths-areas.js |
| surfaceText | 16292 | 4 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 16301 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 16327 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 16345 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 16369 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 16381 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 16390 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 16393 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 16395 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 16403 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 16423 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 16446 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 16454 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 16456 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 16470 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 16496 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 16498 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 16504 | 15 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16526 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16528 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16548 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16571 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16577 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16585 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16607 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16638 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16644 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16654 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16686 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16706 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16708 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16718 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16736 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16744 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16753 | 27 | — | 0220-only-where-the-functions.js |
| intersectParts | 16783 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16795 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16808 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16810 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16815 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16821 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16822 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16824 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16825 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16832 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16842 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16850 | 51 | — | 0220-only-where-the-functions.js |
| cuspsOf | 16902 | 19 | — | 0220-only-where-the-functions.js |
| arcByValues | 16923 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16928 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16936 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16951 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16983 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 17052 | 65 | — | 0230-area.js |
| syncAreaBox | 17118 | 8 | — | 0230-area.js |
| setAreaOpen | 17128 | 11 | — | 0230-area.js |
| revToggled | 17141 | 11 | — | 0230-area.js |
| revFailed | 17160 | 6 | — | 0230-area.js |
| revLit | 17166 | 1 | — | 0230-area.js |
| revTo3d | 17167 | 25 | — | 0230-area.js |
| revHint | 17194 | 13 | — | 0230-area.js |
| revReady | 17209 | 7 | — | 0230-area.js |
| buildShapes | 17220 | 27 | — | 0230-area.js |
| buildShapes2d | 17247 | 1 | — | 0230-area.js |
| drawShape2d | 17250 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 17262 | 23 | — | 0230-area.js |
| areaG | 17285 | 1 | — | 0230-area.js |
| areaTyped | 17289 | 1 | — | 0230-area.js |
| areaPairChanged | 17290 | 69 | — | 0230-area.js |
| areaEdgeMoved | 17362 | 16 | — | 0230-area.js |
| findCrossings | 17382 | 52 | — | 0230-area.js |
| crossingsOver | 17437 | 12 | — | 0230-area.js |
| short | 17450 | 1 | — | 0230-area.js |
| splitRoots | 17452 | 8 | — | 0230-area.js |
| computeArea | 17463 | 12 | — | 0230-area.js |
| areaNotDrawn | 17476 | 10 | — | 0230-area.js |
| areaKey | 17487 | 4 | — | 0230-area.js |
| showAreaMode | 17491 | 7 | — | 0230-area.js |
| setAreaMode | 17498 | 11 | — | 0230-area.js |
| revealArea | 17510 | 9 | — | 0230-area.js |
| computeAreaOnly | 17520 | 95 | — | 0230-area.js |
| seriesY | 17617 | 11 | — | 0230-area.js |
| drawArea | 17628 | 88 | — | 0230-area.js |
| fmtK | 17717 | 5 | — | 0230-area.js |
| revState | 17723 | 4 | — | 0230-area.js |
| revUndoable | 17727 | 12 | — | 0230-area.js |
| revRestore | 17739 | 7 | — | 0230-area.js |
| revOpen | 17747 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17766 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17767 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17769 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17774 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17786 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17789 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17802 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17817 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17866 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17873 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17880 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17891 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17914 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17935 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17949 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17959 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17963 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 18018 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 18020 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 18166 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 18193 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 18284 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 18430 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 18462 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 18475 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 18491 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 18492 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 18494 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 18506 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 18519 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 18526 | 4 | — | 0240-solids-of-revolution.js |
| radText | 18530 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18541 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18747 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18764 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18930 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18948 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18951 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18975 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18995 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 19002 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 19027 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 19040 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 19106 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 19219 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 19254 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 19267 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 19297 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 19319 | 1 | — | 0260-volume.js |
| shapeTo3d | 19321 | 7 | — | 0260-volume.js |
| buildVolume3d | 19328 | 146 | — | 0260-volume.js |
| volumeAuto | 19476 | 10 | — | 0260-volume.js |
| volumeAndSurface | 19488 | 7 | — | 0260-volume.js |
| drawSphere | 19497 | 26 | — | 0260-volume.js |
| clearVolume | 19524 | 8 | — | 0260-volume.js |
| setVolumeShade | 19534 | 15 | — | 0260-volume.js |
| solidNow | 19557 | 7 | — | 0260-volume.js |
| showSolidValues | 19564 | 17 | — | 0260-volume.js |
| solidRefresh | 19582 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19587 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19594 | 30 | — | 0260-volume.js |
| volumeSetup | 19625 | 10 | — | 0260-volume.js |
| realRegion | 19645 | 10 | — | 0260-volume.js |
| findRealRegion | 19655 | 58 | — | 0260-volume.js |
| signChanges | 19714 | 9 | — | 0260-volume.js |
| polar | 19723 | 1 | — | 0260-volume.js |
| regionExpr | 19726 | 6 | — | 0260-volume.js |
| regionNumeric | 19734 | 10 | — | 0260-volume.js |
| regionDigits | 19745 | 1 | — | 0260-volume.js |
| regionExact | 19751 | 1 | — | 0260-volume.js |
| regionIntegral | 19754 | 8 | — | 0260-volume.js |
| aboutValue | 19763 | 1 | — | 0260-volume.js |
| computeVolume | 19766 | 32 | — | 0260-volume.js |
| encOffer | 19801 | 9 | — | 0260-volume.js |
| computeSurface | 19812 | 71 | — | 0260-volume.js |
| encD | 19906 | 1 | — | 0260-volume.js |
| encGrid | 19908 | 5 | — | 0260-volume.js |
| encParts | 19914 | 22 | — | 0260-volume.js |
| encEdge | 19938 | 14 | — | 0260-volume.js |
| nearSimples | 19953 | 12 | — | 0260-volume.js |
| nearSimple | 19965 | 1 | — | 0260-volume.js |
| shiftSq | 19967 | 1 | — | 0260-volume.js |
| encValues | 19969 | 1 | — | 0260-volume.js |
| encRound | 19971 | 39 | — | 0260-volume.js |
| encRect | 20012 | 33 | — | 0260-volume.js |
| encSum | 20047 | 28 | — | 0260-volume.js |
| encNumeric | 20077 | 6 | — | 0260-volume.js |
| encText | 20084 | 12 | — | 0260-volume.js |
| encExpr | 20098 | 13 | — | 0260-volume.js |
| encIntegral | 20113 | 20 | — | 0260-volume.js |
| encRegion | 20136 | 34 | — | 0260-volume.js |
| computeEnclosed | 20171 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 20261 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 20262 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 20275 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 20287 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 20308 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 20310 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 20410 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 20483 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 20500 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 20500 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 20502 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 20510 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 20525 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 20533 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20539 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20574 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20584 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20596 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20680 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20686 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20695 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20774 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20776 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20785 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20810 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20841 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20907 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20927 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20940 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20951 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20952 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20958 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 21016 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 21017 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 21017 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 21018 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 21019 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 21020 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 21021 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 21058 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 21072 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 21073 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 21079 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 21103 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 21112 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 21147 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 21154 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 21157 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 21164 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 21182 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 21189 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 21217 | 6 | — | 0290-3d-plot-1.js |
| hexRgb | 21223 | 1 | — | 0290-3d-plot-1.js |
| build3d | 21224 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 21414 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 21427 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 21477 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 21485 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 21501 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21535 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21553 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21554 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21561 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21567 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21579 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21584 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21599 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21618 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21639 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21689 | 10 | — | 0290-3d-plot-1.js |
| labText | 21700 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21703 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21704 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21715 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21730 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21735 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21754 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21769 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21798 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21800 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21802 | 1 | — | 0290-3d-plot-1.js |
| digits | 21804 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21814 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21818 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21825 | 29 | — | 0290-3d-plot-1.js |
| digText | 21855 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21864 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21866 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21868 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21872 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21884 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21964 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21973 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21989 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21996 | 172 | — | 0290-3d-plot-1.js |
| legend3d | 22171 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 22198 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 22227 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 22248 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 22260 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 22273 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 22286 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 22344 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 22347 | 12 | — | 0290-3d-plot-1.js |
| specRims | 22376 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 22454 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 22485 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 22526 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22571 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22578 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22584 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22593 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22598 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22604 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22605 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22606 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22610 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22611 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22612 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22620 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22672 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22696 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22753 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22783 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22816 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22840 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22847 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22906 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22913 | 177 | — | 0300-3d-plot-2.js |
| matLook | 23124 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 23143 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 23186 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 23189 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 23190 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 23192 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 23196 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 23202 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 23317 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 23366 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 23386 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 23521 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23534 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23591 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23712 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23877 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23920 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 24121 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 24142 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 24144 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 24155 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 24174 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 24205 | 1 | — | 0310-3d-plot-3.js |
| pp | 24207 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 24210 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 24217 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 24227 | 5 | — | 0310-3d-plot-3.js |
| earClip | 24234 | 32 | — | 0310-3d-plot-3.js |
| revolve | 24272 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 24312 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 24320 | 5 | — | 0310-3d-plot-3.js |
| extrude | 24327 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 24357 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 24359 | 5 | — | 0310-3d-plot-3.js |
| headPts | 24366 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 24383 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 24397 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 24472 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24587 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24657 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24686 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24739 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24764 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24823 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24835 | 251 | — | 0310-3d-plot-3.js |
| modelData | 25087 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 25091 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25878 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25891 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25912 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25943 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 26163 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 26164 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 26166 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 26175 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 26176 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 26180 | 6 | — | 0330-shapes-area-length-volume.js |
| headVolume | 26188 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 26189 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 26195 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 26206 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 26207 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 26220 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 26253 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 26267 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 26287 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 26310 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 26334 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 26354 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 26371 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 26376 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 26382 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 26396 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 26397 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 26422 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 26448 | 11 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 26462 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 26486 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 26499 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 26526 | 534 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 27070 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 27076 | 1 | — | 0340-solid-from-a-profile.js |
| pfRises | 27080 | 1 | — | 0340-solid-from-a-profile.js |
| pfDec | 27081 | 1 | — | 0340-solid-from-a-profile.js |
| pfFrom | 27082 | 5 | — | 0340-solid-from-a-profile.js |
| pfPoints | 27088 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 27107 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 27165 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 27169 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 27175 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 27183 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 27196 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 27401 | 50 | sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 27458 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 27461 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 27464 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 27465 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 27466 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 27492 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 27499 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 27511 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 27520 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 27540 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27563 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27569 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27573 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27592 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27630 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27674 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27708 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27710 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27711 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27717 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27719 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27731 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27744 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27756 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27767 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27786 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27799 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27821 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27828 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27840 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27845 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27890 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27918 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27933 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27981 | 247 | — | 0370-volume-from-measured-values.js |
| showSphere | 28229 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 28254 | 14 | — | 0380-user-definitions.js |
| noteNames | 28269 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 28288 | 8 | — | 0380-user-definitions.js |
| noArgument | 28297 | 1 | — | 0380-user-definitions.js |
| savedForm | 28299 | 5 | — | 0380-user-definitions.js |
| defineAgain | 28304 | 30 | — | 0380-user-definitions.js |
| renameDef | 28338 | 9 | — | 0380-user-definitions.js |
| keepSaved | 28349 | 5 | — | 0380-user-definitions.js |
| defsNow | 28399 | 4 | — | 0380-user-definitions.js |
| definitionBack | 28405 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 28421 | 1 | — | 0380-user-definitions.js |
| openDefs | 28422 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 28577 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 28585 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 28604 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28639 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28650 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28651 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 28663 | 6 | — | 0400-history-search-selection.js |
| closeHistSearch | 28670 | 7 | histQuery | 0400-history-search-selection.js |
| filterSoon | 28679 | 4 | — | 0400-history-search-selection.js |
| filterHistory | 28683 | 27 | — | 0400-history-search-selection.js |
| fitSelBar | 28731 | 9 | — | 0400-history-search-selection.js |
| openHistSelect | 28743 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28764 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28776 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28789 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28802 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28803 | 31 | — | 0400-history-search-selection.js |
| selKey | 28839 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28840 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28864 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28889 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28897 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28926 | 6 | — | 0400-history-search-selection.js |
| sameUnit | 28933 | 12 | — | 0400-history-search-selection.js |
| numbersOf | 28947 | 15 | — | 0400-history-search-selection.js |
| putSum | 28963 | 35 | — | 0400-history-search-selection.js |
| selMore | 28998 | 37 | — | 0400-history-search-selection.js |
| numbersTo | 29036 | 5 | — | 0400-history-search-selection.js |
| copySelected | 29041 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 29053 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 29054 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 29070 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 29079 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 29116 | 12 | — | 0410-memory-keys.js |
| memDecimal | 29130 | 7 | — | 0410-memory-keys.js |
| showMemory | 29137 | 12 | — | 0410-memory-keys.js |
| memOp | 29155 | 19 | memory | 0410-memory-keys.js |
| unitNow | 29175 | 1 | — | 0410-memory-keys.js |
| memRecall | 29184 | 3 | — | 0410-memory-keys.js |
| memAdd | 29189 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_25 | 29262 | 13 | — | 0420-what-is-new.js |
| NEWS_24 | 29277 | 17 | — | 0420-what-is-new.js |
| NEWS_231 | 29295 | 15 | — | 0420-what-is-new.js |
| NEWS_23 | 29310 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 29327 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 29332 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 29349 | 9 | — | 0420-what-is-new.js |
| newsOlder | 29359 | 5 | — | 0420-what-is-new.js |
| CARDS | 29366 | 9 | — | 0420-what-is-new.js |
| tryTextbook | 29376 | 5 | — | 0420-what-is-new.js |
| closeNews | 29383 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 29384 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 29428 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 29451 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 29452 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 29455 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 29466 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 29468 | 4 | — | 0430-display-digits-per-screen.js |
| deviceRegion | 29496 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 29502 | 7 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 29510 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 29515 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 29524 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 29574 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 29576 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 29592 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 29602 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 29612 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 29620 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 29622 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 29643 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 29665 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 29683 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 29692 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 29709 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 29712 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 29718 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 29727 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 29737 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 29748 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29773 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29777 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29784 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29805 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29806 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29820 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29826 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29832 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29847 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29951 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29958 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 29986 | 4 | — | 0440-everyday-calculations.js |
| readBox | 29992 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 30001 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 30008 | 4 | — | 0440-everyday-calculations.js |
| monthsOf | 30015 | 1 | — | 0440-everyday-calculations.js |
| decOf | 30021 | 3 | — | 0440-everyday-calculations.js |
| decShown | 30026 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 30031 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 30032 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 30033 | 7 | — | 0440-everyday-calculations.js |
| numBox | 30042 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 30047 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 30058 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 30065 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 30089 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 30092 | 12 | — | 0440-everyday-calculations.js |
| notNumber | 30106 | 1 | — | 0440-everyday-calculations.js |
| oddBox | 30107 | 4 | — | 0440-everyday-calculations.js |
| toolSaved | 30116 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 30147 | 1 | — | 0440-everyday-calculations.js |
| taxRates | 30157 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 30162 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 30165 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 30168 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 30172 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 30183 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 30202 | 238 | — | 0440-everyday-calculations.js |
| showTable | 30442 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 30459 | 1 | — | 0440-everyday-calculations.js |
| csvText | 30461 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 30469 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 30473 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 30480 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 30489 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 30496 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 30503 | 14 | — | 0440-everyday-calculations.js |
| ROUNDING | 30526 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 30527 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 30531 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 30543 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 30557 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 30619 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 30652 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 30739 | 13 | — | 0440-everyday-calculations.js |
| moneyExamples | 30756 | 4 | — | 0440-everyday-calculations.js |
| amountSaid | 30761 | 6 | — | 0440-everyday-calculations.js |
| openSplitTool | 30767 | 33 | — | 0440-everyday-calculations.js |
| fxOf | 30805 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 30807 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30809 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30812 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30819 | 1 | — | 0440-everyday-calculations.js |
| grown | 30822 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30824 | 77 | — | 0440-everyday-calculations.js |
| yearLabel | 30904 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30906 | 34 | — | 0440-everyday-calculations.js |
| investLine | 30946 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 30953 | 1 | — | 0445-everyday-calculations-2.js |
| money | 30955 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 30956 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 30958 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 30958 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 30960 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 30962 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 30965 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 30969 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 30969 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 30971 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 30972 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 30973 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 30975 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 30977 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 30990 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 30994 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 30995 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 30999 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 31058 | 12 | — | 0445-everyday-calculations-2.js |
| buyLines | 31070 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 31080 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 31178 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 31252 | 49 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 31303 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 31380 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 31424 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 31434 | 58 | — | 0445-everyday-calculations-2.js |
| eraOf | 31496 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 31503 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 31505 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 31525 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 31526 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 31527 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 31529 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 31532 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 31533 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 31579 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 31594 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 31598 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 31604 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 31610 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 31657 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 31673 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 31675 | 5 | — | 0460-statistics-1.js |
| statNum | 31681 | 12 | — | 0460-statistics-1.js |
| statNumAll | 31696 | 5 | — | 0460-statistics-1.js |
| statVal | 31705 | 4 | — | 0460-statistics-1.js |
| statPlain | 31717 | 3 | — | 0460-statistics-1.js |
| statTextTo | 31728 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 31740 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 31752 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 31765 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 31772 | 4 | — | 0460-statistics-1.js |
| statMedian | 31782 | 1 | — | 0460-statistics-1.js |
| statSum | 31786 | 5 | — | 0460-statistics-1.js |
| statDevs | 31793 | 4 | — | 0460-statistics-1.js |
| statOne | 31798 | 17 | — | 0460-statistics-1.js |
| allSame | 31818 | 1 | — | 0460-statistics-1.js |
| statLine | 31821 | 17 | — | 0460-statistics-1.js |
| statR2 | 31841 | 9 | — | 0460-statistics-1.js |
| statModels | 31851 | 112 | — | 0460-statistics-1.js |
| NOTE_EX | 31976 | 5 | — | 0460-statistics-1.js |
| noteAmount | 31990 | 1 | — | 0460-statistics-1.js |
| notePut | 31991 | 1 | — | 0460-statistics-1.js |
| noteSum | 31992 | 1 | — | 0460-statistics-1.js |
| cellPut | 31995 | 1 | — | 0460-statistics-1.js |
| cellSum | 31996 | 1 | — | 0460-statistics-1.js |
| noteExpand | 31997 | 21 | — | 0460-statistics-1.js |
| slipKey | 32046 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 32048 | 155 | — | 0460-statistics-1.js |
| importDecode | 32220 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 32238 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 32259 | 7 | — | 0460-statistics-1.js |
| importParse | 32267 | 33 | — | 0460-statistics-1.js |
| importFailText | 32300 | 12 | — | 0460-statistics-1.js |
| messageSheet | 32314 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 32329 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 32405 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 32429 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 32435 | 2 | — | 0460-statistics-1.js |
| noteWord | 32439 | 1 | — | 0460-statistics-1.js |
| noteUses | 32441 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 32455 | 708 | statImport | 0460-statistics-1.js |
| statLgamma | 33168 | 9 | — | 0470-statistics-2.js |
| DISTS | 33178 | 7 | — | 0470-statistics-2.js |
| distCheck | 33187 | 7 | — | 0470-statistics-2.js |
| distPdf | 33195 | 14 | — | 0470-statistics-2.js |
| distMoments | 33230 | 7 | — | 0470-statistics-2.js |
| distRange | 33237 | 8 | — | 0470-statistics-2.js |
| distExpr | 33251 | 14 | — | 0470-statistics-2.js |
| chisqQuantile | 33266 | 12 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 33286 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 33329 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 33357 | 15 | — | 0470-statistics-2.js |
| niceTicks | 33373 | 8 | — | 0470-statistics-2.js |
| tickNum | 33381 | 1 | — | 0470-statistics-2.js |
| binStep | 33385 | 10 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 33396 | 1 | — | 0470-statistics-2.js |
| fitLocked | 33398 | 1 | — | 0470-statistics-2.js |
| statsNow | 33404 | 1 | — | 0470-statistics-2.js |
| statsWith | 33411 | 7 | — | 0470-statistics-2.js |
| statOneDec | 33423 | 20 | — | 0470-statistics-2.js |
| statSqrt | 33446 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 33460 | 752 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 34216 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 34222 | 5 | — | 0470-statistics-2.js |
| unitKind | 34240 | 1 | — | 0470-statistics-2.js |
| convUnits | 34243 | 1 | — | 0470-statistics-2.js |
| unitShort | 34245 | 1 | — | 0470-statistics-2.js |
| unitName | 34247 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 34249 | 1 | — | 0470-statistics-2.js |
| unitKindName | 34250 | 1 | — | 0470-statistics-2.js |
| unitGroup | 34252 | 1 | — | 0470-statistics-2.js |
| unitBeside | 34254 | 4 | — | 0470-statistics-2.js |
| plainText | 34264 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 34266 | 6 | — | 0470-statistics-2.js |
| currencySign | 34273 | 6 | — | 0470-statistics-2.js |
| currencyOtherSigns | 34280 | 5 | — | 0470-statistics-2.js |
| unitFlag | 34286 | 1 | — | 0470-statistics-2.js |
| usualUnits | 34288 | 2 | — | 0470-statistics-2.js |
| lastUnits | 34291 | 1 | — | 0470-statistics-2.js |
| unitParts | 34293 | 13 | — | 0470-statistics-2.js |
| unitWords | 34307 | 1 | — | 0470-statistics-2.js |
| unitFind | 34309 | 21 | — | 0470-statistics-2.js |
| pickUnit | 34331 | 33 | — | 0470-statistics-2.js |
| openConverter | 34366 | 5 | — | 0470-statistics-2.js |
| convertPane | 34378 | 6 | — | 0470-statistics-2.js |
| buildConverter | 34385 | 260 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolMatches | 34849 | 7 | — | 0480-tools-1.js |
| toolTexts | 34861 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 34874 | 1 | — | 0480-tools-1.js |
| loadIT0 | 34883 | 4 | — | 0480-tools-1.js |
| toolMoment | 34892 | 1 | — | 0480-tools-1.js |
| toolCopy | 34893 | 1 | — | 0480-tools-1.js |
| toolKeep | 34894 | 1 | — | 0480-tools-1.js |
| toolMemo | 34896 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 34897 | 1 | — | 0480-tools-1.js |
| itApi | 34898 | 8 | — | 0480-tools-1.js |
| loadCAD | 34907 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 34913 | 4 | — | 0480-tools-1.js |
| cadApi | 34917 | 12 | — | 0480-tools-1.js |
| openCAD | 34929 | 4 | — | 0480-tools-1.js |
| pickCad | 34935 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 34960 | 8 | — | 0480-tools-1.js |
| cadArrived | 34968 | 26 | — | 0480-tools-1.js |
| loadAR | 34995 | 1 | — | 0480-tools-1.js |
| loadAR0 | 34998 | 4 | — | 0480-tools-1.js |
| arApi | 35004 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 35011 | 3 | — | 0480-tools-1.js |
| loadTech | 35017 | 4 | — | 0480-tools-1.js |
| jsonOf | 35021 | 1 | — | 0480-tools-1.js |
| techApi | 35022 | 23 | — | 0480-tools-1.js |
| openTech | 35045 | 3 | — | 0480-tools-1.js |
| openToolLine | 35049 | 1 | — | 0480-tools-1.js |
| itKindOf | 35054 | 17 | — | 0480-tools-1.js |
| itWork | 35071 | 4 | — | 0480-tools-1.js |
| itPreview | 35076 | 8 | — | 0480-tools-1.js |
| itCommit | 35085 | 13 | — | 0480-tools-1.js |
| updateItBand | 35101 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 35117 | 3 | — | 0480-tools-1.js |
| useTool | 35120 | 12 | — | 0480-tools-1.js |
| toolRow | 35132 | 5 | — | 0480-tools-1.js |
| openTools | 35138 | 61 | — | 0480-tools-1.js |
| PH_CATS | 35208 | 2 | — | 0480-tools-1.js |
| PV | 35211 | 23 | — | 0480-tools-1.js |
| PHYS | 35236 | 146 | — | 0480-tools-1.js |
| typedSig | 35384 | 8 | — | 0480-tools-1.js |
| sigRound | 35396 | 17 | — | 0480-tools-1.js |
| unitShow | 35414 | 1 | — | 0480-tools-1.js |
| supNum | 35415 | 1 | — | 0480-tools-1.js |
| unitDim | 35418 | 8 | — | 0480-tools-1.js |
| closedExpr | 35429 | 1 | — | 0480-tools-1.js |
| physValue | 35430 | 16 | — | 0480-tools-1.js |
| physParse | 35447 | 6 | — | 0480-tools-1.js |
| physAsk | 35466 | 1 | — | 0480-tools-1.js |
| physGate | 35468 | 25 | — | 0480-tools-1.js |
| physSolve | 35493 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 35545 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 35742 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 35743 | 1 | — | 0480-tools-1.js |
| prRng | 35746 | 5 | — | 0480-tools-1.js |
| prGcd | 35751 | 1 | — | 0480-tools-1.js |
| prQ | 35752 | 1 | — | 0480-tools-1.js |
| prQtext | 35753 | 1 | — | 0480-tools-1.js |
| prPoly | 35756 | 9 | — | 0480-tools-1.js |
| prMake | 35766 | 75 | — | 0480-tools-1.js |
| prSteps | 35842 | 1 | — | 0480-tools-1.js |
| prAsk | 35843 | 6 | — | 0480-tools-1.js |
| prAnswer | 35850 | 8 | — | 0480-tools-1.js |
| prParts | 35859 | 7 | — | 0480-tools-1.js |
| prJudge | 35867 | 23 | — | 0480-tools-1.js |
| prHint | 35891 | 11 | — | 0480-tools-1.js |
| prRedo | 35902 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 35903 | 1 | — | 0480-tools-1.js |
| prRedoDel | 35904 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 35908 | 2 | — | 0480-tools-1.js |
| prIsIT | 35910 | 1 | — | 0480-tools-1.js |
| prSub | 35911 | 1 | — | 0480-tools-1.js |
| prGroup4 | 35912 | 1 | — | 0480-tools-1.js |
| prMakeIT | 35913 | 76 | — | 0480-tools-1.js |
| prAskIT | 35989 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 36015 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 36027 | 18 | — | 0480-tools-1.js |
| prHintIT | 36046 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 36074 | 32 | — | 0480-tools-1.js |
| itGoName | 36222 | 6 | — | 0490-tools-2.js |
| itGo | 36228 | 4 | — | 0490-tools-2.js |
| itIndexInto | 36233 | 23 | — | 0490-tools-2.js |
| openITIndex | 36256 | 12 | — | 0490-tools-2.js |
| prPrintPage | 36270 | 13 | — | 0490-tools-2.js |
| prPrint | 36283 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 36293 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 36403 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 36487 | 1 | — | 0490-tools-2.js |
| cardOf | 36496 | 1 | — | 0490-tools-2.js |
| levelName | 36497 | 1 | — | 0490-tools-2.js |
| openLearn | 36498 | 31 | — | 0490-tools-2.js |
| cardGraph | 36530 | 37 | — | 0490-tools-2.js |
| cardExample | 36571 | 18 | — | 0490-tools-2.js |
| cardSection | 36589 | 1 | — | 0490-tools-2.js |
| symLearned | 36606 | 1 | — | 0490-tools-2.js |
| symDictInto | 36607 | 25 | — | 0490-tools-2.js |
| symExample | 36636 | 7 | — | 0490-tools-2.js |
| symSlider | 36644 | 28 | — | 0490-tools-2.js |
| openSymCard | 36673 | 25 | — | 0490-tools-2.js |
| openSymPractice | 36700 | 33 | — | 0490-tools-2.js |
| openCard | 36734 | 35 | — | 0490-tools-2.js |
| autoArgs | 36770 | 1 | — | 0490-tools-2.js |
| openAutoCard | 36771 | 27 | — | 0490-tools-2.js |
| keyWhere | 36802 | 8 | — | 0490-tools-2.js |
| howShown | 36810 | 1 | — | 0490-tools-2.js |
| howGo | 36811 | 1 | — | 0490-tools-2.js |
| howRow | 36812 | 9 | — | 0490-tools-2.js |
| cardForLine | 36822 | 24 | — | 0490-tools-2.js |
| cardKeys | 36847 | 1 | — | 0490-tools-2.js |
| cardHow | 36852 | 7 | — | 0490-tools-2.js |
| lsE | 36860 | 1 | — | 0490-tools-2.js |
| lsS | 36861 | 1 | — | 0490-tools-2.js |
| ownText | 36863 | 1 | — | 0490-tools-2.js |
| lessonFill | 36874 | 10 | — | 0490-tools-2.js |
| prHow | 36886 | 1 | — | 0490-tools-2.js |
| unitSheet | 36889 | 10 | — | 0490-tools-2.js |
| newestLine | 36902 | 1 | — | 0490-tools-2.js |
| openToolId | 36903 | 1 | — | 0490-tools-2.js |
| open3dTry | 36905 | 7 | — | 0490-tools-2.js |
| needLine | 36912 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 36913 | 36 | — | 0490-tools-2.js |
| openAppCard | 36949 | 9 | — | 0490-tools-2.js |
| ownFormulas | 36968 | 4 | — | 0490-tools-2.js |
| openAreaTool | 36973 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 36981 | 7 | — | 0490-tools-2.js |
| TYPED_FORMS | 36991 | 22 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 37025 | 8 | — | 0500-lists.js |
| openLists | 37033 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 37057 | 2 | — | 0510-result-actions.js |
| copyActs | 37059 | 1 | — | 0510-result-actions.js |
| valueSheet | 37060 | 6 | — | 0510-result-actions.js |
| resultSheet | 37074 | 11 | — | 0510-result-actions.js |
| shownToEngine | 37087 | 7 | — | 0510-result-actions.js |
| keepResult | 37102 | 8 | — | 0510-result-actions.js |
| keepResultLine | 37112 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 37292 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 37500 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 37542 | 1 | — | 0520-settings.js |
| updateChips | 37543 | 12 | — | 0520-settings.js |
| fitBar | 37563 | 6 | — | 0520-settings.js |
| fitEntry | 37588 | 33 | — | 0520-settings.js |
| fieldInSight | 37623 | 6 | — | 0520-settings.js |
| setPrecisionNow | 37633 | 10 | — | 0520-settings.js |
| precisionOther | 37644 | 6 | — | 0520-settings.js |
| cycle | 37650 | 7 | — | 0520-settings.js |
| quickNow | 37661 | 1 | — | 0520-settings.js |
| quickSheet | 37662 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 37684 | 6 | — | 0520-settings.js |
| saveSettings | 37695 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 37713 | 5 | — | 0530-about.js |
| shareApp | 37719 | 6 | — | 0530-about.js |
| sendFeedback | 37727 | 9 | — | 0530-about.js |
| openAbout | 37736 | 53 | — | 0530-about.js |
| loadLicenses | 37790 | 10 | — | 0530-about.js |
| openLicenses | 37800 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 37829 | 1 | — | 0540-pro.js |
| proPrompt | 37835 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 37872 | 5 | — | 0540-pro.js |
| openTerms | 37880 | 1 | — | 0540-pro.js |
| cautionLine | 37886 | 4 | — | 0540-pro.js |
| joinSentences | 37891 | 4 | — | 0540-pro.js |
| PRO_FIXED | 37896 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 37908 | 1 | — | 0540-pro.js |
| PRO_LINE | 37910 | 24 | — | 0540-pro.js |
| PRO_INFO | 37935 | 32 | — | 0540-pro.js |
| proFeatures | 37971 | 7 | — | 0540-pro.js |
| proIco | 38001 | 6 | — | 0540-pro.js |
| freeFeatures | 38008 | 6 | — | 0540-pro.js |
| openPro | 38014 | 7 | — | 0540-pro.js |
| proStrip | 38025 | 18 | — | 0540-pro.js |
| fillPro | 38043 | 78 | — | 0540-pro.js |
| buyPro | 38121 | 4 | — | 0540-pro.js |
| restorePro | 38125 | 5 | — | 0540-pro.js |
| proChanged | 38131 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 38147 | 30 | — | 0550-export.js |
| plainNumber | 38182 | 4 | — | 0550-export.js |
| clearHistImport | 38194 | 4 | histImport | 0550-export.js |
| importHistory | 38198 | 6 | histImport | 0550-export.js |
| csvContext | 38219 | 6 | — | 0550-export.js |
| readContext | 38225 | 13 | — | 0550-export.js |
| mapSnapshot | 38238 | 1 | — | 0550-export.js |
| fitFormOk | 38243 | 1 | — | 0550-export.js |
| histArith | 38244 | 1 | — | 0550-export.js |
| histValueOk | 38245 | 1 | — | 0550-export.js |
| saysExact | 38248 | 1 | — | 0550-export.js |
| keptValueOk | 38249 | 1 | — | 0550-export.js |
| histDec | 38257 | 1 | — | 0550-export.js |
| histStale | 38268 | 1 | — | 0550-export.js |
| histOwn | 38270 | 1 | — | 0550-export.js |
| histKindCell | 38271 | 1 | — | 0550-export.js |
| histValueCell | 38279 | 1 | — | 0550-export.js |
| histSolFits | 38282 | 9 | — | 0550-export.js |
| histValueFits | 38294 | 21 | — | 0550-export.js |
| histToolFromFile | 38319 | 15 | — | 0550-export.js |
| exprForm | 38338 | 1 | — | 0550-export.js |
| histKeyExpr | 38339 | 1 | — | 0550-export.js |
| histFromComma | 38341 | 7 | — | 0550-export.js |
| histFromFile | 38352 | 6 | — | 0550-export.js |
| histExprFromFile | 38361 | 4 | — | 0550-export.js |
| histMinute | 38367 | 1 | — | 0550-export.js |
| histFileSame | 38380 | 23 | — | 0550-export.js |
| histAnswerKey | 38406 | 6 | — | 0550-export.js |
| histSameLine | 38415 | 2 | — | 0550-export.js |
| renumberRead | 38421 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 38436 | 6 | — | 0550-export.js |
| parseHistoryFile | 38443 | 102 | — | 0550-export.js |
| histCsvKey | 38570 | 1 | — | 0550-export.js |
| readHistoryFile | 38579 | 85 | histPinned | 0550-export.js |
| historyFileText | 38668 | 1 | — | 0550-export.js |
| exportHistory | 38671 | 18 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 38695 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 38700 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 38708 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 38718 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 38724 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 38733 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 38751 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 38781 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 38804 | 7 | — | 0560-quick-ways-into-the.js |
| saveText | 38816 | 11 | savingWhat | 0560-quick-ways-into-the.js |
| fileSaved | 38827 | 15 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 38868 | 7 | — | 0570-back-pause.js |
| resetKeys | 38879 | 5 | — | 0570-back-pause.js |
| resetSheet | 38884 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 38909 | 12 | — | 0570-back-pause.js |
| undoReady | 38923 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 38927 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 38929 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 38932 | 7 | — | 0570-back-pause.js |
| resetAll | 38939 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 38969 | 5 | — | 0570-back-pause.js |
| putBackDefs | 38978 | 23 | — | 0570-back-pause.js |
| defsOf | 39001 | 1 | — | 0570-back-pause.js |
| namesGone | 39003 | 10 | — | 0570-back-pause.js |
| putBackLater | 39016 | 7 | — | 0570-back-pause.js |
| lostSheet | 39025 | 10 | — | 0570-back-pause.js |
| resetUndo | 39035 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 39096 | 7 | — | 0570-back-pause.js |
| backupPartOf | 39105 | 4 | — | 0570-back-pause.js |
| plainObj | 39109 | 1 | — | 0570-back-pause.js |
| keptInner | 39111 | 1 | — | 0570-back-pause.js |
| nameOk | 39113 | 1 | — | 0570-back-pause.js |
| textOk | 39114 | 1 | — | 0570-back-pause.js |
| defVarOk | 39115 | 1 | — | 0570-back-pause.js |
| defFuncOk | 39116 | 1 | — | 0570-back-pause.js |
| symIdsOk | 39119 | 2 | — | 0570-back-pause.js |
| backupValue | 39122 | 57 | — | 0570-back-pause.js |
| backupCheck | 39182 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 39231 | 4 | — | 0570-back-pause.js |
| utf8Size | 39256 | 10 | — | 0570-back-pause.js |
| megabytes | 39266 | 1 | — | 0570-back-pause.js |
| groupedInt | 39267 | 1 | — | 0570-back-pause.js |
| backupOver | 39269 | 35 | — | 0570-back-pause.js |
| backupData | 39305 | 24 | — | 0570-back-pause.js |
| backupExport | 39329 | 31 | — | 0570-back-pause.js |
| backupSaved | 39361 | 12 | — | 0570-back-pause.js |
| backupImportPick | 39375 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 39393 | 13 | — | 0570-back-pause.js |
| backupArrived | 39407 | 7 | — | 0570-back-pause.js |
| backupSheet | 39415 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 39445 | 1 | — | 0570-back-pause.js |
| defineEach | 39447 | 13 | — | 0570-back-pause.js |
| backupApply | 39460 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 39511 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 39512 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 39545 | 3 | — | 0580-boot.js |
| activeSkin | 39548 | 1 | — | 0580-boot.js |
| skinFace | 39550 | 6 | — | 0580-boot.js |
| openSettingAt | 39557 | 8 | — | 0580-boot.js |
| openThemes | 39566 | 5 | — | 0580-boot.js |
| closeSkinTip | 39576 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 39577 | 21 | skinTip | 0580-boot.js |
| tellBars | 39601 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 39611 | 7 | — | 0580-boot.js |
| addKeyHint | 39619 | 4 | — | 0580-boot.js |
| syncKeyHints | 39623 | 6 | — | 0580-boot.js |
| fitKeyHints | 39631 | 13 | — | 0580-boot.js |
| applyTheme | 39645 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 39676 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 39701 | 18 | — | 0580-boot.js |
| chooseLanguage | 39722 | 5 | — | 0580-boot.js |
| langAutoLabel | 39728 | 5 | — | 0580-boot.js |
| langAutoNote | 39733 | 1 | — | 0580-boot.js |
| setLanguage | 39734 | 27 | — | 0580-boot.js |
| laterScript | 39790 | 23 | — | 0580-boot.js |
| holdTaps | 39815 | 18 | — | 0580-boot.js |
| readKatex | 39834 | 19 | — | 0580-boot.js |
| wordsMoved | 39857 | 7 | — | 0580-boot.js |
| afterStart | 39864 | 1 | — | 0580-boot.js |
| boot | 39865 | 37 | — | 0580-boot.js |
| startEngine | 39904 | 1 | engineTry | 0580-boot.js |
| tryEngine | 39906 | 47 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
| bootInTwo | 39953 | 7 | — | 0580-boot.js |
