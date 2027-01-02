# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 40,568、ページの関数の一番上の関数 1,861、共有の変数（let）119。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 25375 | 788 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 34005 | 753 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 33000 | 708 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 26818 | 537 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 6063 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 34931 | 260 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| simpleTool | 30577 | 258 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| modelOverlay | 25119 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 28285 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| openPlot | 15386 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openProfileTool | 27491 | 211 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| openSettings | 37869 | 209 | settings | 0520-settings.js |
| curveSolidShape | 18824 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidPaint | 24204 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 10076 | 190 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 21508 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 36091 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 23197 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 22280 | 172 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 19047 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 12715 | 162 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| liquidMesh | 23996 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 32593 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 28732 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 19611 | 147 | volume (3D graph) | 0260-volume.js |
| PHYS | 35782 | 146 | tools | 0480-tools-1.js |
| revShells | 18303 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 18567 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5361 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 16115 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12886 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| editTarget | 2963 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| histPinned | 1975 | 7 | 9 | addToolLine, commitWork, keepResultLine, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| histNo | 1796 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11905 | 39 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1982 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2496 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 28913 | 5 | 3 | autoUpdateRates, openRates, tryEngine |
| olderLeft | 9193 | 4 | 3 | commitWork, drawOlder, renderHistory |
| selLast | 29056 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 32872 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1979 | 65 | 2 | keepLine, releaseKept |
| histSel | 1956 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1984 | 8 | 2 | liveCell, liveCellOff |
| page | 2260 | 8 | 2 | setPage, settingsChanged |
| sugData | 14094 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1958 | 5 | 2 | memAdd, memOp |
| backupTip | 40087 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1956 | 4 | 2 | closeNews, showNews |
| fromBand | 1985 | 4 | 2 | hideFromBand, showFromBand |
| committing | 5985 | 4 | 2 | commit, commitWork |
| stopping | 5985 | 4 | 2 | commit, commitWork |
| ansLater | 599 | 3 | 2 | ansAgain, ansBack |
| skinTip | 40152 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 352 | 2 | 2 | hideToast, toast |
| liveComposing | 1984 | 2 | 2 | liveCell, liveCellOff |
| refitT | 984 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 1070 | 1 | 2 | openSettings, saveSettings |
| previewAgain | 3802 | 1 | 2 | runPreview, stopPreview |
| commitWaiting | 5985 | 1 | 2 | commitWork, tryEngine |
| nextOpts | 13401 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 14094 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 38770 | 1 | 2 | clearHistImport, importHistory |
| savingWhat | 39392 | 1 | 2 | fileSaved, saveText |
| S | 1033 | 80 | 1 | openSettings |
| NF | 1102 | 46 | 1 | applyNumFmt |
| commaMode | 1102 | 32 | 1 | applyNumFmt |
| engineReady | 3802 | 13 | 1 | tryEngine |
| ansNos | 1814 | 10 | 1 | setAnsNos |
| PRO | 1354 | 6 | 1 | proChanged |
| dualKeys | 2496 | 6 | 1 | applyDualKeys |
| rpnKeys | 2449 | 5 | 1 | buildKeypad |
| digitsSeen | 29986 | 4 | 1 | digitsMark |
| histQuery | 1956 | 3 | 1 | closeHistSearch |
| liveRes | 1983 | 3 | 1 | showPreview |
| histReveal | 1988 | 3 | 1 | revealHistLine |
| histTouching | 1998 | 3 | 1 | histTouchEnd |
| pinch | 2109 | 3 | 1 | bindPinch |
| engineName | 38282 | 3 | 1 | tryEngine |
| ansFromPage | 609 | 2 | 1 | setAnsFromPage |
| progEl | 2610 | 2 | 1 | progBand |
| rpnEl | 2810 | 2 | 1 | rpnPaint |
| previewTimer | 3802 | 2 | 1 | exprChanged |
| busyTimer | 5985 | 2 | 1 | commitWork |
| flashTimer | 6356 | 2 | 1 | flashRecorded |
| iRad | 16530 | 2 | 1 | computeCurveSolid |
| engineError | 38282 | 2 | 1 | tryEngine |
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
| lowScreen | 3534 | 1 | — | 0085-key-tabs-fit.js |
| fitLowKeys | 3535 | 19 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3571 | 1 | — | 0086-key-modes.js |
| kmParen | 3573 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3579 | 5 | — | 0086-key-modes.js |
| kmBuild | 3584 | 12 | — | 0086-key-modes.js |
| firstModes | 3605 | 5 | — | 0086-key-modes.js |
| kmTitle | 3618 | 1 | — | 0086-key-modes.js |
| kmChoose | 3619 | 5 | — | 0086-key-modes.js |
| kmSet | 3624 | 5 | — | 0086-key-modes.js |
| kmSync | 3630 | 24 | — | 0086-key-modes.js |
| kmLeave | 3655 | 1 | — | 0086-key-modes.js |
| focusExpr | 3656 | 11 | — | 0090-elements-2.js |
| normalizeJa | 3670 | 10 | — | 0090-elements-2.js |
| normalizeExpr | 3690 | 9 | — | 0090-elements-2.js |
| givenRead | 3706 | 61 | — | 0090-elements-2.js |
| stopped | 3768 | 1 | — | 0090-elements-2.js |
| partOnly | 3770 | 14 | — | 0090-elements-2.js |
| leftOver | 3785 | 4 | — | 0090-elements-2.js |
| normalizeField | 3792 | 7 | — | 0090-elements-2.js |
| draftNow | 3804 | 1 | — | 0090-elements-2.js |
| syncTyping | 3845 | 1 | — | 0090-elements-2.js |
| widthsNow | 3850 | 1 | — | 0090-elements-2.js |
| exprChanged | 3853 | 22 | previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3877 | 1 | — | 0090-elements-2.js |
| asRead | 3878 | 1 | — | 0090-elements-2.js |
| treeProblem | 3901 | 30 | — | 0090-elements-2.js |
| isOpen | 3932 | 1 | — | 0090-elements-2.js |
| updateMathView | 3936 | 33 | — | 0090-elements-2.js |
| sameAsNotation | 3970 | 9 | — | 0090-elements-2.js |
| mathMarks | 3982 | 9 | — | 0090-elements-2.js |
| naturalSource | 3997 | 8 | — | 0090-elements-2.js |
| revealAt | 4005 | 10 | — | 0090-elements-2.js |
| revealIn | 4016 | 5 | — | 0090-elements-2.js |
| inputNotes | 4067 | 72 | — | 0090-elements-2.js |
| withNotes | 4141 | 10 | — | 0090-elements-2.js |
| previewFor | 4153 | 24 | — | 0090-elements-2.js |
| previewAnswer | 4178 | 9 | — | 0090-elements-2.js |
| previewRefs | 4190 | 9 | — | 0090-elements-2.js |
| stopPreview | 4201 | 1 | previewAgain | 0090-elements-2.js |
| runPreview | 4202 | 32 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 4241 | 17 | — | 0090-elements-2.js |
| resultOf | 4260 | 1 | — | 0090-elements-2.js |
| shownText | 4261 | 6 | — | 0090-elements-2.js |
| displayResult | 4267 | 7 | — | 0090-elements-2.js |
| typedAgain | 4278 | 5 | — | 0090-elements-2.js |
| copyResultText | 4283 | 5 | — | 0090-elements-2.js |
| latexOf | 4291 | 31 | — | 0090-elements-2.js |
| unitsTeX | 4325 | 20 | — | 0090-elements-2.js |
| ungroupText | 4347 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 4353 | 4 | — | 0090-elements-2.js |
| resultText | 4357 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4368 | 40 | — | 0090-elements-2.js |
| supText | 4421 | 1 | — | 0090-elements-2.js |
| topApprox | 4423 | 13 | — | 0090-elements-2.js |
| answerWords | 4439 | 6 | — | 0090-elements-2.js |
| LIST_SEP | 4447 | 1 | — | 0090-elements-2.js |
| solved | 4448 | 1 | — | 0090-elements-2.js |
| plainDecimal | 4451 | 1 | — | 0090-elements-2.js |
| resultLines | 4461 | 7 | — | 0090-elements-2.js |
| hasUnits | 4469 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4477 | 7 | — | 0090-elements-2.js |
| numberNodes | 4487 | 41 | — | 0090-elements-2.js |
| plainInto | 4529 | 14 | — | 0090-elements-2.js |
| groupText | 4549 | 14 | — | 0090-elements-2.js |
| mathWords | 4567 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4631 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4662 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4699 | 13 | — | 0090-elements-2.js |
| showResult | 4713 | 9 | — | 0090-elements-2.js |
| nearFit | 4722 | 12 | — | 0090-elements-2.js |
| showOnly | 4734 | 20 | — | 0090-elements-2.js |
| showReply | 4754 | 1 | — | 0090-elements-2.js |
| fitLines | 4757 | 37 | — | 0090-elements-2.js |
| isMathWord | 4797 | 1 | — | 0090-elements-2.js |
| mathResult | 4800 | 5 | — | 0090-elements-2.js |
| isMisplaced | 5015 | 1 | — | 0090-elements-2.js |
| ignoredNote | 5016 | 6 | — | 0090-elements-2.js |
| argName | 5102 | 8 | — | 0090-elements-2.js |
| argNames | 5110 | 1 | — | 0090-elements-2.js |
| kindText | 5111 | 7 | — | 0090-elements-2.js |
| lineMessage | 5121 | 1 | — | 0090-elements-2.js |
| localMessage | 5122 | 1 | — | 0090-elements-2.js |
| engineMessage | 5123 | 16 | — | 0090-elements-2.js |
| sayable | 5147 | 1 | — | 0090-elements-2.js |
| POLE | 5148 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 5149 | 1 | — | 0090-elements-2.js |
| typedCall | 5151 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 5155 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 5166 | 1 | — | 0100-giac-1.js |
| casKind | 5170 | 4 | — | 0100-giac-1.js |
| lateReply | 5174 | 1 | — | 0100-giac-1.js |
| casUnsolved | 5176 | 10 | — | 0100-giac-1.js |
| typedDecimal | 5189 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 5190 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 5200 | 7 | — | 0100-giac-1.js |
| casHint | 5208 | 13 | — | 0100-giac-1.js |
| casLoad | 5224 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 5228 | 9 | — | 0100-giac-1.js |
| casFailText | 5239 | 1 | — | 0100-giac-1.js |
| casPlain | 5246 | 1 | — | 0100-giac-1.js |
| casShownPlain | 5247 | 1 | — | 0100-giac-1.js |
| casPlainReply | 5252 | 6 | — | 0100-giac-1.js |
| casChecks | 5261 | 1 | — | 0100-giac-1.js |
| casSame | 5262 | 1 | — | 0100-giac-1.js |
| casClose | 5262 | 1 | — | 0100-giac-1.js |
| casBoolNum | 5263 | 1 | — | 0100-giac-1.js |
| casCheck | 5263 | 1 | — | 0100-giac-1.js |
| casPoleFail | 5270 | 26 | — | 0100-giac-1.js |
| casSidesFail | 5300 | 21 | — | 0100-giac-1.js |
| casAngled | 5326 | 1 | — | 0100-giac-1.js |
| giacPairExact | 5332 | 16 | — | 0100-giac-1.js |
| casSigned | 5351 | 9 | — | 0100-giac-1.js |
| casTry | 5361 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5509 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5532 | 65 | — | 0100-giac-1.js |
| whyNone | 5598 | 6 | — | 0100-giac-1.js |
| topArgs | 5605 | 10 | — | 0100-giac-1.js |
| orderNote | 5617 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5620 | 1 | — | 0100-giac-1.js |
| engineForm | 5621 | 1 | — | 0100-giac-1.js |
| exactAgain | 5632 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5643 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5681 | 15 | — | 0100-giac-1.js |
| quantityName | 5696 | 1 | — | 0100-giac-1.js |
| dimText | 5698 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5710 | 4 | — | 0100-giac-1.js |
| unitsNamed | 5720 | 11 | — | 0100-giac-1.js |
| targetOf | 5732 | 19 | — | 0100-giac-1.js |
| dimSum | 5752 | 1 | — | 0100-giac-1.js |
| powersOf | 5753 | 1 | — | 0100-giac-1.js |
| sourceOf | 5755 | 17 | — | 0100-giac-1.js |
| KIND_NAME | 5774 | 1 | — | 0100-giac-1.js |
| oneOfKinds | 5775 | 1 | — | 0100-giac-1.js |
| otherKind | 5776 | 1 | — | 0100-giac-1.js |
| nearKind | 5779 | 2 | — | 0100-giac-1.js |
| showUnitLine | 5837 | 25 | — | 0100-giac-1.js |
| showPreview | 5870 | 6 | liveRes | 0100-giac-1.js |
| squashExpr | 5880 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5881 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5882 | 39 | — | 0100-giac-1.js |
| inchHint | 5924 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5938 | 1 | — | 0100-giac-1.js |
| symbolNote | 5941 | 21 | — | 0100-giac-1.js |
| inNote | 5963 | 4 | — | 0100-giac-1.js |
| inchNote | 5967 | 10 | — | 0100-giac-1.js |
| cutMessage | 5978 | 6 | — | 0100-giac-1.js |
| STARTING | 5985 | 1 | — | 0100-giac-1.js |
| fieldEnd | 6000 | 1 | — | 0100-giac-1.js |
| fieldStep | 6001 | 1 | — | 0100-giac-1.js |
| later | 6002 | 1 | — | 0100-giac-1.js |
| waits | 6003 | 1 | — | 0100-giac-1.js |
| commit | 6024 | 17 | committing, stopping | 0100-giac-1.js |
| sayNote | 6043 | 5 | — | 0100-giac-1.js |
| unanswered | 6050 | 7 | — | 0100-giac-1.js |
| exactCame | 6060 | 3 | — | 0100-giac-1.js |
| commitWork | 6063 | 270 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 6348 | 1 | — | 0100-giac-1.js |
| keptStale | 6349 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 6353 | 1 | — | 0100-giac-1.js |
| flashRecorded | 6357 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 6368 | 11 | — | 0100-giac-1.js |
| keepLine | 6379 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 6420 | 20 | — | 0100-giac-1.js |
| releaseKept | 6442 | 32 | kept | 0100-giac-1.js |
| keptRoom | 6475 | 1 | — | 0100-giac-1.js |
| keptCut | 6482 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6533 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6558 | 15 | defCount | 0100-giac-1.js |
| saveArgs | 6591 | 16 | — | 0100-giac-1.js |
| definitionKept | 6609 | 23 | — | 0100-giac-1.js |
| definitionMade | 6632 | 11 | — | 0100-giac-1.js |
| setInput | 6643 | 13 | — | 0100-giac-1.js |
| hasAns | 6662 | 1 | — | 0110-giac-2.js |
| ansResolved | 6663 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6684 | 7 | — | 0110-giac-2.js |
| announce | 6716 | 7 | — | 0110-giac-2.js |
| formBoxes | 6746 | 1 | — | 0110-giac-2.js |
| cfRow | 6748 | 1 | — | 0110-giac-2.js |
| cfCol | 6749 | 1 | — | 0110-giac-2.js |
| cfOp | 6750 | 1 | — | 0110-giac-2.js |
| cfBig | 6751 | 1 | — | 0110-giac-2.js |
| cfT | 6752 | 1 | — | 0110-giac-2.js |
| cfLbl | 6753 | 1 | — | 0110-giac-2.js |
| textWidth | 6853 | 1 | — | 0110-giac-2.js |
| cfTeX | 6855 | 1 | — | 0110-giac-2.js |
| renderTeX | 6856 | 4 | — | 0110-giac-2.js |
| scanBox | 6864 | 11 | — | 0110-giac-2.js |
| boxText | 6876 | 5 | — | 0110-giac-2.js |
| asUnknown | 6884 | 5 | — | 0110-giac-2.js |
| formUnknown | 6892 | 1 | — | 0110-giac-2.js |
| formPlain | 6894 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6896 | 9 | — | 0110-giac-2.js |
| formVar | 6906 | 5 | — | 0110-giac-2.js |
| formValue | 6911 | 10 | — | 0110-giac-2.js |
| eqNames | 6922 | 4 | — | 0110-giac-2.js |
| countEq | 6926 | 1 | — | 0110-giac-2.js |
| formProblems | 6928 | 36 | — | 0110-giac-2.js |
| formMissing | 6965 | 9 | — | 0110-giac-2.js |
| openForm | 6975 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 7098 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 7160 | 24 | — | 0110-giac-2.js |
| matrixLayout | 7184 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 7234 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 7238 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 7273 | 7 | — | 0110-giac-2.js |
| showCellPos | 7280 | 5 | — | 0110-giac-2.js |
| matrixExpr | 7285 | 27 | — | 0110-giac-2.js |
| equationsLayout | 7314 | 10 | — | 0110-giac-2.js |
| saveEqCells | 7324 | 1 | — | 0110-giac-2.js |
| buildEquations | 7325 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 7359 | 2 | — | 0110-giac-2.js |
| removeEquation | 7361 | 10 | — | 0110-giac-2.js |
| eqVarNames | 7372 | 6 | — | 0110-giac-2.js |
| eqSide | 7379 | 5 | — | 0110-giac-2.js |
| solveExpr | 7384 | 13 | — | 0110-giac-2.js |
| matrixProblem | 7398 | 4 | — | 0110-giac-2.js |
| closeForm | 7402 | 11 | editTarget | 0110-giac-2.js |
| formNext | 7414 | 4 | — | 0110-giac-2.js |
| focusBox | 7421 | 8 | editTarget | 0110-giac-2.js |
| formMove | 7430 | 11 | — | 0110-giac-2.js |
| formEnter | 7444 | 17 | — | 0110-giac-2.js |
| formChanged | 7461 | 68 | — | 0110-giac-2.js |
| revealResult | 7533 | 14 | — | 0110-giac-2.js |
| formInsert | 7548 | 16 | — | 0110-giac-2.js |
| formCalculate | 7564 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7597 | 8 | — | 0110-giac-2.js |
| formRestore | 7605 | 8 | — | 0110-giac-2.js |
| formRemember | 7614 | 19 | — | 0110-giac-2.js |
| keepDraft | 7636 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7641 | 5 | — | 0110-giac-2.js |
| formStep | 7647 | 14 | — | 0110-giac-2.js |
| formClear | 7661 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7672 | 23 | — | 0110-giac-2.js |
| matrixCells | 7696 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7706 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7719 | 8 | — | 0110-giac-2.js |
| tableIn | 7736 | 19 | — | 0110-giac-2.js |
| splitRow | 7755 | 1 | — | 0110-giac-2.js |
| pasteValue | 7772 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7780 | 10 | — | 0110-giac-2.js |
| pastedValues | 7791 | 7 | — | 0110-giac-2.js |
| pastedCells | 7799 | 8 | — | 0110-giac-2.js |
| pasteText | 7809 | 6 | — | 0110-giac-2.js |
| clipApi | 7818 | 1 | — | 0110-giac-2.js |
| clipShow | 7821 | 4 | — | 0110-giac-2.js |
| clipLook | 7825 | 8 | — | 0110-giac-2.js |
| clipPaste | 7833 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7846 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7915 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7924 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7953 | 27 | — | 0110-giac-2.js |
| parseBlock | 7981 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7995 | 21 | — | 0110-giac-2.js |
| formPaste | 8016 | 28 | — | 0110-giac-2.js |
| splitTop | 8046 | 11 | — | 0110-giac-2.js |
| formFromExpr | 8057 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 8100 | 9 | — | 0110-giac-2.js |
| hasX | 8115 | 1 | — | 0110-giac-2.js |
| r6 | 8116 | 1 | — | 0110-giac-2.js |
| eqVars | 8117 | 4 | — | 0110-giac-2.js |
| formGraphable | 8121 | 19 | — | 0110-giac-2.js |
| resultNumbers | 8141 | 12 | — | 0110-giac-2.js |
| around | 8153 | 1 | — | 0110-giac-2.js |
| pairText | 8155 | 1 | — | 0110-giac-2.js |
| formGraph | 8156 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 8240 | 11 | — | 0120-giac-3.js |
| plotSystem | 8252 | 15 | — | 0120-giac-3.js |
| matrixRows | 8278 | 15 | — | 0120-giac-3.js |
| graphRoute | 8293 | 39 | — | 0120-giac-3.js |
| graphOf | 8332 | 23 | — | 0120-giac-3.js |
| graphLabel | 8356 | 2 | — | 0120-giac-3.js |
| plottable | 8363 | 3 | — | 0120-giac-3.js |
| lastNumberAt | 8375 | 4 | — | 0120-giac-3.js |
| lastNumRoom | 8392 | 8 | — | 0120-giac-3.js |
| updateNextBox | 8402 | 1 | — | 0120-giac-3.js |
| beforeClose | 8404 | 4 | — | 0120-giac-3.js |
| selectBox | 8410 | 17 | — | 0120-giac-3.js |
| firstPart | 8429 | 1 | — | 0120-giac-3.js |
| referenceParts | 8443 | 1 | — | 0120-giac-3.js |
| referenceText | 8444 | 1 | — | 0120-giac-3.js |
| replaceRefs | 8445 | 1 | — | 0120-giac-3.js |
| lineRefs | 8447 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 8448 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 8475 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8497 | 1 | — | 0120-giac-3.js |
| asValue | 8500 | 1 | — | 0120-giac-3.js |
| refsPut | 8502 | 23 | — | 0120-giac-3.js |
| putAns | 8531 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8542 | 1 | — | 0120-giac-3.js |
| isOwnName | 8553 | 1 | — | 0120-giac-3.js |
| ansApart | 8554 | 1 | — | 0120-giac-3.js |
| ansFixed | 8555 | 12 | — | 0120-giac-3.js |
| ansNot | 8567 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8582 | 1 | — | 0120-giac-3.js |
| hasConstant | 8615 | 4 | — | 0120-giac-3.js |
| madeFunction | 8620 | 1 | — | 0120-giac-3.js |
| rowValue | 8622 | 10 | — | 0120-giac-3.js |
| wrapValue | 8637 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8640 | 7 | — | 0120-giac-3.js |
| roundHowText | 8648 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8654 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8660 | 1 | — | 0120-giac-3.js |
| sureZeros | 8665 | 6 | — | 0120-giac-3.js |
| endsOf | 8672 | 4 | — | 0120-giac-3.js |
| endsOfEach | 8676 | 1 | — | 0120-giac-3.js |
| farFrom | 8678 | 8 | — | 0120-giac-3.js |
| halfUlp | 8687 | 1 | — | 0120-giac-3.js |
| keptValue | 8695 | 11 | — | 0120-giac-3.js |
| applyUnc | 8708 | 1 | — | 0120-giac-3.js |
| settlePM | 8713 | 1 | — | 0120-giac-3.js |
| settleUnc | 8718 | 24 | — | 0120-giac-3.js |
| pmRight | 8759 | 1 | — | 0120-giac-3.js |
| lossKind | 8760 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8775 | 1 | — | 0120-giac-3.js |
| lossFound | 8779 | 18 | — | 0120-giac-3.js |
| settleLoss | 8799 | 35 | — | 0120-giac-3.js |
| lossPreview | 8836 | 6 | — | 0120-giac-3.js |
| decParts | 8844 | 1 | — | 0120-giac-3.js |
| sigDigits | 8846 | 1 | — | 0120-giac-3.js |
| roundSig | 8848 | 1 | — | 0120-giac-3.js |
| decAgree | 8850 | 1 | — | 0120-giac-3.js |
| curPrecision | 8852 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8856 | 1 | — | 0120-giac-3.js |
| ansBack | 8872 | 9 | ansLater | 0120-giac-3.js |
| isSure | 8889 | 1 | — | 0120-giac-3.js |
| bigGet | 8895 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8898 | 1 | — | 0120-giac-3.js |
| bigTried | 8899 | 1 | — | 0120-giac-3.js |
| hpGet | 8900 | 1 | — | 0120-giac-3.js |
| selUnc | 8904 | 5 | — | 0120-giac-3.js |
| lineUsable | 8910 | 1 | — | 0120-giac-3.js |
| refApprox | 8912 | 7 | — | 0120-giac-3.js |
| refineRefs | 8923 | 36 | — | 0120-giac-3.js |
| askExact | 8969 | 8 | — | 0120-giac-3.js |
| askValue | 8977 | 14 | — | 0120-giac-3.js |
| sameAsShown | 8993 | 23 | — | 0120-giac-3.js |
| knowSure | 9018 | 26 | — | 0120-giac-3.js |
| sureRefs | 9045 | 6 | — | 0120-giac-3.js |
| lineAgain | 9056 | 1 | — | 0120-giac-3.js |
| ungrouped | 9057 | 1 | — | 0120-giac-3.js |
| bigExact | 9058 | 28 | — | 0120-giac-3.js |
| endsWithValue | 9099 | 11 | — | 0120-giac-3.js |
| startsWithValue | 9111 | 6 | — | 0120-giac-3.js |
| isFunctionName | 9117 | 4 | — | 0120-giac-3.js |
| insertResult | 9122 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 9160 | 9 | — | 0120-giac-3.js |
| dropTapMark | 9169 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 9171 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 9177 | 1 | — | 0120-giac-3.js |
| paintTapMark | 9178 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 9186 | 1 | — | 0120-giac-3.js |
| renderHistory | 9194 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 9233 | 6 | — | 0120-giac-3.js |
| drawOlder | 9239 | 16 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 9256 | 1 | — | 0120-giac-3.js |
| prettyExpr | 9260 | 12 | — | 0120-giac-3.js |
| seenExpr | 9273 | 1 | — | 0120-giac-3.js |
| historyItem | 9275 | 63 | — | 0120-giac-3.js |
| fitResultBox | 9340 | 21 | — | 0120-giac-3.js |
| fitMatrices | 9366 | 16 | — | 0120-giac-3.js |
| oneItems | 9389 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 9390 | 1 | — | 0120-giac-3.js |
| oneLineMay | 9391 | 11 | — | 0120-giac-3.js |
| oneLines | 9402 | 19 | — | 0120-giac-3.js |
| edgeFade | 9423 | 6 | — | 0120-giac-3.js |
| fadeSel | 9434 | 1 | — | 0120-giac-3.js |
| fadesIn | 9435 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 9448 | 9 | — | 0120-giac-3.js |
| bindLongPress | 9461 | 27 | — | 0120-giac-3.js |
| placeNumbers | 9495 | 16 | numQ | 0120-giac-3.js |
| lineFsMax | 9517 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9518 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9526 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9561 | 1 | — | 0120-giac-3.js |
| historyMenu | 9562 | 93 | — | 0120-giac-3.js |
| functionOfX | 9657 | 8 | — | 0130-next-steps-and-details-1.js |
| outerParens | 9666 | 5 | — | 0130-next-steps-and-details-1.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9681 | 59 | — | 0130-next-steps-and-details-1.js |
| percentStep | 9740 | 5 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9747 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9757 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9769 | 15 | — | 0130-next-steps-and-details-1.js |
| runStep | 9784 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9789 | 12 | — | 0130-next-steps-and-details-1.js |
| formSays | 9802 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9804 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9817 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9820 | 14 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9841 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9847 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9848 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9855 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9885 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9886 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9890 | 19 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9909 | 110 | — | 0130-next-steps-and-details-1.js |
| detailRows | 10028 | 41 | — | 0130-next-steps-and-details-1.js |
| openWhole | 10076 | 190 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 10266 | 64 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 10331 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 10366 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 10387 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 11501 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11515 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11518 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11524 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11525 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11542 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11546 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11547 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11559 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11569 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11631 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11671 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11804 | 7 | — | 0140-next-steps-and-details-2.js |
| leftMore | 11820 | 1 | — | 0145-sideways-mark.js |
| rightMore | 11820 | 1 | — | 0145-sideways-mark.js |
| sideDraw | 11821 | 49 | — | 0145-sideways-mark.js |
| sideSoon | 11870 | 1 | — | 0145-sideways-mark.js |
| sideFind | 11873 | 15 | — | 0145-sideways-mark.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11926 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11933 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11934 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11946 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11947 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11948 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11949 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11955 | 29 | histEdit | 0150-a-line-of-the.js |
| backToDraft | 11984 | 1 | — | 0150-a-line-of-the.js |
| markEditing | 11991 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 12003 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 12012 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 12028 | 47 | — | 0150-a-line-of-the.js |
| liveCell | 12082 | 40 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 12123 | 7 | — | 0150-a-line-of-the.js |
| caretX | 12132 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 12141 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 12150 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 12160 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 12176 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 12184 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 12190 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 12206 | 1 | — | 0150-a-line-of-the.js |
| endHistEdit | 12210 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 12222 | 1 | — | 0150-a-line-of-the.js |
| escRe | 12223 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 12225 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 12228 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 12234 | 12 | — | 0150-a-line-of-the.js |
| mayHide | 12250 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 12251 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 12253 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 12260 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 12281 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 12292 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 12303 | 19 | — | 0150-a-line-of-the.js |
| ownAns | 12326 | 9 | — | 0150-a-line-of-the.js |
| heldFor | 12336 | 6 | — | 0150-a-line-of-the.js |
| memValue | 12346 | 6 | — | 0150-a-line-of-the.js |
| memPut | 12353 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 12361 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 12362 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 12411 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 12415 | 12 | — | 0150-a-line-of-the.js |
| recalcNamed | 12427 | 45 | — | 0150-a-line-of-the.js |
| spreadAsked | 12481 | 7 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 12493 | 14 | — | 0150-a-line-of-the.js |
| defAbove | 12511 | 1 | — | 0150-a-line-of-the.js |
| namesOf | 12512 | 1 | — | 0150-a-line-of-the.js |
| usedInDef | 12513 | 1 | — | 0150-a-line-of-the.js |
| namesPast | 12513 | 1 | — | 0150-a-line-of-the.js |
| nameGone | 12513 | 1 | — | 0150-a-line-of-the.js |
| ownNames | 12517 | 11 | — | 0150-a-line-of-the.js |
| staleNote | 12528 | 1 | — | 0150-a-line-of-the.js |
| goneMessage | 12529 | 1 | — | 0150-a-line-of-the.js |
| giveLine | 12535 | 16 | — | 0150-a-line-of-the.js |
| giveNames | 12552 | 6 | — | 0150-a-line-of-the.js |
| namesBack | 12559 | 7 | — | 0150-a-line-of-the.js |
| editDependents | 12570 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 12578 | 25 | — | 0150-a-line-of-the.js |
| isAnsNow | 12606 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 12608 | 14 | — | 0150-a-line-of-the.js |
| redrawEntries | 12622 | 11 | — | 0150-a-line-of-the.js |
| revealHistLine | 12637 | 32 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12670 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12684 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12691 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12692 | 13 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12710 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12715 | 162 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12878 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12889 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12907 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12916 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12937 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12943 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12964 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12970 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12980 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12995 | 25 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 13028 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 13033 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 13072 | 12 | — | 0150-a-line-of-the.js |
| sheetName | 13100 | 4 | — | 0150-a-line-of-the.js |
| layers | 13104 | 18 | — | 0150-a-line-of-the.js |
| panel | 13124 | 40 | — | 0150-a-line-of-the.js |
| pinAnswer | 13170 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 13245 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 13276 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 13293 | 50 | — | 0150-a-line-of-the.js |
| openRates | 13344 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 13374 | 21 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 13402 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 13407 | 14 | — | 0160-examples.js |
| runStarter | 13421 | 6 | nextOpts | 0160-examples.js |
| inRadians | 13431 | 1 | — | 0160-examples.js |
| useExample | 13573 | 4 | — | 0160-examples.js |
| openExamples | 13577 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 13613 | 8 | — | 0170-catalogs.js |
| readCatalog | 13636 | 37 | — | 0170-catalogs.js |
| addPrefixed | 13706 | 8 | — | 0170-catalogs.js |
| addCurrencies | 13714 | 7 | — | 0170-catalogs.js |
| catName | 13762 | 1 | — | 0170-catalogs.js |
| openCatalog | 13932 | 67 | — | 0170-catalogs.js |
| localName | 14004 | 8 | — | 0170-catalogs.js |
| catalogRow | 14012 | 41 | — | 0170-catalogs.js |
| syntaxArgs | 14054 | 6 | — | 0170-catalogs.js |
| argSep | 14062 | 1 | — | 0170-catalogs.js |
| syntaxText | 14063 | 9 | — | 0170-catalogs.js |
| functionTemplate | 14074 | 4 | — | 0170-catalogs.js |
| useItem | 14078 | 5 | — | 0170-catalogs.js |
| unitText | 14121 | 5 | — | 0170-catalogs.js |
| loadSugData | 14126 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 14133 | 26 | sugData | 0170-catalogs.js |
| sugContext | 14161 | 16 | — | 0170-catalogs.js |
| lookupUnit | 14177 | 15 | — | 0170-catalogs.js |
| unitsIn | 14194 | 14 | — | 0170-catalogs.js |
| unitNote | 14208 | 1 | — | 0170-catalogs.js |
| conversionChips | 14271 | 13 | — | 0170-catalogs.js |
| nameChips | 14286 | 40 | — | 0170-catalogs.js |
| ownChips | 14327 | 7 | — | 0170-catalogs.js |
| unitCategory | 14335 | 4 | — | 0170-catalogs.js |
| showSuggest | 14339 | 11 | — | 0170-catalogs.js |
| applySuggest | 14351 | 21 | — | 0170-catalogs.js |
| ARG_WORDS | 14377 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 14419 | 62 | — | 0170-catalogs.js |
| argContext | 14487 | 18 | — | 0170-catalogs.js |
| updateArgHint | 14505 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 14542 | 19 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 14576 | 1 | — | 0180-plot.js |
| topParts | 14578 | 12 | — | 0180-plot.js |
| topEquals | 14591 | 9 | — | 0180-plot.js |
| polarText | 14601 | 1 | — | 0180-plot.js |
| lineItems | 14603 | 28 | — | 0180-plot.js |
| equal2dKey | 14635 | 1 | — | 0180-plot.js |
| equal2dFor | 14636 | 9 | — | 0180-plot.js |
| plotItems | 14645 | 7 | — | 0180-plot.js |
| itemDefines | 14655 | 1 | — | 0180-plot.js |
| boxKind | 14670 | 1 | — | 0180-plot.js |
| tRange | 14672 | 1 | — | 0180-plot.js |
| sampleCurve | 14674 | 28 | — | 0180-plot.js |
| marchCells | 14704 | 48 | — | 0180-plot.js |
| gridAxis | 14752 | 1 | — | 0180-plot.js |
| computeImplicit | 14754 | 50 | — | 0180-plot.js |
| implicitWindow | 14805 | 8 | — | 0180-plot.js |
| shownExpr | 14816 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14828 | 1 | — | 0190-sliders.js |
| fkLetters | 14831 | 4 | — | 0190-sliders.js |
| sliderLetters | 14835 | 10 | — | 0190-sliders.js |
| withSliders | 14846 | 4 | — | 0190-sliders.js |
| sliderOf | 14853 | 9 | — | 0190-sliders.js |
| sliderSet | 14862 | 5 | — | 0190-sliders.js |
| sliderValues | 14867 | 5 | — | 0190-sliders.js |
| sliderShown | 14872 | 1 | — | 0190-sliders.js |
| sliderBox | 14875 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 15003 | 22 | — | 0190-sliders.js |
| sliderGif | 15027 | 39 | — | 0190-sliders.js |
| frameWithBand | 15067 | 12 | — | 0190-sliders.js |
| closedCurve | 15081 | 6 | — | 0190-sliders.js |
| selfCrossings | 15093 | 35 | — | 0190-sliders.js |
| crossesItself | 15128 | 40 | — | 0190-sliders.js |
| polarCover | 15177 | 42 | — | 0190-sliders.js |
| overlapShare | 15219 | 38 | — | 0190-sliders.js |
| polarAreaParts | 15259 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 15290 | 1 | — | 0190-sliders.js |
| curveValue | 15291 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 15312 | 23 | — | 0190-sliders.js |
| computeCurves | 15335 | 12 | — | 0190-sliders.js |
| curvesBox | 15348 | 8 | — | 0190-sliders.js |
| drawCurves | 15356 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 15376 | 10 | — | 0190-sliders.js |
| openPlot | 15386 | 213 | — | 0190-sliders.js |
| openPlotWith | 15607 | 30 | — | 0190-sliders.js |
| askEngine | 15642 | 4 | — | 0190-sliders.js |
| askNumber | 15651 | 4 | — | 0190-sliders.js |
| askText | 15657 | 1 | — | 0190-sliders.js |
| withoutC | 15661 | 8 | — | 0190-sliders.js |
| applyPending | 15670 | 45 | — | 0190-sliders.js |
| compute | 15729 | 100 | — | 0190-sliders.js |
| autoView | 15829 | 58 | — | 0190-sliders.js |
| ctlRoom | 15888 | 4 | — | 0190-sliders.js |
| withoutRoom | 15893 | 5 | — | 0190-sliders.js |
| gifRoom | 15899 | 5 | — | 0190-sliders.js |
| niceStep | 15904 | 6 | — | 0190-sliders.js |
| fmt | 15911 | 7 | — | 0190-sliders.js |
| gridValues | 15920 | 8 | — | 0190-sliders.js |
| viewOk | 15929 | 4 | — | 0190-sliders.js |
| draw | 15933 | 108 | — | 0190-sliders.js |
| gripX | 16043 | 1 | — | 0190-sliders.js |
| drawAreaEdges | 16044 | 28 | — | 0190-sliders.js |
| shortValue | 16074 | 10 | — | 0190-sliders.js |
| zoom | 16084 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 16115 | 134 | — | 0190-sliders.js |
| showPoint | 16249 | 22 | — | 0190-sliders.js |
| setItems | 16272 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 16304 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 16352 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 16353 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 16358 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 16377 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 16381 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 16382 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 16397 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 16426 | 10 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 16440 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 16465 | 53 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 16528 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 16533 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 16534 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 16536 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 16540 | 10 | — | 0210-integrals-for-lengths-areas.js |
| arcText | 16552 | 13 | — | 0210-integrals-for-lengths-areas.js |
| symText | 16566 | 5 | — | 0210-integrals-for-lengths-areas.js |
| surfaceText | 16572 | 4 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 16581 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 16607 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 16625 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 16649 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 16661 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 16670 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 16673 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 16675 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 16683 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 16703 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 16726 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 16734 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 16736 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 16750 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 16776 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 16778 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 16784 | 15 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16806 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16808 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16828 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16851 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16857 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16865 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16887 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16918 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16924 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16934 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16966 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16986 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16988 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16998 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 17016 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 17024 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 17033 | 27 | — | 0220-only-where-the-functions.js |
| intersectParts | 17063 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 17075 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 17088 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 17090 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 17095 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 17101 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 17102 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 17104 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 17105 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 17112 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 17122 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 17130 | 51 | — | 0220-only-where-the-functions.js |
| cuspsOf | 17182 | 19 | — | 0220-only-where-the-functions.js |
| arcByValues | 17203 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 17208 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 17216 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 17231 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 17263 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 17332 | 65 | — | 0230-area.js |
| syncAreaBox | 17398 | 8 | — | 0230-area.js |
| setAreaOpen | 17408 | 11 | — | 0230-area.js |
| revToggled | 17421 | 11 | — | 0230-area.js |
| revFailed | 17440 | 6 | — | 0230-area.js |
| revLit | 17446 | 1 | — | 0230-area.js |
| revTo3d | 17447 | 25 | — | 0230-area.js |
| revHint | 17474 | 13 | — | 0230-area.js |
| revReady | 17489 | 7 | — | 0230-area.js |
| buildShapes | 17500 | 27 | — | 0230-area.js |
| buildShapes2d | 17527 | 1 | — | 0230-area.js |
| drawShape2d | 17530 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 17542 | 23 | — | 0230-area.js |
| areaG | 17565 | 1 | — | 0230-area.js |
| areaTyped | 17569 | 1 | — | 0230-area.js |
| areaPairChanged | 17570 | 69 | — | 0230-area.js |
| areaEdgeMoved | 17642 | 16 | — | 0230-area.js |
| findCrossings | 17662 | 52 | — | 0230-area.js |
| crossingsOver | 17717 | 12 | — | 0230-area.js |
| placeDigits | 17732 | 1 | — | 0230-area.js |
| short | 17733 | 1 | — | 0230-area.js |
| splitRoots | 17735 | 8 | — | 0230-area.js |
| computeArea | 17746 | 12 | — | 0230-area.js |
| areaNotDrawn | 17759 | 10 | — | 0230-area.js |
| areaKey | 17770 | 4 | — | 0230-area.js |
| showAreaMode | 17774 | 7 | — | 0230-area.js |
| setAreaMode | 17781 | 11 | — | 0230-area.js |
| revealArea | 17793 | 9 | — | 0230-area.js |
| computeAreaOnly | 17803 | 95 | — | 0230-area.js |
| seriesY | 17900 | 11 | — | 0230-area.js |
| drawArea | 17911 | 88 | — | 0230-area.js |
| fmtK | 18000 | 5 | — | 0230-area.js |
| revState | 18006 | 4 | — | 0230-area.js |
| revUndoable | 18010 | 12 | — | 0230-area.js |
| revRestore | 18022 | 7 | — | 0230-area.js |
| revOpen | 18030 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 18049 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 18050 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 18052 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 18057 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 18069 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 18072 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 18085 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 18100 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 18149 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 18156 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 18163 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 18174 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 18197 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 18218 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 18232 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 18242 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 18246 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 18301 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 18303 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 18449 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 18476 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 18567 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 18713 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 18745 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 18758 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 18774 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 18775 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 18777 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 18789 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 18802 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 18809 | 4 | — | 0240-solids-of-revolution.js |
| radText | 18813 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18824 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 19030 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 19047 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 19213 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 19231 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 19234 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 19258 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 19278 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 19285 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 19310 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 19323 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 19389 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 19502 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 19537 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 19550 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 19580 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 19602 | 1 | — | 0260-volume.js |
| shapeTo3d | 19604 | 7 | — | 0260-volume.js |
| buildVolume3d | 19611 | 147 | — | 0260-volume.js |
| volumeAuto | 19760 | 10 | — | 0260-volume.js |
| volumeAndSurface | 19772 | 7 | — | 0260-volume.js |
| drawSphere | 19781 | 26 | — | 0260-volume.js |
| clearVolume | 19808 | 8 | — | 0260-volume.js |
| setVolumeShade | 19818 | 15 | — | 0260-volume.js |
| solidNow | 19841 | 7 | — | 0260-volume.js |
| showSolidValues | 19848 | 17 | — | 0260-volume.js |
| solidRefresh | 19866 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19871 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19878 | 30 | — | 0260-volume.js |
| volumeSetup | 19909 | 10 | — | 0260-volume.js |
| realRegion | 19929 | 10 | — | 0260-volume.js |
| findRealRegion | 19939 | 58 | — | 0260-volume.js |
| signChanges | 19998 | 9 | — | 0260-volume.js |
| polar | 20007 | 1 | — | 0260-volume.js |
| regionExpr | 20010 | 6 | — | 0260-volume.js |
| regionNumeric | 20018 | 10 | — | 0260-volume.js |
| regionDigits | 20029 | 1 | — | 0260-volume.js |
| regionExact | 20035 | 1 | — | 0260-volume.js |
| regionIntegral | 20038 | 8 | — | 0260-volume.js |
| aboutValue | 20047 | 1 | — | 0260-volume.js |
| computeVolume | 20050 | 32 | — | 0260-volume.js |
| encOffer | 20085 | 9 | — | 0260-volume.js |
| computeSurface | 20096 | 71 | — | 0260-volume.js |
| encD | 20190 | 1 | — | 0260-volume.js |
| encGrid | 20192 | 5 | — | 0260-volume.js |
| encParts | 20198 | 22 | — | 0260-volume.js |
| encEdge | 20222 | 14 | — | 0260-volume.js |
| nearSimples | 20237 | 12 | — | 0260-volume.js |
| nearSimple | 20249 | 1 | — | 0260-volume.js |
| shiftSq | 20251 | 1 | — | 0260-volume.js |
| encValues | 20253 | 1 | — | 0260-volume.js |
| encRound | 20255 | 39 | — | 0260-volume.js |
| encRect | 20296 | 33 | — | 0260-volume.js |
| encSum | 20331 | 28 | — | 0260-volume.js |
| encNumeric | 20361 | 6 | — | 0260-volume.js |
| encText | 20368 | 12 | — | 0260-volume.js |
| encExpr | 20382 | 13 | — | 0260-volume.js |
| encIntegral | 20397 | 20 | — | 0260-volume.js |
| encRegion | 20420 | 34 | — | 0260-volume.js |
| computeEnclosed | 20455 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 20545 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 20546 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 20559 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 20571 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 20592 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 20594 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 20694 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 20767 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 20784 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 20784 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 20786 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 20794 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 20809 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 20817 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20823 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20858 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20868 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20880 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20964 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20970 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20979 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 21058 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 21060 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 21069 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 21094 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 21125 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 21191 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 21211 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 21224 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 21235 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 21236 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 21242 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 21300 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 21301 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 21301 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 21302 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 21303 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 21304 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 21305 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 21342 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 21356 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 21357 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 21363 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 21387 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 21396 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 21431 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 21438 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 21441 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 21448 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 21466 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 21473 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 21501 | 6 | — | 0290-3d-plot-1.js |
| hexRgb | 21507 | 1 | — | 0290-3d-plot-1.js |
| build3d | 21508 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 21698 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 21711 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 21761 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 21769 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 21785 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21819 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21837 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21838 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21845 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21851 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21863 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21868 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21883 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21902 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21923 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21973 | 10 | — | 0290-3d-plot-1.js |
| labText | 21984 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21987 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21988 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21999 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 22014 | 4 | — | 0290-3d-plot-1.js |
| startFill | 22019 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 22038 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 22053 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 22082 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 22084 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 22086 | 1 | — | 0290-3d-plot-1.js |
| digits | 22088 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 22098 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 22102 | 5 | — | 0290-3d-plot-1.js |
| digRound | 22109 | 29 | — | 0290-3d-plot-1.js |
| digText | 22139 | 8 | — | 0290-3d-plot-1.js |
| digPic | 22148 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 22150 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 22152 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 22156 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 22168 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 22248 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 22257 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 22273 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 22280 | 172 | — | 0290-3d-plot-1.js |
| legend3d | 22455 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 22482 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 22511 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 22532 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 22544 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 22557 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 22570 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 22628 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 22631 | 12 | — | 0290-3d-plot-1.js |
| specRims | 22660 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 22738 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 22769 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 22810 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22855 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22862 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22868 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22877 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22882 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22888 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22889 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22890 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22894 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22895 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22896 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22904 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22956 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22980 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 23037 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 23067 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 23100 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 23124 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 23131 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 23190 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 23197 | 177 | — | 0300-3d-plot-2.js |
| matLook | 23408 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 23427 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 23470 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 23473 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 23474 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 23476 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 23480 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 23486 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 23601 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 23650 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 23670 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 23805 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23818 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23875 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23996 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 24161 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 24204 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 24405 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 24426 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 24428 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 24439 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 24458 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 24489 | 1 | — | 0310-3d-plot-3.js |
| pp | 24491 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 24494 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 24501 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 24511 | 5 | — | 0310-3d-plot-3.js |
| earClip | 24518 | 32 | — | 0310-3d-plot-3.js |
| revolve | 24556 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 24596 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 24604 | 5 | — | 0310-3d-plot-3.js |
| extrude | 24611 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 24641 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 24643 | 5 | — | 0310-3d-plot-3.js |
| headPts | 24650 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 24667 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 24681 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 24756 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24871 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24941 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24970 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 25023 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 25048 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 25107 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 25119 | 251 | — | 0310-3d-plot-3.js |
| modelData | 25371 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 25375 | 788 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 26164 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 26177 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 26198 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 26229 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 26449 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 26450 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 26452 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 26461 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 26462 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 26466 | 6 | — | 0330-shapes-area-length-volume.js |
| headVolume | 26474 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 26475 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 26481 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 26492 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 26493 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 26506 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 26539 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 26553 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 26573 | 18 | — | 0330-shapes-area-length-volume.js |
| tankPic | 26595 | 21 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 26618 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 26638 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 26655 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 26660 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 26666 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 26680 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 26681 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 26706 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 26732 | 11 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 26746 | 23 | — | 0330-shapes-area-length-volume.js |
| geoPlain | 26771 | 9 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 26781 | 7 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 26791 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 26818 | 537 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 27365 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 27371 | 1 | — | 0340-solid-from-a-profile.js |
| pfRises | 27375 | 1 | — | 0340-solid-from-a-profile.js |
| pfDec | 27376 | 1 | — | 0340-solid-from-a-profile.js |
| pfFrom | 27377 | 5 | — | 0340-solid-from-a-profile.js |
| pfPoints | 27383 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 27402 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 27460 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 27464 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 27470 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 27478 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 27491 | 211 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 27705 | 50 | sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 27762 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 27765 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 27768 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 27769 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 27770 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 27796 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 27803 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 27815 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 27824 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 27844 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27867 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27873 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27877 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27896 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27934 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27978 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 28012 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 28014 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 28015 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 28021 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 28023 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 28035 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 28048 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 28060 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 28071 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 28090 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 28103 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 28125 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 28132 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 28144 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 28149 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 28194 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 28222 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 28237 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 28285 | 247 | — | 0370-volume-from-measured-values.js |
| showSphere | 28533 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 28558 | 14 | — | 0380-user-definitions.js |
| noteNames | 28573 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 28592 | 8 | — | 0380-user-definitions.js |
| noArgument | 28601 | 1 | — | 0380-user-definitions.js |
| savedForm | 28603 | 5 | — | 0380-user-definitions.js |
| defineAgain | 28608 | 30 | — | 0380-user-definitions.js |
| renameDef | 28642 | 9 | — | 0380-user-definitions.js |
| keepSaved | 28653 | 5 | — | 0380-user-definitions.js |
| defsNow | 28709 | 4 | — | 0380-user-definitions.js |
| definitionBack | 28715 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 28731 | 1 | — | 0380-user-definitions.js |
| openDefs | 28732 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 28887 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 28895 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 28914 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28949 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28960 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28961 | 5 | — | 0400-history-search-selection.js |
| againFor | 28969 | 1 | — | 0400-history-search-selection.js |
| openHistSearch | 28976 | 6 | — | 0400-history-search-selection.js |
| closeHistSearch | 28983 | 8 | histQuery | 0400-history-search-selection.js |
| filterSoon | 28993 | 4 | — | 0400-history-search-selection.js |
| filterHistory | 28997 | 27 | — | 0400-history-search-selection.js |
| fitSelBar | 29045 | 9 | — | 0400-history-search-selection.js |
| openHistSelect | 29057 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 29078 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 29090 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 29103 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 29116 | 1 | — | 0400-history-search-selection.js |
| selParts | 29120 | 9 | — | 0400-history-search-selection.js |
| updateSelected | 29129 | 48 | — | 0400-history-search-selection.js |
| selKey | 29182 | 1 | — | 0400-history-search-selection.js |
| selJudge | 29183 | 27 | — | 0400-history-search-selection.js |
| selUnitsWhy | 29211 | 22 | — | 0400-history-search-selection.js |
| lineDecimal | 29240 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 29248 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 29277 | 6 | — | 0400-history-search-selection.js |
| sameUnit | 29284 | 12 | — | 0400-history-search-selection.js |
| numbersOf | 29298 | 15 | — | 0400-history-search-selection.js |
| putSum | 29314 | 37 | — | 0400-history-search-selection.js |
| selMore | 29351 | 37 | — | 0400-history-search-selection.js |
| numbersTo | 29389 | 5 | — | 0400-history-search-selection.js |
| copySelected | 29394 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 29406 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 29407 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 29423 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 29432 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 29470 | 12 | — | 0410-memory-keys.js |
| memDecimal | 29484 | 7 | — | 0410-memory-keys.js |
| showMemory | 29491 | 12 | — | 0410-memory-keys.js |
| memOp | 29509 | 19 | memory | 0410-memory-keys.js |
| unitNow | 29529 | 1 | — | 0410-memory-keys.js |
| memRecall | 29538 | 3 | — | 0410-memory-keys.js |
| memAdd | 29543 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_26 | 29618 | 11 | — | 0420-what-is-new.js |
| NEWS_251 | 29629 | 5 | — | 0420-what-is-new.js |
| NEWS_25 | 29634 | 13 | — | 0420-what-is-new.js |
| NEWS_24 | 29649 | 17 | — | 0420-what-is-new.js |
| NEWS_231 | 29667 | 15 | — | 0420-what-is-new.js |
| NEWS_23 | 29682 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 29699 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 29704 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 29721 | 9 | — | 0420-what-is-new.js |
| newsOlder | 29731 | 5 | — | 0420-what-is-new.js |
| CARDS | 29738 | 11 | — | 0420-what-is-new.js |
| tryTextbook | 29750 | 5 | — | 0420-what-is-new.js |
| closeNews | 29757 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 29758 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 29802 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 29825 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 29826 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 29829 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 29840 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 29842 | 4 | — | 0430-display-digits-per-screen.js |
| deviceRegion | 29870 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 29876 | 7 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 29884 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 29889 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 29899 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 29949 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 29951 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 29967 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 29977 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 29987 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 29995 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 29997 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 30018 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 30040 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 30058 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 30067 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 30084 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 30087 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 30093 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 30102 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 30112 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 30123 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 30148 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 30152 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 30159 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 30180 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 30181 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 30195 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 30201 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 30207 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 30222 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 30326 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 30333 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 30361 | 4 | — | 0440-everyday-calculations.js |
| readBox | 30367 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 30376 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 30383 | 4 | — | 0440-everyday-calculations.js |
| monthsOf | 30390 | 1 | — | 0440-everyday-calculations.js |
| decOf | 30396 | 3 | — | 0440-everyday-calculations.js |
| decShown | 30401 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 30406 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 30407 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 30408 | 7 | — | 0440-everyday-calculations.js |
| numBox | 30417 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 30422 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 30433 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 30440 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 30464 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 30467 | 12 | — | 0440-everyday-calculations.js |
| notNumber | 30481 | 1 | — | 0440-everyday-calculations.js |
| oddBox | 30482 | 4 | — | 0440-everyday-calculations.js |
| toolSaved | 30491 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 30522 | 1 | — | 0440-everyday-calculations.js |
| taxRates | 30532 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 30537 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 30540 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 30543 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 30547 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 30558 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 30577 | 258 | — | 0440-everyday-calculations.js |
| showTable | 30837 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 30854 | 1 | — | 0440-everyday-calculations.js |
| csvText | 30856 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 30864 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 30868 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 30875 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 30884 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 30891 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 30898 | 14 | — | 0440-everyday-calculations.js |
| ROUNDING | 30921 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 30922 | 1 | — | 0440-everyday-calculations.js |
| kindOfRead | 30928 | 4 | — | 0440-everyday-calculations.js |
| unitButtons | 30932 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 30944 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 30958 | 63 | — | 0440-everyday-calculations.js |
| openPercentTool | 31022 | 29 | — | 0440-everyday-calculations.js |
| PIECE | 31055 | 1 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 31056 | 81 | — | 0440-everyday-calculations.js |
| splitExact | 31145 | 13 | — | 0440-everyday-calculations.js |
| moneyExamples | 31162 | 4 | — | 0440-everyday-calculations.js |
| amountSaid | 31167 | 6 | — | 0440-everyday-calculations.js |
| openSplitTool | 31173 | 33 | — | 0440-everyday-calculations.js |
| fxOf | 31211 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 31213 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 31215 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 31218 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 31225 | 1 | — | 0440-everyday-calculations.js |
| grown | 31228 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 31233 | 111 | — | 0440-everyday-calculations.js |
| yearLabel | 31347 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 31349 | 34 | — | 0440-everyday-calculations.js |
| investLine | 31389 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 31396 | 1 | — | 0445-everyday-calculations-2.js |
| money | 31398 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 31399 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 31401 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 31401 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 31403 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 31405 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 31408 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 31412 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 31412 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 31414 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 31415 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 31416 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 31418 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 31420 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 31433 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 31437 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 31438 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 31442 | 57 | — | 0445-everyday-calculations-2.js |
| buyParts | 31502 | 8 | — | 0445-everyday-calculations-2.js |
| buyLine | 31510 | 7 | — | 0445-everyday-calculations-2.js |
| buyLines | 31517 | 10 | — | 0445-everyday-calculations-2.js |
| buyPairs | 31532 | 88 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 31621 | 93 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 31720 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 31794 | 49 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 31845 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 31922 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 31966 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 31976 | 58 | — | 0445-everyday-calculations-2.js |
| eraOf | 32038 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 32045 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 32047 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 32067 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 32068 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 32069 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 32071 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 32074 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 32075 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 32121 | 18 | — | 0445-everyday-calculations-2.js |
| hmText | 32139 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 32143 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 32149 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 32155 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 32202 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 32218 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 32220 | 5 | — | 0460-statistics-1.js |
| statNum | 32226 | 12 | — | 0460-statistics-1.js |
| statNumAll | 32241 | 5 | — | 0460-statistics-1.js |
| statVal | 32250 | 4 | — | 0460-statistics-1.js |
| statPlain | 32262 | 3 | — | 0460-statistics-1.js |
| statTextTo | 32273 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 32285 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 32297 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 32310 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 32317 | 4 | — | 0460-statistics-1.js |
| statMedian | 32327 | 1 | — | 0460-statistics-1.js |
| statSum | 32331 | 5 | — | 0460-statistics-1.js |
| statDevs | 32338 | 4 | — | 0460-statistics-1.js |
| statOne | 32343 | 17 | — | 0460-statistics-1.js |
| allSame | 32363 | 1 | — | 0460-statistics-1.js |
| statLine | 32366 | 17 | — | 0460-statistics-1.js |
| statR2 | 32386 | 9 | — | 0460-statistics-1.js |
| statModels | 32396 | 112 | — | 0460-statistics-1.js |
| NOTE_EX | 32521 | 5 | — | 0460-statistics-1.js |
| noteAmount | 32535 | 1 | — | 0460-statistics-1.js |
| notePut | 32536 | 1 | — | 0460-statistics-1.js |
| noteSum | 32537 | 1 | — | 0460-statistics-1.js |
| cellPut | 32540 | 1 | — | 0460-statistics-1.js |
| cellSum | 32541 | 1 | — | 0460-statistics-1.js |
| noteExpand | 32542 | 21 | — | 0460-statistics-1.js |
| slipKey | 32591 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 32593 | 155 | — | 0460-statistics-1.js |
| importDecode | 32765 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 32783 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 32804 | 7 | — | 0460-statistics-1.js |
| importParse | 32812 | 33 | — | 0460-statistics-1.js |
| importFailText | 32845 | 12 | — | 0460-statistics-1.js |
| messageSheet | 32859 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 32874 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 32950 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 32974 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 32980 | 2 | — | 0460-statistics-1.js |
| noteWord | 32984 | 1 | — | 0460-statistics-1.js |
| noteUses | 32986 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 33000 | 708 | statImport | 0460-statistics-1.js |
| statLgamma | 33713 | 9 | — | 0470-statistics-2.js |
| DISTS | 33723 | 7 | — | 0470-statistics-2.js |
| distCheck | 33732 | 7 | — | 0470-statistics-2.js |
| distPdf | 33740 | 14 | — | 0470-statistics-2.js |
| distMoments | 33775 | 7 | — | 0470-statistics-2.js |
| distRange | 33782 | 8 | — | 0470-statistics-2.js |
| distExpr | 33796 | 14 | — | 0470-statistics-2.js |
| chisqQuantile | 33811 | 12 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 33831 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 33874 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 33902 | 15 | — | 0470-statistics-2.js |
| niceTicks | 33918 | 8 | — | 0470-statistics-2.js |
| tickNum | 33926 | 1 | — | 0470-statistics-2.js |
| binStep | 33930 | 10 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 33941 | 1 | — | 0470-statistics-2.js |
| fitLocked | 33943 | 1 | — | 0470-statistics-2.js |
| statsNow | 33949 | 1 | — | 0470-statistics-2.js |
| statsWith | 33956 | 7 | — | 0470-statistics-2.js |
| statOneDec | 33968 | 20 | — | 0470-statistics-2.js |
| statSqrt | 33991 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 34005 | 753 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 34762 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 34768 | 5 | — | 0470-statistics-2.js |
| unitKind | 34786 | 1 | — | 0470-statistics-2.js |
| convUnits | 34789 | 1 | — | 0470-statistics-2.js |
| unitShort | 34791 | 1 | — | 0470-statistics-2.js |
| unitName | 34793 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 34795 | 1 | — | 0470-statistics-2.js |
| unitKindName | 34796 | 1 | — | 0470-statistics-2.js |
| unitGroup | 34798 | 1 | — | 0470-statistics-2.js |
| unitBeside | 34800 | 4 | — | 0470-statistics-2.js |
| plainText | 34810 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 34812 | 6 | — | 0470-statistics-2.js |
| currencySign | 34819 | 6 | — | 0470-statistics-2.js |
| currencyOtherSigns | 34826 | 5 | — | 0470-statistics-2.js |
| unitFlag | 34832 | 1 | — | 0470-statistics-2.js |
| usualUnits | 34834 | 2 | — | 0470-statistics-2.js |
| lastUnits | 34837 | 1 | — | 0470-statistics-2.js |
| unitParts | 34839 | 13 | — | 0470-statistics-2.js |
| unitWords | 34853 | 1 | — | 0470-statistics-2.js |
| unitFind | 34855 | 21 | — | 0470-statistics-2.js |
| pickUnit | 34877 | 33 | — | 0470-statistics-2.js |
| openConverter | 34912 | 5 | — | 0470-statistics-2.js |
| convertPane | 34924 | 6 | — | 0470-statistics-2.js |
| buildConverter | 34931 | 260 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolMatches | 35395 | 7 | — | 0480-tools-1.js |
| toolTexts | 35407 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 35420 | 1 | — | 0480-tools-1.js |
| loadIT0 | 35429 | 4 | — | 0480-tools-1.js |
| toolMoment | 35438 | 1 | — | 0480-tools-1.js |
| toolCopy | 35439 | 1 | — | 0480-tools-1.js |
| toolKeep | 35440 | 1 | — | 0480-tools-1.js |
| toolMemo | 35442 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 35443 | 1 | — | 0480-tools-1.js |
| itApi | 35444 | 8 | — | 0480-tools-1.js |
| loadCAD | 35453 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 35459 | 4 | — | 0480-tools-1.js |
| cadApi | 35463 | 12 | — | 0480-tools-1.js |
| openCAD | 35475 | 4 | — | 0480-tools-1.js |
| pickCad | 35481 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 35506 | 8 | — | 0480-tools-1.js |
| cadArrived | 35514 | 26 | — | 0480-tools-1.js |
| loadAR | 35541 | 1 | — | 0480-tools-1.js |
| loadAR0 | 35544 | 4 | — | 0480-tools-1.js |
| arApi | 35550 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 35557 | 3 | — | 0480-tools-1.js |
| loadTech | 35563 | 4 | — | 0480-tools-1.js |
| jsonOf | 35567 | 1 | — | 0480-tools-1.js |
| techApi | 35568 | 23 | — | 0480-tools-1.js |
| openTech | 35591 | 3 | — | 0480-tools-1.js |
| openToolLine | 35595 | 1 | — | 0480-tools-1.js |
| itKindOf | 35600 | 17 | — | 0480-tools-1.js |
| itWork | 35617 | 4 | — | 0480-tools-1.js |
| itPreview | 35622 | 8 | — | 0480-tools-1.js |
| itCommit | 35631 | 13 | — | 0480-tools-1.js |
| updateItBand | 35647 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 35663 | 3 | — | 0480-tools-1.js |
| useTool | 35666 | 12 | — | 0480-tools-1.js |
| toolRow | 35678 | 5 | — | 0480-tools-1.js |
| openTools | 35684 | 61 | — | 0480-tools-1.js |
| PH_CATS | 35754 | 2 | — | 0480-tools-1.js |
| PV | 35757 | 23 | — | 0480-tools-1.js |
| PHYS | 35782 | 146 | — | 0480-tools-1.js |
| typedSig | 35930 | 8 | — | 0480-tools-1.js |
| sigRound | 35942 | 17 | — | 0480-tools-1.js |
| unitShow | 35960 | 1 | — | 0480-tools-1.js |
| supNum | 35961 | 1 | — | 0480-tools-1.js |
| unitDim | 35964 | 8 | — | 0480-tools-1.js |
| closedExpr | 35975 | 1 | — | 0480-tools-1.js |
| physValue | 35976 | 16 | — | 0480-tools-1.js |
| physParse | 35993 | 6 | — | 0480-tools-1.js |
| physAsk | 36012 | 1 | — | 0480-tools-1.js |
| physGate | 36014 | 25 | — | 0480-tools-1.js |
| physSolve | 36039 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 36091 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 36288 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 36289 | 1 | — | 0480-tools-1.js |
| prRng | 36292 | 5 | — | 0480-tools-1.js |
| prGcd | 36297 | 1 | — | 0480-tools-1.js |
| prQ | 36298 | 1 | — | 0480-tools-1.js |
| prQtext | 36299 | 1 | — | 0480-tools-1.js |
| prPoly | 36302 | 9 | — | 0480-tools-1.js |
| prMake | 36312 | 75 | — | 0480-tools-1.js |
| prSteps | 36388 | 1 | — | 0480-tools-1.js |
| prAsk | 36389 | 6 | — | 0480-tools-1.js |
| prAnswer | 36396 | 8 | — | 0480-tools-1.js |
| prParts | 36405 | 7 | — | 0480-tools-1.js |
| prJudge | 36413 | 23 | — | 0480-tools-1.js |
| prHint | 36437 | 11 | — | 0480-tools-1.js |
| prRedo | 36448 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 36449 | 1 | — | 0480-tools-1.js |
| prRedoDel | 36450 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 36454 | 2 | — | 0480-tools-1.js |
| prIsIT | 36456 | 1 | — | 0480-tools-1.js |
| prSub | 36457 | 1 | — | 0480-tools-1.js |
| prGroup4 | 36458 | 1 | — | 0480-tools-1.js |
| prMakeIT | 36459 | 76 | — | 0480-tools-1.js |
| prAskIT | 36535 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 36561 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 36573 | 18 | — | 0480-tools-1.js |
| prHintIT | 36592 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 36620 | 32 | — | 0480-tools-1.js |
| itGoName | 36768 | 6 | — | 0490-tools-2.js |
| itGo | 36774 | 4 | — | 0490-tools-2.js |
| itIndexInto | 36779 | 23 | — | 0490-tools-2.js |
| openITIndex | 36802 | 12 | — | 0490-tools-2.js |
| prPrintPage | 36816 | 13 | — | 0490-tools-2.js |
| prPrint | 36829 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 36839 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 36949 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 37033 | 1 | — | 0490-tools-2.js |
| cardOf | 37042 | 1 | — | 0490-tools-2.js |
| levelName | 37043 | 1 | — | 0490-tools-2.js |
| openLearn | 37044 | 31 | — | 0490-tools-2.js |
| cardGraph | 37076 | 37 | — | 0490-tools-2.js |
| cardExample | 37117 | 18 | — | 0490-tools-2.js |
| cardSection | 37135 | 1 | — | 0490-tools-2.js |
| symLearned | 37152 | 1 | — | 0490-tools-2.js |
| symDictInto | 37153 | 25 | — | 0490-tools-2.js |
| symExample | 37182 | 7 | — | 0490-tools-2.js |
| symSlider | 37190 | 28 | — | 0490-tools-2.js |
| openSymCard | 37219 | 25 | — | 0490-tools-2.js |
| openSymPractice | 37246 | 33 | — | 0490-tools-2.js |
| openCard | 37280 | 35 | — | 0490-tools-2.js |
| autoArgs | 37316 | 1 | — | 0490-tools-2.js |
| openAutoCard | 37317 | 28 | — | 0490-tools-2.js |
| keyWhere | 37349 | 8 | — | 0490-tools-2.js |
| howShown | 37357 | 1 | — | 0490-tools-2.js |
| howGo | 37358 | 1 | — | 0490-tools-2.js |
| howRow | 37359 | 9 | — | 0490-tools-2.js |
| cardForLine | 37369 | 24 | — | 0490-tools-2.js |
| cardKeys | 37394 | 1 | — | 0490-tools-2.js |
| cardHow | 37399 | 7 | — | 0490-tools-2.js |
| lsE | 37407 | 1 | — | 0490-tools-2.js |
| lsS | 37408 | 1 | — | 0490-tools-2.js |
| ownText | 37410 | 1 | — | 0490-tools-2.js |
| lessonFill | 37421 | 10 | — | 0490-tools-2.js |
| prHow | 37433 | 1 | — | 0490-tools-2.js |
| unitSheet | 37436 | 10 | — | 0490-tools-2.js |
| newestLine | 37449 | 1 | — | 0490-tools-2.js |
| openToolId | 37450 | 1 | — | 0490-tools-2.js |
| open3dTry | 37452 | 7 | — | 0490-tools-2.js |
| needLine | 37459 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 37460 | 36 | — | 0490-tools-2.js |
| openAppCard | 37496 | 9 | — | 0490-tools-2.js |
| ownFormulas | 37515 | 4 | — | 0490-tools-2.js |
| openAreaTool | 37520 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 37528 | 7 | — | 0490-tools-2.js |
| TYPED_FORMS | 37538 | 22 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 37572 | 8 | — | 0500-lists.js |
| openLists | 37580 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 37604 | 2 | — | 0510-result-actions.js |
| copyActs | 37606 | 1 | — | 0510-result-actions.js |
| valueSheet | 37607 | 6 | — | 0510-result-actions.js |
| resultSheet | 37621 | 11 | — | 0510-result-actions.js |
| shownToEngine | 37634 | 7 | — | 0510-result-actions.js |
| keepResult | 37649 | 8 | — | 0510-result-actions.js |
| keepResultLine | 37659 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| settingsSearch | 37845 | 24 | — | 0520-settings.js |
| openSettings | 37869 | 209 | S, lastSaved | 0520-settings.js |
| settingsChanged | 38078 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 38120 | 1 | — | 0520-settings.js |
| updateChips | 38121 | 12 | — | 0520-settings.js |
| fitBar | 38141 | 6 | — | 0520-settings.js |
| fitEntry | 38167 | 33 | — | 0520-settings.js |
| fieldInSight | 38202 | 6 | — | 0520-settings.js |
| setPrecisionNow | 38212 | 10 | — | 0520-settings.js |
| precisionOther | 38223 | 6 | — | 0520-settings.js |
| cycle | 38229 | 7 | — | 0520-settings.js |
| quickNow | 38240 | 1 | — | 0520-settings.js |
| quickSheet | 38241 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 38263 | 6 | — | 0520-settings.js |
| saveSettings | 38274 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 38292 | 5 | — | 0530-about.js |
| shareApp | 38298 | 6 | — | 0530-about.js |
| sendFeedback | 38306 | 9 | — | 0530-about.js |
| openAbout | 38315 | 53 | — | 0530-about.js |
| loadLicenses | 38369 | 10 | — | 0530-about.js |
| openLicenses | 38379 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 38408 | 1 | — | 0540-pro.js |
| proPrompt | 38414 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 38451 | 5 | — | 0540-pro.js |
| openTerms | 38459 | 1 | — | 0540-pro.js |
| cautionLine | 38465 | 4 | — | 0540-pro.js |
| joinSentences | 38470 | 4 | — | 0540-pro.js |
| PRO_FIXED | 38475 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 38487 | 1 | — | 0540-pro.js |
| PRO_LINE | 38489 | 24 | — | 0540-pro.js |
| PRO_INFO | 38514 | 32 | — | 0540-pro.js |
| proFeatures | 38550 | 7 | — | 0540-pro.js |
| proIco | 38580 | 6 | — | 0540-pro.js |
| freeFeatures | 38587 | 6 | — | 0540-pro.js |
| openPro | 38593 | 7 | — | 0540-pro.js |
| proStrip | 38604 | 18 | — | 0540-pro.js |
| fillPro | 38622 | 78 | — | 0540-pro.js |
| buyPro | 38700 | 4 | — | 0540-pro.js |
| restorePro | 38704 | 5 | — | 0540-pro.js |
| proChanged | 38710 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 38726 | 30 | — | 0550-export.js |
| plainNumber | 38761 | 4 | — | 0550-export.js |
| clearHistImport | 38773 | 4 | histImport | 0550-export.js |
| importHistory | 38777 | 6 | histImport | 0550-export.js |
| csvContext | 38798 | 6 | — | 0550-export.js |
| readContext | 38804 | 13 | — | 0550-export.js |
| mapSnapshot | 38817 | 1 | — | 0550-export.js |
| fitFormOk | 38822 | 1 | — | 0550-export.js |
| histArith | 38823 | 1 | — | 0550-export.js |
| histValueOk | 38824 | 1 | — | 0550-export.js |
| saysExact | 38827 | 1 | — | 0550-export.js |
| keptValueOk | 38828 | 1 | — | 0550-export.js |
| histDec | 38836 | 1 | — | 0550-export.js |
| histValueCell | 38855 | 1 | — | 0550-export.js |
| histSolFits | 38858 | 9 | — | 0550-export.js |
| histValueFits | 38870 | 21 | — | 0550-export.js |
| histToolFromFile | 38895 | 15 | — | 0550-export.js |
| exprForm | 38914 | 1 | — | 0550-export.js |
| histKeyExpr | 38915 | 1 | — | 0550-export.js |
| histFromComma | 38917 | 7 | — | 0550-export.js |
| histFromFile | 38928 | 6 | — | 0550-export.js |
| histExprFromFile | 38937 | 4 | — | 0550-export.js |
| histMinute | 38943 | 1 | — | 0550-export.js |
| histFileSame | 38956 | 23 | — | 0550-export.js |
| histAnswerKey | 38982 | 6 | — | 0550-export.js |
| histSameLine | 38991 | 2 | — | 0550-export.js |
| renumberRead | 38997 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 39012 | 6 | — | 0550-export.js |
| parseHistoryFile | 39019 | 102 | — | 0550-export.js |
| histCsvKey | 39147 | 1 | — | 0550-export.js |
| readHistoryFile | 39156 | 85 | histPinned | 0550-export.js |
| historyFileText | 39245 | 1 | — | 0550-export.js |
| exportHistory | 39248 | 18 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 39272 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 39277 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 39285 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 39295 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 39301 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 39310 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 39328 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 39358 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 39381 | 7 | — | 0560-quick-ways-into-the.js |
| saveText | 39393 | 11 | savingWhat | 0560-quick-ways-into-the.js |
| fileSaved | 39404 | 15 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 39445 | 7 | — | 0570-back-pause.js |
| resetKeys | 39456 | 5 | — | 0570-back-pause.js |
| resetSheet | 39461 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 39486 | 12 | — | 0570-back-pause.js |
| undoReady | 39500 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 39504 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 39506 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 39509 | 7 | — | 0570-back-pause.js |
| resetAll | 39516 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 39546 | 5 | — | 0570-back-pause.js |
| putBackDefs | 39555 | 23 | — | 0570-back-pause.js |
| defsOf | 39578 | 1 | — | 0570-back-pause.js |
| namesGone | 39580 | 10 | — | 0570-back-pause.js |
| putBackLater | 39593 | 7 | — | 0570-back-pause.js |
| lostSheet | 39602 | 10 | — | 0570-back-pause.js |
| resetUndo | 39612 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 39673 | 7 | — | 0570-back-pause.js |
| backupPartOf | 39682 | 4 | — | 0570-back-pause.js |
| plainObj | 39686 | 1 | — | 0570-back-pause.js |
| keptInner | 39688 | 1 | — | 0570-back-pause.js |
| nameOk | 39690 | 1 | — | 0570-back-pause.js |
| textOk | 39691 | 1 | — | 0570-back-pause.js |
| defVarOk | 39692 | 1 | — | 0570-back-pause.js |
| defFuncOk | 39693 | 1 | — | 0570-back-pause.js |
| symIdsOk | 39696 | 2 | — | 0570-back-pause.js |
| backupValue | 39699 | 57 | — | 0570-back-pause.js |
| backupCheck | 39759 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 39808 | 4 | — | 0570-back-pause.js |
| utf8Size | 39833 | 10 | — | 0570-back-pause.js |
| megabytes | 39843 | 1 | — | 0570-back-pause.js |
| groupedInt | 39844 | 1 | — | 0570-back-pause.js |
| backupOver | 39846 | 35 | — | 0570-back-pause.js |
| backupData | 39882 | 24 | — | 0570-back-pause.js |
| backupExport | 39906 | 31 | — | 0570-back-pause.js |
| backupSaved | 39938 | 12 | — | 0570-back-pause.js |
| backupImportPick | 39952 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 39970 | 13 | — | 0570-back-pause.js |
| backupArrived | 39984 | 7 | — | 0570-back-pause.js |
| backupSheet | 39992 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 40022 | 1 | — | 0570-back-pause.js |
| defineEach | 40024 | 13 | — | 0570-back-pause.js |
| backupApply | 40037 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 40088 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 40089 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 40122 | 3 | — | 0580-boot.js |
| activeSkin | 40125 | 1 | — | 0580-boot.js |
| skinFace | 40127 | 6 | — | 0580-boot.js |
| openSettingAt | 40134 | 8 | — | 0580-boot.js |
| openThemes | 40143 | 5 | — | 0580-boot.js |
| closeSkinTip | 40153 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 40154 | 21 | skinTip | 0580-boot.js |
| tellBars | 40178 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 40188 | 7 | — | 0580-boot.js |
| addKeyHint | 40196 | 4 | — | 0580-boot.js |
| syncKeyHints | 40200 | 6 | — | 0580-boot.js |
| fitKeyHints | 40208 | 13 | — | 0580-boot.js |
| applyTheme | 40222 | 26 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 40256 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 40282 | 18 | — | 0580-boot.js |
| chooseLanguage | 40303 | 5 | — | 0580-boot.js |
| langAutoLabel | 40309 | 5 | — | 0580-boot.js |
| langAutoNote | 40314 | 1 | — | 0580-boot.js |
| setLanguage | 40315 | 27 | — | 0580-boot.js |
| laterScript | 40371 | 23 | — | 0580-boot.js |
| holdTaps | 40396 | 18 | — | 0580-boot.js |
| readKatex | 40415 | 19 | — | 0580-boot.js |
| wordsMoved | 40438 | 7 | — | 0580-boot.js |
| afterStart | 40445 | 1 | — | 0580-boot.js |
| boot | 40446 | 38 | — | 0580-boot.js |
| startEngine | 40486 | 1 | engineTry | 0580-boot.js |
| tryEngine | 40488 | 47 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
| bootInTwo | 40535 | 7 | — | 0580-boot.js |
