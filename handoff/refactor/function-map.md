# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 40,587、ページの関数の一番上の関数 1,864、共有の変数（let）119。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 25378 | 788 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 34024 | 753 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 33019 | 708 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 26821 | 537 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 6065 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 34950 | 260 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| simpleTool | 30580 | 259 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| modelOverlay | 25122 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 28288 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| openPlot | 15389 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openProfileTool | 27494 | 211 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| openSettings | 37888 | 209 | settings | 0520-settings.js |
| curveSolidShape | 18827 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidPaint | 24207 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 10078 | 190 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 21511 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 36110 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 23200 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 22283 | 172 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 19050 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 12717 | 162 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| liquidMesh | 23999 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 32612 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 28735 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 19614 | 147 | volume (3D graph) | 0260-volume.js |
| PHYS | 35801 | 146 | tools | 0480-tools-1.js |
| revShells | 18306 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 18570 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5363 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 16118 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12888 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| editTarget | 2965 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| histPinned | 1977 | 7 | 9 | addToolLine, commitWork, keepResultLine, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| histNo | 1798 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11907 | 39 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1984 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2498 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 28916 | 5 | 3 | autoUpdateRates, openRates, tryEngine |
| olderLeft | 9195 | 4 | 3 | commitWork, drawOlder, renderHistory |
| selLast | 29059 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 32891 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1981 | 65 | 2 | keepLine, releaseKept |
| histSel | 1958 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1986 | 8 | 2 | liveCell, liveCellOff |
| page | 2262 | 8 | 2 | setPage, settingsChanged |
| sugData | 14097 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1960 | 5 | 2 | memAdd, memOp |
| backupTip | 40106 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1958 | 4 | 2 | closeNews, showNews |
| fromBand | 1987 | 4 | 2 | hideFromBand, showFromBand |
| committing | 5987 | 4 | 2 | commit, commitWork |
| stopping | 5987 | 4 | 2 | commit, commitWork |
| ansLater | 601 | 3 | 2 | ansAgain, ansBack |
| skinTip | 40171 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 354 | 2 | 2 | hideToast, toast |
| liveComposing | 1986 | 2 | 2 | liveCell, liveCellOff |
| refitT | 986 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 1072 | 1 | 2 | openSettings, saveSettings |
| previewAgain | 3804 | 1 | 2 | runPreview, stopPreview |
| commitWaiting | 5987 | 1 | 2 | commitWork, tryEngine |
| nextOpts | 13404 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 14097 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 38789 | 1 | 2 | clearHistImport, importHistory |
| savingWhat | 39411 | 1 | 2 | fileSaved, saveText |
| S | 1035 | 80 | 1 | openSettings |
| NF | 1104 | 46 | 1 | applyNumFmt |
| commaMode | 1104 | 32 | 1 | applyNumFmt |
| engineReady | 3804 | 13 | 1 | tryEngine |
| ansNos | 1816 | 10 | 1 | setAnsNos |
| PRO | 1356 | 6 | 1 | proChanged |
| dualKeys | 2498 | 6 | 1 | applyDualKeys |
| rpnKeys | 2451 | 5 | 1 | buildKeypad |
| digitsSeen | 29989 | 4 | 1 | digitsMark |
| histQuery | 1958 | 3 | 1 | closeHistSearch |
| liveRes | 1985 | 3 | 1 | showPreview |
| histReveal | 1990 | 3 | 1 | revealHistLine |
| histTouching | 2000 | 3 | 1 | histTouchEnd |
| pinch | 2111 | 3 | 1 | bindPinch |
| engineName | 38301 | 3 | 1 | tryEngine |
| ansFromPage | 611 | 2 | 1 | setAnsFromPage |
| progEl | 2612 | 2 | 1 | progBand |
| rpnEl | 2812 | 2 | 1 | rpnPaint |
| previewTimer | 3804 | 2 | 1 | exprChanged |
| busyTimer | 5987 | 2 | 1 | commitWork |
| flashTimer | 6358 | 2 | 1 | flashRecorded |
| iRad | 16533 | 2 | 1 | computeCurveSolid |
| engineError | 38301 | 2 | 1 | tryEngine |
| heldTimer | 400 | 1 | 1 | heldNote |
| fitScales | 986 | 1 | 1 | applyTextSize |
| tapRef | 1984 | 1 | 1 | insertResult |

## 部分ごとの関数


### helpers

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| tr | 343 | 1 | — | 0020-helpers.js |
| trf | 347 | 1 | — | 0020-helpers.js |
| vibrate | 352 | 1 | — | 0020-helpers.js |
| placeToast | 357 | 7 | — | 0020-helpers.js |
| toast | 368 | 11 | toastAt, toastTimer | 0020-helpers.js |
| heldNote | 401 | 5 | heldTimer | 0020-helpers.js |
| hideToast | 406 | 7 | toastTimer | 0020-helpers.js |
| copyText | 415 | 4 | — | 0020-helpers.js |
| openUrl | 419 | 4 | — | 0020-helpers.js |
| manualLang | 433 | 1 | — | 0020-helpers.js |
| manualUrl | 434 | 1 | — | 0020-helpers.js |
| manualPdf | 435 | 1 | — | 0020-helpers.js |
| loadManual | 436 | 11 | — | 0020-helpers.js |
| openManualWeb | 448 | 4 | — | 0020-helpers.js |
| openManual | 453 | 13 | — | 0020-helpers.js |
| toolNorm | 468 | 1 | — | 0020-helpers.js |
| renderManual | 469 | 35 | — | 0020-helpers.js |
| manualGo | 504 | 6 | — | 0020-helpers.js |

