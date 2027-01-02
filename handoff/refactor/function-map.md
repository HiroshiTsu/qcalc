# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 40,559、ページの関数の一番上の関数 1,863、共有の変数（let）119。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 25350 | 788 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 33996 | 753 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 32991 | 708 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 26793 | 537 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 6040 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 34922 | 260 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| simpleTool | 30552 | 259 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| modelOverlay | 25094 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 28260 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| openPlot | 15361 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openProfileTool | 27466 | 211 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| openSettings | 37860 | 209 | settings | 0520-settings.js |
| curveSolidShape | 18799 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidPaint | 24179 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 10051 | 190 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 21483 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 36082 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 23172 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 22255 | 172 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 19022 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 12690 | 162 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| liquidMesh | 23971 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 32584 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 28707 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 19586 | 147 | volume (3D graph) | 0260-volume.js |
| PHYS | 35773 | 146 | tools | 0480-tools-1.js |
| revShells | 18278 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 18542 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5338 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 16090 | 134 | sliders (1.15.0) | 0190-sliders.js |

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
| ratesTime | 28888 | 5 | 3 | autoUpdateRates, openRates, tryEngine |
| olderLeft | 9168 | 4 | 3 | commitWork, drawOlder, renderHistory |
| selLast | 29031 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 32863 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1979 | 65 | 2 | keepLine, releaseKept |
| histSel | 1956 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1984 | 8 | 2 | liveCell, liveCellOff |
| page | 2260 | 8 | 2 | setPage, settingsChanged |
| sugData | 14069 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1958 | 5 | 2 | memAdd, memOp |
| backupTip | 40078 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1956 | 4 | 2 | closeNews, showNews |
| fromBand | 1985 | 4 | 2 | hideFromBand, showFromBand |
| committing | 5962 | 4 | 2 | commit, commitWork |
| stopping | 5962 | 4 | 2 | commit, commitWork |
| ansLater | 599 | 3 | 2 | ansAgain, ansBack |
| skinTip | 40143 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 352 | 2 | 2 | hideToast, toast |
| liveComposing | 1984 | 2 | 2 | liveCell, liveCellOff |
| refitT | 984 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 1070 | 1 | 2 | openSettings, saveSettings |
| previewAgain | 3779 | 1 | 2 | runPreview, stopPreview |
| commitWaiting | 5962 | 1 | 2 | commitWork, tryEngine |
| nextOpts | 13376 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 14069 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 38761 | 1 | 2 | clearHistImport, importHistory |
| savingWhat | 39383 | 1 | 2 | fileSaved, saveText |
| S | 1033 | 80 | 1 | openSettings |
| NF | 1102 | 46 | 1 | applyNumFmt |
| commaMode | 1102 | 32 | 1 | applyNumFmt |
| engineReady | 3779 | 13 | 1 | tryEngine |
| ansNos | 1814 | 10 | 1 | setAnsNos |
| PRO | 1354 | 6 | 1 | proChanged |
| dualKeys | 2496 | 6 | 1 | applyDualKeys |
| rpnKeys | 2449 | 5 | 1 | buildKeypad |
| digitsSeen | 29961 | 4 | 1 | digitsMark |
| histQuery | 1956 | 3 | 1 | closeHistSearch |
| liveRes | 1983 | 3 | 1 | showPreview |
| histReveal | 1988 | 3 | 1 | revealHistLine |
| histTouching | 1998 | 3 | 1 | histTouchEnd |
| pinch | 2109 | 3 | 1 | bindPinch |
| engineName | 38273 | 3 | 1 | tryEngine |
| ansFromPage | 609 | 2 | 1 | setAnsFromPage |
| progEl | 2610 | 2 | 1 | progBand |
| rpnEl | 2810 | 2 | 1 | rpnPaint |
| previewTimer | 3779 | 2 | 1 | exprChanged |
| busyTimer | 5962 | 2 | 1 | commitWork |
| flashTimer | 6333 | 2 | 1 | flashRecorded |
| iRad | 16505 | 2 | 1 | computeCurveSolid |
| engineError | 38273 | 2 | 1 | tryEngine |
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
| pinAnswer | 13145 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 13220 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 13251 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 13268 | 50 | — | 0150-a-line-of-the.js |
| openRates | 13319 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 13349 | 21 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 13377 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 13382 | 14 | — | 0160-examples.js |
| runStarter | 13396 | 6 | nextOpts | 0160-examples.js |
| inRadians | 13406 | 1 | — | 0160-examples.js |
| useExample | 13548 | 4 | — | 0160-examples.js |
| openExamples | 13552 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 13588 | 8 | — | 0170-catalogs.js |
| readCatalog | 13611 | 37 | — | 0170-catalogs.js |
| addPrefixed | 13681 | 8 | — | 0170-catalogs.js |
| addCurrencies | 13689 | 7 | — | 0170-catalogs.js |
| catName | 13737 | 1 | — | 0170-catalogs.js |
| openCatalog | 13907 | 67 | — | 0170-catalogs.js |
| localName | 13979 | 8 | — | 0170-catalogs.js |
| catalogRow | 13987 | 41 | — | 0170-catalogs.js |
| syntaxArgs | 14029 | 6 | — | 0170-catalogs.js |
| argSep | 14037 | 1 | — | 0170-catalogs.js |
| syntaxText | 14038 | 9 | — | 0170-catalogs.js |
| functionTemplate | 14049 | 4 | — | 0170-catalogs.js |
| useItem | 14053 | 5 | — | 0170-catalogs.js |
| unitText | 14096 | 5 | — | 0170-catalogs.js |
| loadSugData | 14101 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 14108 | 26 | sugData | 0170-catalogs.js |
| sugContext | 14136 | 16 | — | 0170-catalogs.js |
| lookupUnit | 14152 | 15 | — | 0170-catalogs.js |
| unitsIn | 14169 | 14 | — | 0170-catalogs.js |
| unitNote | 14183 | 1 | — | 0170-catalogs.js |
| conversionChips | 14246 | 13 | — | 0170-catalogs.js |
| nameChips | 14261 | 40 | — | 0170-catalogs.js |
| ownChips | 14302 | 7 | — | 0170-catalogs.js |
| unitCategory | 14310 | 4 | — | 0170-catalogs.js |
| showSuggest | 14314 | 11 | — | 0170-catalogs.js |
| applySuggest | 14326 | 21 | — | 0170-catalogs.js |
| ARG_WORDS | 14352 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 14394 | 62 | — | 0170-catalogs.js |
| argContext | 14462 | 18 | — | 0170-catalogs.js |
| updateArgHint | 14480 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 14517 | 19 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 14551 | 1 | — | 0180-plot.js |
| topParts | 14553 | 12 | — | 0180-plot.js |
| topEquals | 14566 | 9 | — | 0180-plot.js |
| polarText | 14576 | 1 | — | 0180-plot.js |
| lineItems | 14578 | 28 | — | 0180-plot.js |
| equal2dKey | 14610 | 1 | — | 0180-plot.js |
| equal2dFor | 14611 | 9 | — | 0180-plot.js |
| plotItems | 14620 | 7 | — | 0180-plot.js |
| itemDefines | 14630 | 1 | — | 0180-plot.js |
| boxKind | 14645 | 1 | — | 0180-plot.js |
| tRange | 14647 | 1 | — | 0180-plot.js |
| sampleCurve | 14649 | 28 | — | 0180-plot.js |
| marchCells | 14679 | 48 | — | 0180-plot.js |
| gridAxis | 14727 | 1 | — | 0180-plot.js |
| computeImplicit | 14729 | 50 | — | 0180-plot.js |
| implicitWindow | 14780 | 8 | — | 0180-plot.js |
| shownExpr | 14791 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14803 | 1 | — | 0190-sliders.js |
| fkLetters | 14806 | 4 | — | 0190-sliders.js |
| sliderLetters | 14810 | 10 | — | 0190-sliders.js |
| withSliders | 14821 | 4 | — | 0190-sliders.js |
| sliderOf | 14828 | 9 | — | 0190-sliders.js |
| sliderSet | 14837 | 5 | — | 0190-sliders.js |
| sliderValues | 14842 | 5 | — | 0190-sliders.js |
| sliderShown | 14847 | 1 | — | 0190-sliders.js |
| sliderBox | 14850 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14978 | 22 | — | 0190-sliders.js |
| sliderGif | 15002 | 39 | — | 0190-sliders.js |
| frameWithBand | 15042 | 12 | — | 0190-sliders.js |
| closedCurve | 15056 | 6 | — | 0190-sliders.js |
| selfCrossings | 15068 | 35 | — | 0190-sliders.js |
| crossesItself | 15103 | 40 | — | 0190-sliders.js |
| polarCover | 15152 | 42 | — | 0190-sliders.js |
| overlapShare | 15194 | 38 | — | 0190-sliders.js |
| polarAreaParts | 15234 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 15265 | 1 | — | 0190-sliders.js |
| curveValue | 15266 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 15287 | 23 | — | 0190-sliders.js |
| computeCurves | 15310 | 12 | — | 0190-sliders.js |
| curvesBox | 15323 | 8 | — | 0190-sliders.js |
| drawCurves | 15331 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 15351 | 10 | — | 0190-sliders.js |
| openPlot | 15361 | 213 | — | 0190-sliders.js |
| openPlotWith | 15582 | 30 | — | 0190-sliders.js |
| askEngine | 15617 | 4 | — | 0190-sliders.js |
| askNumber | 15626 | 4 | — | 0190-sliders.js |
| askText | 15632 | 1 | — | 0190-sliders.js |
| withoutC | 15636 | 8 | — | 0190-sliders.js |
| applyPending | 15645 | 45 | — | 0190-sliders.js |
| compute | 15704 | 100 | — | 0190-sliders.js |
| autoView | 15804 | 58 | — | 0190-sliders.js |
| ctlRoom | 15863 | 4 | — | 0190-sliders.js |
| withoutRoom | 15868 | 5 | — | 0190-sliders.js |
| gifRoom | 15874 | 5 | — | 0190-sliders.js |
| niceStep | 15879 | 6 | — | 0190-sliders.js |
| fmt | 15886 | 7 | — | 0190-sliders.js |
| gridValues | 15895 | 8 | — | 0190-sliders.js |
| viewOk | 15904 | 4 | — | 0190-sliders.js |
| draw | 15908 | 108 | — | 0190-sliders.js |
| gripX | 16018 | 1 | — | 0190-sliders.js |
| drawAreaEdges | 16019 | 28 | — | 0190-sliders.js |
| shortValue | 16049 | 10 | — | 0190-sliders.js |
| zoom | 16059 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 16090 | 134 | — | 0190-sliders.js |
| showPoint | 16224 | 22 | — | 0190-sliders.js |
| setItems | 16247 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 16279 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 16327 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 16328 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 16333 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 16352 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 16356 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 16357 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 16372 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 16401 | 10 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 16415 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 16440 | 53 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 16503 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 16508 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 16509 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 16511 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 16515 | 10 | — | 0210-integrals-for-lengths-areas.js |
| arcText | 16527 | 13 | — | 0210-integrals-for-lengths-areas.js |
| symText | 16541 | 5 | — | 0210-integrals-for-lengths-areas.js |
| surfaceText | 16547 | 4 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 16556 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 16582 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 16600 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 16624 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 16636 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 16645 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 16648 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 16650 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 16658 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 16678 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 16701 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 16709 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 16711 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 16725 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 16751 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 16753 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 16759 | 15 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16781 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16783 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16803 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16826 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16832 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16840 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16862 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16893 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16899 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16909 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16941 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16961 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16963 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16973 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16991 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16999 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 17008 | 27 | — | 0220-only-where-the-functions.js |
| intersectParts | 17038 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 17050 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 17063 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 17065 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 17070 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 17076 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 17077 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 17079 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 17080 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 17087 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 17097 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 17105 | 51 | — | 0220-only-where-the-functions.js |
| cuspsOf | 17157 | 19 | — | 0220-only-where-the-functions.js |
| arcByValues | 17178 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 17183 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 17191 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 17206 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 17238 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 17307 | 65 | — | 0230-area.js |
| syncAreaBox | 17373 | 8 | — | 0230-area.js |
| setAreaOpen | 17383 | 11 | — | 0230-area.js |
| revToggled | 17396 | 11 | — | 0230-area.js |
| revFailed | 17415 | 6 | — | 0230-area.js |
| revLit | 17421 | 1 | — | 0230-area.js |
| revTo3d | 17422 | 25 | — | 0230-area.js |
| revHint | 17449 | 13 | — | 0230-area.js |
| revReady | 17464 | 7 | — | 0230-area.js |
| buildShapes | 17475 | 27 | — | 0230-area.js |
| buildShapes2d | 17502 | 1 | — | 0230-area.js |
| drawShape2d | 17505 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 17517 | 23 | — | 0230-area.js |
| areaG | 17540 | 1 | — | 0230-area.js |
| areaTyped | 17544 | 1 | — | 0230-area.js |
| areaPairChanged | 17545 | 69 | — | 0230-area.js |
| areaEdgeMoved | 17617 | 16 | — | 0230-area.js |
| findCrossings | 17637 | 52 | — | 0230-area.js |
| crossingsOver | 17692 | 12 | — | 0230-area.js |
| placeDigits | 17707 | 1 | — | 0230-area.js |
| short | 17708 | 1 | — | 0230-area.js |
| splitRoots | 17710 | 8 | — | 0230-area.js |
| computeArea | 17721 | 12 | — | 0230-area.js |
| areaNotDrawn | 17734 | 10 | — | 0230-area.js |
| areaKey | 17745 | 4 | — | 0230-area.js |
| showAreaMode | 17749 | 7 | — | 0230-area.js |
| setAreaMode | 17756 | 11 | — | 0230-area.js |
| revealArea | 17768 | 9 | — | 0230-area.js |
| computeAreaOnly | 17778 | 95 | — | 0230-area.js |
| seriesY | 17875 | 11 | — | 0230-area.js |
| drawArea | 17886 | 88 | — | 0230-area.js |
| fmtK | 17975 | 5 | — | 0230-area.js |
| revState | 17981 | 4 | — | 0230-area.js |
| revUndoable | 17985 | 12 | — | 0230-area.js |
| revRestore | 17997 | 7 | — | 0230-area.js |
| revOpen | 18005 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 18024 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 18025 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 18027 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 18032 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 18044 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 18047 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 18060 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 18075 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 18124 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 18131 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 18138 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 18149 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 18172 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 18193 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 18207 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 18217 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 18221 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 18276 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 18278 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 18424 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 18451 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 18542 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 18688 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 18720 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 18733 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 18749 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 18750 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 18752 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 18764 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 18777 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 18784 | 4 | — | 0240-solids-of-revolution.js |
| radText | 18788 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18799 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 19005 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 19022 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 19188 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 19206 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 19209 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 19233 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 19253 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 19260 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 19285 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 19298 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 19364 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 19477 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 19512 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 19525 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 19555 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 19577 | 1 | — | 0260-volume.js |
| shapeTo3d | 19579 | 7 | — | 0260-volume.js |
| buildVolume3d | 19586 | 147 | — | 0260-volume.js |
| volumeAuto | 19735 | 10 | — | 0260-volume.js |
| volumeAndSurface | 19747 | 7 | — | 0260-volume.js |
| drawSphere | 19756 | 26 | — | 0260-volume.js |
| clearVolume | 19783 | 8 | — | 0260-volume.js |
| setVolumeShade | 19793 | 15 | — | 0260-volume.js |
| solidNow | 19816 | 7 | — | 0260-volume.js |
| showSolidValues | 19823 | 17 | — | 0260-volume.js |
| solidRefresh | 19841 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19846 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19853 | 30 | — | 0260-volume.js |
| volumeSetup | 19884 | 10 | — | 0260-volume.js |
| realRegion | 19904 | 10 | — | 0260-volume.js |
| findRealRegion | 19914 | 58 | — | 0260-volume.js |
| signChanges | 19973 | 9 | — | 0260-volume.js |
| polar | 19982 | 1 | — | 0260-volume.js |
| regionExpr | 19985 | 6 | — | 0260-volume.js |
| regionNumeric | 19993 | 10 | — | 0260-volume.js |
| regionDigits | 20004 | 1 | — | 0260-volume.js |
| regionExact | 20010 | 1 | — | 0260-volume.js |
| regionIntegral | 20013 | 8 | — | 0260-volume.js |
| aboutValue | 20022 | 1 | — | 0260-volume.js |
| computeVolume | 20025 | 32 | — | 0260-volume.js |
| encOffer | 20060 | 9 | — | 0260-volume.js |
| computeSurface | 20071 | 71 | — | 0260-volume.js |
| encD | 20165 | 1 | — | 0260-volume.js |
| encGrid | 20167 | 5 | — | 0260-volume.js |
| encParts | 20173 | 22 | — | 0260-volume.js |
| encEdge | 20197 | 14 | — | 0260-volume.js |
| nearSimples | 20212 | 12 | — | 0260-volume.js |
| nearSimple | 20224 | 1 | — | 0260-volume.js |
| shiftSq | 20226 | 1 | — | 0260-volume.js |
| encValues | 20228 | 1 | — | 0260-volume.js |
| encRound | 20230 | 39 | — | 0260-volume.js |
| encRect | 20271 | 33 | — | 0260-volume.js |
| encSum | 20306 | 28 | — | 0260-volume.js |
| encNumeric | 20336 | 6 | — | 0260-volume.js |
| encText | 20343 | 12 | — | 0260-volume.js |
| encExpr | 20357 | 13 | — | 0260-volume.js |
| encIntegral | 20372 | 20 | — | 0260-volume.js |
| encRegion | 20395 | 34 | — | 0260-volume.js |
| computeEnclosed | 20430 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 20520 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 20521 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 20534 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 20546 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 20567 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 20569 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 20669 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 20742 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 20759 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 20759 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 20761 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 20769 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 20784 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 20792 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20798 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20833 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20843 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20855 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20939 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20945 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20954 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 21033 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 21035 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 21044 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 21069 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 21100 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 21166 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 21186 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 21199 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 21210 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 21211 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 21217 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 21275 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 21276 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 21276 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 21277 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 21278 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 21279 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 21280 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 21317 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 21331 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 21332 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 21338 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 21362 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 21371 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 21406 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 21413 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 21416 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 21423 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 21441 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 21448 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 21476 | 6 | — | 0290-3d-plot-1.js |
| hexRgb | 21482 | 1 | — | 0290-3d-plot-1.js |
| build3d | 21483 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 21673 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 21686 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 21736 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 21744 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 21760 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21794 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21812 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21813 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21820 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21826 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21838 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21843 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21858 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21877 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21898 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21948 | 10 | — | 0290-3d-plot-1.js |
| labText | 21959 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21962 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21963 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21974 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21989 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21994 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 22013 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 22028 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 22057 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 22059 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 22061 | 1 | — | 0290-3d-plot-1.js |
| digits | 22063 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 22073 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 22077 | 5 | — | 0290-3d-plot-1.js |
| digRound | 22084 | 29 | — | 0290-3d-plot-1.js |
| digText | 22114 | 8 | — | 0290-3d-plot-1.js |
| digPic | 22123 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 22125 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 22127 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 22131 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 22143 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 22223 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 22232 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 22248 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 22255 | 172 | — | 0290-3d-plot-1.js |
| legend3d | 22430 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 22457 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 22486 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 22507 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 22519 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 22532 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 22545 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 22603 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 22606 | 12 | — | 0290-3d-plot-1.js |
| specRims | 22635 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 22713 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 22744 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 22785 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22830 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22837 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22843 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22852 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22857 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22863 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22864 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22865 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22869 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22870 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22871 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22879 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22931 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22955 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 23012 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 23042 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 23075 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 23099 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 23106 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 23165 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 23172 | 177 | — | 0300-3d-plot-2.js |
| matLook | 23383 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 23402 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 23445 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 23448 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 23449 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 23451 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 23455 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 23461 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 23576 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 23625 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 23645 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 23780 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23793 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23850 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23971 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 24136 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 24179 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 24380 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 24401 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 24403 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 24414 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 24433 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 24464 | 1 | — | 0310-3d-plot-3.js |
| pp | 24466 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 24469 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 24476 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 24486 | 5 | — | 0310-3d-plot-3.js |
| earClip | 24493 | 32 | — | 0310-3d-plot-3.js |
| revolve | 24531 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 24571 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 24579 | 5 | — | 0310-3d-plot-3.js |
| extrude | 24586 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 24616 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 24618 | 5 | — | 0310-3d-plot-3.js |
| headPts | 24625 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 24642 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 24656 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 24731 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24846 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24916 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24945 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24998 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 25023 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 25082 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 25094 | 251 | — | 0310-3d-plot-3.js |
| modelData | 25346 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 25350 | 788 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 26139 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 26152 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 26173 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 26204 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 26424 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 26425 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 26427 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 26436 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 26437 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 26441 | 6 | — | 0330-shapes-area-length-volume.js |
| headVolume | 26449 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 26450 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 26456 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 26467 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 26468 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 26481 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 26514 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 26528 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 26548 | 18 | — | 0330-shapes-area-length-volume.js |
| tankPic | 26570 | 21 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 26593 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 26613 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 26630 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 26635 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 26641 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 26655 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 26656 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 26681 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 26707 | 11 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 26721 | 23 | — | 0330-shapes-area-length-volume.js |
| geoPlain | 26746 | 9 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 26756 | 7 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 26766 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 26793 | 537 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 27340 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 27346 | 1 | — | 0340-solid-from-a-profile.js |
| pfRises | 27350 | 1 | — | 0340-solid-from-a-profile.js |
| pfDec | 27351 | 1 | — | 0340-solid-from-a-profile.js |
| pfFrom | 27352 | 5 | — | 0340-solid-from-a-profile.js |
| pfPoints | 27358 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 27377 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 27435 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 27439 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 27445 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 27453 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 27466 | 211 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 27680 | 50 | sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 27737 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 27740 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 27743 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 27744 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 27745 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 27771 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 27778 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 27790 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 27799 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 27819 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27842 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27848 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27852 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27871 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27909 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27953 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27987 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27989 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27990 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27996 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27998 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 28010 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 28023 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 28035 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 28046 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 28065 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 28078 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 28100 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 28107 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 28119 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 28124 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 28169 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 28197 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 28212 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 28260 | 247 | — | 0370-volume-from-measured-values.js |
| showSphere | 28508 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 28533 | 14 | — | 0380-user-definitions.js |
| noteNames | 28548 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 28567 | 8 | — | 0380-user-definitions.js |
| noArgument | 28576 | 1 | — | 0380-user-definitions.js |
| savedForm | 28578 | 5 | — | 0380-user-definitions.js |
| defineAgain | 28583 | 30 | — | 0380-user-definitions.js |
| renameDef | 28617 | 9 | — | 0380-user-definitions.js |
| keepSaved | 28628 | 5 | — | 0380-user-definitions.js |
| defsNow | 28684 | 4 | — | 0380-user-definitions.js |
| definitionBack | 28690 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 28706 | 1 | — | 0380-user-definitions.js |
| openDefs | 28707 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 28862 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 28870 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 28889 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28924 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28935 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28936 | 5 | — | 0400-history-search-selection.js |
| againFor | 28944 | 1 | — | 0400-history-search-selection.js |
| openHistSearch | 28951 | 6 | — | 0400-history-search-selection.js |
| closeHistSearch | 28958 | 8 | histQuery | 0400-history-search-selection.js |
| filterSoon | 28968 | 4 | — | 0400-history-search-selection.js |
| filterHistory | 28972 | 27 | — | 0400-history-search-selection.js |
| fitSelBar | 29020 | 9 | — | 0400-history-search-selection.js |
| openHistSelect | 29032 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 29053 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 29065 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 29078 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 29091 | 1 | — | 0400-history-search-selection.js |
| selParts | 29095 | 9 | — | 0400-history-search-selection.js |
| updateSelected | 29104 | 48 | — | 0400-history-search-selection.js |
| selKey | 29157 | 1 | — | 0400-history-search-selection.js |
| selJudge | 29158 | 27 | — | 0400-history-search-selection.js |
| selUnitsWhy | 29186 | 22 | — | 0400-history-search-selection.js |
| lineDecimal | 29215 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 29223 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 29252 | 6 | — | 0400-history-search-selection.js |
| sameUnit | 29259 | 12 | — | 0400-history-search-selection.js |
| numbersOf | 29273 | 15 | — | 0400-history-search-selection.js |
| putSum | 29289 | 37 | — | 0400-history-search-selection.js |
| selMore | 29326 | 37 | — | 0400-history-search-selection.js |
| numbersTo | 29364 | 5 | — | 0400-history-search-selection.js |
| copySelected | 29369 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 29381 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 29382 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 29398 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 29407 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 29445 | 12 | — | 0410-memory-keys.js |
| memDecimal | 29459 | 7 | — | 0410-memory-keys.js |
| showMemory | 29466 | 12 | — | 0410-memory-keys.js |
| memOp | 29484 | 19 | memory | 0410-memory-keys.js |
| unitNow | 29504 | 1 | — | 0410-memory-keys.js |
| memRecall | 29513 | 3 | — | 0410-memory-keys.js |
| memAdd | 29518 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_26 | 29593 | 11 | — | 0420-what-is-new.js |
| NEWS_251 | 29604 | 5 | — | 0420-what-is-new.js |
| NEWS_25 | 29609 | 13 | — | 0420-what-is-new.js |
| NEWS_24 | 29624 | 17 | — | 0420-what-is-new.js |
| NEWS_231 | 29642 | 15 | — | 0420-what-is-new.js |
| NEWS_23 | 29657 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 29674 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 29679 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 29696 | 9 | — | 0420-what-is-new.js |
| newsOlder | 29706 | 5 | — | 0420-what-is-new.js |
| CARDS | 29713 | 11 | — | 0420-what-is-new.js |
| tryTextbook | 29725 | 5 | — | 0420-what-is-new.js |
| closeNews | 29732 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 29733 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 29777 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 29800 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 29801 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 29804 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 29815 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 29817 | 4 | — | 0430-display-digits-per-screen.js |
| deviceRegion | 29845 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 29851 | 7 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 29859 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 29864 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 29874 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 29924 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 29926 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 29942 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 29952 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 29962 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 29970 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 29972 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 29993 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 30015 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 30033 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 30042 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 30059 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 30062 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 30068 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 30077 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 30087 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 30098 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 30123 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 30127 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 30134 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 30155 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 30156 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 30170 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 30176 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 30182 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 30197 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 30301 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 30308 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 30336 | 4 | — | 0440-everyday-calculations.js |
| readBox | 30342 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 30351 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 30358 | 4 | — | 0440-everyday-calculations.js |
| monthsOf | 30365 | 1 | — | 0440-everyday-calculations.js |
| decOf | 30371 | 3 | — | 0440-everyday-calculations.js |
| decShown | 30376 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 30381 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 30382 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 30383 | 7 | — | 0440-everyday-calculations.js |
| numBox | 30392 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 30397 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 30408 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 30415 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 30439 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 30442 | 12 | — | 0440-everyday-calculations.js |
| notNumber | 30456 | 1 | — | 0440-everyday-calculations.js |
| oddBox | 30457 | 4 | — | 0440-everyday-calculations.js |
| toolSaved | 30466 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 30497 | 1 | — | 0440-everyday-calculations.js |
| taxRates | 30507 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 30512 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 30515 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 30518 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 30522 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 30533 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 30552 | 259 | — | 0440-everyday-calculations.js |
| showTable | 30813 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 30830 | 1 | — | 0440-everyday-calculations.js |
| csvText | 30832 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 30840 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 30844 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 30851 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 30860 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 30867 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 30874 | 14 | — | 0440-everyday-calculations.js |
| ROUNDING | 30897 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 30898 | 1 | — | 0440-everyday-calculations.js |
| kindOfRead | 30904 | 4 | — | 0440-everyday-calculations.js |
| unitButtons | 30908 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 30920 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 30934 | 63 | — | 0440-everyday-calculations.js |
| openPercentTool | 30998 | 29 | — | 0440-everyday-calculations.js |
| PIECE | 31031 | 1 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 31032 | 81 | — | 0440-everyday-calculations.js |
| splitExact | 31121 | 13 | — | 0440-everyday-calculations.js |
| moneyExamples | 31138 | 4 | — | 0440-everyday-calculations.js |
| amountSaid | 31143 | 6 | — | 0440-everyday-calculations.js |
| openSplitTool | 31149 | 33 | — | 0440-everyday-calculations.js |
| fxOf | 31187 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 31189 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 31191 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 31194 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 31201 | 1 | — | 0440-everyday-calculations.js |
| grown | 31204 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 31209 | 111 | — | 0440-everyday-calculations.js |
| yearLabel | 31323 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 31325 | 34 | — | 0440-everyday-calculations.js |
| investLine | 31365 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 31372 | 1 | — | 0445-everyday-calculations-2.js |
| money | 31374 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 31375 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 31377 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 31377 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 31379 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 31381 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 31384 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 31388 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 31388 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 31390 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 31391 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 31392 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 31394 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 31396 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 31409 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 31413 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 31414 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 31418 | 57 | — | 0445-everyday-calculations-2.js |
| buyParts | 31478 | 8 | — | 0445-everyday-calculations-2.js |
| buyLine | 31486 | 7 | — | 0445-everyday-calculations-2.js |
| buyLines | 31493 | 10 | — | 0445-everyday-calculations-2.js |
| buyPairs | 31508 | 88 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 31597 | 93 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 31696 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 31770 | 49 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 31821 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 31898 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 31942 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 31952 | 58 | — | 0445-everyday-calculations-2.js |
| eraOf | 32014 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 32021 | 1 | — | 0445-everyday-calculations-2.js |
| noYear | 32026 | 4 | — | 0445-everyday-calculations-2.js |
| readAs | 32031 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 32032 | 21 | — | 0445-everyday-calculations-2.js |
| dayNum | 32053 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 32054 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 32055 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 32057 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 32060 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 32061 | 46 | — | 0445-everyday-calculations-2.js |
| parseHM | 32108 | 18 | — | 0445-everyday-calculations-2.js |
| hmText | 32126 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 32130 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 32136 | 6 | — | 0445-everyday-calculations-2.js |
| bareMin | 32144 | 1 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 32145 | 39 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 32193 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 32209 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 32211 | 5 | — | 0460-statistics-1.js |
| statNum | 32217 | 12 | — | 0460-statistics-1.js |
| statNumAll | 32232 | 5 | — | 0460-statistics-1.js |
| statVal | 32241 | 4 | — | 0460-statistics-1.js |
| statPlain | 32253 | 3 | — | 0460-statistics-1.js |
| statTextTo | 32264 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 32276 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 32288 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 32301 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 32308 | 4 | — | 0460-statistics-1.js |
| statMedian | 32318 | 1 | — | 0460-statistics-1.js |
| statSum | 32322 | 5 | — | 0460-statistics-1.js |
| statDevs | 32329 | 4 | — | 0460-statistics-1.js |
| statOne | 32334 | 17 | — | 0460-statistics-1.js |
| allSame | 32354 | 1 | — | 0460-statistics-1.js |
| statLine | 32357 | 17 | — | 0460-statistics-1.js |
| statR2 | 32377 | 9 | — | 0460-statistics-1.js |
| statModels | 32387 | 112 | — | 0460-statistics-1.js |
| NOTE_EX | 32512 | 5 | — | 0460-statistics-1.js |
| noteAmount | 32526 | 1 | — | 0460-statistics-1.js |
| notePut | 32527 | 1 | — | 0460-statistics-1.js |
| noteSum | 32528 | 1 | — | 0460-statistics-1.js |
| cellPut | 32531 | 1 | — | 0460-statistics-1.js |
| cellSum | 32532 | 1 | — | 0460-statistics-1.js |
| noteExpand | 32533 | 21 | — | 0460-statistics-1.js |
| slipKey | 32582 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 32584 | 155 | — | 0460-statistics-1.js |
| importDecode | 32756 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 32774 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 32795 | 7 | — | 0460-statistics-1.js |
| importParse | 32803 | 33 | — | 0460-statistics-1.js |
| importFailText | 32836 | 12 | — | 0460-statistics-1.js |
| messageSheet | 32850 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 32865 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 32941 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 32965 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 32971 | 2 | — | 0460-statistics-1.js |
| noteWord | 32975 | 1 | — | 0460-statistics-1.js |
| noteUses | 32977 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 32991 | 708 | statImport | 0460-statistics-1.js |
| statLgamma | 33704 | 9 | — | 0470-statistics-2.js |
| DISTS | 33714 | 7 | — | 0470-statistics-2.js |
| distCheck | 33723 | 7 | — | 0470-statistics-2.js |
| distPdf | 33731 | 14 | — | 0470-statistics-2.js |
| distMoments | 33766 | 7 | — | 0470-statistics-2.js |
| distRange | 33773 | 8 | — | 0470-statistics-2.js |
| distExpr | 33787 | 14 | — | 0470-statistics-2.js |
| chisqQuantile | 33802 | 12 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 33822 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 33865 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 33893 | 15 | — | 0470-statistics-2.js |
| niceTicks | 33909 | 8 | — | 0470-statistics-2.js |
| tickNum | 33917 | 1 | — | 0470-statistics-2.js |
| binStep | 33921 | 10 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 33932 | 1 | — | 0470-statistics-2.js |
| fitLocked | 33934 | 1 | — | 0470-statistics-2.js |
| statsNow | 33940 | 1 | — | 0470-statistics-2.js |
| statsWith | 33947 | 7 | — | 0470-statistics-2.js |
| statOneDec | 33959 | 20 | — | 0470-statistics-2.js |
| statSqrt | 33982 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 33996 | 753 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 34753 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 34759 | 5 | — | 0470-statistics-2.js |
| unitKind | 34777 | 1 | — | 0470-statistics-2.js |
| convUnits | 34780 | 1 | — | 0470-statistics-2.js |
| unitShort | 34782 | 1 | — | 0470-statistics-2.js |
| unitName | 34784 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 34786 | 1 | — | 0470-statistics-2.js |
| unitKindName | 34787 | 1 | — | 0470-statistics-2.js |
| unitGroup | 34789 | 1 | — | 0470-statistics-2.js |
| unitBeside | 34791 | 4 | — | 0470-statistics-2.js |
| plainText | 34801 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 34803 | 6 | — | 0470-statistics-2.js |
| currencySign | 34810 | 6 | — | 0470-statistics-2.js |
| currencyOtherSigns | 34817 | 5 | — | 0470-statistics-2.js |
| unitFlag | 34823 | 1 | — | 0470-statistics-2.js |
| usualUnits | 34825 | 2 | — | 0470-statistics-2.js |
| lastUnits | 34828 | 1 | — | 0470-statistics-2.js |
| unitParts | 34830 | 13 | — | 0470-statistics-2.js |
| unitWords | 34844 | 1 | — | 0470-statistics-2.js |
| unitFind | 34846 | 21 | — | 0470-statistics-2.js |
| pickUnit | 34868 | 33 | — | 0470-statistics-2.js |
| openConverter | 34903 | 5 | — | 0470-statistics-2.js |
| convertPane | 34915 | 6 | — | 0470-statistics-2.js |
| buildConverter | 34922 | 260 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolMatches | 35386 | 7 | — | 0480-tools-1.js |
| toolTexts | 35398 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 35411 | 1 | — | 0480-tools-1.js |
| loadIT0 | 35420 | 4 | — | 0480-tools-1.js |
| toolMoment | 35429 | 1 | — | 0480-tools-1.js |
| toolCopy | 35430 | 1 | — | 0480-tools-1.js |
| toolKeep | 35431 | 1 | — | 0480-tools-1.js |
| toolMemo | 35433 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 35434 | 1 | — | 0480-tools-1.js |
| itApi | 35435 | 8 | — | 0480-tools-1.js |
| loadCAD | 35444 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 35450 | 4 | — | 0480-tools-1.js |
| cadApi | 35454 | 12 | — | 0480-tools-1.js |
| openCAD | 35466 | 4 | — | 0480-tools-1.js |
| pickCad | 35472 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 35497 | 8 | — | 0480-tools-1.js |
| cadArrived | 35505 | 26 | — | 0480-tools-1.js |
| loadAR | 35532 | 1 | — | 0480-tools-1.js |
| loadAR0 | 35535 | 4 | — | 0480-tools-1.js |
| arApi | 35541 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 35548 | 3 | — | 0480-tools-1.js |
| loadTech | 35554 | 4 | — | 0480-tools-1.js |
| jsonOf | 35558 | 1 | — | 0480-tools-1.js |
| techApi | 35559 | 23 | — | 0480-tools-1.js |
| openTech | 35582 | 3 | — | 0480-tools-1.js |
| openToolLine | 35586 | 1 | — | 0480-tools-1.js |
| itKindOf | 35591 | 17 | — | 0480-tools-1.js |
| itWork | 35608 | 4 | — | 0480-tools-1.js |
| itPreview | 35613 | 8 | — | 0480-tools-1.js |
| itCommit | 35622 | 13 | — | 0480-tools-1.js |
| updateItBand | 35638 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 35654 | 3 | — | 0480-tools-1.js |
| useTool | 35657 | 12 | — | 0480-tools-1.js |
| toolRow | 35669 | 5 | — | 0480-tools-1.js |
| openTools | 35675 | 61 | — | 0480-tools-1.js |
| PH_CATS | 35745 | 2 | — | 0480-tools-1.js |
| PV | 35748 | 23 | — | 0480-tools-1.js |
| PHYS | 35773 | 146 | — | 0480-tools-1.js |
| typedSig | 35921 | 8 | — | 0480-tools-1.js |
| sigRound | 35933 | 17 | — | 0480-tools-1.js |
| unitShow | 35951 | 1 | — | 0480-tools-1.js |
| supNum | 35952 | 1 | — | 0480-tools-1.js |
| unitDim | 35955 | 8 | — | 0480-tools-1.js |
| closedExpr | 35966 | 1 | — | 0480-tools-1.js |
| physValue | 35967 | 16 | — | 0480-tools-1.js |
| physParse | 35984 | 6 | — | 0480-tools-1.js |
| physAsk | 36003 | 1 | — | 0480-tools-1.js |
| physGate | 36005 | 25 | — | 0480-tools-1.js |
| physSolve | 36030 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 36082 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 36279 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 36280 | 1 | — | 0480-tools-1.js |
| prRng | 36283 | 5 | — | 0480-tools-1.js |
| prGcd | 36288 | 1 | — | 0480-tools-1.js |
| prQ | 36289 | 1 | — | 0480-tools-1.js |
| prQtext | 36290 | 1 | — | 0480-tools-1.js |
| prPoly | 36293 | 9 | — | 0480-tools-1.js |
| prMake | 36303 | 75 | — | 0480-tools-1.js |
| prSteps | 36379 | 1 | — | 0480-tools-1.js |
| prAsk | 36380 | 6 | — | 0480-tools-1.js |
| prAnswer | 36387 | 8 | — | 0480-tools-1.js |
| prParts | 36396 | 7 | — | 0480-tools-1.js |
| prJudge | 36404 | 23 | — | 0480-tools-1.js |
| prHint | 36428 | 11 | — | 0480-tools-1.js |
| prRedo | 36439 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 36440 | 1 | — | 0480-tools-1.js |
| prRedoDel | 36441 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 36445 | 2 | — | 0480-tools-1.js |
| prIsIT | 36447 | 1 | — | 0480-tools-1.js |
| prSub | 36448 | 1 | — | 0480-tools-1.js |
| prGroup4 | 36449 | 1 | — | 0480-tools-1.js |
| prMakeIT | 36450 | 76 | — | 0480-tools-1.js |
| prAskIT | 36526 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 36552 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 36564 | 18 | — | 0480-tools-1.js |
| prHintIT | 36583 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 36611 | 32 | — | 0480-tools-1.js |
| itGoName | 36759 | 6 | — | 0490-tools-2.js |
| itGo | 36765 | 4 | — | 0490-tools-2.js |
| itIndexInto | 36770 | 23 | — | 0490-tools-2.js |
| openITIndex | 36793 | 12 | — | 0490-tools-2.js |
| prPrintPage | 36807 | 13 | — | 0490-tools-2.js |
| prPrint | 36820 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 36830 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 36940 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 37024 | 1 | — | 0490-tools-2.js |
| cardOf | 37033 | 1 | — | 0490-tools-2.js |
| levelName | 37034 | 1 | — | 0490-tools-2.js |
| openLearn | 37035 | 31 | — | 0490-tools-2.js |
| cardGraph | 37067 | 37 | — | 0490-tools-2.js |
| cardExample | 37108 | 18 | — | 0490-tools-2.js |
| cardSection | 37126 | 1 | — | 0490-tools-2.js |
| symLearned | 37143 | 1 | — | 0490-tools-2.js |
| symDictInto | 37144 | 25 | — | 0490-tools-2.js |
| symExample | 37173 | 7 | — | 0490-tools-2.js |
| symSlider | 37181 | 28 | — | 0490-tools-2.js |
| openSymCard | 37210 | 25 | — | 0490-tools-2.js |
| openSymPractice | 37237 | 33 | — | 0490-tools-2.js |
| openCard | 37271 | 35 | — | 0490-tools-2.js |
| autoArgs | 37307 | 1 | — | 0490-tools-2.js |
| openAutoCard | 37308 | 28 | — | 0490-tools-2.js |
| keyWhere | 37340 | 8 | — | 0490-tools-2.js |
| howShown | 37348 | 1 | — | 0490-tools-2.js |
| howGo | 37349 | 1 | — | 0490-tools-2.js |
| howRow | 37350 | 9 | — | 0490-tools-2.js |
| cardForLine | 37360 | 24 | — | 0490-tools-2.js |
| cardKeys | 37385 | 1 | — | 0490-tools-2.js |
| cardHow | 37390 | 7 | — | 0490-tools-2.js |
| lsE | 37398 | 1 | — | 0490-tools-2.js |
| lsS | 37399 | 1 | — | 0490-tools-2.js |
| ownText | 37401 | 1 | — | 0490-tools-2.js |
| lessonFill | 37412 | 10 | — | 0490-tools-2.js |
| prHow | 37424 | 1 | — | 0490-tools-2.js |
| unitSheet | 37427 | 10 | — | 0490-tools-2.js |
| newestLine | 37440 | 1 | — | 0490-tools-2.js |
| openToolId | 37441 | 1 | — | 0490-tools-2.js |
| open3dTry | 37443 | 7 | — | 0490-tools-2.js |
| needLine | 37450 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 37451 | 36 | — | 0490-tools-2.js |
| openAppCard | 37487 | 9 | — | 0490-tools-2.js |
| ownFormulas | 37506 | 4 | — | 0490-tools-2.js |
| openAreaTool | 37511 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 37519 | 7 | — | 0490-tools-2.js |
| TYPED_FORMS | 37529 | 22 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 37563 | 8 | — | 0500-lists.js |
| openLists | 37571 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 37595 | 2 | — | 0510-result-actions.js |
| copyActs | 37597 | 1 | — | 0510-result-actions.js |
| valueSheet | 37598 | 6 | — | 0510-result-actions.js |
| resultSheet | 37612 | 11 | — | 0510-result-actions.js |
| shownToEngine | 37625 | 7 | — | 0510-result-actions.js |
| keepResult | 37640 | 8 | — | 0510-result-actions.js |
| keepResultLine | 37650 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| settingsSearch | 37836 | 24 | — | 0520-settings.js |
| openSettings | 37860 | 209 | S, lastSaved | 0520-settings.js |
| settingsChanged | 38069 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 38111 | 1 | — | 0520-settings.js |
| updateChips | 38112 | 12 | — | 0520-settings.js |
| fitBar | 38132 | 6 | — | 0520-settings.js |
| fitEntry | 38158 | 33 | — | 0520-settings.js |
| fieldInSight | 38193 | 6 | — | 0520-settings.js |
| setPrecisionNow | 38203 | 10 | — | 0520-settings.js |
| precisionOther | 38214 | 6 | — | 0520-settings.js |
| cycle | 38220 | 7 | — | 0520-settings.js |
| quickNow | 38231 | 1 | — | 0520-settings.js |
| quickSheet | 38232 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 38254 | 6 | — | 0520-settings.js |
| saveSettings | 38265 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 38283 | 5 | — | 0530-about.js |
| shareApp | 38289 | 6 | — | 0530-about.js |
| sendFeedback | 38297 | 9 | — | 0530-about.js |
| openAbout | 38306 | 53 | — | 0530-about.js |
| loadLicenses | 38360 | 10 | — | 0530-about.js |
| openLicenses | 38370 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 38399 | 1 | — | 0540-pro.js |
| proPrompt | 38405 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 38442 | 5 | — | 0540-pro.js |
| openTerms | 38450 | 1 | — | 0540-pro.js |
| cautionLine | 38456 | 4 | — | 0540-pro.js |
| joinSentences | 38461 | 4 | — | 0540-pro.js |
| PRO_FIXED | 38466 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 38478 | 1 | — | 0540-pro.js |
| PRO_LINE | 38480 | 24 | — | 0540-pro.js |
| PRO_INFO | 38505 | 32 | — | 0540-pro.js |
| proFeatures | 38541 | 7 | — | 0540-pro.js |
| proIco | 38571 | 6 | — | 0540-pro.js |
| freeFeatures | 38578 | 6 | — | 0540-pro.js |
| openPro | 38584 | 7 | — | 0540-pro.js |
| proStrip | 38595 | 18 | — | 0540-pro.js |
| fillPro | 38613 | 78 | — | 0540-pro.js |
| buyPro | 38691 | 4 | — | 0540-pro.js |
| restorePro | 38695 | 5 | — | 0540-pro.js |
| proChanged | 38701 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 38717 | 30 | — | 0550-export.js |
| plainNumber | 38752 | 4 | — | 0550-export.js |
| clearHistImport | 38764 | 4 | histImport | 0550-export.js |
| importHistory | 38768 | 6 | histImport | 0550-export.js |
| csvContext | 38789 | 6 | — | 0550-export.js |
| readContext | 38795 | 13 | — | 0550-export.js |
| mapSnapshot | 38808 | 1 | — | 0550-export.js |
| fitFormOk | 38813 | 1 | — | 0550-export.js |
| histArith | 38814 | 1 | — | 0550-export.js |
| histValueOk | 38815 | 1 | — | 0550-export.js |
| saysExact | 38818 | 1 | — | 0550-export.js |
| keptValueOk | 38819 | 1 | — | 0550-export.js |
| histDec | 38827 | 1 | — | 0550-export.js |
| histValueCell | 38846 | 1 | — | 0550-export.js |
| histSolFits | 38849 | 9 | — | 0550-export.js |
| histValueFits | 38861 | 21 | — | 0550-export.js |
| histToolFromFile | 38886 | 15 | — | 0550-export.js |
| exprForm | 38905 | 1 | — | 0550-export.js |
| histKeyExpr | 38906 | 1 | — | 0550-export.js |
| histFromComma | 38908 | 7 | — | 0550-export.js |
| histFromFile | 38919 | 6 | — | 0550-export.js |
| histExprFromFile | 38928 | 4 | — | 0550-export.js |
| histMinute | 38934 | 1 | — | 0550-export.js |
| histFileSame | 38947 | 23 | — | 0550-export.js |
| histAnswerKey | 38973 | 6 | — | 0550-export.js |
| histSameLine | 38982 | 2 | — | 0550-export.js |
| renumberRead | 38988 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 39003 | 6 | — | 0550-export.js |
| parseHistoryFile | 39010 | 102 | — | 0550-export.js |
| histCsvKey | 39138 | 1 | — | 0550-export.js |
| readHistoryFile | 39147 | 85 | histPinned | 0550-export.js |
| historyFileText | 39236 | 1 | — | 0550-export.js |
| exportHistory | 39239 | 18 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 39263 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 39268 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 39276 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 39286 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 39292 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 39301 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 39319 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 39349 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 39372 | 7 | — | 0560-quick-ways-into-the.js |
| saveText | 39384 | 11 | savingWhat | 0560-quick-ways-into-the.js |
| fileSaved | 39395 | 15 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 39436 | 7 | — | 0570-back-pause.js |
| resetKeys | 39447 | 5 | — | 0570-back-pause.js |
| resetSheet | 39452 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 39477 | 12 | — | 0570-back-pause.js |
| undoReady | 39491 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 39495 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 39497 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 39500 | 7 | — | 0570-back-pause.js |
| resetAll | 39507 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 39537 | 5 | — | 0570-back-pause.js |
| putBackDefs | 39546 | 23 | — | 0570-back-pause.js |
| defsOf | 39569 | 1 | — | 0570-back-pause.js |
| namesGone | 39571 | 10 | — | 0570-back-pause.js |
| putBackLater | 39584 | 7 | — | 0570-back-pause.js |
| lostSheet | 39593 | 10 | — | 0570-back-pause.js |
| resetUndo | 39603 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 39664 | 7 | — | 0570-back-pause.js |
| backupPartOf | 39673 | 4 | — | 0570-back-pause.js |
| plainObj | 39677 | 1 | — | 0570-back-pause.js |
| keptInner | 39679 | 1 | — | 0570-back-pause.js |
| nameOk | 39681 | 1 | — | 0570-back-pause.js |
| textOk | 39682 | 1 | — | 0570-back-pause.js |
| defVarOk | 39683 | 1 | — | 0570-back-pause.js |
| defFuncOk | 39684 | 1 | — | 0570-back-pause.js |
| symIdsOk | 39687 | 2 | — | 0570-back-pause.js |
| backupValue | 39690 | 57 | — | 0570-back-pause.js |
| backupCheck | 39750 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 39799 | 4 | — | 0570-back-pause.js |
| utf8Size | 39824 | 10 | — | 0570-back-pause.js |
| megabytes | 39834 | 1 | — | 0570-back-pause.js |
| groupedInt | 39835 | 1 | — | 0570-back-pause.js |
| backupOver | 39837 | 35 | — | 0570-back-pause.js |
| backupData | 39873 | 24 | — | 0570-back-pause.js |
| backupExport | 39897 | 31 | — | 0570-back-pause.js |
| backupSaved | 39929 | 12 | — | 0570-back-pause.js |
| backupImportPick | 39943 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 39961 | 13 | — | 0570-back-pause.js |
| backupArrived | 39975 | 7 | — | 0570-back-pause.js |
| backupSheet | 39983 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 40013 | 1 | — | 0570-back-pause.js |
| defineEach | 40015 | 13 | — | 0570-back-pause.js |
| backupApply | 40028 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 40079 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 40080 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 40113 | 3 | — | 0580-boot.js |
| activeSkin | 40116 | 1 | — | 0580-boot.js |
| skinFace | 40118 | 6 | — | 0580-boot.js |
| openSettingAt | 40125 | 8 | — | 0580-boot.js |
| openThemes | 40134 | 5 | — | 0580-boot.js |
| closeSkinTip | 40144 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 40145 | 21 | skinTip | 0580-boot.js |
| tellBars | 40169 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 40179 | 7 | — | 0580-boot.js |
| addKeyHint | 40187 | 4 | — | 0580-boot.js |
| syncKeyHints | 40191 | 6 | — | 0580-boot.js |
| fitKeyHints | 40199 | 13 | — | 0580-boot.js |
| applyTheme | 40213 | 26 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 40247 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 40273 | 18 | — | 0580-boot.js |
| chooseLanguage | 40294 | 5 | — | 0580-boot.js |
| langAutoLabel | 40300 | 5 | — | 0580-boot.js |
| langAutoNote | 40305 | 1 | — | 0580-boot.js |
| setLanguage | 40306 | 27 | — | 0580-boot.js |
| laterScript | 40362 | 23 | — | 0580-boot.js |
| holdTaps | 40387 | 18 | — | 0580-boot.js |
| readKatex | 40406 | 19 | — | 0580-boot.js |
| wordsMoved | 40429 | 7 | — | 0580-boot.js |
| afterStart | 40436 | 1 | — | 0580-boot.js |
| boot | 40437 | 38 | — | 0580-boot.js |
| startEngine | 40477 | 1 | engineTry | 0580-boot.js |
| tryEngine | 40479 | 47 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
| bootInTwo | 40526 | 7 | — | 0580-boot.js |
