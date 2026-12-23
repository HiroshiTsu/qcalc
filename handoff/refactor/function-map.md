# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,625、ページの関数の一番上の関数 1,603、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22776 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30606 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29635 | 671 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24163 | 527 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5166 | 254 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 22520 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 25599 | 219 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 27491 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSettings | 34118 | 205 | settings | 0520-settings.js |
| openPlot | 13414 | 204 | sliders (1.15.0) | 0190-sliders.js |
| curveSolidShape | 16329 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 24815 | 197 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 21606 | 195 | 3D plot | 0310-3d-plot-3.js |
| openPhysicsTool | 32366 | 193 | tools | 0480-tools-1.js |
| openWhole | 8856 | 186 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 18924 | 183 | 3D plot | 0290-3d-plot-1.js |
| openConverter | 31344 | 181 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| surfacePaint | 20599 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19690 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16552 | 162 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21398 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 29235 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| applyHistEdit | 11161 | 153 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| openDefs | 25916 | 147 | user definitions | 0380-user-definitions.js |
| PHYS | 32120 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 17115 | 143 | volume (3D graph) | 0260-volume.js |
| buildRevolution | 16074 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 15827 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14113 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 21072 | 133 | 3D plot | 0300-3d-plot-2.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11323 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1690 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2682 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27725 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1564 | 12 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10586 | 35 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1697 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2187 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2423 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26090 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 7986 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2647 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26218 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29508 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1694 | 46 | 2 | keepLine, releaseKept |
| histSel | 1672 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1699 | 7 | 2 | liveCell, liveCellOff |
| page | 1981 | 7 | 2 | setPage, settingsChanged |
| sugData | 12237 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 36253 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1672 | 4 | 2 | closeNews, showNews |
| memory | 1674 | 4 | 2 | memAdd, memOp |
| fromBand | 1700 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 541 | 3 | 2 | ansAgain, ansBack |
| committing | 5143 | 3 | 2 | commit, commitWork |
| stopping | 5143 | 3 | 2 | commit, commitWork |
| skinTip | 36318 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1672 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1699 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1770 | 2 | 2 | autoFold, foldKeys |
| refitT | 759 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 840 | 1 | 2 | openSettings, saveSettings |
| livePending | 1698 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5143 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11696 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12237 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 34939 | 1 | 2 | clearHistImport, importHistory |
| S | 808 | 80 | 1 | openSettings |
| NF | 879 | 45 | 1 | applyNumFmt |
| commaMode | 879 | 35 | 1 | applyNumFmt |
| engineReady | 3242 | 11 | 1 | startEngine |
| ansNos | 1581 | 8 | 1 | setAnsNos |
| PRO | 1130 | 6 | 1 | proChanged |
| keysFolded | 2231 | 6 | 1 | foldKeys |
| dualKeys | 2187 | 5 | 1 | applyDualKeys |
| histTouching | 1713 | 4 | 1 | histTouchEnd |
| rpnKeys | 2140 | 4 | 1 | buildKeypad |
| digitsSeen | 26935 | 4 | 1 | digitsMark |
| histReveal | 1703 | 3 | 1 | revealHistLine |
| pinch | 1830 | 3 | 1 | bindPinch |
| engineName | 34452 | 3 | 1 | startEngine |
| toastTimer | 347 | 2 | 1 | toast |
| ansFromPage | 551 | 2 | 1 | setAnsFromPage |
| liveRes | 1698 | 2 | 1 | showPreview |
| progEl | 2359 | 2 | 1 | progBand |
| previewTimer | 3242 | 2 | 1 | exprChanged |
| busyTimer | 5143 | 2 | 1 | commitWork |
| flashTimer | 5441 | 2 | 1 | flashRecorded |
| heldTimer | 362 | 1 | 1 | heldNote |
| fitScales | 759 | 1 | 1 | applyTextSize |

## 部分ごとの関数


### helpers

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| tr | 332 | 1 | — | 0020-helpers.js |
| trf | 335 | 1 | — | 0020-helpers.js |
| debounce | 340 | 1 | — | 0020-helpers.js |
| vibrate | 341 | 1 | — | 0020-helpers.js |
| own | 345 | 1 | — | 0020-helpers.js |
| toast | 350 | 10 | toastTimer | 0020-helpers.js |
| heldNote | 363 | 5 | heldTimer | 0020-helpers.js |
| hideToast | 368 | 4 | — | 0020-helpers.js |
| copyText | 374 | 4 | — | 0020-helpers.js |
| openUrl | 378 | 4 | — | 0020-helpers.js |
| manualLang | 392 | 1 | — | 0020-helpers.js |
| manualUrl | 393 | 1 | — | 0020-helpers.js |
| manualPdf | 394 | 1 | — | 0020-helpers.js |
| loadManual | 395 | 11 | — | 0020-helpers.js |
| openManualWeb | 407 | 4 | — | 0020-helpers.js |
| openManual | 412 | 13 | — | 0020-helpers.js |
| renderManual | 425 | 32 | — | 0020-helpers.js |
| manualGo | 457 | 6 | — | 0020-helpers.js |

