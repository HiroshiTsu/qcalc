# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 40,017、ページの関数の一番上の関数 1,840、共有の変数（let）119。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 25071 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 33466 | 752 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 32461 | 708 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 26506 | 534 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5930 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 34391 | 260 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| modelOverlay | 24815 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 27961 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 30191 | 244 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 15094 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 37323 | 209 | settings | 0520-settings.js |
| curveSolidShape | 18520 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 27176 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23900 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9926 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 21204 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 35551 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22893 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21976 | 172 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18743 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 12464 | 161 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| liquidMesh | 23692 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 32054 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 28402 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 19307 | 147 | volume (3D graph) | 0260-volume.js |
| PHYS | 35242 | 146 | tools | 0480-tools-1.js |
| revShells | 17999 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 18263 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5228 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15814 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12634 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| editTarget | 2862 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| histPinned | 1906 | 7 | 9 | addToolLine, commitWork, keepResultLine, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| histNo | 1727 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11667 | 39 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1913 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2423 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 28583 | 5 | 3 | autoUpdateRates, openRates, tryEngine |
| olderLeft | 9053 | 4 | 3 | commitWork, drawOlder, renderHistory |
| selLast | 28722 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 32333 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1910 | 63 | 2 | keepLine, releaseKept |
| histSel | 1887 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1915 | 8 | 2 | liveCell, liveCellOff |
| page | 2191 | 8 | 2 | setPage, settingsChanged |
| sugData | 13825 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1889 | 5 | 2 | memAdd, memOp |
| backupTip | 39540 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1887 | 4 | 2 | closeNews, showNews |
| fromBand | 1916 | 4 | 2 | hideFromBand, showFromBand |
| committing | 5852 | 4 | 2 | commit, commitWork |
| stopping | 5852 | 4 | 2 | commit, commitWork |
| ansLater | 584 | 3 | 2 | ansAgain, ansBack |
| skinTip | 39605 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 352 | 2 | 2 | hideToast, toast |
| liveComposing | 1915 | 2 | 2 | liveCell, liveCellOff |
| refitT | 917 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 1003 | 1 | 2 | openSettings, saveSettings |
| previewAgain | 3672 | 1 | 2 | runPreview, stopPreview |
| commitWaiting | 5852 | 1 | 2 | commitWork, tryEngine |
| nextOpts | 13146 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13825 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 38223 | 1 | 2 | clearHistImport, importHistory |
| savingWhat | 38845 | 1 | 2 | fileSaved, saveText |
| S | 966 | 80 | 1 | openSettings |
| NF | 1035 | 46 | 1 | applyNumFmt |
| commaMode | 1035 | 32 | 1 | applyNumFmt |
| engineReady | 3672 | 13 | 1 | tryEngine |
| ansNos | 1745 | 10 | 1 | setAnsNos |
| PRO | 1285 | 6 | 1 | proChanged |
| dualKeys | 2423 | 6 | 1 | applyDualKeys |
| rpnKeys | 2378 | 5 | 1 | buildKeypad |
| digitsSeen | 29600 | 4 | 1 | digitsMark |
| histQuery | 1887 | 3 | 1 | closeHistSearch |
| histReveal | 1919 | 3 | 1 | revealHistLine |
| histTouching | 1929 | 3 | 1 | histTouchEnd |
| pinch | 2040 | 3 | 1 | bindPinch |
| engineName | 37735 | 3 | 1 | tryEngine |
| ansFromPage | 594 | 2 | 1 | setAnsFromPage |
| progEl | 2537 | 2 | 1 | progBand |
| rpnEl | 2737 | 2 | 1 | rpnPaint |
| previewTimer | 3672 | 2 | 1 | exprChanged |
| busyTimer | 5852 | 2 | 1 | commitWork |
| flashTimer | 6223 | 2 | 1 | flashRecorded |
| iRad | 16229 | 2 | 1 | computeCurveSolid |
| engineError | 37735 | 2 | 1 | tryEngine |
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
| tableIn | 7604 | 19 | — | 0110-giac-2.js |
| splitRow | 7623 | 1 | — | 0110-giac-2.js |
| pasteValue | 7639 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7647 | 10 | — | 0110-giac-2.js |
| pastedValues | 7658 | 7 | — | 0110-giac-2.js |
| pastedCells | 7666 | 8 | — | 0110-giac-2.js |
| pasteText | 7676 | 6 | — | 0110-giac-2.js |
| clipApi | 7685 | 1 | — | 0110-giac-2.js |
| clipShow | 7688 | 4 | — | 0110-giac-2.js |
| clipLook | 7692 | 8 | — | 0110-giac-2.js |
| clipPaste | 7700 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7713 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7782 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7791 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7820 | 27 | — | 0110-giac-2.js |
| parseBlock | 7848 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7862 | 21 | — | 0110-giac-2.js |
| formPaste | 7883 | 28 | — | 0110-giac-2.js |
| splitTop | 7913 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7924 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7967 | 9 | — | 0110-giac-2.js |
| hasX | 7982 | 1 | — | 0110-giac-2.js |
| r6 | 7983 | 1 | — | 0110-giac-2.js |
| eqVars | 7984 | 4 | — | 0110-giac-2.js |
| formGraphable | 7988 | 19 | — | 0110-giac-2.js |
| resultNumbers | 8008 | 12 | — | 0110-giac-2.js |
| around | 8020 | 1 | — | 0110-giac-2.js |
| pairText | 8022 | 1 | — | 0110-giac-2.js |
| formGraph | 8023 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 8107 | 11 | — | 0120-giac-3.js |
| plotSystem | 8119 | 15 | — | 0120-giac-3.js |
| matrixRows | 8145 | 15 | — | 0120-giac-3.js |
| graphRoute | 8160 | 39 | — | 0120-giac-3.js |
| graphOf | 8199 | 23 | — | 0120-giac-3.js |
| graphLabel | 8223 | 2 | — | 0120-giac-3.js |
| plottable | 8230 | 3 | — | 0120-giac-3.js |
| lastNumberAt | 8242 | 4 | — | 0120-giac-3.js |
| lastNumRoom | 8259 | 5 | — | 0120-giac-3.js |
| updateNextBox | 8266 | 1 | — | 0120-giac-3.js |
| beforeClose | 8268 | 4 | — | 0120-giac-3.js |
| selectBox | 8274 | 17 | — | 0120-giac-3.js |
| firstPart | 8293 | 1 | — | 0120-giac-3.js |
| referenceParts | 8307 | 1 | — | 0120-giac-3.js |
| referenceText | 8308 | 1 | — | 0120-giac-3.js |
| replaceRefs | 8309 | 1 | — | 0120-giac-3.js |
| lineRefs | 8311 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 8312 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 8339 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8361 | 1 | — | 0120-giac-3.js |
| asValue | 8364 | 1 | — | 0120-giac-3.js |
| refsPut | 8366 | 23 | — | 0120-giac-3.js |
| putAns | 8395 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8406 | 1 | — | 0120-giac-3.js |
| isOwnName | 8417 | 1 | — | 0120-giac-3.js |
| ansApart | 8418 | 1 | — | 0120-giac-3.js |
| ansFixed | 8419 | 12 | — | 0120-giac-3.js |
| ansNot | 8431 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8445 | 1 | — | 0120-giac-3.js |
| hasConstant | 8478 | 4 | — | 0120-giac-3.js |
| rowValue | 8483 | 9 | — | 0120-giac-3.js |
| wrapValue | 8497 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8500 | 7 | — | 0120-giac-3.js |
| roundHowText | 8508 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8514 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8520 | 1 | — | 0120-giac-3.js |
| sureZeros | 8525 | 6 | — | 0120-giac-3.js |
| endsOf | 8532 | 4 | — | 0120-giac-3.js |
| endsOfEach | 8536 | 1 | — | 0120-giac-3.js |
| farFrom | 8538 | 8 | — | 0120-giac-3.js |
| halfUlp | 8547 | 1 | — | 0120-giac-3.js |
| keptValue | 8555 | 11 | — | 0120-giac-3.js |
| applyUnc | 8568 | 1 | — | 0120-giac-3.js |
| settlePM | 8573 | 1 | — | 0120-giac-3.js |
| settleUnc | 8578 | 24 | — | 0120-giac-3.js |
| pmRight | 8619 | 1 | — | 0120-giac-3.js |
| lossKind | 8620 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8635 | 1 | — | 0120-giac-3.js |
| lossFound | 8639 | 18 | — | 0120-giac-3.js |
| settleLoss | 8659 | 35 | — | 0120-giac-3.js |
| lossPreview | 8696 | 6 | — | 0120-giac-3.js |
| decParts | 8704 | 1 | — | 0120-giac-3.js |
| sigDigits | 8706 | 1 | — | 0120-giac-3.js |
| roundSig | 8708 | 1 | — | 0120-giac-3.js |
| decAgree | 8710 | 1 | — | 0120-giac-3.js |
| curPrecision | 8712 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8716 | 1 | — | 0120-giac-3.js |
| ansBack | 8732 | 9 | ansLater | 0120-giac-3.js |
| isSure | 8749 | 1 | — | 0120-giac-3.js |
| bigGet | 8755 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8758 | 1 | — | 0120-giac-3.js |
| bigTried | 8759 | 1 | — | 0120-giac-3.js |
| hpGet | 8760 | 1 | — | 0120-giac-3.js |
| selUnc | 8764 | 5 | — | 0120-giac-3.js |
| lineUsable | 8770 | 1 | — | 0120-giac-3.js |
| refApprox | 8772 | 7 | — | 0120-giac-3.js |
| refineRefs | 8783 | 36 | — | 0120-giac-3.js |
| askExact | 8829 | 8 | — | 0120-giac-3.js |
| askValue | 8837 | 14 | — | 0120-giac-3.js |
| sameAsShown | 8853 | 23 | — | 0120-giac-3.js |
| knowSure | 8878 | 26 | — | 0120-giac-3.js |
| sureRefs | 8905 | 6 | — | 0120-giac-3.js |
| lineAgain | 8916 | 1 | — | 0120-giac-3.js |
| ungrouped | 8917 | 1 | — | 0120-giac-3.js |
| bigExact | 8918 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8959 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8971 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8977 | 4 | — | 0120-giac-3.js |
| insertResult | 8982 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 9020 | 9 | — | 0120-giac-3.js |
| dropTapMark | 9029 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 9031 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 9037 | 1 | — | 0120-giac-3.js |
| paintTapMark | 9038 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 9046 | 1 | — | 0120-giac-3.js |
| renderHistory | 9054 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 9093 | 6 | — | 0120-giac-3.js |
| drawOlder | 9099 | 16 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 9116 | 1 | — | 0120-giac-3.js |
| prettyExpr | 9120 | 12 | — | 0120-giac-3.js |
| seenExpr | 9133 | 1 | — | 0120-giac-3.js |
| historyItem | 9135 | 63 | — | 0120-giac-3.js |
| fitResultBox | 9200 | 21 | — | 0120-giac-3.js |
| fitMatrices | 9226 | 16 | — | 0120-giac-3.js |
| oneItems | 9249 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 9250 | 1 | — | 0120-giac-3.js |
| oneLineMay | 9251 | 11 | — | 0120-giac-3.js |
| oneLines | 9262 | 19 | — | 0120-giac-3.js |
| edgeFade | 9283 | 6 | — | 0120-giac-3.js |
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

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11688 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11695 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11696 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11708 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11709 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11710 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11711 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11717 | 29 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11746 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11758 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11767 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11783 | 47 | — | 0150-a-line-of-the.js |
| liveCell | 11837 | 40 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11878 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11887 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11896 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11905 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11915 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11931 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11939 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11945 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11961 | 1 | — | 0150-a-line-of-the.js |
| endHistEdit | 11965 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11977 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11978 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11980 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11983 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11989 | 12 | — | 0150-a-line-of-the.js |
| mayHide | 12005 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 12006 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 12008 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 12015 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 12036 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 12047 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 12058 | 19 | — | 0150-a-line-of-the.js |
| ownAns | 12081 | 9 | — | 0150-a-line-of-the.js |
| heldFor | 12091 | 6 | — | 0150-a-line-of-the.js |
| memValue | 12101 | 6 | — | 0150-a-line-of-the.js |
| memPut | 12108 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 12116 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 12117 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 12166 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 12170 | 12 | — | 0150-a-line-of-the.js |
| recalcNamed | 12182 | 45 | — | 0150-a-line-of-the.js |
| spreadAsked | 12236 | 7 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 12248 | 14 | — | 0150-a-line-of-the.js |
| defAbove | 12266 | 1 | — | 0150-a-line-of-the.js |
| namesOf | 12267 | 1 | — | 0150-a-line-of-the.js |
| usedInDef | 12268 | 1 | — | 0150-a-line-of-the.js |
| namesPast | 12268 | 1 | — | 0150-a-line-of-the.js |
| nameGone | 12268 | 1 | — | 0150-a-line-of-the.js |
| ownNames | 12272 | 11 | — | 0150-a-line-of-the.js |
| staleNote | 12283 | 1 | — | 0150-a-line-of-the.js |
| goneMessage | 12284 | 1 | — | 0150-a-line-of-the.js |
| giveLine | 12290 | 16 | — | 0150-a-line-of-the.js |
| giveNames | 12307 | 6 | — | 0150-a-line-of-the.js |
| namesBack | 12314 | 7 | — | 0150-a-line-of-the.js |
| editDependents | 12325 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 12333 | 25 | — | 0150-a-line-of-the.js |
| isAnsNow | 12361 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 12363 | 14 | — | 0150-a-line-of-the.js |
| redrawEntries | 12377 | 11 | — | 0150-a-line-of-the.js |
| revealHistLine | 12392 | 32 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12425 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12439 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12446 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12447 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12459 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12464 | 161 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12626 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12636 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12654 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12663 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12684 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12690 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12711 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12717 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12727 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12742 | 25 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12775 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12780 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12819 | 12 | — | 0150-a-line-of-the.js |
| sheetName | 12847 | 4 | — | 0150-a-line-of-the.js |
| layers | 12851 | 17 | — | 0150-a-line-of-the.js |
| panel | 12870 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12915 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12990 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 13021 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 13038 | 50 | — | 0150-a-line-of-the.js |
| openRates | 13089 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 13119 | 21 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 13147 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 13152 | 14 | — | 0160-examples.js |
| runStarter | 13166 | 6 | nextOpts | 0160-examples.js |
| inRadians | 13176 | 1 | — | 0160-examples.js |
| useExample | 13318 | 4 | — | 0160-examples.js |
| openExamples | 13322 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 13358 | 8 | — | 0170-catalogs.js |
| readCatalog | 13373 | 33 | — | 0170-catalogs.js |
| addPrefixed | 13439 | 8 | — | 0170-catalogs.js |
| addCurrencies | 13447 | 7 | — | 0170-catalogs.js |
| catName | 13495 | 1 | — | 0170-catalogs.js |
| openCatalog | 13665 | 67 | — | 0170-catalogs.js |
| localName | 13737 | 8 | — | 0170-catalogs.js |
| catalogRow | 13745 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13785 | 6 | — | 0170-catalogs.js |
| argSep | 13793 | 1 | — | 0170-catalogs.js |
| syntaxText | 13794 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13805 | 4 | — | 0170-catalogs.js |
| useItem | 13809 | 5 | — | 0170-catalogs.js |
| unitText | 13852 | 5 | — | 0170-catalogs.js |
| loadSugData | 13857 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13864 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13892 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13908 | 15 | — | 0170-catalogs.js |
| unitsIn | 13925 | 14 | — | 0170-catalogs.js |
| unitNote | 13939 | 1 | — | 0170-catalogs.js |
| conversionChips | 13979 | 13 | — | 0170-catalogs.js |
| nameChips | 13994 | 40 | — | 0170-catalogs.js |
| ownChips | 14035 | 7 | — | 0170-catalogs.js |
| unitCategory | 14043 | 4 | — | 0170-catalogs.js |
| showSuggest | 14047 | 11 | — | 0170-catalogs.js |
| applySuggest | 14059 | 21 | — | 0170-catalogs.js |
| ARG_WORDS | 14085 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 14127 | 62 | — | 0170-catalogs.js |
| argContext | 14195 | 18 | — | 0170-catalogs.js |
| updateArgHint | 14213 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 14250 | 18 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 14284 | 1 | — | 0180-plot.js |
| topParts | 14286 | 12 | — | 0180-plot.js |
| topEquals | 14299 | 9 | — | 0180-plot.js |
| polarText | 14309 | 1 | — | 0180-plot.js |
| lineItems | 14311 | 28 | — | 0180-plot.js |
| equal2dKey | 14343 | 1 | — | 0180-plot.js |
| equal2dFor | 14344 | 9 | — | 0180-plot.js |
| plotItems | 14353 | 7 | — | 0180-plot.js |
| itemDefines | 14363 | 1 | — | 0180-plot.js |
| boxKind | 14378 | 1 | — | 0180-plot.js |
| tRange | 14380 | 1 | — | 0180-plot.js |
| sampleCurve | 14382 | 28 | — | 0180-plot.js |
| marchCells | 14412 | 48 | — | 0180-plot.js |
| gridAxis | 14460 | 1 | — | 0180-plot.js |
| computeImplicit | 14462 | 50 | — | 0180-plot.js |
| implicitWindow | 14513 | 8 | — | 0180-plot.js |
| shownExpr | 14524 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14536 | 1 | — | 0190-sliders.js |
| fkLetters | 14539 | 4 | — | 0190-sliders.js |
| sliderLetters | 14543 | 10 | — | 0190-sliders.js |
| withSliders | 14554 | 4 | — | 0190-sliders.js |
| sliderOf | 14561 | 9 | — | 0190-sliders.js |
| sliderSet | 14570 | 5 | — | 0190-sliders.js |
| sliderValues | 14575 | 5 | — | 0190-sliders.js |
| sliderShown | 14580 | 1 | — | 0190-sliders.js |
| sliderBox | 14583 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14711 | 22 | — | 0190-sliders.js |
| sliderGif | 14735 | 39 | — | 0190-sliders.js |
| frameWithBand | 14775 | 12 | — | 0190-sliders.js |
| closedCurve | 14789 | 6 | — | 0190-sliders.js |
| selfCrossings | 14801 | 35 | — | 0190-sliders.js |
| crossesItself | 14836 | 40 | — | 0190-sliders.js |
| polarCover | 14885 | 42 | — | 0190-sliders.js |
| overlapShare | 14927 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14967 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14998 | 1 | — | 0190-sliders.js |
| curveValue | 14999 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 15020 | 23 | — | 0190-sliders.js |
| computeCurves | 15043 | 12 | — | 0190-sliders.js |
| curvesBox | 15056 | 8 | — | 0190-sliders.js |
| drawCurves | 15064 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 15084 | 10 | — | 0190-sliders.js |
| openPlot | 15094 | 213 | — | 0190-sliders.js |
| openPlotWith | 15315 | 30 | — | 0190-sliders.js |
| askEngine | 15350 | 4 | — | 0190-sliders.js |
| askNumber | 15359 | 4 | — | 0190-sliders.js |
| askText | 15365 | 1 | — | 0190-sliders.js |
| withoutC | 15369 | 8 | — | 0190-sliders.js |
| applyPending | 15378 | 45 | — | 0190-sliders.js |
| compute | 15437 | 100 | — | 0190-sliders.js |
| autoView | 15537 | 50 | — | 0190-sliders.js |
| ctlRoom | 15588 | 4 | — | 0190-sliders.js |
| withoutRoom | 15593 | 5 | — | 0190-sliders.js |
| gifRoom | 15599 | 5 | — | 0190-sliders.js |
| niceStep | 15604 | 6 | — | 0190-sliders.js |
| fmt | 15611 | 7 | — | 0190-sliders.js |
| gridValues | 15620 | 8 | — | 0190-sliders.js |
| viewOk | 15629 | 4 | — | 0190-sliders.js |
| draw | 15633 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15744 | 27 | — | 0190-sliders.js |
| shortValue | 15773 | 10 | — | 0190-sliders.js |
| zoom | 15783 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15814 | 134 | — | 0190-sliders.js |
| showPoint | 15948 | 22 | — | 0190-sliders.js |
| setItems | 15971 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 16003 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 16051 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 16052 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 16057 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 16076 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 16080 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 16081 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 16096 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 16125 | 10 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 16139 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 16164 | 53 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 16227 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 16232 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 16233 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 16235 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 16239 | 10 | — | 0210-integrals-for-lengths-areas.js |
| arcText | 16251 | 13 | — | 0210-integrals-for-lengths-areas.js |
| symText | 16265 | 5 | — | 0210-integrals-for-lengths-areas.js |
| surfaceText | 16271 | 4 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 16280 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 16306 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 16324 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 16348 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 16360 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 16369 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 16372 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 16374 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 16382 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 16402 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 16425 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 16433 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 16435 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 16449 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 16475 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 16477 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 16483 | 15 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16505 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16507 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16527 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16550 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16556 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16564 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16586 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16617 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16623 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16633 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16665 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16685 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16687 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16697 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16715 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16723 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16732 | 27 | — | 0220-only-where-the-functions.js |
| intersectParts | 16762 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16774 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16787 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16789 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16794 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16800 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16801 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16803 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16804 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16811 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16821 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16829 | 51 | — | 0220-only-where-the-functions.js |
| cuspsOf | 16881 | 19 | — | 0220-only-where-the-functions.js |
| arcByValues | 16902 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16907 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16915 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16930 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16962 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 17031 | 65 | — | 0230-area.js |
| syncAreaBox | 17097 | 8 | — | 0230-area.js |
| setAreaOpen | 17107 | 11 | — | 0230-area.js |
| revToggled | 17120 | 11 | — | 0230-area.js |
| revFailed | 17139 | 6 | — | 0230-area.js |
| revLit | 17145 | 1 | — | 0230-area.js |
| revTo3d | 17146 | 25 | — | 0230-area.js |
| revHint | 17173 | 13 | — | 0230-area.js |
| revReady | 17188 | 7 | — | 0230-area.js |
| buildShapes | 17199 | 27 | — | 0230-area.js |
| buildShapes2d | 17226 | 1 | — | 0230-area.js |
| drawShape2d | 17229 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 17241 | 23 | — | 0230-area.js |
| areaG | 17264 | 1 | — | 0230-area.js |
| areaTyped | 17268 | 1 | — | 0230-area.js |
| areaPairChanged | 17269 | 69 | — | 0230-area.js |
| areaEdgeMoved | 17341 | 16 | — | 0230-area.js |
| findCrossings | 17361 | 52 | — | 0230-area.js |
| crossingsOver | 17416 | 12 | — | 0230-area.js |
| short | 17429 | 1 | — | 0230-area.js |
| splitRoots | 17431 | 8 | — | 0230-area.js |
| computeArea | 17442 | 12 | — | 0230-area.js |
| areaNotDrawn | 17455 | 10 | — | 0230-area.js |
| areaKey | 17466 | 4 | — | 0230-area.js |
| showAreaMode | 17470 | 7 | — | 0230-area.js |
| setAreaMode | 17477 | 11 | — | 0230-area.js |
| revealArea | 17489 | 9 | — | 0230-area.js |
| computeAreaOnly | 17499 | 95 | — | 0230-area.js |
| seriesY | 17596 | 11 | — | 0230-area.js |
| drawArea | 17607 | 88 | — | 0230-area.js |
| fmtK | 17696 | 5 | — | 0230-area.js |
| revState | 17702 | 4 | — | 0230-area.js |
| revUndoable | 17706 | 12 | — | 0230-area.js |
| revRestore | 17718 | 7 | — | 0230-area.js |
| revOpen | 17726 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17745 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17746 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17748 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17753 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17765 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17768 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17781 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17796 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17845 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17852 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17859 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17870 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17893 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17914 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17928 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17938 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17942 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 17997 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 17999 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 18145 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 18172 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 18263 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 18409 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 18441 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 18454 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 18470 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 18471 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 18473 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 18485 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 18498 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 18505 | 4 | — | 0240-solids-of-revolution.js |
| radText | 18509 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18520 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18726 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18743 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18909 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18927 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18930 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18954 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18974 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18981 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 19006 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 19019 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 19085 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 19198 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 19233 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 19246 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 19276 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 19298 | 1 | — | 0260-volume.js |
| shapeTo3d | 19300 | 7 | — | 0260-volume.js |
| buildVolume3d | 19307 | 147 | — | 0260-volume.js |
| volumeAuto | 19456 | 10 | — | 0260-volume.js |
| volumeAndSurface | 19468 | 7 | — | 0260-volume.js |
| drawSphere | 19477 | 26 | — | 0260-volume.js |
| clearVolume | 19504 | 8 | — | 0260-volume.js |
| setVolumeShade | 19514 | 15 | — | 0260-volume.js |
| solidNow | 19537 | 7 | — | 0260-volume.js |
| showSolidValues | 19544 | 17 | — | 0260-volume.js |
| solidRefresh | 19562 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19567 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19574 | 30 | — | 0260-volume.js |
| volumeSetup | 19605 | 10 | — | 0260-volume.js |
| realRegion | 19625 | 10 | — | 0260-volume.js |
| findRealRegion | 19635 | 58 | — | 0260-volume.js |
| signChanges | 19694 | 9 | — | 0260-volume.js |
| polar | 19703 | 1 | — | 0260-volume.js |
| regionExpr | 19706 | 6 | — | 0260-volume.js |
| regionNumeric | 19714 | 10 | — | 0260-volume.js |
| regionDigits | 19725 | 1 | — | 0260-volume.js |
| regionExact | 19731 | 1 | — | 0260-volume.js |
| regionIntegral | 19734 | 8 | — | 0260-volume.js |
| aboutValue | 19743 | 1 | — | 0260-volume.js |
| computeVolume | 19746 | 32 | — | 0260-volume.js |
| encOffer | 19781 | 9 | — | 0260-volume.js |
| computeSurface | 19792 | 71 | — | 0260-volume.js |
| encD | 19886 | 1 | — | 0260-volume.js |
| encGrid | 19888 | 5 | — | 0260-volume.js |
| encParts | 19894 | 22 | — | 0260-volume.js |
| encEdge | 19918 | 14 | — | 0260-volume.js |
| nearSimples | 19933 | 12 | — | 0260-volume.js |
| nearSimple | 19945 | 1 | — | 0260-volume.js |
| shiftSq | 19947 | 1 | — | 0260-volume.js |
| encValues | 19949 | 1 | — | 0260-volume.js |
| encRound | 19951 | 39 | — | 0260-volume.js |
| encRect | 19992 | 33 | — | 0260-volume.js |
| encSum | 20027 | 28 | — | 0260-volume.js |
| encNumeric | 20057 | 6 | — | 0260-volume.js |
| encText | 20064 | 12 | — | 0260-volume.js |
| encExpr | 20078 | 13 | — | 0260-volume.js |
| encIntegral | 20093 | 20 | — | 0260-volume.js |
| encRegion | 20116 | 34 | — | 0260-volume.js |
| computeEnclosed | 20151 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 20241 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 20242 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 20255 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 20267 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 20288 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 20290 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 20390 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 20463 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 20480 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 20480 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 20482 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 20490 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 20505 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 20513 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20519 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20554 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20564 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20576 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20660 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20666 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20675 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20754 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20756 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20765 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20790 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20821 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20887 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20907 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20920 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20931 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20932 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20938 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20996 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 20997 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 20997 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 20998 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 20999 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 21000 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 21001 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 21038 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 21052 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 21053 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 21059 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 21083 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 21092 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 21127 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 21134 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 21137 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 21144 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 21162 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 21169 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 21197 | 6 | — | 0290-3d-plot-1.js |
| hexRgb | 21203 | 1 | — | 0290-3d-plot-1.js |
| build3d | 21204 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 21394 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 21407 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 21457 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 21465 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 21481 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21515 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21533 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21534 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21541 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21547 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21559 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21564 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21579 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21598 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21619 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21669 | 10 | — | 0290-3d-plot-1.js |
| labText | 21680 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21683 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21684 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21695 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21710 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21715 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21734 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21749 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21778 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21780 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21782 | 1 | — | 0290-3d-plot-1.js |
| digits | 21784 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21794 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21798 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21805 | 29 | — | 0290-3d-plot-1.js |
| digText | 21835 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21844 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21846 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21848 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21852 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21864 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21944 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21953 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21969 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21976 | 172 | — | 0290-3d-plot-1.js |
| legend3d | 22151 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 22178 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 22207 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 22228 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 22240 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 22253 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 22266 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 22324 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 22327 | 12 | — | 0290-3d-plot-1.js |
| specRims | 22356 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 22434 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 22465 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 22506 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22551 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22558 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22564 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22573 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22578 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22584 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22585 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22586 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22590 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22591 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22592 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22600 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22652 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22676 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22733 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22763 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22796 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22820 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22827 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22886 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22893 | 177 | — | 0300-3d-plot-2.js |
| matLook | 23104 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 23123 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 23166 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 23169 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 23170 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 23172 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 23176 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 23182 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 23297 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 23346 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 23366 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 23501 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23514 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23571 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23692 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23857 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23900 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 24101 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 24122 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 24124 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 24135 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 24154 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 24185 | 1 | — | 0310-3d-plot-3.js |
| pp | 24187 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 24190 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 24197 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 24207 | 5 | — | 0310-3d-plot-3.js |
| earClip | 24214 | 32 | — | 0310-3d-plot-3.js |
| revolve | 24252 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 24292 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 24300 | 5 | — | 0310-3d-plot-3.js |
| extrude | 24307 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 24337 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 24339 | 5 | — | 0310-3d-plot-3.js |
| headPts | 24346 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 24363 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 24377 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 24452 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24567 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24637 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24666 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24719 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24744 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24803 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24815 | 251 | — | 0310-3d-plot-3.js |
| modelData | 25067 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 25071 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25858 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25871 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25892 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25923 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 26143 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 26144 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 26146 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 26155 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 26156 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 26160 | 6 | — | 0330-shapes-area-length-volume.js |
| headVolume | 26168 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 26169 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 26175 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 26186 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 26187 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 26200 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 26233 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 26247 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 26267 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 26290 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 26314 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 26334 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 26351 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 26356 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 26362 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 26376 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 26377 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 26402 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 26428 | 11 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 26442 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 26466 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 26479 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 26506 | 534 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 27050 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 27056 | 1 | — | 0340-solid-from-a-profile.js |
| pfRises | 27060 | 1 | — | 0340-solid-from-a-profile.js |
| pfDec | 27061 | 1 | — | 0340-solid-from-a-profile.js |
| pfFrom | 27062 | 5 | — | 0340-solid-from-a-profile.js |
| pfPoints | 27068 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 27087 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 27145 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 27149 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 27155 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 27163 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 27176 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 27381 | 50 | sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 27438 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 27441 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 27444 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 27445 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 27446 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 27472 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 27479 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 27491 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 27500 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 27520 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27543 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27549 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27553 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27572 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27610 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27654 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27688 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27690 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27691 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27697 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27699 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27711 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27724 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27736 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27747 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27766 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27779 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27801 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27808 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27820 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27825 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27870 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27898 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27913 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27961 | 247 | — | 0370-volume-from-measured-values.js |
| showSphere | 28209 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 28234 | 14 | — | 0380-user-definitions.js |
| noteNames | 28249 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 28268 | 8 | — | 0380-user-definitions.js |
| noArgument | 28277 | 1 | — | 0380-user-definitions.js |
| savedForm | 28279 | 5 | — | 0380-user-definitions.js |
| defineAgain | 28284 | 30 | — | 0380-user-definitions.js |
| renameDef | 28318 | 9 | — | 0380-user-definitions.js |
| keepSaved | 28329 | 5 | — | 0380-user-definitions.js |
| defsNow | 28379 | 4 | — | 0380-user-definitions.js |
| definitionBack | 28385 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 28401 | 1 | — | 0380-user-definitions.js |
| openDefs | 28402 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 28557 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 28565 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 28584 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28619 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28630 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28631 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 28643 | 6 | — | 0400-history-search-selection.js |
| closeHistSearch | 28650 | 7 | histQuery | 0400-history-search-selection.js |
| filterSoon | 28659 | 4 | — | 0400-history-search-selection.js |
| filterHistory | 28663 | 27 | — | 0400-history-search-selection.js |
| fitSelBar | 28711 | 9 | — | 0400-history-search-selection.js |
| openHistSelect | 28723 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28744 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28756 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28769 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28782 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28783 | 31 | — | 0400-history-search-selection.js |
| selKey | 28819 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28820 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28844 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28869 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28877 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28906 | 6 | — | 0400-history-search-selection.js |
| sameUnit | 28913 | 12 | — | 0400-history-search-selection.js |
| numbersOf | 28927 | 15 | — | 0400-history-search-selection.js |
| putSum | 28943 | 35 | — | 0400-history-search-selection.js |
| selMore | 28978 | 37 | — | 0400-history-search-selection.js |
| numbersTo | 29016 | 5 | — | 0400-history-search-selection.js |
| copySelected | 29021 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 29033 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 29034 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 29050 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 29059 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 29096 | 12 | — | 0410-memory-keys.js |
| memDecimal | 29110 | 7 | — | 0410-memory-keys.js |
| showMemory | 29117 | 12 | — | 0410-memory-keys.js |
| memOp | 29135 | 19 | memory | 0410-memory-keys.js |
| unitNow | 29155 | 1 | — | 0410-memory-keys.js |
| memRecall | 29164 | 3 | — | 0410-memory-keys.js |
| memAdd | 29169 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_251 | 29243 | 5 | — | 0420-what-is-new.js |
| NEWS_25 | 29248 | 13 | — | 0420-what-is-new.js |
| NEWS_24 | 29263 | 17 | — | 0420-what-is-new.js |
| NEWS_231 | 29281 | 15 | — | 0420-what-is-new.js |
| NEWS_23 | 29296 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 29313 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 29318 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 29335 | 9 | — | 0420-what-is-new.js |
| newsOlder | 29345 | 5 | — | 0420-what-is-new.js |
| CARDS | 29352 | 10 | — | 0420-what-is-new.js |
| tryTextbook | 29363 | 5 | — | 0420-what-is-new.js |
| closeNews | 29370 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 29371 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 29415 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 29438 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 29439 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 29442 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 29453 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 29455 | 4 | — | 0430-display-digits-per-screen.js |
| deviceRegion | 29483 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 29489 | 7 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 29497 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 29502 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 29513 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 29563 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 29565 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 29581 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 29591 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 29601 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 29609 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 29611 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 29632 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 29654 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 29672 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 29681 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 29698 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 29701 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 29707 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 29716 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 29726 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 29737 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29762 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29766 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29773 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29794 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29795 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29809 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29815 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29821 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29836 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29940 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29947 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 29975 | 4 | — | 0440-everyday-calculations.js |
| readBox | 29981 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 29990 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 29997 | 4 | — | 0440-everyday-calculations.js |
| monthsOf | 30004 | 1 | — | 0440-everyday-calculations.js |
| decOf | 30010 | 3 | — | 0440-everyday-calculations.js |
| decShown | 30015 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 30020 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 30021 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 30022 | 7 | — | 0440-everyday-calculations.js |
| numBox | 30031 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 30036 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 30047 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 30054 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 30078 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 30081 | 12 | — | 0440-everyday-calculations.js |
| notNumber | 30095 | 1 | — | 0440-everyday-calculations.js |
| oddBox | 30096 | 4 | — | 0440-everyday-calculations.js |
| toolSaved | 30105 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 30136 | 1 | — | 0440-everyday-calculations.js |
| taxRates | 30146 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 30151 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 30154 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 30157 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 30161 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 30172 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 30191 | 244 | — | 0440-everyday-calculations.js |
| showTable | 30437 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 30454 | 1 | — | 0440-everyday-calculations.js |
| csvText | 30456 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 30464 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 30468 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 30475 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 30484 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 30491 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 30498 | 14 | — | 0440-everyday-calculations.js |
| ROUNDING | 30521 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 30522 | 1 | — | 0440-everyday-calculations.js |
| kindOfRead | 30528 | 4 | — | 0440-everyday-calculations.js |
| unitButtons | 30532 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 30544 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 30558 | 63 | — | 0440-everyday-calculations.js |
| openPercentTool | 30622 | 29 | — | 0440-everyday-calculations.js |
| PIECE | 30655 | 1 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 30656 | 81 | — | 0440-everyday-calculations.js |
| splitExact | 30745 | 13 | — | 0440-everyday-calculations.js |
| moneyExamples | 30762 | 4 | — | 0440-everyday-calculations.js |
| amountSaid | 30767 | 6 | — | 0440-everyday-calculations.js |
| openSplitTool | 30773 | 33 | — | 0440-everyday-calculations.js |
| fxOf | 30811 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 30813 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30815 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30818 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30825 | 1 | — | 0440-everyday-calculations.js |
| grown | 30828 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30830 | 77 | — | 0440-everyday-calculations.js |
| yearLabel | 30910 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30912 | 34 | — | 0440-everyday-calculations.js |
| investLine | 30952 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 30959 | 1 | — | 0445-everyday-calculations-2.js |
| money | 30961 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 30962 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 30964 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 30964 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 30966 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 30968 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 30971 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 30975 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 30975 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 30977 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 30978 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 30979 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 30981 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 30983 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 30996 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 31000 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 31001 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 31005 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 31064 | 12 | — | 0445-everyday-calculations-2.js |
| buyLines | 31076 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 31086 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 31184 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 31258 | 49 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 31309 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 31386 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 31430 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 31440 | 58 | — | 0445-everyday-calculations-2.js |
| eraOf | 31502 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 31509 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 31511 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 31531 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 31532 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 31533 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 31535 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 31538 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 31539 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 31585 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 31600 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 31604 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 31610 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 31616 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 31663 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 31679 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 31681 | 5 | — | 0460-statistics-1.js |
| statNum | 31687 | 12 | — | 0460-statistics-1.js |
| statNumAll | 31702 | 5 | — | 0460-statistics-1.js |
| statVal | 31711 | 4 | — | 0460-statistics-1.js |
| statPlain | 31723 | 3 | — | 0460-statistics-1.js |
| statTextTo | 31734 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 31746 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 31758 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 31771 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 31778 | 4 | — | 0460-statistics-1.js |
| statMedian | 31788 | 1 | — | 0460-statistics-1.js |
| statSum | 31792 | 5 | — | 0460-statistics-1.js |
| statDevs | 31799 | 4 | — | 0460-statistics-1.js |
| statOne | 31804 | 17 | — | 0460-statistics-1.js |
| allSame | 31824 | 1 | — | 0460-statistics-1.js |
| statLine | 31827 | 17 | — | 0460-statistics-1.js |
| statR2 | 31847 | 9 | — | 0460-statistics-1.js |
| statModels | 31857 | 112 | — | 0460-statistics-1.js |
| NOTE_EX | 31982 | 5 | — | 0460-statistics-1.js |
| noteAmount | 31996 | 1 | — | 0460-statistics-1.js |
| notePut | 31997 | 1 | — | 0460-statistics-1.js |
| noteSum | 31998 | 1 | — | 0460-statistics-1.js |
| cellPut | 32001 | 1 | — | 0460-statistics-1.js |
| cellSum | 32002 | 1 | — | 0460-statistics-1.js |
| noteExpand | 32003 | 21 | — | 0460-statistics-1.js |
| slipKey | 32052 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 32054 | 155 | — | 0460-statistics-1.js |
| importDecode | 32226 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 32244 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 32265 | 7 | — | 0460-statistics-1.js |
| importParse | 32273 | 33 | — | 0460-statistics-1.js |
| importFailText | 32306 | 12 | — | 0460-statistics-1.js |
| messageSheet | 32320 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 32335 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 32411 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 32435 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 32441 | 2 | — | 0460-statistics-1.js |
| noteWord | 32445 | 1 | — | 0460-statistics-1.js |
| noteUses | 32447 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 32461 | 708 | statImport | 0460-statistics-1.js |
| statLgamma | 33174 | 9 | — | 0470-statistics-2.js |
| DISTS | 33184 | 7 | — | 0470-statistics-2.js |
| distCheck | 33193 | 7 | — | 0470-statistics-2.js |
| distPdf | 33201 | 14 | — | 0470-statistics-2.js |
| distMoments | 33236 | 7 | — | 0470-statistics-2.js |
| distRange | 33243 | 8 | — | 0470-statistics-2.js |
| distExpr | 33257 | 14 | — | 0470-statistics-2.js |
| chisqQuantile | 33272 | 12 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 33292 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 33335 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 33363 | 15 | — | 0470-statistics-2.js |
| niceTicks | 33379 | 8 | — | 0470-statistics-2.js |
| tickNum | 33387 | 1 | — | 0470-statistics-2.js |
| binStep | 33391 | 10 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 33402 | 1 | — | 0470-statistics-2.js |
| fitLocked | 33404 | 1 | — | 0470-statistics-2.js |
| statsNow | 33410 | 1 | — | 0470-statistics-2.js |
| statsWith | 33417 | 7 | — | 0470-statistics-2.js |
| statOneDec | 33429 | 20 | — | 0470-statistics-2.js |
| statSqrt | 33452 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 33466 | 752 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 34222 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 34228 | 5 | — | 0470-statistics-2.js |
| unitKind | 34246 | 1 | — | 0470-statistics-2.js |
| convUnits | 34249 | 1 | — | 0470-statistics-2.js |
| unitShort | 34251 | 1 | — | 0470-statistics-2.js |
| unitName | 34253 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 34255 | 1 | — | 0470-statistics-2.js |
| unitKindName | 34256 | 1 | — | 0470-statistics-2.js |
| unitGroup | 34258 | 1 | — | 0470-statistics-2.js |
| unitBeside | 34260 | 4 | — | 0470-statistics-2.js |
| plainText | 34270 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 34272 | 6 | — | 0470-statistics-2.js |
| currencySign | 34279 | 6 | — | 0470-statistics-2.js |
| currencyOtherSigns | 34286 | 5 | — | 0470-statistics-2.js |
| unitFlag | 34292 | 1 | — | 0470-statistics-2.js |
| usualUnits | 34294 | 2 | — | 0470-statistics-2.js |
| lastUnits | 34297 | 1 | — | 0470-statistics-2.js |
| unitParts | 34299 | 13 | — | 0470-statistics-2.js |
| unitWords | 34313 | 1 | — | 0470-statistics-2.js |
| unitFind | 34315 | 21 | — | 0470-statistics-2.js |
| pickUnit | 34337 | 33 | — | 0470-statistics-2.js |
| openConverter | 34372 | 5 | — | 0470-statistics-2.js |
| convertPane | 34384 | 6 | — | 0470-statistics-2.js |
| buildConverter | 34391 | 260 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolMatches | 34855 | 7 | — | 0480-tools-1.js |
| toolTexts | 34867 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 34880 | 1 | — | 0480-tools-1.js |
| loadIT0 | 34889 | 4 | — | 0480-tools-1.js |
| toolMoment | 34898 | 1 | — | 0480-tools-1.js |
| toolCopy | 34899 | 1 | — | 0480-tools-1.js |
| toolKeep | 34900 | 1 | — | 0480-tools-1.js |
| toolMemo | 34902 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 34903 | 1 | — | 0480-tools-1.js |
| itApi | 34904 | 8 | — | 0480-tools-1.js |
| loadCAD | 34913 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 34919 | 4 | — | 0480-tools-1.js |
| cadApi | 34923 | 12 | — | 0480-tools-1.js |
| openCAD | 34935 | 4 | — | 0480-tools-1.js |
| pickCad | 34941 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 34966 | 8 | — | 0480-tools-1.js |
| cadArrived | 34974 | 26 | — | 0480-tools-1.js |
| loadAR | 35001 | 1 | — | 0480-tools-1.js |
| loadAR0 | 35004 | 4 | — | 0480-tools-1.js |
| arApi | 35010 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 35017 | 3 | — | 0480-tools-1.js |
| loadTech | 35023 | 4 | — | 0480-tools-1.js |
| jsonOf | 35027 | 1 | — | 0480-tools-1.js |
| techApi | 35028 | 23 | — | 0480-tools-1.js |
| openTech | 35051 | 3 | — | 0480-tools-1.js |
| openToolLine | 35055 | 1 | — | 0480-tools-1.js |
| itKindOf | 35060 | 17 | — | 0480-tools-1.js |
| itWork | 35077 | 4 | — | 0480-tools-1.js |
| itPreview | 35082 | 8 | — | 0480-tools-1.js |
| itCommit | 35091 | 13 | — | 0480-tools-1.js |
| updateItBand | 35107 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 35123 | 3 | — | 0480-tools-1.js |
| useTool | 35126 | 12 | — | 0480-tools-1.js |
| toolRow | 35138 | 5 | — | 0480-tools-1.js |
| openTools | 35144 | 61 | — | 0480-tools-1.js |
| PH_CATS | 35214 | 2 | — | 0480-tools-1.js |
| PV | 35217 | 23 | — | 0480-tools-1.js |
| PHYS | 35242 | 146 | — | 0480-tools-1.js |
| typedSig | 35390 | 8 | — | 0480-tools-1.js |
| sigRound | 35402 | 17 | — | 0480-tools-1.js |
| unitShow | 35420 | 1 | — | 0480-tools-1.js |
| supNum | 35421 | 1 | — | 0480-tools-1.js |
| unitDim | 35424 | 8 | — | 0480-tools-1.js |
| closedExpr | 35435 | 1 | — | 0480-tools-1.js |
| physValue | 35436 | 16 | — | 0480-tools-1.js |
| physParse | 35453 | 6 | — | 0480-tools-1.js |
| physAsk | 35472 | 1 | — | 0480-tools-1.js |
| physGate | 35474 | 25 | — | 0480-tools-1.js |
| physSolve | 35499 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 35551 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 35748 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 35749 | 1 | — | 0480-tools-1.js |
| prRng | 35752 | 5 | — | 0480-tools-1.js |
| prGcd | 35757 | 1 | — | 0480-tools-1.js |
| prQ | 35758 | 1 | — | 0480-tools-1.js |
| prQtext | 35759 | 1 | — | 0480-tools-1.js |
| prPoly | 35762 | 9 | — | 0480-tools-1.js |
| prMake | 35772 | 75 | — | 0480-tools-1.js |
| prSteps | 35848 | 1 | — | 0480-tools-1.js |
| prAsk | 35849 | 6 | — | 0480-tools-1.js |
| prAnswer | 35856 | 8 | — | 0480-tools-1.js |
| prParts | 35865 | 7 | — | 0480-tools-1.js |
| prJudge | 35873 | 23 | — | 0480-tools-1.js |
| prHint | 35897 | 11 | — | 0480-tools-1.js |
| prRedo | 35908 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 35909 | 1 | — | 0480-tools-1.js |
| prRedoDel | 35910 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 35914 | 2 | — | 0480-tools-1.js |
| prIsIT | 35916 | 1 | — | 0480-tools-1.js |
| prSub | 35917 | 1 | — | 0480-tools-1.js |
| prGroup4 | 35918 | 1 | — | 0480-tools-1.js |
| prMakeIT | 35919 | 76 | — | 0480-tools-1.js |
| prAskIT | 35995 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 36021 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 36033 | 18 | — | 0480-tools-1.js |
| prHintIT | 36052 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 36080 | 32 | — | 0480-tools-1.js |
| itGoName | 36228 | 6 | — | 0490-tools-2.js |
| itGo | 36234 | 4 | — | 0490-tools-2.js |
| itIndexInto | 36239 | 23 | — | 0490-tools-2.js |
| openITIndex | 36262 | 12 | — | 0490-tools-2.js |
| prPrintPage | 36276 | 13 | — | 0490-tools-2.js |
| prPrint | 36289 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 36299 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 36409 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 36493 | 1 | — | 0490-tools-2.js |
| cardOf | 36502 | 1 | — | 0490-tools-2.js |
| levelName | 36503 | 1 | — | 0490-tools-2.js |
| openLearn | 36504 | 31 | — | 0490-tools-2.js |
| cardGraph | 36536 | 37 | — | 0490-tools-2.js |
| cardExample | 36577 | 18 | — | 0490-tools-2.js |
| cardSection | 36595 | 1 | — | 0490-tools-2.js |
| symLearned | 36612 | 1 | — | 0490-tools-2.js |
| symDictInto | 36613 | 25 | — | 0490-tools-2.js |
| symExample | 36642 | 7 | — | 0490-tools-2.js |
| symSlider | 36650 | 28 | — | 0490-tools-2.js |
| openSymCard | 36679 | 25 | — | 0490-tools-2.js |
| openSymPractice | 36706 | 33 | — | 0490-tools-2.js |
| openCard | 36740 | 35 | — | 0490-tools-2.js |
| autoArgs | 36776 | 1 | — | 0490-tools-2.js |
| openAutoCard | 36777 | 27 | — | 0490-tools-2.js |
| keyWhere | 36808 | 8 | — | 0490-tools-2.js |
| howShown | 36816 | 1 | — | 0490-tools-2.js |
| howGo | 36817 | 1 | — | 0490-tools-2.js |
| howRow | 36818 | 9 | — | 0490-tools-2.js |
| cardForLine | 36828 | 24 | — | 0490-tools-2.js |
| cardKeys | 36853 | 1 | — | 0490-tools-2.js |
| cardHow | 36858 | 7 | — | 0490-tools-2.js |
| lsE | 36866 | 1 | — | 0490-tools-2.js |
| lsS | 36867 | 1 | — | 0490-tools-2.js |
| ownText | 36869 | 1 | — | 0490-tools-2.js |
| lessonFill | 36880 | 10 | — | 0490-tools-2.js |
| prHow | 36892 | 1 | — | 0490-tools-2.js |
| unitSheet | 36895 | 10 | — | 0490-tools-2.js |
| newestLine | 36908 | 1 | — | 0490-tools-2.js |
| openToolId | 36909 | 1 | — | 0490-tools-2.js |
| open3dTry | 36911 | 7 | — | 0490-tools-2.js |
| needLine | 36918 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 36919 | 36 | — | 0490-tools-2.js |
| openAppCard | 36955 | 9 | — | 0490-tools-2.js |
| ownFormulas | 36974 | 4 | — | 0490-tools-2.js |
| openAreaTool | 36979 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 36987 | 7 | — | 0490-tools-2.js |
| TYPED_FORMS | 36997 | 22 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 37031 | 8 | — | 0500-lists.js |
| openLists | 37039 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 37063 | 2 | — | 0510-result-actions.js |
| copyActs | 37065 | 1 | — | 0510-result-actions.js |
| valueSheet | 37066 | 6 | — | 0510-result-actions.js |
| resultSheet | 37080 | 11 | — | 0510-result-actions.js |
| shownToEngine | 37093 | 7 | — | 0510-result-actions.js |
| keepResult | 37108 | 8 | — | 0510-result-actions.js |
| keepResultLine | 37118 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| settingsSearch | 37299 | 24 | — | 0520-settings.js |
| openSettings | 37323 | 209 | S, lastSaved | 0520-settings.js |
| settingsChanged | 37532 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 37574 | 1 | — | 0520-settings.js |
| updateChips | 37575 | 12 | — | 0520-settings.js |
| fitBar | 37595 | 6 | — | 0520-settings.js |
| fitEntry | 37620 | 33 | — | 0520-settings.js |
| fieldInSight | 37655 | 6 | — | 0520-settings.js |
| setPrecisionNow | 37665 | 10 | — | 0520-settings.js |
| precisionOther | 37676 | 6 | — | 0520-settings.js |
| cycle | 37682 | 7 | — | 0520-settings.js |
| quickNow | 37693 | 1 | — | 0520-settings.js |
| quickSheet | 37694 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 37716 | 6 | — | 0520-settings.js |
| saveSettings | 37727 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 37745 | 5 | — | 0530-about.js |
| shareApp | 37751 | 6 | — | 0530-about.js |
| sendFeedback | 37759 | 9 | — | 0530-about.js |
| openAbout | 37768 | 53 | — | 0530-about.js |
| loadLicenses | 37822 | 10 | — | 0530-about.js |
| openLicenses | 37832 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 37861 | 1 | — | 0540-pro.js |
| proPrompt | 37867 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 37904 | 5 | — | 0540-pro.js |
| openTerms | 37912 | 1 | — | 0540-pro.js |
| cautionLine | 37918 | 4 | — | 0540-pro.js |
| joinSentences | 37923 | 4 | — | 0540-pro.js |
| PRO_FIXED | 37928 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 37940 | 1 | — | 0540-pro.js |
| PRO_LINE | 37942 | 24 | — | 0540-pro.js |
| PRO_INFO | 37967 | 32 | — | 0540-pro.js |
| proFeatures | 38003 | 7 | — | 0540-pro.js |
| proIco | 38033 | 6 | — | 0540-pro.js |
| freeFeatures | 38040 | 6 | — | 0540-pro.js |
| openPro | 38046 | 7 | — | 0540-pro.js |
| proStrip | 38057 | 18 | — | 0540-pro.js |
| fillPro | 38075 | 78 | — | 0540-pro.js |
| buyPro | 38153 | 4 | — | 0540-pro.js |
| restorePro | 38157 | 5 | — | 0540-pro.js |
| proChanged | 38163 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 38179 | 30 | — | 0550-export.js |
| plainNumber | 38214 | 4 | — | 0550-export.js |
| clearHistImport | 38226 | 4 | histImport | 0550-export.js |
| importHistory | 38230 | 6 | histImport | 0550-export.js |
| csvContext | 38251 | 6 | — | 0550-export.js |
| readContext | 38257 | 13 | — | 0550-export.js |
| mapSnapshot | 38270 | 1 | — | 0550-export.js |
| fitFormOk | 38275 | 1 | — | 0550-export.js |
| histArith | 38276 | 1 | — | 0550-export.js |
| histValueOk | 38277 | 1 | — | 0550-export.js |
| saysExact | 38280 | 1 | — | 0550-export.js |
| keptValueOk | 38281 | 1 | — | 0550-export.js |
| histDec | 38289 | 1 | — | 0550-export.js |
| histValueCell | 38308 | 1 | — | 0550-export.js |
| histSolFits | 38311 | 9 | — | 0550-export.js |
| histValueFits | 38323 | 21 | — | 0550-export.js |
| histToolFromFile | 38348 | 15 | — | 0550-export.js |
| exprForm | 38367 | 1 | — | 0550-export.js |
| histKeyExpr | 38368 | 1 | — | 0550-export.js |
| histFromComma | 38370 | 7 | — | 0550-export.js |
| histFromFile | 38381 | 6 | — | 0550-export.js |
| histExprFromFile | 38390 | 4 | — | 0550-export.js |
| histMinute | 38396 | 1 | — | 0550-export.js |
| histFileSame | 38409 | 23 | — | 0550-export.js |
| histAnswerKey | 38435 | 6 | — | 0550-export.js |
| histSameLine | 38444 | 2 | — | 0550-export.js |
| renumberRead | 38450 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 38465 | 6 | — | 0550-export.js |
| parseHistoryFile | 38472 | 102 | — | 0550-export.js |
| histCsvKey | 38600 | 1 | — | 0550-export.js |
| readHistoryFile | 38609 | 85 | histPinned | 0550-export.js |
| historyFileText | 38698 | 1 | — | 0550-export.js |
| exportHistory | 38701 | 18 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 38725 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 38730 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 38738 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 38748 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 38754 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 38763 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 38781 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 38811 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 38834 | 7 | — | 0560-quick-ways-into-the.js |
| saveText | 38846 | 11 | savingWhat | 0560-quick-ways-into-the.js |
| fileSaved | 38857 | 15 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 38898 | 7 | — | 0570-back-pause.js |
| resetKeys | 38909 | 5 | — | 0570-back-pause.js |
| resetSheet | 38914 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 38939 | 12 | — | 0570-back-pause.js |
| undoReady | 38953 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 38957 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 38959 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 38962 | 7 | — | 0570-back-pause.js |
| resetAll | 38969 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 38999 | 5 | — | 0570-back-pause.js |
| putBackDefs | 39008 | 23 | — | 0570-back-pause.js |
| defsOf | 39031 | 1 | — | 0570-back-pause.js |
| namesGone | 39033 | 10 | — | 0570-back-pause.js |
| putBackLater | 39046 | 7 | — | 0570-back-pause.js |
| lostSheet | 39055 | 10 | — | 0570-back-pause.js |
| resetUndo | 39065 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 39126 | 7 | — | 0570-back-pause.js |
| backupPartOf | 39135 | 4 | — | 0570-back-pause.js |
| plainObj | 39139 | 1 | — | 0570-back-pause.js |
| keptInner | 39141 | 1 | — | 0570-back-pause.js |
| nameOk | 39143 | 1 | — | 0570-back-pause.js |
| textOk | 39144 | 1 | — | 0570-back-pause.js |
| defVarOk | 39145 | 1 | — | 0570-back-pause.js |
| defFuncOk | 39146 | 1 | — | 0570-back-pause.js |
| symIdsOk | 39149 | 2 | — | 0570-back-pause.js |
| backupValue | 39152 | 57 | — | 0570-back-pause.js |
| backupCheck | 39212 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 39261 | 4 | — | 0570-back-pause.js |
| utf8Size | 39286 | 10 | — | 0570-back-pause.js |
| megabytes | 39296 | 1 | — | 0570-back-pause.js |
| groupedInt | 39297 | 1 | — | 0570-back-pause.js |
| backupOver | 39299 | 35 | — | 0570-back-pause.js |
| backupData | 39335 | 24 | — | 0570-back-pause.js |
| backupExport | 39359 | 31 | — | 0570-back-pause.js |
| backupSaved | 39391 | 12 | — | 0570-back-pause.js |
| backupImportPick | 39405 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 39423 | 13 | — | 0570-back-pause.js |
| backupArrived | 39437 | 7 | — | 0570-back-pause.js |
| backupSheet | 39445 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 39475 | 1 | — | 0570-back-pause.js |
| defineEach | 39477 | 13 | — | 0570-back-pause.js |
| backupApply | 39490 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 39541 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 39542 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 39575 | 3 | — | 0580-boot.js |
| activeSkin | 39578 | 1 | — | 0580-boot.js |
| skinFace | 39580 | 6 | — | 0580-boot.js |
| openSettingAt | 39587 | 8 | — | 0580-boot.js |
| openThemes | 39596 | 5 | — | 0580-boot.js |
| closeSkinTip | 39606 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 39607 | 21 | skinTip | 0580-boot.js |
| tellBars | 39631 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 39641 | 7 | — | 0580-boot.js |
| addKeyHint | 39649 | 4 | — | 0580-boot.js |
| syncKeyHints | 39653 | 6 | — | 0580-boot.js |
| fitKeyHints | 39661 | 13 | — | 0580-boot.js |
| applyTheme | 39675 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 39706 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 39731 | 18 | — | 0580-boot.js |
| chooseLanguage | 39752 | 5 | — | 0580-boot.js |
| langAutoLabel | 39758 | 5 | — | 0580-boot.js |
| langAutoNote | 39763 | 1 | — | 0580-boot.js |
| setLanguage | 39764 | 27 | — | 0580-boot.js |
| laterScript | 39820 | 23 | — | 0580-boot.js |
| holdTaps | 39845 | 18 | — | 0580-boot.js |
| readKatex | 39864 | 19 | — | 0580-boot.js |
| wordsMoved | 39887 | 7 | — | 0580-boot.js |
| afterStart | 39894 | 1 | — | 0580-boot.js |
| boot | 39895 | 38 | — | 0580-boot.js |
| startEngine | 39935 | 1 | engineTry | 0580-boot.js |
| tryEngine | 39937 | 47 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
| bootInTwo | 39984 | 7 | — | 0580-boot.js |
