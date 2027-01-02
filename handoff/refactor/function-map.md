# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 40,560、ページの関数の一番上の関数 1,863、共有の変数（let）119。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 25351 | 788 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 33997 | 753 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 32992 | 708 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 26794 | 537 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 6040 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 34923 | 260 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| simpleTool | 30553 | 259 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| modelOverlay | 25095 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 28261 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| openPlot | 15362 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openProfileTool | 27467 | 211 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| openSettings | 37861 | 209 | settings | 0520-settings.js |
| curveSolidShape | 18800 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidPaint | 24180 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 10051 | 190 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 21484 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 36083 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 23173 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 22256 | 172 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 19023 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 12690 | 162 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| liquidMesh | 23972 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 32585 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 28708 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 19587 | 147 | volume (3D graph) | 0260-volume.js |
| PHYS | 35774 | 146 | tools | 0480-tools-1.js |
| revShells | 18279 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 18543 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5338 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 16091 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12861 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| editTarget | 2963 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| histPinned | 1975 | 7 | 9 | addToolLine, commitWork, keepResultLine, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| histNo | 1796 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11880 | 39 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1982 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2496 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 28889 | 5 | 3 | autoUpdateRates, openRates, tryEngine |
| olderLeft | 9168 | 4 | 3 | commitWork, drawOlder, renderHistory |
| selLast | 29032 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 32864 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1979 | 65 | 2 | keepLine, releaseKept |
| histSel | 1956 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1984 | 8 | 2 | liveCell, liveCellOff |
| page | 2260 | 8 | 2 | setPage, settingsChanged |
| sugData | 14070 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1958 | 5 | 2 | memAdd, memOp |
| backupTip | 40079 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1956 | 4 | 2 | closeNews, showNews |
| fromBand | 1985 | 4 | 2 | hideFromBand, showFromBand |
| committing | 5962 | 4 | 2 | commit, commitWork |
| stopping | 5962 | 4 | 2 | commit, commitWork |
| ansLater | 599 | 3 | 2 | ansAgain, ansBack |
| skinTip | 40144 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 352 | 2 | 2 | hideToast, toast |
| liveComposing | 1984 | 2 | 2 | liveCell, liveCellOff |
| refitT | 984 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 1070 | 1 | 2 | openSettings, saveSettings |
| previewAgain | 3779 | 1 | 2 | runPreview, stopPreview |
| commitWaiting | 5962 | 1 | 2 | commitWork, tryEngine |
| nextOpts | 13377 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 14070 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 38762 | 1 | 2 | clearHistImport, importHistory |
| savingWhat | 39384 | 1 | 2 | fileSaved, saveText |
| S | 1033 | 80 | 1 | openSettings |
| NF | 1102 | 46 | 1 | applyNumFmt |
| commaMode | 1102 | 32 | 1 | applyNumFmt |
| engineReady | 3779 | 13 | 1 | tryEngine |
| ansNos | 1814 | 10 | 1 | setAnsNos |
| PRO | 1354 | 6 | 1 | proChanged |
| dualKeys | 2496 | 6 | 1 | applyDualKeys |
| rpnKeys | 2449 | 5 | 1 | buildKeypad |
| digitsSeen | 29962 | 4 | 1 | digitsMark |
| histQuery | 1956 | 3 | 1 | closeHistSearch |
| liveRes | 1983 | 3 | 1 | showPreview |
| histReveal | 1988 | 3 | 1 | revealHistLine |
| histTouching | 1998 | 3 | 1 | histTouchEnd |
| pinch | 2109 | 3 | 1 | bindPinch |
| engineName | 38274 | 3 | 1 | tryEngine |
| ansFromPage | 609 | 2 | 1 | setAnsFromPage |
| progEl | 2610 | 2 | 1 | progBand |
| rpnEl | 2810 | 2 | 1 | rpnPaint |
| previewTimer | 3779 | 2 | 1 | exprChanged |
| busyTimer | 5962 | 2 | 1 | commitWork |
| flashTimer | 6333 | 2 | 1 | flashRecorded |
| iRad | 16506 | 2 | 1 | computeCurveSolid |
| engineError | 38274 | 2 | 1 | tryEngine |
| heldTimer | 398 | 1 | 1 | heldNote |
| fitScales | 984 | 1 | 1 | applyTextSize |
| tapRef | 1982 | 1 | 1 | insertResult |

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
| textMax | 962 | 1 | — | 0040-settings.js |
| clampText | 963 | 1 | — | 0040-settings.js |
| textFactor | 964 | 1 | — | 0040-settings.js |
| textScale | 965 | 1 | — | 0040-settings.js |
| histScale | 966 | 1 | — | 0040-settings.js |
| wrapMode | 974 | 1 | — | 0040-settings.js |
| wrapChars | 975 | 1 | — | 0040-settings.js |
| applyWrap | 976 | 5 | — | 0040-settings.js |
| applyTextSize | 985 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 1001 | 5 | refitT | 0040-settings.js |
| setTextFactor | 1008 | 8 | — | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 1084 | 4 | — | 0050-number-format.js |
| localeFormat | 1091 | 11 | — | 0050-number-format.js |
| groupLike | 1109 | 14 | — | 0050-number-format.js |
| applyNumFmt | 1124 | 6 | NF, commaMode | 0050-number-format.js |
| mapSeps | 1166 | 14 | — | 0050-number-format.js |
| isDigit | 1180 | 1 | — | 0050-number-format.js |
| dotInComma | 1182 | 1 | — | 0050-number-format.js |
| ungroupDots | 1188 | 5 | — | 0050-number-format.js |
| unApart | 1196 | 1 | — | 0050-number-format.js |
| toInternal | 1197 | 12 | — | 0050-number-format.js |
| basedPoint | 1210 | 1 | — | 0050-number-format.js |
| toDisplay | 1215 | 1 | — | 0050-number-format.js |
| answerDisplay | 1217 | 1 | — | 0050-number-format.js |
| withSigns | 1218 | 7 | — | 0050-number-format.js |
| displayed | 1225 | 8 | — | 0050-number-format.js |
| mathSource | 1250 | 13 | — | 0050-number-format.js |
| commaMath | 1264 | 17 | — | 0050-number-format.js |
| decSign | 1282 | 1 | — | 0050-number-format.js |
| digitSpaces | 1285 | 1 | — | 0050-number-format.js |
| barsProblem | 1289 | 5 | — | 0050-number-format.js |
| givenExpr | 1296 | 4 | — | 0050-number-format.js |
| formatProblem | 1301 | 41 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1355 | 8 | — | 0060-pro.js |
| proOffered | 1363 | 1 | — | 0060-pro.js |
| hasPro | 1364 | 1 | — | 0060-pro.js |
| proGate | 1435 | 6 | — | 0060-pro.js |
| maxPrecision | 1441 | 1 | — | 0060-pro.js |
| try3dLeft | 1451 | 4 | — | 0060-pro.js |
| can3d | 1455 | 1 | — | 0060-pro.js |
| may3d | 1457 | 1 | — | 0060-pro.js |
| open3dOk | 1459 | 6 | — | 0060-pro.js |
| startTry3d | 1465 | 6 | — | 0060-pro.js |
| endTry3d | 1472 | 7 | — | 0060-pro.js |
| showTry3d | 1479 | 1 | — | 0060-pro.js |
| trycadLeft | 1484 | 1 | — | 0060-pro.js |
| trycadMark | 1488 | 1 | — | 0060-pro.js |
| trycadWasOn | 1489 | 1 | — | 0060-pro.js |
| cadOk | 1490 | 12 | — | 0060-pro.js |
| endTrycad | 1502 | 6 | — | 0060-pro.js |
| left3d | 1510 | 6 | — | 0060-pro.js |
| reviewApi | 1540 | 4 | — | 0060-pro.js |
| reviewRec | 1544 | 1 | — | 0060-pro.js |
| installTime | 1552 | 6 | — | 0060-pro.js |
| reviewWhy | 1559 | 22 | — | 0060-pro.js |
| reviewMoment | 1582 | 6 | — | 0060-pro.js |
| askReview | 1588 | 6 | — | 0060-pro.js |
| reviewNote | 1594 | 1 | — | 0060-pro.js |
| noteUse | 1600 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1605 | 9 | — | 0060-pro.js |
| reviewDone | 1615 | 7 | — | 0060-pro.js |
| decimalsOnly | 1629 | 1 | — | 0060-pro.js |
| withFraction | 1631 | 1 | — | 0060-pro.js |
| optsFor | 1632 | 4 | — | 0060-pro.js |
| addNotes | 1639 | 4 | — | 0060-pro.js |
| exactBeside | 1646 | 4 | — | 0060-pro.js |
| plainerForms | 1650 | 19 | — | 0060-pro.js |
| engineOpts | 1669 | 7 | — | 0060-pro.js |
| timeLimit | 1701 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1719 | 14 | — | 0070-history.js |
| histLineCheck | 1761 | 16 | — | 0070-history.js |
| validAnsNo | 1777 | 1 | — | 0070-history.js |
| histNoOf | 1795 | 1 | — | 0070-history.js |
| numberLines | 1798 | 6 | histNo | 0070-history.js |
| ansSkip | 1813 | 1 | — | 0070-history.js |
| setAnsNos | 1822 | 4 | ansNos | 0070-history.js |
| ansOf | 1828 | 13 | — | 0070-history.js |
| ansFollowHistory | 1843 | 9 | — | 0070-history.js |
| ansOfNow | 1853 | 7 | — | 0070-history.js |
| keepAsAns | 1862 | 15 | — | 0070-history.js |
| ansAgain | 1877 | 22 | ansLater | 0070-history.js |
| ansNowIndex | 1900 | 6 | — | 0070-history.js |
| ansNowAt | 1907 | 6 | — | 0070-history.js |
| toAsk | 1928 | 1 | — | 0070-history.js |
| askUses | 1929 | 16 | — | 0070-history.js |
| saveHistoryNow | 1946 | 1 | — | 0070-history.js |
| trimHistory | 1949 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 2008 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 2014 | 1 | — | 0080-elements-1.js |
| histUser | 2015 | 1 | — | 0080-elements-1.js |
| pinHistHere | 2016 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 2042 | 4 | histScrolled | 0080-elements-1.js |
| histTouchEnd | 2083 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 2089 | 5 | — | 0080-elements-1.js |
| pinchBusy | 2110 | 1 | — | 0080-elements-1.js |
| pinchApply | 2113 | 9 | — | 0080-elements-1.js |
| freezeLong | 2126 | 9 | — | 0080-elements-1.js |
| thawLong | 2135 | 1 | — | 0080-elements-1.js |
| bindPinch | 2136 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 2246 | 1 | — | 0080-elements-1.js |
| backToDigits | 2285 | 1 | — | 0080-elements-1.js |
| makeKey | 2286 | 50 | — | 0080-elements-1.js |
| bindPress | 2339 | 25 | — | 0080-elements-1.js |
| openVarPop | 2367 | 13 | — | 0080-elements-1.js |
| placeVarPop | 2380 | 6 | — | 0080-elements-1.js |
| closeVarPop | 2386 | 1 | — | 0080-elements-1.js |
| symPage | 2390 | 23 | — | 0080-elements-1.js |
| symFindKey | 2415 | 1 | — | 0080-elements-1.js |
| openSymFind | 2416 | 14 | — | 0080-elements-1.js |
| symFields | 2432 | 13 | — | 0080-elements-1.js |
| buildKeypad | 2450 | 42 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2498 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2521 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2522 | 12 | — | 0080-elements-1.js |
| setPage | 2534 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2547 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2560 | 9 | — | 0080-elements-1.js |
| progOn | 2580 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2581 | 4 | — | 0080-elements-1.js |
| progType | 2586 | 7 | — | 0080-elements-1.js |
| progInt | 2594 | 5 | — | 0080-elements-1.js |
| progParts | 2599 | 11 | — | 0080-elements-1.js |
| progBand | 2611 | 10 | progEl | 0080-elements-1.js |
| progSave | 2621 | 1 | — | 0080-elements-1.js |
| rpnClean | 2637 | 10 | — | 0080-elements-1.js |
| rpnItem | 2648 | 8 | — | 0080-elements-1.js |
| rpnLine | 2657 | 1 | — | 0080-elements-1.js |
| rpnFill | 2659 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2666 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2673 | 1 | — | 0080-elements-1.js |
| rpnSave | 2675 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2676 | 1 | — | 0080-elements-1.js |
| rpnKey | 2680 | 7 | — | 0080-elements-1.js |
| rpnArg | 2690 | 14 | — | 0080-elements-1.js |
| rpnWork | 2707 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2717 | 1 | — | 0080-elements-1.js |
| rpnTake | 2718 | 16 | — | 0080-elements-1.js |
| rpnOp | 2734 | 25 | — | 0080-elements-1.js |
| rpnEnter | 2759 | 11 | — | 0080-elements-1.js |
| rpnSwap | 2770 | 11 | — | 0080-elements-1.js |
| rpnDrop | 2781 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2787 | 7 | — | 0080-elements-1.js |
| rpnShown | 2798 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2811 | 29 | rpnEl | 0080-elements-1.js |
| fitRpn | 2840 | 1 | — | 0080-elements-1.js |
| openProgKeys | 2843 | 6 | — | 0080-elements-1.js |
| progRefresh | 2850 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2855 | 37 | — | 0080-elements-1.js |
| stepArrow | 2895 | 1 | — | 0080-elements-1.js |
| offersWords | 2907 | 6 | — | 0080-elements-1.js |
| setExpr | 2955 | 5 | — | 0080-elements-1.js |
| nfOpts | 2964 | 1 | — | 0080-elements-1.js |
| tgt | 2968 | 1 | — | 0080-elements-1.js |
| boxed | 2968 | 1 | — | 0080-elements-1.js |
| targetChanged | 2971 | 1 | — | 0080-elements-1.js |
| boxSelected | 2973 | 1 | — | 0080-elements-1.js |
| stepOver | 2975 | 1 | — | 0080-elements-1.js |
| insert | 2976 | 43 | — | 0080-elements-1.js |
| naturalNow | 3023 | 1 | — | 0080-elements-1.js |
| naturalKey | 3025 | 17 | — | 0080-elements-1.js |
| naturalMove | 3044 | 11 | — | 0080-elements-1.js |
| mlOn | 3063 | 1 | — | 0080-elements-1.js |
| mlSetup | 3073 | 31 | — | 0080-elements-1.js |
| mlTakeFocus | 3104 | 1 | — | 0080-elements-1.js |
| mlDrawn | 3106 | 1 | — | 0080-elements-1.js |
| mlFromField | 3110 | 23 | — | 0080-elements-1.js |
| mlPlain | 3133 | 5 | — | 0080-elements-1.js |
| mlChanged | 3140 | 9 | — | 0080-elements-1.js |
| mlText | 3149 | 1 | — | 0080-elements-1.js |
| mlKeyboard | 3150 | 2 | — | 0080-elements-1.js |
| mlWords | 3153 | 5 | — | 0080-elements-1.js |
| mlInsert | 3159 | 15 | — | 0080-elements-1.js |
| mlAction | 3175 | 8 | — | 0080-elements-1.js |
| action | 3183 | 90 | — | 0080-elements-1.js |
| toggleKeyboard | 3274 | 13 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3388 | 14 | — | 0080-elements-1.js |
| autosize | 3402 | 22 | — | 0080-elements-1.js |
| wrapScroll | 3425 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3432 | 15 | — | 0080-elements-1.js |
| revealX | 3447 | 15 | — | 0080-elements-1.js |
| fitKeyTabs | 3471 | 24 | — | 0085-key-tabs-fit.js |
| lowScreen | 3511 | 1 | — | 0085-key-tabs-fit.js |
| fitLowKeys | 3512 | 19 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3548 | 1 | — | 0086-key-modes.js |
| kmParen | 3550 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3556 | 5 | — | 0086-key-modes.js |
| kmBuild | 3561 | 12 | — | 0086-key-modes.js |
| firstModes | 3582 | 5 | — | 0086-key-modes.js |
| kmTitle | 3595 | 1 | — | 0086-key-modes.js |
| kmChoose | 3596 | 5 | — | 0086-key-modes.js |
| kmSet | 3601 | 5 | — | 0086-key-modes.js |
| kmSync | 3607 | 24 | — | 0086-key-modes.js |
| kmLeave | 3632 | 1 | — | 0086-key-modes.js |
| focusExpr | 3633 | 11 | — | 0090-elements-2.js |
| normalizeJa | 3647 | 10 | — | 0090-elements-2.js |
| normalizeExpr | 3667 | 9 | — | 0090-elements-2.js |
| givenRead | 3683 | 61 | — | 0090-elements-2.js |
| stopped | 3745 | 1 | — | 0090-elements-2.js |
| partOnly | 3747 | 14 | — | 0090-elements-2.js |
| leftOver | 3762 | 4 | — | 0090-elements-2.js |
| normalizeField | 3769 | 7 | — | 0090-elements-2.js |
| draftNow | 3781 | 1 | — | 0090-elements-2.js |
| syncTyping | 3822 | 1 | — | 0090-elements-2.js |
| widthsNow | 3827 | 1 | — | 0090-elements-2.js |
| exprChanged | 3830 | 22 | previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3854 | 1 | — | 0090-elements-2.js |
| asRead | 3855 | 1 | — | 0090-elements-2.js |
| treeProblem | 3878 | 30 | — | 0090-elements-2.js |
| isOpen | 3909 | 1 | — | 0090-elements-2.js |
| updateMathView | 3913 | 33 | — | 0090-elements-2.js |
| sameAsNotation | 3947 | 9 | — | 0090-elements-2.js |
| mathMarks | 3959 | 9 | — | 0090-elements-2.js |
| naturalSource | 3974 | 8 | — | 0090-elements-2.js |
| revealAt | 3982 | 10 | — | 0090-elements-2.js |
| revealIn | 3993 | 5 | — | 0090-elements-2.js |
| inputNotes | 4044 | 72 | — | 0090-elements-2.js |
| withNotes | 4118 | 10 | — | 0090-elements-2.js |
| previewFor | 4130 | 24 | — | 0090-elements-2.js |
| previewAnswer | 4155 | 9 | — | 0090-elements-2.js |
| previewRefs | 4167 | 9 | — | 0090-elements-2.js |
| stopPreview | 4178 | 1 | previewAgain | 0090-elements-2.js |
| runPreview | 4179 | 32 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 4218 | 17 | — | 0090-elements-2.js |
| resultOf | 4237 | 1 | — | 0090-elements-2.js |
| shownText | 4238 | 6 | — | 0090-elements-2.js |
| displayResult | 4244 | 7 | — | 0090-elements-2.js |
| typedAgain | 4255 | 5 | — | 0090-elements-2.js |
| copyResultText | 4260 | 5 | — | 0090-elements-2.js |
| latexOf | 4268 | 31 | — | 0090-elements-2.js |
| unitsTeX | 4302 | 20 | — | 0090-elements-2.js |
| ungroupText | 4324 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 4330 | 4 | — | 0090-elements-2.js |
| resultText | 4334 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4345 | 40 | — | 0090-elements-2.js |
| supText | 4398 | 1 | — | 0090-elements-2.js |
| topApprox | 4400 | 13 | — | 0090-elements-2.js |
| answerWords | 4416 | 6 | — | 0090-elements-2.js |
| LIST_SEP | 4424 | 1 | — | 0090-elements-2.js |
| solved | 4425 | 1 | — | 0090-elements-2.js |
| plainDecimal | 4428 | 1 | — | 0090-elements-2.js |
| resultLines | 4438 | 7 | — | 0090-elements-2.js |
| hasUnits | 4446 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4454 | 7 | — | 0090-elements-2.js |
| numberNodes | 4464 | 41 | — | 0090-elements-2.js |
| plainInto | 4506 | 14 | — | 0090-elements-2.js |
| groupText | 4526 | 14 | — | 0090-elements-2.js |
| mathWords | 4544 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4608 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4639 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4676 | 13 | — | 0090-elements-2.js |
| showResult | 4690 | 9 | — | 0090-elements-2.js |
| nearFit | 4699 | 12 | — | 0090-elements-2.js |
| showOnly | 4711 | 20 | — | 0090-elements-2.js |
| showReply | 4731 | 1 | — | 0090-elements-2.js |
| fitLines | 4734 | 37 | — | 0090-elements-2.js |
| isMathWord | 4774 | 1 | — | 0090-elements-2.js |
| mathResult | 4777 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4992 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4993 | 6 | — | 0090-elements-2.js |
| argName | 5079 | 8 | — | 0090-elements-2.js |
| argNames | 5087 | 1 | — | 0090-elements-2.js |
| kindText | 5088 | 7 | — | 0090-elements-2.js |
| lineMessage | 5098 | 1 | — | 0090-elements-2.js |
| localMessage | 5099 | 1 | — | 0090-elements-2.js |
| engineMessage | 5100 | 16 | — | 0090-elements-2.js |
| sayable | 5124 | 1 | — | 0090-elements-2.js |
| POLE | 5125 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 5126 | 1 | — | 0090-elements-2.js |
| typedCall | 5128 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 5132 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 5143 | 1 | — | 0100-giac-1.js |
| casKind | 5147 | 4 | — | 0100-giac-1.js |
| lateReply | 5151 | 1 | — | 0100-giac-1.js |
| casUnsolved | 5153 | 10 | — | 0100-giac-1.js |
| typedDecimal | 5166 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 5167 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 5177 | 7 | — | 0100-giac-1.js |
| casHint | 5185 | 13 | — | 0100-giac-1.js |
| casLoad | 5201 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 5205 | 9 | — | 0100-giac-1.js |
| casFailText | 5216 | 1 | — | 0100-giac-1.js |
| casPlain | 5223 | 1 | — | 0100-giac-1.js |
| casShownPlain | 5224 | 1 | — | 0100-giac-1.js |
| casPlainReply | 5229 | 6 | — | 0100-giac-1.js |
| casChecks | 5238 | 1 | — | 0100-giac-1.js |
| casSame | 5239 | 1 | — | 0100-giac-1.js |
| casClose | 5239 | 1 | — | 0100-giac-1.js |
| casBoolNum | 5240 | 1 | — | 0100-giac-1.js |
| casCheck | 5240 | 1 | — | 0100-giac-1.js |
| casPoleFail | 5247 | 26 | — | 0100-giac-1.js |
| casSidesFail | 5277 | 21 | — | 0100-giac-1.js |
| casAngled | 5303 | 1 | — | 0100-giac-1.js |
| giacPairExact | 5309 | 16 | — | 0100-giac-1.js |
| casSigned | 5328 | 9 | — | 0100-giac-1.js |
| casTry | 5338 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5486 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5509 | 65 | — | 0100-giac-1.js |
| whyNone | 5575 | 6 | — | 0100-giac-1.js |
| topArgs | 5582 | 10 | — | 0100-giac-1.js |
| orderNote | 5594 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5597 | 1 | — | 0100-giac-1.js |
| engineForm | 5598 | 1 | — | 0100-giac-1.js |
| exactAgain | 5609 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5620 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5658 | 15 | — | 0100-giac-1.js |
| quantityName | 5673 | 1 | — | 0100-giac-1.js |
| dimText | 5675 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5687 | 4 | — | 0100-giac-1.js |
| unitsNamed | 5697 | 11 | — | 0100-giac-1.js |
| targetOf | 5709 | 19 | — | 0100-giac-1.js |
| dimSum | 5729 | 1 | — | 0100-giac-1.js |
| powersOf | 5730 | 1 | — | 0100-giac-1.js |
| sourceOf | 5732 | 17 | — | 0100-giac-1.js |
| KIND_NAME | 5751 | 1 | — | 0100-giac-1.js |
| oneOfKinds | 5752 | 1 | — | 0100-giac-1.js |
| otherKind | 5753 | 1 | — | 0100-giac-1.js |
| nearKind | 5756 | 2 | — | 0100-giac-1.js |
| showUnitLine | 5814 | 25 | — | 0100-giac-1.js |
| showPreview | 5847 | 6 | liveRes | 0100-giac-1.js |
| squashExpr | 5857 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5858 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5859 | 39 | — | 0100-giac-1.js |
| inchHint | 5901 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5915 | 1 | — | 0100-giac-1.js |
| symbolNote | 5918 | 21 | — | 0100-giac-1.js |
| inNote | 5940 | 4 | — | 0100-giac-1.js |
| inchNote | 5944 | 10 | — | 0100-giac-1.js |
| cutMessage | 5955 | 6 | — | 0100-giac-1.js |
| STARTING | 5962 | 1 | — | 0100-giac-1.js |
| fieldEnd | 5977 | 1 | — | 0100-giac-1.js |
| fieldStep | 5978 | 1 | — | 0100-giac-1.js |
| later | 5979 | 1 | — | 0100-giac-1.js |
| waits | 5980 | 1 | — | 0100-giac-1.js |
| commit | 6001 | 17 | committing, stopping | 0100-giac-1.js |
| sayNote | 6020 | 5 | — | 0100-giac-1.js |
| unanswered | 6027 | 7 | — | 0100-giac-1.js |
| exactCame | 6037 | 3 | — | 0100-giac-1.js |
| commitWork | 6040 | 270 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 6325 | 1 | — | 0100-giac-1.js |
| keptStale | 6326 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 6330 | 1 | — | 0100-giac-1.js |
| flashRecorded | 6334 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 6345 | 11 | — | 0100-giac-1.js |
| keepLine | 6356 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 6397 | 20 | — | 0100-giac-1.js |
| releaseKept | 6419 | 32 | kept | 0100-giac-1.js |
| keptRoom | 6452 | 1 | — | 0100-giac-1.js |
| keptCut | 6459 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6510 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6535 | 15 | defCount | 0100-giac-1.js |
| saveArgs | 6568 | 16 | — | 0100-giac-1.js |
| definitionKept | 6586 | 23 | — | 0100-giac-1.js |
| definitionMade | 6609 | 11 | — | 0100-giac-1.js |
| setInput | 6620 | 13 | — | 0100-giac-1.js |
| hasAns | 6639 | 1 | — | 0110-giac-2.js |
| ansResolved | 6640 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6661 | 7 | — | 0110-giac-2.js |
| announce | 6693 | 7 | — | 0110-giac-2.js |
| formBoxes | 6723 | 1 | — | 0110-giac-2.js |
| cfRow | 6725 | 1 | — | 0110-giac-2.js |
| cfCol | 6726 | 1 | — | 0110-giac-2.js |
| cfOp | 6727 | 1 | — | 0110-giac-2.js |
| cfBig | 6728 | 1 | — | 0110-giac-2.js |
| cfT | 6729 | 1 | — | 0110-giac-2.js |
| cfLbl | 6730 | 1 | — | 0110-giac-2.js |
| textWidth | 6830 | 1 | — | 0110-giac-2.js |
| cfTeX | 6832 | 1 | — | 0110-giac-2.js |
| renderTeX | 6833 | 4 | — | 0110-giac-2.js |
| scanBox | 6841 | 11 | — | 0110-giac-2.js |
| boxText | 6853 | 5 | — | 0110-giac-2.js |
| asUnknown | 6861 | 5 | — | 0110-giac-2.js |
| formUnknown | 6869 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6871 | 9 | — | 0110-giac-2.js |
| formVar | 6881 | 5 | — | 0110-giac-2.js |
| formValue | 6886 | 10 | — | 0110-giac-2.js |
| eqNames | 6897 | 4 | — | 0110-giac-2.js |
| countEq | 6901 | 1 | — | 0110-giac-2.js |
| formProblems | 6903 | 36 | — | 0110-giac-2.js |
| formMissing | 6940 | 9 | — | 0110-giac-2.js |
| openForm | 6950 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 7073 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 7135 | 24 | — | 0110-giac-2.js |
| matrixLayout | 7159 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 7209 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 7213 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 7248 | 7 | — | 0110-giac-2.js |
| showCellPos | 7255 | 5 | — | 0110-giac-2.js |
| matrixExpr | 7260 | 27 | — | 0110-giac-2.js |
| equationsLayout | 7289 | 10 | — | 0110-giac-2.js |
| saveEqCells | 7299 | 1 | — | 0110-giac-2.js |
| buildEquations | 7300 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 7334 | 2 | — | 0110-giac-2.js |
| removeEquation | 7336 | 10 | — | 0110-giac-2.js |
| eqVarNames | 7347 | 6 | — | 0110-giac-2.js |
| eqSide | 7354 | 5 | — | 0110-giac-2.js |
| solveExpr | 7359 | 13 | — | 0110-giac-2.js |
| matrixProblem | 7373 | 4 | — | 0110-giac-2.js |
| closeForm | 7377 | 11 | editTarget | 0110-giac-2.js |
| formNext | 7389 | 4 | — | 0110-giac-2.js |
| focusBox | 7396 | 8 | editTarget | 0110-giac-2.js |
| formMove | 7405 | 11 | — | 0110-giac-2.js |
| formEnter | 7419 | 17 | — | 0110-giac-2.js |
| formChanged | 7436 | 68 | — | 0110-giac-2.js |
| revealResult | 7508 | 14 | — | 0110-giac-2.js |
| formInsert | 7523 | 16 | — | 0110-giac-2.js |
| formCalculate | 7539 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7572 | 8 | — | 0110-giac-2.js |
| formRestore | 7580 | 8 | — | 0110-giac-2.js |
| formRemember | 7589 | 19 | — | 0110-giac-2.js |
| keepDraft | 7611 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7616 | 5 | — | 0110-giac-2.js |
| formStep | 7622 | 14 | — | 0110-giac-2.js |
| formClear | 7636 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7647 | 23 | — | 0110-giac-2.js |
| matrixCells | 7671 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7681 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7694 | 8 | — | 0110-giac-2.js |
| tableIn | 7711 | 19 | — | 0110-giac-2.js |
| splitRow | 7730 | 1 | — | 0110-giac-2.js |
| pasteValue | 7747 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7755 | 10 | — | 0110-giac-2.js |
| pastedValues | 7766 | 7 | — | 0110-giac-2.js |
| pastedCells | 7774 | 8 | — | 0110-giac-2.js |
| pasteText | 7784 | 6 | — | 0110-giac-2.js |
| clipApi | 7793 | 1 | — | 0110-giac-2.js |
| clipShow | 7796 | 4 | — | 0110-giac-2.js |
| clipLook | 7800 | 8 | — | 0110-giac-2.js |
| clipPaste | 7808 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7821 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7890 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7899 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7928 | 27 | — | 0110-giac-2.js |
| parseBlock | 7956 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7970 | 21 | — | 0110-giac-2.js |
| formPaste | 7991 | 28 | — | 0110-giac-2.js |
| splitTop | 8021 | 11 | — | 0110-giac-2.js |
| formFromExpr | 8032 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 8075 | 9 | — | 0110-giac-2.js |
| hasX | 8090 | 1 | — | 0110-giac-2.js |
| r6 | 8091 | 1 | — | 0110-giac-2.js |
| eqVars | 8092 | 4 | — | 0110-giac-2.js |
| formGraphable | 8096 | 19 | — | 0110-giac-2.js |
| resultNumbers | 8116 | 12 | — | 0110-giac-2.js |
| around | 8128 | 1 | — | 0110-giac-2.js |
| pairText | 8130 | 1 | — | 0110-giac-2.js |
| formGraph | 8131 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 8215 | 11 | — | 0120-giac-3.js |
| plotSystem | 8227 | 15 | — | 0120-giac-3.js |
| matrixRows | 8253 | 15 | — | 0120-giac-3.js |
| graphRoute | 8268 | 39 | — | 0120-giac-3.js |
| graphOf | 8307 | 23 | — | 0120-giac-3.js |
| graphLabel | 8331 | 2 | — | 0120-giac-3.js |
| plottable | 8338 | 3 | — | 0120-giac-3.js |
| lastNumberAt | 8350 | 4 | — | 0120-giac-3.js |
| lastNumRoom | 8367 | 8 | — | 0120-giac-3.js |
| updateNextBox | 8377 | 1 | — | 0120-giac-3.js |
| beforeClose | 8379 | 4 | — | 0120-giac-3.js |
| selectBox | 8385 | 17 | — | 0120-giac-3.js |
| firstPart | 8404 | 1 | — | 0120-giac-3.js |
| referenceParts | 8418 | 1 | — | 0120-giac-3.js |
| referenceText | 8419 | 1 | — | 0120-giac-3.js |
| replaceRefs | 8420 | 1 | — | 0120-giac-3.js |
| lineRefs | 8422 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 8423 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 8450 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8472 | 1 | — | 0120-giac-3.js |
| asValue | 8475 | 1 | — | 0120-giac-3.js |
| refsPut | 8477 | 23 | — | 0120-giac-3.js |
| putAns | 8506 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8517 | 1 | — | 0120-giac-3.js |
| isOwnName | 8528 | 1 | — | 0120-giac-3.js |
| ansApart | 8529 | 1 | — | 0120-giac-3.js |
| ansFixed | 8530 | 12 | — | 0120-giac-3.js |
| ansNot | 8542 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8557 | 1 | — | 0120-giac-3.js |
| hasConstant | 8590 | 4 | — | 0120-giac-3.js |
| madeFunction | 8595 | 1 | — | 0120-giac-3.js |
| rowValue | 8597 | 10 | — | 0120-giac-3.js |
| wrapValue | 8612 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8615 | 7 | — | 0120-giac-3.js |
| roundHowText | 8623 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8629 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8635 | 1 | — | 0120-giac-3.js |
| sureZeros | 8640 | 6 | — | 0120-giac-3.js |
| endsOf | 8647 | 4 | — | 0120-giac-3.js |
| endsOfEach | 8651 | 1 | — | 0120-giac-3.js |
| farFrom | 8653 | 8 | — | 0120-giac-3.js |
| halfUlp | 8662 | 1 | — | 0120-giac-3.js |
| keptValue | 8670 | 11 | — | 0120-giac-3.js |
| applyUnc | 8683 | 1 | — | 0120-giac-3.js |
| settlePM | 8688 | 1 | — | 0120-giac-3.js |
| settleUnc | 8693 | 24 | — | 0120-giac-3.js |
| pmRight | 8734 | 1 | — | 0120-giac-3.js |
| lossKind | 8735 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8750 | 1 | — | 0120-giac-3.js |
| lossFound | 8754 | 18 | — | 0120-giac-3.js |
| settleLoss | 8774 | 35 | — | 0120-giac-3.js |
| lossPreview | 8811 | 6 | — | 0120-giac-3.js |
| decParts | 8819 | 1 | — | 0120-giac-3.js |
| sigDigits | 8821 | 1 | — | 0120-giac-3.js |
| roundSig | 8823 | 1 | — | 0120-giac-3.js |
| decAgree | 8825 | 1 | — | 0120-giac-3.js |
| curPrecision | 8827 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8831 | 1 | — | 0120-giac-3.js |
| ansBack | 8847 | 9 | ansLater | 0120-giac-3.js |
| isSure | 8864 | 1 | — | 0120-giac-3.js |
| bigGet | 8870 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8873 | 1 | — | 0120-giac-3.js |
| bigTried | 8874 | 1 | — | 0120-giac-3.js |
| hpGet | 8875 | 1 | — | 0120-giac-3.js |
| selUnc | 8879 | 5 | — | 0120-giac-3.js |
| lineUsable | 8885 | 1 | — | 0120-giac-3.js |
| refApprox | 8887 | 7 | — | 0120-giac-3.js |
| refineRefs | 8898 | 36 | — | 0120-giac-3.js |
| askExact | 8944 | 8 | — | 0120-giac-3.js |
| askValue | 8952 | 14 | — | 0120-giac-3.js |
| sameAsShown | 8968 | 23 | — | 0120-giac-3.js |
| knowSure | 8993 | 26 | — | 0120-giac-3.js |
| sureRefs | 9020 | 6 | — | 0120-giac-3.js |
| lineAgain | 9031 | 1 | — | 0120-giac-3.js |
| ungrouped | 9032 | 1 | — | 0120-giac-3.js |
| bigExact | 9033 | 28 | — | 0120-giac-3.js |
| endsWithValue | 9074 | 11 | — | 0120-giac-3.js |
| startsWithValue | 9086 | 6 | — | 0120-giac-3.js |
| isFunctionName | 9092 | 4 | — | 0120-giac-3.js |
| insertResult | 9097 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 9135 | 9 | — | 0120-giac-3.js |
| dropTapMark | 9144 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 9146 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 9152 | 1 | — | 0120-giac-3.js |
| paintTapMark | 9153 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 9161 | 1 | — | 0120-giac-3.js |
| renderHistory | 9169 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 9208 | 6 | — | 0120-giac-3.js |
| drawOlder | 9214 | 16 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 9231 | 1 | — | 0120-giac-3.js |
| prettyExpr | 9235 | 12 | — | 0120-giac-3.js |
| seenExpr | 9248 | 1 | — | 0120-giac-3.js |
| historyItem | 9250 | 63 | — | 0120-giac-3.js |
| fitResultBox | 9315 | 21 | — | 0120-giac-3.js |
| fitMatrices | 9341 | 16 | — | 0120-giac-3.js |
| oneItems | 9364 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 9365 | 1 | — | 0120-giac-3.js |
| oneLineMay | 9366 | 11 | — | 0120-giac-3.js |
| oneLines | 9377 | 19 | — | 0120-giac-3.js |
| edgeFade | 9398 | 6 | — | 0120-giac-3.js |
| fadeSel | 9409 | 1 | — | 0120-giac-3.js |
| fadesIn | 9410 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 9423 | 9 | — | 0120-giac-3.js |
| bindLongPress | 9436 | 27 | — | 0120-giac-3.js |
| placeNumbers | 9470 | 16 | numQ | 0120-giac-3.js |
| lineFsMax | 9492 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9493 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9501 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9536 | 1 | — | 0120-giac-3.js |
| historyMenu | 9537 | 93 | — | 0120-giac-3.js |
| functionOfX | 9632 | 8 | — | 0130-next-steps-and-details-1.js |
| outerParens | 9641 | 5 | — | 0130-next-steps-and-details-1.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9656 | 59 | — | 0130-next-steps-and-details-1.js |
| percentStep | 9715 | 5 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9722 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9732 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9744 | 15 | — | 0130-next-steps-and-details-1.js |
| runStep | 9759 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9764 | 12 | — | 0130-next-steps-and-details-1.js |
| formSays | 9777 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9779 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9792 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9795 | 14 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9816 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9822 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9823 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9830 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9860 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9861 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9865 | 19 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9884 | 110 | — | 0130-next-steps-and-details-1.js |
| detailRows | 10003 | 41 | — | 0130-next-steps-and-details-1.js |
| openWhole | 10051 | 190 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 10241 | 64 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 10306 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 10341 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 10362 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 11476 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11490 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11493 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11499 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11500 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11517 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11521 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11522 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11534 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11544 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11606 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11646 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11779 | 7 | — | 0140-next-steps-and-details-2.js |
| leftMore | 11795 | 1 | — | 0145-sideways-mark.js |
| rightMore | 11795 | 1 | — | 0145-sideways-mark.js |
| sideDraw | 11796 | 49 | — | 0145-sideways-mark.js |
| sideSoon | 11845 | 1 | — | 0145-sideways-mark.js |
| sideFind | 11848 | 15 | — | 0145-sideways-mark.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11901 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11908 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11909 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11921 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11922 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11923 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11924 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11930 | 29 | histEdit | 0150-a-line-of-the.js |
| backToDraft | 11959 | 1 | — | 0150-a-line-of-the.js |
| markEditing | 11966 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11978 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11987 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 12003 | 47 | — | 0150-a-line-of-the.js |
| liveCell | 12057 | 40 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 12098 | 7 | — | 0150-a-line-of-the.js |
| caretX | 12107 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 12116 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 12125 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 12135 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 12151 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 12159 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 12165 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 12181 | 1 | — | 0150-a-line-of-the.js |
| endHistEdit | 12185 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 12197 | 1 | — | 0150-a-line-of-the.js |
| escRe | 12198 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 12200 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 12203 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 12209 | 12 | — | 0150-a-line-of-the.js |
| mayHide | 12225 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 12226 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 12228 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 12235 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 12256 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 12267 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 12278 | 19 | — | 0150-a-line-of-the.js |
| ownAns | 12301 | 9 | — | 0150-a-line-of-the.js |
| heldFor | 12311 | 6 | — | 0150-a-line-of-the.js |
| memValue | 12321 | 6 | — | 0150-a-line-of-the.js |
| memPut | 12328 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 12336 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 12337 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 12386 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 12390 | 12 | — | 0150-a-line-of-the.js |
| recalcNamed | 12402 | 45 | — | 0150-a-line-of-the.js |
| spreadAsked | 12456 | 7 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 12468 | 14 | — | 0150-a-line-of-the.js |
| defAbove | 12486 | 1 | — | 0150-a-line-of-the.js |
| namesOf | 12487 | 1 | — | 0150-a-line-of-the.js |
| usedInDef | 12488 | 1 | — | 0150-a-line-of-the.js |
| namesPast | 12488 | 1 | — | 0150-a-line-of-the.js |
| nameGone | 12488 | 1 | — | 0150-a-line-of-the.js |
| ownNames | 12492 | 11 | — | 0150-a-line-of-the.js |
| staleNote | 12503 | 1 | — | 0150-a-line-of-the.js |
| goneMessage | 12504 | 1 | — | 0150-a-line-of-the.js |
| giveLine | 12510 | 16 | — | 0150-a-line-of-the.js |
| giveNames | 12527 | 6 | — | 0150-a-line-of-the.js |
| namesBack | 12534 | 7 | — | 0150-a-line-of-the.js |
| editDependents | 12545 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 12553 | 25 | — | 0150-a-line-of-the.js |
| isAnsNow | 12581 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 12583 | 14 | — | 0150-a-line-of-the.js |
| redrawEntries | 12597 | 11 | — | 0150-a-line-of-the.js |
| revealHistLine | 12612 | 32 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12645 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12659 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12666 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12667 | 13 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12685 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12690 | 162 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12853 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12864 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12882 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12891 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12912 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12918 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12939 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12945 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12955 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12970 | 25 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 13003 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 13008 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 13047 | 12 | — | 0150-a-line-of-the.js |
| sheetName | 13075 | 4 | — | 0150-a-line-of-the.js |
| layers | 13079 | 18 | — | 0150-a-line-of-the.js |
| panel | 13099 | 40 | — | 0150-a-line-of-the.js |
| pinAnswer | 13145 | 73 | — | 0150-a-line-of-the.js |
| fitTitle | 13221 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 13252 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 13269 | 50 | — | 0150-a-line-of-the.js |
| openRates | 13320 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 13350 | 21 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 13378 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 13383 | 14 | — | 0160-examples.js |
| runStarter | 13397 | 6 | nextOpts | 0160-examples.js |
| inRadians | 13407 | 1 | — | 0160-examples.js |
| useExample | 13549 | 4 | — | 0160-examples.js |
| openExamples | 13553 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 13589 | 8 | — | 0170-catalogs.js |
| readCatalog | 13612 | 37 | — | 0170-catalogs.js |
| addPrefixed | 13682 | 8 | — | 0170-catalogs.js |
| addCurrencies | 13690 | 7 | — | 0170-catalogs.js |
| catName | 13738 | 1 | — | 0170-catalogs.js |
| openCatalog | 13908 | 67 | — | 0170-catalogs.js |
| localName | 13980 | 8 | — | 0170-catalogs.js |
| catalogRow | 13988 | 41 | — | 0170-catalogs.js |
| syntaxArgs | 14030 | 6 | — | 0170-catalogs.js |
| argSep | 14038 | 1 | — | 0170-catalogs.js |
| syntaxText | 14039 | 9 | — | 0170-catalogs.js |
| functionTemplate | 14050 | 4 | — | 0170-catalogs.js |
| useItem | 14054 | 5 | — | 0170-catalogs.js |
| unitText | 14097 | 5 | — | 0170-catalogs.js |
| loadSugData | 14102 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 14109 | 26 | sugData | 0170-catalogs.js |
| sugContext | 14137 | 16 | — | 0170-catalogs.js |
| lookupUnit | 14153 | 15 | — | 0170-catalogs.js |
| unitsIn | 14170 | 14 | — | 0170-catalogs.js |
| unitNote | 14184 | 1 | — | 0170-catalogs.js |
| conversionChips | 14247 | 13 | — | 0170-catalogs.js |
| nameChips | 14262 | 40 | — | 0170-catalogs.js |
| ownChips | 14303 | 7 | — | 0170-catalogs.js |
| unitCategory | 14311 | 4 | — | 0170-catalogs.js |
| showSuggest | 14315 | 11 | — | 0170-catalogs.js |
| applySuggest | 14327 | 21 | — | 0170-catalogs.js |
| ARG_WORDS | 14353 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 14395 | 62 | — | 0170-catalogs.js |
| argContext | 14463 | 18 | — | 0170-catalogs.js |
| updateArgHint | 14481 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 14518 | 19 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 14552 | 1 | — | 0180-plot.js |
| topParts | 14554 | 12 | — | 0180-plot.js |
| topEquals | 14567 | 9 | — | 0180-plot.js |
| polarText | 14577 | 1 | — | 0180-plot.js |
| lineItems | 14579 | 28 | — | 0180-plot.js |
| equal2dKey | 14611 | 1 | — | 0180-plot.js |
| equal2dFor | 14612 | 9 | — | 0180-plot.js |
| plotItems | 14621 | 7 | — | 0180-plot.js |
| itemDefines | 14631 | 1 | — | 0180-plot.js |
| boxKind | 14646 | 1 | — | 0180-plot.js |
| tRange | 14648 | 1 | — | 0180-plot.js |
| sampleCurve | 14650 | 28 | — | 0180-plot.js |
| marchCells | 14680 | 48 | — | 0180-plot.js |
| gridAxis | 14728 | 1 | — | 0180-plot.js |
| computeImplicit | 14730 | 50 | — | 0180-plot.js |
| implicitWindow | 14781 | 8 | — | 0180-plot.js |
| shownExpr | 14792 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14804 | 1 | — | 0190-sliders.js |
| fkLetters | 14807 | 4 | — | 0190-sliders.js |
| sliderLetters | 14811 | 10 | — | 0190-sliders.js |
| withSliders | 14822 | 4 | — | 0190-sliders.js |
| sliderOf | 14829 | 9 | — | 0190-sliders.js |
| sliderSet | 14838 | 5 | — | 0190-sliders.js |
| sliderValues | 14843 | 5 | — | 0190-sliders.js |
| sliderShown | 14848 | 1 | — | 0190-sliders.js |
| sliderBox | 14851 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14979 | 22 | — | 0190-sliders.js |
| sliderGif | 15003 | 39 | — | 0190-sliders.js |
| frameWithBand | 15043 | 12 | — | 0190-sliders.js |
| closedCurve | 15057 | 6 | — | 0190-sliders.js |
| selfCrossings | 15069 | 35 | — | 0190-sliders.js |
| crossesItself | 15104 | 40 | — | 0190-sliders.js |
| polarCover | 15153 | 42 | — | 0190-sliders.js |
| overlapShare | 15195 | 38 | — | 0190-sliders.js |
| polarAreaParts | 15235 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 15266 | 1 | — | 0190-sliders.js |
| curveValue | 15267 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 15288 | 23 | — | 0190-sliders.js |
| computeCurves | 15311 | 12 | — | 0190-sliders.js |
| curvesBox | 15324 | 8 | — | 0190-sliders.js |
| drawCurves | 15332 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 15352 | 10 | — | 0190-sliders.js |
| openPlot | 15362 | 213 | — | 0190-sliders.js |
| openPlotWith | 15583 | 30 | — | 0190-sliders.js |
| askEngine | 15618 | 4 | — | 0190-sliders.js |
| askNumber | 15627 | 4 | — | 0190-sliders.js |
| askText | 15633 | 1 | — | 0190-sliders.js |
| withoutC | 15637 | 8 | — | 0190-sliders.js |
| applyPending | 15646 | 45 | — | 0190-sliders.js |
| compute | 15705 | 100 | — | 0190-sliders.js |
| autoView | 15805 | 58 | — | 0190-sliders.js |
| ctlRoom | 15864 | 4 | — | 0190-sliders.js |
| withoutRoom | 15869 | 5 | — | 0190-sliders.js |
| gifRoom | 15875 | 5 | — | 0190-sliders.js |
| niceStep | 15880 | 6 | — | 0190-sliders.js |
| fmt | 15887 | 7 | — | 0190-sliders.js |
| gridValues | 15896 | 8 | — | 0190-sliders.js |
| viewOk | 15905 | 4 | — | 0190-sliders.js |
| draw | 15909 | 108 | — | 0190-sliders.js |
| gripX | 16019 | 1 | — | 0190-sliders.js |
| drawAreaEdges | 16020 | 28 | — | 0190-sliders.js |
| shortValue | 16050 | 10 | — | 0190-sliders.js |
| zoom | 16060 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 16091 | 134 | — | 0190-sliders.js |
| showPoint | 16225 | 22 | — | 0190-sliders.js |
| setItems | 16248 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 16280 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 16328 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 16329 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 16334 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 16353 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 16357 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 16358 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 16373 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 16402 | 10 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 16416 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 16441 | 53 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 16504 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 16509 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 16510 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 16512 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 16516 | 10 | — | 0210-integrals-for-lengths-areas.js |
| arcText | 16528 | 13 | — | 0210-integrals-for-lengths-areas.js |
| symText | 16542 | 5 | — | 0210-integrals-for-lengths-areas.js |
| surfaceText | 16548 | 4 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 16557 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 16583 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 16601 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 16625 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 16637 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 16646 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 16649 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 16651 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 16659 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 16679 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 16702 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 16710 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 16712 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 16726 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 16752 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 16754 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 16760 | 15 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16782 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16784 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16804 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16827 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16833 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16841 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16863 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16894 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16900 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16910 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16942 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16962 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16964 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16974 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16992 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 17000 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 17009 | 27 | — | 0220-only-where-the-functions.js |
| intersectParts | 17039 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 17051 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 17064 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 17066 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 17071 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 17077 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 17078 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 17080 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 17081 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 17088 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 17098 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 17106 | 51 | — | 0220-only-where-the-functions.js |
| cuspsOf | 17158 | 19 | — | 0220-only-where-the-functions.js |
| arcByValues | 17179 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 17184 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 17192 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 17207 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 17239 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 17308 | 65 | — | 0230-area.js |
| syncAreaBox | 17374 | 8 | — | 0230-area.js |
| setAreaOpen | 17384 | 11 | — | 0230-area.js |
| revToggled | 17397 | 11 | — | 0230-area.js |
| revFailed | 17416 | 6 | — | 0230-area.js |
| revLit | 17422 | 1 | — | 0230-area.js |
| revTo3d | 17423 | 25 | — | 0230-area.js |
| revHint | 17450 | 13 | — | 0230-area.js |
| revReady | 17465 | 7 | — | 0230-area.js |
| buildShapes | 17476 | 27 | — | 0230-area.js |
| buildShapes2d | 17503 | 1 | — | 0230-area.js |
| drawShape2d | 17506 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 17518 | 23 | — | 0230-area.js |
| areaG | 17541 | 1 | — | 0230-area.js |
| areaTyped | 17545 | 1 | — | 0230-area.js |
| areaPairChanged | 17546 | 69 | — | 0230-area.js |
| areaEdgeMoved | 17618 | 16 | — | 0230-area.js |
| findCrossings | 17638 | 52 | — | 0230-area.js |
| crossingsOver | 17693 | 12 | — | 0230-area.js |
| placeDigits | 17708 | 1 | — | 0230-area.js |
| short | 17709 | 1 | — | 0230-area.js |
| splitRoots | 17711 | 8 | — | 0230-area.js |
| computeArea | 17722 | 12 | — | 0230-area.js |
| areaNotDrawn | 17735 | 10 | — | 0230-area.js |
| areaKey | 17746 | 4 | — | 0230-area.js |
| showAreaMode | 17750 | 7 | — | 0230-area.js |
| setAreaMode | 17757 | 11 | — | 0230-area.js |
| revealArea | 17769 | 9 | — | 0230-area.js |
| computeAreaOnly | 17779 | 95 | — | 0230-area.js |
| seriesY | 17876 | 11 | — | 0230-area.js |
| drawArea | 17887 | 88 | — | 0230-area.js |
| fmtK | 17976 | 5 | — | 0230-area.js |
| revState | 17982 | 4 | — | 0230-area.js |
| revUndoable | 17986 | 12 | — | 0230-area.js |
| revRestore | 17998 | 7 | — | 0230-area.js |
| revOpen | 18006 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 18025 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 18026 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 18028 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 18033 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 18045 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 18048 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 18061 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 18076 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 18125 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 18132 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 18139 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 18150 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 18173 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 18194 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 18208 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 18218 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 18222 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 18277 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 18279 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 18425 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 18452 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 18543 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 18689 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 18721 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 18734 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 18750 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 18751 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 18753 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 18765 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 18778 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 18785 | 4 | — | 0240-solids-of-revolution.js |
| radText | 18789 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18800 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 19006 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 19023 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 19189 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 19207 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 19210 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 19234 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 19254 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 19261 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 19286 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 19299 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 19365 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 19478 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 19513 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 19526 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 19556 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 19578 | 1 | — | 0260-volume.js |
| shapeTo3d | 19580 | 7 | — | 0260-volume.js |
| buildVolume3d | 19587 | 147 | — | 0260-volume.js |
| volumeAuto | 19736 | 10 | — | 0260-volume.js |
| volumeAndSurface | 19748 | 7 | — | 0260-volume.js |
| drawSphere | 19757 | 26 | — | 0260-volume.js |
| clearVolume | 19784 | 8 | — | 0260-volume.js |
| setVolumeShade | 19794 | 15 | — | 0260-volume.js |
| solidNow | 19817 | 7 | — | 0260-volume.js |
| showSolidValues | 19824 | 17 | — | 0260-volume.js |
| solidRefresh | 19842 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19847 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19854 | 30 | — | 0260-volume.js |
| volumeSetup | 19885 | 10 | — | 0260-volume.js |
| realRegion | 19905 | 10 | — | 0260-volume.js |
| findRealRegion | 19915 | 58 | — | 0260-volume.js |
| signChanges | 19974 | 9 | — | 0260-volume.js |
| polar | 19983 | 1 | — | 0260-volume.js |
| regionExpr | 19986 | 6 | — | 0260-volume.js |
| regionNumeric | 19994 | 10 | — | 0260-volume.js |
| regionDigits | 20005 | 1 | — | 0260-volume.js |
| regionExact | 20011 | 1 | — | 0260-volume.js |
| regionIntegral | 20014 | 8 | — | 0260-volume.js |
| aboutValue | 20023 | 1 | — | 0260-volume.js |
| computeVolume | 20026 | 32 | — | 0260-volume.js |
| encOffer | 20061 | 9 | — | 0260-volume.js |
| computeSurface | 20072 | 71 | — | 0260-volume.js |
| encD | 20166 | 1 | — | 0260-volume.js |
| encGrid | 20168 | 5 | — | 0260-volume.js |
| encParts | 20174 | 22 | — | 0260-volume.js |
| encEdge | 20198 | 14 | — | 0260-volume.js |
| nearSimples | 20213 | 12 | — | 0260-volume.js |
| nearSimple | 20225 | 1 | — | 0260-volume.js |
| shiftSq | 20227 | 1 | — | 0260-volume.js |
| encValues | 20229 | 1 | — | 0260-volume.js |
| encRound | 20231 | 39 | — | 0260-volume.js |
| encRect | 20272 | 33 | — | 0260-volume.js |
| encSum | 20307 | 28 | — | 0260-volume.js |
| encNumeric | 20337 | 6 | — | 0260-volume.js |
| encText | 20344 | 12 | — | 0260-volume.js |
| encExpr | 20358 | 13 | — | 0260-volume.js |
| encIntegral | 20373 | 20 | — | 0260-volume.js |
| encRegion | 20396 | 34 | — | 0260-volume.js |
| computeEnclosed | 20431 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 20521 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 20522 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 20535 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 20547 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 20568 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 20570 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 20670 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 20743 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 20760 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 20760 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 20762 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 20770 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 20785 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 20793 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20799 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20834 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20844 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20856 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20940 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20946 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20955 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 21034 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 21036 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 21045 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 21070 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 21101 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 21167 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 21187 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 21200 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 21211 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 21212 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 21218 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 21276 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 21277 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 21277 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 21278 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 21279 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 21280 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 21281 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 21318 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 21332 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 21333 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 21339 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 21363 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 21372 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 21407 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 21414 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 21417 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 21424 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 21442 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 21449 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 21477 | 6 | — | 0290-3d-plot-1.js |
| hexRgb | 21483 | 1 | — | 0290-3d-plot-1.js |
| build3d | 21484 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 21674 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 21687 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 21737 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 21745 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 21761 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21795 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21813 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21814 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21821 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21827 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21839 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21844 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21859 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21878 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21899 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21949 | 10 | — | 0290-3d-plot-1.js |
| labText | 21960 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21963 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21964 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21975 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21990 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21995 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 22014 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 22029 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 22058 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 22060 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 22062 | 1 | — | 0290-3d-plot-1.js |
| digits | 22064 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 22074 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 22078 | 5 | — | 0290-3d-plot-1.js |
| digRound | 22085 | 29 | — | 0290-3d-plot-1.js |
| digText | 22115 | 8 | — | 0290-3d-plot-1.js |
| digPic | 22124 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 22126 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 22128 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 22132 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 22144 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 22224 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 22233 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 22249 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 22256 | 172 | — | 0290-3d-plot-1.js |
| legend3d | 22431 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 22458 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 22487 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 22508 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 22520 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 22533 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 22546 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 22604 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 22607 | 12 | — | 0290-3d-plot-1.js |
| specRims | 22636 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 22714 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 22745 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 22786 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22831 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22838 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22844 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22853 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22858 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22864 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22865 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22866 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22870 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22871 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22872 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22880 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22932 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22956 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 23013 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 23043 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 23076 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 23100 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 23107 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 23166 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 23173 | 177 | — | 0300-3d-plot-2.js |
| matLook | 23384 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 23403 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 23446 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 23449 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 23450 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 23452 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 23456 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 23462 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 23577 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 23626 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 23646 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 23781 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23794 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23851 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23972 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 24137 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 24180 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 24381 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 24402 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 24404 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 24415 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 24434 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 24465 | 1 | — | 0310-3d-plot-3.js |
| pp | 24467 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 24470 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 24477 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 24487 | 5 | — | 0310-3d-plot-3.js |
| earClip | 24494 | 32 | — | 0310-3d-plot-3.js |
| revolve | 24532 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 24572 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 24580 | 5 | — | 0310-3d-plot-3.js |
| extrude | 24587 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 24617 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 24619 | 5 | — | 0310-3d-plot-3.js |
| headPts | 24626 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 24643 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 24657 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 24732 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24847 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24917 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24946 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24999 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 25024 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 25083 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 25095 | 251 | — | 0310-3d-plot-3.js |
| modelData | 25347 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 25351 | 788 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 26140 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 26153 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 26174 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 26205 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 26425 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 26426 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 26428 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 26437 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 26438 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 26442 | 6 | — | 0330-shapes-area-length-volume.js |
| headVolume | 26450 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 26451 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 26457 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 26468 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 26469 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 26482 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 26515 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 26529 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 26549 | 18 | — | 0330-shapes-area-length-volume.js |
| tankPic | 26571 | 21 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 26594 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 26614 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 26631 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 26636 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 26642 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 26656 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 26657 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 26682 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 26708 | 11 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 26722 | 23 | — | 0330-shapes-area-length-volume.js |
| geoPlain | 26747 | 9 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 26757 | 7 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 26767 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 26794 | 537 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 27341 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 27347 | 1 | — | 0340-solid-from-a-profile.js |
| pfRises | 27351 | 1 | — | 0340-solid-from-a-profile.js |
| pfDec | 27352 | 1 | — | 0340-solid-from-a-profile.js |
| pfFrom | 27353 | 5 | — | 0340-solid-from-a-profile.js |
| pfPoints | 27359 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 27378 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 27436 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 27440 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 27446 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 27454 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 27467 | 211 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 27681 | 50 | sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 27738 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 27741 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 27744 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 27745 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 27746 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 27772 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 27779 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 27791 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 27800 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 27820 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27843 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27849 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27853 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27872 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27910 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27954 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27988 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27990 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27991 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27997 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27999 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 28011 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 28024 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 28036 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 28047 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 28066 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 28079 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 28101 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 28108 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 28120 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 28125 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 28170 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 28198 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 28213 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 28261 | 247 | — | 0370-volume-from-measured-values.js |
| showSphere | 28509 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 28534 | 14 | — | 0380-user-definitions.js |
| noteNames | 28549 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 28568 | 8 | — | 0380-user-definitions.js |
| noArgument | 28577 | 1 | — | 0380-user-definitions.js |
| savedForm | 28579 | 5 | — | 0380-user-definitions.js |
| defineAgain | 28584 | 30 | — | 0380-user-definitions.js |
| renameDef | 28618 | 9 | — | 0380-user-definitions.js |
| keepSaved | 28629 | 5 | — | 0380-user-definitions.js |
| defsNow | 28685 | 4 | — | 0380-user-definitions.js |
| definitionBack | 28691 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 28707 | 1 | — | 0380-user-definitions.js |
| openDefs | 28708 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 28863 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 28871 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 28890 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28925 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28936 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28937 | 5 | — | 0400-history-search-selection.js |
| againFor | 28945 | 1 | — | 0400-history-search-selection.js |
| openHistSearch | 28952 | 6 | — | 0400-history-search-selection.js |
| closeHistSearch | 28959 | 8 | histQuery | 0400-history-search-selection.js |
| filterSoon | 28969 | 4 | — | 0400-history-search-selection.js |
| filterHistory | 28973 | 27 | — | 0400-history-search-selection.js |
| fitSelBar | 29021 | 9 | — | 0400-history-search-selection.js |
| openHistSelect | 29033 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 29054 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 29066 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 29079 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 29092 | 1 | — | 0400-history-search-selection.js |
| selParts | 29096 | 9 | — | 0400-history-search-selection.js |
| updateSelected | 29105 | 48 | — | 0400-history-search-selection.js |
| selKey | 29158 | 1 | — | 0400-history-search-selection.js |
| selJudge | 29159 | 27 | — | 0400-history-search-selection.js |
| selUnitsWhy | 29187 | 22 | — | 0400-history-search-selection.js |
| lineDecimal | 29216 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 29224 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 29253 | 6 | — | 0400-history-search-selection.js |
| sameUnit | 29260 | 12 | — | 0400-history-search-selection.js |
| numbersOf | 29274 | 15 | — | 0400-history-search-selection.js |
| putSum | 29290 | 37 | — | 0400-history-search-selection.js |
| selMore | 29327 | 37 | — | 0400-history-search-selection.js |
| numbersTo | 29365 | 5 | — | 0400-history-search-selection.js |
| copySelected | 29370 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 29382 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 29383 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 29399 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 29408 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 29446 | 12 | — | 0410-memory-keys.js |
| memDecimal | 29460 | 7 | — | 0410-memory-keys.js |
| showMemory | 29467 | 12 | — | 0410-memory-keys.js |
| memOp | 29485 | 19 | memory | 0410-memory-keys.js |
| unitNow | 29505 | 1 | — | 0410-memory-keys.js |
| memRecall | 29514 | 3 | — | 0410-memory-keys.js |
| memAdd | 29519 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_26 | 29594 | 11 | — | 0420-what-is-new.js |
| NEWS_251 | 29605 | 5 | — | 0420-what-is-new.js |
| NEWS_25 | 29610 | 13 | — | 0420-what-is-new.js |
| NEWS_24 | 29625 | 17 | — | 0420-what-is-new.js |
| NEWS_231 | 29643 | 15 | — | 0420-what-is-new.js |
| NEWS_23 | 29658 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 29675 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 29680 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 29697 | 9 | — | 0420-what-is-new.js |
| newsOlder | 29707 | 5 | — | 0420-what-is-new.js |
| CARDS | 29714 | 11 | — | 0420-what-is-new.js |
| tryTextbook | 29726 | 5 | — | 0420-what-is-new.js |
| closeNews | 29733 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 29734 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 29778 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 29801 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 29802 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 29805 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 29816 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 29818 | 4 | — | 0430-display-digits-per-screen.js |
| deviceRegion | 29846 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 29852 | 7 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 29860 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 29865 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 29875 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 29925 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 29927 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 29943 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 29953 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 29963 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 29971 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 29973 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 29994 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 30016 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 30034 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 30043 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 30060 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 30063 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 30069 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 30078 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 30088 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 30099 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 30124 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 30128 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 30135 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 30156 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 30157 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 30171 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 30177 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 30183 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 30198 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 30302 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 30309 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 30337 | 4 | — | 0440-everyday-calculations.js |
| readBox | 30343 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 30352 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 30359 | 4 | — | 0440-everyday-calculations.js |
| monthsOf | 30366 | 1 | — | 0440-everyday-calculations.js |
| decOf | 30372 | 3 | — | 0440-everyday-calculations.js |
| decShown | 30377 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 30382 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 30383 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 30384 | 7 | — | 0440-everyday-calculations.js |
| numBox | 30393 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 30398 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 30409 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 30416 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 30440 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 30443 | 12 | — | 0440-everyday-calculations.js |
| notNumber | 30457 | 1 | — | 0440-everyday-calculations.js |
| oddBox | 30458 | 4 | — | 0440-everyday-calculations.js |
| toolSaved | 30467 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 30498 | 1 | — | 0440-everyday-calculations.js |
| taxRates | 30508 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 30513 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 30516 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 30519 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 30523 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 30534 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 30553 | 259 | — | 0440-everyday-calculations.js |
| showTable | 30814 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 30831 | 1 | — | 0440-everyday-calculations.js |
| csvText | 30833 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 30841 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 30845 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 30852 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 30861 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 30868 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 30875 | 14 | — | 0440-everyday-calculations.js |
| ROUNDING | 30898 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 30899 | 1 | — | 0440-everyday-calculations.js |
| kindOfRead | 30905 | 4 | — | 0440-everyday-calculations.js |
| unitButtons | 30909 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 30921 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 30935 | 63 | — | 0440-everyday-calculations.js |
| openPercentTool | 30999 | 29 | — | 0440-everyday-calculations.js |
| PIECE | 31032 | 1 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 31033 | 81 | — | 0440-everyday-calculations.js |
| splitExact | 31122 | 13 | — | 0440-everyday-calculations.js |
| moneyExamples | 31139 | 4 | — | 0440-everyday-calculations.js |
| amountSaid | 31144 | 6 | — | 0440-everyday-calculations.js |
| openSplitTool | 31150 | 33 | — | 0440-everyday-calculations.js |
| fxOf | 31188 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 31190 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 31192 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 31195 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 31202 | 1 | — | 0440-everyday-calculations.js |
| grown | 31205 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 31210 | 111 | — | 0440-everyday-calculations.js |
| yearLabel | 31324 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 31326 | 34 | — | 0440-everyday-calculations.js |
| investLine | 31366 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 31373 | 1 | — | 0445-everyday-calculations-2.js |
| money | 31375 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 31376 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 31378 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 31378 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 31380 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 31382 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 31385 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 31389 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 31389 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 31391 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 31392 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 31393 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 31395 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 31397 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 31410 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 31414 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 31415 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 31419 | 57 | — | 0445-everyday-calculations-2.js |
| buyParts | 31479 | 8 | — | 0445-everyday-calculations-2.js |
| buyLine | 31487 | 7 | — | 0445-everyday-calculations-2.js |
| buyLines | 31494 | 10 | — | 0445-everyday-calculations-2.js |
| buyPairs | 31509 | 88 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 31598 | 93 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 31697 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 31771 | 49 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 31822 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 31899 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 31943 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 31953 | 58 | — | 0445-everyday-calculations-2.js |
| eraOf | 32015 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 32022 | 1 | — | 0445-everyday-calculations-2.js |
| noYear | 32027 | 4 | — | 0445-everyday-calculations-2.js |
| readAs | 32032 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 32033 | 21 | — | 0445-everyday-calculations-2.js |
| dayNum | 32054 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 32055 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 32056 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 32058 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 32061 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 32062 | 46 | — | 0445-everyday-calculations-2.js |
| parseHM | 32109 | 18 | — | 0445-everyday-calculations-2.js |
| hmText | 32127 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 32131 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 32137 | 6 | — | 0445-everyday-calculations-2.js |
| bareMin | 32145 | 1 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 32146 | 39 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 32194 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 32210 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 32212 | 5 | — | 0460-statistics-1.js |
| statNum | 32218 | 12 | — | 0460-statistics-1.js |
| statNumAll | 32233 | 5 | — | 0460-statistics-1.js |
| statVal | 32242 | 4 | — | 0460-statistics-1.js |
| statPlain | 32254 | 3 | — | 0460-statistics-1.js |
| statTextTo | 32265 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 32277 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 32289 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 32302 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 32309 | 4 | — | 0460-statistics-1.js |
| statMedian | 32319 | 1 | — | 0460-statistics-1.js |
| statSum | 32323 | 5 | — | 0460-statistics-1.js |
| statDevs | 32330 | 4 | — | 0460-statistics-1.js |
| statOne | 32335 | 17 | — | 0460-statistics-1.js |
| allSame | 32355 | 1 | — | 0460-statistics-1.js |
| statLine | 32358 | 17 | — | 0460-statistics-1.js |
| statR2 | 32378 | 9 | — | 0460-statistics-1.js |
| statModels | 32388 | 112 | — | 0460-statistics-1.js |
| NOTE_EX | 32513 | 5 | — | 0460-statistics-1.js |
| noteAmount | 32527 | 1 | — | 0460-statistics-1.js |
| notePut | 32528 | 1 | — | 0460-statistics-1.js |
| noteSum | 32529 | 1 | — | 0460-statistics-1.js |
| cellPut | 32532 | 1 | — | 0460-statistics-1.js |
| cellSum | 32533 | 1 | — | 0460-statistics-1.js |
| noteExpand | 32534 | 21 | — | 0460-statistics-1.js |
| slipKey | 32583 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 32585 | 155 | — | 0460-statistics-1.js |
| importDecode | 32757 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 32775 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 32796 | 7 | — | 0460-statistics-1.js |
| importParse | 32804 | 33 | — | 0460-statistics-1.js |
| importFailText | 32837 | 12 | — | 0460-statistics-1.js |
| messageSheet | 32851 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 32866 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 32942 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 32966 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 32972 | 2 | — | 0460-statistics-1.js |
| noteWord | 32976 | 1 | — | 0460-statistics-1.js |
| noteUses | 32978 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 32992 | 708 | statImport | 0460-statistics-1.js |
| statLgamma | 33705 | 9 | — | 0470-statistics-2.js |
| DISTS | 33715 | 7 | — | 0470-statistics-2.js |
| distCheck | 33724 | 7 | — | 0470-statistics-2.js |
| distPdf | 33732 | 14 | — | 0470-statistics-2.js |
| distMoments | 33767 | 7 | — | 0470-statistics-2.js |
| distRange | 33774 | 8 | — | 0470-statistics-2.js |
| distExpr | 33788 | 14 | — | 0470-statistics-2.js |
| chisqQuantile | 33803 | 12 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 33823 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 33866 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 33894 | 15 | — | 0470-statistics-2.js |
| niceTicks | 33910 | 8 | — | 0470-statistics-2.js |
| tickNum | 33918 | 1 | — | 0470-statistics-2.js |
| binStep | 33922 | 10 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 33933 | 1 | — | 0470-statistics-2.js |
| fitLocked | 33935 | 1 | — | 0470-statistics-2.js |
| statsNow | 33941 | 1 | — | 0470-statistics-2.js |
| statsWith | 33948 | 7 | — | 0470-statistics-2.js |
| statOneDec | 33960 | 20 | — | 0470-statistics-2.js |
| statSqrt | 33983 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 33997 | 753 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 34754 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 34760 | 5 | — | 0470-statistics-2.js |
| unitKind | 34778 | 1 | — | 0470-statistics-2.js |
| convUnits | 34781 | 1 | — | 0470-statistics-2.js |
| unitShort | 34783 | 1 | — | 0470-statistics-2.js |
| unitName | 34785 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 34787 | 1 | — | 0470-statistics-2.js |
| unitKindName | 34788 | 1 | — | 0470-statistics-2.js |
| unitGroup | 34790 | 1 | — | 0470-statistics-2.js |
| unitBeside | 34792 | 4 | — | 0470-statistics-2.js |
| plainText | 34802 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 34804 | 6 | — | 0470-statistics-2.js |
| currencySign | 34811 | 6 | — | 0470-statistics-2.js |
| currencyOtherSigns | 34818 | 5 | — | 0470-statistics-2.js |
| unitFlag | 34824 | 1 | — | 0470-statistics-2.js |
| usualUnits | 34826 | 2 | — | 0470-statistics-2.js |
| lastUnits | 34829 | 1 | — | 0470-statistics-2.js |
| unitParts | 34831 | 13 | — | 0470-statistics-2.js |
| unitWords | 34845 | 1 | — | 0470-statistics-2.js |
| unitFind | 34847 | 21 | — | 0470-statistics-2.js |
| pickUnit | 34869 | 33 | — | 0470-statistics-2.js |
| openConverter | 34904 | 5 | — | 0470-statistics-2.js |
| convertPane | 34916 | 6 | — | 0470-statistics-2.js |
| buildConverter | 34923 | 260 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolMatches | 35387 | 7 | — | 0480-tools-1.js |
| toolTexts | 35399 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 35412 | 1 | — | 0480-tools-1.js |
| loadIT0 | 35421 | 4 | — | 0480-tools-1.js |
| toolMoment | 35430 | 1 | — | 0480-tools-1.js |
| toolCopy | 35431 | 1 | — | 0480-tools-1.js |
| toolKeep | 35432 | 1 | — | 0480-tools-1.js |
| toolMemo | 35434 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 35435 | 1 | — | 0480-tools-1.js |
| itApi | 35436 | 8 | — | 0480-tools-1.js |
| loadCAD | 35445 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 35451 | 4 | — | 0480-tools-1.js |
| cadApi | 35455 | 12 | — | 0480-tools-1.js |
| openCAD | 35467 | 4 | — | 0480-tools-1.js |
| pickCad | 35473 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 35498 | 8 | — | 0480-tools-1.js |
| cadArrived | 35506 | 26 | — | 0480-tools-1.js |
| loadAR | 35533 | 1 | — | 0480-tools-1.js |
| loadAR0 | 35536 | 4 | — | 0480-tools-1.js |
| arApi | 35542 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 35549 | 3 | — | 0480-tools-1.js |
| loadTech | 35555 | 4 | — | 0480-tools-1.js |
| jsonOf | 35559 | 1 | — | 0480-tools-1.js |
| techApi | 35560 | 23 | — | 0480-tools-1.js |
| openTech | 35583 | 3 | — | 0480-tools-1.js |
| openToolLine | 35587 | 1 | — | 0480-tools-1.js |
| itKindOf | 35592 | 17 | — | 0480-tools-1.js |
| itWork | 35609 | 4 | — | 0480-tools-1.js |
| itPreview | 35614 | 8 | — | 0480-tools-1.js |
| itCommit | 35623 | 13 | — | 0480-tools-1.js |
| updateItBand | 35639 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 35655 | 3 | — | 0480-tools-1.js |
| useTool | 35658 | 12 | — | 0480-tools-1.js |
| toolRow | 35670 | 5 | — | 0480-tools-1.js |
| openTools | 35676 | 61 | — | 0480-tools-1.js |
| PH_CATS | 35746 | 2 | — | 0480-tools-1.js |
| PV | 35749 | 23 | — | 0480-tools-1.js |
| PHYS | 35774 | 146 | — | 0480-tools-1.js |
| typedSig | 35922 | 8 | — | 0480-tools-1.js |
| sigRound | 35934 | 17 | — | 0480-tools-1.js |
| unitShow | 35952 | 1 | — | 0480-tools-1.js |
| supNum | 35953 | 1 | — | 0480-tools-1.js |
| unitDim | 35956 | 8 | — | 0480-tools-1.js |
| closedExpr | 35967 | 1 | — | 0480-tools-1.js |
| physValue | 35968 | 16 | — | 0480-tools-1.js |
| physParse | 35985 | 6 | — | 0480-tools-1.js |
| physAsk | 36004 | 1 | — | 0480-tools-1.js |
| physGate | 36006 | 25 | — | 0480-tools-1.js |
| physSolve | 36031 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 36083 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 36280 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 36281 | 1 | — | 0480-tools-1.js |
| prRng | 36284 | 5 | — | 0480-tools-1.js |
| prGcd | 36289 | 1 | — | 0480-tools-1.js |
| prQ | 36290 | 1 | — | 0480-tools-1.js |
| prQtext | 36291 | 1 | — | 0480-tools-1.js |
| prPoly | 36294 | 9 | — | 0480-tools-1.js |
| prMake | 36304 | 75 | — | 0480-tools-1.js |
| prSteps | 36380 | 1 | — | 0480-tools-1.js |
| prAsk | 36381 | 6 | — | 0480-tools-1.js |
| prAnswer | 36388 | 8 | — | 0480-tools-1.js |
| prParts | 36397 | 7 | — | 0480-tools-1.js |
| prJudge | 36405 | 23 | — | 0480-tools-1.js |
| prHint | 36429 | 11 | — | 0480-tools-1.js |
| prRedo | 36440 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 36441 | 1 | — | 0480-tools-1.js |
| prRedoDel | 36442 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 36446 | 2 | — | 0480-tools-1.js |
| prIsIT | 36448 | 1 | — | 0480-tools-1.js |
| prSub | 36449 | 1 | — | 0480-tools-1.js |
| prGroup4 | 36450 | 1 | — | 0480-tools-1.js |
| prMakeIT | 36451 | 76 | — | 0480-tools-1.js |
| prAskIT | 36527 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 36553 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 36565 | 18 | — | 0480-tools-1.js |
| prHintIT | 36584 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 36612 | 32 | — | 0480-tools-1.js |
| itGoName | 36760 | 6 | — | 0490-tools-2.js |
| itGo | 36766 | 4 | — | 0490-tools-2.js |
| itIndexInto | 36771 | 23 | — | 0490-tools-2.js |
| openITIndex | 36794 | 12 | — | 0490-tools-2.js |
| prPrintPage | 36808 | 13 | — | 0490-tools-2.js |
| prPrint | 36821 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 36831 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 36941 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 37025 | 1 | — | 0490-tools-2.js |
| cardOf | 37034 | 1 | — | 0490-tools-2.js |
| levelName | 37035 | 1 | — | 0490-tools-2.js |
| openLearn | 37036 | 31 | — | 0490-tools-2.js |
| cardGraph | 37068 | 37 | — | 0490-tools-2.js |
| cardExample | 37109 | 18 | — | 0490-tools-2.js |
| cardSection | 37127 | 1 | — | 0490-tools-2.js |
| symLearned | 37144 | 1 | — | 0490-tools-2.js |
| symDictInto | 37145 | 25 | — | 0490-tools-2.js |
| symExample | 37174 | 7 | — | 0490-tools-2.js |
| symSlider | 37182 | 28 | — | 0490-tools-2.js |
| openSymCard | 37211 | 25 | — | 0490-tools-2.js |
| openSymPractice | 37238 | 33 | — | 0490-tools-2.js |
| openCard | 37272 | 35 | — | 0490-tools-2.js |
| autoArgs | 37308 | 1 | — | 0490-tools-2.js |
| openAutoCard | 37309 | 28 | — | 0490-tools-2.js |
| keyWhere | 37341 | 8 | — | 0490-tools-2.js |
| howShown | 37349 | 1 | — | 0490-tools-2.js |
| howGo | 37350 | 1 | — | 0490-tools-2.js |
| howRow | 37351 | 9 | — | 0490-tools-2.js |
| cardForLine | 37361 | 24 | — | 0490-tools-2.js |
| cardKeys | 37386 | 1 | — | 0490-tools-2.js |
| cardHow | 37391 | 7 | — | 0490-tools-2.js |
| lsE | 37399 | 1 | — | 0490-tools-2.js |
| lsS | 37400 | 1 | — | 0490-tools-2.js |
| ownText | 37402 | 1 | — | 0490-tools-2.js |
| lessonFill | 37413 | 10 | — | 0490-tools-2.js |
| prHow | 37425 | 1 | — | 0490-tools-2.js |
| unitSheet | 37428 | 10 | — | 0490-tools-2.js |
| newestLine | 37441 | 1 | — | 0490-tools-2.js |
| openToolId | 37442 | 1 | — | 0490-tools-2.js |
| open3dTry | 37444 | 7 | — | 0490-tools-2.js |
| needLine | 37451 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 37452 | 36 | — | 0490-tools-2.js |
| openAppCard | 37488 | 9 | — | 0490-tools-2.js |
| ownFormulas | 37507 | 4 | — | 0490-tools-2.js |
| openAreaTool | 37512 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 37520 | 7 | — | 0490-tools-2.js |
| TYPED_FORMS | 37530 | 22 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 37564 | 8 | — | 0500-lists.js |
| openLists | 37572 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 37596 | 2 | — | 0510-result-actions.js |
| copyActs | 37598 | 1 | — | 0510-result-actions.js |
| valueSheet | 37599 | 6 | — | 0510-result-actions.js |
| resultSheet | 37613 | 11 | — | 0510-result-actions.js |
| shownToEngine | 37626 | 7 | — | 0510-result-actions.js |
| keepResult | 37641 | 8 | — | 0510-result-actions.js |
| keepResultLine | 37651 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| settingsSearch | 37837 | 24 | — | 0520-settings.js |
| openSettings | 37861 | 209 | S, lastSaved | 0520-settings.js |
| settingsChanged | 38070 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 38112 | 1 | — | 0520-settings.js |
| updateChips | 38113 | 12 | — | 0520-settings.js |
| fitBar | 38133 | 6 | — | 0520-settings.js |
| fitEntry | 38159 | 33 | — | 0520-settings.js |
| fieldInSight | 38194 | 6 | — | 0520-settings.js |
| setPrecisionNow | 38204 | 10 | — | 0520-settings.js |
| precisionOther | 38215 | 6 | — | 0520-settings.js |
| cycle | 38221 | 7 | — | 0520-settings.js |
| quickNow | 38232 | 1 | — | 0520-settings.js |
| quickSheet | 38233 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 38255 | 6 | — | 0520-settings.js |
| saveSettings | 38266 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 38284 | 5 | — | 0530-about.js |
| shareApp | 38290 | 6 | — | 0530-about.js |
| sendFeedback | 38298 | 9 | — | 0530-about.js |
| openAbout | 38307 | 53 | — | 0530-about.js |
| loadLicenses | 38361 | 10 | — | 0530-about.js |
| openLicenses | 38371 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 38400 | 1 | — | 0540-pro.js |
| proPrompt | 38406 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 38443 | 5 | — | 0540-pro.js |
| openTerms | 38451 | 1 | — | 0540-pro.js |
| cautionLine | 38457 | 4 | — | 0540-pro.js |
| joinSentences | 38462 | 4 | — | 0540-pro.js |
| PRO_FIXED | 38467 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 38479 | 1 | — | 0540-pro.js |
| PRO_LINE | 38481 | 24 | — | 0540-pro.js |
| PRO_INFO | 38506 | 32 | — | 0540-pro.js |
| proFeatures | 38542 | 7 | — | 0540-pro.js |
| proIco | 38572 | 6 | — | 0540-pro.js |
| freeFeatures | 38579 | 6 | — | 0540-pro.js |
| openPro | 38585 | 7 | — | 0540-pro.js |
| proStrip | 38596 | 18 | — | 0540-pro.js |
| fillPro | 38614 | 78 | — | 0540-pro.js |
| buyPro | 38692 | 4 | — | 0540-pro.js |
| restorePro | 38696 | 5 | — | 0540-pro.js |
| proChanged | 38702 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 38718 | 30 | — | 0550-export.js |
| plainNumber | 38753 | 4 | — | 0550-export.js |
| clearHistImport | 38765 | 4 | histImport | 0550-export.js |
| importHistory | 38769 | 6 | histImport | 0550-export.js |
| csvContext | 38790 | 6 | — | 0550-export.js |
| readContext | 38796 | 13 | — | 0550-export.js |
| mapSnapshot | 38809 | 1 | — | 0550-export.js |
| fitFormOk | 38814 | 1 | — | 0550-export.js |
| histArith | 38815 | 1 | — | 0550-export.js |
| histValueOk | 38816 | 1 | — | 0550-export.js |
| saysExact | 38819 | 1 | — | 0550-export.js |
| keptValueOk | 38820 | 1 | — | 0550-export.js |
| histDec | 38828 | 1 | — | 0550-export.js |
| histValueCell | 38847 | 1 | — | 0550-export.js |
| histSolFits | 38850 | 9 | — | 0550-export.js |
| histValueFits | 38862 | 21 | — | 0550-export.js |
| histToolFromFile | 38887 | 15 | — | 0550-export.js |
| exprForm | 38906 | 1 | — | 0550-export.js |
| histKeyExpr | 38907 | 1 | — | 0550-export.js |
| histFromComma | 38909 | 7 | — | 0550-export.js |
| histFromFile | 38920 | 6 | — | 0550-export.js |
| histExprFromFile | 38929 | 4 | — | 0550-export.js |
| histMinute | 38935 | 1 | — | 0550-export.js |
| histFileSame | 38948 | 23 | — | 0550-export.js |
| histAnswerKey | 38974 | 6 | — | 0550-export.js |
| histSameLine | 38983 | 2 | — | 0550-export.js |
| renumberRead | 38989 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 39004 | 6 | — | 0550-export.js |
| parseHistoryFile | 39011 | 102 | — | 0550-export.js |
| histCsvKey | 39139 | 1 | — | 0550-export.js |
| readHistoryFile | 39148 | 85 | histPinned | 0550-export.js |
| historyFileText | 39237 | 1 | — | 0550-export.js |
| exportHistory | 39240 | 18 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 39264 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 39269 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 39277 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 39287 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 39293 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 39302 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 39320 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 39350 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 39373 | 7 | — | 0560-quick-ways-into-the.js |
| saveText | 39385 | 11 | savingWhat | 0560-quick-ways-into-the.js |
| fileSaved | 39396 | 15 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 39437 | 7 | — | 0570-back-pause.js |
| resetKeys | 39448 | 5 | — | 0570-back-pause.js |
| resetSheet | 39453 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 39478 | 12 | — | 0570-back-pause.js |
| undoReady | 39492 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 39496 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 39498 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 39501 | 7 | — | 0570-back-pause.js |
| resetAll | 39508 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 39538 | 5 | — | 0570-back-pause.js |
| putBackDefs | 39547 | 23 | — | 0570-back-pause.js |
| defsOf | 39570 | 1 | — | 0570-back-pause.js |
| namesGone | 39572 | 10 | — | 0570-back-pause.js |
| putBackLater | 39585 | 7 | — | 0570-back-pause.js |
| lostSheet | 39594 | 10 | — | 0570-back-pause.js |
| resetUndo | 39604 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 39665 | 7 | — | 0570-back-pause.js |
| backupPartOf | 39674 | 4 | — | 0570-back-pause.js |
| plainObj | 39678 | 1 | — | 0570-back-pause.js |
| keptInner | 39680 | 1 | — | 0570-back-pause.js |
| nameOk | 39682 | 1 | — | 0570-back-pause.js |
| textOk | 39683 | 1 | — | 0570-back-pause.js |
| defVarOk | 39684 | 1 | — | 0570-back-pause.js |
| defFuncOk | 39685 | 1 | — | 0570-back-pause.js |
| symIdsOk | 39688 | 2 | — | 0570-back-pause.js |
| backupValue | 39691 | 57 | — | 0570-back-pause.js |
| backupCheck | 39751 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 39800 | 4 | — | 0570-back-pause.js |
| utf8Size | 39825 | 10 | — | 0570-back-pause.js |
| megabytes | 39835 | 1 | — | 0570-back-pause.js |
| groupedInt | 39836 | 1 | — | 0570-back-pause.js |
| backupOver | 39838 | 35 | — | 0570-back-pause.js |
| backupData | 39874 | 24 | — | 0570-back-pause.js |
| backupExport | 39898 | 31 | — | 0570-back-pause.js |
| backupSaved | 39930 | 12 | — | 0570-back-pause.js |
| backupImportPick | 39944 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 39962 | 13 | — | 0570-back-pause.js |
| backupArrived | 39976 | 7 | — | 0570-back-pause.js |
| backupSheet | 39984 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 40014 | 1 | — | 0570-back-pause.js |
| defineEach | 40016 | 13 | — | 0570-back-pause.js |
| backupApply | 40029 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 40080 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 40081 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 40114 | 3 | — | 0580-boot.js |
| activeSkin | 40117 | 1 | — | 0580-boot.js |
| skinFace | 40119 | 6 | — | 0580-boot.js |
| openSettingAt | 40126 | 8 | — | 0580-boot.js |
| openThemes | 40135 | 5 | — | 0580-boot.js |
| closeSkinTip | 40145 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 40146 | 21 | skinTip | 0580-boot.js |
| tellBars | 40170 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 40180 | 7 | — | 0580-boot.js |
| addKeyHint | 40188 | 4 | — | 0580-boot.js |
| syncKeyHints | 40192 | 6 | — | 0580-boot.js |
| fitKeyHints | 40200 | 13 | — | 0580-boot.js |
| applyTheme | 40214 | 26 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 40248 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 40274 | 18 | — | 0580-boot.js |
| chooseLanguage | 40295 | 5 | — | 0580-boot.js |
| langAutoLabel | 40301 | 5 | — | 0580-boot.js |
| langAutoNote | 40306 | 1 | — | 0580-boot.js |
| setLanguage | 40307 | 27 | — | 0580-boot.js |
| laterScript | 40363 | 23 | — | 0580-boot.js |
| holdTaps | 40388 | 18 | — | 0580-boot.js |
| readKatex | 40407 | 19 | — | 0580-boot.js |
| wordsMoved | 40430 | 7 | — | 0580-boot.js |
| afterStart | 40437 | 1 | — | 0580-boot.js |
| boot | 40438 | 38 | — | 0580-boot.js |
| startEngine | 40478 | 1 | engineTry | 0580-boot.js |
| tryEngine | 40480 | 47 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
| bootInTwo | 40527 | 7 | — | 0580-boot.js |