### bridge

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| setAnsFromPage | 557 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 737 | 1 | — | 0040-settings.js |
| clampText | 738 | 1 | — | 0040-settings.js |
| textFactor | 739 | 1 | — | 0040-settings.js |
| textScale | 740 | 1 | — | 0040-settings.js |
| histScale | 741 | 1 | — | 0040-settings.js |
| wrapMode | 749 | 1 | — | 0040-settings.js |
| wrapChars | 750 | 1 | — | 0040-settings.js |
| applyWrap | 751 | 5 | — | 0040-settings.js |
| applyTextSize | 760 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 776 | 5 | refitT | 0040-settings.js |
| setTextFactor | 783 | 8 | — | 0040-settings.js |
| saveSettings | 841 | 7 | lastSaved | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 861 | 4 | — | 0050-number-format.js |
| localeFormat | 868 | 11 | — | 0050-number-format.js |
| groupLike | 886 | 14 | — | 0050-number-format.js |
| applyNumFmt | 901 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 933 | 14 | — | 0050-number-format.js |
| isDigit | 947 | 1 | — | 0050-number-format.js |
| ungroupDots | 953 | 5 | — | 0050-number-format.js |
| toInternal | 958 | 10 | — | 0050-number-format.js |
| basedPoint | 969 | 1 | — | 0050-number-format.js |
| toDisplay | 971 | 8 | — | 0050-number-format.js |
| mathSource | 996 | 13 | — | 0050-number-format.js |
| commaMath | 1010 | 17 | — | 0050-number-format.js |
| decSign | 1028 | 1 | — | 0050-number-format.js |
| digitSpaces | 1040 | 22 | — | 0050-number-format.js |
| groupedRun | 1065 | 11 | — | 0050-number-format.js |
| barsProblem | 1079 | 5 | — | 0050-number-format.js |
| formatProblem | 1085 | 33 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1131 | 8 | — | 0060-pro.js |
| proOffered | 1139 | 1 | — | 0060-pro.js |
| hasPro | 1140 | 1 | — | 0060-pro.js |
| proGate | 1211 | 6 | — | 0060-pro.js |
| maxPrecision | 1217 | 1 | — | 0060-pro.js |
| try3dLeft | 1227 | 4 | — | 0060-pro.js |
| can3d | 1231 | 1 | — | 0060-pro.js |
| may3d | 1233 | 1 | — | 0060-pro.js |
| open3dOk | 1235 | 6 | — | 0060-pro.js |
| startTry3d | 1241 | 6 | — | 0060-pro.js |
| endTry3d | 1248 | 7 | — | 0060-pro.js |
| showTry3d | 1255 | 1 | — | 0060-pro.js |
| trycadLeft | 1260 | 1 | — | 0060-pro.js |
| trycadMark | 1264 | 1 | — | 0060-pro.js |
| trycadWasOn | 1265 | 1 | — | 0060-pro.js |
| cadOk | 1266 | 12 | — | 0060-pro.js |
| endTrycad | 1278 | 6 | — | 0060-pro.js |
| left3d | 1286 | 6 | — | 0060-pro.js |
| reviewApi | 1316 | 4 | — | 0060-pro.js |
| reviewRec | 1320 | 1 | — | 0060-pro.js |
| installTime | 1328 | 6 | — | 0060-pro.js |
| reviewWhy | 1335 | 22 | — | 0060-pro.js |
| reviewMoment | 1358 | 6 | — | 0060-pro.js |
| askReview | 1364 | 6 | — | 0060-pro.js |
| reviewNote | 1370 | 1 | — | 0060-pro.js |
| noteUse | 1376 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1381 | 9 | — | 0060-pro.js |
| reviewDone | 1391 | 7 | — | 0060-pro.js |
| decimalsOnly | 1405 | 1 | — | 0060-pro.js |
| optsFor | 1406 | 4 | — | 0060-pro.js |
| addNotes | 1413 | 4 | — | 0060-pro.js |
| exactBeside | 1420 | 4 | — | 0060-pro.js |
| plainerForms | 1424 | 17 | — | 0060-pro.js |
| engineOpts | 1441 | 7 | — | 0060-pro.js |
| timeLimit | 1471 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1489 | 14 | — | 0070-history.js |
| histLineCheck | 1529 | 16 | — | 0070-history.js |
| validAnsNo | 1545 | 1 | — | 0070-history.js |
| histNoOf | 1563 | 1 | — | 0070-history.js |
| numberLines | 1566 | 6 | histNo | 0070-history.js |
| ansSkip | 1580 | 1 | — | 0070-history.js |
| setAnsNos | 1589 | 4 | ansNos | 0070-history.js |
| ansOf | 1595 | 13 | — | 0070-history.js |
| ansFollowHistory | 1610 | 12 | — | 0070-history.js |
| ansNowIndex | 1623 | 6 | — | 0070-history.js |
| toAsk | 1644 | 1 | — | 0070-history.js |
| askUses | 1645 | 16 | — | 0070-history.js |
| saveHistoryNow | 1662 | 1 | — | 0070-history.js |
| trimHistory | 1665 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1724 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1730 | 1 | — | 0080-elements-1.js |
| histUser | 1731 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1732 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1758 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1773 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1784 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1806 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1812 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1831 | 1 | — | 0080-elements-1.js |
| pinchApply | 1834 | 9 | — | 0080-elements-1.js |
| freezeLong | 1847 | 9 | — | 0080-elements-1.js |
| thawLong | 1856 | 1 | — | 0080-elements-1.js |
| bindPinch | 1857 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 1967 | 1 | — | 0080-elements-1.js |
| makeKey | 2006 | 44 | — | 0080-elements-1.js |
| bindPress | 2053 | 26 | — | 0080-elements-1.js |
| openVarPop | 2082 | 14 | — | 0080-elements-1.js |
| closeVarPop | 2096 | 1 | — | 0080-elements-1.js |
| symPage | 2100 | 23 | — | 0080-elements-1.js |
| symFields | 2124 | 13 | — | 0080-elements-1.js |
| buildKeypad | 2141 | 41 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2189 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2212 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2213 | 12 | — | 0080-elements-1.js |
| foldKeys | 2232 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2248 | 35 | — | 0080-elements-1.js |
| setPage | 2283 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2296 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2309 | 9 | — | 0080-elements-1.js |
| progOn | 2329 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2330 | 4 | — | 0080-elements-1.js |
| progType | 2335 | 7 | — | 0080-elements-1.js |
| progInt | 2343 | 5 | — | 0080-elements-1.js |
| progParts | 2348 | 11 | — | 0080-elements-1.js |
| progBand | 2360 | 10 | progEl | 0080-elements-1.js |
| progSave | 2370 | 1 | — | 0080-elements-1.js |
| rpnClean | 2386 | 10 | — | 0080-elements-1.js |
| rpnItem | 2397 | 8 | — | 0080-elements-1.js |
| rpnLine | 2406 | 1 | — | 0080-elements-1.js |
| rpnFill | 2408 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2415 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2422 | 1 | — | 0080-elements-1.js |
| rpnSave | 2424 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2425 | 1 | — | 0080-elements-1.js |
| rpnKey | 2429 | 7 | — | 0080-elements-1.js |
| rpnArg | 2439 | 14 | — | 0080-elements-1.js |
| rpnWork | 2456 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2466 | 1 | — | 0080-elements-1.js |
| rpnTake | 2467 | 15 | — | 0080-elements-1.js |
| rpnOp | 2482 | 25 | rpnBusy | 0080-elements-1.js |
| rpnEnter | 2507 | 11 | rpnBusy | 0080-elements-1.js |
| rpnSwap | 2518 | 11 | rpnBusy | 0080-elements-1.js |
| rpnDrop | 2529 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2535 | 7 | — | 0080-elements-1.js |
| rpnShown | 2546 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2559 | 29 | rpnEl | 0080-elements-1.js |
| openProgKeys | 2590 | 6 | — | 0080-elements-1.js |
| progRefresh | 2597 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2602 | 37 | — | 0080-elements-1.js |
| offerUndo | 2648 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2653 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2671 | 8 | — | 0080-elements-1.js |
| tgt | 2683 | 1 | — | 0080-elements-1.js |
| targetChanged | 2684 | 1 | — | 0080-elements-1.js |
| boxSelected | 2686 | 1 | — | 0080-elements-1.js |
| insert | 2687 | 32 | — | 0080-elements-1.js |
| naturalKey | 2724 | 17 | — | 0080-elements-1.js |
| naturalMove | 2743 | 11 | — | 0080-elements-1.js |
| mlOn | 2761 | 1 | — | 0080-elements-1.js |
| mlSetup | 2772 | 29 | — | 0080-elements-1.js |
| mlTakeFocus | 2801 | 1 | — | 0080-elements-1.js |
| mlFromField | 2804 | 12 | — | 0080-elements-1.js |
| mlChanged | 2817 | 12 | — | 0080-elements-1.js |
| mlWords | 2830 | 5 | — | 0080-elements-1.js |
| mlTeX | 2840 | 15 | — | 0080-elements-1.js |
| mlInsert | 2856 | 11 | — | 0080-elements-1.js |
| mlAction | 2868 | 9 | — | 0080-elements-1.js |
| action | 2877 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 2967 | 12 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3085 | 14 | — | 0080-elements-1.js |
| autosize | 3099 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3121 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3128 | 15 | — | 0080-elements-1.js |
| revealX | 3143 | 15 | — | 0080-elements-1.js |
| focusExpr | 3158 | 10 | — | 0080-elements-1.js |
| fitKeyTabs | 3176 | 20 | — | 0085-key-tabs-fit.js |
| normalizeJa | 3209 | 7 | — | 0090-elements-2.js |
| normalizeExpr | 3225 | 7 | — | 0090-elements-2.js |
| normalizeField | 3232 | 7 | — | 0090-elements-2.js |
| noteField | 3249 | 9 | — | 0090-elements-2.js |
| stepField | 3258 | 13 | — | 0090-elements-2.js |
| syncTyping | 3273 | 1 | — | 0090-elements-2.js |
| exprChanged | 3274 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3295 | 1 | — | 0090-elements-2.js |
| asRead | 3296 | 1 | — | 0090-elements-2.js |
| treeProblem | 3298 | 16 | — | 0090-elements-2.js |
| isOpen | 3315 | 1 | — | 0090-elements-2.js |
| updateMathView | 3319 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 3349 | 8 | — | 0090-elements-2.js |
| mathMarks | 3360 | 9 | — | 0090-elements-2.js |
| naturalSource | 3372 | 8 | — | 0090-elements-2.js |
| revealAt | 3380 | 10 | — | 0090-elements-2.js |
| revealIn | 3391 | 5 | — | 0090-elements-2.js |
| inputNotes | 3428 | 74 | — | 0090-elements-2.js |
| withNotes | 3504 | 10 | — | 0090-elements-2.js |
| previewFor | 3516 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3541 | 9 | — | 0090-elements-2.js |
| previewRefs | 3553 | 9 | — | 0090-elements-2.js |
| runPreview | 3562 | 31 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3599 | 16 | — | 0090-elements-2.js |
| shownText | 3616 | 6 | — | 0090-elements-2.js |
| displayResult | 3622 | 6 | — | 0090-elements-2.js |
| copyResultText | 3630 | 5 | — | 0090-elements-2.js |
| latexOf | 3638 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3672 | 20 | — | 0090-elements-2.js |
| ungroupText | 3694 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3700 | 4 | — | 0090-elements-2.js |
| resultText | 3704 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3715 | 40 | — | 0090-elements-2.js |
| supText | 3768 | 1 | — | 0090-elements-2.js |
| topApprox | 3770 | 13 | — | 0090-elements-2.js |
| resultLines | 3784 | 7 | — | 0090-elements-2.js |
| hasUnits | 3792 | 1 | — | 0090-elements-2.js |
| noEndZeros | 3798 | 7 | — | 0090-elements-2.js |
| numberNodes | 3808 | 41 | — | 0090-elements-2.js |
| plainInto | 3850 | 14 | — | 0090-elements-2.js |
| groupText | 3870 | 14 | — | 0090-elements-2.js |
| mathWords | 3888 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 3952 | 8 | — | 0090-elements-2.js |
| mjRedraw | 3983 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4020 | 7 | — | 0090-elements-2.js |
| showResult | 4027 | 20 | — | 0090-elements-2.js |
| showReply | 4047 | 1 | — | 0090-elements-2.js |
| fitLines | 4050 | 27 | — | 0090-elements-2.js |
| isMathWord | 4080 | 1 | — | 0090-elements-2.js |
| mathResult | 4083 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4223 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4224 | 6 | — | 0090-elements-2.js |
| localMessage | 4230 | 13 | — | 0090-elements-2.js |
| sayable | 4251 | 1 | — | 0090-elements-2.js |
| POLE | 4252 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4253 | 1 | — | 0090-elements-2.js |
| typedCall | 4255 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4259 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4270 | 1 | — | 0100-giac-1.js |
| casKind | 4274 | 4 | — | 0100-giac-1.js |
| lateReply | 4278 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4280 | 8 | — | 0100-giac-1.js |
| typedDecimal | 4291 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4292 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4302 | 7 | — | 0100-giac-1.js |
| casHint | 4310 | 13 | — | 0100-giac-1.js |
| casLoad | 4326 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4330 | 9 | — | 0100-giac-1.js |
| casFailText | 4341 | 1 | — | 0100-giac-1.js |
| casPlain | 4348 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4349 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4354 | 6 | — | 0100-giac-1.js |
| casSame | 4362 | 5 | — | 0100-giac-1.js |
| casNum | 4383 | 7 | — | 0100-giac-1.js |
| casClose | 4392 | 4 | — | 0100-giac-1.js |
| ckVerdict | 4396 | 1 | — | 0100-giac-1.js |
| listOf | 4397 | 1 | — | 0100-giac-1.js |
| casCheck | 4398 | 106 | — | 0100-giac-1.js |
| casBoolNum | 4505 | 4 | — | 0100-giac-1.js |
| casDefinite | 4514 | 46 | — | 0100-giac-1.js |
| casPoleFail | 4566 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4596 | 21 | — | 0100-giac-1.js |
| topSplit | 4618 | 9 | — | 0100-giac-1.js |
| casAngled | 4632 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4638 | 12 | — | 0100-giac-1.js |
| casSigned | 4653 | 9 | — | 0100-giac-1.js |
| casTry | 4662 | 132 | casUsed | 0100-giac-1.js |
| withGiac | 4799 | 19 | — | 0100-giac-1.js |
| undoneMessage | 4820 | 64 | — | 0100-giac-1.js |
| whyNone | 4885 | 6 | — | 0100-giac-1.js |
| topArgs | 4892 | 10 | — | 0100-giac-1.js |
| orderNote | 4906 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 4909 | 1 | — | 0100-giac-1.js |
| engineForm | 4910 | 1 | — | 0100-giac-1.js |
| exactAgain | 4921 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4932 | 32 | — | 0100-giac-1.js |
| QUANTITY | 4970 | 15 | — | 0100-giac-1.js |
| quantityName | 4985 | 1 | — | 0100-giac-1.js |
| dimText | 4987 | 12 | — | 0100-giac-1.js |
| mismatchNote | 4999 | 4 | — | 0100-giac-1.js |
| showUnitLine | 5004 | 25 | — | 0100-giac-1.js |
| showPreview | 5037 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5049 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5050 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5051 | 36 | — | 0100-giac-1.js |
| inchHint | 5090 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 5101 | 1 | — | 0100-giac-1.js |
| symbolNote | 5104 | 20 | — | 0100-giac-1.js |
| inchNote | 5124 | 11 | — | 0100-giac-1.js |
| cutMessage | 5136 | 6 | — | 0100-giac-1.js |
| commit | 5154 | 12 | committing, stopping | 0100-giac-1.js |
| commitWork | 5166 | 254 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5435 | 1 | — | 0100-giac-1.js |
| keptStale | 5436 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5438 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5442 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5449 | 40 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5493 | 19 | — | 0100-giac-1.js |
| releaseKept | 5514 | 31 | kept | 0100-giac-1.js |
| keptCut | 5551 | 47 | — | 0100-giac-1.js |
| keptStillNewest | 5599 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5623 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5633 | 16 | — | 0100-giac-1.js |
| definitionMade | 5649 | 30 | — | 0100-giac-1.js |
| setInput | 5679 | 11 | — | 0100-giac-1.js |
| hasAns | 5696 | 1 | — | 0110-giac-2.js |
| ansResolved | 5697 | 14 | — | 0110-giac-2.js |
| ansAgain | 5716 | 22 | ansLater | 0110-giac-2.js |
| nativeFailed | 5740 | 7 | — | 0110-giac-2.js |
| announce | 5772 | 7 | — | 0110-giac-2.js |
| formBoxes | 5805 | 1 | — | 0110-giac-2.js |
| cfRow | 5807 | 1 | — | 0110-giac-2.js |
| cfCol | 5808 | 1 | — | 0110-giac-2.js |
| cfOp | 5809 | 1 | — | 0110-giac-2.js |
| cfBig | 5810 | 1 | — | 0110-giac-2.js |
| cfT | 5811 | 1 | — | 0110-giac-2.js |
| cfLbl | 5812 | 1 | — | 0110-giac-2.js |
| textWidth | 5912 | 1 | — | 0110-giac-2.js |
| cfTeX | 5914 | 1 | — | 0110-giac-2.js |
| renderTeX | 5915 | 4 | — | 0110-giac-2.js |
| scanBox | 5923 | 11 | — | 0110-giac-2.js |
| boxText | 5935 | 5 | — | 0110-giac-2.js |
| isName | 5940 | 1 | — | 0110-giac-2.js |
| asUnknown | 5943 | 5 | — | 0110-giac-2.js |
| formUnknown | 5951 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5953 | 9 | — | 0110-giac-2.js |
| formVar | 5963 | 5 | — | 0110-giac-2.js |
| formValue | 5968 | 10 | — | 0110-giac-2.js |
| eqNames | 5979 | 4 | — | 0110-giac-2.js |
| countEq | 5983 | 1 | — | 0110-giac-2.js |
| formProblems | 5985 | 36 | — | 0110-giac-2.js |
| formMissing | 6022 | 9 | — | 0110-giac-2.js |
| openForm | 6032 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6155 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6217 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6241 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6291 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6295 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6330 | 7 | — | 0110-giac-2.js |
| showCellPos | 6337 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6342 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6370 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6380 | 1 | — | 0110-giac-2.js |
| buildEquations | 6381 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6415 | 2 | — | 0110-giac-2.js |
| removeEquation | 6417 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6428 | 6 | — | 0110-giac-2.js |
| eqSide | 6435 | 5 | — | 0110-giac-2.js |
| solveExpr | 6440 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6454 | 4 | — | 0110-giac-2.js |
| closeForm | 6458 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6470 | 4 | — | 0110-giac-2.js |
| focusBox | 6477 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6486 | 11 | — | 0110-giac-2.js |
| formEnter | 6500 | 17 | — | 0110-giac-2.js |
| formChanged | 6517 | 68 | — | 0110-giac-2.js |
| revealResult | 6589 | 14 | — | 0110-giac-2.js |
| formInsert | 6604 | 17 | — | 0110-giac-2.js |
| formCalculate | 6621 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6654 | 8 | — | 0110-giac-2.js |
| formRestore | 6662 | 8 | — | 0110-giac-2.js |
| formRemember | 6671 | 19 | — | 0110-giac-2.js |
| keepDraft | 6693 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6698 | 5 | — | 0110-giac-2.js |
| formStep | 6704 | 14 | — | 0110-giac-2.js |
| formClear | 6718 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6729 | 23 | — | 0110-giac-2.js |
| matrixCells | 6753 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6763 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6776 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6793 | 11 | — | 0110-giac-2.js |
| pasteValue | 6806 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6814 | 10 | — | 0110-giac-2.js |
| pastedValues | 6825 | 12 | — | 0110-giac-2.js |
| pasteText | 6839 | 6 | — | 0110-giac-2.js |
| pasteChoice | 6845 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6912 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6921 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 6950 | 27 | — | 0110-giac-2.js |
| parseBlock | 6977 | 17 | — | 0110-giac-2.js |
| formPaste | 6994 | 42 | — | 0110-giac-2.js |
| splitTop | 7038 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7049 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7092 | 9 | — | 0110-giac-2.js |
| hasX | 7107 | 1 | — | 0110-giac-2.js |
| r6 | 7108 | 1 | — | 0110-giac-2.js |
| eqVars | 7109 | 4 | — | 0110-giac-2.js |
| formGraphable | 7113 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7133 | 12 | — | 0110-giac-2.js |
| around | 7145 | 1 | — | 0110-giac-2.js |
| pairText | 7146 | 1 | — | 0110-giac-2.js |
| formGraph | 7147 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7231 | 11 | — | 0120-giac-3.js |
| plotSystem | 7243 | 15 | — | 0120-giac-3.js |
| matrixRows | 7269 | 15 | — | 0120-giac-3.js |
| graphRoute | 7284 | 32 | — | 0120-giac-3.js |
| graphOf | 7316 | 23 | — | 0120-giac-3.js |
| graphLabel | 7340 | 2 | — | 0120-giac-3.js |
| plottable | 7347 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7356 | 1 | — | 0120-giac-3.js |
| beforeClose | 7358 | 4 | — | 0120-giac-3.js |
| selectBox | 7364 | 17 | — | 0120-giac-3.js |
| firstPart | 7383 | 1 | — | 0120-giac-3.js |
| referenceParts | 7397 | 1 | — | 0120-giac-3.js |
| referenceText | 7398 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7399 | 1 | — | 0120-giac-3.js |
| lineRefs | 7401 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7402 | 20 | — | 0120-giac-3.js |
| expandHistRefs | 7424 | 16 | — | 0120-giac-3.js |
| rowValue | 7470 | 8 | — | 0120-giac-3.js |
| insertText | 7481 | 1 | — | 0120-giac-3.js |
| wrapValue | 7482 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 7485 | 7 | — | 0120-giac-3.js |
| roundHowText | 7493 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7499 | 1 | — | 0120-giac-3.js |
| approxDecimal | 7505 | 1 | — | 0120-giac-3.js |
| sureZeros | 7510 | 5 | — | 0120-giac-3.js |
| farFrom | 7516 | 8 | — | 0120-giac-3.js |
| halfUlp | 7525 | 1 | — | 0120-giac-3.js |
| keptValue | 7533 | 7 | — | 0120-giac-3.js |
| applyUnc | 7542 | 1 | — | 0120-giac-3.js |
| settlePM | 7547 | 1 | — | 0120-giac-3.js |
| settleUnc | 7552 | 22 | — | 0120-giac-3.js |
| pmRight | 7591 | 1 | — | 0120-giac-3.js |
| lossKind | 7592 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7607 | 1 | — | 0120-giac-3.js |
| lossFound | 7610 | 18 | — | 0120-giac-3.js |
| settleLoss | 7630 | 34 | — | 0120-giac-3.js |
| lossPreview | 7666 | 6 | — | 0120-giac-3.js |
| decParts | 7674 | 1 | — | 0120-giac-3.js |
| sigDigits | 7676 | 1 | — | 0120-giac-3.js |
| roundSig | 7678 | 1 | — | 0120-giac-3.js |
| decAgree | 7680 | 1 | — | 0120-giac-3.js |
| curPrecision | 7682 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7686 | 1 | — | 0120-giac-3.js |
| ansBack | 7702 | 10 | ansLater | 0120-giac-3.js |
| isSure | 7720 | 1 | — | 0120-giac-3.js |
| bigGet | 7726 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7729 | 1 | — | 0120-giac-3.js |
| bigTried | 7730 | 1 | — | 0120-giac-3.js |
| hpGet | 7731 | 1 | — | 0120-giac-3.js |
| selUnc | 7735 | 5 | — | 0120-giac-3.js |
| lineUsable | 7741 | 1 | — | 0120-giac-3.js |
| refApprox | 7743 | 6 | — | 0120-giac-3.js |
| refineRefs | 7753 | 36 | — | 0120-giac-3.js |
| askExact | 7795 | 7 | — | 0120-giac-3.js |
| sameAsShown | 7803 | 10 | — | 0120-giac-3.js |
| knowSure | 7815 | 26 | — | 0120-giac-3.js |
| sureRefs | 7842 | 1 | — | 0120-giac-3.js |
| lineAgain | 7848 | 1 | — | 0120-giac-3.js |
| ungrouped | 7849 | 1 | — | 0120-giac-3.js |
| bigExact | 7850 | 29 | — | 0120-giac-3.js |
| endsWithValue | 7892 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7904 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7910 | 4 | — | 0120-giac-3.js |
| insertResult | 7915 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 7953 | 9 | — | 0120-giac-3.js |
| dropTapMark | 7962 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 7964 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 7970 | 1 | — | 0120-giac-3.js |
| paintTapMark | 7971 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 7979 | 1 | — | 0120-giac-3.js |
| renderHistory | 7987 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8026 | 4 | — | 0120-giac-3.js |
| drawOlder | 8030 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8045 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8049 | 12 | — | 0120-giac-3.js |
| historyItem | 8062 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8125 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8151 | 16 | — | 0120-giac-3.js |
| oneItems | 8173 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8174 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8175 | 11 | — | 0120-giac-3.js |
| oneLines | 8186 | 14 | — | 0120-giac-3.js |
| edgeFade | 8202 | 6 | — | 0120-giac-3.js |
| fadeSel | 8212 | 1 | — | 0120-giac-3.js |
| fadesIn | 8213 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8226 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8235 | 22 | — | 0120-giac-3.js |
| placeNumbers | 8261 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8312 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8313 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8321 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8355 | 92 | — | 0120-giac-3.js |
| functionOfX | 8450 | 8 | — | 0120-giac-3.js |
| outerParens | 8459 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8478 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8537 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8547 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8557 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8570 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8574 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 8586 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8588 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8601 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8604 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8624 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8630 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8631 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8638 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 8668 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 8669 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8673 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8691 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8809 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8856 | 186 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9042 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9104 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9136 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9157 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 10271 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10285 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10288 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 10294 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10295 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10312 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10316 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10317 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10329 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10339 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10401 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10441 | 128 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10570 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10612 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10619 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10620 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 10632 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10633 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10634 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10635 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10641 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10667 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10675 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10741 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10783 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10792 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10801 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10810 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10820 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10834 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10850 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10855 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10867 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10868 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10870 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 10873 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 10879 | 8 | — | 0150-a-line-of-the.js |
| mayHide | 10891 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 10892 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 10894 | 6 | — | 0150-a-line-of-the.js |
| refsAt | 10903 | 1 | — | 0150-a-line-of-the.js |
| ansGone | 10918 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 10929 | 1 | — | 0150-a-line-of-the.js |
| withAns | 10930 | 13 | — | 0150-a-line-of-the.js |
| editRefs | 10947 | 12 | — | 0150-a-line-of-the.js |
| ownAns | 10963 | 11 | — | 0150-a-line-of-the.js |
| memValue | 10978 | 7 | — | 0150-a-line-of-the.js |
| snapEntry | 10992 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 10993 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 10995 | 41 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11041 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11059 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11067 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11088 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11089 | 11 | — | 0150-a-line-of-the.js |
| redrawEntries | 11100 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 11113 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11147 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11161 | 153 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11315 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11324 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11342 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11351 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11372 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11378 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11399 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11405 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11415 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11430 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11462 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11467 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11506 | 15 | undoText | 0150-a-line-of-the.js |
| layers | 11535 | 17 | — | 0150-a-line-of-the.js |
| panel | 11554 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 11599 | 66 | — | 0150-a-line-of-the.js |
| fitTitle | 11668 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11676 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11697 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11702 | 14 | — | 0160-examples.js |
| runStarter | 11716 | 6 | nextOpts | 0160-examples.js |
| useExample | 11866 | 5 | — | 0160-examples.js |
| openExamples | 11871 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11905 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 11940 | 7 | — | 0170-catalogs.js |
| catName | 11984 | 1 | — | 0170-catalogs.js |
| openCatalog | 12103 | 73 | — | 0170-catalogs.js |
| catalogRow | 12176 | 32 | — | 0170-catalogs.js |
| functionTemplate | 12210 | 11 | — | 0170-catalogs.js |
| useItem | 12221 | 5 | — | 0170-catalogs.js |
| unitText | 12263 | 5 | — | 0170-catalogs.js |
| loadSugData | 12268 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12275 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12303 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12319 | 15 | — | 0170-catalogs.js |
| unitsIn | 12336 | 14 | — | 0170-catalogs.js |
| unitNote | 12350 | 1 | — | 0170-catalogs.js |
| conversionChips | 12385 | 13 | — | 0170-catalogs.js |
| nameChips | 12400 | 40 | — | 0170-catalogs.js |
| unitCategory | 12441 | 4 | — | 0170-catalogs.js |
| showSuggest | 12445 | 11 | — | 0170-catalogs.js |
| applySuggest | 12457 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12478 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12520 | 62 | — | 0170-catalogs.js |
| argContext | 12587 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12605 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12641 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12669 | 1 | — | 0180-plot.js |
| topParts | 12671 | 12 | — | 0180-plot.js |
| topEquals | 12684 | 9 | — | 0180-plot.js |
| lineItems | 12696 | 28 | — | 0180-plot.js |
| equal2dKey | 12728 | 1 | — | 0180-plot.js |
| equal2dFor | 12729 | 9 | — | 0180-plot.js |
| plotItems | 12738 | 7 | — | 0180-plot.js |
| itemDefines | 12748 | 1 | — | 0180-plot.js |
| boxKind | 12762 | 1 | — | 0180-plot.js |
| tRange | 12764 | 1 | — | 0180-plot.js |
| sampleCurve | 12766 | 27 | — | 0180-plot.js |
| marchCells | 12795 | 48 | — | 0180-plot.js |
| gridAxis | 12843 | 1 | — | 0180-plot.js |
| computeImplicit | 12845 | 50 | — | 0180-plot.js |
| implicitWindow | 12896 | 8 | — | 0180-plot.js |
| shownExpr | 12907 | 1 | — | 0180-plot.js |
| setItems | 12908 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12948 | 1 | — | 0190-sliders.js |
| sliderLetters | 12950 | 10 | — | 0190-sliders.js |
| withSliders | 12961 | 7 | — | 0190-sliders.js |
| sliderOf | 12971 | 9 | — | 0190-sliders.js |
| sliderSet | 12980 | 5 | — | 0190-sliders.js |
| sliderValues | 12985 | 5 | — | 0190-sliders.js |
| sliderShown | 12990 | 1 | — | 0190-sliders.js |
| sliderBox | 12993 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13121 | 22 | — | 0190-sliders.js |
| sliderGif | 13145 | 39 | — | 0190-sliders.js |
| frameWithBand | 13185 | 12 | — | 0190-sliders.js |
| closedCurve | 13199 | 6 | — | 0190-sliders.js |
| selfCrossings | 13211 | 35 | — | 0190-sliders.js |
| crossesItself | 13246 | 38 | — | 0190-sliders.js |
| overlapShare | 13287 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13323 | 1 | — | 0190-sliders.js |
| curveValue | 13324 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13340 | 23 | — | 0190-sliders.js |
| computeCurves | 13363 | 12 | — | 0190-sliders.js |
| curvesBox | 13376 | 8 | — | 0190-sliders.js |
| drawCurves | 13384 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13404 | 10 | — | 0190-sliders.js |
| openPlot | 13414 | 204 | — | 0190-sliders.js |
| openPlotWith | 13626 | 30 | — | 0190-sliders.js |
| askEngine | 13661 | 4 | — | 0190-sliders.js |
| askNumber | 13670 | 4 | — | 0190-sliders.js |
| askText | 13676 | 1 | — | 0190-sliders.js |
| withoutC | 13680 | 8 | — | 0190-sliders.js |
| applyPending | 13689 | 45 | — | 0190-sliders.js |
| compute | 13734 | 98 | — | 0190-sliders.js |
| autoView | 13832 | 50 | — | 0190-sliders.js |
| ctlRoom | 13883 | 4 | — | 0190-sliders.js |
| withoutRoom | 13888 | 5 | — | 0190-sliders.js |
| gifRoom | 13894 | 5 | — | 0190-sliders.js |
| niceStep | 13899 | 6 | — | 0190-sliders.js |
| engineNum | 13906 | 3 | — | 0190-sliders.js |
| fmt | 13910 | 7 | — | 0190-sliders.js |
| gridValues | 13919 | 8 | — | 0190-sliders.js |
| viewOk | 13928 | 4 | — | 0190-sliders.js |
| draw | 13932 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14043 | 27 | — | 0190-sliders.js |
| shortValue | 14072 | 10 | — | 0190-sliders.js |
| zoom | 14082 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14113 | 134 | — | 0190-sliders.js |
| showPoint | 14247 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14273 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14321 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14322 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14327 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14343 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14347 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14348 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14363 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14392 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14402 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14423 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14475 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14479 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14480 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14482 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14486 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14497 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14508 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14518 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14544 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14560 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14581 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14588 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14595 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14614 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14632 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14634 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14647 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14674 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14676 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14681 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14694 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14702 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14704 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14724 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14747 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14753 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 14760 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14779 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 14810 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14822 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 14835 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 14837 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 14842 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 14848 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14849 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14851 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14852 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14859 | 8 | — | 0220-only-where-the-functions.js |
| curveLength | 14870 | 25 | — | 0220-only-where-the-functions.js |
| computeLength | 14898 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 14966 | 62 | — | 0230-area.js |
| syncAreaBox | 15029 | 8 | — | 0230-area.js |
| setAreaOpen | 15039 | 11 | — | 0230-area.js |
| revToggled | 15052 | 11 | — | 0230-area.js |
| revFailed | 15071 | 6 | — | 0230-area.js |
| revLit | 15077 | 1 | — | 0230-area.js |
| revTo3d | 15078 | 25 | — | 0230-area.js |
| revHint | 15105 | 13 | — | 0230-area.js |
| revReady | 15120 | 7 | — | 0230-area.js |
| buildShapes | 15131 | 27 | — | 0230-area.js |
| buildShapes2d | 15158 | 1 | — | 0230-area.js |
| drawShape2d | 15161 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 15173 | 23 | — | 0230-area.js |
| areaG | 15196 | 1 | — | 0230-area.js |
| areaTyped | 15200 | 1 | — | 0230-area.js |
| areaPairChanged | 15201 | 69 | — | 0230-area.js |
| areaEdgeMoved | 15273 | 16 | — | 0230-area.js |
| findCrossings | 15293 | 35 | — | 0230-area.js |
| crossingsOver | 15331 | 12 | — | 0230-area.js |
| niceNumber | 15345 | 14 | — | 0230-area.js |
| short | 15359 | 1 | — | 0230-area.js |
| numberPart | 15361 | 4 | — | 0230-area.js |
| splitRoots | 15366 | 8 | — | 0230-area.js |
| computeArea | 15377 | 11 | — | 0230-area.js |
| areaKey | 15389 | 4 | — | 0230-area.js |
| showAreaMode | 15393 | 7 | — | 0230-area.js |
| setAreaMode | 15400 | 11 | — | 0230-area.js |
| revealArea | 15412 | 9 | — | 0230-area.js |
| computeAreaOnly | 15422 | 75 | — | 0230-area.js |
| seriesY | 15499 | 11 | — | 0230-area.js |
| drawArea | 15510 | 88 | — | 0230-area.js |
| fmtK | 15599 | 5 | — | 0230-area.js |
| revState | 15605 | 4 | — | 0230-area.js |
| revUndoable | 15609 | 12 | — | 0230-area.js |
| revRestore | 15621 | 7 | — | 0230-area.js |
| revOpen | 15629 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15648 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15649 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15651 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15656 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15668 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15671 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 15686 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15720 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15727 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15735 | 20 | — | 0240-solids-of-revolution.js |
| revConst | 15756 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15766 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15770 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15825 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15827 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 15965 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 15992 | 79 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16074 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 16218 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16250 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16263 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16279 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16280 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16282 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16294 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16307 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16314 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16318 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16329 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16535 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16552 | 162 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16717 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16735 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16738 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16762 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16782 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16789 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16814 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16827 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16893 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 17006 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17041 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17054 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17084 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17106 | 1 | — | 0260-volume.js |
| shapeTo3d | 17108 | 7 | — | 0260-volume.js |
| buildVolume3d | 17115 | 143 | — | 0260-volume.js |
| volumeAuto | 17260 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17272 | 6 | — | 0260-volume.js |
| drawSphere | 17280 | 26 | — | 0260-volume.js |
| clearVolume | 17307 | 8 | — | 0260-volume.js |
| setVolumeShade | 17317 | 15 | — | 0260-volume.js |
| solidNow | 17340 | 7 | — | 0260-volume.js |
| showSolidValues | 17347 | 17 | — | 0260-volume.js |
| solidRefresh | 17365 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17370 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17377 | 30 | — | 0260-volume.js |
| volumeSetup | 17408 | 10 | — | 0260-volume.js |
| realRegion | 17428 | 10 | — | 0260-volume.js |
| findRealRegion | 17438 | 58 | — | 0260-volume.js |
| signChanges | 17497 | 9 | — | 0260-volume.js |
| polar | 17506 | 1 | — | 0260-volume.js |
| regionExpr | 17509 | 6 | — | 0260-volume.js |
| regionNumeric | 17517 | 10 | — | 0260-volume.js |
| regionDigits | 17528 | 1 | — | 0260-volume.js |
| regionExact | 17534 | 1 | — | 0260-volume.js |
| regionIntegral | 17537 | 9 | — | 0260-volume.js |
| aboutValue | 17547 | 1 | — | 0260-volume.js |
| computeVolume | 17550 | 32 | — | 0260-volume.js |
| encOffer | 17585 | 9 | — | 0260-volume.js |
| computeSurface | 17596 | 64 | — | 0260-volume.js |
| encD | 17683 | 1 | — | 0260-volume.js |
| encGrid | 17685 | 5 | — | 0260-volume.js |
| encParts | 17691 | 22 | — | 0260-volume.js |
| encEdge | 17715 | 14 | — | 0260-volume.js |
| nearSimples | 17730 | 12 | — | 0260-volume.js |
| nearSimple | 17742 | 1 | — | 0260-volume.js |
| shiftSq | 17744 | 1 | — | 0260-volume.js |
| encValues | 17746 | 1 | — | 0260-volume.js |
| encRound | 17748 | 39 | — | 0260-volume.js |
| encRect | 17789 | 33 | — | 0260-volume.js |
| encSum | 17824 | 28 | — | 0260-volume.js |
| encNumeric | 17854 | 6 | — | 0260-volume.js |
| encText | 17861 | 12 | — | 0260-volume.js |
| encExpr | 17875 | 13 | — | 0260-volume.js |
| encIntegral | 17890 | 20 | — | 0260-volume.js |
| encRegion | 17913 | 34 | — | 0260-volume.js |
| computeEnclosed | 17948 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18038 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18039 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18052 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18064 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18085 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18087 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18187 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18260 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18277 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18277 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18279 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18286 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18301 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18309 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18315 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18349 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18359 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18371 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18455 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18461 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18470 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18543 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18545 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18554 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18579 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18610 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18676 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18696 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18709 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18720 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18721 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18727 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18777 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18778 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18784 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18808 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18817 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18848 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18855 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18858 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18865 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18883 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18887 | 14 | — | 0290-3d-plot-1.js |
| keptLines | 18911 | 6 | — | 0290-3d-plot-1.js |
| viridis | 18918 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18923 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18924 | 183 | — | 0290-3d-plot-1.js |
| zRange3d | 19108 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19121 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19171 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19179 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19195 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19229 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19247 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19248 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19255 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19261 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19273 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19278 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19293 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19312 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19333 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19383 | 10 | — | 0290-3d-plot-1.js |
| labText | 19394 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19397 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19398 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19409 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19424 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19429 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19448 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19463 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19492 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19494 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19496 | 1 | — | 0290-3d-plot-1.js |
| digits | 19498 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19508 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19512 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19519 | 29 | — | 0290-3d-plot-1.js |
| digText | 19549 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19558 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19560 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19562 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19566 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19578 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19658 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19667 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19683 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19690 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 19863 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19890 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19919 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 19940 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 19952 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 19965 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 19978 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 20036 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20039 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20068 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20146 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20177 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 20218 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20263 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20270 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20276 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20285 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20290 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20296 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20297 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20298 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20302 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20303 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20304 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20312 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20364 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20388 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20445 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20475 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20506 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20530 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20537 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20592 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20599 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20810 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20829 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20872 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20875 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20876 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20878 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20882 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20888 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 21003 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21052 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21072 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21207 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21220 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21277 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21398 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21563 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21606 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21806 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21827 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21829 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21840 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21859 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21890 | 1 | — | 0310-3d-plot-3.js |
| pp | 21892 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21895 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21902 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21912 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21919 | 32 | — | 0310-3d-plot-3.js |
| revolve | 21957 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 21997 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 22005 | 5 | — | 0310-3d-plot-3.js |
| extrude | 22012 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22042 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22044 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22051 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22068 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22082 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22157 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22272 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22342 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22371 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22424 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22449 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22508 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22520 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22772 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22776 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23559 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23572 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23593 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23624 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23844 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23845 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23847 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23856 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23857 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23859 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23862 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23863 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23869 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23880 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23881 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23894 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23927 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 23941 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 23961 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 23984 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 24008 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 24029 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24044 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24064 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24090 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24100 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24124 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24137 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24163 | 527 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24700 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24706 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24708 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24727 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24785 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24789 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24795 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24803 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24815 | 197 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 25019 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 25022 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 25025 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 25026 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 25027 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25053 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25060 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25072 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25081 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25101 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25124 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25130 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25134 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25153 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25191 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25235 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25269 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25271 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25272 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25278 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25280 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25292 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25305 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25317 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25328 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25347 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25360 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25382 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25389 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25401 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25406 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25451 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25479 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25494 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25531 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25599 | 219 | — | 0370-volume-from-measured-values.js |
| showSphere | 25819 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25844 | 14 | — | 0380-user-definitions.js |
| noteNames | 25859 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25875 | 27 | — | 0380-user-definitions.js |
| renameDef | 25906 | 9 | — | 0380-user-definitions.js |
| deletedNotSaved | 25915 | 1 | — | 0380-user-definitions.js |
| openDefs | 25916 | 147 | — | 0380-user-definitions.js |
| updateVarsBtn | 26064 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26072 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26091 | 9 | — | 0390-exchange-rates.js |
| openRates | 26100 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26134 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26144 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26145 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26154 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26165 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26175 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26219 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26240 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26252 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26265 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26278 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26279 | 28 | — | 0400-history-search-selection.js |
| selKey | 26312 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26313 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26337 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26362 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26370 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 26399 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26407 | 12 | — | 0400-history-search-selection.js |
| selMore | 26419 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26492 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26497 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26509 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26510 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26526 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26535 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26560 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26585 | 12 | — | 0410-memory-keys.js |
| showMemory | 26597 | 6 | — | 0410-memory-keys.js |
| memOp | 26609 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26626 | 3 | — | 0410-memory-keys.js |
| memAdd | 26629 | 15 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26680 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26697 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26707 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26713 | 5 | — | 0420-what-is-new.js |
| closeNews | 26720 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26721 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26766 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26789 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26790 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26793 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26804 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26806 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26835 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26845 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26850 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26859 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26909 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26911 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 26927 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 26936 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 26945 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 26963 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 26985 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 27003 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 27012 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 27029 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 27032 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 27038 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 27047 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27057 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27068 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27092 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27113 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27114 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27128 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27134 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27140 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27155 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27259 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27266 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27294 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27300 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27309 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27316 | 4 | — | 0440-everyday-calculations.js |
| decOf | 27325 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27330 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27335 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27336 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27337 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27346 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27351 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27362 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27369 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27393 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27396 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27413 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27444 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27451 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27454 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27457 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27461 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27472 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27491 | 217 | — | 0440-everyday-calculations.js |
| showTable | 27710 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27728 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27730 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27738 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27741 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27750 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27757 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27764 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27792 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27793 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27797 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27809 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27823 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27885 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 27918 | 83 | — | 0440-everyday-calculations.js |
| splitExact | 28009 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 28022 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 28055 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 28118 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28120 | 30 | — | 0440-everyday-calculations.js |
| investLine | 28156 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28163 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28165 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28166 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28168 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28168 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 28169 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28171 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28173 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 28174 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28177 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28181 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28181 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28183 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28184 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28185 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28187 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28189 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 28202 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 28208 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28211 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28212 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28216 | 59 | — | 0445-everyday-calculations-2.js |
| buyLine | 28277 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28287 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28297 | 97 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28400 | 73 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28475 | 48 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28525 | 72 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28598 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 28638 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28643 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28649 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28707 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28714 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28716 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28736 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28737 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28738 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28740 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28743 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28744 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28790 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28805 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28809 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28815 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28821 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28867 | 1 | — | 0450-conversion.js |
| fuelFrom | 28868 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28871 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28890 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28892 | 5 | — | 0460-statistics-1.js |
| statNum | 28898 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28913 | 5 | — | 0460-statistics-1.js |
| statVal | 28922 | 4 | — | 0460-statistics-1.js |
| statPlain | 28934 | 3 | — | 0460-statistics-1.js |
| statTextTo | 28945 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 28957 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 28969 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 28982 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 28989 | 4 | — | 0460-statistics-1.js |
| statMedian | 28999 | 1 | — | 0460-statistics-1.js |
| statSum | 29003 | 5 | — | 0460-statistics-1.js |
| statOne | 29009 | 17 | — | 0460-statistics-1.js |
| allSame | 29029 | 1 | — | 0460-statistics-1.js |
| statLine | 29032 | 17 | — | 0460-statistics-1.js |
| statR2 | 29051 | 10 | — | 0460-statistics-1.js |
| statModels | 29062 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29181 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29191 | 14 | — | 0460-statistics-1.js |
| slipKey | 29233 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29235 | 155 | — | 0460-statistics-1.js |
| importDecode | 29405 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29422 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29443 | 7 | — | 0460-statistics-1.js |
| importParse | 29451 | 33 | — | 0460-statistics-1.js |
| importFailText | 29484 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29495 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29510 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29585 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29609 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29615 | 2 | — | 0460-statistics-1.js |
| noteWord | 29619 | 1 | — | 0460-statistics-1.js |
| noteUses | 29621 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29635 | 671 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30311 | 9 | — | 0460-statistics-1.js |
| DISTS | 30321 | 7 | — | 0460-statistics-1.js |
| distCheck | 30330 | 7 | — | 0460-statistics-1.js |
| distPdf | 30338 | 14 | — | 0460-statistics-1.js |
| distMoments | 30373 | 7 | — | 0470-statistics-2.js |
| distRange | 30380 | 8 | — | 0470-statistics-2.js |
| distExpr | 30394 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30411 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30454 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30482 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30498 | 8 | — | 0470-statistics-2.js |
| tickNum | 30506 | 1 | — | 0470-statistics-2.js |
| binStep | 30510 | 10 | — | 0470-statistics-2.js |
| statPoly | 30521 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30542 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30544 | 1 | — | 0470-statistics-2.js |
| statsNow | 30550 | 1 | — | 0470-statistics-2.js |
| statsWith | 30557 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30569 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30592 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30606 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31344 | 181 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31731 | 1 | — | 0480-tools-1.js |
| toolMatches | 31732 | 6 | — | 0480-tools-1.js |
| toolTexts | 31743 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31756 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31765 | 4 | — | 0480-tools-1.js |
| toolMoment | 31774 | 1 | — | 0480-tools-1.js |
| toolCopy | 31775 | 1 | — | 0480-tools-1.js |
| toolKeep | 31776 | 1 | — | 0480-tools-1.js |
| toolMemo | 31778 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31779 | 1 | — | 0480-tools-1.js |
| itApi | 31780 | 8 | — | 0480-tools-1.js |
| loadCAD | 31789 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31795 | 4 | — | 0480-tools-1.js |
| cadApi | 31799 | 12 | — | 0480-tools-1.js |
| openCAD | 31811 | 4 | — | 0480-tools-1.js |
| pickCad | 31817 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31842 | 8 | — | 0480-tools-1.js |
| cadArrived | 31850 | 26 | — | 0480-tools-1.js |
| loadAR | 31877 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31880 | 4 | — | 0480-tools-1.js |
| arApi | 31886 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31893 | 3 | — | 0480-tools-1.js |
| loadTech | 31899 | 4 | — | 0480-tools-1.js |
| jsonOf | 31903 | 1 | — | 0480-tools-1.js |
| techApi | 31904 | 23 | — | 0480-tools-1.js |
| openTech | 31927 | 3 | — | 0480-tools-1.js |
| addToolLine | 31932 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 31946 | 1 | — | 0480-tools-1.js |
| itKindOf | 31951 | 15 | — | 0480-tools-1.js |
| itWork | 31966 | 4 | — | 0480-tools-1.js |
| itPreview | 31971 | 8 | — | 0480-tools-1.js |
| itCommit | 31980 | 8 | — | 0480-tools-1.js |
| updateItBand | 31991 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 32007 | 3 | — | 0480-tools-1.js |
| useTool | 32010 | 11 | — | 0480-tools-1.js |
| toolRow | 32021 | 5 | — | 0480-tools-1.js |
| openTools | 32026 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32092 | 2 | — | 0480-tools-1.js |
| PV | 32095 | 23 | — | 0480-tools-1.js |
| PHYS | 32120 | 144 | — | 0480-tools-1.js |
| sigDigits | 32265 | 8 | — | 0480-tools-1.js |
| sigRound | 32275 | 13 | — | 0480-tools-1.js |
| unitShow | 32289 | 1 | — | 0480-tools-1.js |
| supNum | 32290 | 1 | — | 0480-tools-1.js |
| unitDim | 32293 | 8 | — | 0480-tools-1.js |
| physValue | 32303 | 14 | — | 0480-tools-1.js |
| physParse | 32318 | 6 | — | 0480-tools-1.js |
| physSolve | 32325 | 41 | — | 0480-tools-1.js |
| openPhysicsTool | 32366 | 193 | — | 0480-tools-1.js |
| PR_UNITS | 32567 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32568 | 1 | — | 0480-tools-1.js |
| prRng | 32571 | 5 | — | 0480-tools-1.js |
| prGcd | 32576 | 1 | — | 0480-tools-1.js |
| prQ | 32577 | 1 | — | 0480-tools-1.js |
| prQtext | 32578 | 1 | — | 0480-tools-1.js |
| prPoly | 32581 | 9 | — | 0480-tools-1.js |
| prMake | 32591 | 75 | — | 0480-tools-1.js |
| prSteps | 32667 | 1 | — | 0480-tools-1.js |
| prAsk | 32668 | 6 | — | 0480-tools-1.js |
| prAnswer | 32675 | 8 | — | 0480-tools-1.js |
| prParts | 32684 | 7 | — | 0480-tools-1.js |
| prJudge | 32692 | 23 | — | 0480-tools-1.js |
| prHint | 32716 | 11 | — | 0480-tools-1.js |
| prRedo | 32727 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32728 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32729 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32733 | 2 | — | 0480-tools-1.js |
| prIsIT | 32735 | 1 | — | 0480-tools-1.js |
| prSub | 32736 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32737 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32738 | 76 | — | 0480-tools-1.js |
| prAskIT | 32814 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32840 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32852 | 18 | — | 0480-tools-1.js |
| prHintIT | 32871 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32899 | 32 | — | 0480-tools-1.js |
| itGoName | 33047 | 6 | — | 0490-tools-2.js |
| itGo | 33053 | 4 | — | 0490-tools-2.js |
| itIndexInto | 33058 | 23 | — | 0490-tools-2.js |
| openITIndex | 33081 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33095 | 13 | — | 0490-tools-2.js |
| prPrint | 33108 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33118 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33228 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33312 | 1 | — | 0490-tools-2.js |
| cardOf | 33321 | 1 | — | 0490-tools-2.js |
| levelName | 33322 | 1 | — | 0490-tools-2.js |
| openLearn | 33323 | 30 | — | 0490-tools-2.js |
| cardGraph | 33354 | 34 | — | 0490-tools-2.js |
| cardExample | 33392 | 18 | — | 0490-tools-2.js |
| cardSection | 33410 | 1 | — | 0490-tools-2.js |
| symLearned | 33427 | 1 | — | 0490-tools-2.js |
| symDictInto | 33428 | 26 | — | 0490-tools-2.js |
| symExample | 33458 | 7 | — | 0490-tools-2.js |
| symSlider | 33466 | 25 | — | 0490-tools-2.js |
| openSymCard | 33492 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33519 | 33 | — | 0490-tools-2.js |
| openCard | 33553 | 34 | — | 0490-tools-2.js |
| autoArgs | 33588 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33598 | 27 | — | 0490-tools-2.js |
| keyWhere | 33629 | 8 | — | 0490-tools-2.js |
| howShown | 33637 | 1 | — | 0490-tools-2.js |
| howGo | 33638 | 1 | — | 0490-tools-2.js |
| howRow | 33639 | 9 | — | 0490-tools-2.js |
| cardForLine | 33649 | 24 | — | 0490-tools-2.js |
| cardKeys | 33674 | 1 | — | 0490-tools-2.js |
| cardHow | 33679 | 7 | — | 0490-tools-2.js |
| lsE | 33687 | 1 | — | 0490-tools-2.js |
| lsS | 33688 | 1 | — | 0490-tools-2.js |
| lessonFill | 33699 | 10 | — | 0490-tools-2.js |
| prHow | 33710 | 1 | — | 0490-tools-2.js |
| unitSheet | 33713 | 10 | — | 0490-tools-2.js |
| newestLine | 33726 | 1 | — | 0490-tools-2.js |
| openToolId | 33727 | 1 | — | 0490-tools-2.js |
| open3dTry | 33728 | 7 | — | 0490-tools-2.js |
| needLine | 33735 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33736 | 36 | — | 0490-tools-2.js |
| openAppCard | 33772 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33791 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33796 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33804 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33816 | 8 | — | 0500-lists.js |
| openLists | 33824 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33834 | 50 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33901 | 2 | — | 0510-result-actions.js |
| copyActs | 33903 | 1 | — | 0510-result-actions.js |
| valueSheet | 33904 | 6 | — | 0510-result-actions.js |
| resultSheet | 33918 | 11 | — | 0510-result-actions.js |
| shownToEngine | 33931 | 7 | — | 0510-result-actions.js |
| keepResult | 33945 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34118 | 205 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34323 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 34360 | 11 | — | 0520-settings.js |
| fitBar | 34377 | 8 | — | 0520-settings.js |
| fitEntry | 34395 | 12 | — | 0520-settings.js |
| setPrecisionNow | 34411 | 10 | — | 0520-settings.js |
| precisionSheet | 34422 | 14 | — | 0520-settings.js |
| cycle | 34436 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 34462 | 5 | — | 0530-about.js |
| shareApp | 34468 | 6 | — | 0530-about.js |
| sendFeedback | 34476 | 9 | — | 0530-about.js |
| openAbout | 34485 | 51 | — | 0530-about.js |
| loadLicenses | 34537 | 10 | — | 0530-about.js |
| openLicenses | 34547 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34577 | 1 | — | 0540-pro.js |
| proPrompt | 34583 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34620 | 5 | — | 0540-pro.js |
| openTerms | 34628 | 1 | — | 0540-pro.js |
| cautionLine | 34634 | 4 | — | 0540-pro.js |
| joinSentences | 34639 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34644 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34656 | 1 | — | 0540-pro.js |
| PRO_LINE | 34658 | 24 | — | 0540-pro.js |
| PRO_INFO | 34683 | 32 | — | 0540-pro.js |
| proFeatures | 34719 | 7 | — | 0540-pro.js |
| proIco | 34749 | 6 | — | 0540-pro.js |
| freeFeatures | 34756 | 6 | — | 0540-pro.js |
| openPro | 34762 | 7 | — | 0540-pro.js |
| proStrip | 34773 | 18 | — | 0540-pro.js |
| fillPro | 34791 | 78 | — | 0540-pro.js |
| buyPro | 34869 | 4 | — | 0540-pro.js |
| restorePro | 34873 | 5 | — | 0540-pro.js |
| proChanged | 34879 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34895 | 30 | — | 0550-export.js |
| plainNumber | 34930 | 4 | — | 0550-export.js |
| clearHistImport | 34942 | 4 | histImport | 0550-export.js |
| importHistory | 34946 | 6 | histImport | 0550-export.js |
| csvContext | 34967 | 6 | — | 0550-export.js |
| readContext | 34973 | 13 | — | 0550-export.js |
| mapSnapshot | 34986 | 1 | — | 0550-export.js |
| fitFormOk | 34991 | 1 | — | 0550-export.js |
| histArith | 34997 | 28 | — | 0550-export.js |
| histValueOk | 35025 | 1 | — | 0550-export.js |
| histDec | 35033 | 1 | — | 0550-export.js |
| histKindCell | 35041 | 1 | — | 0550-export.js |
| histValueCell | 35048 | 1 | — | 0550-export.js |
| histSolFits | 35051 | 9 | — | 0550-export.js |
| histValueFits | 35063 | 21 | — | 0550-export.js |
| histToolFromFile | 35088 | 15 | — | 0550-export.js |
| histKeyExpr | 35104 | 1 | — | 0550-export.js |
| histFromComma | 35106 | 7 | — | 0550-export.js |
| histFromFile | 35117 | 6 | — | 0550-export.js |
| histExprFromFile | 35126 | 4 | — | 0550-export.js |
| histMinute | 35132 | 1 | — | 0550-export.js |
| histFileSame | 35145 | 23 | — | 0550-export.js |
| histAnswerKey | 35171 | 6 | — | 0550-export.js |
| histSameLine | 35180 | 2 | — | 0550-export.js |
| renumberRead | 35186 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35201 | 6 | — | 0550-export.js |
| parseHistoryFile | 35208 | 91 | — | 0550-export.js |
| histCsvKey | 35324 | 1 | — | 0550-export.js |
| readHistoryFile | 35333 | 85 | histPinned | 0550-export.js |
| historyFileText | 35422 | 1 | — | 0550-export.js |
| exportHistory | 35425 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35456 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35461 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35469 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35479 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35485 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35494 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35512 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35542 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35565 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35572 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35607 | 7 | — | 0570-back-pause.js |
| resetKeys | 35618 | 5 | — | 0570-back-pause.js |
| resetSheet | 35623 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35648 | 12 | — | 0570-back-pause.js |
| undoReady | 35662 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35666 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35668 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35671 | 7 | — | 0570-back-pause.js |
| resetAll | 35678 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35708 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35717 | 23 | — | 0570-back-pause.js |
| defsOf | 35740 | 1 | — | 0570-back-pause.js |
| namesGone | 35742 | 10 | — | 0570-back-pause.js |
| putBackLater | 35755 | 7 | — | 0570-back-pause.js |
| lostSheet | 35764 | 10 | — | 0570-back-pause.js |
| resetUndo | 35774 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35835 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35844 | 4 | — | 0570-back-pause.js |
| plainObj | 35848 | 1 | — | 0570-back-pause.js |
| keptInner | 35850 | 1 | — | 0570-back-pause.js |
| nameOk | 35852 | 1 | — | 0570-back-pause.js |
| textOk | 35853 | 1 | — | 0570-back-pause.js |
| defVarOk | 35854 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35855 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35858 | 2 | — | 0570-back-pause.js |
| backupValue | 35861 | 57 | — | 0570-back-pause.js |
| backupCheck | 35921 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 35970 | 4 | — | 0570-back-pause.js |
| utf8Size | 35995 | 10 | — | 0570-back-pause.js |
| megabytes | 36005 | 1 | — | 0570-back-pause.js |
| groupedInt | 36006 | 1 | — | 0570-back-pause.js |
| backupOver | 36008 | 35 | — | 0570-back-pause.js |
| backupData | 36044 | 24 | — | 0570-back-pause.js |
| backupExport | 36068 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36105 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36119 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36137 | 13 | — | 0570-back-pause.js |
| backupArrived | 36151 | 7 | — | 0570-back-pause.js |
| backupSheet | 36159 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36189 | 1 | — | 0570-back-pause.js |
| defineEach | 36191 | 12 | — | 0570-back-pause.js |
| backupApply | 36203 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 36254 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36255 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36288 | 3 | — | 0580-boot.js |
| activeSkin | 36291 | 1 | — | 0580-boot.js |
| skinFace | 36293 | 6 | — | 0580-boot.js |
| openSettingAt | 36300 | 8 | — | 0580-boot.js |
| openThemes | 36309 | 5 | — | 0580-boot.js |
| closeSkinTip | 36319 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36320 | 21 | skinTip | 0580-boot.js |
| tellBars | 36344 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36354 | 7 | — | 0580-boot.js |
| addKeyHint | 36362 | 4 | — | 0580-boot.js |
| syncKeyHints | 36366 | 6 | — | 0580-boot.js |
| fitKeyHints | 36374 | 13 | — | 0580-boot.js |
| applyTheme | 36388 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36419 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36443 | 20 | — | 0580-boot.js |
| chooseLanguage | 36466 | 5 | — | 0580-boot.js |
| langAutoLabel | 36472 | 5 | — | 0580-boot.js |
| langAutoNote | 36477 | 1 | — | 0580-boot.js |
| setLanguage | 36478 | 25 | — | 0580-boot.js |
| boot | 36527 | 28 | — | 0580-boot.js |
| startupMark | 36560 | 8 | — | 0580-boot.js |
| startEngine | 36568 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
