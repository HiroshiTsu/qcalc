# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 40,138、ページの関数の一番上の関数 1,843、共有の変数（let）119。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 25081 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 33587 | 752 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 32582 | 708 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 26516 | 534 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5932 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 34512 | 260 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| simpleTool | 30205 | 252 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| modelOverlay | 24825 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 27971 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| openPlot | 15105 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 37444 | 209 | settings | 0520-settings.js |
| curveSolidShape | 18531 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 27186 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23910 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9931 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 21214 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 35672 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22903 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21986 | 172 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18754 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 12476 | 161 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| liquidMesh | 23702 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 32175 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 28412 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 19318 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 35363 | 146 | tools | 0480-tools-1.js |
| revShells | 18010 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 18274 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5230 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15825 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12646 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| editTarget | 2862 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| histPinned | 1906 | 7 | 9 | addToolLine, commitWork, keepResultLine, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| histNo | 1727 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11672 | 39 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1913 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2423 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 28593 | 5 | 3 | autoUpdateRates, openRates, tryEngine |
| olderLeft | 9058 | 4 | 3 | commitWork, drawOlder, renderHistory |
| selLast | 28736 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 32454 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1910 | 63 | 2 | keepLine, releaseKept |
| histSel | 1887 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1915 | 8 | 2 | liveCell, liveCellOff |
| page | 2191 | 8 | 2 | setPage, settingsChanged |
| sugData | 13836 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1889 | 5 | 2 | memAdd, memOp |
| backupTip | 39661 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1887 | 4 | 2 | closeNews, showNews |
| fromBand | 1916 | 4 | 2 | hideFromBand, showFromBand |
| committing | 5854 | 4 | 2 | commit, commitWork |
| stopping | 5854 | 4 | 2 | commit, commitWork |
| ansLater | 584 | 3 | 2 | ansAgain, ansBack |
| skinTip | 39726 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 352 | 2 | 2 | hideToast, toast |
| liveComposing | 1915 | 2 | 2 | liveCell, liveCellOff |
| refitT | 917 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 1003 | 1 | 2 | openSettings, saveSettings |
| previewAgain | 3672 | 1 | 2 | runPreview, stopPreview |
| commitWaiting | 5854 | 1 | 2 | commitWork, tryEngine |
| nextOpts | 13157 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13836 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 38344 | 1 | 2 | clearHistImport, importHistory |
| savingWhat | 38966 | 1 | 2 | fileSaved, saveText |
| S | 966 | 80 | 1 | openSettings |
| NF | 1035 | 46 | 1 | applyNumFmt |
| commaMode | 1035 | 32 | 1 | applyNumFmt |
| engineReady | 3672 | 13 | 1 | tryEngine |
| ansNos | 1745 | 10 | 1 | setAnsNos |
| PRO | 1285 | 6 | 1 | proChanged |
| dualKeys | 2423 | 6 | 1 | applyDualKeys |
| rpnKeys | 2378 | 5 | 1 | buildKeypad |
| digitsSeen | 29614 | 4 | 1 | digitsMark |
| histQuery | 1887 | 3 | 1 | closeHistSearch |
| histReveal | 1919 | 3 | 1 | revealHistLine |
| histTouching | 1929 | 3 | 1 | histTouchEnd |
| pinch | 2040 | 3 | 1 | bindPinch |
| engineName | 37856 | 3 | 1 | tryEngine |
| ansFromPage | 594 | 2 | 1 | setAnsFromPage |
| progEl | 2537 | 2 | 1 | progBand |
| rpnEl | 2737 | 2 | 1 | rpnPaint |
| previewTimer | 3672 | 2 | 1 | exprChanged |
| busyTimer | 5854 | 2 | 1 | commitWork |
| flashTimer | 6225 | 2 | 1 | flashRecorded |
| iRad | 16240 | 2 | 1 | computeCurveSolid |
| engineError | 37856 | 2 | 1 | tryEngine |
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
| treeProblem | 3771 | 30 | — | 0090-elements-2.js |
| isOpen | 3802 | 1 | — | 0090-elements-2.js |
| updateMathView | 3806 | 32 | — | 0090-elements-2.js |
| sameAsNotation | 3839 | 9 | — | 0090-elements-2.js |
| mathMarks | 3851 | 9 | — | 0090-elements-2.js |
| naturalSource | 3866 | 8 | — | 0090-elements-2.js |
| revealAt | 3874 | 10 | — | 0090-elements-2.js |
| revealIn | 3885 | 5 | — | 0090-elements-2.js |
| inputNotes | 3936 | 72 | — | 0090-elements-2.js |
| withNotes | 4010 | 10 | — | 0090-elements-2.js |
| previewFor | 4022 | 24 | — | 0090-elements-2.js |
| previewAnswer | 4047 | 9 | — | 0090-elements-2.js |
| previewRefs | 4059 | 9 | — | 0090-elements-2.js |
| stopPreview | 4070 | 1 | previewAgain | 0090-elements-2.js |
| runPreview | 4071 | 32 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 4110 | 17 | — | 0090-elements-2.js |
| resultOf | 4129 | 1 | — | 0090-elements-2.js |
| shownText | 4130 | 6 | — | 0090-elements-2.js |
| displayResult | 4136 | 7 | — | 0090-elements-2.js |
| typedAgain | 4147 | 5 | — | 0090-elements-2.js |
| copyResultText | 4152 | 5 | — | 0090-elements-2.js |
| latexOf | 4160 | 31 | — | 0090-elements-2.js |
| unitsTeX | 4194 | 20 | — | 0090-elements-2.js |
| ungroupText | 4216 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 4222 | 4 | — | 0090-elements-2.js |
| resultText | 4226 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4237 | 40 | — | 0090-elements-2.js |
| supText | 4290 | 1 | — | 0090-elements-2.js |
| topApprox | 4292 | 13 | — | 0090-elements-2.js |
| answerWords | 4308 | 6 | — | 0090-elements-2.js |
| LIST_SEP | 4316 | 1 | — | 0090-elements-2.js |
| solved | 4317 | 1 | — | 0090-elements-2.js |
| plainDecimal | 4320 | 1 | — | 0090-elements-2.js |
| resultLines | 4330 | 7 | — | 0090-elements-2.js |
| hasUnits | 4338 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4346 | 7 | — | 0090-elements-2.js |
| numberNodes | 4356 | 41 | — | 0090-elements-2.js |
| plainInto | 4398 | 14 | — | 0090-elements-2.js |
| groupText | 4418 | 14 | — | 0090-elements-2.js |
| mathWords | 4436 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4500 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4531 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4568 | 13 | — | 0090-elements-2.js |
| showResult | 4582 | 9 | — | 0090-elements-2.js |
| nearFit | 4591 | 12 | — | 0090-elements-2.js |
| showOnly | 4603 | 20 | — | 0090-elements-2.js |
| showReply | 4623 | 1 | — | 0090-elements-2.js |
| fitLines | 4626 | 37 | — | 0090-elements-2.js |
| isMathWord | 4666 | 1 | — | 0090-elements-2.js |
| mathResult | 4669 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4884 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4885 | 6 | — | 0090-elements-2.js |
| argName | 4971 | 8 | — | 0090-elements-2.js |
| argNames | 4979 | 1 | — | 0090-elements-2.js |
| kindText | 4980 | 7 | — | 0090-elements-2.js |
| lineMessage | 4990 | 1 | — | 0090-elements-2.js |
| localMessage | 4991 | 1 | — | 0090-elements-2.js |
| engineMessage | 4992 | 16 | — | 0090-elements-2.js |
| sayable | 5016 | 1 | — | 0090-elements-2.js |
| POLE | 5017 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 5018 | 1 | — | 0090-elements-2.js |
| typedCall | 5020 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 5024 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 5035 | 1 | — | 0100-giac-1.js |
| casKind | 5039 | 4 | — | 0100-giac-1.js |
| lateReply | 5043 | 1 | — | 0100-giac-1.js |
| casUnsolved | 5045 | 10 | — | 0100-giac-1.js |
| typedDecimal | 5058 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 5059 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 5069 | 7 | — | 0100-giac-1.js |
| casHint | 5077 | 13 | — | 0100-giac-1.js |
| casLoad | 5093 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 5097 | 9 | — | 0100-giac-1.js |
| casFailText | 5108 | 1 | — | 0100-giac-1.js |
| casPlain | 5115 | 1 | — | 0100-giac-1.js |
| casShownPlain | 5116 | 1 | — | 0100-giac-1.js |
| casPlainReply | 5121 | 6 | — | 0100-giac-1.js |
| casChecks | 5130 | 1 | — | 0100-giac-1.js |
| casSame | 5131 | 1 | — | 0100-giac-1.js |
| casClose | 5131 | 1 | — | 0100-giac-1.js |
| casBoolNum | 5132 | 1 | — | 0100-giac-1.js |
| casCheck | 5132 | 1 | — | 0100-giac-1.js |
| casPoleFail | 5139 | 26 | — | 0100-giac-1.js |
| casSidesFail | 5169 | 21 | — | 0100-giac-1.js |
| casAngled | 5195 | 1 | — | 0100-giac-1.js |
| giacPairExact | 5201 | 16 | — | 0100-giac-1.js |
| casSigned | 5220 | 9 | — | 0100-giac-1.js |
| casTry | 5230 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5378 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5401 | 65 | — | 0100-giac-1.js |
| whyNone | 5467 | 6 | — | 0100-giac-1.js |
| topArgs | 5474 | 10 | — | 0100-giac-1.js |
| orderNote | 5486 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5489 | 1 | — | 0100-giac-1.js |
| engineForm | 5490 | 1 | — | 0100-giac-1.js |
| exactAgain | 5501 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5512 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5550 | 15 | — | 0100-giac-1.js |
| quantityName | 5565 | 1 | — | 0100-giac-1.js |
| dimText | 5567 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5579 | 4 | — | 0100-giac-1.js |
| unitsNamed | 5589 | 11 | — | 0100-giac-1.js |
| targetOf | 5601 | 19 | — | 0100-giac-1.js |
| dimSum | 5621 | 1 | — | 0100-giac-1.js |
| powersOf | 5622 | 1 | — | 0100-giac-1.js |
| sourceOf | 5624 | 17 | — | 0100-giac-1.js |
| KIND_NAME | 5643 | 1 | — | 0100-giac-1.js |
| oneOfKinds | 5644 | 1 | — | 0100-giac-1.js |
| otherKind | 5645 | 1 | — | 0100-giac-1.js |
| nearKind | 5648 | 2 | — | 0100-giac-1.js |
| showUnitLine | 5706 | 25 | — | 0100-giac-1.js |
| showPreview | 5739 | 6 | liveRes | 0100-giac-1.js |
| squashExpr | 5749 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5750 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5751 | 39 | — | 0100-giac-1.js |
| inchHint | 5793 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5807 | 1 | — | 0100-giac-1.js |
| symbolNote | 5810 | 21 | — | 0100-giac-1.js |
| inNote | 5832 | 4 | — | 0100-giac-1.js |
| inchNote | 5836 | 10 | — | 0100-giac-1.js |
| cutMessage | 5847 | 6 | — | 0100-giac-1.js |
| STARTING | 5854 | 1 | — | 0100-giac-1.js |
| fieldEnd | 5869 | 1 | — | 0100-giac-1.js |
| fieldStep | 5870 | 1 | — | 0100-giac-1.js |
| later | 5871 | 1 | — | 0100-giac-1.js |
| waits | 5872 | 1 | — | 0100-giac-1.js |
| commit | 5893 | 17 | committing, stopping | 0100-giac-1.js |
| sayNote | 5912 | 5 | — | 0100-giac-1.js |
| unanswered | 5919 | 7 | — | 0100-giac-1.js |
| exactCame | 5929 | 3 | — | 0100-giac-1.js |
| commitWork | 5932 | 270 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 6217 | 1 | — | 0100-giac-1.js |
| keptStale | 6218 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 6222 | 1 | — | 0100-giac-1.js |
| flashRecorded | 6226 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 6237 | 11 | — | 0100-giac-1.js |
| keepLine | 6248 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 6289 | 20 | — | 0100-giac-1.js |
| releaseKept | 6311 | 32 | kept | 0100-giac-1.js |
| keptRoom | 6344 | 1 | — | 0100-giac-1.js |
| keptCut | 6351 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6402 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6427 | 15 | defCount | 0100-giac-1.js |
| saveArgs | 6460 | 16 | — | 0100-giac-1.js |
| definitionKept | 6478 | 23 | — | 0100-giac-1.js |
| definitionMade | 6501 | 11 | — | 0100-giac-1.js |
| setInput | 6512 | 13 | — | 0100-giac-1.js |
| hasAns | 6531 | 1 | — | 0110-giac-2.js |
| ansResolved | 6532 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6553 | 7 | — | 0110-giac-2.js |
| announce | 6585 | 7 | — | 0110-giac-2.js |
| formBoxes | 6618 | 1 | — | 0110-giac-2.js |
| cfRow | 6620 | 1 | — | 0110-giac-2.js |
| cfCol | 6621 | 1 | — | 0110-giac-2.js |
| cfOp | 6622 | 1 | — | 0110-giac-2.js |
| cfBig | 6623 | 1 | — | 0110-giac-2.js |
| cfT | 6624 | 1 | — | 0110-giac-2.js |
| cfLbl | 6625 | 1 | — | 0110-giac-2.js |
| textWidth | 6725 | 1 | — | 0110-giac-2.js |
| cfTeX | 6727 | 1 | — | 0110-giac-2.js |
| renderTeX | 6728 | 4 | — | 0110-giac-2.js |
| scanBox | 6736 | 11 | — | 0110-giac-2.js |
| boxText | 6748 | 5 | — | 0110-giac-2.js |
| asUnknown | 6756 | 5 | — | 0110-giac-2.js |
| formUnknown | 6764 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6766 | 9 | — | 0110-giac-2.js |
| formVar | 6776 | 5 | — | 0110-giac-2.js |
| formValue | 6781 | 10 | — | 0110-giac-2.js |
| eqNames | 6792 | 4 | — | 0110-giac-2.js |
| countEq | 6796 | 1 | — | 0110-giac-2.js |
| formProblems | 6798 | 36 | — | 0110-giac-2.js |
| formMissing | 6835 | 9 | — | 0110-giac-2.js |
| openForm | 6845 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6968 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 7030 | 24 | — | 0110-giac-2.js |
| matrixLayout | 7054 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 7104 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 7108 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 7143 | 7 | — | 0110-giac-2.js |
| showCellPos | 7150 | 5 | — | 0110-giac-2.js |
| matrixExpr | 7155 | 27 | — | 0110-giac-2.js |
| equationsLayout | 7184 | 10 | — | 0110-giac-2.js |
| saveEqCells | 7194 | 1 | — | 0110-giac-2.js |
| buildEquations | 7195 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 7229 | 2 | — | 0110-giac-2.js |
| removeEquation | 7231 | 10 | — | 0110-giac-2.js |
| eqVarNames | 7242 | 6 | — | 0110-giac-2.js |
| eqSide | 7249 | 5 | — | 0110-giac-2.js |
| solveExpr | 7254 | 13 | — | 0110-giac-2.js |
| matrixProblem | 7268 | 4 | — | 0110-giac-2.js |
| closeForm | 7272 | 11 | editTarget | 0110-giac-2.js |
| formNext | 7284 | 4 | — | 0110-giac-2.js |
| focusBox | 7291 | 8 | editTarget | 0110-giac-2.js |
| formMove | 7300 | 11 | — | 0110-giac-2.js |
| formEnter | 7314 | 17 | — | 0110-giac-2.js |
| formChanged | 7331 | 68 | — | 0110-giac-2.js |
| revealResult | 7403 | 14 | — | 0110-giac-2.js |
| formInsert | 7418 | 16 | — | 0110-giac-2.js |
| formCalculate | 7434 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7467 | 8 | — | 0110-giac-2.js |
| formRestore | 7475 | 8 | — | 0110-giac-2.js |
| formRemember | 7484 | 19 | — | 0110-giac-2.js |
| keepDraft | 7506 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7511 | 5 | — | 0110-giac-2.js |
| formStep | 7517 | 14 | — | 0110-giac-2.js |
| formClear | 7531 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7542 | 23 | — | 0110-giac-2.js |
| matrixCells | 7566 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7576 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7589 | 8 | — | 0110-giac-2.js |
| tableIn | 7606 | 18 | — | 0110-giac-2.js |
| splitRow | 7624 | 1 | — | 0110-giac-2.js |
| pasteValue | 7640 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7648 | 10 | — | 0110-giac-2.js |
| pastedValues | 7659 | 7 | — | 0110-giac-2.js |
| pastedCells | 7667 | 8 | — | 0110-giac-2.js |
| pasteText | 7677 | 6 | — | 0110-giac-2.js |
| clipApi | 7686 | 1 | — | 0110-giac-2.js |
| clipShow | 7689 | 4 | — | 0110-giac-2.js |
| clipLook | 7693 | 8 | — | 0110-giac-2.js |
| clipPaste | 7701 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7714 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7783 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7792 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7821 | 27 | — | 0110-giac-2.js |
| parseBlock | 7849 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7863 | 21 | — | 0110-giac-2.js |
| formPaste | 7884 | 28 | — | 0110-giac-2.js |
| splitTop | 7914 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7925 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7968 | 9 | — | 0110-giac-2.js |
| hasX | 7983 | 1 | — | 0110-giac-2.js |
| r6 | 7984 | 1 | — | 0110-giac-2.js |
| eqVars | 7985 | 4 | — | 0110-giac-2.js |
| formGraphable | 7989 | 19 | — | 0110-giac-2.js |
| resultNumbers | 8009 | 12 | — | 0110-giac-2.js |
| around | 8021 | 1 | — | 0110-giac-2.js |
| pairText | 8023 | 1 | — | 0110-giac-2.js |
| formGraph | 8024 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 8108 | 11 | — | 0120-giac-3.js |
| plotSystem | 8120 | 15 | — | 0120-giac-3.js |
| matrixRows | 8146 | 15 | — | 0120-giac-3.js |
| graphRoute | 8161 | 39 | — | 0120-giac-3.js |
| graphOf | 8200 | 23 | — | 0120-giac-3.js |
| graphLabel | 8224 | 2 | — | 0120-giac-3.js |
| plottable | 8231 | 3 | — | 0120-giac-3.js |
| lastNumberAt | 8243 | 4 | — | 0120-giac-3.js |
| lastNumRoom | 8260 | 5 | — | 0120-giac-3.js |
| updateNextBox | 8267 | 1 | — | 0120-giac-3.js |
| beforeClose | 8269 | 4 | — | 0120-giac-3.js |
| selectBox | 8275 | 17 | — | 0120-giac-3.js |
| firstPart | 8294 | 1 | — | 0120-giac-3.js |
| referenceParts | 8308 | 1 | — | 0120-giac-3.js |
| referenceText | 8309 | 1 | — | 0120-giac-3.js |
| replaceRefs | 8310 | 1 | — | 0120-giac-3.js |
| lineRefs | 8312 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 8313 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 8340 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8362 | 1 | — | 0120-giac-3.js |
| asValue | 8365 | 1 | — | 0120-giac-3.js |
| refsPut | 8367 | 23 | — | 0120-giac-3.js |
| putAns | 8396 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8407 | 1 | — | 0120-giac-3.js |
| isOwnName | 8418 | 1 | — | 0120-giac-3.js |
| ansApart | 8419 | 1 | — | 0120-giac-3.js |
| ansFixed | 8420 | 12 | — | 0120-giac-3.js |
| ansNot | 8432 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8447 | 1 | — | 0120-giac-3.js |
| hasConstant | 8480 | 4 | — | 0120-giac-3.js |
| madeFunction | 8485 | 1 | — | 0120-giac-3.js |
| rowValue | 8487 | 10 | — | 0120-giac-3.js |
| wrapValue | 8502 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8505 | 7 | — | 0120-giac-3.js |
| roundHowText | 8513 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8519 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8525 | 1 | — | 0120-giac-3.js |
| sureZeros | 8530 | 6 | — | 0120-giac-3.js |
| endsOf | 8537 | 4 | — | 0120-giac-3.js |
| endsOfEach | 8541 | 1 | — | 0120-giac-3.js |
| farFrom | 8543 | 8 | — | 0120-giac-3.js |
| halfUlp | 8552 | 1 | — | 0120-giac-3.js |
| keptValue | 8560 | 11 | — | 0120-giac-3.js |
| applyUnc | 8573 | 1 | — | 0120-giac-3.js |
| settlePM | 8578 | 1 | — | 0120-giac-3.js |
| settleUnc | 8583 | 24 | — | 0120-giac-3.js |
| pmRight | 8624 | 1 | — | 0120-giac-3.js |
| lossKind | 8625 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8640 | 1 | — | 0120-giac-3.js |
| lossFound | 8644 | 18 | — | 0120-giac-3.js |
| settleLoss | 8664 | 35 | — | 0120-giac-3.js |
| lossPreview | 8701 | 6 | — | 0120-giac-3.js |
| decParts | 8709 | 1 | — | 0120-giac-3.js |
| sigDigits | 8711 | 1 | — | 0120-giac-3.js |
| roundSig | 8713 | 1 | — | 0120-giac-3.js |
| decAgree | 8715 | 1 | — | 0120-giac-3.js |
| curPrecision | 8717 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8721 | 1 | — | 0120-giac-3.js |
| ansBack | 8737 | 9 | ansLater | 0120-giac-3.js |
| isSure | 8754 | 1 | — | 0120-giac-3.js |
| bigGet | 8760 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8763 | 1 | — | 0120-giac-3.js |
| bigTried | 8764 | 1 | — | 0120-giac-3.js |
| hpGet | 8765 | 1 | — | 0120-giac-3.js |
| selUnc | 8769 | 5 | — | 0120-giac-3.js |
| lineUsable | 8775 | 1 | — | 0120-giac-3.js |
| refApprox | 8777 | 7 | — | 0120-giac-3.js |
| refineRefs | 8788 | 36 | — | 0120-giac-3.js |
| askExact | 8834 | 8 | — | 0120-giac-3.js |
| askValue | 8842 | 14 | — | 0120-giac-3.js |
| sameAsShown | 8858 | 23 | — | 0120-giac-3.js |
| knowSure | 8883 | 26 | — | 0120-giac-3.js |
| sureRefs | 8910 | 6 | — | 0120-giac-3.js |
| lineAgain | 8921 | 1 | — | 0120-giac-3.js |
| ungrouped | 8922 | 1 | — | 0120-giac-3.js |
| bigExact | 8923 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8964 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8976 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8982 | 4 | — | 0120-giac-3.js |
| insertResult | 8987 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 9025 | 9 | — | 0120-giac-3.js |
| dropTapMark | 9034 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 9036 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 9042 | 1 | — | 0120-giac-3.js |
| paintTapMark | 9043 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 9051 | 1 | — | 0120-giac-3.js |
| renderHistory | 9059 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 9098 | 6 | — | 0120-giac-3.js |
| drawOlder | 9104 | 16 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 9121 | 1 | — | 0120-giac-3.js |
| prettyExpr | 9125 | 12 | — | 0120-giac-3.js |
| seenExpr | 9138 | 1 | — | 0120-giac-3.js |
| historyItem | 9140 | 63 | — | 0120-giac-3.js |
| fitResultBox | 9205 | 21 | — | 0120-giac-3.js |
| fitMatrices | 9231 | 16 | — | 0120-giac-3.js |
| oneItems | 9254 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 9255 | 1 | — | 0120-giac-3.js |
| oneLineMay | 9256 | 11 | — | 0120-giac-3.js |
| oneLines | 9267 | 19 | — | 0120-giac-3.js |
| edgeFade | 9288 | 6 | — | 0120-giac-3.js |
| fadeSel | 9298 | 1 | — | 0120-giac-3.js |
| fadesIn | 9299 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 9312 | 9 | — | 0120-giac-3.js |
| bindLongPress | 9325 | 27 | — | 0120-giac-3.js |
| placeNumbers | 9359 | 16 | numQ | 0120-giac-3.js |
| lineFsMax | 9381 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9382 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9390 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9425 | 1 | — | 0120-giac-3.js |
| historyMenu | 9426 | 93 | — | 0120-giac-3.js |
| functionOfX | 9521 | 8 | — | 0130-next-steps-and-details-1.js |
| outerParens | 9530 | 5 | — | 0130-next-steps-and-details-1.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9545 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9604 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9614 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9626 | 15 | — | 0130-next-steps-and-details-1.js |
| runStep | 9641 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9646 | 12 | — | 0130-next-steps-and-details-1.js |
| formSays | 9659 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9661 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9674 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9677 | 14 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9698 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9704 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9705 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9712 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9742 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9743 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9747 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9765 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9883 | 41 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9931 | 189 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 10120 | 62 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 10183 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 10218 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 10239 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 11353 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11367 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11370 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11376 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11377 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11394 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11398 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11399 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11411 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11421 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11483 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11523 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11656 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11693 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11700 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11701 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11713 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11714 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11715 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11716 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11722 | 29 | histEdit | 0150-a-line-of-the.js |
| backToDraft | 11751 | 1 | — | 0150-a-line-of-the.js |
| markEditing | 11758 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11770 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11779 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11795 | 47 | — | 0150-a-line-of-the.js |
| liveCell | 11849 | 40 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11890 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11899 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11908 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11917 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11927 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11943 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11951 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11957 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11973 | 1 | — | 0150-a-line-of-the.js |
| endHistEdit | 11977 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11989 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11990 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11992 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11995 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 12001 | 12 | — | 0150-a-line-of-the.js |
| mayHide | 12017 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 12018 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 12020 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 12027 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 12048 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 12059 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 12070 | 19 | — | 0150-a-line-of-the.js |
| ownAns | 12093 | 9 | — | 0150-a-line-of-the.js |
| heldFor | 12103 | 6 | — | 0150-a-line-of-the.js |
| memValue | 12113 | 6 | — | 0150-a-line-of-the.js |
| memPut | 12120 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 12128 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 12129 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 12178 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 12182 | 12 | — | 0150-a-line-of-the.js |
| recalcNamed | 12194 | 45 | — | 0150-a-line-of-the.js |
| spreadAsked | 12248 | 7 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 12260 | 14 | — | 0150-a-line-of-the.js |
| defAbove | 12278 | 1 | — | 0150-a-line-of-the.js |
| namesOf | 12279 | 1 | — | 0150-a-line-of-the.js |
| usedInDef | 12280 | 1 | — | 0150-a-line-of-the.js |
| namesPast | 12280 | 1 | — | 0150-a-line-of-the.js |
| nameGone | 12280 | 1 | — | 0150-a-line-of-the.js |
| ownNames | 12284 | 11 | — | 0150-a-line-of-the.js |
| staleNote | 12295 | 1 | — | 0150-a-line-of-the.js |
| goneMessage | 12296 | 1 | — | 0150-a-line-of-the.js |
| giveLine | 12302 | 16 | — | 0150-a-line-of-the.js |
| giveNames | 12319 | 6 | — | 0150-a-line-of-the.js |
| namesBack | 12326 | 7 | — | 0150-a-line-of-the.js |
| editDependents | 12337 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 12345 | 25 | — | 0150-a-line-of-the.js |
| isAnsNow | 12373 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 12375 | 14 | — | 0150-a-line-of-the.js |
| redrawEntries | 12389 | 11 | — | 0150-a-line-of-the.js |
| revealHistLine | 12404 | 32 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12437 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12451 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12458 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12459 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12471 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12476 | 161 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12638 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12648 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12666 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12675 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12696 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12702 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12723 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12729 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12739 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12754 | 25 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12787 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12792 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12831 | 12 | — | 0150-a-line-of-the.js |
| sheetName | 12859 | 4 | — | 0150-a-line-of-the.js |
| layers | 12863 | 17 | — | 0150-a-line-of-the.js |
| panel | 12882 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12927 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 13002 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 13033 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 13050 | 50 | — | 0150-a-line-of-the.js |
| openRates | 13101 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 13131 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 13158 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 13163 | 14 | — | 0160-examples.js |
| runStarter | 13177 | 6 | nextOpts | 0160-examples.js |
| inRadians | 13187 | 1 | — | 0160-examples.js |
| useExample | 13329 | 4 | — | 0160-examples.js |
| openExamples | 13333 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 13369 | 8 | — | 0170-catalogs.js |
| readCatalog | 13384 | 33 | — | 0170-catalogs.js |
| addPrefixed | 13450 | 8 | — | 0170-catalogs.js |
| addCurrencies | 13458 | 7 | — | 0170-catalogs.js |
| catName | 13506 | 1 | — | 0170-catalogs.js |
| openCatalog | 13676 | 67 | — | 0170-catalogs.js |
| localName | 13748 | 8 | — | 0170-catalogs.js |
| catalogRow | 13756 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13796 | 6 | — | 0170-catalogs.js |
| argSep | 13804 | 1 | — | 0170-catalogs.js |
| syntaxText | 13805 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13816 | 4 | — | 0170-catalogs.js |
| useItem | 13820 | 5 | — | 0170-catalogs.js |
| unitText | 13863 | 5 | — | 0170-catalogs.js |
| loadSugData | 13868 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13875 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13903 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13919 | 15 | — | 0170-catalogs.js |
| unitsIn | 13936 | 14 | — | 0170-catalogs.js |
| unitNote | 13950 | 1 | — | 0170-catalogs.js |
| conversionChips | 13990 | 13 | — | 0170-catalogs.js |
| nameChips | 14005 | 40 | — | 0170-catalogs.js |
| ownChips | 14046 | 7 | — | 0170-catalogs.js |
| unitCategory | 14054 | 4 | — | 0170-catalogs.js |
| showSuggest | 14058 | 11 | — | 0170-catalogs.js |
| applySuggest | 14070 | 21 | — | 0170-catalogs.js |
| ARG_WORDS | 14096 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 14138 | 62 | — | 0170-catalogs.js |
| argContext | 14206 | 18 | — | 0170-catalogs.js |
| updateArgHint | 14224 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 14261 | 18 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 14295 | 1 | — | 0180-plot.js |
| topParts | 14297 | 12 | — | 0180-plot.js |
| topEquals | 14310 | 9 | — | 0180-plot.js |
| polarText | 14320 | 1 | — | 0180-plot.js |
| lineItems | 14322 | 28 | — | 0180-plot.js |
| equal2dKey | 14354 | 1 | — | 0180-plot.js |
| equal2dFor | 14355 | 9 | — | 0180-plot.js |
| plotItems | 14364 | 7 | — | 0180-plot.js |
| itemDefines | 14374 | 1 | — | 0180-plot.js |
| boxKind | 14389 | 1 | — | 0180-plot.js |
| tRange | 14391 | 1 | — | 0180-plot.js |
| sampleCurve | 14393 | 28 | — | 0180-plot.js |
| marchCells | 14423 | 48 | — | 0180-plot.js |
| gridAxis | 14471 | 1 | — | 0180-plot.js |
| computeImplicit | 14473 | 50 | — | 0180-plot.js |
| implicitWindow | 14524 | 8 | — | 0180-plot.js |
| shownExpr | 14535 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14547 | 1 | — | 0190-sliders.js |
| fkLetters | 14550 | 4 | — | 0190-sliders.js |
| sliderLetters | 14554 | 10 | — | 0190-sliders.js |
| withSliders | 14565 | 4 | — | 0190-sliders.js |
| sliderOf | 14572 | 9 | — | 0190-sliders.js |
| sliderSet | 14581 | 5 | — | 0190-sliders.js |
| sliderValues | 14586 | 5 | — | 0190-sliders.js |
| sliderShown | 14591 | 1 | — | 0190-sliders.js |
| sliderBox | 14594 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14722 | 22 | — | 0190-sliders.js |
| sliderGif | 14746 | 39 | — | 0190-sliders.js |
| frameWithBand | 14786 | 12 | — | 0190-sliders.js |
| closedCurve | 14800 | 6 | — | 0190-sliders.js |
| selfCrossings | 14812 | 35 | — | 0190-sliders.js |
| crossesItself | 14847 | 40 | — | 0190-sliders.js |
| polarCover | 14896 | 42 | — | 0190-sliders.js |
| overlapShare | 14938 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14978 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 15009 | 1 | — | 0190-sliders.js |
| curveValue | 15010 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 15031 | 23 | — | 0190-sliders.js |
| computeCurves | 15054 | 12 | — | 0190-sliders.js |
| curvesBox | 15067 | 8 | — | 0190-sliders.js |
| drawCurves | 15075 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 15095 | 10 | — | 0190-sliders.js |
| openPlot | 15105 | 213 | — | 0190-sliders.js |
| openPlotWith | 15326 | 30 | — | 0190-sliders.js |
| askEngine | 15361 | 4 | — | 0190-sliders.js |
| askNumber | 15370 | 4 | — | 0190-sliders.js |
| askText | 15376 | 1 | — | 0190-sliders.js |
| withoutC | 15380 | 8 | — | 0190-sliders.js |
| applyPending | 15389 | 45 | — | 0190-sliders.js |
| compute | 15448 | 100 | — | 0190-sliders.js |
| autoView | 15548 | 50 | — | 0190-sliders.js |
| ctlRoom | 15599 | 4 | — | 0190-sliders.js |
| withoutRoom | 15604 | 5 | — | 0190-sliders.js |
| gifRoom | 15610 | 5 | — | 0190-sliders.js |
| niceStep | 15615 | 6 | — | 0190-sliders.js |
| fmt | 15622 | 7 | — | 0190-sliders.js |
| gridValues | 15631 | 8 | — | 0190-sliders.js |
| viewOk | 15640 | 4 | — | 0190-sliders.js |
| draw | 15644 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15755 | 27 | — | 0190-sliders.js |
| shortValue | 15784 | 10 | — | 0190-sliders.js |
| zoom | 15794 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15825 | 134 | — | 0190-sliders.js |
| showPoint | 15959 | 22 | — | 0190-sliders.js |
| setItems | 15982 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 16014 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 16062 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 16063 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 16068 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 16087 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 16091 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 16092 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 16107 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 16136 | 10 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 16150 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 16175 | 53 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 16238 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 16243 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 16244 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 16246 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 16250 | 10 | — | 0210-integrals-for-lengths-areas.js |
| arcText | 16262 | 13 | — | 0210-integrals-for-lengths-areas.js |
| symText | 16276 | 5 | — | 0210-integrals-for-lengths-areas.js |
| surfaceText | 16282 | 4 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 16291 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 16317 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 16335 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 16359 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 16371 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 16380 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 16383 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 16385 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 16393 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 16413 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 16436 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 16444 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 16446 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 16460 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 16486 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 16488 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 16494 | 15 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16516 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16518 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16538 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16561 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16567 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16575 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16597 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16628 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16634 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16644 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16676 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16696 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16698 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16708 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16726 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16734 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16743 | 27 | — | 0220-only-where-the-functions.js |
| intersectParts | 16773 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16785 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16798 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16800 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16805 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16811 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16812 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16814 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16815 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16822 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16832 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16840 | 51 | — | 0220-only-where-the-functions.js |
| cuspsOf | 16892 | 19 | — | 0220-only-where-the-functions.js |
| arcByValues | 16913 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16918 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16926 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16941 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16973 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 17042 | 65 | — | 0230-area.js |
| syncAreaBox | 17108 | 8 | — | 0230-area.js |
| setAreaOpen | 17118 | 11 | — | 0230-area.js |
| revToggled | 17131 | 11 | — | 0230-area.js |
| revFailed | 17150 | 6 | — | 0230-area.js |
| revLit | 17156 | 1 | — | 0230-area.js |
| revTo3d | 17157 | 25 | — | 0230-area.js |
| revHint | 17184 | 13 | — | 0230-area.js |
| revReady | 17199 | 7 | — | 0230-area.js |
| buildShapes | 17210 | 27 | — | 0230-area.js |
| buildShapes2d | 17237 | 1 | — | 0230-area.js |
| drawShape2d | 17240 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 17252 | 23 | — | 0230-area.js |
| areaG | 17275 | 1 | — | 0230-area.js |
| areaTyped | 17279 | 1 | — | 0230-area.js |
| areaPairChanged | 17280 | 69 | — | 0230-area.js |
| areaEdgeMoved | 17352 | 16 | — | 0230-area.js |
| findCrossings | 17372 | 52 | — | 0230-area.js |
| crossingsOver | 17427 | 12 | — | 0230-area.js |
| short | 17440 | 1 | — | 0230-area.js |
| splitRoots | 17442 | 8 | — | 0230-area.js |
| computeArea | 17453 | 12 | — | 0230-area.js |
| areaNotDrawn | 17466 | 10 | — | 0230-area.js |
| areaKey | 17477 | 4 | — | 0230-area.js |
| showAreaMode | 17481 | 7 | — | 0230-area.js |
| setAreaMode | 17488 | 11 | — | 0230-area.js |
| revealArea | 17500 | 9 | — | 0230-area.js |
| computeAreaOnly | 17510 | 95 | — | 0230-area.js |
| seriesY | 17607 | 11 | — | 0230-area.js |
| drawArea | 17618 | 88 | — | 0230-area.js |
| fmtK | 17707 | 5 | — | 0230-area.js |
| revState | 17713 | 4 | — | 0230-area.js |
| revUndoable | 17717 | 12 | — | 0230-area.js |
| revRestore | 17729 | 7 | — | 0230-area.js |
| revOpen | 17737 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17756 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17757 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17759 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17764 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17776 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17779 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17792 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17807 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17856 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17863 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17870 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17881 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17904 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17925 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17939 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17949 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17953 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 18008 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 18010 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 18156 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 18183 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 18274 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 18420 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 18452 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 18465 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 18481 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 18482 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 18484 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 18496 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 18509 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 18516 | 4 | — | 0240-solids-of-revolution.js |
| radText | 18520 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18531 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18737 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18754 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18920 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18938 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18941 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18965 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18985 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18992 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 19017 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 19030 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 19096 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 19209 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 19244 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 19257 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 19287 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 19309 | 1 | — | 0260-volume.js |
| shapeTo3d | 19311 | 7 | — | 0260-volume.js |
| buildVolume3d | 19318 | 146 | — | 0260-volume.js |
| volumeAuto | 19466 | 10 | — | 0260-volume.js |
| volumeAndSurface | 19478 | 7 | — | 0260-volume.js |
| drawSphere | 19487 | 26 | — | 0260-volume.js |
| clearVolume | 19514 | 8 | — | 0260-volume.js |
| setVolumeShade | 19524 | 15 | — | 0260-volume.js |
| solidNow | 19547 | 7 | — | 0260-volume.js |
| showSolidValues | 19554 | 17 | — | 0260-volume.js |
| solidRefresh | 19572 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19577 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19584 | 30 | — | 0260-volume.js |
| volumeSetup | 19615 | 10 | — | 0260-volume.js |
| realRegion | 19635 | 10 | — | 0260-volume.js |
| findRealRegion | 19645 | 58 | — | 0260-volume.js |
| signChanges | 19704 | 9 | — | 0260-volume.js |
| polar | 19713 | 1 | — | 0260-volume.js |
| regionExpr | 19716 | 6 | — | 0260-volume.js |
| regionNumeric | 19724 | 10 | — | 0260-volume.js |
| regionDigits | 19735 | 1 | — | 0260-volume.js |
| regionExact | 19741 | 1 | — | 0260-volume.js |
| regionIntegral | 19744 | 8 | — | 0260-volume.js |
| aboutValue | 19753 | 1 | — | 0260-volume.js |
| computeVolume | 19756 | 32 | — | 0260-volume.js |
| encOffer | 19791 | 9 | — | 0260-volume.js |
| computeSurface | 19802 | 71 | — | 0260-volume.js |
| encD | 19896 | 1 | — | 0260-volume.js |
| encGrid | 19898 | 5 | — | 0260-volume.js |
| encParts | 19904 | 22 | — | 0260-volume.js |
| encEdge | 19928 | 14 | — | 0260-volume.js |
| nearSimples | 19943 | 12 | — | 0260-volume.js |
| nearSimple | 19955 | 1 | — | 0260-volume.js |
| shiftSq | 19957 | 1 | — | 0260-volume.js |
| encValues | 19959 | 1 | — | 0260-volume.js |
| encRound | 19961 | 39 | — | 0260-volume.js |
| encRect | 20002 | 33 | — | 0260-volume.js |
| encSum | 20037 | 28 | — | 0260-volume.js |
| encNumeric | 20067 | 6 | — | 0260-volume.js |
| encText | 20074 | 12 | — | 0260-volume.js |
| encExpr | 20088 | 13 | — | 0260-volume.js |
| encIntegral | 20103 | 20 | — | 0260-volume.js |
| encRegion | 20126 | 34 | — | 0260-volume.js |
| computeEnclosed | 20161 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 20251 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 20252 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 20265 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 20277 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 20298 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 20300 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 20400 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 20473 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 20490 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 20490 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 20492 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 20500 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 20515 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 20523 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20529 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20564 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20574 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20586 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20670 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20676 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20685 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20764 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20766 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20775 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20800 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20831 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20897 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20917 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20930 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20941 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20942 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20948 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 21006 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 21007 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 21007 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 21008 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 21009 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 21010 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 21011 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 21048 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 21062 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 21063 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 21069 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 21093 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 21102 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 21137 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 21144 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 21147 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 21154 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 21172 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 21179 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 21207 | 6 | — | 0290-3d-plot-1.js |
| hexRgb | 21213 | 1 | — | 0290-3d-plot-1.js |
| build3d | 21214 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 21404 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 21417 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 21467 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 21475 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 21491 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21525 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21543 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21544 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21551 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21557 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21569 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21574 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21589 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21608 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21629 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21679 | 10 | — | 0290-3d-plot-1.js |
| labText | 21690 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21693 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21694 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21705 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21720 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21725 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21744 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21759 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21788 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21790 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21792 | 1 | — | 0290-3d-plot-1.js |
| digits | 21794 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21804 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21808 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21815 | 29 | — | 0290-3d-plot-1.js |
| digText | 21845 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21854 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21856 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21858 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21862 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21874 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21954 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21963 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21979 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21986 | 172 | — | 0290-3d-plot-1.js |
| legend3d | 22161 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 22188 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 22217 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 22238 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 22250 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 22263 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 22276 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 22334 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 22337 | 12 | — | 0290-3d-plot-1.js |
| specRims | 22366 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 22444 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 22475 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 22516 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22561 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22568 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22574 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22583 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22588 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22594 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22595 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22596 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22600 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22601 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22602 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22610 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22662 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22686 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22743 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22773 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22806 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22830 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22837 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22896 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22903 | 177 | — | 0300-3d-plot-2.js |
| matLook | 23114 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 23133 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 23176 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 23179 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 23180 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 23182 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 23186 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 23192 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 23307 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 23356 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 23376 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 23511 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23524 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23581 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23702 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23867 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23910 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 24111 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 24132 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 24134 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 24145 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 24164 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 24195 | 1 | — | 0310-3d-plot-3.js |
| pp | 24197 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 24200 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 24207 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 24217 | 5 | — | 0310-3d-plot-3.js |
| earClip | 24224 | 32 | — | 0310-3d-plot-3.js |
| revolve | 24262 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 24302 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 24310 | 5 | — | 0310-3d-plot-3.js |
| extrude | 24317 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 24347 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 24349 | 5 | — | 0310-3d-plot-3.js |
| headPts | 24356 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 24373 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 24387 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 24462 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24577 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24647 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24676 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24729 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24754 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24813 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24825 | 251 | — | 0310-3d-plot-3.js |
| modelData | 25077 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 25081 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25868 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25881 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25902 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25933 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 26153 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 26154 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 26156 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 26165 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 26166 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 26170 | 6 | — | 0330-shapes-area-length-volume.js |
| headVolume | 26178 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 26179 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 26185 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 26196 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 26197 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 26210 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 26243 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 26257 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 26277 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 26300 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 26324 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 26344 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 26361 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 26366 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 26372 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 26386 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 26387 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 26412 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 26438 | 11 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 26452 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 26476 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 26489 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 26516 | 534 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 27060 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 27066 | 1 | — | 0340-solid-from-a-profile.js |
| pfRises | 27070 | 1 | — | 0340-solid-from-a-profile.js |
| pfDec | 27071 | 1 | — | 0340-solid-from-a-profile.js |
| pfFrom | 27072 | 5 | — | 0340-solid-from-a-profile.js |
| pfPoints | 27078 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 27097 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 27155 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 27159 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 27165 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 27173 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 27186 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 27391 | 50 | sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 27448 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 27451 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 27454 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 27455 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 27456 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 27482 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 27489 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 27501 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 27510 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 27530 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27553 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27559 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27563 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27582 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27620 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27664 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27698 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27700 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27701 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27707 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27709 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27721 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27734 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27746 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27757 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27776 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27789 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27811 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27818 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27830 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27835 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27880 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27908 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27923 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27971 | 247 | — | 0370-volume-from-measured-values.js |
| showSphere | 28219 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 28244 | 14 | — | 0380-user-definitions.js |
| noteNames | 28259 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 28278 | 8 | — | 0380-user-definitions.js |
| noArgument | 28287 | 1 | — | 0380-user-definitions.js |
| savedForm | 28289 | 5 | — | 0380-user-definitions.js |
| defineAgain | 28294 | 30 | — | 0380-user-definitions.js |
| renameDef | 28328 | 9 | — | 0380-user-definitions.js |
| keepSaved | 28339 | 5 | — | 0380-user-definitions.js |
| defsNow | 28389 | 4 | — | 0380-user-definitions.js |
| definitionBack | 28395 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 28411 | 1 | — | 0380-user-definitions.js |
| openDefs | 28412 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 28567 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 28575 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 28594 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28629 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28640 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28641 | 5 | — | 0400-history-search-selection.js |
| againFor | 28649 | 1 | — | 0400-history-search-selection.js |
| openHistSearch | 28656 | 6 | — | 0400-history-search-selection.js |
| closeHistSearch | 28663 | 8 | histQuery | 0400-history-search-selection.js |
| filterSoon | 28673 | 4 | — | 0400-history-search-selection.js |
| filterHistory | 28677 | 27 | — | 0400-history-search-selection.js |
| fitSelBar | 28725 | 9 | — | 0400-history-search-selection.js |
| openHistSelect | 28737 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28758 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28770 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28783 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28796 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28797 | 32 | — | 0400-history-search-selection.js |
| selKey | 28834 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28835 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28859 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28884 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28892 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28921 | 6 | — | 0400-history-search-selection.js |
| sameUnit | 28928 | 12 | — | 0400-history-search-selection.js |
| numbersOf | 28942 | 15 | — | 0400-history-search-selection.js |
| putSum | 28958 | 35 | — | 0400-history-search-selection.js |
| selMore | 28993 | 37 | — | 0400-history-search-selection.js |
| numbersTo | 29031 | 5 | — | 0400-history-search-selection.js |
| copySelected | 29036 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 29048 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 29049 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 29065 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 29074 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 29112 | 12 | — | 0410-memory-keys.js |
| memDecimal | 29126 | 7 | — | 0410-memory-keys.js |
| showMemory | 29133 | 12 | — | 0410-memory-keys.js |
| memOp | 29151 | 19 | memory | 0410-memory-keys.js |
| unitNow | 29171 | 1 | — | 0410-memory-keys.js |
| memRecall | 29180 | 3 | — | 0410-memory-keys.js |
| memAdd | 29185 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_251 | 29259 | 5 | — | 0420-what-is-new.js |
| NEWS_25 | 29264 | 13 | — | 0420-what-is-new.js |
| NEWS_24 | 29279 | 17 | — | 0420-what-is-new.js |
| NEWS_231 | 29297 | 15 | — | 0420-what-is-new.js |
| NEWS_23 | 29312 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 29329 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 29334 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 29351 | 9 | — | 0420-what-is-new.js |
| newsOlder | 29361 | 5 | — | 0420-what-is-new.js |
| CARDS | 29368 | 10 | — | 0420-what-is-new.js |
| tryTextbook | 29379 | 5 | — | 0420-what-is-new.js |
| closeNews | 29386 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 29387 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 29431 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 29454 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 29455 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 29458 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 29469 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 29471 | 4 | — | 0430-display-digits-per-screen.js |
| deviceRegion | 29499 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 29505 | 7 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 29513 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 29518 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 29527 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 29577 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 29579 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 29595 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 29605 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 29615 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 29623 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 29625 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 29646 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 29668 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 29686 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 29695 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 29712 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 29715 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 29721 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 29730 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 29740 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 29751 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29776 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29780 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29787 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29808 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29809 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29823 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29829 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29835 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29850 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29954 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29961 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 29989 | 4 | — | 0440-everyday-calculations.js |
| readBox | 29995 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 30004 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 30011 | 4 | — | 0440-everyday-calculations.js |
| monthsOf | 30018 | 1 | — | 0440-everyday-calculations.js |
| decOf | 30024 | 3 | — | 0440-everyday-calculations.js |
| decShown | 30029 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 30034 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 30035 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 30036 | 7 | — | 0440-everyday-calculations.js |
| numBox | 30045 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 30050 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 30061 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 30068 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 30092 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 30095 | 12 | — | 0440-everyday-calculations.js |
| notNumber | 30109 | 1 | — | 0440-everyday-calculations.js |
| oddBox | 30110 | 4 | — | 0440-everyday-calculations.js |
| toolSaved | 30119 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 30150 | 1 | — | 0440-everyday-calculations.js |
| taxRates | 30160 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 30165 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 30168 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 30171 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 30175 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 30186 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 30205 | 252 | — | 0440-everyday-calculations.js |
| showTable | 30459 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 30476 | 1 | — | 0440-everyday-calculations.js |
| csvText | 30478 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 30486 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 30490 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 30497 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 30506 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 30513 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 30520 | 14 | — | 0440-everyday-calculations.js |
| ROUNDING | 30543 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 30544 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 30548 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 30560 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 30574 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 30636 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 30669 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 30756 | 13 | — | 0440-everyday-calculations.js |
| moneyExamples | 30773 | 4 | — | 0440-everyday-calculations.js |
| amountSaid | 30778 | 6 | — | 0440-everyday-calculations.js |
| openSplitTool | 30784 | 33 | — | 0440-everyday-calculations.js |
| fxOf | 30822 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 30824 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30826 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30829 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30836 | 1 | — | 0440-everyday-calculations.js |
| grown | 30839 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30844 | 110 | — | 0440-everyday-calculations.js |
| yearLabel | 30957 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30959 | 34 | — | 0440-everyday-calculations.js |
| investLine | 30999 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 31006 | 1 | — | 0445-everyday-calculations-2.js |
| money | 31008 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 31009 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 31011 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 31011 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 31013 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 31015 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 31018 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 31022 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 31022 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 31024 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 31025 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 31026 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 31028 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 31030 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 31043 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 31047 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 31048 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 31052 | 57 | — | 0445-everyday-calculations-2.js |
| buyParts | 31112 | 8 | — | 0445-everyday-calculations-2.js |
| buyLine | 31120 | 7 | — | 0445-everyday-calculations-2.js |
| buyLines | 31127 | 10 | — | 0445-everyday-calculations-2.js |
| buyPairs | 31142 | 63 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 31206 | 93 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 31305 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 31379 | 49 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 31430 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 31507 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 31551 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 31561 | 58 | — | 0445-everyday-calculations-2.js |
| eraOf | 31623 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 31630 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 31632 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 31652 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 31653 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 31654 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 31656 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 31659 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 31660 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 31706 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 31721 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 31725 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 31731 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 31737 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 31784 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 31800 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 31802 | 5 | — | 0460-statistics-1.js |
| statNum | 31808 | 12 | — | 0460-statistics-1.js |
| statNumAll | 31823 | 5 | — | 0460-statistics-1.js |
| statVal | 31832 | 4 | — | 0460-statistics-1.js |
| statPlain | 31844 | 3 | — | 0460-statistics-1.js |
| statTextTo | 31855 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 31867 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 31879 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 31892 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 31899 | 4 | — | 0460-statistics-1.js |
| statMedian | 31909 | 1 | — | 0460-statistics-1.js |
| statSum | 31913 | 5 | — | 0460-statistics-1.js |
| statDevs | 31920 | 4 | — | 0460-statistics-1.js |
| statOne | 31925 | 17 | — | 0460-statistics-1.js |
| allSame | 31945 | 1 | — | 0460-statistics-1.js |
| statLine | 31948 | 17 | — | 0460-statistics-1.js |
| statR2 | 31968 | 9 | — | 0460-statistics-1.js |
| statModels | 31978 | 112 | — | 0460-statistics-1.js |
| NOTE_EX | 32103 | 5 | — | 0460-statistics-1.js |
| noteAmount | 32117 | 1 | — | 0460-statistics-1.js |
| notePut | 32118 | 1 | — | 0460-statistics-1.js |
| noteSum | 32119 | 1 | — | 0460-statistics-1.js |
| cellPut | 32122 | 1 | — | 0460-statistics-1.js |
| cellSum | 32123 | 1 | — | 0460-statistics-1.js |
| noteExpand | 32124 | 21 | — | 0460-statistics-1.js |
| slipKey | 32173 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 32175 | 155 | — | 0460-statistics-1.js |
| importDecode | 32347 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 32365 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 32386 | 7 | — | 0460-statistics-1.js |
| importParse | 32394 | 33 | — | 0460-statistics-1.js |
| importFailText | 32427 | 12 | — | 0460-statistics-1.js |
| messageSheet | 32441 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 32456 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 32532 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 32556 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 32562 | 2 | — | 0460-statistics-1.js |
| noteWord | 32566 | 1 | — | 0460-statistics-1.js |
| noteUses | 32568 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 32582 | 708 | statImport | 0460-statistics-1.js |
| statLgamma | 33295 | 9 | — | 0470-statistics-2.js |
| DISTS | 33305 | 7 | — | 0470-statistics-2.js |
| distCheck | 33314 | 7 | — | 0470-statistics-2.js |
| distPdf | 33322 | 14 | — | 0470-statistics-2.js |
| distMoments | 33357 | 7 | — | 0470-statistics-2.js |
| distRange | 33364 | 8 | — | 0470-statistics-2.js |
| distExpr | 33378 | 14 | — | 0470-statistics-2.js |
| chisqQuantile | 33393 | 12 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 33413 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 33456 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 33484 | 15 | — | 0470-statistics-2.js |
| niceTicks | 33500 | 8 | — | 0470-statistics-2.js |
| tickNum | 33508 | 1 | — | 0470-statistics-2.js |
| binStep | 33512 | 10 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 33523 | 1 | — | 0470-statistics-2.js |
| fitLocked | 33525 | 1 | — | 0470-statistics-2.js |
| statsNow | 33531 | 1 | — | 0470-statistics-2.js |
| statsWith | 33538 | 7 | — | 0470-statistics-2.js |
| statOneDec | 33550 | 20 | — | 0470-statistics-2.js |
| statSqrt | 33573 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 33587 | 752 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 34343 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 34349 | 5 | — | 0470-statistics-2.js |
| unitKind | 34367 | 1 | — | 0470-statistics-2.js |
| convUnits | 34370 | 1 | — | 0470-statistics-2.js |
| unitShort | 34372 | 1 | — | 0470-statistics-2.js |
| unitName | 34374 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 34376 | 1 | — | 0470-statistics-2.js |
| unitKindName | 34377 | 1 | — | 0470-statistics-2.js |
| unitGroup | 34379 | 1 | — | 0470-statistics-2.js |
| unitBeside | 34381 | 4 | — | 0470-statistics-2.js |
| plainText | 34391 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 34393 | 6 | — | 0470-statistics-2.js |
| currencySign | 34400 | 6 | — | 0470-statistics-2.js |
| currencyOtherSigns | 34407 | 5 | — | 0470-statistics-2.js |
| unitFlag | 34413 | 1 | — | 0470-statistics-2.js |
| usualUnits | 34415 | 2 | — | 0470-statistics-2.js |
| lastUnits | 34418 | 1 | — | 0470-statistics-2.js |
| unitParts | 34420 | 13 | — | 0470-statistics-2.js |
| unitWords | 34434 | 1 | — | 0470-statistics-2.js |
| unitFind | 34436 | 21 | — | 0470-statistics-2.js |
| pickUnit | 34458 | 33 | — | 0470-statistics-2.js |
| openConverter | 34493 | 5 | — | 0470-statistics-2.js |
| convertPane | 34505 | 6 | — | 0470-statistics-2.js |
| buildConverter | 34512 | 260 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolMatches | 34976 | 7 | — | 0480-tools-1.js |
| toolTexts | 34988 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 35001 | 1 | — | 0480-tools-1.js |
| loadIT0 | 35010 | 4 | — | 0480-tools-1.js |
| toolMoment | 35019 | 1 | — | 0480-tools-1.js |
| toolCopy | 35020 | 1 | — | 0480-tools-1.js |
| toolKeep | 35021 | 1 | — | 0480-tools-1.js |
| toolMemo | 35023 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 35024 | 1 | — | 0480-tools-1.js |
| itApi | 35025 | 8 | — | 0480-tools-1.js |
| loadCAD | 35034 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 35040 | 4 | — | 0480-tools-1.js |
| cadApi | 35044 | 12 | — | 0480-tools-1.js |
| openCAD | 35056 | 4 | — | 0480-tools-1.js |
| pickCad | 35062 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 35087 | 8 | — | 0480-tools-1.js |
| cadArrived | 35095 | 26 | — | 0480-tools-1.js |
| loadAR | 35122 | 1 | — | 0480-tools-1.js |
| loadAR0 | 35125 | 4 | — | 0480-tools-1.js |
| arApi | 35131 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 35138 | 3 | — | 0480-tools-1.js |
| loadTech | 35144 | 4 | — | 0480-tools-1.js |
| jsonOf | 35148 | 1 | — | 0480-tools-1.js |
| techApi | 35149 | 23 | — | 0480-tools-1.js |
| openTech | 35172 | 3 | — | 0480-tools-1.js |
| openToolLine | 35176 | 1 | — | 0480-tools-1.js |
| itKindOf | 35181 | 17 | — | 0480-tools-1.js |
| itWork | 35198 | 4 | — | 0480-tools-1.js |
| itPreview | 35203 | 8 | — | 0480-tools-1.js |
| itCommit | 35212 | 13 | — | 0480-tools-1.js |
| updateItBand | 35228 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 35244 | 3 | — | 0480-tools-1.js |
| useTool | 35247 | 12 | — | 0480-tools-1.js |
| toolRow | 35259 | 5 | — | 0480-tools-1.js |
| openTools | 35265 | 61 | — | 0480-tools-1.js |
| PH_CATS | 35335 | 2 | — | 0480-tools-1.js |
| PV | 35338 | 23 | — | 0480-tools-1.js |
| PHYS | 35363 | 146 | — | 0480-tools-1.js |
| typedSig | 35511 | 8 | — | 0480-tools-1.js |
| sigRound | 35523 | 17 | — | 0480-tools-1.js |
| unitShow | 35541 | 1 | — | 0480-tools-1.js |
| supNum | 35542 | 1 | — | 0480-tools-1.js |
| unitDim | 35545 | 8 | — | 0480-tools-1.js |
| closedExpr | 35556 | 1 | — | 0480-tools-1.js |
| physValue | 35557 | 16 | — | 0480-tools-1.js |
| physParse | 35574 | 6 | — | 0480-tools-1.js |
| physAsk | 35593 | 1 | — | 0480-tools-1.js |
| physGate | 35595 | 25 | — | 0480-tools-1.js |
| physSolve | 35620 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 35672 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 35869 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 35870 | 1 | — | 0480-tools-1.js |
| prRng | 35873 | 5 | — | 0480-tools-1.js |
| prGcd | 35878 | 1 | — | 0480-tools-1.js |
| prQ | 35879 | 1 | — | 0480-tools-1.js |
| prQtext | 35880 | 1 | — | 0480-tools-1.js |
| prPoly | 35883 | 9 | — | 0480-tools-1.js |
| prMake | 35893 | 75 | — | 0480-tools-1.js |
| prSteps | 35969 | 1 | — | 0480-tools-1.js |
| prAsk | 35970 | 6 | — | 0480-tools-1.js |
| prAnswer | 35977 | 8 | — | 0480-tools-1.js |
| prParts | 35986 | 7 | — | 0480-tools-1.js |
| prJudge | 35994 | 23 | — | 0480-tools-1.js |
| prHint | 36018 | 11 | — | 0480-tools-1.js |
| prRedo | 36029 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 36030 | 1 | — | 0480-tools-1.js |
| prRedoDel | 36031 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 36035 | 2 | — | 0480-tools-1.js |
| prIsIT | 36037 | 1 | — | 0480-tools-1.js |
| prSub | 36038 | 1 | — | 0480-tools-1.js |
| prGroup4 | 36039 | 1 | — | 0480-tools-1.js |
| prMakeIT | 36040 | 76 | — | 0480-tools-1.js |
| prAskIT | 36116 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 36142 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 36154 | 18 | — | 0480-tools-1.js |
| prHintIT | 36173 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 36201 | 32 | — | 0480-tools-1.js |
| itGoName | 36349 | 6 | — | 0490-tools-2.js |
| itGo | 36355 | 4 | — | 0490-tools-2.js |
| itIndexInto | 36360 | 23 | — | 0490-tools-2.js |
| openITIndex | 36383 | 12 | — | 0490-tools-2.js |
| prPrintPage | 36397 | 13 | — | 0490-tools-2.js |
| prPrint | 36410 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 36420 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 36530 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 36614 | 1 | — | 0490-tools-2.js |
| cardOf | 36623 | 1 | — | 0490-tools-2.js |
| levelName | 36624 | 1 | — | 0490-tools-2.js |
| openLearn | 36625 | 31 | — | 0490-tools-2.js |
| cardGraph | 36657 | 37 | — | 0490-tools-2.js |
| cardExample | 36698 | 18 | — | 0490-tools-2.js |
| cardSection | 36716 | 1 | — | 0490-tools-2.js |
| symLearned | 36733 | 1 | — | 0490-tools-2.js |
| symDictInto | 36734 | 25 | — | 0490-tools-2.js |
| symExample | 36763 | 7 | — | 0490-tools-2.js |
| symSlider | 36771 | 28 | — | 0490-tools-2.js |
| openSymCard | 36800 | 25 | — | 0490-tools-2.js |
| openSymPractice | 36827 | 33 | — | 0490-tools-2.js |
| openCard | 36861 | 35 | — | 0490-tools-2.js |
| autoArgs | 36897 | 1 | — | 0490-tools-2.js |
| openAutoCard | 36898 | 27 | — | 0490-tools-2.js |
| keyWhere | 36929 | 8 | — | 0490-tools-2.js |
| howShown | 36937 | 1 | — | 0490-tools-2.js |
| howGo | 36938 | 1 | — | 0490-tools-2.js |
| howRow | 36939 | 9 | — | 0490-tools-2.js |
| cardForLine | 36949 | 24 | — | 0490-tools-2.js |
| cardKeys | 36974 | 1 | — | 0490-tools-2.js |
| cardHow | 36979 | 7 | — | 0490-tools-2.js |
| lsE | 36987 | 1 | — | 0490-tools-2.js |
| lsS | 36988 | 1 | — | 0490-tools-2.js |
| ownText | 36990 | 1 | — | 0490-tools-2.js |
| lessonFill | 37001 | 10 | — | 0490-tools-2.js |
| prHow | 37013 | 1 | — | 0490-tools-2.js |
| unitSheet | 37016 | 10 | — | 0490-tools-2.js |
| newestLine | 37029 | 1 | — | 0490-tools-2.js |
| openToolId | 37030 | 1 | — | 0490-tools-2.js |
| open3dTry | 37032 | 7 | — | 0490-tools-2.js |
| needLine | 37039 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 37040 | 36 | — | 0490-tools-2.js |
| openAppCard | 37076 | 9 | — | 0490-tools-2.js |
| ownFormulas | 37095 | 4 | — | 0490-tools-2.js |
| openAreaTool | 37100 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 37108 | 7 | — | 0490-tools-2.js |
| TYPED_FORMS | 37118 | 22 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 37152 | 8 | — | 0500-lists.js |
| openLists | 37160 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 37184 | 2 | — | 0510-result-actions.js |
| copyActs | 37186 | 1 | — | 0510-result-actions.js |
| valueSheet | 37187 | 6 | — | 0510-result-actions.js |
| resultSheet | 37201 | 11 | — | 0510-result-actions.js |
| shownToEngine | 37214 | 7 | — | 0510-result-actions.js |
| keepResult | 37229 | 8 | — | 0510-result-actions.js |
| keepResultLine | 37239 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| settingsSearch | 37420 | 24 | — | 0520-settings.js |
| openSettings | 37444 | 209 | S, lastSaved | 0520-settings.js |
| settingsChanged | 37653 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 37695 | 1 | — | 0520-settings.js |
| updateChips | 37696 | 12 | — | 0520-settings.js |
| fitBar | 37716 | 6 | — | 0520-settings.js |
| fitEntry | 37741 | 33 | — | 0520-settings.js |
| fieldInSight | 37776 | 6 | — | 0520-settings.js |
| setPrecisionNow | 37786 | 10 | — | 0520-settings.js |
| precisionOther | 37797 | 6 | — | 0520-settings.js |
| cycle | 37803 | 7 | — | 0520-settings.js |
| quickNow | 37814 | 1 | — | 0520-settings.js |
| quickSheet | 37815 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 37837 | 6 | — | 0520-settings.js |
| saveSettings | 37848 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 37866 | 5 | — | 0530-about.js |
| shareApp | 37872 | 6 | — | 0530-about.js |
| sendFeedback | 37880 | 9 | — | 0530-about.js |
| openAbout | 37889 | 53 | — | 0530-about.js |
| loadLicenses | 37943 | 10 | — | 0530-about.js |
| openLicenses | 37953 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 37982 | 1 | — | 0540-pro.js |
| proPrompt | 37988 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 38025 | 5 | — | 0540-pro.js |
| openTerms | 38033 | 1 | — | 0540-pro.js |
| cautionLine | 38039 | 4 | — | 0540-pro.js |
| joinSentences | 38044 | 4 | — | 0540-pro.js |
| PRO_FIXED | 38049 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 38061 | 1 | — | 0540-pro.js |
| PRO_LINE | 38063 | 24 | — | 0540-pro.js |
| PRO_INFO | 38088 | 32 | — | 0540-pro.js |
| proFeatures | 38124 | 7 | — | 0540-pro.js |
| proIco | 38154 | 6 | — | 0540-pro.js |
| freeFeatures | 38161 | 6 | — | 0540-pro.js |
| openPro | 38167 | 7 | — | 0540-pro.js |
| proStrip | 38178 | 18 | — | 0540-pro.js |
| fillPro | 38196 | 78 | — | 0540-pro.js |
| buyPro | 38274 | 4 | — | 0540-pro.js |
| restorePro | 38278 | 5 | — | 0540-pro.js |
| proChanged | 38284 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 38300 | 30 | — | 0550-export.js |
| plainNumber | 38335 | 4 | — | 0550-export.js |
| clearHistImport | 38347 | 4 | histImport | 0550-export.js |
| importHistory | 38351 | 6 | histImport | 0550-export.js |
| csvContext | 38372 | 6 | — | 0550-export.js |
| readContext | 38378 | 13 | — | 0550-export.js |
| mapSnapshot | 38391 | 1 | — | 0550-export.js |
| fitFormOk | 38396 | 1 | — | 0550-export.js |
| histArith | 38397 | 1 | — | 0550-export.js |
| histValueOk | 38398 | 1 | — | 0550-export.js |
| saysExact | 38401 | 1 | — | 0550-export.js |
| keptValueOk | 38402 | 1 | — | 0550-export.js |
| histDec | 38410 | 1 | — | 0550-export.js |
| histValueCell | 38429 | 1 | — | 0550-export.js |
| histSolFits | 38432 | 9 | — | 0550-export.js |
| histValueFits | 38444 | 21 | — | 0550-export.js |
| histToolFromFile | 38469 | 15 | — | 0550-export.js |
| exprForm | 38488 | 1 | — | 0550-export.js |
| histKeyExpr | 38489 | 1 | — | 0550-export.js |
| histFromComma | 38491 | 7 | — | 0550-export.js |
| histFromFile | 38502 | 6 | — | 0550-export.js |
| histExprFromFile | 38511 | 4 | — | 0550-export.js |
| histMinute | 38517 | 1 | — | 0550-export.js |
| histFileSame | 38530 | 23 | — | 0550-export.js |
| histAnswerKey | 38556 | 6 | — | 0550-export.js |
| histSameLine | 38565 | 2 | — | 0550-export.js |
| renumberRead | 38571 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 38586 | 6 | — | 0550-export.js |
| parseHistoryFile | 38593 | 102 | — | 0550-export.js |
| histCsvKey | 38721 | 1 | — | 0550-export.js |
| readHistoryFile | 38730 | 85 | histPinned | 0550-export.js |
| historyFileText | 38819 | 1 | — | 0550-export.js |
| exportHistory | 38822 | 18 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 38846 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 38851 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 38859 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 38869 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 38875 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 38884 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 38902 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 38932 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 38955 | 7 | — | 0560-quick-ways-into-the.js |
| saveText | 38967 | 11 | savingWhat | 0560-quick-ways-into-the.js |
| fileSaved | 38978 | 15 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 39019 | 7 | — | 0570-back-pause.js |
| resetKeys | 39030 | 5 | — | 0570-back-pause.js |
| resetSheet | 39035 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 39060 | 12 | — | 0570-back-pause.js |
| undoReady | 39074 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 39078 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 39080 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 39083 | 7 | — | 0570-back-pause.js |
| resetAll | 39090 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 39120 | 5 | — | 0570-back-pause.js |
| putBackDefs | 39129 | 23 | — | 0570-back-pause.js |
| defsOf | 39152 | 1 | — | 0570-back-pause.js |
| namesGone | 39154 | 10 | — | 0570-back-pause.js |
| putBackLater | 39167 | 7 | — | 0570-back-pause.js |
| lostSheet | 39176 | 10 | — | 0570-back-pause.js |
| resetUndo | 39186 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 39247 | 7 | — | 0570-back-pause.js |
| backupPartOf | 39256 | 4 | — | 0570-back-pause.js |
| plainObj | 39260 | 1 | — | 0570-back-pause.js |
| keptInner | 39262 | 1 | — | 0570-back-pause.js |
| nameOk | 39264 | 1 | — | 0570-back-pause.js |
| textOk | 39265 | 1 | — | 0570-back-pause.js |
| defVarOk | 39266 | 1 | — | 0570-back-pause.js |
| defFuncOk | 39267 | 1 | — | 0570-back-pause.js |
| symIdsOk | 39270 | 2 | — | 0570-back-pause.js |
| backupValue | 39273 | 57 | — | 0570-back-pause.js |
| backupCheck | 39333 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 39382 | 4 | — | 0570-back-pause.js |
| utf8Size | 39407 | 10 | — | 0570-back-pause.js |
| megabytes | 39417 | 1 | — | 0570-back-pause.js |
| groupedInt | 39418 | 1 | — | 0570-back-pause.js |
| backupOver | 39420 | 35 | — | 0570-back-pause.js |
| backupData | 39456 | 24 | — | 0570-back-pause.js |
| backupExport | 39480 | 31 | — | 0570-back-pause.js |
| backupSaved | 39512 | 12 | — | 0570-back-pause.js |
| backupImportPick | 39526 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 39544 | 13 | — | 0570-back-pause.js |
| backupArrived | 39558 | 7 | — | 0570-back-pause.js |
| backupSheet | 39566 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 39596 | 1 | — | 0570-back-pause.js |
| defineEach | 39598 | 13 | — | 0570-back-pause.js |
| backupApply | 39611 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 39662 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 39663 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 39696 | 3 | — | 0580-boot.js |
| activeSkin | 39699 | 1 | — | 0580-boot.js |
| skinFace | 39701 | 6 | — | 0580-boot.js |
| openSettingAt | 39708 | 8 | — | 0580-boot.js |
| openThemes | 39717 | 5 | — | 0580-boot.js |
| closeSkinTip | 39727 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 39728 | 21 | skinTip | 0580-boot.js |
| tellBars | 39752 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 39762 | 7 | — | 0580-boot.js |
| addKeyHint | 39770 | 4 | — | 0580-boot.js |
| syncKeyHints | 39774 | 6 | — | 0580-boot.js |
| fitKeyHints | 39782 | 13 | — | 0580-boot.js |
| applyTheme | 39796 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 39827 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 39852 | 18 | — | 0580-boot.js |
| chooseLanguage | 39873 | 5 | — | 0580-boot.js |
| langAutoLabel | 39879 | 5 | — | 0580-boot.js |
| langAutoNote | 39884 | 1 | — | 0580-boot.js |
| setLanguage | 39885 | 27 | — | 0580-boot.js |
| laterScript | 39941 | 23 | — | 0580-boot.js |
| holdTaps | 39966 | 18 | — | 0580-boot.js |
| readKatex | 39985 | 19 | — | 0580-boot.js |
| wordsMoved | 40008 | 7 | — | 0580-boot.js |
| afterStart | 40015 | 1 | — | 0580-boot.js |
| boot | 40016 | 38 | — | 0580-boot.js |
| startEngine | 40056 | 1 | engineTry | 0580-boot.js |
| tryEngine | 40058 | 47 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
| bootInTwo | 40105 | 7 | — | 0580-boot.js |
