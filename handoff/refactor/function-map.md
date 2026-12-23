# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,656、ページの関数の一番上の関数 1,607、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22792 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30634 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29663 | 671 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24179 | 527 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5166 | 254 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 22536 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 25615 | 219 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 27519 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 13417 | 207 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 34149 | 205 | settings | 0520-settings.js |
| curveSolidShape | 16346 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 24831 | 197 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 21622 | 195 | 3D plot | 0310-3d-plot-3.js |
| openPhysicsTool | 32394 | 193 | tools | 0480-tools-1.js |
| openWhole | 8856 | 186 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 18940 | 183 | 3D plot | 0290-3d-plot-1.js |
| openConverter | 31372 | 181 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| surfacePaint | 20615 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19706 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16569 | 162 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21414 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 29263 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| applyHistEdit | 11161 | 153 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| openDefs | 25932 | 147 | user definitions | 0380-user-definitions.js |
| PHYS | 32148 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 17132 | 143 | volume (3D graph) | 0260-volume.js |
| buildRevolution | 16091 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 15844 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14119 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 21088 | 133 | 3D plot | 0300-3d-plot-2.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11323 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1690 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2682 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27753 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1564 | 12 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10586 | 35 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1697 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2187 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2423 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26106 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 7986 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2647 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26234 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29536 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1694 | 46 | 2 | keepLine, releaseKept |
| histSel | 1672 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1699 | 7 | 2 | liveCell, liveCellOff |
| page | 1981 | 7 | 2 | setPage, settingsChanged |
| sugData | 12239 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1674 | 5 | 2 | memAdd, memOp |
| backupTip | 36284 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1672 | 4 | 2 | closeNews, showNews |
| fromBand | 1700 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 541 | 3 | 2 | ansAgain, ansBack |
| committing | 5143 | 3 | 2 | commit, commitWork |
| stopping | 5143 | 3 | 2 | commit, commitWork |
| skinTip | 36349 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1672 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1699 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1770 | 2 | 2 | autoFold, foldKeys |
| refitT | 759 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 840 | 1 | 2 | openSettings, saveSettings |
| livePending | 1698 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5143 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11696 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12239 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 34970 | 1 | 2 | clearHistImport, importHistory |
| S | 808 | 81 | 1 | openSettings |
| NF | 879 | 45 | 1 | applyNumFmt |
| commaMode | 879 | 35 | 1 | applyNumFmt |
| engineReady | 3242 | 11 | 1 | startEngine |
| ansNos | 1581 | 8 | 1 | setAnsNos |
| PRO | 1130 | 6 | 1 | proChanged |
| keysFolded | 2231 | 6 | 1 | foldKeys |
| dualKeys | 2187 | 5 | 1 | applyDualKeys |
| histTouching | 1713 | 4 | 1 | histTouchEnd |
| rpnKeys | 2140 | 4 | 1 | buildKeypad |
| digitsSeen | 26963 | 4 | 1 | digitsMark |
| histReveal | 1703 | 3 | 1 | revealHistLine |
| pinch | 1830 | 3 | 1 | bindPinch |
| engineName | 34483 | 3 | 1 | startEngine |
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
| inRadians | 11726 | 1 | — | 0160-examples.js |
| useExample | 11868 | 5 | — | 0160-examples.js |
| openExamples | 11873 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11907 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 11942 | 7 | — | 0170-catalogs.js |
| catName | 11986 | 1 | — | 0170-catalogs.js |
| openCatalog | 12105 | 73 | — | 0170-catalogs.js |
| catalogRow | 12178 | 32 | — | 0170-catalogs.js |
| functionTemplate | 12212 | 11 | — | 0170-catalogs.js |
| useItem | 12223 | 5 | — | 0170-catalogs.js |
| unitText | 12265 | 5 | — | 0170-catalogs.js |
| loadSugData | 12270 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12277 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12305 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12321 | 15 | — | 0170-catalogs.js |
| unitsIn | 12338 | 14 | — | 0170-catalogs.js |
| unitNote | 12352 | 1 | — | 0170-catalogs.js |
| conversionChips | 12387 | 13 | — | 0170-catalogs.js |
| nameChips | 12402 | 40 | — | 0170-catalogs.js |
| unitCategory | 12443 | 4 | — | 0170-catalogs.js |
| showSuggest | 12447 | 11 | — | 0170-catalogs.js |
| applySuggest | 12459 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12480 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12522 | 62 | — | 0170-catalogs.js |
| argContext | 12589 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12607 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12643 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12671 | 1 | — | 0180-plot.js |
| topParts | 12673 | 12 | — | 0180-plot.js |
| topEquals | 12686 | 9 | — | 0180-plot.js |
| lineItems | 12698 | 28 | — | 0180-plot.js |
| equal2dKey | 12730 | 1 | — | 0180-plot.js |
| equal2dFor | 12731 | 9 | — | 0180-plot.js |
| plotItems | 12740 | 7 | — | 0180-plot.js |
| itemDefines | 12750 | 1 | — | 0180-plot.js |
| boxKind | 12765 | 1 | — | 0180-plot.js |
| tRange | 12767 | 1 | — | 0180-plot.js |
| sampleCurve | 12769 | 27 | — | 0180-plot.js |
| marchCells | 12798 | 48 | — | 0180-plot.js |
| gridAxis | 12846 | 1 | — | 0180-plot.js |
| computeImplicit | 12848 | 50 | — | 0180-plot.js |
| implicitWindow | 12899 | 8 | — | 0180-plot.js |
| shownExpr | 12910 | 1 | — | 0180-plot.js |
| setItems | 12911 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12951 | 1 | — | 0190-sliders.js |
| sliderLetters | 12953 | 10 | — | 0190-sliders.js |
| withSliders | 12964 | 7 | — | 0190-sliders.js |
| sliderOf | 12974 | 9 | — | 0190-sliders.js |
| sliderSet | 12983 | 5 | — | 0190-sliders.js |
| sliderValues | 12988 | 5 | — | 0190-sliders.js |
| sliderShown | 12993 | 1 | — | 0190-sliders.js |
| sliderBox | 12996 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13124 | 22 | — | 0190-sliders.js |
| sliderGif | 13148 | 39 | — | 0190-sliders.js |
| frameWithBand | 13188 | 12 | — | 0190-sliders.js |
| closedCurve | 13202 | 6 | — | 0190-sliders.js |
| selfCrossings | 13214 | 35 | — | 0190-sliders.js |
| crossesItself | 13249 | 38 | — | 0190-sliders.js |
| overlapShare | 13290 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13326 | 1 | — | 0190-sliders.js |
| curveValue | 13327 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13343 | 23 | — | 0190-sliders.js |
| computeCurves | 13366 | 12 | — | 0190-sliders.js |
| curvesBox | 13379 | 8 | — | 0190-sliders.js |
| drawCurves | 13387 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13407 | 10 | — | 0190-sliders.js |
| openPlot | 13417 | 207 | — | 0190-sliders.js |
| openPlotWith | 13632 | 30 | — | 0190-sliders.js |
| askEngine | 13667 | 4 | — | 0190-sliders.js |
| askNumber | 13676 | 4 | — | 0190-sliders.js |
| askText | 13682 | 1 | — | 0190-sliders.js |
| withoutC | 13686 | 8 | — | 0190-sliders.js |
| applyPending | 13695 | 45 | — | 0190-sliders.js |
| compute | 13740 | 98 | — | 0190-sliders.js |
| autoView | 13838 | 50 | — | 0190-sliders.js |
| ctlRoom | 13889 | 4 | — | 0190-sliders.js |
| withoutRoom | 13894 | 5 | — | 0190-sliders.js |
| gifRoom | 13900 | 5 | — | 0190-sliders.js |
| niceStep | 13905 | 6 | — | 0190-sliders.js |
| engineNum | 13912 | 3 | — | 0190-sliders.js |
| fmt | 13916 | 7 | — | 0190-sliders.js |
| gridValues | 13925 | 8 | — | 0190-sliders.js |
| viewOk | 13934 | 4 | — | 0190-sliders.js |
| draw | 13938 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14049 | 27 | — | 0190-sliders.js |
| shortValue | 14078 | 10 | — | 0190-sliders.js |
| zoom | 14088 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14119 | 134 | — | 0190-sliders.js |
| showPoint | 14253 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14279 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14327 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14328 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14333 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14349 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14353 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14354 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14369 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14398 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14408 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14429 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14481 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14485 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14486 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14488 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14492 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14503 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14514 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14524 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14550 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14566 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14587 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14594 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14601 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14620 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14638 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14640 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14653 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14680 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14682 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14687 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14700 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14708 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14710 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14730 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14753 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14759 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 14766 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14785 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 14816 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14828 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 14841 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 14843 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 14848 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 14854 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14855 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14857 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14858 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14865 | 8 | — | 0220-only-where-the-functions.js |
| curveLength | 14876 | 25 | — | 0220-only-where-the-functions.js |
| computeLength | 14904 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 14972 | 62 | — | 0230-area.js |
| syncAreaBox | 15035 | 8 | — | 0230-area.js |
| setAreaOpen | 15045 | 11 | — | 0230-area.js |
| revToggled | 15058 | 11 | — | 0230-area.js |
| revFailed | 15077 | 6 | — | 0230-area.js |
| revLit | 15083 | 1 | — | 0230-area.js |
| revTo3d | 15084 | 25 | — | 0230-area.js |
| revHint | 15111 | 13 | — | 0230-area.js |
| revReady | 15126 | 7 | — | 0230-area.js |
| buildShapes | 15137 | 27 | — | 0230-area.js |
| buildShapes2d | 15164 | 1 | — | 0230-area.js |
| drawShape2d | 15167 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 15179 | 23 | — | 0230-area.js |
| areaG | 15202 | 1 | — | 0230-area.js |
| areaTyped | 15206 | 1 | — | 0230-area.js |
| areaPairChanged | 15207 | 69 | — | 0230-area.js |
| areaEdgeMoved | 15279 | 16 | — | 0230-area.js |
| findCrossings | 15299 | 35 | — | 0230-area.js |
| crossingsOver | 15337 | 12 | — | 0230-area.js |
| niceNumber | 15351 | 14 | — | 0230-area.js |
| short | 15365 | 1 | — | 0230-area.js |
| numberPart | 15367 | 4 | — | 0230-area.js |
| splitRoots | 15372 | 8 | — | 0230-area.js |
| computeArea | 15383 | 11 | — | 0230-area.js |
| areaNotDrawn | 15395 | 10 | — | 0230-area.js |
| areaKey | 15406 | 4 | — | 0230-area.js |
| showAreaMode | 15410 | 7 | — | 0230-area.js |
| setAreaMode | 15417 | 11 | — | 0230-area.js |
| revealArea | 15429 | 9 | — | 0230-area.js |
| computeAreaOnly | 15439 | 75 | — | 0230-area.js |
| seriesY | 15516 | 11 | — | 0230-area.js |
| drawArea | 15527 | 88 | — | 0230-area.js |
| fmtK | 15616 | 5 | — | 0230-area.js |
| revState | 15622 | 4 | — | 0230-area.js |
| revUndoable | 15626 | 12 | — | 0230-area.js |
| revRestore | 15638 | 7 | — | 0230-area.js |
| revOpen | 15646 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15665 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15666 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15668 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15673 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15685 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15688 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 15703 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15737 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15744 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15752 | 20 | — | 0240-solids-of-revolution.js |
| revConst | 15773 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15783 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15787 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15842 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15844 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 15982 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 16009 | 79 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16091 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 16235 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16267 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16280 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16296 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16297 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16299 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16311 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16324 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16331 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16335 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16346 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16552 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16569 | 162 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16734 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16752 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16755 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16779 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16799 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16806 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16831 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16844 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16910 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 17023 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17058 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17071 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17101 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17123 | 1 | — | 0260-volume.js |
| shapeTo3d | 17125 | 7 | — | 0260-volume.js |
| buildVolume3d | 17132 | 143 | — | 0260-volume.js |
| volumeAuto | 17277 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17289 | 6 | — | 0260-volume.js |
| drawSphere | 17297 | 26 | — | 0260-volume.js |
| clearVolume | 17324 | 8 | — | 0260-volume.js |
| setVolumeShade | 17334 | 15 | — | 0260-volume.js |
| solidNow | 17357 | 7 | — | 0260-volume.js |
| showSolidValues | 17364 | 17 | — | 0260-volume.js |
| solidRefresh | 17382 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17387 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17394 | 30 | — | 0260-volume.js |
| volumeSetup | 17425 | 10 | — | 0260-volume.js |
| realRegion | 17445 | 10 | — | 0260-volume.js |
| findRealRegion | 17455 | 58 | — | 0260-volume.js |
| signChanges | 17514 | 9 | — | 0260-volume.js |
| polar | 17523 | 1 | — | 0260-volume.js |
| regionExpr | 17526 | 6 | — | 0260-volume.js |
| regionNumeric | 17534 | 10 | — | 0260-volume.js |
| regionDigits | 17545 | 1 | — | 0260-volume.js |
| regionExact | 17551 | 1 | — | 0260-volume.js |
| regionIntegral | 17554 | 9 | — | 0260-volume.js |
| aboutValue | 17564 | 1 | — | 0260-volume.js |
| computeVolume | 17567 | 32 | — | 0260-volume.js |
| encOffer | 17602 | 9 | — | 0260-volume.js |
| computeSurface | 17613 | 64 | — | 0260-volume.js |
| encD | 17700 | 1 | — | 0260-volume.js |
| encGrid | 17702 | 5 | — | 0260-volume.js |
| encParts | 17708 | 22 | — | 0260-volume.js |
| encEdge | 17732 | 14 | — | 0260-volume.js |
| nearSimples | 17747 | 12 | — | 0260-volume.js |
| nearSimple | 17759 | 1 | — | 0260-volume.js |
| shiftSq | 17761 | 1 | — | 0260-volume.js |
| encValues | 17763 | 1 | — | 0260-volume.js |
| encRound | 17765 | 39 | — | 0260-volume.js |
| encRect | 17806 | 33 | — | 0260-volume.js |
| encSum | 17841 | 28 | — | 0260-volume.js |
| encNumeric | 17871 | 6 | — | 0260-volume.js |
| encText | 17878 | 12 | — | 0260-volume.js |
| encExpr | 17892 | 13 | — | 0260-volume.js |
| encIntegral | 17907 | 20 | — | 0260-volume.js |
| encRegion | 17930 | 34 | — | 0260-volume.js |
| computeEnclosed | 17965 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18055 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18056 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18069 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18081 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18102 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18104 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18204 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18277 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18294 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18294 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18296 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18303 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18318 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18326 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18332 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18366 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18376 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18388 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18472 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18478 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18487 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18559 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18561 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18570 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18595 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18626 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18692 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18712 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18725 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18736 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18737 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18743 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18793 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18794 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18800 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18824 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18833 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18864 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18871 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18874 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18881 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18899 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18903 | 14 | — | 0290-3d-plot-1.js |
| keptLines | 18927 | 6 | — | 0290-3d-plot-1.js |
| viridis | 18934 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18939 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18940 | 183 | — | 0290-3d-plot-1.js |
| zRange3d | 19124 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19137 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19187 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19195 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19211 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19245 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19263 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19264 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19271 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19277 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19289 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19294 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19309 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19328 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19349 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19399 | 10 | — | 0290-3d-plot-1.js |
| labText | 19410 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19413 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19414 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19425 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19440 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19445 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19464 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19479 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19508 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19510 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19512 | 1 | — | 0290-3d-plot-1.js |
| digits | 19514 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19524 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19528 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19535 | 29 | — | 0290-3d-plot-1.js |
| digText | 19565 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19574 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19576 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19578 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19582 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19594 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19674 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19683 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19699 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19706 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 19879 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19906 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19935 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 19956 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 19968 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 19981 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 19994 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 20052 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20055 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20084 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20162 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20193 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 20234 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20279 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20286 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20292 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20301 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20306 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20312 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20313 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20314 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20318 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20319 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20320 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20328 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20380 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20404 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20461 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20491 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20522 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20546 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20553 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20608 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20615 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20826 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20845 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20888 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20891 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20892 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20894 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20898 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20904 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 21019 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21068 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21088 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21223 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21236 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21293 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21414 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21579 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21622 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21822 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21843 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21845 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21856 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21875 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21906 | 1 | — | 0310-3d-plot-3.js |
| pp | 21908 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21911 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21918 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21928 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21935 | 32 | — | 0310-3d-plot-3.js |
| revolve | 21973 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 22013 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 22021 | 5 | — | 0310-3d-plot-3.js |
| extrude | 22028 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22058 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22060 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22067 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22084 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22098 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22173 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22288 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22358 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22387 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22440 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22465 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22524 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22536 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22788 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22792 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23575 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23588 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23609 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23640 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23860 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23861 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23863 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23872 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23873 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23875 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23878 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23879 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23885 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23896 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23897 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23910 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23943 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 23957 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 23977 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 24000 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 24024 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 24045 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24060 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24080 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24106 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24116 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24140 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24153 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24179 | 527 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24716 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24722 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24724 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24743 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24801 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24805 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24811 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24819 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24831 | 197 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 25035 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 25038 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 25041 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 25042 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 25043 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25069 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25076 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25088 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25097 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25117 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25140 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25146 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25150 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25169 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25207 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25251 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25285 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25287 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25288 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25294 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25296 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25308 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25321 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25333 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25344 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25363 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25376 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25398 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25405 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25417 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25422 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25467 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25495 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25510 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25547 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25615 | 219 | — | 0370-volume-from-measured-values.js |
| showSphere | 25835 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25860 | 14 | — | 0380-user-definitions.js |
| noteNames | 25875 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25891 | 27 | — | 0380-user-definitions.js |
| renameDef | 25922 | 9 | — | 0380-user-definitions.js |
| deletedNotSaved | 25931 | 1 | — | 0380-user-definitions.js |
| openDefs | 25932 | 147 | — | 0380-user-definitions.js |
| updateVarsBtn | 26080 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26088 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26107 | 9 | — | 0390-exchange-rates.js |
| openRates | 26116 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26150 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26160 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26161 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26170 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26181 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26191 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26235 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26256 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26268 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26281 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26294 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26295 | 28 | — | 0400-history-search-selection.js |
| selKey | 26328 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26329 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26353 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26378 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26386 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 26415 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26423 | 12 | — | 0400-history-search-selection.js |
| selMore | 26435 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26508 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26513 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26525 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26526 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26542 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26551 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26576 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26601 | 12 | — | 0410-memory-keys.js |
| memDecimal | 26615 | 7 | — | 0410-memory-keys.js |
| showMemory | 26622 | 9 | — | 0410-memory-keys.js |
| memOp | 26637 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26654 | 3 | — | 0410-memory-keys.js |
| memAdd | 26657 | 15 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26708 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26725 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26735 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26741 | 5 | — | 0420-what-is-new.js |
| closeNews | 26748 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26749 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26794 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26817 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26818 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26821 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26832 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26834 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26863 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26873 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26878 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26887 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26937 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26939 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 26955 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 26964 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 26973 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 26991 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 27013 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 27031 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 27040 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 27057 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 27060 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 27066 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 27075 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27085 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27096 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27120 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27141 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27142 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27156 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27162 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27168 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27183 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27287 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27294 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27322 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27328 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27337 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27344 | 4 | — | 0440-everyday-calculations.js |
| decOf | 27353 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27358 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27363 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27364 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27365 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27374 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27379 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27390 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27397 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27421 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27424 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27441 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27472 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27479 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27482 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27485 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27489 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27500 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27519 | 217 | — | 0440-everyday-calculations.js |
| showTable | 27738 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27756 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27758 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27766 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27769 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27778 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27785 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27792 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27820 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27821 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27825 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27837 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27851 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27913 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 27946 | 83 | — | 0440-everyday-calculations.js |
| splitExact | 28037 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 28050 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 28083 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 28146 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28148 | 30 | — | 0440-everyday-calculations.js |
| investLine | 28184 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28191 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28193 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28194 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28196 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28196 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 28197 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28199 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28201 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 28202 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28205 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28209 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28209 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28211 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28212 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28213 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28215 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28217 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 28230 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 28236 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28239 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28240 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28244 | 59 | — | 0445-everyday-calculations-2.js |
| buyLine | 28305 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28315 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28325 | 97 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28428 | 73 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28503 | 48 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28553 | 72 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28626 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 28666 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28671 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28677 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28735 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28742 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28744 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28764 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28765 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28766 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28768 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28771 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28772 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28818 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28833 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28837 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28843 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28849 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28895 | 1 | — | 0450-conversion.js |
| fuelFrom | 28896 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28899 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28918 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28920 | 5 | — | 0460-statistics-1.js |
| statNum | 28926 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28941 | 5 | — | 0460-statistics-1.js |
| statVal | 28950 | 4 | — | 0460-statistics-1.js |
| statPlain | 28962 | 3 | — | 0460-statistics-1.js |
| statTextTo | 28973 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 28985 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 28997 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 29010 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 29017 | 4 | — | 0460-statistics-1.js |
| statMedian | 29027 | 1 | — | 0460-statistics-1.js |
| statSum | 29031 | 5 | — | 0460-statistics-1.js |
| statOne | 29037 | 17 | — | 0460-statistics-1.js |
| allSame | 29057 | 1 | — | 0460-statistics-1.js |
| statLine | 29060 | 17 | — | 0460-statistics-1.js |
| statR2 | 29079 | 10 | — | 0460-statistics-1.js |
| statModels | 29090 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29209 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29219 | 14 | — | 0460-statistics-1.js |
| slipKey | 29261 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29263 | 155 | — | 0460-statistics-1.js |
| importDecode | 29433 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29450 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29471 | 7 | — | 0460-statistics-1.js |
| importParse | 29479 | 33 | — | 0460-statistics-1.js |
| importFailText | 29512 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29523 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29538 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29613 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29637 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29643 | 2 | — | 0460-statistics-1.js |
| noteWord | 29647 | 1 | — | 0460-statistics-1.js |
| noteUses | 29649 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29663 | 671 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30339 | 9 | — | 0460-statistics-1.js |
| DISTS | 30349 | 7 | — | 0460-statistics-1.js |
| distCheck | 30358 | 7 | — | 0460-statistics-1.js |
| distPdf | 30366 | 14 | — | 0460-statistics-1.js |
| distMoments | 30401 | 7 | — | 0470-statistics-2.js |
| distRange | 30408 | 8 | — | 0470-statistics-2.js |
| distExpr | 30422 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30439 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30482 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30510 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30526 | 8 | — | 0470-statistics-2.js |
| tickNum | 30534 | 1 | — | 0470-statistics-2.js |
| binStep | 30538 | 10 | — | 0470-statistics-2.js |
| statPoly | 30549 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30570 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30572 | 1 | — | 0470-statistics-2.js |
| statsNow | 30578 | 1 | — | 0470-statistics-2.js |
| statsWith | 30585 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30597 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30620 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30634 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31372 | 181 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31759 | 1 | — | 0480-tools-1.js |
| toolMatches | 31760 | 6 | — | 0480-tools-1.js |
| toolTexts | 31771 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31784 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31793 | 4 | — | 0480-tools-1.js |
| toolMoment | 31802 | 1 | — | 0480-tools-1.js |
| toolCopy | 31803 | 1 | — | 0480-tools-1.js |
| toolKeep | 31804 | 1 | — | 0480-tools-1.js |
| toolMemo | 31806 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31807 | 1 | — | 0480-tools-1.js |
| itApi | 31808 | 8 | — | 0480-tools-1.js |
| loadCAD | 31817 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31823 | 4 | — | 0480-tools-1.js |
| cadApi | 31827 | 12 | — | 0480-tools-1.js |
| openCAD | 31839 | 4 | — | 0480-tools-1.js |
| pickCad | 31845 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31870 | 8 | — | 0480-tools-1.js |
| cadArrived | 31878 | 26 | — | 0480-tools-1.js |
| loadAR | 31905 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31908 | 4 | — | 0480-tools-1.js |
| arApi | 31914 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31921 | 3 | — | 0480-tools-1.js |
| loadTech | 31927 | 4 | — | 0480-tools-1.js |
| jsonOf | 31931 | 1 | — | 0480-tools-1.js |
| techApi | 31932 | 23 | — | 0480-tools-1.js |
| openTech | 31955 | 3 | — | 0480-tools-1.js |
| addToolLine | 31960 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 31974 | 1 | — | 0480-tools-1.js |
| itKindOf | 31979 | 15 | — | 0480-tools-1.js |
| itWork | 31994 | 4 | — | 0480-tools-1.js |
| itPreview | 31999 | 8 | — | 0480-tools-1.js |
| itCommit | 32008 | 8 | — | 0480-tools-1.js |
| updateItBand | 32019 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 32035 | 3 | — | 0480-tools-1.js |
| useTool | 32038 | 11 | — | 0480-tools-1.js |
| toolRow | 32049 | 5 | — | 0480-tools-1.js |
| openTools | 32054 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32120 | 2 | — | 0480-tools-1.js |
| PV | 32123 | 23 | — | 0480-tools-1.js |
| PHYS | 32148 | 144 | — | 0480-tools-1.js |
| sigDigits | 32293 | 8 | — | 0480-tools-1.js |
| sigRound | 32303 | 13 | — | 0480-tools-1.js |
| unitShow | 32317 | 1 | — | 0480-tools-1.js |
| supNum | 32318 | 1 | — | 0480-tools-1.js |
| unitDim | 32321 | 8 | — | 0480-tools-1.js |
| physValue | 32331 | 14 | — | 0480-tools-1.js |
| physParse | 32346 | 6 | — | 0480-tools-1.js |
| physSolve | 32353 | 41 | — | 0480-tools-1.js |
| openPhysicsTool | 32394 | 193 | — | 0480-tools-1.js |
| PR_UNITS | 32595 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32596 | 1 | — | 0480-tools-1.js |
| prRng | 32599 | 5 | — | 0480-tools-1.js |
| prGcd | 32604 | 1 | — | 0480-tools-1.js |
| prQ | 32605 | 1 | — | 0480-tools-1.js |
| prQtext | 32606 | 1 | — | 0480-tools-1.js |
| prPoly | 32609 | 9 | — | 0480-tools-1.js |
| prMake | 32619 | 75 | — | 0480-tools-1.js |
| prSteps | 32695 | 1 | — | 0480-tools-1.js |
| prAsk | 32696 | 6 | — | 0480-tools-1.js |
| prAnswer | 32703 | 8 | — | 0480-tools-1.js |
| prParts | 32712 | 7 | — | 0480-tools-1.js |
| prJudge | 32720 | 23 | — | 0480-tools-1.js |
| prHint | 32744 | 11 | — | 0480-tools-1.js |
| prRedo | 32755 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32756 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32757 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32761 | 2 | — | 0480-tools-1.js |
| prIsIT | 32763 | 1 | — | 0480-tools-1.js |
| prSub | 32764 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32765 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32766 | 76 | — | 0480-tools-1.js |
| prAskIT | 32842 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32868 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32880 | 18 | — | 0480-tools-1.js |
| prHintIT | 32899 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32927 | 32 | — | 0480-tools-1.js |
| itGoName | 33075 | 6 | — | 0490-tools-2.js |
| itGo | 33081 | 4 | — | 0490-tools-2.js |
| itIndexInto | 33086 | 23 | — | 0490-tools-2.js |
| openITIndex | 33109 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33123 | 13 | — | 0490-tools-2.js |
| prPrint | 33136 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33146 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33256 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33340 | 1 | — | 0490-tools-2.js |
| cardOf | 33349 | 1 | — | 0490-tools-2.js |
| levelName | 33350 | 1 | — | 0490-tools-2.js |
| openLearn | 33351 | 30 | — | 0490-tools-2.js |
| cardGraph | 33382 | 34 | — | 0490-tools-2.js |
| cardExample | 33420 | 18 | — | 0490-tools-2.js |
| cardSection | 33438 | 1 | — | 0490-tools-2.js |
| symLearned | 33455 | 1 | — | 0490-tools-2.js |
| symDictInto | 33456 | 26 | — | 0490-tools-2.js |
| symExample | 33486 | 7 | — | 0490-tools-2.js |
| symSlider | 33494 | 25 | — | 0490-tools-2.js |
| openSymCard | 33520 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33547 | 33 | — | 0490-tools-2.js |
| openCard | 33581 | 34 | — | 0490-tools-2.js |
| autoArgs | 33616 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33626 | 27 | — | 0490-tools-2.js |
| keyWhere | 33657 | 8 | — | 0490-tools-2.js |
| howShown | 33665 | 1 | — | 0490-tools-2.js |
| howGo | 33666 | 1 | — | 0490-tools-2.js |
| howRow | 33667 | 9 | — | 0490-tools-2.js |
| cardForLine | 33677 | 24 | — | 0490-tools-2.js |
| cardKeys | 33702 | 1 | — | 0490-tools-2.js |
| cardHow | 33707 | 7 | — | 0490-tools-2.js |
| lsE | 33715 | 1 | — | 0490-tools-2.js |
| lsS | 33716 | 1 | — | 0490-tools-2.js |
| ownText | 33718 | 1 | — | 0490-tools-2.js |
| lessonFill | 33729 | 10 | — | 0490-tools-2.js |
| prHow | 33741 | 1 | — | 0490-tools-2.js |
| unitSheet | 33744 | 10 | — | 0490-tools-2.js |
| newestLine | 33757 | 1 | — | 0490-tools-2.js |
| openToolId | 33758 | 1 | — | 0490-tools-2.js |
| open3dTry | 33759 | 7 | — | 0490-tools-2.js |
| needLine | 33766 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33767 | 36 | — | 0490-tools-2.js |
| openAppCard | 33803 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33822 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33827 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33835 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33847 | 8 | — | 0500-lists.js |
| openLists | 33855 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33865 | 50 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33932 | 2 | — | 0510-result-actions.js |
| copyActs | 33934 | 1 | — | 0510-result-actions.js |
| valueSheet | 33935 | 6 | — | 0510-result-actions.js |
| resultSheet | 33949 | 11 | — | 0510-result-actions.js |
| shownToEngine | 33962 | 7 | — | 0510-result-actions.js |
| keepResult | 33976 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34149 | 205 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34354 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 34391 | 11 | — | 0520-settings.js |
| fitBar | 34408 | 8 | — | 0520-settings.js |
| fitEntry | 34426 | 12 | — | 0520-settings.js |
| setPrecisionNow | 34442 | 10 | — | 0520-settings.js |
| precisionSheet | 34453 | 14 | — | 0520-settings.js |
| cycle | 34467 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 34493 | 5 | — | 0530-about.js |
| shareApp | 34499 | 6 | — | 0530-about.js |
| sendFeedback | 34507 | 9 | — | 0530-about.js |
| openAbout | 34516 | 51 | — | 0530-about.js |
| loadLicenses | 34568 | 10 | — | 0530-about.js |
| openLicenses | 34578 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34608 | 1 | — | 0540-pro.js |
| proPrompt | 34614 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34651 | 5 | — | 0540-pro.js |
| openTerms | 34659 | 1 | — | 0540-pro.js |
| cautionLine | 34665 | 4 | — | 0540-pro.js |
| joinSentences | 34670 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34675 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34687 | 1 | — | 0540-pro.js |
| PRO_LINE | 34689 | 24 | — | 0540-pro.js |
| PRO_INFO | 34714 | 32 | — | 0540-pro.js |
| proFeatures | 34750 | 7 | — | 0540-pro.js |
| proIco | 34780 | 6 | — | 0540-pro.js |
| freeFeatures | 34787 | 6 | — | 0540-pro.js |
| openPro | 34793 | 7 | — | 0540-pro.js |
| proStrip | 34804 | 18 | — | 0540-pro.js |
| fillPro | 34822 | 78 | — | 0540-pro.js |
| buyPro | 34900 | 4 | — | 0540-pro.js |
| restorePro | 34904 | 5 | — | 0540-pro.js |
| proChanged | 34910 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34926 | 30 | — | 0550-export.js |
| plainNumber | 34961 | 4 | — | 0550-export.js |
| clearHistImport | 34973 | 4 | histImport | 0550-export.js |
| importHistory | 34977 | 6 | histImport | 0550-export.js |
| csvContext | 34998 | 6 | — | 0550-export.js |
| readContext | 35004 | 13 | — | 0550-export.js |
| mapSnapshot | 35017 | 1 | — | 0550-export.js |
| fitFormOk | 35022 | 1 | — | 0550-export.js |
| histArith | 35028 | 28 | — | 0550-export.js |
| histValueOk | 35056 | 1 | — | 0550-export.js |
| histDec | 35064 | 1 | — | 0550-export.js |
| histKindCell | 35072 | 1 | — | 0550-export.js |
| histValueCell | 35079 | 1 | — | 0550-export.js |
| histSolFits | 35082 | 9 | — | 0550-export.js |
| histValueFits | 35094 | 21 | — | 0550-export.js |
| histToolFromFile | 35119 | 15 | — | 0550-export.js |
| histKeyExpr | 35135 | 1 | — | 0550-export.js |
| histFromComma | 35137 | 7 | — | 0550-export.js |
| histFromFile | 35148 | 6 | — | 0550-export.js |
| histExprFromFile | 35157 | 4 | — | 0550-export.js |
| histMinute | 35163 | 1 | — | 0550-export.js |
| histFileSame | 35176 | 23 | — | 0550-export.js |
| histAnswerKey | 35202 | 6 | — | 0550-export.js |
| histSameLine | 35211 | 2 | — | 0550-export.js |
| renumberRead | 35217 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35232 | 6 | — | 0550-export.js |
| parseHistoryFile | 35239 | 91 | — | 0550-export.js |
| histCsvKey | 35355 | 1 | — | 0550-export.js |
| readHistoryFile | 35364 | 85 | histPinned | 0550-export.js |
| historyFileText | 35453 | 1 | — | 0550-export.js |
| exportHistory | 35456 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35487 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35492 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35500 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35510 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35516 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35525 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35543 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35573 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35596 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35603 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35638 | 7 | — | 0570-back-pause.js |
| resetKeys | 35649 | 5 | — | 0570-back-pause.js |
| resetSheet | 35654 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35679 | 12 | — | 0570-back-pause.js |
| undoReady | 35693 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35697 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35699 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35702 | 7 | — | 0570-back-pause.js |
| resetAll | 35709 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35739 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35748 | 23 | — | 0570-back-pause.js |
| defsOf | 35771 | 1 | — | 0570-back-pause.js |
| namesGone | 35773 | 10 | — | 0570-back-pause.js |
| putBackLater | 35786 | 7 | — | 0570-back-pause.js |
| lostSheet | 35795 | 10 | — | 0570-back-pause.js |
| resetUndo | 35805 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35866 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35875 | 4 | — | 0570-back-pause.js |
| plainObj | 35879 | 1 | — | 0570-back-pause.js |
| keptInner | 35881 | 1 | — | 0570-back-pause.js |
| nameOk | 35883 | 1 | — | 0570-back-pause.js |
| textOk | 35884 | 1 | — | 0570-back-pause.js |
| defVarOk | 35885 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35886 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35889 | 2 | — | 0570-back-pause.js |
| backupValue | 35892 | 57 | — | 0570-back-pause.js |
| backupCheck | 35952 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 36001 | 4 | — | 0570-back-pause.js |
| utf8Size | 36026 | 10 | — | 0570-back-pause.js |
| megabytes | 36036 | 1 | — | 0570-back-pause.js |
| groupedInt | 36037 | 1 | — | 0570-back-pause.js |
| backupOver | 36039 | 35 | — | 0570-back-pause.js |
| backupData | 36075 | 24 | — | 0570-back-pause.js |
| backupExport | 36099 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36136 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36150 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36168 | 13 | — | 0570-back-pause.js |
| backupArrived | 36182 | 7 | — | 0570-back-pause.js |
| backupSheet | 36190 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36220 | 1 | — | 0570-back-pause.js |
| defineEach | 36222 | 12 | — | 0570-back-pause.js |
| backupApply | 36234 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 36285 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36286 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36319 | 3 | — | 0580-boot.js |
| activeSkin | 36322 | 1 | — | 0580-boot.js |
| skinFace | 36324 | 6 | — | 0580-boot.js |
| openSettingAt | 36331 | 8 | — | 0580-boot.js |
| openThemes | 36340 | 5 | — | 0580-boot.js |
| closeSkinTip | 36350 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36351 | 21 | skinTip | 0580-boot.js |
| tellBars | 36375 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36385 | 7 | — | 0580-boot.js |
| addKeyHint | 36393 | 4 | — | 0580-boot.js |
| syncKeyHints | 36397 | 6 | — | 0580-boot.js |
| fitKeyHints | 36405 | 13 | — | 0580-boot.js |
| applyTheme | 36419 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36450 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36474 | 20 | — | 0580-boot.js |
| chooseLanguage | 36497 | 5 | — | 0580-boot.js |
| langAutoLabel | 36503 | 5 | — | 0580-boot.js |
| langAutoNote | 36508 | 1 | — | 0580-boot.js |
| setLanguage | 36509 | 25 | — | 0580-boot.js |
| boot | 36558 | 28 | — | 0580-boot.js |
| startupMark | 36591 | 8 | — | 0580-boot.js |
| startEngine | 36599 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
