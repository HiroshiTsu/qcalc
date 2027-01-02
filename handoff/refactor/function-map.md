# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 40,002、ページの関数の一番上の関数 1,839、共有の変数（let）119。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 25074 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 33451 | 752 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 32446 | 708 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 26509 | 534 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5932 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 34376 | 260 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| modelOverlay | 24818 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 27964 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 30192 | 239 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 15098 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 37308 | 209 | settings | 0520-settings.js |
| curveSolidShape | 18524 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 27179 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23903 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9931 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 21207 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 35536 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22896 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21979 | 172 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18747 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 12469 | 161 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| liquidMesh | 23695 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 32039 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 28405 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 19311 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 35227 | 146 | tools | 0480-tools-1.js |
| revShells | 18003 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 18267 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5230 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15818 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12639 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| editTarget | 2862 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| histPinned | 1906 | 7 | 9 | addToolLine, commitWork, keepResultLine, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| histNo | 1727 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11672 | 39 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1913 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2423 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 28586 | 5 | 3 | autoUpdateRates, openRates, tryEngine |
| olderLeft | 9058 | 4 | 3 | commitWork, drawOlder, renderHistory |
| selLast | 28725 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 32318 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1910 | 63 | 2 | keepLine, releaseKept |
| histSel | 1887 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1915 | 8 | 2 | liveCell, liveCellOff |
| page | 2191 | 8 | 2 | setPage, settingsChanged |
| sugData | 13829 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1889 | 5 | 2 | memAdd, memOp |
| backupTip | 39525 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1887 | 4 | 2 | closeNews, showNews |
| fromBand | 1916 | 4 | 2 | hideFromBand, showFromBand |
| committing | 5854 | 4 | 2 | commit, commitWork |
| stopping | 5854 | 4 | 2 | commit, commitWork |
| ansLater | 584 | 3 | 2 | ansAgain, ansBack |
| skinTip | 39590 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 352 | 2 | 2 | hideToast, toast |
| liveComposing | 1915 | 2 | 2 | liveCell, liveCellOff |
| refitT | 917 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 1003 | 1 | 2 | openSettings, saveSettings |
| previewAgain | 3672 | 1 | 2 | runPreview, stopPreview |
| commitWaiting | 5854 | 1 | 2 | commitWork, tryEngine |
| nextOpts | 13150 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13829 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 38208 | 1 | 2 | clearHistImport, importHistory |
| savingWhat | 38830 | 1 | 2 | fileSaved, saveText |
| S | 966 | 80 | 1 | openSettings |
| NF | 1035 | 46 | 1 | applyNumFmt |
| commaMode | 1035 | 32 | 1 | applyNumFmt |
| engineReady | 3672 | 13 | 1 | tryEngine |
| ansNos | 1745 | 10 | 1 | setAnsNos |
| PRO | 1285 | 6 | 1 | proChanged |
| dualKeys | 2423 | 6 | 1 | applyDualKeys |
| rpnKeys | 2378 | 5 | 1 | buildKeypad |
| digitsSeen | 29601 | 4 | 1 | digitsMark |
| histQuery | 1887 | 3 | 1 | closeHistSearch |
| histReveal | 1919 | 3 | 1 | revealHistLine |
| histTouching | 1929 | 3 | 1 | histTouchEnd |
| pinch | 2040 | 3 | 1 | bindPinch |
| engineName | 37720 | 3 | 1 | tryEngine |
| ansFromPage | 594 | 2 | 1 | setAnsFromPage |
| progEl | 2537 | 2 | 1 | progBand |
| rpnEl | 2737 | 2 | 1 | rpnPaint |
| previewTimer | 3672 | 2 | 1 | exprChanged |
| busyTimer | 5854 | 2 | 1 | commitWork |
| flashTimer | 6225 | 2 | 1 | flashRecorded |
| iRad | 16233 | 2 | 1 | computeCurveSolid |
| engineError | 37720 | 2 | 1 | tryEngine |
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
| markEditing | 11751 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11763 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11772 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11788 | 47 | — | 0150-a-line-of-the.js |
| liveCell | 11842 | 40 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11883 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11892 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11901 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11910 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11920 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11936 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11944 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11950 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11966 | 1 | — | 0150-a-line-of-the.js |
| endHistEdit | 11970 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11982 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11983 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11985 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11988 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11994 | 12 | — | 0150-a-line-of-the.js |
| mayHide | 12010 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 12011 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 12013 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 12020 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 12041 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 12052 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 12063 | 19 | — | 0150-a-line-of-the.js |
| ownAns | 12086 | 9 | — | 0150-a-line-of-the.js |
| heldFor | 12096 | 6 | — | 0150-a-line-of-the.js |
| memValue | 12106 | 6 | — | 0150-a-line-of-the.js |
| memPut | 12113 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 12121 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 12122 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 12171 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 12175 | 12 | — | 0150-a-line-of-the.js |
| recalcNamed | 12187 | 45 | — | 0150-a-line-of-the.js |
| spreadAsked | 12241 | 7 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 12253 | 14 | — | 0150-a-line-of-the.js |
| defAbove | 12271 | 1 | — | 0150-a-line-of-the.js |
| namesOf | 12272 | 1 | — | 0150-a-line-of-the.js |
| usedInDef | 12273 | 1 | — | 0150-a-line-of-the.js |
| namesPast | 12273 | 1 | — | 0150-a-line-of-the.js |
| nameGone | 12273 | 1 | — | 0150-a-line-of-the.js |
| ownNames | 12277 | 11 | — | 0150-a-line-of-the.js |
| staleNote | 12288 | 1 | — | 0150-a-line-of-the.js |
| goneMessage | 12289 | 1 | — | 0150-a-line-of-the.js |
| giveLine | 12295 | 16 | — | 0150-a-line-of-the.js |
| giveNames | 12312 | 6 | — | 0150-a-line-of-the.js |
| namesBack | 12319 | 7 | — | 0150-a-line-of-the.js |
| editDependents | 12330 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 12338 | 25 | — | 0150-a-line-of-the.js |
| isAnsNow | 12366 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 12368 | 14 | — | 0150-a-line-of-the.js |
| redrawEntries | 12382 | 11 | — | 0150-a-line-of-the.js |
| revealHistLine | 12397 | 32 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12430 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12444 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12451 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12452 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12464 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12469 | 161 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12631 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12641 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12659 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12668 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12689 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12695 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12716 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12722 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12732 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12747 | 25 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12780 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12785 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12824 | 12 | — | 0150-a-line-of-the.js |
| sheetName | 12852 | 4 | — | 0150-a-line-of-the.js |
| layers | 12856 | 17 | — | 0150-a-line-of-the.js |
| panel | 12875 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12920 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12995 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 13026 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 13043 | 50 | — | 0150-a-line-of-the.js |
| openRates | 13094 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 13124 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 13151 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 13156 | 14 | — | 0160-examples.js |
| runStarter | 13170 | 6 | nextOpts | 0160-examples.js |
| inRadians | 13180 | 1 | — | 0160-examples.js |
| useExample | 13322 | 4 | — | 0160-examples.js |
| openExamples | 13326 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 13362 | 8 | — | 0170-catalogs.js |
| readCatalog | 13377 | 33 | — | 0170-catalogs.js |
| addPrefixed | 13443 | 8 | — | 0170-catalogs.js |
| addCurrencies | 13451 | 7 | — | 0170-catalogs.js |
| catName | 13499 | 1 | — | 0170-catalogs.js |
| openCatalog | 13669 | 67 | — | 0170-catalogs.js |
| localName | 13741 | 8 | — | 0170-catalogs.js |
| catalogRow | 13749 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13789 | 6 | — | 0170-catalogs.js |
| argSep | 13797 | 1 | — | 0170-catalogs.js |
| syntaxText | 13798 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13809 | 4 | — | 0170-catalogs.js |
| useItem | 13813 | 5 | — | 0170-catalogs.js |
| unitText | 13856 | 5 | — | 0170-catalogs.js |
| loadSugData | 13861 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13868 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13896 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13912 | 15 | — | 0170-catalogs.js |
| unitsIn | 13929 | 14 | — | 0170-catalogs.js |
| unitNote | 13943 | 1 | — | 0170-catalogs.js |
| conversionChips | 13983 | 13 | — | 0170-catalogs.js |
| nameChips | 13998 | 40 | — | 0170-catalogs.js |
| ownChips | 14039 | 7 | — | 0170-catalogs.js |
| unitCategory | 14047 | 4 | — | 0170-catalogs.js |
| showSuggest | 14051 | 11 | — | 0170-catalogs.js |
| applySuggest | 14063 | 21 | — | 0170-catalogs.js |
| ARG_WORDS | 14089 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 14131 | 62 | — | 0170-catalogs.js |
| argContext | 14199 | 18 | — | 0170-catalogs.js |
| updateArgHint | 14217 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 14254 | 18 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 14288 | 1 | — | 0180-plot.js |
| topParts | 14290 | 12 | — | 0180-plot.js |
| topEquals | 14303 | 9 | — | 0180-plot.js |
| polarText | 14313 | 1 | — | 0180-plot.js |
| lineItems | 14315 | 28 | — | 0180-plot.js |
| equal2dKey | 14347 | 1 | — | 0180-plot.js |
| equal2dFor | 14348 | 9 | — | 0180-plot.js |
| plotItems | 14357 | 7 | — | 0180-plot.js |
| itemDefines | 14367 | 1 | — | 0180-plot.js |
| boxKind | 14382 | 1 | — | 0180-plot.js |
| tRange | 14384 | 1 | — | 0180-plot.js |
| sampleCurve | 14386 | 28 | — | 0180-plot.js |
| marchCells | 14416 | 48 | — | 0180-plot.js |
| gridAxis | 14464 | 1 | — | 0180-plot.js |
| computeImplicit | 14466 | 50 | — | 0180-plot.js |
| implicitWindow | 14517 | 8 | — | 0180-plot.js |
| shownExpr | 14528 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14540 | 1 | — | 0190-sliders.js |
| fkLetters | 14543 | 4 | — | 0190-sliders.js |
| sliderLetters | 14547 | 10 | — | 0190-sliders.js |
| withSliders | 14558 | 4 | — | 0190-sliders.js |
| sliderOf | 14565 | 9 | — | 0190-sliders.js |
| sliderSet | 14574 | 5 | — | 0190-sliders.js |
| sliderValues | 14579 | 5 | — | 0190-sliders.js |
| sliderShown | 14584 | 1 | — | 0190-sliders.js |
| sliderBox | 14587 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14715 | 22 | — | 0190-sliders.js |
| sliderGif | 14739 | 39 | — | 0190-sliders.js |
| frameWithBand | 14779 | 12 | — | 0190-sliders.js |
| closedCurve | 14793 | 6 | — | 0190-sliders.js |
| selfCrossings | 14805 | 35 | — | 0190-sliders.js |
| crossesItself | 14840 | 40 | — | 0190-sliders.js |
| polarCover | 14889 | 42 | — | 0190-sliders.js |
| overlapShare | 14931 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14971 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 15002 | 1 | — | 0190-sliders.js |
| curveValue | 15003 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 15024 | 23 | — | 0190-sliders.js |
| computeCurves | 15047 | 12 | — | 0190-sliders.js |
| curvesBox | 15060 | 8 | — | 0190-sliders.js |
| drawCurves | 15068 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 15088 | 10 | — | 0190-sliders.js |
| openPlot | 15098 | 213 | — | 0190-sliders.js |
| openPlotWith | 15319 | 30 | — | 0190-sliders.js |
| askEngine | 15354 | 4 | — | 0190-sliders.js |
| askNumber | 15363 | 4 | — | 0190-sliders.js |
| askText | 15369 | 1 | — | 0190-sliders.js |
| withoutC | 15373 | 8 | — | 0190-sliders.js |
| applyPending | 15382 | 45 | — | 0190-sliders.js |
| compute | 15441 | 100 | — | 0190-sliders.js |
| autoView | 15541 | 50 | — | 0190-sliders.js |
| ctlRoom | 15592 | 4 | — | 0190-sliders.js |
| withoutRoom | 15597 | 5 | — | 0190-sliders.js |
| gifRoom | 15603 | 5 | — | 0190-sliders.js |
| niceStep | 15608 | 6 | — | 0190-sliders.js |
| fmt | 15615 | 7 | — | 0190-sliders.js |
| gridValues | 15624 | 8 | — | 0190-sliders.js |
| viewOk | 15633 | 4 | — | 0190-sliders.js |
| draw | 15637 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15748 | 27 | — | 0190-sliders.js |
| shortValue | 15777 | 10 | — | 0190-sliders.js |
| zoom | 15787 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15818 | 134 | — | 0190-sliders.js |
| showPoint | 15952 | 22 | — | 0190-sliders.js |
| setItems | 15975 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 16007 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 16055 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 16056 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 16061 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 16080 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 16084 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 16085 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 16100 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 16129 | 10 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 16143 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 16168 | 53 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 16231 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 16236 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 16237 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 16239 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 16243 | 10 | — | 0210-integrals-for-lengths-areas.js |
| arcText | 16255 | 13 | — | 0210-integrals-for-lengths-areas.js |
| symText | 16269 | 5 | — | 0210-integrals-for-lengths-areas.js |
| surfaceText | 16275 | 4 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 16284 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 16310 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 16328 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 16352 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 16364 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 16373 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 16376 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 16378 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 16386 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 16406 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 16429 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 16437 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 16439 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 16453 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 16479 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 16481 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 16487 | 15 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16509 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16511 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16531 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16554 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16560 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16568 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16590 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16621 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16627 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16637 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16669 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16689 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16691 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16701 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16719 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16727 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16736 | 27 | — | 0220-only-where-the-functions.js |
| intersectParts | 16766 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16778 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16791 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16793 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16798 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16804 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16805 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16807 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16808 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16815 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16825 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16833 | 51 | — | 0220-only-where-the-functions.js |
| cuspsOf | 16885 | 19 | — | 0220-only-where-the-functions.js |
| arcByValues | 16906 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16911 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16919 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16934 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16966 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 17035 | 65 | — | 0230-area.js |
| syncAreaBox | 17101 | 8 | — | 0230-area.js |
| setAreaOpen | 17111 | 11 | — | 0230-area.js |
| revToggled | 17124 | 11 | — | 0230-area.js |
| revFailed | 17143 | 6 | — | 0230-area.js |
| revLit | 17149 | 1 | — | 0230-area.js |
| revTo3d | 17150 | 25 | — | 0230-area.js |
| revHint | 17177 | 13 | — | 0230-area.js |
| revReady | 17192 | 7 | — | 0230-area.js |
| buildShapes | 17203 | 27 | — | 0230-area.js |
| buildShapes2d | 17230 | 1 | — | 0230-area.js |
| drawShape2d | 17233 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 17245 | 23 | — | 0230-area.js |
| areaG | 17268 | 1 | — | 0230-area.js |
| areaTyped | 17272 | 1 | — | 0230-area.js |
| areaPairChanged | 17273 | 69 | — | 0230-area.js |
| areaEdgeMoved | 17345 | 16 | — | 0230-area.js |
| findCrossings | 17365 | 52 | — | 0230-area.js |
| crossingsOver | 17420 | 12 | — | 0230-area.js |
| short | 17433 | 1 | — | 0230-area.js |
| splitRoots | 17435 | 8 | — | 0230-area.js |
| computeArea | 17446 | 12 | — | 0230-area.js |
| areaNotDrawn | 17459 | 10 | — | 0230-area.js |
| areaKey | 17470 | 4 | — | 0230-area.js |
| showAreaMode | 17474 | 7 | — | 0230-area.js |
| setAreaMode | 17481 | 11 | — | 0230-area.js |
| revealArea | 17493 | 9 | — | 0230-area.js |
| computeAreaOnly | 17503 | 95 | — | 0230-area.js |
| seriesY | 17600 | 11 | — | 0230-area.js |
| drawArea | 17611 | 88 | — | 0230-area.js |
| fmtK | 17700 | 5 | — | 0230-area.js |
| revState | 17706 | 4 | — | 0230-area.js |
| revUndoable | 17710 | 12 | — | 0230-area.js |
| revRestore | 17722 | 7 | — | 0230-area.js |
| revOpen | 17730 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17749 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17750 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17752 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17757 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17769 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17772 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17785 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17800 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17849 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17856 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17863 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17874 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17897 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17918 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17932 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17942 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17946 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 18001 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 18003 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 18149 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 18176 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 18267 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 18413 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 18445 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 18458 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 18474 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 18475 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 18477 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 18489 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 18502 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 18509 | 4 | — | 0240-solids-of-revolution.js |
| radText | 18513 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18524 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18730 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18747 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18913 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18931 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18934 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18958 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18978 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18985 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 19010 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 19023 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 19089 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 19202 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 19237 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 19250 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 19280 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 19302 | 1 | — | 0260-volume.js |
| shapeTo3d | 19304 | 7 | — | 0260-volume.js |
| buildVolume3d | 19311 | 146 | — | 0260-volume.js |
| volumeAuto | 19459 | 10 | — | 0260-volume.js |
| volumeAndSurface | 19471 | 7 | — | 0260-volume.js |
| drawSphere | 19480 | 26 | — | 0260-volume.js |
| clearVolume | 19507 | 8 | — | 0260-volume.js |
| setVolumeShade | 19517 | 15 | — | 0260-volume.js |
| solidNow | 19540 | 7 | — | 0260-volume.js |
| showSolidValues | 19547 | 17 | — | 0260-volume.js |
| solidRefresh | 19565 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19570 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19577 | 30 | — | 0260-volume.js |
| volumeSetup | 19608 | 10 | — | 0260-volume.js |
| realRegion | 19628 | 10 | — | 0260-volume.js |
| findRealRegion | 19638 | 58 | — | 0260-volume.js |
| signChanges | 19697 | 9 | — | 0260-volume.js |
| polar | 19706 | 1 | — | 0260-volume.js |
| regionExpr | 19709 | 6 | — | 0260-volume.js |
| regionNumeric | 19717 | 10 | — | 0260-volume.js |
| regionDigits | 19728 | 1 | — | 0260-volume.js |
| regionExact | 19734 | 1 | — | 0260-volume.js |
| regionIntegral | 19737 | 8 | — | 0260-volume.js |
| aboutValue | 19746 | 1 | — | 0260-volume.js |
| computeVolume | 19749 | 32 | — | 0260-volume.js |
| encOffer | 19784 | 9 | — | 0260-volume.js |
| computeSurface | 19795 | 71 | — | 0260-volume.js |
| encD | 19889 | 1 | — | 0260-volume.js |
| encGrid | 19891 | 5 | — | 0260-volume.js |
| encParts | 19897 | 22 | — | 0260-volume.js |
| encEdge | 19921 | 14 | — | 0260-volume.js |
| nearSimples | 19936 | 12 | — | 0260-volume.js |
| nearSimple | 19948 | 1 | — | 0260-volume.js |
| shiftSq | 19950 | 1 | — | 0260-volume.js |
| encValues | 19952 | 1 | — | 0260-volume.js |
| encRound | 19954 | 39 | — | 0260-volume.js |
| encRect | 19995 | 33 | — | 0260-volume.js |
| encSum | 20030 | 28 | — | 0260-volume.js |
| encNumeric | 20060 | 6 | — | 0260-volume.js |
| encText | 20067 | 12 | — | 0260-volume.js |
| encExpr | 20081 | 13 | — | 0260-volume.js |
| encIntegral | 20096 | 20 | — | 0260-volume.js |
| encRegion | 20119 | 34 | — | 0260-volume.js |
| computeEnclosed | 20154 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 20244 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 20245 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 20258 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 20270 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 20291 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 20293 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 20393 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 20466 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 20483 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 20483 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 20485 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 20493 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 20508 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 20516 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20522 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20557 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20567 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20579 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20663 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20669 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20678 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20757 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20759 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20768 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20793 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20824 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20890 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20910 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20923 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20934 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20935 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20941 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20999 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 21000 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 21000 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 21001 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 21002 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 21003 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 21004 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 21041 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 21055 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 21056 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 21062 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 21086 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 21095 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 21130 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 21137 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 21140 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 21147 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 21165 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 21172 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 21200 | 6 | — | 0290-3d-plot-1.js |
| hexRgb | 21206 | 1 | — | 0290-3d-plot-1.js |
| build3d | 21207 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 21397 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 21410 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 21460 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 21468 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 21484 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21518 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21536 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21537 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21544 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21550 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21562 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21567 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21582 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21601 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21622 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21672 | 10 | — | 0290-3d-plot-1.js |
| labText | 21683 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21686 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21687 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21698 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21713 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21718 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21737 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21752 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21781 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21783 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21785 | 1 | — | 0290-3d-plot-1.js |
| digits | 21787 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21797 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21801 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21808 | 29 | — | 0290-3d-plot-1.js |
| digText | 21838 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21847 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21849 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21851 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21855 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21867 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21947 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21956 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21972 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21979 | 172 | — | 0290-3d-plot-1.js |
| legend3d | 22154 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 22181 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 22210 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 22231 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 22243 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 22256 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 22269 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 22327 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 22330 | 12 | — | 0290-3d-plot-1.js |
| specRims | 22359 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 22437 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 22468 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 22509 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22554 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22561 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22567 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22576 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22581 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22587 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22588 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22589 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22593 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22594 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22595 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22603 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22655 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22679 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22736 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22766 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22799 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22823 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22830 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22889 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22896 | 177 | — | 0300-3d-plot-2.js |
| matLook | 23107 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 23126 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 23169 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 23172 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 23173 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 23175 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 23179 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 23185 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 23300 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 23349 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 23369 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 23504 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23517 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23574 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23695 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23860 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23903 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 24104 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 24125 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 24127 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 24138 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 24157 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 24188 | 1 | — | 0310-3d-plot-3.js |
| pp | 24190 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 24193 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 24200 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 24210 | 5 | — | 0310-3d-plot-3.js |
| earClip | 24217 | 32 | — | 0310-3d-plot-3.js |
| revolve | 24255 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 24295 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 24303 | 5 | — | 0310-3d-plot-3.js |
| extrude | 24310 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 24340 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 24342 | 5 | — | 0310-3d-plot-3.js |
| headPts | 24349 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 24366 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 24380 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 24455 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24570 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24640 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24669 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24722 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24747 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24806 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24818 | 251 | — | 0310-3d-plot-3.js |
| modelData | 25070 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 25074 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25861 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25874 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25895 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25926 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 26146 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 26147 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 26149 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 26158 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 26159 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 26163 | 6 | — | 0330-shapes-area-length-volume.js |
| headVolume | 26171 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 26172 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 26178 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 26189 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 26190 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 26203 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 26236 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 26250 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 26270 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 26293 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 26317 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 26337 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 26354 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 26359 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 26365 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 26379 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 26380 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 26405 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 26431 | 11 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 26445 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 26469 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 26482 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 26509 | 534 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 27053 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 27059 | 1 | — | 0340-solid-from-a-profile.js |
| pfRises | 27063 | 1 | — | 0340-solid-from-a-profile.js |
| pfDec | 27064 | 1 | — | 0340-solid-from-a-profile.js |
| pfFrom | 27065 | 5 | — | 0340-solid-from-a-profile.js |
| pfPoints | 27071 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 27090 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 27148 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 27152 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 27158 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 27166 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 27179 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 27384 | 50 | sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 27441 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 27444 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 27447 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 27448 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 27449 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 27475 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 27482 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 27494 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 27503 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 27523 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27546 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27552 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27556 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27575 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27613 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27657 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27691 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27693 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27694 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27700 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27702 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27714 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27727 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27739 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27750 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27769 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27782 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27804 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27811 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27823 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27828 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27873 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27901 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27916 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27964 | 247 | — | 0370-volume-from-measured-values.js |
| showSphere | 28212 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 28237 | 14 | — | 0380-user-definitions.js |
| noteNames | 28252 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 28271 | 8 | — | 0380-user-definitions.js |
| noArgument | 28280 | 1 | — | 0380-user-definitions.js |
| savedForm | 28282 | 5 | — | 0380-user-definitions.js |
| defineAgain | 28287 | 30 | — | 0380-user-definitions.js |
| renameDef | 28321 | 9 | — | 0380-user-definitions.js |
| keepSaved | 28332 | 5 | — | 0380-user-definitions.js |
| defsNow | 28382 | 4 | — | 0380-user-definitions.js |
| definitionBack | 28388 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 28404 | 1 | — | 0380-user-definitions.js |
| openDefs | 28405 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 28560 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 28568 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 28587 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28622 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28633 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28634 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 28646 | 6 | — | 0400-history-search-selection.js |
| closeHistSearch | 28653 | 7 | histQuery | 0400-history-search-selection.js |
| filterSoon | 28662 | 4 | — | 0400-history-search-selection.js |
| filterHistory | 28666 | 27 | — | 0400-history-search-selection.js |
| fitSelBar | 28714 | 9 | — | 0400-history-search-selection.js |
| openHistSelect | 28726 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28747 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28759 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28772 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28785 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28786 | 31 | — | 0400-history-search-selection.js |
| selKey | 28822 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28823 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28847 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28872 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28880 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28909 | 6 | — | 0400-history-search-selection.js |
| sameUnit | 28916 | 12 | — | 0400-history-search-selection.js |
| numbersOf | 28930 | 15 | — | 0400-history-search-selection.js |
| putSum | 28946 | 35 | — | 0400-history-search-selection.js |
| selMore | 28981 | 37 | — | 0400-history-search-selection.js |
| numbersTo | 29019 | 5 | — | 0400-history-search-selection.js |
| copySelected | 29024 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 29036 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 29037 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 29053 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 29062 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 29099 | 12 | — | 0410-memory-keys.js |
| memDecimal | 29113 | 7 | — | 0410-memory-keys.js |
| showMemory | 29120 | 12 | — | 0410-memory-keys.js |
| memOp | 29138 | 19 | memory | 0410-memory-keys.js |
| unitNow | 29158 | 1 | — | 0410-memory-keys.js |
| memRecall | 29167 | 3 | — | 0410-memory-keys.js |
| memAdd | 29172 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_251 | 29246 | 5 | — | 0420-what-is-new.js |
| NEWS_25 | 29251 | 13 | — | 0420-what-is-new.js |
| NEWS_24 | 29266 | 17 | — | 0420-what-is-new.js |
| NEWS_231 | 29284 | 15 | — | 0420-what-is-new.js |
| NEWS_23 | 29299 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 29316 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 29321 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 29338 | 9 | — | 0420-what-is-new.js |
| newsOlder | 29348 | 5 | — | 0420-what-is-new.js |
| CARDS | 29355 | 10 | — | 0420-what-is-new.js |
| tryTextbook | 29366 | 5 | — | 0420-what-is-new.js |
| closeNews | 29373 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 29374 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 29418 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 29441 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 29442 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 29445 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 29456 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 29458 | 4 | — | 0430-display-digits-per-screen.js |
| deviceRegion | 29486 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 29492 | 7 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 29500 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 29505 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 29514 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 29564 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 29566 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 29582 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 29592 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 29602 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 29610 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 29612 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 29633 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 29655 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 29673 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 29682 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 29699 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 29702 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 29708 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 29717 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 29727 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 29738 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29763 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29767 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29774 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29795 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29796 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29810 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29816 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29822 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29837 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29941 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29948 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 29976 | 4 | — | 0440-everyday-calculations.js |
| readBox | 29982 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 29991 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 29998 | 4 | — | 0440-everyday-calculations.js |
| monthsOf | 30005 | 1 | — | 0440-everyday-calculations.js |
| decOf | 30011 | 3 | — | 0440-everyday-calculations.js |
| decShown | 30016 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 30021 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 30022 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 30023 | 7 | — | 0440-everyday-calculations.js |
| numBox | 30032 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 30037 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 30048 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 30055 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 30079 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 30082 | 12 | — | 0440-everyday-calculations.js |
| notNumber | 30096 | 1 | — | 0440-everyday-calculations.js |
| oddBox | 30097 | 4 | — | 0440-everyday-calculations.js |
| toolSaved | 30106 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 30137 | 1 | — | 0440-everyday-calculations.js |
| taxRates | 30147 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 30152 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 30155 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 30158 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 30162 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 30173 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 30192 | 239 | — | 0440-everyday-calculations.js |
| showTable | 30433 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 30450 | 1 | — | 0440-everyday-calculations.js |
| csvText | 30452 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 30460 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 30464 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 30471 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 30480 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 30487 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 30494 | 14 | — | 0440-everyday-calculations.js |
| ROUNDING | 30517 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 30518 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 30522 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 30534 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 30548 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 30610 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 30643 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 30730 | 13 | — | 0440-everyday-calculations.js |
| moneyExamples | 30747 | 4 | — | 0440-everyday-calculations.js |
| amountSaid | 30752 | 6 | — | 0440-everyday-calculations.js |
| openSplitTool | 30758 | 33 | — | 0440-everyday-calculations.js |
| fxOf | 30796 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 30798 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30800 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30803 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30810 | 1 | — | 0440-everyday-calculations.js |
| grown | 30813 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30815 | 77 | — | 0440-everyday-calculations.js |
| yearLabel | 30895 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30897 | 34 | — | 0440-everyday-calculations.js |
| investLine | 30937 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 30944 | 1 | — | 0445-everyday-calculations-2.js |
| money | 30946 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 30947 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 30949 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 30949 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 30951 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 30953 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 30956 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 30960 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 30960 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 30962 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 30963 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 30964 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 30966 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 30968 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 30981 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 30985 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 30986 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 30990 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 31049 | 12 | — | 0445-everyday-calculations-2.js |
| buyLines | 31061 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 31071 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 31169 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 31243 | 49 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 31294 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 31371 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 31415 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 31425 | 58 | — | 0445-everyday-calculations-2.js |
| eraOf | 31487 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 31494 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 31496 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 31516 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 31517 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 31518 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 31520 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 31523 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 31524 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 31570 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 31585 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 31589 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 31595 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 31601 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 31648 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 31664 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 31666 | 5 | — | 0460-statistics-1.js |
| statNum | 31672 | 12 | — | 0460-statistics-1.js |
| statNumAll | 31687 | 5 | — | 0460-statistics-1.js |
| statVal | 31696 | 4 | — | 0460-statistics-1.js |
| statPlain | 31708 | 3 | — | 0460-statistics-1.js |
| statTextTo | 31719 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 31731 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 31743 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 31756 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 31763 | 4 | — | 0460-statistics-1.js |
| statMedian | 31773 | 1 | — | 0460-statistics-1.js |
| statSum | 31777 | 5 | — | 0460-statistics-1.js |
| statDevs | 31784 | 4 | — | 0460-statistics-1.js |
| statOne | 31789 | 17 | — | 0460-statistics-1.js |
| allSame | 31809 | 1 | — | 0460-statistics-1.js |
| statLine | 31812 | 17 | — | 0460-statistics-1.js |
| statR2 | 31832 | 9 | — | 0460-statistics-1.js |
| statModels | 31842 | 112 | — | 0460-statistics-1.js |
| NOTE_EX | 31967 | 5 | — | 0460-statistics-1.js |
| noteAmount | 31981 | 1 | — | 0460-statistics-1.js |
| notePut | 31982 | 1 | — | 0460-statistics-1.js |
| noteSum | 31983 | 1 | — | 0460-statistics-1.js |
| cellPut | 31986 | 1 | — | 0460-statistics-1.js |
| cellSum | 31987 | 1 | — | 0460-statistics-1.js |
| noteExpand | 31988 | 21 | — | 0460-statistics-1.js |
| slipKey | 32037 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 32039 | 155 | — | 0460-statistics-1.js |
| importDecode | 32211 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 32229 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 32250 | 7 | — | 0460-statistics-1.js |
| importParse | 32258 | 33 | — | 0460-statistics-1.js |
| importFailText | 32291 | 12 | — | 0460-statistics-1.js |
| messageSheet | 32305 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 32320 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 32396 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 32420 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 32426 | 2 | — | 0460-statistics-1.js |
| noteWord | 32430 | 1 | — | 0460-statistics-1.js |
| noteUses | 32432 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 32446 | 708 | statImport | 0460-statistics-1.js |
| statLgamma | 33159 | 9 | — | 0470-statistics-2.js |
| DISTS | 33169 | 7 | — | 0470-statistics-2.js |
| distCheck | 33178 | 7 | — | 0470-statistics-2.js |
| distPdf | 33186 | 14 | — | 0470-statistics-2.js |
| distMoments | 33221 | 7 | — | 0470-statistics-2.js |
| distRange | 33228 | 8 | — | 0470-statistics-2.js |
| distExpr | 33242 | 14 | — | 0470-statistics-2.js |
| chisqQuantile | 33257 | 12 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 33277 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 33320 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 33348 | 15 | — | 0470-statistics-2.js |
| niceTicks | 33364 | 8 | — | 0470-statistics-2.js |
| tickNum | 33372 | 1 | — | 0470-statistics-2.js |
| binStep | 33376 | 10 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 33387 | 1 | — | 0470-statistics-2.js |
| fitLocked | 33389 | 1 | — | 0470-statistics-2.js |
| statsNow | 33395 | 1 | — | 0470-statistics-2.js |
| statsWith | 33402 | 7 | — | 0470-statistics-2.js |
| statOneDec | 33414 | 20 | — | 0470-statistics-2.js |
| statSqrt | 33437 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 33451 | 752 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 34207 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 34213 | 5 | — | 0470-statistics-2.js |
| unitKind | 34231 | 1 | — | 0470-statistics-2.js |
| convUnits | 34234 | 1 | — | 0470-statistics-2.js |
| unitShort | 34236 | 1 | — | 0470-statistics-2.js |
| unitName | 34238 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 34240 | 1 | — | 0470-statistics-2.js |
| unitKindName | 34241 | 1 | — | 0470-statistics-2.js |
| unitGroup | 34243 | 1 | — | 0470-statistics-2.js |
| unitBeside | 34245 | 4 | — | 0470-statistics-2.js |
| plainText | 34255 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 34257 | 6 | — | 0470-statistics-2.js |
| currencySign | 34264 | 6 | — | 0470-statistics-2.js |
| currencyOtherSigns | 34271 | 5 | — | 0470-statistics-2.js |
| unitFlag | 34277 | 1 | — | 0470-statistics-2.js |
| usualUnits | 34279 | 2 | — | 0470-statistics-2.js |
| lastUnits | 34282 | 1 | — | 0470-statistics-2.js |
| unitParts | 34284 | 13 | — | 0470-statistics-2.js |
| unitWords | 34298 | 1 | — | 0470-statistics-2.js |
| unitFind | 34300 | 21 | — | 0470-statistics-2.js |
| pickUnit | 34322 | 33 | — | 0470-statistics-2.js |
| openConverter | 34357 | 5 | — | 0470-statistics-2.js |
| convertPane | 34369 | 6 | — | 0470-statistics-2.js |
| buildConverter | 34376 | 260 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolMatches | 34840 | 7 | — | 0480-tools-1.js |
| toolTexts | 34852 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 34865 | 1 | — | 0480-tools-1.js |
| loadIT0 | 34874 | 4 | — | 0480-tools-1.js |
| toolMoment | 34883 | 1 | — | 0480-tools-1.js |
| toolCopy | 34884 | 1 | — | 0480-tools-1.js |
| toolKeep | 34885 | 1 | — | 0480-tools-1.js |
| toolMemo | 34887 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 34888 | 1 | — | 0480-tools-1.js |
| itApi | 34889 | 8 | — | 0480-tools-1.js |
| loadCAD | 34898 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 34904 | 4 | — | 0480-tools-1.js |
| cadApi | 34908 | 12 | — | 0480-tools-1.js |
| openCAD | 34920 | 4 | — | 0480-tools-1.js |
| pickCad | 34926 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 34951 | 8 | — | 0480-tools-1.js |
| cadArrived | 34959 | 26 | — | 0480-tools-1.js |
| loadAR | 34986 | 1 | — | 0480-tools-1.js |
| loadAR0 | 34989 | 4 | — | 0480-tools-1.js |
| arApi | 34995 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 35002 | 3 | — | 0480-tools-1.js |
| loadTech | 35008 | 4 | — | 0480-tools-1.js |
| jsonOf | 35012 | 1 | — | 0480-tools-1.js |
| techApi | 35013 | 23 | — | 0480-tools-1.js |
| openTech | 35036 | 3 | — | 0480-tools-1.js |
| openToolLine | 35040 | 1 | — | 0480-tools-1.js |
| itKindOf | 35045 | 17 | — | 0480-tools-1.js |
| itWork | 35062 | 4 | — | 0480-tools-1.js |
| itPreview | 35067 | 8 | — | 0480-tools-1.js |
| itCommit | 35076 | 13 | — | 0480-tools-1.js |
| updateItBand | 35092 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 35108 | 3 | — | 0480-tools-1.js |
| useTool | 35111 | 12 | — | 0480-tools-1.js |
| toolRow | 35123 | 5 | — | 0480-tools-1.js |
| openTools | 35129 | 61 | — | 0480-tools-1.js |
| PH_CATS | 35199 | 2 | — | 0480-tools-1.js |
| PV | 35202 | 23 | — | 0480-tools-1.js |
| PHYS | 35227 | 146 | — | 0480-tools-1.js |
| typedSig | 35375 | 8 | — | 0480-tools-1.js |
| sigRound | 35387 | 17 | — | 0480-tools-1.js |
| unitShow | 35405 | 1 | — | 0480-tools-1.js |
| supNum | 35406 | 1 | — | 0480-tools-1.js |
| unitDim | 35409 | 8 | — | 0480-tools-1.js |
| closedExpr | 35420 | 1 | — | 0480-tools-1.js |
| physValue | 35421 | 16 | — | 0480-tools-1.js |
| physParse | 35438 | 6 | — | 0480-tools-1.js |
| physAsk | 35457 | 1 | — | 0480-tools-1.js |
| physGate | 35459 | 25 | — | 0480-tools-1.js |
| physSolve | 35484 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 35536 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 35733 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 35734 | 1 | — | 0480-tools-1.js |
| prRng | 35737 | 5 | — | 0480-tools-1.js |
| prGcd | 35742 | 1 | — | 0480-tools-1.js |
| prQ | 35743 | 1 | — | 0480-tools-1.js |
| prQtext | 35744 | 1 | — | 0480-tools-1.js |
| prPoly | 35747 | 9 | — | 0480-tools-1.js |
| prMake | 35757 | 75 | — | 0480-tools-1.js |
| prSteps | 35833 | 1 | — | 0480-tools-1.js |
| prAsk | 35834 | 6 | — | 0480-tools-1.js |
| prAnswer | 35841 | 8 | — | 0480-tools-1.js |
| prParts | 35850 | 7 | — | 0480-tools-1.js |
| prJudge | 35858 | 23 | — | 0480-tools-1.js |
| prHint | 35882 | 11 | — | 0480-tools-1.js |
| prRedo | 35893 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 35894 | 1 | — | 0480-tools-1.js |
| prRedoDel | 35895 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 35899 | 2 | — | 0480-tools-1.js |
| prIsIT | 35901 | 1 | — | 0480-tools-1.js |
| prSub | 35902 | 1 | — | 0480-tools-1.js |
| prGroup4 | 35903 | 1 | — | 0480-tools-1.js |
| prMakeIT | 35904 | 76 | — | 0480-tools-1.js |
| prAskIT | 35980 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 36006 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 36018 | 18 | — | 0480-tools-1.js |
| prHintIT | 36037 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 36065 | 32 | — | 0480-tools-1.js |
| itGoName | 36213 | 6 | — | 0490-tools-2.js |
| itGo | 36219 | 4 | — | 0490-tools-2.js |
| itIndexInto | 36224 | 23 | — | 0490-tools-2.js |
| openITIndex | 36247 | 12 | — | 0490-tools-2.js |
| prPrintPage | 36261 | 13 | — | 0490-tools-2.js |
| prPrint | 36274 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 36284 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 36394 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 36478 | 1 | — | 0490-tools-2.js |
| cardOf | 36487 | 1 | — | 0490-tools-2.js |
| levelName | 36488 | 1 | — | 0490-tools-2.js |
| openLearn | 36489 | 31 | — | 0490-tools-2.js |
| cardGraph | 36521 | 37 | — | 0490-tools-2.js |
| cardExample | 36562 | 18 | — | 0490-tools-2.js |
| cardSection | 36580 | 1 | — | 0490-tools-2.js |
| symLearned | 36597 | 1 | — | 0490-tools-2.js |
| symDictInto | 36598 | 25 | — | 0490-tools-2.js |
| symExample | 36627 | 7 | — | 0490-tools-2.js |
| symSlider | 36635 | 28 | — | 0490-tools-2.js |
| openSymCard | 36664 | 25 | — | 0490-tools-2.js |
| openSymPractice | 36691 | 33 | — | 0490-tools-2.js |
| openCard | 36725 | 35 | — | 0490-tools-2.js |
| autoArgs | 36761 | 1 | — | 0490-tools-2.js |
| openAutoCard | 36762 | 27 | — | 0490-tools-2.js |
| keyWhere | 36793 | 8 | — | 0490-tools-2.js |
| howShown | 36801 | 1 | — | 0490-tools-2.js |
| howGo | 36802 | 1 | — | 0490-tools-2.js |
| howRow | 36803 | 9 | — | 0490-tools-2.js |
| cardForLine | 36813 | 24 | — | 0490-tools-2.js |
| cardKeys | 36838 | 1 | — | 0490-tools-2.js |
| cardHow | 36843 | 7 | — | 0490-tools-2.js |
| lsE | 36851 | 1 | — | 0490-tools-2.js |
| lsS | 36852 | 1 | — | 0490-tools-2.js |
| ownText | 36854 | 1 | — | 0490-tools-2.js |
| lessonFill | 36865 | 10 | — | 0490-tools-2.js |
| prHow | 36877 | 1 | — | 0490-tools-2.js |
| unitSheet | 36880 | 10 | — | 0490-tools-2.js |
| newestLine | 36893 | 1 | — | 0490-tools-2.js |
| openToolId | 36894 | 1 | — | 0490-tools-2.js |
| open3dTry | 36896 | 7 | — | 0490-tools-2.js |
| needLine | 36903 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 36904 | 36 | — | 0490-tools-2.js |
| openAppCard | 36940 | 9 | — | 0490-tools-2.js |
| ownFormulas | 36959 | 4 | — | 0490-tools-2.js |
| openAreaTool | 36964 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 36972 | 7 | — | 0490-tools-2.js |
| TYPED_FORMS | 36982 | 22 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 37016 | 8 | — | 0500-lists.js |
| openLists | 37024 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 37048 | 2 | — | 0510-result-actions.js |
| copyActs | 37050 | 1 | — | 0510-result-actions.js |
| valueSheet | 37051 | 6 | — | 0510-result-actions.js |
| resultSheet | 37065 | 11 | — | 0510-result-actions.js |
| shownToEngine | 37078 | 7 | — | 0510-result-actions.js |
| keepResult | 37093 | 8 | — | 0510-result-actions.js |
| keepResultLine | 37103 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| settingsSearch | 37284 | 24 | — | 0520-settings.js |
| openSettings | 37308 | 209 | S, lastSaved | 0520-settings.js |
| settingsChanged | 37517 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 37559 | 1 | — | 0520-settings.js |
| updateChips | 37560 | 12 | — | 0520-settings.js |
| fitBar | 37580 | 6 | — | 0520-settings.js |
| fitEntry | 37605 | 33 | — | 0520-settings.js |
| fieldInSight | 37640 | 6 | — | 0520-settings.js |
| setPrecisionNow | 37650 | 10 | — | 0520-settings.js |
| precisionOther | 37661 | 6 | — | 0520-settings.js |
| cycle | 37667 | 7 | — | 0520-settings.js |
| quickNow | 37678 | 1 | — | 0520-settings.js |
| quickSheet | 37679 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 37701 | 6 | — | 0520-settings.js |
| saveSettings | 37712 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 37730 | 5 | — | 0530-about.js |
| shareApp | 37736 | 6 | — | 0530-about.js |
| sendFeedback | 37744 | 9 | — | 0530-about.js |
| openAbout | 37753 | 53 | — | 0530-about.js |
| loadLicenses | 37807 | 10 | — | 0530-about.js |
| openLicenses | 37817 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 37846 | 1 | — | 0540-pro.js |
| proPrompt | 37852 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 37889 | 5 | — | 0540-pro.js |
| openTerms | 37897 | 1 | — | 0540-pro.js |
| cautionLine | 37903 | 4 | — | 0540-pro.js |
| joinSentences | 37908 | 4 | — | 0540-pro.js |
| PRO_FIXED | 37913 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 37925 | 1 | — | 0540-pro.js |
| PRO_LINE | 37927 | 24 | — | 0540-pro.js |
| PRO_INFO | 37952 | 32 | — | 0540-pro.js |
| proFeatures | 37988 | 7 | — | 0540-pro.js |
| proIco | 38018 | 6 | — | 0540-pro.js |
| freeFeatures | 38025 | 6 | — | 0540-pro.js |
| openPro | 38031 | 7 | — | 0540-pro.js |
| proStrip | 38042 | 18 | — | 0540-pro.js |
| fillPro | 38060 | 78 | — | 0540-pro.js |
| buyPro | 38138 | 4 | — | 0540-pro.js |
| restorePro | 38142 | 5 | — | 0540-pro.js |
| proChanged | 38148 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 38164 | 30 | — | 0550-export.js |
| plainNumber | 38199 | 4 | — | 0550-export.js |
| clearHistImport | 38211 | 4 | histImport | 0550-export.js |
| importHistory | 38215 | 6 | histImport | 0550-export.js |
| csvContext | 38236 | 6 | — | 0550-export.js |
| readContext | 38242 | 13 | — | 0550-export.js |
| mapSnapshot | 38255 | 1 | — | 0550-export.js |
| fitFormOk | 38260 | 1 | — | 0550-export.js |
| histArith | 38261 | 1 | — | 0550-export.js |
| histValueOk | 38262 | 1 | — | 0550-export.js |
| saysExact | 38265 | 1 | — | 0550-export.js |
| keptValueOk | 38266 | 1 | — | 0550-export.js |
| histDec | 38274 | 1 | — | 0550-export.js |
| histValueCell | 38293 | 1 | — | 0550-export.js |
| histSolFits | 38296 | 9 | — | 0550-export.js |
| histValueFits | 38308 | 21 | — | 0550-export.js |
| histToolFromFile | 38333 | 15 | — | 0550-export.js |
| exprForm | 38352 | 1 | — | 0550-export.js |
| histKeyExpr | 38353 | 1 | — | 0550-export.js |
| histFromComma | 38355 | 7 | — | 0550-export.js |
| histFromFile | 38366 | 6 | — | 0550-export.js |
| histExprFromFile | 38375 | 4 | — | 0550-export.js |
| histMinute | 38381 | 1 | — | 0550-export.js |
| histFileSame | 38394 | 23 | — | 0550-export.js |
| histAnswerKey | 38420 | 6 | — | 0550-export.js |
| histSameLine | 38429 | 2 | — | 0550-export.js |
| renumberRead | 38435 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 38450 | 6 | — | 0550-export.js |
| parseHistoryFile | 38457 | 102 | — | 0550-export.js |
| histCsvKey | 38585 | 1 | — | 0550-export.js |
| readHistoryFile | 38594 | 85 | histPinned | 0550-export.js |
| historyFileText | 38683 | 1 | — | 0550-export.js |
| exportHistory | 38686 | 18 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 38710 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 38715 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 38723 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 38733 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 38739 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 38748 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 38766 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 38796 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 38819 | 7 | — | 0560-quick-ways-into-the.js |
| saveText | 38831 | 11 | savingWhat | 0560-quick-ways-into-the.js |
| fileSaved | 38842 | 15 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 38883 | 7 | — | 0570-back-pause.js |
| resetKeys | 38894 | 5 | — | 0570-back-pause.js |
| resetSheet | 38899 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 38924 | 12 | — | 0570-back-pause.js |
| undoReady | 38938 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 38942 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 38944 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 38947 | 7 | — | 0570-back-pause.js |
| resetAll | 38954 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 38984 | 5 | — | 0570-back-pause.js |
| putBackDefs | 38993 | 23 | — | 0570-back-pause.js |
| defsOf | 39016 | 1 | — | 0570-back-pause.js |
| namesGone | 39018 | 10 | — | 0570-back-pause.js |
| putBackLater | 39031 | 7 | — | 0570-back-pause.js |
| lostSheet | 39040 | 10 | — | 0570-back-pause.js |
| resetUndo | 39050 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 39111 | 7 | — | 0570-back-pause.js |
| backupPartOf | 39120 | 4 | — | 0570-back-pause.js |
| plainObj | 39124 | 1 | — | 0570-back-pause.js |
| keptInner | 39126 | 1 | — | 0570-back-pause.js |
| nameOk | 39128 | 1 | — | 0570-back-pause.js |
| textOk | 39129 | 1 | — | 0570-back-pause.js |
| defVarOk | 39130 | 1 | — | 0570-back-pause.js |
| defFuncOk | 39131 | 1 | — | 0570-back-pause.js |
| symIdsOk | 39134 | 2 | — | 0570-back-pause.js |
| backupValue | 39137 | 57 | — | 0570-back-pause.js |
| backupCheck | 39197 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 39246 | 4 | — | 0570-back-pause.js |
| utf8Size | 39271 | 10 | — | 0570-back-pause.js |
| megabytes | 39281 | 1 | — | 0570-back-pause.js |
| groupedInt | 39282 | 1 | — | 0570-back-pause.js |
| backupOver | 39284 | 35 | — | 0570-back-pause.js |
| backupData | 39320 | 24 | — | 0570-back-pause.js |
| backupExport | 39344 | 31 | — | 0570-back-pause.js |
| backupSaved | 39376 | 12 | — | 0570-back-pause.js |
| backupImportPick | 39390 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 39408 | 13 | — | 0570-back-pause.js |
| backupArrived | 39422 | 7 | — | 0570-back-pause.js |
| backupSheet | 39430 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 39460 | 1 | — | 0570-back-pause.js |
| defineEach | 39462 | 13 | — | 0570-back-pause.js |
| backupApply | 39475 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 39526 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 39527 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 39560 | 3 | — | 0580-boot.js |
| activeSkin | 39563 | 1 | — | 0580-boot.js |
| skinFace | 39565 | 6 | — | 0580-boot.js |
| openSettingAt | 39572 | 8 | — | 0580-boot.js |
| openThemes | 39581 | 5 | — | 0580-boot.js |
| closeSkinTip | 39591 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 39592 | 21 | skinTip | 0580-boot.js |
| tellBars | 39616 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 39626 | 7 | — | 0580-boot.js |
| addKeyHint | 39634 | 4 | — | 0580-boot.js |
| syncKeyHints | 39638 | 6 | — | 0580-boot.js |
| fitKeyHints | 39646 | 13 | — | 0580-boot.js |
| applyTheme | 39660 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 39691 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 39716 | 18 | — | 0580-boot.js |
| chooseLanguage | 39737 | 5 | — | 0580-boot.js |
| langAutoLabel | 39743 | 5 | — | 0580-boot.js |
| langAutoNote | 39748 | 1 | — | 0580-boot.js |
| setLanguage | 39749 | 27 | — | 0580-boot.js |
| laterScript | 39805 | 23 | — | 0580-boot.js |
| holdTaps | 39830 | 18 | — | 0580-boot.js |
| readKatex | 39849 | 19 | — | 0580-boot.js |
| wordsMoved | 39872 | 7 | — | 0580-boot.js |
| afterStart | 39879 | 1 | — | 0580-boot.js |
| boot | 39880 | 38 | — | 0580-boot.js |
| startEngine | 39920 | 1 | engineTry | 0580-boot.js |
| tryEngine | 39922 | 47 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
| bootInTwo | 39969 | 7 | — | 0580-boot.js |
