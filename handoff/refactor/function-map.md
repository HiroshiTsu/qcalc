# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 40,277、ページの関数の一番上の関数 1,847、共有の変数（let）119。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 25163 | 788 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 33726 | 752 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 32721 | 708 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 26606 | 537 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5995 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 34651 | 260 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| simpleTool | 30343 | 252 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| modelOverlay | 24907 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 28071 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| openPlot | 15178 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openProfileTool | 27279 | 209 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| openSettings | 37583 | 209 | settings | 0520-settings.js |
| curveSolidShape | 18613 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidPaint | 23992 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9993 | 190 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 21296 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 35811 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22985 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 22068 | 172 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18836 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 12541 | 161 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| liquidMesh | 23784 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 32314 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 28518 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 19400 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 35502 | 146 | tools | 0480-tools-1.js |
| revShells | 18092 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 18356 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5293 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15907 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12711 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| editTarget | 2922 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| histPinned | 1962 | 7 | 9 | addToolLine, commitWork, keepResultLine, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| histNo | 1783 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11737 | 39 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1969 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2480 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 28699 | 5 | 3 | autoUpdateRates, openRates, tryEngine |
| olderLeft | 9118 | 4 | 3 | commitWork, drawOlder, renderHistory |
| selLast | 28842 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 32593 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1966 | 63 | 2 | keepLine, releaseKept |
| histSel | 1943 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1971 | 8 | 2 | liveCell, liveCellOff |
| page | 2247 | 8 | 2 | setPage, settingsChanged |
| sugData | 13909 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1945 | 5 | 2 | memAdd, memOp |
| backupTip | 39800 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1943 | 4 | 2 | closeNews, showNews |
| fromBand | 1972 | 4 | 2 | hideFromBand, showFromBand |
| committing | 5917 | 4 | 2 | commit, commitWork |
| stopping | 5917 | 4 | 2 | commit, commitWork |
| ansLater | 599 | 3 | 2 | ansAgain, ansBack |
| skinTip | 39865 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 352 | 2 | 2 | hideToast, toast |
| liveComposing | 1971 | 2 | 2 | liveCell, liveCellOff |
| refitT | 971 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 1057 | 1 | 2 | openSettings, saveSettings |
| previewAgain | 3735 | 1 | 2 | runPreview, stopPreview |
| commitWaiting | 5917 | 1 | 2 | commitWork, tryEngine |
| nextOpts | 13224 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13909 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 38483 | 1 | 2 | clearHistImport, importHistory |
| savingWhat | 39105 | 1 | 2 | fileSaved, saveText |
| S | 1020 | 80 | 1 | openSettings |
| NF | 1089 | 46 | 1 | applyNumFmt |
| commaMode | 1089 | 32 | 1 | applyNumFmt |
| engineReady | 3735 | 13 | 1 | tryEngine |
| ansNos | 1801 | 10 | 1 | setAnsNos |
| PRO | 1341 | 6 | 1 | proChanged |
| dualKeys | 2480 | 6 | 1 | applyDualKeys |
| rpnKeys | 2435 | 5 | 1 | buildKeypad |
| digitsSeen | 29752 | 4 | 1 | digitsMark |
| histQuery | 1943 | 3 | 1 | closeHistSearch |
| liveRes | 1970 | 3 | 1 | showPreview |
| histReveal | 1975 | 3 | 1 | revealHistLine |
| histTouching | 1985 | 3 | 1 | histTouchEnd |
| pinch | 2096 | 3 | 1 | bindPinch |
| engineName | 37995 | 3 | 1 | tryEngine |
| ansFromPage | 609 | 2 | 1 | setAnsFromPage |
| progEl | 2594 | 2 | 1 | progBand |
| rpnEl | 2794 | 2 | 1 | rpnPaint |
| previewTimer | 3735 | 2 | 1 | exprChanged |
| busyTimer | 5917 | 2 | 1 | commitWork |
| flashTimer | 6288 | 2 | 1 | flashRecorded |
| iRad | 16322 | 2 | 1 | computeCurveSolid |
| engineError | 37995 | 2 | 1 | tryEngine |
| heldTimer | 398 | 1 | 1 | heldNote |
| fitScales | 971 | 1 | 1 | applyTextSize |
| tapRef | 1969 | 1 | 1 | insertResult |

## 部分ごとの関数


### helpers

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| tr | 341 | 1 | — | 0020-helpers.js |
| trf | 345 | 1 | — | 0020-helpers.js |
| vibrate | 350 | 1 | — | 0020-helpers.js |
| placeToast | 355 | 7 | — | 0020-helpers.js |
| toast | 366 | 11 | toastAt, toastTimer | 0020-helpers.js |
| heldNote | 399 | 5 | heldTimer | 0020-helpers.js |
| hideToast | 404 | 7 | toastTimer | 0020-helpers.js |
| copyText | 413 | 4 | — | 0020-helpers.js |
| openUrl | 417 | 4 | — | 0020-helpers.js |
| manualLang | 431 | 1 | — | 0020-helpers.js |
| manualUrl | 432 | 1 | — | 0020-helpers.js |
| manualPdf | 433 | 1 | — | 0020-helpers.js |
| loadManual | 434 | 11 | — | 0020-helpers.js |
| openManualWeb | 446 | 4 | — | 0020-helpers.js |
| openManual | 451 | 13 | — | 0020-helpers.js |
| toolNorm | 466 | 1 | — | 0020-helpers.js |
| renderManual | 467 | 35 | — | 0020-helpers.js |
| manualGo | 502 | 6 | — | 0020-helpers.js |

