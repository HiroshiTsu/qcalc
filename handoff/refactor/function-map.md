# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 40,450、ページの関数の一番上の関数 1,855、共有の変数（let）119。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 25261 | 788 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 33887 | 753 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 32882 | 708 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 26704 | 537 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 6038 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 34813 | 260 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| simpleTool | 30463 | 257 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| modelOverlay | 25005 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 28171 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| openPlot | 15272 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openProfileTool | 27377 | 211 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| openSettings | 37751 | 209 | settings | 0520-settings.js |
| curveSolidShape | 18710 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidPaint | 24090 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 10048 | 190 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 21394 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 35973 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 23083 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 22166 | 172 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18933 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 12602 | 162 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| liquidMesh | 23882 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 32475 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 28618 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 19497 | 147 | volume (3D graph) | 0260-volume.js |
| PHYS | 35664 | 146 | tools | 0480-tools-1.js |
| revShells | 18189 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 18453 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5336 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 16001 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12773 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| editTarget | 2963 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| histPinned | 1975 | 7 | 9 | addToolLine, commitWork, keepResultLine, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| histNo | 1796 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11792 | 39 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1982 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2496 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 28799 | 5 | 3 | autoUpdateRates, openRates, tryEngine |
| olderLeft | 9166 | 4 | 3 | commitWork, drawOlder, renderHistory |
| selLast | 28942 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 32754 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1979 | 65 | 2 | keepLine, releaseKept |
| histSel | 1956 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1984 | 8 | 2 | liveCell, liveCellOff |
| page | 2260 | 8 | 2 | setPage, settingsChanged |
| sugData | 13980 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1958 | 5 | 2 | memAdd, memOp |
| backupTip | 39969 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1956 | 4 | 2 | closeNews, showNews |
| fromBand | 1985 | 4 | 2 | hideFromBand, showFromBand |
| committing | 5960 | 4 | 2 | commit, commitWork |
| stopping | 5960 | 4 | 2 | commit, commitWork |
| ansLater | 599 | 3 | 2 | ansAgain, ansBack |
| skinTip | 40034 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 352 | 2 | 2 | hideToast, toast |
| liveComposing | 1984 | 2 | 2 | liveCell, liveCellOff |
| refitT | 984 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 1070 | 1 | 2 | openSettings, saveSettings |
| previewAgain | 3777 | 1 | 2 | runPreview, stopPreview |
| commitWaiting | 5960 | 1 | 2 | commitWork, tryEngine |
| nextOpts | 13287 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13980 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 38652 | 1 | 2 | clearHistImport, importHistory |
| savingWhat | 39274 | 1 | 2 | fileSaved, saveText |
| S | 1033 | 80 | 1 | openSettings |
| NF | 1102 | 46 | 1 | applyNumFmt |
| commaMode | 1102 | 32 | 1 | applyNumFmt |
| engineReady | 3777 | 13 | 1 | tryEngine |
| ansNos | 1814 | 10 | 1 | setAnsNos |
| PRO | 1354 | 6 | 1 | proChanged |
| dualKeys | 2496 | 6 | 1 | applyDualKeys |
| rpnKeys | 2449 | 5 | 1 | buildKeypad |
| digitsSeen | 29872 | 4 | 1 | digitsMark |
| histQuery | 1956 | 3 | 1 | closeHistSearch |
| liveRes | 1983 | 3 | 1 | showPreview |
| histReveal | 1988 | 3 | 1 | revealHistLine |
| histTouching | 1998 | 3 | 1 | histTouchEnd |
| pinch | 2109 | 3 | 1 | bindPinch |
| engineName | 38164 | 3 | 1 | tryEngine |
| ansFromPage | 609 | 2 | 1 | setAnsFromPage |
| progEl | 2610 | 2 | 1 | progBand |
| rpnEl | 2810 | 2 | 1 | rpnPaint |
| previewTimer | 3777 | 2 | 1 | exprChanged |
| busyTimer | 5960 | 2 | 1 | commitWork |
| flashTimer | 6331 | 2 | 1 | flashRecorded |
| iRad | 16416 | 2 | 1 | computeCurveSolid |
| engineError | 38164 | 2 | 1 | tryEngine |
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
| fadeSel | 9406 | 1 | — | 0120-giac-3.js |
| fadesIn | 9407 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 9420 | 9 | — | 0120-giac-3.js |
| bindLongPress | 9433 | 27 | — | 0120-giac-3.js |
| placeNumbers | 9467 | 16 | numQ | 0120-giac-3.js |
| lineFsMax | 9489 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9490 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9498 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9533 | 1 | — | 0120-giac-3.js |
| historyMenu | 9534 | 93 | — | 0120-giac-3.js |
| functionOfX | 9629 | 8 | — | 0130-next-steps-and-details-1.js |
| outerParens | 9638 | 5 | — | 0130-next-steps-and-details-1.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9653 | 59 | — | 0130-next-steps-and-details-1.js |
| percentStep | 9712 | 5 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9719 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9729 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9741 | 15 | — | 0130-next-steps-and-details-1.js |
| runStep | 9756 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9761 | 12 | — | 0130-next-steps-and-details-1.js |
| formSays | 9774 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9776 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9789 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9792 | 14 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9813 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9819 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9820 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9827 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9857 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9858 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9862 | 19 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9881 | 110 | — | 0130-next-steps-and-details-1.js |
| detailRows | 10000 | 41 | — | 0130-next-steps-and-details-1.js |
| openWhole | 10048 | 190 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 10238 | 64 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 10303 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 10338 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 10359 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 11473 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11487 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11490 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11496 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11497 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11514 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11518 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11519 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11531 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11541 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11603 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11643 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11776 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11813 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11820 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11821 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11833 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11834 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11835 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11836 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11842 | 29 | histEdit | 0150-a-line-of-the.js |
| backToDraft | 11871 | 1 | — | 0150-a-line-of-the.js |
| markEditing | 11878 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11890 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11899 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11915 | 47 | — | 0150-a-line-of-the.js |
| liveCell | 11969 | 40 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 12010 | 7 | — | 0150-a-line-of-the.js |
| caretX | 12019 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 12028 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 12037 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 12047 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 12063 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 12071 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 12077 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 12093 | 1 | — | 0150-a-line-of-the.js |
| endHistEdit | 12097 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 12109 | 1 | — | 0150-a-line-of-the.js |
| escRe | 12110 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 12112 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 12115 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 12121 | 12 | — | 0150-a-line-of-the.js |
| mayHide | 12137 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 12138 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 12140 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 12147 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 12168 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 12179 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 12190 | 19 | — | 0150-a-line-of-the.js |
| ownAns | 12213 | 9 | — | 0150-a-line-of-the.js |
| heldFor | 12223 | 6 | — | 0150-a-line-of-the.js |
| memValue | 12233 | 6 | — | 0150-a-line-of-the.js |
| memPut | 12240 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 12248 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 12249 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 12298 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 12302 | 12 | — | 0150-a-line-of-the.js |
| recalcNamed | 12314 | 45 | — | 0150-a-line-of-the.js |
| spreadAsked | 12368 | 7 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 12380 | 14 | — | 0150-a-line-of-the.js |
| defAbove | 12398 | 1 | — | 0150-a-line-of-the.js |
| namesOf | 12399 | 1 | — | 0150-a-line-of-the.js |
| usedInDef | 12400 | 1 | — | 0150-a-line-of-the.js |
| namesPast | 12400 | 1 | — | 0150-a-line-of-the.js |
| nameGone | 12400 | 1 | — | 0150-a-line-of-the.js |
| ownNames | 12404 | 11 | — | 0150-a-line-of-the.js |
| staleNote | 12415 | 1 | — | 0150-a-line-of-the.js |
| goneMessage | 12416 | 1 | — | 0150-a-line-of-the.js |
| giveLine | 12422 | 16 | — | 0150-a-line-of-the.js |
| giveNames | 12439 | 6 | — | 0150-a-line-of-the.js |
| namesBack | 12446 | 7 | — | 0150-a-line-of-the.js |
| editDependents | 12457 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 12465 | 25 | — | 0150-a-line-of-the.js |
| isAnsNow | 12493 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 12495 | 14 | — | 0150-a-line-of-the.js |
| redrawEntries | 12509 | 11 | — | 0150-a-line-of-the.js |
| revealHistLine | 12524 | 32 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12557 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12571 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12578 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12579 | 13 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12597 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12602 | 162 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12765 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12776 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12794 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12803 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12824 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12830 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12851 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12857 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12867 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12882 | 25 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12915 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12920 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12959 | 12 | — | 0150-a-line-of-the.js |
| sheetName | 12987 | 4 | — | 0150-a-line-of-the.js |
| layers | 12991 | 18 | — | 0150-a-line-of-the.js |
| panel | 13011 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 13056 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 13131 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 13162 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 13179 | 50 | — | 0150-a-line-of-the.js |
| openRates | 13230 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 13260 | 21 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 13288 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 13293 | 14 | — | 0160-examples.js |
| runStarter | 13307 | 6 | nextOpts | 0160-examples.js |
| inRadians | 13317 | 1 | — | 0160-examples.js |
| useExample | 13459 | 4 | — | 0160-examples.js |
| openExamples | 13463 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 13499 | 8 | — | 0170-catalogs.js |
| readCatalog | 13522 | 37 | — | 0170-catalogs.js |
| addPrefixed | 13592 | 8 | — | 0170-catalogs.js |
| addCurrencies | 13600 | 7 | — | 0170-catalogs.js |
| catName | 13648 | 1 | — | 0170-catalogs.js |
| openCatalog | 13818 | 67 | — | 0170-catalogs.js |
| localName | 13890 | 8 | — | 0170-catalogs.js |
| catalogRow | 13898 | 41 | — | 0170-catalogs.js |
| syntaxArgs | 13940 | 6 | — | 0170-catalogs.js |
| argSep | 13948 | 1 | — | 0170-catalogs.js |
| syntaxText | 13949 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13960 | 4 | — | 0170-catalogs.js |
| useItem | 13964 | 5 | — | 0170-catalogs.js |
| unitText | 14007 | 5 | — | 0170-catalogs.js |
| loadSugData | 14012 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 14019 | 26 | sugData | 0170-catalogs.js |
| sugContext | 14047 | 16 | — | 0170-catalogs.js |
| lookupUnit | 14063 | 15 | — | 0170-catalogs.js |
| unitsIn | 14080 | 14 | — | 0170-catalogs.js |
| unitNote | 14094 | 1 | — | 0170-catalogs.js |
| conversionChips | 14157 | 13 | — | 0170-catalogs.js |
| nameChips | 14172 | 40 | — | 0170-catalogs.js |
| ownChips | 14213 | 7 | — | 0170-catalogs.js |
| unitCategory | 14221 | 4 | — | 0170-catalogs.js |
| showSuggest | 14225 | 11 | — | 0170-catalogs.js |
| applySuggest | 14237 | 21 | — | 0170-catalogs.js |
| ARG_WORDS | 14263 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 14305 | 62 | — | 0170-catalogs.js |
| argContext | 14373 | 18 | — | 0170-catalogs.js |
| updateArgHint | 14391 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 14428 | 19 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 14462 | 1 | — | 0180-plot.js |
| topParts | 14464 | 12 | — | 0180-plot.js |
| topEquals | 14477 | 9 | — | 0180-plot.js |
| polarText | 14487 | 1 | — | 0180-plot.js |
| lineItems | 14489 | 28 | — | 0180-plot.js |
| equal2dKey | 14521 | 1 | — | 0180-plot.js |
| equal2dFor | 14522 | 9 | — | 0180-plot.js |
| plotItems | 14531 | 7 | — | 0180-plot.js |
| itemDefines | 14541 | 1 | — | 0180-plot.js |
| boxKind | 14556 | 1 | — | 0180-plot.js |
| tRange | 14558 | 1 | — | 0180-plot.js |
| sampleCurve | 14560 | 28 | — | 0180-plot.js |
| marchCells | 14590 | 48 | — | 0180-plot.js |
| gridAxis | 14638 | 1 | — | 0180-plot.js |
| computeImplicit | 14640 | 50 | — | 0180-plot.js |
| implicitWindow | 14691 | 8 | — | 0180-plot.js |
| shownExpr | 14702 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14714 | 1 | — | 0190-sliders.js |
| fkLetters | 14717 | 4 | — | 0190-sliders.js |
| sliderLetters | 14721 | 10 | — | 0190-sliders.js |
| withSliders | 14732 | 4 | — | 0190-sliders.js |
| sliderOf | 14739 | 9 | — | 0190-sliders.js |
| sliderSet | 14748 | 5 | — | 0190-sliders.js |
| sliderValues | 14753 | 5 | — | 0190-sliders.js |
| sliderShown | 14758 | 1 | — | 0190-sliders.js |
| sliderBox | 14761 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14889 | 22 | — | 0190-sliders.js |
| sliderGif | 14913 | 39 | — | 0190-sliders.js |
| frameWithBand | 14953 | 12 | — | 0190-sliders.js |
| closedCurve | 14967 | 6 | — | 0190-sliders.js |
| selfCrossings | 14979 | 35 | — | 0190-sliders.js |
| crossesItself | 15014 | 40 | — | 0190-sliders.js |
| polarCover | 15063 | 42 | — | 0190-sliders.js |
| overlapShare | 15105 | 38 | — | 0190-sliders.js |
| polarAreaParts | 15145 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 15176 | 1 | — | 0190-sliders.js |
| curveValue | 15177 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 15198 | 23 | — | 0190-sliders.js |
| computeCurves | 15221 | 12 | — | 0190-sliders.js |
| curvesBox | 15234 | 8 | — | 0190-sliders.js |
| drawCurves | 15242 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 15262 | 10 | — | 0190-sliders.js |
| openPlot | 15272 | 213 | — | 0190-sliders.js |
| openPlotWith | 15493 | 30 | — | 0190-sliders.js |
| askEngine | 15528 | 4 | — | 0190-sliders.js |
| askNumber | 15537 | 4 | — | 0190-sliders.js |
| askText | 15543 | 1 | — | 0190-sliders.js |
| withoutC | 15547 | 8 | — | 0190-sliders.js |
| applyPending | 15556 | 45 | — | 0190-sliders.js |
| compute | 15615 | 100 | — | 0190-sliders.js |
| autoView | 15715 | 58 | — | 0190-sliders.js |
| ctlRoom | 15774 | 4 | — | 0190-sliders.js |
| withoutRoom | 15779 | 5 | — | 0190-sliders.js |
| gifRoom | 15785 | 5 | — | 0190-sliders.js |
| niceStep | 15790 | 6 | — | 0190-sliders.js |
| fmt | 15797 | 7 | — | 0190-sliders.js |
| gridValues | 15806 | 8 | — | 0190-sliders.js |
| viewOk | 15815 | 4 | — | 0190-sliders.js |
| draw | 15819 | 108 | — | 0190-sliders.js |
| gripX | 15929 | 1 | — | 0190-sliders.js |
| drawAreaEdges | 15930 | 28 | — | 0190-sliders.js |
| shortValue | 15960 | 10 | — | 0190-sliders.js |
| zoom | 15970 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 16001 | 134 | — | 0190-sliders.js |
| showPoint | 16135 | 22 | — | 0190-sliders.js |
| setItems | 16158 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 16190 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 16238 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 16239 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 16244 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 16263 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 16267 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 16268 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 16283 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 16312 | 10 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 16326 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 16351 | 53 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 16414 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 16419 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 16420 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 16422 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 16426 | 10 | — | 0210-integrals-for-lengths-areas.js |
| arcText | 16438 | 13 | — | 0210-integrals-for-lengths-areas.js |
| symText | 16452 | 5 | — | 0210-integrals-for-lengths-areas.js |
| surfaceText | 16458 | 4 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 16467 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 16493 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 16511 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 16535 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 16547 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 16556 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 16559 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 16561 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 16569 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 16589 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 16612 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 16620 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 16622 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 16636 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 16662 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 16664 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 16670 | 15 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16692 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16694 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16714 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16737 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16743 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16751 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16773 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16804 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16810 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16820 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16852 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16872 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16874 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16884 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16902 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16910 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16919 | 27 | — | 0220-only-where-the-functions.js |
| intersectParts | 16949 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16961 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16974 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16976 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16981 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16987 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16988 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16990 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16991 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16998 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 17008 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 17016 | 51 | — | 0220-only-where-the-functions.js |
| cuspsOf | 17068 | 19 | — | 0220-only-where-the-functions.js |
| arcByValues | 17089 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 17094 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 17102 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 17117 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 17149 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 17218 | 65 | — | 0230-area.js |
| syncAreaBox | 17284 | 8 | — | 0230-area.js |
| setAreaOpen | 17294 | 11 | — | 0230-area.js |
| revToggled | 17307 | 11 | — | 0230-area.js |
| revFailed | 17326 | 6 | — | 0230-area.js |
| revLit | 17332 | 1 | — | 0230-area.js |
| revTo3d | 17333 | 25 | — | 0230-area.js |
| revHint | 17360 | 13 | — | 0230-area.js |
| revReady | 17375 | 7 | — | 0230-area.js |
| buildShapes | 17386 | 27 | — | 0230-area.js |
| buildShapes2d | 17413 | 1 | — | 0230-area.js |
| drawShape2d | 17416 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 17428 | 23 | — | 0230-area.js |
| areaG | 17451 | 1 | — | 0230-area.js |
| areaTyped | 17455 | 1 | — | 0230-area.js |
| areaPairChanged | 17456 | 69 | — | 0230-area.js |
| areaEdgeMoved | 17528 | 16 | — | 0230-area.js |
| findCrossings | 17548 | 52 | — | 0230-area.js |
| crossingsOver | 17603 | 12 | — | 0230-area.js |
| placeDigits | 17618 | 1 | — | 0230-area.js |
| short | 17619 | 1 | — | 0230-area.js |
| splitRoots | 17621 | 8 | — | 0230-area.js |
| computeArea | 17632 | 12 | — | 0230-area.js |
| areaNotDrawn | 17645 | 10 | — | 0230-area.js |
| areaKey | 17656 | 4 | — | 0230-area.js |
| showAreaMode | 17660 | 7 | — | 0230-area.js |
| setAreaMode | 17667 | 11 | — | 0230-area.js |
| revealArea | 17679 | 9 | — | 0230-area.js |
| computeAreaOnly | 17689 | 95 | — | 0230-area.js |
| seriesY | 17786 | 11 | — | 0230-area.js |
| drawArea | 17797 | 88 | — | 0230-area.js |
| fmtK | 17886 | 5 | — | 0230-area.js |
| revState | 17892 | 4 | — | 0230-area.js |
| revUndoable | 17896 | 12 | — | 0230-area.js |
| revRestore | 17908 | 7 | — | 0230-area.js |
| revOpen | 17916 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17935 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17936 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17938 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17943 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17955 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17958 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17971 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17986 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 18035 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 18042 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 18049 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 18060 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 18083 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 18104 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 18118 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 18128 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 18132 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 18187 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 18189 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 18335 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 18362 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 18453 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 18599 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 18631 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 18644 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 18660 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 18661 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 18663 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 18675 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 18688 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 18695 | 4 | — | 0240-solids-of-revolution.js |
| radText | 18699 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18710 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18916 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18933 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 19099 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 19117 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 19120 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 19144 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 19164 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 19171 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 19196 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 19209 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 19275 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 19388 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 19423 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 19436 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 19466 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 19488 | 1 | — | 0260-volume.js |
| shapeTo3d | 19490 | 7 | — | 0260-volume.js |
| buildVolume3d | 19497 | 147 | — | 0260-volume.js |
| volumeAuto | 19646 | 10 | — | 0260-volume.js |
| volumeAndSurface | 19658 | 7 | — | 0260-volume.js |
| drawSphere | 19667 | 26 | — | 0260-volume.js |
| clearVolume | 19694 | 8 | — | 0260-volume.js |
| setVolumeShade | 19704 | 15 | — | 0260-volume.js |
| solidNow | 19727 | 7 | — | 0260-volume.js |
| showSolidValues | 19734 | 17 | — | 0260-volume.js |
| solidRefresh | 19752 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19757 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19764 | 30 | — | 0260-volume.js |
| volumeSetup | 19795 | 10 | — | 0260-volume.js |
| realRegion | 19815 | 10 | — | 0260-volume.js |
| findRealRegion | 19825 | 58 | — | 0260-volume.js |
| signChanges | 19884 | 9 | — | 0260-volume.js |
| polar | 19893 | 1 | — | 0260-volume.js |
| regionExpr | 19896 | 6 | — | 0260-volume.js |
| regionNumeric | 19904 | 10 | — | 0260-volume.js |
| regionDigits | 19915 | 1 | — | 0260-volume.js |
| regionExact | 19921 | 1 | — | 0260-volume.js |
| regionIntegral | 19924 | 8 | — | 0260-volume.js |
| aboutValue | 19933 | 1 | — | 0260-volume.js |
| computeVolume | 19936 | 32 | — | 0260-volume.js |
| encOffer | 19971 | 9 | — | 0260-volume.js |
| computeSurface | 19982 | 71 | — | 0260-volume.js |
| encD | 20076 | 1 | — | 0260-volume.js |
| encGrid | 20078 | 5 | — | 0260-volume.js |
| encParts | 20084 | 22 | — | 0260-volume.js |
| encEdge | 20108 | 14 | — | 0260-volume.js |
| nearSimples | 20123 | 12 | — | 0260-volume.js |
| nearSimple | 20135 | 1 | — | 0260-volume.js |
| shiftSq | 20137 | 1 | — | 0260-volume.js |
| encValues | 20139 | 1 | — | 0260-volume.js |
| encRound | 20141 | 39 | — | 0260-volume.js |
| encRect | 20182 | 33 | — | 0260-volume.js |
| encSum | 20217 | 28 | — | 0260-volume.js |
| encNumeric | 20247 | 6 | — | 0260-volume.js |
| encText | 20254 | 12 | — | 0260-volume.js |
| encExpr | 20268 | 13 | — | 0260-volume.js |
| encIntegral | 20283 | 20 | — | 0260-volume.js |
| encRegion | 20306 | 34 | — | 0260-volume.js |
| computeEnclosed | 20341 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 20431 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 20432 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 20445 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 20457 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 20478 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 20480 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 20580 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 20653 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 20670 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 20670 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 20672 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 20680 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 20695 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 20703 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20709 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20744 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20754 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20766 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20850 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20856 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20865 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20944 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20946 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20955 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20980 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 21011 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 21077 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 21097 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 21110 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 21121 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 21122 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 21128 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 21186 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 21187 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 21187 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 21188 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 21189 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 21190 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 21191 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 21228 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 21242 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 21243 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 21249 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 21273 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 21282 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 21317 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 21324 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 21327 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 21334 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 21352 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 21359 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 21387 | 6 | — | 0290-3d-plot-1.js |
| hexRgb | 21393 | 1 | — | 0290-3d-plot-1.js |
| build3d | 21394 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 21584 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 21597 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 21647 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 21655 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 21671 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21705 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21723 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21724 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21731 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21737 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21749 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21754 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21769 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21788 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21809 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21859 | 10 | — | 0290-3d-plot-1.js |
| labText | 21870 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21873 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21874 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21885 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21900 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21905 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21924 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21939 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21968 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21970 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21972 | 1 | — | 0290-3d-plot-1.js |
| digits | 21974 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21984 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21988 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21995 | 29 | — | 0290-3d-plot-1.js |
| digText | 22025 | 8 | — | 0290-3d-plot-1.js |
| digPic | 22034 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 22036 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 22038 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 22042 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 22054 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 22134 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 22143 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 22159 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 22166 | 172 | — | 0290-3d-plot-1.js |
| legend3d | 22341 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 22368 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 22397 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 22418 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 22430 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 22443 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 22456 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 22514 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 22517 | 12 | — | 0290-3d-plot-1.js |
| specRims | 22546 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 22624 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 22655 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 22696 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22741 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22748 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22754 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22763 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22768 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22774 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22775 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22776 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22780 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22781 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22782 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22790 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22842 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22866 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22923 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22953 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22986 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 23010 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 23017 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 23076 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 23083 | 177 | — | 0300-3d-plot-2.js |
| matLook | 23294 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 23313 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 23356 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 23359 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 23360 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 23362 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 23366 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 23372 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 23487 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 23536 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 23556 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 23691 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23704 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23761 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23882 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 24047 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 24090 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 24291 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 24312 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 24314 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 24325 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 24344 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 24375 | 1 | — | 0310-3d-plot-3.js |
| pp | 24377 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 24380 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 24387 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 24397 | 5 | — | 0310-3d-plot-3.js |
| earClip | 24404 | 32 | — | 0310-3d-plot-3.js |
| revolve | 24442 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 24482 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 24490 | 5 | — | 0310-3d-plot-3.js |
| extrude | 24497 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 24527 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 24529 | 5 | — | 0310-3d-plot-3.js |
| headPts | 24536 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 24553 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 24567 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 24642 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24757 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24827 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24856 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24909 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24934 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24993 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 25005 | 251 | — | 0310-3d-plot-3.js |
| modelData | 25257 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 25261 | 788 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 26050 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 26063 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 26084 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 26115 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 26335 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 26336 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 26338 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 26347 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 26348 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 26352 | 6 | — | 0330-shapes-area-length-volume.js |
| headVolume | 26360 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 26361 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 26367 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 26378 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 26379 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 26392 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 26425 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 26439 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 26459 | 18 | — | 0330-shapes-area-length-volume.js |
| tankPic | 26481 | 21 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 26504 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 26524 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 26541 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 26546 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 26552 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 26566 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 26567 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 26592 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 26618 | 11 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 26632 | 23 | — | 0330-shapes-area-length-volume.js |
| geoPlain | 26657 | 9 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 26667 | 7 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 26677 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 26704 | 537 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 27251 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 27257 | 1 | — | 0340-solid-from-a-profile.js |
| pfRises | 27261 | 1 | — | 0340-solid-from-a-profile.js |
| pfDec | 27262 | 1 | — | 0340-solid-from-a-profile.js |
| pfFrom | 27263 | 5 | — | 0340-solid-from-a-profile.js |
| pfPoints | 27269 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 27288 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 27346 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 27350 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 27356 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 27364 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 27377 | 211 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 27591 | 50 | sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 27648 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 27651 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 27654 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 27655 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 27656 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 27682 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 27689 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 27701 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 27710 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 27730 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27753 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27759 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27763 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27782 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27820 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27864 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27898 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27900 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27901 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27907 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27909 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27921 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27934 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27946 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27957 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27976 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27989 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 28011 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 28018 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 28030 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 28035 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 28080 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 28108 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 28123 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 28171 | 247 | — | 0370-volume-from-measured-values.js |
| showSphere | 28419 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 28444 | 14 | — | 0380-user-definitions.js |
| noteNames | 28459 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 28478 | 8 | — | 0380-user-definitions.js |
| noArgument | 28487 | 1 | — | 0380-user-definitions.js |
| savedForm | 28489 | 5 | — | 0380-user-definitions.js |
| defineAgain | 28494 | 30 | — | 0380-user-definitions.js |
| renameDef | 28528 | 9 | — | 0380-user-definitions.js |
| keepSaved | 28539 | 5 | — | 0380-user-definitions.js |
| defsNow | 28595 | 4 | — | 0380-user-definitions.js |
| definitionBack | 28601 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 28617 | 1 | — | 0380-user-definitions.js |
| openDefs | 28618 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 28773 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 28781 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 28800 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28835 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28846 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28847 | 5 | — | 0400-history-search-selection.js |
| againFor | 28855 | 1 | — | 0400-history-search-selection.js |
| openHistSearch | 28862 | 6 | — | 0400-history-search-selection.js |
| closeHistSearch | 28869 | 8 | histQuery | 0400-history-search-selection.js |
| filterSoon | 28879 | 4 | — | 0400-history-search-selection.js |
| filterHistory | 28883 | 27 | — | 0400-history-search-selection.js |
| fitSelBar | 28931 | 9 | — | 0400-history-search-selection.js |
| openHistSelect | 28943 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28964 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28976 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28989 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 29002 | 1 | — | 0400-history-search-selection.js |
| selParts | 29006 | 9 | — | 0400-history-search-selection.js |
| updateSelected | 29015 | 48 | — | 0400-history-search-selection.js |
| selKey | 29068 | 1 | — | 0400-history-search-selection.js |
| selJudge | 29069 | 27 | — | 0400-history-search-selection.js |
| selUnitsWhy | 29097 | 22 | — | 0400-history-search-selection.js |
| lineDecimal | 29126 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 29134 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 29163 | 6 | — | 0400-history-search-selection.js |
| sameUnit | 29170 | 12 | — | 0400-history-search-selection.js |
| numbersOf | 29184 | 15 | — | 0400-history-search-selection.js |
| putSum | 29200 | 37 | — | 0400-history-search-selection.js |
| selMore | 29237 | 37 | — | 0400-history-search-selection.js |
| numbersTo | 29275 | 5 | — | 0400-history-search-selection.js |
| copySelected | 29280 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 29292 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 29293 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 29309 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 29318 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 29356 | 12 | — | 0410-memory-keys.js |
| memDecimal | 29370 | 7 | — | 0410-memory-keys.js |
| showMemory | 29377 | 12 | — | 0410-memory-keys.js |
| memOp | 29395 | 19 | memory | 0410-memory-keys.js |
| unitNow | 29415 | 1 | — | 0410-memory-keys.js |
| memRecall | 29424 | 3 | — | 0410-memory-keys.js |
| memAdd | 29429 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_26 | 29504 | 11 | — | 0420-what-is-new.js |
| NEWS_251 | 29515 | 5 | — | 0420-what-is-new.js |
| NEWS_25 | 29520 | 13 | — | 0420-what-is-new.js |
| NEWS_24 | 29535 | 17 | — | 0420-what-is-new.js |
| NEWS_231 | 29553 | 15 | — | 0420-what-is-new.js |
| NEWS_23 | 29568 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 29585 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 29590 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 29607 | 9 | — | 0420-what-is-new.js |
| newsOlder | 29617 | 5 | — | 0420-what-is-new.js |
| CARDS | 29624 | 11 | — | 0420-what-is-new.js |
| tryTextbook | 29636 | 5 | — | 0420-what-is-new.js |
| closeNews | 29643 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 29644 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 29688 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 29711 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 29712 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 29715 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 29726 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 29728 | 4 | — | 0430-display-digits-per-screen.js |
| deviceRegion | 29756 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 29762 | 7 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 29770 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 29775 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 29785 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 29835 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 29837 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 29853 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 29863 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 29873 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 29881 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 29883 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 29904 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 29926 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 29944 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 29953 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 29970 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 29973 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 29979 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 29988 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 29998 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 30009 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 30034 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 30038 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 30045 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 30066 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 30067 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 30081 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 30087 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 30093 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 30108 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 30212 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 30219 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 30247 | 4 | — | 0440-everyday-calculations.js |
| readBox | 30253 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 30262 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 30269 | 4 | — | 0440-everyday-calculations.js |
| monthsOf | 30276 | 1 | — | 0440-everyday-calculations.js |
| decOf | 30282 | 3 | — | 0440-everyday-calculations.js |
| decShown | 30287 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 30292 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 30293 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 30294 | 7 | — | 0440-everyday-calculations.js |
| numBox | 30303 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 30308 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 30319 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 30326 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 30350 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 30353 | 12 | — | 0440-everyday-calculations.js |
| notNumber | 30367 | 1 | — | 0440-everyday-calculations.js |
| oddBox | 30368 | 4 | — | 0440-everyday-calculations.js |
| toolSaved | 30377 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 30408 | 1 | — | 0440-everyday-calculations.js |
| taxRates | 30418 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 30423 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 30426 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 30429 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 30433 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 30444 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 30463 | 257 | — | 0440-everyday-calculations.js |
| showTable | 30722 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 30739 | 1 | — | 0440-everyday-calculations.js |
| csvText | 30741 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 30749 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 30753 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 30760 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 30769 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 30776 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 30783 | 14 | — | 0440-everyday-calculations.js |
| ROUNDING | 30806 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 30807 | 1 | — | 0440-everyday-calculations.js |
| kindOfRead | 30813 | 4 | — | 0440-everyday-calculations.js |
| unitButtons | 30817 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 30829 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 30843 | 63 | — | 0440-everyday-calculations.js |
| openPercentTool | 30907 | 29 | — | 0440-everyday-calculations.js |
| PIECE | 30940 | 1 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 30941 | 81 | — | 0440-everyday-calculations.js |
| splitExact | 31030 | 13 | — | 0440-everyday-calculations.js |
| moneyExamples | 31047 | 4 | — | 0440-everyday-calculations.js |
| amountSaid | 31052 | 6 | — | 0440-everyday-calculations.js |
| openSplitTool | 31058 | 33 | — | 0440-everyday-calculations.js |
| fxOf | 31096 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 31098 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 31100 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 31103 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 31110 | 1 | — | 0440-everyday-calculations.js |
| grown | 31113 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 31118 | 111 | — | 0440-everyday-calculations.js |
| yearLabel | 31232 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 31234 | 34 | — | 0440-everyday-calculations.js |
| investLine | 31274 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 31281 | 1 | — | 0445-everyday-calculations-2.js |
| money | 31283 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 31284 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 31286 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 31286 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 31288 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 31290 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 31293 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 31297 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 31297 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 31299 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 31300 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 31301 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 31303 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 31305 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 31318 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 31322 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 31323 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 31327 | 57 | — | 0445-everyday-calculations-2.js |
| buyParts | 31387 | 8 | — | 0445-everyday-calculations-2.js |
| buyLine | 31395 | 7 | — | 0445-everyday-calculations-2.js |
| buyLines | 31402 | 10 | — | 0445-everyday-calculations-2.js |
| buyPairs | 31417 | 88 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 31506 | 93 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 31605 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 31679 | 49 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 31730 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 31807 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 31851 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 31861 | 58 | — | 0445-everyday-calculations-2.js |
| eraOf | 31923 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 31930 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 31932 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 31952 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 31953 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 31954 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 31956 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 31959 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 31960 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 32006 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 32021 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 32025 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 32031 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 32037 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 32084 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 32100 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 32102 | 5 | — | 0460-statistics-1.js |
| statNum | 32108 | 12 | — | 0460-statistics-1.js |
| statNumAll | 32123 | 5 | — | 0460-statistics-1.js |
| statVal | 32132 | 4 | — | 0460-statistics-1.js |
| statPlain | 32144 | 3 | — | 0460-statistics-1.js |
| statTextTo | 32155 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 32167 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 32179 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 32192 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 32199 | 4 | — | 0460-statistics-1.js |
| statMedian | 32209 | 1 | — | 0460-statistics-1.js |
| statSum | 32213 | 5 | — | 0460-statistics-1.js |
| statDevs | 32220 | 4 | — | 0460-statistics-1.js |
| statOne | 32225 | 17 | — | 0460-statistics-1.js |
| allSame | 32245 | 1 | — | 0460-statistics-1.js |
| statLine | 32248 | 17 | — | 0460-statistics-1.js |
| statR2 | 32268 | 9 | — | 0460-statistics-1.js |
| statModels | 32278 | 112 | — | 0460-statistics-1.js |
| NOTE_EX | 32403 | 5 | — | 0460-statistics-1.js |
| noteAmount | 32417 | 1 | — | 0460-statistics-1.js |
| notePut | 32418 | 1 | — | 0460-statistics-1.js |
| noteSum | 32419 | 1 | — | 0460-statistics-1.js |
| cellPut | 32422 | 1 | — | 0460-statistics-1.js |
| cellSum | 32423 | 1 | — | 0460-statistics-1.js |
| noteExpand | 32424 | 21 | — | 0460-statistics-1.js |
| slipKey | 32473 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 32475 | 155 | — | 0460-statistics-1.js |
| importDecode | 32647 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 32665 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 32686 | 7 | — | 0460-statistics-1.js |
| importParse | 32694 | 33 | — | 0460-statistics-1.js |
| importFailText | 32727 | 12 | — | 0460-statistics-1.js |
| messageSheet | 32741 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 32756 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 32832 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 32856 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 32862 | 2 | — | 0460-statistics-1.js |
| noteWord | 32866 | 1 | — | 0460-statistics-1.js |
| noteUses | 32868 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 32882 | 708 | statImport | 0460-statistics-1.js |
| statLgamma | 33595 | 9 | — | 0470-statistics-2.js |
| DISTS | 33605 | 7 | — | 0470-statistics-2.js |
| distCheck | 33614 | 7 | — | 0470-statistics-2.js |
| distPdf | 33622 | 14 | — | 0470-statistics-2.js |
| distMoments | 33657 | 7 | — | 0470-statistics-2.js |
| distRange | 33664 | 8 | — | 0470-statistics-2.js |
| distExpr | 33678 | 14 | — | 0470-statistics-2.js |
| chisqQuantile | 33693 | 12 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 33713 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 33756 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 33784 | 15 | — | 0470-statistics-2.js |
| niceTicks | 33800 | 8 | — | 0470-statistics-2.js |
| tickNum | 33808 | 1 | — | 0470-statistics-2.js |
| binStep | 33812 | 10 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 33823 | 1 | — | 0470-statistics-2.js |
| fitLocked | 33825 | 1 | — | 0470-statistics-2.js |
| statsNow | 33831 | 1 | — | 0470-statistics-2.js |
| statsWith | 33838 | 7 | — | 0470-statistics-2.js |
| statOneDec | 33850 | 20 | — | 0470-statistics-2.js |
| statSqrt | 33873 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 33887 | 753 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 34644 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 34650 | 5 | — | 0470-statistics-2.js |
| unitKind | 34668 | 1 | — | 0470-statistics-2.js |
| convUnits | 34671 | 1 | — | 0470-statistics-2.js |
| unitShort | 34673 | 1 | — | 0470-statistics-2.js |
| unitName | 34675 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 34677 | 1 | — | 0470-statistics-2.js |
| unitKindName | 34678 | 1 | — | 0470-statistics-2.js |
| unitGroup | 34680 | 1 | — | 0470-statistics-2.js |
| unitBeside | 34682 | 4 | — | 0470-statistics-2.js |
| plainText | 34692 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 34694 | 6 | — | 0470-statistics-2.js |
| currencySign | 34701 | 6 | — | 0470-statistics-2.js |
| currencyOtherSigns | 34708 | 5 | — | 0470-statistics-2.js |
| unitFlag | 34714 | 1 | — | 0470-statistics-2.js |
| usualUnits | 34716 | 2 | — | 0470-statistics-2.js |
| lastUnits | 34719 | 1 | — | 0470-statistics-2.js |
| unitParts | 34721 | 13 | — | 0470-statistics-2.js |
| unitWords | 34735 | 1 | — | 0470-statistics-2.js |
| unitFind | 34737 | 21 | — | 0470-statistics-2.js |
| pickUnit | 34759 | 33 | — | 0470-statistics-2.js |
| openConverter | 34794 | 5 | — | 0470-statistics-2.js |
| convertPane | 34806 | 6 | — | 0470-statistics-2.js |
| buildConverter | 34813 | 260 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolMatches | 35277 | 7 | — | 0480-tools-1.js |
| toolTexts | 35289 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 35302 | 1 | — | 0480-tools-1.js |
| loadIT0 | 35311 | 4 | — | 0480-tools-1.js |
| toolMoment | 35320 | 1 | — | 0480-tools-1.js |
| toolCopy | 35321 | 1 | — | 0480-tools-1.js |
| toolKeep | 35322 | 1 | — | 0480-tools-1.js |
| toolMemo | 35324 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 35325 | 1 | — | 0480-tools-1.js |
| itApi | 35326 | 8 | — | 0480-tools-1.js |
| loadCAD | 35335 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 35341 | 4 | — | 0480-tools-1.js |
| cadApi | 35345 | 12 | — | 0480-tools-1.js |
| openCAD | 35357 | 4 | — | 0480-tools-1.js |
| pickCad | 35363 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 35388 | 8 | — | 0480-tools-1.js |
| cadArrived | 35396 | 26 | — | 0480-tools-1.js |
| loadAR | 35423 | 1 | — | 0480-tools-1.js |
| loadAR0 | 35426 | 4 | — | 0480-tools-1.js |
| arApi | 35432 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 35439 | 3 | — | 0480-tools-1.js |
| loadTech | 35445 | 4 | — | 0480-tools-1.js |
| jsonOf | 35449 | 1 | — | 0480-tools-1.js |
| techApi | 35450 | 23 | — | 0480-tools-1.js |
| openTech | 35473 | 3 | — | 0480-tools-1.js |
| openToolLine | 35477 | 1 | — | 0480-tools-1.js |
| itKindOf | 35482 | 17 | — | 0480-tools-1.js |
| itWork | 35499 | 4 | — | 0480-tools-1.js |
| itPreview | 35504 | 8 | — | 0480-tools-1.js |
| itCommit | 35513 | 13 | — | 0480-tools-1.js |
| updateItBand | 35529 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 35545 | 3 | — | 0480-tools-1.js |
| useTool | 35548 | 12 | — | 0480-tools-1.js |
| toolRow | 35560 | 5 | — | 0480-tools-1.js |
| openTools | 35566 | 61 | — | 0480-tools-1.js |
| PH_CATS | 35636 | 2 | — | 0480-tools-1.js |
| PV | 35639 | 23 | — | 0480-tools-1.js |
| PHYS | 35664 | 146 | — | 0480-tools-1.js |
| typedSig | 35812 | 8 | — | 0480-tools-1.js |
| sigRound | 35824 | 17 | — | 0480-tools-1.js |
| unitShow | 35842 | 1 | — | 0480-tools-1.js |
| supNum | 35843 | 1 | — | 0480-tools-1.js |
| unitDim | 35846 | 8 | — | 0480-tools-1.js |
| closedExpr | 35857 | 1 | — | 0480-tools-1.js |
| physValue | 35858 | 16 | — | 0480-tools-1.js |
| physParse | 35875 | 6 | — | 0480-tools-1.js |
| physAsk | 35894 | 1 | — | 0480-tools-1.js |
| physGate | 35896 | 25 | — | 0480-tools-1.js |
| physSolve | 35921 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 35973 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 36170 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 36171 | 1 | — | 0480-tools-1.js |
| prRng | 36174 | 5 | — | 0480-tools-1.js |
| prGcd | 36179 | 1 | — | 0480-tools-1.js |
| prQ | 36180 | 1 | — | 0480-tools-1.js |
| prQtext | 36181 | 1 | — | 0480-tools-1.js |
| prPoly | 36184 | 9 | — | 0480-tools-1.js |
| prMake | 36194 | 75 | — | 0480-tools-1.js |
| prSteps | 36270 | 1 | — | 0480-tools-1.js |
| prAsk | 36271 | 6 | — | 0480-tools-1.js |
| prAnswer | 36278 | 8 | — | 0480-tools-1.js |
| prParts | 36287 | 7 | — | 0480-tools-1.js |
| prJudge | 36295 | 23 | — | 0480-tools-1.js |
| prHint | 36319 | 11 | — | 0480-tools-1.js |
| prRedo | 36330 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 36331 | 1 | — | 0480-tools-1.js |
| prRedoDel | 36332 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 36336 | 2 | — | 0480-tools-1.js |
| prIsIT | 36338 | 1 | — | 0480-tools-1.js |
| prSub | 36339 | 1 | — | 0480-tools-1.js |
| prGroup4 | 36340 | 1 | — | 0480-tools-1.js |
| prMakeIT | 36341 | 76 | — | 0480-tools-1.js |
| prAskIT | 36417 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 36443 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 36455 | 18 | — | 0480-tools-1.js |
| prHintIT | 36474 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 36502 | 32 | — | 0480-tools-1.js |
| itGoName | 36650 | 6 | — | 0490-tools-2.js |
| itGo | 36656 | 4 | — | 0490-tools-2.js |
| itIndexInto | 36661 | 23 | — | 0490-tools-2.js |
| openITIndex | 36684 | 12 | — | 0490-tools-2.js |
| prPrintPage | 36698 | 13 | — | 0490-tools-2.js |
| prPrint | 36711 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 36721 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 36831 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 36915 | 1 | — | 0490-tools-2.js |
| cardOf | 36924 | 1 | — | 0490-tools-2.js |
| levelName | 36925 | 1 | — | 0490-tools-2.js |
| openLearn | 36926 | 31 | — | 0490-tools-2.js |
| cardGraph | 36958 | 37 | — | 0490-tools-2.js |
| cardExample | 36999 | 18 | — | 0490-tools-2.js |
| cardSection | 37017 | 1 | — | 0490-tools-2.js |
| symLearned | 37034 | 1 | — | 0490-tools-2.js |
| symDictInto | 37035 | 25 | — | 0490-tools-2.js |
| symExample | 37064 | 7 | — | 0490-tools-2.js |
| symSlider | 37072 | 28 | — | 0490-tools-2.js |
| openSymCard | 37101 | 25 | — | 0490-tools-2.js |
| openSymPractice | 37128 | 33 | — | 0490-tools-2.js |
| openCard | 37162 | 35 | — | 0490-tools-2.js |
| autoArgs | 37198 | 1 | — | 0490-tools-2.js |
| openAutoCard | 37199 | 28 | — | 0490-tools-2.js |
| keyWhere | 37231 | 8 | — | 0490-tools-2.js |
| howShown | 37239 | 1 | — | 0490-tools-2.js |
| howGo | 37240 | 1 | — | 0490-tools-2.js |
| howRow | 37241 | 9 | — | 0490-tools-2.js |
| cardForLine | 37251 | 24 | — | 0490-tools-2.js |
| cardKeys | 37276 | 1 | — | 0490-tools-2.js |
| cardHow | 37281 | 7 | — | 0490-tools-2.js |
| lsE | 37289 | 1 | — | 0490-tools-2.js |
| lsS | 37290 | 1 | — | 0490-tools-2.js |
| ownText | 37292 | 1 | — | 0490-tools-2.js |
| lessonFill | 37303 | 10 | — | 0490-tools-2.js |
| prHow | 37315 | 1 | — | 0490-tools-2.js |
| unitSheet | 37318 | 10 | — | 0490-tools-2.js |
| newestLine | 37331 | 1 | — | 0490-tools-2.js |
| openToolId | 37332 | 1 | — | 0490-tools-2.js |
| open3dTry | 37334 | 7 | — | 0490-tools-2.js |
| needLine | 37341 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 37342 | 36 | — | 0490-tools-2.js |
| openAppCard | 37378 | 9 | — | 0490-tools-2.js |
| ownFormulas | 37397 | 4 | — | 0490-tools-2.js |
| openAreaTool | 37402 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 37410 | 7 | — | 0490-tools-2.js |
| TYPED_FORMS | 37420 | 22 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 37454 | 8 | — | 0500-lists.js |
| openLists | 37462 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 37486 | 2 | — | 0510-result-actions.js |
| copyActs | 37488 | 1 | — | 0510-result-actions.js |
| valueSheet | 37489 | 6 | — | 0510-result-actions.js |
| resultSheet | 37503 | 11 | — | 0510-result-actions.js |
| shownToEngine | 37516 | 7 | — | 0510-result-actions.js |
| keepResult | 37531 | 8 | — | 0510-result-actions.js |
| keepResultLine | 37541 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| settingsSearch | 37727 | 24 | — | 0520-settings.js |
| openSettings | 37751 | 209 | S, lastSaved | 0520-settings.js |
| settingsChanged | 37960 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 38002 | 1 | — | 0520-settings.js |
| updateChips | 38003 | 12 | — | 0520-settings.js |
| fitBar | 38023 | 6 | — | 0520-settings.js |
| fitEntry | 38049 | 33 | — | 0520-settings.js |
| fieldInSight | 38084 | 6 | — | 0520-settings.js |
| setPrecisionNow | 38094 | 10 | — | 0520-settings.js |
| precisionOther | 38105 | 6 | — | 0520-settings.js |
| cycle | 38111 | 7 | — | 0520-settings.js |
| quickNow | 38122 | 1 | — | 0520-settings.js |
| quickSheet | 38123 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 38145 | 6 | — | 0520-settings.js |
| saveSettings | 38156 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 38174 | 5 | — | 0530-about.js |
| shareApp | 38180 | 6 | — | 0530-about.js |
| sendFeedback | 38188 | 9 | — | 0530-about.js |
| openAbout | 38197 | 53 | — | 0530-about.js |
| loadLicenses | 38251 | 10 | — | 0530-about.js |
| openLicenses | 38261 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 38290 | 1 | — | 0540-pro.js |
| proPrompt | 38296 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 38333 | 5 | — | 0540-pro.js |
| openTerms | 38341 | 1 | — | 0540-pro.js |
| cautionLine | 38347 | 4 | — | 0540-pro.js |
| joinSentences | 38352 | 4 | — | 0540-pro.js |
| PRO_FIXED | 38357 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 38369 | 1 | — | 0540-pro.js |
| PRO_LINE | 38371 | 24 | — | 0540-pro.js |
| PRO_INFO | 38396 | 32 | — | 0540-pro.js |
| proFeatures | 38432 | 7 | — | 0540-pro.js |
| proIco | 38462 | 6 | — | 0540-pro.js |
| freeFeatures | 38469 | 6 | — | 0540-pro.js |
| openPro | 38475 | 7 | — | 0540-pro.js |
| proStrip | 38486 | 18 | — | 0540-pro.js |
| fillPro | 38504 | 78 | — | 0540-pro.js |
| buyPro | 38582 | 4 | — | 0540-pro.js |
| restorePro | 38586 | 5 | — | 0540-pro.js |
| proChanged | 38592 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 38608 | 30 | — | 0550-export.js |
| plainNumber | 38643 | 4 | — | 0550-export.js |
| clearHistImport | 38655 | 4 | histImport | 0550-export.js |
| importHistory | 38659 | 6 | histImport | 0550-export.js |
| csvContext | 38680 | 6 | — | 0550-export.js |
| readContext | 38686 | 13 | — | 0550-export.js |
| mapSnapshot | 38699 | 1 | — | 0550-export.js |
| fitFormOk | 38704 | 1 | — | 0550-export.js |
| histArith | 38705 | 1 | — | 0550-export.js |
| histValueOk | 38706 | 1 | — | 0550-export.js |
| saysExact | 38709 | 1 | — | 0550-export.js |
| keptValueOk | 38710 | 1 | — | 0550-export.js |
| histDec | 38718 | 1 | — | 0550-export.js |
| histValueCell | 38737 | 1 | — | 0550-export.js |
| histSolFits | 38740 | 9 | — | 0550-export.js |
| histValueFits | 38752 | 21 | — | 0550-export.js |
| histToolFromFile | 38777 | 15 | — | 0550-export.js |
| exprForm | 38796 | 1 | — | 0550-export.js |
| histKeyExpr | 38797 | 1 | — | 0550-export.js |
| histFromComma | 38799 | 7 | — | 0550-export.js |
| histFromFile | 38810 | 6 | — | 0550-export.js |
| histExprFromFile | 38819 | 4 | — | 0550-export.js |
| histMinute | 38825 | 1 | — | 0550-export.js |
| histFileSame | 38838 | 23 | — | 0550-export.js |
| histAnswerKey | 38864 | 6 | — | 0550-export.js |
| histSameLine | 38873 | 2 | — | 0550-export.js |
| renumberRead | 38879 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 38894 | 6 | — | 0550-export.js |
| parseHistoryFile | 38901 | 102 | — | 0550-export.js |
| histCsvKey | 39029 | 1 | — | 0550-export.js |
| readHistoryFile | 39038 | 85 | histPinned | 0550-export.js |
| historyFileText | 39127 | 1 | — | 0550-export.js |
| exportHistory | 39130 | 18 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 39154 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 39159 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 39167 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 39177 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 39183 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 39192 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 39210 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 39240 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 39263 | 7 | — | 0560-quick-ways-into-the.js |
| saveText | 39275 | 11 | savingWhat | 0560-quick-ways-into-the.js |
| fileSaved | 39286 | 15 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 39327 | 7 | — | 0570-back-pause.js |
| resetKeys | 39338 | 5 | — | 0570-back-pause.js |
| resetSheet | 39343 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 39368 | 12 | — | 0570-back-pause.js |
| undoReady | 39382 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 39386 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 39388 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 39391 | 7 | — | 0570-back-pause.js |
| resetAll | 39398 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 39428 | 5 | — | 0570-back-pause.js |
| putBackDefs | 39437 | 23 | — | 0570-back-pause.js |
| defsOf | 39460 | 1 | — | 0570-back-pause.js |
| namesGone | 39462 | 10 | — | 0570-back-pause.js |
| putBackLater | 39475 | 7 | — | 0570-back-pause.js |
| lostSheet | 39484 | 10 | — | 0570-back-pause.js |
| resetUndo | 39494 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 39555 | 7 | — | 0570-back-pause.js |
| backupPartOf | 39564 | 4 | — | 0570-back-pause.js |
| plainObj | 39568 | 1 | — | 0570-back-pause.js |
| keptInner | 39570 | 1 | — | 0570-back-pause.js |
| nameOk | 39572 | 1 | — | 0570-back-pause.js |
| textOk | 39573 | 1 | — | 0570-back-pause.js |
| defVarOk | 39574 | 1 | — | 0570-back-pause.js |
| defFuncOk | 39575 | 1 | — | 0570-back-pause.js |
| symIdsOk | 39578 | 2 | — | 0570-back-pause.js |
| backupValue | 39581 | 57 | — | 0570-back-pause.js |
| backupCheck | 39641 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 39690 | 4 | — | 0570-back-pause.js |
| utf8Size | 39715 | 10 | — | 0570-back-pause.js |
| megabytes | 39725 | 1 | — | 0570-back-pause.js |
| groupedInt | 39726 | 1 | — | 0570-back-pause.js |
| backupOver | 39728 | 35 | — | 0570-back-pause.js |
| backupData | 39764 | 24 | — | 0570-back-pause.js |
| backupExport | 39788 | 31 | — | 0570-back-pause.js |
| backupSaved | 39820 | 12 | — | 0570-back-pause.js |
| backupImportPick | 39834 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 39852 | 13 | — | 0570-back-pause.js |
| backupArrived | 39866 | 7 | — | 0570-back-pause.js |
| backupSheet | 39874 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 39904 | 1 | — | 0570-back-pause.js |
| defineEach | 39906 | 13 | — | 0570-back-pause.js |
| backupApply | 39919 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 39970 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 39971 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 40004 | 3 | — | 0580-boot.js |
| activeSkin | 40007 | 1 | — | 0580-boot.js |
| skinFace | 40009 | 6 | — | 0580-boot.js |
| openSettingAt | 40016 | 8 | — | 0580-boot.js |
| openThemes | 40025 | 5 | — | 0580-boot.js |
| closeSkinTip | 40035 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 40036 | 21 | skinTip | 0580-boot.js |
| tellBars | 40060 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 40070 | 7 | — | 0580-boot.js |
| addKeyHint | 40078 | 4 | — | 0580-boot.js |
| syncKeyHints | 40082 | 6 | — | 0580-boot.js |
| fitKeyHints | 40090 | 13 | — | 0580-boot.js |
| applyTheme | 40104 | 26 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 40138 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 40164 | 18 | — | 0580-boot.js |
| chooseLanguage | 40185 | 5 | — | 0580-boot.js |
| langAutoLabel | 40191 | 5 | — | 0580-boot.js |
| langAutoNote | 40196 | 1 | — | 0580-boot.js |
| setLanguage | 40197 | 27 | — | 0580-boot.js |
| laterScript | 40253 | 23 | — | 0580-boot.js |
| holdTaps | 40278 | 18 | — | 0580-boot.js |
| readKatex | 40297 | 19 | — | 0580-boot.js |
| wordsMoved | 40320 | 7 | — | 0580-boot.js |
| afterStart | 40327 | 1 | — | 0580-boot.js |
| boot | 40328 | 38 | — | 0580-boot.js |
| startEngine | 40368 | 1 | engineTry | 0580-boot.js |
| tryEngine | 40370 | 47 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
| bootInTwo | 40417 | 7 | — | 0580-boot.js |
