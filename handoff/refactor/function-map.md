# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 40,562、ページの関数の一番上の関数 1,863、共有の変数（let）119。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 25348 | 788 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 33999 | 753 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 32994 | 708 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 26791 | 537 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 6038 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| simpleTool | 30550 | 262 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| buildConverter | 34925 | 260 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| modelOverlay | 25092 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 28258 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| openPlot | 15359 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openProfileTool | 27464 | 211 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| openSettings | 37863 | 209 | settings | 0520-settings.js |
| curveSolidShape | 18797 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidPaint | 24177 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 10049 | 190 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 21481 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 36085 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 23170 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 22253 | 172 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 19020 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 12688 | 162 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| liquidMesh | 23969 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 32587 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 28705 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 19584 | 147 | volume (3D graph) | 0260-volume.js |
| PHYS | 35776 | 146 | tools | 0480-tools-1.js |
| revShells | 18276 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 18540 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5336 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 16088 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12859 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| editTarget | 2963 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| histPinned | 1975 | 7 | 9 | addToolLine, commitWork, keepResultLine, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| histNo | 1796 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11878 | 39 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1982 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2496 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 28886 | 5 | 3 | autoUpdateRates, openRates, tryEngine |
| olderLeft | 9166 | 4 | 3 | commitWork, drawOlder, renderHistory |
| selLast | 29029 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 32866 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1979 | 65 | 2 | keepLine, releaseKept |
| histSel | 1956 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1984 | 8 | 2 | liveCell, liveCellOff |
| page | 2260 | 8 | 2 | setPage, settingsChanged |
| sugData | 14067 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1958 | 5 | 2 | memAdd, memOp |
| backupTip | 40081 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1956 | 4 | 2 | closeNews, showNews |
| fromBand | 1985 | 4 | 2 | hideFromBand, showFromBand |
| committing | 5960 | 4 | 2 | commit, commitWork |
| stopping | 5960 | 4 | 2 | commit, commitWork |
| ansLater | 599 | 3 | 2 | ansAgain, ansBack |
| skinTip | 40146 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 352 | 2 | 2 | hideToast, toast |
| liveComposing | 1984 | 2 | 2 | liveCell, liveCellOff |
| refitT | 984 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 1070 | 1 | 2 | openSettings, saveSettings |
| previewAgain | 3777 | 1 | 2 | runPreview, stopPreview |
| commitWaiting | 5960 | 1 | 2 | commitWork, tryEngine |
| nextOpts | 13374 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 14067 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 38764 | 1 | 2 | clearHistImport, importHistory |
| savingWhat | 39386 | 1 | 2 | fileSaved, saveText |
| S | 1033 | 80 | 1 | openSettings |
| NF | 1102 | 46 | 1 | applyNumFmt |
| commaMode | 1102 | 32 | 1 | applyNumFmt |
| engineReady | 3777 | 13 | 1 | tryEngine |
| ansNos | 1814 | 10 | 1 | setAnsNos |
| PRO | 1354 | 6 | 1 | proChanged |
| dualKeys | 2496 | 6 | 1 | applyDualKeys |
| rpnKeys | 2449 | 5 | 1 | buildKeypad |
| digitsSeen | 29959 | 4 | 1 | digitsMark |
| histQuery | 1956 | 3 | 1 | closeHistSearch |
| liveRes | 1983 | 3 | 1 | showPreview |
| histReveal | 1988 | 3 | 1 | revealHistLine |
| histTouching | 1998 | 3 | 1 | histTouchEnd |
| pinch | 2109 | 3 | 1 | bindPinch |
| engineName | 38276 | 3 | 1 | tryEngine |
| ansFromPage | 609 | 2 | 1 | setAnsFromPage |
| progEl | 2610 | 2 | 1 | progBand |
| rpnEl | 2810 | 2 | 1 | rpnPaint |
| previewTimer | 3777 | 2 | 1 | exprChanged |
| busyTimer | 5960 | 2 | 1 | commitWork |
| flashTimer | 6331 | 2 | 1 | flashRecorded |
| iRad | 16503 | 2 | 1 | computeCurveSolid |
| engineError | 38276 | 2 | 1 | tryEngine |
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
| fitKeyTabs | 3470 | 24 | — | 0085-key-tabs-fit.js |
| lowScreen | 3509 | 1 | — | 0085-key-tabs-fit.js |
| fitLowKeys | 3510 | 19 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3546 | 1 | — | 0086-key-modes.js |
| kmParen | 3548 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3554 | 5 | — | 0086-key-modes.js |
| kmBuild | 3559 | 12 | — | 0086-key-modes.js |
| firstModes | 3580 | 5 | — | 0086-key-modes.js |
| kmTitle | 3593 | 1 | — | 0086-key-modes.js |
| kmChoose | 3594 | 5 | — | 0086-key-modes.js |
| kmSet | 3599 | 5 | — | 0086-key-modes.js |
| kmSync | 3605 | 24 | — | 0086-key-modes.js |
| kmLeave | 3630 | 1 | — | 0086-key-modes.js |
| focusExpr | 3631 | 11 | — | 0090-elements-2.js |
| normalizeJa | 3645 | 10 | — | 0090-elements-2.js |
| normalizeExpr | 3665 | 9 | — | 0090-elements-2.js |
| givenRead | 3681 | 61 | — | 0090-elements-2.js |
| stopped | 3743 | 1 | — | 0090-elements-2.js |
| partOnly | 3745 | 14 | — | 0090-elements-2.js |
| leftOver | 3760 | 4 | — | 0090-elements-2.js |
| normalizeField | 3767 | 7 | — | 0090-elements-2.js |
| draftNow | 3779 | 1 | — | 0090-elements-2.js |
| syncTyping | 3820 | 1 | — | 0090-elements-2.js |
| widthsNow | 3825 | 1 | — | 0090-elements-2.js |
| exprChanged | 3828 | 22 | previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3852 | 1 | — | 0090-elements-2.js |
| asRead | 3853 | 1 | — | 0090-elements-2.js |
| treeProblem | 3876 | 30 | — | 0090-elements-2.js |
| isOpen | 3907 | 1 | — | 0090-elements-2.js |
| updateMathView | 3911 | 33 | — | 0090-elements-2.js |
| sameAsNotation | 3945 | 9 | — | 0090-elements-2.js |
| mathMarks | 3957 | 9 | — | 0090-elements-2.js |
| naturalSource | 3972 | 8 | — | 0090-elements-2.js |
| revealAt | 3980 | 10 | — | 0090-elements-2.js |
| revealIn | 3991 | 5 | — | 0090-elements-2.js |
| inputNotes | 4042 | 72 | — | 0090-elements-2.js |
| withNotes | 4116 | 10 | — | 0090-elements-2.js |
| previewFor | 4128 | 24 | — | 0090-elements-2.js |
| previewAnswer | 4153 | 9 | — | 0090-elements-2.js |
| previewRefs | 4165 | 9 | — | 0090-elements-2.js |
| stopPreview | 4176 | 1 | previewAgain | 0090-elements-2.js |
| runPreview | 4177 | 32 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 4216 | 17 | — | 0090-elements-2.js |
| resultOf | 4235 | 1 | — | 0090-elements-2.js |
| shownText | 4236 | 6 | — | 0090-elements-2.js |
| displayResult | 4242 | 7 | — | 0090-elements-2.js |
| typedAgain | 4253 | 5 | — | 0090-elements-2.js |
| copyResultText | 4258 | 5 | — | 0090-elements-2.js |
| latexOf | 4266 | 31 | — | 0090-elements-2.js |
| unitsTeX | 4300 | 20 | — | 0090-elements-2.js |
| ungroupText | 4322 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 4328 | 4 | — | 0090-elements-2.js |
| resultText | 4332 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4343 | 40 | — | 0090-elements-2.js |
| supText | 4396 | 1 | — | 0090-elements-2.js |
| topApprox | 4398 | 13 | — | 0090-elements-2.js |
| answerWords | 4414 | 6 | — | 0090-elements-2.js |
| LIST_SEP | 4422 | 1 | — | 0090-elements-2.js |
| solved | 4423 | 1 | — | 0090-elements-2.js |
| plainDecimal | 4426 | 1 | — | 0090-elements-2.js |
| resultLines | 4436 | 7 | — | 0090-elements-2.js |
| hasUnits | 4444 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4452 | 7 | — | 0090-elements-2.js |
| numberNodes | 4462 | 41 | — | 0090-elements-2.js |
| plainInto | 4504 | 14 | — | 0090-elements-2.js |
| groupText | 4524 | 14 | — | 0090-elements-2.js |
| mathWords | 4542 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4606 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4637 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4674 | 13 | — | 0090-elements-2.js |
| showResult | 4688 | 9 | — | 0090-elements-2.js |
| nearFit | 4697 | 12 | — | 0090-elements-2.js |
| showOnly | 4709 | 20 | — | 0090-elements-2.js |
| showReply | 4729 | 1 | — | 0090-elements-2.js |
| fitLines | 4732 | 37 | — | 0090-elements-2.js |
| isMathWord | 4772 | 1 | — | 0090-elements-2.js |
| mathResult | 4775 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4990 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4991 | 6 | — | 0090-elements-2.js |
| argName | 5077 | 8 | — | 0090-elements-2.js |
| argNames | 5085 | 1 | — | 0090-elements-2.js |
| kindText | 5086 | 7 | — | 0090-elements-2.js |
| lineMessage | 5096 | 1 | — | 0090-elements-2.js |
| localMessage | 5097 | 1 | — | 0090-elements-2.js |
| engineMessage | 5098 | 16 | — | 0090-elements-2.js |
| sayable | 5122 | 1 | — | 0090-elements-2.js |
| POLE | 5123 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 5124 | 1 | — | 0090-elements-2.js |
| typedCall | 5126 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 5130 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 5141 | 1 | — | 0100-giac-1.js |
| casKind | 5145 | 4 | — | 0100-giac-1.js |
| lateReply | 5149 | 1 | — | 0100-giac-1.js |
| casUnsolved | 5151 | 10 | — | 0100-giac-1.js |
| typedDecimal | 5164 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 5165 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 5175 | 7 | — | 0100-giac-1.js |
| casHint | 5183 | 13 | — | 0100-giac-1.js |
| casLoad | 5199 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 5203 | 9 | — | 0100-giac-1.js |
| casFailText | 5214 | 1 | — | 0100-giac-1.js |
| casPlain | 5221 | 1 | — | 0100-giac-1.js |
| casShownPlain | 5222 | 1 | — | 0100-giac-1.js |
| casPlainReply | 5227 | 6 | — | 0100-giac-1.js |
| casChecks | 5236 | 1 | — | 0100-giac-1.js |
| casSame | 5237 | 1 | — | 0100-giac-1.js |
| casClose | 5237 | 1 | — | 0100-giac-1.js |
| casBoolNum | 5238 | 1 | — | 0100-giac-1.js |
| casCheck | 5238 | 1 | — | 0100-giac-1.js |
| casPoleFail | 5245 | 26 | — | 0100-giac-1.js |
| casSidesFail | 5275 | 21 | — | 0100-giac-1.js |
| casAngled | 5301 | 1 | — | 0100-giac-1.js |
| giacPairExact | 5307 | 16 | — | 0100-giac-1.js |
| casSigned | 5326 | 9 | — | 0100-giac-1.js |
| casTry | 5336 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5484 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5507 | 65 | — | 0100-giac-1.js |
| whyNone | 5573 | 6 | — | 0100-giac-1.js |
| topArgs | 5580 | 10 | — | 0100-giac-1.js |
| orderNote | 5592 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5595 | 1 | — | 0100-giac-1.js |
| engineForm | 5596 | 1 | — | 0100-giac-1.js |
| exactAgain | 5607 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5618 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5656 | 15 | — | 0100-giac-1.js |
| quantityName | 5671 | 1 | — | 0100-giac-1.js |
| dimText | 5673 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5685 | 4 | — | 0100-giac-1.js |
| unitsNamed | 5695 | 11 | — | 0100-giac-1.js |
| targetOf | 5707 | 19 | — | 0100-giac-1.js |
| dimSum | 5727 | 1 | — | 0100-giac-1.js |
| powersOf | 5728 | 1 | — | 0100-giac-1.js |
| sourceOf | 5730 | 17 | — | 0100-giac-1.js |
| KIND_NAME | 5749 | 1 | — | 0100-giac-1.js |
| oneOfKinds | 5750 | 1 | — | 0100-giac-1.js |
| otherKind | 5751 | 1 | — | 0100-giac-1.js |
| nearKind | 5754 | 2 | — | 0100-giac-1.js |
| showUnitLine | 5812 | 25 | — | 0100-giac-1.js |
| showPreview | 5845 | 6 | liveRes | 0100-giac-1.js |
| squashExpr | 5855 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5856 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5857 | 39 | — | 0100-giac-1.js |
| inchHint | 5899 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5913 | 1 | — | 0100-giac-1.js |
| symbolNote | 5916 | 21 | — | 0100-giac-1.js |
| inNote | 5938 | 4 | — | 0100-giac-1.js |
| inchNote | 5942 | 10 | — | 0100-giac-1.js |
| cutMessage | 5953 | 6 | — | 0100-giac-1.js |
| STARTING | 5960 | 1 | — | 0100-giac-1.js |
| fieldEnd | 5975 | 1 | — | 0100-giac-1.js |
| fieldStep | 5976 | 1 | — | 0100-giac-1.js |
| later | 5977 | 1 | — | 0100-giac-1.js |
| waits | 5978 | 1 | — | 0100-giac-1.js |
| commit | 5999 | 17 | committing, stopping | 0100-giac-1.js |
| sayNote | 6018 | 5 | — | 0100-giac-1.js |
| unanswered | 6025 | 7 | — | 0100-giac-1.js |
| exactCame | 6035 | 3 | — | 0100-giac-1.js |
| commitWork | 6038 | 270 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 6323 | 1 | — | 0100-giac-1.js |
| keptStale | 6324 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 6328 | 1 | — | 0100-giac-1.js |
| flashRecorded | 6332 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 6343 | 11 | — | 0100-giac-1.js |
| keepLine | 6354 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 6395 | 20 | — | 0100-giac-1.js |
| releaseKept | 6417 | 32 | kept | 0100-giac-1.js |
| keptRoom | 6450 | 1 | — | 0100-giac-1.js |
| keptCut | 6457 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6508 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6533 | 15 | defCount | 0100-giac-1.js |
| saveArgs | 6566 | 16 | — | 0100-giac-1.js |
| definitionKept | 6584 | 23 | — | 0100-giac-1.js |
| definitionMade | 6607 | 11 | — | 0100-giac-1.js |
| setInput | 6618 | 13 | — | 0100-giac-1.js |
| hasAns | 6637 | 1 | — | 0110-giac-2.js |
| ansResolved | 6638 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6659 | 7 | — | 0110-giac-2.js |
| announce | 6691 | 7 | — | 0110-giac-2.js |
| formBoxes | 6721 | 1 | — | 0110-giac-2.js |
| cfRow | 6723 | 1 | — | 0110-giac-2.js |
| cfCol | 6724 | 1 | — | 0110-giac-2.js |
| cfOp | 6725 | 1 | — | 0110-giac-2.js |
| cfBig | 6726 | 1 | — | 0110-giac-2.js |
| cfT | 6727 | 1 | — | 0110-giac-2.js |
| cfLbl | 6728 | 1 | — | 0110-giac-2.js |
| textWidth | 6828 | 1 | — | 0110-giac-2.js |
| cfTeX | 6830 | 1 | — | 0110-giac-2.js |
| renderTeX | 6831 | 4 | — | 0110-giac-2.js |
| scanBox | 6839 | 11 | — | 0110-giac-2.js |
| boxText | 6851 | 5 | — | 0110-giac-2.js |
| asUnknown | 6859 | 5 | — | 0110-giac-2.js |
| formUnknown | 6867 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6869 | 9 | — | 0110-giac-2.js |
| formVar | 6879 | 5 | — | 0110-giac-2.js |
| formValue | 6884 | 10 | — | 0110-giac-2.js |
| eqNames | 6895 | 4 | — | 0110-giac-2.js |
| countEq | 6899 | 1 | — | 0110-giac-2.js |
| formProblems | 6901 | 36 | — | 0110-giac-2.js |
| formMissing | 6938 | 9 | — | 0110-giac-2.js |
| openForm | 6948 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 7071 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 7133 | 24 | — | 0110-giac-2.js |
| matrixLayout | 7157 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 7207 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 7211 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 7246 | 7 | — | 0110-giac-2.js |
| showCellPos | 7253 | 5 | — | 0110-giac-2.js |
| matrixExpr | 7258 | 27 | — | 0110-giac-2.js |
| equationsLayout | 7287 | 10 | — | 0110-giac-2.js |
| saveEqCells | 7297 | 1 | — | 0110-giac-2.js |
| buildEquations | 7298 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 7332 | 2 | — | 0110-giac-2.js |
| removeEquation | 7334 | 10 | — | 0110-giac-2.js |
| eqVarNames | 7345 | 6 | — | 0110-giac-2.js |
| eqSide | 7352 | 5 | — | 0110-giac-2.js |
| solveExpr | 7357 | 13 | — | 0110-giac-2.js |
| matrixProblem | 7371 | 4 | — | 0110-giac-2.js |
| closeForm | 7375 | 11 | editTarget | 0110-giac-2.js |
| formNext | 7387 | 4 | — | 0110-giac-2.js |
| focusBox | 7394 | 8 | editTarget | 0110-giac-2.js |
| formMove | 7403 | 11 | — | 0110-giac-2.js |
| formEnter | 7417 | 17 | — | 0110-giac-2.js |
| formChanged | 7434 | 68 | — | 0110-giac-2.js |
| revealResult | 7506 | 14 | — | 0110-giac-2.js |
| formInsert | 7521 | 16 | — | 0110-giac-2.js |
| formCalculate | 7537 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7570 | 8 | — | 0110-giac-2.js |
| formRestore | 7578 | 8 | — | 0110-giac-2.js |
| formRemember | 7587 | 19 | — | 0110-giac-2.js |
| keepDraft | 7609 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7614 | 5 | — | 0110-giac-2.js |
| formStep | 7620 | 14 | — | 0110-giac-2.js |
| formClear | 7634 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7645 | 23 | — | 0110-giac-2.js |
| matrixCells | 7669 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7679 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7692 | 8 | — | 0110-giac-2.js |
| tableIn | 7709 | 19 | — | 0110-giac-2.js |
| splitRow | 7728 | 1 | — | 0110-giac-2.js |
| pasteValue | 7745 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7753 | 10 | — | 0110-giac-2.js |
| pastedValues | 7764 | 7 | — | 0110-giac-2.js |
| pastedCells | 7772 | 8 | — | 0110-giac-2.js |
| pasteText | 7782 | 6 | — | 0110-giac-2.js |
| clipApi | 7791 | 1 | — | 0110-giac-2.js |
| clipShow | 7794 | 4 | — | 0110-giac-2.js |
| clipLook | 7798 | 8 | — | 0110-giac-2.js |
| clipPaste | 7806 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7819 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7888 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7897 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7926 | 27 | — | 0110-giac-2.js |
| parseBlock | 7954 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7968 | 21 | — | 0110-giac-2.js |
| formPaste | 7989 | 28 | — | 0110-giac-2.js |
| splitTop | 8019 | 11 | — | 0110-giac-2.js |
| formFromExpr | 8030 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 8073 | 9 | — | 0110-giac-2.js |
| hasX | 8088 | 1 | — | 0110-giac-2.js |
| r6 | 8089 | 1 | — | 0110-giac-2.js |
| eqVars | 8090 | 4 | — | 0110-giac-2.js |
| formGraphable | 8094 | 19 | — | 0110-giac-2.js |
| resultNumbers | 8114 | 12 | — | 0110-giac-2.js |
| around | 8126 | 1 | — | 0110-giac-2.js |
| pairText | 8128 | 1 | — | 0110-giac-2.js |
| formGraph | 8129 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 8213 | 11 | — | 0120-giac-3.js |
| plotSystem | 8225 | 15 | — | 0120-giac-3.js |
| matrixRows | 8251 | 15 | — | 0120-giac-3.js |
| graphRoute | 8266 | 39 | — | 0120-giac-3.js |
| graphOf | 8305 | 23 | — | 0120-giac-3.js |
| graphLabel | 8329 | 2 | — | 0120-giac-3.js |
| plottable | 8336 | 3 | — | 0120-giac-3.js |
| lastNumberAt | 8348 | 4 | — | 0120-giac-3.js |
| lastNumRoom | 8365 | 8 | — | 0120-giac-3.js |
| updateNextBox | 8375 | 1 | — | 0120-giac-3.js |
| beforeClose | 8377 | 4 | — | 0120-giac-3.js |
| selectBox | 8383 | 17 | — | 0120-giac-3.js |
| firstPart | 8402 | 1 | — | 0120-giac-3.js |
| referenceParts | 8416 | 1 | — | 0120-giac-3.js |
| referenceText | 8417 | 1 | — | 0120-giac-3.js |
| replaceRefs | 8418 | 1 | — | 0120-giac-3.js |
| lineRefs | 8420 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 8421 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 8448 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8470 | 1 | — | 0120-giac-3.js |
| asValue | 8473 | 1 | — | 0120-giac-3.js |
| refsPut | 8475 | 23 | — | 0120-giac-3.js |
| putAns | 8504 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8515 | 1 | — | 0120-giac-3.js |
| isOwnName | 8526 | 1 | — | 0120-giac-3.js |
| ansApart | 8527 | 1 | — | 0120-giac-3.js |
| ansFixed | 8528 | 12 | — | 0120-giac-3.js |
| ansNot | 8540 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8555 | 1 | — | 0120-giac-3.js |
| hasConstant | 8588 | 4 | — | 0120-giac-3.js |
| madeFunction | 8593 | 1 | — | 0120-giac-3.js |
| rowValue | 8595 | 10 | — | 0120-giac-3.js |
| wrapValue | 8610 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8613 | 7 | — | 0120-giac-3.js |
| roundHowText | 8621 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8627 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8633 | 1 | — | 0120-giac-3.js |
| sureZeros | 8638 | 6 | — | 0120-giac-3.js |
| endsOf | 8645 | 4 | — | 0120-giac-3.js |
| endsOfEach | 8649 | 1 | — | 0120-giac-3.js |
| farFrom | 8651 | 8 | — | 0120-giac-3.js |
| halfUlp | 8660 | 1 | — | 0120-giac-3.js |
| keptValue | 8668 | 11 | — | 0120-giac-3.js |
| applyUnc | 8681 | 1 | — | 0120-giac-3.js |
| settlePM | 8686 | 1 | — | 0120-giac-3.js |
| settleUnc | 8691 | 24 | — | 0120-giac-3.js |
| pmRight | 8732 | 1 | — | 0120-giac-3.js |
| lossKind | 8733 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8748 | 1 | — | 0120-giac-3.js |
| lossFound | 8752 | 18 | — | 0120-giac-3.js |
| settleLoss | 8772 | 35 | — | 0120-giac-3.js |
| lossPreview | 8809 | 6 | — | 0120-giac-3.js |
| decParts | 8817 | 1 | — | 0120-giac-3.js |
| sigDigits | 8819 | 1 | — | 0120-giac-3.js |
| roundSig | 8821 | 1 | — | 0120-giac-3.js |
| decAgree | 8823 | 1 | — | 0120-giac-3.js |
| curPrecision | 8825 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8829 | 1 | — | 0120-giac-3.js |
| ansBack | 8845 | 9 | ansLater | 0120-giac-3.js |
| isSure | 8862 | 1 | — | 0120-giac-3.js |
| bigGet | 8868 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8871 | 1 | — | 0120-giac-3.js |
| bigTried | 8872 | 1 | — | 0120-giac-3.js |
| hpGet | 8873 | 1 | — | 0120-giac-3.js |
| selUnc | 8877 | 5 | — | 0120-giac-3.js |
| lineUsable | 8883 | 1 | — | 0120-giac-3.js |
| refApprox | 8885 | 7 | — | 0120-giac-3.js |
| refineRefs | 8896 | 36 | — | 0120-giac-3.js |
| askExact | 8942 | 8 | — | 0120-giac-3.js |
| askValue | 8950 | 14 | — | 0120-giac-3.js |
| sameAsShown | 8966 | 23 | — | 0120-giac-3.js |
| knowSure | 8991 | 26 | — | 0120-giac-3.js |
| sureRefs | 9018 | 6 | — | 0120-giac-3.js |
| lineAgain | 9029 | 1 | — | 0120-giac-3.js |
| ungrouped | 9030 | 1 | — | 0120-giac-3.js |
| bigExact | 9031 | 28 | — | 0120-giac-3.js |
| endsWithValue | 9072 | 11 | — | 0120-giac-3.js |
| startsWithValue | 9084 | 6 | — | 0120-giac-3.js |
| isFunctionName | 9090 | 4 | — | 0120-giac-3.js |
| insertResult | 9095 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 9133 | 9 | — | 0120-giac-3.js |
| dropTapMark | 9142 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 9144 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 9150 | 1 | — | 0120-giac-3.js |
| paintTapMark | 9151 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 9159 | 1 | — | 0120-giac-3.js |
| renderHistory | 9167 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 9206 | 6 | — | 0120-giac-3.js |
| drawOlder | 9212 | 16 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 9229 | 1 | — | 0120-giac-3.js |
| prettyExpr | 9233 | 12 | — | 0120-giac-3.js |
| seenExpr | 9246 | 1 | — | 0120-giac-3.js |
| historyItem | 9248 | 63 | — | 0120-giac-3.js |
| fitResultBox | 9313 | 21 | — | 0120-giac-3.js |
| fitMatrices | 9339 | 16 | — | 0120-giac-3.js |
| oneItems | 9362 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 9363 | 1 | — | 0120-giac-3.js |
| oneLineMay | 9364 | 11 | — | 0120-giac-3.js |
| oneLines | 9375 | 19 | — | 0120-giac-3.js |
| edgeFade | 9396 | 6 | — | 0120-giac-3.js |
| fadeSel | 9407 | 1 | — | 0120-giac-3.js |
| fadesIn | 9408 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 9421 | 9 | — | 0120-giac-3.js |
| bindLongPress | 9434 | 27 | — | 0120-giac-3.js |
| placeNumbers | 9468 | 16 | numQ | 0120-giac-3.js |
| lineFsMax | 9490 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9491 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9499 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9534 | 1 | — | 0120-giac-3.js |
| historyMenu | 9535 | 93 | — | 0120-giac-3.js |
| functionOfX | 9630 | 8 | — | 0130-next-steps-and-details-1.js |
| outerParens | 9639 | 5 | — | 0130-next-steps-and-details-1.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9654 | 59 | — | 0130-next-steps-and-details-1.js |
| percentStep | 9713 | 5 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9720 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9730 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9742 | 15 | — | 0130-next-steps-and-details-1.js |
| runStep | 9757 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9762 | 12 | — | 0130-next-steps-and-details-1.js |
| formSays | 9775 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9777 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9790 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9793 | 14 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9814 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9820 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9821 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9828 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9858 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9859 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9863 | 19 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9882 | 110 | — | 0130-next-steps-and-details-1.js |
| detailRows | 10001 | 41 | — | 0130-next-steps-and-details-1.js |
| openWhole | 10049 | 190 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 10239 | 64 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 10304 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 10339 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 10360 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 11474 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11488 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11491 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11497 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11498 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11515 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11519 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11520 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11532 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11542 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11604 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11644 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11777 | 7 | — | 0140-next-steps-and-details-2.js |
| leftMore | 11793 | 1 | — | 0145-sideways-mark.js |
| rightMore | 11793 | 1 | — | 0145-sideways-mark.js |
| sideDraw | 11794 | 49 | — | 0145-sideways-mark.js |
| sideSoon | 11843 | 1 | — | 0145-sideways-mark.js |
| sideFind | 11846 | 15 | — | 0145-sideways-mark.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11899 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11906 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11907 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11919 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11920 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11921 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11922 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11928 | 29 | histEdit | 0150-a-line-of-the.js |
| backToDraft | 11957 | 1 | — | 0150-a-line-of-the.js |
| markEditing | 11964 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11976 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11985 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 12001 | 47 | — | 0150-a-line-of-the.js |
| liveCell | 12055 | 40 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 12096 | 7 | — | 0150-a-line-of-the.js |
| caretX | 12105 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 12114 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 12123 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 12133 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 12149 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 12157 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 12163 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 12179 | 1 | — | 0150-a-line-of-the.js |
| endHistEdit | 12183 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 12195 | 1 | — | 0150-a-line-of-the.js |
| escRe | 12196 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 12198 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 12201 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 12207 | 12 | — | 0150-a-line-of-the.js |
| mayHide | 12223 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 12224 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 12226 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 12233 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 12254 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 12265 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 12276 | 19 | — | 0150-a-line-of-the.js |
| ownAns | 12299 | 9 | — | 0150-a-line-of-the.js |
| heldFor | 12309 | 6 | — | 0150-a-line-of-the.js |
| memValue | 12319 | 6 | — | 0150-a-line-of-the.js |
| memPut | 12326 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 12334 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 12335 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 12384 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 12388 | 12 | — | 0150-a-line-of-the.js |
| recalcNamed | 12400 | 45 | — | 0150-a-line-of-the.js |
| spreadAsked | 12454 | 7 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 12466 | 14 | — | 0150-a-line-of-the.js |
| defAbove | 12484 | 1 | — | 0150-a-line-of-the.js |
| namesOf | 12485 | 1 | — | 0150-a-line-of-the.js |
| usedInDef | 12486 | 1 | — | 0150-a-line-of-the.js |
| namesPast | 12486 | 1 | — | 0150-a-line-of-the.js |
| nameGone | 12486 | 1 | — | 0150-a-line-of-the.js |
| ownNames | 12490 | 11 | — | 0150-a-line-of-the.js |
| staleNote | 12501 | 1 | — | 0150-a-line-of-the.js |
| goneMessage | 12502 | 1 | — | 0150-a-line-of-the.js |
| giveLine | 12508 | 16 | — | 0150-a-line-of-the.js |
| giveNames | 12525 | 6 | — | 0150-a-line-of-the.js |
| namesBack | 12532 | 7 | — | 0150-a-line-of-the.js |
| editDependents | 12543 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 12551 | 25 | — | 0150-a-line-of-the.js |
| isAnsNow | 12579 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 12581 | 14 | — | 0150-a-line-of-the.js |
| redrawEntries | 12595 | 11 | — | 0150-a-line-of-the.js |
| revealHistLine | 12610 | 32 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12643 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12657 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12664 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12665 | 13 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12683 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12688 | 162 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12851 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12862 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12880 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12889 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12910 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12916 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12937 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12943 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12953 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12968 | 25 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 13001 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 13006 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 13045 | 12 | — | 0150-a-line-of-the.js |
| sheetName | 13073 | 4 | — | 0150-a-line-of-the.js |
| layers | 13077 | 18 | — | 0150-a-line-of-the.js |
| panel | 13097 | 40 | — | 0150-a-line-of-the.js |
| pinAnswer | 13143 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 13218 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 13249 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 13266 | 50 | — | 0150-a-line-of-the.js |
| openRates | 13317 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 13347 | 21 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 13375 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 13380 | 14 | — | 0160-examples.js |
| runStarter | 13394 | 6 | nextOpts | 0160-examples.js |
| inRadians | 13404 | 1 | — | 0160-examples.js |
| useExample | 13546 | 4 | — | 0160-examples.js |
| openExamples | 13550 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 13586 | 8 | — | 0170-catalogs.js |
| readCatalog | 13609 | 37 | — | 0170-catalogs.js |
| addPrefixed | 13679 | 8 | — | 0170-catalogs.js |
| addCurrencies | 13687 | 7 | — | 0170-catalogs.js |
| catName | 13735 | 1 | — | 0170-catalogs.js |
| openCatalog | 13905 | 67 | — | 0170-catalogs.js |
| localName | 13977 | 8 | — | 0170-catalogs.js |
| catalogRow | 13985 | 41 | — | 0170-catalogs.js |
| syntaxArgs | 14027 | 6 | — | 0170-catalogs.js |
| argSep | 14035 | 1 | — | 0170-catalogs.js |
| syntaxText | 14036 | 9 | — | 0170-catalogs.js |
| functionTemplate | 14047 | 4 | — | 0170-catalogs.js |
| useItem | 14051 | 5 | — | 0170-catalogs.js |
| unitText | 14094 | 5 | — | 0170-catalogs.js |
| loadSugData | 14099 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 14106 | 26 | sugData | 0170-catalogs.js |
| sugContext | 14134 | 16 | — | 0170-catalogs.js |
| lookupUnit | 14150 | 15 | — | 0170-catalogs.js |
| unitsIn | 14167 | 14 | — | 0170-catalogs.js |
| unitNote | 14181 | 1 | — | 0170-catalogs.js |
| conversionChips | 14244 | 13 | — | 0170-catalogs.js |
| nameChips | 14259 | 40 | — | 0170-catalogs.js |
| ownChips | 14300 | 7 | — | 0170-catalogs.js |
| unitCategory | 14308 | 4 | — | 0170-catalogs.js |
| showSuggest | 14312 | 11 | — | 0170-catalogs.js |
| applySuggest | 14324 | 21 | — | 0170-catalogs.js |
| ARG_WORDS | 14350 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 14392 | 62 | — | 0170-catalogs.js |
| argContext | 14460 | 18 | — | 0170-catalogs.js |
| updateArgHint | 14478 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 14515 | 19 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 14549 | 1 | — | 0180-plot.js |
| topParts | 14551 | 12 | — | 0180-plot.js |
| topEquals | 14564 | 9 | — | 0180-plot.js |
| polarText | 14574 | 1 | — | 0180-plot.js |
| lineItems | 14576 | 28 | — | 0180-plot.js |
| equal2dKey | 14608 | 1 | — | 0180-plot.js |
| equal2dFor | 14609 | 9 | — | 0180-plot.js |
| plotItems | 14618 | 7 | — | 0180-plot.js |
| itemDefines | 14628 | 1 | — | 0180-plot.js |
| boxKind | 14643 | 1 | — | 0180-plot.js |
| tRange | 14645 | 1 | — | 0180-plot.js |
| sampleCurve | 14647 | 28 | — | 0180-plot.js |
| marchCells | 14677 | 48 | — | 0180-plot.js |
| gridAxis | 14725 | 1 | — | 0180-plot.js |
| computeImplicit | 14727 | 50 | — | 0180-plot.js |
| implicitWindow | 14778 | 8 | — | 0180-plot.js |
| shownExpr | 14789 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14801 | 1 | — | 0190-sliders.js |
| fkLetters | 14804 | 4 | — | 0190-sliders.js |
| sliderLetters | 14808 | 10 | — | 0190-sliders.js |
| withSliders | 14819 | 4 | — | 0190-sliders.js |
| sliderOf | 14826 | 9 | — | 0190-sliders.js |
| sliderSet | 14835 | 5 | — | 0190-sliders.js |
| sliderValues | 14840 | 5 | — | 0190-sliders.js |
| sliderShown | 14845 | 1 | — | 0190-sliders.js |
| sliderBox | 14848 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14976 | 22 | — | 0190-sliders.js |
| sliderGif | 15000 | 39 | — | 0190-sliders.js |
| frameWithBand | 15040 | 12 | — | 0190-sliders.js |
| closedCurve | 15054 | 6 | — | 0190-sliders.js |
| selfCrossings | 15066 | 35 | — | 0190-sliders.js |
| crossesItself | 15101 | 40 | — | 0190-sliders.js |
| polarCover | 15150 | 42 | — | 0190-sliders.js |
| overlapShare | 15192 | 38 | — | 0190-sliders.js |
| polarAreaParts | 15232 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 15263 | 1 | — | 0190-sliders.js |
| curveValue | 15264 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 15285 | 23 | — | 0190-sliders.js |
| computeCurves | 15308 | 12 | — | 0190-sliders.js |
| curvesBox | 15321 | 8 | — | 0190-sliders.js |
| drawCurves | 15329 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 15349 | 10 | — | 0190-sliders.js |
| openPlot | 15359 | 213 | — | 0190-sliders.js |
| openPlotWith | 15580 | 30 | — | 0190-sliders.js |
| askEngine | 15615 | 4 | — | 0190-sliders.js |
| askNumber | 15624 | 4 | — | 0190-sliders.js |
| askText | 15630 | 1 | — | 0190-sliders.js |
| withoutC | 15634 | 8 | — | 0190-sliders.js |
| applyPending | 15643 | 45 | — | 0190-sliders.js |
| compute | 15702 | 100 | — | 0190-sliders.js |
| autoView | 15802 | 58 | — | 0190-sliders.js |
| ctlRoom | 15861 | 4 | — | 0190-sliders.js |
| withoutRoom | 15866 | 5 | — | 0190-sliders.js |
| gifRoom | 15872 | 5 | — | 0190-sliders.js |
| niceStep | 15877 | 6 | — | 0190-sliders.js |
| fmt | 15884 | 7 | — | 0190-sliders.js |
| gridValues | 15893 | 8 | — | 0190-sliders.js |
| viewOk | 15902 | 4 | — | 0190-sliders.js |
| draw | 15906 | 108 | — | 0190-sliders.js |
| gripX | 16016 | 1 | — | 0190-sliders.js |
| drawAreaEdges | 16017 | 28 | — | 0190-sliders.js |
| shortValue | 16047 | 10 | — | 0190-sliders.js |
| zoom | 16057 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 16088 | 134 | — | 0190-sliders.js |
| showPoint | 16222 | 22 | — | 0190-sliders.js |
| setItems | 16245 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 16277 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 16325 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 16326 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 16331 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 16350 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 16354 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 16355 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 16370 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 16399 | 10 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 16413 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 16438 | 53 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 16501 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 16506 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 16507 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 16509 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 16513 | 10 | — | 0210-integrals-for-lengths-areas.js |
| arcText | 16525 | 13 | — | 0210-integrals-for-lengths-areas.js |
| symText | 16539 | 5 | — | 0210-integrals-for-lengths-areas.js |
| surfaceText | 16545 | 4 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 16554 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 16580 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 16598 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 16622 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 16634 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 16643 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 16646 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 16648 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 16656 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 16676 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 16699 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 16707 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 16709 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 16723 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 16749 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 16751 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 16757 | 15 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16779 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16781 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16801 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16824 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16830 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16838 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16860 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16891 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16897 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16907 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16939 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16959 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16961 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16971 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16989 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16997 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 17006 | 27 | — | 0220-only-where-the-functions.js |
| intersectParts | 17036 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 17048 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 17061 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 17063 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 17068 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 17074 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 17075 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 17077 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 17078 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 17085 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 17095 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 17103 | 51 | — | 0220-only-where-the-functions.js |
| cuspsOf | 17155 | 19 | — | 0220-only-where-the-functions.js |
| arcByValues | 17176 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 17181 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 17189 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 17204 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 17236 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 17305 | 65 | — | 0230-area.js |
| syncAreaBox | 17371 | 8 | — | 0230-area.js |
| setAreaOpen | 17381 | 11 | — | 0230-area.js |
| revToggled | 17394 | 11 | — | 0230-area.js |
| revFailed | 17413 | 6 | — | 0230-area.js |
| revLit | 17419 | 1 | — | 0230-area.js |
| revTo3d | 17420 | 25 | — | 0230-area.js |
| revHint | 17447 | 13 | — | 0230-area.js |
| revReady | 17462 | 7 | — | 0230-area.js |
| buildShapes | 17473 | 27 | — | 0230-area.js |
| buildShapes2d | 17500 | 1 | — | 0230-area.js |
| drawShape2d | 17503 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 17515 | 23 | — | 0230-area.js |
| areaG | 17538 | 1 | — | 0230-area.js |
| areaTyped | 17542 | 1 | — | 0230-area.js |
| areaPairChanged | 17543 | 69 | — | 0230-area.js |
| areaEdgeMoved | 17615 | 16 | — | 0230-area.js |
| findCrossings | 17635 | 52 | — | 0230-area.js |
| crossingsOver | 17690 | 12 | — | 0230-area.js |
| placeDigits | 17705 | 1 | — | 0230-area.js |
| short | 17706 | 1 | — | 0230-area.js |
| splitRoots | 17708 | 8 | — | 0230-area.js |
| computeArea | 17719 | 12 | — | 0230-area.js |
| areaNotDrawn | 17732 | 10 | — | 0230-area.js |
| areaKey | 17743 | 4 | — | 0230-area.js |
| showAreaMode | 17747 | 7 | — | 0230-area.js |
| setAreaMode | 17754 | 11 | — | 0230-area.js |
| revealArea | 17766 | 9 | — | 0230-area.js |
| computeAreaOnly | 17776 | 95 | — | 0230-area.js |
| seriesY | 17873 | 11 | — | 0230-area.js |
| drawArea | 17884 | 88 | — | 0230-area.js |
| fmtK | 17973 | 5 | — | 0230-area.js |
| revState | 17979 | 4 | — | 0230-area.js |
| revUndoable | 17983 | 12 | — | 0230-area.js |
| revRestore | 17995 | 7 | — | 0230-area.js |
| revOpen | 18003 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 18022 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 18023 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 18025 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 18030 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 18042 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 18045 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 18058 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 18073 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 18122 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 18129 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 18136 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 18147 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 18170 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 18191 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 18205 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 18215 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 18219 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 18274 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 18276 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 18422 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 18449 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 18540 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 18686 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 18718 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 18731 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 18747 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 18748 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 18750 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 18762 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 18775 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 18782 | 4 | — | 0240-solids-of-revolution.js |
| radText | 18786 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18797 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 19003 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 19020 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 19186 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 19204 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 19207 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 19231 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 19251 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 19258 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 19283 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 19296 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 19362 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 19475 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 19510 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 19523 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 19553 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 19575 | 1 | — | 0260-volume.js |
| shapeTo3d | 19577 | 7 | — | 0260-volume.js |
| buildVolume3d | 19584 | 147 | — | 0260-volume.js |
| volumeAuto | 19733 | 10 | — | 0260-volume.js |
| volumeAndSurface | 19745 | 7 | — | 0260-volume.js |
| drawSphere | 19754 | 26 | — | 0260-volume.js |
| clearVolume | 19781 | 8 | — | 0260-volume.js |
| setVolumeShade | 19791 | 15 | — | 0260-volume.js |
| solidNow | 19814 | 7 | — | 0260-volume.js |
| showSolidValues | 19821 | 17 | — | 0260-volume.js |
| solidRefresh | 19839 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19844 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19851 | 30 | — | 0260-volume.js |
| volumeSetup | 19882 | 10 | — | 0260-volume.js |
| realRegion | 19902 | 10 | — | 0260-volume.js |
| findRealRegion | 19912 | 58 | — | 0260-volume.js |
| signChanges | 19971 | 9 | — | 0260-volume.js |
| polar | 19980 | 1 | — | 0260-volume.js |
| regionExpr | 19983 | 6 | — | 0260-volume.js |
| regionNumeric | 19991 | 10 | — | 0260-volume.js |
| regionDigits | 20002 | 1 | — | 0260-volume.js |
| regionExact | 20008 | 1 | — | 0260-volume.js |
| regionIntegral | 20011 | 8 | — | 0260-volume.js |
| aboutValue | 20020 | 1 | — | 0260-volume.js |
| computeVolume | 20023 | 32 | — | 0260-volume.js |
| encOffer | 20058 | 9 | — | 0260-volume.js |
| computeSurface | 20069 | 71 | — | 0260-volume.js |
| encD | 20163 | 1 | — | 0260-volume.js |
| encGrid | 20165 | 5 | — | 0260-volume.js |
| encParts | 20171 | 22 | — | 0260-volume.js |
| encEdge | 20195 | 14 | — | 0260-volume.js |
| nearSimples | 20210 | 12 | — | 0260-volume.js |
| nearSimple | 20222 | 1 | — | 0260-volume.js |
| shiftSq | 20224 | 1 | — | 0260-volume.js |
| encValues | 20226 | 1 | — | 0260-volume.js |
| encRound | 20228 | 39 | — | 0260-volume.js |
| encRect | 20269 | 33 | — | 0260-volume.js |
| encSum | 20304 | 28 | — | 0260-volume.js |
| encNumeric | 20334 | 6 | — | 0260-volume.js |
| encText | 20341 | 12 | — | 0260-volume.js |
| encExpr | 20355 | 13 | — | 0260-volume.js |
| encIntegral | 20370 | 20 | — | 0260-volume.js |
| encRegion | 20393 | 34 | — | 0260-volume.js |
| computeEnclosed | 20428 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 20518 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 20519 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 20532 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 20544 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 20565 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 20567 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 20667 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 20740 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 20757 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 20757 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 20759 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 20767 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 20782 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 20790 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20796 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20831 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20841 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20853 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20937 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20943 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20952 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 21031 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 21033 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 21042 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 21067 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 21098 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 21164 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 21184 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 21197 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 21208 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 21209 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 21215 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 21273 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 21274 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 21274 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 21275 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 21276 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 21277 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 21278 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 21315 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 21329 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 21330 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 21336 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 21360 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 21369 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 21404 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 21411 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 21414 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 21421 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 21439 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 21446 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 21474 | 6 | — | 0290-3d-plot-1.js |
| hexRgb | 21480 | 1 | — | 0290-3d-plot-1.js |
| build3d | 21481 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 21671 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 21684 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 21734 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 21742 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 21758 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21792 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21810 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21811 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21818 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21824 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21836 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21841 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21856 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21875 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21896 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21946 | 10 | — | 0290-3d-plot-1.js |
| labText | 21957 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21960 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21961 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21972 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21987 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21992 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 22011 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 22026 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 22055 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 22057 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 22059 | 1 | — | 0290-3d-plot-1.js |
| digits | 22061 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 22071 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 22075 | 5 | — | 0290-3d-plot-1.js |
| digRound | 22082 | 29 | — | 0290-3d-plot-1.js |
| digText | 22112 | 8 | — | 0290-3d-plot-1.js |
| digPic | 22121 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 22123 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 22125 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 22129 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 22141 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 22221 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 22230 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 22246 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 22253 | 172 | — | 0290-3d-plot-1.js |
| legend3d | 22428 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 22455 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 22484 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 22505 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 22517 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 22530 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 22543 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 22601 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 22604 | 12 | — | 0290-3d-plot-1.js |
| specRims | 22633 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 22711 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 22742 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 22783 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22828 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22835 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22841 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22850 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22855 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22861 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22862 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22863 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22867 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22868 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22869 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22877 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22929 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22953 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 23010 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 23040 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 23073 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 23097 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 23104 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 23163 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 23170 | 177 | — | 0300-3d-plot-2.js |
| matLook | 23381 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 23400 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 23443 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 23446 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 23447 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 23449 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 23453 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 23459 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 23574 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 23623 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 23643 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 23778 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23791 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23848 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23969 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 24134 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 24177 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 24378 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 24399 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 24401 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 24412 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 24431 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 24462 | 1 | — | 0310-3d-plot-3.js |
| pp | 24464 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 24467 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 24474 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 24484 | 5 | — | 0310-3d-plot-3.js |
| earClip | 24491 | 32 | — | 0310-3d-plot-3.js |
| revolve | 24529 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 24569 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 24577 | 5 | — | 0310-3d-plot-3.js |
| extrude | 24584 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 24614 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 24616 | 5 | — | 0310-3d-plot-3.js |
| headPts | 24623 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 24640 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 24654 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 24729 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24844 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24914 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24943 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24996 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 25021 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 25080 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 25092 | 251 | — | 0310-3d-plot-3.js |
| modelData | 25344 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 25348 | 788 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 26137 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 26150 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 26171 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 26202 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 26422 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 26423 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 26425 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 26434 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 26435 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 26439 | 6 | — | 0330-shapes-area-length-volume.js |
| headVolume | 26447 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 26448 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 26454 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 26465 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 26466 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 26479 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 26512 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 26526 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 26546 | 18 | — | 0330-shapes-area-length-volume.js |
| tankPic | 26568 | 21 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 26591 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 26611 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 26628 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 26633 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 26639 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 26653 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 26654 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 26679 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 26705 | 11 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 26719 | 23 | — | 0330-shapes-area-length-volume.js |
| geoPlain | 26744 | 9 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 26754 | 7 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 26764 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 26791 | 537 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 27338 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 27344 | 1 | — | 0340-solid-from-a-profile.js |
| pfRises | 27348 | 1 | — | 0340-solid-from-a-profile.js |
| pfDec | 27349 | 1 | — | 0340-solid-from-a-profile.js |
| pfFrom | 27350 | 5 | — | 0340-solid-from-a-profile.js |
| pfPoints | 27356 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 27375 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 27433 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 27437 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 27443 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 27451 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 27464 | 211 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 27678 | 50 | sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 27735 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 27738 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 27741 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 27742 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 27743 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 27769 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 27776 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 27788 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 27797 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 27817 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27840 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27846 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27850 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27869 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27907 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27951 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27985 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27987 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27988 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27994 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27996 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 28008 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 28021 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 28033 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 28044 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 28063 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 28076 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 28098 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 28105 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 28117 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 28122 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 28167 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 28195 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 28210 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 28258 | 247 | — | 0370-volume-from-measured-values.js |
| showSphere | 28506 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 28531 | 14 | — | 0380-user-definitions.js |
| noteNames | 28546 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 28565 | 8 | — | 0380-user-definitions.js |
| noArgument | 28574 | 1 | — | 0380-user-definitions.js |
| savedForm | 28576 | 5 | — | 0380-user-definitions.js |
| defineAgain | 28581 | 30 | — | 0380-user-definitions.js |
| renameDef | 28615 | 9 | — | 0380-user-definitions.js |
| keepSaved | 28626 | 5 | — | 0380-user-definitions.js |
| defsNow | 28682 | 4 | — | 0380-user-definitions.js |
| definitionBack | 28688 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 28704 | 1 | — | 0380-user-definitions.js |
| openDefs | 28705 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 28860 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 28868 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 28887 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28922 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28933 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28934 | 5 | — | 0400-history-search-selection.js |
| againFor | 28942 | 1 | — | 0400-history-search-selection.js |
| openHistSearch | 28949 | 6 | — | 0400-history-search-selection.js |
| closeHistSearch | 28956 | 8 | histQuery | 0400-history-search-selection.js |
| filterSoon | 28966 | 4 | — | 0400-history-search-selection.js |
| filterHistory | 28970 | 27 | — | 0400-history-search-selection.js |
| fitSelBar | 29018 | 9 | — | 0400-history-search-selection.js |
| openHistSelect | 29030 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 29051 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 29063 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 29076 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 29089 | 1 | — | 0400-history-search-selection.js |
| selParts | 29093 | 9 | — | 0400-history-search-selection.js |
| updateSelected | 29102 | 48 | — | 0400-history-search-selection.js |
| selKey | 29155 | 1 | — | 0400-history-search-selection.js |
| selJudge | 29156 | 27 | — | 0400-history-search-selection.js |
| selUnitsWhy | 29184 | 22 | — | 0400-history-search-selection.js |
| lineDecimal | 29213 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 29221 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 29250 | 6 | — | 0400-history-search-selection.js |
| sameUnit | 29257 | 12 | — | 0400-history-search-selection.js |
| numbersOf | 29271 | 15 | — | 0400-history-search-selection.js |
| putSum | 29287 | 37 | — | 0400-history-search-selection.js |
| selMore | 29324 | 37 | — | 0400-history-search-selection.js |
| numbersTo | 29362 | 5 | — | 0400-history-search-selection.js |
| copySelected | 29367 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 29379 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 29380 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 29396 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 29405 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 29443 | 12 | — | 0410-memory-keys.js |
| memDecimal | 29457 | 7 | — | 0410-memory-keys.js |
| showMemory | 29464 | 12 | — | 0410-memory-keys.js |
| memOp | 29482 | 19 | memory | 0410-memory-keys.js |
| unitNow | 29502 | 1 | — | 0410-memory-keys.js |
| memRecall | 29511 | 3 | — | 0410-memory-keys.js |
| memAdd | 29516 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_26 | 29591 | 11 | — | 0420-what-is-new.js |
| NEWS_251 | 29602 | 5 | — | 0420-what-is-new.js |
| NEWS_25 | 29607 | 13 | — | 0420-what-is-new.js |
| NEWS_24 | 29622 | 17 | — | 0420-what-is-new.js |
| NEWS_231 | 29640 | 15 | — | 0420-what-is-new.js |
| NEWS_23 | 29655 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 29672 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 29677 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 29694 | 9 | — | 0420-what-is-new.js |
| newsOlder | 29704 | 5 | — | 0420-what-is-new.js |
| CARDS | 29711 | 11 | — | 0420-what-is-new.js |
| tryTextbook | 29723 | 5 | — | 0420-what-is-new.js |
| closeNews | 29730 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 29731 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 29775 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 29798 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 29799 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 29802 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 29813 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 29815 | 4 | — | 0430-display-digits-per-screen.js |
| deviceRegion | 29843 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 29849 | 7 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 29857 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 29862 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 29872 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 29922 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 29924 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 29940 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 29950 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 29960 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 29968 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 29970 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 29991 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 30013 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 30031 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 30040 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 30057 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 30060 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 30066 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 30075 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 30085 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 30096 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 30121 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 30125 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 30132 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 30153 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 30154 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 30168 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 30174 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 30180 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 30195 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 30299 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 30306 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 30334 | 4 | — | 0440-everyday-calculations.js |
| readBox | 30340 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 30349 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 30356 | 4 | — | 0440-everyday-calculations.js |
| monthsOf | 30363 | 1 | — | 0440-everyday-calculations.js |
| decOf | 30369 | 3 | — | 0440-everyday-calculations.js |
| decShown | 30374 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 30379 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 30380 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 30381 | 7 | — | 0440-everyday-calculations.js |
| numBox | 30390 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 30395 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 30406 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 30413 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 30437 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 30440 | 12 | — | 0440-everyday-calculations.js |
| notNumber | 30454 | 1 | — | 0440-everyday-calculations.js |
| oddBox | 30455 | 4 | — | 0440-everyday-calculations.js |
| toolSaved | 30464 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 30495 | 1 | — | 0440-everyday-calculations.js |
| taxRates | 30505 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 30510 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 30513 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 30516 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 30520 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 30531 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 30550 | 262 | — | 0440-everyday-calculations.js |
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
| openUnitPriceTool | 31033 | 83 | — | 0440-everyday-calculations.js |
| splitExact | 31124 | 13 | — | 0440-everyday-calculations.js |
| moneyExamples | 31141 | 4 | — | 0440-everyday-calculations.js |
| amountSaid | 31146 | 6 | — | 0440-everyday-calculations.js |
| openSplitTool | 31152 | 33 | — | 0440-everyday-calculations.js |
| fxOf | 31190 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 31192 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 31194 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 31197 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 31204 | 1 | — | 0440-everyday-calculations.js |
| grown | 31207 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 31212 | 111 | — | 0440-everyday-calculations.js |
| yearLabel | 31326 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 31328 | 34 | — | 0440-everyday-calculations.js |
| investLine | 31368 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 31375 | 1 | — | 0445-everyday-calculations-2.js |
| money | 31377 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 31378 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 31380 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 31380 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 31382 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 31384 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 31387 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 31391 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 31391 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 31393 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 31394 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 31395 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 31397 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 31399 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 31412 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 31416 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 31417 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 31421 | 57 | — | 0445-everyday-calculations-2.js |
| buyParts | 31481 | 8 | — | 0445-everyday-calculations-2.js |
| buyLine | 31489 | 7 | — | 0445-everyday-calculations-2.js |
| buyLines | 31496 | 10 | — | 0445-everyday-calculations-2.js |
| buyPairs | 31511 | 88 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 31600 | 93 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 31699 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 31773 | 49 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 31824 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 31901 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 31945 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 31955 | 58 | — | 0445-everyday-calculations-2.js |
| eraOf | 32017 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 32024 | 1 | — | 0445-everyday-calculations-2.js |
| noYear | 32029 | 4 | — | 0445-everyday-calculations-2.js |
| readAs | 32034 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 32035 | 21 | — | 0445-everyday-calculations-2.js |
| dayNum | 32056 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 32057 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 32058 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 32060 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 32063 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 32064 | 46 | — | 0445-everyday-calculations-2.js |
| parseHM | 32111 | 18 | — | 0445-everyday-calculations-2.js |
| hmText | 32129 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 32133 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 32139 | 6 | — | 0445-everyday-calculations-2.js |
| bareMin | 32147 | 1 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 32148 | 39 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 32196 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 32212 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 32214 | 5 | — | 0460-statistics-1.js |
| statNum | 32220 | 12 | — | 0460-statistics-1.js |
| statNumAll | 32235 | 5 | — | 0460-statistics-1.js |
| statVal | 32244 | 4 | — | 0460-statistics-1.js |
| statPlain | 32256 | 3 | — | 0460-statistics-1.js |
| statTextTo | 32267 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 32279 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 32291 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 32304 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 32311 | 4 | — | 0460-statistics-1.js |
| statMedian | 32321 | 1 | — | 0460-statistics-1.js |
| statSum | 32325 | 5 | — | 0460-statistics-1.js |
| statDevs | 32332 | 4 | — | 0460-statistics-1.js |
| statOne | 32337 | 17 | — | 0460-statistics-1.js |
| allSame | 32357 | 1 | — | 0460-statistics-1.js |
| statLine | 32360 | 17 | — | 0460-statistics-1.js |
| statR2 | 32380 | 9 | — | 0460-statistics-1.js |
| statModels | 32390 | 112 | — | 0460-statistics-1.js |
| NOTE_EX | 32515 | 5 | — | 0460-statistics-1.js |
| noteAmount | 32529 | 1 | — | 0460-statistics-1.js |
| notePut | 32530 | 1 | — | 0460-statistics-1.js |
| noteSum | 32531 | 1 | — | 0460-statistics-1.js |
| cellPut | 32534 | 1 | — | 0460-statistics-1.js |
| cellSum | 32535 | 1 | — | 0460-statistics-1.js |
| noteExpand | 32536 | 21 | — | 0460-statistics-1.js |
| slipKey | 32585 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 32587 | 155 | — | 0460-statistics-1.js |
| importDecode | 32759 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 32777 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 32798 | 7 | — | 0460-statistics-1.js |
| importParse | 32806 | 33 | — | 0460-statistics-1.js |
| importFailText | 32839 | 12 | — | 0460-statistics-1.js |
| messageSheet | 32853 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 32868 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 32944 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 32968 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 32974 | 2 | — | 0460-statistics-1.js |
| noteWord | 32978 | 1 | — | 0460-statistics-1.js |
| noteUses | 32980 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 32994 | 708 | statImport | 0460-statistics-1.js |
| statLgamma | 33707 | 9 | — | 0470-statistics-2.js |
| DISTS | 33717 | 7 | — | 0470-statistics-2.js |
| distCheck | 33726 | 7 | — | 0470-statistics-2.js |
| distPdf | 33734 | 14 | — | 0470-statistics-2.js |
| distMoments | 33769 | 7 | — | 0470-statistics-2.js |
| distRange | 33776 | 8 | — | 0470-statistics-2.js |
| distExpr | 33790 | 14 | — | 0470-statistics-2.js |
| chisqQuantile | 33805 | 12 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 33825 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 33868 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 33896 | 15 | — | 0470-statistics-2.js |
| niceTicks | 33912 | 8 | — | 0470-statistics-2.js |
| tickNum | 33920 | 1 | — | 0470-statistics-2.js |
| binStep | 33924 | 10 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 33935 | 1 | — | 0470-statistics-2.js |
| fitLocked | 33937 | 1 | — | 0470-statistics-2.js |
| statsNow | 33943 | 1 | — | 0470-statistics-2.js |
| statsWith | 33950 | 7 | — | 0470-statistics-2.js |
| statOneDec | 33962 | 20 | — | 0470-statistics-2.js |
| statSqrt | 33985 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 33999 | 753 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 34756 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 34762 | 5 | — | 0470-statistics-2.js |
| unitKind | 34780 | 1 | — | 0470-statistics-2.js |
| convUnits | 34783 | 1 | — | 0470-statistics-2.js |
| unitShort | 34785 | 1 | — | 0470-statistics-2.js |
| unitName | 34787 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 34789 | 1 | — | 0470-statistics-2.js |
| unitKindName | 34790 | 1 | — | 0470-statistics-2.js |
| unitGroup | 34792 | 1 | — | 0470-statistics-2.js |
| unitBeside | 34794 | 4 | — | 0470-statistics-2.js |
| plainText | 34804 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 34806 | 6 | — | 0470-statistics-2.js |
| currencySign | 34813 | 6 | — | 0470-statistics-2.js |
| currencyOtherSigns | 34820 | 5 | — | 0470-statistics-2.js |
| unitFlag | 34826 | 1 | — | 0470-statistics-2.js |
| usualUnits | 34828 | 2 | — | 0470-statistics-2.js |
| lastUnits | 34831 | 1 | — | 0470-statistics-2.js |
| unitParts | 34833 | 13 | — | 0470-statistics-2.js |
| unitWords | 34847 | 1 | — | 0470-statistics-2.js |
| unitFind | 34849 | 21 | — | 0470-statistics-2.js |
| pickUnit | 34871 | 33 | — | 0470-statistics-2.js |
| openConverter | 34906 | 5 | — | 0470-statistics-2.js |
| convertPane | 34918 | 6 | — | 0470-statistics-2.js |
| buildConverter | 34925 | 260 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolMatches | 35389 | 7 | — | 0480-tools-1.js |
| toolTexts | 35401 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 35414 | 1 | — | 0480-tools-1.js |
| loadIT0 | 35423 | 4 | — | 0480-tools-1.js |
| toolMoment | 35432 | 1 | — | 0480-tools-1.js |
| toolCopy | 35433 | 1 | — | 0480-tools-1.js |
| toolKeep | 35434 | 1 | — | 0480-tools-1.js |
| toolMemo | 35436 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 35437 | 1 | — | 0480-tools-1.js |
| itApi | 35438 | 8 | — | 0480-tools-1.js |
| loadCAD | 35447 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 35453 | 4 | — | 0480-tools-1.js |
| cadApi | 35457 | 12 | — | 0480-tools-1.js |
| openCAD | 35469 | 4 | — | 0480-tools-1.js |
| pickCad | 35475 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 35500 | 8 | — | 0480-tools-1.js |
| cadArrived | 35508 | 26 | — | 0480-tools-1.js |
| loadAR | 35535 | 1 | — | 0480-tools-1.js |
| loadAR0 | 35538 | 4 | — | 0480-tools-1.js |
| arApi | 35544 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 35551 | 3 | — | 0480-tools-1.js |
| loadTech | 35557 | 4 | — | 0480-tools-1.js |
| jsonOf | 35561 | 1 | — | 0480-tools-1.js |
| techApi | 35562 | 23 | — | 0480-tools-1.js |
| openTech | 35585 | 3 | — | 0480-tools-1.js |
| openToolLine | 35589 | 1 | — | 0480-tools-1.js |
| itKindOf | 35594 | 17 | — | 0480-tools-1.js |
| itWork | 35611 | 4 | — | 0480-tools-1.js |
| itPreview | 35616 | 8 | — | 0480-tools-1.js |
| itCommit | 35625 | 13 | — | 0480-tools-1.js |
| updateItBand | 35641 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 35657 | 3 | — | 0480-tools-1.js |
| useTool | 35660 | 12 | — | 0480-tools-1.js |
| toolRow | 35672 | 5 | — | 0480-tools-1.js |
| openTools | 35678 | 61 | — | 0480-tools-1.js |
| PH_CATS | 35748 | 2 | — | 0480-tools-1.js |
| PV | 35751 | 23 | — | 0480-tools-1.js |
| PHYS | 35776 | 146 | — | 0480-tools-1.js |
| typedSig | 35924 | 8 | — | 0480-tools-1.js |
| sigRound | 35936 | 17 | — | 0480-tools-1.js |
| unitShow | 35954 | 1 | — | 0480-tools-1.js |
| supNum | 35955 | 1 | — | 0480-tools-1.js |
| unitDim | 35958 | 8 | — | 0480-tools-1.js |
| closedExpr | 35969 | 1 | — | 0480-tools-1.js |
| physValue | 35970 | 16 | — | 0480-tools-1.js |
| physParse | 35987 | 6 | — | 0480-tools-1.js |
| physAsk | 36006 | 1 | — | 0480-tools-1.js |
| physGate | 36008 | 25 | — | 0480-tools-1.js |
| physSolve | 36033 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 36085 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 36282 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 36283 | 1 | — | 0480-tools-1.js |
| prRng | 36286 | 5 | — | 0480-tools-1.js |
| prGcd | 36291 | 1 | — | 0480-tools-1.js |
| prQ | 36292 | 1 | — | 0480-tools-1.js |
| prQtext | 36293 | 1 | — | 0480-tools-1.js |
| prPoly | 36296 | 9 | — | 0480-tools-1.js |
| prMake | 36306 | 75 | — | 0480-tools-1.js |
| prSteps | 36382 | 1 | — | 0480-tools-1.js |
| prAsk | 36383 | 6 | — | 0480-tools-1.js |
| prAnswer | 36390 | 8 | — | 0480-tools-1.js |
| prParts | 36399 | 7 | — | 0480-tools-1.js |
| prJudge | 36407 | 23 | — | 0480-tools-1.js |
| prHint | 36431 | 11 | — | 0480-tools-1.js |
| prRedo | 36442 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 36443 | 1 | — | 0480-tools-1.js |
| prRedoDel | 36444 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 36448 | 2 | — | 0480-tools-1.js |
| prIsIT | 36450 | 1 | — | 0480-tools-1.js |
| prSub | 36451 | 1 | — | 0480-tools-1.js |
| prGroup4 | 36452 | 1 | — | 0480-tools-1.js |
| prMakeIT | 36453 | 76 | — | 0480-tools-1.js |
| prAskIT | 36529 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 36555 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 36567 | 18 | — | 0480-tools-1.js |
| prHintIT | 36586 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 36614 | 32 | — | 0480-tools-1.js |
| itGoName | 36762 | 6 | — | 0490-tools-2.js |
| itGo | 36768 | 4 | — | 0490-tools-2.js |
| itIndexInto | 36773 | 23 | — | 0490-tools-2.js |
| openITIndex | 36796 | 12 | — | 0490-tools-2.js |
| prPrintPage | 36810 | 13 | — | 0490-tools-2.js |
| prPrint | 36823 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 36833 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 36943 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 37027 | 1 | — | 0490-tools-2.js |
| cardOf | 37036 | 1 | — | 0490-tools-2.js |
| levelName | 37037 | 1 | — | 0490-tools-2.js |
| openLearn | 37038 | 31 | — | 0490-tools-2.js |
| cardGraph | 37070 | 37 | — | 0490-tools-2.js |
| cardExample | 37111 | 18 | — | 0490-tools-2.js |
| cardSection | 37129 | 1 | — | 0490-tools-2.js |
| symLearned | 37146 | 1 | — | 0490-tools-2.js |
| symDictInto | 37147 | 25 | — | 0490-tools-2.js |
| symExample | 37176 | 7 | — | 0490-tools-2.js |
| symSlider | 37184 | 28 | — | 0490-tools-2.js |
| openSymCard | 37213 | 25 | — | 0490-tools-2.js |
| openSymPractice | 37240 | 33 | — | 0490-tools-2.js |
| openCard | 37274 | 35 | — | 0490-tools-2.js |
| autoArgs | 37310 | 1 | — | 0490-tools-2.js |
| openAutoCard | 37311 | 28 | — | 0490-tools-2.js |
| keyWhere | 37343 | 8 | — | 0490-tools-2.js |
| howShown | 37351 | 1 | — | 0490-tools-2.js |
| howGo | 37352 | 1 | — | 0490-tools-2.js |
| howRow | 37353 | 9 | — | 0490-tools-2.js |
| cardForLine | 37363 | 24 | — | 0490-tools-2.js |
| cardKeys | 37388 | 1 | — | 0490-tools-2.js |
| cardHow | 37393 | 7 | — | 0490-tools-2.js |
| lsE | 37401 | 1 | — | 0490-tools-2.js |
| lsS | 37402 | 1 | — | 0490-tools-2.js |
| ownText | 37404 | 1 | — | 0490-tools-2.js |
| lessonFill | 37415 | 10 | — | 0490-tools-2.js |
| prHow | 37427 | 1 | — | 0490-tools-2.js |
| unitSheet | 37430 | 10 | — | 0490-tools-2.js |
| newestLine | 37443 | 1 | — | 0490-tools-2.js |
| openToolId | 37444 | 1 | — | 0490-tools-2.js |
| open3dTry | 37446 | 7 | — | 0490-tools-2.js |
| needLine | 37453 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 37454 | 36 | — | 0490-tools-2.js |
| openAppCard | 37490 | 9 | — | 0490-tools-2.js |
| ownFormulas | 37509 | 4 | — | 0490-tools-2.js |
| openAreaTool | 37514 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 37522 | 7 | — | 0490-tools-2.js |
| TYPED_FORMS | 37532 | 22 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 37566 | 8 | — | 0500-lists.js |
| openLists | 37574 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 37598 | 2 | — | 0510-result-actions.js |
| copyActs | 37600 | 1 | — | 0510-result-actions.js |
| valueSheet | 37601 | 6 | — | 0510-result-actions.js |
| resultSheet | 37615 | 11 | — | 0510-result-actions.js |
| shownToEngine | 37628 | 7 | — | 0510-result-actions.js |
| keepResult | 37643 | 8 | — | 0510-result-actions.js |
| keepResultLine | 37653 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| settingsSearch | 37839 | 24 | — | 0520-settings.js |
| openSettings | 37863 | 209 | S, lastSaved | 0520-settings.js |
| settingsChanged | 38072 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 38114 | 1 | — | 0520-settings.js |
| updateChips | 38115 | 12 | — | 0520-settings.js |
| fitBar | 38135 | 6 | — | 0520-settings.js |
| fitEntry | 38161 | 33 | — | 0520-settings.js |
| fieldInSight | 38196 | 6 | — | 0520-settings.js |
| setPrecisionNow | 38206 | 10 | — | 0520-settings.js |
| precisionOther | 38217 | 6 | — | 0520-settings.js |
| cycle | 38223 | 7 | — | 0520-settings.js |
| quickNow | 38234 | 1 | — | 0520-settings.js |
| quickSheet | 38235 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 38257 | 6 | — | 0520-settings.js |
| saveSettings | 38268 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 38286 | 5 | — | 0530-about.js |
| shareApp | 38292 | 6 | — | 0530-about.js |
| sendFeedback | 38300 | 9 | — | 0530-about.js |
| openAbout | 38309 | 53 | — | 0530-about.js |
| loadLicenses | 38363 | 10 | — | 0530-about.js |
| openLicenses | 38373 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 38402 | 1 | — | 0540-pro.js |
| proPrompt | 38408 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 38445 | 5 | — | 0540-pro.js |
| openTerms | 38453 | 1 | — | 0540-pro.js |
| cautionLine | 38459 | 4 | — | 0540-pro.js |
| joinSentences | 38464 | 4 | — | 0540-pro.js |
| PRO_FIXED | 38469 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 38481 | 1 | — | 0540-pro.js |
| PRO_LINE | 38483 | 24 | — | 0540-pro.js |
| PRO_INFO | 38508 | 32 | — | 0540-pro.js |
| proFeatures | 38544 | 7 | — | 0540-pro.js |
| proIco | 38574 | 6 | — | 0540-pro.js |
| freeFeatures | 38581 | 6 | — | 0540-pro.js |
| openPro | 38587 | 7 | — | 0540-pro.js |
| proStrip | 38598 | 18 | — | 0540-pro.js |
| fillPro | 38616 | 78 | — | 0540-pro.js |
| buyPro | 38694 | 4 | — | 0540-pro.js |
| restorePro | 38698 | 5 | — | 0540-pro.js |
| proChanged | 38704 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 38720 | 30 | — | 0550-export.js |
| plainNumber | 38755 | 4 | — | 0550-export.js |
| clearHistImport | 38767 | 4 | histImport | 0550-export.js |
| importHistory | 38771 | 6 | histImport | 0550-export.js |
| csvContext | 38792 | 6 | — | 0550-export.js |
| readContext | 38798 | 13 | — | 0550-export.js |
| mapSnapshot | 38811 | 1 | — | 0550-export.js |
| fitFormOk | 38816 | 1 | — | 0550-export.js |
| histArith | 38817 | 1 | — | 0550-export.js |
| histValueOk | 38818 | 1 | — | 0550-export.js |
| saysExact | 38821 | 1 | — | 0550-export.js |
| keptValueOk | 38822 | 1 | — | 0550-export.js |
| histDec | 38830 | 1 | — | 0550-export.js |
| histValueCell | 38849 | 1 | — | 0550-export.js |
| histSolFits | 38852 | 9 | — | 0550-export.js |
| histValueFits | 38864 | 21 | — | 0550-export.js |
| histToolFromFile | 38889 | 15 | — | 0550-export.js |
| exprForm | 38908 | 1 | — | 0550-export.js |
| histKeyExpr | 38909 | 1 | — | 0550-export.js |
| histFromComma | 38911 | 7 | — | 0550-export.js |
| histFromFile | 38922 | 6 | — | 0550-export.js |
| histExprFromFile | 38931 | 4 | — | 0550-export.js |
| histMinute | 38937 | 1 | — | 0550-export.js |
| histFileSame | 38950 | 23 | — | 0550-export.js |
| histAnswerKey | 38976 | 6 | — | 0550-export.js |
| histSameLine | 38985 | 2 | — | 0550-export.js |
| renumberRead | 38991 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 39006 | 6 | — | 0550-export.js |
| parseHistoryFile | 39013 | 102 | — | 0550-export.js |
| histCsvKey | 39141 | 1 | — | 0550-export.js |
| readHistoryFile | 39150 | 85 | histPinned | 0550-export.js |
| historyFileText | 39239 | 1 | — | 0550-export.js |
| exportHistory | 39242 | 18 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 39266 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 39271 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 39279 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 39289 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 39295 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 39304 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 39322 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 39352 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 39375 | 7 | — | 0560-quick-ways-into-the.js |
| saveText | 39387 | 11 | savingWhat | 0560-quick-ways-into-the.js |
| fileSaved | 39398 | 15 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 39439 | 7 | — | 0570-back-pause.js |
| resetKeys | 39450 | 5 | — | 0570-back-pause.js |
| resetSheet | 39455 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 39480 | 12 | — | 0570-back-pause.js |
| undoReady | 39494 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 39498 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 39500 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 39503 | 7 | — | 0570-back-pause.js |
| resetAll | 39510 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 39540 | 5 | — | 0570-back-pause.js |
| putBackDefs | 39549 | 23 | — | 0570-back-pause.js |
| defsOf | 39572 | 1 | — | 0570-back-pause.js |
| namesGone | 39574 | 10 | — | 0570-back-pause.js |
| putBackLater | 39587 | 7 | — | 0570-back-pause.js |
| lostSheet | 39596 | 10 | — | 0570-back-pause.js |
| resetUndo | 39606 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 39667 | 7 | — | 0570-back-pause.js |
| backupPartOf | 39676 | 4 | — | 0570-back-pause.js |
| plainObj | 39680 | 1 | — | 0570-back-pause.js |
| keptInner | 39682 | 1 | — | 0570-back-pause.js |
| nameOk | 39684 | 1 | — | 0570-back-pause.js |
| textOk | 39685 | 1 | — | 0570-back-pause.js |
| defVarOk | 39686 | 1 | — | 0570-back-pause.js |
| defFuncOk | 39687 | 1 | — | 0570-back-pause.js |
| symIdsOk | 39690 | 2 | — | 0570-back-pause.js |
| backupValue | 39693 | 57 | — | 0570-back-pause.js |
| backupCheck | 39753 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 39802 | 4 | — | 0570-back-pause.js |
| utf8Size | 39827 | 10 | — | 0570-back-pause.js |
| megabytes | 39837 | 1 | — | 0570-back-pause.js |
| groupedInt | 39838 | 1 | — | 0570-back-pause.js |
| backupOver | 39840 | 35 | — | 0570-back-pause.js |
| backupData | 39876 | 24 | — | 0570-back-pause.js |
| backupExport | 39900 | 31 | — | 0570-back-pause.js |
| backupSaved | 39932 | 12 | — | 0570-back-pause.js |
| backupImportPick | 39946 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 39964 | 13 | — | 0570-back-pause.js |
| backupArrived | 39978 | 7 | — | 0570-back-pause.js |
| backupSheet | 39986 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 40016 | 1 | — | 0570-back-pause.js |
| defineEach | 40018 | 13 | — | 0570-back-pause.js |
| backupApply | 40031 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 40082 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 40083 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 40116 | 3 | — | 0580-boot.js |
| activeSkin | 40119 | 1 | — | 0580-boot.js |
| skinFace | 40121 | 6 | — | 0580-boot.js |
| openSettingAt | 40128 | 8 | — | 0580-boot.js |
| openThemes | 40137 | 5 | — | 0580-boot.js |
| closeSkinTip | 40147 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 40148 | 21 | skinTip | 0580-boot.js |
| tellBars | 40172 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 40182 | 7 | — | 0580-boot.js |
| addKeyHint | 40190 | 4 | — | 0580-boot.js |
| syncKeyHints | 40194 | 6 | — | 0580-boot.js |
| fitKeyHints | 40202 | 13 | — | 0580-boot.js |
| applyTheme | 40216 | 26 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 40250 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 40276 | 18 | — | 0580-boot.js |
| chooseLanguage | 40297 | 5 | — | 0580-boot.js |
| langAutoLabel | 40303 | 5 | — | 0580-boot.js |
| langAutoNote | 40308 | 1 | — | 0580-boot.js |
| setLanguage | 40309 | 27 | — | 0580-boot.js |
| laterScript | 40365 | 23 | — | 0580-boot.js |
| holdTaps | 40390 | 18 | — | 0580-boot.js |
| readKatex | 40409 | 19 | — | 0580-boot.js |
| wordsMoved | 40432 | 7 | — | 0580-boot.js |
| afterStart | 40439 | 1 | — | 0580-boot.js |
| boot | 40440 | 38 | — | 0580-boot.js |
| startEngine | 40480 | 1 | engineTry | 0580-boot.js |
| tryEngine | 40482 | 47 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
| bootInTwo | 40529 | 7 | — | 0580-boot.js |
