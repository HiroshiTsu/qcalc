# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 40,082、ページの関数の一番上の関数 1,843、共有の変数（let）119。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 25154 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 33531 | 752 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 32526 | 708 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 26589 | 534 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5930 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 34456 | 260 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| modelOverlay | 24898 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 28044 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 30272 | 239 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 15178 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 37388 | 209 | settings | 0520-settings.js |
| curveSolidShape | 18604 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 27259 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23983 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9926 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 21287 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 35616 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22976 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 22059 | 172 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18827 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 12548 | 161 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| liquidMesh | 23775 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 32119 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 28485 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 19391 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 35307 | 146 | tools | 0480-tools-1.js |
| revShells | 18083 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 18347 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5228 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15898 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12718 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| editTarget | 2862 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| histPinned | 1906 | 7 | 9 | addToolLine, commitWork, keepResultLine, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| histNo | 1727 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11751 | 39 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1913 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2423 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 28666 | 5 | 3 | autoUpdateRates, openRates, tryEngine |
| olderLeft | 9052 | 4 | 3 | commitWork, drawOlder, renderHistory |
| selLast | 28805 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 32398 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1910 | 63 | 2 | keepLine, releaseKept |
| histSel | 1887 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1915 | 8 | 2 | liveCell, liveCellOff |
| page | 2191 | 8 | 2 | setPage, settingsChanged |
| sugData | 13909 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1889 | 5 | 2 | memAdd, memOp |
| backupTip | 39605 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1887 | 4 | 2 | closeNews, showNews |
| fromBand | 1916 | 4 | 2 | hideFromBand, showFromBand |
| committing | 5852 | 4 | 2 | commit, commitWork |
| stopping | 5852 | 4 | 2 | commit, commitWork |
| ansLater | 584 | 3 | 2 | ansAgain, ansBack |
| skinTip | 39670 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 352 | 2 | 2 | hideToast, toast |
| liveComposing | 1915 | 2 | 2 | liveCell, liveCellOff |
| refitT | 917 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 1003 | 1 | 2 | openSettings, saveSettings |
| previewAgain | 3672 | 1 | 2 | runPreview, stopPreview |
| commitWaiting | 5852 | 1 | 2 | commitWork, tryEngine |
| nextOpts | 13230 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13909 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 38288 | 1 | 2 | clearHistImport, importHistory |
| savingWhat | 38910 | 1 | 2 | fileSaved, saveText |
| S | 966 | 80 | 1 | openSettings |
| NF | 1035 | 46 | 1 | applyNumFmt |
| commaMode | 1035 | 32 | 1 | applyNumFmt |
| engineReady | 3672 | 13 | 1 | tryEngine |
| ansNos | 1745 | 10 | 1 | setAnsNos |
| PRO | 1285 | 6 | 1 | proChanged |
| dualKeys | 2423 | 6 | 1 | applyDualKeys |
| rpnKeys | 2378 | 5 | 1 | buildKeypad |
| digitsSeen | 29681 | 4 | 1 | digitsMark |
| histQuery | 1887 | 3 | 1 | closeHistSearch |
| histReveal | 1919 | 3 | 1 | revealHistLine |
| histTouching | 1929 | 3 | 1 | histTouchEnd |
| pinch | 2040 | 3 | 1 | bindPinch |
| engineName | 37800 | 3 | 1 | tryEngine |
| ansFromPage | 594 | 2 | 1 | setAnsFromPage |
| progEl | 2537 | 2 | 1 | progBand |
| rpnEl | 2737 | 2 | 1 | rpnPaint |
| previewTimer | 3672 | 2 | 1 | exprChanged |
| busyTimer | 5852 | 2 | 1 | commitWork |
| flashTimer | 6223 | 2 | 1 | flashRecorded |
| iRad | 16313 | 2 | 1 | computeCurveSolid |
| engineError | 37800 | 2 | 1 | tryEngine |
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
| sideDraw | 11668 | 48 | — | 0145-sideways-mark.js |
| sideSoon | 11716 | 1 | — | 0145-sideways-mark.js |
| sideFind | 11719 | 15 | — | 0145-sideways-mark.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11772 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11779 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11780 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11792 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11793 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11794 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11795 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11801 | 29 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11830 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11842 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11851 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11867 | 47 | — | 0150-a-line-of-the.js |
| liveCell | 11921 | 40 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11962 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11971 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11980 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11989 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11999 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 12015 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 12023 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 12029 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 12045 | 1 | — | 0150-a-line-of-the.js |
| endHistEdit | 12049 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 12061 | 1 | — | 0150-a-line-of-the.js |
| escRe | 12062 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 12064 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 12067 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 12073 | 12 | — | 0150-a-line-of-the.js |
| mayHide | 12089 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 12090 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 12092 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 12099 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 12120 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 12131 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 12142 | 19 | — | 0150-a-line-of-the.js |
| ownAns | 12165 | 9 | — | 0150-a-line-of-the.js |
| heldFor | 12175 | 6 | — | 0150-a-line-of-the.js |
| memValue | 12185 | 6 | — | 0150-a-line-of-the.js |
| memPut | 12192 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 12200 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 12201 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 12250 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 12254 | 12 | — | 0150-a-line-of-the.js |
| recalcNamed | 12266 | 45 | — | 0150-a-line-of-the.js |
| spreadAsked | 12320 | 7 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 12332 | 14 | — | 0150-a-line-of-the.js |
| defAbove | 12350 | 1 | — | 0150-a-line-of-the.js |
| namesOf | 12351 | 1 | — | 0150-a-line-of-the.js |
| usedInDef | 12352 | 1 | — | 0150-a-line-of-the.js |
| namesPast | 12352 | 1 | — | 0150-a-line-of-the.js |
| nameGone | 12352 | 1 | — | 0150-a-line-of-the.js |
| ownNames | 12356 | 11 | — | 0150-a-line-of-the.js |
| staleNote | 12367 | 1 | — | 0150-a-line-of-the.js |
| goneMessage | 12368 | 1 | — | 0150-a-line-of-the.js |
| giveLine | 12374 | 16 | — | 0150-a-line-of-the.js |
| giveNames | 12391 | 6 | — | 0150-a-line-of-the.js |
| namesBack | 12398 | 7 | — | 0150-a-line-of-the.js |
| editDependents | 12409 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 12417 | 25 | — | 0150-a-line-of-the.js |
| isAnsNow | 12445 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 12447 | 14 | — | 0150-a-line-of-the.js |
| redrawEntries | 12461 | 11 | — | 0150-a-line-of-the.js |
| revealHistLine | 12476 | 32 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12509 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12523 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12530 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12531 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12543 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12548 | 161 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12710 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12720 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12738 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12747 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12768 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12774 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12795 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12801 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12811 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12826 | 25 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12859 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12864 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12903 | 12 | — | 0150-a-line-of-the.js |
| sheetName | 12931 | 4 | — | 0150-a-line-of-the.js |
| layers | 12935 | 17 | — | 0150-a-line-of-the.js |
| panel | 12954 | 40 | — | 0150-a-line-of-the.js |
| pinAnswer | 13000 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 13075 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 13106 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 13123 | 50 | — | 0150-a-line-of-the.js |
| openRates | 13174 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 13204 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 13231 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 13236 | 14 | — | 0160-examples.js |
| runStarter | 13250 | 6 | nextOpts | 0160-examples.js |
| inRadians | 13260 | 1 | — | 0160-examples.js |
| useExample | 13402 | 4 | — | 0160-examples.js |
| openExamples | 13406 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 13442 | 8 | — | 0170-catalogs.js |
| readCatalog | 13457 | 33 | — | 0170-catalogs.js |
| addPrefixed | 13523 | 8 | — | 0170-catalogs.js |
| addCurrencies | 13531 | 7 | — | 0170-catalogs.js |
| catName | 13579 | 1 | — | 0170-catalogs.js |
| openCatalog | 13749 | 67 | — | 0170-catalogs.js |
| localName | 13821 | 8 | — | 0170-catalogs.js |
| catalogRow | 13829 | 39 | — | 0170-catalogs.js |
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
| updateSuggest | 14334 | 18 | — | 0170-catalogs.js |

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
| autoView | 15621 | 50 | — | 0190-sliders.js |
| ctlRoom | 15672 | 4 | — | 0190-sliders.js |
| withoutRoom | 15677 | 5 | — | 0190-sliders.js |
| gifRoom | 15683 | 5 | — | 0190-sliders.js |
| niceStep | 15688 | 6 | — | 0190-sliders.js |
| fmt | 15695 | 7 | — | 0190-sliders.js |
| gridValues | 15704 | 8 | — | 0190-sliders.js |
| viewOk | 15713 | 4 | — | 0190-sliders.js |
| draw | 15717 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15828 | 27 | — | 0190-sliders.js |
| shortValue | 15857 | 10 | — | 0190-sliders.js |
| zoom | 15867 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15898 | 134 | — | 0190-sliders.js |
| showPoint | 16032 | 22 | — | 0190-sliders.js |
| setItems | 16055 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 16087 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 16135 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 16136 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 16141 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 16160 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 16164 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 16165 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 16180 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 16209 | 10 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 16223 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 16248 | 53 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 16311 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 16316 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 16317 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 16319 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 16323 | 10 | — | 0210-integrals-for-lengths-areas.js |
| arcText | 16335 | 13 | — | 0210-integrals-for-lengths-areas.js |
| symText | 16349 | 5 | — | 0210-integrals-for-lengths-areas.js |
| surfaceText | 16355 | 4 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 16364 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 16390 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 16408 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 16432 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 16444 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 16453 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 16456 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 16458 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 16466 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 16486 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 16509 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 16517 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 16519 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 16533 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 16559 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 16561 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 16567 | 15 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16589 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16591 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16611 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16634 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16640 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16648 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16670 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16701 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16707 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16717 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16749 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16769 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16771 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16781 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16799 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16807 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16816 | 27 | — | 0220-only-where-the-functions.js |
| intersectParts | 16846 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16858 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16871 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16873 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16878 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16884 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16885 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16887 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16888 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16895 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16905 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16913 | 51 | — | 0220-only-where-the-functions.js |
| cuspsOf | 16965 | 19 | — | 0220-only-where-the-functions.js |
| arcByValues | 16986 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16991 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16999 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 17014 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 17046 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 17115 | 65 | — | 0230-area.js |
| syncAreaBox | 17181 | 8 | — | 0230-area.js |
| setAreaOpen | 17191 | 11 | — | 0230-area.js |
| revToggled | 17204 | 11 | — | 0230-area.js |
| revFailed | 17223 | 6 | — | 0230-area.js |
| revLit | 17229 | 1 | — | 0230-area.js |
| revTo3d | 17230 | 25 | — | 0230-area.js |
| revHint | 17257 | 13 | — | 0230-area.js |
| revReady | 17272 | 7 | — | 0230-area.js |
| buildShapes | 17283 | 27 | — | 0230-area.js |
| buildShapes2d | 17310 | 1 | — | 0230-area.js |
| drawShape2d | 17313 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 17325 | 23 | — | 0230-area.js |
| areaG | 17348 | 1 | — | 0230-area.js |
| areaTyped | 17352 | 1 | — | 0230-area.js |
| areaPairChanged | 17353 | 69 | — | 0230-area.js |
| areaEdgeMoved | 17425 | 16 | — | 0230-area.js |
| findCrossings | 17445 | 52 | — | 0230-area.js |
| crossingsOver | 17500 | 12 | — | 0230-area.js |
| short | 17513 | 1 | — | 0230-area.js |
| splitRoots | 17515 | 8 | — | 0230-area.js |
| computeArea | 17526 | 12 | — | 0230-area.js |
| areaNotDrawn | 17539 | 10 | — | 0230-area.js |
| areaKey | 17550 | 4 | — | 0230-area.js |
| showAreaMode | 17554 | 7 | — | 0230-area.js |
| setAreaMode | 17561 | 11 | — | 0230-area.js |
| revealArea | 17573 | 9 | — | 0230-area.js |
| computeAreaOnly | 17583 | 95 | — | 0230-area.js |
| seriesY | 17680 | 11 | — | 0230-area.js |
| drawArea | 17691 | 88 | — | 0230-area.js |
| fmtK | 17780 | 5 | — | 0230-area.js |
| revState | 17786 | 4 | — | 0230-area.js |
| revUndoable | 17790 | 12 | — | 0230-area.js |
| revRestore | 17802 | 7 | — | 0230-area.js |
| revOpen | 17810 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17829 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17830 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17832 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17837 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17849 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17852 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17865 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17880 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17929 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17936 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17943 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17954 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17977 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17998 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 18012 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 18022 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 18026 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 18081 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 18083 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 18229 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 18256 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 18347 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 18493 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 18525 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 18538 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 18554 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 18555 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 18557 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 18569 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 18582 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 18589 | 4 | — | 0240-solids-of-revolution.js |
| radText | 18593 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18604 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18810 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18827 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18993 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 19011 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 19014 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 19038 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 19058 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 19065 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 19090 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 19103 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 19169 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 19282 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 19317 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 19330 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 19360 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 19382 | 1 | — | 0260-volume.js |
| shapeTo3d | 19384 | 7 | — | 0260-volume.js |
| buildVolume3d | 19391 | 146 | — | 0260-volume.js |
| volumeAuto | 19539 | 10 | — | 0260-volume.js |
| volumeAndSurface | 19551 | 7 | — | 0260-volume.js |
| drawSphere | 19560 | 26 | — | 0260-volume.js |
| clearVolume | 19587 | 8 | — | 0260-volume.js |
| setVolumeShade | 19597 | 15 | — | 0260-volume.js |
| solidNow | 19620 | 7 | — | 0260-volume.js |
| showSolidValues | 19627 | 17 | — | 0260-volume.js |
| solidRefresh | 19645 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19650 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19657 | 30 | — | 0260-volume.js |
| volumeSetup | 19688 | 10 | — | 0260-volume.js |
| realRegion | 19708 | 10 | — | 0260-volume.js |
| findRealRegion | 19718 | 58 | — | 0260-volume.js |
| signChanges | 19777 | 9 | — | 0260-volume.js |
| polar | 19786 | 1 | — | 0260-volume.js |
| regionExpr | 19789 | 6 | — | 0260-volume.js |
| regionNumeric | 19797 | 10 | — | 0260-volume.js |
| regionDigits | 19808 | 1 | — | 0260-volume.js |
| regionExact | 19814 | 1 | — | 0260-volume.js |
| regionIntegral | 19817 | 8 | — | 0260-volume.js |
| aboutValue | 19826 | 1 | — | 0260-volume.js |
| computeVolume | 19829 | 32 | — | 0260-volume.js |
| encOffer | 19864 | 9 | — | 0260-volume.js |
| computeSurface | 19875 | 71 | — | 0260-volume.js |
| encD | 19969 | 1 | — | 0260-volume.js |
| encGrid | 19971 | 5 | — | 0260-volume.js |
| encParts | 19977 | 22 | — | 0260-volume.js |
| encEdge | 20001 | 14 | — | 0260-volume.js |
| nearSimples | 20016 | 12 | — | 0260-volume.js |
| nearSimple | 20028 | 1 | — | 0260-volume.js |
| shiftSq | 20030 | 1 | — | 0260-volume.js |
| encValues | 20032 | 1 | — | 0260-volume.js |
| encRound | 20034 | 39 | — | 0260-volume.js |
| encRect | 20075 | 33 | — | 0260-volume.js |
| encSum | 20110 | 28 | — | 0260-volume.js |
| encNumeric | 20140 | 6 | — | 0260-volume.js |
| encText | 20147 | 12 | — | 0260-volume.js |
| encExpr | 20161 | 13 | — | 0260-volume.js |
| encIntegral | 20176 | 20 | — | 0260-volume.js |
| encRegion | 20199 | 34 | — | 0260-volume.js |
| computeEnclosed | 20234 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 20324 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 20325 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 20338 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 20350 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 20371 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 20373 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 20473 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 20546 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 20563 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 20563 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 20565 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 20573 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 20588 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 20596 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20602 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20637 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20647 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20659 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20743 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20749 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20758 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20837 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20839 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20848 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20873 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20904 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20970 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20990 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 21003 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 21014 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 21015 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 21021 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 21079 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 21080 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 21080 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 21081 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 21082 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 21083 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 21084 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 21121 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 21135 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 21136 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 21142 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 21166 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 21175 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 21210 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 21217 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 21220 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 21227 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 21245 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 21252 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 21280 | 6 | — | 0290-3d-plot-1.js |
| hexRgb | 21286 | 1 | — | 0290-3d-plot-1.js |
| build3d | 21287 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 21477 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 21490 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 21540 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 21548 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 21564 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21598 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21616 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21617 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21624 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21630 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21642 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21647 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21662 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21681 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21702 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21752 | 10 | — | 0290-3d-plot-1.js |
| labText | 21763 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21766 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21767 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21778 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21793 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21798 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21817 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21832 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21861 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21863 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21865 | 1 | — | 0290-3d-plot-1.js |
| digits | 21867 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21877 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21881 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21888 | 29 | — | 0290-3d-plot-1.js |
| digText | 21918 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21927 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21929 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21931 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21935 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21947 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 22027 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 22036 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 22052 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 22059 | 172 | — | 0290-3d-plot-1.js |
| legend3d | 22234 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 22261 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 22290 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 22311 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 22323 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 22336 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 22349 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 22407 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 22410 | 12 | — | 0290-3d-plot-1.js |
| specRims | 22439 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 22517 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 22548 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 22589 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22634 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22641 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22647 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22656 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22661 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22667 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22668 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22669 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22673 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22674 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22675 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22683 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22735 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22759 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22816 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22846 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22879 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22903 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22910 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22969 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22976 | 177 | — | 0300-3d-plot-2.js |
| matLook | 23187 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 23206 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 23249 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 23252 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 23253 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 23255 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 23259 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 23265 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 23380 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 23429 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 23449 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 23584 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23597 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23654 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23775 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23940 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23983 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 24184 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 24205 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 24207 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 24218 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 24237 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 24268 | 1 | — | 0310-3d-plot-3.js |
| pp | 24270 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 24273 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 24280 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 24290 | 5 | — | 0310-3d-plot-3.js |
| earClip | 24297 | 32 | — | 0310-3d-plot-3.js |
| revolve | 24335 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 24375 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 24383 | 5 | — | 0310-3d-plot-3.js |
| extrude | 24390 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 24420 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 24422 | 5 | — | 0310-3d-plot-3.js |
| headPts | 24429 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 24446 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 24460 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 24535 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24650 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24720 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24749 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24802 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24827 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24886 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24898 | 251 | — | 0310-3d-plot-3.js |
| modelData | 25150 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 25154 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25941 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25954 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25975 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 26006 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 26226 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 26227 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 26229 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 26238 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 26239 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 26243 | 6 | — | 0330-shapes-area-length-volume.js |
| headVolume | 26251 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 26252 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 26258 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 26269 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 26270 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 26283 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 26316 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 26330 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 26350 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 26373 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 26397 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 26417 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 26434 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 26439 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 26445 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 26459 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 26460 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 26485 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 26511 | 11 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 26525 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 26549 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 26562 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 26589 | 534 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 27133 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 27139 | 1 | — | 0340-solid-from-a-profile.js |
| pfRises | 27143 | 1 | — | 0340-solid-from-a-profile.js |
| pfDec | 27144 | 1 | — | 0340-solid-from-a-profile.js |
| pfFrom | 27145 | 5 | — | 0340-solid-from-a-profile.js |
| pfPoints | 27151 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 27170 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 27228 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 27232 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 27238 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 27246 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 27259 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 27464 | 50 | sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 27521 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 27524 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 27527 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 27528 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 27529 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 27555 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 27562 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 27574 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 27583 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 27603 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27626 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27632 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27636 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27655 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27693 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27737 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27771 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27773 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27774 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27780 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27782 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27794 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27807 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27819 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27830 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27849 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27862 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27884 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27891 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27903 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27908 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27953 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27981 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27996 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 28044 | 247 | — | 0370-volume-from-measured-values.js |
| showSphere | 28292 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 28317 | 14 | — | 0380-user-definitions.js |
| noteNames | 28332 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 28351 | 8 | — | 0380-user-definitions.js |
| noArgument | 28360 | 1 | — | 0380-user-definitions.js |
| savedForm | 28362 | 5 | — | 0380-user-definitions.js |
| defineAgain | 28367 | 30 | — | 0380-user-definitions.js |
| renameDef | 28401 | 9 | — | 0380-user-definitions.js |
| keepSaved | 28412 | 5 | — | 0380-user-definitions.js |
| defsNow | 28462 | 4 | — | 0380-user-definitions.js |
| definitionBack | 28468 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 28484 | 1 | — | 0380-user-definitions.js |
| openDefs | 28485 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 28640 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 28648 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 28667 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28702 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28713 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28714 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 28726 | 6 | — | 0400-history-search-selection.js |
| closeHistSearch | 28733 | 7 | histQuery | 0400-history-search-selection.js |
| filterSoon | 28742 | 4 | — | 0400-history-search-selection.js |
| filterHistory | 28746 | 27 | — | 0400-history-search-selection.js |
| fitSelBar | 28794 | 9 | — | 0400-history-search-selection.js |
| openHistSelect | 28806 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28827 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28839 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28852 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28865 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28866 | 31 | — | 0400-history-search-selection.js |
| selKey | 28902 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28903 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28927 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28952 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28960 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28989 | 6 | — | 0400-history-search-selection.js |
| sameUnit | 28996 | 12 | — | 0400-history-search-selection.js |
| numbersOf | 29010 | 15 | — | 0400-history-search-selection.js |
| putSum | 29026 | 35 | — | 0400-history-search-selection.js |
| selMore | 29061 | 37 | — | 0400-history-search-selection.js |
| numbersTo | 29099 | 5 | — | 0400-history-search-selection.js |
| copySelected | 29104 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 29116 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 29117 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 29133 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 29142 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 29179 | 12 | — | 0410-memory-keys.js |
| memDecimal | 29193 | 7 | — | 0410-memory-keys.js |
| showMemory | 29200 | 12 | — | 0410-memory-keys.js |
| memOp | 29218 | 19 | memory | 0410-memory-keys.js |
| unitNow | 29238 | 1 | — | 0410-memory-keys.js |
| memRecall | 29247 | 3 | — | 0410-memory-keys.js |
| memAdd | 29252 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_251 | 29326 | 5 | — | 0420-what-is-new.js |
| NEWS_25 | 29331 | 13 | — | 0420-what-is-new.js |
| NEWS_24 | 29346 | 17 | — | 0420-what-is-new.js |
| NEWS_231 | 29364 | 15 | — | 0420-what-is-new.js |
| NEWS_23 | 29379 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 29396 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 29401 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 29418 | 9 | — | 0420-what-is-new.js |
| newsOlder | 29428 | 5 | — | 0420-what-is-new.js |
| CARDS | 29435 | 10 | — | 0420-what-is-new.js |
| tryTextbook | 29446 | 5 | — | 0420-what-is-new.js |
| closeNews | 29453 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 29454 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 29498 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 29521 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 29522 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 29525 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 29536 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 29538 | 4 | — | 0430-display-digits-per-screen.js |
| deviceRegion | 29566 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 29572 | 7 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 29580 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 29585 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 29594 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 29644 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 29646 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 29662 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 29672 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 29682 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 29690 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 29692 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 29713 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 29735 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 29753 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 29762 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 29779 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 29782 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 29788 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 29797 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 29807 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 29818 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29843 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29847 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29854 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29875 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29876 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29890 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29896 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29902 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29917 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 30021 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 30028 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 30056 | 4 | — | 0440-everyday-calculations.js |
| readBox | 30062 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 30071 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 30078 | 4 | — | 0440-everyday-calculations.js |
| monthsOf | 30085 | 1 | — | 0440-everyday-calculations.js |
| decOf | 30091 | 3 | — | 0440-everyday-calculations.js |
| decShown | 30096 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 30101 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 30102 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 30103 | 7 | — | 0440-everyday-calculations.js |
| numBox | 30112 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 30117 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 30128 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 30135 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 30159 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 30162 | 12 | — | 0440-everyday-calculations.js |
| notNumber | 30176 | 1 | — | 0440-everyday-calculations.js |
| oddBox | 30177 | 4 | — | 0440-everyday-calculations.js |
| toolSaved | 30186 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 30217 | 1 | — | 0440-everyday-calculations.js |
| taxRates | 30227 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 30232 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 30235 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 30238 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 30242 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 30253 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 30272 | 239 | — | 0440-everyday-calculations.js |
| showTable | 30513 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 30530 | 1 | — | 0440-everyday-calculations.js |
| csvText | 30532 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 30540 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 30544 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 30551 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 30560 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 30567 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 30574 | 14 | — | 0440-everyday-calculations.js |
| ROUNDING | 30597 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 30598 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 30602 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 30614 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 30628 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 30690 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 30723 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 30810 | 13 | — | 0440-everyday-calculations.js |
| moneyExamples | 30827 | 4 | — | 0440-everyday-calculations.js |
| amountSaid | 30832 | 6 | — | 0440-everyday-calculations.js |
| openSplitTool | 30838 | 33 | — | 0440-everyday-calculations.js |
| fxOf | 30876 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 30878 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30880 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30883 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30890 | 1 | — | 0440-everyday-calculations.js |
| grown | 30893 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30895 | 77 | — | 0440-everyday-calculations.js |
| yearLabel | 30975 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30977 | 34 | — | 0440-everyday-calculations.js |
| investLine | 31017 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 31024 | 1 | — | 0445-everyday-calculations-2.js |
| money | 31026 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 31027 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 31029 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 31029 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 31031 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 31033 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 31036 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 31040 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 31040 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 31042 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 31043 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 31044 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 31046 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 31048 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 31061 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 31065 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 31066 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 31070 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 31129 | 12 | — | 0445-everyday-calculations-2.js |
| buyLines | 31141 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 31151 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 31249 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 31323 | 49 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 31374 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 31451 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 31495 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 31505 | 58 | — | 0445-everyday-calculations-2.js |
| eraOf | 31567 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 31574 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 31576 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 31596 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 31597 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 31598 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 31600 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 31603 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 31604 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 31650 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 31665 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 31669 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 31675 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 31681 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 31728 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 31744 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 31746 | 5 | — | 0460-statistics-1.js |
| statNum | 31752 | 12 | — | 0460-statistics-1.js |
| statNumAll | 31767 | 5 | — | 0460-statistics-1.js |
| statVal | 31776 | 4 | — | 0460-statistics-1.js |
| statPlain | 31788 | 3 | — | 0460-statistics-1.js |
| statTextTo | 31799 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 31811 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 31823 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 31836 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 31843 | 4 | — | 0460-statistics-1.js |
| statMedian | 31853 | 1 | — | 0460-statistics-1.js |
| statSum | 31857 | 5 | — | 0460-statistics-1.js |
| statDevs | 31864 | 4 | — | 0460-statistics-1.js |
| statOne | 31869 | 17 | — | 0460-statistics-1.js |
| allSame | 31889 | 1 | — | 0460-statistics-1.js |
| statLine | 31892 | 17 | — | 0460-statistics-1.js |
| statR2 | 31912 | 9 | — | 0460-statistics-1.js |
| statModels | 31922 | 112 | — | 0460-statistics-1.js |
| NOTE_EX | 32047 | 5 | — | 0460-statistics-1.js |
| noteAmount | 32061 | 1 | — | 0460-statistics-1.js |
| notePut | 32062 | 1 | — | 0460-statistics-1.js |
| noteSum | 32063 | 1 | — | 0460-statistics-1.js |
| cellPut | 32066 | 1 | — | 0460-statistics-1.js |
| cellSum | 32067 | 1 | — | 0460-statistics-1.js |
| noteExpand | 32068 | 21 | — | 0460-statistics-1.js |
| slipKey | 32117 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 32119 | 155 | — | 0460-statistics-1.js |
| importDecode | 32291 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 32309 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 32330 | 7 | — | 0460-statistics-1.js |
| importParse | 32338 | 33 | — | 0460-statistics-1.js |
| importFailText | 32371 | 12 | — | 0460-statistics-1.js |
| messageSheet | 32385 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 32400 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 32476 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 32500 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 32506 | 2 | — | 0460-statistics-1.js |
| noteWord | 32510 | 1 | — | 0460-statistics-1.js |
| noteUses | 32512 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 32526 | 708 | statImport | 0460-statistics-1.js |
| statLgamma | 33239 | 9 | — | 0470-statistics-2.js |
| DISTS | 33249 | 7 | — | 0470-statistics-2.js |
| distCheck | 33258 | 7 | — | 0470-statistics-2.js |
| distPdf | 33266 | 14 | — | 0470-statistics-2.js |
| distMoments | 33301 | 7 | — | 0470-statistics-2.js |
| distRange | 33308 | 8 | — | 0470-statistics-2.js |
| distExpr | 33322 | 14 | — | 0470-statistics-2.js |
| chisqQuantile | 33337 | 12 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 33357 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 33400 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 33428 | 15 | — | 0470-statistics-2.js |
| niceTicks | 33444 | 8 | — | 0470-statistics-2.js |
| tickNum | 33452 | 1 | — | 0470-statistics-2.js |
| binStep | 33456 | 10 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 33467 | 1 | — | 0470-statistics-2.js |
| fitLocked | 33469 | 1 | — | 0470-statistics-2.js |
| statsNow | 33475 | 1 | — | 0470-statistics-2.js |
| statsWith | 33482 | 7 | — | 0470-statistics-2.js |
| statOneDec | 33494 | 20 | — | 0470-statistics-2.js |
| statSqrt | 33517 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 33531 | 752 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 34287 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 34293 | 5 | — | 0470-statistics-2.js |
| unitKind | 34311 | 1 | — | 0470-statistics-2.js |
| convUnits | 34314 | 1 | — | 0470-statistics-2.js |
| unitShort | 34316 | 1 | — | 0470-statistics-2.js |
| unitName | 34318 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 34320 | 1 | — | 0470-statistics-2.js |
| unitKindName | 34321 | 1 | — | 0470-statistics-2.js |
| unitGroup | 34323 | 1 | — | 0470-statistics-2.js |
| unitBeside | 34325 | 4 | — | 0470-statistics-2.js |
| plainText | 34335 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 34337 | 6 | — | 0470-statistics-2.js |
| currencySign | 34344 | 6 | — | 0470-statistics-2.js |
| currencyOtherSigns | 34351 | 5 | — | 0470-statistics-2.js |
| unitFlag | 34357 | 1 | — | 0470-statistics-2.js |
| usualUnits | 34359 | 2 | — | 0470-statistics-2.js |
| lastUnits | 34362 | 1 | — | 0470-statistics-2.js |
| unitParts | 34364 | 13 | — | 0470-statistics-2.js |
| unitWords | 34378 | 1 | — | 0470-statistics-2.js |
| unitFind | 34380 | 21 | — | 0470-statistics-2.js |
| pickUnit | 34402 | 33 | — | 0470-statistics-2.js |
| openConverter | 34437 | 5 | — | 0470-statistics-2.js |
| convertPane | 34449 | 6 | — | 0470-statistics-2.js |
| buildConverter | 34456 | 260 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolMatches | 34920 | 7 | — | 0480-tools-1.js |
| toolTexts | 34932 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 34945 | 1 | — | 0480-tools-1.js |
| loadIT0 | 34954 | 4 | — | 0480-tools-1.js |
| toolMoment | 34963 | 1 | — | 0480-tools-1.js |
| toolCopy | 34964 | 1 | — | 0480-tools-1.js |
| toolKeep | 34965 | 1 | — | 0480-tools-1.js |
| toolMemo | 34967 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 34968 | 1 | — | 0480-tools-1.js |
| itApi | 34969 | 8 | — | 0480-tools-1.js |
| loadCAD | 34978 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 34984 | 4 | — | 0480-tools-1.js |
| cadApi | 34988 | 12 | — | 0480-tools-1.js |
| openCAD | 35000 | 4 | — | 0480-tools-1.js |
| pickCad | 35006 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 35031 | 8 | — | 0480-tools-1.js |
| cadArrived | 35039 | 26 | — | 0480-tools-1.js |
| loadAR | 35066 | 1 | — | 0480-tools-1.js |
| loadAR0 | 35069 | 4 | — | 0480-tools-1.js |
| arApi | 35075 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 35082 | 3 | — | 0480-tools-1.js |
| loadTech | 35088 | 4 | — | 0480-tools-1.js |
| jsonOf | 35092 | 1 | — | 0480-tools-1.js |
| techApi | 35093 | 23 | — | 0480-tools-1.js |
| openTech | 35116 | 3 | — | 0480-tools-1.js |
| openToolLine | 35120 | 1 | — | 0480-tools-1.js |
| itKindOf | 35125 | 17 | — | 0480-tools-1.js |
| itWork | 35142 | 4 | — | 0480-tools-1.js |
| itPreview | 35147 | 8 | — | 0480-tools-1.js |
| itCommit | 35156 | 13 | — | 0480-tools-1.js |
| updateItBand | 35172 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 35188 | 3 | — | 0480-tools-1.js |
| useTool | 35191 | 12 | — | 0480-tools-1.js |
| toolRow | 35203 | 5 | — | 0480-tools-1.js |
| openTools | 35209 | 61 | — | 0480-tools-1.js |
| PH_CATS | 35279 | 2 | — | 0480-tools-1.js |
| PV | 35282 | 23 | — | 0480-tools-1.js |
| PHYS | 35307 | 146 | — | 0480-tools-1.js |
| typedSig | 35455 | 8 | — | 0480-tools-1.js |
| sigRound | 35467 | 17 | — | 0480-tools-1.js |
| unitShow | 35485 | 1 | — | 0480-tools-1.js |
| supNum | 35486 | 1 | — | 0480-tools-1.js |
| unitDim | 35489 | 8 | — | 0480-tools-1.js |
| closedExpr | 35500 | 1 | — | 0480-tools-1.js |
| physValue | 35501 | 16 | — | 0480-tools-1.js |
| physParse | 35518 | 6 | — | 0480-tools-1.js |
| physAsk | 35537 | 1 | — | 0480-tools-1.js |
| physGate | 35539 | 25 | — | 0480-tools-1.js |
| physSolve | 35564 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 35616 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 35813 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 35814 | 1 | — | 0480-tools-1.js |
| prRng | 35817 | 5 | — | 0480-tools-1.js |
| prGcd | 35822 | 1 | — | 0480-tools-1.js |
| prQ | 35823 | 1 | — | 0480-tools-1.js |
| prQtext | 35824 | 1 | — | 0480-tools-1.js |
| prPoly | 35827 | 9 | — | 0480-tools-1.js |
| prMake | 35837 | 75 | — | 0480-tools-1.js |
| prSteps | 35913 | 1 | — | 0480-tools-1.js |
| prAsk | 35914 | 6 | — | 0480-tools-1.js |
| prAnswer | 35921 | 8 | — | 0480-tools-1.js |
| prParts | 35930 | 7 | — | 0480-tools-1.js |
| prJudge | 35938 | 23 | — | 0480-tools-1.js |
| prHint | 35962 | 11 | — | 0480-tools-1.js |
| prRedo | 35973 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 35974 | 1 | — | 0480-tools-1.js |
| prRedoDel | 35975 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 35979 | 2 | — | 0480-tools-1.js |
| prIsIT | 35981 | 1 | — | 0480-tools-1.js |
| prSub | 35982 | 1 | — | 0480-tools-1.js |
| prGroup4 | 35983 | 1 | — | 0480-tools-1.js |
| prMakeIT | 35984 | 76 | — | 0480-tools-1.js |
| prAskIT | 36060 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 36086 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 36098 | 18 | — | 0480-tools-1.js |
| prHintIT | 36117 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 36145 | 32 | — | 0480-tools-1.js |
| itGoName | 36293 | 6 | — | 0490-tools-2.js |
| itGo | 36299 | 4 | — | 0490-tools-2.js |
| itIndexInto | 36304 | 23 | — | 0490-tools-2.js |
| openITIndex | 36327 | 12 | — | 0490-tools-2.js |
| prPrintPage | 36341 | 13 | — | 0490-tools-2.js |
| prPrint | 36354 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 36364 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 36474 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 36558 | 1 | — | 0490-tools-2.js |
| cardOf | 36567 | 1 | — | 0490-tools-2.js |
| levelName | 36568 | 1 | — | 0490-tools-2.js |
| openLearn | 36569 | 31 | — | 0490-tools-2.js |
| cardGraph | 36601 | 37 | — | 0490-tools-2.js |
| cardExample | 36642 | 18 | — | 0490-tools-2.js |
| cardSection | 36660 | 1 | — | 0490-tools-2.js |
| symLearned | 36677 | 1 | — | 0490-tools-2.js |
| symDictInto | 36678 | 25 | — | 0490-tools-2.js |
| symExample | 36707 | 7 | — | 0490-tools-2.js |
| symSlider | 36715 | 28 | — | 0490-tools-2.js |
| openSymCard | 36744 | 25 | — | 0490-tools-2.js |
| openSymPractice | 36771 | 33 | — | 0490-tools-2.js |
| openCard | 36805 | 35 | — | 0490-tools-2.js |
| autoArgs | 36841 | 1 | — | 0490-tools-2.js |
| openAutoCard | 36842 | 27 | — | 0490-tools-2.js |
| keyWhere | 36873 | 8 | — | 0490-tools-2.js |
| howShown | 36881 | 1 | — | 0490-tools-2.js |
| howGo | 36882 | 1 | — | 0490-tools-2.js |
| howRow | 36883 | 9 | — | 0490-tools-2.js |
| cardForLine | 36893 | 24 | — | 0490-tools-2.js |
| cardKeys | 36918 | 1 | — | 0490-tools-2.js |
| cardHow | 36923 | 7 | — | 0490-tools-2.js |
| lsE | 36931 | 1 | — | 0490-tools-2.js |
| lsS | 36932 | 1 | — | 0490-tools-2.js |
| ownText | 36934 | 1 | — | 0490-tools-2.js |
| lessonFill | 36945 | 10 | — | 0490-tools-2.js |
| prHow | 36957 | 1 | — | 0490-tools-2.js |
| unitSheet | 36960 | 10 | — | 0490-tools-2.js |
| newestLine | 36973 | 1 | — | 0490-tools-2.js |
| openToolId | 36974 | 1 | — | 0490-tools-2.js |
| open3dTry | 36976 | 7 | — | 0490-tools-2.js |
| needLine | 36983 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 36984 | 36 | — | 0490-tools-2.js |
| openAppCard | 37020 | 9 | — | 0490-tools-2.js |
| ownFormulas | 37039 | 4 | — | 0490-tools-2.js |
| openAreaTool | 37044 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 37052 | 7 | — | 0490-tools-2.js |
| TYPED_FORMS | 37062 | 22 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 37096 | 8 | — | 0500-lists.js |
| openLists | 37104 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 37128 | 2 | — | 0510-result-actions.js |
| copyActs | 37130 | 1 | — | 0510-result-actions.js |
| valueSheet | 37131 | 6 | — | 0510-result-actions.js |
| resultSheet | 37145 | 11 | — | 0510-result-actions.js |
| shownToEngine | 37158 | 7 | — | 0510-result-actions.js |
| keepResult | 37173 | 8 | — | 0510-result-actions.js |
| keepResultLine | 37183 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| settingsSearch | 37364 | 24 | — | 0520-settings.js |
| openSettings | 37388 | 209 | S, lastSaved | 0520-settings.js |
| settingsChanged | 37597 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 37639 | 1 | — | 0520-settings.js |
| updateChips | 37640 | 12 | — | 0520-settings.js |
| fitBar | 37660 | 6 | — | 0520-settings.js |
| fitEntry | 37685 | 33 | — | 0520-settings.js |
| fieldInSight | 37720 | 6 | — | 0520-settings.js |
| setPrecisionNow | 37730 | 10 | — | 0520-settings.js |
| precisionOther | 37741 | 6 | — | 0520-settings.js |
| cycle | 37747 | 7 | — | 0520-settings.js |
| quickNow | 37758 | 1 | — | 0520-settings.js |
| quickSheet | 37759 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 37781 | 6 | — | 0520-settings.js |
| saveSettings | 37792 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 37810 | 5 | — | 0530-about.js |
| shareApp | 37816 | 6 | — | 0530-about.js |
| sendFeedback | 37824 | 9 | — | 0530-about.js |
| openAbout | 37833 | 53 | — | 0530-about.js |
| loadLicenses | 37887 | 10 | — | 0530-about.js |
| openLicenses | 37897 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 37926 | 1 | — | 0540-pro.js |
| proPrompt | 37932 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 37969 | 5 | — | 0540-pro.js |
| openTerms | 37977 | 1 | — | 0540-pro.js |
| cautionLine | 37983 | 4 | — | 0540-pro.js |
| joinSentences | 37988 | 4 | — | 0540-pro.js |
| PRO_FIXED | 37993 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 38005 | 1 | — | 0540-pro.js |
| PRO_LINE | 38007 | 24 | — | 0540-pro.js |
| PRO_INFO | 38032 | 32 | — | 0540-pro.js |
| proFeatures | 38068 | 7 | — | 0540-pro.js |
| proIco | 38098 | 6 | — | 0540-pro.js |
| freeFeatures | 38105 | 6 | — | 0540-pro.js |
| openPro | 38111 | 7 | — | 0540-pro.js |
| proStrip | 38122 | 18 | — | 0540-pro.js |
| fillPro | 38140 | 78 | — | 0540-pro.js |
| buyPro | 38218 | 4 | — | 0540-pro.js |
| restorePro | 38222 | 5 | — | 0540-pro.js |
| proChanged | 38228 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 38244 | 30 | — | 0550-export.js |
| plainNumber | 38279 | 4 | — | 0550-export.js |
| clearHistImport | 38291 | 4 | histImport | 0550-export.js |
| importHistory | 38295 | 6 | histImport | 0550-export.js |
| csvContext | 38316 | 6 | — | 0550-export.js |
| readContext | 38322 | 13 | — | 0550-export.js |
| mapSnapshot | 38335 | 1 | — | 0550-export.js |
| fitFormOk | 38340 | 1 | — | 0550-export.js |
| histArith | 38341 | 1 | — | 0550-export.js |
| histValueOk | 38342 | 1 | — | 0550-export.js |
| saysExact | 38345 | 1 | — | 0550-export.js |
| keptValueOk | 38346 | 1 | — | 0550-export.js |
| histDec | 38354 | 1 | — | 0550-export.js |
| histValueCell | 38373 | 1 | — | 0550-export.js |
| histSolFits | 38376 | 9 | — | 0550-export.js |
| histValueFits | 38388 | 21 | — | 0550-export.js |
| histToolFromFile | 38413 | 15 | — | 0550-export.js |
| exprForm | 38432 | 1 | — | 0550-export.js |
| histKeyExpr | 38433 | 1 | — | 0550-export.js |
| histFromComma | 38435 | 7 | — | 0550-export.js |
| histFromFile | 38446 | 6 | — | 0550-export.js |
| histExprFromFile | 38455 | 4 | — | 0550-export.js |
| histMinute | 38461 | 1 | — | 0550-export.js |
| histFileSame | 38474 | 23 | — | 0550-export.js |
| histAnswerKey | 38500 | 6 | — | 0550-export.js |
| histSameLine | 38509 | 2 | — | 0550-export.js |
| renumberRead | 38515 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 38530 | 6 | — | 0550-export.js |
| parseHistoryFile | 38537 | 102 | — | 0550-export.js |
| histCsvKey | 38665 | 1 | — | 0550-export.js |
| readHistoryFile | 38674 | 85 | histPinned | 0550-export.js |
| historyFileText | 38763 | 1 | — | 0550-export.js |
| exportHistory | 38766 | 18 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 38790 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 38795 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 38803 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 38813 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 38819 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 38828 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 38846 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 38876 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 38899 | 7 | — | 0560-quick-ways-into-the.js |
| saveText | 38911 | 11 | savingWhat | 0560-quick-ways-into-the.js |
| fileSaved | 38922 | 15 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 38963 | 7 | — | 0570-back-pause.js |
| resetKeys | 38974 | 5 | — | 0570-back-pause.js |
| resetSheet | 38979 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 39004 | 12 | — | 0570-back-pause.js |
| undoReady | 39018 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 39022 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 39024 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 39027 | 7 | — | 0570-back-pause.js |
| resetAll | 39034 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 39064 | 5 | — | 0570-back-pause.js |
| putBackDefs | 39073 | 23 | — | 0570-back-pause.js |
| defsOf | 39096 | 1 | — | 0570-back-pause.js |
| namesGone | 39098 | 10 | — | 0570-back-pause.js |
| putBackLater | 39111 | 7 | — | 0570-back-pause.js |
| lostSheet | 39120 | 10 | — | 0570-back-pause.js |
| resetUndo | 39130 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 39191 | 7 | — | 0570-back-pause.js |
| backupPartOf | 39200 | 4 | — | 0570-back-pause.js |
| plainObj | 39204 | 1 | — | 0570-back-pause.js |
| keptInner | 39206 | 1 | — | 0570-back-pause.js |
| nameOk | 39208 | 1 | — | 0570-back-pause.js |
| textOk | 39209 | 1 | — | 0570-back-pause.js |
| defVarOk | 39210 | 1 | — | 0570-back-pause.js |
| defFuncOk | 39211 | 1 | — | 0570-back-pause.js |
| symIdsOk | 39214 | 2 | — | 0570-back-pause.js |
| backupValue | 39217 | 57 | — | 0570-back-pause.js |
| backupCheck | 39277 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 39326 | 4 | — | 0570-back-pause.js |
| utf8Size | 39351 | 10 | — | 0570-back-pause.js |
| megabytes | 39361 | 1 | — | 0570-back-pause.js |
| groupedInt | 39362 | 1 | — | 0570-back-pause.js |
| backupOver | 39364 | 35 | — | 0570-back-pause.js |
| backupData | 39400 | 24 | — | 0570-back-pause.js |
| backupExport | 39424 | 31 | — | 0570-back-pause.js |
| backupSaved | 39456 | 12 | — | 0570-back-pause.js |
| backupImportPick | 39470 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 39488 | 13 | — | 0570-back-pause.js |
| backupArrived | 39502 | 7 | — | 0570-back-pause.js |
| backupSheet | 39510 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 39540 | 1 | — | 0570-back-pause.js |
| defineEach | 39542 | 13 | — | 0570-back-pause.js |
| backupApply | 39555 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 39606 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 39607 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 39640 | 3 | — | 0580-boot.js |
| activeSkin | 39643 | 1 | — | 0580-boot.js |
| skinFace | 39645 | 6 | — | 0580-boot.js |
| openSettingAt | 39652 | 8 | — | 0580-boot.js |
| openThemes | 39661 | 5 | — | 0580-boot.js |
| closeSkinTip | 39671 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 39672 | 21 | skinTip | 0580-boot.js |
| tellBars | 39696 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 39706 | 7 | — | 0580-boot.js |
| addKeyHint | 39714 | 4 | — | 0580-boot.js |
| syncKeyHints | 39718 | 6 | — | 0580-boot.js |
| fitKeyHints | 39726 | 13 | — | 0580-boot.js |
| applyTheme | 39740 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 39771 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 39796 | 18 | — | 0580-boot.js |
| chooseLanguage | 39817 | 5 | — | 0580-boot.js |
| langAutoLabel | 39823 | 5 | — | 0580-boot.js |
| langAutoNote | 39828 | 1 | — | 0580-boot.js |
| setLanguage | 39829 | 27 | — | 0580-boot.js |
| laterScript | 39885 | 23 | — | 0580-boot.js |
| holdTaps | 39910 | 18 | — | 0580-boot.js |
| readKatex | 39929 | 19 | — | 0580-boot.js |
| wordsMoved | 39952 | 7 | — | 0580-boot.js |
| afterStart | 39959 | 1 | — | 0580-boot.js |
| boot | 39960 | 38 | — | 0580-boot.js |
| startEngine | 40000 | 1 | engineTry | 0580-boot.js |
| tryEngine | 40002 | 47 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
| bootInTwo | 40049 | 7 | — | 0580-boot.js |
