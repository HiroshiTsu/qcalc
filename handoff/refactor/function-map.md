# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 40,083、ページの関数の一番上の関数 1,843、共有の変数（let）119。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 25155 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 33532 | 752 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 32527 | 708 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 26590 | 534 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5930 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 34457 | 260 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| modelOverlay | 24899 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 28045 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 30273 | 239 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 15179 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 37389 | 209 | settings | 0520-settings.js |
| curveSolidShape | 18605 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 27260 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23984 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9926 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 21288 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 35617 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22977 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 22060 | 172 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18828 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 12549 | 161 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| liquidMesh | 23776 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 32120 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 28486 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 19392 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 35308 | 146 | tools | 0480-tools-1.js |
| revShells | 18084 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 18348 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5228 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15899 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12719 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| editTarget | 2862 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| histPinned | 1906 | 7 | 9 | addToolLine, commitWork, keepResultLine, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| histNo | 1727 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11752 | 39 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1913 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2423 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 28667 | 5 | 3 | autoUpdateRates, openRates, tryEngine |
| olderLeft | 9052 | 4 | 3 | commitWork, drawOlder, renderHistory |
| selLast | 28806 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 32399 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1910 | 63 | 2 | keepLine, releaseKept |
| histSel | 1887 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1915 | 8 | 2 | liveCell, liveCellOff |
| page | 2191 | 8 | 2 | setPage, settingsChanged |
| sugData | 13910 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1889 | 5 | 2 | memAdd, memOp |
| backupTip | 39606 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1887 | 4 | 2 | closeNews, showNews |
| fromBand | 1916 | 4 | 2 | hideFromBand, showFromBand |
| committing | 5852 | 4 | 2 | commit, commitWork |
| stopping | 5852 | 4 | 2 | commit, commitWork |
| ansLater | 584 | 3 | 2 | ansAgain, ansBack |
| skinTip | 39671 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 352 | 2 | 2 | hideToast, toast |
| liveComposing | 1915 | 2 | 2 | liveCell, liveCellOff |
| refitT | 917 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 1003 | 1 | 2 | openSettings, saveSettings |
| previewAgain | 3672 | 1 | 2 | runPreview, stopPreview |
| commitWaiting | 5852 | 1 | 2 | commitWork, tryEngine |
| nextOpts | 13231 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13910 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 38289 | 1 | 2 | clearHistImport, importHistory |
| savingWhat | 38911 | 1 | 2 | fileSaved, saveText |
| S | 966 | 80 | 1 | openSettings |
| NF | 1035 | 46 | 1 | applyNumFmt |
| commaMode | 1035 | 32 | 1 | applyNumFmt |
| engineReady | 3672 | 13 | 1 | tryEngine |
| ansNos | 1745 | 10 | 1 | setAnsNos |
| PRO | 1285 | 6 | 1 | proChanged |
| dualKeys | 2423 | 6 | 1 | applyDualKeys |
| rpnKeys | 2378 | 5 | 1 | buildKeypad |
| digitsSeen | 29682 | 4 | 1 | digitsMark |
| histQuery | 1887 | 3 | 1 | closeHistSearch |
| histReveal | 1919 | 3 | 1 | revealHistLine |
| histTouching | 1929 | 3 | 1 | histTouchEnd |
| pinch | 2040 | 3 | 1 | bindPinch |
| engineName | 37801 | 3 | 1 | tryEngine |
| ansFromPage | 594 | 2 | 1 | setAnsFromPage |
| progEl | 2537 | 2 | 1 | progBand |
| rpnEl | 2737 | 2 | 1 | rpnPaint |
| previewTimer | 3672 | 2 | 1 | exprChanged |
| busyTimer | 5852 | 2 | 1 | commitWork |
| flashTimer | 6223 | 2 | 1 | flashRecorded |
| iRad | 16314 | 2 | 1 | computeCurveSolid |
| engineError | 37801 | 2 | 1 | tryEngine |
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
| fadeSel | 9293 | 1 | — | 0120-giac-3.js |
| fadesIn | 9294 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 9307 | 9 | — | 0120-giac-3.js |
| bindLongPress | 9320 | 27 | — | 0120-giac-3.js |
| placeNumbers | 9354 | 16 | numQ | 0120-giac-3.js |
| lineFsMax | 9376 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9377 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9385 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9420 | 1 | — | 0120-giac-3.js |
| historyMenu | 9421 | 93 | — | 0120-giac-3.js |
| functionOfX | 9516 | 8 | — | 0130-next-steps-and-details-1.js |
| outerParens | 9525 | 5 | — | 0130-next-steps-and-details-1.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9540 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9599 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9609 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9621 | 15 | — | 0130-next-steps-and-details-1.js |
| runStep | 9636 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9641 | 12 | — | 0130-next-steps-and-details-1.js |
| formSays | 9654 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9656 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9669 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9672 | 14 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9693 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9699 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9700 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9707 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9737 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9738 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9742 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9760 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9878 | 41 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9926 | 189 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 10115 | 62 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 10178 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 10213 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 10234 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 11348 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11362 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11365 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11371 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11372 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11389 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11393 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11394 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11406 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11416 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11478 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11518 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11651 | 7 | — | 0140-next-steps-and-details-2.js |
| leftMore | 11667 | 1 | — | 0145-sideways-mark.js |
| rightMore | 11667 | 1 | — | 0145-sideways-mark.js |
| sideDraw | 11668 | 49 | — | 0145-sideways-mark.js |
| sideSoon | 11717 | 1 | — | 0145-sideways-mark.js |
| sideFind | 11720 | 15 | — | 0145-sideways-mark.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11773 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11780 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11781 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11793 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11794 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11795 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11796 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11802 | 29 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11831 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11843 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11852 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11868 | 47 | — | 0150-a-line-of-the.js |
| liveCell | 11922 | 40 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11963 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11972 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11981 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11990 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 12000 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 12016 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 12024 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 12030 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 12046 | 1 | — | 0150-a-line-of-the.js |
| endHistEdit | 12050 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 12062 | 1 | — | 0150-a-line-of-the.js |
| escRe | 12063 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 12065 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 12068 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 12074 | 12 | — | 0150-a-line-of-the.js |
| mayHide | 12090 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 12091 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 12093 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 12100 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 12121 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 12132 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 12143 | 19 | — | 0150-a-line-of-the.js |
| ownAns | 12166 | 9 | — | 0150-a-line-of-the.js |
| heldFor | 12176 | 6 | — | 0150-a-line-of-the.js |
| memValue | 12186 | 6 | — | 0150-a-line-of-the.js |
| memPut | 12193 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 12201 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 12202 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 12251 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 12255 | 12 | — | 0150-a-line-of-the.js |
| recalcNamed | 12267 | 45 | — | 0150-a-line-of-the.js |
| spreadAsked | 12321 | 7 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 12333 | 14 | — | 0150-a-line-of-the.js |
| defAbove | 12351 | 1 | — | 0150-a-line-of-the.js |
| namesOf | 12352 | 1 | — | 0150-a-line-of-the.js |
| usedInDef | 12353 | 1 | — | 0150-a-line-of-the.js |
| namesPast | 12353 | 1 | — | 0150-a-line-of-the.js |
| nameGone | 12353 | 1 | — | 0150-a-line-of-the.js |
| ownNames | 12357 | 11 | — | 0150-a-line-of-the.js |
| staleNote | 12368 | 1 | — | 0150-a-line-of-the.js |
| goneMessage | 12369 | 1 | — | 0150-a-line-of-the.js |
| giveLine | 12375 | 16 | — | 0150-a-line-of-the.js |
| giveNames | 12392 | 6 | — | 0150-a-line-of-the.js |
| namesBack | 12399 | 7 | — | 0150-a-line-of-the.js |
| editDependents | 12410 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 12418 | 25 | — | 0150-a-line-of-the.js |
| isAnsNow | 12446 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 12448 | 14 | — | 0150-a-line-of-the.js |
| redrawEntries | 12462 | 11 | — | 0150-a-line-of-the.js |
| revealHistLine | 12477 | 32 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12510 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12524 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12531 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12532 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12544 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12549 | 161 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12711 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12721 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12739 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12748 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12769 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12775 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12796 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12802 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12812 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12827 | 25 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12860 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12865 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12904 | 12 | — | 0150-a-line-of-the.js |
| sheetName | 12932 | 4 | — | 0150-a-line-of-the.js |
| layers | 12936 | 17 | — | 0150-a-line-of-the.js |
| panel | 12955 | 40 | — | 0150-a-line-of-the.js |
| pinAnswer | 13001 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 13076 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 13107 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 13124 | 50 | — | 0150-a-line-of-the.js |
| openRates | 13175 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 13205 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 13232 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 13237 | 14 | — | 0160-examples.js |
| runStarter | 13251 | 6 | nextOpts | 0160-examples.js |
| inRadians | 13261 | 1 | — | 0160-examples.js |
| useExample | 13403 | 4 | — | 0160-examples.js |
| openExamples | 13407 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 13443 | 8 | — | 0170-catalogs.js |
| readCatalog | 13458 | 33 | — | 0170-catalogs.js |
| addPrefixed | 13524 | 8 | — | 0170-catalogs.js |
| addCurrencies | 13532 | 7 | — | 0170-catalogs.js |
| catName | 13580 | 1 | — | 0170-catalogs.js |
| openCatalog | 13750 | 67 | — | 0170-catalogs.js |
| localName | 13822 | 8 | — | 0170-catalogs.js |
| catalogRow | 13830 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13870 | 6 | — | 0170-catalogs.js |
| argSep | 13878 | 1 | — | 0170-catalogs.js |
| syntaxText | 13879 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13890 | 4 | — | 0170-catalogs.js |
| useItem | 13894 | 5 | — | 0170-catalogs.js |
| unitText | 13937 | 5 | — | 0170-catalogs.js |
| loadSugData | 13942 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13949 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13977 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13993 | 15 | — | 0170-catalogs.js |
| unitsIn | 14010 | 14 | — | 0170-catalogs.js |
| unitNote | 14024 | 1 | — | 0170-catalogs.js |
| conversionChips | 14064 | 13 | — | 0170-catalogs.js |
| nameChips | 14079 | 40 | — | 0170-catalogs.js |
| ownChips | 14120 | 7 | — | 0170-catalogs.js |
| unitCategory | 14128 | 4 | — | 0170-catalogs.js |
| showSuggest | 14132 | 11 | — | 0170-catalogs.js |
| applySuggest | 14144 | 21 | — | 0170-catalogs.js |
| ARG_WORDS | 14170 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 14212 | 62 | — | 0170-catalogs.js |
| argContext | 14280 | 18 | — | 0170-catalogs.js |
| updateArgHint | 14298 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 14335 | 18 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 14369 | 1 | — | 0180-plot.js |
| topParts | 14371 | 12 | — | 0180-plot.js |
| topEquals | 14384 | 9 | — | 0180-plot.js |
| polarText | 14394 | 1 | — | 0180-plot.js |
| lineItems | 14396 | 28 | — | 0180-plot.js |
| equal2dKey | 14428 | 1 | — | 0180-plot.js |
| equal2dFor | 14429 | 9 | — | 0180-plot.js |
| plotItems | 14438 | 7 | — | 0180-plot.js |
| itemDefines | 14448 | 1 | — | 0180-plot.js |
| boxKind | 14463 | 1 | — | 0180-plot.js |
| tRange | 14465 | 1 | — | 0180-plot.js |
| sampleCurve | 14467 | 28 | — | 0180-plot.js |
| marchCells | 14497 | 48 | — | 0180-plot.js |
| gridAxis | 14545 | 1 | — | 0180-plot.js |
| computeImplicit | 14547 | 50 | — | 0180-plot.js |
| implicitWindow | 14598 | 8 | — | 0180-plot.js |
| shownExpr | 14609 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14621 | 1 | — | 0190-sliders.js |
| fkLetters | 14624 | 4 | — | 0190-sliders.js |
| sliderLetters | 14628 | 10 | — | 0190-sliders.js |
| withSliders | 14639 | 4 | — | 0190-sliders.js |
| sliderOf | 14646 | 9 | — | 0190-sliders.js |
| sliderSet | 14655 | 5 | — | 0190-sliders.js |
| sliderValues | 14660 | 5 | — | 0190-sliders.js |
| sliderShown | 14665 | 1 | — | 0190-sliders.js |
| sliderBox | 14668 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14796 | 22 | — | 0190-sliders.js |
| sliderGif | 14820 | 39 | — | 0190-sliders.js |
| frameWithBand | 14860 | 12 | — | 0190-sliders.js |
| closedCurve | 14874 | 6 | — | 0190-sliders.js |
| selfCrossings | 14886 | 35 | — | 0190-sliders.js |
| crossesItself | 14921 | 40 | — | 0190-sliders.js |
| polarCover | 14970 | 42 | — | 0190-sliders.js |
| overlapShare | 15012 | 38 | — | 0190-sliders.js |
| polarAreaParts | 15052 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 15083 | 1 | — | 0190-sliders.js |
| curveValue | 15084 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 15105 | 23 | — | 0190-sliders.js |
| computeCurves | 15128 | 12 | — | 0190-sliders.js |
| curvesBox | 15141 | 8 | — | 0190-sliders.js |
| drawCurves | 15149 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 15169 | 10 | — | 0190-sliders.js |
| openPlot | 15179 | 213 | — | 0190-sliders.js |
| openPlotWith | 15400 | 30 | — | 0190-sliders.js |
| askEngine | 15435 | 4 | — | 0190-sliders.js |
| askNumber | 15444 | 4 | — | 0190-sliders.js |
| askText | 15450 | 1 | — | 0190-sliders.js |
| withoutC | 15454 | 8 | — | 0190-sliders.js |
| applyPending | 15463 | 45 | — | 0190-sliders.js |
| compute | 15522 | 100 | — | 0190-sliders.js |
| autoView | 15622 | 50 | — | 0190-sliders.js |
| ctlRoom | 15673 | 4 | — | 0190-sliders.js |
| withoutRoom | 15678 | 5 | — | 0190-sliders.js |
| gifRoom | 15684 | 5 | — | 0190-sliders.js |
| niceStep | 15689 | 6 | — | 0190-sliders.js |
| fmt | 15696 | 7 | — | 0190-sliders.js |
| gridValues | 15705 | 8 | — | 0190-sliders.js |
| viewOk | 15714 | 4 | — | 0190-sliders.js |
| draw | 15718 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15829 | 27 | — | 0190-sliders.js |
| shortValue | 15858 | 10 | — | 0190-sliders.js |
| zoom | 15868 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15899 | 134 | — | 0190-sliders.js |
| showPoint | 16033 | 22 | — | 0190-sliders.js |
| setItems | 16056 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 16088 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 16136 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 16137 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 16142 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 16161 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 16165 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 16166 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 16181 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 16210 | 10 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 16224 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 16249 | 53 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 16312 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 16317 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 16318 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 16320 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 16324 | 10 | — | 0210-integrals-for-lengths-areas.js |
| arcText | 16336 | 13 | — | 0210-integrals-for-lengths-areas.js |
| symText | 16350 | 5 | — | 0210-integrals-for-lengths-areas.js |
| surfaceText | 16356 | 4 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 16365 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 16391 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 16409 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 16433 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 16445 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 16454 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 16457 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 16459 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 16467 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 16487 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 16510 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 16518 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 16520 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 16534 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 16560 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 16562 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 16568 | 15 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16590 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16592 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16612 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16635 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16641 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16649 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16671 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16702 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16708 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16718 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16750 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16770 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16772 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16782 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16800 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16808 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16817 | 27 | — | 0220-only-where-the-functions.js |
| intersectParts | 16847 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16859 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16872 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16874 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16879 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16885 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16886 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16888 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16889 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16896 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16906 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16914 | 51 | — | 0220-only-where-the-functions.js |
| cuspsOf | 16966 | 19 | — | 0220-only-where-the-functions.js |
| arcByValues | 16987 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16992 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 17000 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 17015 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 17047 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 17116 | 65 | — | 0230-area.js |
| syncAreaBox | 17182 | 8 | — | 0230-area.js |
| setAreaOpen | 17192 | 11 | — | 0230-area.js |
| revToggled | 17205 | 11 | — | 0230-area.js |
| revFailed | 17224 | 6 | — | 0230-area.js |
| revLit | 17230 | 1 | — | 0230-area.js |
| revTo3d | 17231 | 25 | — | 0230-area.js |
| revHint | 17258 | 13 | — | 0230-area.js |
| revReady | 17273 | 7 | — | 0230-area.js |
| buildShapes | 17284 | 27 | — | 0230-area.js |
| buildShapes2d | 17311 | 1 | — | 0230-area.js |
| drawShape2d | 17314 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 17326 | 23 | — | 0230-area.js |
| areaG | 17349 | 1 | — | 0230-area.js |
| areaTyped | 17353 | 1 | — | 0230-area.js |
| areaPairChanged | 17354 | 69 | — | 0230-area.js |
| areaEdgeMoved | 17426 | 16 | — | 0230-area.js |
| findCrossings | 17446 | 52 | — | 0230-area.js |
| crossingsOver | 17501 | 12 | — | 0230-area.js |
| short | 17514 | 1 | — | 0230-area.js |
| splitRoots | 17516 | 8 | — | 0230-area.js |
| computeArea | 17527 | 12 | — | 0230-area.js |
| areaNotDrawn | 17540 | 10 | — | 0230-area.js |
| areaKey | 17551 | 4 | — | 0230-area.js |
| showAreaMode | 17555 | 7 | — | 0230-area.js |
| setAreaMode | 17562 | 11 | — | 0230-area.js |
| revealArea | 17574 | 9 | — | 0230-area.js |
| computeAreaOnly | 17584 | 95 | — | 0230-area.js |
| seriesY | 17681 | 11 | — | 0230-area.js |
| drawArea | 17692 | 88 | — | 0230-area.js |
| fmtK | 17781 | 5 | — | 0230-area.js |
| revState | 17787 | 4 | — | 0230-area.js |
| revUndoable | 17791 | 12 | — | 0230-area.js |
| revRestore | 17803 | 7 | — | 0230-area.js |
| revOpen | 17811 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17830 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17831 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17833 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17838 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17850 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17853 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17866 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17881 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17930 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17937 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17944 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17955 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17978 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17999 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 18013 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 18023 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 18027 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 18082 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 18084 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 18230 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 18257 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 18348 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 18494 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 18526 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 18539 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 18555 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 18556 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 18558 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 18570 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 18583 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 18590 | 4 | — | 0240-solids-of-revolution.js |
| radText | 18594 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18605 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18811 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18828 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18994 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 19012 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 19015 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 19039 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 19059 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 19066 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 19091 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 19104 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 19170 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 19283 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 19318 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 19331 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 19361 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 19383 | 1 | — | 0260-volume.js |
| shapeTo3d | 19385 | 7 | — | 0260-volume.js |
| buildVolume3d | 19392 | 146 | — | 0260-volume.js |
| volumeAuto | 19540 | 10 | — | 0260-volume.js |
| volumeAndSurface | 19552 | 7 | — | 0260-volume.js |
| drawSphere | 19561 | 26 | — | 0260-volume.js |
| clearVolume | 19588 | 8 | — | 0260-volume.js |
| setVolumeShade | 19598 | 15 | — | 0260-volume.js |
| solidNow | 19621 | 7 | — | 0260-volume.js |
| showSolidValues | 19628 | 17 | — | 0260-volume.js |
| solidRefresh | 19646 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19651 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19658 | 30 | — | 0260-volume.js |
| volumeSetup | 19689 | 10 | — | 0260-volume.js |
| realRegion | 19709 | 10 | — | 0260-volume.js |
| findRealRegion | 19719 | 58 | — | 0260-volume.js |
| signChanges | 19778 | 9 | — | 0260-volume.js |
| polar | 19787 | 1 | — | 0260-volume.js |
| regionExpr | 19790 | 6 | — | 0260-volume.js |
| regionNumeric | 19798 | 10 | — | 0260-volume.js |
| regionDigits | 19809 | 1 | — | 0260-volume.js |
| regionExact | 19815 | 1 | — | 0260-volume.js |
| regionIntegral | 19818 | 8 | — | 0260-volume.js |
| aboutValue | 19827 | 1 | — | 0260-volume.js |
| computeVolume | 19830 | 32 | — | 0260-volume.js |
| encOffer | 19865 | 9 | — | 0260-volume.js |
| computeSurface | 19876 | 71 | — | 0260-volume.js |
| encD | 19970 | 1 | — | 0260-volume.js |
| encGrid | 19972 | 5 | — | 0260-volume.js |
| encParts | 19978 | 22 | — | 0260-volume.js |
| encEdge | 20002 | 14 | — | 0260-volume.js |
| nearSimples | 20017 | 12 | — | 0260-volume.js |
| nearSimple | 20029 | 1 | — | 0260-volume.js |
| shiftSq | 20031 | 1 | — | 0260-volume.js |
| encValues | 20033 | 1 | — | 0260-volume.js |
| encRound | 20035 | 39 | — | 0260-volume.js |
| encRect | 20076 | 33 | — | 0260-volume.js |
| encSum | 20111 | 28 | — | 0260-volume.js |
| encNumeric | 20141 | 6 | — | 0260-volume.js |
| encText | 20148 | 12 | — | 0260-volume.js |
| encExpr | 20162 | 13 | — | 0260-volume.js |
| encIntegral | 20177 | 20 | — | 0260-volume.js |
| encRegion | 20200 | 34 | — | 0260-volume.js |
| computeEnclosed | 20235 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 20325 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 20326 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 20339 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 20351 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 20372 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 20374 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 20474 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 20547 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 20564 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 20564 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 20566 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 20574 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 20589 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 20597 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20603 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20638 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20648 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20660 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20744 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20750 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20759 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20838 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20840 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20849 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20874 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20905 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20971 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20991 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 21004 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 21015 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 21016 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 21022 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 21080 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 21081 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 21081 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 21082 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 21083 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 21084 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 21085 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 21122 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 21136 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 21137 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 21143 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 21167 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 21176 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 21211 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 21218 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 21221 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 21228 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 21246 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 21253 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 21281 | 6 | — | 0290-3d-plot-1.js |
| hexRgb | 21287 | 1 | — | 0290-3d-plot-1.js |
| build3d | 21288 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 21478 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 21491 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 21541 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 21549 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 21565 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21599 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21617 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21618 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21625 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21631 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21643 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21648 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21663 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21682 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21703 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21753 | 10 | — | 0290-3d-plot-1.js |
| labText | 21764 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21767 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21768 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21779 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21794 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21799 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21818 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21833 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21862 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21864 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21866 | 1 | — | 0290-3d-plot-1.js |
| digits | 21868 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21878 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21882 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21889 | 29 | — | 0290-3d-plot-1.js |
| digText | 21919 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21928 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21930 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21932 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21936 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21948 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 22028 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 22037 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 22053 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 22060 | 172 | — | 0290-3d-plot-1.js |
| legend3d | 22235 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 22262 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 22291 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 22312 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 22324 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 22337 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 22350 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 22408 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 22411 | 12 | — | 0290-3d-plot-1.js |
| specRims | 22440 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 22518 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 22549 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 22590 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22635 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22642 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22648 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22657 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22662 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22668 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22669 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22670 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22674 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22675 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22676 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22684 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22736 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22760 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22817 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22847 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22880 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22904 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22911 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22970 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22977 | 177 | — | 0300-3d-plot-2.js |
| matLook | 23188 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 23207 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 23250 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 23253 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 23254 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 23256 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 23260 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 23266 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 23381 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 23430 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 23450 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 23585 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23598 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23655 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23776 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23941 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23984 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 24185 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 24206 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 24208 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 24219 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 24238 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 24269 | 1 | — | 0310-3d-plot-3.js |
| pp | 24271 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 24274 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 24281 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 24291 | 5 | — | 0310-3d-plot-3.js |
| earClip | 24298 | 32 | — | 0310-3d-plot-3.js |
| revolve | 24336 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 24376 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 24384 | 5 | — | 0310-3d-plot-3.js |
| extrude | 24391 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 24421 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 24423 | 5 | — | 0310-3d-plot-3.js |
| headPts | 24430 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 24447 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 24461 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 24536 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24651 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24721 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24750 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24803 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24828 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24887 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24899 | 251 | — | 0310-3d-plot-3.js |
| modelData | 25151 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 25155 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25942 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25955 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25976 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 26007 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 26227 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 26228 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 26230 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 26239 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 26240 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 26244 | 6 | — | 0330-shapes-area-length-volume.js |
| headVolume | 26252 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 26253 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 26259 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 26270 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 26271 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 26284 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 26317 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 26331 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 26351 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 26374 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 26398 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 26418 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 26435 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 26440 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 26446 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 26460 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 26461 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 26486 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 26512 | 11 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 26526 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 26550 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 26563 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 26590 | 534 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 27134 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 27140 | 1 | — | 0340-solid-from-a-profile.js |
| pfRises | 27144 | 1 | — | 0340-solid-from-a-profile.js |
| pfDec | 27145 | 1 | — | 0340-solid-from-a-profile.js |
| pfFrom | 27146 | 5 | — | 0340-solid-from-a-profile.js |
| pfPoints | 27152 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 27171 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 27229 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 27233 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 27239 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 27247 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 27260 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 27465 | 50 | sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 27522 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 27525 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 27528 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 27529 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 27530 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 27556 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 27563 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 27575 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 27584 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 27604 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27627 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27633 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27637 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27656 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27694 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27738 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27772 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27774 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27775 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27781 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27783 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27795 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27808 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27820 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27831 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27850 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27863 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27885 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27892 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27904 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27909 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27954 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27982 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27997 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 28045 | 247 | — | 0370-volume-from-measured-values.js |
| showSphere | 28293 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 28318 | 14 | — | 0380-user-definitions.js |
| noteNames | 28333 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 28352 | 8 | — | 0380-user-definitions.js |
| noArgument | 28361 | 1 | — | 0380-user-definitions.js |
| savedForm | 28363 | 5 | — | 0380-user-definitions.js |
| defineAgain | 28368 | 30 | — | 0380-user-definitions.js |
| renameDef | 28402 | 9 | — | 0380-user-definitions.js |
| keepSaved | 28413 | 5 | — | 0380-user-definitions.js |
| defsNow | 28463 | 4 | — | 0380-user-definitions.js |
| definitionBack | 28469 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 28485 | 1 | — | 0380-user-definitions.js |
| openDefs | 28486 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 28641 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 28649 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 28668 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28703 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28714 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28715 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 28727 | 6 | — | 0400-history-search-selection.js |
| closeHistSearch | 28734 | 7 | histQuery | 0400-history-search-selection.js |
| filterSoon | 28743 | 4 | — | 0400-history-search-selection.js |
| filterHistory | 28747 | 27 | — | 0400-history-search-selection.js |
| fitSelBar | 28795 | 9 | — | 0400-history-search-selection.js |
| openHistSelect | 28807 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28828 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28840 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28853 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28866 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28867 | 31 | — | 0400-history-search-selection.js |
| selKey | 28903 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28904 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28928 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28953 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28961 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28990 | 6 | — | 0400-history-search-selection.js |
| sameUnit | 28997 | 12 | — | 0400-history-search-selection.js |
| numbersOf | 29011 | 15 | — | 0400-history-search-selection.js |
| putSum | 29027 | 35 | — | 0400-history-search-selection.js |
| selMore | 29062 | 37 | — | 0400-history-search-selection.js |
| numbersTo | 29100 | 5 | — | 0400-history-search-selection.js |
| copySelected | 29105 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 29117 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 29118 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 29134 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 29143 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 29180 | 12 | — | 0410-memory-keys.js |
| memDecimal | 29194 | 7 | — | 0410-memory-keys.js |
| showMemory | 29201 | 12 | — | 0410-memory-keys.js |
| memOp | 29219 | 19 | memory | 0410-memory-keys.js |
| unitNow | 29239 | 1 | — | 0410-memory-keys.js |
| memRecall | 29248 | 3 | — | 0410-memory-keys.js |
| memAdd | 29253 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_251 | 29327 | 5 | — | 0420-what-is-new.js |
| NEWS_25 | 29332 | 13 | — | 0420-what-is-new.js |
| NEWS_24 | 29347 | 17 | — | 0420-what-is-new.js |
| NEWS_231 | 29365 | 15 | — | 0420-what-is-new.js |
| NEWS_23 | 29380 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 29397 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 29402 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 29419 | 9 | — | 0420-what-is-new.js |
| newsOlder | 29429 | 5 | — | 0420-what-is-new.js |
| CARDS | 29436 | 10 | — | 0420-what-is-new.js |
| tryTextbook | 29447 | 5 | — | 0420-what-is-new.js |
| closeNews | 29454 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 29455 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 29499 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 29522 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 29523 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 29526 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 29537 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 29539 | 4 | — | 0430-display-digits-per-screen.js |
| deviceRegion | 29567 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 29573 | 7 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 29581 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 29586 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 29595 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 29645 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 29647 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 29663 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 29673 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 29683 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 29691 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 29693 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 29714 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 29736 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 29754 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 29763 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 29780 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 29783 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 29789 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 29798 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 29808 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 29819 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29844 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29848 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29855 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29876 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29877 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29891 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29897 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29903 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29918 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 30022 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 30029 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 30057 | 4 | — | 0440-everyday-calculations.js |
| readBox | 30063 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 30072 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 30079 | 4 | — | 0440-everyday-calculations.js |
| monthsOf | 30086 | 1 | — | 0440-everyday-calculations.js |
| decOf | 30092 | 3 | — | 0440-everyday-calculations.js |
| decShown | 30097 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 30102 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 30103 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 30104 | 7 | — | 0440-everyday-calculations.js |
| numBox | 30113 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 30118 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 30129 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 30136 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 30160 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 30163 | 12 | — | 0440-everyday-calculations.js |
| notNumber | 30177 | 1 | — | 0440-everyday-calculations.js |
| oddBox | 30178 | 4 | — | 0440-everyday-calculations.js |
| toolSaved | 30187 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 30218 | 1 | — | 0440-everyday-calculations.js |
| taxRates | 30228 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 30233 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 30236 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 30239 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 30243 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 30254 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 30273 | 239 | — | 0440-everyday-calculations.js |
| showTable | 30514 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 30531 | 1 | — | 0440-everyday-calculations.js |
| csvText | 30533 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 30541 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 30545 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 30552 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 30561 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 30568 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 30575 | 14 | — | 0440-everyday-calculations.js |
| ROUNDING | 30598 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 30599 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 30603 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 30615 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 30629 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 30691 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 30724 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 30811 | 13 | — | 0440-everyday-calculations.js |
| moneyExamples | 30828 | 4 | — | 0440-everyday-calculations.js |
| amountSaid | 30833 | 6 | — | 0440-everyday-calculations.js |
| openSplitTool | 30839 | 33 | — | 0440-everyday-calculations.js |
| fxOf | 30877 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 30879 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30881 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30884 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30891 | 1 | — | 0440-everyday-calculations.js |
| grown | 30894 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30896 | 77 | — | 0440-everyday-calculations.js |
| yearLabel | 30976 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30978 | 34 | — | 0440-everyday-calculations.js |
| investLine | 31018 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 31025 | 1 | — | 0445-everyday-calculations-2.js |
| money | 31027 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 31028 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 31030 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 31030 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 31032 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 31034 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 31037 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 31041 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 31041 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 31043 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 31044 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 31045 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 31047 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 31049 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 31062 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 31066 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 31067 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 31071 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 31130 | 12 | — | 0445-everyday-calculations-2.js |
| buyLines | 31142 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 31152 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 31250 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 31324 | 49 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 31375 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 31452 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 31496 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 31506 | 58 | — | 0445-everyday-calculations-2.js |
| eraOf | 31568 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 31575 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 31577 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 31597 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 31598 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 31599 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 31601 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 31604 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 31605 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 31651 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 31666 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 31670 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 31676 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 31682 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 31729 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 31745 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 31747 | 5 | — | 0460-statistics-1.js |
| statNum | 31753 | 12 | — | 0460-statistics-1.js |
| statNumAll | 31768 | 5 | — | 0460-statistics-1.js |
| statVal | 31777 | 4 | — | 0460-statistics-1.js |
| statPlain | 31789 | 3 | — | 0460-statistics-1.js |
| statTextTo | 31800 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 31812 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 31824 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 31837 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 31844 | 4 | — | 0460-statistics-1.js |
| statMedian | 31854 | 1 | — | 0460-statistics-1.js |
| statSum | 31858 | 5 | — | 0460-statistics-1.js |
| statDevs | 31865 | 4 | — | 0460-statistics-1.js |
| statOne | 31870 | 17 | — | 0460-statistics-1.js |
| allSame | 31890 | 1 | — | 0460-statistics-1.js |
| statLine | 31893 | 17 | — | 0460-statistics-1.js |
| statR2 | 31913 | 9 | — | 0460-statistics-1.js |
| statModels | 31923 | 112 | — | 0460-statistics-1.js |
| NOTE_EX | 32048 | 5 | — | 0460-statistics-1.js |
| noteAmount | 32062 | 1 | — | 0460-statistics-1.js |
| notePut | 32063 | 1 | — | 0460-statistics-1.js |
| noteSum | 32064 | 1 | — | 0460-statistics-1.js |
| cellPut | 32067 | 1 | — | 0460-statistics-1.js |
| cellSum | 32068 | 1 | — | 0460-statistics-1.js |
| noteExpand | 32069 | 21 | — | 0460-statistics-1.js |
| slipKey | 32118 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 32120 | 155 | — | 0460-statistics-1.js |
| importDecode | 32292 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 32310 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 32331 | 7 | — | 0460-statistics-1.js |
| importParse | 32339 | 33 | — | 0460-statistics-1.js |
| importFailText | 32372 | 12 | — | 0460-statistics-1.js |
| messageSheet | 32386 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 32401 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 32477 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 32501 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 32507 | 2 | — | 0460-statistics-1.js |
| noteWord | 32511 | 1 | — | 0460-statistics-1.js |
| noteUses | 32513 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 32527 | 708 | statImport | 0460-statistics-1.js |
| statLgamma | 33240 | 9 | — | 0470-statistics-2.js |
| DISTS | 33250 | 7 | — | 0470-statistics-2.js |
| distCheck | 33259 | 7 | — | 0470-statistics-2.js |
| distPdf | 33267 | 14 | — | 0470-statistics-2.js |
| distMoments | 33302 | 7 | — | 0470-statistics-2.js |
| distRange | 33309 | 8 | — | 0470-statistics-2.js |
| distExpr | 33323 | 14 | — | 0470-statistics-2.js |
| chisqQuantile | 33338 | 12 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 33358 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 33401 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 33429 | 15 | — | 0470-statistics-2.js |
| niceTicks | 33445 | 8 | — | 0470-statistics-2.js |
| tickNum | 33453 | 1 | — | 0470-statistics-2.js |
| binStep | 33457 | 10 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 33468 | 1 | — | 0470-statistics-2.js |
| fitLocked | 33470 | 1 | — | 0470-statistics-2.js |
| statsNow | 33476 | 1 | — | 0470-statistics-2.js |
| statsWith | 33483 | 7 | — | 0470-statistics-2.js |
| statOneDec | 33495 | 20 | — | 0470-statistics-2.js |
| statSqrt | 33518 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 33532 | 752 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 34288 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 34294 | 5 | — | 0470-statistics-2.js |
| unitKind | 34312 | 1 | — | 0470-statistics-2.js |
| convUnits | 34315 | 1 | — | 0470-statistics-2.js |
| unitShort | 34317 | 1 | — | 0470-statistics-2.js |
| unitName | 34319 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 34321 | 1 | — | 0470-statistics-2.js |
| unitKindName | 34322 | 1 | — | 0470-statistics-2.js |
| unitGroup | 34324 | 1 | — | 0470-statistics-2.js |
| unitBeside | 34326 | 4 | — | 0470-statistics-2.js |
| plainText | 34336 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 34338 | 6 | — | 0470-statistics-2.js |
| currencySign | 34345 | 6 | — | 0470-statistics-2.js |
| currencyOtherSigns | 34352 | 5 | — | 0470-statistics-2.js |
| unitFlag | 34358 | 1 | — | 0470-statistics-2.js |
| usualUnits | 34360 | 2 | — | 0470-statistics-2.js |
| lastUnits | 34363 | 1 | — | 0470-statistics-2.js |
| unitParts | 34365 | 13 | — | 0470-statistics-2.js |
| unitWords | 34379 | 1 | — | 0470-statistics-2.js |
| unitFind | 34381 | 21 | — | 0470-statistics-2.js |
| pickUnit | 34403 | 33 | — | 0470-statistics-2.js |
| openConverter | 34438 | 5 | — | 0470-statistics-2.js |
| convertPane | 34450 | 6 | — | 0470-statistics-2.js |
| buildConverter | 34457 | 260 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolMatches | 34921 | 7 | — | 0480-tools-1.js |
| toolTexts | 34933 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 34946 | 1 | — | 0480-tools-1.js |
| loadIT0 | 34955 | 4 | — | 0480-tools-1.js |
| toolMoment | 34964 | 1 | — | 0480-tools-1.js |
| toolCopy | 34965 | 1 | — | 0480-tools-1.js |
| toolKeep | 34966 | 1 | — | 0480-tools-1.js |
| toolMemo | 34968 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 34969 | 1 | — | 0480-tools-1.js |
| itApi | 34970 | 8 | — | 0480-tools-1.js |
| loadCAD | 34979 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 34985 | 4 | — | 0480-tools-1.js |
| cadApi | 34989 | 12 | — | 0480-tools-1.js |
| openCAD | 35001 | 4 | — | 0480-tools-1.js |
| pickCad | 35007 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 35032 | 8 | — | 0480-tools-1.js |
| cadArrived | 35040 | 26 | — | 0480-tools-1.js |
| loadAR | 35067 | 1 | — | 0480-tools-1.js |
| loadAR0 | 35070 | 4 | — | 0480-tools-1.js |
| arApi | 35076 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 35083 | 3 | — | 0480-tools-1.js |
| loadTech | 35089 | 4 | — | 0480-tools-1.js |
| jsonOf | 35093 | 1 | — | 0480-tools-1.js |
| techApi | 35094 | 23 | — | 0480-tools-1.js |
| openTech | 35117 | 3 | — | 0480-tools-1.js |
| openToolLine | 35121 | 1 | — | 0480-tools-1.js |
| itKindOf | 35126 | 17 | — | 0480-tools-1.js |
| itWork | 35143 | 4 | — | 0480-tools-1.js |
| itPreview | 35148 | 8 | — | 0480-tools-1.js |
| itCommit | 35157 | 13 | — | 0480-tools-1.js |
| updateItBand | 35173 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 35189 | 3 | — | 0480-tools-1.js |
| useTool | 35192 | 12 | — | 0480-tools-1.js |
| toolRow | 35204 | 5 | — | 0480-tools-1.js |
| openTools | 35210 | 61 | — | 0480-tools-1.js |
| PH_CATS | 35280 | 2 | — | 0480-tools-1.js |
| PV | 35283 | 23 | — | 0480-tools-1.js |
| PHYS | 35308 | 146 | — | 0480-tools-1.js |
| typedSig | 35456 | 8 | — | 0480-tools-1.js |
| sigRound | 35468 | 17 | — | 0480-tools-1.js |
| unitShow | 35486 | 1 | — | 0480-tools-1.js |
| supNum | 35487 | 1 | — | 0480-tools-1.js |
| unitDim | 35490 | 8 | — | 0480-tools-1.js |
| closedExpr | 35501 | 1 | — | 0480-tools-1.js |
| physValue | 35502 | 16 | — | 0480-tools-1.js |
| physParse | 35519 | 6 | — | 0480-tools-1.js |
| physAsk | 35538 | 1 | — | 0480-tools-1.js |
| physGate | 35540 | 25 | — | 0480-tools-1.js |
| physSolve | 35565 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 35617 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 35814 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 35815 | 1 | — | 0480-tools-1.js |
| prRng | 35818 | 5 | — | 0480-tools-1.js |
| prGcd | 35823 | 1 | — | 0480-tools-1.js |
| prQ | 35824 | 1 | — | 0480-tools-1.js |
| prQtext | 35825 | 1 | — | 0480-tools-1.js |
| prPoly | 35828 | 9 | — | 0480-tools-1.js |
| prMake | 35838 | 75 | — | 0480-tools-1.js |
| prSteps | 35914 | 1 | — | 0480-tools-1.js |
| prAsk | 35915 | 6 | — | 0480-tools-1.js |
| prAnswer | 35922 | 8 | — | 0480-tools-1.js |
| prParts | 35931 | 7 | — | 0480-tools-1.js |
| prJudge | 35939 | 23 | — | 0480-tools-1.js |
| prHint | 35963 | 11 | — | 0480-tools-1.js |
| prRedo | 35974 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 35975 | 1 | — | 0480-tools-1.js |
| prRedoDel | 35976 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 35980 | 2 | — | 0480-tools-1.js |
| prIsIT | 35982 | 1 | — | 0480-tools-1.js |
| prSub | 35983 | 1 | — | 0480-tools-1.js |
| prGroup4 | 35984 | 1 | — | 0480-tools-1.js |
| prMakeIT | 35985 | 76 | — | 0480-tools-1.js |
| prAskIT | 36061 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 36087 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 36099 | 18 | — | 0480-tools-1.js |
| prHintIT | 36118 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 36146 | 32 | — | 0480-tools-1.js |
| itGoName | 36294 | 6 | — | 0490-tools-2.js |
| itGo | 36300 | 4 | — | 0490-tools-2.js |
| itIndexInto | 36305 | 23 | — | 0490-tools-2.js |
| openITIndex | 36328 | 12 | — | 0490-tools-2.js |
| prPrintPage | 36342 | 13 | — | 0490-tools-2.js |
| prPrint | 36355 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 36365 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 36475 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 36559 | 1 | — | 0490-tools-2.js |
| cardOf | 36568 | 1 | — | 0490-tools-2.js |
| levelName | 36569 | 1 | — | 0490-tools-2.js |
| openLearn | 36570 | 31 | — | 0490-tools-2.js |
| cardGraph | 36602 | 37 | — | 0490-tools-2.js |
| cardExample | 36643 | 18 | — | 0490-tools-2.js |
| cardSection | 36661 | 1 | — | 0490-tools-2.js |
| symLearned | 36678 | 1 | — | 0490-tools-2.js |
| symDictInto | 36679 | 25 | — | 0490-tools-2.js |
| symExample | 36708 | 7 | — | 0490-tools-2.js |
| symSlider | 36716 | 28 | — | 0490-tools-2.js |
| openSymCard | 36745 | 25 | — | 0490-tools-2.js |
| openSymPractice | 36772 | 33 | — | 0490-tools-2.js |
| openCard | 36806 | 35 | — | 0490-tools-2.js |
| autoArgs | 36842 | 1 | — | 0490-tools-2.js |
| openAutoCard | 36843 | 27 | — | 0490-tools-2.js |
| keyWhere | 36874 | 8 | — | 0490-tools-2.js |
| howShown | 36882 | 1 | — | 0490-tools-2.js |
| howGo | 36883 | 1 | — | 0490-tools-2.js |
| howRow | 36884 | 9 | — | 0490-tools-2.js |
| cardForLine | 36894 | 24 | — | 0490-tools-2.js |
| cardKeys | 36919 | 1 | — | 0490-tools-2.js |
| cardHow | 36924 | 7 | — | 0490-tools-2.js |
| lsE | 36932 | 1 | — | 0490-tools-2.js |
| lsS | 36933 | 1 | — | 0490-tools-2.js |
| ownText | 36935 | 1 | — | 0490-tools-2.js |
| lessonFill | 36946 | 10 | — | 0490-tools-2.js |
| prHow | 36958 | 1 | — | 0490-tools-2.js |
| unitSheet | 36961 | 10 | — | 0490-tools-2.js |
| newestLine | 36974 | 1 | — | 0490-tools-2.js |
| openToolId | 36975 | 1 | — | 0490-tools-2.js |
| open3dTry | 36977 | 7 | — | 0490-tools-2.js |
| needLine | 36984 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 36985 | 36 | — | 0490-tools-2.js |
| openAppCard | 37021 | 9 | — | 0490-tools-2.js |
| ownFormulas | 37040 | 4 | — | 0490-tools-2.js |
| openAreaTool | 37045 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 37053 | 7 | — | 0490-tools-2.js |
| TYPED_FORMS | 37063 | 22 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 37097 | 8 | — | 0500-lists.js |
| openLists | 37105 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 37129 | 2 | — | 0510-result-actions.js |
| copyActs | 37131 | 1 | — | 0510-result-actions.js |
| valueSheet | 37132 | 6 | — | 0510-result-actions.js |
| resultSheet | 37146 | 11 | — | 0510-result-actions.js |
| shownToEngine | 37159 | 7 | — | 0510-result-actions.js |
| keepResult | 37174 | 8 | — | 0510-result-actions.js |
| keepResultLine | 37184 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| settingsSearch | 37365 | 24 | — | 0520-settings.js |
| openSettings | 37389 | 209 | S, lastSaved | 0520-settings.js |
| settingsChanged | 37598 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 37640 | 1 | — | 0520-settings.js |
| updateChips | 37641 | 12 | — | 0520-settings.js |
| fitBar | 37661 | 6 | — | 0520-settings.js |
| fitEntry | 37686 | 33 | — | 0520-settings.js |
| fieldInSight | 37721 | 6 | — | 0520-settings.js |
| setPrecisionNow | 37731 | 10 | — | 0520-settings.js |
| precisionOther | 37742 | 6 | — | 0520-settings.js |
| cycle | 37748 | 7 | — | 0520-settings.js |
| quickNow | 37759 | 1 | — | 0520-settings.js |
| quickSheet | 37760 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 37782 | 6 | — | 0520-settings.js |
| saveSettings | 37793 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 37811 | 5 | — | 0530-about.js |
| shareApp | 37817 | 6 | — | 0530-about.js |
| sendFeedback | 37825 | 9 | — | 0530-about.js |
| openAbout | 37834 | 53 | — | 0530-about.js |
| loadLicenses | 37888 | 10 | — | 0530-about.js |
| openLicenses | 37898 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 37927 | 1 | — | 0540-pro.js |
| proPrompt | 37933 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 37970 | 5 | — | 0540-pro.js |
| openTerms | 37978 | 1 | — | 0540-pro.js |
| cautionLine | 37984 | 4 | — | 0540-pro.js |
| joinSentences | 37989 | 4 | — | 0540-pro.js |
| PRO_FIXED | 37994 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 38006 | 1 | — | 0540-pro.js |
| PRO_LINE | 38008 | 24 | — | 0540-pro.js |
| PRO_INFO | 38033 | 32 | — | 0540-pro.js |
| proFeatures | 38069 | 7 | — | 0540-pro.js |
| proIco | 38099 | 6 | — | 0540-pro.js |
| freeFeatures | 38106 | 6 | — | 0540-pro.js |
| openPro | 38112 | 7 | — | 0540-pro.js |
| proStrip | 38123 | 18 | — | 0540-pro.js |
| fillPro | 38141 | 78 | — | 0540-pro.js |
| buyPro | 38219 | 4 | — | 0540-pro.js |
| restorePro | 38223 | 5 | — | 0540-pro.js |
| proChanged | 38229 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 38245 | 30 | — | 0550-export.js |
| plainNumber | 38280 | 4 | — | 0550-export.js |
| clearHistImport | 38292 | 4 | histImport | 0550-export.js |
| importHistory | 38296 | 6 | histImport | 0550-export.js |
| csvContext | 38317 | 6 | — | 0550-export.js |
| readContext | 38323 | 13 | — | 0550-export.js |
| mapSnapshot | 38336 | 1 | — | 0550-export.js |
| fitFormOk | 38341 | 1 | — | 0550-export.js |
| histArith | 38342 | 1 | — | 0550-export.js |
| histValueOk | 38343 | 1 | — | 0550-export.js |
| saysExact | 38346 | 1 | — | 0550-export.js |
| keptValueOk | 38347 | 1 | — | 0550-export.js |
| histDec | 38355 | 1 | — | 0550-export.js |
| histValueCell | 38374 | 1 | — | 0550-export.js |
| histSolFits | 38377 | 9 | — | 0550-export.js |
| histValueFits | 38389 | 21 | — | 0550-export.js |
| histToolFromFile | 38414 | 15 | — | 0550-export.js |
| exprForm | 38433 | 1 | — | 0550-export.js |
| histKeyExpr | 38434 | 1 | — | 0550-export.js |
| histFromComma | 38436 | 7 | — | 0550-export.js |
| histFromFile | 38447 | 6 | — | 0550-export.js |
| histExprFromFile | 38456 | 4 | — | 0550-export.js |
| histMinute | 38462 | 1 | — | 0550-export.js |
| histFileSame | 38475 | 23 | — | 0550-export.js |
| histAnswerKey | 38501 | 6 | — | 0550-export.js |
| histSameLine | 38510 | 2 | — | 0550-export.js |
| renumberRead | 38516 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 38531 | 6 | — | 0550-export.js |
| parseHistoryFile | 38538 | 102 | — | 0550-export.js |
| histCsvKey | 38666 | 1 | — | 0550-export.js |
| readHistoryFile | 38675 | 85 | histPinned | 0550-export.js |
| historyFileText | 38764 | 1 | — | 0550-export.js |
| exportHistory | 38767 | 18 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 38791 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 38796 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 38804 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 38814 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 38820 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 38829 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 38847 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 38877 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 38900 | 7 | — | 0560-quick-ways-into-the.js |
| saveText | 38912 | 11 | savingWhat | 0560-quick-ways-into-the.js |
| fileSaved | 38923 | 15 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 38964 | 7 | — | 0570-back-pause.js |
| resetKeys | 38975 | 5 | — | 0570-back-pause.js |
| resetSheet | 38980 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 39005 | 12 | — | 0570-back-pause.js |
| undoReady | 39019 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 39023 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 39025 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 39028 | 7 | — | 0570-back-pause.js |
| resetAll | 39035 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 39065 | 5 | — | 0570-back-pause.js |
| putBackDefs | 39074 | 23 | — | 0570-back-pause.js |
| defsOf | 39097 | 1 | — | 0570-back-pause.js |
| namesGone | 39099 | 10 | — | 0570-back-pause.js |
| putBackLater | 39112 | 7 | — | 0570-back-pause.js |
| lostSheet | 39121 | 10 | — | 0570-back-pause.js |
| resetUndo | 39131 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 39192 | 7 | — | 0570-back-pause.js |
| backupPartOf | 39201 | 4 | — | 0570-back-pause.js |
| plainObj | 39205 | 1 | — | 0570-back-pause.js |
| keptInner | 39207 | 1 | — | 0570-back-pause.js |
| nameOk | 39209 | 1 | — | 0570-back-pause.js |
| textOk | 39210 | 1 | — | 0570-back-pause.js |
| defVarOk | 39211 | 1 | — | 0570-back-pause.js |
| defFuncOk | 39212 | 1 | — | 0570-back-pause.js |
| symIdsOk | 39215 | 2 | — | 0570-back-pause.js |
| backupValue | 39218 | 57 | — | 0570-back-pause.js |
| backupCheck | 39278 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 39327 | 4 | — | 0570-back-pause.js |
| utf8Size | 39352 | 10 | — | 0570-back-pause.js |
| megabytes | 39362 | 1 | — | 0570-back-pause.js |
| groupedInt | 39363 | 1 | — | 0570-back-pause.js |
| backupOver | 39365 | 35 | — | 0570-back-pause.js |
| backupData | 39401 | 24 | — | 0570-back-pause.js |
| backupExport | 39425 | 31 | — | 0570-back-pause.js |
| backupSaved | 39457 | 12 | — | 0570-back-pause.js |
| backupImportPick | 39471 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 39489 | 13 | — | 0570-back-pause.js |
| backupArrived | 39503 | 7 | — | 0570-back-pause.js |
| backupSheet | 39511 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 39541 | 1 | — | 0570-back-pause.js |
| defineEach | 39543 | 13 | — | 0570-back-pause.js |
| backupApply | 39556 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 39607 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 39608 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 39641 | 3 | — | 0580-boot.js |
| activeSkin | 39644 | 1 | — | 0580-boot.js |
| skinFace | 39646 | 6 | — | 0580-boot.js |
| openSettingAt | 39653 | 8 | — | 0580-boot.js |
| openThemes | 39662 | 5 | — | 0580-boot.js |
| closeSkinTip | 39672 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 39673 | 21 | skinTip | 0580-boot.js |
| tellBars | 39697 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 39707 | 7 | — | 0580-boot.js |
| addKeyHint | 39715 | 4 | — | 0580-boot.js |
| syncKeyHints | 39719 | 6 | — | 0580-boot.js |
| fitKeyHints | 39727 | 13 | — | 0580-boot.js |
| applyTheme | 39741 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 39772 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 39797 | 18 | — | 0580-boot.js |
| chooseLanguage | 39818 | 5 | — | 0580-boot.js |
| langAutoLabel | 39824 | 5 | — | 0580-boot.js |
| langAutoNote | 39829 | 1 | — | 0580-boot.js |
| setLanguage | 39830 | 27 | — | 0580-boot.js |
| laterScript | 39886 | 23 | — | 0580-boot.js |
| holdTaps | 39911 | 18 | — | 0580-boot.js |
| readKatex | 39930 | 19 | — | 0580-boot.js |
| wordsMoved | 39953 | 7 | — | 0580-boot.js |
| afterStart | 39960 | 1 | — | 0580-boot.js |
| boot | 39961 | 38 | — | 0580-boot.js |
| startEngine | 40001 | 1 | engineTry | 0580-boot.js |
| tryEngine | 40003 | 47 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
| bootInTwo | 40050 | 7 | — | 0580-boot.js |
