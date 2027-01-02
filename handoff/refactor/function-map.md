# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 40,052、ページの関数の一番上の関数 1,842、共有の変数（let）119。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 25084 | 788 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 33501 | 752 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 32496 | 708 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 26521 | 534 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5930 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 34426 | 260 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| modelOverlay | 24828 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 27976 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 30242 | 239 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 15099 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 37358 | 209 | settings | 0520-settings.js |
| curveSolidShape | 18534 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 27191 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23913 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9925 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 21217 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 35586 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22906 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21989 | 172 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18757 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 12470 | 161 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| liquidMesh | 23705 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 32089 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 28417 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 19321 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 35277 | 146 | tools | 0480-tools-1.js |
| revShells | 18013 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 18277 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5228 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15828 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12640 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| editTarget | 2862 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| histPinned | 1906 | 7 | 9 | addToolLine, commitWork, keepResultLine, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| histNo | 1727 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11666 | 39 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1913 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2423 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 28598 | 5 | 3 | autoUpdateRates, openRates, tryEngine |
| olderLeft | 9052 | 4 | 3 | commitWork, drawOlder, renderHistory |
| selLast | 28741 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 32368 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1910 | 63 | 2 | keepLine, releaseKept |
| histSel | 1887 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1915 | 8 | 2 | liveCell, liveCellOff |
| page | 2191 | 8 | 2 | setPage, settingsChanged |
| sugData | 13830 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1889 | 5 | 2 | memAdd, memOp |
| backupTip | 39575 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1887 | 4 | 2 | closeNews, showNews |
| fromBand | 1916 | 4 | 2 | hideFromBand, showFromBand |
| committing | 5852 | 4 | 2 | commit, commitWork |
| stopping | 5852 | 4 | 2 | commit, commitWork |
| ansLater | 584 | 3 | 2 | ansAgain, ansBack |
| skinTip | 39640 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 352 | 2 | 2 | hideToast, toast |
| liveComposing | 1915 | 2 | 2 | liveCell, liveCellOff |
| refitT | 917 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 1003 | 1 | 2 | openSettings, saveSettings |
| previewAgain | 3672 | 1 | 2 | runPreview, stopPreview |
| commitWaiting | 5852 | 1 | 2 | commitWork, tryEngine |
| nextOpts | 13151 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13830 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 38258 | 1 | 2 | clearHistImport, importHistory |
| savingWhat | 38880 | 1 | 2 | fileSaved, saveText |
| S | 966 | 80 | 1 | openSettings |
| NF | 1035 | 46 | 1 | applyNumFmt |
| commaMode | 1035 | 32 | 1 | applyNumFmt |
| engineReady | 3672 | 13 | 1 | tryEngine |
| ansNos | 1745 | 10 | 1 | setAnsNos |
| PRO | 1285 | 6 | 1 | proChanged |
| dualKeys | 2423 | 6 | 1 | applyDualKeys |
| rpnKeys | 2378 | 5 | 1 | buildKeypad |
| digitsSeen | 29651 | 4 | 1 | digitsMark |
| histQuery | 1887 | 3 | 1 | closeHistSearch |
| histReveal | 1919 | 3 | 1 | revealHistLine |
| histTouching | 1929 | 3 | 1 | histTouchEnd |
| pinch | 2040 | 3 | 1 | bindPinch |
| engineName | 37770 | 3 | 1 | tryEngine |
| ansFromPage | 594 | 2 | 1 | setAnsFromPage |
| progEl | 2537 | 2 | 1 | progBand |
| rpnEl | 2737 | 2 | 1 | rpnPaint |
| previewTimer | 3672 | 2 | 1 | exprChanged |
| busyTimer | 5852 | 2 | 1 | commitWork |
| flashTimer | 6223 | 2 | 1 | flashRecorded |
| iRad | 16243 | 2 | 1 | computeCurveSolid |
| engineError | 37770 | 2 | 1 | tryEngine |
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
| openDetails | 10114 | 62 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 10177 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 10212 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 10233 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 11347 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11361 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11364 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11370 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11371 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11388 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11392 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11393 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11405 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11415 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11477 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11517 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11650 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11687 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11694 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11695 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11707 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11708 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11709 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11710 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11716 | 29 | histEdit | 0150-a-line-of-the.js |
| backToDraft | 11745 | 1 | — | 0150-a-line-of-the.js |
| markEditing | 11752 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11764 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11773 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11789 | 47 | — | 0150-a-line-of-the.js |
| liveCell | 11843 | 40 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11884 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11893 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11902 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11911 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11921 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11937 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11945 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11951 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11967 | 1 | — | 0150-a-line-of-the.js |
| endHistEdit | 11971 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11983 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11984 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11986 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11989 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11995 | 12 | — | 0150-a-line-of-the.js |
| mayHide | 12011 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 12012 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 12014 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 12021 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 12042 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 12053 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 12064 | 19 | — | 0150-a-line-of-the.js |
| ownAns | 12087 | 9 | — | 0150-a-line-of-the.js |
| heldFor | 12097 | 6 | — | 0150-a-line-of-the.js |
| memValue | 12107 | 6 | — | 0150-a-line-of-the.js |
| memPut | 12114 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 12122 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 12123 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 12172 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 12176 | 12 | — | 0150-a-line-of-the.js |
| recalcNamed | 12188 | 45 | — | 0150-a-line-of-the.js |
| spreadAsked | 12242 | 7 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 12254 | 14 | — | 0150-a-line-of-the.js |
| defAbove | 12272 | 1 | — | 0150-a-line-of-the.js |
| namesOf | 12273 | 1 | — | 0150-a-line-of-the.js |
| usedInDef | 12274 | 1 | — | 0150-a-line-of-the.js |
| namesPast | 12274 | 1 | — | 0150-a-line-of-the.js |
| nameGone | 12274 | 1 | — | 0150-a-line-of-the.js |
| ownNames | 12278 | 11 | — | 0150-a-line-of-the.js |
| staleNote | 12289 | 1 | — | 0150-a-line-of-the.js |
| goneMessage | 12290 | 1 | — | 0150-a-line-of-the.js |
| giveLine | 12296 | 16 | — | 0150-a-line-of-the.js |
| giveNames | 12313 | 6 | — | 0150-a-line-of-the.js |
| namesBack | 12320 | 7 | — | 0150-a-line-of-the.js |
| editDependents | 12331 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 12339 | 25 | — | 0150-a-line-of-the.js |
| isAnsNow | 12367 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 12369 | 14 | — | 0150-a-line-of-the.js |
| redrawEntries | 12383 | 11 | — | 0150-a-line-of-the.js |
| revealHistLine | 12398 | 32 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12431 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12445 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12452 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12453 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12465 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12470 | 161 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12632 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12642 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12660 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12669 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12690 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12696 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12717 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12723 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12733 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12748 | 25 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12781 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12786 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12825 | 12 | — | 0150-a-line-of-the.js |
| sheetName | 12853 | 4 | — | 0150-a-line-of-the.js |
| layers | 12857 | 17 | — | 0150-a-line-of-the.js |
| panel | 12876 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12921 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12996 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 13027 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 13044 | 50 | — | 0150-a-line-of-the.js |
| openRates | 13095 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 13125 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 13152 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 13157 | 14 | — | 0160-examples.js |
| runStarter | 13171 | 6 | nextOpts | 0160-examples.js |
| inRadians | 13181 | 1 | — | 0160-examples.js |
| useExample | 13323 | 4 | — | 0160-examples.js |
| openExamples | 13327 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 13363 | 8 | — | 0170-catalogs.js |
| readCatalog | 13378 | 33 | — | 0170-catalogs.js |
| addPrefixed | 13444 | 8 | — | 0170-catalogs.js |
| addCurrencies | 13452 | 7 | — | 0170-catalogs.js |
| catName | 13500 | 1 | — | 0170-catalogs.js |
| openCatalog | 13670 | 67 | — | 0170-catalogs.js |
| localName | 13742 | 8 | — | 0170-catalogs.js |
| catalogRow | 13750 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13790 | 6 | — | 0170-catalogs.js |
| argSep | 13798 | 1 | — | 0170-catalogs.js |
| syntaxText | 13799 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13810 | 4 | — | 0170-catalogs.js |
| useItem | 13814 | 5 | — | 0170-catalogs.js |
| unitText | 13857 | 5 | — | 0170-catalogs.js |
| loadSugData | 13862 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13869 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13897 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13913 | 15 | — | 0170-catalogs.js |
| unitsIn | 13930 | 14 | — | 0170-catalogs.js |
| unitNote | 13944 | 1 | — | 0170-catalogs.js |
| conversionChips | 13984 | 13 | — | 0170-catalogs.js |
| nameChips | 13999 | 40 | — | 0170-catalogs.js |
| ownChips | 14040 | 7 | — | 0170-catalogs.js |
| unitCategory | 14048 | 4 | — | 0170-catalogs.js |
| showSuggest | 14052 | 11 | — | 0170-catalogs.js |
| applySuggest | 14064 | 21 | — | 0170-catalogs.js |
| ARG_WORDS | 14090 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 14132 | 62 | — | 0170-catalogs.js |
| argContext | 14200 | 18 | — | 0170-catalogs.js |
| updateArgHint | 14218 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 14255 | 18 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 14289 | 1 | — | 0180-plot.js |
| topParts | 14291 | 12 | — | 0180-plot.js |
| topEquals | 14304 | 9 | — | 0180-plot.js |
| polarText | 14314 | 1 | — | 0180-plot.js |
| lineItems | 14316 | 28 | — | 0180-plot.js |
| equal2dKey | 14348 | 1 | — | 0180-plot.js |
| equal2dFor | 14349 | 9 | — | 0180-plot.js |
| plotItems | 14358 | 7 | — | 0180-plot.js |
| itemDefines | 14368 | 1 | — | 0180-plot.js |
| boxKind | 14383 | 1 | — | 0180-plot.js |
| tRange | 14385 | 1 | — | 0180-plot.js |
| sampleCurve | 14387 | 28 | — | 0180-plot.js |
| marchCells | 14417 | 48 | — | 0180-plot.js |
| gridAxis | 14465 | 1 | — | 0180-plot.js |
| computeImplicit | 14467 | 50 | — | 0180-plot.js |
| implicitWindow | 14518 | 8 | — | 0180-plot.js |
| shownExpr | 14529 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14541 | 1 | — | 0190-sliders.js |
| fkLetters | 14544 | 4 | — | 0190-sliders.js |
| sliderLetters | 14548 | 10 | — | 0190-sliders.js |
| withSliders | 14559 | 4 | — | 0190-sliders.js |
| sliderOf | 14566 | 9 | — | 0190-sliders.js |
| sliderSet | 14575 | 5 | — | 0190-sliders.js |
| sliderValues | 14580 | 5 | — | 0190-sliders.js |
| sliderShown | 14585 | 1 | — | 0190-sliders.js |
| sliderBox | 14588 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14716 | 22 | — | 0190-sliders.js |
| sliderGif | 14740 | 39 | — | 0190-sliders.js |
| frameWithBand | 14780 | 12 | — | 0190-sliders.js |
| closedCurve | 14794 | 6 | — | 0190-sliders.js |
| selfCrossings | 14806 | 35 | — | 0190-sliders.js |
| crossesItself | 14841 | 40 | — | 0190-sliders.js |
| polarCover | 14890 | 42 | — | 0190-sliders.js |
| overlapShare | 14932 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14972 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 15003 | 1 | — | 0190-sliders.js |
| curveValue | 15004 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 15025 | 23 | — | 0190-sliders.js |
| computeCurves | 15048 | 12 | — | 0190-sliders.js |
| curvesBox | 15061 | 8 | — | 0190-sliders.js |
| drawCurves | 15069 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 15089 | 10 | — | 0190-sliders.js |
| openPlot | 15099 | 213 | — | 0190-sliders.js |
| openPlotWith | 15320 | 30 | — | 0190-sliders.js |
| askEngine | 15355 | 4 | — | 0190-sliders.js |
| askNumber | 15364 | 4 | — | 0190-sliders.js |
| askText | 15370 | 1 | — | 0190-sliders.js |
| withoutC | 15374 | 8 | — | 0190-sliders.js |
| applyPending | 15383 | 45 | — | 0190-sliders.js |
| compute | 15442 | 100 | — | 0190-sliders.js |
| autoView | 15542 | 58 | — | 0190-sliders.js |
| ctlRoom | 15601 | 4 | — | 0190-sliders.js |
| withoutRoom | 15606 | 5 | — | 0190-sliders.js |
| gifRoom | 15612 | 5 | — | 0190-sliders.js |
| niceStep | 15617 | 6 | — | 0190-sliders.js |
| fmt | 15624 | 7 | — | 0190-sliders.js |
| gridValues | 15633 | 8 | — | 0190-sliders.js |
| viewOk | 15642 | 4 | — | 0190-sliders.js |
| draw | 15646 | 108 | — | 0190-sliders.js |
| gripX | 15756 | 1 | — | 0190-sliders.js |
| drawAreaEdges | 15757 | 28 | — | 0190-sliders.js |
| shortValue | 15787 | 10 | — | 0190-sliders.js |
| zoom | 15797 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15828 | 134 | — | 0190-sliders.js |
| showPoint | 15962 | 22 | — | 0190-sliders.js |
| setItems | 15985 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 16017 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 16065 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 16066 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 16071 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 16090 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 16094 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 16095 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 16110 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 16139 | 10 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 16153 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 16178 | 53 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 16241 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 16246 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 16247 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 16249 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 16253 | 10 | — | 0210-integrals-for-lengths-areas.js |
| arcText | 16265 | 13 | — | 0210-integrals-for-lengths-areas.js |
| symText | 16279 | 5 | — | 0210-integrals-for-lengths-areas.js |
| surfaceText | 16285 | 4 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 16294 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 16320 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 16338 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 16362 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 16374 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 16383 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 16386 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 16388 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 16396 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 16416 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 16439 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 16447 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 16449 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 16463 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 16489 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 16491 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 16497 | 15 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16519 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16521 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16541 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16564 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16570 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16578 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16600 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16631 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16637 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16647 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16679 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16699 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16701 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16711 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16729 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16737 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16746 | 27 | — | 0220-only-where-the-functions.js |
| intersectParts | 16776 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16788 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16801 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16803 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16808 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16814 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16815 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16817 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16818 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16825 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16835 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16843 | 51 | — | 0220-only-where-the-functions.js |
| cuspsOf | 16895 | 19 | — | 0220-only-where-the-functions.js |
| arcByValues | 16916 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16921 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16929 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16944 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16976 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 17045 | 65 | — | 0230-area.js |
| syncAreaBox | 17111 | 8 | — | 0230-area.js |
| setAreaOpen | 17121 | 11 | — | 0230-area.js |
| revToggled | 17134 | 11 | — | 0230-area.js |
| revFailed | 17153 | 6 | — | 0230-area.js |
| revLit | 17159 | 1 | — | 0230-area.js |
| revTo3d | 17160 | 25 | — | 0230-area.js |
| revHint | 17187 | 13 | — | 0230-area.js |
| revReady | 17202 | 7 | — | 0230-area.js |
| buildShapes | 17213 | 27 | — | 0230-area.js |
| buildShapes2d | 17240 | 1 | — | 0230-area.js |
| drawShape2d | 17243 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 17255 | 23 | — | 0230-area.js |
| areaG | 17278 | 1 | — | 0230-area.js |
| areaTyped | 17282 | 1 | — | 0230-area.js |
| areaPairChanged | 17283 | 69 | — | 0230-area.js |
| areaEdgeMoved | 17355 | 16 | — | 0230-area.js |
| findCrossings | 17375 | 52 | — | 0230-area.js |
| crossingsOver | 17430 | 12 | — | 0230-area.js |
| short | 17443 | 1 | — | 0230-area.js |
| splitRoots | 17445 | 8 | — | 0230-area.js |
| computeArea | 17456 | 12 | — | 0230-area.js |
| areaNotDrawn | 17469 | 10 | — | 0230-area.js |
| areaKey | 17480 | 4 | — | 0230-area.js |
| showAreaMode | 17484 | 7 | — | 0230-area.js |
| setAreaMode | 17491 | 11 | — | 0230-area.js |
| revealArea | 17503 | 9 | — | 0230-area.js |
| computeAreaOnly | 17513 | 95 | — | 0230-area.js |
| seriesY | 17610 | 11 | — | 0230-area.js |
| drawArea | 17621 | 88 | — | 0230-area.js |
| fmtK | 17710 | 5 | — | 0230-area.js |
| revState | 17716 | 4 | — | 0230-area.js |
| revUndoable | 17720 | 12 | — | 0230-area.js |
| revRestore | 17732 | 7 | — | 0230-area.js |
| revOpen | 17740 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17759 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17760 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17762 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17767 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17779 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17782 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17795 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17810 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17859 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17866 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17873 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17884 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17907 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17928 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17942 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17952 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17956 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 18011 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 18013 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 18159 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 18186 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 18277 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 18423 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 18455 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 18468 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 18484 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 18485 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 18487 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 18499 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 18512 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 18519 | 4 | — | 0240-solids-of-revolution.js |
| radText | 18523 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18534 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18740 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18757 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18923 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18941 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18944 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18968 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18988 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18995 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 19020 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 19033 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 19099 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 19212 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 19247 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 19260 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 19290 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 19312 | 1 | — | 0260-volume.js |
| shapeTo3d | 19314 | 7 | — | 0260-volume.js |
| buildVolume3d | 19321 | 146 | — | 0260-volume.js |
| volumeAuto | 19469 | 10 | — | 0260-volume.js |
| volumeAndSurface | 19481 | 7 | — | 0260-volume.js |
| drawSphere | 19490 | 26 | — | 0260-volume.js |
| clearVolume | 19517 | 8 | — | 0260-volume.js |
| setVolumeShade | 19527 | 15 | — | 0260-volume.js |
| solidNow | 19550 | 7 | — | 0260-volume.js |
| showSolidValues | 19557 | 17 | — | 0260-volume.js |
| solidRefresh | 19575 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19580 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19587 | 30 | — | 0260-volume.js |
| volumeSetup | 19618 | 10 | — | 0260-volume.js |
| realRegion | 19638 | 10 | — | 0260-volume.js |
| findRealRegion | 19648 | 58 | — | 0260-volume.js |
| signChanges | 19707 | 9 | — | 0260-volume.js |
| polar | 19716 | 1 | — | 0260-volume.js |
| regionExpr | 19719 | 6 | — | 0260-volume.js |
| regionNumeric | 19727 | 10 | — | 0260-volume.js |
| regionDigits | 19738 | 1 | — | 0260-volume.js |
| regionExact | 19744 | 1 | — | 0260-volume.js |
| regionIntegral | 19747 | 8 | — | 0260-volume.js |
| aboutValue | 19756 | 1 | — | 0260-volume.js |
| computeVolume | 19759 | 32 | — | 0260-volume.js |
| encOffer | 19794 | 9 | — | 0260-volume.js |
| computeSurface | 19805 | 71 | — | 0260-volume.js |
| encD | 19899 | 1 | — | 0260-volume.js |
| encGrid | 19901 | 5 | — | 0260-volume.js |
| encParts | 19907 | 22 | — | 0260-volume.js |
| encEdge | 19931 | 14 | — | 0260-volume.js |
| nearSimples | 19946 | 12 | — | 0260-volume.js |
| nearSimple | 19958 | 1 | — | 0260-volume.js |
| shiftSq | 19960 | 1 | — | 0260-volume.js |
| encValues | 19962 | 1 | — | 0260-volume.js |
| encRound | 19964 | 39 | — | 0260-volume.js |
| encRect | 20005 | 33 | — | 0260-volume.js |
| encSum | 20040 | 28 | — | 0260-volume.js |
| encNumeric | 20070 | 6 | — | 0260-volume.js |
| encText | 20077 | 12 | — | 0260-volume.js |
| encExpr | 20091 | 13 | — | 0260-volume.js |
| encIntegral | 20106 | 20 | — | 0260-volume.js |
| encRegion | 20129 | 34 | — | 0260-volume.js |
| computeEnclosed | 20164 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 20254 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 20255 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 20268 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 20280 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 20301 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 20303 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 20403 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 20476 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 20493 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 20493 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 20495 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 20503 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 20518 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 20526 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20532 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20567 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20577 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20589 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20673 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20679 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20688 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20767 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20769 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20778 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20803 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20834 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20900 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20920 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20933 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20944 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20945 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20951 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 21009 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 21010 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 21010 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 21011 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 21012 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 21013 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 21014 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 21051 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 21065 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 21066 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 21072 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 21096 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 21105 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 21140 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 21147 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 21150 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 21157 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 21175 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 21182 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 21210 | 6 | — | 0290-3d-plot-1.js |
| hexRgb | 21216 | 1 | — | 0290-3d-plot-1.js |
| build3d | 21217 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 21407 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 21420 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 21470 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 21478 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 21494 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21528 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21546 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21547 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21554 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21560 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21572 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21577 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21592 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21611 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21632 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21682 | 10 | — | 0290-3d-plot-1.js |
| labText | 21693 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21696 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21697 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21708 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21723 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21728 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21747 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21762 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21791 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21793 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21795 | 1 | — | 0290-3d-plot-1.js |
| digits | 21797 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21807 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21811 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21818 | 29 | — | 0290-3d-plot-1.js |
| digText | 21848 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21857 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21859 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21861 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21865 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21877 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21957 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21966 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21982 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21989 | 172 | — | 0290-3d-plot-1.js |
| legend3d | 22164 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 22191 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 22220 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 22241 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 22253 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 22266 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 22279 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 22337 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 22340 | 12 | — | 0290-3d-plot-1.js |
| specRims | 22369 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 22447 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 22478 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 22519 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22564 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22571 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22577 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22586 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22591 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22597 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22598 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22599 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22603 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22604 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22605 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22613 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22665 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22689 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22746 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22776 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22809 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22833 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22840 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22899 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22906 | 177 | — | 0300-3d-plot-2.js |
| matLook | 23117 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 23136 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 23179 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 23182 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 23183 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 23185 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 23189 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 23195 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 23310 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 23359 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 23379 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 23514 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23527 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23584 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23705 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23870 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23913 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 24114 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 24135 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 24137 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 24148 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 24167 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 24198 | 1 | — | 0310-3d-plot-3.js |
| pp | 24200 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 24203 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 24210 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 24220 | 5 | — | 0310-3d-plot-3.js |
| earClip | 24227 | 32 | — | 0310-3d-plot-3.js |
| revolve | 24265 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 24305 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 24313 | 5 | — | 0310-3d-plot-3.js |
| extrude | 24320 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 24350 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 24352 | 5 | — | 0310-3d-plot-3.js |
| headPts | 24359 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 24376 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 24390 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 24465 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24580 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24650 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24679 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24732 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24757 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24816 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24828 | 251 | — | 0310-3d-plot-3.js |
| modelData | 25080 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 25084 | 788 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25873 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25886 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25907 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25938 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 26158 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 26159 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 26161 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 26170 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 26171 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 26175 | 6 | — | 0330-shapes-area-length-volume.js |
| headVolume | 26183 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 26184 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 26190 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 26201 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 26202 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 26215 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 26248 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 26262 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 26282 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 26305 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 26329 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 26349 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 26366 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 26371 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 26377 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 26391 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 26392 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 26417 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 26443 | 11 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 26457 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 26481 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 26494 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 26521 | 534 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 27065 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 27071 | 1 | — | 0340-solid-from-a-profile.js |
| pfRises | 27075 | 1 | — | 0340-solid-from-a-profile.js |
| pfDec | 27076 | 1 | — | 0340-solid-from-a-profile.js |
| pfFrom | 27077 | 5 | — | 0340-solid-from-a-profile.js |
| pfPoints | 27083 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 27102 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 27160 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 27164 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 27170 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 27178 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 27191 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 27396 | 50 | sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 27453 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 27456 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 27459 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 27460 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 27461 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 27487 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 27494 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 27506 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 27515 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 27535 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27558 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27564 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27568 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27587 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27625 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27669 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27703 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27705 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27706 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27712 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27714 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27726 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27739 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27751 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27762 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27781 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27794 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27816 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27823 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27835 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27840 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27885 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27913 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27928 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27976 | 247 | — | 0370-volume-from-measured-values.js |
| showSphere | 28224 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 28249 | 14 | — | 0380-user-definitions.js |
| noteNames | 28264 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 28283 | 8 | — | 0380-user-definitions.js |
| noArgument | 28292 | 1 | — | 0380-user-definitions.js |
| savedForm | 28294 | 5 | — | 0380-user-definitions.js |
| defineAgain | 28299 | 30 | — | 0380-user-definitions.js |
| renameDef | 28333 | 9 | — | 0380-user-definitions.js |
| keepSaved | 28344 | 5 | — | 0380-user-definitions.js |
| defsNow | 28394 | 4 | — | 0380-user-definitions.js |
| definitionBack | 28400 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 28416 | 1 | — | 0380-user-definitions.js |
| openDefs | 28417 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 28572 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 28580 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 28599 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28634 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28645 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28646 | 5 | — | 0400-history-search-selection.js |
| againFor | 28654 | 1 | — | 0400-history-search-selection.js |
| openHistSearch | 28661 | 6 | — | 0400-history-search-selection.js |
| closeHistSearch | 28668 | 8 | histQuery | 0400-history-search-selection.js |
| filterSoon | 28678 | 4 | — | 0400-history-search-selection.js |
| filterHistory | 28682 | 27 | — | 0400-history-search-selection.js |
| fitSelBar | 28730 | 9 | — | 0400-history-search-selection.js |
| openHistSelect | 28742 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28763 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28775 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28788 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28801 | 1 | — | 0400-history-search-selection.js |
| selParts | 28805 | 9 | — | 0400-history-search-selection.js |
| updateSelected | 28814 | 46 | — | 0400-history-search-selection.js |
| selKey | 28865 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28866 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28890 | 22 | — | 0400-history-search-selection.js |
| lineDecimal | 28919 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28927 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28956 | 6 | — | 0400-history-search-selection.js |
| sameUnit | 28963 | 12 | — | 0400-history-search-selection.js |
| numbersOf | 28977 | 15 | — | 0400-history-search-selection.js |
| putSum | 28993 | 37 | — | 0400-history-search-selection.js |
| selMore | 29030 | 37 | — | 0400-history-search-selection.js |
| numbersTo | 29068 | 5 | — | 0400-history-search-selection.js |
| copySelected | 29073 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 29085 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 29086 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 29102 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 29111 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 29149 | 12 | — | 0410-memory-keys.js |
| memDecimal | 29163 | 7 | — | 0410-memory-keys.js |
| showMemory | 29170 | 12 | — | 0410-memory-keys.js |
| memOp | 29188 | 19 | memory | 0410-memory-keys.js |
| unitNow | 29208 | 1 | — | 0410-memory-keys.js |
| memRecall | 29217 | 3 | — | 0410-memory-keys.js |
| memAdd | 29222 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_251 | 29296 | 5 | — | 0420-what-is-new.js |
| NEWS_25 | 29301 | 13 | — | 0420-what-is-new.js |
| NEWS_24 | 29316 | 17 | — | 0420-what-is-new.js |
| NEWS_231 | 29334 | 15 | — | 0420-what-is-new.js |
| NEWS_23 | 29349 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 29366 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 29371 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 29388 | 9 | — | 0420-what-is-new.js |
| newsOlder | 29398 | 5 | — | 0420-what-is-new.js |
| CARDS | 29405 | 10 | — | 0420-what-is-new.js |
| tryTextbook | 29416 | 5 | — | 0420-what-is-new.js |
| closeNews | 29423 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 29424 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 29468 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 29491 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 29492 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 29495 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 29506 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 29508 | 4 | — | 0430-display-digits-per-screen.js |
| deviceRegion | 29536 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 29542 | 7 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 29550 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 29555 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 29564 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 29614 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 29616 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 29632 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 29642 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 29652 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 29660 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 29662 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 29683 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 29705 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 29723 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 29732 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 29749 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 29752 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 29758 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 29767 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 29777 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 29788 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29813 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29817 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29824 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29845 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29846 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29860 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29866 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29872 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29887 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29991 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29998 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 30026 | 4 | — | 0440-everyday-calculations.js |
| readBox | 30032 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 30041 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 30048 | 4 | — | 0440-everyday-calculations.js |
| monthsOf | 30055 | 1 | — | 0440-everyday-calculations.js |
| decOf | 30061 | 3 | — | 0440-everyday-calculations.js |
| decShown | 30066 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 30071 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 30072 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 30073 | 7 | — | 0440-everyday-calculations.js |
| numBox | 30082 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 30087 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 30098 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 30105 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 30129 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 30132 | 12 | — | 0440-everyday-calculations.js |
| notNumber | 30146 | 1 | — | 0440-everyday-calculations.js |
| oddBox | 30147 | 4 | — | 0440-everyday-calculations.js |
| toolSaved | 30156 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 30187 | 1 | — | 0440-everyday-calculations.js |
| taxRates | 30197 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 30202 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 30205 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 30208 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 30212 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 30223 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 30242 | 239 | — | 0440-everyday-calculations.js |
| showTable | 30483 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 30500 | 1 | — | 0440-everyday-calculations.js |
| csvText | 30502 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 30510 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 30514 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 30521 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 30530 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 30537 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 30544 | 14 | — | 0440-everyday-calculations.js |
| ROUNDING | 30567 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 30568 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 30572 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 30584 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 30598 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 30660 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 30693 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 30780 | 13 | — | 0440-everyday-calculations.js |
| moneyExamples | 30797 | 4 | — | 0440-everyday-calculations.js |
| amountSaid | 30802 | 6 | — | 0440-everyday-calculations.js |
| openSplitTool | 30808 | 33 | — | 0440-everyday-calculations.js |
| fxOf | 30846 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 30848 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30850 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30853 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30860 | 1 | — | 0440-everyday-calculations.js |
| grown | 30863 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30865 | 77 | — | 0440-everyday-calculations.js |
| yearLabel | 30945 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30947 | 34 | — | 0440-everyday-calculations.js |
| investLine | 30987 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 30994 | 1 | — | 0445-everyday-calculations-2.js |
| money | 30996 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 30997 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 30999 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 30999 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 31001 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 31003 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 31006 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 31010 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 31010 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 31012 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 31013 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 31014 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 31016 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 31018 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 31031 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 31035 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 31036 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 31040 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 31099 | 12 | — | 0445-everyday-calculations-2.js |
| buyLines | 31111 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 31121 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 31219 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 31293 | 49 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 31344 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 31421 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 31465 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 31475 | 58 | — | 0445-everyday-calculations-2.js |
| eraOf | 31537 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 31544 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 31546 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 31566 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 31567 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 31568 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 31570 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 31573 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 31574 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 31620 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 31635 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 31639 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 31645 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 31651 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 31698 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 31714 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 31716 | 5 | — | 0460-statistics-1.js |
| statNum | 31722 | 12 | — | 0460-statistics-1.js |
| statNumAll | 31737 | 5 | — | 0460-statistics-1.js |
| statVal | 31746 | 4 | — | 0460-statistics-1.js |
| statPlain | 31758 | 3 | — | 0460-statistics-1.js |
| statTextTo | 31769 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 31781 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 31793 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 31806 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 31813 | 4 | — | 0460-statistics-1.js |
| statMedian | 31823 | 1 | — | 0460-statistics-1.js |
| statSum | 31827 | 5 | — | 0460-statistics-1.js |
| statDevs | 31834 | 4 | — | 0460-statistics-1.js |
| statOne | 31839 | 17 | — | 0460-statistics-1.js |
| allSame | 31859 | 1 | — | 0460-statistics-1.js |
| statLine | 31862 | 17 | — | 0460-statistics-1.js |
| statR2 | 31882 | 9 | — | 0460-statistics-1.js |
| statModels | 31892 | 112 | — | 0460-statistics-1.js |
| NOTE_EX | 32017 | 5 | — | 0460-statistics-1.js |
| noteAmount | 32031 | 1 | — | 0460-statistics-1.js |
| notePut | 32032 | 1 | — | 0460-statistics-1.js |
| noteSum | 32033 | 1 | — | 0460-statistics-1.js |
| cellPut | 32036 | 1 | — | 0460-statistics-1.js |
| cellSum | 32037 | 1 | — | 0460-statistics-1.js |
| noteExpand | 32038 | 21 | — | 0460-statistics-1.js |
| slipKey | 32087 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 32089 | 155 | — | 0460-statistics-1.js |
| importDecode | 32261 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 32279 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 32300 | 7 | — | 0460-statistics-1.js |
| importParse | 32308 | 33 | — | 0460-statistics-1.js |
| importFailText | 32341 | 12 | — | 0460-statistics-1.js |
| messageSheet | 32355 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 32370 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 32446 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 32470 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 32476 | 2 | — | 0460-statistics-1.js |
| noteWord | 32480 | 1 | — | 0460-statistics-1.js |
| noteUses | 32482 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 32496 | 708 | statImport | 0460-statistics-1.js |
| statLgamma | 33209 | 9 | — | 0470-statistics-2.js |
| DISTS | 33219 | 7 | — | 0470-statistics-2.js |
| distCheck | 33228 | 7 | — | 0470-statistics-2.js |
| distPdf | 33236 | 14 | — | 0470-statistics-2.js |
| distMoments | 33271 | 7 | — | 0470-statistics-2.js |
| distRange | 33278 | 8 | — | 0470-statistics-2.js |
| distExpr | 33292 | 14 | — | 0470-statistics-2.js |
| chisqQuantile | 33307 | 12 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 33327 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 33370 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 33398 | 15 | — | 0470-statistics-2.js |
| niceTicks | 33414 | 8 | — | 0470-statistics-2.js |
| tickNum | 33422 | 1 | — | 0470-statistics-2.js |
| binStep | 33426 | 10 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 33437 | 1 | — | 0470-statistics-2.js |
| fitLocked | 33439 | 1 | — | 0470-statistics-2.js |
| statsNow | 33445 | 1 | — | 0470-statistics-2.js |
| statsWith | 33452 | 7 | — | 0470-statistics-2.js |
| statOneDec | 33464 | 20 | — | 0470-statistics-2.js |
| statSqrt | 33487 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 33501 | 752 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 34257 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 34263 | 5 | — | 0470-statistics-2.js |
| unitKind | 34281 | 1 | — | 0470-statistics-2.js |
| convUnits | 34284 | 1 | — | 0470-statistics-2.js |
| unitShort | 34286 | 1 | — | 0470-statistics-2.js |
| unitName | 34288 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 34290 | 1 | — | 0470-statistics-2.js |
| unitKindName | 34291 | 1 | — | 0470-statistics-2.js |
| unitGroup | 34293 | 1 | — | 0470-statistics-2.js |
| unitBeside | 34295 | 4 | — | 0470-statistics-2.js |
| plainText | 34305 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 34307 | 6 | — | 0470-statistics-2.js |
| currencySign | 34314 | 6 | — | 0470-statistics-2.js |
| currencyOtherSigns | 34321 | 5 | — | 0470-statistics-2.js |
| unitFlag | 34327 | 1 | — | 0470-statistics-2.js |
| usualUnits | 34329 | 2 | — | 0470-statistics-2.js |
| lastUnits | 34332 | 1 | — | 0470-statistics-2.js |
| unitParts | 34334 | 13 | — | 0470-statistics-2.js |
| unitWords | 34348 | 1 | — | 0470-statistics-2.js |
| unitFind | 34350 | 21 | — | 0470-statistics-2.js |
| pickUnit | 34372 | 33 | — | 0470-statistics-2.js |
| openConverter | 34407 | 5 | — | 0470-statistics-2.js |
| convertPane | 34419 | 6 | — | 0470-statistics-2.js |
| buildConverter | 34426 | 260 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolMatches | 34890 | 7 | — | 0480-tools-1.js |
| toolTexts | 34902 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 34915 | 1 | — | 0480-tools-1.js |
| loadIT0 | 34924 | 4 | — | 0480-tools-1.js |
| toolMoment | 34933 | 1 | — | 0480-tools-1.js |
| toolCopy | 34934 | 1 | — | 0480-tools-1.js |
| toolKeep | 34935 | 1 | — | 0480-tools-1.js |
| toolMemo | 34937 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 34938 | 1 | — | 0480-tools-1.js |
| itApi | 34939 | 8 | — | 0480-tools-1.js |
| loadCAD | 34948 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 34954 | 4 | — | 0480-tools-1.js |
| cadApi | 34958 | 12 | — | 0480-tools-1.js |
| openCAD | 34970 | 4 | — | 0480-tools-1.js |
| pickCad | 34976 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 35001 | 8 | — | 0480-tools-1.js |
| cadArrived | 35009 | 26 | — | 0480-tools-1.js |
| loadAR | 35036 | 1 | — | 0480-tools-1.js |
| loadAR0 | 35039 | 4 | — | 0480-tools-1.js |
| arApi | 35045 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 35052 | 3 | — | 0480-tools-1.js |
| loadTech | 35058 | 4 | — | 0480-tools-1.js |
| jsonOf | 35062 | 1 | — | 0480-tools-1.js |
| techApi | 35063 | 23 | — | 0480-tools-1.js |
| openTech | 35086 | 3 | — | 0480-tools-1.js |
| openToolLine | 35090 | 1 | — | 0480-tools-1.js |
| itKindOf | 35095 | 17 | — | 0480-tools-1.js |
| itWork | 35112 | 4 | — | 0480-tools-1.js |
| itPreview | 35117 | 8 | — | 0480-tools-1.js |
| itCommit | 35126 | 13 | — | 0480-tools-1.js |
| updateItBand | 35142 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 35158 | 3 | — | 0480-tools-1.js |
| useTool | 35161 | 12 | — | 0480-tools-1.js |
| toolRow | 35173 | 5 | — | 0480-tools-1.js |
| openTools | 35179 | 61 | — | 0480-tools-1.js |
| PH_CATS | 35249 | 2 | — | 0480-tools-1.js |
| PV | 35252 | 23 | — | 0480-tools-1.js |
| PHYS | 35277 | 146 | — | 0480-tools-1.js |
| typedSig | 35425 | 8 | — | 0480-tools-1.js |
| sigRound | 35437 | 17 | — | 0480-tools-1.js |
| unitShow | 35455 | 1 | — | 0480-tools-1.js |
| supNum | 35456 | 1 | — | 0480-tools-1.js |
| unitDim | 35459 | 8 | — | 0480-tools-1.js |
| closedExpr | 35470 | 1 | — | 0480-tools-1.js |
| physValue | 35471 | 16 | — | 0480-tools-1.js |
| physParse | 35488 | 6 | — | 0480-tools-1.js |
| physAsk | 35507 | 1 | — | 0480-tools-1.js |
| physGate | 35509 | 25 | — | 0480-tools-1.js |
| physSolve | 35534 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 35586 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 35783 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 35784 | 1 | — | 0480-tools-1.js |
| prRng | 35787 | 5 | — | 0480-tools-1.js |
| prGcd | 35792 | 1 | — | 0480-tools-1.js |
| prQ | 35793 | 1 | — | 0480-tools-1.js |
| prQtext | 35794 | 1 | — | 0480-tools-1.js |
| prPoly | 35797 | 9 | — | 0480-tools-1.js |
| prMake | 35807 | 75 | — | 0480-tools-1.js |
| prSteps | 35883 | 1 | — | 0480-tools-1.js |
| prAsk | 35884 | 6 | — | 0480-tools-1.js |
| prAnswer | 35891 | 8 | — | 0480-tools-1.js |
| prParts | 35900 | 7 | — | 0480-tools-1.js |
| prJudge | 35908 | 23 | — | 0480-tools-1.js |
| prHint | 35932 | 11 | — | 0480-tools-1.js |
| prRedo | 35943 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 35944 | 1 | — | 0480-tools-1.js |
| prRedoDel | 35945 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 35949 | 2 | — | 0480-tools-1.js |
| prIsIT | 35951 | 1 | — | 0480-tools-1.js |
| prSub | 35952 | 1 | — | 0480-tools-1.js |
| prGroup4 | 35953 | 1 | — | 0480-tools-1.js |
| prMakeIT | 35954 | 76 | — | 0480-tools-1.js |
| prAskIT | 36030 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 36056 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 36068 | 18 | — | 0480-tools-1.js |
| prHintIT | 36087 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 36115 | 32 | — | 0480-tools-1.js |
| itGoName | 36263 | 6 | — | 0490-tools-2.js |
| itGo | 36269 | 4 | — | 0490-tools-2.js |
| itIndexInto | 36274 | 23 | — | 0490-tools-2.js |
| openITIndex | 36297 | 12 | — | 0490-tools-2.js |
| prPrintPage | 36311 | 13 | — | 0490-tools-2.js |
| prPrint | 36324 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 36334 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 36444 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 36528 | 1 | — | 0490-tools-2.js |
| cardOf | 36537 | 1 | — | 0490-tools-2.js |
| levelName | 36538 | 1 | — | 0490-tools-2.js |
| openLearn | 36539 | 31 | — | 0490-tools-2.js |
| cardGraph | 36571 | 37 | — | 0490-tools-2.js |
| cardExample | 36612 | 18 | — | 0490-tools-2.js |
| cardSection | 36630 | 1 | — | 0490-tools-2.js |
| symLearned | 36647 | 1 | — | 0490-tools-2.js |
| symDictInto | 36648 | 25 | — | 0490-tools-2.js |
| symExample | 36677 | 7 | — | 0490-tools-2.js |
| symSlider | 36685 | 28 | — | 0490-tools-2.js |
| openSymCard | 36714 | 25 | — | 0490-tools-2.js |
| openSymPractice | 36741 | 33 | — | 0490-tools-2.js |
| openCard | 36775 | 35 | — | 0490-tools-2.js |
| autoArgs | 36811 | 1 | — | 0490-tools-2.js |
| openAutoCard | 36812 | 27 | — | 0490-tools-2.js |
| keyWhere | 36843 | 8 | — | 0490-tools-2.js |
| howShown | 36851 | 1 | — | 0490-tools-2.js |
| howGo | 36852 | 1 | — | 0490-tools-2.js |
| howRow | 36853 | 9 | — | 0490-tools-2.js |
| cardForLine | 36863 | 24 | — | 0490-tools-2.js |
| cardKeys | 36888 | 1 | — | 0490-tools-2.js |
| cardHow | 36893 | 7 | — | 0490-tools-2.js |
| lsE | 36901 | 1 | — | 0490-tools-2.js |
| lsS | 36902 | 1 | — | 0490-tools-2.js |
| ownText | 36904 | 1 | — | 0490-tools-2.js |
| lessonFill | 36915 | 10 | — | 0490-tools-2.js |
| prHow | 36927 | 1 | — | 0490-tools-2.js |
| unitSheet | 36930 | 10 | — | 0490-tools-2.js |
| newestLine | 36943 | 1 | — | 0490-tools-2.js |
| openToolId | 36944 | 1 | — | 0490-tools-2.js |
| open3dTry | 36946 | 7 | — | 0490-tools-2.js |
| needLine | 36953 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 36954 | 36 | — | 0490-tools-2.js |
| openAppCard | 36990 | 9 | — | 0490-tools-2.js |
| ownFormulas | 37009 | 4 | — | 0490-tools-2.js |
| openAreaTool | 37014 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 37022 | 7 | — | 0490-tools-2.js |
| TYPED_FORMS | 37032 | 22 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 37066 | 8 | — | 0500-lists.js |
| openLists | 37074 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 37098 | 2 | — | 0510-result-actions.js |
| copyActs | 37100 | 1 | — | 0510-result-actions.js |
| valueSheet | 37101 | 6 | — | 0510-result-actions.js |
| resultSheet | 37115 | 11 | — | 0510-result-actions.js |
| shownToEngine | 37128 | 7 | — | 0510-result-actions.js |
| keepResult | 37143 | 8 | — | 0510-result-actions.js |
| keepResultLine | 37153 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| settingsSearch | 37334 | 24 | — | 0520-settings.js |
| openSettings | 37358 | 209 | S, lastSaved | 0520-settings.js |
| settingsChanged | 37567 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 37609 | 1 | — | 0520-settings.js |
| updateChips | 37610 | 12 | — | 0520-settings.js |
| fitBar | 37630 | 6 | — | 0520-settings.js |
| fitEntry | 37655 | 33 | — | 0520-settings.js |
| fieldInSight | 37690 | 6 | — | 0520-settings.js |
| setPrecisionNow | 37700 | 10 | — | 0520-settings.js |
| precisionOther | 37711 | 6 | — | 0520-settings.js |
| cycle | 37717 | 7 | — | 0520-settings.js |
| quickNow | 37728 | 1 | — | 0520-settings.js |
| quickSheet | 37729 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 37751 | 6 | — | 0520-settings.js |
| saveSettings | 37762 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 37780 | 5 | — | 0530-about.js |
| shareApp | 37786 | 6 | — | 0530-about.js |
| sendFeedback | 37794 | 9 | — | 0530-about.js |
| openAbout | 37803 | 53 | — | 0530-about.js |
| loadLicenses | 37857 | 10 | — | 0530-about.js |
| openLicenses | 37867 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 37896 | 1 | — | 0540-pro.js |
| proPrompt | 37902 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 37939 | 5 | — | 0540-pro.js |
| openTerms | 37947 | 1 | — | 0540-pro.js |
| cautionLine | 37953 | 4 | — | 0540-pro.js |
| joinSentences | 37958 | 4 | — | 0540-pro.js |
| PRO_FIXED | 37963 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 37975 | 1 | — | 0540-pro.js |
| PRO_LINE | 37977 | 24 | — | 0540-pro.js |
| PRO_INFO | 38002 | 32 | — | 0540-pro.js |
| proFeatures | 38038 | 7 | — | 0540-pro.js |
| proIco | 38068 | 6 | — | 0540-pro.js |
| freeFeatures | 38075 | 6 | — | 0540-pro.js |
| openPro | 38081 | 7 | — | 0540-pro.js |
| proStrip | 38092 | 18 | — | 0540-pro.js |
| fillPro | 38110 | 78 | — | 0540-pro.js |
| buyPro | 38188 | 4 | — | 0540-pro.js |
| restorePro | 38192 | 5 | — | 0540-pro.js |
| proChanged | 38198 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 38214 | 30 | — | 0550-export.js |
| plainNumber | 38249 | 4 | — | 0550-export.js |
| clearHistImport | 38261 | 4 | histImport | 0550-export.js |
| importHistory | 38265 | 6 | histImport | 0550-export.js |
| csvContext | 38286 | 6 | — | 0550-export.js |
| readContext | 38292 | 13 | — | 0550-export.js |
| mapSnapshot | 38305 | 1 | — | 0550-export.js |
| fitFormOk | 38310 | 1 | — | 0550-export.js |
| histArith | 38311 | 1 | — | 0550-export.js |
| histValueOk | 38312 | 1 | — | 0550-export.js |
| saysExact | 38315 | 1 | — | 0550-export.js |
| keptValueOk | 38316 | 1 | — | 0550-export.js |
| histDec | 38324 | 1 | — | 0550-export.js |
| histValueCell | 38343 | 1 | — | 0550-export.js |
| histSolFits | 38346 | 9 | — | 0550-export.js |
| histValueFits | 38358 | 21 | — | 0550-export.js |
| histToolFromFile | 38383 | 15 | — | 0550-export.js |
| exprForm | 38402 | 1 | — | 0550-export.js |
| histKeyExpr | 38403 | 1 | — | 0550-export.js |
| histFromComma | 38405 | 7 | — | 0550-export.js |
| histFromFile | 38416 | 6 | — | 0550-export.js |
| histExprFromFile | 38425 | 4 | — | 0550-export.js |
| histMinute | 38431 | 1 | — | 0550-export.js |
| histFileSame | 38444 | 23 | — | 0550-export.js |
| histAnswerKey | 38470 | 6 | — | 0550-export.js |
| histSameLine | 38479 | 2 | — | 0550-export.js |
| renumberRead | 38485 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 38500 | 6 | — | 0550-export.js |
| parseHistoryFile | 38507 | 102 | — | 0550-export.js |
| histCsvKey | 38635 | 1 | — | 0550-export.js |
| readHistoryFile | 38644 | 85 | histPinned | 0550-export.js |
| historyFileText | 38733 | 1 | — | 0550-export.js |
| exportHistory | 38736 | 18 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 38760 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 38765 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 38773 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 38783 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 38789 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 38798 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 38816 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 38846 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 38869 | 7 | — | 0560-quick-ways-into-the.js |
| saveText | 38881 | 11 | savingWhat | 0560-quick-ways-into-the.js |
| fileSaved | 38892 | 15 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 38933 | 7 | — | 0570-back-pause.js |
| resetKeys | 38944 | 5 | — | 0570-back-pause.js |
| resetSheet | 38949 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 38974 | 12 | — | 0570-back-pause.js |
| undoReady | 38988 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 38992 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 38994 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 38997 | 7 | — | 0570-back-pause.js |
| resetAll | 39004 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 39034 | 5 | — | 0570-back-pause.js |
| putBackDefs | 39043 | 23 | — | 0570-back-pause.js |
| defsOf | 39066 | 1 | — | 0570-back-pause.js |
| namesGone | 39068 | 10 | — | 0570-back-pause.js |
| putBackLater | 39081 | 7 | — | 0570-back-pause.js |
| lostSheet | 39090 | 10 | — | 0570-back-pause.js |
| resetUndo | 39100 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 39161 | 7 | — | 0570-back-pause.js |
| backupPartOf | 39170 | 4 | — | 0570-back-pause.js |
| plainObj | 39174 | 1 | — | 0570-back-pause.js |
| keptInner | 39176 | 1 | — | 0570-back-pause.js |
| nameOk | 39178 | 1 | — | 0570-back-pause.js |
| textOk | 39179 | 1 | — | 0570-back-pause.js |
| defVarOk | 39180 | 1 | — | 0570-back-pause.js |
| defFuncOk | 39181 | 1 | — | 0570-back-pause.js |
| symIdsOk | 39184 | 2 | — | 0570-back-pause.js |
| backupValue | 39187 | 57 | — | 0570-back-pause.js |
| backupCheck | 39247 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 39296 | 4 | — | 0570-back-pause.js |
| utf8Size | 39321 | 10 | — | 0570-back-pause.js |
| megabytes | 39331 | 1 | — | 0570-back-pause.js |
| groupedInt | 39332 | 1 | — | 0570-back-pause.js |
| backupOver | 39334 | 35 | — | 0570-back-pause.js |
| backupData | 39370 | 24 | — | 0570-back-pause.js |
| backupExport | 39394 | 31 | — | 0570-back-pause.js |
| backupSaved | 39426 | 12 | — | 0570-back-pause.js |
| backupImportPick | 39440 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 39458 | 13 | — | 0570-back-pause.js |
| backupArrived | 39472 | 7 | — | 0570-back-pause.js |
| backupSheet | 39480 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 39510 | 1 | — | 0570-back-pause.js |
| defineEach | 39512 | 13 | — | 0570-back-pause.js |
| backupApply | 39525 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 39576 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 39577 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 39610 | 3 | — | 0580-boot.js |
| activeSkin | 39613 | 1 | — | 0580-boot.js |
| skinFace | 39615 | 6 | — | 0580-boot.js |
| openSettingAt | 39622 | 8 | — | 0580-boot.js |
| openThemes | 39631 | 5 | — | 0580-boot.js |
| closeSkinTip | 39641 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 39642 | 21 | skinTip | 0580-boot.js |
| tellBars | 39666 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 39676 | 7 | — | 0580-boot.js |
| addKeyHint | 39684 | 4 | — | 0580-boot.js |
| syncKeyHints | 39688 | 6 | — | 0580-boot.js |
| fitKeyHints | 39696 | 13 | — | 0580-boot.js |
| applyTheme | 39710 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 39741 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 39766 | 18 | — | 0580-boot.js |
| chooseLanguage | 39787 | 5 | — | 0580-boot.js |
| langAutoLabel | 39793 | 5 | — | 0580-boot.js |
| langAutoNote | 39798 | 1 | — | 0580-boot.js |
| setLanguage | 39799 | 27 | — | 0580-boot.js |
| laterScript | 39855 | 23 | — | 0580-boot.js |
| holdTaps | 39880 | 18 | — | 0580-boot.js |
| readKatex | 39899 | 19 | — | 0580-boot.js |
| wordsMoved | 39922 | 7 | — | 0580-boot.js |
| afterStart | 39929 | 1 | — | 0580-boot.js |
| boot | 39930 | 38 | — | 0580-boot.js |
| startEngine | 39970 | 1 | engineTry | 0580-boot.js |
| tryEngine | 39972 | 47 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
| bootInTwo | 40019 | 7 | — | 0580-boot.js |
