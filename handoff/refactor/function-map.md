# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,641、ページの関数の一番上の関数 1,606、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22777 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30619 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29648 | 671 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24164 | 527 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5166 | 254 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 22521 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 25600 | 219 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 27504 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSettings | 34134 | 205 | settings | 0520-settings.js |
| openPlot | 13416 | 204 | sliders (1.15.0) | 0190-sliders.js |
| curveSolidShape | 16331 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 24816 | 197 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 21607 | 195 | 3D plot | 0310-3d-plot-3.js |
| openPhysicsTool | 32379 | 193 | tools | 0480-tools-1.js |
| openWhole | 8856 | 186 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 18925 | 183 | 3D plot | 0290-3d-plot-1.js |
| openConverter | 31357 | 181 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| surfacePaint | 20600 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19691 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16554 | 162 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21399 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 29248 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| applyHistEdit | 11161 | 153 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| openDefs | 25917 | 147 | user definitions | 0380-user-definitions.js |
| PHYS | 32133 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 17117 | 143 | volume (3D graph) | 0260-volume.js |
| buildRevolution | 16076 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 15829 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14115 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 21073 | 133 | 3D plot | 0300-3d-plot-2.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11323 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1690 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2682 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27738 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1564 | 12 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10586 | 35 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1697 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2187 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2423 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26091 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 7986 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2647 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26219 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29521 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1694 | 46 | 2 | keepLine, releaseKept |
| histSel | 1672 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1699 | 7 | 2 | liveCell, liveCellOff |
| page | 1981 | 7 | 2 | setPage, settingsChanged |
| sugData | 12239 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1674 | 5 | 2 | memAdd, memOp |
| backupTip | 36269 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1672 | 4 | 2 | closeNews, showNews |
| fromBand | 1700 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 541 | 3 | 2 | ansAgain, ansBack |
| committing | 5143 | 3 | 2 | commit, commitWork |
| stopping | 5143 | 3 | 2 | commit, commitWork |
| skinTip | 36334 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1672 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1699 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1770 | 2 | 2 | autoFold, foldKeys |
| refitT | 759 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 840 | 1 | 2 | openSettings, saveSettings |
| livePending | 1698 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5143 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11696 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12239 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 34955 | 1 | 2 | clearHistImport, importHistory |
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
| digitsSeen | 26948 | 4 | 1 | digitsMark |
| histReveal | 1703 | 3 | 1 | revealHistLine |
| pinch | 1830 | 3 | 1 | bindPinch |
| engineName | 34468 | 3 | 1 | startEngine |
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
| boxKind | 12764 | 1 | — | 0180-plot.js |
| tRange | 12766 | 1 | — | 0180-plot.js |
| sampleCurve | 12768 | 27 | — | 0180-plot.js |
| marchCells | 12797 | 48 | — | 0180-plot.js |
| gridAxis | 12845 | 1 | — | 0180-plot.js |
| computeImplicit | 12847 | 50 | — | 0180-plot.js |
| implicitWindow | 12898 | 8 | — | 0180-plot.js |
| shownExpr | 12909 | 1 | — | 0180-plot.js |
| setItems | 12910 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12950 | 1 | — | 0190-sliders.js |
| sliderLetters | 12952 | 10 | — | 0190-sliders.js |
| withSliders | 12963 | 7 | — | 0190-sliders.js |
| sliderOf | 12973 | 9 | — | 0190-sliders.js |
| sliderSet | 12982 | 5 | — | 0190-sliders.js |
| sliderValues | 12987 | 5 | — | 0190-sliders.js |
| sliderShown | 12992 | 1 | — | 0190-sliders.js |
| sliderBox | 12995 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13123 | 22 | — | 0190-sliders.js |
| sliderGif | 13147 | 39 | — | 0190-sliders.js |
| frameWithBand | 13187 | 12 | — | 0190-sliders.js |
| closedCurve | 13201 | 6 | — | 0190-sliders.js |
| selfCrossings | 13213 | 35 | — | 0190-sliders.js |
| crossesItself | 13248 | 38 | — | 0190-sliders.js |
| overlapShare | 13289 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13325 | 1 | — | 0190-sliders.js |
| curveValue | 13326 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13342 | 23 | — | 0190-sliders.js |
| computeCurves | 13365 | 12 | — | 0190-sliders.js |
| curvesBox | 13378 | 8 | — | 0190-sliders.js |
| drawCurves | 13386 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13406 | 10 | — | 0190-sliders.js |
| openPlot | 13416 | 204 | — | 0190-sliders.js |
| openPlotWith | 13628 | 30 | — | 0190-sliders.js |
| askEngine | 13663 | 4 | — | 0190-sliders.js |
| askNumber | 13672 | 4 | — | 0190-sliders.js |
| askText | 13678 | 1 | — | 0190-sliders.js |
| withoutC | 13682 | 8 | — | 0190-sliders.js |
| applyPending | 13691 | 45 | — | 0190-sliders.js |
| compute | 13736 | 98 | — | 0190-sliders.js |
| autoView | 13834 | 50 | — | 0190-sliders.js |
| ctlRoom | 13885 | 4 | — | 0190-sliders.js |
| withoutRoom | 13890 | 5 | — | 0190-sliders.js |
| gifRoom | 13896 | 5 | — | 0190-sliders.js |
| niceStep | 13901 | 6 | — | 0190-sliders.js |
| engineNum | 13908 | 3 | — | 0190-sliders.js |
| fmt | 13912 | 7 | — | 0190-sliders.js |
| gridValues | 13921 | 8 | — | 0190-sliders.js |
| viewOk | 13930 | 4 | — | 0190-sliders.js |
| draw | 13934 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14045 | 27 | — | 0190-sliders.js |
| shortValue | 14074 | 10 | — | 0190-sliders.js |
| zoom | 14084 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14115 | 134 | — | 0190-sliders.js |
| showPoint | 14249 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14275 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14323 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14324 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14329 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14345 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14349 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14350 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14365 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14394 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14404 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14425 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14477 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14481 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14482 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14484 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14488 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14499 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14510 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14520 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14546 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14562 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14583 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14590 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14597 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14616 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14634 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14636 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14649 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14676 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14678 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14683 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14696 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14704 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14706 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14726 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14749 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14755 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 14762 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14781 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 14812 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14824 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 14837 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 14839 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 14844 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 14850 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14851 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14853 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14854 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14861 | 8 | — | 0220-only-where-the-functions.js |
| curveLength | 14872 | 25 | — | 0220-only-where-the-functions.js |
| computeLength | 14900 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 14968 | 62 | — | 0230-area.js |
| syncAreaBox | 15031 | 8 | — | 0230-area.js |
| setAreaOpen | 15041 | 11 | — | 0230-area.js |
| revToggled | 15054 | 11 | — | 0230-area.js |
| revFailed | 15073 | 6 | — | 0230-area.js |
| revLit | 15079 | 1 | — | 0230-area.js |
| revTo3d | 15080 | 25 | — | 0230-area.js |
| revHint | 15107 | 13 | — | 0230-area.js |
| revReady | 15122 | 7 | — | 0230-area.js |
| buildShapes | 15133 | 27 | — | 0230-area.js |
| buildShapes2d | 15160 | 1 | — | 0230-area.js |
| drawShape2d | 15163 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 15175 | 23 | — | 0230-area.js |
| areaG | 15198 | 1 | — | 0230-area.js |
| areaTyped | 15202 | 1 | — | 0230-area.js |
| areaPairChanged | 15203 | 69 | — | 0230-area.js |
| areaEdgeMoved | 15275 | 16 | — | 0230-area.js |
| findCrossings | 15295 | 35 | — | 0230-area.js |
| crossingsOver | 15333 | 12 | — | 0230-area.js |
| niceNumber | 15347 | 14 | — | 0230-area.js |
| short | 15361 | 1 | — | 0230-area.js |
| numberPart | 15363 | 4 | — | 0230-area.js |
| splitRoots | 15368 | 8 | — | 0230-area.js |
| computeArea | 15379 | 11 | — | 0230-area.js |
| areaKey | 15391 | 4 | — | 0230-area.js |
| showAreaMode | 15395 | 7 | — | 0230-area.js |
| setAreaMode | 15402 | 11 | — | 0230-area.js |
| revealArea | 15414 | 9 | — | 0230-area.js |
| computeAreaOnly | 15424 | 75 | — | 0230-area.js |
| seriesY | 15501 | 11 | — | 0230-area.js |
| drawArea | 15512 | 88 | — | 0230-area.js |
| fmtK | 15601 | 5 | — | 0230-area.js |
| revState | 15607 | 4 | — | 0230-area.js |
| revUndoable | 15611 | 12 | — | 0230-area.js |
| revRestore | 15623 | 7 | — | 0230-area.js |
| revOpen | 15631 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15650 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15651 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15653 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15658 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15670 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15673 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 15688 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15722 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15729 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15737 | 20 | — | 0240-solids-of-revolution.js |
| revConst | 15758 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15768 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15772 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15827 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15829 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 15967 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 15994 | 79 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16076 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 16220 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16252 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16265 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16281 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16282 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16284 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16296 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16309 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16316 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16320 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16331 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16537 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16554 | 162 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16719 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16737 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16740 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16764 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16784 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16791 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16816 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16829 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16895 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 17008 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17043 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17056 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17086 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17108 | 1 | — | 0260-volume.js |
| shapeTo3d | 17110 | 7 | — | 0260-volume.js |
| buildVolume3d | 17117 | 143 | — | 0260-volume.js |
| volumeAuto | 17262 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17274 | 6 | — | 0260-volume.js |
| drawSphere | 17282 | 26 | — | 0260-volume.js |
| clearVolume | 17309 | 8 | — | 0260-volume.js |
| setVolumeShade | 17319 | 15 | — | 0260-volume.js |
| solidNow | 17342 | 7 | — | 0260-volume.js |
| showSolidValues | 17349 | 17 | — | 0260-volume.js |
| solidRefresh | 17367 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17372 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17379 | 30 | — | 0260-volume.js |
| volumeSetup | 17410 | 10 | — | 0260-volume.js |
| realRegion | 17430 | 10 | — | 0260-volume.js |
| findRealRegion | 17440 | 58 | — | 0260-volume.js |
| signChanges | 17499 | 9 | — | 0260-volume.js |
| polar | 17508 | 1 | — | 0260-volume.js |
| regionExpr | 17511 | 6 | — | 0260-volume.js |
| regionNumeric | 17519 | 10 | — | 0260-volume.js |
| regionDigits | 17530 | 1 | — | 0260-volume.js |
| regionExact | 17536 | 1 | — | 0260-volume.js |
| regionIntegral | 17539 | 9 | — | 0260-volume.js |
| aboutValue | 17549 | 1 | — | 0260-volume.js |
| computeVolume | 17552 | 32 | — | 0260-volume.js |
| encOffer | 17587 | 9 | — | 0260-volume.js |
| computeSurface | 17598 | 64 | — | 0260-volume.js |
| encD | 17685 | 1 | — | 0260-volume.js |
| encGrid | 17687 | 5 | — | 0260-volume.js |
| encParts | 17693 | 22 | — | 0260-volume.js |
| encEdge | 17717 | 14 | — | 0260-volume.js |
| nearSimples | 17732 | 12 | — | 0260-volume.js |
| nearSimple | 17744 | 1 | — | 0260-volume.js |
| shiftSq | 17746 | 1 | — | 0260-volume.js |
| encValues | 17748 | 1 | — | 0260-volume.js |
| encRound | 17750 | 39 | — | 0260-volume.js |
| encRect | 17791 | 33 | — | 0260-volume.js |
| encSum | 17826 | 28 | — | 0260-volume.js |
| encNumeric | 17856 | 6 | — | 0260-volume.js |
| encText | 17863 | 12 | — | 0260-volume.js |
| encExpr | 17877 | 13 | — | 0260-volume.js |
| encIntegral | 17892 | 20 | — | 0260-volume.js |
| encRegion | 17915 | 34 | — | 0260-volume.js |
| computeEnclosed | 17950 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18040 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18041 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18054 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18066 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18087 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18089 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18189 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18262 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18279 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18279 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18281 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18288 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18303 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18311 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18317 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18351 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18361 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18373 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18457 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18463 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18472 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18544 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18546 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18555 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18580 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18611 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18677 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18697 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18710 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18721 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18722 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18728 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18778 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18779 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18785 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18809 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18818 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18849 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18856 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18859 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18866 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18884 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18888 | 14 | — | 0290-3d-plot-1.js |
| keptLines | 18912 | 6 | — | 0290-3d-plot-1.js |
| viridis | 18919 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18924 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18925 | 183 | — | 0290-3d-plot-1.js |
| zRange3d | 19109 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19122 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19172 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19180 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19196 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19230 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19248 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19249 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19256 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19262 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19274 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19279 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19294 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19313 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19334 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19384 | 10 | — | 0290-3d-plot-1.js |
| labText | 19395 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19398 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19399 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19410 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19425 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19430 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19449 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19464 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19493 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19495 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19497 | 1 | — | 0290-3d-plot-1.js |
| digits | 19499 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19509 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19513 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19520 | 29 | — | 0290-3d-plot-1.js |
| digText | 19550 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19559 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19561 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19563 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19567 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19579 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19659 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19668 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19684 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19691 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 19864 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19891 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19920 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 19941 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 19953 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 19966 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 19979 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 20037 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20040 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20069 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20147 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20178 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 20219 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20264 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20271 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20277 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20286 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20291 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20297 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20298 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20299 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20303 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20304 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20305 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20313 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20365 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20389 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20446 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20476 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20507 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20531 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20538 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20593 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20600 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20811 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20830 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20873 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20876 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20877 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20879 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20883 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20889 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 21004 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21053 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21073 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21208 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21221 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21278 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21399 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21564 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21607 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21807 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21828 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21830 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21841 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21860 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21891 | 1 | — | 0310-3d-plot-3.js |
| pp | 21893 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21896 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21903 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21913 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21920 | 32 | — | 0310-3d-plot-3.js |
| revolve | 21958 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 21998 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 22006 | 5 | — | 0310-3d-plot-3.js |
| extrude | 22013 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22043 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22045 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22052 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22069 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22083 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22158 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22273 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22343 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22372 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22425 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22450 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22509 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22521 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22773 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22777 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23560 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23573 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23594 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23625 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23845 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23846 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23848 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23857 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23858 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23860 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23863 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23864 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23870 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23881 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23882 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23895 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23928 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 23942 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 23962 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 23985 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 24009 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 24030 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24045 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24065 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24091 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24101 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24125 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24138 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24164 | 527 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24701 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24707 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24709 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24728 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24786 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24790 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24796 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24804 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24816 | 197 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 25020 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 25023 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 25026 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 25027 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 25028 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25054 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25061 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25073 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25082 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25102 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25125 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25131 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25135 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25154 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25192 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25236 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25270 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25272 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25273 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25279 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25281 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25293 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25306 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25318 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25329 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25348 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25361 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25383 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25390 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25402 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25407 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25452 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25480 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25495 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25532 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25600 | 219 | — | 0370-volume-from-measured-values.js |
| showSphere | 25820 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25845 | 14 | — | 0380-user-definitions.js |
| noteNames | 25860 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25876 | 27 | — | 0380-user-definitions.js |
| renameDef | 25907 | 9 | — | 0380-user-definitions.js |
| deletedNotSaved | 25916 | 1 | — | 0380-user-definitions.js |
| openDefs | 25917 | 147 | — | 0380-user-definitions.js |
| updateVarsBtn | 26065 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26073 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26092 | 9 | — | 0390-exchange-rates.js |
| openRates | 26101 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26135 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26145 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26146 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26155 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26166 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26176 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26220 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26241 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26253 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26266 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26279 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26280 | 28 | — | 0400-history-search-selection.js |
| selKey | 26313 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26314 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26338 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26363 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26371 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 26400 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26408 | 12 | — | 0400-history-search-selection.js |
| selMore | 26420 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26493 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26498 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26510 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26511 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26527 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26536 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26561 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26586 | 12 | — | 0410-memory-keys.js |
| memDecimal | 26600 | 7 | — | 0410-memory-keys.js |
| showMemory | 26607 | 9 | — | 0410-memory-keys.js |
| memOp | 26622 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26639 | 3 | — | 0410-memory-keys.js |
| memAdd | 26642 | 15 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26693 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26710 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26720 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26726 | 5 | — | 0420-what-is-new.js |
| closeNews | 26733 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26734 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26779 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26802 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26803 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26806 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26817 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26819 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26848 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26858 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26863 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26872 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26922 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26924 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 26940 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 26949 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 26958 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 26976 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 26998 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 27016 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 27025 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 27042 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 27045 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 27051 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 27060 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27070 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27081 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27105 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27126 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27127 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27141 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27147 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27153 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27168 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27272 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27279 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27307 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27313 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27322 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27329 | 4 | — | 0440-everyday-calculations.js |
| decOf | 27338 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27343 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27348 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27349 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27350 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27359 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27364 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27375 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27382 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27406 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27409 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27426 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27457 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27464 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27467 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27470 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27474 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27485 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27504 | 217 | — | 0440-everyday-calculations.js |
| showTable | 27723 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27741 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27743 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27751 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27754 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27763 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27770 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27777 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27805 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27806 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27810 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27822 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27836 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27898 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 27931 | 83 | — | 0440-everyday-calculations.js |
| splitExact | 28022 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 28035 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 28068 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 28131 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28133 | 30 | — | 0440-everyday-calculations.js |
| investLine | 28169 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28176 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28178 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28179 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28181 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28181 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 28182 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28184 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28186 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 28187 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28190 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28194 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28194 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28196 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28197 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28198 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28200 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28202 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 28215 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 28221 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28224 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28225 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28229 | 59 | — | 0445-everyday-calculations-2.js |
| buyLine | 28290 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28300 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28310 | 97 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28413 | 73 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28488 | 48 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28538 | 72 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28611 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 28651 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28656 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28662 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28720 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28727 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28729 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28749 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28750 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28751 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28753 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28756 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28757 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28803 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28818 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28822 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28828 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28834 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28880 | 1 | — | 0450-conversion.js |
| fuelFrom | 28881 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28884 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28903 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28905 | 5 | — | 0460-statistics-1.js |
| statNum | 28911 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28926 | 5 | — | 0460-statistics-1.js |
| statVal | 28935 | 4 | — | 0460-statistics-1.js |
| statPlain | 28947 | 3 | — | 0460-statistics-1.js |
| statTextTo | 28958 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 28970 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 28982 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 28995 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 29002 | 4 | — | 0460-statistics-1.js |
| statMedian | 29012 | 1 | — | 0460-statistics-1.js |
| statSum | 29016 | 5 | — | 0460-statistics-1.js |
| statOne | 29022 | 17 | — | 0460-statistics-1.js |
| allSame | 29042 | 1 | — | 0460-statistics-1.js |
| statLine | 29045 | 17 | — | 0460-statistics-1.js |
| statR2 | 29064 | 10 | — | 0460-statistics-1.js |
| statModels | 29075 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29194 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29204 | 14 | — | 0460-statistics-1.js |
| slipKey | 29246 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29248 | 155 | — | 0460-statistics-1.js |
| importDecode | 29418 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29435 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29456 | 7 | — | 0460-statistics-1.js |
| importParse | 29464 | 33 | — | 0460-statistics-1.js |
| importFailText | 29497 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29508 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29523 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29598 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29622 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29628 | 2 | — | 0460-statistics-1.js |
| noteWord | 29632 | 1 | — | 0460-statistics-1.js |
| noteUses | 29634 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29648 | 671 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30324 | 9 | — | 0460-statistics-1.js |
| DISTS | 30334 | 7 | — | 0460-statistics-1.js |
| distCheck | 30343 | 7 | — | 0460-statistics-1.js |
| distPdf | 30351 | 14 | — | 0460-statistics-1.js |
| distMoments | 30386 | 7 | — | 0470-statistics-2.js |
| distRange | 30393 | 8 | — | 0470-statistics-2.js |
| distExpr | 30407 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30424 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30467 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30495 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30511 | 8 | — | 0470-statistics-2.js |
| tickNum | 30519 | 1 | — | 0470-statistics-2.js |
| binStep | 30523 | 10 | — | 0470-statistics-2.js |
| statPoly | 30534 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30555 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30557 | 1 | — | 0470-statistics-2.js |
| statsNow | 30563 | 1 | — | 0470-statistics-2.js |
| statsWith | 30570 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30582 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30605 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30619 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31357 | 181 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31744 | 1 | — | 0480-tools-1.js |
| toolMatches | 31745 | 6 | — | 0480-tools-1.js |
| toolTexts | 31756 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31769 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31778 | 4 | — | 0480-tools-1.js |
| toolMoment | 31787 | 1 | — | 0480-tools-1.js |
| toolCopy | 31788 | 1 | — | 0480-tools-1.js |
| toolKeep | 31789 | 1 | — | 0480-tools-1.js |
| toolMemo | 31791 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31792 | 1 | — | 0480-tools-1.js |
| itApi | 31793 | 8 | — | 0480-tools-1.js |
| loadCAD | 31802 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31808 | 4 | — | 0480-tools-1.js |
| cadApi | 31812 | 12 | — | 0480-tools-1.js |
| openCAD | 31824 | 4 | — | 0480-tools-1.js |
| pickCad | 31830 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31855 | 8 | — | 0480-tools-1.js |
| cadArrived | 31863 | 26 | — | 0480-tools-1.js |
| loadAR | 31890 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31893 | 4 | — | 0480-tools-1.js |
| arApi | 31899 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31906 | 3 | — | 0480-tools-1.js |
| loadTech | 31912 | 4 | — | 0480-tools-1.js |
| jsonOf | 31916 | 1 | — | 0480-tools-1.js |
| techApi | 31917 | 23 | — | 0480-tools-1.js |
| openTech | 31940 | 3 | — | 0480-tools-1.js |
| addToolLine | 31945 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 31959 | 1 | — | 0480-tools-1.js |
| itKindOf | 31964 | 15 | — | 0480-tools-1.js |
| itWork | 31979 | 4 | — | 0480-tools-1.js |
| itPreview | 31984 | 8 | — | 0480-tools-1.js |
| itCommit | 31993 | 8 | — | 0480-tools-1.js |
| updateItBand | 32004 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 32020 | 3 | — | 0480-tools-1.js |
| useTool | 32023 | 11 | — | 0480-tools-1.js |
| toolRow | 32034 | 5 | — | 0480-tools-1.js |
| openTools | 32039 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32105 | 2 | — | 0480-tools-1.js |
| PV | 32108 | 23 | — | 0480-tools-1.js |
| PHYS | 32133 | 144 | — | 0480-tools-1.js |
| sigDigits | 32278 | 8 | — | 0480-tools-1.js |
| sigRound | 32288 | 13 | — | 0480-tools-1.js |
| unitShow | 32302 | 1 | — | 0480-tools-1.js |
| supNum | 32303 | 1 | — | 0480-tools-1.js |
| unitDim | 32306 | 8 | — | 0480-tools-1.js |
| physValue | 32316 | 14 | — | 0480-tools-1.js |
| physParse | 32331 | 6 | — | 0480-tools-1.js |
| physSolve | 32338 | 41 | — | 0480-tools-1.js |
| openPhysicsTool | 32379 | 193 | — | 0480-tools-1.js |
| PR_UNITS | 32580 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32581 | 1 | — | 0480-tools-1.js |
| prRng | 32584 | 5 | — | 0480-tools-1.js |
| prGcd | 32589 | 1 | — | 0480-tools-1.js |
| prQ | 32590 | 1 | — | 0480-tools-1.js |
| prQtext | 32591 | 1 | — | 0480-tools-1.js |
| prPoly | 32594 | 9 | — | 0480-tools-1.js |
| prMake | 32604 | 75 | — | 0480-tools-1.js |
| prSteps | 32680 | 1 | — | 0480-tools-1.js |
| prAsk | 32681 | 6 | — | 0480-tools-1.js |
| prAnswer | 32688 | 8 | — | 0480-tools-1.js |
| prParts | 32697 | 7 | — | 0480-tools-1.js |
| prJudge | 32705 | 23 | — | 0480-tools-1.js |
| prHint | 32729 | 11 | — | 0480-tools-1.js |
| prRedo | 32740 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32741 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32742 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32746 | 2 | — | 0480-tools-1.js |
| prIsIT | 32748 | 1 | — | 0480-tools-1.js |
| prSub | 32749 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32750 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32751 | 76 | — | 0480-tools-1.js |
| prAskIT | 32827 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32853 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32865 | 18 | — | 0480-tools-1.js |
| prHintIT | 32884 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32912 | 32 | — | 0480-tools-1.js |
| itGoName | 33060 | 6 | — | 0490-tools-2.js |
| itGo | 33066 | 4 | — | 0490-tools-2.js |
| itIndexInto | 33071 | 23 | — | 0490-tools-2.js |
| openITIndex | 33094 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33108 | 13 | — | 0490-tools-2.js |
| prPrint | 33121 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33131 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33241 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33325 | 1 | — | 0490-tools-2.js |
| cardOf | 33334 | 1 | — | 0490-tools-2.js |
| levelName | 33335 | 1 | — | 0490-tools-2.js |
| openLearn | 33336 | 30 | — | 0490-tools-2.js |
| cardGraph | 33367 | 34 | — | 0490-tools-2.js |
| cardExample | 33405 | 18 | — | 0490-tools-2.js |
| cardSection | 33423 | 1 | — | 0490-tools-2.js |
| symLearned | 33440 | 1 | — | 0490-tools-2.js |
| symDictInto | 33441 | 26 | — | 0490-tools-2.js |
| symExample | 33471 | 7 | — | 0490-tools-2.js |
| symSlider | 33479 | 25 | — | 0490-tools-2.js |
| openSymCard | 33505 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33532 | 33 | — | 0490-tools-2.js |
| openCard | 33566 | 34 | — | 0490-tools-2.js |
| autoArgs | 33601 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33611 | 27 | — | 0490-tools-2.js |
| keyWhere | 33642 | 8 | — | 0490-tools-2.js |
| howShown | 33650 | 1 | — | 0490-tools-2.js |
| howGo | 33651 | 1 | — | 0490-tools-2.js |
| howRow | 33652 | 9 | — | 0490-tools-2.js |
| cardForLine | 33662 | 24 | — | 0490-tools-2.js |
| cardKeys | 33687 | 1 | — | 0490-tools-2.js |
| cardHow | 33692 | 7 | — | 0490-tools-2.js |
| lsE | 33700 | 1 | — | 0490-tools-2.js |
| lsS | 33701 | 1 | — | 0490-tools-2.js |
| ownText | 33703 | 1 | — | 0490-tools-2.js |
| lessonFill | 33714 | 10 | — | 0490-tools-2.js |
| prHow | 33726 | 1 | — | 0490-tools-2.js |
| unitSheet | 33729 | 10 | — | 0490-tools-2.js |
| newestLine | 33742 | 1 | — | 0490-tools-2.js |
| openToolId | 33743 | 1 | — | 0490-tools-2.js |
| open3dTry | 33744 | 7 | — | 0490-tools-2.js |
| needLine | 33751 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33752 | 36 | — | 0490-tools-2.js |
| openAppCard | 33788 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33807 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33812 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33820 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33832 | 8 | — | 0500-lists.js |
| openLists | 33840 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33850 | 50 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33917 | 2 | — | 0510-result-actions.js |
| copyActs | 33919 | 1 | — | 0510-result-actions.js |
| valueSheet | 33920 | 6 | — | 0510-result-actions.js |
| resultSheet | 33934 | 11 | — | 0510-result-actions.js |
| shownToEngine | 33947 | 7 | — | 0510-result-actions.js |
| keepResult | 33961 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34134 | 205 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34339 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 34376 | 11 | — | 0520-settings.js |
| fitBar | 34393 | 8 | — | 0520-settings.js |
| fitEntry | 34411 | 12 | — | 0520-settings.js |
| setPrecisionNow | 34427 | 10 | — | 0520-settings.js |
| precisionSheet | 34438 | 14 | — | 0520-settings.js |
| cycle | 34452 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 34478 | 5 | — | 0530-about.js |
| shareApp | 34484 | 6 | — | 0530-about.js |
| sendFeedback | 34492 | 9 | — | 0530-about.js |
| openAbout | 34501 | 51 | — | 0530-about.js |
| loadLicenses | 34553 | 10 | — | 0530-about.js |
| openLicenses | 34563 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34593 | 1 | — | 0540-pro.js |
| proPrompt | 34599 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34636 | 5 | — | 0540-pro.js |
| openTerms | 34644 | 1 | — | 0540-pro.js |
| cautionLine | 34650 | 4 | — | 0540-pro.js |
| joinSentences | 34655 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34660 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34672 | 1 | — | 0540-pro.js |
| PRO_LINE | 34674 | 24 | — | 0540-pro.js |
| PRO_INFO | 34699 | 32 | — | 0540-pro.js |
| proFeatures | 34735 | 7 | — | 0540-pro.js |
| proIco | 34765 | 6 | — | 0540-pro.js |
| freeFeatures | 34772 | 6 | — | 0540-pro.js |
| openPro | 34778 | 7 | — | 0540-pro.js |
| proStrip | 34789 | 18 | — | 0540-pro.js |
| fillPro | 34807 | 78 | — | 0540-pro.js |
| buyPro | 34885 | 4 | — | 0540-pro.js |
| restorePro | 34889 | 5 | — | 0540-pro.js |
| proChanged | 34895 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34911 | 30 | — | 0550-export.js |
| plainNumber | 34946 | 4 | — | 0550-export.js |
| clearHistImport | 34958 | 4 | histImport | 0550-export.js |
| importHistory | 34962 | 6 | histImport | 0550-export.js |
| csvContext | 34983 | 6 | — | 0550-export.js |
| readContext | 34989 | 13 | — | 0550-export.js |
| mapSnapshot | 35002 | 1 | — | 0550-export.js |
| fitFormOk | 35007 | 1 | — | 0550-export.js |
| histArith | 35013 | 28 | — | 0550-export.js |
| histValueOk | 35041 | 1 | — | 0550-export.js |
| histDec | 35049 | 1 | — | 0550-export.js |
| histKindCell | 35057 | 1 | — | 0550-export.js |
| histValueCell | 35064 | 1 | — | 0550-export.js |
| histSolFits | 35067 | 9 | — | 0550-export.js |
| histValueFits | 35079 | 21 | — | 0550-export.js |
| histToolFromFile | 35104 | 15 | — | 0550-export.js |
| histKeyExpr | 35120 | 1 | — | 0550-export.js |
| histFromComma | 35122 | 7 | — | 0550-export.js |
| histFromFile | 35133 | 6 | — | 0550-export.js |
| histExprFromFile | 35142 | 4 | — | 0550-export.js |
| histMinute | 35148 | 1 | — | 0550-export.js |
| histFileSame | 35161 | 23 | — | 0550-export.js |
| histAnswerKey | 35187 | 6 | — | 0550-export.js |
| histSameLine | 35196 | 2 | — | 0550-export.js |
| renumberRead | 35202 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35217 | 6 | — | 0550-export.js |
| parseHistoryFile | 35224 | 91 | — | 0550-export.js |
| histCsvKey | 35340 | 1 | — | 0550-export.js |
| readHistoryFile | 35349 | 85 | histPinned | 0550-export.js |
| historyFileText | 35438 | 1 | — | 0550-export.js |
| exportHistory | 35441 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35472 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35477 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35485 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35495 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35501 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35510 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35528 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35558 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35581 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35588 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35623 | 7 | — | 0570-back-pause.js |
| resetKeys | 35634 | 5 | — | 0570-back-pause.js |
| resetSheet | 35639 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35664 | 12 | — | 0570-back-pause.js |
| undoReady | 35678 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35682 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35684 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35687 | 7 | — | 0570-back-pause.js |
| resetAll | 35694 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35724 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35733 | 23 | — | 0570-back-pause.js |
| defsOf | 35756 | 1 | — | 0570-back-pause.js |
| namesGone | 35758 | 10 | — | 0570-back-pause.js |
| putBackLater | 35771 | 7 | — | 0570-back-pause.js |
| lostSheet | 35780 | 10 | — | 0570-back-pause.js |
| resetUndo | 35790 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35851 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35860 | 4 | — | 0570-back-pause.js |
| plainObj | 35864 | 1 | — | 0570-back-pause.js |
| keptInner | 35866 | 1 | — | 0570-back-pause.js |
| nameOk | 35868 | 1 | — | 0570-back-pause.js |
| textOk | 35869 | 1 | — | 0570-back-pause.js |
| defVarOk | 35870 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35871 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35874 | 2 | — | 0570-back-pause.js |
| backupValue | 35877 | 57 | — | 0570-back-pause.js |
| backupCheck | 35937 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 35986 | 4 | — | 0570-back-pause.js |
| utf8Size | 36011 | 10 | — | 0570-back-pause.js |
| megabytes | 36021 | 1 | — | 0570-back-pause.js |
| groupedInt | 36022 | 1 | — | 0570-back-pause.js |
| backupOver | 36024 | 35 | — | 0570-back-pause.js |
| backupData | 36060 | 24 | — | 0570-back-pause.js |
| backupExport | 36084 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36121 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36135 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36153 | 13 | — | 0570-back-pause.js |
| backupArrived | 36167 | 7 | — | 0570-back-pause.js |
| backupSheet | 36175 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36205 | 1 | — | 0570-back-pause.js |
| defineEach | 36207 | 12 | — | 0570-back-pause.js |
| backupApply | 36219 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 36270 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36271 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36304 | 3 | — | 0580-boot.js |
| activeSkin | 36307 | 1 | — | 0580-boot.js |
| skinFace | 36309 | 6 | — | 0580-boot.js |
| openSettingAt | 36316 | 8 | — | 0580-boot.js |
| openThemes | 36325 | 5 | — | 0580-boot.js |
| closeSkinTip | 36335 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36336 | 21 | skinTip | 0580-boot.js |
| tellBars | 36360 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36370 | 7 | — | 0580-boot.js |
| addKeyHint | 36378 | 4 | — | 0580-boot.js |
| syncKeyHints | 36382 | 6 | — | 0580-boot.js |
| fitKeyHints | 36390 | 13 | — | 0580-boot.js |
| applyTheme | 36404 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36435 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36459 | 20 | — | 0580-boot.js |
| chooseLanguage | 36482 | 5 | — | 0580-boot.js |
| langAutoLabel | 36488 | 5 | — | 0580-boot.js |
| langAutoNote | 36493 | 1 | — | 0580-boot.js |
| setLanguage | 36494 | 25 | — | 0580-boot.js |
| boot | 36543 | 28 | — | 0580-boot.js |
| startupMark | 36576 | 8 | — | 0580-boot.js |
| startEngine | 36584 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
