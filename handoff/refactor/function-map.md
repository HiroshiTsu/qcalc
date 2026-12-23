# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,627、ページの関数の一番上の関数 1,605、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22775 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30605 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29634 | 671 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24162 | 527 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5164 | 254 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 22519 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 25598 | 219 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 27490 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSettings | 34120 | 205 | settings | 0520-settings.js |
| openPlot | 13414 | 204 | sliders (1.15.0) | 0190-sliders.js |
| curveSolidShape | 16329 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 24814 | 197 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 21605 | 195 | 3D plot | 0310-3d-plot-3.js |
| openPhysicsTool | 32365 | 193 | tools | 0480-tools-1.js |
| openWhole | 8854 | 186 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 18923 | 183 | 3D plot | 0290-3d-plot-1.js |
| openConverter | 31343 | 181 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| surfacePaint | 20598 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19689 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16552 | 162 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21397 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 29234 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| applyHistEdit | 11159 | 153 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| openDefs | 25915 | 147 | user definitions | 0380-user-definitions.js |
| PHYS | 32119 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 17115 | 143 | volume (3D graph) | 0260-volume.js |
| buildRevolution | 16074 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 15827 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14113 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 21071 | 133 | 3D plot | 0300-3d-plot-2.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11321 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1690 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2682 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27724 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1564 | 12 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10584 | 35 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1697 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2187 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2423 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26089 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 7984 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2647 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26217 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29507 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1694 | 46 | 2 | keepLine, releaseKept |
| histSel | 1672 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1699 | 7 | 2 | liveCell, liveCellOff |
| page | 1981 | 7 | 2 | setPage, settingsChanged |
| sugData | 12237 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 36255 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1672 | 4 | 2 | closeNews, showNews |
| memory | 1674 | 4 | 2 | memAdd, memOp |
| fromBand | 1700 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 541 | 3 | 2 | ansAgain, ansBack |
| committing | 5141 | 3 | 2 | commit, commitWork |
| stopping | 5141 | 3 | 2 | commit, commitWork |
| skinTip | 36320 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1672 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1699 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1770 | 2 | 2 | autoFold, foldKeys |
| refitT | 759 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 840 | 1 | 2 | openSettings, saveSettings |
| livePending | 1698 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5141 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11694 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12237 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 34941 | 1 | 2 | clearHistImport, importHistory |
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
| digitsSeen | 26934 | 4 | 1 | digitsMark |
| histReveal | 1703 | 3 | 1 | revealHistLine |
| pinch | 1830 | 3 | 1 | bindPinch |
| engineName | 34454 | 3 | 1 | startEngine |
| toastTimer | 347 | 2 | 1 | toast |
| ansFromPage | 551 | 2 | 1 | setAnsFromPage |
| liveRes | 1698 | 2 | 1 | showPreview |
| progEl | 2359 | 2 | 1 | progBand |
| previewTimer | 3242 | 2 | 1 | exprChanged |
| busyTimer | 5141 | 2 | 1 | commitWork |
| flashTimer | 5439 | 2 | 1 | flashRecorded |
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
| orderNote | 4904 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 4907 | 1 | — | 0100-giac-1.js |
| engineForm | 4908 | 1 | — | 0100-giac-1.js |
| exactAgain | 4919 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4930 | 32 | — | 0100-giac-1.js |
| QUANTITY | 4968 | 15 | — | 0100-giac-1.js |
| quantityName | 4983 | 1 | — | 0100-giac-1.js |
| dimText | 4985 | 12 | — | 0100-giac-1.js |
| mismatchNote | 4997 | 4 | — | 0100-giac-1.js |
| showUnitLine | 5002 | 25 | — | 0100-giac-1.js |
| showPreview | 5035 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5047 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5048 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5049 | 36 | — | 0100-giac-1.js |
| inchHint | 5088 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 5099 | 1 | — | 0100-giac-1.js |
| symbolNote | 5102 | 20 | — | 0100-giac-1.js |
| inchNote | 5122 | 11 | — | 0100-giac-1.js |
| cutMessage | 5134 | 6 | — | 0100-giac-1.js |
| commit | 5152 | 12 | committing, stopping | 0100-giac-1.js |
| commitWork | 5164 | 254 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5433 | 1 | — | 0100-giac-1.js |
| keptStale | 5434 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5436 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5440 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5447 | 40 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5491 | 19 | — | 0100-giac-1.js |
| releaseKept | 5512 | 31 | kept | 0100-giac-1.js |
| keptCut | 5549 | 47 | — | 0100-giac-1.js |
| keptStillNewest | 5597 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5621 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5631 | 16 | — | 0100-giac-1.js |
| definitionMade | 5647 | 30 | — | 0100-giac-1.js |
| setInput | 5677 | 11 | — | 0100-giac-1.js |
| hasAns | 5694 | 1 | — | 0110-giac-2.js |
| ansResolved | 5695 | 14 | — | 0110-giac-2.js |
| ansAgain | 5714 | 22 | ansLater | 0110-giac-2.js |
| nativeFailed | 5738 | 7 | — | 0110-giac-2.js |
| announce | 5770 | 7 | — | 0110-giac-2.js |
| formBoxes | 5803 | 1 | — | 0110-giac-2.js |
| cfRow | 5805 | 1 | — | 0110-giac-2.js |
| cfCol | 5806 | 1 | — | 0110-giac-2.js |
| cfOp | 5807 | 1 | — | 0110-giac-2.js |
| cfBig | 5808 | 1 | — | 0110-giac-2.js |
| cfT | 5809 | 1 | — | 0110-giac-2.js |
| cfLbl | 5810 | 1 | — | 0110-giac-2.js |
| textWidth | 5910 | 1 | — | 0110-giac-2.js |
| cfTeX | 5912 | 1 | — | 0110-giac-2.js |
| renderTeX | 5913 | 4 | — | 0110-giac-2.js |
| scanBox | 5921 | 11 | — | 0110-giac-2.js |
| boxText | 5933 | 5 | — | 0110-giac-2.js |
| isName | 5938 | 1 | — | 0110-giac-2.js |
| asUnknown | 5941 | 5 | — | 0110-giac-2.js |
| formUnknown | 5949 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5951 | 9 | — | 0110-giac-2.js |
| formVar | 5961 | 5 | — | 0110-giac-2.js |
| formValue | 5966 | 10 | — | 0110-giac-2.js |
| eqNames | 5977 | 4 | — | 0110-giac-2.js |
| countEq | 5981 | 1 | — | 0110-giac-2.js |
| formProblems | 5983 | 36 | — | 0110-giac-2.js |
| formMissing | 6020 | 9 | — | 0110-giac-2.js |
| openForm | 6030 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6153 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6215 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6239 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6289 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6293 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6328 | 7 | — | 0110-giac-2.js |
| showCellPos | 6335 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6340 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6368 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6378 | 1 | — | 0110-giac-2.js |
| buildEquations | 6379 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6413 | 2 | — | 0110-giac-2.js |
| removeEquation | 6415 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6426 | 6 | — | 0110-giac-2.js |
| eqSide | 6433 | 5 | — | 0110-giac-2.js |
| solveExpr | 6438 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6452 | 4 | — | 0110-giac-2.js |
| closeForm | 6456 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6468 | 4 | — | 0110-giac-2.js |
| focusBox | 6475 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6484 | 11 | — | 0110-giac-2.js |
| formEnter | 6498 | 17 | — | 0110-giac-2.js |
| formChanged | 6515 | 68 | — | 0110-giac-2.js |
| revealResult | 6587 | 14 | — | 0110-giac-2.js |
| formInsert | 6602 | 17 | — | 0110-giac-2.js |
| formCalculate | 6619 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6652 | 8 | — | 0110-giac-2.js |
| formRestore | 6660 | 8 | — | 0110-giac-2.js |
| formRemember | 6669 | 19 | — | 0110-giac-2.js |
| keepDraft | 6691 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6696 | 5 | — | 0110-giac-2.js |
| formStep | 6702 | 14 | — | 0110-giac-2.js |
| formClear | 6716 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6727 | 23 | — | 0110-giac-2.js |
| matrixCells | 6751 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6761 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6774 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6791 | 11 | — | 0110-giac-2.js |
| pasteValue | 6804 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6812 | 10 | — | 0110-giac-2.js |
| pastedValues | 6823 | 12 | — | 0110-giac-2.js |
| pasteText | 6837 | 6 | — | 0110-giac-2.js |
| pasteChoice | 6843 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6910 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6919 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 6948 | 27 | — | 0110-giac-2.js |
| parseBlock | 6975 | 17 | — | 0110-giac-2.js |
| formPaste | 6992 | 42 | — | 0110-giac-2.js |
| splitTop | 7036 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7047 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7090 | 9 | — | 0110-giac-2.js |
| hasX | 7105 | 1 | — | 0110-giac-2.js |
| r6 | 7106 | 1 | — | 0110-giac-2.js |
| eqVars | 7107 | 4 | — | 0110-giac-2.js |
| formGraphable | 7111 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7131 | 12 | — | 0110-giac-2.js |
| around | 7143 | 1 | — | 0110-giac-2.js |
| pairText | 7144 | 1 | — | 0110-giac-2.js |
| formGraph | 7145 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7229 | 11 | — | 0120-giac-3.js |
| plotSystem | 7241 | 15 | — | 0120-giac-3.js |
| matrixRows | 7267 | 15 | — | 0120-giac-3.js |
| graphRoute | 7282 | 32 | — | 0120-giac-3.js |
| graphOf | 7314 | 23 | — | 0120-giac-3.js |
| graphLabel | 7338 | 2 | — | 0120-giac-3.js |
| plottable | 7345 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7354 | 1 | — | 0120-giac-3.js |
| beforeClose | 7356 | 4 | — | 0120-giac-3.js |
| selectBox | 7362 | 17 | — | 0120-giac-3.js |
| firstPart | 7381 | 1 | — | 0120-giac-3.js |
| referenceParts | 7395 | 1 | — | 0120-giac-3.js |
| referenceText | 7396 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7397 | 1 | — | 0120-giac-3.js |
| lineRefs | 7399 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7400 | 20 | — | 0120-giac-3.js |
| expandHistRefs | 7422 | 16 | — | 0120-giac-3.js |
| rowValue | 7468 | 8 | — | 0120-giac-3.js |
| insertText | 7479 | 1 | — | 0120-giac-3.js |
| wrapValue | 7480 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 7483 | 7 | — | 0120-giac-3.js |
| roundHowText | 7491 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7497 | 1 | — | 0120-giac-3.js |
| approxDecimal | 7503 | 1 | — | 0120-giac-3.js |
| sureZeros | 7508 | 5 | — | 0120-giac-3.js |
| farFrom | 7514 | 8 | — | 0120-giac-3.js |
| halfUlp | 7523 | 1 | — | 0120-giac-3.js |
| keptValue | 7531 | 7 | — | 0120-giac-3.js |
| applyUnc | 7540 | 1 | — | 0120-giac-3.js |
| settlePM | 7545 | 1 | — | 0120-giac-3.js |
| settleUnc | 7550 | 22 | — | 0120-giac-3.js |
| pmRight | 7589 | 1 | — | 0120-giac-3.js |
| lossKind | 7590 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7605 | 1 | — | 0120-giac-3.js |
| lossFound | 7608 | 18 | — | 0120-giac-3.js |
| settleLoss | 7628 | 34 | — | 0120-giac-3.js |
| lossPreview | 7664 | 6 | — | 0120-giac-3.js |
| decParts | 7672 | 1 | — | 0120-giac-3.js |
| sigDigits | 7674 | 1 | — | 0120-giac-3.js |
| roundSig | 7676 | 1 | — | 0120-giac-3.js |
| decAgree | 7678 | 1 | — | 0120-giac-3.js |
| curPrecision | 7680 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7684 | 1 | — | 0120-giac-3.js |
| ansBack | 7700 | 10 | ansLater | 0120-giac-3.js |
| isSure | 7718 | 1 | — | 0120-giac-3.js |
| bigGet | 7724 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7727 | 1 | — | 0120-giac-3.js |
| bigTried | 7728 | 1 | — | 0120-giac-3.js |
| hpGet | 7729 | 1 | — | 0120-giac-3.js |
| selUnc | 7733 | 5 | — | 0120-giac-3.js |
| lineUsable | 7739 | 1 | — | 0120-giac-3.js |
| refApprox | 7741 | 6 | — | 0120-giac-3.js |
| refineRefs | 7751 | 36 | — | 0120-giac-3.js |
| askExact | 7793 | 7 | — | 0120-giac-3.js |
| sameAsShown | 7801 | 10 | — | 0120-giac-3.js |
| knowSure | 7813 | 26 | — | 0120-giac-3.js |
| sureRefs | 7840 | 1 | — | 0120-giac-3.js |
| lineAgain | 7846 | 1 | — | 0120-giac-3.js |
| ungrouped | 7847 | 1 | — | 0120-giac-3.js |
| bigExact | 7848 | 29 | — | 0120-giac-3.js |
| endsWithValue | 7890 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7902 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7908 | 4 | — | 0120-giac-3.js |
| insertResult | 7913 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 7951 | 9 | — | 0120-giac-3.js |
| dropTapMark | 7960 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 7962 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 7968 | 1 | — | 0120-giac-3.js |
| paintTapMark | 7969 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 7977 | 1 | — | 0120-giac-3.js |
| renderHistory | 7985 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8024 | 4 | — | 0120-giac-3.js |
| drawOlder | 8028 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8043 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8047 | 12 | — | 0120-giac-3.js |
| historyItem | 8060 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8123 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8149 | 16 | — | 0120-giac-3.js |
| oneItems | 8171 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8172 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8173 | 11 | — | 0120-giac-3.js |
| oneLines | 8184 | 14 | — | 0120-giac-3.js |
| edgeFade | 8200 | 6 | — | 0120-giac-3.js |
| fadeSel | 8210 | 1 | — | 0120-giac-3.js |
| fadesIn | 8211 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8224 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8233 | 22 | — | 0120-giac-3.js |
| placeNumbers | 8259 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8310 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8311 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8319 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8353 | 92 | — | 0120-giac-3.js |
| functionOfX | 8448 | 8 | — | 0120-giac-3.js |
| outerParens | 8457 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8476 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8535 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8545 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8555 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8568 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8572 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 8584 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8586 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8599 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8602 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8622 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8628 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8629 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8636 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 8666 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 8667 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8671 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8689 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8807 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8854 | 186 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9040 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9102 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9134 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9155 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 10269 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10283 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10286 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 10292 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10293 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10310 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10314 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10315 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10327 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10337 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10399 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10439 | 128 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10568 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10610 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10617 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10618 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 10630 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10631 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10632 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10633 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10639 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10665 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10673 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10739 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10781 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10790 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10799 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10808 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10818 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10832 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10848 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10853 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10865 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10866 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10868 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 10871 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 10877 | 8 | — | 0150-a-line-of-the.js |
| mayHide | 10889 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 10890 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 10892 | 6 | — | 0150-a-line-of-the.js |
| refsAt | 10901 | 1 | — | 0150-a-line-of-the.js |
| ansGone | 10916 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 10927 | 1 | — | 0150-a-line-of-the.js |
| withAns | 10928 | 13 | — | 0150-a-line-of-the.js |
| editRefs | 10945 | 12 | — | 0150-a-line-of-the.js |
| ownAns | 10961 | 11 | — | 0150-a-line-of-the.js |
| memValue | 10976 | 7 | — | 0150-a-line-of-the.js |
| snapEntry | 10990 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 10991 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 10993 | 41 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11039 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11057 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11065 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11086 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11087 | 11 | — | 0150-a-line-of-the.js |
| redrawEntries | 11098 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 11111 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11145 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11159 | 153 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11313 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11322 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11340 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11349 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11370 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11376 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11397 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11403 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11413 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11428 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11460 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11465 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11504 | 15 | undoText | 0150-a-line-of-the.js |
| layers | 11533 | 17 | — | 0150-a-line-of-the.js |
| panel | 11552 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 11597 | 66 | — | 0150-a-line-of-the.js |
| fitTitle | 11666 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11674 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11695 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11700 | 14 | — | 0160-examples.js |
| runStarter | 11714 | 6 | nextOpts | 0160-examples.js |
| inRadians | 11724 | 1 | — | 0160-examples.js |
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
| sampleExprs | 18542 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18544 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18553 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18578 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18609 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18675 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18695 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18708 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18719 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18720 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18726 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18776 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18777 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18783 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18807 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18816 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18847 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18854 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18857 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18864 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18882 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18886 | 14 | — | 0290-3d-plot-1.js |
| keptLines | 18910 | 6 | — | 0290-3d-plot-1.js |
| viridis | 18917 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18922 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18923 | 183 | — | 0290-3d-plot-1.js |
| zRange3d | 19107 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19120 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19170 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19178 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19194 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19228 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19246 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19247 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19254 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19260 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19272 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19277 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19292 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19311 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19332 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19382 | 10 | — | 0290-3d-plot-1.js |
| labText | 19393 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19396 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19397 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19408 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19423 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19428 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19447 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19462 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19491 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19493 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19495 | 1 | — | 0290-3d-plot-1.js |
| digits | 19497 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19507 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19511 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19518 | 29 | — | 0290-3d-plot-1.js |
| digText | 19548 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19557 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19559 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19561 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19565 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19577 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19657 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19666 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19682 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19689 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 19862 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19889 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19918 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 19939 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 19951 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 19964 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 19977 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 20035 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20038 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20067 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20145 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20176 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 20217 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20262 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20269 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20275 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20284 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20289 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20295 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20296 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20297 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20301 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20302 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20303 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20311 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20363 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20387 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20444 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20474 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20505 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20529 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20536 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20591 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20598 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20809 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20828 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20871 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20874 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20875 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20877 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20881 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20887 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 21002 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21051 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21071 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21206 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21219 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21276 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21397 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21562 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21605 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21805 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21826 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21828 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21839 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21858 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21889 | 1 | — | 0310-3d-plot-3.js |
| pp | 21891 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21894 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21901 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21911 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21918 | 32 | — | 0310-3d-plot-3.js |
| revolve | 21956 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 21996 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 22004 | 5 | — | 0310-3d-plot-3.js |
| extrude | 22011 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22041 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22043 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22050 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22067 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22081 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22156 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22271 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22341 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22370 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22423 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22448 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22507 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22519 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22771 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22775 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23558 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23571 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23592 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23623 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23843 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23844 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23846 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23855 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23856 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23858 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23861 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23862 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23868 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23879 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23880 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23893 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23926 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 23940 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 23960 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 23983 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 24007 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 24028 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24043 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24063 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24089 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24099 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24123 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24136 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24162 | 527 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24699 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24705 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24707 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24726 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24784 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24788 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24794 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24802 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24814 | 197 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 25018 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 25021 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 25024 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 25025 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 25026 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25052 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25059 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25071 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25080 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25100 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25123 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25129 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25133 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25152 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25190 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25234 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25268 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25270 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25271 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25277 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25279 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25291 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25304 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25316 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25327 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25346 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25359 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25381 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25388 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25400 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25405 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25450 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25478 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25493 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25530 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25598 | 219 | — | 0370-volume-from-measured-values.js |
| showSphere | 25818 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25843 | 14 | — | 0380-user-definitions.js |
| noteNames | 25858 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25874 | 27 | — | 0380-user-definitions.js |
| renameDef | 25905 | 9 | — | 0380-user-definitions.js |
| deletedNotSaved | 25914 | 1 | — | 0380-user-definitions.js |
| openDefs | 25915 | 147 | — | 0380-user-definitions.js |
| updateVarsBtn | 26063 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26071 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26090 | 9 | — | 0390-exchange-rates.js |
| openRates | 26099 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26133 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26143 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26144 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26153 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26164 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26174 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26218 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26239 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26251 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26264 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26277 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26278 | 28 | — | 0400-history-search-selection.js |
| selKey | 26311 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26312 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26336 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26361 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26369 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 26398 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26406 | 12 | — | 0400-history-search-selection.js |
| selMore | 26418 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26491 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26496 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26508 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26509 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26525 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26534 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26559 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26584 | 12 | — | 0410-memory-keys.js |
| showMemory | 26596 | 6 | — | 0410-memory-keys.js |
| memOp | 26608 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26625 | 3 | — | 0410-memory-keys.js |
| memAdd | 26628 | 15 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26679 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26696 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26706 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26712 | 5 | — | 0420-what-is-new.js |
| closeNews | 26719 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26720 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26765 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26788 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26789 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26792 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26803 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26805 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26834 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26844 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26849 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26858 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26908 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26910 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 26926 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 26935 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 26944 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 26962 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 26984 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 27002 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 27011 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 27028 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 27031 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 27037 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 27046 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27056 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27067 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27091 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27112 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27113 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27127 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27133 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27139 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27154 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27258 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27265 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27293 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27299 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27308 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27315 | 4 | — | 0440-everyday-calculations.js |
| decOf | 27324 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27329 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27334 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27335 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27336 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27345 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27350 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27361 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27368 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27392 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27395 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27412 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27443 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27450 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27453 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27456 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27460 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27471 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27490 | 217 | — | 0440-everyday-calculations.js |
| showTable | 27709 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27727 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27729 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27737 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27740 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27749 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27756 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27763 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27791 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27792 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27796 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27808 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27822 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27884 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 27917 | 83 | — | 0440-everyday-calculations.js |
| splitExact | 28008 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 28021 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 28054 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 28117 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28119 | 30 | — | 0440-everyday-calculations.js |
| investLine | 28155 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28162 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28164 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28165 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28167 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28167 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 28168 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28170 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28172 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 28173 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28176 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28180 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28180 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28182 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28183 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28184 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28186 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28188 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 28201 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 28207 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28210 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28211 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28215 | 59 | — | 0445-everyday-calculations-2.js |
| buyLine | 28276 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28286 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28296 | 97 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28399 | 73 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28474 | 48 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28524 | 72 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28597 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 28637 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28642 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28648 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28706 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28713 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28715 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28735 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28736 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28737 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28739 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28742 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28743 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28789 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28804 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28808 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28814 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28820 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28866 | 1 | — | 0450-conversion.js |
| fuelFrom | 28867 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28870 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28889 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28891 | 5 | — | 0460-statistics-1.js |
| statNum | 28897 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28912 | 5 | — | 0460-statistics-1.js |
| statVal | 28921 | 4 | — | 0460-statistics-1.js |
| statPlain | 28933 | 3 | — | 0460-statistics-1.js |
| statTextTo | 28944 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 28956 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 28968 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 28981 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 28988 | 4 | — | 0460-statistics-1.js |
| statMedian | 28998 | 1 | — | 0460-statistics-1.js |
| statSum | 29002 | 5 | — | 0460-statistics-1.js |
| statOne | 29008 | 17 | — | 0460-statistics-1.js |
| allSame | 29028 | 1 | — | 0460-statistics-1.js |
| statLine | 29031 | 17 | — | 0460-statistics-1.js |
| statR2 | 29050 | 10 | — | 0460-statistics-1.js |
| statModels | 29061 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29180 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29190 | 14 | — | 0460-statistics-1.js |
| slipKey | 29232 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29234 | 155 | — | 0460-statistics-1.js |
| importDecode | 29404 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29421 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29442 | 7 | — | 0460-statistics-1.js |
| importParse | 29450 | 33 | — | 0460-statistics-1.js |
| importFailText | 29483 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29494 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29509 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29584 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29608 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29614 | 2 | — | 0460-statistics-1.js |
| noteWord | 29618 | 1 | — | 0460-statistics-1.js |
| noteUses | 29620 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29634 | 671 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30310 | 9 | — | 0460-statistics-1.js |
| DISTS | 30320 | 7 | — | 0460-statistics-1.js |
| distCheck | 30329 | 7 | — | 0460-statistics-1.js |
| distPdf | 30337 | 14 | — | 0460-statistics-1.js |
| distMoments | 30372 | 7 | — | 0470-statistics-2.js |
| distRange | 30379 | 8 | — | 0470-statistics-2.js |
| distExpr | 30393 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30410 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30453 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30481 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30497 | 8 | — | 0470-statistics-2.js |
| tickNum | 30505 | 1 | — | 0470-statistics-2.js |
| binStep | 30509 | 10 | — | 0470-statistics-2.js |
| statPoly | 30520 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30541 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30543 | 1 | — | 0470-statistics-2.js |
| statsNow | 30549 | 1 | — | 0470-statistics-2.js |
| statsWith | 30556 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30568 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30591 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30605 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31343 | 181 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31730 | 1 | — | 0480-tools-1.js |
| toolMatches | 31731 | 6 | — | 0480-tools-1.js |
| toolTexts | 31742 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31755 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31764 | 4 | — | 0480-tools-1.js |
| toolMoment | 31773 | 1 | — | 0480-tools-1.js |
| toolCopy | 31774 | 1 | — | 0480-tools-1.js |
| toolKeep | 31775 | 1 | — | 0480-tools-1.js |
| toolMemo | 31777 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31778 | 1 | — | 0480-tools-1.js |
| itApi | 31779 | 8 | — | 0480-tools-1.js |
| loadCAD | 31788 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31794 | 4 | — | 0480-tools-1.js |
| cadApi | 31798 | 12 | — | 0480-tools-1.js |
| openCAD | 31810 | 4 | — | 0480-tools-1.js |
| pickCad | 31816 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31841 | 8 | — | 0480-tools-1.js |
| cadArrived | 31849 | 26 | — | 0480-tools-1.js |
| loadAR | 31876 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31879 | 4 | — | 0480-tools-1.js |
| arApi | 31885 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31892 | 3 | — | 0480-tools-1.js |
| loadTech | 31898 | 4 | — | 0480-tools-1.js |
| jsonOf | 31902 | 1 | — | 0480-tools-1.js |
| techApi | 31903 | 23 | — | 0480-tools-1.js |
| openTech | 31926 | 3 | — | 0480-tools-1.js |
| addToolLine | 31931 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 31945 | 1 | — | 0480-tools-1.js |
| itKindOf | 31950 | 15 | — | 0480-tools-1.js |
| itWork | 31965 | 4 | — | 0480-tools-1.js |
| itPreview | 31970 | 8 | — | 0480-tools-1.js |
| itCommit | 31979 | 8 | — | 0480-tools-1.js |
| updateItBand | 31990 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 32006 | 3 | — | 0480-tools-1.js |
| useTool | 32009 | 11 | — | 0480-tools-1.js |
| toolRow | 32020 | 5 | — | 0480-tools-1.js |
| openTools | 32025 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32091 | 2 | — | 0480-tools-1.js |
| PV | 32094 | 23 | — | 0480-tools-1.js |
| PHYS | 32119 | 144 | — | 0480-tools-1.js |
| sigDigits | 32264 | 8 | — | 0480-tools-1.js |
| sigRound | 32274 | 13 | — | 0480-tools-1.js |
| unitShow | 32288 | 1 | — | 0480-tools-1.js |
| supNum | 32289 | 1 | — | 0480-tools-1.js |
| unitDim | 32292 | 8 | — | 0480-tools-1.js |
| physValue | 32302 | 14 | — | 0480-tools-1.js |
| physParse | 32317 | 6 | — | 0480-tools-1.js |
| physSolve | 32324 | 41 | — | 0480-tools-1.js |
| openPhysicsTool | 32365 | 193 | — | 0480-tools-1.js |
| PR_UNITS | 32566 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32567 | 1 | — | 0480-tools-1.js |
| prRng | 32570 | 5 | — | 0480-tools-1.js |
| prGcd | 32575 | 1 | — | 0480-tools-1.js |
| prQ | 32576 | 1 | — | 0480-tools-1.js |
| prQtext | 32577 | 1 | — | 0480-tools-1.js |
| prPoly | 32580 | 9 | — | 0480-tools-1.js |
| prMake | 32590 | 75 | — | 0480-tools-1.js |
| prSteps | 32666 | 1 | — | 0480-tools-1.js |
| prAsk | 32667 | 6 | — | 0480-tools-1.js |
| prAnswer | 32674 | 8 | — | 0480-tools-1.js |
| prParts | 32683 | 7 | — | 0480-tools-1.js |
| prJudge | 32691 | 23 | — | 0480-tools-1.js |
| prHint | 32715 | 11 | — | 0480-tools-1.js |
| prRedo | 32726 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32727 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32728 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32732 | 2 | — | 0480-tools-1.js |
| prIsIT | 32734 | 1 | — | 0480-tools-1.js |
| prSub | 32735 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32736 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32737 | 76 | — | 0480-tools-1.js |
| prAskIT | 32813 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32839 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32851 | 18 | — | 0480-tools-1.js |
| prHintIT | 32870 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32898 | 32 | — | 0480-tools-1.js |
| itGoName | 33046 | 6 | — | 0490-tools-2.js |
| itGo | 33052 | 4 | — | 0490-tools-2.js |
| itIndexInto | 33057 | 23 | — | 0490-tools-2.js |
| openITIndex | 33080 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33094 | 13 | — | 0490-tools-2.js |
| prPrint | 33107 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33117 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33227 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33311 | 1 | — | 0490-tools-2.js |
| cardOf | 33320 | 1 | — | 0490-tools-2.js |
| levelName | 33321 | 1 | — | 0490-tools-2.js |
| openLearn | 33322 | 30 | — | 0490-tools-2.js |
| cardGraph | 33353 | 34 | — | 0490-tools-2.js |
| cardExample | 33391 | 18 | — | 0490-tools-2.js |
| cardSection | 33409 | 1 | — | 0490-tools-2.js |
| symLearned | 33426 | 1 | — | 0490-tools-2.js |
| symDictInto | 33427 | 26 | — | 0490-tools-2.js |
| symExample | 33457 | 7 | — | 0490-tools-2.js |
| symSlider | 33465 | 25 | — | 0490-tools-2.js |
| openSymCard | 33491 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33518 | 33 | — | 0490-tools-2.js |
| openCard | 33552 | 34 | — | 0490-tools-2.js |
| autoArgs | 33587 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33597 | 27 | — | 0490-tools-2.js |
| keyWhere | 33628 | 8 | — | 0490-tools-2.js |
| howShown | 33636 | 1 | — | 0490-tools-2.js |
| howGo | 33637 | 1 | — | 0490-tools-2.js |
| howRow | 33638 | 9 | — | 0490-tools-2.js |
| cardForLine | 33648 | 24 | — | 0490-tools-2.js |
| cardKeys | 33673 | 1 | — | 0490-tools-2.js |
| cardHow | 33678 | 7 | — | 0490-tools-2.js |
| lsE | 33686 | 1 | — | 0490-tools-2.js |
| lsS | 33687 | 1 | — | 0490-tools-2.js |
| ownText | 33689 | 1 | — | 0490-tools-2.js |
| lessonFill | 33700 | 10 | — | 0490-tools-2.js |
| prHow | 33712 | 1 | — | 0490-tools-2.js |
| unitSheet | 33715 | 10 | — | 0490-tools-2.js |
| newestLine | 33728 | 1 | — | 0490-tools-2.js |
| openToolId | 33729 | 1 | — | 0490-tools-2.js |
| open3dTry | 33730 | 7 | — | 0490-tools-2.js |
| needLine | 33737 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33738 | 36 | — | 0490-tools-2.js |
| openAppCard | 33774 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33793 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33798 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33806 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33818 | 8 | — | 0500-lists.js |
| openLists | 33826 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33836 | 50 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33903 | 2 | — | 0510-result-actions.js |
| copyActs | 33905 | 1 | — | 0510-result-actions.js |
| valueSheet | 33906 | 6 | — | 0510-result-actions.js |
| resultSheet | 33920 | 11 | — | 0510-result-actions.js |
| shownToEngine | 33933 | 7 | — | 0510-result-actions.js |
| keepResult | 33947 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34120 | 205 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34325 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 34362 | 11 | — | 0520-settings.js |
| fitBar | 34379 | 8 | — | 0520-settings.js |
| fitEntry | 34397 | 12 | — | 0520-settings.js |
| setPrecisionNow | 34413 | 10 | — | 0520-settings.js |
| precisionSheet | 34424 | 14 | — | 0520-settings.js |
| cycle | 34438 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 34464 | 5 | — | 0530-about.js |
| shareApp | 34470 | 6 | — | 0530-about.js |
| sendFeedback | 34478 | 9 | — | 0530-about.js |
| openAbout | 34487 | 51 | — | 0530-about.js |
| loadLicenses | 34539 | 10 | — | 0530-about.js |
| openLicenses | 34549 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34579 | 1 | — | 0540-pro.js |
| proPrompt | 34585 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34622 | 5 | — | 0540-pro.js |
| openTerms | 34630 | 1 | — | 0540-pro.js |
| cautionLine | 34636 | 4 | — | 0540-pro.js |
| joinSentences | 34641 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34646 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34658 | 1 | — | 0540-pro.js |
| PRO_LINE | 34660 | 24 | — | 0540-pro.js |
| PRO_INFO | 34685 | 32 | — | 0540-pro.js |
| proFeatures | 34721 | 7 | — | 0540-pro.js |
| proIco | 34751 | 6 | — | 0540-pro.js |
| freeFeatures | 34758 | 6 | — | 0540-pro.js |
| openPro | 34764 | 7 | — | 0540-pro.js |
| proStrip | 34775 | 18 | — | 0540-pro.js |
| fillPro | 34793 | 78 | — | 0540-pro.js |
| buyPro | 34871 | 4 | — | 0540-pro.js |
| restorePro | 34875 | 5 | — | 0540-pro.js |
| proChanged | 34881 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34897 | 30 | — | 0550-export.js |
| plainNumber | 34932 | 4 | — | 0550-export.js |
| clearHistImport | 34944 | 4 | histImport | 0550-export.js |
| importHistory | 34948 | 6 | histImport | 0550-export.js |
| csvContext | 34969 | 6 | — | 0550-export.js |
| readContext | 34975 | 13 | — | 0550-export.js |
| mapSnapshot | 34988 | 1 | — | 0550-export.js |
| fitFormOk | 34993 | 1 | — | 0550-export.js |
| histArith | 34999 | 28 | — | 0550-export.js |
| histValueOk | 35027 | 1 | — | 0550-export.js |
| histDec | 35035 | 1 | — | 0550-export.js |
| histKindCell | 35043 | 1 | — | 0550-export.js |
| histValueCell | 35050 | 1 | — | 0550-export.js |
| histSolFits | 35053 | 9 | — | 0550-export.js |
| histValueFits | 35065 | 21 | — | 0550-export.js |
| histToolFromFile | 35090 | 15 | — | 0550-export.js |
| histKeyExpr | 35106 | 1 | — | 0550-export.js |
| histFromComma | 35108 | 7 | — | 0550-export.js |
| histFromFile | 35119 | 6 | — | 0550-export.js |
| histExprFromFile | 35128 | 4 | — | 0550-export.js |
| histMinute | 35134 | 1 | — | 0550-export.js |
| histFileSame | 35147 | 23 | — | 0550-export.js |
| histAnswerKey | 35173 | 6 | — | 0550-export.js |
| histSameLine | 35182 | 2 | — | 0550-export.js |
| renumberRead | 35188 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35203 | 6 | — | 0550-export.js |
| parseHistoryFile | 35210 | 91 | — | 0550-export.js |
| histCsvKey | 35326 | 1 | — | 0550-export.js |
| readHistoryFile | 35335 | 85 | histPinned | 0550-export.js |
| historyFileText | 35424 | 1 | — | 0550-export.js |
| exportHistory | 35427 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35458 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35463 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35471 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35481 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35487 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35496 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35514 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35544 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35567 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35574 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35609 | 7 | — | 0570-back-pause.js |
| resetKeys | 35620 | 5 | — | 0570-back-pause.js |
| resetSheet | 35625 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35650 | 12 | — | 0570-back-pause.js |
| undoReady | 35664 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35668 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35670 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35673 | 7 | — | 0570-back-pause.js |
| resetAll | 35680 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35710 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35719 | 23 | — | 0570-back-pause.js |
| defsOf | 35742 | 1 | — | 0570-back-pause.js |
| namesGone | 35744 | 10 | — | 0570-back-pause.js |
| putBackLater | 35757 | 7 | — | 0570-back-pause.js |
| lostSheet | 35766 | 10 | — | 0570-back-pause.js |
| resetUndo | 35776 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35837 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35846 | 4 | — | 0570-back-pause.js |
| plainObj | 35850 | 1 | — | 0570-back-pause.js |
| keptInner | 35852 | 1 | — | 0570-back-pause.js |
| nameOk | 35854 | 1 | — | 0570-back-pause.js |
| textOk | 35855 | 1 | — | 0570-back-pause.js |
| defVarOk | 35856 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35857 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35860 | 2 | — | 0570-back-pause.js |
| backupValue | 35863 | 57 | — | 0570-back-pause.js |
| backupCheck | 35923 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 35972 | 4 | — | 0570-back-pause.js |
| utf8Size | 35997 | 10 | — | 0570-back-pause.js |
| megabytes | 36007 | 1 | — | 0570-back-pause.js |
| groupedInt | 36008 | 1 | — | 0570-back-pause.js |
| backupOver | 36010 | 35 | — | 0570-back-pause.js |
| backupData | 36046 | 24 | — | 0570-back-pause.js |
| backupExport | 36070 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36107 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36121 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36139 | 13 | — | 0570-back-pause.js |
| backupArrived | 36153 | 7 | — | 0570-back-pause.js |
| backupSheet | 36161 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36191 | 1 | — | 0570-back-pause.js |
| defineEach | 36193 | 12 | — | 0570-back-pause.js |
| backupApply | 36205 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 36256 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36257 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36290 | 3 | — | 0580-boot.js |
| activeSkin | 36293 | 1 | — | 0580-boot.js |
| skinFace | 36295 | 6 | — | 0580-boot.js |
| openSettingAt | 36302 | 8 | — | 0580-boot.js |
| openThemes | 36311 | 5 | — | 0580-boot.js |
| closeSkinTip | 36321 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36322 | 21 | skinTip | 0580-boot.js |
| tellBars | 36346 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36356 | 7 | — | 0580-boot.js |
| addKeyHint | 36364 | 4 | — | 0580-boot.js |
| syncKeyHints | 36368 | 6 | — | 0580-boot.js |
| fitKeyHints | 36376 | 13 | — | 0580-boot.js |
| applyTheme | 36390 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36421 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36445 | 20 | — | 0580-boot.js |
| chooseLanguage | 36468 | 5 | — | 0580-boot.js |
| langAutoLabel | 36474 | 5 | — | 0580-boot.js |
| langAutoNote | 36479 | 1 | — | 0580-boot.js |
| setLanguage | 36480 | 25 | — | 0580-boot.js |
| boot | 36529 | 28 | — | 0580-boot.js |
| startupMark | 36562 | 8 | — | 0580-boot.js |
| startEngine | 36570 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
