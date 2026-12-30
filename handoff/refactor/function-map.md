# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 39,987、ページの関数の一番上の関数 1,839、共有の変数（let）119。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 25092 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 33461 | 752 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 32456 | 708 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 26527 | 534 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5954 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 34386 | 260 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| modelOverlay | 24836 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 27982 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 30203 | 238 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 15116 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 37293 | 208 | settings | 0520-settings.js |
| curveSolidShape | 18542 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 27197 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23921 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9948 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 21225 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 35546 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22914 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21997 | 172 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18765 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 12487 | 161 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| liquidMesh | 23713 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 32049 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 28423 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 19329 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 35237 | 146 | tools | 0480-tools-1.js |
| revShells | 18021 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 18285 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5252 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15836 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12657 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| editTarget | 2885 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| histPinned | 1955 | 7 | 9 | addToolLine, commitWork, keepResultLine, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| histNo | 1776 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11689 | 39 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1962 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2446 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 28604 | 5 | 3 | autoUpdateRates, openRates, tryEngine |
| olderLeft | 9075 | 4 | 3 | commitWork, drawOlder, renderHistory |
| selLast | 28743 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 32328 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1959 | 62 | 2 | keepLine, releaseKept |
| histSel | 1936 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1964 | 8 | 2 | liveCell, liveCellOff |
| page | 2240 | 8 | 2 | setPage, settingsChanged |
| sugData | 13847 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1938 | 5 | 2 | memAdd, memOp |
| backupTip | 39511 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1936 | 4 | 2 | closeNews, showNews |
| fromBand | 1965 | 4 | 2 | hideFromBand, showFromBand |
| committing | 5876 | 4 | 2 | commit, commitWork |
| stopping | 5876 | 4 | 2 | commit, commitWork |
| ansLater | 584 | 3 | 2 | ansAgain, ansBack |
| skinTip | 39576 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 352 | 2 | 2 | hideToast, toast |
| liveComposing | 1964 | 2 | 2 | liveCell, liveCellOff |
| refitT | 917 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 1003 | 1 | 2 | openSettings, saveSettings |
| previewAgain | 3695 | 1 | 2 | runPreview, stopPreview |
| commitWaiting | 5876 | 1 | 2 | commitWork, tryEngine |
| nextOpts | 13168 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13847 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 38192 | 1 | 2 | clearHistImport, importHistory |
| savingWhat | 38816 | 1 | 2 | fileSaved, saveText |
| S | 966 | 80 | 1 | openSettings |
| NF | 1035 | 46 | 1 | applyNumFmt |
| commaMode | 1035 | 32 | 1 | applyNumFmt |
| engineReady | 3695 | 13 | 1 | tryEngine |
| ansNos | 1794 | 10 | 1 | setAnsNos |
| PRO | 1334 | 6 | 1 | proChanged |
| dualKeys | 2446 | 6 | 1 | applyDualKeys |
| rpnKeys | 2405 | 5 | 1 | buildKeypad |
| digitsSeen | 29612 | 4 | 1 | digitsMark |
| histQuery | 1936 | 3 | 1 | closeHistSearch |
| histReveal | 1968 | 3 | 1 | revealHistLine |
| histTouching | 1978 | 3 | 1 | histTouchEnd |
| pinch | 2089 | 3 | 1 | bindPinch |
| engineName | 37704 | 3 | 1 | tryEngine |
| ansFromPage | 594 | 2 | 1 | setAnsFromPage |
| progEl | 2560 | 2 | 1 | progBand |
| rpnEl | 2760 | 2 | 1 | rpnPaint |
| previewTimer | 3695 | 2 | 1 | exprChanged |
| busyTimer | 5876 | 2 | 1 | commitWork |
| flashTimer | 6247 | 2 | 1 | flashRecorded |
| iRad | 16251 | 2 | 1 | computeCurveSolid |
| engineError | 37704 | 2 | 1 | tryEngine |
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
| mlFromField | 3029 | 23 | — | 0080-elements-1.js |
| mlPlain | 3052 | 5 | — | 0080-elements-1.js |
| mlChanged | 3059 | 9 | — | 0080-elements-1.js |
| mlText | 3068 | 1 | — | 0080-elements-1.js |
| mlKeyboard | 3069 | 2 | — | 0080-elements-1.js |
| mlWords | 3072 | 5 | — | 0080-elements-1.js |
| mlInsert | 3078 | 15 | — | 0080-elements-1.js |
| mlAction | 3094 | 8 | — | 0080-elements-1.js |
| action | 3102 | 90 | — | 0080-elements-1.js |
| toggleKeyboard | 3193 | 13 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3307 | 14 | — | 0080-elements-1.js |
| autosize | 3321 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3343 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3350 | 15 | — | 0080-elements-1.js |
| revealX | 3365 | 15 | — | 0080-elements-1.js |
| fitKeyTabs | 3388 | 24 | — | 0085-key-tabs-fit.js |
| lowScreen | 3427 | 1 | — | 0085-key-tabs-fit.js |
| fitLowKeys | 3428 | 19 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3464 | 1 | — | 0086-key-modes.js |
| kmParen | 3466 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3472 | 5 | — | 0086-key-modes.js |
| kmBuild | 3477 | 12 | — | 0086-key-modes.js |
| firstModes | 3498 | 5 | — | 0086-key-modes.js |
| kmTitle | 3511 | 1 | — | 0086-key-modes.js |
| kmChoose | 3512 | 5 | — | 0086-key-modes.js |
| kmSet | 3517 | 5 | — | 0086-key-modes.js |
| kmSync | 3523 | 24 | — | 0086-key-modes.js |
| kmLeave | 3548 | 1 | — | 0086-key-modes.js |
| focusExpr | 3549 | 11 | — | 0090-elements-2.js |
| normalizeJa | 3563 | 10 | — | 0090-elements-2.js |
| normalizeExpr | 3583 | 9 | — | 0090-elements-2.js |
| givenRead | 3599 | 61 | — | 0090-elements-2.js |
| stopped | 3661 | 1 | — | 0090-elements-2.js |
| partOnly | 3663 | 14 | — | 0090-elements-2.js |
| leftOver | 3678 | 4 | — | 0090-elements-2.js |
| normalizeField | 3685 | 7 | — | 0090-elements-2.js |
| draftNow | 3697 | 1 | — | 0090-elements-2.js |
| syncTyping | 3738 | 1 | — | 0090-elements-2.js |
| widthsNow | 3743 | 1 | — | 0090-elements-2.js |
| exprChanged | 3746 | 22 | previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3770 | 1 | — | 0090-elements-2.js |
| asRead | 3771 | 1 | — | 0090-elements-2.js |
| lineGiven | 3776 | 1 | — | 0090-elements-2.js |
| treeProblem | 3793 | 30 | — | 0090-elements-2.js |
| isOpen | 3824 | 1 | — | 0090-elements-2.js |
| updateMathView | 3828 | 32 | — | 0090-elements-2.js |
| sameAsNotation | 3861 | 9 | — | 0090-elements-2.js |
| mathMarks | 3873 | 9 | — | 0090-elements-2.js |
| naturalSource | 3888 | 8 | — | 0090-elements-2.js |
| revealAt | 3896 | 10 | — | 0090-elements-2.js |
| revealIn | 3907 | 5 | — | 0090-elements-2.js |
| inputNotes | 3958 | 72 | — | 0090-elements-2.js |
| withNotes | 4032 | 10 | — | 0090-elements-2.js |
| previewFor | 4044 | 24 | — | 0090-elements-2.js |
| previewAnswer | 4069 | 9 | — | 0090-elements-2.js |
| previewRefs | 4081 | 9 | — | 0090-elements-2.js |
| stopPreview | 4092 | 1 | previewAgain | 0090-elements-2.js |
| runPreview | 4093 | 32 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 4132 | 17 | — | 0090-elements-2.js |
| resultOf | 4151 | 1 | — | 0090-elements-2.js |
| shownText | 4152 | 6 | — | 0090-elements-2.js |
| displayResult | 4158 | 7 | — | 0090-elements-2.js |
| typedAgain | 4169 | 5 | — | 0090-elements-2.js |
| copyResultText | 4174 | 5 | — | 0090-elements-2.js |
| latexOf | 4182 | 31 | — | 0090-elements-2.js |
| unitsTeX | 4216 | 20 | — | 0090-elements-2.js |
| ungroupText | 4238 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 4244 | 4 | — | 0090-elements-2.js |
| resultText | 4248 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4259 | 40 | — | 0090-elements-2.js |
| supText | 4312 | 1 | — | 0090-elements-2.js |
| topApprox | 4314 | 13 | — | 0090-elements-2.js |
| answerWords | 4330 | 6 | — | 0090-elements-2.js |
| LIST_SEP | 4338 | 1 | — | 0090-elements-2.js |
| solved | 4339 | 1 | — | 0090-elements-2.js |
| plainDecimal | 4342 | 1 | — | 0090-elements-2.js |
| resultLines | 4352 | 7 | — | 0090-elements-2.js |
| hasUnits | 4360 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4368 | 7 | — | 0090-elements-2.js |
| numberNodes | 4378 | 41 | — | 0090-elements-2.js |
| plainInto | 4420 | 14 | — | 0090-elements-2.js |
| groupText | 4440 | 14 | — | 0090-elements-2.js |
| mathWords | 4458 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4522 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4553 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4590 | 13 | — | 0090-elements-2.js |
| showResult | 4604 | 9 | — | 0090-elements-2.js |
| nearFit | 4613 | 12 | — | 0090-elements-2.js |
| showOnly | 4625 | 20 | — | 0090-elements-2.js |
| showReply | 4645 | 1 | — | 0090-elements-2.js |
| fitLines | 4648 | 37 | — | 0090-elements-2.js |
| isMathWord | 4688 | 1 | — | 0090-elements-2.js |
| mathResult | 4691 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4906 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4907 | 6 | — | 0090-elements-2.js |
| argName | 4993 | 8 | — | 0090-elements-2.js |
| argNames | 5001 | 1 | — | 0090-elements-2.js |
| kindText | 5002 | 7 | — | 0090-elements-2.js |
| lineMessage | 5012 | 1 | — | 0090-elements-2.js |
| localMessage | 5013 | 1 | — | 0090-elements-2.js |
| engineMessage | 5014 | 16 | — | 0090-elements-2.js |
| sayable | 5038 | 1 | — | 0090-elements-2.js |
| POLE | 5039 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 5040 | 1 | — | 0090-elements-2.js |
| typedCall | 5042 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 5046 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 5057 | 1 | — | 0100-giac-1.js |
| casKind | 5061 | 4 | — | 0100-giac-1.js |
| lateReply | 5065 | 1 | — | 0100-giac-1.js |
| casUnsolved | 5067 | 10 | — | 0100-giac-1.js |
| typedDecimal | 5080 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 5081 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 5091 | 7 | — | 0100-giac-1.js |
| casHint | 5099 | 13 | — | 0100-giac-1.js |
| casLoad | 5115 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 5119 | 9 | — | 0100-giac-1.js |
| casFailText | 5130 | 1 | — | 0100-giac-1.js |
| casPlain | 5137 | 1 | — | 0100-giac-1.js |
| casShownPlain | 5138 | 1 | — | 0100-giac-1.js |
| casPlainReply | 5143 | 6 | — | 0100-giac-1.js |
| casChecks | 5152 | 1 | — | 0100-giac-1.js |
| casSame | 5153 | 1 | — | 0100-giac-1.js |
| casClose | 5153 | 1 | — | 0100-giac-1.js |
| casBoolNum | 5154 | 1 | — | 0100-giac-1.js |
| casCheck | 5154 | 1 | — | 0100-giac-1.js |
| casPoleFail | 5161 | 26 | — | 0100-giac-1.js |
| casSidesFail | 5191 | 21 | — | 0100-giac-1.js |
| casAngled | 5217 | 1 | — | 0100-giac-1.js |
| giacPairExact | 5223 | 16 | — | 0100-giac-1.js |
| casSigned | 5242 | 9 | — | 0100-giac-1.js |
| casTry | 5252 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5400 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5423 | 65 | — | 0100-giac-1.js |
| whyNone | 5489 | 6 | — | 0100-giac-1.js |
| topArgs | 5496 | 10 | — | 0100-giac-1.js |
| orderNote | 5508 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5511 | 1 | — | 0100-giac-1.js |
| engineForm | 5512 | 1 | — | 0100-giac-1.js |
| exactAgain | 5523 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5534 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5572 | 15 | — | 0100-giac-1.js |
| quantityName | 5587 | 1 | — | 0100-giac-1.js |
| dimText | 5589 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5601 | 4 | — | 0100-giac-1.js |
| unitsNamed | 5611 | 11 | — | 0100-giac-1.js |
| targetOf | 5623 | 19 | — | 0100-giac-1.js |
| dimSum | 5643 | 1 | — | 0100-giac-1.js |
| powersOf | 5644 | 1 | — | 0100-giac-1.js |
| sourceOf | 5646 | 17 | — | 0100-giac-1.js |
| KIND_NAME | 5665 | 1 | — | 0100-giac-1.js |
| oneOfKinds | 5666 | 1 | — | 0100-giac-1.js |
| otherKind | 5667 | 1 | — | 0100-giac-1.js |
| nearKind | 5670 | 2 | — | 0100-giac-1.js |
| showUnitLine | 5728 | 25 | — | 0100-giac-1.js |
| showPreview | 5761 | 6 | liveRes | 0100-giac-1.js |
| squashExpr | 5771 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5772 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5773 | 39 | — | 0100-giac-1.js |
| inchHint | 5815 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5829 | 1 | — | 0100-giac-1.js |
| symbolNote | 5832 | 21 | — | 0100-giac-1.js |
| inNote | 5854 | 4 | — | 0100-giac-1.js |
| inchNote | 5858 | 10 | — | 0100-giac-1.js |
| cutMessage | 5869 | 6 | — | 0100-giac-1.js |
| STARTING | 5876 | 1 | — | 0100-giac-1.js |
| fieldEnd | 5891 | 1 | — | 0100-giac-1.js |
| fieldStep | 5892 | 1 | — | 0100-giac-1.js |
| later | 5893 | 1 | — | 0100-giac-1.js |
| waits | 5894 | 1 | — | 0100-giac-1.js |
| commit | 5915 | 17 | committing, stopping | 0100-giac-1.js |
| sayNote | 5934 | 5 | — | 0100-giac-1.js |
| unanswered | 5941 | 7 | — | 0100-giac-1.js |
| exactCame | 5951 | 3 | — | 0100-giac-1.js |
| commitWork | 5954 | 270 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 6239 | 1 | — | 0100-giac-1.js |
| keptStale | 6240 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 6244 | 1 | — | 0100-giac-1.js |
| flashRecorded | 6248 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 6259 | 11 | — | 0100-giac-1.js |
| keepLine | 6270 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 6311 | 20 | — | 0100-giac-1.js |
| releaseKept | 6333 | 32 | kept | 0100-giac-1.js |
| keptRoom | 6366 | 1 | — | 0100-giac-1.js |
| keptCut | 6373 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6424 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6449 | 15 | defCount | 0100-giac-1.js |
| saveArgs | 6482 | 16 | — | 0100-giac-1.js |
| definitionKept | 6500 | 23 | — | 0100-giac-1.js |
| definitionMade | 6523 | 11 | — | 0100-giac-1.js |
| setInput | 6534 | 13 | — | 0100-giac-1.js |
| hasAns | 6553 | 1 | — | 0110-giac-2.js |
| ansResolved | 6554 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6575 | 7 | — | 0110-giac-2.js |
| announce | 6607 | 7 | — | 0110-giac-2.js |
| formBoxes | 6640 | 1 | — | 0110-giac-2.js |
| cfRow | 6642 | 1 | — | 0110-giac-2.js |
| cfCol | 6643 | 1 | — | 0110-giac-2.js |
| cfOp | 6644 | 1 | — | 0110-giac-2.js |
| cfBig | 6645 | 1 | — | 0110-giac-2.js |
| cfT | 6646 | 1 | — | 0110-giac-2.js |
| cfLbl | 6647 | 1 | — | 0110-giac-2.js |
| textWidth | 6747 | 1 | — | 0110-giac-2.js |
| cfTeX | 6749 | 1 | — | 0110-giac-2.js |
| renderTeX | 6750 | 4 | — | 0110-giac-2.js |
| scanBox | 6758 | 11 | — | 0110-giac-2.js |
| boxText | 6770 | 5 | — | 0110-giac-2.js |
| asUnknown | 6778 | 5 | — | 0110-giac-2.js |
| formUnknown | 6786 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6788 | 9 | — | 0110-giac-2.js |
| formVar | 6798 | 5 | — | 0110-giac-2.js |
| formValue | 6803 | 10 | — | 0110-giac-2.js |
| eqNames | 6814 | 4 | — | 0110-giac-2.js |
| countEq | 6818 | 1 | — | 0110-giac-2.js |
| formProblems | 6820 | 36 | — | 0110-giac-2.js |
| formMissing | 6857 | 9 | — | 0110-giac-2.js |
| openForm | 6867 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6990 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 7052 | 24 | — | 0110-giac-2.js |
| matrixLayout | 7076 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 7126 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 7130 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 7165 | 7 | — | 0110-giac-2.js |
| showCellPos | 7172 | 5 | — | 0110-giac-2.js |
| matrixExpr | 7177 | 27 | — | 0110-giac-2.js |
| equationsLayout | 7206 | 10 | — | 0110-giac-2.js |
| saveEqCells | 7216 | 1 | — | 0110-giac-2.js |
| buildEquations | 7217 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 7251 | 2 | — | 0110-giac-2.js |
| removeEquation | 7253 | 10 | — | 0110-giac-2.js |
| eqVarNames | 7264 | 6 | — | 0110-giac-2.js |
| eqSide | 7271 | 5 | — | 0110-giac-2.js |
| solveExpr | 7276 | 13 | — | 0110-giac-2.js |
| matrixProblem | 7290 | 4 | — | 0110-giac-2.js |
| closeForm | 7294 | 11 | editTarget | 0110-giac-2.js |
| formNext | 7306 | 4 | — | 0110-giac-2.js |
| focusBox | 7313 | 8 | editTarget | 0110-giac-2.js |
| formMove | 7322 | 11 | — | 0110-giac-2.js |
| formEnter | 7336 | 17 | — | 0110-giac-2.js |
| formChanged | 7353 | 68 | — | 0110-giac-2.js |
| revealResult | 7425 | 14 | — | 0110-giac-2.js |
| formInsert | 7440 | 16 | — | 0110-giac-2.js |
| formCalculate | 7456 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7489 | 8 | — | 0110-giac-2.js |
| formRestore | 7497 | 8 | — | 0110-giac-2.js |
| formRemember | 7506 | 19 | — | 0110-giac-2.js |
| keepDraft | 7528 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7533 | 5 | — | 0110-giac-2.js |
| formStep | 7539 | 14 | — | 0110-giac-2.js |
| formClear | 7553 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7564 | 23 | — | 0110-giac-2.js |
| matrixCells | 7588 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7598 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7611 | 8 | — | 0110-giac-2.js |
| tableIn | 7628 | 18 | — | 0110-giac-2.js |
| splitRow | 7646 | 1 | — | 0110-giac-2.js |
| pasteValue | 7662 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7670 | 10 | — | 0110-giac-2.js |
| pastedValues | 7681 | 7 | — | 0110-giac-2.js |
| pastedCells | 7689 | 8 | — | 0110-giac-2.js |
| pasteText | 7699 | 6 | — | 0110-giac-2.js |
| clipApi | 7708 | 1 | — | 0110-giac-2.js |
| clipShow | 7711 | 4 | — | 0110-giac-2.js |
| clipLook | 7715 | 8 | — | 0110-giac-2.js |
| clipPaste | 7723 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7736 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7805 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7814 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7843 | 27 | — | 0110-giac-2.js |
| parseBlock | 7871 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7885 | 21 | — | 0110-giac-2.js |
| formPaste | 7906 | 28 | — | 0110-giac-2.js |
| splitTop | 7936 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7947 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7990 | 9 | — | 0110-giac-2.js |
| hasX | 8005 | 1 | — | 0110-giac-2.js |
| r6 | 8006 | 1 | — | 0110-giac-2.js |
| eqVars | 8007 | 4 | — | 0110-giac-2.js |
| formGraphable | 8011 | 19 | — | 0110-giac-2.js |
| resultNumbers | 8031 | 12 | — | 0110-giac-2.js |
| around | 8043 | 1 | — | 0110-giac-2.js |
| pairText | 8045 | 1 | — | 0110-giac-2.js |
| formGraph | 8046 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 8130 | 11 | — | 0120-giac-3.js |
| plotSystem | 8142 | 15 | — | 0120-giac-3.js |
| matrixRows | 8168 | 15 | — | 0120-giac-3.js |
| graphRoute | 8183 | 39 | — | 0120-giac-3.js |
| graphOf | 8222 | 23 | — | 0120-giac-3.js |
| graphLabel | 8246 | 2 | — | 0120-giac-3.js |
| plottable | 8253 | 3 | — | 0120-giac-3.js |
| lastNumberAt | 8265 | 4 | — | 0120-giac-3.js |
| lastNumRoom | 8282 | 5 | — | 0120-giac-3.js |
| updateNextBox | 8288 | 1 | — | 0120-giac-3.js |
| beforeClose | 8290 | 4 | — | 0120-giac-3.js |
| selectBox | 8296 | 17 | — | 0120-giac-3.js |
| firstPart | 8315 | 1 | — | 0120-giac-3.js |
| referenceParts | 8329 | 1 | — | 0120-giac-3.js |
| referenceText | 8330 | 1 | — | 0120-giac-3.js |
| replaceRefs | 8331 | 1 | — | 0120-giac-3.js |
| lineRefs | 8333 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 8334 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 8361 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8383 | 1 | — | 0120-giac-3.js |
| asValue | 8386 | 1 | — | 0120-giac-3.js |
| refsPut | 8388 | 23 | — | 0120-giac-3.js |
| putAns | 8417 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8428 | 1 | — | 0120-giac-3.js |
| isOwnName | 8439 | 1 | — | 0120-giac-3.js |
| ansApart | 8440 | 1 | — | 0120-giac-3.js |
| ansFixed | 8441 | 12 | — | 0120-giac-3.js |
| ansNot | 8453 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8467 | 1 | — | 0120-giac-3.js |
| hasConstant | 8500 | 4 | — | 0120-giac-3.js |
| rowValue | 8505 | 9 | — | 0120-giac-3.js |
| wrapValue | 8519 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8522 | 7 | — | 0120-giac-3.js |
| roundHowText | 8530 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8536 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8542 | 1 | — | 0120-giac-3.js |
| sureZeros | 8547 | 6 | — | 0120-giac-3.js |
| endsOf | 8554 | 4 | — | 0120-giac-3.js |
| endsOfEach | 8558 | 1 | — | 0120-giac-3.js |
| farFrom | 8560 | 8 | — | 0120-giac-3.js |
| halfUlp | 8569 | 1 | — | 0120-giac-3.js |
| keptValue | 8577 | 11 | — | 0120-giac-3.js |
| applyUnc | 8590 | 1 | — | 0120-giac-3.js |
| settlePM | 8595 | 1 | — | 0120-giac-3.js |
| settleUnc | 8600 | 24 | — | 0120-giac-3.js |
| pmRight | 8641 | 1 | — | 0120-giac-3.js |
| lossKind | 8642 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8657 | 1 | — | 0120-giac-3.js |
| lossFound | 8661 | 18 | — | 0120-giac-3.js |
| settleLoss | 8681 | 35 | — | 0120-giac-3.js |
| lossPreview | 8718 | 6 | — | 0120-giac-3.js |
| decParts | 8726 | 1 | — | 0120-giac-3.js |
| sigDigits | 8728 | 1 | — | 0120-giac-3.js |
| roundSig | 8730 | 1 | — | 0120-giac-3.js |
| decAgree | 8732 | 1 | — | 0120-giac-3.js |
| curPrecision | 8734 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8738 | 1 | — | 0120-giac-3.js |
| ansBack | 8754 | 9 | ansLater | 0120-giac-3.js |
| isSure | 8771 | 1 | — | 0120-giac-3.js |
| bigGet | 8777 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8780 | 1 | — | 0120-giac-3.js |
| bigTried | 8781 | 1 | — | 0120-giac-3.js |
| hpGet | 8782 | 1 | — | 0120-giac-3.js |
| selUnc | 8786 | 5 | — | 0120-giac-3.js |
| lineUsable | 8792 | 1 | — | 0120-giac-3.js |
| refApprox | 8794 | 7 | — | 0120-giac-3.js |
| refineRefs | 8805 | 36 | — | 0120-giac-3.js |
| askExact | 8851 | 8 | — | 0120-giac-3.js |
| askValue | 8859 | 14 | — | 0120-giac-3.js |
| sameAsShown | 8875 | 23 | — | 0120-giac-3.js |
| knowSure | 8900 | 26 | — | 0120-giac-3.js |
| sureRefs | 8927 | 6 | — | 0120-giac-3.js |
| lineAgain | 8938 | 1 | — | 0120-giac-3.js |
| ungrouped | 8939 | 1 | — | 0120-giac-3.js |
| bigExact | 8940 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8981 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8993 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8999 | 4 | — | 0120-giac-3.js |
| insertResult | 9004 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 9042 | 9 | — | 0120-giac-3.js |
| dropTapMark | 9051 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 9053 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 9059 | 1 | — | 0120-giac-3.js |
| paintTapMark | 9060 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 9068 | 1 | — | 0120-giac-3.js |
| renderHistory | 9076 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 9115 | 6 | — | 0120-giac-3.js |
| drawOlder | 9121 | 16 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 9138 | 1 | — | 0120-giac-3.js |
| prettyExpr | 9142 | 12 | — | 0120-giac-3.js |
| seenExpr | 9155 | 1 | — | 0120-giac-3.js |
| historyItem | 9157 | 63 | — | 0120-giac-3.js |
| fitResultBox | 9222 | 21 | — | 0120-giac-3.js |
| fitMatrices | 9248 | 16 | — | 0120-giac-3.js |
| oneItems | 9271 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 9272 | 1 | — | 0120-giac-3.js |
| oneLineMay | 9273 | 11 | — | 0120-giac-3.js |
| oneLines | 9284 | 19 | — | 0120-giac-3.js |
| edgeFade | 9305 | 6 | — | 0120-giac-3.js |
| fadeSel | 9315 | 1 | — | 0120-giac-3.js |
| fadesIn | 9316 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 9329 | 9 | — | 0120-giac-3.js |
| bindLongPress | 9342 | 27 | — | 0120-giac-3.js |
| placeNumbers | 9376 | 16 | numQ | 0120-giac-3.js |
| lineFsMax | 9398 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9399 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9407 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9442 | 1 | — | 0120-giac-3.js |
| historyMenu | 9443 | 93 | — | 0120-giac-3.js |
| functionOfX | 9538 | 8 | — | 0130-next-steps-and-details-1.js |
| outerParens | 9547 | 5 | — | 0130-next-steps-and-details-1.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9562 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9621 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9631 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9643 | 15 | — | 0130-next-steps-and-details-1.js |
| runStep | 9658 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9663 | 12 | — | 0130-next-steps-and-details-1.js |
| formSays | 9676 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9678 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9691 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9694 | 14 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9715 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9721 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9722 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9729 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9759 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9760 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9764 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9782 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9900 | 41 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9948 | 189 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 10137 | 62 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 10200 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 10235 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 10256 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 11370 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11384 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11387 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11393 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11394 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11411 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11415 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11416 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11428 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11438 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11500 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11540 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11673 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11710 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11717 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11718 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11730 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11731 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11732 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11733 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11739 | 29 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11768 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11780 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11790 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11806 | 47 | — | 0150-a-line-of-the.js |
| liveCell | 11860 | 40 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11901 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11910 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11919 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11928 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11938 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11954 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11962 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11968 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11984 | 1 | — | 0150-a-line-of-the.js |
| endHistEdit | 11988 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 12000 | 1 | — | 0150-a-line-of-the.js |
| escRe | 12001 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 12003 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 12006 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 12012 | 12 | — | 0150-a-line-of-the.js |
| mayHide | 12028 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 12029 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 12031 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 12038 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 12059 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 12070 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 12081 | 19 | — | 0150-a-line-of-the.js |
| ownAns | 12104 | 9 | — | 0150-a-line-of-the.js |
| heldFor | 12114 | 6 | — | 0150-a-line-of-the.js |
| memValue | 12124 | 6 | — | 0150-a-line-of-the.js |
| memPut | 12131 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 12139 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 12140 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 12189 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 12193 | 12 | — | 0150-a-line-of-the.js |
| recalcNamed | 12205 | 45 | — | 0150-a-line-of-the.js |
| spreadAsked | 12259 | 7 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 12271 | 14 | — | 0150-a-line-of-the.js |
| defAbove | 12289 | 1 | — | 0150-a-line-of-the.js |
| namesOf | 12290 | 1 | — | 0150-a-line-of-the.js |
| usedInDef | 12291 | 1 | — | 0150-a-line-of-the.js |
| namesPast | 12291 | 1 | — | 0150-a-line-of-the.js |
| nameGone | 12291 | 1 | — | 0150-a-line-of-the.js |
| ownNames | 12295 | 11 | — | 0150-a-line-of-the.js |
| staleNote | 12306 | 1 | — | 0150-a-line-of-the.js |
| goneMessage | 12307 | 1 | — | 0150-a-line-of-the.js |
| giveLine | 12313 | 16 | — | 0150-a-line-of-the.js |
| giveNames | 12330 | 6 | — | 0150-a-line-of-the.js |
| namesBack | 12337 | 7 | — | 0150-a-line-of-the.js |
| editDependents | 12348 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 12356 | 25 | — | 0150-a-line-of-the.js |
| isAnsNow | 12384 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 12386 | 14 | — | 0150-a-line-of-the.js |
| redrawEntries | 12400 | 11 | — | 0150-a-line-of-the.js |
| revealHistLine | 12415 | 32 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12448 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12462 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12469 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12470 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12482 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12487 | 161 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12649 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12659 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12677 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12686 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12707 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12713 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12734 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12740 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12750 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12765 | 25 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12798 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12803 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12842 | 12 | — | 0150-a-line-of-the.js |
| sheetName | 12870 | 4 | — | 0150-a-line-of-the.js |
| layers | 12874 | 17 | — | 0150-a-line-of-the.js |
| panel | 12893 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12938 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 13013 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 13044 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 13061 | 50 | — | 0150-a-line-of-the.js |
| openRates | 13112 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 13142 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 13169 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 13174 | 14 | — | 0160-examples.js |
| runStarter | 13188 | 6 | nextOpts | 0160-examples.js |
| inRadians | 13198 | 1 | — | 0160-examples.js |
| useExample | 13340 | 4 | — | 0160-examples.js |
| openExamples | 13344 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 13380 | 8 | — | 0170-catalogs.js |
| readCatalog | 13395 | 33 | — | 0170-catalogs.js |
| addPrefixed | 13461 | 8 | — | 0170-catalogs.js |
| addCurrencies | 13469 | 7 | — | 0170-catalogs.js |
| catName | 13517 | 1 | — | 0170-catalogs.js |
| openCatalog | 13687 | 67 | — | 0170-catalogs.js |
| localName | 13759 | 8 | — | 0170-catalogs.js |
| catalogRow | 13767 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13807 | 6 | — | 0170-catalogs.js |
| argSep | 13815 | 1 | — | 0170-catalogs.js |
| syntaxText | 13816 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13827 | 4 | — | 0170-catalogs.js |
| useItem | 13831 | 5 | — | 0170-catalogs.js |
| unitText | 13874 | 5 | — | 0170-catalogs.js |
| loadSugData | 13879 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13886 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13914 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13930 | 15 | — | 0170-catalogs.js |
| unitsIn | 13947 | 14 | — | 0170-catalogs.js |
| unitNote | 13961 | 1 | — | 0170-catalogs.js |
| conversionChips | 14001 | 13 | — | 0170-catalogs.js |
| nameChips | 14016 | 40 | — | 0170-catalogs.js |
| ownChips | 14057 | 7 | — | 0170-catalogs.js |
| unitCategory | 14065 | 4 | — | 0170-catalogs.js |
| showSuggest | 14069 | 11 | — | 0170-catalogs.js |
| applySuggest | 14081 | 21 | — | 0170-catalogs.js |
| ARG_WORDS | 14107 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 14149 | 62 | — | 0170-catalogs.js |
| argContext | 14217 | 18 | — | 0170-catalogs.js |
| updateArgHint | 14235 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 14272 | 18 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 14306 | 1 | — | 0180-plot.js |
| topParts | 14308 | 12 | — | 0180-plot.js |
| topEquals | 14321 | 9 | — | 0180-plot.js |
| polarText | 14331 | 1 | — | 0180-plot.js |
| lineItems | 14333 | 28 | — | 0180-plot.js |
| equal2dKey | 14365 | 1 | — | 0180-plot.js |
| equal2dFor | 14366 | 9 | — | 0180-plot.js |
| plotItems | 14375 | 7 | — | 0180-plot.js |
| itemDefines | 14385 | 1 | — | 0180-plot.js |
| boxKind | 14400 | 1 | — | 0180-plot.js |
| tRange | 14402 | 1 | — | 0180-plot.js |
| sampleCurve | 14404 | 28 | — | 0180-plot.js |
| marchCells | 14434 | 48 | — | 0180-plot.js |
| gridAxis | 14482 | 1 | — | 0180-plot.js |
| computeImplicit | 14484 | 50 | — | 0180-plot.js |
| implicitWindow | 14535 | 8 | — | 0180-plot.js |
| shownExpr | 14546 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14558 | 1 | — | 0190-sliders.js |
| fkLetters | 14561 | 4 | — | 0190-sliders.js |
| sliderLetters | 14565 | 10 | — | 0190-sliders.js |
| withSliders | 14576 | 4 | — | 0190-sliders.js |
| sliderOf | 14583 | 9 | — | 0190-sliders.js |
| sliderSet | 14592 | 5 | — | 0190-sliders.js |
| sliderValues | 14597 | 5 | — | 0190-sliders.js |
| sliderShown | 14602 | 1 | — | 0190-sliders.js |
| sliderBox | 14605 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14733 | 22 | — | 0190-sliders.js |
| sliderGif | 14757 | 39 | — | 0190-sliders.js |
| frameWithBand | 14797 | 12 | — | 0190-sliders.js |
| closedCurve | 14811 | 6 | — | 0190-sliders.js |
| selfCrossings | 14823 | 35 | — | 0190-sliders.js |
| crossesItself | 14858 | 40 | — | 0190-sliders.js |
| polarCover | 14907 | 42 | — | 0190-sliders.js |
| overlapShare | 14949 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14989 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 15020 | 1 | — | 0190-sliders.js |
| curveValue | 15021 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 15042 | 23 | — | 0190-sliders.js |
| computeCurves | 15065 | 12 | — | 0190-sliders.js |
| curvesBox | 15078 | 8 | — | 0190-sliders.js |
| drawCurves | 15086 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 15106 | 10 | — | 0190-sliders.js |
| openPlot | 15116 | 213 | — | 0190-sliders.js |
| openPlotWith | 15337 | 30 | — | 0190-sliders.js |
| askEngine | 15372 | 4 | — | 0190-sliders.js |
| askNumber | 15381 | 4 | — | 0190-sliders.js |
| askText | 15387 | 1 | — | 0190-sliders.js |
| withoutC | 15391 | 8 | — | 0190-sliders.js |
| applyPending | 15400 | 45 | — | 0190-sliders.js |
| compute | 15459 | 100 | — | 0190-sliders.js |
| autoView | 15559 | 50 | — | 0190-sliders.js |
| ctlRoom | 15610 | 4 | — | 0190-sliders.js |
| withoutRoom | 15615 | 5 | — | 0190-sliders.js |
| gifRoom | 15621 | 5 | — | 0190-sliders.js |
| niceStep | 15626 | 6 | — | 0190-sliders.js |
| fmt | 15633 | 7 | — | 0190-sliders.js |
| gridValues | 15642 | 8 | — | 0190-sliders.js |
| viewOk | 15651 | 4 | — | 0190-sliders.js |
| draw | 15655 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15766 | 27 | — | 0190-sliders.js |
| shortValue | 15795 | 10 | — | 0190-sliders.js |
| zoom | 15805 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15836 | 134 | — | 0190-sliders.js |
| showPoint | 15970 | 22 | — | 0190-sliders.js |
| setItems | 15993 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 16025 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 16073 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 16074 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 16079 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 16098 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 16102 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 16103 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 16118 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 16147 | 10 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 16161 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 16186 | 53 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 16249 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 16254 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 16255 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 16257 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 16261 | 10 | — | 0210-integrals-for-lengths-areas.js |
| arcText | 16273 | 13 | — | 0210-integrals-for-lengths-areas.js |
| symText | 16287 | 5 | — | 0210-integrals-for-lengths-areas.js |
| surfaceText | 16293 | 4 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 16302 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 16328 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 16346 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 16370 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 16382 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 16391 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 16394 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 16396 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 16404 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 16424 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 16447 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 16455 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 16457 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 16471 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 16497 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 16499 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 16505 | 15 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16527 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16529 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16549 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16572 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16578 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16586 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16608 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16639 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16645 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16655 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16687 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16707 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16709 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16719 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16737 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16745 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16754 | 27 | — | 0220-only-where-the-functions.js |
| intersectParts | 16784 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16796 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16809 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16811 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16816 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16822 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16823 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16825 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16826 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16833 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16843 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16851 | 51 | — | 0220-only-where-the-functions.js |
| cuspsOf | 16903 | 19 | — | 0220-only-where-the-functions.js |
| arcByValues | 16924 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16929 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16937 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16952 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16984 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 17053 | 65 | — | 0230-area.js |
| syncAreaBox | 17119 | 8 | — | 0230-area.js |
| setAreaOpen | 17129 | 11 | — | 0230-area.js |
| revToggled | 17142 | 11 | — | 0230-area.js |
| revFailed | 17161 | 6 | — | 0230-area.js |
| revLit | 17167 | 1 | — | 0230-area.js |
| revTo3d | 17168 | 25 | — | 0230-area.js |
| revHint | 17195 | 13 | — | 0230-area.js |
| revReady | 17210 | 7 | — | 0230-area.js |
| buildShapes | 17221 | 27 | — | 0230-area.js |
| buildShapes2d | 17248 | 1 | — | 0230-area.js |
| drawShape2d | 17251 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 17263 | 23 | — | 0230-area.js |
| areaG | 17286 | 1 | — | 0230-area.js |
| areaTyped | 17290 | 1 | — | 0230-area.js |
| areaPairChanged | 17291 | 69 | — | 0230-area.js |
| areaEdgeMoved | 17363 | 16 | — | 0230-area.js |
| findCrossings | 17383 | 52 | — | 0230-area.js |
| crossingsOver | 17438 | 12 | — | 0230-area.js |
| short | 17451 | 1 | — | 0230-area.js |
| splitRoots | 17453 | 8 | — | 0230-area.js |
| computeArea | 17464 | 12 | — | 0230-area.js |
| areaNotDrawn | 17477 | 10 | — | 0230-area.js |
| areaKey | 17488 | 4 | — | 0230-area.js |
| showAreaMode | 17492 | 7 | — | 0230-area.js |
| setAreaMode | 17499 | 11 | — | 0230-area.js |
| revealArea | 17511 | 9 | — | 0230-area.js |
| computeAreaOnly | 17521 | 95 | — | 0230-area.js |
| seriesY | 17618 | 11 | — | 0230-area.js |
| drawArea | 17629 | 88 | — | 0230-area.js |
| fmtK | 17718 | 5 | — | 0230-area.js |
| revState | 17724 | 4 | — | 0230-area.js |
| revUndoable | 17728 | 12 | — | 0230-area.js |
| revRestore | 17740 | 7 | — | 0230-area.js |
| revOpen | 17748 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17767 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17768 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17770 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17775 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17787 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17790 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17803 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17818 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17867 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17874 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17881 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17892 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17915 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17936 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17950 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17960 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17964 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 18019 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 18021 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 18167 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 18194 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 18285 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 18431 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 18463 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 18476 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 18492 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 18493 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 18495 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 18507 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 18520 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 18527 | 4 | — | 0240-solids-of-revolution.js |
| radText | 18531 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18542 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18748 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18765 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18931 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18949 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18952 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18976 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18996 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 19003 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 19028 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 19041 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 19107 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 19220 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 19255 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 19268 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 19298 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 19320 | 1 | — | 0260-volume.js |
| shapeTo3d | 19322 | 7 | — | 0260-volume.js |
| buildVolume3d | 19329 | 146 | — | 0260-volume.js |
| volumeAuto | 19477 | 10 | — | 0260-volume.js |
| volumeAndSurface | 19489 | 7 | — | 0260-volume.js |
| drawSphere | 19498 | 26 | — | 0260-volume.js |
| clearVolume | 19525 | 8 | — | 0260-volume.js |
| setVolumeShade | 19535 | 15 | — | 0260-volume.js |
| solidNow | 19558 | 7 | — | 0260-volume.js |
| showSolidValues | 19565 | 17 | — | 0260-volume.js |
| solidRefresh | 19583 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19588 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19595 | 30 | — | 0260-volume.js |
| volumeSetup | 19626 | 10 | — | 0260-volume.js |
| realRegion | 19646 | 10 | — | 0260-volume.js |
| findRealRegion | 19656 | 58 | — | 0260-volume.js |
| signChanges | 19715 | 9 | — | 0260-volume.js |
| polar | 19724 | 1 | — | 0260-volume.js |
| regionExpr | 19727 | 6 | — | 0260-volume.js |
| regionNumeric | 19735 | 10 | — | 0260-volume.js |
| regionDigits | 19746 | 1 | — | 0260-volume.js |
| regionExact | 19752 | 1 | — | 0260-volume.js |
| regionIntegral | 19755 | 8 | — | 0260-volume.js |
| aboutValue | 19764 | 1 | — | 0260-volume.js |
| computeVolume | 19767 | 32 | — | 0260-volume.js |
| encOffer | 19802 | 9 | — | 0260-volume.js |
| computeSurface | 19813 | 71 | — | 0260-volume.js |
| encD | 19907 | 1 | — | 0260-volume.js |
| encGrid | 19909 | 5 | — | 0260-volume.js |
| encParts | 19915 | 22 | — | 0260-volume.js |
| encEdge | 19939 | 14 | — | 0260-volume.js |
| nearSimples | 19954 | 12 | — | 0260-volume.js |
| nearSimple | 19966 | 1 | — | 0260-volume.js |
| shiftSq | 19968 | 1 | — | 0260-volume.js |
| encValues | 19970 | 1 | — | 0260-volume.js |
| encRound | 19972 | 39 | — | 0260-volume.js |
| encRect | 20013 | 33 | — | 0260-volume.js |
| encSum | 20048 | 28 | — | 0260-volume.js |
| encNumeric | 20078 | 6 | — | 0260-volume.js |
| encText | 20085 | 12 | — | 0260-volume.js |
| encExpr | 20099 | 13 | — | 0260-volume.js |
| encIntegral | 20114 | 20 | — | 0260-volume.js |
| encRegion | 20137 | 34 | — | 0260-volume.js |
| computeEnclosed | 20172 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 20262 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 20263 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 20276 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 20288 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 20309 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 20311 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 20411 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 20484 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 20501 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 20501 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 20503 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 20511 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 20526 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 20534 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20540 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20575 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20585 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20597 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20681 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20687 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20696 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20775 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20777 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20786 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20811 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20842 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20908 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20928 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20941 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20952 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20953 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20959 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 21017 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 21018 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 21018 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 21019 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 21020 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 21021 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 21022 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 21059 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 21073 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 21074 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 21080 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 21104 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 21113 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 21148 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 21155 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 21158 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 21165 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 21183 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 21190 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 21218 | 6 | — | 0290-3d-plot-1.js |
| hexRgb | 21224 | 1 | — | 0290-3d-plot-1.js |
| build3d | 21225 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 21415 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 21428 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 21478 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 21486 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 21502 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21536 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21554 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21555 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21562 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21568 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21580 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21585 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21600 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21619 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21640 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21690 | 10 | — | 0290-3d-plot-1.js |
| labText | 21701 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21704 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21705 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21716 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21731 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21736 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21755 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21770 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21799 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21801 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21803 | 1 | — | 0290-3d-plot-1.js |
| digits | 21805 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21815 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21819 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21826 | 29 | — | 0290-3d-plot-1.js |
| digText | 21856 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21865 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21867 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21869 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21873 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21885 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21965 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21974 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21990 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21997 | 172 | — | 0290-3d-plot-1.js |
| legend3d | 22172 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 22199 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 22228 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 22249 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 22261 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 22274 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 22287 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 22345 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 22348 | 12 | — | 0290-3d-plot-1.js |
| specRims | 22377 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 22455 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 22486 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 22527 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22572 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22579 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22585 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22594 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22599 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22605 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22606 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22607 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22611 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22612 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22613 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22621 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22673 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22697 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22754 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22784 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22817 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22841 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22848 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22907 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22914 | 177 | — | 0300-3d-plot-2.js |
| matLook | 23125 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 23144 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 23187 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 23190 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 23191 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 23193 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 23197 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 23203 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 23318 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 23367 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 23387 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 23522 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23535 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23592 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23713 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23878 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23921 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 24122 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 24143 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 24145 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 24156 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 24175 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 24206 | 1 | — | 0310-3d-plot-3.js |
| pp | 24208 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 24211 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 24218 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 24228 | 5 | — | 0310-3d-plot-3.js |
| earClip | 24235 | 32 | — | 0310-3d-plot-3.js |
| revolve | 24273 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 24313 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 24321 | 5 | — | 0310-3d-plot-3.js |
| extrude | 24328 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 24358 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 24360 | 5 | — | 0310-3d-plot-3.js |
| headPts | 24367 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 24384 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 24398 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 24473 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24588 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24658 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24687 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24740 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24765 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24824 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24836 | 251 | — | 0310-3d-plot-3.js |
| modelData | 25088 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 25092 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25879 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25892 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25913 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25944 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 26164 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 26165 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 26167 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 26176 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 26177 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 26181 | 6 | — | 0330-shapes-area-length-volume.js |
| headVolume | 26189 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 26190 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 26196 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 26207 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 26208 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 26221 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 26254 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 26268 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 26288 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 26311 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 26335 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 26355 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 26372 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 26377 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 26383 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 26397 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 26398 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 26423 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 26449 | 11 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 26463 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 26487 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 26500 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 26527 | 534 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 27071 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 27077 | 1 | — | 0340-solid-from-a-profile.js |
| pfRises | 27081 | 1 | — | 0340-solid-from-a-profile.js |
| pfDec | 27082 | 1 | — | 0340-solid-from-a-profile.js |
| pfFrom | 27083 | 5 | — | 0340-solid-from-a-profile.js |
| pfPoints | 27089 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 27108 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 27166 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 27170 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 27176 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 27184 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 27197 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 27402 | 50 | sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 27459 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 27462 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 27465 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 27466 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 27467 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 27493 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 27500 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 27512 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 27521 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 27541 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27564 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27570 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27574 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27593 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27631 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27675 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27709 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27711 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27712 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27718 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27720 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27732 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27745 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27757 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27768 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27787 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27800 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27822 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27829 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27841 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27846 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27891 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27919 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27934 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27982 | 247 | — | 0370-volume-from-measured-values.js |
| showSphere | 28230 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 28255 | 14 | — | 0380-user-definitions.js |
| noteNames | 28270 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 28289 | 8 | — | 0380-user-definitions.js |
| noArgument | 28298 | 1 | — | 0380-user-definitions.js |
| savedForm | 28300 | 5 | — | 0380-user-definitions.js |
| defineAgain | 28305 | 30 | — | 0380-user-definitions.js |
| renameDef | 28339 | 9 | — | 0380-user-definitions.js |
| keepSaved | 28350 | 5 | — | 0380-user-definitions.js |
| defsNow | 28400 | 4 | — | 0380-user-definitions.js |
| definitionBack | 28406 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 28422 | 1 | — | 0380-user-definitions.js |
| openDefs | 28423 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 28578 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 28586 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 28605 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28640 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28651 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28652 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 28664 | 6 | — | 0400-history-search-selection.js |
| closeHistSearch | 28671 | 7 | histQuery | 0400-history-search-selection.js |
| filterSoon | 28680 | 4 | — | 0400-history-search-selection.js |
| filterHistory | 28684 | 27 | — | 0400-history-search-selection.js |
| fitSelBar | 28732 | 9 | — | 0400-history-search-selection.js |
| openHistSelect | 28744 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28765 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28777 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28790 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28803 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28804 | 31 | — | 0400-history-search-selection.js |
| selKey | 28840 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28841 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28865 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28890 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28898 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28927 | 6 | — | 0400-history-search-selection.js |
| sameUnit | 28934 | 12 | — | 0400-history-search-selection.js |
| numbersOf | 28948 | 15 | — | 0400-history-search-selection.js |
| putSum | 28964 | 35 | — | 0400-history-search-selection.js |
| selMore | 28999 | 37 | — | 0400-history-search-selection.js |
| numbersTo | 29037 | 5 | — | 0400-history-search-selection.js |
| copySelected | 29042 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 29054 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 29055 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 29071 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 29080 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 29117 | 12 | — | 0410-memory-keys.js |
| memDecimal | 29131 | 7 | — | 0410-memory-keys.js |
| showMemory | 29138 | 12 | — | 0410-memory-keys.js |
| memOp | 29156 | 19 | memory | 0410-memory-keys.js |
| unitNow | 29176 | 1 | — | 0410-memory-keys.js |
| memRecall | 29185 | 3 | — | 0410-memory-keys.js |
| memAdd | 29190 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_25 | 29263 | 13 | — | 0420-what-is-new.js |
| NEWS_24 | 29278 | 17 | — | 0420-what-is-new.js |
| NEWS_231 | 29296 | 15 | — | 0420-what-is-new.js |
| NEWS_23 | 29311 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 29328 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 29333 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 29350 | 9 | — | 0420-what-is-new.js |
| newsOlder | 29360 | 5 | — | 0420-what-is-new.js |
| CARDS | 29367 | 9 | — | 0420-what-is-new.js |
| tryTextbook | 29377 | 5 | — | 0420-what-is-new.js |
| closeNews | 29384 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 29385 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 29429 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 29452 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 29453 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 29456 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 29467 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 29469 | 4 | — | 0430-display-digits-per-screen.js |
| deviceRegion | 29497 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 29503 | 7 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 29511 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 29516 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 29525 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 29575 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 29577 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 29593 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 29603 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 29613 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 29621 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 29623 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 29644 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 29666 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 29684 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 29693 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 29710 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 29713 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 29719 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 29728 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 29738 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 29749 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29774 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29778 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29785 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29806 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29807 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29821 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29827 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29833 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29848 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29952 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29959 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 29987 | 4 | — | 0440-everyday-calculations.js |
| readBox | 29993 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 30002 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 30009 | 4 | — | 0440-everyday-calculations.js |
| monthsOf | 30016 | 1 | — | 0440-everyday-calculations.js |
| decOf | 30022 | 3 | — | 0440-everyday-calculations.js |
| decShown | 30027 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 30032 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 30033 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 30034 | 7 | — | 0440-everyday-calculations.js |
| numBox | 30043 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 30048 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 30059 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 30066 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 30090 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 30093 | 12 | — | 0440-everyday-calculations.js |
| notNumber | 30107 | 1 | — | 0440-everyday-calculations.js |
| oddBox | 30108 | 4 | — | 0440-everyday-calculations.js |
| toolSaved | 30117 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 30148 | 1 | — | 0440-everyday-calculations.js |
| taxRates | 30158 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 30163 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 30166 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 30169 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 30173 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 30184 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 30203 | 238 | — | 0440-everyday-calculations.js |
| showTable | 30443 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 30460 | 1 | — | 0440-everyday-calculations.js |
| csvText | 30462 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 30470 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 30474 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 30481 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 30490 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 30497 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 30504 | 14 | — | 0440-everyday-calculations.js |
| ROUNDING | 30527 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 30528 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 30532 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 30544 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 30558 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 30620 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 30653 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 30740 | 13 | — | 0440-everyday-calculations.js |
| moneyExamples | 30757 | 4 | — | 0440-everyday-calculations.js |
| amountSaid | 30762 | 6 | — | 0440-everyday-calculations.js |
| openSplitTool | 30768 | 33 | — | 0440-everyday-calculations.js |
| fxOf | 30806 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 30808 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30810 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30813 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30820 | 1 | — | 0440-everyday-calculations.js |
| grown | 30823 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30825 | 77 | — | 0440-everyday-calculations.js |
| yearLabel | 30905 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30907 | 34 | — | 0440-everyday-calculations.js |
| investLine | 30947 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 30954 | 1 | — | 0445-everyday-calculations-2.js |
| money | 30956 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 30957 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 30959 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 30959 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 30961 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 30963 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 30966 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 30970 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 30970 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 30972 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 30973 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 30974 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 30976 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 30978 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 30991 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 30995 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 30996 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 31000 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 31059 | 12 | — | 0445-everyday-calculations-2.js |
| buyLines | 31071 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 31081 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 31179 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 31253 | 49 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 31304 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 31381 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 31425 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 31435 | 58 | — | 0445-everyday-calculations-2.js |
| eraOf | 31497 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 31504 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 31506 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 31526 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 31527 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 31528 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 31530 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 31533 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 31534 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 31580 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 31595 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 31599 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 31605 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 31611 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 31658 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 31674 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 31676 | 5 | — | 0460-statistics-1.js |
| statNum | 31682 | 12 | — | 0460-statistics-1.js |
| statNumAll | 31697 | 5 | — | 0460-statistics-1.js |
| statVal | 31706 | 4 | — | 0460-statistics-1.js |
| statPlain | 31718 | 3 | — | 0460-statistics-1.js |
| statTextTo | 31729 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 31741 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 31753 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 31766 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 31773 | 4 | — | 0460-statistics-1.js |
| statMedian | 31783 | 1 | — | 0460-statistics-1.js |
| statSum | 31787 | 5 | — | 0460-statistics-1.js |
| statDevs | 31794 | 4 | — | 0460-statistics-1.js |
| statOne | 31799 | 17 | — | 0460-statistics-1.js |
| allSame | 31819 | 1 | — | 0460-statistics-1.js |
| statLine | 31822 | 17 | — | 0460-statistics-1.js |
| statR2 | 31842 | 9 | — | 0460-statistics-1.js |
| statModels | 31852 | 112 | — | 0460-statistics-1.js |
| NOTE_EX | 31977 | 5 | — | 0460-statistics-1.js |
| noteAmount | 31991 | 1 | — | 0460-statistics-1.js |
| notePut | 31992 | 1 | — | 0460-statistics-1.js |
| noteSum | 31993 | 1 | — | 0460-statistics-1.js |
| cellPut | 31996 | 1 | — | 0460-statistics-1.js |
| cellSum | 31997 | 1 | — | 0460-statistics-1.js |
| noteExpand | 31998 | 21 | — | 0460-statistics-1.js |
| slipKey | 32047 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 32049 | 155 | — | 0460-statistics-1.js |
| importDecode | 32221 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 32239 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 32260 | 7 | — | 0460-statistics-1.js |
| importParse | 32268 | 33 | — | 0460-statistics-1.js |
| importFailText | 32301 | 12 | — | 0460-statistics-1.js |
| messageSheet | 32315 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 32330 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 32406 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 32430 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 32436 | 2 | — | 0460-statistics-1.js |
| noteWord | 32440 | 1 | — | 0460-statistics-1.js |
| noteUses | 32442 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 32456 | 708 | statImport | 0460-statistics-1.js |
| statLgamma | 33169 | 9 | — | 0470-statistics-2.js |
| DISTS | 33179 | 7 | — | 0470-statistics-2.js |
| distCheck | 33188 | 7 | — | 0470-statistics-2.js |
| distPdf | 33196 | 14 | — | 0470-statistics-2.js |
| distMoments | 33231 | 7 | — | 0470-statistics-2.js |
| distRange | 33238 | 8 | — | 0470-statistics-2.js |
| distExpr | 33252 | 14 | — | 0470-statistics-2.js |
| chisqQuantile | 33267 | 12 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 33287 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 33330 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 33358 | 15 | — | 0470-statistics-2.js |
| niceTicks | 33374 | 8 | — | 0470-statistics-2.js |
| tickNum | 33382 | 1 | — | 0470-statistics-2.js |
| binStep | 33386 | 10 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 33397 | 1 | — | 0470-statistics-2.js |
| fitLocked | 33399 | 1 | — | 0470-statistics-2.js |
| statsNow | 33405 | 1 | — | 0470-statistics-2.js |
| statsWith | 33412 | 7 | — | 0470-statistics-2.js |
| statOneDec | 33424 | 20 | — | 0470-statistics-2.js |
| statSqrt | 33447 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 33461 | 752 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 34217 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 34223 | 5 | — | 0470-statistics-2.js |
| unitKind | 34241 | 1 | — | 0470-statistics-2.js |
| convUnits | 34244 | 1 | — | 0470-statistics-2.js |
| unitShort | 34246 | 1 | — | 0470-statistics-2.js |
| unitName | 34248 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 34250 | 1 | — | 0470-statistics-2.js |
| unitKindName | 34251 | 1 | — | 0470-statistics-2.js |
| unitGroup | 34253 | 1 | — | 0470-statistics-2.js |
| unitBeside | 34255 | 4 | — | 0470-statistics-2.js |
| plainText | 34265 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 34267 | 6 | — | 0470-statistics-2.js |
| currencySign | 34274 | 6 | — | 0470-statistics-2.js |
| currencyOtherSigns | 34281 | 5 | — | 0470-statistics-2.js |
| unitFlag | 34287 | 1 | — | 0470-statistics-2.js |
| usualUnits | 34289 | 2 | — | 0470-statistics-2.js |
| lastUnits | 34292 | 1 | — | 0470-statistics-2.js |
| unitParts | 34294 | 13 | — | 0470-statistics-2.js |
| unitWords | 34308 | 1 | — | 0470-statistics-2.js |
| unitFind | 34310 | 21 | — | 0470-statistics-2.js |
| pickUnit | 34332 | 33 | — | 0470-statistics-2.js |
| openConverter | 34367 | 5 | — | 0470-statistics-2.js |
| convertPane | 34379 | 6 | — | 0470-statistics-2.js |
| buildConverter | 34386 | 260 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolMatches | 34850 | 7 | — | 0480-tools-1.js |
| toolTexts | 34862 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 34875 | 1 | — | 0480-tools-1.js |
| loadIT0 | 34884 | 4 | — | 0480-tools-1.js |
| toolMoment | 34893 | 1 | — | 0480-tools-1.js |
| toolCopy | 34894 | 1 | — | 0480-tools-1.js |
| toolKeep | 34895 | 1 | — | 0480-tools-1.js |
| toolMemo | 34897 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 34898 | 1 | — | 0480-tools-1.js |
| itApi | 34899 | 8 | — | 0480-tools-1.js |
| loadCAD | 34908 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 34914 | 4 | — | 0480-tools-1.js |
| cadApi | 34918 | 12 | — | 0480-tools-1.js |
| openCAD | 34930 | 4 | — | 0480-tools-1.js |
| pickCad | 34936 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 34961 | 8 | — | 0480-tools-1.js |
| cadArrived | 34969 | 26 | — | 0480-tools-1.js |
| loadAR | 34996 | 1 | — | 0480-tools-1.js |
| loadAR0 | 34999 | 4 | — | 0480-tools-1.js |
| arApi | 35005 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 35012 | 3 | — | 0480-tools-1.js |
| loadTech | 35018 | 4 | — | 0480-tools-1.js |
| jsonOf | 35022 | 1 | — | 0480-tools-1.js |
| techApi | 35023 | 23 | — | 0480-tools-1.js |
| openTech | 35046 | 3 | — | 0480-tools-1.js |
| openToolLine | 35050 | 1 | — | 0480-tools-1.js |
| itKindOf | 35055 | 17 | — | 0480-tools-1.js |
| itWork | 35072 | 4 | — | 0480-tools-1.js |
| itPreview | 35077 | 8 | — | 0480-tools-1.js |
| itCommit | 35086 | 13 | — | 0480-tools-1.js |
| updateItBand | 35102 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 35118 | 3 | — | 0480-tools-1.js |
| useTool | 35121 | 12 | — | 0480-tools-1.js |
| toolRow | 35133 | 5 | — | 0480-tools-1.js |
| openTools | 35139 | 61 | — | 0480-tools-1.js |
| PH_CATS | 35209 | 2 | — | 0480-tools-1.js |
| PV | 35212 | 23 | — | 0480-tools-1.js |
| PHYS | 35237 | 146 | — | 0480-tools-1.js |
| typedSig | 35385 | 8 | — | 0480-tools-1.js |
| sigRound | 35397 | 17 | — | 0480-tools-1.js |
| unitShow | 35415 | 1 | — | 0480-tools-1.js |
| supNum | 35416 | 1 | — | 0480-tools-1.js |
| unitDim | 35419 | 8 | — | 0480-tools-1.js |
| closedExpr | 35430 | 1 | — | 0480-tools-1.js |
| physValue | 35431 | 16 | — | 0480-tools-1.js |
| physParse | 35448 | 6 | — | 0480-tools-1.js |
| physAsk | 35467 | 1 | — | 0480-tools-1.js |
| physGate | 35469 | 25 | — | 0480-tools-1.js |
| physSolve | 35494 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 35546 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 35743 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 35744 | 1 | — | 0480-tools-1.js |
| prRng | 35747 | 5 | — | 0480-tools-1.js |
| prGcd | 35752 | 1 | — | 0480-tools-1.js |
| prQ | 35753 | 1 | — | 0480-tools-1.js |
| prQtext | 35754 | 1 | — | 0480-tools-1.js |
| prPoly | 35757 | 9 | — | 0480-tools-1.js |
| prMake | 35767 | 75 | — | 0480-tools-1.js |
| prSteps | 35843 | 1 | — | 0480-tools-1.js |
| prAsk | 35844 | 6 | — | 0480-tools-1.js |
| prAnswer | 35851 | 8 | — | 0480-tools-1.js |
| prParts | 35860 | 7 | — | 0480-tools-1.js |
| prJudge | 35868 | 23 | — | 0480-tools-1.js |
| prHint | 35892 | 11 | — | 0480-tools-1.js |
| prRedo | 35903 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 35904 | 1 | — | 0480-tools-1.js |
| prRedoDel | 35905 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 35909 | 2 | — | 0480-tools-1.js |
| prIsIT | 35911 | 1 | — | 0480-tools-1.js |
| prSub | 35912 | 1 | — | 0480-tools-1.js |
| prGroup4 | 35913 | 1 | — | 0480-tools-1.js |
| prMakeIT | 35914 | 76 | — | 0480-tools-1.js |
| prAskIT | 35990 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 36016 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 36028 | 18 | — | 0480-tools-1.js |
| prHintIT | 36047 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 36075 | 32 | — | 0480-tools-1.js |
| itGoName | 36223 | 6 | — | 0490-tools-2.js |
| itGo | 36229 | 4 | — | 0490-tools-2.js |
| itIndexInto | 36234 | 23 | — | 0490-tools-2.js |
| openITIndex | 36257 | 12 | — | 0490-tools-2.js |
| prPrintPage | 36271 | 13 | — | 0490-tools-2.js |
| prPrint | 36284 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 36294 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 36404 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 36488 | 1 | — | 0490-tools-2.js |
| cardOf | 36497 | 1 | — | 0490-tools-2.js |
| levelName | 36498 | 1 | — | 0490-tools-2.js |
| openLearn | 36499 | 31 | — | 0490-tools-2.js |
| cardGraph | 36531 | 37 | — | 0490-tools-2.js |
| cardExample | 36572 | 18 | — | 0490-tools-2.js |
| cardSection | 36590 | 1 | — | 0490-tools-2.js |
| symLearned | 36607 | 1 | — | 0490-tools-2.js |
| symDictInto | 36608 | 25 | — | 0490-tools-2.js |
| symExample | 36637 | 7 | — | 0490-tools-2.js |
| symSlider | 36645 | 28 | — | 0490-tools-2.js |
| openSymCard | 36674 | 25 | — | 0490-tools-2.js |
| openSymPractice | 36701 | 33 | — | 0490-tools-2.js |
| openCard | 36735 | 35 | — | 0490-tools-2.js |
| autoArgs | 36771 | 1 | — | 0490-tools-2.js |
| openAutoCard | 36772 | 27 | — | 0490-tools-2.js |
| keyWhere | 36803 | 8 | — | 0490-tools-2.js |
| howShown | 36811 | 1 | — | 0490-tools-2.js |
| howGo | 36812 | 1 | — | 0490-tools-2.js |
| howRow | 36813 | 9 | — | 0490-tools-2.js |
| cardForLine | 36823 | 24 | — | 0490-tools-2.js |
| cardKeys | 36848 | 1 | — | 0490-tools-2.js |
| cardHow | 36853 | 7 | — | 0490-tools-2.js |
| lsE | 36861 | 1 | — | 0490-tools-2.js |
| lsS | 36862 | 1 | — | 0490-tools-2.js |
| ownText | 36864 | 1 | — | 0490-tools-2.js |
| lessonFill | 36875 | 10 | — | 0490-tools-2.js |
| prHow | 36887 | 1 | — | 0490-tools-2.js |
| unitSheet | 36890 | 10 | — | 0490-tools-2.js |
| newestLine | 36903 | 1 | — | 0490-tools-2.js |
| openToolId | 36904 | 1 | — | 0490-tools-2.js |
| open3dTry | 36906 | 7 | — | 0490-tools-2.js |
| needLine | 36913 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 36914 | 36 | — | 0490-tools-2.js |
| openAppCard | 36950 | 9 | — | 0490-tools-2.js |
| ownFormulas | 36969 | 4 | — | 0490-tools-2.js |
| openAreaTool | 36974 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 36982 | 7 | — | 0490-tools-2.js |
| TYPED_FORMS | 36992 | 22 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 37026 | 8 | — | 0500-lists.js |
| openLists | 37034 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 37058 | 2 | — | 0510-result-actions.js |
| copyActs | 37060 | 1 | — | 0510-result-actions.js |
| valueSheet | 37061 | 6 | — | 0510-result-actions.js |
| resultSheet | 37075 | 11 | — | 0510-result-actions.js |
| shownToEngine | 37088 | 7 | — | 0510-result-actions.js |
| keepResult | 37103 | 8 | — | 0510-result-actions.js |
| keepResultLine | 37113 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 37293 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 37501 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 37543 | 1 | — | 0520-settings.js |
| updateChips | 37544 | 12 | — | 0520-settings.js |
| fitBar | 37564 | 6 | — | 0520-settings.js |
| fitEntry | 37589 | 33 | — | 0520-settings.js |
| fieldInSight | 37624 | 6 | — | 0520-settings.js |
| setPrecisionNow | 37634 | 10 | — | 0520-settings.js |
| precisionOther | 37645 | 6 | — | 0520-settings.js |
| cycle | 37651 | 7 | — | 0520-settings.js |
| quickNow | 37662 | 1 | — | 0520-settings.js |
| quickSheet | 37663 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 37685 | 6 | — | 0520-settings.js |
| saveSettings | 37696 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 37714 | 5 | — | 0530-about.js |
| shareApp | 37720 | 6 | — | 0530-about.js |
| sendFeedback | 37728 | 9 | — | 0530-about.js |
| openAbout | 37737 | 53 | — | 0530-about.js |
| loadLicenses | 37791 | 10 | — | 0530-about.js |
| openLicenses | 37801 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 37830 | 1 | — | 0540-pro.js |
| proPrompt | 37836 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 37873 | 5 | — | 0540-pro.js |
| openTerms | 37881 | 1 | — | 0540-pro.js |
| cautionLine | 37887 | 4 | — | 0540-pro.js |
| joinSentences | 37892 | 4 | — | 0540-pro.js |
| PRO_FIXED | 37897 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 37909 | 1 | — | 0540-pro.js |
| PRO_LINE | 37911 | 24 | — | 0540-pro.js |
| PRO_INFO | 37936 | 32 | — | 0540-pro.js |
| proFeatures | 37972 | 7 | — | 0540-pro.js |
| proIco | 38002 | 6 | — | 0540-pro.js |
| freeFeatures | 38009 | 6 | — | 0540-pro.js |
| openPro | 38015 | 7 | — | 0540-pro.js |
| proStrip | 38026 | 18 | — | 0540-pro.js |
| fillPro | 38044 | 78 | — | 0540-pro.js |
| buyPro | 38122 | 4 | — | 0540-pro.js |
| restorePro | 38126 | 5 | — | 0540-pro.js |
| proChanged | 38132 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 38148 | 30 | — | 0550-export.js |
| plainNumber | 38183 | 4 | — | 0550-export.js |
| clearHistImport | 38195 | 4 | histImport | 0550-export.js |
| importHistory | 38199 | 6 | histImport | 0550-export.js |
| csvContext | 38220 | 6 | — | 0550-export.js |
| readContext | 38226 | 13 | — | 0550-export.js |
| mapSnapshot | 38239 | 1 | — | 0550-export.js |
| fitFormOk | 38244 | 1 | — | 0550-export.js |
| histArith | 38245 | 1 | — | 0550-export.js |
| histValueOk | 38246 | 1 | — | 0550-export.js |
| saysExact | 38249 | 1 | — | 0550-export.js |
| keptValueOk | 38250 | 1 | — | 0550-export.js |
| histDec | 38258 | 1 | — | 0550-export.js |
| histStale | 38269 | 1 | — | 0550-export.js |
| histOwn | 38271 | 1 | — | 0550-export.js |
| histKindCell | 38272 | 1 | — | 0550-export.js |
| histValueCell | 38280 | 1 | — | 0550-export.js |
| histSolFits | 38283 | 9 | — | 0550-export.js |
| histValueFits | 38295 | 21 | — | 0550-export.js |
| histToolFromFile | 38320 | 15 | — | 0550-export.js |
| exprForm | 38339 | 1 | — | 0550-export.js |
| histKeyExpr | 38340 | 1 | — | 0550-export.js |
| histFromComma | 38342 | 7 | — | 0550-export.js |
| histFromFile | 38353 | 6 | — | 0550-export.js |
| histExprFromFile | 38362 | 4 | — | 0550-export.js |
| histMinute | 38368 | 1 | — | 0550-export.js |
| histFileSame | 38381 | 23 | — | 0550-export.js |
| histAnswerKey | 38407 | 6 | — | 0550-export.js |
| histSameLine | 38416 | 2 | — | 0550-export.js |
| renumberRead | 38422 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 38437 | 6 | — | 0550-export.js |
| parseHistoryFile | 38444 | 102 | — | 0550-export.js |
| histCsvKey | 38571 | 1 | — | 0550-export.js |
| readHistoryFile | 38580 | 85 | histPinned | 0550-export.js |
| historyFileText | 38669 | 1 | — | 0550-export.js |
| exportHistory | 38672 | 18 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 38696 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 38701 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 38709 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 38719 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 38725 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 38734 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 38752 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 38782 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 38805 | 7 | — | 0560-quick-ways-into-the.js |
| saveText | 38817 | 11 | savingWhat | 0560-quick-ways-into-the.js |
| fileSaved | 38828 | 15 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 38869 | 7 | — | 0570-back-pause.js |
| resetKeys | 38880 | 5 | — | 0570-back-pause.js |
| resetSheet | 38885 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 38910 | 12 | — | 0570-back-pause.js |
| undoReady | 38924 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 38928 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 38930 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 38933 | 7 | — | 0570-back-pause.js |
| resetAll | 38940 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 38970 | 5 | — | 0570-back-pause.js |
| putBackDefs | 38979 | 23 | — | 0570-back-pause.js |
| defsOf | 39002 | 1 | — | 0570-back-pause.js |
| namesGone | 39004 | 10 | — | 0570-back-pause.js |
| putBackLater | 39017 | 7 | — | 0570-back-pause.js |
| lostSheet | 39026 | 10 | — | 0570-back-pause.js |
| resetUndo | 39036 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 39097 | 7 | — | 0570-back-pause.js |
| backupPartOf | 39106 | 4 | — | 0570-back-pause.js |
| plainObj | 39110 | 1 | — | 0570-back-pause.js |
| keptInner | 39112 | 1 | — | 0570-back-pause.js |
| nameOk | 39114 | 1 | — | 0570-back-pause.js |
| textOk | 39115 | 1 | — | 0570-back-pause.js |
| defVarOk | 39116 | 1 | — | 0570-back-pause.js |
| defFuncOk | 39117 | 1 | — | 0570-back-pause.js |
| symIdsOk | 39120 | 2 | — | 0570-back-pause.js |
| backupValue | 39123 | 57 | — | 0570-back-pause.js |
| backupCheck | 39183 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 39232 | 4 | — | 0570-back-pause.js |
| utf8Size | 39257 | 10 | — | 0570-back-pause.js |
| megabytes | 39267 | 1 | — | 0570-back-pause.js |
| groupedInt | 39268 | 1 | — | 0570-back-pause.js |
| backupOver | 39270 | 35 | — | 0570-back-pause.js |
| backupData | 39306 | 24 | — | 0570-back-pause.js |
| backupExport | 39330 | 31 | — | 0570-back-pause.js |
| backupSaved | 39362 | 12 | — | 0570-back-pause.js |
| backupImportPick | 39376 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 39394 | 13 | — | 0570-back-pause.js |
| backupArrived | 39408 | 7 | — | 0570-back-pause.js |
| backupSheet | 39416 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 39446 | 1 | — | 0570-back-pause.js |
| defineEach | 39448 | 13 | — | 0570-back-pause.js |
| backupApply | 39461 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 39512 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 39513 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 39546 | 3 | — | 0580-boot.js |
| activeSkin | 39549 | 1 | — | 0580-boot.js |
| skinFace | 39551 | 6 | — | 0580-boot.js |
| openSettingAt | 39558 | 8 | — | 0580-boot.js |
| openThemes | 39567 | 5 | — | 0580-boot.js |
| closeSkinTip | 39577 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 39578 | 21 | skinTip | 0580-boot.js |
| tellBars | 39602 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 39612 | 7 | — | 0580-boot.js |
| addKeyHint | 39620 | 4 | — | 0580-boot.js |
| syncKeyHints | 39624 | 6 | — | 0580-boot.js |
| fitKeyHints | 39632 | 13 | — | 0580-boot.js |
| applyTheme | 39646 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 39677 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 39702 | 18 | — | 0580-boot.js |
| chooseLanguage | 39723 | 5 | — | 0580-boot.js |
| langAutoLabel | 39729 | 5 | — | 0580-boot.js |
| langAutoNote | 39734 | 1 | — | 0580-boot.js |
| setLanguage | 39735 | 27 | — | 0580-boot.js |
| laterScript | 39791 | 23 | — | 0580-boot.js |
| holdTaps | 39816 | 18 | — | 0580-boot.js |
| readKatex | 39835 | 19 | — | 0580-boot.js |
| wordsMoved | 39858 | 7 | — | 0580-boot.js |
| afterStart | 39865 | 1 | — | 0580-boot.js |
| boot | 39866 | 37 | — | 0580-boot.js |
| startEngine | 39905 | 1 | engineTry | 0580-boot.js |
| tryEngine | 39907 | 47 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
| bootInTwo | 39954 | 7 | — | 0580-boot.js |
