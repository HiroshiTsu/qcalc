# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 40,054、ページの関数の一番上の関数 1,842、共有の変数（let）119。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 25086 | 788 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 33503 | 752 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 32498 | 708 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 26523 | 534 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5930 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 34428 | 260 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| modelOverlay | 24830 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 27978 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 30244 | 239 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 15101 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 37360 | 209 | settings | 0520-settings.js |
| curveSolidShape | 18536 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 27193 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23915 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9925 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 21219 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 35588 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22908 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21991 | 172 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18759 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 12472 | 161 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| liquidMesh | 23707 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 32091 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 28419 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 19323 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 35279 | 146 | tools | 0480-tools-1.js |
| revShells | 18015 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 18279 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5228 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15830 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12642 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| editTarget | 2862 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| histPinned | 1906 | 7 | 9 | addToolLine, commitWork, keepResultLine, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| histNo | 1727 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11668 | 39 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1913 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2423 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 28600 | 5 | 3 | autoUpdateRates, openRates, tryEngine |
| olderLeft | 9052 | 4 | 3 | commitWork, drawOlder, renderHistory |
| selLast | 28743 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 32370 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1910 | 63 | 2 | keepLine, releaseKept |
| histSel | 1887 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1915 | 8 | 2 | liveCell, liveCellOff |
| page | 2191 | 8 | 2 | setPage, settingsChanged |
| sugData | 13832 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1889 | 5 | 2 | memAdd, memOp |
| backupTip | 39577 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1887 | 4 | 2 | closeNews, showNews |
| fromBand | 1916 | 4 | 2 | hideFromBand, showFromBand |
| committing | 5852 | 4 | 2 | commit, commitWork |
| stopping | 5852 | 4 | 2 | commit, commitWork |
| ansLater | 584 | 3 | 2 | ansAgain, ansBack |
| skinTip | 39642 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 352 | 2 | 2 | hideToast, toast |
| liveComposing | 1915 | 2 | 2 | liveCell, liveCellOff |
| refitT | 917 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 1003 | 1 | 2 | openSettings, saveSettings |
| previewAgain | 3672 | 1 | 2 | runPreview, stopPreview |
| commitWaiting | 5852 | 1 | 2 | commitWork, tryEngine |
| nextOpts | 13153 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13832 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 38260 | 1 | 2 | clearHistImport, importHistory |
| savingWhat | 38882 | 1 | 2 | fileSaved, saveText |
| S | 966 | 80 | 1 | openSettings |
| NF | 1035 | 46 | 1 | applyNumFmt |
| commaMode | 1035 | 32 | 1 | applyNumFmt |
| engineReady | 3672 | 13 | 1 | tryEngine |
| ansNos | 1745 | 10 | 1 | setAnsNos |
| PRO | 1285 | 6 | 1 | proChanged |
| dualKeys | 2423 | 6 | 1 | applyDualKeys |
| rpnKeys | 2378 | 5 | 1 | buildKeypad |
| digitsSeen | 29653 | 4 | 1 | digitsMark |
| histQuery | 1887 | 3 | 1 | closeHistSearch |
| histReveal | 1919 | 3 | 1 | revealHistLine |
| histTouching | 1929 | 3 | 1 | histTouchEnd |
| pinch | 2040 | 3 | 1 | bindPinch |
| engineName | 37772 | 3 | 1 | tryEngine |
| ansFromPage | 594 | 2 | 1 | setAnsFromPage |
| progEl | 2537 | 2 | 1 | progBand |
| rpnEl | 2737 | 2 | 1 | rpnPaint |
| previewTimer | 3672 | 2 | 1 | exprChanged |
| busyTimer | 5852 | 2 | 1 | commitWork |
| flashTimer | 6223 | 2 | 1 | flashRecorded |
| iRad | 16245 | 2 | 1 | computeCurveSolid |
| engineError | 37772 | 2 | 1 | tryEngine |
| heldTimer | 383 | 1 | 1 | heldNote |
| fitScales | 917 | 1 | 1 | applyTextSize |
| tapRef | 1913 | 1 | 1 | insertResult |
| liveRes | 1914 | 1 | 1 | showPreview |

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
| digitSpaces | 1218 | 1 | — | 0050-number-format.js |
| barsProblem | 1222 | 5 | — | 0050-number-format.js |
| givenExpr | 1229 | 4 | — | 0050-number-format.js |
| formatProblem | 1234 | 39 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1286 | 8 | — | 0060-pro.js |
| proOffered | 1294 | 1 | — | 0060-pro.js |
| hasPro | 1295 | 1 | — | 0060-pro.js |
| proGate | 1366 | 6 | — | 0060-pro.js |
| maxPrecision | 1372 | 1 | — | 0060-pro.js |
| try3dLeft | 1382 | 4 | — | 0060-pro.js |
| can3d | 1386 | 1 | — | 0060-pro.js |
| may3d | 1388 | 1 | — | 0060-pro.js |
| open3dOk | 1390 | 6 | — | 0060-pro.js |
| startTry3d | 1396 | 6 | — | 0060-pro.js |
| endTry3d | 1403 | 7 | — | 0060-pro.js |
| showTry3d | 1410 | 1 | — | 0060-pro.js |
| trycadLeft | 1415 | 1 | — | 0060-pro.js |
| trycadMark | 1419 | 1 | — | 0060-pro.js |
| trycadWasOn | 1420 | 1 | — | 0060-pro.js |
| cadOk | 1421 | 12 | — | 0060-pro.js |
| endTrycad | 1433 | 6 | — | 0060-pro.js |
| left3d | 1441 | 6 | — | 0060-pro.js |
| reviewApi | 1471 | 4 | — | 0060-pro.js |
| reviewRec | 1475 | 1 | — | 0060-pro.js |
| installTime | 1483 | 6 | — | 0060-pro.js |
| reviewWhy | 1490 | 22 | — | 0060-pro.js |
| reviewMoment | 1513 | 6 | — | 0060-pro.js |
| askReview | 1519 | 6 | — | 0060-pro.js |
| reviewNote | 1525 | 1 | — | 0060-pro.js |
| noteUse | 1531 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1536 | 9 | — | 0060-pro.js |
| reviewDone | 1546 | 7 | — | 0060-pro.js |
| decimalsOnly | 1560 | 1 | — | 0060-pro.js |
| withFraction | 1562 | 1 | — | 0060-pro.js |
| optsFor | 1563 | 4 | — | 0060-pro.js |
| addNotes | 1570 | 4 | — | 0060-pro.js |
| exactBeside | 1577 | 4 | — | 0060-pro.js |
| plainerForms | 1581 | 19 | — | 0060-pro.js |
| engineOpts | 1600 | 7 | — | 0060-pro.js |
| timeLimit | 1632 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1650 | 14 | — | 0070-history.js |
| histLineCheck | 1692 | 16 | — | 0070-history.js |
| validAnsNo | 1708 | 1 | — | 0070-history.js |
| histNoOf | 1726 | 1 | — | 0070-history.js |
| numberLines | 1729 | 6 | histNo | 0070-history.js |
| ansSkip | 1744 | 1 | — | 0070-history.js |
| setAnsNos | 1753 | 4 | ansNos | 0070-history.js |
| ansOf | 1759 | 13 | — | 0070-history.js |
| ansFollowHistory | 1774 | 9 | — | 0070-history.js |
| ansOfNow | 1784 | 7 | — | 0070-history.js |
| keepAsAns | 1793 | 15 | — | 0070-history.js |
| ansAgain | 1808 | 22 | ansLater | 0070-history.js |
| ansNowIndex | 1831 | 6 | — | 0070-history.js |
| ansNowAt | 1838 | 6 | — | 0070-history.js |
| toAsk | 1859 | 1 | — | 0070-history.js |
| askUses | 1860 | 16 | — | 0070-history.js |
| saveHistoryNow | 1877 | 1 | — | 0070-history.js |
| trimHistory | 1880 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1939 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1945 | 1 | — | 0080-elements-1.js |
| histUser | 1946 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1947 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1973 | 4 | histScrolled | 0080-elements-1.js |
| histTouchEnd | 2014 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 2020 | 5 | — | 0080-elements-1.js |
| pinchBusy | 2041 | 1 | — | 0080-elements-1.js |
| pinchApply | 2044 | 9 | — | 0080-elements-1.js |
| freezeLong | 2057 | 9 | — | 0080-elements-1.js |
| thawLong | 2066 | 1 | — | 0080-elements-1.js |
| bindPinch | 2067 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 2177 | 1 | — | 0080-elements-1.js |
| makeKey | 2216 | 49 | — | 0080-elements-1.js |
| bindPress | 2268 | 25 | — | 0080-elements-1.js |
| openVarPop | 2296 | 13 | — | 0080-elements-1.js |
| placeVarPop | 2309 | 6 | — | 0080-elements-1.js |
| closeVarPop | 2315 | 1 | — | 0080-elements-1.js |
| symPage | 2319 | 23 | — | 0080-elements-1.js |
| symFindKey | 2344 | 1 | — | 0080-elements-1.js |
| openSymFind | 2345 | 14 | — | 0080-elements-1.js |
| symFields | 2361 | 13 | — | 0080-elements-1.js |
| buildKeypad | 2379 | 40 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2425 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2448 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2449 | 12 | — | 0080-elements-1.js |
| setPage | 2461 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2474 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2487 | 9 | — | 0080-elements-1.js |
| progOn | 2507 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2508 | 4 | — | 0080-elements-1.js |
| progType | 2513 | 7 | — | 0080-elements-1.js |
| progInt | 2521 | 5 | — | 0080-elements-1.js |
| progParts | 2526 | 11 | — | 0080-elements-1.js |
| progBand | 2538 | 10 | progEl | 0080-elements-1.js |
| progSave | 2548 | 1 | — | 0080-elements-1.js |
| rpnClean | 2564 | 10 | — | 0080-elements-1.js |
| rpnItem | 2575 | 8 | — | 0080-elements-1.js |
| rpnLine | 2584 | 1 | — | 0080-elements-1.js |
| rpnFill | 2586 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2593 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2600 | 1 | — | 0080-elements-1.js |
| rpnSave | 2602 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2603 | 1 | — | 0080-elements-1.js |
| rpnKey | 2607 | 7 | — | 0080-elements-1.js |
| rpnArg | 2617 | 14 | — | 0080-elements-1.js |
| rpnWork | 2634 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2644 | 1 | — | 0080-elements-1.js |
| rpnTake | 2645 | 16 | — | 0080-elements-1.js |
| rpnOp | 2661 | 25 | — | 0080-elements-1.js |
| rpnEnter | 2686 | 11 | — | 0080-elements-1.js |
| rpnSwap | 2697 | 11 | — | 0080-elements-1.js |
| rpnDrop | 2708 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2714 | 7 | — | 0080-elements-1.js |
| rpnShown | 2725 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2738 | 29 | rpnEl | 0080-elements-1.js |
| fitRpn | 2767 | 1 | — | 0080-elements-1.js |
| openProgKeys | 2770 | 6 | — | 0080-elements-1.js |
| progRefresh | 2777 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2782 | 37 | — | 0080-elements-1.js |
| stepArrow | 2822 | 1 | — | 0080-elements-1.js |
| setExpr | 2854 | 5 | — | 0080-elements-1.js |
| nfOpts | 2863 | 1 | — | 0080-elements-1.js |
| tgt | 2867 | 1 | — | 0080-elements-1.js |
| boxed | 2867 | 1 | — | 0080-elements-1.js |
| targetChanged | 2870 | 1 | — | 0080-elements-1.js |
| boxSelected | 2872 | 1 | — | 0080-elements-1.js |
| stepOver | 2874 | 1 | — | 0080-elements-1.js |
| insert | 2875 | 41 | — | 0080-elements-1.js |
| naturalKey | 2921 | 17 | — | 0080-elements-1.js |
| naturalMove | 2940 | 11 | — | 0080-elements-1.js |
| mlOn | 2959 | 1 | — | 0080-elements-1.js |
| mlSetup | 2969 | 31 | — | 0080-elements-1.js |
| mlTakeFocus | 3000 | 1 | — | 0080-elements-1.js |
| mlDrawn | 3002 | 1 | — | 0080-elements-1.js |
| mlFromField | 3006 | 23 | — | 0080-elements-1.js |
| mlPlain | 3029 | 5 | — | 0080-elements-1.js |
| mlChanged | 3036 | 9 | — | 0080-elements-1.js |
| mlText | 3045 | 1 | — | 0080-elements-1.js |
| mlKeyboard | 3046 | 2 | — | 0080-elements-1.js |
| mlWords | 3049 | 5 | — | 0080-elements-1.js |
| mlInsert | 3055 | 15 | — | 0080-elements-1.js |
| mlAction | 3071 | 8 | — | 0080-elements-1.js |
| action | 3079 | 90 | — | 0080-elements-1.js |
| toggleKeyboard | 3170 | 13 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3284 | 14 | — | 0080-elements-1.js |
| autosize | 3298 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3320 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3327 | 15 | — | 0080-elements-1.js |
| revealX | 3342 | 15 | — | 0080-elements-1.js |
| fitKeyTabs | 3365 | 24 | — | 0085-key-tabs-fit.js |
| lowScreen | 3404 | 1 | — | 0085-key-tabs-fit.js |
| fitLowKeys | 3405 | 19 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3441 | 1 | — | 0086-key-modes.js |
| kmParen | 3443 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3449 | 5 | — | 0086-key-modes.js |
| kmBuild | 3454 | 12 | — | 0086-key-modes.js |
| firstModes | 3475 | 5 | — | 0086-key-modes.js |
| kmTitle | 3488 | 1 | — | 0086-key-modes.js |
| kmChoose | 3489 | 5 | — | 0086-key-modes.js |
| kmSet | 3494 | 5 | — | 0086-key-modes.js |
| kmSync | 3500 | 24 | — | 0086-key-modes.js |
| kmLeave | 3525 | 1 | — | 0086-key-modes.js |
| focusExpr | 3526 | 11 | — | 0090-elements-2.js |
| normalizeJa | 3540 | 10 | — | 0090-elements-2.js |
| normalizeExpr | 3560 | 9 | — | 0090-elements-2.js |
| givenRead | 3576 | 61 | — | 0090-elements-2.js |
| stopped | 3638 | 1 | — | 0090-elements-2.js |
| partOnly | 3640 | 14 | — | 0090-elements-2.js |
| leftOver | 3655 | 4 | — | 0090-elements-2.js |
| normalizeField | 3662 | 7 | — | 0090-elements-2.js |
| draftNow | 3674 | 1 | — | 0090-elements-2.js |
| syncTyping | 3715 | 1 | — | 0090-elements-2.js |
| widthsNow | 3720 | 1 | — | 0090-elements-2.js |
| exprChanged | 3723 | 22 | previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3747 | 1 | — | 0090-elements-2.js |
| asRead | 3748 | 1 | — | 0090-elements-2.js |
| treeProblem | 3769 | 30 | — | 0090-elements-2.js |
| isOpen | 3800 | 1 | — | 0090-elements-2.js |
| updateMathView | 3804 | 32 | — | 0090-elements-2.js |
| sameAsNotation | 3837 | 9 | — | 0090-elements-2.js |
| mathMarks | 3849 | 9 | — | 0090-elements-2.js |
| naturalSource | 3864 | 8 | — | 0090-elements-2.js |
| revealAt | 3872 | 10 | — | 0090-elements-2.js |
| revealIn | 3883 | 5 | — | 0090-elements-2.js |
| inputNotes | 3934 | 72 | — | 0090-elements-2.js |
| withNotes | 4008 | 10 | — | 0090-elements-2.js |
| previewFor | 4020 | 24 | — | 0090-elements-2.js |
| previewAnswer | 4045 | 9 | — | 0090-elements-2.js |
| previewRefs | 4057 | 9 | — | 0090-elements-2.js |
| stopPreview | 4068 | 1 | previewAgain | 0090-elements-2.js |
| runPreview | 4069 | 32 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 4108 | 17 | — | 0090-elements-2.js |
| resultOf | 4127 | 1 | — | 0090-elements-2.js |
| shownText | 4128 | 6 | — | 0090-elements-2.js |
| displayResult | 4134 | 7 | — | 0090-elements-2.js |
| typedAgain | 4145 | 5 | — | 0090-elements-2.js |
| copyResultText | 4150 | 5 | — | 0090-elements-2.js |
| latexOf | 4158 | 31 | — | 0090-elements-2.js |
| unitsTeX | 4192 | 20 | — | 0090-elements-2.js |
| ungroupText | 4214 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 4220 | 4 | — | 0090-elements-2.js |
| resultText | 4224 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4235 | 40 | — | 0090-elements-2.js |
| supText | 4288 | 1 | — | 0090-elements-2.js |
| topApprox | 4290 | 13 | — | 0090-elements-2.js |
| answerWords | 4306 | 6 | — | 0090-elements-2.js |
| LIST_SEP | 4314 | 1 | — | 0090-elements-2.js |
| solved | 4315 | 1 | — | 0090-elements-2.js |
| plainDecimal | 4318 | 1 | — | 0090-elements-2.js |
| resultLines | 4328 | 7 | — | 0090-elements-2.js |
| hasUnits | 4336 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4344 | 7 | — | 0090-elements-2.js |
| numberNodes | 4354 | 41 | — | 0090-elements-2.js |
| plainInto | 4396 | 14 | — | 0090-elements-2.js |
| groupText | 4416 | 14 | — | 0090-elements-2.js |
| mathWords | 4434 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4498 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4529 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4566 | 13 | — | 0090-elements-2.js |
| showResult | 4580 | 9 | — | 0090-elements-2.js |
| nearFit | 4589 | 12 | — | 0090-elements-2.js |
| showOnly | 4601 | 20 | — | 0090-elements-2.js |
| showReply | 4621 | 1 | — | 0090-elements-2.js |
| fitLines | 4624 | 37 | — | 0090-elements-2.js |
| isMathWord | 4664 | 1 | — | 0090-elements-2.js |
| mathResult | 4667 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4882 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4883 | 6 | — | 0090-elements-2.js |
| argName | 4969 | 8 | — | 0090-elements-2.js |
| argNames | 4977 | 1 | — | 0090-elements-2.js |
| kindText | 4978 | 7 | — | 0090-elements-2.js |
| lineMessage | 4988 | 1 | — | 0090-elements-2.js |
| localMessage | 4989 | 1 | — | 0090-elements-2.js |
| engineMessage | 4990 | 16 | — | 0090-elements-2.js |
| sayable | 5014 | 1 | — | 0090-elements-2.js |
| POLE | 5015 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 5016 | 1 | — | 0090-elements-2.js |
| typedCall | 5018 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 5022 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 5033 | 1 | — | 0100-giac-1.js |
| casKind | 5037 | 4 | — | 0100-giac-1.js |
| lateReply | 5041 | 1 | — | 0100-giac-1.js |
| casUnsolved | 5043 | 10 | — | 0100-giac-1.js |
| typedDecimal | 5056 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 5057 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 5067 | 7 | — | 0100-giac-1.js |
| casHint | 5075 | 13 | — | 0100-giac-1.js |
| casLoad | 5091 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 5095 | 9 | — | 0100-giac-1.js |
| casFailText | 5106 | 1 | — | 0100-giac-1.js |
| casPlain | 5113 | 1 | — | 0100-giac-1.js |
| casShownPlain | 5114 | 1 | — | 0100-giac-1.js |
| casPlainReply | 5119 | 6 | — | 0100-giac-1.js |
| casChecks | 5128 | 1 | — | 0100-giac-1.js |
| casSame | 5129 | 1 | — | 0100-giac-1.js |
| casClose | 5129 | 1 | — | 0100-giac-1.js |
| casBoolNum | 5130 | 1 | — | 0100-giac-1.js |
| casCheck | 5130 | 1 | — | 0100-giac-1.js |
| casPoleFail | 5137 | 26 | — | 0100-giac-1.js |
| casSidesFail | 5167 | 21 | — | 0100-giac-1.js |
| casAngled | 5193 | 1 | — | 0100-giac-1.js |
| giacPairExact | 5199 | 16 | — | 0100-giac-1.js |
| casSigned | 5218 | 9 | — | 0100-giac-1.js |
| casTry | 5228 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5376 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5399 | 65 | — | 0100-giac-1.js |
| whyNone | 5465 | 6 | — | 0100-giac-1.js |
| topArgs | 5472 | 10 | — | 0100-giac-1.js |
| orderNote | 5484 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5487 | 1 | — | 0100-giac-1.js |
| engineForm | 5488 | 1 | — | 0100-giac-1.js |
| exactAgain | 5499 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5510 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5548 | 15 | — | 0100-giac-1.js |
| quantityName | 5563 | 1 | — | 0100-giac-1.js |
| dimText | 5565 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5577 | 4 | — | 0100-giac-1.js |
| unitsNamed | 5587 | 11 | — | 0100-giac-1.js |
| targetOf | 5599 | 19 | — | 0100-giac-1.js |
| dimSum | 5619 | 1 | — | 0100-giac-1.js |
| powersOf | 5620 | 1 | — | 0100-giac-1.js |
| sourceOf | 5622 | 17 | — | 0100-giac-1.js |
| KIND_NAME | 5641 | 1 | — | 0100-giac-1.js |
| oneOfKinds | 5642 | 1 | — | 0100-giac-1.js |
| otherKind | 5643 | 1 | — | 0100-giac-1.js |
| nearKind | 5646 | 2 | — | 0100-giac-1.js |
| showUnitLine | 5704 | 25 | — | 0100-giac-1.js |
| showPreview | 5737 | 6 | liveRes | 0100-giac-1.js |
| squashExpr | 5747 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5748 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5749 | 39 | — | 0100-giac-1.js |
| inchHint | 5791 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5805 | 1 | — | 0100-giac-1.js |
| symbolNote | 5808 | 21 | — | 0100-giac-1.js |
| inNote | 5830 | 4 | — | 0100-giac-1.js |
| inchNote | 5834 | 10 | — | 0100-giac-1.js |
| cutMessage | 5845 | 6 | — | 0100-giac-1.js |
| STARTING | 5852 | 1 | — | 0100-giac-1.js |
| fieldEnd | 5867 | 1 | — | 0100-giac-1.js |
| fieldStep | 5868 | 1 | — | 0100-giac-1.js |
| later | 5869 | 1 | — | 0100-giac-1.js |
| waits | 5870 | 1 | — | 0100-giac-1.js |
| commit | 5891 | 17 | committing, stopping | 0100-giac-1.js |
| sayNote | 5910 | 5 | — | 0100-giac-1.js |
| unanswered | 5917 | 7 | — | 0100-giac-1.js |
| exactCame | 5927 | 3 | — | 0100-giac-1.js |
| commitWork | 5930 | 270 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 6215 | 1 | — | 0100-giac-1.js |
| keptStale | 6216 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 6220 | 1 | — | 0100-giac-1.js |
| flashRecorded | 6224 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 6235 | 11 | — | 0100-giac-1.js |
| keepLine | 6246 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 6287 | 20 | — | 0100-giac-1.js |
| releaseKept | 6309 | 32 | kept | 0100-giac-1.js |
| keptRoom | 6342 | 1 | — | 0100-giac-1.js |
| keptCut | 6349 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6400 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6425 | 15 | defCount | 0100-giac-1.js |
| saveArgs | 6458 | 16 | — | 0100-giac-1.js |
| definitionKept | 6476 | 23 | — | 0100-giac-1.js |
| definitionMade | 6499 | 11 | — | 0100-giac-1.js |
| setInput | 6510 | 13 | — | 0100-giac-1.js |
| hasAns | 6529 | 1 | — | 0110-giac-2.js |
| ansResolved | 6530 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6551 | 7 | — | 0110-giac-2.js |
| announce | 6583 | 7 | — | 0110-giac-2.js |
| formBoxes | 6616 | 1 | — | 0110-giac-2.js |
| cfRow | 6618 | 1 | — | 0110-giac-2.js |
| cfCol | 6619 | 1 | — | 0110-giac-2.js |
| cfOp | 6620 | 1 | — | 0110-giac-2.js |
| cfBig | 6621 | 1 | — | 0110-giac-2.js |
| cfT | 6622 | 1 | — | 0110-giac-2.js |
| cfLbl | 6623 | 1 | — | 0110-giac-2.js |
| textWidth | 6723 | 1 | — | 0110-giac-2.js |
| cfTeX | 6725 | 1 | — | 0110-giac-2.js |
| renderTeX | 6726 | 4 | — | 0110-giac-2.js |
| scanBox | 6734 | 11 | — | 0110-giac-2.js |
| boxText | 6746 | 5 | — | 0110-giac-2.js |
| asUnknown | 6754 | 5 | — | 0110-giac-2.js |
| formUnknown | 6762 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6764 | 9 | — | 0110-giac-2.js |
| formVar | 6774 | 5 | — | 0110-giac-2.js |
| formValue | 6779 | 10 | — | 0110-giac-2.js |
| eqNames | 6790 | 4 | — | 0110-giac-2.js |
| countEq | 6794 | 1 | — | 0110-giac-2.js |
| formProblems | 6796 | 36 | — | 0110-giac-2.js |
| formMissing | 6833 | 9 | — | 0110-giac-2.js |
| openForm | 6843 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6966 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 7028 | 24 | — | 0110-giac-2.js |
| matrixLayout | 7052 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 7102 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 7106 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 7141 | 7 | — | 0110-giac-2.js |
| showCellPos | 7148 | 5 | — | 0110-giac-2.js |
| matrixExpr | 7153 | 27 | — | 0110-giac-2.js |
| equationsLayout | 7182 | 10 | — | 0110-giac-2.js |
| saveEqCells | 7192 | 1 | — | 0110-giac-2.js |
| buildEquations | 7193 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 7227 | 2 | — | 0110-giac-2.js |
| removeEquation | 7229 | 10 | — | 0110-giac-2.js |
| eqVarNames | 7240 | 6 | — | 0110-giac-2.js |
| eqSide | 7247 | 5 | — | 0110-giac-2.js |
| solveExpr | 7252 | 13 | — | 0110-giac-2.js |
| matrixProblem | 7266 | 4 | — | 0110-giac-2.js |
| closeForm | 7270 | 11 | editTarget | 0110-giac-2.js |
| formNext | 7282 | 4 | — | 0110-giac-2.js |
| focusBox | 7289 | 8 | editTarget | 0110-giac-2.js |
| formMove | 7298 | 11 | — | 0110-giac-2.js |
| formEnter | 7312 | 17 | — | 0110-giac-2.js |
| formChanged | 7329 | 68 | — | 0110-giac-2.js |
| revealResult | 7401 | 14 | — | 0110-giac-2.js |
| formInsert | 7416 | 16 | — | 0110-giac-2.js |
| formCalculate | 7432 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7465 | 8 | — | 0110-giac-2.js |
| formRestore | 7473 | 8 | — | 0110-giac-2.js |
| formRemember | 7482 | 19 | — | 0110-giac-2.js |
| keepDraft | 7504 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7509 | 5 | — | 0110-giac-2.js |
| formStep | 7515 | 14 | — | 0110-giac-2.js |
| formClear | 7529 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7540 | 23 | — | 0110-giac-2.js |
| matrixCells | 7564 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7574 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7587 | 8 | — | 0110-giac-2.js |
| tableIn | 7604 | 18 | — | 0110-giac-2.js |
| splitRow | 7622 | 1 | — | 0110-giac-2.js |
| pasteValue | 7638 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7646 | 10 | — | 0110-giac-2.js |
| pastedValues | 7657 | 7 | — | 0110-giac-2.js |
| pastedCells | 7665 | 8 | — | 0110-giac-2.js |
| pasteText | 7675 | 6 | — | 0110-giac-2.js |
| clipApi | 7684 | 1 | — | 0110-giac-2.js |
| clipShow | 7687 | 4 | — | 0110-giac-2.js |
| clipLook | 7691 | 8 | — | 0110-giac-2.js |
| clipPaste | 7699 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7712 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7781 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7790 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7819 | 27 | — | 0110-giac-2.js |
| parseBlock | 7847 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7861 | 21 | — | 0110-giac-2.js |
| formPaste | 7882 | 28 | — | 0110-giac-2.js |
| splitTop | 7912 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7923 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7966 | 9 | — | 0110-giac-2.js |
| hasX | 7981 | 1 | — | 0110-giac-2.js |
| r6 | 7982 | 1 | — | 0110-giac-2.js |
| eqVars | 7983 | 4 | — | 0110-giac-2.js |
| formGraphable | 7987 | 19 | — | 0110-giac-2.js |
| resultNumbers | 8007 | 12 | — | 0110-giac-2.js |
| around | 8019 | 1 | — | 0110-giac-2.js |
| pairText | 8021 | 1 | — | 0110-giac-2.js |
| formGraph | 8022 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 8106 | 11 | — | 0120-giac-3.js |
| plotSystem | 8118 | 15 | — | 0120-giac-3.js |
| matrixRows | 8144 | 15 | — | 0120-giac-3.js |
| graphRoute | 8159 | 39 | — | 0120-giac-3.js |
| graphOf | 8198 | 23 | — | 0120-giac-3.js |
| graphLabel | 8222 | 2 | — | 0120-giac-3.js |
| plottable | 8229 | 3 | — | 0120-giac-3.js |
| lastNumberAt | 8241 | 4 | — | 0120-giac-3.js |
| lastNumRoom | 8258 | 5 | — | 0120-giac-3.js |
| updateNextBox | 8265 | 1 | — | 0120-giac-3.js |
| beforeClose | 8267 | 4 | — | 0120-giac-3.js |
| selectBox | 8273 | 17 | — | 0120-giac-3.js |
| firstPart | 8292 | 1 | — | 0120-giac-3.js |
| referenceParts | 8306 | 1 | — | 0120-giac-3.js |
| referenceText | 8307 | 1 | — | 0120-giac-3.js |
| replaceRefs | 8308 | 1 | — | 0120-giac-3.js |
| lineRefs | 8310 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 8311 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 8338 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8360 | 1 | — | 0120-giac-3.js |
| asValue | 8363 | 1 | — | 0120-giac-3.js |
| refsPut | 8365 | 23 | — | 0120-giac-3.js |
| putAns | 8394 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8405 | 1 | — | 0120-giac-3.js |
| isOwnName | 8416 | 1 | — | 0120-giac-3.js |
| ansApart | 8417 | 1 | — | 0120-giac-3.js |
| ansFixed | 8418 | 12 | — | 0120-giac-3.js |
| ansNot | 8430 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8444 | 1 | — | 0120-giac-3.js |
| hasConstant | 8477 | 4 | — | 0120-giac-3.js |
| rowValue | 8482 | 9 | — | 0120-giac-3.js |
| wrapValue | 8496 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8499 | 7 | — | 0120-giac-3.js |
| roundHowText | 8507 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8513 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8519 | 1 | — | 0120-giac-3.js |
| sureZeros | 8524 | 6 | — | 0120-giac-3.js |
| endsOf | 8531 | 4 | — | 0120-giac-3.js |
| endsOfEach | 8535 | 1 | — | 0120-giac-3.js |
| farFrom | 8537 | 8 | — | 0120-giac-3.js |
| halfUlp | 8546 | 1 | — | 0120-giac-3.js |
| keptValue | 8554 | 11 | — | 0120-giac-3.js |
| applyUnc | 8567 | 1 | — | 0120-giac-3.js |
| settlePM | 8572 | 1 | — | 0120-giac-3.js |
| settleUnc | 8577 | 24 | — | 0120-giac-3.js |
| pmRight | 8618 | 1 | — | 0120-giac-3.js |
| lossKind | 8619 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8634 | 1 | — | 0120-giac-3.js |
| lossFound | 8638 | 18 | — | 0120-giac-3.js |
| settleLoss | 8658 | 35 | — | 0120-giac-3.js |
| lossPreview | 8695 | 6 | — | 0120-giac-3.js |
| decParts | 8703 | 1 | — | 0120-giac-3.js |
| sigDigits | 8705 | 1 | — | 0120-giac-3.js |
| roundSig | 8707 | 1 | — | 0120-giac-3.js |
| decAgree | 8709 | 1 | — | 0120-giac-3.js |
| curPrecision | 8711 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8715 | 1 | — | 0120-giac-3.js |
| ansBack | 8731 | 9 | ansLater | 0120-giac-3.js |
| isSure | 8748 | 1 | — | 0120-giac-3.js |
| bigGet | 8754 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8757 | 1 | — | 0120-giac-3.js |
| bigTried | 8758 | 1 | — | 0120-giac-3.js |
| hpGet | 8759 | 1 | — | 0120-giac-3.js |
| selUnc | 8763 | 5 | — | 0120-giac-3.js |
| lineUsable | 8769 | 1 | — | 0120-giac-3.js |
| refApprox | 8771 | 7 | — | 0120-giac-3.js |
| refineRefs | 8782 | 36 | — | 0120-giac-3.js |
| askExact | 8828 | 8 | — | 0120-giac-3.js |
| askValue | 8836 | 14 | — | 0120-giac-3.js |
| sameAsShown | 8852 | 23 | — | 0120-giac-3.js |
| knowSure | 8877 | 26 | — | 0120-giac-3.js |
| sureRefs | 8904 | 6 | — | 0120-giac-3.js |
| lineAgain | 8915 | 1 | — | 0120-giac-3.js |
| ungrouped | 8916 | 1 | — | 0120-giac-3.js |
| bigExact | 8917 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8958 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8970 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8976 | 4 | — | 0120-giac-3.js |
| insertResult | 8981 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 9019 | 9 | — | 0120-giac-3.js |
| dropTapMark | 9028 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 9030 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 9036 | 1 | — | 0120-giac-3.js |
| paintTapMark | 9037 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 9045 | 1 | — | 0120-giac-3.js |
| renderHistory | 9053 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 9092 | 6 | — | 0120-giac-3.js |
| drawOlder | 9098 | 16 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 9115 | 1 | — | 0120-giac-3.js |
| prettyExpr | 9119 | 12 | — | 0120-giac-3.js |
| seenExpr | 9132 | 1 | — | 0120-giac-3.js |
| historyItem | 9134 | 63 | — | 0120-giac-3.js |
| fitResultBox | 9199 | 21 | — | 0120-giac-3.js |
| fitMatrices | 9225 | 16 | — | 0120-giac-3.js |
| oneItems | 9248 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 9249 | 1 | — | 0120-giac-3.js |
| oneLineMay | 9250 | 11 | — | 0120-giac-3.js |
| oneLines | 9261 | 19 | — | 0120-giac-3.js |
| edgeFade | 9282 | 6 | — | 0120-giac-3.js |
| fadeSel | 9292 | 1 | — | 0120-giac-3.js |
| fadesIn | 9293 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 9306 | 9 | — | 0120-giac-3.js |
| bindLongPress | 9319 | 27 | — | 0120-giac-3.js |
| placeNumbers | 9353 | 16 | numQ | 0120-giac-3.js |
| lineFsMax | 9375 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9376 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9384 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9419 | 1 | — | 0120-giac-3.js |
| historyMenu | 9420 | 93 | — | 0120-giac-3.js |
| functionOfX | 9515 | 8 | — | 0130-next-steps-and-details-1.js |
| outerParens | 9524 | 5 | — | 0130-next-steps-and-details-1.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9539 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9598 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9608 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9620 | 15 | — | 0130-next-steps-and-details-1.js |
| runStep | 9635 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9640 | 12 | — | 0130-next-steps-and-details-1.js |
| formSays | 9653 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9655 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9668 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9671 | 14 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9692 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9698 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9699 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9706 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9736 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9737 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9741 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9759 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9877 | 41 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9925 | 189 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 10114 | 64 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 10179 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 10214 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 10235 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 11349 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11363 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11366 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11372 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11373 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11390 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11394 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11395 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11407 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11417 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11479 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11519 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11652 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11689 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11696 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11697 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11709 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11710 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11711 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11712 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11718 | 29 | histEdit | 0150-a-line-of-the.js |
| backToDraft | 11747 | 1 | — | 0150-a-line-of-the.js |
| markEditing | 11754 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11766 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11775 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11791 | 47 | — | 0150-a-line-of-the.js |
| liveCell | 11845 | 40 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11886 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11895 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11904 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11913 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11923 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11939 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11947 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11953 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11969 | 1 | — | 0150-a-line-of-the.js |
| endHistEdit | 11973 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11985 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11986 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11988 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11991 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11997 | 12 | — | 0150-a-line-of-the.js |
| mayHide | 12013 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 12014 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 12016 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 12023 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 12044 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 12055 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 12066 | 19 | — | 0150-a-line-of-the.js |
| ownAns | 12089 | 9 | — | 0150-a-line-of-the.js |
| heldFor | 12099 | 6 | — | 0150-a-line-of-the.js |
| memValue | 12109 | 6 | — | 0150-a-line-of-the.js |
| memPut | 12116 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 12124 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 12125 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 12174 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 12178 | 12 | — | 0150-a-line-of-the.js |
| recalcNamed | 12190 | 45 | — | 0150-a-line-of-the.js |
| spreadAsked | 12244 | 7 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 12256 | 14 | — | 0150-a-line-of-the.js |
| defAbove | 12274 | 1 | — | 0150-a-line-of-the.js |
| namesOf | 12275 | 1 | — | 0150-a-line-of-the.js |
| usedInDef | 12276 | 1 | — | 0150-a-line-of-the.js |
| namesPast | 12276 | 1 | — | 0150-a-line-of-the.js |
| nameGone | 12276 | 1 | — | 0150-a-line-of-the.js |
| ownNames | 12280 | 11 | — | 0150-a-line-of-the.js |
| staleNote | 12291 | 1 | — | 0150-a-line-of-the.js |
| goneMessage | 12292 | 1 | — | 0150-a-line-of-the.js |
| giveLine | 12298 | 16 | — | 0150-a-line-of-the.js |
| giveNames | 12315 | 6 | — | 0150-a-line-of-the.js |
| namesBack | 12322 | 7 | — | 0150-a-line-of-the.js |
| editDependents | 12333 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 12341 | 25 | — | 0150-a-line-of-the.js |
| isAnsNow | 12369 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 12371 | 14 | — | 0150-a-line-of-the.js |
| redrawEntries | 12385 | 11 | — | 0150-a-line-of-the.js |
| revealHistLine | 12400 | 32 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12433 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12447 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12454 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12455 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12467 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12472 | 161 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12634 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12644 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12662 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12671 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12692 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12698 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12719 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12725 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12735 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12750 | 25 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12783 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12788 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12827 | 12 | — | 0150-a-line-of-the.js |
| sheetName | 12855 | 4 | — | 0150-a-line-of-the.js |
| layers | 12859 | 17 | — | 0150-a-line-of-the.js |
| panel | 12878 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12923 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12998 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 13029 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 13046 | 50 | — | 0150-a-line-of-the.js |
| openRates | 13097 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 13127 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 13154 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 13159 | 14 | — | 0160-examples.js |
| runStarter | 13173 | 6 | nextOpts | 0160-examples.js |
| inRadians | 13183 | 1 | — | 0160-examples.js |
| useExample | 13325 | 4 | — | 0160-examples.js |
| openExamples | 13329 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 13365 | 8 | — | 0170-catalogs.js |
| readCatalog | 13380 | 33 | — | 0170-catalogs.js |
| addPrefixed | 13446 | 8 | — | 0170-catalogs.js |
| addCurrencies | 13454 | 7 | — | 0170-catalogs.js |
| catName | 13502 | 1 | — | 0170-catalogs.js |
| openCatalog | 13672 | 67 | — | 0170-catalogs.js |
| localName | 13744 | 8 | — | 0170-catalogs.js |
| catalogRow | 13752 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13792 | 6 | — | 0170-catalogs.js |
| argSep | 13800 | 1 | — | 0170-catalogs.js |
| syntaxText | 13801 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13812 | 4 | — | 0170-catalogs.js |
| useItem | 13816 | 5 | — | 0170-catalogs.js |
| unitText | 13859 | 5 | — | 0170-catalogs.js |
| loadSugData | 13864 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13871 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13899 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13915 | 15 | — | 0170-catalogs.js |
| unitsIn | 13932 | 14 | — | 0170-catalogs.js |
| unitNote | 13946 | 1 | — | 0170-catalogs.js |
| conversionChips | 13986 | 13 | — | 0170-catalogs.js |
| nameChips | 14001 | 40 | — | 0170-catalogs.js |
| ownChips | 14042 | 7 | — | 0170-catalogs.js |
| unitCategory | 14050 | 4 | — | 0170-catalogs.js |
| showSuggest | 14054 | 11 | — | 0170-catalogs.js |
| applySuggest | 14066 | 21 | — | 0170-catalogs.js |
| ARG_WORDS | 14092 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 14134 | 62 | — | 0170-catalogs.js |
| argContext | 14202 | 18 | — | 0170-catalogs.js |
| updateArgHint | 14220 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 14257 | 18 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 14291 | 1 | — | 0180-plot.js |
| topParts | 14293 | 12 | — | 0180-plot.js |
| topEquals | 14306 | 9 | — | 0180-plot.js |
| polarText | 14316 | 1 | — | 0180-plot.js |
| lineItems | 14318 | 28 | — | 0180-plot.js |
| equal2dKey | 14350 | 1 | — | 0180-plot.js |
| equal2dFor | 14351 | 9 | — | 0180-plot.js |
| plotItems | 14360 | 7 | — | 0180-plot.js |
| itemDefines | 14370 | 1 | — | 0180-plot.js |
| boxKind | 14385 | 1 | — | 0180-plot.js |
| tRange | 14387 | 1 | — | 0180-plot.js |
| sampleCurve | 14389 | 28 | — | 0180-plot.js |
| marchCells | 14419 | 48 | — | 0180-plot.js |
| gridAxis | 14467 | 1 | — | 0180-plot.js |
| computeImplicit | 14469 | 50 | — | 0180-plot.js |
| implicitWindow | 14520 | 8 | — | 0180-plot.js |
| shownExpr | 14531 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14543 | 1 | — | 0190-sliders.js |
| fkLetters | 14546 | 4 | — | 0190-sliders.js |
| sliderLetters | 14550 | 10 | — | 0190-sliders.js |
| withSliders | 14561 | 4 | — | 0190-sliders.js |
| sliderOf | 14568 | 9 | — | 0190-sliders.js |
| sliderSet | 14577 | 5 | — | 0190-sliders.js |
| sliderValues | 14582 | 5 | — | 0190-sliders.js |
| sliderShown | 14587 | 1 | — | 0190-sliders.js |
| sliderBox | 14590 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14718 | 22 | — | 0190-sliders.js |
| sliderGif | 14742 | 39 | — | 0190-sliders.js |
| frameWithBand | 14782 | 12 | — | 0190-sliders.js |
| closedCurve | 14796 | 6 | — | 0190-sliders.js |
| selfCrossings | 14808 | 35 | — | 0190-sliders.js |
| crossesItself | 14843 | 40 | — | 0190-sliders.js |
| polarCover | 14892 | 42 | — | 0190-sliders.js |
| overlapShare | 14934 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14974 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 15005 | 1 | — | 0190-sliders.js |
| curveValue | 15006 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 15027 | 23 | — | 0190-sliders.js |
| computeCurves | 15050 | 12 | — | 0190-sliders.js |
| curvesBox | 15063 | 8 | — | 0190-sliders.js |
| drawCurves | 15071 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 15091 | 10 | — | 0190-sliders.js |
| openPlot | 15101 | 213 | — | 0190-sliders.js |
| openPlotWith | 15322 | 30 | — | 0190-sliders.js |
| askEngine | 15357 | 4 | — | 0190-sliders.js |
| askNumber | 15366 | 4 | — | 0190-sliders.js |
| askText | 15372 | 1 | — | 0190-sliders.js |
| withoutC | 15376 | 8 | — | 0190-sliders.js |
| applyPending | 15385 | 45 | — | 0190-sliders.js |
| compute | 15444 | 100 | — | 0190-sliders.js |
| autoView | 15544 | 58 | — | 0190-sliders.js |
| ctlRoom | 15603 | 4 | — | 0190-sliders.js |
| withoutRoom | 15608 | 5 | — | 0190-sliders.js |
| gifRoom | 15614 | 5 | — | 0190-sliders.js |
| niceStep | 15619 | 6 | — | 0190-sliders.js |
| fmt | 15626 | 7 | — | 0190-sliders.js |
| gridValues | 15635 | 8 | — | 0190-sliders.js |
| viewOk | 15644 | 4 | — | 0190-sliders.js |
| draw | 15648 | 108 | — | 0190-sliders.js |
| gripX | 15758 | 1 | — | 0190-sliders.js |
| drawAreaEdges | 15759 | 28 | — | 0190-sliders.js |
| shortValue | 15789 | 10 | — | 0190-sliders.js |
| zoom | 15799 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15830 | 134 | — | 0190-sliders.js |
| showPoint | 15964 | 22 | — | 0190-sliders.js |
| setItems | 15987 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 16019 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 16067 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 16068 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 16073 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 16092 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 16096 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 16097 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 16112 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 16141 | 10 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 16155 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 16180 | 53 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 16243 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 16248 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 16249 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 16251 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 16255 | 10 | — | 0210-integrals-for-lengths-areas.js |
| arcText | 16267 | 13 | — | 0210-integrals-for-lengths-areas.js |
| symText | 16281 | 5 | — | 0210-integrals-for-lengths-areas.js |
| surfaceText | 16287 | 4 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 16296 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 16322 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 16340 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 16364 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 16376 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 16385 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 16388 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 16390 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 16398 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 16418 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 16441 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 16449 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 16451 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 16465 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 16491 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 16493 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 16499 | 15 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16521 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16523 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16543 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16566 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16572 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16580 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16602 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16633 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16639 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16649 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16681 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16701 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16703 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16713 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16731 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16739 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16748 | 27 | — | 0220-only-where-the-functions.js |
| intersectParts | 16778 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16790 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16803 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16805 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16810 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16816 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16817 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16819 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16820 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16827 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16837 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16845 | 51 | — | 0220-only-where-the-functions.js |
| cuspsOf | 16897 | 19 | — | 0220-only-where-the-functions.js |
| arcByValues | 16918 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16923 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16931 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16946 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16978 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 17047 | 65 | — | 0230-area.js |
| syncAreaBox | 17113 | 8 | — | 0230-area.js |
| setAreaOpen | 17123 | 11 | — | 0230-area.js |
| revToggled | 17136 | 11 | — | 0230-area.js |
| revFailed | 17155 | 6 | — | 0230-area.js |
| revLit | 17161 | 1 | — | 0230-area.js |
| revTo3d | 17162 | 25 | — | 0230-area.js |
| revHint | 17189 | 13 | — | 0230-area.js |
| revReady | 17204 | 7 | — | 0230-area.js |
| buildShapes | 17215 | 27 | — | 0230-area.js |
| buildShapes2d | 17242 | 1 | — | 0230-area.js |
| drawShape2d | 17245 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 17257 | 23 | — | 0230-area.js |
| areaG | 17280 | 1 | — | 0230-area.js |
| areaTyped | 17284 | 1 | — | 0230-area.js |
| areaPairChanged | 17285 | 69 | — | 0230-area.js |
| areaEdgeMoved | 17357 | 16 | — | 0230-area.js |
| findCrossings | 17377 | 52 | — | 0230-area.js |
| crossingsOver | 17432 | 12 | — | 0230-area.js |
| short | 17445 | 1 | — | 0230-area.js |
| splitRoots | 17447 | 8 | — | 0230-area.js |
| computeArea | 17458 | 12 | — | 0230-area.js |
| areaNotDrawn | 17471 | 10 | — | 0230-area.js |
| areaKey | 17482 | 4 | — | 0230-area.js |
| showAreaMode | 17486 | 7 | — | 0230-area.js |
| setAreaMode | 17493 | 11 | — | 0230-area.js |
| revealArea | 17505 | 9 | — | 0230-area.js |
| computeAreaOnly | 17515 | 95 | — | 0230-area.js |
| seriesY | 17612 | 11 | — | 0230-area.js |
| drawArea | 17623 | 88 | — | 0230-area.js |
| fmtK | 17712 | 5 | — | 0230-area.js |
| revState | 17718 | 4 | — | 0230-area.js |
| revUndoable | 17722 | 12 | — | 0230-area.js |
| revRestore | 17734 | 7 | — | 0230-area.js |
| revOpen | 17742 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17761 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17762 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17764 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17769 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17781 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17784 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17797 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17812 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17861 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17868 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17875 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17886 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17909 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17930 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17944 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17954 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17958 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 18013 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 18015 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 18161 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 18188 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 18279 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 18425 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 18457 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 18470 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 18486 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 18487 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 18489 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 18501 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 18514 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 18521 | 4 | — | 0240-solids-of-revolution.js |
| radText | 18525 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18536 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18742 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18759 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18925 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18943 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18946 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18970 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18990 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18997 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 19022 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 19035 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 19101 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 19214 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 19249 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 19262 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 19292 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 19314 | 1 | — | 0260-volume.js |
| shapeTo3d | 19316 | 7 | — | 0260-volume.js |
| buildVolume3d | 19323 | 146 | — | 0260-volume.js |
| volumeAuto | 19471 | 10 | — | 0260-volume.js |
| volumeAndSurface | 19483 | 7 | — | 0260-volume.js |
| drawSphere | 19492 | 26 | — | 0260-volume.js |
| clearVolume | 19519 | 8 | — | 0260-volume.js |
| setVolumeShade | 19529 | 15 | — | 0260-volume.js |
| solidNow | 19552 | 7 | — | 0260-volume.js |
| showSolidValues | 19559 | 17 | — | 0260-volume.js |
| solidRefresh | 19577 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19582 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19589 | 30 | — | 0260-volume.js |
| volumeSetup | 19620 | 10 | — | 0260-volume.js |
| realRegion | 19640 | 10 | — | 0260-volume.js |
| findRealRegion | 19650 | 58 | — | 0260-volume.js |
| signChanges | 19709 | 9 | — | 0260-volume.js |
| polar | 19718 | 1 | — | 0260-volume.js |
| regionExpr | 19721 | 6 | — | 0260-volume.js |
| regionNumeric | 19729 | 10 | — | 0260-volume.js |
| regionDigits | 19740 | 1 | — | 0260-volume.js |
| regionExact | 19746 | 1 | — | 0260-volume.js |
| regionIntegral | 19749 | 8 | — | 0260-volume.js |
| aboutValue | 19758 | 1 | — | 0260-volume.js |
| computeVolume | 19761 | 32 | — | 0260-volume.js |
| encOffer | 19796 | 9 | — | 0260-volume.js |
| computeSurface | 19807 | 71 | — | 0260-volume.js |
| encD | 19901 | 1 | — | 0260-volume.js |
| encGrid | 19903 | 5 | — | 0260-volume.js |
| encParts | 19909 | 22 | — | 0260-volume.js |
| encEdge | 19933 | 14 | — | 0260-volume.js |
| nearSimples | 19948 | 12 | — | 0260-volume.js |
| nearSimple | 19960 | 1 | — | 0260-volume.js |
| shiftSq | 19962 | 1 | — | 0260-volume.js |
| encValues | 19964 | 1 | — | 0260-volume.js |
| encRound | 19966 | 39 | — | 0260-volume.js |
| encRect | 20007 | 33 | — | 0260-volume.js |
| encSum | 20042 | 28 | — | 0260-volume.js |
| encNumeric | 20072 | 6 | — | 0260-volume.js |
| encText | 20079 | 12 | — | 0260-volume.js |
| encExpr | 20093 | 13 | — | 0260-volume.js |
| encIntegral | 20108 | 20 | — | 0260-volume.js |
| encRegion | 20131 | 34 | — | 0260-volume.js |
| computeEnclosed | 20166 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 20256 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 20257 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 20270 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 20282 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 20303 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 20305 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 20405 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 20478 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 20495 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 20495 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 20497 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 20505 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 20520 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 20528 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20534 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20569 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20579 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20591 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20675 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20681 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20690 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20769 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20771 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20780 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20805 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20836 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20902 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20922 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20935 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20946 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20947 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20953 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 21011 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 21012 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 21012 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 21013 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 21014 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 21015 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 21016 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 21053 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 21067 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 21068 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 21074 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 21098 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 21107 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 21142 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 21149 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 21152 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 21159 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 21177 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 21184 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 21212 | 6 | — | 0290-3d-plot-1.js |
| hexRgb | 21218 | 1 | — | 0290-3d-plot-1.js |
| build3d | 21219 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 21409 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 21422 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 21472 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 21480 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 21496 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21530 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21548 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21549 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21556 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21562 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21574 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21579 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21594 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21613 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21634 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21684 | 10 | — | 0290-3d-plot-1.js |
| labText | 21695 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21698 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21699 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21710 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21725 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21730 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21749 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21764 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21793 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21795 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21797 | 1 | — | 0290-3d-plot-1.js |
| digits | 21799 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21809 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21813 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21820 | 29 | — | 0290-3d-plot-1.js |
| digText | 21850 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21859 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21861 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21863 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21867 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21879 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21959 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21968 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21984 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21991 | 172 | — | 0290-3d-plot-1.js |
| legend3d | 22166 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 22193 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 22222 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 22243 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 22255 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 22268 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 22281 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 22339 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 22342 | 12 | — | 0290-3d-plot-1.js |
| specRims | 22371 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 22449 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 22480 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 22521 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22566 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22573 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22579 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22588 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22593 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22599 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22600 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22601 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22605 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22606 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22607 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22615 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22667 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22691 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22748 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22778 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22811 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22835 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22842 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22901 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22908 | 177 | — | 0300-3d-plot-2.js |
| matLook | 23119 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 23138 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 23181 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 23184 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 23185 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 23187 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 23191 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 23197 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 23312 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 23361 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 23381 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 23516 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23529 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23586 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23707 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23872 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23915 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 24116 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 24137 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 24139 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 24150 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 24169 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 24200 | 1 | — | 0310-3d-plot-3.js |
| pp | 24202 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 24205 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 24212 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 24222 | 5 | — | 0310-3d-plot-3.js |
| earClip | 24229 | 32 | — | 0310-3d-plot-3.js |
| revolve | 24267 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 24307 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 24315 | 5 | — | 0310-3d-plot-3.js |
| extrude | 24322 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 24352 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 24354 | 5 | — | 0310-3d-plot-3.js |
| headPts | 24361 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 24378 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 24392 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 24467 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24582 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24652 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24681 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24734 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24759 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24818 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24830 | 251 | — | 0310-3d-plot-3.js |
| modelData | 25082 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 25086 | 788 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25875 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25888 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25909 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25940 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 26160 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 26161 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 26163 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 26172 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 26173 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 26177 | 6 | — | 0330-shapes-area-length-volume.js |
| headVolume | 26185 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 26186 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 26192 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 26203 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 26204 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 26217 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 26250 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 26264 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 26284 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 26307 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 26331 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 26351 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 26368 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 26373 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 26379 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 26393 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 26394 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 26419 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 26445 | 11 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 26459 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 26483 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 26496 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 26523 | 534 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 27067 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 27073 | 1 | — | 0340-solid-from-a-profile.js |
| pfRises | 27077 | 1 | — | 0340-solid-from-a-profile.js |
| pfDec | 27078 | 1 | — | 0340-solid-from-a-profile.js |
| pfFrom | 27079 | 5 | — | 0340-solid-from-a-profile.js |
| pfPoints | 27085 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 27104 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 27162 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 27166 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 27172 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 27180 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 27193 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 27398 | 50 | sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 27455 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 27458 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 27461 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 27462 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 27463 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 27489 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 27496 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 27508 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 27517 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 27537 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27560 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27566 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27570 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27589 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27627 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27671 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27705 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27707 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27708 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27714 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27716 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27728 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27741 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27753 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27764 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27783 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27796 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27818 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27825 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27837 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27842 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27887 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27915 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27930 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27978 | 247 | — | 0370-volume-from-measured-values.js |
| showSphere | 28226 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 28251 | 14 | — | 0380-user-definitions.js |
| noteNames | 28266 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 28285 | 8 | — | 0380-user-definitions.js |
| noArgument | 28294 | 1 | — | 0380-user-definitions.js |
| savedForm | 28296 | 5 | — | 0380-user-definitions.js |
| defineAgain | 28301 | 30 | — | 0380-user-definitions.js |
| renameDef | 28335 | 9 | — | 0380-user-definitions.js |
| keepSaved | 28346 | 5 | — | 0380-user-definitions.js |
| defsNow | 28396 | 4 | — | 0380-user-definitions.js |
| definitionBack | 28402 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 28418 | 1 | — | 0380-user-definitions.js |
| openDefs | 28419 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 28574 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 28582 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 28601 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28636 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28647 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28648 | 5 | — | 0400-history-search-selection.js |
| againFor | 28656 | 1 | — | 0400-history-search-selection.js |
| openHistSearch | 28663 | 6 | — | 0400-history-search-selection.js |
| closeHistSearch | 28670 | 8 | histQuery | 0400-history-search-selection.js |
| filterSoon | 28680 | 4 | — | 0400-history-search-selection.js |
| filterHistory | 28684 | 27 | — | 0400-history-search-selection.js |
| fitSelBar | 28732 | 9 | — | 0400-history-search-selection.js |
| openHistSelect | 28744 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28765 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28777 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28790 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28803 | 1 | — | 0400-history-search-selection.js |
| selParts | 28807 | 9 | — | 0400-history-search-selection.js |
| updateSelected | 28816 | 46 | — | 0400-history-search-selection.js |
| selKey | 28867 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28868 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28892 | 22 | — | 0400-history-search-selection.js |
| lineDecimal | 28921 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28929 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28958 | 6 | — | 0400-history-search-selection.js |
| sameUnit | 28965 | 12 | — | 0400-history-search-selection.js |
| numbersOf | 28979 | 15 | — | 0400-history-search-selection.js |
| putSum | 28995 | 37 | — | 0400-history-search-selection.js |
| selMore | 29032 | 37 | — | 0400-history-search-selection.js |
| numbersTo | 29070 | 5 | — | 0400-history-search-selection.js |
| copySelected | 29075 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 29087 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 29088 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 29104 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 29113 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 29151 | 12 | — | 0410-memory-keys.js |
| memDecimal | 29165 | 7 | — | 0410-memory-keys.js |
| showMemory | 29172 | 12 | — | 0410-memory-keys.js |
| memOp | 29190 | 19 | memory | 0410-memory-keys.js |
| unitNow | 29210 | 1 | — | 0410-memory-keys.js |
| memRecall | 29219 | 3 | — | 0410-memory-keys.js |
| memAdd | 29224 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_251 | 29298 | 5 | — | 0420-what-is-new.js |
| NEWS_25 | 29303 | 13 | — | 0420-what-is-new.js |
| NEWS_24 | 29318 | 17 | — | 0420-what-is-new.js |
| NEWS_231 | 29336 | 15 | — | 0420-what-is-new.js |
| NEWS_23 | 29351 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 29368 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 29373 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 29390 | 9 | — | 0420-what-is-new.js |
| newsOlder | 29400 | 5 | — | 0420-what-is-new.js |
| CARDS | 29407 | 10 | — | 0420-what-is-new.js |
| tryTextbook | 29418 | 5 | — | 0420-what-is-new.js |
| closeNews | 29425 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 29426 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 29470 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 29493 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 29494 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 29497 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 29508 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 29510 | 4 | — | 0430-display-digits-per-screen.js |
| deviceRegion | 29538 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 29544 | 7 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 29552 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 29557 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 29566 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 29616 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 29618 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 29634 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 29644 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 29654 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 29662 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 29664 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 29685 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 29707 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 29725 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 29734 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 29751 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 29754 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 29760 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 29769 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 29779 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 29790 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29815 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29819 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29826 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29847 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29848 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29862 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29868 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29874 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29889 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29993 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 30000 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 30028 | 4 | — | 0440-everyday-calculations.js |
| readBox | 30034 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 30043 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 30050 | 4 | — | 0440-everyday-calculations.js |
| monthsOf | 30057 | 1 | — | 0440-everyday-calculations.js |
| decOf | 30063 | 3 | — | 0440-everyday-calculations.js |
| decShown | 30068 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 30073 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 30074 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 30075 | 7 | — | 0440-everyday-calculations.js |
| numBox | 30084 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 30089 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 30100 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 30107 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 30131 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 30134 | 12 | — | 0440-everyday-calculations.js |
| notNumber | 30148 | 1 | — | 0440-everyday-calculations.js |
| oddBox | 30149 | 4 | — | 0440-everyday-calculations.js |
| toolSaved | 30158 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 30189 | 1 | — | 0440-everyday-calculations.js |
| taxRates | 30199 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 30204 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 30207 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 30210 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 30214 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 30225 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 30244 | 239 | — | 0440-everyday-calculations.js |
| showTable | 30485 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 30502 | 1 | — | 0440-everyday-calculations.js |
| csvText | 30504 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 30512 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 30516 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 30523 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 30532 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 30539 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 30546 | 14 | — | 0440-everyday-calculations.js |
| ROUNDING | 30569 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 30570 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 30574 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 30586 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 30600 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 30662 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 30695 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 30782 | 13 | — | 0440-everyday-calculations.js |
| moneyExamples | 30799 | 4 | — | 0440-everyday-calculations.js |
| amountSaid | 30804 | 6 | — | 0440-everyday-calculations.js |
| openSplitTool | 30810 | 33 | — | 0440-everyday-calculations.js |
| fxOf | 30848 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 30850 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30852 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30855 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30862 | 1 | — | 0440-everyday-calculations.js |
| grown | 30865 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30867 | 77 | — | 0440-everyday-calculations.js |
| yearLabel | 30947 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30949 | 34 | — | 0440-everyday-calculations.js |
| investLine | 30989 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 30996 | 1 | — | 0445-everyday-calculations-2.js |
| money | 30998 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 30999 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 31001 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 31001 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 31003 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 31005 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 31008 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 31012 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 31012 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 31014 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 31015 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 31016 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 31018 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 31020 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 31033 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 31037 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 31038 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 31042 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 31101 | 12 | — | 0445-everyday-calculations-2.js |
| buyLines | 31113 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 31123 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 31221 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 31295 | 49 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 31346 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 31423 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 31467 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 31477 | 58 | — | 0445-everyday-calculations-2.js |
| eraOf | 31539 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 31546 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 31548 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 31568 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 31569 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 31570 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 31572 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 31575 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 31576 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 31622 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 31637 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 31641 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 31647 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 31653 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 31700 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 31716 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 31718 | 5 | — | 0460-statistics-1.js |
| statNum | 31724 | 12 | — | 0460-statistics-1.js |
| statNumAll | 31739 | 5 | — | 0460-statistics-1.js |
| statVal | 31748 | 4 | — | 0460-statistics-1.js |
| statPlain | 31760 | 3 | — | 0460-statistics-1.js |
| statTextTo | 31771 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 31783 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 31795 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 31808 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 31815 | 4 | — | 0460-statistics-1.js |
| statMedian | 31825 | 1 | — | 0460-statistics-1.js |
| statSum | 31829 | 5 | — | 0460-statistics-1.js |
| statDevs | 31836 | 4 | — | 0460-statistics-1.js |
| statOne | 31841 | 17 | — | 0460-statistics-1.js |
| allSame | 31861 | 1 | — | 0460-statistics-1.js |
| statLine | 31864 | 17 | — | 0460-statistics-1.js |
| statR2 | 31884 | 9 | — | 0460-statistics-1.js |
| statModels | 31894 | 112 | — | 0460-statistics-1.js |
| NOTE_EX | 32019 | 5 | — | 0460-statistics-1.js |
| noteAmount | 32033 | 1 | — | 0460-statistics-1.js |
| notePut | 32034 | 1 | — | 0460-statistics-1.js |
| noteSum | 32035 | 1 | — | 0460-statistics-1.js |
| cellPut | 32038 | 1 | — | 0460-statistics-1.js |
| cellSum | 32039 | 1 | — | 0460-statistics-1.js |
| noteExpand | 32040 | 21 | — | 0460-statistics-1.js |
| slipKey | 32089 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 32091 | 155 | — | 0460-statistics-1.js |
| importDecode | 32263 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 32281 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 32302 | 7 | — | 0460-statistics-1.js |
| importParse | 32310 | 33 | — | 0460-statistics-1.js |
| importFailText | 32343 | 12 | — | 0460-statistics-1.js |
| messageSheet | 32357 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 32372 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 32448 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 32472 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 32478 | 2 | — | 0460-statistics-1.js |
| noteWord | 32482 | 1 | — | 0460-statistics-1.js |
| noteUses | 32484 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 32498 | 708 | statImport | 0460-statistics-1.js |
| statLgamma | 33211 | 9 | — | 0470-statistics-2.js |
| DISTS | 33221 | 7 | — | 0470-statistics-2.js |
| distCheck | 33230 | 7 | — | 0470-statistics-2.js |
| distPdf | 33238 | 14 | — | 0470-statistics-2.js |
| distMoments | 33273 | 7 | — | 0470-statistics-2.js |
| distRange | 33280 | 8 | — | 0470-statistics-2.js |
| distExpr | 33294 | 14 | — | 0470-statistics-2.js |
| chisqQuantile | 33309 | 12 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 33329 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 33372 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 33400 | 15 | — | 0470-statistics-2.js |
| niceTicks | 33416 | 8 | — | 0470-statistics-2.js |
| tickNum | 33424 | 1 | — | 0470-statistics-2.js |
| binStep | 33428 | 10 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 33439 | 1 | — | 0470-statistics-2.js |
| fitLocked | 33441 | 1 | — | 0470-statistics-2.js |
| statsNow | 33447 | 1 | — | 0470-statistics-2.js |
| statsWith | 33454 | 7 | — | 0470-statistics-2.js |
| statOneDec | 33466 | 20 | — | 0470-statistics-2.js |
| statSqrt | 33489 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 33503 | 752 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 34259 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 34265 | 5 | — | 0470-statistics-2.js |
| unitKind | 34283 | 1 | — | 0470-statistics-2.js |
| convUnits | 34286 | 1 | — | 0470-statistics-2.js |
| unitShort | 34288 | 1 | — | 0470-statistics-2.js |
| unitName | 34290 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 34292 | 1 | — | 0470-statistics-2.js |
| unitKindName | 34293 | 1 | — | 0470-statistics-2.js |
| unitGroup | 34295 | 1 | — | 0470-statistics-2.js |
| unitBeside | 34297 | 4 | — | 0470-statistics-2.js |
| plainText | 34307 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 34309 | 6 | — | 0470-statistics-2.js |
| currencySign | 34316 | 6 | — | 0470-statistics-2.js |
| currencyOtherSigns | 34323 | 5 | — | 0470-statistics-2.js |
| unitFlag | 34329 | 1 | — | 0470-statistics-2.js |
| usualUnits | 34331 | 2 | — | 0470-statistics-2.js |
| lastUnits | 34334 | 1 | — | 0470-statistics-2.js |
| unitParts | 34336 | 13 | — | 0470-statistics-2.js |
| unitWords | 34350 | 1 | — | 0470-statistics-2.js |
| unitFind | 34352 | 21 | — | 0470-statistics-2.js |
| pickUnit | 34374 | 33 | — | 0470-statistics-2.js |
| openConverter | 34409 | 5 | — | 0470-statistics-2.js |
| convertPane | 34421 | 6 | — | 0470-statistics-2.js |
| buildConverter | 34428 | 260 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolMatches | 34892 | 7 | — | 0480-tools-1.js |
| toolTexts | 34904 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 34917 | 1 | — | 0480-tools-1.js |
| loadIT0 | 34926 | 4 | — | 0480-tools-1.js |
| toolMoment | 34935 | 1 | — | 0480-tools-1.js |
| toolCopy | 34936 | 1 | — | 0480-tools-1.js |
| toolKeep | 34937 | 1 | — | 0480-tools-1.js |
| toolMemo | 34939 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 34940 | 1 | — | 0480-tools-1.js |
| itApi | 34941 | 8 | — | 0480-tools-1.js |
| loadCAD | 34950 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 34956 | 4 | — | 0480-tools-1.js |
| cadApi | 34960 | 12 | — | 0480-tools-1.js |
| openCAD | 34972 | 4 | — | 0480-tools-1.js |
| pickCad | 34978 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 35003 | 8 | — | 0480-tools-1.js |
| cadArrived | 35011 | 26 | — | 0480-tools-1.js |
| loadAR | 35038 | 1 | — | 0480-tools-1.js |
| loadAR0 | 35041 | 4 | — | 0480-tools-1.js |
| arApi | 35047 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 35054 | 3 | — | 0480-tools-1.js |
| loadTech | 35060 | 4 | — | 0480-tools-1.js |
| jsonOf | 35064 | 1 | — | 0480-tools-1.js |
| techApi | 35065 | 23 | — | 0480-tools-1.js |
| openTech | 35088 | 3 | — | 0480-tools-1.js |
| openToolLine | 35092 | 1 | — | 0480-tools-1.js |
| itKindOf | 35097 | 17 | — | 0480-tools-1.js |
| itWork | 35114 | 4 | — | 0480-tools-1.js |
| itPreview | 35119 | 8 | — | 0480-tools-1.js |
| itCommit | 35128 | 13 | — | 0480-tools-1.js |
| updateItBand | 35144 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 35160 | 3 | — | 0480-tools-1.js |
| useTool | 35163 | 12 | — | 0480-tools-1.js |
| toolRow | 35175 | 5 | — | 0480-tools-1.js |
| openTools | 35181 | 61 | — | 0480-tools-1.js |
| PH_CATS | 35251 | 2 | — | 0480-tools-1.js |
| PV | 35254 | 23 | — | 0480-tools-1.js |
| PHYS | 35279 | 146 | — | 0480-tools-1.js |
| typedSig | 35427 | 8 | — | 0480-tools-1.js |
| sigRound | 35439 | 17 | — | 0480-tools-1.js |
| unitShow | 35457 | 1 | — | 0480-tools-1.js |
| supNum | 35458 | 1 | — | 0480-tools-1.js |
| unitDim | 35461 | 8 | — | 0480-tools-1.js |
| closedExpr | 35472 | 1 | — | 0480-tools-1.js |
| physValue | 35473 | 16 | — | 0480-tools-1.js |
| physParse | 35490 | 6 | — | 0480-tools-1.js |
| physAsk | 35509 | 1 | — | 0480-tools-1.js |
| physGate | 35511 | 25 | — | 0480-tools-1.js |
| physSolve | 35536 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 35588 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 35785 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 35786 | 1 | — | 0480-tools-1.js |
| prRng | 35789 | 5 | — | 0480-tools-1.js |
| prGcd | 35794 | 1 | — | 0480-tools-1.js |
| prQ | 35795 | 1 | — | 0480-tools-1.js |
| prQtext | 35796 | 1 | — | 0480-tools-1.js |
| prPoly | 35799 | 9 | — | 0480-tools-1.js |
| prMake | 35809 | 75 | — | 0480-tools-1.js |
| prSteps | 35885 | 1 | — | 0480-tools-1.js |
| prAsk | 35886 | 6 | — | 0480-tools-1.js |
| prAnswer | 35893 | 8 | — | 0480-tools-1.js |
| prParts | 35902 | 7 | — | 0480-tools-1.js |
| prJudge | 35910 | 23 | — | 0480-tools-1.js |
| prHint | 35934 | 11 | — | 0480-tools-1.js |
| prRedo | 35945 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 35946 | 1 | — | 0480-tools-1.js |
| prRedoDel | 35947 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 35951 | 2 | — | 0480-tools-1.js |
| prIsIT | 35953 | 1 | — | 0480-tools-1.js |
| prSub | 35954 | 1 | — | 0480-tools-1.js |
| prGroup4 | 35955 | 1 | — | 0480-tools-1.js |
| prMakeIT | 35956 | 76 | — | 0480-tools-1.js |
| prAskIT | 36032 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 36058 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 36070 | 18 | — | 0480-tools-1.js |
| prHintIT | 36089 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 36117 | 32 | — | 0480-tools-1.js |
| itGoName | 36265 | 6 | — | 0490-tools-2.js |
| itGo | 36271 | 4 | — | 0490-tools-2.js |
| itIndexInto | 36276 | 23 | — | 0490-tools-2.js |
| openITIndex | 36299 | 12 | — | 0490-tools-2.js |
| prPrintPage | 36313 | 13 | — | 0490-tools-2.js |
| prPrint | 36326 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 36336 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 36446 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 36530 | 1 | — | 0490-tools-2.js |
| cardOf | 36539 | 1 | — | 0490-tools-2.js |
| levelName | 36540 | 1 | — | 0490-tools-2.js |
| openLearn | 36541 | 31 | — | 0490-tools-2.js |
| cardGraph | 36573 | 37 | — | 0490-tools-2.js |
| cardExample | 36614 | 18 | — | 0490-tools-2.js |
| cardSection | 36632 | 1 | — | 0490-tools-2.js |
| symLearned | 36649 | 1 | — | 0490-tools-2.js |
| symDictInto | 36650 | 25 | — | 0490-tools-2.js |
| symExample | 36679 | 7 | — | 0490-tools-2.js |
| symSlider | 36687 | 28 | — | 0490-tools-2.js |
| openSymCard | 36716 | 25 | — | 0490-tools-2.js |
| openSymPractice | 36743 | 33 | — | 0490-tools-2.js |
| openCard | 36777 | 35 | — | 0490-tools-2.js |
| autoArgs | 36813 | 1 | — | 0490-tools-2.js |
| openAutoCard | 36814 | 27 | — | 0490-tools-2.js |
| keyWhere | 36845 | 8 | — | 0490-tools-2.js |
| howShown | 36853 | 1 | — | 0490-tools-2.js |
| howGo | 36854 | 1 | — | 0490-tools-2.js |
| howRow | 36855 | 9 | — | 0490-tools-2.js |
| cardForLine | 36865 | 24 | — | 0490-tools-2.js |
| cardKeys | 36890 | 1 | — | 0490-tools-2.js |
| cardHow | 36895 | 7 | — | 0490-tools-2.js |
| lsE | 36903 | 1 | — | 0490-tools-2.js |
| lsS | 36904 | 1 | — | 0490-tools-2.js |
| ownText | 36906 | 1 | — | 0490-tools-2.js |
| lessonFill | 36917 | 10 | — | 0490-tools-2.js |
| prHow | 36929 | 1 | — | 0490-tools-2.js |
| unitSheet | 36932 | 10 | — | 0490-tools-2.js |
| newestLine | 36945 | 1 | — | 0490-tools-2.js |
| openToolId | 36946 | 1 | — | 0490-tools-2.js |
| open3dTry | 36948 | 7 | — | 0490-tools-2.js |
| needLine | 36955 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 36956 | 36 | — | 0490-tools-2.js |
| openAppCard | 36992 | 9 | — | 0490-tools-2.js |
| ownFormulas | 37011 | 4 | — | 0490-tools-2.js |
| openAreaTool | 37016 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 37024 | 7 | — | 0490-tools-2.js |
| TYPED_FORMS | 37034 | 22 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 37068 | 8 | — | 0500-lists.js |
| openLists | 37076 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 37100 | 2 | — | 0510-result-actions.js |
| copyActs | 37102 | 1 | — | 0510-result-actions.js |
| valueSheet | 37103 | 6 | — | 0510-result-actions.js |
| resultSheet | 37117 | 11 | — | 0510-result-actions.js |
| shownToEngine | 37130 | 7 | — | 0510-result-actions.js |
| keepResult | 37145 | 8 | — | 0510-result-actions.js |
| keepResultLine | 37155 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| settingsSearch | 37336 | 24 | — | 0520-settings.js |
| openSettings | 37360 | 209 | S, lastSaved | 0520-settings.js |
| settingsChanged | 37569 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 37611 | 1 | — | 0520-settings.js |
| updateChips | 37612 | 12 | — | 0520-settings.js |
| fitBar | 37632 | 6 | — | 0520-settings.js |
| fitEntry | 37657 | 33 | — | 0520-settings.js |
| fieldInSight | 37692 | 6 | — | 0520-settings.js |
| setPrecisionNow | 37702 | 10 | — | 0520-settings.js |
| precisionOther | 37713 | 6 | — | 0520-settings.js |
| cycle | 37719 | 7 | — | 0520-settings.js |
| quickNow | 37730 | 1 | — | 0520-settings.js |
| quickSheet | 37731 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 37753 | 6 | — | 0520-settings.js |
| saveSettings | 37764 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 37782 | 5 | — | 0530-about.js |
| shareApp | 37788 | 6 | — | 0530-about.js |
| sendFeedback | 37796 | 9 | — | 0530-about.js |
| openAbout | 37805 | 53 | — | 0530-about.js |
| loadLicenses | 37859 | 10 | — | 0530-about.js |
| openLicenses | 37869 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 37898 | 1 | — | 0540-pro.js |
| proPrompt | 37904 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 37941 | 5 | — | 0540-pro.js |
| openTerms | 37949 | 1 | — | 0540-pro.js |
| cautionLine | 37955 | 4 | — | 0540-pro.js |
| joinSentences | 37960 | 4 | — | 0540-pro.js |
| PRO_FIXED | 37965 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 37977 | 1 | — | 0540-pro.js |
| PRO_LINE | 37979 | 24 | — | 0540-pro.js |
| PRO_INFO | 38004 | 32 | — | 0540-pro.js |
| proFeatures | 38040 | 7 | — | 0540-pro.js |
| proIco | 38070 | 6 | — | 0540-pro.js |
| freeFeatures | 38077 | 6 | — | 0540-pro.js |
| openPro | 38083 | 7 | — | 0540-pro.js |
| proStrip | 38094 | 18 | — | 0540-pro.js |
| fillPro | 38112 | 78 | — | 0540-pro.js |
| buyPro | 38190 | 4 | — | 0540-pro.js |
| restorePro | 38194 | 5 | — | 0540-pro.js |
| proChanged | 38200 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 38216 | 30 | — | 0550-export.js |
| plainNumber | 38251 | 4 | — | 0550-export.js |
| clearHistImport | 38263 | 4 | histImport | 0550-export.js |
| importHistory | 38267 | 6 | histImport | 0550-export.js |
| csvContext | 38288 | 6 | — | 0550-export.js |
| readContext | 38294 | 13 | — | 0550-export.js |
| mapSnapshot | 38307 | 1 | — | 0550-export.js |
| fitFormOk | 38312 | 1 | — | 0550-export.js |
| histArith | 38313 | 1 | — | 0550-export.js |
| histValueOk | 38314 | 1 | — | 0550-export.js |
| saysExact | 38317 | 1 | — | 0550-export.js |
| keptValueOk | 38318 | 1 | — | 0550-export.js |
| histDec | 38326 | 1 | — | 0550-export.js |
| histValueCell | 38345 | 1 | — | 0550-export.js |
| histSolFits | 38348 | 9 | — | 0550-export.js |
| histValueFits | 38360 | 21 | — | 0550-export.js |
| histToolFromFile | 38385 | 15 | — | 0550-export.js |
| exprForm | 38404 | 1 | — | 0550-export.js |
| histKeyExpr | 38405 | 1 | — | 0550-export.js |
| histFromComma | 38407 | 7 | — | 0550-export.js |
| histFromFile | 38418 | 6 | — | 0550-export.js |
| histExprFromFile | 38427 | 4 | — | 0550-export.js |
| histMinute | 38433 | 1 | — | 0550-export.js |
| histFileSame | 38446 | 23 | — | 0550-export.js |
| histAnswerKey | 38472 | 6 | — | 0550-export.js |
| histSameLine | 38481 | 2 | — | 0550-export.js |
| renumberRead | 38487 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 38502 | 6 | — | 0550-export.js |
| parseHistoryFile | 38509 | 102 | — | 0550-export.js |
| histCsvKey | 38637 | 1 | — | 0550-export.js |
| readHistoryFile | 38646 | 85 | histPinned | 0550-export.js |
| historyFileText | 38735 | 1 | — | 0550-export.js |
| exportHistory | 38738 | 18 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 38762 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 38767 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 38775 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 38785 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 38791 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 38800 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 38818 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 38848 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 38871 | 7 | — | 0560-quick-ways-into-the.js |
| saveText | 38883 | 11 | savingWhat | 0560-quick-ways-into-the.js |
| fileSaved | 38894 | 15 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 38935 | 7 | — | 0570-back-pause.js |
| resetKeys | 38946 | 5 | — | 0570-back-pause.js |
| resetSheet | 38951 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 38976 | 12 | — | 0570-back-pause.js |
| undoReady | 38990 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 38994 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 38996 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 38999 | 7 | — | 0570-back-pause.js |
| resetAll | 39006 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 39036 | 5 | — | 0570-back-pause.js |
| putBackDefs | 39045 | 23 | — | 0570-back-pause.js |
| defsOf | 39068 | 1 | — | 0570-back-pause.js |
| namesGone | 39070 | 10 | — | 0570-back-pause.js |
| putBackLater | 39083 | 7 | — | 0570-back-pause.js |
| lostSheet | 39092 | 10 | — | 0570-back-pause.js |
| resetUndo | 39102 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 39163 | 7 | — | 0570-back-pause.js |
| backupPartOf | 39172 | 4 | — | 0570-back-pause.js |
| plainObj | 39176 | 1 | — | 0570-back-pause.js |
| keptInner | 39178 | 1 | — | 0570-back-pause.js |
| nameOk | 39180 | 1 | — | 0570-back-pause.js |
| textOk | 39181 | 1 | — | 0570-back-pause.js |
| defVarOk | 39182 | 1 | — | 0570-back-pause.js |
| defFuncOk | 39183 | 1 | — | 0570-back-pause.js |
| symIdsOk | 39186 | 2 | — | 0570-back-pause.js |
| backupValue | 39189 | 57 | — | 0570-back-pause.js |
| backupCheck | 39249 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 39298 | 4 | — | 0570-back-pause.js |
| utf8Size | 39323 | 10 | — | 0570-back-pause.js |
| megabytes | 39333 | 1 | — | 0570-back-pause.js |
| groupedInt | 39334 | 1 | — | 0570-back-pause.js |
| backupOver | 39336 | 35 | — | 0570-back-pause.js |
| backupData | 39372 | 24 | — | 0570-back-pause.js |
| backupExport | 39396 | 31 | — | 0570-back-pause.js |
| backupSaved | 39428 | 12 | — | 0570-back-pause.js |
| backupImportPick | 39442 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 39460 | 13 | — | 0570-back-pause.js |
| backupArrived | 39474 | 7 | — | 0570-back-pause.js |
| backupSheet | 39482 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 39512 | 1 | — | 0570-back-pause.js |
| defineEach | 39514 | 13 | — | 0570-back-pause.js |
| backupApply | 39527 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 39578 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 39579 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 39612 | 3 | — | 0580-boot.js |
| activeSkin | 39615 | 1 | — | 0580-boot.js |
| skinFace | 39617 | 6 | — | 0580-boot.js |
| openSettingAt | 39624 | 8 | — | 0580-boot.js |
| openThemes | 39633 | 5 | — | 0580-boot.js |
| closeSkinTip | 39643 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 39644 | 21 | skinTip | 0580-boot.js |
| tellBars | 39668 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 39678 | 7 | — | 0580-boot.js |
| addKeyHint | 39686 | 4 | — | 0580-boot.js |
| syncKeyHints | 39690 | 6 | — | 0580-boot.js |
| fitKeyHints | 39698 | 13 | — | 0580-boot.js |
| applyTheme | 39712 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 39743 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 39768 | 18 | — | 0580-boot.js |
| chooseLanguage | 39789 | 5 | — | 0580-boot.js |
| langAutoLabel | 39795 | 5 | — | 0580-boot.js |
| langAutoNote | 39800 | 1 | — | 0580-boot.js |
| setLanguage | 39801 | 27 | — | 0580-boot.js |
| laterScript | 39857 | 23 | — | 0580-boot.js |
| holdTaps | 39882 | 18 | — | 0580-boot.js |
| readKatex | 39901 | 19 | — | 0580-boot.js |
| wordsMoved | 39924 | 7 | — | 0580-boot.js |
| afterStart | 39931 | 1 | — | 0580-boot.js |
| boot | 39932 | 38 | — | 0580-boot.js |
| startEngine | 39972 | 1 | engineTry | 0580-boot.js |
| tryEngine | 39974 | 47 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
| bootInTwo | 40021 | 7 | — | 0580-boot.js |
