# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 40,058、ページの関数の一番上の関数 1,842、共有の変数（let）119。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 25090 | 788 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 33507 | 752 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 32502 | 708 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 26527 | 534 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5933 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 34432 | 260 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| modelOverlay | 24834 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 27982 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 30248 | 239 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 15105 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 37364 | 209 | settings | 0520-settings.js |
| curveSolidShape | 18540 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 27197 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23919 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9928 | 190 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 21223 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 35592 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22912 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21995 | 172 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18763 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 12476 | 161 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| liquidMesh | 23711 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 32095 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 28423 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 19327 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 35283 | 146 | tools | 0480-tools-1.js |
| revShells | 18019 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 18283 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5231 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15834 | 134 | sliders (1.15.0) | 0190-sliders.js |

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
| ratesTime | 28604 | 5 | 3 | autoUpdateRates, openRates, tryEngine |
| olderLeft | 9055 | 4 | 3 | commitWork, drawOlder, renderHistory |
| selLast | 28747 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 32374 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1910 | 63 | 2 | keepLine, releaseKept |
| histSel | 1887 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1915 | 8 | 2 | liveCell, liveCellOff |
| page | 2191 | 8 | 2 | setPage, settingsChanged |
| sugData | 13836 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1889 | 5 | 2 | memAdd, memOp |
| backupTip | 39581 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1887 | 4 | 2 | closeNews, showNews |
| fromBand | 1916 | 4 | 2 | hideFromBand, showFromBand |
| committing | 5855 | 4 | 2 | commit, commitWork |
| stopping | 5855 | 4 | 2 | commit, commitWork |
| ansLater | 584 | 3 | 2 | ansAgain, ansBack |
| skinTip | 39646 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 352 | 2 | 2 | hideToast, toast |
| liveComposing | 1915 | 2 | 2 | liveCell, liveCellOff |
| refitT | 917 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 1003 | 1 | 2 | openSettings, saveSettings |
| previewAgain | 3675 | 1 | 2 | runPreview, stopPreview |
| commitWaiting | 5855 | 1 | 2 | commitWork, tryEngine |
| nextOpts | 13157 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13836 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 38264 | 1 | 2 | clearHistImport, importHistory |
| savingWhat | 38886 | 1 | 2 | fileSaved, saveText |
| S | 966 | 80 | 1 | openSettings |
| NF | 1035 | 46 | 1 | applyNumFmt |
| commaMode | 1035 | 32 | 1 | applyNumFmt |
| engineReady | 3675 | 13 | 1 | tryEngine |
| ansNos | 1745 | 10 | 1 | setAnsNos |
| PRO | 1285 | 6 | 1 | proChanged |
| dualKeys | 2423 | 6 | 1 | applyDualKeys |
| rpnKeys | 2378 | 5 | 1 | buildKeypad |
| digitsSeen | 29657 | 4 | 1 | digitsMark |
| histQuery | 1887 | 3 | 1 | closeHistSearch |
| liveRes | 1914 | 3 | 1 | showPreview |
| histReveal | 1919 | 3 | 1 | revealHistLine |
| histTouching | 1929 | 3 | 1 | histTouchEnd |
| pinch | 2040 | 3 | 1 | bindPinch |
| engineName | 37776 | 3 | 1 | tryEngine |
| ansFromPage | 594 | 2 | 1 | setAnsFromPage |
| progEl | 2537 | 2 | 1 | progBand |
| rpnEl | 2737 | 2 | 1 | rpnPaint |
| previewTimer | 3675 | 2 | 1 | exprChanged |
| busyTimer | 5855 | 2 | 1 | commitWork |
| flashTimer | 6226 | 2 | 1 | flashRecorded |
| iRad | 16249 | 2 | 1 | computeCurveSolid |
| engineError | 37776 | 2 | 1 | tryEngine |
| heldTimer | 383 | 1 | 1 | heldNote |
| fitScales | 917 | 1 | 1 | applyTextSize |
| tapRef | 1913 | 1 | 1 | insertResult |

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
| autosize | 3298 | 22 | — | 0080-elements-1.js |
| wrapScroll | 3323 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3330 | 15 | — | 0080-elements-1.js |
| revealX | 3345 | 15 | — | 0080-elements-1.js |
| fitKeyTabs | 3368 | 24 | — | 0085-key-tabs-fit.js |
| lowScreen | 3407 | 1 | — | 0085-key-tabs-fit.js |
| fitLowKeys | 3408 | 19 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3444 | 1 | — | 0086-key-modes.js |
| kmParen | 3446 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3452 | 5 | — | 0086-key-modes.js |
| kmBuild | 3457 | 12 | — | 0086-key-modes.js |
| firstModes | 3478 | 5 | — | 0086-key-modes.js |
| kmTitle | 3491 | 1 | — | 0086-key-modes.js |
| kmChoose | 3492 | 5 | — | 0086-key-modes.js |
| kmSet | 3497 | 5 | — | 0086-key-modes.js |
| kmSync | 3503 | 24 | — | 0086-key-modes.js |
| kmLeave | 3528 | 1 | — | 0086-key-modes.js |
| focusExpr | 3529 | 11 | — | 0090-elements-2.js |
| normalizeJa | 3543 | 10 | — | 0090-elements-2.js |
| normalizeExpr | 3563 | 9 | — | 0090-elements-2.js |
| givenRead | 3579 | 61 | — | 0090-elements-2.js |
| stopped | 3641 | 1 | — | 0090-elements-2.js |
| partOnly | 3643 | 14 | — | 0090-elements-2.js |
| leftOver | 3658 | 4 | — | 0090-elements-2.js |
| normalizeField | 3665 | 7 | — | 0090-elements-2.js |
| draftNow | 3677 | 1 | — | 0090-elements-2.js |
| syncTyping | 3718 | 1 | — | 0090-elements-2.js |
| widthsNow | 3723 | 1 | — | 0090-elements-2.js |
| exprChanged | 3726 | 22 | previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3750 | 1 | — | 0090-elements-2.js |
| asRead | 3751 | 1 | — | 0090-elements-2.js |
| treeProblem | 3772 | 30 | — | 0090-elements-2.js |
| isOpen | 3803 | 1 | — | 0090-elements-2.js |
| updateMathView | 3807 | 32 | — | 0090-elements-2.js |
| sameAsNotation | 3840 | 9 | — | 0090-elements-2.js |
| mathMarks | 3852 | 9 | — | 0090-elements-2.js |
| naturalSource | 3867 | 8 | — | 0090-elements-2.js |
| revealAt | 3875 | 10 | — | 0090-elements-2.js |
| revealIn | 3886 | 5 | — | 0090-elements-2.js |
| inputNotes | 3937 | 72 | — | 0090-elements-2.js |
| withNotes | 4011 | 10 | — | 0090-elements-2.js |
| previewFor | 4023 | 24 | — | 0090-elements-2.js |
| previewAnswer | 4048 | 9 | — | 0090-elements-2.js |
| previewRefs | 4060 | 9 | — | 0090-elements-2.js |
| stopPreview | 4071 | 1 | previewAgain | 0090-elements-2.js |
| runPreview | 4072 | 32 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 4111 | 17 | — | 0090-elements-2.js |
| resultOf | 4130 | 1 | — | 0090-elements-2.js |
| shownText | 4131 | 6 | — | 0090-elements-2.js |
| displayResult | 4137 | 7 | — | 0090-elements-2.js |
| typedAgain | 4148 | 5 | — | 0090-elements-2.js |
| copyResultText | 4153 | 5 | — | 0090-elements-2.js |
| latexOf | 4161 | 31 | — | 0090-elements-2.js |
| unitsTeX | 4195 | 20 | — | 0090-elements-2.js |
| ungroupText | 4217 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 4223 | 4 | — | 0090-elements-2.js |
| resultText | 4227 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4238 | 40 | — | 0090-elements-2.js |
| supText | 4291 | 1 | — | 0090-elements-2.js |
| topApprox | 4293 | 13 | — | 0090-elements-2.js |
| answerWords | 4309 | 6 | — | 0090-elements-2.js |
| LIST_SEP | 4317 | 1 | — | 0090-elements-2.js |
| solved | 4318 | 1 | — | 0090-elements-2.js |
| plainDecimal | 4321 | 1 | — | 0090-elements-2.js |
| resultLines | 4331 | 7 | — | 0090-elements-2.js |
| hasUnits | 4339 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4347 | 7 | — | 0090-elements-2.js |
| numberNodes | 4357 | 41 | — | 0090-elements-2.js |
| plainInto | 4399 | 14 | — | 0090-elements-2.js |
| groupText | 4419 | 14 | — | 0090-elements-2.js |
| mathWords | 4437 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4501 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4532 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4569 | 13 | — | 0090-elements-2.js |
| showResult | 4583 | 9 | — | 0090-elements-2.js |
| nearFit | 4592 | 12 | — | 0090-elements-2.js |
| showOnly | 4604 | 20 | — | 0090-elements-2.js |
| showReply | 4624 | 1 | — | 0090-elements-2.js |
| fitLines | 4627 | 37 | — | 0090-elements-2.js |
| isMathWord | 4667 | 1 | — | 0090-elements-2.js |
| mathResult | 4670 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4885 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4886 | 6 | — | 0090-elements-2.js |
| argName | 4972 | 8 | — | 0090-elements-2.js |
| argNames | 4980 | 1 | — | 0090-elements-2.js |
| kindText | 4981 | 7 | — | 0090-elements-2.js |
| lineMessage | 4991 | 1 | — | 0090-elements-2.js |
| localMessage | 4992 | 1 | — | 0090-elements-2.js |
| engineMessage | 4993 | 16 | — | 0090-elements-2.js |
| sayable | 5017 | 1 | — | 0090-elements-2.js |
| POLE | 5018 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 5019 | 1 | — | 0090-elements-2.js |
| typedCall | 5021 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 5025 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 5036 | 1 | — | 0100-giac-1.js |
| casKind | 5040 | 4 | — | 0100-giac-1.js |
| lateReply | 5044 | 1 | — | 0100-giac-1.js |
| casUnsolved | 5046 | 10 | — | 0100-giac-1.js |
| typedDecimal | 5059 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 5060 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 5070 | 7 | — | 0100-giac-1.js |
| casHint | 5078 | 13 | — | 0100-giac-1.js |
| casLoad | 5094 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 5098 | 9 | — | 0100-giac-1.js |
| casFailText | 5109 | 1 | — | 0100-giac-1.js |
| casPlain | 5116 | 1 | — | 0100-giac-1.js |
| casShownPlain | 5117 | 1 | — | 0100-giac-1.js |
| casPlainReply | 5122 | 6 | — | 0100-giac-1.js |
| casChecks | 5131 | 1 | — | 0100-giac-1.js |
| casSame | 5132 | 1 | — | 0100-giac-1.js |
| casClose | 5132 | 1 | — | 0100-giac-1.js |
| casBoolNum | 5133 | 1 | — | 0100-giac-1.js |
| casCheck | 5133 | 1 | — | 0100-giac-1.js |
| casPoleFail | 5140 | 26 | — | 0100-giac-1.js |
| casSidesFail | 5170 | 21 | — | 0100-giac-1.js |
| casAngled | 5196 | 1 | — | 0100-giac-1.js |
| giacPairExact | 5202 | 16 | — | 0100-giac-1.js |
| casSigned | 5221 | 9 | — | 0100-giac-1.js |
| casTry | 5231 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5379 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5402 | 65 | — | 0100-giac-1.js |
| whyNone | 5468 | 6 | — | 0100-giac-1.js |
| topArgs | 5475 | 10 | — | 0100-giac-1.js |
| orderNote | 5487 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5490 | 1 | — | 0100-giac-1.js |
| engineForm | 5491 | 1 | — | 0100-giac-1.js |
| exactAgain | 5502 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5513 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5551 | 15 | — | 0100-giac-1.js |
| quantityName | 5566 | 1 | — | 0100-giac-1.js |
| dimText | 5568 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5580 | 4 | — | 0100-giac-1.js |
| unitsNamed | 5590 | 11 | — | 0100-giac-1.js |
| targetOf | 5602 | 19 | — | 0100-giac-1.js |
| dimSum | 5622 | 1 | — | 0100-giac-1.js |
| powersOf | 5623 | 1 | — | 0100-giac-1.js |
| sourceOf | 5625 | 17 | — | 0100-giac-1.js |
| KIND_NAME | 5644 | 1 | — | 0100-giac-1.js |
| oneOfKinds | 5645 | 1 | — | 0100-giac-1.js |
| otherKind | 5646 | 1 | — | 0100-giac-1.js |
| nearKind | 5649 | 2 | — | 0100-giac-1.js |
| showUnitLine | 5707 | 25 | — | 0100-giac-1.js |
| showPreview | 5740 | 6 | liveRes | 0100-giac-1.js |
| squashExpr | 5750 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5751 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5752 | 39 | — | 0100-giac-1.js |
| inchHint | 5794 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5808 | 1 | — | 0100-giac-1.js |
| symbolNote | 5811 | 21 | — | 0100-giac-1.js |
| inNote | 5833 | 4 | — | 0100-giac-1.js |
| inchNote | 5837 | 10 | — | 0100-giac-1.js |
| cutMessage | 5848 | 6 | — | 0100-giac-1.js |
| STARTING | 5855 | 1 | — | 0100-giac-1.js |
| fieldEnd | 5870 | 1 | — | 0100-giac-1.js |
| fieldStep | 5871 | 1 | — | 0100-giac-1.js |
| later | 5872 | 1 | — | 0100-giac-1.js |
| waits | 5873 | 1 | — | 0100-giac-1.js |
| commit | 5894 | 17 | committing, stopping | 0100-giac-1.js |
| sayNote | 5913 | 5 | — | 0100-giac-1.js |
| unanswered | 5920 | 7 | — | 0100-giac-1.js |
| exactCame | 5930 | 3 | — | 0100-giac-1.js |
| commitWork | 5933 | 270 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 6218 | 1 | — | 0100-giac-1.js |
| keptStale | 6219 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 6223 | 1 | — | 0100-giac-1.js |
| flashRecorded | 6227 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 6238 | 11 | — | 0100-giac-1.js |
| keepLine | 6249 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 6290 | 20 | — | 0100-giac-1.js |
| releaseKept | 6312 | 32 | kept | 0100-giac-1.js |
| keptRoom | 6345 | 1 | — | 0100-giac-1.js |
| keptCut | 6352 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6403 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6428 | 15 | defCount | 0100-giac-1.js |
| saveArgs | 6461 | 16 | — | 0100-giac-1.js |
| definitionKept | 6479 | 23 | — | 0100-giac-1.js |
| definitionMade | 6502 | 11 | — | 0100-giac-1.js |
| setInput | 6513 | 13 | — | 0100-giac-1.js |
| hasAns | 6532 | 1 | — | 0110-giac-2.js |
| ansResolved | 6533 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6554 | 7 | — | 0110-giac-2.js |
| announce | 6586 | 7 | — | 0110-giac-2.js |
| formBoxes | 6619 | 1 | — | 0110-giac-2.js |
| cfRow | 6621 | 1 | — | 0110-giac-2.js |
| cfCol | 6622 | 1 | — | 0110-giac-2.js |
| cfOp | 6623 | 1 | — | 0110-giac-2.js |
| cfBig | 6624 | 1 | — | 0110-giac-2.js |
| cfT | 6625 | 1 | — | 0110-giac-2.js |
| cfLbl | 6626 | 1 | — | 0110-giac-2.js |
| textWidth | 6726 | 1 | — | 0110-giac-2.js |
| cfTeX | 6728 | 1 | — | 0110-giac-2.js |
| renderTeX | 6729 | 4 | — | 0110-giac-2.js |
| scanBox | 6737 | 11 | — | 0110-giac-2.js |
| boxText | 6749 | 5 | — | 0110-giac-2.js |
| asUnknown | 6757 | 5 | — | 0110-giac-2.js |
| formUnknown | 6765 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6767 | 9 | — | 0110-giac-2.js |
| formVar | 6777 | 5 | — | 0110-giac-2.js |
| formValue | 6782 | 10 | — | 0110-giac-2.js |
| eqNames | 6793 | 4 | — | 0110-giac-2.js |
| countEq | 6797 | 1 | — | 0110-giac-2.js |
| formProblems | 6799 | 36 | — | 0110-giac-2.js |
| formMissing | 6836 | 9 | — | 0110-giac-2.js |
| openForm | 6846 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6969 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 7031 | 24 | — | 0110-giac-2.js |
| matrixLayout | 7055 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 7105 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 7109 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 7144 | 7 | — | 0110-giac-2.js |
| showCellPos | 7151 | 5 | — | 0110-giac-2.js |
| matrixExpr | 7156 | 27 | — | 0110-giac-2.js |
| equationsLayout | 7185 | 10 | — | 0110-giac-2.js |
| saveEqCells | 7195 | 1 | — | 0110-giac-2.js |
| buildEquations | 7196 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 7230 | 2 | — | 0110-giac-2.js |
| removeEquation | 7232 | 10 | — | 0110-giac-2.js |
| eqVarNames | 7243 | 6 | — | 0110-giac-2.js |
| eqSide | 7250 | 5 | — | 0110-giac-2.js |
| solveExpr | 7255 | 13 | — | 0110-giac-2.js |
| matrixProblem | 7269 | 4 | — | 0110-giac-2.js |
| closeForm | 7273 | 11 | editTarget | 0110-giac-2.js |
| formNext | 7285 | 4 | — | 0110-giac-2.js |
| focusBox | 7292 | 8 | editTarget | 0110-giac-2.js |
| formMove | 7301 | 11 | — | 0110-giac-2.js |
| formEnter | 7315 | 17 | — | 0110-giac-2.js |
| formChanged | 7332 | 68 | — | 0110-giac-2.js |
| revealResult | 7404 | 14 | — | 0110-giac-2.js |
| formInsert | 7419 | 16 | — | 0110-giac-2.js |
| formCalculate | 7435 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7468 | 8 | — | 0110-giac-2.js |
| formRestore | 7476 | 8 | — | 0110-giac-2.js |
| formRemember | 7485 | 19 | — | 0110-giac-2.js |
| keepDraft | 7507 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7512 | 5 | — | 0110-giac-2.js |
| formStep | 7518 | 14 | — | 0110-giac-2.js |
| formClear | 7532 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7543 | 23 | — | 0110-giac-2.js |
| matrixCells | 7567 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7577 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7590 | 8 | — | 0110-giac-2.js |
| tableIn | 7607 | 18 | — | 0110-giac-2.js |
| splitRow | 7625 | 1 | — | 0110-giac-2.js |
| pasteValue | 7641 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7649 | 10 | — | 0110-giac-2.js |
| pastedValues | 7660 | 7 | — | 0110-giac-2.js |
| pastedCells | 7668 | 8 | — | 0110-giac-2.js |
| pasteText | 7678 | 6 | — | 0110-giac-2.js |
| clipApi | 7687 | 1 | — | 0110-giac-2.js |
| clipShow | 7690 | 4 | — | 0110-giac-2.js |
| clipLook | 7694 | 8 | — | 0110-giac-2.js |
| clipPaste | 7702 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7715 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7784 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7793 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7822 | 27 | — | 0110-giac-2.js |
| parseBlock | 7850 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7864 | 21 | — | 0110-giac-2.js |
| formPaste | 7885 | 28 | — | 0110-giac-2.js |
| splitTop | 7915 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7926 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7969 | 9 | — | 0110-giac-2.js |
| hasX | 7984 | 1 | — | 0110-giac-2.js |
| r6 | 7985 | 1 | — | 0110-giac-2.js |
| eqVars | 7986 | 4 | — | 0110-giac-2.js |
| formGraphable | 7990 | 19 | — | 0110-giac-2.js |
| resultNumbers | 8010 | 12 | — | 0110-giac-2.js |
| around | 8022 | 1 | — | 0110-giac-2.js |
| pairText | 8024 | 1 | — | 0110-giac-2.js |
| formGraph | 8025 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 8109 | 11 | — | 0120-giac-3.js |
| plotSystem | 8121 | 15 | — | 0120-giac-3.js |
| matrixRows | 8147 | 15 | — | 0120-giac-3.js |
| graphRoute | 8162 | 39 | — | 0120-giac-3.js |
| graphOf | 8201 | 23 | — | 0120-giac-3.js |
| graphLabel | 8225 | 2 | — | 0120-giac-3.js |
| plottable | 8232 | 3 | — | 0120-giac-3.js |
| lastNumberAt | 8244 | 4 | — | 0120-giac-3.js |
| lastNumRoom | 8261 | 5 | — | 0120-giac-3.js |
| updateNextBox | 8268 | 1 | — | 0120-giac-3.js |
| beforeClose | 8270 | 4 | — | 0120-giac-3.js |
| selectBox | 8276 | 17 | — | 0120-giac-3.js |
| firstPart | 8295 | 1 | — | 0120-giac-3.js |
| referenceParts | 8309 | 1 | — | 0120-giac-3.js |
| referenceText | 8310 | 1 | — | 0120-giac-3.js |
| replaceRefs | 8311 | 1 | — | 0120-giac-3.js |
| lineRefs | 8313 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 8314 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 8341 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8363 | 1 | — | 0120-giac-3.js |
| asValue | 8366 | 1 | — | 0120-giac-3.js |
| refsPut | 8368 | 23 | — | 0120-giac-3.js |
| putAns | 8397 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8408 | 1 | — | 0120-giac-3.js |
| isOwnName | 8419 | 1 | — | 0120-giac-3.js |
| ansApart | 8420 | 1 | — | 0120-giac-3.js |
| ansFixed | 8421 | 12 | — | 0120-giac-3.js |
| ansNot | 8433 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8447 | 1 | — | 0120-giac-3.js |
| hasConstant | 8480 | 4 | — | 0120-giac-3.js |
| rowValue | 8485 | 9 | — | 0120-giac-3.js |
| wrapValue | 8499 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8502 | 7 | — | 0120-giac-3.js |
| roundHowText | 8510 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8516 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8522 | 1 | — | 0120-giac-3.js |
| sureZeros | 8527 | 6 | — | 0120-giac-3.js |
| endsOf | 8534 | 4 | — | 0120-giac-3.js |
| endsOfEach | 8538 | 1 | — | 0120-giac-3.js |
| farFrom | 8540 | 8 | — | 0120-giac-3.js |
| halfUlp | 8549 | 1 | — | 0120-giac-3.js |
| keptValue | 8557 | 11 | — | 0120-giac-3.js |
| applyUnc | 8570 | 1 | — | 0120-giac-3.js |
| settlePM | 8575 | 1 | — | 0120-giac-3.js |
| settleUnc | 8580 | 24 | — | 0120-giac-3.js |
| pmRight | 8621 | 1 | — | 0120-giac-3.js |
| lossKind | 8622 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8637 | 1 | — | 0120-giac-3.js |
| lossFound | 8641 | 18 | — | 0120-giac-3.js |
| settleLoss | 8661 | 35 | — | 0120-giac-3.js |
| lossPreview | 8698 | 6 | — | 0120-giac-3.js |
| decParts | 8706 | 1 | — | 0120-giac-3.js |
| sigDigits | 8708 | 1 | — | 0120-giac-3.js |
| roundSig | 8710 | 1 | — | 0120-giac-3.js |
| decAgree | 8712 | 1 | — | 0120-giac-3.js |
| curPrecision | 8714 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8718 | 1 | — | 0120-giac-3.js |
| ansBack | 8734 | 9 | ansLater | 0120-giac-3.js |
| isSure | 8751 | 1 | — | 0120-giac-3.js |
| bigGet | 8757 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8760 | 1 | — | 0120-giac-3.js |
| bigTried | 8761 | 1 | — | 0120-giac-3.js |
| hpGet | 8762 | 1 | — | 0120-giac-3.js |
| selUnc | 8766 | 5 | — | 0120-giac-3.js |
| lineUsable | 8772 | 1 | — | 0120-giac-3.js |
| refApprox | 8774 | 7 | — | 0120-giac-3.js |
| refineRefs | 8785 | 36 | — | 0120-giac-3.js |
| askExact | 8831 | 8 | — | 0120-giac-3.js |
| askValue | 8839 | 14 | — | 0120-giac-3.js |
| sameAsShown | 8855 | 23 | — | 0120-giac-3.js |
| knowSure | 8880 | 26 | — | 0120-giac-3.js |
| sureRefs | 8907 | 6 | — | 0120-giac-3.js |
| lineAgain | 8918 | 1 | — | 0120-giac-3.js |
| ungrouped | 8919 | 1 | — | 0120-giac-3.js |
| bigExact | 8920 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8961 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8973 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8979 | 4 | — | 0120-giac-3.js |
| insertResult | 8984 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 9022 | 9 | — | 0120-giac-3.js |
| dropTapMark | 9031 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 9033 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 9039 | 1 | — | 0120-giac-3.js |
| paintTapMark | 9040 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 9048 | 1 | — | 0120-giac-3.js |
| renderHistory | 9056 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 9095 | 6 | — | 0120-giac-3.js |
| drawOlder | 9101 | 16 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 9118 | 1 | — | 0120-giac-3.js |
| prettyExpr | 9122 | 12 | — | 0120-giac-3.js |
| seenExpr | 9135 | 1 | — | 0120-giac-3.js |
| historyItem | 9137 | 63 | — | 0120-giac-3.js |
| fitResultBox | 9202 | 21 | — | 0120-giac-3.js |
| fitMatrices | 9228 | 16 | — | 0120-giac-3.js |
| oneItems | 9251 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 9252 | 1 | — | 0120-giac-3.js |
| oneLineMay | 9253 | 11 | — | 0120-giac-3.js |
| oneLines | 9264 | 19 | — | 0120-giac-3.js |
| edgeFade | 9285 | 6 | — | 0120-giac-3.js |
| fadeSel | 9295 | 1 | — | 0120-giac-3.js |
| fadesIn | 9296 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 9309 | 9 | — | 0120-giac-3.js |
| bindLongPress | 9322 | 27 | — | 0120-giac-3.js |
| placeNumbers | 9356 | 16 | numQ | 0120-giac-3.js |
| lineFsMax | 9378 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9379 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9387 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9422 | 1 | — | 0120-giac-3.js |
| historyMenu | 9423 | 93 | — | 0120-giac-3.js |
| functionOfX | 9518 | 8 | — | 0130-next-steps-and-details-1.js |
| outerParens | 9527 | 5 | — | 0130-next-steps-and-details-1.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9542 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9601 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9611 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9623 | 15 | — | 0130-next-steps-and-details-1.js |
| runStep | 9638 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9643 | 12 | — | 0130-next-steps-and-details-1.js |
| formSays | 9656 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9658 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9671 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9674 | 14 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9695 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9701 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9702 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9709 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9739 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9740 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9744 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9762 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9880 | 41 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9928 | 190 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 10118 | 64 | sheetResolve | 0130-next-steps-and-details-1.js |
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
| autoView | 15548 | 58 | — | 0190-sliders.js |
| ctlRoom | 15607 | 4 | — | 0190-sliders.js |
| withoutRoom | 15612 | 5 | — | 0190-sliders.js |
| gifRoom | 15618 | 5 | — | 0190-sliders.js |
| niceStep | 15623 | 6 | — | 0190-sliders.js |
| fmt | 15630 | 7 | — | 0190-sliders.js |
| gridValues | 15639 | 8 | — | 0190-sliders.js |
| viewOk | 15648 | 4 | — | 0190-sliders.js |
| draw | 15652 | 108 | — | 0190-sliders.js |
| gripX | 15762 | 1 | — | 0190-sliders.js |
| drawAreaEdges | 15763 | 28 | — | 0190-sliders.js |
| shortValue | 15793 | 10 | — | 0190-sliders.js |
| zoom | 15803 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15834 | 134 | — | 0190-sliders.js |
| showPoint | 15968 | 22 | — | 0190-sliders.js |
| setItems | 15991 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 16023 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 16071 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 16072 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 16077 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 16096 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 16100 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 16101 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 16116 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 16145 | 10 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 16159 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 16184 | 53 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 16247 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 16252 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 16253 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 16255 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 16259 | 10 | — | 0210-integrals-for-lengths-areas.js |
| arcText | 16271 | 13 | — | 0210-integrals-for-lengths-areas.js |
| symText | 16285 | 5 | — | 0210-integrals-for-lengths-areas.js |
| surfaceText | 16291 | 4 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 16300 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 16326 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 16344 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 16368 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 16380 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 16389 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 16392 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 16394 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 16402 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 16422 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 16445 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 16453 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 16455 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 16469 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 16495 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 16497 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 16503 | 15 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16525 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16527 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16547 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16570 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16576 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16584 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16606 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16637 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16643 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16653 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16685 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16705 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16707 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16717 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16735 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16743 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16752 | 27 | — | 0220-only-where-the-functions.js |
| intersectParts | 16782 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16794 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16807 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16809 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16814 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16820 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16821 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16823 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16824 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16831 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16841 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16849 | 51 | — | 0220-only-where-the-functions.js |
| cuspsOf | 16901 | 19 | — | 0220-only-where-the-functions.js |
| arcByValues | 16922 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16927 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16935 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16950 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16982 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 17051 | 65 | — | 0230-area.js |
| syncAreaBox | 17117 | 8 | — | 0230-area.js |
| setAreaOpen | 17127 | 11 | — | 0230-area.js |
| revToggled | 17140 | 11 | — | 0230-area.js |
| revFailed | 17159 | 6 | — | 0230-area.js |
| revLit | 17165 | 1 | — | 0230-area.js |
| revTo3d | 17166 | 25 | — | 0230-area.js |
| revHint | 17193 | 13 | — | 0230-area.js |
| revReady | 17208 | 7 | — | 0230-area.js |
| buildShapes | 17219 | 27 | — | 0230-area.js |
| buildShapes2d | 17246 | 1 | — | 0230-area.js |
| drawShape2d | 17249 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 17261 | 23 | — | 0230-area.js |
| areaG | 17284 | 1 | — | 0230-area.js |
| areaTyped | 17288 | 1 | — | 0230-area.js |
| areaPairChanged | 17289 | 69 | — | 0230-area.js |
| areaEdgeMoved | 17361 | 16 | — | 0230-area.js |
| findCrossings | 17381 | 52 | — | 0230-area.js |
| crossingsOver | 17436 | 12 | — | 0230-area.js |
| short | 17449 | 1 | — | 0230-area.js |
| splitRoots | 17451 | 8 | — | 0230-area.js |
| computeArea | 17462 | 12 | — | 0230-area.js |
| areaNotDrawn | 17475 | 10 | — | 0230-area.js |
| areaKey | 17486 | 4 | — | 0230-area.js |
| showAreaMode | 17490 | 7 | — | 0230-area.js |
| setAreaMode | 17497 | 11 | — | 0230-area.js |
| revealArea | 17509 | 9 | — | 0230-area.js |
| computeAreaOnly | 17519 | 95 | — | 0230-area.js |
| seriesY | 17616 | 11 | — | 0230-area.js |
| drawArea | 17627 | 88 | — | 0230-area.js |
| fmtK | 17716 | 5 | — | 0230-area.js |
| revState | 17722 | 4 | — | 0230-area.js |
| revUndoable | 17726 | 12 | — | 0230-area.js |
| revRestore | 17738 | 7 | — | 0230-area.js |
| revOpen | 17746 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17765 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17766 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17768 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17773 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17785 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17788 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17801 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17816 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17865 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17872 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17879 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17890 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17913 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17934 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17948 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17958 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17962 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 18017 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 18019 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 18165 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 18192 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 18283 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 18429 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 18461 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 18474 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 18490 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 18491 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 18493 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 18505 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 18518 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 18525 | 4 | — | 0240-solids-of-revolution.js |
| radText | 18529 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18540 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18746 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18763 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18929 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18947 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18950 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18974 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18994 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 19001 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 19026 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 19039 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 19105 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 19218 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 19253 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 19266 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 19296 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 19318 | 1 | — | 0260-volume.js |
| shapeTo3d | 19320 | 7 | — | 0260-volume.js |
| buildVolume3d | 19327 | 146 | — | 0260-volume.js |
| volumeAuto | 19475 | 10 | — | 0260-volume.js |
| volumeAndSurface | 19487 | 7 | — | 0260-volume.js |
| drawSphere | 19496 | 26 | — | 0260-volume.js |
| clearVolume | 19523 | 8 | — | 0260-volume.js |
| setVolumeShade | 19533 | 15 | — | 0260-volume.js |
| solidNow | 19556 | 7 | — | 0260-volume.js |
| showSolidValues | 19563 | 17 | — | 0260-volume.js |
| solidRefresh | 19581 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19586 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19593 | 30 | — | 0260-volume.js |
| volumeSetup | 19624 | 10 | — | 0260-volume.js |
| realRegion | 19644 | 10 | — | 0260-volume.js |
| findRealRegion | 19654 | 58 | — | 0260-volume.js |
| signChanges | 19713 | 9 | — | 0260-volume.js |
| polar | 19722 | 1 | — | 0260-volume.js |
| regionExpr | 19725 | 6 | — | 0260-volume.js |
| regionNumeric | 19733 | 10 | — | 0260-volume.js |
| regionDigits | 19744 | 1 | — | 0260-volume.js |
| regionExact | 19750 | 1 | — | 0260-volume.js |
| regionIntegral | 19753 | 8 | — | 0260-volume.js |
| aboutValue | 19762 | 1 | — | 0260-volume.js |
| computeVolume | 19765 | 32 | — | 0260-volume.js |
| encOffer | 19800 | 9 | — | 0260-volume.js |
| computeSurface | 19811 | 71 | — | 0260-volume.js |
| encD | 19905 | 1 | — | 0260-volume.js |
| encGrid | 19907 | 5 | — | 0260-volume.js |
| encParts | 19913 | 22 | — | 0260-volume.js |
| encEdge | 19937 | 14 | — | 0260-volume.js |
| nearSimples | 19952 | 12 | — | 0260-volume.js |
| nearSimple | 19964 | 1 | — | 0260-volume.js |
| shiftSq | 19966 | 1 | — | 0260-volume.js |
| encValues | 19968 | 1 | — | 0260-volume.js |
| encRound | 19970 | 39 | — | 0260-volume.js |
| encRect | 20011 | 33 | — | 0260-volume.js |
| encSum | 20046 | 28 | — | 0260-volume.js |
| encNumeric | 20076 | 6 | — | 0260-volume.js |
| encText | 20083 | 12 | — | 0260-volume.js |
| encExpr | 20097 | 13 | — | 0260-volume.js |
| encIntegral | 20112 | 20 | — | 0260-volume.js |
| encRegion | 20135 | 34 | — | 0260-volume.js |
| computeEnclosed | 20170 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 20260 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 20261 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 20274 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 20286 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 20307 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 20309 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 20409 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 20482 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 20499 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 20499 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 20501 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 20509 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 20524 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 20532 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20538 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20573 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20583 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20595 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20679 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20685 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20694 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20773 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20775 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20784 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20809 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20840 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20906 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20926 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20939 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20950 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20951 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20957 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 21015 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 21016 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 21016 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 21017 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 21018 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 21019 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 21020 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 21057 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 21071 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 21072 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 21078 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 21102 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 21111 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 21146 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 21153 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 21156 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 21163 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 21181 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 21188 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 21216 | 6 | — | 0290-3d-plot-1.js |
| hexRgb | 21222 | 1 | — | 0290-3d-plot-1.js |
| build3d | 21223 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 21413 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 21426 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 21476 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 21484 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 21500 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21534 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21552 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21553 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21560 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21566 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21578 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21583 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21598 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21617 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21638 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21688 | 10 | — | 0290-3d-plot-1.js |
| labText | 21699 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21702 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21703 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21714 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21729 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21734 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21753 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21768 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21797 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21799 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21801 | 1 | — | 0290-3d-plot-1.js |
| digits | 21803 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21813 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21817 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21824 | 29 | — | 0290-3d-plot-1.js |
| digText | 21854 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21863 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21865 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21867 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21871 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21883 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21963 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21972 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21988 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21995 | 172 | — | 0290-3d-plot-1.js |
| legend3d | 22170 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 22197 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 22226 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 22247 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 22259 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 22272 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 22285 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 22343 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 22346 | 12 | — | 0290-3d-plot-1.js |
| specRims | 22375 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 22453 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 22484 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 22525 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22570 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22577 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22583 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22592 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22597 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22603 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22604 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22605 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22609 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22610 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22611 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22619 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22671 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22695 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22752 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22782 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22815 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22839 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22846 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22905 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22912 | 177 | — | 0300-3d-plot-2.js |
| matLook | 23123 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 23142 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 23185 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 23188 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 23189 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 23191 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 23195 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 23201 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 23316 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 23365 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 23385 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 23520 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23533 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23590 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23711 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23876 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23919 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 24120 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 24141 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 24143 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 24154 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 24173 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 24204 | 1 | — | 0310-3d-plot-3.js |
| pp | 24206 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 24209 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 24216 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 24226 | 5 | — | 0310-3d-plot-3.js |
| earClip | 24233 | 32 | — | 0310-3d-plot-3.js |
| revolve | 24271 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 24311 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 24319 | 5 | — | 0310-3d-plot-3.js |
| extrude | 24326 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 24356 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 24358 | 5 | — | 0310-3d-plot-3.js |
| headPts | 24365 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 24382 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 24396 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 24471 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24586 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24656 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24685 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24738 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24763 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24822 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24834 | 251 | — | 0310-3d-plot-3.js |
| modelData | 25086 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 25090 | 788 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25879 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25892 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25913 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25944 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 26164 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 26165 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 26167 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 26176 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 26177 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 26181 | 6 | — | 0330-shapes-area-length-volume.js |
| headVolume | 26189 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 26190 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 26196 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 26207 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 26208 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 26221 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 26254 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 26268 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 26288 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 26311 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 26335 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 26355 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 26372 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 26377 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 26383 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 26397 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 26398 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 26423 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 26449 | 11 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 26463 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 26487 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 26500 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 26527 | 534 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 27071 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 27077 | 1 | — | 0340-solid-from-a-profile.js |
| pfRises | 27081 | 1 | — | 0340-solid-from-a-profile.js |
| pfDec | 27082 | 1 | — | 0340-solid-from-a-profile.js |
| pfFrom | 27083 | 5 | — | 0340-solid-from-a-profile.js |
| pfPoints | 27089 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 27108 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 27166 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 27170 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 27176 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 27184 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 27197 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 27402 | 50 | sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 27459 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 27462 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 27465 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 27466 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 27467 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 27493 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 27500 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 27512 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 27521 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 27541 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27564 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27570 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27574 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27593 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27631 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27675 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27709 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27711 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27712 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27718 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27720 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27732 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27745 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27757 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27768 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27787 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27800 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27822 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27829 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27841 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27846 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27891 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27919 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27934 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27982 | 247 | — | 0370-volume-from-measured-values.js |
| showSphere | 28230 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 28255 | 14 | — | 0380-user-definitions.js |
| noteNames | 28270 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 28289 | 8 | — | 0380-user-definitions.js |
| noArgument | 28298 | 1 | — | 0380-user-definitions.js |
| savedForm | 28300 | 5 | — | 0380-user-definitions.js |
| defineAgain | 28305 | 30 | — | 0380-user-definitions.js |
| renameDef | 28339 | 9 | — | 0380-user-definitions.js |
| keepSaved | 28350 | 5 | — | 0380-user-definitions.js |
| defsNow | 28400 | 4 | — | 0380-user-definitions.js |
| definitionBack | 28406 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 28422 | 1 | — | 0380-user-definitions.js |
| openDefs | 28423 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 28578 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 28586 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 28605 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28640 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28651 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28652 | 5 | — | 0400-history-search-selection.js |
| againFor | 28660 | 1 | — | 0400-history-search-selection.js |
| openHistSearch | 28667 | 6 | — | 0400-history-search-selection.js |
| closeHistSearch | 28674 | 8 | histQuery | 0400-history-search-selection.js |
| filterSoon | 28684 | 4 | — | 0400-history-search-selection.js |
| filterHistory | 28688 | 27 | — | 0400-history-search-selection.js |
| fitSelBar | 28736 | 9 | — | 0400-history-search-selection.js |
| openHistSelect | 28748 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28769 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28781 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28794 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28807 | 1 | — | 0400-history-search-selection.js |
| selParts | 28811 | 9 | — | 0400-history-search-selection.js |
| updateSelected | 28820 | 46 | — | 0400-history-search-selection.js |
| selKey | 28871 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28872 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28896 | 22 | — | 0400-history-search-selection.js |
| lineDecimal | 28925 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28933 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28962 | 6 | — | 0400-history-search-selection.js |
| sameUnit | 28969 | 12 | — | 0400-history-search-selection.js |
| numbersOf | 28983 | 15 | — | 0400-history-search-selection.js |
| putSum | 28999 | 37 | — | 0400-history-search-selection.js |
| selMore | 29036 | 37 | — | 0400-history-search-selection.js |
| numbersTo | 29074 | 5 | — | 0400-history-search-selection.js |
| copySelected | 29079 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 29091 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 29092 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 29108 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 29117 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 29155 | 12 | — | 0410-memory-keys.js |
| memDecimal | 29169 | 7 | — | 0410-memory-keys.js |
| showMemory | 29176 | 12 | — | 0410-memory-keys.js |
| memOp | 29194 | 19 | memory | 0410-memory-keys.js |
| unitNow | 29214 | 1 | — | 0410-memory-keys.js |
| memRecall | 29223 | 3 | — | 0410-memory-keys.js |
| memAdd | 29228 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_251 | 29302 | 5 | — | 0420-what-is-new.js |
| NEWS_25 | 29307 | 13 | — | 0420-what-is-new.js |
| NEWS_24 | 29322 | 17 | — | 0420-what-is-new.js |
| NEWS_231 | 29340 | 15 | — | 0420-what-is-new.js |
| NEWS_23 | 29355 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 29372 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 29377 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 29394 | 9 | — | 0420-what-is-new.js |
| newsOlder | 29404 | 5 | — | 0420-what-is-new.js |
| CARDS | 29411 | 10 | — | 0420-what-is-new.js |
| tryTextbook | 29422 | 5 | — | 0420-what-is-new.js |
| closeNews | 29429 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 29430 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 29474 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 29497 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 29498 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 29501 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 29512 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 29514 | 4 | — | 0430-display-digits-per-screen.js |
| deviceRegion | 29542 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 29548 | 7 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 29556 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 29561 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 29570 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 29620 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 29622 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 29638 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 29648 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 29658 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 29666 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 29668 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 29689 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 29711 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 29729 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 29738 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 29755 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 29758 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 29764 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 29773 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 29783 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 29794 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29819 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29823 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29830 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29851 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29852 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29866 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29872 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29878 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29893 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29997 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 30004 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 30032 | 4 | — | 0440-everyday-calculations.js |
| readBox | 30038 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 30047 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 30054 | 4 | — | 0440-everyday-calculations.js |
| monthsOf | 30061 | 1 | — | 0440-everyday-calculations.js |
| decOf | 30067 | 3 | — | 0440-everyday-calculations.js |
| decShown | 30072 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 30077 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 30078 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 30079 | 7 | — | 0440-everyday-calculations.js |
| numBox | 30088 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 30093 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 30104 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 30111 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 30135 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 30138 | 12 | — | 0440-everyday-calculations.js |
| notNumber | 30152 | 1 | — | 0440-everyday-calculations.js |
| oddBox | 30153 | 4 | — | 0440-everyday-calculations.js |
| toolSaved | 30162 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 30193 | 1 | — | 0440-everyday-calculations.js |
| taxRates | 30203 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 30208 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 30211 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 30214 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 30218 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 30229 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 30248 | 239 | — | 0440-everyday-calculations.js |
| showTable | 30489 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 30506 | 1 | — | 0440-everyday-calculations.js |
| csvText | 30508 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 30516 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 30520 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 30527 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 30536 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 30543 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 30550 | 14 | — | 0440-everyday-calculations.js |
| ROUNDING | 30573 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 30574 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 30578 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 30590 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 30604 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 30666 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 30699 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 30786 | 13 | — | 0440-everyday-calculations.js |
| moneyExamples | 30803 | 4 | — | 0440-everyday-calculations.js |
| amountSaid | 30808 | 6 | — | 0440-everyday-calculations.js |
| openSplitTool | 30814 | 33 | — | 0440-everyday-calculations.js |
| fxOf | 30852 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 30854 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30856 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30859 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30866 | 1 | — | 0440-everyday-calculations.js |
| grown | 30869 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30871 | 77 | — | 0440-everyday-calculations.js |
| yearLabel | 30951 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30953 | 34 | — | 0440-everyday-calculations.js |
| investLine | 30993 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 31000 | 1 | — | 0445-everyday-calculations-2.js |
| money | 31002 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 31003 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 31005 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 31005 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 31007 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 31009 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 31012 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 31016 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 31016 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 31018 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 31019 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 31020 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 31022 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 31024 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 31037 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 31041 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 31042 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 31046 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 31105 | 12 | — | 0445-everyday-calculations-2.js |
| buyLines | 31117 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 31127 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 31225 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 31299 | 49 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 31350 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 31427 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 31471 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 31481 | 58 | — | 0445-everyday-calculations-2.js |
| eraOf | 31543 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 31550 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 31552 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 31572 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 31573 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 31574 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 31576 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 31579 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 31580 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 31626 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 31641 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 31645 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 31651 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 31657 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 31704 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 31720 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 31722 | 5 | — | 0460-statistics-1.js |
| statNum | 31728 | 12 | — | 0460-statistics-1.js |
| statNumAll | 31743 | 5 | — | 0460-statistics-1.js |
| statVal | 31752 | 4 | — | 0460-statistics-1.js |
| statPlain | 31764 | 3 | — | 0460-statistics-1.js |
| statTextTo | 31775 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 31787 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 31799 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 31812 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 31819 | 4 | — | 0460-statistics-1.js |
| statMedian | 31829 | 1 | — | 0460-statistics-1.js |
| statSum | 31833 | 5 | — | 0460-statistics-1.js |
| statDevs | 31840 | 4 | — | 0460-statistics-1.js |
| statOne | 31845 | 17 | — | 0460-statistics-1.js |
| allSame | 31865 | 1 | — | 0460-statistics-1.js |
| statLine | 31868 | 17 | — | 0460-statistics-1.js |
| statR2 | 31888 | 9 | — | 0460-statistics-1.js |
| statModels | 31898 | 112 | — | 0460-statistics-1.js |
| NOTE_EX | 32023 | 5 | — | 0460-statistics-1.js |
| noteAmount | 32037 | 1 | — | 0460-statistics-1.js |
| notePut | 32038 | 1 | — | 0460-statistics-1.js |
| noteSum | 32039 | 1 | — | 0460-statistics-1.js |
| cellPut | 32042 | 1 | — | 0460-statistics-1.js |
| cellSum | 32043 | 1 | — | 0460-statistics-1.js |
| noteExpand | 32044 | 21 | — | 0460-statistics-1.js |
| slipKey | 32093 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 32095 | 155 | — | 0460-statistics-1.js |
| importDecode | 32267 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 32285 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 32306 | 7 | — | 0460-statistics-1.js |
| importParse | 32314 | 33 | — | 0460-statistics-1.js |
| importFailText | 32347 | 12 | — | 0460-statistics-1.js |
| messageSheet | 32361 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 32376 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 32452 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 32476 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 32482 | 2 | — | 0460-statistics-1.js |
| noteWord | 32486 | 1 | — | 0460-statistics-1.js |
| noteUses | 32488 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 32502 | 708 | statImport | 0460-statistics-1.js |
| statLgamma | 33215 | 9 | — | 0470-statistics-2.js |
| DISTS | 33225 | 7 | — | 0470-statistics-2.js |
| distCheck | 33234 | 7 | — | 0470-statistics-2.js |
| distPdf | 33242 | 14 | — | 0470-statistics-2.js |
| distMoments | 33277 | 7 | — | 0470-statistics-2.js |
| distRange | 33284 | 8 | — | 0470-statistics-2.js |
| distExpr | 33298 | 14 | — | 0470-statistics-2.js |
| chisqQuantile | 33313 | 12 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 33333 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 33376 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 33404 | 15 | — | 0470-statistics-2.js |
| niceTicks | 33420 | 8 | — | 0470-statistics-2.js |
| tickNum | 33428 | 1 | — | 0470-statistics-2.js |
| binStep | 33432 | 10 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 33443 | 1 | — | 0470-statistics-2.js |
| fitLocked | 33445 | 1 | — | 0470-statistics-2.js |
| statsNow | 33451 | 1 | — | 0470-statistics-2.js |
| statsWith | 33458 | 7 | — | 0470-statistics-2.js |
| statOneDec | 33470 | 20 | — | 0470-statistics-2.js |
| statSqrt | 33493 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 33507 | 752 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 34263 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 34269 | 5 | — | 0470-statistics-2.js |
| unitKind | 34287 | 1 | — | 0470-statistics-2.js |
| convUnits | 34290 | 1 | — | 0470-statistics-2.js |
| unitShort | 34292 | 1 | — | 0470-statistics-2.js |
| unitName | 34294 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 34296 | 1 | — | 0470-statistics-2.js |
| unitKindName | 34297 | 1 | — | 0470-statistics-2.js |
| unitGroup | 34299 | 1 | — | 0470-statistics-2.js |
| unitBeside | 34301 | 4 | — | 0470-statistics-2.js |
| plainText | 34311 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 34313 | 6 | — | 0470-statistics-2.js |
| currencySign | 34320 | 6 | — | 0470-statistics-2.js |
| currencyOtherSigns | 34327 | 5 | — | 0470-statistics-2.js |
| unitFlag | 34333 | 1 | — | 0470-statistics-2.js |
| usualUnits | 34335 | 2 | — | 0470-statistics-2.js |
| lastUnits | 34338 | 1 | — | 0470-statistics-2.js |
| unitParts | 34340 | 13 | — | 0470-statistics-2.js |
| unitWords | 34354 | 1 | — | 0470-statistics-2.js |
| unitFind | 34356 | 21 | — | 0470-statistics-2.js |
| pickUnit | 34378 | 33 | — | 0470-statistics-2.js |
| openConverter | 34413 | 5 | — | 0470-statistics-2.js |
| convertPane | 34425 | 6 | — | 0470-statistics-2.js |
| buildConverter | 34432 | 260 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolMatches | 34896 | 7 | — | 0480-tools-1.js |
| toolTexts | 34908 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 34921 | 1 | — | 0480-tools-1.js |
| loadIT0 | 34930 | 4 | — | 0480-tools-1.js |
| toolMoment | 34939 | 1 | — | 0480-tools-1.js |
| toolCopy | 34940 | 1 | — | 0480-tools-1.js |
| toolKeep | 34941 | 1 | — | 0480-tools-1.js |
| toolMemo | 34943 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 34944 | 1 | — | 0480-tools-1.js |
| itApi | 34945 | 8 | — | 0480-tools-1.js |
| loadCAD | 34954 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 34960 | 4 | — | 0480-tools-1.js |
| cadApi | 34964 | 12 | — | 0480-tools-1.js |
| openCAD | 34976 | 4 | — | 0480-tools-1.js |
| pickCad | 34982 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 35007 | 8 | — | 0480-tools-1.js |
| cadArrived | 35015 | 26 | — | 0480-tools-1.js |
| loadAR | 35042 | 1 | — | 0480-tools-1.js |
| loadAR0 | 35045 | 4 | — | 0480-tools-1.js |
| arApi | 35051 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 35058 | 3 | — | 0480-tools-1.js |
| loadTech | 35064 | 4 | — | 0480-tools-1.js |
| jsonOf | 35068 | 1 | — | 0480-tools-1.js |
| techApi | 35069 | 23 | — | 0480-tools-1.js |
| openTech | 35092 | 3 | — | 0480-tools-1.js |
| openToolLine | 35096 | 1 | — | 0480-tools-1.js |
| itKindOf | 35101 | 17 | — | 0480-tools-1.js |
| itWork | 35118 | 4 | — | 0480-tools-1.js |
| itPreview | 35123 | 8 | — | 0480-tools-1.js |
| itCommit | 35132 | 13 | — | 0480-tools-1.js |
| updateItBand | 35148 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 35164 | 3 | — | 0480-tools-1.js |
| useTool | 35167 | 12 | — | 0480-tools-1.js |
| toolRow | 35179 | 5 | — | 0480-tools-1.js |
| openTools | 35185 | 61 | — | 0480-tools-1.js |
| PH_CATS | 35255 | 2 | — | 0480-tools-1.js |
| PV | 35258 | 23 | — | 0480-tools-1.js |
| PHYS | 35283 | 146 | — | 0480-tools-1.js |
| typedSig | 35431 | 8 | — | 0480-tools-1.js |
| sigRound | 35443 | 17 | — | 0480-tools-1.js |
| unitShow | 35461 | 1 | — | 0480-tools-1.js |
| supNum | 35462 | 1 | — | 0480-tools-1.js |
| unitDim | 35465 | 8 | — | 0480-tools-1.js |
| closedExpr | 35476 | 1 | — | 0480-tools-1.js |
| physValue | 35477 | 16 | — | 0480-tools-1.js |
| physParse | 35494 | 6 | — | 0480-tools-1.js |
| physAsk | 35513 | 1 | — | 0480-tools-1.js |
| physGate | 35515 | 25 | — | 0480-tools-1.js |
| physSolve | 35540 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 35592 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 35789 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 35790 | 1 | — | 0480-tools-1.js |
| prRng | 35793 | 5 | — | 0480-tools-1.js |
| prGcd | 35798 | 1 | — | 0480-tools-1.js |
| prQ | 35799 | 1 | — | 0480-tools-1.js |
| prQtext | 35800 | 1 | — | 0480-tools-1.js |
| prPoly | 35803 | 9 | — | 0480-tools-1.js |
| prMake | 35813 | 75 | — | 0480-tools-1.js |
| prSteps | 35889 | 1 | — | 0480-tools-1.js |
| prAsk | 35890 | 6 | — | 0480-tools-1.js |
| prAnswer | 35897 | 8 | — | 0480-tools-1.js |
| prParts | 35906 | 7 | — | 0480-tools-1.js |
| prJudge | 35914 | 23 | — | 0480-tools-1.js |
| prHint | 35938 | 11 | — | 0480-tools-1.js |
| prRedo | 35949 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 35950 | 1 | — | 0480-tools-1.js |
| prRedoDel | 35951 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 35955 | 2 | — | 0480-tools-1.js |
| prIsIT | 35957 | 1 | — | 0480-tools-1.js |
| prSub | 35958 | 1 | — | 0480-tools-1.js |
| prGroup4 | 35959 | 1 | — | 0480-tools-1.js |
| prMakeIT | 35960 | 76 | — | 0480-tools-1.js |
| prAskIT | 36036 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 36062 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 36074 | 18 | — | 0480-tools-1.js |
| prHintIT | 36093 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 36121 | 32 | — | 0480-tools-1.js |
| itGoName | 36269 | 6 | — | 0490-tools-2.js |
| itGo | 36275 | 4 | — | 0490-tools-2.js |
| itIndexInto | 36280 | 23 | — | 0490-tools-2.js |
| openITIndex | 36303 | 12 | — | 0490-tools-2.js |
| prPrintPage | 36317 | 13 | — | 0490-tools-2.js |
| prPrint | 36330 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 36340 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 36450 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 36534 | 1 | — | 0490-tools-2.js |
| cardOf | 36543 | 1 | — | 0490-tools-2.js |
| levelName | 36544 | 1 | — | 0490-tools-2.js |
| openLearn | 36545 | 31 | — | 0490-tools-2.js |
| cardGraph | 36577 | 37 | — | 0490-tools-2.js |
| cardExample | 36618 | 18 | — | 0490-tools-2.js |
| cardSection | 36636 | 1 | — | 0490-tools-2.js |
| symLearned | 36653 | 1 | — | 0490-tools-2.js |
| symDictInto | 36654 | 25 | — | 0490-tools-2.js |
| symExample | 36683 | 7 | — | 0490-tools-2.js |
| symSlider | 36691 | 28 | — | 0490-tools-2.js |
| openSymCard | 36720 | 25 | — | 0490-tools-2.js |
| openSymPractice | 36747 | 33 | — | 0490-tools-2.js |
| openCard | 36781 | 35 | — | 0490-tools-2.js |
| autoArgs | 36817 | 1 | — | 0490-tools-2.js |
| openAutoCard | 36818 | 27 | — | 0490-tools-2.js |
| keyWhere | 36849 | 8 | — | 0490-tools-2.js |
| howShown | 36857 | 1 | — | 0490-tools-2.js |
| howGo | 36858 | 1 | — | 0490-tools-2.js |
| howRow | 36859 | 9 | — | 0490-tools-2.js |
| cardForLine | 36869 | 24 | — | 0490-tools-2.js |
| cardKeys | 36894 | 1 | — | 0490-tools-2.js |
| cardHow | 36899 | 7 | — | 0490-tools-2.js |
| lsE | 36907 | 1 | — | 0490-tools-2.js |
| lsS | 36908 | 1 | — | 0490-tools-2.js |
| ownText | 36910 | 1 | — | 0490-tools-2.js |
| lessonFill | 36921 | 10 | — | 0490-tools-2.js |
| prHow | 36933 | 1 | — | 0490-tools-2.js |
| unitSheet | 36936 | 10 | — | 0490-tools-2.js |
| newestLine | 36949 | 1 | — | 0490-tools-2.js |
| openToolId | 36950 | 1 | — | 0490-tools-2.js |
| open3dTry | 36952 | 7 | — | 0490-tools-2.js |
| needLine | 36959 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 36960 | 36 | — | 0490-tools-2.js |
| openAppCard | 36996 | 9 | — | 0490-tools-2.js |
| ownFormulas | 37015 | 4 | — | 0490-tools-2.js |
| openAreaTool | 37020 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 37028 | 7 | — | 0490-tools-2.js |
| TYPED_FORMS | 37038 | 22 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 37072 | 8 | — | 0500-lists.js |
| openLists | 37080 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 37104 | 2 | — | 0510-result-actions.js |
| copyActs | 37106 | 1 | — | 0510-result-actions.js |
| valueSheet | 37107 | 6 | — | 0510-result-actions.js |
| resultSheet | 37121 | 11 | — | 0510-result-actions.js |
| shownToEngine | 37134 | 7 | — | 0510-result-actions.js |
| keepResult | 37149 | 8 | — | 0510-result-actions.js |
| keepResultLine | 37159 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| settingsSearch | 37340 | 24 | — | 0520-settings.js |
| openSettings | 37364 | 209 | S, lastSaved | 0520-settings.js |
| settingsChanged | 37573 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 37615 | 1 | — | 0520-settings.js |
| updateChips | 37616 | 12 | — | 0520-settings.js |
| fitBar | 37636 | 6 | — | 0520-settings.js |
| fitEntry | 37661 | 33 | — | 0520-settings.js |
| fieldInSight | 37696 | 6 | — | 0520-settings.js |
| setPrecisionNow | 37706 | 10 | — | 0520-settings.js |
| precisionOther | 37717 | 6 | — | 0520-settings.js |
| cycle | 37723 | 7 | — | 0520-settings.js |
| quickNow | 37734 | 1 | — | 0520-settings.js |
| quickSheet | 37735 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 37757 | 6 | — | 0520-settings.js |
| saveSettings | 37768 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 37786 | 5 | — | 0530-about.js |
| shareApp | 37792 | 6 | — | 0530-about.js |
| sendFeedback | 37800 | 9 | — | 0530-about.js |
| openAbout | 37809 | 53 | — | 0530-about.js |
| loadLicenses | 37863 | 10 | — | 0530-about.js |
| openLicenses | 37873 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 37902 | 1 | — | 0540-pro.js |
| proPrompt | 37908 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 37945 | 5 | — | 0540-pro.js |
| openTerms | 37953 | 1 | — | 0540-pro.js |
| cautionLine | 37959 | 4 | — | 0540-pro.js |
| joinSentences | 37964 | 4 | — | 0540-pro.js |
| PRO_FIXED | 37969 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 37981 | 1 | — | 0540-pro.js |
| PRO_LINE | 37983 | 24 | — | 0540-pro.js |
| PRO_INFO | 38008 | 32 | — | 0540-pro.js |
| proFeatures | 38044 | 7 | — | 0540-pro.js |
| proIco | 38074 | 6 | — | 0540-pro.js |
| freeFeatures | 38081 | 6 | — | 0540-pro.js |
| openPro | 38087 | 7 | — | 0540-pro.js |
| proStrip | 38098 | 18 | — | 0540-pro.js |
| fillPro | 38116 | 78 | — | 0540-pro.js |
| buyPro | 38194 | 4 | — | 0540-pro.js |
| restorePro | 38198 | 5 | — | 0540-pro.js |
| proChanged | 38204 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 38220 | 30 | — | 0550-export.js |
| plainNumber | 38255 | 4 | — | 0550-export.js |
| clearHistImport | 38267 | 4 | histImport | 0550-export.js |
| importHistory | 38271 | 6 | histImport | 0550-export.js |
| csvContext | 38292 | 6 | — | 0550-export.js |
| readContext | 38298 | 13 | — | 0550-export.js |
| mapSnapshot | 38311 | 1 | — | 0550-export.js |
| fitFormOk | 38316 | 1 | — | 0550-export.js |
| histArith | 38317 | 1 | — | 0550-export.js |
| histValueOk | 38318 | 1 | — | 0550-export.js |
| saysExact | 38321 | 1 | — | 0550-export.js |
| keptValueOk | 38322 | 1 | — | 0550-export.js |
| histDec | 38330 | 1 | — | 0550-export.js |
| histValueCell | 38349 | 1 | — | 0550-export.js |
| histSolFits | 38352 | 9 | — | 0550-export.js |
| histValueFits | 38364 | 21 | — | 0550-export.js |
| histToolFromFile | 38389 | 15 | — | 0550-export.js |
| exprForm | 38408 | 1 | — | 0550-export.js |
| histKeyExpr | 38409 | 1 | — | 0550-export.js |
| histFromComma | 38411 | 7 | — | 0550-export.js |
| histFromFile | 38422 | 6 | — | 0550-export.js |
| histExprFromFile | 38431 | 4 | — | 0550-export.js |
| histMinute | 38437 | 1 | — | 0550-export.js |
| histFileSame | 38450 | 23 | — | 0550-export.js |
| histAnswerKey | 38476 | 6 | — | 0550-export.js |
| histSameLine | 38485 | 2 | — | 0550-export.js |
| renumberRead | 38491 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 38506 | 6 | — | 0550-export.js |
| parseHistoryFile | 38513 | 102 | — | 0550-export.js |
| histCsvKey | 38641 | 1 | — | 0550-export.js |
| readHistoryFile | 38650 | 85 | histPinned | 0550-export.js |
| historyFileText | 38739 | 1 | — | 0550-export.js |
| exportHistory | 38742 | 18 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 38766 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 38771 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 38779 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 38789 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 38795 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 38804 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 38822 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 38852 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 38875 | 7 | — | 0560-quick-ways-into-the.js |
| saveText | 38887 | 11 | savingWhat | 0560-quick-ways-into-the.js |
| fileSaved | 38898 | 15 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 38939 | 7 | — | 0570-back-pause.js |
| resetKeys | 38950 | 5 | — | 0570-back-pause.js |
| resetSheet | 38955 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 38980 | 12 | — | 0570-back-pause.js |
| undoReady | 38994 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 38998 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 39000 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 39003 | 7 | — | 0570-back-pause.js |
| resetAll | 39010 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 39040 | 5 | — | 0570-back-pause.js |
| putBackDefs | 39049 | 23 | — | 0570-back-pause.js |
| defsOf | 39072 | 1 | — | 0570-back-pause.js |
| namesGone | 39074 | 10 | — | 0570-back-pause.js |
| putBackLater | 39087 | 7 | — | 0570-back-pause.js |
| lostSheet | 39096 | 10 | — | 0570-back-pause.js |
| resetUndo | 39106 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 39167 | 7 | — | 0570-back-pause.js |
| backupPartOf | 39176 | 4 | — | 0570-back-pause.js |
| plainObj | 39180 | 1 | — | 0570-back-pause.js |
| keptInner | 39182 | 1 | — | 0570-back-pause.js |
| nameOk | 39184 | 1 | — | 0570-back-pause.js |
| textOk | 39185 | 1 | — | 0570-back-pause.js |
| defVarOk | 39186 | 1 | — | 0570-back-pause.js |
| defFuncOk | 39187 | 1 | — | 0570-back-pause.js |
| symIdsOk | 39190 | 2 | — | 0570-back-pause.js |
| backupValue | 39193 | 57 | — | 0570-back-pause.js |
| backupCheck | 39253 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 39302 | 4 | — | 0570-back-pause.js |
| utf8Size | 39327 | 10 | — | 0570-back-pause.js |
| megabytes | 39337 | 1 | — | 0570-back-pause.js |
| groupedInt | 39338 | 1 | — | 0570-back-pause.js |
| backupOver | 39340 | 35 | — | 0570-back-pause.js |
| backupData | 39376 | 24 | — | 0570-back-pause.js |
| backupExport | 39400 | 31 | — | 0570-back-pause.js |
| backupSaved | 39432 | 12 | — | 0570-back-pause.js |
| backupImportPick | 39446 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 39464 | 13 | — | 0570-back-pause.js |
| backupArrived | 39478 | 7 | — | 0570-back-pause.js |
| backupSheet | 39486 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 39516 | 1 | — | 0570-back-pause.js |
| defineEach | 39518 | 13 | — | 0570-back-pause.js |
| backupApply | 39531 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 39582 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 39583 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 39616 | 3 | — | 0580-boot.js |
| activeSkin | 39619 | 1 | — | 0580-boot.js |
| skinFace | 39621 | 6 | — | 0580-boot.js |
| openSettingAt | 39628 | 8 | — | 0580-boot.js |
| openThemes | 39637 | 5 | — | 0580-boot.js |
| closeSkinTip | 39647 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 39648 | 21 | skinTip | 0580-boot.js |
| tellBars | 39672 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 39682 | 7 | — | 0580-boot.js |
| addKeyHint | 39690 | 4 | — | 0580-boot.js |
| syncKeyHints | 39694 | 6 | — | 0580-boot.js |
| fitKeyHints | 39702 | 13 | — | 0580-boot.js |
| applyTheme | 39716 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 39747 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 39772 | 18 | — | 0580-boot.js |
| chooseLanguage | 39793 | 5 | — | 0580-boot.js |
| langAutoLabel | 39799 | 5 | — | 0580-boot.js |
| langAutoNote | 39804 | 1 | — | 0580-boot.js |
| setLanguage | 39805 | 27 | — | 0580-boot.js |
| laterScript | 39861 | 23 | — | 0580-boot.js |
| holdTaps | 39886 | 18 | — | 0580-boot.js |
| readKatex | 39905 | 19 | — | 0580-boot.js |
| wordsMoved | 39928 | 7 | — | 0580-boot.js |
| afterStart | 39935 | 1 | — | 0580-boot.js |
| boot | 39936 | 38 | — | 0580-boot.js |
| startEngine | 39976 | 1 | engineTry | 0580-boot.js |
| tryEngine | 39978 | 47 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
| bootInTwo | 40025 | 7 | — | 0580-boot.js |