### bridge

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| pass | 562 | 1 | — | 0030-bridge.js |
| setAnsFromPage | 617 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 964 | 1 | — | 0040-settings.js |
| clampText | 965 | 1 | — | 0040-settings.js |
| textFactor | 966 | 1 | — | 0040-settings.js |
| textScale | 967 | 1 | — | 0040-settings.js |
| histScale | 968 | 1 | — | 0040-settings.js |
| wrapMode | 976 | 1 | — | 0040-settings.js |
| wrapChars | 977 | 1 | — | 0040-settings.js |
| applyWrap | 978 | 5 | — | 0040-settings.js |
| applyTextSize | 987 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 1003 | 5 | refitT | 0040-settings.js |
| setTextFactor | 1010 | 8 | — | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 1086 | 4 | — | 0050-number-format.js |
| localeFormat | 1093 | 11 | — | 0050-number-format.js |
| groupLike | 1111 | 14 | — | 0050-number-format.js |
| applyNumFmt | 1126 | 6 | NF, commaMode | 0050-number-format.js |
| mapSeps | 1168 | 14 | — | 0050-number-format.js |
| isDigit | 1182 | 1 | — | 0050-number-format.js |
| dotInComma | 1184 | 1 | — | 0050-number-format.js |
| ungroupDots | 1190 | 5 | — | 0050-number-format.js |
| unApart | 1198 | 1 | — | 0050-number-format.js |
| toInternal | 1199 | 12 | — | 0050-number-format.js |
| basedPoint | 1212 | 1 | — | 0050-number-format.js |
| toDisplay | 1217 | 1 | — | 0050-number-format.js |
| answerDisplay | 1219 | 1 | — | 0050-number-format.js |
| withSigns | 1220 | 7 | — | 0050-number-format.js |
| displayed | 1227 | 8 | — | 0050-number-format.js |
| mathSource | 1252 | 13 | — | 0050-number-format.js |
| commaMath | 1266 | 17 | — | 0050-number-format.js |
| decSign | 1284 | 1 | — | 0050-number-format.js |
| digitSpaces | 1287 | 1 | — | 0050-number-format.js |
| barsProblem | 1291 | 5 | — | 0050-number-format.js |
| givenExpr | 1298 | 4 | — | 0050-number-format.js |
| formatProblem | 1303 | 41 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1357 | 8 | — | 0060-pro.js |
| proOffered | 1365 | 1 | — | 0060-pro.js |
| hasPro | 1366 | 1 | — | 0060-pro.js |
| proGate | 1437 | 6 | — | 0060-pro.js |
| maxPrecision | 1443 | 1 | — | 0060-pro.js |
| try3dLeft | 1453 | 4 | — | 0060-pro.js |
| can3d | 1457 | 1 | — | 0060-pro.js |
| may3d | 1459 | 1 | — | 0060-pro.js |
| open3dOk | 1461 | 6 | — | 0060-pro.js |
| startTry3d | 1467 | 6 | — | 0060-pro.js |
| endTry3d | 1474 | 7 | — | 0060-pro.js |
| showTry3d | 1481 | 1 | — | 0060-pro.js |
| trycadLeft | 1486 | 1 | — | 0060-pro.js |
| trycadMark | 1490 | 1 | — | 0060-pro.js |
| trycadWasOn | 1491 | 1 | — | 0060-pro.js |
| cadOk | 1492 | 12 | — | 0060-pro.js |
| endTrycad | 1504 | 6 | — | 0060-pro.js |
| left3d | 1512 | 6 | — | 0060-pro.js |
| reviewApi | 1542 | 4 | — | 0060-pro.js |
| reviewRec | 1546 | 1 | — | 0060-pro.js |
| installTime | 1554 | 6 | — | 0060-pro.js |
| reviewWhy | 1561 | 22 | — | 0060-pro.js |
| reviewMoment | 1584 | 6 | — | 0060-pro.js |
| askReview | 1590 | 6 | — | 0060-pro.js |
| reviewNote | 1596 | 1 | — | 0060-pro.js |
| noteUse | 1602 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1607 | 9 | — | 0060-pro.js |
| reviewDone | 1617 | 7 | — | 0060-pro.js |
| decimalsOnly | 1631 | 1 | — | 0060-pro.js |
| withFraction | 1633 | 1 | — | 0060-pro.js |
| optsFor | 1634 | 4 | — | 0060-pro.js |
| addNotes | 1641 | 4 | — | 0060-pro.js |
| exactBeside | 1648 | 4 | — | 0060-pro.js |
| plainerForms | 1652 | 19 | — | 0060-pro.js |
| engineOpts | 1671 | 7 | — | 0060-pro.js |
| timeLimit | 1703 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1721 | 14 | — | 0070-history.js |
| histLineCheck | 1763 | 16 | — | 0070-history.js |
| validAnsNo | 1779 | 1 | — | 0070-history.js |
| histNoOf | 1797 | 1 | — | 0070-history.js |
| numberLines | 1800 | 6 | histNo | 0070-history.js |
| ansSkip | 1815 | 1 | — | 0070-history.js |
| setAnsNos | 1824 | 4 | ansNos | 0070-history.js |
| ansOf | 1830 | 13 | — | 0070-history.js |
| ansFollowHistory | 1845 | 9 | — | 0070-history.js |
| ansOfNow | 1855 | 7 | — | 0070-history.js |
| keepAsAns | 1864 | 15 | — | 0070-history.js |
| ansAgain | 1879 | 22 | ansLater | 0070-history.js |
| ansNowIndex | 1902 | 6 | — | 0070-history.js |
| ansNowAt | 1909 | 6 | — | 0070-history.js |
| toAsk | 1930 | 1 | — | 0070-history.js |
| askUses | 1931 | 16 | — | 0070-history.js |
| saveHistoryNow | 1948 | 1 | — | 0070-history.js |
| trimHistory | 1951 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 2010 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 2016 | 1 | — | 0080-elements-1.js |
| histUser | 2017 | 1 | — | 0080-elements-1.js |
| pinHistHere | 2018 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 2044 | 4 | histScrolled | 0080-elements-1.js |
| histTouchEnd | 2085 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 2091 | 5 | — | 0080-elements-1.js |
| pinchBusy | 2112 | 1 | — | 0080-elements-1.js |
| pinchApply | 2115 | 9 | — | 0080-elements-1.js |
| freezeLong | 2128 | 9 | — | 0080-elements-1.js |
| thawLong | 2137 | 1 | — | 0080-elements-1.js |
| bindPinch | 2138 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 2248 | 1 | — | 0080-elements-1.js |
| backToDigits | 2287 | 1 | — | 0080-elements-1.js |
| makeKey | 2288 | 50 | — | 0080-elements-1.js |
| bindPress | 2341 | 25 | — | 0080-elements-1.js |
| openVarPop | 2369 | 13 | — | 0080-elements-1.js |
| placeVarPop | 2382 | 6 | — | 0080-elements-1.js |
| closeVarPop | 2388 | 1 | — | 0080-elements-1.js |
| symPage | 2392 | 23 | — | 0080-elements-1.js |
| symFindKey | 2417 | 1 | — | 0080-elements-1.js |
| openSymFind | 2418 | 14 | — | 0080-elements-1.js |
| symFields | 2434 | 13 | — | 0080-elements-1.js |
| buildKeypad | 2452 | 42 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2500 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2523 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2524 | 12 | — | 0080-elements-1.js |
| setPage | 2536 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2549 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2562 | 9 | — | 0080-elements-1.js |
| progOn | 2582 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2583 | 4 | — | 0080-elements-1.js |
| progType | 2588 | 7 | — | 0080-elements-1.js |
| progInt | 2596 | 5 | — | 0080-elements-1.js |
| progParts | 2601 | 11 | — | 0080-elements-1.js |
| progBand | 2613 | 10 | progEl | 0080-elements-1.js |
| progSave | 2623 | 1 | — | 0080-elements-1.js |
| rpnClean | 2639 | 10 | — | 0080-elements-1.js |
| rpnItem | 2650 | 8 | — | 0080-elements-1.js |
| rpnLine | 2659 | 1 | — | 0080-elements-1.js |
| rpnFill | 2661 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2668 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2675 | 1 | — | 0080-elements-1.js |
| rpnSave | 2677 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2678 | 1 | — | 0080-elements-1.js |
| rpnKey | 2682 | 7 | — | 0080-elements-1.js |
| rpnArg | 2692 | 14 | — | 0080-elements-1.js |
| rpnWork | 2709 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2719 | 1 | — | 0080-elements-1.js |
| rpnTake | 2720 | 16 | — | 0080-elements-1.js |
| rpnOp | 2736 | 25 | — | 0080-elements-1.js |
| rpnEnter | 2761 | 11 | — | 0080-elements-1.js |
| rpnSwap | 2772 | 11 | — | 0080-elements-1.js |
| rpnDrop | 2783 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2789 | 7 | — | 0080-elements-1.js |
| rpnShown | 2800 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2813 | 29 | rpnEl | 0080-elements-1.js |
| fitRpn | 2842 | 1 | — | 0080-elements-1.js |
| openProgKeys | 2845 | 6 | — | 0080-elements-1.js |
| progRefresh | 2852 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2857 | 37 | — | 0080-elements-1.js |
| stepArrow | 2897 | 1 | — | 0080-elements-1.js |
| offersWords | 2909 | 6 | — | 0080-elements-1.js |
| setExpr | 2957 | 5 | — | 0080-elements-1.js |
| nfOpts | 2966 | 1 | — | 0080-elements-1.js |
| tgt | 2970 | 1 | — | 0080-elements-1.js |
| boxed | 2970 | 1 | — | 0080-elements-1.js |
| targetChanged | 2973 | 1 | — | 0080-elements-1.js |
| boxSelected | 2975 | 1 | — | 0080-elements-1.js |
| stepOver | 2977 | 1 | — | 0080-elements-1.js |
| insert | 2978 | 43 | — | 0080-elements-1.js |
| naturalNow | 3025 | 1 | — | 0080-elements-1.js |
| naturalKey | 3027 | 17 | — | 0080-elements-1.js |
| naturalMove | 3046 | 11 | — | 0080-elements-1.js |
| mlOn | 3065 | 1 | — | 0080-elements-1.js |
| mlSetup | 3075 | 31 | — | 0080-elements-1.js |
| mlTakeFocus | 3106 | 1 | — | 0080-elements-1.js |
| mlDrawn | 3108 | 1 | — | 0080-elements-1.js |
| mlFromField | 3112 | 23 | — | 0080-elements-1.js |
| mlPlain | 3135 | 5 | — | 0080-elements-1.js |
| mlChanged | 3142 | 9 | — | 0080-elements-1.js |
| mlText | 3151 | 1 | — | 0080-elements-1.js |
| mlKeyboard | 3152 | 2 | — | 0080-elements-1.js |
| mlWords | 3155 | 5 | — | 0080-elements-1.js |
| mlInsert | 3161 | 15 | — | 0080-elements-1.js |
| mlAction | 3177 | 8 | — | 0080-elements-1.js |
| action | 3185 | 90 | — | 0080-elements-1.js |
| toggleKeyboard | 3276 | 13 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3390 | 14 | — | 0080-elements-1.js |
| autosize | 3404 | 22 | — | 0080-elements-1.js |
| wrapScroll | 3427 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3434 | 15 | — | 0080-elements-1.js |
| revealX | 3449 | 15 | — | 0080-elements-1.js |
| fitKeyTabs | 3473 | 24 | — | 0085-key-tabs-fit.js |
| lowScreen | 3536 | 1 | — | 0085-key-tabs-fit.js |
| fitLowKeys | 3537 | 19 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3573 | 1 | — | 0086-key-modes.js |
| kmParen | 3575 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3581 | 5 | — | 0086-key-modes.js |
| kmBuild | 3586 | 12 | — | 0086-key-modes.js |
| firstModes | 3607 | 5 | — | 0086-key-modes.js |
| kmTitle | 3620 | 1 | — | 0086-key-modes.js |
| kmChoose | 3621 | 5 | — | 0086-key-modes.js |
| kmSet | 3626 | 5 | — | 0086-key-modes.js |
| kmSync | 3632 | 24 | — | 0086-key-modes.js |
| kmLeave | 3657 | 1 | — | 0086-key-modes.js |
| focusExpr | 3658 | 11 | — | 0090-elements-2.js |
| normalizeJa | 3672 | 10 | — | 0090-elements-2.js |
| normalizeExpr | 3692 | 9 | — | 0090-elements-2.js |
| givenRead | 3708 | 61 | — | 0090-elements-2.js |
| stopped | 3770 | 1 | — | 0090-elements-2.js |
| partOnly | 3772 | 14 | — | 0090-elements-2.js |
| leftOver | 3787 | 4 | — | 0090-elements-2.js |
| normalizeField | 3794 | 7 | — | 0090-elements-2.js |
| draftNow | 3806 | 1 | — | 0090-elements-2.js |
| syncTyping | 3847 | 1 | — | 0090-elements-2.js |
| widthsNow | 3852 | 1 | — | 0090-elements-2.js |
| exprChanged | 3855 | 22 | previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3879 | 1 | — | 0090-elements-2.js |
| asRead | 3880 | 1 | — | 0090-elements-2.js |
| treeProblem | 3903 | 30 | — | 0090-elements-2.js |
| isOpen | 3934 | 1 | — | 0090-elements-2.js |
| updateMathView | 3938 | 33 | — | 0090-elements-2.js |
| sameAsNotation | 3972 | 9 | — | 0090-elements-2.js |
| mathMarks | 3984 | 9 | — | 0090-elements-2.js |
| naturalSource | 3999 | 8 | — | 0090-elements-2.js |
| revealAt | 4007 | 10 | — | 0090-elements-2.js |
| revealIn | 4018 | 5 | — | 0090-elements-2.js |
| inputNotes | 4069 | 72 | — | 0090-elements-2.js |
| withNotes | 4143 | 10 | — | 0090-elements-2.js |
| previewFor | 4155 | 24 | — | 0090-elements-2.js |
| previewAnswer | 4180 | 9 | — | 0090-elements-2.js |
| previewRefs | 4192 | 9 | — | 0090-elements-2.js |
| stopPreview | 4203 | 1 | previewAgain | 0090-elements-2.js |
| runPreview | 4204 | 32 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 4243 | 17 | — | 0090-elements-2.js |
| resultOf | 4262 | 1 | — | 0090-elements-2.js |
| shownText | 4263 | 6 | — | 0090-elements-2.js |
| displayResult | 4269 | 7 | — | 0090-elements-2.js |
| typedAgain | 4280 | 5 | — | 0090-elements-2.js |
| copyResultText | 4285 | 5 | — | 0090-elements-2.js |
| latexOf | 4293 | 31 | — | 0090-elements-2.js |
| unitsTeX | 4327 | 20 | — | 0090-elements-2.js |
| ungroupText | 4349 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 4355 | 4 | — | 0090-elements-2.js |
| resultText | 4359 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4370 | 40 | — | 0090-elements-2.js |
| supText | 4423 | 1 | — | 0090-elements-2.js |
| topApprox | 4425 | 13 | — | 0090-elements-2.js |
| answerWords | 4441 | 6 | — | 0090-elements-2.js |
| LIST_SEP | 4449 | 1 | — | 0090-elements-2.js |
| solved | 4450 | 1 | — | 0090-elements-2.js |
| plainDecimal | 4453 | 1 | — | 0090-elements-2.js |
| resultLines | 4463 | 7 | — | 0090-elements-2.js |
| hasUnits | 4471 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4479 | 7 | — | 0090-elements-2.js |
| numberNodes | 4489 | 41 | — | 0090-elements-2.js |
| plainInto | 4531 | 14 | — | 0090-elements-2.js |
| groupText | 4551 | 14 | — | 0090-elements-2.js |
| mathWords | 4569 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4633 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4664 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4701 | 13 | — | 0090-elements-2.js |
| showResult | 4715 | 9 | — | 0090-elements-2.js |
| nearFit | 4724 | 12 | — | 0090-elements-2.js |
| showOnly | 4736 | 20 | — | 0090-elements-2.js |
| showReply | 4756 | 1 | — | 0090-elements-2.js |
| fitLines | 4759 | 37 | — | 0090-elements-2.js |
| isMathWord | 4799 | 1 | — | 0090-elements-2.js |
| mathResult | 4802 | 5 | — | 0090-elements-2.js |
| isMisplaced | 5017 | 1 | — | 0090-elements-2.js |
| ignoredNote | 5018 | 6 | — | 0090-elements-2.js |
| argName | 5104 | 8 | — | 0090-elements-2.js |
| argNames | 5112 | 1 | — | 0090-elements-2.js |
| kindText | 5113 | 7 | — | 0090-elements-2.js |
| lineMessage | 5123 | 1 | — | 0090-elements-2.js |
| localMessage | 5124 | 1 | — | 0090-elements-2.js |
| engineMessage | 5125 | 16 | — | 0090-elements-2.js |
| sayable | 5149 | 1 | — | 0090-elements-2.js |
| POLE | 5150 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 5151 | 1 | — | 0090-elements-2.js |
| typedCall | 5153 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 5157 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 5168 | 1 | — | 0100-giac-1.js |
| casKind | 5172 | 4 | — | 0100-giac-1.js |
| lateReply | 5176 | 1 | — | 0100-giac-1.js |
| casUnsolved | 5178 | 10 | — | 0100-giac-1.js |
| typedDecimal | 5191 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 5192 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 5202 | 7 | — | 0100-giac-1.js |
| casHint | 5210 | 13 | — | 0100-giac-1.js |
| casLoad | 5226 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 5230 | 9 | — | 0100-giac-1.js |
| casFailText | 5241 | 1 | — | 0100-giac-1.js |
| casPlain | 5248 | 1 | — | 0100-giac-1.js |
| casShownPlain | 5249 | 1 | — | 0100-giac-1.js |
| casPlainReply | 5254 | 6 | — | 0100-giac-1.js |
| casChecks | 5263 | 1 | — | 0100-giac-1.js |
| casSame | 5264 | 1 | — | 0100-giac-1.js |
| casClose | 5264 | 1 | — | 0100-giac-1.js |
| casBoolNum | 5265 | 1 | — | 0100-giac-1.js |
| casCheck | 5265 | 1 | — | 0100-giac-1.js |
| casPoleFail | 5272 | 26 | — | 0100-giac-1.js |
| casSidesFail | 5302 | 21 | — | 0100-giac-1.js |
| casAngled | 5328 | 1 | — | 0100-giac-1.js |
| giacPairExact | 5334 | 16 | — | 0100-giac-1.js |
| casSigned | 5353 | 9 | — | 0100-giac-1.js |
| casTry | 5363 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5511 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5534 | 65 | — | 0100-giac-1.js |
| whyNone | 5600 | 6 | — | 0100-giac-1.js |
| topArgs | 5607 | 10 | — | 0100-giac-1.js |
| orderNote | 5619 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5622 | 1 | — | 0100-giac-1.js |
| engineForm | 5623 | 1 | — | 0100-giac-1.js |
| exactAgain | 5634 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5645 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5683 | 15 | — | 0100-giac-1.js |
| quantityName | 5698 | 1 | — | 0100-giac-1.js |
| dimText | 5700 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5712 | 4 | — | 0100-giac-1.js |
| unitsNamed | 5722 | 11 | — | 0100-giac-1.js |
| targetOf | 5734 | 19 | — | 0100-giac-1.js |
| dimSum | 5754 | 1 | — | 0100-giac-1.js |
| powersOf | 5755 | 1 | — | 0100-giac-1.js |
| sourceOf | 5757 | 17 | — | 0100-giac-1.js |
| KIND_NAME | 5776 | 1 | — | 0100-giac-1.js |
| oneOfKinds | 5777 | 1 | — | 0100-giac-1.js |
| otherKind | 5778 | 1 | — | 0100-giac-1.js |
| nearKind | 5781 | 2 | — | 0100-giac-1.js |
| showUnitLine | 5839 | 25 | — | 0100-giac-1.js |
| showPreview | 5872 | 6 | liveRes | 0100-giac-1.js |
| squashExpr | 5882 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5883 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5884 | 39 | — | 0100-giac-1.js |
| inchHint | 5926 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5940 | 1 | — | 0100-giac-1.js |
| symbolNote | 5943 | 21 | — | 0100-giac-1.js |
| inNote | 5965 | 4 | — | 0100-giac-1.js |
| inchNote | 5969 | 10 | — | 0100-giac-1.js |
| cutMessage | 5980 | 6 | — | 0100-giac-1.js |
| STARTING | 5987 | 1 | — | 0100-giac-1.js |
| fieldEnd | 6002 | 1 | — | 0100-giac-1.js |
| fieldStep | 6003 | 1 | — | 0100-giac-1.js |
| later | 6004 | 1 | — | 0100-giac-1.js |
| waits | 6005 | 1 | — | 0100-giac-1.js |
| commit | 6026 | 17 | committing, stopping | 0100-giac-1.js |
| sayNote | 6045 | 5 | — | 0100-giac-1.js |
| unanswered | 6052 | 7 | — | 0100-giac-1.js |
| exactCame | 6062 | 3 | — | 0100-giac-1.js |
| commitWork | 6065 | 270 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 6350 | 1 | — | 0100-giac-1.js |
| keptStale | 6351 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 6355 | 1 | — | 0100-giac-1.js |
| flashRecorded | 6359 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 6370 | 11 | — | 0100-giac-1.js |
| keepLine | 6381 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 6422 | 20 | — | 0100-giac-1.js |
| releaseKept | 6444 | 32 | kept | 0100-giac-1.js |
| keptRoom | 6477 | 1 | — | 0100-giac-1.js |
| keptCut | 6484 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6535 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6560 | 15 | defCount | 0100-giac-1.js |
| saveArgs | 6593 | 16 | — | 0100-giac-1.js |
| definitionKept | 6611 | 23 | — | 0100-giac-1.js |
| definitionMade | 6634 | 11 | — | 0100-giac-1.js |
| setInput | 6645 | 13 | — | 0100-giac-1.js |
| hasAns | 6664 | 1 | — | 0110-giac-2.js |
| ansResolved | 6665 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6686 | 7 | — | 0110-giac-2.js |
| announce | 6718 | 7 | — | 0110-giac-2.js |
| formBoxes | 6748 | 1 | — | 0110-giac-2.js |
| cfRow | 6750 | 1 | — | 0110-giac-2.js |
| cfCol | 6751 | 1 | — | 0110-giac-2.js |
| cfOp | 6752 | 1 | — | 0110-giac-2.js |
| cfBig | 6753 | 1 | — | 0110-giac-2.js |
| cfT | 6754 | 1 | — | 0110-giac-2.js |
| cfLbl | 6755 | 1 | — | 0110-giac-2.js |
| textWidth | 6855 | 1 | — | 0110-giac-2.js |
| cfTeX | 6857 | 1 | — | 0110-giac-2.js |
| renderTeX | 6858 | 4 | — | 0110-giac-2.js |
| scanBox | 6866 | 11 | — | 0110-giac-2.js |
| boxText | 6878 | 5 | — | 0110-giac-2.js |
| asUnknown | 6886 | 5 | — | 0110-giac-2.js |
| formUnknown | 6894 | 1 | — | 0110-giac-2.js |
| formPlain | 6896 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6898 | 9 | — | 0110-giac-2.js |
| formVar | 6908 | 5 | — | 0110-giac-2.js |
| formValue | 6913 | 10 | — | 0110-giac-2.js |
| eqNames | 6924 | 4 | — | 0110-giac-2.js |
| countEq | 6928 | 1 | — | 0110-giac-2.js |
| formProblems | 6930 | 36 | — | 0110-giac-2.js |
| formMissing | 6967 | 9 | — | 0110-giac-2.js |
| openForm | 6977 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 7100 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 7162 | 24 | — | 0110-giac-2.js |
| matrixLayout | 7186 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 7236 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 7240 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 7275 | 7 | — | 0110-giac-2.js |
| showCellPos | 7282 | 5 | — | 0110-giac-2.js |
| matrixExpr | 7287 | 27 | — | 0110-giac-2.js |
| equationsLayout | 7316 | 10 | — | 0110-giac-2.js |
| saveEqCells | 7326 | 1 | — | 0110-giac-2.js |
| buildEquations | 7327 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 7361 | 2 | — | 0110-giac-2.js |
| removeEquation | 7363 | 10 | — | 0110-giac-2.js |
| eqVarNames | 7374 | 6 | — | 0110-giac-2.js |
| eqSide | 7381 | 5 | — | 0110-giac-2.js |
| solveExpr | 7386 | 13 | — | 0110-giac-2.js |
| matrixProblem | 7400 | 4 | — | 0110-giac-2.js |
| closeForm | 7404 | 11 | editTarget | 0110-giac-2.js |
| formNext | 7416 | 4 | — | 0110-giac-2.js |
| focusBox | 7423 | 8 | editTarget | 0110-giac-2.js |
| formMove | 7432 | 11 | — | 0110-giac-2.js |
| formEnter | 7446 | 17 | — | 0110-giac-2.js |
| formChanged | 7463 | 68 | — | 0110-giac-2.js |
| revealResult | 7535 | 14 | — | 0110-giac-2.js |
| formInsert | 7550 | 16 | — | 0110-giac-2.js |
| formCalculate | 7566 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7599 | 8 | — | 0110-giac-2.js |
| formRestore | 7607 | 8 | — | 0110-giac-2.js |
| formRemember | 7616 | 19 | — | 0110-giac-2.js |
| keepDraft | 7638 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7643 | 5 | — | 0110-giac-2.js |
| formStep | 7649 | 14 | — | 0110-giac-2.js |
| formClear | 7663 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7674 | 23 | — | 0110-giac-2.js |
| matrixCells | 7698 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7708 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7721 | 8 | — | 0110-giac-2.js |
| tableIn | 7738 | 19 | — | 0110-giac-2.js |
| splitRow | 7757 | 1 | — | 0110-giac-2.js |
| pasteValue | 7774 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7782 | 10 | — | 0110-giac-2.js |
| pastedValues | 7793 | 7 | — | 0110-giac-2.js |
| pastedCells | 7801 | 8 | — | 0110-giac-2.js |
| pasteText | 7811 | 6 | — | 0110-giac-2.js |
| clipApi | 7820 | 1 | — | 0110-giac-2.js |
| clipShow | 7823 | 4 | — | 0110-giac-2.js |
| clipLook | 7827 | 8 | — | 0110-giac-2.js |
| clipPaste | 7835 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7848 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7917 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7926 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7955 | 27 | — | 0110-giac-2.js |
| parseBlock | 7983 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7997 | 21 | — | 0110-giac-2.js |
| formPaste | 8018 | 28 | — | 0110-giac-2.js |
| splitTop | 8048 | 11 | — | 0110-giac-2.js |
| formFromExpr | 8059 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 8102 | 9 | — | 0110-giac-2.js |
| hasX | 8117 | 1 | — | 0110-giac-2.js |
| r6 | 8118 | 1 | — | 0110-giac-2.js |
| eqVars | 8119 | 4 | — | 0110-giac-2.js |
| formGraphable | 8123 | 19 | — | 0110-giac-2.js |
| resultNumbers | 8143 | 12 | — | 0110-giac-2.js |
| around | 8155 | 1 | — | 0110-giac-2.js |
| pairText | 8157 | 1 | — | 0110-giac-2.js |
| formGraph | 8158 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 8242 | 11 | — | 0120-giac-3.js |
| plotSystem | 8254 | 15 | — | 0120-giac-3.js |
| matrixRows | 8280 | 15 | — | 0120-giac-3.js |
| graphRoute | 8295 | 39 | — | 0120-giac-3.js |
| graphOf | 8334 | 23 | — | 0120-giac-3.js |
| graphLabel | 8358 | 2 | — | 0120-giac-3.js |
| plottable | 8365 | 3 | — | 0120-giac-3.js |
| lastNumberAt | 8377 | 4 | — | 0120-giac-3.js |
| lastNumRoom | 8394 | 8 | — | 0120-giac-3.js |
| updateNextBox | 8404 | 1 | — | 0120-giac-3.js |
| beforeClose | 8406 | 4 | — | 0120-giac-3.js |
| selectBox | 8412 | 17 | — | 0120-giac-3.js |
| firstPart | 8431 | 1 | — | 0120-giac-3.js |
| referenceParts | 8445 | 1 | — | 0120-giac-3.js |
| referenceText | 8446 | 1 | — | 0120-giac-3.js |
| replaceRefs | 8447 | 1 | — | 0120-giac-3.js |
| lineRefs | 8449 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 8450 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 8477 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8499 | 1 | — | 0120-giac-3.js |
| asValue | 8502 | 1 | — | 0120-giac-3.js |
| refsPut | 8504 | 23 | — | 0120-giac-3.js |
| putAns | 8533 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8544 | 1 | — | 0120-giac-3.js |
| isOwnName | 8555 | 1 | — | 0120-giac-3.js |
| ansApart | 8556 | 1 | — | 0120-giac-3.js |
| ansFixed | 8557 | 12 | — | 0120-giac-3.js |
| ansNot | 8569 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8584 | 1 | — | 0120-giac-3.js |
| hasConstant | 8617 | 4 | — | 0120-giac-3.js |
| madeFunction | 8622 | 1 | — | 0120-giac-3.js |
| rowValue | 8624 | 10 | — | 0120-giac-3.js |
| wrapValue | 8639 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8642 | 7 | — | 0120-giac-3.js |
| roundHowText | 8650 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8656 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8662 | 1 | — | 0120-giac-3.js |
| sureZeros | 8667 | 6 | — | 0120-giac-3.js |
| endsOf | 8674 | 4 | — | 0120-giac-3.js |
| endsOfEach | 8678 | 1 | — | 0120-giac-3.js |
| farFrom | 8680 | 8 | — | 0120-giac-3.js |
| halfUlp | 8689 | 1 | — | 0120-giac-3.js |
| keptValue | 8697 | 11 | — | 0120-giac-3.js |
| applyUnc | 8710 | 1 | — | 0120-giac-3.js |
| settlePM | 8715 | 1 | — | 0120-giac-3.js |
| settleUnc | 8720 | 24 | — | 0120-giac-3.js |
| pmRight | 8761 | 1 | — | 0120-giac-3.js |
| lossKind | 8762 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8777 | 1 | — | 0120-giac-3.js |
| lossFound | 8781 | 18 | — | 0120-giac-3.js |
| settleLoss | 8801 | 35 | — | 0120-giac-3.js |
| lossPreview | 8838 | 6 | — | 0120-giac-3.js |
| decParts | 8846 | 1 | — | 0120-giac-3.js |
| sigDigits | 8848 | 1 | — | 0120-giac-3.js |
| roundSig | 8850 | 1 | — | 0120-giac-3.js |
| decAgree | 8852 | 1 | — | 0120-giac-3.js |
| curPrecision | 8854 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8858 | 1 | — | 0120-giac-3.js |
| ansBack | 8874 | 9 | ansLater | 0120-giac-3.js |
| isSure | 8891 | 1 | — | 0120-giac-3.js |
| bigGet | 8897 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8900 | 1 | — | 0120-giac-3.js |
| bigTried | 8901 | 1 | — | 0120-giac-3.js |
| hpGet | 8902 | 1 | — | 0120-giac-3.js |
| selUnc | 8906 | 5 | — | 0120-giac-3.js |
| lineUsable | 8912 | 1 | — | 0120-giac-3.js |
| refApprox | 8914 | 7 | — | 0120-giac-3.js |
| refineRefs | 8925 | 36 | — | 0120-giac-3.js |
| askExact | 8971 | 8 | — | 0120-giac-3.js |
| askValue | 8979 | 14 | — | 0120-giac-3.js |
| sameAsShown | 8995 | 23 | — | 0120-giac-3.js |
| knowSure | 9020 | 26 | — | 0120-giac-3.js |
| sureRefs | 9047 | 6 | — | 0120-giac-3.js |
| lineAgain | 9058 | 1 | — | 0120-giac-3.js |
| ungrouped | 9059 | 1 | — | 0120-giac-3.js |
| bigExact | 9060 | 28 | — | 0120-giac-3.js |
| endsWithValue | 9101 | 11 | — | 0120-giac-3.js |
| startsWithValue | 9113 | 6 | — | 0120-giac-3.js |
| isFunctionName | 9119 | 4 | — | 0120-giac-3.js |
| insertResult | 9124 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 9162 | 9 | — | 0120-giac-3.js |
| dropTapMark | 9171 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 9173 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 9179 | 1 | — | 0120-giac-3.js |
| paintTapMark | 9180 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 9188 | 1 | — | 0120-giac-3.js |
| renderHistory | 9196 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 9235 | 6 | — | 0120-giac-3.js |
| drawOlder | 9241 | 16 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 9258 | 1 | — | 0120-giac-3.js |
| prettyExpr | 9262 | 12 | — | 0120-giac-3.js |
| seenExpr | 9275 | 1 | — | 0120-giac-3.js |
| historyItem | 9277 | 63 | — | 0120-giac-3.js |
| fitResultBox | 9342 | 21 | — | 0120-giac-3.js |
| fitMatrices | 9368 | 16 | — | 0120-giac-3.js |
| oneItems | 9391 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 9392 | 1 | — | 0120-giac-3.js |
| oneLineMay | 9393 | 11 | — | 0120-giac-3.js |
| oneLines | 9404 | 19 | — | 0120-giac-3.js |
| edgeFade | 9425 | 6 | — | 0120-giac-3.js |
| fadeSel | 9436 | 1 | — | 0120-giac-3.js |
| fadesIn | 9437 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 9450 | 9 | — | 0120-giac-3.js |
| bindLongPress | 9463 | 27 | — | 0120-giac-3.js |
| placeNumbers | 9497 | 16 | numQ | 0120-giac-3.js |
| lineFsMax | 9519 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9520 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9528 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9563 | 1 | — | 0120-giac-3.js |
| historyMenu | 9564 | 93 | — | 0120-giac-3.js |
| functionOfX | 9659 | 8 | — | 0130-next-steps-and-details-1.js |
| outerParens | 9668 | 5 | — | 0130-next-steps-and-details-1.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9683 | 59 | — | 0130-next-steps-and-details-1.js |
| percentStep | 9742 | 5 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9749 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9759 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9771 | 15 | — | 0130-next-steps-and-details-1.js |
| runStep | 9786 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9791 | 12 | — | 0130-next-steps-and-details-1.js |
| formSays | 9804 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9806 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9819 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9822 | 14 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9843 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9849 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9850 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9857 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9887 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9888 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9892 | 19 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9911 | 110 | — | 0130-next-steps-and-details-1.js |
| detailRows | 10030 | 41 | — | 0130-next-steps-and-details-1.js |
| openWhole | 10078 | 190 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 10268 | 64 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 10333 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 10368 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 10389 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 11503 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11517 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11520 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11526 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11527 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11544 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11548 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11549 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11561 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11571 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11633 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11673 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11806 | 7 | — | 0140-next-steps-and-details-2.js |
| leftMore | 11822 | 1 | — | 0145-sideways-mark.js |
| rightMore | 11822 | 1 | — | 0145-sideways-mark.js |
| sideDraw | 11823 | 49 | — | 0145-sideways-mark.js |
| sideSoon | 11872 | 1 | — | 0145-sideways-mark.js |
| sideFind | 11875 | 15 | — | 0145-sideways-mark.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11928 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11935 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11936 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11948 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11949 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11950 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11951 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11957 | 29 | histEdit | 0150-a-line-of-the.js |
| backToDraft | 11986 | 1 | — | 0150-a-line-of-the.js |
| markEditing | 11993 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 12005 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 12014 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 12030 | 47 | — | 0150-a-line-of-the.js |
| liveCell | 12084 | 40 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 12125 | 7 | — | 0150-a-line-of-the.js |
| caretX | 12134 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 12143 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 12152 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 12162 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 12178 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 12186 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 12192 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 12208 | 1 | — | 0150-a-line-of-the.js |
| endHistEdit | 12212 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 12224 | 1 | — | 0150-a-line-of-the.js |
| escRe | 12225 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 12227 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 12230 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 12236 | 12 | — | 0150-a-line-of-the.js |
| mayHide | 12252 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 12253 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 12255 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 12262 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 12283 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 12294 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 12305 | 19 | — | 0150-a-line-of-the.js |
| ownAns | 12328 | 9 | — | 0150-a-line-of-the.js |
| heldFor | 12338 | 6 | — | 0150-a-line-of-the.js |
| memValue | 12348 | 6 | — | 0150-a-line-of-the.js |
| memPut | 12355 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 12363 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 12364 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 12413 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 12417 | 12 | — | 0150-a-line-of-the.js |
| recalcNamed | 12429 | 45 | — | 0150-a-line-of-the.js |
| spreadAsked | 12483 | 7 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 12495 | 14 | — | 0150-a-line-of-the.js |
| defAbove | 12513 | 1 | — | 0150-a-line-of-the.js |
| namesOf | 12514 | 1 | — | 0150-a-line-of-the.js |
| usedInDef | 12515 | 1 | — | 0150-a-line-of-the.js |
| namesPast | 12515 | 1 | — | 0150-a-line-of-the.js |
| nameGone | 12515 | 1 | — | 0150-a-line-of-the.js |
| ownNames | 12519 | 11 | — | 0150-a-line-of-the.js |
| staleNote | 12530 | 1 | — | 0150-a-line-of-the.js |
| goneMessage | 12531 | 1 | — | 0150-a-line-of-the.js |
| giveLine | 12537 | 16 | — | 0150-a-line-of-the.js |
| giveNames | 12554 | 6 | — | 0150-a-line-of-the.js |
| namesBack | 12561 | 7 | — | 0150-a-line-of-the.js |
| editDependents | 12572 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 12580 | 25 | — | 0150-a-line-of-the.js |
| isAnsNow | 12608 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 12610 | 14 | — | 0150-a-line-of-the.js |
| redrawEntries | 12624 | 11 | — | 0150-a-line-of-the.js |
| revealHistLine | 12639 | 32 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12672 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12686 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12693 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12694 | 13 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12712 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12717 | 162 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12880 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12891 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12909 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12918 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12939 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12945 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12966 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12972 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12982 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12997 | 25 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 13030 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 13035 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 13074 | 12 | — | 0150-a-line-of-the.js |
| sheetName | 13102 | 4 | — | 0150-a-line-of-the.js |
| layers | 13106 | 18 | — | 0150-a-line-of-the.js |
| panel | 13126 | 40 | — | 0150-a-line-of-the.js |
| pinAnswer | 13172 | 73 | — | 0150-a-line-of-the.js |
| fitTitle | 13248 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 13279 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 13296 | 50 | — | 0150-a-line-of-the.js |
| openRates | 13347 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 13377 | 21 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 13405 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 13410 | 14 | — | 0160-examples.js |
| runStarter | 13424 | 6 | nextOpts | 0160-examples.js |
| inRadians | 13434 | 1 | — | 0160-examples.js |
| useExample | 13576 | 4 | — | 0160-examples.js |
| openExamples | 13580 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 13616 | 8 | — | 0170-catalogs.js |
| readCatalog | 13639 | 37 | — | 0170-catalogs.js |
| addPrefixed | 13709 | 8 | — | 0170-catalogs.js |
| addCurrencies | 13717 | 7 | — | 0170-catalogs.js |
| catName | 13765 | 1 | — | 0170-catalogs.js |
| openCatalog | 13935 | 67 | — | 0170-catalogs.js |
| localName | 14007 | 8 | — | 0170-catalogs.js |
| catalogRow | 14015 | 41 | — | 0170-catalogs.js |
| syntaxArgs | 14057 | 6 | — | 0170-catalogs.js |
| argSep | 14065 | 1 | — | 0170-catalogs.js |
| syntaxText | 14066 | 9 | — | 0170-catalogs.js |
| functionTemplate | 14077 | 4 | — | 0170-catalogs.js |
| useItem | 14081 | 5 | — | 0170-catalogs.js |
| unitText | 14124 | 5 | — | 0170-catalogs.js |
| loadSugData | 14129 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 14136 | 26 | sugData | 0170-catalogs.js |
| sugContext | 14164 | 16 | — | 0170-catalogs.js |
| lookupUnit | 14180 | 15 | — | 0170-catalogs.js |
| unitsIn | 14197 | 14 | — | 0170-catalogs.js |
| unitNote | 14211 | 1 | — | 0170-catalogs.js |
| conversionChips | 14274 | 13 | — | 0170-catalogs.js |
| nameChips | 14289 | 40 | — | 0170-catalogs.js |
| ownChips | 14330 | 7 | — | 0170-catalogs.js |
| unitCategory | 14338 | 4 | — | 0170-catalogs.js |
| showSuggest | 14342 | 11 | — | 0170-catalogs.js |
| applySuggest | 14354 | 21 | — | 0170-catalogs.js |
| ARG_WORDS | 14380 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 14422 | 62 | — | 0170-catalogs.js |
| argContext | 14490 | 18 | — | 0170-catalogs.js |
| updateArgHint | 14508 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 14545 | 19 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 14579 | 1 | — | 0180-plot.js |
| topParts | 14581 | 12 | — | 0180-plot.js |
| topEquals | 14594 | 9 | — | 0180-plot.js |
| polarText | 14604 | 1 | — | 0180-plot.js |
| lineItems | 14606 | 28 | — | 0180-plot.js |
| equal2dKey | 14638 | 1 | — | 0180-plot.js |
| equal2dFor | 14639 | 9 | — | 0180-plot.js |
| plotItems | 14648 | 7 | — | 0180-plot.js |
| itemDefines | 14658 | 1 | — | 0180-plot.js |
| boxKind | 14673 | 1 | — | 0180-plot.js |
| tRange | 14675 | 1 | — | 0180-plot.js |
| sampleCurve | 14677 | 28 | — | 0180-plot.js |
| marchCells | 14707 | 48 | — | 0180-plot.js |
| gridAxis | 14755 | 1 | — | 0180-plot.js |
| computeImplicit | 14757 | 50 | — | 0180-plot.js |
| implicitWindow | 14808 | 8 | — | 0180-plot.js |
| shownExpr | 14819 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14831 | 1 | — | 0190-sliders.js |
| fkLetters | 14834 | 4 | — | 0190-sliders.js |
| sliderLetters | 14838 | 10 | — | 0190-sliders.js |
| withSliders | 14849 | 4 | — | 0190-sliders.js |
| sliderOf | 14856 | 9 | — | 0190-sliders.js |
| sliderSet | 14865 | 5 | — | 0190-sliders.js |
| sliderValues | 14870 | 5 | — | 0190-sliders.js |
| sliderShown | 14875 | 1 | — | 0190-sliders.js |
| sliderBox | 14878 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 15006 | 22 | — | 0190-sliders.js |
| sliderGif | 15030 | 39 | — | 0190-sliders.js |
| frameWithBand | 15070 | 12 | — | 0190-sliders.js |
| closedCurve | 15084 | 6 | — | 0190-sliders.js |
| selfCrossings | 15096 | 35 | — | 0190-sliders.js |
| crossesItself | 15131 | 40 | — | 0190-sliders.js |
| polarCover | 15180 | 42 | — | 0190-sliders.js |
| overlapShare | 15222 | 38 | — | 0190-sliders.js |
| polarAreaParts | 15262 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 15293 | 1 | — | 0190-sliders.js |
| curveValue | 15294 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 15315 | 23 | — | 0190-sliders.js |
| computeCurves | 15338 | 12 | — | 0190-sliders.js |
| curvesBox | 15351 | 8 | — | 0190-sliders.js |
| drawCurves | 15359 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 15379 | 10 | — | 0190-sliders.js |
| openPlot | 15389 | 213 | — | 0190-sliders.js |
| openPlotWith | 15610 | 30 | — | 0190-sliders.js |
| askEngine | 15645 | 4 | — | 0190-sliders.js |
| askNumber | 15654 | 4 | — | 0190-sliders.js |
| askText | 15660 | 1 | — | 0190-sliders.js |
| withoutC | 15664 | 8 | — | 0190-sliders.js |
| applyPending | 15673 | 45 | — | 0190-sliders.js |
| compute | 15732 | 100 | — | 0190-sliders.js |
| autoView | 15832 | 58 | — | 0190-sliders.js |
| ctlRoom | 15891 | 4 | — | 0190-sliders.js |
| withoutRoom | 15896 | 5 | — | 0190-sliders.js |
| gifRoom | 15902 | 5 | — | 0190-sliders.js |
| niceStep | 15907 | 6 | — | 0190-sliders.js |
| fmt | 15914 | 7 | — | 0190-sliders.js |
| gridValues | 15923 | 8 | — | 0190-sliders.js |
| viewOk | 15932 | 4 | — | 0190-sliders.js |
| draw | 15936 | 108 | — | 0190-sliders.js |
| gripX | 16046 | 1 | — | 0190-sliders.js |
| drawAreaEdges | 16047 | 28 | — | 0190-sliders.js |
| shortValue | 16077 | 10 | — | 0190-sliders.js |
| zoom | 16087 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 16118 | 134 | — | 0190-sliders.js |
| showPoint | 16252 | 22 | — | 0190-sliders.js |
| setItems | 16275 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 16307 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 16355 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 16356 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 16361 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 16380 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 16384 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 16385 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 16400 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 16429 | 10 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 16443 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 16468 | 53 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 16531 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 16536 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 16537 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 16539 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 16543 | 10 | — | 0210-integrals-for-lengths-areas.js |
| arcText | 16555 | 13 | — | 0210-integrals-for-lengths-areas.js |
| symText | 16569 | 5 | — | 0210-integrals-for-lengths-areas.js |
| surfaceText | 16575 | 4 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 16584 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 16610 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 16628 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 16652 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 16664 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 16673 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 16676 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 16678 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 16686 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 16706 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 16729 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 16737 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 16739 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 16753 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 16779 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 16781 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 16787 | 15 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16809 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16811 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16831 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16854 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16860 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16868 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16890 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16921 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16927 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16937 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16969 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16989 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16991 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 17001 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 17019 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 17027 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 17036 | 27 | — | 0220-only-where-the-functions.js |
| intersectParts | 17066 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 17078 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 17091 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 17093 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 17098 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 17104 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 17105 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 17107 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 17108 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 17115 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 17125 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 17133 | 51 | — | 0220-only-where-the-functions.js |
| cuspsOf | 17185 | 19 | — | 0220-only-where-the-functions.js |
| arcByValues | 17206 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 17211 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 17219 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 17234 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 17266 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 17335 | 65 | — | 0230-area.js |
| syncAreaBox | 17401 | 8 | — | 0230-area.js |
| setAreaOpen | 17411 | 11 | — | 0230-area.js |
| revToggled | 17424 | 11 | — | 0230-area.js |
| revFailed | 17443 | 6 | — | 0230-area.js |
| revLit | 17449 | 1 | — | 0230-area.js |
| revTo3d | 17450 | 25 | — | 0230-area.js |
| revHint | 17477 | 13 | — | 0230-area.js |
| revReady | 17492 | 7 | — | 0230-area.js |
| buildShapes | 17503 | 27 | — | 0230-area.js |
| buildShapes2d | 17530 | 1 | — | 0230-area.js |
| drawShape2d | 17533 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 17545 | 23 | — | 0230-area.js |
| areaG | 17568 | 1 | — | 0230-area.js |
| areaTyped | 17572 | 1 | — | 0230-area.js |
| areaPairChanged | 17573 | 69 | — | 0230-area.js |
| areaEdgeMoved | 17645 | 16 | — | 0230-area.js |
| findCrossings | 17665 | 52 | — | 0230-area.js |
| crossingsOver | 17720 | 12 | — | 0230-area.js |
| placeDigits | 17735 | 1 | — | 0230-area.js |
| short | 17736 | 1 | — | 0230-area.js |
| splitRoots | 17738 | 8 | — | 0230-area.js |
| computeArea | 17749 | 12 | — | 0230-area.js |
| areaNotDrawn | 17762 | 10 | — | 0230-area.js |
| areaKey | 17773 | 4 | — | 0230-area.js |
| showAreaMode | 17777 | 7 | — | 0230-area.js |
| setAreaMode | 17784 | 11 | — | 0230-area.js |
| revealArea | 17796 | 9 | — | 0230-area.js |
| computeAreaOnly | 17806 | 95 | — | 0230-area.js |
| seriesY | 17903 | 11 | — | 0230-area.js |
| drawArea | 17914 | 88 | — | 0230-area.js |
| fmtK | 18003 | 5 | — | 0230-area.js |
| revState | 18009 | 4 | — | 0230-area.js |
| revUndoable | 18013 | 12 | — | 0230-area.js |
| revRestore | 18025 | 7 | — | 0230-area.js |
| revOpen | 18033 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 18052 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 18053 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 18055 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 18060 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 18072 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 18075 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 18088 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 18103 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 18152 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 18159 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 18166 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 18177 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 18200 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 18221 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 18235 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 18245 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 18249 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 18304 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 18306 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 18452 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 18479 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 18570 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 18716 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 18748 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 18761 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 18777 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 18778 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 18780 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 18792 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 18805 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 18812 | 4 | — | 0240-solids-of-revolution.js |
| radText | 18816 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18827 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 19033 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 19050 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 19216 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 19234 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 19237 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 19261 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 19281 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 19288 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 19313 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 19326 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 19392 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 19505 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 19540 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 19553 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 19583 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 19605 | 1 | — | 0260-volume.js |
| shapeTo3d | 19607 | 7 | — | 0260-volume.js |
| buildVolume3d | 19614 | 147 | — | 0260-volume.js |
| volumeAuto | 19763 | 10 | — | 0260-volume.js |
| volumeAndSurface | 19775 | 7 | — | 0260-volume.js |
| drawSphere | 19784 | 26 | — | 0260-volume.js |
| clearVolume | 19811 | 8 | — | 0260-volume.js |
| setVolumeShade | 19821 | 15 | — | 0260-volume.js |
| solidNow | 19844 | 7 | — | 0260-volume.js |
| showSolidValues | 19851 | 17 | — | 0260-volume.js |
| solidRefresh | 19869 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19874 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19881 | 30 | — | 0260-volume.js |
| volumeSetup | 19912 | 10 | — | 0260-volume.js |
| realRegion | 19932 | 10 | — | 0260-volume.js |
| findRealRegion | 19942 | 58 | — | 0260-volume.js |
| signChanges | 20001 | 9 | — | 0260-volume.js |
| polar | 20010 | 1 | — | 0260-volume.js |
| regionExpr | 20013 | 6 | — | 0260-volume.js |
| regionNumeric | 20021 | 10 | — | 0260-volume.js |
| regionDigits | 20032 | 1 | — | 0260-volume.js |
| regionExact | 20038 | 1 | — | 0260-volume.js |
| regionIntegral | 20041 | 8 | — | 0260-volume.js |
| aboutValue | 20050 | 1 | — | 0260-volume.js |
| computeVolume | 20053 | 32 | — | 0260-volume.js |
| encOffer | 20088 | 9 | — | 0260-volume.js |
| computeSurface | 20099 | 71 | — | 0260-volume.js |
| encD | 20193 | 1 | — | 0260-volume.js |
| encGrid | 20195 | 5 | — | 0260-volume.js |
| encParts | 20201 | 22 | — | 0260-volume.js |
| encEdge | 20225 | 14 | — | 0260-volume.js |
| nearSimples | 20240 | 12 | — | 0260-volume.js |
| nearSimple | 20252 | 1 | — | 0260-volume.js |
| shiftSq | 20254 | 1 | — | 0260-volume.js |
| encValues | 20256 | 1 | — | 0260-volume.js |
| encRound | 20258 | 39 | — | 0260-volume.js |
| encRect | 20299 | 33 | — | 0260-volume.js |
| encSum | 20334 | 28 | — | 0260-volume.js |
| encNumeric | 20364 | 6 | — | 0260-volume.js |
| encText | 20371 | 12 | — | 0260-volume.js |
| encExpr | 20385 | 13 | — | 0260-volume.js |
| encIntegral | 20400 | 20 | — | 0260-volume.js |
| encRegion | 20423 | 34 | — | 0260-volume.js |
| computeEnclosed | 20458 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 20548 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 20549 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 20562 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 20574 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 20595 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 20597 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 20697 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 20770 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 20787 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 20787 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 20789 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 20797 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 20812 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 20820 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20826 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20861 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20871 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20883 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20967 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20973 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20982 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 21061 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 21063 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 21072 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 21097 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 21128 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 21194 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 21214 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 21227 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 21238 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 21239 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 21245 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 21303 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 21304 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 21304 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 21305 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 21306 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 21307 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 21308 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 21345 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 21359 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 21360 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 21366 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 21390 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 21399 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 21434 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 21441 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 21444 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 21451 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 21469 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 21476 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 21504 | 6 | — | 0290-3d-plot-1.js |
| hexRgb | 21510 | 1 | — | 0290-3d-plot-1.js |
| build3d | 21511 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 21701 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 21714 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 21764 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 21772 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 21788 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21822 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21840 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21841 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21848 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21854 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21866 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21871 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21886 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21905 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21926 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21976 | 10 | — | 0290-3d-plot-1.js |
| labText | 21987 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21990 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21991 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 22002 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 22017 | 4 | — | 0290-3d-plot-1.js |
| startFill | 22022 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 22041 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 22056 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 22085 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 22087 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 22089 | 1 | — | 0290-3d-plot-1.js |
| digits | 22091 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 22101 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 22105 | 5 | — | 0290-3d-plot-1.js |
| digRound | 22112 | 29 | — | 0290-3d-plot-1.js |
| digText | 22142 | 8 | — | 0290-3d-plot-1.js |
| digPic | 22151 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 22153 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 22155 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 22159 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 22171 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 22251 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 22260 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 22276 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 22283 | 172 | — | 0290-3d-plot-1.js |
| legend3d | 22458 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 22485 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 22514 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 22535 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 22547 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 22560 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 22573 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 22631 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 22634 | 12 | — | 0290-3d-plot-1.js |
| specRims | 22663 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 22741 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 22772 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 22813 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22858 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22865 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22871 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22880 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22885 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22891 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22892 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22893 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22897 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22898 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22899 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22907 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22959 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22983 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 23040 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 23070 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 23103 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 23127 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 23134 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 23193 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 23200 | 177 | — | 0300-3d-plot-2.js |
| matLook | 23411 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 23430 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 23473 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 23476 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 23477 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 23479 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 23483 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 23489 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 23604 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 23653 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 23673 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 23808 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23821 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23878 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23999 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 24164 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 24207 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 24408 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 24429 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 24431 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 24442 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 24461 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 24492 | 1 | — | 0310-3d-plot-3.js |
| pp | 24494 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 24497 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 24504 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 24514 | 5 | — | 0310-3d-plot-3.js |
| earClip | 24521 | 32 | — | 0310-3d-plot-3.js |
| revolve | 24559 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 24599 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 24607 | 5 | — | 0310-3d-plot-3.js |
| extrude | 24614 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 24644 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 24646 | 5 | — | 0310-3d-plot-3.js |
| headPts | 24653 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 24670 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 24684 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 24759 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24874 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24944 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24973 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 25026 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 25051 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 25110 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 25122 | 251 | — | 0310-3d-plot-3.js |
| modelData | 25374 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 25378 | 788 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 26167 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 26180 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 26201 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 26232 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 26452 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 26453 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 26455 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 26464 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 26465 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 26469 | 6 | — | 0330-shapes-area-length-volume.js |
| headVolume | 26477 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 26478 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 26484 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 26495 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 26496 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 26509 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 26542 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 26556 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 26576 | 18 | — | 0330-shapes-area-length-volume.js |
| tankPic | 26598 | 21 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 26621 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 26641 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 26658 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 26663 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 26669 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 26683 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 26684 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 26709 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 26735 | 11 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 26749 | 23 | — | 0330-shapes-area-length-volume.js |
| geoPlain | 26774 | 9 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 26784 | 7 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 26794 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 26821 | 537 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 27368 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 27374 | 1 | — | 0340-solid-from-a-profile.js |
| pfRises | 27378 | 1 | — | 0340-solid-from-a-profile.js |
| pfDec | 27379 | 1 | — | 0340-solid-from-a-profile.js |
| pfFrom | 27380 | 5 | — | 0340-solid-from-a-profile.js |
| pfPoints | 27386 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 27405 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 27463 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 27467 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 27473 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 27481 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 27494 | 211 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 27708 | 50 | sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 27765 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 27768 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 27771 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 27772 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 27773 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 27799 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 27806 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 27818 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 27827 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 27847 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27870 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27876 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27880 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27899 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27937 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27981 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 28015 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 28017 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 28018 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 28024 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 28026 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 28038 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 28051 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 28063 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 28074 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 28093 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 28106 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 28128 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 28135 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 28147 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 28152 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 28197 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 28225 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 28240 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 28288 | 247 | — | 0370-volume-from-measured-values.js |
| showSphere | 28536 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 28561 | 14 | — | 0380-user-definitions.js |
| noteNames | 28576 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 28595 | 8 | — | 0380-user-definitions.js |
| noArgument | 28604 | 1 | — | 0380-user-definitions.js |
| savedForm | 28606 | 5 | — | 0380-user-definitions.js |
| defineAgain | 28611 | 30 | — | 0380-user-definitions.js |
| renameDef | 28645 | 9 | — | 0380-user-definitions.js |
| keepSaved | 28656 | 5 | — | 0380-user-definitions.js |
| defsNow | 28712 | 4 | — | 0380-user-definitions.js |
| definitionBack | 28718 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 28734 | 1 | — | 0380-user-definitions.js |
| openDefs | 28735 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 28890 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 28898 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 28917 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28952 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28963 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28964 | 5 | — | 0400-history-search-selection.js |
| againFor | 28972 | 1 | — | 0400-history-search-selection.js |
| openHistSearch | 28979 | 6 | — | 0400-history-search-selection.js |
| closeHistSearch | 28986 | 8 | histQuery | 0400-history-search-selection.js |
| filterSoon | 28996 | 4 | — | 0400-history-search-selection.js |
| filterHistory | 29000 | 27 | — | 0400-history-search-selection.js |
| fitSelBar | 29048 | 9 | — | 0400-history-search-selection.js |
| openHistSelect | 29060 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 29081 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 29093 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 29106 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 29119 | 1 | — | 0400-history-search-selection.js |
| selParts | 29123 | 9 | — | 0400-history-search-selection.js |
| updateSelected | 29132 | 48 | — | 0400-history-search-selection.js |
| selKey | 29185 | 1 | — | 0400-history-search-selection.js |
| selJudge | 29186 | 27 | — | 0400-history-search-selection.js |
| selUnitsWhy | 29214 | 22 | — | 0400-history-search-selection.js |
| lineDecimal | 29243 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 29251 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 29280 | 6 | — | 0400-history-search-selection.js |
| sameUnit | 29287 | 12 | — | 0400-history-search-selection.js |
| numbersOf | 29301 | 15 | — | 0400-history-search-selection.js |
| putSum | 29317 | 37 | — | 0400-history-search-selection.js |
| selMore | 29354 | 37 | — | 0400-history-search-selection.js |
| numbersTo | 29392 | 5 | — | 0400-history-search-selection.js |
| copySelected | 29397 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 29409 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 29410 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 29426 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 29435 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 29473 | 12 | — | 0410-memory-keys.js |
| memDecimal | 29487 | 7 | — | 0410-memory-keys.js |
| showMemory | 29494 | 12 | — | 0410-memory-keys.js |
| memOp | 29512 | 19 | memory | 0410-memory-keys.js |
| unitNow | 29532 | 1 | — | 0410-memory-keys.js |
| memRecall | 29541 | 3 | — | 0410-memory-keys.js |
| memAdd | 29546 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_26 | 29621 | 11 | — | 0420-what-is-new.js |
| NEWS_251 | 29632 | 5 | — | 0420-what-is-new.js |
| NEWS_25 | 29637 | 13 | — | 0420-what-is-new.js |
| NEWS_24 | 29652 | 17 | — | 0420-what-is-new.js |
| NEWS_231 | 29670 | 15 | — | 0420-what-is-new.js |
| NEWS_23 | 29685 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 29702 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 29707 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 29724 | 9 | — | 0420-what-is-new.js |
| newsOlder | 29734 | 5 | — | 0420-what-is-new.js |
| CARDS | 29741 | 11 | — | 0420-what-is-new.js |
| tryTextbook | 29753 | 5 | — | 0420-what-is-new.js |
| closeNews | 29760 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 29761 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 29805 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 29828 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 29829 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 29832 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 29843 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 29845 | 4 | — | 0430-display-digits-per-screen.js |
| deviceRegion | 29873 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 29879 | 7 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 29887 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 29892 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 29902 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 29952 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 29954 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 29970 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 29980 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 29990 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 29998 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 30000 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 30021 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 30043 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 30061 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 30070 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 30087 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 30090 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 30096 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 30105 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 30115 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 30126 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 30151 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 30155 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 30162 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 30183 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 30184 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 30198 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 30204 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 30210 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 30225 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 30329 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 30336 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 30364 | 4 | — | 0440-everyday-calculations.js |
| readBox | 30370 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 30379 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 30386 | 4 | — | 0440-everyday-calculations.js |
| monthsOf | 30393 | 1 | — | 0440-everyday-calculations.js |
| decOf | 30399 | 3 | — | 0440-everyday-calculations.js |
| decShown | 30404 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 30409 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 30410 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 30411 | 7 | — | 0440-everyday-calculations.js |
| numBox | 30420 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 30425 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 30436 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 30443 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 30467 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 30470 | 12 | — | 0440-everyday-calculations.js |
| notNumber | 30484 | 1 | — | 0440-everyday-calculations.js |
| oddBox | 30485 | 4 | — | 0440-everyday-calculations.js |
| toolSaved | 30494 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 30525 | 1 | — | 0440-everyday-calculations.js |
| taxRates | 30535 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 30540 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 30543 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 30546 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 30550 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 30561 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 30580 | 259 | — | 0440-everyday-calculations.js |
| showTable | 30841 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 30858 | 1 | — | 0440-everyday-calculations.js |
| csvText | 30860 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 30868 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 30872 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 30879 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 30888 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 30895 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 30902 | 14 | — | 0440-everyday-calculations.js |
| ROUNDING | 30925 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 30926 | 1 | — | 0440-everyday-calculations.js |
| kindOfRead | 30932 | 4 | — | 0440-everyday-calculations.js |
| unitButtons | 30936 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 30948 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 30962 | 63 | — | 0440-everyday-calculations.js |
| openPercentTool | 31026 | 29 | — | 0440-everyday-calculations.js |
| PIECE | 31059 | 1 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 31060 | 81 | — | 0440-everyday-calculations.js |
| splitExact | 31149 | 13 | — | 0440-everyday-calculations.js |
| moneyExamples | 31166 | 4 | — | 0440-everyday-calculations.js |
| amountSaid | 31171 | 6 | — | 0440-everyday-calculations.js |
| openSplitTool | 31177 | 33 | — | 0440-everyday-calculations.js |
| fxOf | 31215 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 31217 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 31219 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 31222 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 31229 | 1 | — | 0440-everyday-calculations.js |
| grown | 31232 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 31237 | 111 | — | 0440-everyday-calculations.js |
| yearLabel | 31351 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 31353 | 34 | — | 0440-everyday-calculations.js |
| investLine | 31393 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 31400 | 1 | — | 0445-everyday-calculations-2.js |
| money | 31402 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 31403 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 31405 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 31405 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 31407 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 31409 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 31412 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 31416 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 31416 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 31418 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 31419 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 31420 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 31422 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 31424 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 31437 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 31441 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 31442 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 31446 | 57 | — | 0445-everyday-calculations-2.js |
| buyParts | 31506 | 8 | — | 0445-everyday-calculations-2.js |
| buyLine | 31514 | 7 | — | 0445-everyday-calculations-2.js |
| buyLines | 31521 | 10 | — | 0445-everyday-calculations-2.js |
| buyPairs | 31536 | 88 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 31625 | 93 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 31724 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 31798 | 49 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 31849 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 31926 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 31970 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 31980 | 58 | — | 0445-everyday-calculations-2.js |
| eraOf | 32042 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 32049 | 1 | — | 0445-everyday-calculations-2.js |
| noYear | 32054 | 4 | — | 0445-everyday-calculations-2.js |
| readAs | 32059 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 32060 | 21 | — | 0445-everyday-calculations-2.js |
| dayNum | 32081 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 32082 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 32083 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 32085 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 32088 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 32089 | 46 | — | 0445-everyday-calculations-2.js |
| parseHM | 32136 | 18 | — | 0445-everyday-calculations-2.js |
| hmText | 32154 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 32158 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 32164 | 6 | — | 0445-everyday-calculations-2.js |
| bareMin | 32172 | 1 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 32173 | 39 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 32221 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 32237 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 32239 | 5 | — | 0460-statistics-1.js |
| statNum | 32245 | 12 | — | 0460-statistics-1.js |
| statNumAll | 32260 | 5 | — | 0460-statistics-1.js |
| statVal | 32269 | 4 | — | 0460-statistics-1.js |
| statPlain | 32281 | 3 | — | 0460-statistics-1.js |
| statTextTo | 32292 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 32304 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 32316 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 32329 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 32336 | 4 | — | 0460-statistics-1.js |
| statMedian | 32346 | 1 | — | 0460-statistics-1.js |
| statSum | 32350 | 5 | — | 0460-statistics-1.js |
| statDevs | 32357 | 4 | — | 0460-statistics-1.js |
| statOne | 32362 | 17 | — | 0460-statistics-1.js |
| allSame | 32382 | 1 | — | 0460-statistics-1.js |
| statLine | 32385 | 17 | — | 0460-statistics-1.js |
| statR2 | 32405 | 9 | — | 0460-statistics-1.js |
| statModels | 32415 | 112 | — | 0460-statistics-1.js |
| NOTE_EX | 32540 | 5 | — | 0460-statistics-1.js |
| noteAmount | 32554 | 1 | — | 0460-statistics-1.js |
| notePut | 32555 | 1 | — | 0460-statistics-1.js |
| noteSum | 32556 | 1 | — | 0460-statistics-1.js |
| cellPut | 32559 | 1 | — | 0460-statistics-1.js |
| cellSum | 32560 | 1 | — | 0460-statistics-1.js |
| noteExpand | 32561 | 21 | — | 0460-statistics-1.js |
| slipKey | 32610 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 32612 | 155 | — | 0460-statistics-1.js |
| importDecode | 32784 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 32802 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 32823 | 7 | — | 0460-statistics-1.js |
| importParse | 32831 | 33 | — | 0460-statistics-1.js |
| importFailText | 32864 | 12 | — | 0460-statistics-1.js |
| messageSheet | 32878 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 32893 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 32969 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 32993 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 32999 | 2 | — | 0460-statistics-1.js |
| noteWord | 33003 | 1 | — | 0460-statistics-1.js |
| noteUses | 33005 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 33019 | 708 | statImport | 0460-statistics-1.js |
| statLgamma | 33732 | 9 | — | 0470-statistics-2.js |
| DISTS | 33742 | 7 | — | 0470-statistics-2.js |
| distCheck | 33751 | 7 | — | 0470-statistics-2.js |
| distPdf | 33759 | 14 | — | 0470-statistics-2.js |
| distMoments | 33794 | 7 | — | 0470-statistics-2.js |
| distRange | 33801 | 8 | — | 0470-statistics-2.js |
| distExpr | 33815 | 14 | — | 0470-statistics-2.js |
| chisqQuantile | 33830 | 12 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 33850 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 33893 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 33921 | 15 | — | 0470-statistics-2.js |
| niceTicks | 33937 | 8 | — | 0470-statistics-2.js |
| tickNum | 33945 | 1 | — | 0470-statistics-2.js |
| binStep | 33949 | 10 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 33960 | 1 | — | 0470-statistics-2.js |
| fitLocked | 33962 | 1 | — | 0470-statistics-2.js |
| statsNow | 33968 | 1 | — | 0470-statistics-2.js |
| statsWith | 33975 | 7 | — | 0470-statistics-2.js |
| statOneDec | 33987 | 20 | — | 0470-statistics-2.js |
| statSqrt | 34010 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 34024 | 753 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 34781 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 34787 | 5 | — | 0470-statistics-2.js |
| unitKind | 34805 | 1 | — | 0470-statistics-2.js |
| convUnits | 34808 | 1 | — | 0470-statistics-2.js |
| unitShort | 34810 | 1 | — | 0470-statistics-2.js |
| unitName | 34812 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 34814 | 1 | — | 0470-statistics-2.js |
| unitKindName | 34815 | 1 | — | 0470-statistics-2.js |
| unitGroup | 34817 | 1 | — | 0470-statistics-2.js |
| unitBeside | 34819 | 4 | — | 0470-statistics-2.js |
| plainText | 34829 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 34831 | 6 | — | 0470-statistics-2.js |
| currencySign | 34838 | 6 | — | 0470-statistics-2.js |
| currencyOtherSigns | 34845 | 5 | — | 0470-statistics-2.js |
| unitFlag | 34851 | 1 | — | 0470-statistics-2.js |
| usualUnits | 34853 | 2 | — | 0470-statistics-2.js |
| lastUnits | 34856 | 1 | — | 0470-statistics-2.js |
| unitParts | 34858 | 13 | — | 0470-statistics-2.js |
| unitWords | 34872 | 1 | — | 0470-statistics-2.js |
| unitFind | 34874 | 21 | — | 0470-statistics-2.js |
| pickUnit | 34896 | 33 | — | 0470-statistics-2.js |
| openConverter | 34931 | 5 | — | 0470-statistics-2.js |
| convertPane | 34943 | 6 | — | 0470-statistics-2.js |
| buildConverter | 34950 | 260 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolMatches | 35414 | 7 | — | 0480-tools-1.js |
| toolTexts | 35426 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 35439 | 1 | — | 0480-tools-1.js |
| loadIT0 | 35448 | 4 | — | 0480-tools-1.js |
| toolMoment | 35457 | 1 | — | 0480-tools-1.js |
| toolCopy | 35458 | 1 | — | 0480-tools-1.js |
| toolKeep | 35459 | 1 | — | 0480-tools-1.js |
| toolMemo | 35461 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 35462 | 1 | — | 0480-tools-1.js |
| itApi | 35463 | 8 | — | 0480-tools-1.js |
| loadCAD | 35472 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 35478 | 4 | — | 0480-tools-1.js |
| cadApi | 35482 | 12 | — | 0480-tools-1.js |
| openCAD | 35494 | 4 | — | 0480-tools-1.js |
| pickCad | 35500 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 35525 | 8 | — | 0480-tools-1.js |
| cadArrived | 35533 | 26 | — | 0480-tools-1.js |
| loadAR | 35560 | 1 | — | 0480-tools-1.js |
| loadAR0 | 35563 | 4 | — | 0480-tools-1.js |
| arApi | 35569 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 35576 | 3 | — | 0480-tools-1.js |
| loadTech | 35582 | 4 | — | 0480-tools-1.js |
| jsonOf | 35586 | 1 | — | 0480-tools-1.js |
| techApi | 35587 | 23 | — | 0480-tools-1.js |
| openTech | 35610 | 3 | — | 0480-tools-1.js |
| openToolLine | 35614 | 1 | — | 0480-tools-1.js |
| itKindOf | 35619 | 17 | — | 0480-tools-1.js |
| itWork | 35636 | 4 | — | 0480-tools-1.js |
| itPreview | 35641 | 8 | — | 0480-tools-1.js |
| itCommit | 35650 | 13 | — | 0480-tools-1.js |
| updateItBand | 35666 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 35682 | 3 | — | 0480-tools-1.js |
| useTool | 35685 | 12 | — | 0480-tools-1.js |
| toolRow | 35697 | 5 | — | 0480-tools-1.js |
| openTools | 35703 | 61 | — | 0480-tools-1.js |
| PH_CATS | 35773 | 2 | — | 0480-tools-1.js |
| PV | 35776 | 23 | — | 0480-tools-1.js |
| PHYS | 35801 | 146 | — | 0480-tools-1.js |
| typedSig | 35949 | 8 | — | 0480-tools-1.js |
| sigRound | 35961 | 17 | — | 0480-tools-1.js |
| unitShow | 35979 | 1 | — | 0480-tools-1.js |
| supNum | 35980 | 1 | — | 0480-tools-1.js |
| unitDim | 35983 | 8 | — | 0480-tools-1.js |
| closedExpr | 35994 | 1 | — | 0480-tools-1.js |
| physValue | 35995 | 16 | — | 0480-tools-1.js |
| physParse | 36012 | 6 | — | 0480-tools-1.js |
| physAsk | 36031 | 1 | — | 0480-tools-1.js |
| physGate | 36033 | 25 | — | 0480-tools-1.js |
| physSolve | 36058 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 36110 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 36307 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 36308 | 1 | — | 0480-tools-1.js |
| prRng | 36311 | 5 | — | 0480-tools-1.js |
| prGcd | 36316 | 1 | — | 0480-tools-1.js |
| prQ | 36317 | 1 | — | 0480-tools-1.js |
| prQtext | 36318 | 1 | — | 0480-tools-1.js |
| prPoly | 36321 | 9 | — | 0480-tools-1.js |
| prMake | 36331 | 75 | — | 0480-tools-1.js |
| prSteps | 36407 | 1 | — | 0480-tools-1.js |
| prAsk | 36408 | 6 | — | 0480-tools-1.js |
| prAnswer | 36415 | 8 | — | 0480-tools-1.js |
| prParts | 36424 | 7 | — | 0480-tools-1.js |
| prJudge | 36432 | 23 | — | 0480-tools-1.js |
| prHint | 36456 | 11 | — | 0480-tools-1.js |
| prRedo | 36467 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 36468 | 1 | — | 0480-tools-1.js |
| prRedoDel | 36469 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 36473 | 2 | — | 0480-tools-1.js |
| prIsIT | 36475 | 1 | — | 0480-tools-1.js |
| prSub | 36476 | 1 | — | 0480-tools-1.js |
| prGroup4 | 36477 | 1 | — | 0480-tools-1.js |
| prMakeIT | 36478 | 76 | — | 0480-tools-1.js |
| prAskIT | 36554 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 36580 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 36592 | 18 | — | 0480-tools-1.js |
| prHintIT | 36611 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 36639 | 32 | — | 0480-tools-1.js |
| itGoName | 36787 | 6 | — | 0490-tools-2.js |
| itGo | 36793 | 4 | — | 0490-tools-2.js |
| itIndexInto | 36798 | 23 | — | 0490-tools-2.js |
| openITIndex | 36821 | 12 | — | 0490-tools-2.js |
| prPrintPage | 36835 | 13 | — | 0490-tools-2.js |
| prPrint | 36848 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 36858 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 36968 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 37052 | 1 | — | 0490-tools-2.js |
| cardOf | 37061 | 1 | — | 0490-tools-2.js |
| levelName | 37062 | 1 | — | 0490-tools-2.js |
| openLearn | 37063 | 31 | — | 0490-tools-2.js |
| cardGraph | 37095 | 37 | — | 0490-tools-2.js |
| cardExample | 37136 | 18 | — | 0490-tools-2.js |
| cardSection | 37154 | 1 | — | 0490-tools-2.js |
| symLearned | 37171 | 1 | — | 0490-tools-2.js |
| symDictInto | 37172 | 25 | — | 0490-tools-2.js |
| symExample | 37201 | 7 | — | 0490-tools-2.js |
| symSlider | 37209 | 28 | — | 0490-tools-2.js |
| openSymCard | 37238 | 25 | — | 0490-tools-2.js |
| openSymPractice | 37265 | 33 | — | 0490-tools-2.js |
| openCard | 37299 | 35 | — | 0490-tools-2.js |
| autoArgs | 37335 | 1 | — | 0490-tools-2.js |
| openAutoCard | 37336 | 28 | — | 0490-tools-2.js |
| keyWhere | 37368 | 8 | — | 0490-tools-2.js |
| howShown | 37376 | 1 | — | 0490-tools-2.js |
| howGo | 37377 | 1 | — | 0490-tools-2.js |
| howRow | 37378 | 9 | — | 0490-tools-2.js |
| cardForLine | 37388 | 24 | — | 0490-tools-2.js |
| cardKeys | 37413 | 1 | — | 0490-tools-2.js |
| cardHow | 37418 | 7 | — | 0490-tools-2.js |
| lsE | 37426 | 1 | — | 0490-tools-2.js |
| lsS | 37427 | 1 | — | 0490-tools-2.js |
| ownText | 37429 | 1 | — | 0490-tools-2.js |
| lessonFill | 37440 | 10 | — | 0490-tools-2.js |
| prHow | 37452 | 1 | — | 0490-tools-2.js |
| unitSheet | 37455 | 10 | — | 0490-tools-2.js |
| newestLine | 37468 | 1 | — | 0490-tools-2.js |
| openToolId | 37469 | 1 | — | 0490-tools-2.js |
| open3dTry | 37471 | 7 | — | 0490-tools-2.js |
| needLine | 37478 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 37479 | 36 | — | 0490-tools-2.js |
| openAppCard | 37515 | 9 | — | 0490-tools-2.js |
| ownFormulas | 37534 | 4 | — | 0490-tools-2.js |
| openAreaTool | 37539 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 37547 | 7 | — | 0490-tools-2.js |
| TYPED_FORMS | 37557 | 22 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 37591 | 8 | — | 0500-lists.js |
| openLists | 37599 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 37623 | 2 | — | 0510-result-actions.js |
| copyActs | 37625 | 1 | — | 0510-result-actions.js |
| valueSheet | 37626 | 6 | — | 0510-result-actions.js |
| resultSheet | 37640 | 11 | — | 0510-result-actions.js |
| shownToEngine | 37653 | 7 | — | 0510-result-actions.js |
| keepResult | 37668 | 8 | — | 0510-result-actions.js |
| keepResultLine | 37678 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| settingsSearch | 37864 | 24 | — | 0520-settings.js |
| openSettings | 37888 | 209 | S, lastSaved | 0520-settings.js |
| settingsChanged | 38097 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 38139 | 1 | — | 0520-settings.js |
| updateChips | 38140 | 12 | — | 0520-settings.js |
| fitBar | 38160 | 6 | — | 0520-settings.js |
| fitEntry | 38186 | 33 | — | 0520-settings.js |
| fieldInSight | 38221 | 6 | — | 0520-settings.js |
| setPrecisionNow | 38231 | 10 | — | 0520-settings.js |
| precisionOther | 38242 | 6 | — | 0520-settings.js |
| cycle | 38248 | 7 | — | 0520-settings.js |
| quickNow | 38259 | 1 | — | 0520-settings.js |
| quickSheet | 38260 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 38282 | 6 | — | 0520-settings.js |
| saveSettings | 38293 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 38311 | 5 | — | 0530-about.js |
| shareApp | 38317 | 6 | — | 0530-about.js |
| sendFeedback | 38325 | 9 | — | 0530-about.js |
| openAbout | 38334 | 53 | — | 0530-about.js |
| loadLicenses | 38388 | 10 | — | 0530-about.js |
| openLicenses | 38398 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 38427 | 1 | — | 0540-pro.js |
| proPrompt | 38433 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 38470 | 5 | — | 0540-pro.js |
| openTerms | 38478 | 1 | — | 0540-pro.js |
| cautionLine | 38484 | 4 | — | 0540-pro.js |
| joinSentences | 38489 | 4 | — | 0540-pro.js |
| PRO_FIXED | 38494 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 38506 | 1 | — | 0540-pro.js |
| PRO_LINE | 38508 | 24 | — | 0540-pro.js |
| PRO_INFO | 38533 | 32 | — | 0540-pro.js |
| proFeatures | 38569 | 7 | — | 0540-pro.js |
| proIco | 38599 | 6 | — | 0540-pro.js |
| freeFeatures | 38606 | 6 | — | 0540-pro.js |
| openPro | 38612 | 7 | — | 0540-pro.js |
| proStrip | 38623 | 18 | — | 0540-pro.js |
| fillPro | 38641 | 78 | — | 0540-pro.js |
| buyPro | 38719 | 4 | — | 0540-pro.js |
| restorePro | 38723 | 5 | — | 0540-pro.js |
| proChanged | 38729 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 38745 | 30 | — | 0550-export.js |
| plainNumber | 38780 | 4 | — | 0550-export.js |
| clearHistImport | 38792 | 4 | histImport | 0550-export.js |
| importHistory | 38796 | 6 | histImport | 0550-export.js |
| csvContext | 38817 | 6 | — | 0550-export.js |
| readContext | 38823 | 13 | — | 0550-export.js |
| mapSnapshot | 38836 | 1 | — | 0550-export.js |
| fitFormOk | 38841 | 1 | — | 0550-export.js |
| histArith | 38842 | 1 | — | 0550-export.js |
| histValueOk | 38843 | 1 | — | 0550-export.js |
| saysExact | 38846 | 1 | — | 0550-export.js |
| keptValueOk | 38847 | 1 | — | 0550-export.js |
| histDec | 38855 | 1 | — | 0550-export.js |
| histValueCell | 38874 | 1 | — | 0550-export.js |
| histSolFits | 38877 | 9 | — | 0550-export.js |
| histValueFits | 38889 | 21 | — | 0550-export.js |
| histToolFromFile | 38914 | 15 | — | 0550-export.js |
| exprForm | 38933 | 1 | — | 0550-export.js |
| histKeyExpr | 38934 | 1 | — | 0550-export.js |
| histFromComma | 38936 | 7 | — | 0550-export.js |
| histFromFile | 38947 | 6 | — | 0550-export.js |
| histExprFromFile | 38956 | 4 | — | 0550-export.js |
| histMinute | 38962 | 1 | — | 0550-export.js |
| histFileSame | 38975 | 23 | — | 0550-export.js |
| histAnswerKey | 39001 | 6 | — | 0550-export.js |
| histSameLine | 39010 | 2 | — | 0550-export.js |
| renumberRead | 39016 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 39031 | 6 | — | 0550-export.js |
| parseHistoryFile | 39038 | 102 | — | 0550-export.js |
| histCsvKey | 39166 | 1 | — | 0550-export.js |
| readHistoryFile | 39175 | 85 | histPinned | 0550-export.js |
| historyFileText | 39264 | 1 | — | 0550-export.js |
| exportHistory | 39267 | 18 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 39291 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 39296 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 39304 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 39314 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 39320 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 39329 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 39347 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 39377 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 39400 | 7 | — | 0560-quick-ways-into-the.js |
| saveText | 39412 | 11 | savingWhat | 0560-quick-ways-into-the.js |
| fileSaved | 39423 | 15 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 39464 | 7 | — | 0570-back-pause.js |
| resetKeys | 39475 | 5 | — | 0570-back-pause.js |
| resetSheet | 39480 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 39505 | 12 | — | 0570-back-pause.js |
| undoReady | 39519 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 39523 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 39525 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 39528 | 7 | — | 0570-back-pause.js |
| resetAll | 39535 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 39565 | 5 | — | 0570-back-pause.js |
| putBackDefs | 39574 | 23 | — | 0570-back-pause.js |
| defsOf | 39597 | 1 | — | 0570-back-pause.js |
| namesGone | 39599 | 10 | — | 0570-back-pause.js |
| putBackLater | 39612 | 7 | — | 0570-back-pause.js |
| lostSheet | 39621 | 10 | — | 0570-back-pause.js |
| resetUndo | 39631 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 39692 | 7 | — | 0570-back-pause.js |
| backupPartOf | 39701 | 4 | — | 0570-back-pause.js |
| plainObj | 39705 | 1 | — | 0570-back-pause.js |
| keptInner | 39707 | 1 | — | 0570-back-pause.js |
| nameOk | 39709 | 1 | — | 0570-back-pause.js |
| textOk | 39710 | 1 | — | 0570-back-pause.js |
| defVarOk | 39711 | 1 | — | 0570-back-pause.js |
| defFuncOk | 39712 | 1 | — | 0570-back-pause.js |
| symIdsOk | 39715 | 2 | — | 0570-back-pause.js |
| backupValue | 39718 | 57 | — | 0570-back-pause.js |
| backupCheck | 39778 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 39827 | 4 | — | 0570-back-pause.js |
| utf8Size | 39852 | 10 | — | 0570-back-pause.js |
| megabytes | 39862 | 1 | — | 0570-back-pause.js |
| groupedInt | 39863 | 1 | — | 0570-back-pause.js |
| backupOver | 39865 | 35 | — | 0570-back-pause.js |
| backupData | 39901 | 24 | — | 0570-back-pause.js |
| backupExport | 39925 | 31 | — | 0570-back-pause.js |
| backupSaved | 39957 | 12 | — | 0570-back-pause.js |
| backupImportPick | 39971 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 39989 | 13 | — | 0570-back-pause.js |
| backupArrived | 40003 | 7 | — | 0570-back-pause.js |
| backupSheet | 40011 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 40041 | 1 | — | 0570-back-pause.js |
| defineEach | 40043 | 13 | — | 0570-back-pause.js |
| backupApply | 40056 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 40107 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 40108 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 40141 | 3 | — | 0580-boot.js |
| activeSkin | 40144 | 1 | — | 0580-boot.js |
| skinFace | 40146 | 6 | — | 0580-boot.js |
| openSettingAt | 40153 | 8 | — | 0580-boot.js |
| openThemes | 40162 | 5 | — | 0580-boot.js |
| closeSkinTip | 40172 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 40173 | 21 | skinTip | 0580-boot.js |
| tellBars | 40197 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 40207 | 7 | — | 0580-boot.js |
| addKeyHint | 40215 | 4 | — | 0580-boot.js |
| syncKeyHints | 40219 | 6 | — | 0580-boot.js |
| fitKeyHints | 40227 | 13 | — | 0580-boot.js |
| applyTheme | 40241 | 26 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 40275 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 40301 | 18 | — | 0580-boot.js |
| chooseLanguage | 40322 | 5 | — | 0580-boot.js |
| langAutoLabel | 40328 | 5 | — | 0580-boot.js |
| langAutoNote | 40333 | 1 | — | 0580-boot.js |
| setLanguage | 40334 | 27 | — | 0580-boot.js |
| laterScript | 40390 | 23 | — | 0580-boot.js |
| holdTaps | 40415 | 18 | — | 0580-boot.js |
| readKatex | 40434 | 19 | — | 0580-boot.js |
| wordsMoved | 40457 | 7 | — | 0580-boot.js |
| afterStart | 40464 | 1 | — | 0580-boot.js |
| boot | 40465 | 38 | — | 0580-boot.js |
| startEngine | 40505 | 1 | engineTry | 0580-boot.js |
| tryEngine | 40507 | 47 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
| bootInTwo | 40554 | 7 | — | 0580-boot.js |
