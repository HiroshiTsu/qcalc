# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 40,218、ページの関数の一番上の関数 1,843、共有の変数（let）118。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 25154 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 33667 | 752 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 32662 | 708 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 26589 | 534 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5990 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 34592 | 260 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| simpleTool | 30284 | 252 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| modelOverlay | 24898 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 28044 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| openPlot | 15178 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 37524 | 209 | settings | 0520-settings.js |
| curveSolidShape | 18604 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 27259 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23983 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9988 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 21287 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 35752 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22976 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 22059 | 172 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18827 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 12533 | 161 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| liquidMesh | 23775 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 32255 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 28491 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 19391 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 35443 | 146 | tools | 0480-tools-1.js |
| revShells | 18083 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 18347 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5288 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15898 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12703 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| editTarget | 2919 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| histPinned | 1959 | 7 | 9 | addToolLine, commitWork, keepResultLine, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| histNo | 1780 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11729 | 39 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1966 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2477 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 28672 | 5 | 3 | autoUpdateRates, openRates, tryEngine |
| olderLeft | 9113 | 4 | 3 | commitWork, drawOlder, renderHistory |
| selLast | 28815 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 32534 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1963 | 63 | 2 | keepLine, releaseKept |
| histSel | 1940 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1968 | 8 | 2 | liveCell, liveCellOff |
| page | 2244 | 8 | 2 | setPage, settingsChanged |
| sugData | 13894 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1942 | 5 | 2 | memAdd, memOp |
| backupTip | 39741 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1940 | 4 | 2 | closeNews, showNews |
| fromBand | 1969 | 4 | 2 | hideFromBand, showFromBand |
| committing | 5912 | 4 | 2 | commit, commitWork |
| stopping | 5912 | 4 | 2 | commit, commitWork |
| ansLater | 584 | 3 | 2 | ansAgain, ansBack |
| skinTip | 39806 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 352 | 2 | 2 | hideToast, toast |
| liveComposing | 1968 | 2 | 2 | liveCell, liveCellOff |
| refitT | 968 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 1054 | 1 | 2 | openSettings, saveSettings |
| previewAgain | 3729 | 1 | 2 | runPreview, stopPreview |
| commitWaiting | 5912 | 1 | 2 | commitWork, tryEngine |
| nextOpts | 13215 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13894 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 38424 | 1 | 2 | clearHistImport, importHistory |
| savingWhat | 39046 | 1 | 2 | fileSaved, saveText |
| S | 1017 | 80 | 1 | openSettings |
| NF | 1086 | 46 | 1 | applyNumFmt |
| commaMode | 1086 | 32 | 1 | applyNumFmt |
| engineReady | 3729 | 13 | 1 | tryEngine |
| ansNos | 1798 | 10 | 1 | setAnsNos |
| PRO | 1338 | 6 | 1 | proChanged |
| dualKeys | 2477 | 6 | 1 | applyDualKeys |
| rpnKeys | 2432 | 5 | 1 | buildKeypad |
| digitsSeen | 29693 | 4 | 1 | digitsMark |
| histQuery | 1940 | 3 | 1 | closeHistSearch |
| histReveal | 1972 | 3 | 1 | revealHistLine |
| histTouching | 1982 | 3 | 1 | histTouchEnd |
| pinch | 2093 | 3 | 1 | bindPinch |
| engineName | 37936 | 3 | 1 | tryEngine |
| ansFromPage | 594 | 2 | 1 | setAnsFromPage |
| progEl | 2591 | 2 | 1 | progBand |
| rpnEl | 2791 | 2 | 1 | rpnPaint |
| previewTimer | 3729 | 2 | 1 | exprChanged |
| busyTimer | 5912 | 2 | 1 | commitWork |
| flashTimer | 6283 | 2 | 1 | flashRecorded |
| iRad | 16313 | 2 | 1 | computeCurveSolid |
| engineError | 37936 | 2 | 1 | tryEngine |
| heldTimer | 383 | 1 | 1 | heldNote |
| fitScales | 968 | 1 | 1 | applyTextSize |
| tapRef | 1966 | 1 | 1 | insertResult |
| liveRes | 1967 | 1 | 1 | showPreview |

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
| textMax | 946 | 1 | — | 0040-settings.js |
| clampText | 947 | 1 | — | 0040-settings.js |
| textFactor | 948 | 1 | — | 0040-settings.js |
| textScale | 949 | 1 | — | 0040-settings.js |
| histScale | 950 | 1 | — | 0040-settings.js |
| wrapMode | 958 | 1 | — | 0040-settings.js |
| wrapChars | 959 | 1 | — | 0040-settings.js |
| applyWrap | 960 | 5 | — | 0040-settings.js |
| applyTextSize | 969 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 985 | 5 | refitT | 0040-settings.js |
| setTextFactor | 992 | 8 | — | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 1068 | 4 | — | 0050-number-format.js |
| localeFormat | 1075 | 11 | — | 0050-number-format.js |
| groupLike | 1093 | 14 | — | 0050-number-format.js |
| applyNumFmt | 1108 | 6 | NF, commaMode | 0050-number-format.js |
| mapSeps | 1150 | 14 | — | 0050-number-format.js |
| isDigit | 1164 | 1 | — | 0050-number-format.js |
| dotInComma | 1166 | 1 | — | 0050-number-format.js |
| ungroupDots | 1172 | 5 | — | 0050-number-format.js |
| unApart | 1180 | 1 | — | 0050-number-format.js |
| toInternal | 1181 | 12 | — | 0050-number-format.js |
| basedPoint | 1194 | 1 | — | 0050-number-format.js |
| toDisplay | 1199 | 1 | — | 0050-number-format.js |
| answerDisplay | 1201 | 1 | — | 0050-number-format.js |
| withSigns | 1202 | 7 | — | 0050-number-format.js |
| displayed | 1209 | 8 | — | 0050-number-format.js |
| mathSource | 1234 | 13 | — | 0050-number-format.js |
| commaMath | 1248 | 17 | — | 0050-number-format.js |
| decSign | 1266 | 1 | — | 0050-number-format.js |
| digitSpaces | 1269 | 1 | — | 0050-number-format.js |
| barsProblem | 1273 | 5 | — | 0050-number-format.js |
| givenExpr | 1280 | 4 | — | 0050-number-format.js |
| formatProblem | 1285 | 41 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1339 | 8 | — | 0060-pro.js |
| proOffered | 1347 | 1 | — | 0060-pro.js |
| hasPro | 1348 | 1 | — | 0060-pro.js |
| proGate | 1419 | 6 | — | 0060-pro.js |
| maxPrecision | 1425 | 1 | — | 0060-pro.js |
| try3dLeft | 1435 | 4 | — | 0060-pro.js |
| can3d | 1439 | 1 | — | 0060-pro.js |
| may3d | 1441 | 1 | — | 0060-pro.js |
| open3dOk | 1443 | 6 | — | 0060-pro.js |
| startTry3d | 1449 | 6 | — | 0060-pro.js |
| endTry3d | 1456 | 7 | — | 0060-pro.js |
| showTry3d | 1463 | 1 | — | 0060-pro.js |
| trycadLeft | 1468 | 1 | — | 0060-pro.js |
| trycadMark | 1472 | 1 | — | 0060-pro.js |
| trycadWasOn | 1473 | 1 | — | 0060-pro.js |
| cadOk | 1474 | 12 | — | 0060-pro.js |
| endTrycad | 1486 | 6 | — | 0060-pro.js |
| left3d | 1494 | 6 | — | 0060-pro.js |
| reviewApi | 1524 | 4 | — | 0060-pro.js |
| reviewRec | 1528 | 1 | — | 0060-pro.js |
| installTime | 1536 | 6 | — | 0060-pro.js |
| reviewWhy | 1543 | 22 | — | 0060-pro.js |
| reviewMoment | 1566 | 6 | — | 0060-pro.js |
| askReview | 1572 | 6 | — | 0060-pro.js |
| reviewNote | 1578 | 1 | — | 0060-pro.js |
| noteUse | 1584 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1589 | 9 | — | 0060-pro.js |
| reviewDone | 1599 | 7 | — | 0060-pro.js |
| decimalsOnly | 1613 | 1 | — | 0060-pro.js |
| withFraction | 1615 | 1 | — | 0060-pro.js |
| optsFor | 1616 | 4 | — | 0060-pro.js |
| addNotes | 1623 | 4 | — | 0060-pro.js |
| exactBeside | 1630 | 4 | — | 0060-pro.js |
| plainerForms | 1634 | 19 | — | 0060-pro.js |
| engineOpts | 1653 | 7 | — | 0060-pro.js |
| timeLimit | 1685 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1703 | 14 | — | 0070-history.js |
| histLineCheck | 1745 | 16 | — | 0070-history.js |
| validAnsNo | 1761 | 1 | — | 0070-history.js |
| histNoOf | 1779 | 1 | — | 0070-history.js |
| numberLines | 1782 | 6 | histNo | 0070-history.js |
| ansSkip | 1797 | 1 | — | 0070-history.js |
| setAnsNos | 1806 | 4 | ansNos | 0070-history.js |
| ansOf | 1812 | 13 | — | 0070-history.js |
| ansFollowHistory | 1827 | 9 | — | 0070-history.js |
| ansOfNow | 1837 | 7 | — | 0070-history.js |
| keepAsAns | 1846 | 15 | — | 0070-history.js |
| ansAgain | 1861 | 22 | ansLater | 0070-history.js |
| ansNowIndex | 1884 | 6 | — | 0070-history.js |
| ansNowAt | 1891 | 6 | — | 0070-history.js |
| toAsk | 1912 | 1 | — | 0070-history.js |
| askUses | 1913 | 16 | — | 0070-history.js |
| saveHistoryNow | 1930 | 1 | — | 0070-history.js |
| trimHistory | 1933 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1992 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1998 | 1 | — | 0080-elements-1.js |
| histUser | 1999 | 1 | — | 0080-elements-1.js |
| pinHistHere | 2000 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 2026 | 4 | histScrolled | 0080-elements-1.js |
| histTouchEnd | 2067 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 2073 | 5 | — | 0080-elements-1.js |
| pinchBusy | 2094 | 1 | — | 0080-elements-1.js |
| pinchApply | 2097 | 9 | — | 0080-elements-1.js |
| freezeLong | 2110 | 9 | — | 0080-elements-1.js |
| thawLong | 2119 | 1 | — | 0080-elements-1.js |
| bindPinch | 2120 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 2230 | 1 | — | 0080-elements-1.js |
| makeKey | 2269 | 50 | — | 0080-elements-1.js |
| bindPress | 2322 | 25 | — | 0080-elements-1.js |
| openVarPop | 2350 | 13 | — | 0080-elements-1.js |
| placeVarPop | 2363 | 6 | — | 0080-elements-1.js |
| closeVarPop | 2369 | 1 | — | 0080-elements-1.js |
| symPage | 2373 | 23 | — | 0080-elements-1.js |
| symFindKey | 2398 | 1 | — | 0080-elements-1.js |
| openSymFind | 2399 | 14 | — | 0080-elements-1.js |
| symFields | 2415 | 13 | — | 0080-elements-1.js |
| buildKeypad | 2433 | 40 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2479 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2502 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2503 | 12 | — | 0080-elements-1.js |
| setPage | 2515 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2528 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2541 | 9 | — | 0080-elements-1.js |
| progOn | 2561 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2562 | 4 | — | 0080-elements-1.js |
| progType | 2567 | 7 | — | 0080-elements-1.js |
| progInt | 2575 | 5 | — | 0080-elements-1.js |
| progParts | 2580 | 11 | — | 0080-elements-1.js |
| progBand | 2592 | 10 | progEl | 0080-elements-1.js |
| progSave | 2602 | 1 | — | 0080-elements-1.js |
| rpnClean | 2618 | 10 | — | 0080-elements-1.js |
| rpnItem | 2629 | 8 | — | 0080-elements-1.js |
| rpnLine | 2638 | 1 | — | 0080-elements-1.js |
| rpnFill | 2640 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2647 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2654 | 1 | — | 0080-elements-1.js |
| rpnSave | 2656 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2657 | 1 | — | 0080-elements-1.js |
| rpnKey | 2661 | 7 | — | 0080-elements-1.js |
| rpnArg | 2671 | 14 | — | 0080-elements-1.js |
| rpnWork | 2688 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2698 | 1 | — | 0080-elements-1.js |
| rpnTake | 2699 | 16 | — | 0080-elements-1.js |
| rpnOp | 2715 | 25 | — | 0080-elements-1.js |
| rpnEnter | 2740 | 11 | — | 0080-elements-1.js |
| rpnSwap | 2751 | 11 | — | 0080-elements-1.js |
| rpnDrop | 2762 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2768 | 7 | — | 0080-elements-1.js |
| rpnShown | 2779 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2792 | 29 | rpnEl | 0080-elements-1.js |
| fitRpn | 2821 | 1 | — | 0080-elements-1.js |
| openProgKeys | 2824 | 6 | — | 0080-elements-1.js |
| progRefresh | 2831 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2836 | 37 | — | 0080-elements-1.js |
| stepArrow | 2876 | 1 | — | 0080-elements-1.js |
| setExpr | 2911 | 5 | — | 0080-elements-1.js |
| nfOpts | 2920 | 1 | — | 0080-elements-1.js |
| tgt | 2924 | 1 | — | 0080-elements-1.js |
| boxed | 2924 | 1 | — | 0080-elements-1.js |
| targetChanged | 2927 | 1 | — | 0080-elements-1.js |
| boxSelected | 2929 | 1 | — | 0080-elements-1.js |
| stepOver | 2931 | 1 | — | 0080-elements-1.js |
| insert | 2932 | 41 | — | 0080-elements-1.js |
| naturalKey | 2978 | 17 | — | 0080-elements-1.js |
| naturalMove | 2997 | 11 | — | 0080-elements-1.js |
| mlOn | 3016 | 1 | — | 0080-elements-1.js |
| mlSetup | 3026 | 31 | — | 0080-elements-1.js |
| mlTakeFocus | 3057 | 1 | — | 0080-elements-1.js |
| mlDrawn | 3059 | 1 | — | 0080-elements-1.js |
| mlFromField | 3063 | 23 | — | 0080-elements-1.js |
| mlPlain | 3086 | 5 | — | 0080-elements-1.js |
| mlChanged | 3093 | 9 | — | 0080-elements-1.js |
| mlText | 3102 | 1 | — | 0080-elements-1.js |
| mlKeyboard | 3103 | 2 | — | 0080-elements-1.js |
| mlWords | 3106 | 5 | — | 0080-elements-1.js |
| mlInsert | 3112 | 15 | — | 0080-elements-1.js |
| mlAction | 3128 | 8 | — | 0080-elements-1.js |
| action | 3136 | 90 | — | 0080-elements-1.js |
| toggleKeyboard | 3227 | 13 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3341 | 14 | — | 0080-elements-1.js |
| autosize | 3355 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3377 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3384 | 15 | — | 0080-elements-1.js |
| revealX | 3399 | 15 | — | 0080-elements-1.js |
| fitKeyTabs | 3422 | 24 | — | 0085-key-tabs-fit.js |
| lowScreen | 3461 | 1 | — | 0085-key-tabs-fit.js |
| fitLowKeys | 3462 | 19 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3498 | 1 | — | 0086-key-modes.js |
| kmParen | 3500 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3506 | 5 | — | 0086-key-modes.js |
| kmBuild | 3511 | 12 | — | 0086-key-modes.js |
| firstModes | 3532 | 5 | — | 0086-key-modes.js |
| kmTitle | 3545 | 1 | — | 0086-key-modes.js |
| kmChoose | 3546 | 5 | — | 0086-key-modes.js |
| kmSet | 3551 | 5 | — | 0086-key-modes.js |
| kmSync | 3557 | 24 | — | 0086-key-modes.js |
| kmLeave | 3582 | 1 | — | 0086-key-modes.js |
| focusExpr | 3583 | 11 | — | 0090-elements-2.js |
| normalizeJa | 3597 | 10 | — | 0090-elements-2.js |
| normalizeExpr | 3617 | 9 | — | 0090-elements-2.js |
| givenRead | 3633 | 61 | — | 0090-elements-2.js |
| stopped | 3695 | 1 | — | 0090-elements-2.js |
| partOnly | 3697 | 14 | — | 0090-elements-2.js |
| leftOver | 3712 | 4 | — | 0090-elements-2.js |
| normalizeField | 3719 | 7 | — | 0090-elements-2.js |
| draftNow | 3731 | 1 | — | 0090-elements-2.js |
| syncTyping | 3772 | 1 | — | 0090-elements-2.js |
| widthsNow | 3777 | 1 | — | 0090-elements-2.js |
| exprChanged | 3780 | 22 | previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3804 | 1 | — | 0090-elements-2.js |
| asRead | 3805 | 1 | — | 0090-elements-2.js |
| treeProblem | 3828 | 30 | — | 0090-elements-2.js |
| isOpen | 3859 | 1 | — | 0090-elements-2.js |
| updateMathView | 3863 | 32 | — | 0090-elements-2.js |
| sameAsNotation | 3896 | 9 | — | 0090-elements-2.js |
| mathMarks | 3908 | 9 | — | 0090-elements-2.js |
| naturalSource | 3923 | 8 | — | 0090-elements-2.js |
| revealAt | 3931 | 10 | — | 0090-elements-2.js |
| revealIn | 3942 | 5 | — | 0090-elements-2.js |
| inputNotes | 3993 | 72 | — | 0090-elements-2.js |
| withNotes | 4067 | 11 | — | 0090-elements-2.js |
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
| plainDecimal | 4378 | 1 | — | 0090-elements-2.js |
| resultLines | 4388 | 7 | — | 0090-elements-2.js |
| hasUnits | 4396 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4404 | 7 | — | 0090-elements-2.js |
| numberNodes | 4414 | 41 | — | 0090-elements-2.js |
| plainInto | 4456 | 14 | — | 0090-elements-2.js |
| groupText | 4476 | 14 | — | 0090-elements-2.js |
| mathWords | 4494 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4558 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4589 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4626 | 13 | — | 0090-elements-2.js |
| showResult | 4640 | 9 | — | 0090-elements-2.js |
| nearFit | 4649 | 12 | — | 0090-elements-2.js |
| showOnly | 4661 | 20 | — | 0090-elements-2.js |
| showReply | 4681 | 1 | — | 0090-elements-2.js |
| fitLines | 4684 | 37 | — | 0090-elements-2.js |
| isMathWord | 4724 | 1 | — | 0090-elements-2.js |
| mathResult | 4727 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4942 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4943 | 6 | — | 0090-elements-2.js |
| argName | 5029 | 8 | — | 0090-elements-2.js |
| argNames | 5037 | 1 | — | 0090-elements-2.js |
| kindText | 5038 | 7 | — | 0090-elements-2.js |
| lineMessage | 5048 | 1 | — | 0090-elements-2.js |
| localMessage | 5049 | 1 | — | 0090-elements-2.js |
| engineMessage | 5050 | 16 | — | 0090-elements-2.js |
| sayable | 5074 | 1 | — | 0090-elements-2.js |
| POLE | 5075 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 5076 | 1 | — | 0090-elements-2.js |
| typedCall | 5078 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 5082 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 5093 | 1 | — | 0100-giac-1.js |
| casKind | 5097 | 4 | — | 0100-giac-1.js |
| lateReply | 5101 | 1 | — | 0100-giac-1.js |
| casUnsolved | 5103 | 10 | — | 0100-giac-1.js |
| typedDecimal | 5116 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 5117 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 5127 | 7 | — | 0100-giac-1.js |
| casHint | 5135 | 13 | — | 0100-giac-1.js |
| casLoad | 5151 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 5155 | 9 | — | 0100-giac-1.js |
| casFailText | 5166 | 1 | — | 0100-giac-1.js |
| casPlain | 5173 | 1 | — | 0100-giac-1.js |
| casShownPlain | 5174 | 1 | — | 0100-giac-1.js |
| casPlainReply | 5179 | 6 | — | 0100-giac-1.js |
| casChecks | 5188 | 1 | — | 0100-giac-1.js |
| casSame | 5189 | 1 | — | 0100-giac-1.js |
| casClose | 5189 | 1 | — | 0100-giac-1.js |
| casBoolNum | 5190 | 1 | — | 0100-giac-1.js |
| casCheck | 5190 | 1 | — | 0100-giac-1.js |
| casPoleFail | 5197 | 26 | — | 0100-giac-1.js |
| casSidesFail | 5227 | 21 | — | 0100-giac-1.js |
| casAngled | 5253 | 1 | — | 0100-giac-1.js |
| giacPairExact | 5259 | 16 | — | 0100-giac-1.js |
| casSigned | 5278 | 9 | — | 0100-giac-1.js |
| casTry | 5288 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5436 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5459 | 65 | — | 0100-giac-1.js |
| whyNone | 5525 | 6 | — | 0100-giac-1.js |
| topArgs | 5532 | 10 | — | 0100-giac-1.js |
| orderNote | 5544 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5547 | 1 | — | 0100-giac-1.js |
| engineForm | 5548 | 1 | — | 0100-giac-1.js |
| exactAgain | 5559 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5570 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5608 | 15 | — | 0100-giac-1.js |
| quantityName | 5623 | 1 | — | 0100-giac-1.js |
| dimText | 5625 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5637 | 4 | — | 0100-giac-1.js |
| unitsNamed | 5647 | 11 | — | 0100-giac-1.js |
| targetOf | 5659 | 19 | — | 0100-giac-1.js |
| dimSum | 5679 | 1 | — | 0100-giac-1.js |
| powersOf | 5680 | 1 | — | 0100-giac-1.js |
| sourceOf | 5682 | 17 | — | 0100-giac-1.js |
| KIND_NAME | 5701 | 1 | — | 0100-giac-1.js |
| oneOfKinds | 5702 | 1 | — | 0100-giac-1.js |
| otherKind | 5703 | 1 | — | 0100-giac-1.js |
| nearKind | 5706 | 2 | — | 0100-giac-1.js |
| showUnitLine | 5764 | 25 | — | 0100-giac-1.js |
| showPreview | 5797 | 6 | liveRes | 0100-giac-1.js |
| squashExpr | 5807 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5808 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5809 | 39 | — | 0100-giac-1.js |
| inchHint | 5851 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5865 | 1 | — | 0100-giac-1.js |
| symbolNote | 5868 | 21 | — | 0100-giac-1.js |
| inNote | 5890 | 4 | — | 0100-giac-1.js |
| inchNote | 5894 | 10 | — | 0100-giac-1.js |
| cutMessage | 5905 | 6 | — | 0100-giac-1.js |
| STARTING | 5912 | 1 | — | 0100-giac-1.js |
| fieldEnd | 5927 | 1 | — | 0100-giac-1.js |
| fieldStep | 5928 | 1 | — | 0100-giac-1.js |
| later | 5929 | 1 | — | 0100-giac-1.js |
| waits | 5930 | 1 | — | 0100-giac-1.js |
| commit | 5951 | 17 | committing, stopping | 0100-giac-1.js |
| sayNote | 5970 | 5 | — | 0100-giac-1.js |
| unanswered | 5977 | 7 | — | 0100-giac-1.js |
| exactCame | 5987 | 3 | — | 0100-giac-1.js |
| commitWork | 5990 | 270 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 6275 | 1 | — | 0100-giac-1.js |
| keptStale | 6276 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 6280 | 1 | — | 0100-giac-1.js |
| flashRecorded | 6284 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 6295 | 11 | — | 0100-giac-1.js |
| keepLine | 6306 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 6347 | 20 | — | 0100-giac-1.js |
| releaseKept | 6369 | 32 | kept | 0100-giac-1.js |
| keptRoom | 6402 | 1 | — | 0100-giac-1.js |
| keptCut | 6409 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6460 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6485 | 15 | defCount | 0100-giac-1.js |
| saveArgs | 6518 | 16 | — | 0100-giac-1.js |
| definitionKept | 6536 | 23 | — | 0100-giac-1.js |
| definitionMade | 6559 | 11 | — | 0100-giac-1.js |
| setInput | 6570 | 13 | — | 0100-giac-1.js |
| hasAns | 6589 | 1 | — | 0110-giac-2.js |
| ansResolved | 6590 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6611 | 7 | — | 0110-giac-2.js |
| announce | 6643 | 7 | — | 0110-giac-2.js |
| formBoxes | 6673 | 1 | — | 0110-giac-2.js |
| cfRow | 6675 | 1 | — | 0110-giac-2.js |
| cfCol | 6676 | 1 | — | 0110-giac-2.js |
| cfOp | 6677 | 1 | — | 0110-giac-2.js |
| cfBig | 6678 | 1 | — | 0110-giac-2.js |
| cfT | 6679 | 1 | — | 0110-giac-2.js |
| cfLbl | 6680 | 1 | — | 0110-giac-2.js |
| textWidth | 6780 | 1 | — | 0110-giac-2.js |
| cfTeX | 6782 | 1 | — | 0110-giac-2.js |
| renderTeX | 6783 | 4 | — | 0110-giac-2.js |
| scanBox | 6791 | 11 | — | 0110-giac-2.js |
| boxText | 6803 | 5 | — | 0110-giac-2.js |
| asUnknown | 6811 | 5 | — | 0110-giac-2.js |
| formUnknown | 6819 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6821 | 9 | — | 0110-giac-2.js |
| formVar | 6831 | 5 | — | 0110-giac-2.js |
| formValue | 6836 | 10 | — | 0110-giac-2.js |
| eqNames | 6847 | 4 | — | 0110-giac-2.js |
| countEq | 6851 | 1 | — | 0110-giac-2.js |
| formProblems | 6853 | 36 | — | 0110-giac-2.js |
| formMissing | 6890 | 9 | — | 0110-giac-2.js |
| openForm | 6900 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 7023 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 7085 | 24 | — | 0110-giac-2.js |
| matrixLayout | 7109 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 7159 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 7163 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 7198 | 7 | — | 0110-giac-2.js |
| showCellPos | 7205 | 5 | — | 0110-giac-2.js |
| matrixExpr | 7210 | 27 | — | 0110-giac-2.js |
| equationsLayout | 7239 | 10 | — | 0110-giac-2.js |
| saveEqCells | 7249 | 1 | — | 0110-giac-2.js |
| buildEquations | 7250 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 7284 | 2 | — | 0110-giac-2.js |
| removeEquation | 7286 | 10 | — | 0110-giac-2.js |
| eqVarNames | 7297 | 6 | — | 0110-giac-2.js |
| eqSide | 7304 | 5 | — | 0110-giac-2.js |
| solveExpr | 7309 | 13 | — | 0110-giac-2.js |
| matrixProblem | 7323 | 4 | — | 0110-giac-2.js |
| closeForm | 7327 | 11 | editTarget | 0110-giac-2.js |
| formNext | 7339 | 4 | — | 0110-giac-2.js |
| focusBox | 7346 | 8 | editTarget | 0110-giac-2.js |
| formMove | 7355 | 11 | — | 0110-giac-2.js |
| formEnter | 7369 | 17 | — | 0110-giac-2.js |
| formChanged | 7386 | 68 | — | 0110-giac-2.js |
| revealResult | 7458 | 14 | — | 0110-giac-2.js |
| formInsert | 7473 | 16 | — | 0110-giac-2.js |
| formCalculate | 7489 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7522 | 8 | — | 0110-giac-2.js |
| formRestore | 7530 | 8 | — | 0110-giac-2.js |
| formRemember | 7539 | 19 | — | 0110-giac-2.js |
| keepDraft | 7561 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7566 | 5 | — | 0110-giac-2.js |
| formStep | 7572 | 14 | — | 0110-giac-2.js |
| formClear | 7586 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7597 | 23 | — | 0110-giac-2.js |
| matrixCells | 7621 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7631 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7644 | 8 | — | 0110-giac-2.js |
| tableIn | 7661 | 18 | — | 0110-giac-2.js |
| splitRow | 7679 | 1 | — | 0110-giac-2.js |
| pasteValue | 7695 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7703 | 10 | — | 0110-giac-2.js |
| pastedValues | 7714 | 7 | — | 0110-giac-2.js |
| pastedCells | 7722 | 8 | — | 0110-giac-2.js |
| pasteText | 7732 | 6 | — | 0110-giac-2.js |
| clipApi | 7741 | 1 | — | 0110-giac-2.js |
| clipShow | 7744 | 4 | — | 0110-giac-2.js |
| clipLook | 7748 | 8 | — | 0110-giac-2.js |
| clipPaste | 7756 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7769 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7838 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7847 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7876 | 27 | — | 0110-giac-2.js |
| parseBlock | 7904 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7918 | 21 | — | 0110-giac-2.js |
| formPaste | 7939 | 28 | — | 0110-giac-2.js |
| splitTop | 7969 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7980 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 8023 | 9 | — | 0110-giac-2.js |
| hasX | 8038 | 1 | — | 0110-giac-2.js |
| r6 | 8039 | 1 | — | 0110-giac-2.js |
| eqVars | 8040 | 4 | — | 0110-giac-2.js |
| formGraphable | 8044 | 19 | — | 0110-giac-2.js |
| resultNumbers | 8064 | 12 | — | 0110-giac-2.js |
| around | 8076 | 1 | — | 0110-giac-2.js |
| pairText | 8078 | 1 | — | 0110-giac-2.js |
| formGraph | 8079 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 8163 | 11 | — | 0120-giac-3.js |
| plotSystem | 8175 | 15 | — | 0120-giac-3.js |
| matrixRows | 8201 | 15 | — | 0120-giac-3.js |
| graphRoute | 8216 | 39 | — | 0120-giac-3.js |
| graphOf | 8255 | 23 | — | 0120-giac-3.js |
| graphLabel | 8279 | 2 | — | 0120-giac-3.js |
| plottable | 8286 | 3 | — | 0120-giac-3.js |
| lastNumberAt | 8298 | 4 | — | 0120-giac-3.js |
| lastNumRoom | 8315 | 5 | — | 0120-giac-3.js |
| updateNextBox | 8322 | 1 | — | 0120-giac-3.js |
| beforeClose | 8324 | 4 | — | 0120-giac-3.js |
| selectBox | 8330 | 17 | — | 0120-giac-3.js |
| firstPart | 8349 | 1 | — | 0120-giac-3.js |
| referenceParts | 8363 | 1 | — | 0120-giac-3.js |
| referenceText | 8364 | 1 | — | 0120-giac-3.js |
| replaceRefs | 8365 | 1 | — | 0120-giac-3.js |
| lineRefs | 8367 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 8368 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 8395 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8417 | 1 | — | 0120-giac-3.js |
| asValue | 8420 | 1 | — | 0120-giac-3.js |
| refsPut | 8422 | 23 | — | 0120-giac-3.js |
| putAns | 8451 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8462 | 1 | — | 0120-giac-3.js |
| isOwnName | 8473 | 1 | — | 0120-giac-3.js |
| ansApart | 8474 | 1 | — | 0120-giac-3.js |
| ansFixed | 8475 | 12 | — | 0120-giac-3.js |
| ansNot | 8487 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8502 | 1 | — | 0120-giac-3.js |
| hasConstant | 8535 | 4 | — | 0120-giac-3.js |
| madeFunction | 8540 | 1 | — | 0120-giac-3.js |
| rowValue | 8542 | 10 | — | 0120-giac-3.js |
| wrapValue | 8557 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8560 | 7 | — | 0120-giac-3.js |
| roundHowText | 8568 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8574 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8580 | 1 | — | 0120-giac-3.js |
| sureZeros | 8585 | 6 | — | 0120-giac-3.js |
| endsOf | 8592 | 4 | — | 0120-giac-3.js |
| endsOfEach | 8596 | 1 | — | 0120-giac-3.js |
| farFrom | 8598 | 8 | — | 0120-giac-3.js |
| halfUlp | 8607 | 1 | — | 0120-giac-3.js |
| keptValue | 8615 | 11 | — | 0120-giac-3.js |
| applyUnc | 8628 | 1 | — | 0120-giac-3.js |
| settlePM | 8633 | 1 | — | 0120-giac-3.js |
| settleUnc | 8638 | 24 | — | 0120-giac-3.js |
| pmRight | 8679 | 1 | — | 0120-giac-3.js |
| lossKind | 8680 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8695 | 1 | — | 0120-giac-3.js |
| lossFound | 8699 | 18 | — | 0120-giac-3.js |
| settleLoss | 8719 | 35 | — | 0120-giac-3.js |
| lossPreview | 8756 | 6 | — | 0120-giac-3.js |
| decParts | 8764 | 1 | — | 0120-giac-3.js |
| sigDigits | 8766 | 1 | — | 0120-giac-3.js |
| roundSig | 8768 | 1 | — | 0120-giac-3.js |
| decAgree | 8770 | 1 | — | 0120-giac-3.js |
| curPrecision | 8772 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8776 | 1 | — | 0120-giac-3.js |
| ansBack | 8792 | 9 | ansLater | 0120-giac-3.js |
| isSure | 8809 | 1 | — | 0120-giac-3.js |
| bigGet | 8815 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8818 | 1 | — | 0120-giac-3.js |
| bigTried | 8819 | 1 | — | 0120-giac-3.js |
| hpGet | 8820 | 1 | — | 0120-giac-3.js |
| selUnc | 8824 | 5 | — | 0120-giac-3.js |
| lineUsable | 8830 | 1 | — | 0120-giac-3.js |
| refApprox | 8832 | 7 | — | 0120-giac-3.js |
| refineRefs | 8843 | 36 | — | 0120-giac-3.js |
| askExact | 8889 | 8 | — | 0120-giac-3.js |
| askValue | 8897 | 14 | — | 0120-giac-3.js |
| sameAsShown | 8913 | 23 | — | 0120-giac-3.js |
| knowSure | 8938 | 26 | — | 0120-giac-3.js |
| sureRefs | 8965 | 6 | — | 0120-giac-3.js |
| lineAgain | 8976 | 1 | — | 0120-giac-3.js |
| ungrouped | 8977 | 1 | — | 0120-giac-3.js |
| bigExact | 8978 | 28 | — | 0120-giac-3.js |
| endsWithValue | 9019 | 11 | — | 0120-giac-3.js |
| startsWithValue | 9031 | 6 | — | 0120-giac-3.js |
| isFunctionName | 9037 | 4 | — | 0120-giac-3.js |
| insertResult | 9042 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 9080 | 9 | — | 0120-giac-3.js |
| dropTapMark | 9089 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 9091 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 9097 | 1 | — | 0120-giac-3.js |
| paintTapMark | 9098 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 9106 | 1 | — | 0120-giac-3.js |
| renderHistory | 9114 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 9153 | 6 | — | 0120-giac-3.js |
| drawOlder | 9159 | 16 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 9176 | 1 | — | 0120-giac-3.js |
| prettyExpr | 9180 | 12 | — | 0120-giac-3.js |
| seenExpr | 9193 | 1 | — | 0120-giac-3.js |
| historyItem | 9195 | 63 | — | 0120-giac-3.js |
| fitResultBox | 9260 | 21 | — | 0120-giac-3.js |
| fitMatrices | 9286 | 16 | — | 0120-giac-3.js |
| oneItems | 9309 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 9310 | 1 | — | 0120-giac-3.js |
| oneLineMay | 9311 | 11 | — | 0120-giac-3.js |
| oneLines | 9322 | 19 | — | 0120-giac-3.js |
| edgeFade | 9343 | 6 | — | 0120-giac-3.js |
| fadeSel | 9353 | 1 | — | 0120-giac-3.js |
| fadesIn | 9354 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 9367 | 9 | — | 0120-giac-3.js |
| bindLongPress | 9380 | 27 | — | 0120-giac-3.js |
| placeNumbers | 9414 | 16 | numQ | 0120-giac-3.js |
| lineFsMax | 9436 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9437 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9445 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9480 | 1 | — | 0120-giac-3.js |
| historyMenu | 9481 | 93 | — | 0120-giac-3.js |
| functionOfX | 9576 | 8 | — | 0130-next-steps-and-details-1.js |
| outerParens | 9585 | 5 | — | 0130-next-steps-and-details-1.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9600 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9659 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9669 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9681 | 15 | — | 0130-next-steps-and-details-1.js |
| runStep | 9696 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9701 | 12 | — | 0130-next-steps-and-details-1.js |
| formSays | 9714 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9716 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9729 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9732 | 14 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9753 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9759 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9760 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9767 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9797 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9798 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9802 | 19 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9821 | 110 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9940 | 41 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9988 | 189 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 10177 | 62 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 10240 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 10275 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 10296 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 11410 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11424 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11427 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11433 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11434 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11451 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11455 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11456 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11468 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11478 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11540 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11580 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11713 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11750 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11757 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11758 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11770 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11771 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11772 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11773 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11779 | 29 | histEdit | 0150-a-line-of-the.js |
| backToDraft | 11808 | 1 | — | 0150-a-line-of-the.js |
| markEditing | 11815 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11827 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11836 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11852 | 47 | — | 0150-a-line-of-the.js |
| liveCell | 11906 | 40 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11947 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11956 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11965 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11974 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11984 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 12000 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 12008 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 12014 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 12030 | 1 | — | 0150-a-line-of-the.js |
| endHistEdit | 12034 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 12046 | 1 | — | 0150-a-line-of-the.js |
| escRe | 12047 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 12049 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 12052 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 12058 | 12 | — | 0150-a-line-of-the.js |
| mayHide | 12074 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 12075 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 12077 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 12084 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 12105 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 12116 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 12127 | 19 | — | 0150-a-line-of-the.js |
| ownAns | 12150 | 9 | — | 0150-a-line-of-the.js |
| heldFor | 12160 | 6 | — | 0150-a-line-of-the.js |
| memValue | 12170 | 6 | — | 0150-a-line-of-the.js |
| memPut | 12177 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 12185 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 12186 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 12235 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 12239 | 12 | — | 0150-a-line-of-the.js |
| recalcNamed | 12251 | 45 | — | 0150-a-line-of-the.js |
| spreadAsked | 12305 | 7 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 12317 | 14 | — | 0150-a-line-of-the.js |
| defAbove | 12335 | 1 | — | 0150-a-line-of-the.js |
| namesOf | 12336 | 1 | — | 0150-a-line-of-the.js |
| usedInDef | 12337 | 1 | — | 0150-a-line-of-the.js |
| namesPast | 12337 | 1 | — | 0150-a-line-of-the.js |
| nameGone | 12337 | 1 | — | 0150-a-line-of-the.js |
| ownNames | 12341 | 11 | — | 0150-a-line-of-the.js |
| staleNote | 12352 | 1 | — | 0150-a-line-of-the.js |
| goneMessage | 12353 | 1 | — | 0150-a-line-of-the.js |
| giveLine | 12359 | 16 | — | 0150-a-line-of-the.js |
| giveNames | 12376 | 6 | — | 0150-a-line-of-the.js |
| namesBack | 12383 | 7 | — | 0150-a-line-of-the.js |
| editDependents | 12394 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 12402 | 25 | — | 0150-a-line-of-the.js |
| isAnsNow | 12430 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 12432 | 14 | — | 0150-a-line-of-the.js |
| redrawEntries | 12446 | 11 | — | 0150-a-line-of-the.js |
| revealHistLine | 12461 | 32 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12494 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12508 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12515 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12516 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12528 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12533 | 161 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12695 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12706 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12724 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12733 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12754 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12760 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12781 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12787 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12797 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12812 | 25 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12845 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12850 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12889 | 12 | — | 0150-a-line-of-the.js |
| sheetName | 12917 | 4 | — | 0150-a-line-of-the.js |
| layers | 12921 | 17 | — | 0150-a-line-of-the.js |
| panel | 12940 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12985 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 13060 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 13091 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 13108 | 50 | — | 0150-a-line-of-the.js |
| openRates | 13159 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 13189 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 13216 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 13221 | 14 | — | 0160-examples.js |
| runStarter | 13235 | 6 | nextOpts | 0160-examples.js |
| inRadians | 13245 | 1 | — | 0160-examples.js |
| useExample | 13387 | 4 | — | 0160-examples.js |
| openExamples | 13391 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 13427 | 8 | — | 0170-catalogs.js |
| readCatalog | 13442 | 33 | — | 0170-catalogs.js |
| addPrefixed | 13508 | 8 | — | 0170-catalogs.js |
| addCurrencies | 13516 | 7 | — | 0170-catalogs.js |
| catName | 13564 | 1 | — | 0170-catalogs.js |
| openCatalog | 13734 | 67 | — | 0170-catalogs.js |
| localName | 13806 | 8 | — | 0170-catalogs.js |
| catalogRow | 13814 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13854 | 6 | — | 0170-catalogs.js |
| argSep | 13862 | 1 | — | 0170-catalogs.js |
| syntaxText | 13863 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13874 | 4 | — | 0170-catalogs.js |
| useItem | 13878 | 5 | — | 0170-catalogs.js |
| unitText | 13921 | 5 | — | 0170-catalogs.js |
| loadSugData | 13926 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13933 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13961 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13977 | 15 | — | 0170-catalogs.js |
| unitsIn | 13994 | 14 | — | 0170-catalogs.js |
| unitNote | 14008 | 1 | — | 0170-catalogs.js |
| conversionChips | 14063 | 13 | — | 0170-catalogs.js |
| nameChips | 14078 | 40 | — | 0170-catalogs.js |
| ownChips | 14119 | 7 | — | 0170-catalogs.js |
| unitCategory | 14127 | 4 | — | 0170-catalogs.js |
| showSuggest | 14131 | 11 | — | 0170-catalogs.js |
| applySuggest | 14143 | 21 | — | 0170-catalogs.js |
| ARG_WORDS | 14169 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 14211 | 62 | — | 0170-catalogs.js |
| argContext | 14279 | 18 | — | 0170-catalogs.js |
| updateArgHint | 14297 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 14334 | 19 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 14368 | 1 | — | 0180-plot.js |
| topParts | 14370 | 12 | — | 0180-plot.js |
| topEquals | 14383 | 9 | — | 0180-plot.js |
| polarText | 14393 | 1 | — | 0180-plot.js |
| lineItems | 14395 | 28 | — | 0180-plot.js |
| equal2dKey | 14427 | 1 | — | 0180-plot.js |
| equal2dFor | 14428 | 9 | — | 0180-plot.js |
| plotItems | 14437 | 7 | — | 0180-plot.js |
| itemDefines | 14447 | 1 | — | 0180-plot.js |
| boxKind | 14462 | 1 | — | 0180-plot.js |
| tRange | 14464 | 1 | — | 0180-plot.js |
| sampleCurve | 14466 | 28 | — | 0180-plot.js |
| marchCells | 14496 | 48 | — | 0180-plot.js |
| gridAxis | 14544 | 1 | — | 0180-plot.js |
| computeImplicit | 14546 | 50 | — | 0180-plot.js |
| implicitWindow | 14597 | 8 | — | 0180-plot.js |
| shownExpr | 14608 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14620 | 1 | — | 0190-sliders.js |
| fkLetters | 14623 | 4 | — | 0190-sliders.js |
| sliderLetters | 14627 | 10 | — | 0190-sliders.js |
| withSliders | 14638 | 4 | — | 0190-sliders.js |
| sliderOf | 14645 | 9 | — | 0190-sliders.js |
| sliderSet | 14654 | 5 | — | 0190-sliders.js |
| sliderValues | 14659 | 5 | — | 0190-sliders.js |
| sliderShown | 14664 | 1 | — | 0190-sliders.js |
| sliderBox | 14667 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14795 | 22 | — | 0190-sliders.js |
| sliderGif | 14819 | 39 | — | 0190-sliders.js |
| frameWithBand | 14859 | 12 | — | 0190-sliders.js |
| closedCurve | 14873 | 6 | — | 0190-sliders.js |
| selfCrossings | 14885 | 35 | — | 0190-sliders.js |
| crossesItself | 14920 | 40 | — | 0190-sliders.js |
| polarCover | 14969 | 42 | — | 0190-sliders.js |
| overlapShare | 15011 | 38 | — | 0190-sliders.js |
| polarAreaParts | 15051 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 15082 | 1 | — | 0190-sliders.js |
| curveValue | 15083 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 15104 | 23 | — | 0190-sliders.js |
| computeCurves | 15127 | 12 | — | 0190-sliders.js |
| curvesBox | 15140 | 8 | — | 0190-sliders.js |
| drawCurves | 15148 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 15168 | 10 | — | 0190-sliders.js |
| openPlot | 15178 | 213 | — | 0190-sliders.js |
| openPlotWith | 15399 | 30 | — | 0190-sliders.js |
| askEngine | 15434 | 4 | — | 0190-sliders.js |
| askNumber | 15443 | 4 | — | 0190-sliders.js |
| askText | 15449 | 1 | — | 0190-sliders.js |
| withoutC | 15453 | 8 | — | 0190-sliders.js |
| applyPending | 15462 | 45 | — | 0190-sliders.js |
| compute | 15521 | 100 | — | 0190-sliders.js |
| autoView | 15621 | 50 | — | 0190-sliders.js |
| ctlRoom | 15672 | 4 | — | 0190-sliders.js |
| withoutRoom | 15677 | 5 | — | 0190-sliders.js |
| gifRoom | 15683 | 5 | — | 0190-sliders.js |
| niceStep | 15688 | 6 | — | 0190-sliders.js |
| fmt | 15695 | 7 | — | 0190-sliders.js |
| gridValues | 15704 | 8 | — | 0190-sliders.js |
| viewOk | 15713 | 4 | — | 0190-sliders.js |
| draw | 15717 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15828 | 27 | — | 0190-sliders.js |
| shortValue | 15857 | 10 | — | 0190-sliders.js |
| zoom | 15867 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15898 | 134 | — | 0190-sliders.js |
| showPoint | 16032 | 22 | — | 0190-sliders.js |
| setItems | 16055 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 16087 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 16135 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 16136 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 16141 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 16160 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 16164 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 16165 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 16180 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 16209 | 10 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 16223 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 16248 | 53 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 16311 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 16316 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 16317 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 16319 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 16323 | 10 | — | 0210-integrals-for-lengths-areas.js |
| arcText | 16335 | 13 | — | 0210-integrals-for-lengths-areas.js |
| symText | 16349 | 5 | — | 0210-integrals-for-lengths-areas.js |
| surfaceText | 16355 | 4 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 16364 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 16390 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 16408 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 16432 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 16444 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 16453 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 16456 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 16458 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 16466 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 16486 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 16509 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 16517 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 16519 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 16533 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 16559 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 16561 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 16567 | 15 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16589 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16591 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16611 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16634 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16640 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16648 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16670 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16701 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16707 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16717 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16749 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16769 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16771 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16781 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16799 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16807 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16816 | 27 | — | 0220-only-where-the-functions.js |
| intersectParts | 16846 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16858 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16871 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16873 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16878 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16884 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16885 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16887 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16888 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16895 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16905 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16913 | 51 | — | 0220-only-where-the-functions.js |
| cuspsOf | 16965 | 19 | — | 0220-only-where-the-functions.js |
| arcByValues | 16986 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16991 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16999 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 17014 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 17046 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 17115 | 65 | — | 0230-area.js |
| syncAreaBox | 17181 | 8 | — | 0230-area.js |
| setAreaOpen | 17191 | 11 | — | 0230-area.js |
| revToggled | 17204 | 11 | — | 0230-area.js |
| revFailed | 17223 | 6 | — | 0230-area.js |
| revLit | 17229 | 1 | — | 0230-area.js |
| revTo3d | 17230 | 25 | — | 0230-area.js |
| revHint | 17257 | 13 | — | 0230-area.js |
| revReady | 17272 | 7 | — | 0230-area.js |
| buildShapes | 17283 | 27 | — | 0230-area.js |
| buildShapes2d | 17310 | 1 | — | 0230-area.js |
| drawShape2d | 17313 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 17325 | 23 | — | 0230-area.js |
| areaG | 17348 | 1 | — | 0230-area.js |
| areaTyped | 17352 | 1 | — | 0230-area.js |
| areaPairChanged | 17353 | 69 | — | 0230-area.js |
| areaEdgeMoved | 17425 | 16 | — | 0230-area.js |
| findCrossings | 17445 | 52 | — | 0230-area.js |
| crossingsOver | 17500 | 12 | — | 0230-area.js |
| short | 17513 | 1 | — | 0230-area.js |
| splitRoots | 17515 | 8 | — | 0230-area.js |
| computeArea | 17526 | 12 | — | 0230-area.js |
| areaNotDrawn | 17539 | 10 | — | 0230-area.js |
| areaKey | 17550 | 4 | — | 0230-area.js |
| showAreaMode | 17554 | 7 | — | 0230-area.js |
| setAreaMode | 17561 | 11 | — | 0230-area.js |
| revealArea | 17573 | 9 | — | 0230-area.js |
| computeAreaOnly | 17583 | 95 | — | 0230-area.js |
| seriesY | 17680 | 11 | — | 0230-area.js |
| drawArea | 17691 | 88 | — | 0230-area.js |
| fmtK | 17780 | 5 | — | 0230-area.js |
| revState | 17786 | 4 | — | 0230-area.js |
| revUndoable | 17790 | 12 | — | 0230-area.js |
| revRestore | 17802 | 7 | — | 0230-area.js |
| revOpen | 17810 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17829 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17830 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17832 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17837 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17849 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17852 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17865 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17880 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17929 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17936 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17943 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17954 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17977 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17998 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 18012 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 18022 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 18026 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 18081 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 18083 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 18229 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 18256 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 18347 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 18493 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 18525 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 18538 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 18554 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 18555 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 18557 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 18569 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 18582 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 18589 | 4 | — | 0240-solids-of-revolution.js |
| radText | 18593 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18604 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18810 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18827 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18993 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 19011 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 19014 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 19038 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 19058 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 19065 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 19090 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 19103 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 19169 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 19282 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 19317 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 19330 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 19360 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 19382 | 1 | — | 0260-volume.js |
| shapeTo3d | 19384 | 7 | — | 0260-volume.js |
| buildVolume3d | 19391 | 146 | — | 0260-volume.js |
| volumeAuto | 19539 | 10 | — | 0260-volume.js |
| volumeAndSurface | 19551 | 7 | — | 0260-volume.js |
| drawSphere | 19560 | 26 | — | 0260-volume.js |
| clearVolume | 19587 | 8 | — | 0260-volume.js |
| setVolumeShade | 19597 | 15 | — | 0260-volume.js |
| solidNow | 19620 | 7 | — | 0260-volume.js |
| showSolidValues | 19627 | 17 | — | 0260-volume.js |
| solidRefresh | 19645 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19650 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19657 | 30 | — | 0260-volume.js |
| volumeSetup | 19688 | 10 | — | 0260-volume.js |
| realRegion | 19708 | 10 | — | 0260-volume.js |
| findRealRegion | 19718 | 58 | — | 0260-volume.js |
| signChanges | 19777 | 9 | — | 0260-volume.js |
| polar | 19786 | 1 | — | 0260-volume.js |
| regionExpr | 19789 | 6 | — | 0260-volume.js |
| regionNumeric | 19797 | 10 | — | 0260-volume.js |
| regionDigits | 19808 | 1 | — | 0260-volume.js |
| regionExact | 19814 | 1 | — | 0260-volume.js |
| regionIntegral | 19817 | 8 | — | 0260-volume.js |
| aboutValue | 19826 | 1 | — | 0260-volume.js |
| computeVolume | 19829 | 32 | — | 0260-volume.js |
| encOffer | 19864 | 9 | — | 0260-volume.js |
| computeSurface | 19875 | 71 | — | 0260-volume.js |
| encD | 19969 | 1 | — | 0260-volume.js |
| encGrid | 19971 | 5 | — | 0260-volume.js |
| encParts | 19977 | 22 | — | 0260-volume.js |
| encEdge | 20001 | 14 | — | 0260-volume.js |
| nearSimples | 20016 | 12 | — | 0260-volume.js |
| nearSimple | 20028 | 1 | — | 0260-volume.js |
| shiftSq | 20030 | 1 | — | 0260-volume.js |
| encValues | 20032 | 1 | — | 0260-volume.js |
| encRound | 20034 | 39 | — | 0260-volume.js |
| encRect | 20075 | 33 | — | 0260-volume.js |
| encSum | 20110 | 28 | — | 0260-volume.js |
| encNumeric | 20140 | 6 | — | 0260-volume.js |
| encText | 20147 | 12 | — | 0260-volume.js |
| encExpr | 20161 | 13 | — | 0260-volume.js |
| encIntegral | 20176 | 20 | — | 0260-volume.js |
| encRegion | 20199 | 34 | — | 0260-volume.js |
| computeEnclosed | 20234 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 20324 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 20325 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 20338 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 20350 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 20371 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 20373 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 20473 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 20546 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 20563 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 20563 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 20565 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 20573 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 20588 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 20596 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20602 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20637 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20647 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20659 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20743 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20749 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20758 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20837 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20839 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20848 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20873 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20904 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20970 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20990 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 21003 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 21014 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 21015 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 21021 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 21079 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 21080 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 21080 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 21081 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 21082 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 21083 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 21084 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 21121 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 21135 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 21136 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 21142 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 21166 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 21175 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 21210 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 21217 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 21220 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 21227 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 21245 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 21252 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 21280 | 6 | — | 0290-3d-plot-1.js |
| hexRgb | 21286 | 1 | — | 0290-3d-plot-1.js |
| build3d | 21287 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 21477 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 21490 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 21540 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 21548 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 21564 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21598 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21616 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21617 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21624 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21630 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21642 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21647 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21662 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21681 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21702 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21752 | 10 | — | 0290-3d-plot-1.js |
| labText | 21763 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21766 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21767 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21778 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21793 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21798 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21817 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21832 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21861 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21863 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21865 | 1 | — | 0290-3d-plot-1.js |
| digits | 21867 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21877 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21881 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21888 | 29 | — | 0290-3d-plot-1.js |
| digText | 21918 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21927 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21929 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21931 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21935 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21947 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 22027 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 22036 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 22052 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 22059 | 172 | — | 0290-3d-plot-1.js |
| legend3d | 22234 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 22261 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 22290 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 22311 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 22323 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 22336 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 22349 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 22407 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 22410 | 12 | — | 0290-3d-plot-1.js |
| specRims | 22439 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 22517 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 22548 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 22589 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22634 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22641 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22647 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22656 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22661 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22667 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22668 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22669 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22673 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22674 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22675 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22683 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22735 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22759 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22816 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22846 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22879 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22903 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22910 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22969 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22976 | 177 | — | 0300-3d-plot-2.js |
| matLook | 23187 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 23206 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 23249 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 23252 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 23253 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 23255 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 23259 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 23265 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 23380 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 23429 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 23449 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 23584 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23597 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23654 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23775 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23940 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23983 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 24184 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 24205 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 24207 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 24218 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 24237 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 24268 | 1 | — | 0310-3d-plot-3.js |
| pp | 24270 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 24273 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 24280 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 24290 | 5 | — | 0310-3d-plot-3.js |
| earClip | 24297 | 32 | — | 0310-3d-plot-3.js |
| revolve | 24335 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 24375 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 24383 | 5 | — | 0310-3d-plot-3.js |
| extrude | 24390 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 24420 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 24422 | 5 | — | 0310-3d-plot-3.js |
| headPts | 24429 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 24446 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 24460 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 24535 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24650 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24720 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24749 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24802 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24827 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24886 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24898 | 251 | — | 0310-3d-plot-3.js |
| modelData | 25150 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 25154 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25941 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25954 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25975 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 26006 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 26226 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 26227 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 26229 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 26238 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 26239 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 26243 | 6 | — | 0330-shapes-area-length-volume.js |
| headVolume | 26251 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 26252 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 26258 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 26269 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 26270 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 26283 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 26316 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 26330 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 26350 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 26373 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 26397 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 26417 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 26434 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 26439 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 26445 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 26459 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 26460 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 26485 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 26511 | 11 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 26525 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 26549 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 26562 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 26589 | 534 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 27133 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 27139 | 1 | — | 0340-solid-from-a-profile.js |
| pfRises | 27143 | 1 | — | 0340-solid-from-a-profile.js |
| pfDec | 27144 | 1 | — | 0340-solid-from-a-profile.js |
| pfFrom | 27145 | 5 | — | 0340-solid-from-a-profile.js |
| pfPoints | 27151 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 27170 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 27228 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 27232 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 27238 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 27246 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 27259 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 27464 | 50 | sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 27521 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 27524 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 27527 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 27528 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 27529 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 27555 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 27562 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 27574 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 27583 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 27603 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27626 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27632 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27636 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27655 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27693 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27737 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27771 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27773 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27774 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27780 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27782 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27794 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27807 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27819 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27830 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27849 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27862 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27884 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27891 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27903 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27908 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27953 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27981 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27996 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 28044 | 247 | — | 0370-volume-from-measured-values.js |
| showSphere | 28292 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 28317 | 14 | — | 0380-user-definitions.js |
| noteNames | 28332 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 28351 | 8 | — | 0380-user-definitions.js |
| noArgument | 28360 | 1 | — | 0380-user-definitions.js |
| savedForm | 28362 | 5 | — | 0380-user-definitions.js |
| defineAgain | 28367 | 30 | — | 0380-user-definitions.js |
| renameDef | 28401 | 9 | — | 0380-user-definitions.js |
| keepSaved | 28412 | 5 | — | 0380-user-definitions.js |
| defsNow | 28468 | 4 | — | 0380-user-definitions.js |
| definitionBack | 28474 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 28490 | 1 | — | 0380-user-definitions.js |
| openDefs | 28491 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 28646 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 28654 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 28673 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28708 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28719 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28720 | 5 | — | 0400-history-search-selection.js |
| againFor | 28728 | 1 | — | 0400-history-search-selection.js |
| openHistSearch | 28735 | 6 | — | 0400-history-search-selection.js |
| closeHistSearch | 28742 | 8 | histQuery | 0400-history-search-selection.js |
| filterSoon | 28752 | 4 | — | 0400-history-search-selection.js |
| filterHistory | 28756 | 27 | — | 0400-history-search-selection.js |
| fitSelBar | 28804 | 9 | — | 0400-history-search-selection.js |
| openHistSelect | 28816 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28837 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28849 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28862 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28875 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28876 | 32 | — | 0400-history-search-selection.js |
| selKey | 28913 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28914 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28938 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28963 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28971 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 29000 | 6 | — | 0400-history-search-selection.js |
| sameUnit | 29007 | 12 | — | 0400-history-search-selection.js |
| numbersOf | 29021 | 15 | — | 0400-history-search-selection.js |
| putSum | 29037 | 35 | — | 0400-history-search-selection.js |
| selMore | 29072 | 37 | — | 0400-history-search-selection.js |
| numbersTo | 29110 | 5 | — | 0400-history-search-selection.js |
| copySelected | 29115 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 29127 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 29128 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 29144 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 29153 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 29191 | 12 | — | 0410-memory-keys.js |
| memDecimal | 29205 | 7 | — | 0410-memory-keys.js |
| showMemory | 29212 | 12 | — | 0410-memory-keys.js |
| memOp | 29230 | 19 | memory | 0410-memory-keys.js |
| unitNow | 29250 | 1 | — | 0410-memory-keys.js |
| memRecall | 29259 | 3 | — | 0410-memory-keys.js |
| memAdd | 29264 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_251 | 29338 | 5 | — | 0420-what-is-new.js |
| NEWS_25 | 29343 | 13 | — | 0420-what-is-new.js |
| NEWS_24 | 29358 | 17 | — | 0420-what-is-new.js |
| NEWS_231 | 29376 | 15 | — | 0420-what-is-new.js |
| NEWS_23 | 29391 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 29408 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 29413 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 29430 | 9 | — | 0420-what-is-new.js |
| newsOlder | 29440 | 5 | — | 0420-what-is-new.js |
| CARDS | 29447 | 10 | — | 0420-what-is-new.js |
| tryTextbook | 29458 | 5 | — | 0420-what-is-new.js |
| closeNews | 29465 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 29466 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 29510 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 29533 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 29534 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 29537 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 29548 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 29550 | 4 | — | 0430-display-digits-per-screen.js |
| deviceRegion | 29578 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 29584 | 7 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 29592 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 29597 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 29606 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 29656 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 29658 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 29674 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 29684 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 29694 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 29702 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 29704 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 29725 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 29747 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 29765 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 29774 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 29791 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 29794 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 29800 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 29809 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 29819 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 29830 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29855 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29859 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29866 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29887 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29888 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29902 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29908 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29914 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29929 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 30033 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 30040 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 30068 | 4 | — | 0440-everyday-calculations.js |
| readBox | 30074 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 30083 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 30090 | 4 | — | 0440-everyday-calculations.js |
| monthsOf | 30097 | 1 | — | 0440-everyday-calculations.js |
| decOf | 30103 | 3 | — | 0440-everyday-calculations.js |
| decShown | 30108 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 30113 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 30114 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 30115 | 7 | — | 0440-everyday-calculations.js |
| numBox | 30124 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 30129 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 30140 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 30147 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 30171 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 30174 | 12 | — | 0440-everyday-calculations.js |
| notNumber | 30188 | 1 | — | 0440-everyday-calculations.js |
| oddBox | 30189 | 4 | — | 0440-everyday-calculations.js |
| toolSaved | 30198 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 30229 | 1 | — | 0440-everyday-calculations.js |
| taxRates | 30239 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 30244 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 30247 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 30250 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 30254 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 30265 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 30284 | 252 | — | 0440-everyday-calculations.js |
| showTable | 30538 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 30555 | 1 | — | 0440-everyday-calculations.js |
| csvText | 30557 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 30565 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 30569 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 30576 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 30585 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 30592 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 30599 | 14 | — | 0440-everyday-calculations.js |
| ROUNDING | 30622 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 30623 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 30627 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 30639 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 30653 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 30715 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 30748 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 30835 | 13 | — | 0440-everyday-calculations.js |
| moneyExamples | 30852 | 4 | — | 0440-everyday-calculations.js |
| amountSaid | 30857 | 6 | — | 0440-everyday-calculations.js |
| openSplitTool | 30863 | 33 | — | 0440-everyday-calculations.js |
| fxOf | 30901 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 30903 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30905 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30908 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30915 | 1 | — | 0440-everyday-calculations.js |
| grown | 30918 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30923 | 111 | — | 0440-everyday-calculations.js |
| yearLabel | 31037 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 31039 | 34 | — | 0440-everyday-calculations.js |
| investLine | 31079 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 31086 | 1 | — | 0445-everyday-calculations-2.js |
| money | 31088 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 31089 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 31091 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 31091 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 31093 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 31095 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 31098 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 31102 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 31102 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 31104 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 31105 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 31106 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 31108 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 31110 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 31123 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 31127 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 31128 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 31132 | 57 | — | 0445-everyday-calculations-2.js |
| buyParts | 31192 | 8 | — | 0445-everyday-calculations-2.js |
| buyLine | 31200 | 7 | — | 0445-everyday-calculations-2.js |
| buyLines | 31207 | 10 | — | 0445-everyday-calculations-2.js |
| buyPairs | 31222 | 63 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 31286 | 93 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 31385 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 31459 | 49 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 31510 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 31587 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 31631 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 31641 | 58 | — | 0445-everyday-calculations-2.js |
| eraOf | 31703 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 31710 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 31712 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 31732 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 31733 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 31734 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 31736 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 31739 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 31740 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 31786 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 31801 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 31805 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 31811 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 31817 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 31864 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 31880 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 31882 | 5 | — | 0460-statistics-1.js |
| statNum | 31888 | 12 | — | 0460-statistics-1.js |
| statNumAll | 31903 | 5 | — | 0460-statistics-1.js |
| statVal | 31912 | 4 | — | 0460-statistics-1.js |
| statPlain | 31924 | 3 | — | 0460-statistics-1.js |
| statTextTo | 31935 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 31947 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 31959 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 31972 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 31979 | 4 | — | 0460-statistics-1.js |
| statMedian | 31989 | 1 | — | 0460-statistics-1.js |
| statSum | 31993 | 5 | — | 0460-statistics-1.js |
| statDevs | 32000 | 4 | — | 0460-statistics-1.js |
| statOne | 32005 | 17 | — | 0460-statistics-1.js |
| allSame | 32025 | 1 | — | 0460-statistics-1.js |
| statLine | 32028 | 17 | — | 0460-statistics-1.js |
| statR2 | 32048 | 9 | — | 0460-statistics-1.js |
| statModels | 32058 | 112 | — | 0460-statistics-1.js |
| NOTE_EX | 32183 | 5 | — | 0460-statistics-1.js |
| noteAmount | 32197 | 1 | — | 0460-statistics-1.js |
| notePut | 32198 | 1 | — | 0460-statistics-1.js |
| noteSum | 32199 | 1 | — | 0460-statistics-1.js |
| cellPut | 32202 | 1 | — | 0460-statistics-1.js |
| cellSum | 32203 | 1 | — | 0460-statistics-1.js |
| noteExpand | 32204 | 21 | — | 0460-statistics-1.js |
| slipKey | 32253 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 32255 | 155 | — | 0460-statistics-1.js |
| importDecode | 32427 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 32445 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 32466 | 7 | — | 0460-statistics-1.js |
| importParse | 32474 | 33 | — | 0460-statistics-1.js |
| importFailText | 32507 | 12 | — | 0460-statistics-1.js |
| messageSheet | 32521 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 32536 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 32612 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 32636 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 32642 | 2 | — | 0460-statistics-1.js |
| noteWord | 32646 | 1 | — | 0460-statistics-1.js |
| noteUses | 32648 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 32662 | 708 | statImport | 0460-statistics-1.js |
| statLgamma | 33375 | 9 | — | 0470-statistics-2.js |
| DISTS | 33385 | 7 | — | 0470-statistics-2.js |
| distCheck | 33394 | 7 | — | 0470-statistics-2.js |
| distPdf | 33402 | 14 | — | 0470-statistics-2.js |
| distMoments | 33437 | 7 | — | 0470-statistics-2.js |
| distRange | 33444 | 8 | — | 0470-statistics-2.js |
| distExpr | 33458 | 14 | — | 0470-statistics-2.js |
| chisqQuantile | 33473 | 12 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 33493 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 33536 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 33564 | 15 | — | 0470-statistics-2.js |
| niceTicks | 33580 | 8 | — | 0470-statistics-2.js |
| tickNum | 33588 | 1 | — | 0470-statistics-2.js |
| binStep | 33592 | 10 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 33603 | 1 | — | 0470-statistics-2.js |
| fitLocked | 33605 | 1 | — | 0470-statistics-2.js |
| statsNow | 33611 | 1 | — | 0470-statistics-2.js |
| statsWith | 33618 | 7 | — | 0470-statistics-2.js |
| statOneDec | 33630 | 20 | — | 0470-statistics-2.js |
| statSqrt | 33653 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 33667 | 752 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 34423 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 34429 | 5 | — | 0470-statistics-2.js |
| unitKind | 34447 | 1 | — | 0470-statistics-2.js |
| convUnits | 34450 | 1 | — | 0470-statistics-2.js |
| unitShort | 34452 | 1 | — | 0470-statistics-2.js |
| unitName | 34454 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 34456 | 1 | — | 0470-statistics-2.js |
| unitKindName | 34457 | 1 | — | 0470-statistics-2.js |
| unitGroup | 34459 | 1 | — | 0470-statistics-2.js |
| unitBeside | 34461 | 4 | — | 0470-statistics-2.js |
| plainText | 34471 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 34473 | 6 | — | 0470-statistics-2.js |
| currencySign | 34480 | 6 | — | 0470-statistics-2.js |
| currencyOtherSigns | 34487 | 5 | — | 0470-statistics-2.js |
| unitFlag | 34493 | 1 | — | 0470-statistics-2.js |
| usualUnits | 34495 | 2 | — | 0470-statistics-2.js |
| lastUnits | 34498 | 1 | — | 0470-statistics-2.js |
| unitParts | 34500 | 13 | — | 0470-statistics-2.js |
| unitWords | 34514 | 1 | — | 0470-statistics-2.js |
| unitFind | 34516 | 21 | — | 0470-statistics-2.js |
| pickUnit | 34538 | 33 | — | 0470-statistics-2.js |
| openConverter | 34573 | 5 | — | 0470-statistics-2.js |
| convertPane | 34585 | 6 | — | 0470-statistics-2.js |
| buildConverter | 34592 | 260 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolMatches | 35056 | 7 | — | 0480-tools-1.js |
| toolTexts | 35068 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 35081 | 1 | — | 0480-tools-1.js |
| loadIT0 | 35090 | 4 | — | 0480-tools-1.js |
| toolMoment | 35099 | 1 | — | 0480-tools-1.js |
| toolCopy | 35100 | 1 | — | 0480-tools-1.js |
| toolKeep | 35101 | 1 | — | 0480-tools-1.js |
| toolMemo | 35103 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 35104 | 1 | — | 0480-tools-1.js |
| itApi | 35105 | 8 | — | 0480-tools-1.js |
| loadCAD | 35114 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 35120 | 4 | — | 0480-tools-1.js |
| cadApi | 35124 | 12 | — | 0480-tools-1.js |
| openCAD | 35136 | 4 | — | 0480-tools-1.js |
| pickCad | 35142 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 35167 | 8 | — | 0480-tools-1.js |
| cadArrived | 35175 | 26 | — | 0480-tools-1.js |
| loadAR | 35202 | 1 | — | 0480-tools-1.js |
| loadAR0 | 35205 | 4 | — | 0480-tools-1.js |
| arApi | 35211 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 35218 | 3 | — | 0480-tools-1.js |
| loadTech | 35224 | 4 | — | 0480-tools-1.js |
| jsonOf | 35228 | 1 | — | 0480-tools-1.js |
| techApi | 35229 | 23 | — | 0480-tools-1.js |
| openTech | 35252 | 3 | — | 0480-tools-1.js |
| openToolLine | 35256 | 1 | — | 0480-tools-1.js |
| itKindOf | 35261 | 17 | — | 0480-tools-1.js |
| itWork | 35278 | 4 | — | 0480-tools-1.js |
| itPreview | 35283 | 8 | — | 0480-tools-1.js |
| itCommit | 35292 | 13 | — | 0480-tools-1.js |
| updateItBand | 35308 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 35324 | 3 | — | 0480-tools-1.js |
| useTool | 35327 | 12 | — | 0480-tools-1.js |
| toolRow | 35339 | 5 | — | 0480-tools-1.js |
| openTools | 35345 | 61 | — | 0480-tools-1.js |
| PH_CATS | 35415 | 2 | — | 0480-tools-1.js |
| PV | 35418 | 23 | — | 0480-tools-1.js |
| PHYS | 35443 | 146 | — | 0480-tools-1.js |
| typedSig | 35591 | 8 | — | 0480-tools-1.js |
| sigRound | 35603 | 17 | — | 0480-tools-1.js |
| unitShow | 35621 | 1 | — | 0480-tools-1.js |
| supNum | 35622 | 1 | — | 0480-tools-1.js |
| unitDim | 35625 | 8 | — | 0480-tools-1.js |
| closedExpr | 35636 | 1 | — | 0480-tools-1.js |
| physValue | 35637 | 16 | — | 0480-tools-1.js |
| physParse | 35654 | 6 | — | 0480-tools-1.js |
| physAsk | 35673 | 1 | — | 0480-tools-1.js |
| physGate | 35675 | 25 | — | 0480-tools-1.js |
| physSolve | 35700 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 35752 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 35949 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 35950 | 1 | — | 0480-tools-1.js |
| prRng | 35953 | 5 | — | 0480-tools-1.js |
| prGcd | 35958 | 1 | — | 0480-tools-1.js |
| prQ | 35959 | 1 | — | 0480-tools-1.js |
| prQtext | 35960 | 1 | — | 0480-tools-1.js |
| prPoly | 35963 | 9 | — | 0480-tools-1.js |
| prMake | 35973 | 75 | — | 0480-tools-1.js |
| prSteps | 36049 | 1 | — | 0480-tools-1.js |
| prAsk | 36050 | 6 | — | 0480-tools-1.js |
| prAnswer | 36057 | 8 | — | 0480-tools-1.js |
| prParts | 36066 | 7 | — | 0480-tools-1.js |
| prJudge | 36074 | 23 | — | 0480-tools-1.js |
| prHint | 36098 | 11 | — | 0480-tools-1.js |
| prRedo | 36109 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 36110 | 1 | — | 0480-tools-1.js |
| prRedoDel | 36111 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 36115 | 2 | — | 0480-tools-1.js |
| prIsIT | 36117 | 1 | — | 0480-tools-1.js |
| prSub | 36118 | 1 | — | 0480-tools-1.js |
| prGroup4 | 36119 | 1 | — | 0480-tools-1.js |
| prMakeIT | 36120 | 76 | — | 0480-tools-1.js |
| prAskIT | 36196 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 36222 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 36234 | 18 | — | 0480-tools-1.js |
| prHintIT | 36253 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 36281 | 32 | — | 0480-tools-1.js |
| itGoName | 36429 | 6 | — | 0490-tools-2.js |
| itGo | 36435 | 4 | — | 0490-tools-2.js |
| itIndexInto | 36440 | 23 | — | 0490-tools-2.js |
| openITIndex | 36463 | 12 | — | 0490-tools-2.js |
| prPrintPage | 36477 | 13 | — | 0490-tools-2.js |
| prPrint | 36490 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 36500 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 36610 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 36694 | 1 | — | 0490-tools-2.js |
| cardOf | 36703 | 1 | — | 0490-tools-2.js |
| levelName | 36704 | 1 | — | 0490-tools-2.js |
| openLearn | 36705 | 31 | — | 0490-tools-2.js |
| cardGraph | 36737 | 37 | — | 0490-tools-2.js |
| cardExample | 36778 | 18 | — | 0490-tools-2.js |
| cardSection | 36796 | 1 | — | 0490-tools-2.js |
| symLearned | 36813 | 1 | — | 0490-tools-2.js |
| symDictInto | 36814 | 25 | — | 0490-tools-2.js |
| symExample | 36843 | 7 | — | 0490-tools-2.js |
| symSlider | 36851 | 28 | — | 0490-tools-2.js |
| openSymCard | 36880 | 25 | — | 0490-tools-2.js |
| openSymPractice | 36907 | 33 | — | 0490-tools-2.js |
| openCard | 36941 | 35 | — | 0490-tools-2.js |
| autoArgs | 36977 | 1 | — | 0490-tools-2.js |
| openAutoCard | 36978 | 27 | — | 0490-tools-2.js |
| keyWhere | 37009 | 8 | — | 0490-tools-2.js |
| howShown | 37017 | 1 | — | 0490-tools-2.js |
| howGo | 37018 | 1 | — | 0490-tools-2.js |
| howRow | 37019 | 9 | — | 0490-tools-2.js |
| cardForLine | 37029 | 24 | — | 0490-tools-2.js |
| cardKeys | 37054 | 1 | — | 0490-tools-2.js |
| cardHow | 37059 | 7 | — | 0490-tools-2.js |
| lsE | 37067 | 1 | — | 0490-tools-2.js |
| lsS | 37068 | 1 | — | 0490-tools-2.js |
| ownText | 37070 | 1 | — | 0490-tools-2.js |
| lessonFill | 37081 | 10 | — | 0490-tools-2.js |
| prHow | 37093 | 1 | — | 0490-tools-2.js |
| unitSheet | 37096 | 10 | — | 0490-tools-2.js |
| newestLine | 37109 | 1 | — | 0490-tools-2.js |
| openToolId | 37110 | 1 | — | 0490-tools-2.js |
| open3dTry | 37112 | 7 | — | 0490-tools-2.js |
| needLine | 37119 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 37120 | 36 | — | 0490-tools-2.js |
| openAppCard | 37156 | 9 | — | 0490-tools-2.js |
| ownFormulas | 37175 | 4 | — | 0490-tools-2.js |
| openAreaTool | 37180 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 37188 | 7 | — | 0490-tools-2.js |
| TYPED_FORMS | 37198 | 22 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 37232 | 8 | — | 0500-lists.js |
| openLists | 37240 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 37264 | 2 | — | 0510-result-actions.js |
| copyActs | 37266 | 1 | — | 0510-result-actions.js |
| valueSheet | 37267 | 6 | — | 0510-result-actions.js |
| resultSheet | 37281 | 11 | — | 0510-result-actions.js |
| shownToEngine | 37294 | 7 | — | 0510-result-actions.js |
| keepResult | 37309 | 8 | — | 0510-result-actions.js |
| keepResultLine | 37319 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| settingsSearch | 37500 | 24 | — | 0520-settings.js |
| openSettings | 37524 | 209 | S, lastSaved | 0520-settings.js |
| settingsChanged | 37733 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 37775 | 1 | — | 0520-settings.js |
| updateChips | 37776 | 12 | — | 0520-settings.js |
| fitBar | 37796 | 6 | — | 0520-settings.js |
| fitEntry | 37821 | 33 | — | 0520-settings.js |
| fieldInSight | 37856 | 6 | — | 0520-settings.js |
| setPrecisionNow | 37866 | 10 | — | 0520-settings.js |
| precisionOther | 37877 | 6 | — | 0520-settings.js |
| cycle | 37883 | 7 | — | 0520-settings.js |
| quickNow | 37894 | 1 | — | 0520-settings.js |
| quickSheet | 37895 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 37917 | 6 | — | 0520-settings.js |
| saveSettings | 37928 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 37946 | 5 | — | 0530-about.js |
| shareApp | 37952 | 6 | — | 0530-about.js |
| sendFeedback | 37960 | 9 | — | 0530-about.js |
| openAbout | 37969 | 53 | — | 0530-about.js |
| loadLicenses | 38023 | 10 | — | 0530-about.js |
| openLicenses | 38033 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 38062 | 1 | — | 0540-pro.js |
| proPrompt | 38068 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 38105 | 5 | — | 0540-pro.js |
| openTerms | 38113 | 1 | — | 0540-pro.js |
| cautionLine | 38119 | 4 | — | 0540-pro.js |
| joinSentences | 38124 | 4 | — | 0540-pro.js |
| PRO_FIXED | 38129 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 38141 | 1 | — | 0540-pro.js |
| PRO_LINE | 38143 | 24 | — | 0540-pro.js |
| PRO_INFO | 38168 | 32 | — | 0540-pro.js |
| proFeatures | 38204 | 7 | — | 0540-pro.js |
| proIco | 38234 | 6 | — | 0540-pro.js |
| freeFeatures | 38241 | 6 | — | 0540-pro.js |
| openPro | 38247 | 7 | — | 0540-pro.js |
| proStrip | 38258 | 18 | — | 0540-pro.js |
| fillPro | 38276 | 78 | — | 0540-pro.js |
| buyPro | 38354 | 4 | — | 0540-pro.js |
| restorePro | 38358 | 5 | — | 0540-pro.js |
| proChanged | 38364 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 38380 | 30 | — | 0550-export.js |
| plainNumber | 38415 | 4 | — | 0550-export.js |
| clearHistImport | 38427 | 4 | histImport | 0550-export.js |
| importHistory | 38431 | 6 | histImport | 0550-export.js |
| csvContext | 38452 | 6 | — | 0550-export.js |
| readContext | 38458 | 13 | — | 0550-export.js |
| mapSnapshot | 38471 | 1 | — | 0550-export.js |
| fitFormOk | 38476 | 1 | — | 0550-export.js |
| histArith | 38477 | 1 | — | 0550-export.js |
| histValueOk | 38478 | 1 | — | 0550-export.js |
| saysExact | 38481 | 1 | — | 0550-export.js |
| keptValueOk | 38482 | 1 | — | 0550-export.js |
| histDec | 38490 | 1 | — | 0550-export.js |
| histValueCell | 38509 | 1 | — | 0550-export.js |
| histSolFits | 38512 | 9 | — | 0550-export.js |
| histValueFits | 38524 | 21 | — | 0550-export.js |
| histToolFromFile | 38549 | 15 | — | 0550-export.js |
| exprForm | 38568 | 1 | — | 0550-export.js |
| histKeyExpr | 38569 | 1 | — | 0550-export.js |
| histFromComma | 38571 | 7 | — | 0550-export.js |
| histFromFile | 38582 | 6 | — | 0550-export.js |
| histExprFromFile | 38591 | 4 | — | 0550-export.js |
| histMinute | 38597 | 1 | — | 0550-export.js |
| histFileSame | 38610 | 23 | — | 0550-export.js |
| histAnswerKey | 38636 | 6 | — | 0550-export.js |
| histSameLine | 38645 | 2 | — | 0550-export.js |
| renumberRead | 38651 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 38666 | 6 | — | 0550-export.js |
| parseHistoryFile | 38673 | 102 | — | 0550-export.js |
| histCsvKey | 38801 | 1 | — | 0550-export.js |
| readHistoryFile | 38810 | 85 | histPinned | 0550-export.js |
| historyFileText | 38899 | 1 | — | 0550-export.js |
| exportHistory | 38902 | 18 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 38926 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 38931 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 38939 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 38949 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 38955 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 38964 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 38982 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 39012 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 39035 | 7 | — | 0560-quick-ways-into-the.js |
| saveText | 39047 | 11 | savingWhat | 0560-quick-ways-into-the.js |
| fileSaved | 39058 | 15 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 39099 | 7 | — | 0570-back-pause.js |
| resetKeys | 39110 | 5 | — | 0570-back-pause.js |
| resetSheet | 39115 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 39140 | 12 | — | 0570-back-pause.js |
| undoReady | 39154 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 39158 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 39160 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 39163 | 7 | — | 0570-back-pause.js |
| resetAll | 39170 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 39200 | 5 | — | 0570-back-pause.js |
| putBackDefs | 39209 | 23 | — | 0570-back-pause.js |
| defsOf | 39232 | 1 | — | 0570-back-pause.js |
| namesGone | 39234 | 10 | — | 0570-back-pause.js |
| putBackLater | 39247 | 7 | — | 0570-back-pause.js |
| lostSheet | 39256 | 10 | — | 0570-back-pause.js |
| resetUndo | 39266 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 39327 | 7 | — | 0570-back-pause.js |
| backupPartOf | 39336 | 4 | — | 0570-back-pause.js |
| plainObj | 39340 | 1 | — | 0570-back-pause.js |
| keptInner | 39342 | 1 | — | 0570-back-pause.js |
| nameOk | 39344 | 1 | — | 0570-back-pause.js |
| textOk | 39345 | 1 | — | 0570-back-pause.js |
| defVarOk | 39346 | 1 | — | 0570-back-pause.js |
| defFuncOk | 39347 | 1 | — | 0570-back-pause.js |
| symIdsOk | 39350 | 2 | — | 0570-back-pause.js |
| backupValue | 39353 | 57 | — | 0570-back-pause.js |
| backupCheck | 39413 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 39462 | 4 | — | 0570-back-pause.js |
| utf8Size | 39487 | 10 | — | 0570-back-pause.js |
| megabytes | 39497 | 1 | — | 0570-back-pause.js |
| groupedInt | 39498 | 1 | — | 0570-back-pause.js |
| backupOver | 39500 | 35 | — | 0570-back-pause.js |
| backupData | 39536 | 24 | — | 0570-back-pause.js |
| backupExport | 39560 | 31 | — | 0570-back-pause.js |
| backupSaved | 39592 | 12 | — | 0570-back-pause.js |
| backupImportPick | 39606 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 39624 | 13 | — | 0570-back-pause.js |
| backupArrived | 39638 | 7 | — | 0570-back-pause.js |
| backupSheet | 39646 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 39676 | 1 | — | 0570-back-pause.js |
| defineEach | 39678 | 13 | — | 0570-back-pause.js |
| backupApply | 39691 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 39742 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 39743 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 39776 | 3 | — | 0580-boot.js |
| activeSkin | 39779 | 1 | — | 0580-boot.js |
| skinFace | 39781 | 6 | — | 0580-boot.js |
| openSettingAt | 39788 | 8 | — | 0580-boot.js |
| openThemes | 39797 | 5 | — | 0580-boot.js |
| closeSkinTip | 39807 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 39808 | 21 | skinTip | 0580-boot.js |
| tellBars | 39832 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 39842 | 7 | — | 0580-boot.js |
| addKeyHint | 39850 | 4 | — | 0580-boot.js |
| syncKeyHints | 39854 | 6 | — | 0580-boot.js |
| fitKeyHints | 39862 | 13 | — | 0580-boot.js |
| applyTheme | 39876 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 39907 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 39932 | 18 | — | 0580-boot.js |
| chooseLanguage | 39953 | 5 | — | 0580-boot.js |
| langAutoLabel | 39959 | 5 | — | 0580-boot.js |
| langAutoNote | 39964 | 1 | — | 0580-boot.js |
| setLanguage | 39965 | 27 | — | 0580-boot.js |
| laterScript | 40021 | 23 | — | 0580-boot.js |
| holdTaps | 40046 | 18 | — | 0580-boot.js |
| readKatex | 40065 | 19 | — | 0580-boot.js |
| wordsMoved | 40088 | 7 | — | 0580-boot.js |
| afterStart | 40095 | 1 | — | 0580-boot.js |
| boot | 40096 | 38 | — | 0580-boot.js |
| startEngine | 40136 | 1 | engineTry | 0580-boot.js |
| tryEngine | 40138 | 47 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
| bootInTwo | 40185 | 7 | — | 0580-boot.js |