### bridge

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| pass | 560 | 1 | — | 0030-bridge.js |
| setAnsFromPage | 615 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 949 | 1 | — | 0040-settings.js |
| clampText | 950 | 1 | — | 0040-settings.js |
| textFactor | 951 | 1 | — | 0040-settings.js |
| textScale | 952 | 1 | — | 0040-settings.js |
| histScale | 953 | 1 | — | 0040-settings.js |
| wrapMode | 961 | 1 | — | 0040-settings.js |
| wrapChars | 962 | 1 | — | 0040-settings.js |
| applyWrap | 963 | 5 | — | 0040-settings.js |
| applyTextSize | 972 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 988 | 5 | refitT | 0040-settings.js |
| setTextFactor | 995 | 8 | — | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 1071 | 4 | — | 0050-number-format.js |
| localeFormat | 1078 | 11 | — | 0050-number-format.js |
| groupLike | 1096 | 14 | — | 0050-number-format.js |
| applyNumFmt | 1111 | 6 | NF, commaMode | 0050-number-format.js |
| mapSeps | 1153 | 14 | — | 0050-number-format.js |
| isDigit | 1167 | 1 | — | 0050-number-format.js |
| dotInComma | 1169 | 1 | — | 0050-number-format.js |
| ungroupDots | 1175 | 5 | — | 0050-number-format.js |
| unApart | 1183 | 1 | — | 0050-number-format.js |
| toInternal | 1184 | 12 | — | 0050-number-format.js |
| basedPoint | 1197 | 1 | — | 0050-number-format.js |
| toDisplay | 1202 | 1 | — | 0050-number-format.js |
| answerDisplay | 1204 | 1 | — | 0050-number-format.js |
| withSigns | 1205 | 7 | — | 0050-number-format.js |
| displayed | 1212 | 8 | — | 0050-number-format.js |
| mathSource | 1237 | 13 | — | 0050-number-format.js |
| commaMath | 1251 | 17 | — | 0050-number-format.js |
| decSign | 1269 | 1 | — | 0050-number-format.js |
| digitSpaces | 1272 | 1 | — | 0050-number-format.js |
| barsProblem | 1276 | 5 | — | 0050-number-format.js |
| givenExpr | 1283 | 4 | — | 0050-number-format.js |
| formatProblem | 1288 | 41 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1342 | 8 | — | 0060-pro.js |
| proOffered | 1350 | 1 | — | 0060-pro.js |
| hasPro | 1351 | 1 | — | 0060-pro.js |
| proGate | 1422 | 6 | — | 0060-pro.js |
| maxPrecision | 1428 | 1 | — | 0060-pro.js |
| try3dLeft | 1438 | 4 | — | 0060-pro.js |
| can3d | 1442 | 1 | — | 0060-pro.js |
| may3d | 1444 | 1 | — | 0060-pro.js |
| open3dOk | 1446 | 6 | — | 0060-pro.js |
| startTry3d | 1452 | 6 | — | 0060-pro.js |
| endTry3d | 1459 | 7 | — | 0060-pro.js |
| showTry3d | 1466 | 1 | — | 0060-pro.js |
| trycadLeft | 1471 | 1 | — | 0060-pro.js |
| trycadMark | 1475 | 1 | — | 0060-pro.js |
| trycadWasOn | 1476 | 1 | — | 0060-pro.js |
| cadOk | 1477 | 12 | — | 0060-pro.js |
| endTrycad | 1489 | 6 | — | 0060-pro.js |
| left3d | 1497 | 6 | — | 0060-pro.js |
| reviewApi | 1527 | 4 | — | 0060-pro.js |
| reviewRec | 1531 | 1 | — | 0060-pro.js |
| installTime | 1539 | 6 | — | 0060-pro.js |
| reviewWhy | 1546 | 22 | — | 0060-pro.js |
| reviewMoment | 1569 | 6 | — | 0060-pro.js |
| askReview | 1575 | 6 | — | 0060-pro.js |
| reviewNote | 1581 | 1 | — | 0060-pro.js |
| noteUse | 1587 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1592 | 9 | — | 0060-pro.js |
| reviewDone | 1602 | 7 | — | 0060-pro.js |
| decimalsOnly | 1616 | 1 | — | 0060-pro.js |
| withFraction | 1618 | 1 | — | 0060-pro.js |
| optsFor | 1619 | 4 | — | 0060-pro.js |
| addNotes | 1626 | 4 | — | 0060-pro.js |
| exactBeside | 1633 | 4 | — | 0060-pro.js |
| plainerForms | 1637 | 19 | — | 0060-pro.js |
| engineOpts | 1656 | 7 | — | 0060-pro.js |
| timeLimit | 1688 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1706 | 14 | — | 0070-history.js |
| histLineCheck | 1748 | 16 | — | 0070-history.js |
| validAnsNo | 1764 | 1 | — | 0070-history.js |
| histNoOf | 1782 | 1 | — | 0070-history.js |
| numberLines | 1785 | 6 | histNo | 0070-history.js |
| ansSkip | 1800 | 1 | — | 0070-history.js |
| setAnsNos | 1809 | 4 | ansNos | 0070-history.js |
| ansOf | 1815 | 13 | — | 0070-history.js |
| ansFollowHistory | 1830 | 9 | — | 0070-history.js |
| ansOfNow | 1840 | 7 | — | 0070-history.js |
| keepAsAns | 1849 | 15 | — | 0070-history.js |
| ansAgain | 1864 | 22 | ansLater | 0070-history.js |
| ansNowIndex | 1887 | 6 | — | 0070-history.js |
| ansNowAt | 1894 | 6 | — | 0070-history.js |
| toAsk | 1915 | 1 | — | 0070-history.js |
| askUses | 1916 | 16 | — | 0070-history.js |
| saveHistoryNow | 1933 | 1 | — | 0070-history.js |
| trimHistory | 1936 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1995 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 2001 | 1 | — | 0080-elements-1.js |
| histUser | 2002 | 1 | — | 0080-elements-1.js |
| pinHistHere | 2003 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 2029 | 4 | histScrolled | 0080-elements-1.js |
| histTouchEnd | 2070 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 2076 | 5 | — | 0080-elements-1.js |
| pinchBusy | 2097 | 1 | — | 0080-elements-1.js |
| pinchApply | 2100 | 9 | — | 0080-elements-1.js |
| freezeLong | 2113 | 9 | — | 0080-elements-1.js |
| thawLong | 2122 | 1 | — | 0080-elements-1.js |
| bindPinch | 2123 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 2233 | 1 | — | 0080-elements-1.js |
| makeKey | 2272 | 50 | — | 0080-elements-1.js |
| bindPress | 2325 | 25 | — | 0080-elements-1.js |
| openVarPop | 2353 | 13 | — | 0080-elements-1.js |
| placeVarPop | 2366 | 6 | — | 0080-elements-1.js |
| closeVarPop | 2372 | 1 | — | 0080-elements-1.js |
| symPage | 2376 | 23 | — | 0080-elements-1.js |
| symFindKey | 2401 | 1 | — | 0080-elements-1.js |
| openSymFind | 2402 | 14 | — | 0080-elements-1.js |
| symFields | 2418 | 13 | — | 0080-elements-1.js |
| buildKeypad | 2436 | 40 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2482 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2505 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2506 | 12 | — | 0080-elements-1.js |
| setPage | 2518 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2531 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2544 | 9 | — | 0080-elements-1.js |
| progOn | 2564 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2565 | 4 | — | 0080-elements-1.js |
| progType | 2570 | 7 | — | 0080-elements-1.js |
| progInt | 2578 | 5 | — | 0080-elements-1.js |
| progParts | 2583 | 11 | — | 0080-elements-1.js |
| progBand | 2595 | 10 | progEl | 0080-elements-1.js |
| progSave | 2605 | 1 | — | 0080-elements-1.js |
| rpnClean | 2621 | 10 | — | 0080-elements-1.js |
| rpnItem | 2632 | 8 | — | 0080-elements-1.js |
| rpnLine | 2641 | 1 | — | 0080-elements-1.js |
| rpnFill | 2643 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2650 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2657 | 1 | — | 0080-elements-1.js |
| rpnSave | 2659 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2660 | 1 | — | 0080-elements-1.js |
| rpnKey | 2664 | 7 | — | 0080-elements-1.js |
| rpnArg | 2674 | 14 | — | 0080-elements-1.js |
| rpnWork | 2691 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2701 | 1 | — | 0080-elements-1.js |
| rpnTake | 2702 | 16 | — | 0080-elements-1.js |
| rpnOp | 2718 | 25 | — | 0080-elements-1.js |
| rpnEnter | 2743 | 11 | — | 0080-elements-1.js |
| rpnSwap | 2754 | 11 | — | 0080-elements-1.js |
| rpnDrop | 2765 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2771 | 7 | — | 0080-elements-1.js |
| rpnShown | 2782 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2795 | 29 | rpnEl | 0080-elements-1.js |
| fitRpn | 2824 | 1 | — | 0080-elements-1.js |
| openProgKeys | 2827 | 6 | — | 0080-elements-1.js |
| progRefresh | 2834 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2839 | 37 | — | 0080-elements-1.js |
| stepArrow | 2879 | 1 | — | 0080-elements-1.js |
| setExpr | 2914 | 5 | — | 0080-elements-1.js |
| nfOpts | 2923 | 1 | — | 0080-elements-1.js |
| tgt | 2927 | 1 | — | 0080-elements-1.js |
| boxed | 2927 | 1 | — | 0080-elements-1.js |
| targetChanged | 2930 | 1 | — | 0080-elements-1.js |
| boxSelected | 2932 | 1 | — | 0080-elements-1.js |
| stepOver | 2934 | 1 | — | 0080-elements-1.js |
| insert | 2935 | 41 | — | 0080-elements-1.js |
| naturalKey | 2981 | 17 | — | 0080-elements-1.js |
| naturalMove | 3000 | 11 | — | 0080-elements-1.js |
| mlOn | 3019 | 1 | — | 0080-elements-1.js |
| mlSetup | 3029 | 31 | — | 0080-elements-1.js |
| mlTakeFocus | 3060 | 1 | — | 0080-elements-1.js |
| mlDrawn | 3062 | 1 | — | 0080-elements-1.js |
| mlFromField | 3066 | 23 | — | 0080-elements-1.js |
| mlPlain | 3089 | 5 | — | 0080-elements-1.js |
| mlChanged | 3096 | 9 | — | 0080-elements-1.js |
| mlText | 3105 | 1 | — | 0080-elements-1.js |
| mlKeyboard | 3106 | 2 | — | 0080-elements-1.js |
| mlWords | 3109 | 5 | — | 0080-elements-1.js |
| mlInsert | 3115 | 15 | — | 0080-elements-1.js |
| mlAction | 3131 | 8 | — | 0080-elements-1.js |
| action | 3139 | 90 | — | 0080-elements-1.js |
| toggleKeyboard | 3230 | 13 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3344 | 14 | — | 0080-elements-1.js |
| autosize | 3358 | 22 | — | 0080-elements-1.js |
| wrapScroll | 3383 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3390 | 15 | — | 0080-elements-1.js |
| revealX | 3405 | 15 | — | 0080-elements-1.js |
| fitKeyTabs | 3428 | 24 | — | 0085-key-tabs-fit.js |
| lowScreen | 3467 | 1 | — | 0085-key-tabs-fit.js |
| fitLowKeys | 3468 | 19 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3504 | 1 | — | 0086-key-modes.js |
| kmParen | 3506 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3512 | 5 | — | 0086-key-modes.js |
| kmBuild | 3517 | 12 | — | 0086-key-modes.js |
| firstModes | 3538 | 5 | — | 0086-key-modes.js |
| kmTitle | 3551 | 1 | — | 0086-key-modes.js |
| kmChoose | 3552 | 5 | — | 0086-key-modes.js |
| kmSet | 3557 | 5 | — | 0086-key-modes.js |
| kmSync | 3563 | 24 | — | 0086-key-modes.js |
| kmLeave | 3588 | 1 | — | 0086-key-modes.js |
| focusExpr | 3589 | 11 | — | 0090-elements-2.js |
| normalizeJa | 3603 | 10 | — | 0090-elements-2.js |
| normalizeExpr | 3623 | 9 | — | 0090-elements-2.js |
| givenRead | 3639 | 61 | — | 0090-elements-2.js |
| stopped | 3701 | 1 | — | 0090-elements-2.js |
| partOnly | 3703 | 14 | — | 0090-elements-2.js |
| leftOver | 3718 | 4 | — | 0090-elements-2.js |
| normalizeField | 3725 | 7 | — | 0090-elements-2.js |
| draftNow | 3737 | 1 | — | 0090-elements-2.js |
| syncTyping | 3778 | 1 | — | 0090-elements-2.js |
| widthsNow | 3783 | 1 | — | 0090-elements-2.js |
| exprChanged | 3786 | 22 | previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3810 | 1 | — | 0090-elements-2.js |
| asRead | 3811 | 1 | — | 0090-elements-2.js |
| treeProblem | 3834 | 30 | — | 0090-elements-2.js |
| isOpen | 3865 | 1 | — | 0090-elements-2.js |
| updateMathView | 3869 | 32 | — | 0090-elements-2.js |
| sameAsNotation | 3902 | 9 | — | 0090-elements-2.js |
| mathMarks | 3914 | 9 | — | 0090-elements-2.js |
| naturalSource | 3929 | 8 | — | 0090-elements-2.js |
| revealAt | 3937 | 10 | — | 0090-elements-2.js |
| revealIn | 3948 | 5 | — | 0090-elements-2.js |
| inputNotes | 3999 | 72 | — | 0090-elements-2.js |
| withNotes | 4073 | 10 | — | 0090-elements-2.js |
| previewFor | 4085 | 24 | — | 0090-elements-2.js |
| previewAnswer | 4110 | 9 | — | 0090-elements-2.js |
| previewRefs | 4122 | 9 | — | 0090-elements-2.js |
| stopPreview | 4133 | 1 | previewAgain | 0090-elements-2.js |
| runPreview | 4134 | 32 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 4173 | 17 | — | 0090-elements-2.js |
| resultOf | 4192 | 1 | — | 0090-elements-2.js |
| shownText | 4193 | 6 | — | 0090-elements-2.js |
| displayResult | 4199 | 7 | — | 0090-elements-2.js |
| typedAgain | 4210 | 5 | — | 0090-elements-2.js |
| copyResultText | 4215 | 5 | — | 0090-elements-2.js |
| latexOf | 4223 | 31 | — | 0090-elements-2.js |
| unitsTeX | 4257 | 20 | — | 0090-elements-2.js |
| ungroupText | 4279 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 4285 | 4 | — | 0090-elements-2.js |
| resultText | 4289 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4300 | 40 | — | 0090-elements-2.js |
| supText | 4353 | 1 | — | 0090-elements-2.js |
| topApprox | 4355 | 13 | — | 0090-elements-2.js |
| answerWords | 4371 | 6 | — | 0090-elements-2.js |
| LIST_SEP | 4379 | 1 | — | 0090-elements-2.js |
| solved | 4380 | 1 | — | 0090-elements-2.js |
| plainDecimal | 4383 | 1 | — | 0090-elements-2.js |
| resultLines | 4393 | 7 | — | 0090-elements-2.js |
| hasUnits | 4401 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4409 | 7 | — | 0090-elements-2.js |
| numberNodes | 4419 | 41 | — | 0090-elements-2.js |
| plainInto | 4461 | 14 | — | 0090-elements-2.js |
| groupText | 4481 | 14 | — | 0090-elements-2.js |
| mathWords | 4499 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4563 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4594 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4631 | 13 | — | 0090-elements-2.js |
| showResult | 4645 | 9 | — | 0090-elements-2.js |
| nearFit | 4654 | 12 | — | 0090-elements-2.js |
| showOnly | 4666 | 20 | — | 0090-elements-2.js |
| showReply | 4686 | 1 | — | 0090-elements-2.js |
| fitLines | 4689 | 37 | — | 0090-elements-2.js |
| isMathWord | 4729 | 1 | — | 0090-elements-2.js |
| mathResult | 4732 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4947 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4948 | 6 | — | 0090-elements-2.js |
| argName | 5034 | 8 | — | 0090-elements-2.js |
| argNames | 5042 | 1 | — | 0090-elements-2.js |
| kindText | 5043 | 7 | — | 0090-elements-2.js |
| lineMessage | 5053 | 1 | — | 0090-elements-2.js |
| localMessage | 5054 | 1 | — | 0090-elements-2.js |
| engineMessage | 5055 | 16 | — | 0090-elements-2.js |
| sayable | 5079 | 1 | — | 0090-elements-2.js |
| POLE | 5080 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 5081 | 1 | — | 0090-elements-2.js |
| typedCall | 5083 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 5087 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 5098 | 1 | — | 0100-giac-1.js |
| casKind | 5102 | 4 | — | 0100-giac-1.js |
| lateReply | 5106 | 1 | — | 0100-giac-1.js |
| casUnsolved | 5108 | 10 | — | 0100-giac-1.js |
| typedDecimal | 5121 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 5122 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 5132 | 7 | — | 0100-giac-1.js |
| casHint | 5140 | 13 | — | 0100-giac-1.js |
| casLoad | 5156 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 5160 | 9 | — | 0100-giac-1.js |
| casFailText | 5171 | 1 | — | 0100-giac-1.js |
| casPlain | 5178 | 1 | — | 0100-giac-1.js |
| casShownPlain | 5179 | 1 | — | 0100-giac-1.js |
| casPlainReply | 5184 | 6 | — | 0100-giac-1.js |
| casChecks | 5193 | 1 | — | 0100-giac-1.js |
| casSame | 5194 | 1 | — | 0100-giac-1.js |
| casClose | 5194 | 1 | — | 0100-giac-1.js |
| casBoolNum | 5195 | 1 | — | 0100-giac-1.js |
| casCheck | 5195 | 1 | — | 0100-giac-1.js |
| casPoleFail | 5202 | 26 | — | 0100-giac-1.js |
| casSidesFail | 5232 | 21 | — | 0100-giac-1.js |
| casAngled | 5258 | 1 | — | 0100-giac-1.js |
| giacPairExact | 5264 | 16 | — | 0100-giac-1.js |
| casSigned | 5283 | 9 | — | 0100-giac-1.js |
| casTry | 5293 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5441 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5464 | 65 | — | 0100-giac-1.js |
| whyNone | 5530 | 6 | — | 0100-giac-1.js |
| topArgs | 5537 | 10 | — | 0100-giac-1.js |
| orderNote | 5549 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5552 | 1 | — | 0100-giac-1.js |
| engineForm | 5553 | 1 | — | 0100-giac-1.js |
| exactAgain | 5564 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5575 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5613 | 15 | — | 0100-giac-1.js |
| quantityName | 5628 | 1 | — | 0100-giac-1.js |
| dimText | 5630 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5642 | 4 | — | 0100-giac-1.js |
| unitsNamed | 5652 | 11 | — | 0100-giac-1.js |
| targetOf | 5664 | 19 | — | 0100-giac-1.js |
| dimSum | 5684 | 1 | — | 0100-giac-1.js |
| powersOf | 5685 | 1 | — | 0100-giac-1.js |
| sourceOf | 5687 | 17 | — | 0100-giac-1.js |
| KIND_NAME | 5706 | 1 | — | 0100-giac-1.js |
| oneOfKinds | 5707 | 1 | — | 0100-giac-1.js |
| otherKind | 5708 | 1 | — | 0100-giac-1.js |
| nearKind | 5711 | 2 | — | 0100-giac-1.js |
| showUnitLine | 5769 | 25 | — | 0100-giac-1.js |
| showPreview | 5802 | 6 | liveRes | 0100-giac-1.js |
| squashExpr | 5812 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5813 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5814 | 39 | — | 0100-giac-1.js |
| inchHint | 5856 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5870 | 1 | — | 0100-giac-1.js |
| symbolNote | 5873 | 21 | — | 0100-giac-1.js |
| inNote | 5895 | 4 | — | 0100-giac-1.js |
| inchNote | 5899 | 10 | — | 0100-giac-1.js |
| cutMessage | 5910 | 6 | — | 0100-giac-1.js |
| STARTING | 5917 | 1 | — | 0100-giac-1.js |
| fieldEnd | 5932 | 1 | — | 0100-giac-1.js |
| fieldStep | 5933 | 1 | — | 0100-giac-1.js |
| later | 5934 | 1 | — | 0100-giac-1.js |
| waits | 5935 | 1 | — | 0100-giac-1.js |
| commit | 5956 | 17 | committing, stopping | 0100-giac-1.js |
| sayNote | 5975 | 5 | — | 0100-giac-1.js |
| unanswered | 5982 | 7 | — | 0100-giac-1.js |
| exactCame | 5992 | 3 | — | 0100-giac-1.js |
| commitWork | 5995 | 270 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 6280 | 1 | — | 0100-giac-1.js |
| keptStale | 6281 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 6285 | 1 | — | 0100-giac-1.js |
| flashRecorded | 6289 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 6300 | 11 | — | 0100-giac-1.js |
| keepLine | 6311 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 6352 | 20 | — | 0100-giac-1.js |
| releaseKept | 6374 | 32 | kept | 0100-giac-1.js |
| keptRoom | 6407 | 1 | — | 0100-giac-1.js |
| keptCut | 6414 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6465 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6490 | 15 | defCount | 0100-giac-1.js |
| saveArgs | 6523 | 16 | — | 0100-giac-1.js |
| definitionKept | 6541 | 23 | — | 0100-giac-1.js |
| definitionMade | 6564 | 11 | — | 0100-giac-1.js |
| setInput | 6575 | 13 | — | 0100-giac-1.js |
| hasAns | 6594 | 1 | — | 0110-giac-2.js |
| ansResolved | 6595 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6616 | 7 | — | 0110-giac-2.js |
| announce | 6648 | 7 | — | 0110-giac-2.js |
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
| lastNumberAt | 8303 | 4 | — | 0120-giac-3.js |
| lastNumRoom | 8320 | 5 | — | 0120-giac-3.js |
| updateNextBox | 8327 | 1 | — | 0120-giac-3.js |
| beforeClose | 8329 | 4 | — | 0120-giac-3.js |
| selectBox | 8335 | 17 | — | 0120-giac-3.js |
| firstPart | 8354 | 1 | — | 0120-giac-3.js |
| referenceParts | 8368 | 1 | — | 0120-giac-3.js |
| referenceText | 8369 | 1 | — | 0120-giac-3.js |
| replaceRefs | 8370 | 1 | — | 0120-giac-3.js |
| lineRefs | 8372 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 8373 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 8400 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8422 | 1 | — | 0120-giac-3.js |
| asValue | 8425 | 1 | — | 0120-giac-3.js |
| refsPut | 8427 | 23 | — | 0120-giac-3.js |
| putAns | 8456 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8467 | 1 | — | 0120-giac-3.js |
| isOwnName | 8478 | 1 | — | 0120-giac-3.js |
| ansApart | 8479 | 1 | — | 0120-giac-3.js |
| ansFixed | 8480 | 12 | — | 0120-giac-3.js |
| ansNot | 8492 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8507 | 1 | — | 0120-giac-3.js |
| hasConstant | 8540 | 4 | — | 0120-giac-3.js |
| madeFunction | 8545 | 1 | — | 0120-giac-3.js |
| rowValue | 8547 | 10 | — | 0120-giac-3.js |
| wrapValue | 8562 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8565 | 7 | — | 0120-giac-3.js |
| roundHowText | 8573 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8579 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8585 | 1 | — | 0120-giac-3.js |
| sureZeros | 8590 | 6 | — | 0120-giac-3.js |
| endsOf | 8597 | 4 | — | 0120-giac-3.js |
| endsOfEach | 8601 | 1 | — | 0120-giac-3.js |
| farFrom | 8603 | 8 | — | 0120-giac-3.js |
| halfUlp | 8612 | 1 | — | 0120-giac-3.js |
| keptValue | 8620 | 11 | — | 0120-giac-3.js |
| applyUnc | 8633 | 1 | — | 0120-giac-3.js |
| settlePM | 8638 | 1 | — | 0120-giac-3.js |
| settleUnc | 8643 | 24 | — | 0120-giac-3.js |
| pmRight | 8684 | 1 | — | 0120-giac-3.js |
| lossKind | 8685 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8700 | 1 | — | 0120-giac-3.js |
| lossFound | 8704 | 18 | — | 0120-giac-3.js |
| settleLoss | 8724 | 35 | — | 0120-giac-3.js |
| lossPreview | 8761 | 6 | — | 0120-giac-3.js |
| decParts | 8769 | 1 | — | 0120-giac-3.js |
| sigDigits | 8771 | 1 | — | 0120-giac-3.js |
| roundSig | 8773 | 1 | — | 0120-giac-3.js |
| decAgree | 8775 | 1 | — | 0120-giac-3.js |
| curPrecision | 8777 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8781 | 1 | — | 0120-giac-3.js |
| ansBack | 8797 | 9 | ansLater | 0120-giac-3.js |
| isSure | 8814 | 1 | — | 0120-giac-3.js |
| bigGet | 8820 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8823 | 1 | — | 0120-giac-3.js |
| bigTried | 8824 | 1 | — | 0120-giac-3.js |
| hpGet | 8825 | 1 | — | 0120-giac-3.js |
| selUnc | 8829 | 5 | — | 0120-giac-3.js |
| lineUsable | 8835 | 1 | — | 0120-giac-3.js |
| refApprox | 8837 | 7 | — | 0120-giac-3.js |
| refineRefs | 8848 | 36 | — | 0120-giac-3.js |
| askExact | 8894 | 8 | — | 0120-giac-3.js |
| askValue | 8902 | 14 | — | 0120-giac-3.js |
| sameAsShown | 8918 | 23 | — | 0120-giac-3.js |
| knowSure | 8943 | 26 | — | 0120-giac-3.js |
| sureRefs | 8970 | 6 | — | 0120-giac-3.js |
| lineAgain | 8981 | 1 | — | 0120-giac-3.js |
| ungrouped | 8982 | 1 | — | 0120-giac-3.js |
| bigExact | 8983 | 28 | — | 0120-giac-3.js |
| endsWithValue | 9024 | 11 | — | 0120-giac-3.js |
| startsWithValue | 9036 | 6 | — | 0120-giac-3.js |
| isFunctionName | 9042 | 4 | — | 0120-giac-3.js |
| insertResult | 9047 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 9085 | 9 | — | 0120-giac-3.js |
| dropTapMark | 9094 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 9096 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 9102 | 1 | — | 0120-giac-3.js |
| paintTapMark | 9103 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 9111 | 1 | — | 0120-giac-3.js |
| renderHistory | 9119 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 9158 | 6 | — | 0120-giac-3.js |
| drawOlder | 9164 | 16 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 9181 | 1 | — | 0120-giac-3.js |
| prettyExpr | 9185 | 12 | — | 0120-giac-3.js |
| seenExpr | 9198 | 1 | — | 0120-giac-3.js |
| historyItem | 9200 | 63 | — | 0120-giac-3.js |
| fitResultBox | 9265 | 21 | — | 0120-giac-3.js |
| fitMatrices | 9291 | 16 | — | 0120-giac-3.js |
| oneItems | 9314 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 9315 | 1 | — | 0120-giac-3.js |
| oneLineMay | 9316 | 11 | — | 0120-giac-3.js |
| oneLines | 9327 | 19 | — | 0120-giac-3.js |
| edgeFade | 9348 | 6 | — | 0120-giac-3.js |
| fadeSel | 9358 | 1 | — | 0120-giac-3.js |
| fadesIn | 9359 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 9372 | 9 | — | 0120-giac-3.js |
| bindLongPress | 9385 | 27 | — | 0120-giac-3.js |
| placeNumbers | 9419 | 16 | numQ | 0120-giac-3.js |
| lineFsMax | 9441 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9442 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9450 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9485 | 1 | — | 0120-giac-3.js |
| historyMenu | 9486 | 93 | — | 0120-giac-3.js |
| functionOfX | 9581 | 8 | — | 0130-next-steps-and-details-1.js |
| outerParens | 9590 | 5 | — | 0130-next-steps-and-details-1.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9605 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9664 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9674 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9686 | 15 | — | 0130-next-steps-and-details-1.js |
| runStep | 9701 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9706 | 12 | — | 0130-next-steps-and-details-1.js |
| formSays | 9719 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9721 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9734 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9737 | 14 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9758 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9764 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9765 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9772 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9802 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9803 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9807 | 19 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9826 | 110 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9945 | 41 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9993 | 190 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 10183 | 64 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 10248 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 10283 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 10304 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 11418 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11432 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11435 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11441 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11442 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11459 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11463 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11464 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11476 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11486 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11548 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11588 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11721 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11758 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11765 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11766 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11778 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11779 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11780 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11781 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11787 | 29 | histEdit | 0150-a-line-of-the.js |
| backToDraft | 11816 | 1 | — | 0150-a-line-of-the.js |
| markEditing | 11823 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11835 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11844 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11860 | 47 | — | 0150-a-line-of-the.js |
| liveCell | 11914 | 40 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11955 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11964 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11973 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11982 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11992 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 12008 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 12016 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 12022 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 12038 | 1 | — | 0150-a-line-of-the.js |
| endHistEdit | 12042 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 12054 | 1 | — | 0150-a-line-of-the.js |
| escRe | 12055 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 12057 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 12060 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 12066 | 12 | — | 0150-a-line-of-the.js |
| mayHide | 12082 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 12083 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 12085 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 12092 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 12113 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 12124 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 12135 | 19 | — | 0150-a-line-of-the.js |
| ownAns | 12158 | 9 | — | 0150-a-line-of-the.js |
| heldFor | 12168 | 6 | — | 0150-a-line-of-the.js |
| memValue | 12178 | 6 | — | 0150-a-line-of-the.js |
| memPut | 12185 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 12193 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 12194 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 12243 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 12247 | 12 | — | 0150-a-line-of-the.js |
| recalcNamed | 12259 | 45 | — | 0150-a-line-of-the.js |
| spreadAsked | 12313 | 7 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 12325 | 14 | — | 0150-a-line-of-the.js |
| defAbove | 12343 | 1 | — | 0150-a-line-of-the.js |
| namesOf | 12344 | 1 | — | 0150-a-line-of-the.js |
| usedInDef | 12345 | 1 | — | 0150-a-line-of-the.js |
| namesPast | 12345 | 1 | — | 0150-a-line-of-the.js |
| nameGone | 12345 | 1 | — | 0150-a-line-of-the.js |
| ownNames | 12349 | 11 | — | 0150-a-line-of-the.js |
| staleNote | 12360 | 1 | — | 0150-a-line-of-the.js |
| goneMessage | 12361 | 1 | — | 0150-a-line-of-the.js |
| giveLine | 12367 | 16 | — | 0150-a-line-of-the.js |
| giveNames | 12384 | 6 | — | 0150-a-line-of-the.js |
| namesBack | 12391 | 7 | — | 0150-a-line-of-the.js |
| editDependents | 12402 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 12410 | 25 | — | 0150-a-line-of-the.js |
| isAnsNow | 12438 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 12440 | 14 | — | 0150-a-line-of-the.js |
| redrawEntries | 12454 | 11 | — | 0150-a-line-of-the.js |
| revealHistLine | 12469 | 32 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12502 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12516 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12523 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12524 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12536 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12541 | 161 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12703 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12714 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12732 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12741 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12762 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12768 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12789 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12795 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12805 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12820 | 25 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12853 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12858 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12897 | 12 | — | 0150-a-line-of-the.js |
| sheetName | 12925 | 4 | — | 0150-a-line-of-the.js |
| layers | 12929 | 18 | — | 0150-a-line-of-the.js |
| panel | 12949 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12994 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 13069 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 13100 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 13117 | 50 | — | 0150-a-line-of-the.js |
| openRates | 13168 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 13198 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 13225 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 13230 | 14 | — | 0160-examples.js |
| runStarter | 13244 | 6 | nextOpts | 0160-examples.js |
| inRadians | 13254 | 1 | — | 0160-examples.js |
| useExample | 13396 | 4 | — | 0160-examples.js |
| openExamples | 13400 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 13436 | 8 | — | 0170-catalogs.js |
| readCatalog | 13453 | 36 | — | 0170-catalogs.js |
| addPrefixed | 13522 | 8 | — | 0170-catalogs.js |
| addCurrencies | 13530 | 7 | — | 0170-catalogs.js |
| catName | 13578 | 1 | — | 0170-catalogs.js |
| openCatalog | 13748 | 67 | — | 0170-catalogs.js |
| localName | 13820 | 8 | — | 0170-catalogs.js |
| catalogRow | 13828 | 40 | — | 0170-catalogs.js |
| syntaxArgs | 13869 | 6 | — | 0170-catalogs.js |
| argSep | 13877 | 1 | — | 0170-catalogs.js |
| syntaxText | 13878 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13889 | 4 | — | 0170-catalogs.js |
| useItem | 13893 | 5 | — | 0170-catalogs.js |
| unitText | 13936 | 5 | — | 0170-catalogs.js |
| loadSugData | 13941 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13948 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13976 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13992 | 15 | — | 0170-catalogs.js |
| unitsIn | 14009 | 14 | — | 0170-catalogs.js |
| unitNote | 14023 | 1 | — | 0170-catalogs.js |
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
| autoView | 15621 | 58 | — | 0190-sliders.js |
| ctlRoom | 15680 | 4 | — | 0190-sliders.js |
| withoutRoom | 15685 | 5 | — | 0190-sliders.js |
| gifRoom | 15691 | 5 | — | 0190-sliders.js |
| niceStep | 15696 | 6 | — | 0190-sliders.js |
| fmt | 15703 | 7 | — | 0190-sliders.js |
| gridValues | 15712 | 8 | — | 0190-sliders.js |
| viewOk | 15721 | 4 | — | 0190-sliders.js |
| draw | 15725 | 108 | — | 0190-sliders.js |
| gripX | 15835 | 1 | — | 0190-sliders.js |
| drawAreaEdges | 15836 | 28 | — | 0190-sliders.js |
| shortValue | 15866 | 10 | — | 0190-sliders.js |
| zoom | 15876 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15907 | 134 | — | 0190-sliders.js |
| showPoint | 16041 | 22 | — | 0190-sliders.js |
| setItems | 16064 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 16096 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 16144 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 16145 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 16150 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 16169 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 16173 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 16174 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 16189 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 16218 | 10 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 16232 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 16257 | 53 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 16320 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 16325 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 16326 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 16328 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 16332 | 10 | — | 0210-integrals-for-lengths-areas.js |
| arcText | 16344 | 13 | — | 0210-integrals-for-lengths-areas.js |
| symText | 16358 | 5 | — | 0210-integrals-for-lengths-areas.js |
| surfaceText | 16364 | 4 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 16373 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 16399 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 16417 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 16441 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 16453 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 16462 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 16465 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 16467 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 16475 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 16495 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 16518 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 16526 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 16528 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 16542 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 16568 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 16570 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 16576 | 15 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16598 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16600 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16620 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16643 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16649 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16657 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16679 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16710 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16716 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16726 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16758 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16778 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16780 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16790 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16808 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16816 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16825 | 27 | — | 0220-only-where-the-functions.js |
| intersectParts | 16855 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16867 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16880 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16882 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16887 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16893 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16894 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16896 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16897 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16904 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16914 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16922 | 51 | — | 0220-only-where-the-functions.js |
| cuspsOf | 16974 | 19 | — | 0220-only-where-the-functions.js |
| arcByValues | 16995 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 17000 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 17008 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 17023 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 17055 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 17124 | 65 | — | 0230-area.js |
| syncAreaBox | 17190 | 8 | — | 0230-area.js |
| setAreaOpen | 17200 | 11 | — | 0230-area.js |
| revToggled | 17213 | 11 | — | 0230-area.js |
| revFailed | 17232 | 6 | — | 0230-area.js |
| revLit | 17238 | 1 | — | 0230-area.js |
| revTo3d | 17239 | 25 | — | 0230-area.js |
| revHint | 17266 | 13 | — | 0230-area.js |
| revReady | 17281 | 7 | — | 0230-area.js |
| buildShapes | 17292 | 27 | — | 0230-area.js |
| buildShapes2d | 17319 | 1 | — | 0230-area.js |
| drawShape2d | 17322 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 17334 | 23 | — | 0230-area.js |
| areaG | 17357 | 1 | — | 0230-area.js |
| areaTyped | 17361 | 1 | — | 0230-area.js |
| areaPairChanged | 17362 | 69 | — | 0230-area.js |
| areaEdgeMoved | 17434 | 16 | — | 0230-area.js |
| findCrossings | 17454 | 52 | — | 0230-area.js |
| crossingsOver | 17509 | 12 | — | 0230-area.js |
| short | 17522 | 1 | — | 0230-area.js |
| splitRoots | 17524 | 8 | — | 0230-area.js |
| computeArea | 17535 | 12 | — | 0230-area.js |
| areaNotDrawn | 17548 | 10 | — | 0230-area.js |
| areaKey | 17559 | 4 | — | 0230-area.js |
| showAreaMode | 17563 | 7 | — | 0230-area.js |
| setAreaMode | 17570 | 11 | — | 0230-area.js |
| revealArea | 17582 | 9 | — | 0230-area.js |
| computeAreaOnly | 17592 | 95 | — | 0230-area.js |
| seriesY | 17689 | 11 | — | 0230-area.js |
| drawArea | 17700 | 88 | — | 0230-area.js |
| fmtK | 17789 | 5 | — | 0230-area.js |
| revState | 17795 | 4 | — | 0230-area.js |
| revUndoable | 17799 | 12 | — | 0230-area.js |
| revRestore | 17811 | 7 | — | 0230-area.js |
| revOpen | 17819 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17838 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17839 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17841 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17846 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17858 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17861 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17874 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17889 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17938 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17945 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17952 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17963 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17986 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 18007 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 18021 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 18031 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 18035 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 18090 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 18092 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 18238 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 18265 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 18356 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 18502 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 18534 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 18547 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 18563 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 18564 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 18566 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 18578 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 18591 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 18598 | 4 | — | 0240-solids-of-revolution.js |
| radText | 18602 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18613 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18819 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18836 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 19002 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 19020 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 19023 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 19047 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 19067 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 19074 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 19099 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 19112 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 19178 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 19291 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 19326 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 19339 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 19369 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 19391 | 1 | — | 0260-volume.js |
| shapeTo3d | 19393 | 7 | — | 0260-volume.js |
| buildVolume3d | 19400 | 146 | — | 0260-volume.js |
| volumeAuto | 19548 | 10 | — | 0260-volume.js |
| volumeAndSurface | 19560 | 7 | — | 0260-volume.js |
| drawSphere | 19569 | 26 | — | 0260-volume.js |
| clearVolume | 19596 | 8 | — | 0260-volume.js |
| setVolumeShade | 19606 | 15 | — | 0260-volume.js |
| solidNow | 19629 | 7 | — | 0260-volume.js |
| showSolidValues | 19636 | 17 | — | 0260-volume.js |
| solidRefresh | 19654 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19659 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19666 | 30 | — | 0260-volume.js |
| volumeSetup | 19697 | 10 | — | 0260-volume.js |
| realRegion | 19717 | 10 | — | 0260-volume.js |
| findRealRegion | 19727 | 58 | — | 0260-volume.js |
| signChanges | 19786 | 9 | — | 0260-volume.js |
| polar | 19795 | 1 | — | 0260-volume.js |
| regionExpr | 19798 | 6 | — | 0260-volume.js |
| regionNumeric | 19806 | 10 | — | 0260-volume.js |
| regionDigits | 19817 | 1 | — | 0260-volume.js |
| regionExact | 19823 | 1 | — | 0260-volume.js |
| regionIntegral | 19826 | 8 | — | 0260-volume.js |
| aboutValue | 19835 | 1 | — | 0260-volume.js |
| computeVolume | 19838 | 32 | — | 0260-volume.js |
| encOffer | 19873 | 9 | — | 0260-volume.js |
| computeSurface | 19884 | 71 | — | 0260-volume.js |
| encD | 19978 | 1 | — | 0260-volume.js |
| encGrid | 19980 | 5 | — | 0260-volume.js |
| encParts | 19986 | 22 | — | 0260-volume.js |
| encEdge | 20010 | 14 | — | 0260-volume.js |
| nearSimples | 20025 | 12 | — | 0260-volume.js |
| nearSimple | 20037 | 1 | — | 0260-volume.js |
| shiftSq | 20039 | 1 | — | 0260-volume.js |
| encValues | 20041 | 1 | — | 0260-volume.js |
| encRound | 20043 | 39 | — | 0260-volume.js |
| encRect | 20084 | 33 | — | 0260-volume.js |
| encSum | 20119 | 28 | — | 0260-volume.js |
| encNumeric | 20149 | 6 | — | 0260-volume.js |
| encText | 20156 | 12 | — | 0260-volume.js |
| encExpr | 20170 | 13 | — | 0260-volume.js |
| encIntegral | 20185 | 20 | — | 0260-volume.js |
| encRegion | 20208 | 34 | — | 0260-volume.js |
| computeEnclosed | 20243 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 20333 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 20334 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 20347 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 20359 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 20380 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 20382 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 20482 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 20555 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 20572 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 20572 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 20574 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 20582 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 20597 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 20605 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20611 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20646 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20656 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20668 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20752 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20758 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20767 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20846 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20848 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20857 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20882 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20913 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20979 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20999 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 21012 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 21023 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 21024 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 21030 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 21088 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 21089 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 21089 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 21090 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 21091 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 21092 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 21093 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 21130 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 21144 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 21145 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 21151 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 21175 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 21184 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 21219 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 21226 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 21229 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 21236 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 21254 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 21261 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 21289 | 6 | — | 0290-3d-plot-1.js |
| hexRgb | 21295 | 1 | — | 0290-3d-plot-1.js |
| build3d | 21296 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 21486 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 21499 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 21549 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 21557 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 21573 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21607 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21625 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21626 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21633 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21639 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21651 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21656 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21671 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21690 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21711 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21761 | 10 | — | 0290-3d-plot-1.js |
| labText | 21772 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21775 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21776 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21787 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21802 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21807 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21826 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21841 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21870 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21872 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21874 | 1 | — | 0290-3d-plot-1.js |
| digits | 21876 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21886 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21890 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21897 | 29 | — | 0290-3d-plot-1.js |
| digText | 21927 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21936 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21938 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21940 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21944 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21956 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 22036 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 22045 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 22061 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 22068 | 172 | — | 0290-3d-plot-1.js |
| legend3d | 22243 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 22270 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 22299 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 22320 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 22332 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 22345 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 22358 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 22416 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 22419 | 12 | — | 0290-3d-plot-1.js |
| specRims | 22448 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 22526 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 22557 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 22598 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22643 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22650 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22656 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22665 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22670 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22676 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22677 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22678 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22682 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22683 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22684 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22692 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22744 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22768 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22825 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22855 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22888 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22912 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22919 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22978 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22985 | 177 | — | 0300-3d-plot-2.js |
| matLook | 23196 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 23215 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 23258 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 23261 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 23262 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 23264 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 23268 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 23274 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 23389 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 23438 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 23458 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 23593 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23606 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23663 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23784 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23949 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23992 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 24193 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 24214 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 24216 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 24227 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 24246 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 24277 | 1 | — | 0310-3d-plot-3.js |
| pp | 24279 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 24282 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 24289 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 24299 | 5 | — | 0310-3d-plot-3.js |
| earClip | 24306 | 32 | — | 0310-3d-plot-3.js |
| revolve | 24344 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 24384 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 24392 | 5 | — | 0310-3d-plot-3.js |
| extrude | 24399 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 24429 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 24431 | 5 | — | 0310-3d-plot-3.js |
| headPts | 24438 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 24455 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 24469 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 24544 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24659 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24729 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24758 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24811 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24836 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24895 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24907 | 251 | — | 0310-3d-plot-3.js |
| modelData | 25159 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 25163 | 788 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25952 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25965 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25986 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 26017 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 26237 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 26238 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 26240 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 26249 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 26250 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 26254 | 6 | — | 0330-shapes-area-length-volume.js |
| headVolume | 26262 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 26263 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 26269 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 26280 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 26281 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 26294 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 26327 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 26341 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 26361 | 18 | — | 0330-shapes-area-length-volume.js |
| tankPic | 26383 | 21 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 26406 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 26426 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 26443 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 26448 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 26454 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 26468 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 26469 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 26494 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 26520 | 11 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 26534 | 23 | — | 0330-shapes-area-length-volume.js |
| geoPlain | 26559 | 9 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 26569 | 7 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 26579 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 26606 | 537 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 27153 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 27159 | 1 | — | 0340-solid-from-a-profile.js |
| pfRises | 27163 | 1 | — | 0340-solid-from-a-profile.js |
| pfDec | 27164 | 1 | — | 0340-solid-from-a-profile.js |
| pfFrom | 27165 | 5 | — | 0340-solid-from-a-profile.js |
| pfPoints | 27171 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 27190 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 27248 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 27252 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 27258 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 27266 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 27279 | 209 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 27491 | 50 | sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 27548 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 27551 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 27554 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 27555 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 27556 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 27582 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 27589 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 27601 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 27610 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 27630 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27653 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27659 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27663 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27682 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27720 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27764 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27798 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27800 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27801 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27807 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27809 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27821 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27834 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27846 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27857 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27876 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27889 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27911 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27918 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27930 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27935 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27980 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 28008 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 28023 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 28071 | 247 | — | 0370-volume-from-measured-values.js |
| showSphere | 28319 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 28344 | 14 | — | 0380-user-definitions.js |
| noteNames | 28359 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 28378 | 8 | — | 0380-user-definitions.js |
| noArgument | 28387 | 1 | — | 0380-user-definitions.js |
| savedForm | 28389 | 5 | — | 0380-user-definitions.js |
| defineAgain | 28394 | 30 | — | 0380-user-definitions.js |
| renameDef | 28428 | 9 | — | 0380-user-definitions.js |
| keepSaved | 28439 | 5 | — | 0380-user-definitions.js |
| defsNow | 28495 | 4 | — | 0380-user-definitions.js |
| definitionBack | 28501 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 28517 | 1 | — | 0380-user-definitions.js |
| openDefs | 28518 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 28673 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 28681 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 28700 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28735 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28746 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28747 | 5 | — | 0400-history-search-selection.js |
| againFor | 28755 | 1 | — | 0400-history-search-selection.js |
| openHistSearch | 28762 | 6 | — | 0400-history-search-selection.js |
| closeHistSearch | 28769 | 8 | histQuery | 0400-history-search-selection.js |
| filterSoon | 28779 | 4 | — | 0400-history-search-selection.js |
| filterHistory | 28783 | 27 | — | 0400-history-search-selection.js |
| fitSelBar | 28831 | 9 | — | 0400-history-search-selection.js |
| openHistSelect | 28843 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28864 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28876 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28889 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28902 | 1 | — | 0400-history-search-selection.js |
| selParts | 28906 | 9 | — | 0400-history-search-selection.js |
| updateSelected | 28915 | 46 | — | 0400-history-search-selection.js |
| selKey | 28966 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28967 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28991 | 22 | — | 0400-history-search-selection.js |
| lineDecimal | 29020 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 29028 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 29057 | 6 | — | 0400-history-search-selection.js |
| sameUnit | 29064 | 12 | — | 0400-history-search-selection.js |
| numbersOf | 29078 | 15 | — | 0400-history-search-selection.js |
| putSum | 29094 | 37 | — | 0400-history-search-selection.js |
| selMore | 29131 | 37 | — | 0400-history-search-selection.js |
| numbersTo | 29169 | 5 | — | 0400-history-search-selection.js |
| copySelected | 29174 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 29186 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 29187 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 29203 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 29212 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 29250 | 12 | — | 0410-memory-keys.js |
| memDecimal | 29264 | 7 | — | 0410-memory-keys.js |
| showMemory | 29271 | 12 | — | 0410-memory-keys.js |
| memOp | 29289 | 19 | memory | 0410-memory-keys.js |
| unitNow | 29309 | 1 | — | 0410-memory-keys.js |
| memRecall | 29318 | 3 | — | 0410-memory-keys.js |
| memAdd | 29323 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_251 | 29397 | 5 | — | 0420-what-is-new.js |
| NEWS_25 | 29402 | 13 | — | 0420-what-is-new.js |
| NEWS_24 | 29417 | 17 | — | 0420-what-is-new.js |
| NEWS_231 | 29435 | 15 | — | 0420-what-is-new.js |
| NEWS_23 | 29450 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 29467 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 29472 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 29489 | 9 | — | 0420-what-is-new.js |
| newsOlder | 29499 | 5 | — | 0420-what-is-new.js |
| CARDS | 29506 | 10 | — | 0420-what-is-new.js |
| tryTextbook | 29517 | 5 | — | 0420-what-is-new.js |
| closeNews | 29524 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 29525 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 29569 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 29592 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 29593 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 29596 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 29607 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 29609 | 4 | — | 0430-display-digits-per-screen.js |
| deviceRegion | 29637 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 29643 | 7 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 29651 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 29656 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 29665 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 29715 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 29717 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 29733 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 29743 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 29753 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 29761 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 29763 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 29784 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 29806 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 29824 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 29833 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 29850 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 29853 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 29859 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 29868 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 29878 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 29889 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29914 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29918 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29925 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29946 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29947 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29961 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29967 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29973 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29988 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 30092 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 30099 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 30127 | 4 | — | 0440-everyday-calculations.js |
| readBox | 30133 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 30142 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 30149 | 4 | — | 0440-everyday-calculations.js |
| monthsOf | 30156 | 1 | — | 0440-everyday-calculations.js |
| decOf | 30162 | 3 | — | 0440-everyday-calculations.js |
| decShown | 30167 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 30172 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 30173 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 30174 | 7 | — | 0440-everyday-calculations.js |
| numBox | 30183 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 30188 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 30199 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 30206 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 30230 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 30233 | 12 | — | 0440-everyday-calculations.js |
| notNumber | 30247 | 1 | — | 0440-everyday-calculations.js |
| oddBox | 30248 | 4 | — | 0440-everyday-calculations.js |
| toolSaved | 30257 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 30288 | 1 | — | 0440-everyday-calculations.js |
| taxRates | 30298 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 30303 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 30306 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 30309 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 30313 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 30324 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 30343 | 252 | — | 0440-everyday-calculations.js |
| showTable | 30597 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 30614 | 1 | — | 0440-everyday-calculations.js |
| csvText | 30616 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 30624 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 30628 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 30635 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 30644 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 30651 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 30658 | 14 | — | 0440-everyday-calculations.js |
| ROUNDING | 30681 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 30682 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 30686 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 30698 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 30712 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 30774 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 30807 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 30894 | 13 | — | 0440-everyday-calculations.js |
| moneyExamples | 30911 | 4 | — | 0440-everyday-calculations.js |
| amountSaid | 30916 | 6 | — | 0440-everyday-calculations.js |
| openSplitTool | 30922 | 33 | — | 0440-everyday-calculations.js |
| fxOf | 30960 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 30962 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30964 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30967 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30974 | 1 | — | 0440-everyday-calculations.js |
| grown | 30977 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30982 | 111 | — | 0440-everyday-calculations.js |
| yearLabel | 31096 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 31098 | 34 | — | 0440-everyday-calculations.js |
| investLine | 31138 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 31145 | 1 | — | 0445-everyday-calculations-2.js |
| money | 31147 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 31148 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 31150 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 31150 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 31152 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 31154 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 31157 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 31161 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 31161 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 31163 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 31164 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 31165 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 31167 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 31169 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 31182 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 31186 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 31187 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 31191 | 57 | — | 0445-everyday-calculations-2.js |
| buyParts | 31251 | 8 | — | 0445-everyday-calculations-2.js |
| buyLine | 31259 | 7 | — | 0445-everyday-calculations-2.js |
| buyLines | 31266 | 10 | — | 0445-everyday-calculations-2.js |
| buyPairs | 31281 | 63 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 31345 | 93 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 31444 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 31518 | 49 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 31569 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 31646 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 31690 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 31700 | 58 | — | 0445-everyday-calculations-2.js |
| eraOf | 31762 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 31769 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 31771 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 31791 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 31792 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 31793 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 31795 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 31798 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 31799 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 31845 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 31860 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 31864 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 31870 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 31876 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 31923 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 31939 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 31941 | 5 | — | 0460-statistics-1.js |
| statNum | 31947 | 12 | — | 0460-statistics-1.js |
| statNumAll | 31962 | 5 | — | 0460-statistics-1.js |
| statVal | 31971 | 4 | — | 0460-statistics-1.js |
| statPlain | 31983 | 3 | — | 0460-statistics-1.js |
| statTextTo | 31994 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 32006 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 32018 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 32031 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 32038 | 4 | — | 0460-statistics-1.js |
| statMedian | 32048 | 1 | — | 0460-statistics-1.js |
| statSum | 32052 | 5 | — | 0460-statistics-1.js |
| statDevs | 32059 | 4 | — | 0460-statistics-1.js |
| statOne | 32064 | 17 | — | 0460-statistics-1.js |
| allSame | 32084 | 1 | — | 0460-statistics-1.js |
| statLine | 32087 | 17 | — | 0460-statistics-1.js |
| statR2 | 32107 | 9 | — | 0460-statistics-1.js |
| statModels | 32117 | 112 | — | 0460-statistics-1.js |
| NOTE_EX | 32242 | 5 | — | 0460-statistics-1.js |
| noteAmount | 32256 | 1 | — | 0460-statistics-1.js |
| notePut | 32257 | 1 | — | 0460-statistics-1.js |
| noteSum | 32258 | 1 | — | 0460-statistics-1.js |
| cellPut | 32261 | 1 | — | 0460-statistics-1.js |
| cellSum | 32262 | 1 | — | 0460-statistics-1.js |
| noteExpand | 32263 | 21 | — | 0460-statistics-1.js |
| slipKey | 32312 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 32314 | 155 | — | 0460-statistics-1.js |
| importDecode | 32486 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 32504 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 32525 | 7 | — | 0460-statistics-1.js |
| importParse | 32533 | 33 | — | 0460-statistics-1.js |
| importFailText | 32566 | 12 | — | 0460-statistics-1.js |
| messageSheet | 32580 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 32595 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 32671 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 32695 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 32701 | 2 | — | 0460-statistics-1.js |
| noteWord | 32705 | 1 | — | 0460-statistics-1.js |
| noteUses | 32707 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 32721 | 708 | statImport | 0460-statistics-1.js |
| statLgamma | 33434 | 9 | — | 0470-statistics-2.js |
| DISTS | 33444 | 7 | — | 0470-statistics-2.js |
| distCheck | 33453 | 7 | — | 0470-statistics-2.js |
| distPdf | 33461 | 14 | — | 0470-statistics-2.js |
| distMoments | 33496 | 7 | — | 0470-statistics-2.js |
| distRange | 33503 | 8 | — | 0470-statistics-2.js |
| distExpr | 33517 | 14 | — | 0470-statistics-2.js |
| chisqQuantile | 33532 | 12 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 33552 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 33595 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 33623 | 15 | — | 0470-statistics-2.js |
| niceTicks | 33639 | 8 | — | 0470-statistics-2.js |
| tickNum | 33647 | 1 | — | 0470-statistics-2.js |
| binStep | 33651 | 10 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 33662 | 1 | — | 0470-statistics-2.js |
| fitLocked | 33664 | 1 | — | 0470-statistics-2.js |
| statsNow | 33670 | 1 | — | 0470-statistics-2.js |
| statsWith | 33677 | 7 | — | 0470-statistics-2.js |
| statOneDec | 33689 | 20 | — | 0470-statistics-2.js |
| statSqrt | 33712 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 33726 | 752 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 34482 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 34488 | 5 | — | 0470-statistics-2.js |
| unitKind | 34506 | 1 | — | 0470-statistics-2.js |
| convUnits | 34509 | 1 | — | 0470-statistics-2.js |
| unitShort | 34511 | 1 | — | 0470-statistics-2.js |
| unitName | 34513 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 34515 | 1 | — | 0470-statistics-2.js |
| unitKindName | 34516 | 1 | — | 0470-statistics-2.js |
| unitGroup | 34518 | 1 | — | 0470-statistics-2.js |
| unitBeside | 34520 | 4 | — | 0470-statistics-2.js |
| plainText | 34530 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 34532 | 6 | — | 0470-statistics-2.js |
| currencySign | 34539 | 6 | — | 0470-statistics-2.js |
| currencyOtherSigns | 34546 | 5 | — | 0470-statistics-2.js |
| unitFlag | 34552 | 1 | — | 0470-statistics-2.js |
| usualUnits | 34554 | 2 | — | 0470-statistics-2.js |
| lastUnits | 34557 | 1 | — | 0470-statistics-2.js |
| unitParts | 34559 | 13 | — | 0470-statistics-2.js |
| unitWords | 34573 | 1 | — | 0470-statistics-2.js |
| unitFind | 34575 | 21 | — | 0470-statistics-2.js |
| pickUnit | 34597 | 33 | — | 0470-statistics-2.js |
| openConverter | 34632 | 5 | — | 0470-statistics-2.js |
| convertPane | 34644 | 6 | — | 0470-statistics-2.js |
| buildConverter | 34651 | 260 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolMatches | 35115 | 7 | — | 0480-tools-1.js |
| toolTexts | 35127 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 35140 | 1 | — | 0480-tools-1.js |
| loadIT0 | 35149 | 4 | — | 0480-tools-1.js |
| toolMoment | 35158 | 1 | — | 0480-tools-1.js |
| toolCopy | 35159 | 1 | — | 0480-tools-1.js |
| toolKeep | 35160 | 1 | — | 0480-tools-1.js |
| toolMemo | 35162 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 35163 | 1 | — | 0480-tools-1.js |
| itApi | 35164 | 8 | — | 0480-tools-1.js |
| loadCAD | 35173 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 35179 | 4 | — | 0480-tools-1.js |
| cadApi | 35183 | 12 | — | 0480-tools-1.js |
| openCAD | 35195 | 4 | — | 0480-tools-1.js |
| pickCad | 35201 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 35226 | 8 | — | 0480-tools-1.js |
| cadArrived | 35234 | 26 | — | 0480-tools-1.js |
| loadAR | 35261 | 1 | — | 0480-tools-1.js |
| loadAR0 | 35264 | 4 | — | 0480-tools-1.js |
| arApi | 35270 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 35277 | 3 | — | 0480-tools-1.js |
| loadTech | 35283 | 4 | — | 0480-tools-1.js |
| jsonOf | 35287 | 1 | — | 0480-tools-1.js |
| techApi | 35288 | 23 | — | 0480-tools-1.js |
| openTech | 35311 | 3 | — | 0480-tools-1.js |
| openToolLine | 35315 | 1 | — | 0480-tools-1.js |
| itKindOf | 35320 | 17 | — | 0480-tools-1.js |
| itWork | 35337 | 4 | — | 0480-tools-1.js |
| itPreview | 35342 | 8 | — | 0480-tools-1.js |
| itCommit | 35351 | 13 | — | 0480-tools-1.js |
| updateItBand | 35367 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 35383 | 3 | — | 0480-tools-1.js |
| useTool | 35386 | 12 | — | 0480-tools-1.js |
| toolRow | 35398 | 5 | — | 0480-tools-1.js |
| openTools | 35404 | 61 | — | 0480-tools-1.js |
| PH_CATS | 35474 | 2 | — | 0480-tools-1.js |
| PV | 35477 | 23 | — | 0480-tools-1.js |
| PHYS | 35502 | 146 | — | 0480-tools-1.js |
| typedSig | 35650 | 8 | — | 0480-tools-1.js |
| sigRound | 35662 | 17 | — | 0480-tools-1.js |
| unitShow | 35680 | 1 | — | 0480-tools-1.js |
| supNum | 35681 | 1 | — | 0480-tools-1.js |
| unitDim | 35684 | 8 | — | 0480-tools-1.js |
| closedExpr | 35695 | 1 | — | 0480-tools-1.js |
| physValue | 35696 | 16 | — | 0480-tools-1.js |
| physParse | 35713 | 6 | — | 0480-tools-1.js |
| physAsk | 35732 | 1 | — | 0480-tools-1.js |
| physGate | 35734 | 25 | — | 0480-tools-1.js |
| physSolve | 35759 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 35811 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 36008 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 36009 | 1 | — | 0480-tools-1.js |
| prRng | 36012 | 5 | — | 0480-tools-1.js |
| prGcd | 36017 | 1 | — | 0480-tools-1.js |
| prQ | 36018 | 1 | — | 0480-tools-1.js |
| prQtext | 36019 | 1 | — | 0480-tools-1.js |
| prPoly | 36022 | 9 | — | 0480-tools-1.js |
| prMake | 36032 | 75 | — | 0480-tools-1.js |
| prSteps | 36108 | 1 | — | 0480-tools-1.js |
| prAsk | 36109 | 6 | — | 0480-tools-1.js |
| prAnswer | 36116 | 8 | — | 0480-tools-1.js |
| prParts | 36125 | 7 | — | 0480-tools-1.js |
| prJudge | 36133 | 23 | — | 0480-tools-1.js |
| prHint | 36157 | 11 | — | 0480-tools-1.js |
| prRedo | 36168 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 36169 | 1 | — | 0480-tools-1.js |
| prRedoDel | 36170 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 36174 | 2 | — | 0480-tools-1.js |
| prIsIT | 36176 | 1 | — | 0480-tools-1.js |
| prSub | 36177 | 1 | — | 0480-tools-1.js |
| prGroup4 | 36178 | 1 | — | 0480-tools-1.js |
| prMakeIT | 36179 | 76 | — | 0480-tools-1.js |
| prAskIT | 36255 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 36281 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 36293 | 18 | — | 0480-tools-1.js |
| prHintIT | 36312 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 36340 | 32 | — | 0480-tools-1.js |
| itGoName | 36488 | 6 | — | 0490-tools-2.js |
| itGo | 36494 | 4 | — | 0490-tools-2.js |
| itIndexInto | 36499 | 23 | — | 0490-tools-2.js |
| openITIndex | 36522 | 12 | — | 0490-tools-2.js |
| prPrintPage | 36536 | 13 | — | 0490-tools-2.js |
| prPrint | 36549 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 36559 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 36669 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 36753 | 1 | — | 0490-tools-2.js |
| cardOf | 36762 | 1 | — | 0490-tools-2.js |
| levelName | 36763 | 1 | — | 0490-tools-2.js |
| openLearn | 36764 | 31 | — | 0490-tools-2.js |
| cardGraph | 36796 | 37 | — | 0490-tools-2.js |
| cardExample | 36837 | 18 | — | 0490-tools-2.js |
| cardSection | 36855 | 1 | — | 0490-tools-2.js |
| symLearned | 36872 | 1 | — | 0490-tools-2.js |
| symDictInto | 36873 | 25 | — | 0490-tools-2.js |
| symExample | 36902 | 7 | — | 0490-tools-2.js |
| symSlider | 36910 | 28 | — | 0490-tools-2.js |
| openSymCard | 36939 | 25 | — | 0490-tools-2.js |
| openSymPractice | 36966 | 33 | — | 0490-tools-2.js |
| openCard | 37000 | 35 | — | 0490-tools-2.js |
| autoArgs | 37036 | 1 | — | 0490-tools-2.js |
| openAutoCard | 37037 | 27 | — | 0490-tools-2.js |
| keyWhere | 37068 | 8 | — | 0490-tools-2.js |
| howShown | 37076 | 1 | — | 0490-tools-2.js |
| howGo | 37077 | 1 | — | 0490-tools-2.js |
| howRow | 37078 | 9 | — | 0490-tools-2.js |
| cardForLine | 37088 | 24 | — | 0490-tools-2.js |
| cardKeys | 37113 | 1 | — | 0490-tools-2.js |
| cardHow | 37118 | 7 | — | 0490-tools-2.js |
| lsE | 37126 | 1 | — | 0490-tools-2.js |
| lsS | 37127 | 1 | — | 0490-tools-2.js |
| ownText | 37129 | 1 | — | 0490-tools-2.js |
| lessonFill | 37140 | 10 | — | 0490-tools-2.js |
| prHow | 37152 | 1 | — | 0490-tools-2.js |
| unitSheet | 37155 | 10 | — | 0490-tools-2.js |
| newestLine | 37168 | 1 | — | 0490-tools-2.js |
| openToolId | 37169 | 1 | — | 0490-tools-2.js |
| open3dTry | 37171 | 7 | — | 0490-tools-2.js |
| needLine | 37178 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 37179 | 36 | — | 0490-tools-2.js |
| openAppCard | 37215 | 9 | — | 0490-tools-2.js |
| ownFormulas | 37234 | 4 | — | 0490-tools-2.js |
| openAreaTool | 37239 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 37247 | 7 | — | 0490-tools-2.js |
| TYPED_FORMS | 37257 | 22 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 37291 | 8 | — | 0500-lists.js |
| openLists | 37299 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 37323 | 2 | — | 0510-result-actions.js |
| copyActs | 37325 | 1 | — | 0510-result-actions.js |
| valueSheet | 37326 | 6 | — | 0510-result-actions.js |
| resultSheet | 37340 | 11 | — | 0510-result-actions.js |
| shownToEngine | 37353 | 7 | — | 0510-result-actions.js |
| keepResult | 37368 | 8 | — | 0510-result-actions.js |
| keepResultLine | 37378 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| settingsSearch | 37559 | 24 | — | 0520-settings.js |
| openSettings | 37583 | 209 | S, lastSaved | 0520-settings.js |
| settingsChanged | 37792 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 37834 | 1 | — | 0520-settings.js |
| updateChips | 37835 | 12 | — | 0520-settings.js |
| fitBar | 37855 | 6 | — | 0520-settings.js |
| fitEntry | 37880 | 33 | — | 0520-settings.js |
| fieldInSight | 37915 | 6 | — | 0520-settings.js |
| setPrecisionNow | 37925 | 10 | — | 0520-settings.js |
| precisionOther | 37936 | 6 | — | 0520-settings.js |
| cycle | 37942 | 7 | — | 0520-settings.js |
| quickNow | 37953 | 1 | — | 0520-settings.js |
| quickSheet | 37954 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 37976 | 6 | — | 0520-settings.js |
| saveSettings | 37987 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 38005 | 5 | — | 0530-about.js |
| shareApp | 38011 | 6 | — | 0530-about.js |
| sendFeedback | 38019 | 9 | — | 0530-about.js |
| openAbout | 38028 | 53 | — | 0530-about.js |
| loadLicenses | 38082 | 10 | — | 0530-about.js |
| openLicenses | 38092 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 38121 | 1 | — | 0540-pro.js |
| proPrompt | 38127 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 38164 | 5 | — | 0540-pro.js |
| openTerms | 38172 | 1 | — | 0540-pro.js |
| cautionLine | 38178 | 4 | — | 0540-pro.js |
| joinSentences | 38183 | 4 | — | 0540-pro.js |
| PRO_FIXED | 38188 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 38200 | 1 | — | 0540-pro.js |
| PRO_LINE | 38202 | 24 | — | 0540-pro.js |
| PRO_INFO | 38227 | 32 | — | 0540-pro.js |
| proFeatures | 38263 | 7 | — | 0540-pro.js |
| proIco | 38293 | 6 | — | 0540-pro.js |
| freeFeatures | 38300 | 6 | — | 0540-pro.js |
| openPro | 38306 | 7 | — | 0540-pro.js |
| proStrip | 38317 | 18 | — | 0540-pro.js |
| fillPro | 38335 | 78 | — | 0540-pro.js |
| buyPro | 38413 | 4 | — | 0540-pro.js |
| restorePro | 38417 | 5 | — | 0540-pro.js |
| proChanged | 38423 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 38439 | 30 | — | 0550-export.js |
| plainNumber | 38474 | 4 | — | 0550-export.js |
| clearHistImport | 38486 | 4 | histImport | 0550-export.js |
| importHistory | 38490 | 6 | histImport | 0550-export.js |
| csvContext | 38511 | 6 | — | 0550-export.js |
| readContext | 38517 | 13 | — | 0550-export.js |
| mapSnapshot | 38530 | 1 | — | 0550-export.js |
| fitFormOk | 38535 | 1 | — | 0550-export.js |
| histArith | 38536 | 1 | — | 0550-export.js |
| histValueOk | 38537 | 1 | — | 0550-export.js |
| saysExact | 38540 | 1 | — | 0550-export.js |
| keptValueOk | 38541 | 1 | — | 0550-export.js |
| histDec | 38549 | 1 | — | 0550-export.js |
| histValueCell | 38568 | 1 | — | 0550-export.js |
| histSolFits | 38571 | 9 | — | 0550-export.js |
| histValueFits | 38583 | 21 | — | 0550-export.js |
| histToolFromFile | 38608 | 15 | — | 0550-export.js |
| exprForm | 38627 | 1 | — | 0550-export.js |
| histKeyExpr | 38628 | 1 | — | 0550-export.js |
| histFromComma | 38630 | 7 | — | 0550-export.js |
| histFromFile | 38641 | 6 | — | 0550-export.js |
| histExprFromFile | 38650 | 4 | — | 0550-export.js |
| histMinute | 38656 | 1 | — | 0550-export.js |
| histFileSame | 38669 | 23 | — | 0550-export.js |
| histAnswerKey | 38695 | 6 | — | 0550-export.js |
| histSameLine | 38704 | 2 | — | 0550-export.js |
| renumberRead | 38710 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 38725 | 6 | — | 0550-export.js |
| parseHistoryFile | 38732 | 102 | — | 0550-export.js |
| histCsvKey | 38860 | 1 | — | 0550-export.js |
| readHistoryFile | 38869 | 85 | histPinned | 0550-export.js |
| historyFileText | 38958 | 1 | — | 0550-export.js |
| exportHistory | 38961 | 18 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 38985 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 38990 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 38998 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 39008 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 39014 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 39023 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 39041 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 39071 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 39094 | 7 | — | 0560-quick-ways-into-the.js |
| saveText | 39106 | 11 | savingWhat | 0560-quick-ways-into-the.js |
| fileSaved | 39117 | 15 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 39158 | 7 | — | 0570-back-pause.js |
| resetKeys | 39169 | 5 | — | 0570-back-pause.js |
| resetSheet | 39174 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 39199 | 12 | — | 0570-back-pause.js |
| undoReady | 39213 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 39217 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 39219 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 39222 | 7 | — | 0570-back-pause.js |
| resetAll | 39229 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 39259 | 5 | — | 0570-back-pause.js |
| putBackDefs | 39268 | 23 | — | 0570-back-pause.js |
| defsOf | 39291 | 1 | — | 0570-back-pause.js |
| namesGone | 39293 | 10 | — | 0570-back-pause.js |
| putBackLater | 39306 | 7 | — | 0570-back-pause.js |
| lostSheet | 39315 | 10 | — | 0570-back-pause.js |
| resetUndo | 39325 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 39386 | 7 | — | 0570-back-pause.js |
| backupPartOf | 39395 | 4 | — | 0570-back-pause.js |
| plainObj | 39399 | 1 | — | 0570-back-pause.js |
| keptInner | 39401 | 1 | — | 0570-back-pause.js |
| nameOk | 39403 | 1 | — | 0570-back-pause.js |
| textOk | 39404 | 1 | — | 0570-back-pause.js |
| defVarOk | 39405 | 1 | — | 0570-back-pause.js |
| defFuncOk | 39406 | 1 | — | 0570-back-pause.js |
| symIdsOk | 39409 | 2 | — | 0570-back-pause.js |
| backupValue | 39412 | 57 | — | 0570-back-pause.js |
| backupCheck | 39472 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 39521 | 4 | — | 0570-back-pause.js |
| utf8Size | 39546 | 10 | — | 0570-back-pause.js |
| megabytes | 39556 | 1 | — | 0570-back-pause.js |
| groupedInt | 39557 | 1 | — | 0570-back-pause.js |
| backupOver | 39559 | 35 | — | 0570-back-pause.js |
| backupData | 39595 | 24 | — | 0570-back-pause.js |
| backupExport | 39619 | 31 | — | 0570-back-pause.js |
| backupSaved | 39651 | 12 | — | 0570-back-pause.js |
| backupImportPick | 39665 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 39683 | 13 | — | 0570-back-pause.js |
| backupArrived | 39697 | 7 | — | 0570-back-pause.js |
| backupSheet | 39705 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 39735 | 1 | — | 0570-back-pause.js |
| defineEach | 39737 | 13 | — | 0570-back-pause.js |
| backupApply | 39750 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 39801 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 39802 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 39835 | 3 | — | 0580-boot.js |
| activeSkin | 39838 | 1 | — | 0580-boot.js |
| skinFace | 39840 | 6 | — | 0580-boot.js |
| openSettingAt | 39847 | 8 | — | 0580-boot.js |
| openThemes | 39856 | 5 | — | 0580-boot.js |
| closeSkinTip | 39866 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 39867 | 21 | skinTip | 0580-boot.js |
| tellBars | 39891 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 39901 | 7 | — | 0580-boot.js |
| addKeyHint | 39909 | 4 | — | 0580-boot.js |
| syncKeyHints | 39913 | 6 | — | 0580-boot.js |
| fitKeyHints | 39921 | 13 | — | 0580-boot.js |
| applyTheme | 39935 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 39966 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 39991 | 18 | — | 0580-boot.js |
| chooseLanguage | 40012 | 5 | — | 0580-boot.js |
| langAutoLabel | 40018 | 5 | — | 0580-boot.js |
| langAutoNote | 40023 | 1 | — | 0580-boot.js |
| setLanguage | 40024 | 27 | — | 0580-boot.js |
| laterScript | 40080 | 23 | — | 0580-boot.js |
| holdTaps | 40105 | 18 | — | 0580-boot.js |
| readKatex | 40124 | 19 | — | 0580-boot.js |
| wordsMoved | 40147 | 7 | — | 0580-boot.js |
| afterStart | 40154 | 1 | — | 0580-boot.js |
| boot | 40155 | 38 | — | 0580-boot.js |
| startEngine | 40195 | 1 | engineTry | 0580-boot.js |
| tryEngine | 40197 | 47 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
| bootInTwo | 40244 | 7 | — | 0580-boot.js |
