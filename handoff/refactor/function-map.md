# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,711、ページの関数の一番上の関数 1,608、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22859 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30689 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29718 | 671 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24246 | 527 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5158 | 254 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 22603 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 25682 | 219 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 27574 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSettings | 34204 | 205 | settings | 0520-settings.js |
| openPlot | 13498 | 204 | sliders (1.15.0) | 0190-sliders.js |
| curveSolidShape | 16413 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 24898 | 197 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 21689 | 195 | 3D plot | 0310-3d-plot-3.js |
| openPhysicsTool | 32449 | 193 | tools | 0480-tools-1.js |
| openWhole | 8938 | 186 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 19007 | 183 | 3D plot | 0290-3d-plot-1.js |
| openConverter | 31427 | 181 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| surfacePaint | 20682 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19773 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16636 | 162 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21481 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 29318 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| applyHistEdit | 11243 | 153 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| openDefs | 25999 | 147 | user definitions | 0380-user-definitions.js |
| PHYS | 32203 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 17199 | 143 | volume (3D graph) | 0260-volume.js |
| buildRevolution | 16158 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 15911 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14197 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 21155 | 133 | 3D plot | 0300-3d-plot-2.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11405 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1690 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2681 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27808 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1564 | 12 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10668 | 35 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1697 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2187 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2422 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26173 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8068 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2646 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26301 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29591 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1694 | 46 | 2 | keepLine, releaseKept |
| histSel | 1672 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1699 | 7 | 2 | liveCell, liveCellOff |
| page | 1981 | 7 | 2 | setPage, settingsChanged |
| sugData | 12321 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 36339 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1672 | 4 | 2 | closeNews, showNews |
| memory | 1674 | 4 | 2 | memAdd, memOp |
| fromBand | 1700 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 541 | 3 | 2 | ansAgain, ansBack |
| committing | 5135 | 3 | 2 | commit, commitWork |
| stopping | 5135 | 3 | 2 | commit, commitWork |
| skinTip | 36404 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1672 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1699 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1770 | 2 | 2 | autoFold, foldKeys |
| refitT | 759 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 840 | 1 | 2 | openSettings, saveSettings |
| livePending | 1698 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5135 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11778 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12321 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 35025 | 1 | 2 | clearHistImport, importHistory |
| S | 808 | 81 | 1 | openSettings |
| NF | 879 | 45 | 1 | applyNumFmt |
| commaMode | 879 | 35 | 1 | applyNumFmt |
| engineReady | 3241 | 11 | 1 | startEngine |
| ansNos | 1581 | 8 | 1 | setAnsNos |
| PRO | 1130 | 6 | 1 | proChanged |
| keysFolded | 2231 | 6 | 1 | foldKeys |
| dualKeys | 2187 | 5 | 1 | applyDualKeys |
| histTouching | 1713 | 4 | 1 | histTouchEnd |
| rpnKeys | 2140 | 4 | 1 | buildKeypad |
| digitsSeen | 27018 | 4 | 1 | digitsMark |
| histReveal | 1703 | 3 | 1 | revealHistLine |
| pinch | 1830 | 3 | 1 | bindPinch |
| engineName | 34538 | 3 | 1 | startEngine |
| toastTimer | 347 | 2 | 1 | toast |
| ansFromPage | 551 | 2 | 1 | setAnsFromPage |
| liveRes | 1698 | 2 | 1 | showPreview |
| progEl | 2359 | 2 | 1 | progBand |
| previewTimer | 3241 | 2 | 1 | exprChanged |
| busyTimer | 5135 | 2 | 1 | commitWork |
| flashTimer | 5433 | 2 | 1 | flashRecorded |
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
| rpnClean | 2386 | 9 | — | 0080-elements-1.js |
| rpnItem | 2396 | 8 | — | 0080-elements-1.js |
| rpnLine | 2405 | 1 | — | 0080-elements-1.js |
| rpnFill | 2407 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2414 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2421 | 1 | — | 0080-elements-1.js |
| rpnSave | 2423 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2424 | 1 | — | 0080-elements-1.js |
| rpnKey | 2428 | 7 | — | 0080-elements-1.js |
| rpnArg | 2438 | 14 | — | 0080-elements-1.js |
| rpnWork | 2455 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2465 | 1 | — | 0080-elements-1.js |
| rpnTake | 2466 | 15 | — | 0080-elements-1.js |
| rpnOp | 2481 | 25 | rpnBusy | 0080-elements-1.js |
| rpnEnter | 2506 | 11 | rpnBusy | 0080-elements-1.js |
| rpnSwap | 2517 | 11 | rpnBusy | 0080-elements-1.js |
| rpnDrop | 2528 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2534 | 7 | — | 0080-elements-1.js |
| rpnShown | 2545 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2558 | 29 | rpnEl | 0080-elements-1.js |
| openProgKeys | 2589 | 6 | — | 0080-elements-1.js |
| progRefresh | 2596 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2601 | 37 | — | 0080-elements-1.js |
| offerUndo | 2647 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2652 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2670 | 8 | — | 0080-elements-1.js |
| tgt | 2682 | 1 | — | 0080-elements-1.js |
| targetChanged | 2683 | 1 | — | 0080-elements-1.js |
| boxSelected | 2685 | 1 | — | 0080-elements-1.js |
| insert | 2686 | 32 | — | 0080-elements-1.js |
| naturalKey | 2723 | 17 | — | 0080-elements-1.js |
| naturalMove | 2742 | 11 | — | 0080-elements-1.js |
| mlOn | 2760 | 1 | — | 0080-elements-1.js |
| mlSetup | 2771 | 29 | — | 0080-elements-1.js |
| mlTakeFocus | 2800 | 1 | — | 0080-elements-1.js |
| mlFromField | 2803 | 12 | — | 0080-elements-1.js |
| mlChanged | 2816 | 12 | — | 0080-elements-1.js |
| mlWords | 2829 | 5 | — | 0080-elements-1.js |
| mlTeX | 2839 | 15 | — | 0080-elements-1.js |
| mlInsert | 2855 | 11 | — | 0080-elements-1.js |
| mlAction | 2867 | 9 | — | 0080-elements-1.js |
| action | 2876 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 2966 | 12 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3084 | 14 | — | 0080-elements-1.js |
| autosize | 3098 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3120 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3127 | 15 | — | 0080-elements-1.js |
| revealX | 3142 | 15 | — | 0080-elements-1.js |
| focusExpr | 3157 | 10 | — | 0080-elements-1.js |
| fitKeyTabs | 3175 | 20 | — | 0085-key-tabs-fit.js |
| normalizeJa | 3208 | 7 | — | 0090-elements-2.js |
| normalizeExpr | 3224 | 7 | — | 0090-elements-2.js |
| normalizeField | 3231 | 7 | — | 0090-elements-2.js |
| noteField | 3248 | 9 | — | 0090-elements-2.js |
| stepField | 3257 | 13 | — | 0090-elements-2.js |
| syncTyping | 3272 | 1 | — | 0090-elements-2.js |
| exprChanged | 3273 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3294 | 1 | — | 0090-elements-2.js |
| asRead | 3295 | 1 | — | 0090-elements-2.js |
| treeProblem | 3297 | 16 | — | 0090-elements-2.js |
| isOpen | 3314 | 1 | — | 0090-elements-2.js |
| updateMathView | 3318 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 3348 | 8 | — | 0090-elements-2.js |
| mathMarks | 3359 | 9 | — | 0090-elements-2.js |
| naturalSource | 3371 | 8 | — | 0090-elements-2.js |
| revealAt | 3379 | 10 | — | 0090-elements-2.js |
| revealIn | 3390 | 5 | — | 0090-elements-2.js |
| inputNotes | 3427 | 74 | — | 0090-elements-2.js |
| withNotes | 3503 | 10 | — | 0090-elements-2.js |
| previewFor | 3515 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3540 | 9 | — | 0090-elements-2.js |
| previewRefs | 3552 | 9 | — | 0090-elements-2.js |
| runPreview | 3561 | 31 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3598 | 16 | — | 0090-elements-2.js |
| shownText | 3615 | 6 | — | 0090-elements-2.js |
| displayResult | 3621 | 6 | — | 0090-elements-2.js |
| copyResultText | 3629 | 5 | — | 0090-elements-2.js |
| latexOf | 3637 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3671 | 20 | — | 0090-elements-2.js |
| ungroupText | 3693 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3699 | 4 | — | 0090-elements-2.js |
| resultText | 3703 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3714 | 40 | — | 0090-elements-2.js |
| supText | 3767 | 1 | — | 0090-elements-2.js |
| topApprox | 3769 | 13 | — | 0090-elements-2.js |
| resultLines | 3783 | 7 | — | 0090-elements-2.js |
| hasUnits | 3791 | 1 | — | 0090-elements-2.js |
| noEndZeros | 3797 | 7 | — | 0090-elements-2.js |
| numberNodes | 3807 | 41 | — | 0090-elements-2.js |
| plainInto | 3849 | 14 | — | 0090-elements-2.js |
| groupText | 3869 | 14 | — | 0090-elements-2.js |
| mathWords | 3887 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 3951 | 8 | — | 0090-elements-2.js |
| mjRedraw | 3982 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4019 | 7 | — | 0090-elements-2.js |
| showResult | 4026 | 20 | — | 0090-elements-2.js |
| showReply | 4046 | 1 | — | 0090-elements-2.js |
| fitLines | 4049 | 27 | — | 0090-elements-2.js |
| isMathWord | 4079 | 1 | — | 0090-elements-2.js |
| mathResult | 4082 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4222 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4223 | 6 | — | 0090-elements-2.js |
| localMessage | 4229 | 13 | — | 0090-elements-2.js |
| sayable | 4250 | 1 | — | 0090-elements-2.js |
| POLE | 4251 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4252 | 1 | — | 0090-elements-2.js |
| typedCall | 4254 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4258 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4269 | 1 | — | 0100-giac-1.js |
| casKind | 4273 | 4 | — | 0100-giac-1.js |
| lateReply | 4277 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4279 | 8 | — | 0100-giac-1.js |
| typedDecimal | 4290 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4291 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4301 | 7 | — | 0100-giac-1.js |
| casHint | 4309 | 13 | — | 0100-giac-1.js |
| casLoad | 4325 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4329 | 9 | — | 0100-giac-1.js |
| casFailText | 4340 | 1 | — | 0100-giac-1.js |
| casPlain | 4347 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4348 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4353 | 6 | — | 0100-giac-1.js |
| casSame | 4361 | 5 | — | 0100-giac-1.js |
| casNum | 4382 | 7 | — | 0100-giac-1.js |
| casClose | 4391 | 4 | — | 0100-giac-1.js |
| ckVerdict | 4395 | 1 | — | 0100-giac-1.js |
| listOf | 4396 | 1 | — | 0100-giac-1.js |
| casCheck | 4397 | 106 | — | 0100-giac-1.js |
| casBoolNum | 4504 | 4 | — | 0100-giac-1.js |
| casDefinite | 4513 | 46 | — | 0100-giac-1.js |
| casPoleFail | 4565 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4595 | 21 | — | 0100-giac-1.js |
| topSplit | 4617 | 9 | — | 0100-giac-1.js |
| casAngled | 4631 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4637 | 12 | — | 0100-giac-1.js |
| casSigned | 4652 | 9 | — | 0100-giac-1.js |
| casTry | 4661 | 132 | casUsed | 0100-giac-1.js |
| withGiac | 4798 | 19 | — | 0100-giac-1.js |
| undoneMessage | 4819 | 57 | — | 0100-giac-1.js |
| whyNone | 4877 | 6 | — | 0100-giac-1.js |
| topArgs | 4884 | 10 | — | 0100-giac-1.js |
| orderNote | 4898 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 4901 | 1 | — | 0100-giac-1.js |
| engineForm | 4902 | 1 | — | 0100-giac-1.js |
| exactAgain | 4913 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4924 | 32 | — | 0100-giac-1.js |
| QUANTITY | 4962 | 15 | — | 0100-giac-1.js |
| quantityName | 4977 | 1 | — | 0100-giac-1.js |
| dimText | 4979 | 12 | — | 0100-giac-1.js |
| mismatchNote | 4991 | 4 | — | 0100-giac-1.js |
| showUnitLine | 4996 | 25 | — | 0100-giac-1.js |
| showPreview | 5029 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5041 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5042 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5043 | 36 | — | 0100-giac-1.js |
| inchHint | 5082 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 5093 | 1 | — | 0100-giac-1.js |
| symbolNote | 5096 | 20 | — | 0100-giac-1.js |
| inchNote | 5116 | 11 | — | 0100-giac-1.js |
| cutMessage | 5128 | 6 | — | 0100-giac-1.js |
| commit | 5146 | 12 | committing, stopping | 0100-giac-1.js |
| commitWork | 5158 | 254 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5427 | 1 | — | 0100-giac-1.js |
| keptStale | 5428 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5430 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5434 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5441 | 40 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5485 | 19 | — | 0100-giac-1.js |
| releaseKept | 5506 | 31 | kept | 0100-giac-1.js |
| keptCut | 5543 | 47 | — | 0100-giac-1.js |
| keptStillNewest | 5591 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5615 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5625 | 16 | — | 0100-giac-1.js |
| definitionMade | 5641 | 30 | — | 0100-giac-1.js |
| setInput | 5671 | 9 | — | 0100-giac-1.js |
| hasAns | 5686 | 1 | — | 0110-giac-2.js |
| ansResolved | 5687 | 13 | — | 0110-giac-2.js |
| ansAgain | 5705 | 22 | ansLater | 0110-giac-2.js |
| nativeFailed | 5729 | 7 | — | 0110-giac-2.js |
| announce | 5761 | 7 | — | 0110-giac-2.js |
| formBoxes | 5794 | 1 | — | 0110-giac-2.js |
| cfRow | 5796 | 1 | — | 0110-giac-2.js |
| cfCol | 5797 | 1 | — | 0110-giac-2.js |
| cfOp | 5798 | 1 | — | 0110-giac-2.js |
| cfBig | 5799 | 1 | — | 0110-giac-2.js |
| cfT | 5800 | 1 | — | 0110-giac-2.js |
| cfLbl | 5801 | 1 | — | 0110-giac-2.js |
| textWidth | 5901 | 1 | — | 0110-giac-2.js |
| cfTeX | 5903 | 1 | — | 0110-giac-2.js |
| renderTeX | 5904 | 4 | — | 0110-giac-2.js |
| scanBox | 5912 | 11 | — | 0110-giac-2.js |
| boxText | 5924 | 5 | — | 0110-giac-2.js |
| isName | 5929 | 1 | — | 0110-giac-2.js |
| asUnknown | 5932 | 5 | — | 0110-giac-2.js |
| formUnknown | 5940 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5942 | 9 | — | 0110-giac-2.js |
| formVar | 5952 | 5 | — | 0110-giac-2.js |
| formValue | 5957 | 10 | — | 0110-giac-2.js |
| eqNames | 5968 | 4 | — | 0110-giac-2.js |
| countEq | 5972 | 1 | — | 0110-giac-2.js |
| formProblems | 5974 | 36 | — | 0110-giac-2.js |
| formMissing | 6011 | 9 | — | 0110-giac-2.js |
| openForm | 6021 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6144 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6206 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6230 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6280 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6284 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6319 | 7 | — | 0110-giac-2.js |
| showCellPos | 6326 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6331 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6359 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6369 | 1 | — | 0110-giac-2.js |
| buildEquations | 6370 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6404 | 2 | — | 0110-giac-2.js |
| removeEquation | 6406 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6417 | 6 | — | 0110-giac-2.js |
| eqSide | 6424 | 5 | — | 0110-giac-2.js |
| solveExpr | 6429 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6443 | 4 | — | 0110-giac-2.js |
| closeForm | 6447 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6459 | 4 | — | 0110-giac-2.js |
| focusBox | 6466 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6475 | 11 | — | 0110-giac-2.js |
| formEnter | 6489 | 17 | — | 0110-giac-2.js |
| formChanged | 6506 | 68 | — | 0110-giac-2.js |
| revealResult | 6578 | 14 | — | 0110-giac-2.js |
| formInsert | 6593 | 17 | — | 0110-giac-2.js |
| formCalculate | 6610 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6643 | 8 | — | 0110-giac-2.js |
| formRestore | 6651 | 8 | — | 0110-giac-2.js |
| formRemember | 6660 | 19 | — | 0110-giac-2.js |
| keepDraft | 6682 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6687 | 5 | — | 0110-giac-2.js |
| formStep | 6693 | 14 | — | 0110-giac-2.js |
| formClear | 6707 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6718 | 23 | — | 0110-giac-2.js |
| matrixCells | 6742 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6752 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6765 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6782 | 11 | — | 0110-giac-2.js |
| pasteValue | 6795 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6803 | 10 | — | 0110-giac-2.js |
| pastedValues | 6814 | 12 | — | 0110-giac-2.js |
| pasteText | 6828 | 6 | — | 0110-giac-2.js |
| pasteChoice | 6834 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6901 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6910 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 6939 | 27 | — | 0110-giac-2.js |
| parseBlock | 6966 | 17 | — | 0110-giac-2.js |
| formPaste | 6983 | 42 | — | 0110-giac-2.js |
| splitTop | 7027 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7038 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7081 | 9 | — | 0110-giac-2.js |
| hasX | 7096 | 1 | — | 0110-giac-2.js |
| r6 | 7097 | 1 | — | 0110-giac-2.js |
| eqVars | 7098 | 4 | — | 0110-giac-2.js |
| formGraphable | 7102 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7122 | 12 | — | 0110-giac-2.js |
| around | 7134 | 1 | — | 0110-giac-2.js |
| pairText | 7135 | 1 | — | 0110-giac-2.js |
| formGraph | 7136 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7220 | 11 | — | 0120-giac-3.js |
| plotSystem | 7232 | 15 | — | 0120-giac-3.js |
| matrixRows | 7258 | 15 | — | 0120-giac-3.js |
| graphRoute | 7273 | 32 | — | 0120-giac-3.js |
| graphOf | 7305 | 23 | — | 0120-giac-3.js |
| graphLabel | 7329 | 2 | — | 0120-giac-3.js |
| plottable | 7336 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7345 | 1 | — | 0120-giac-3.js |
| beforeClose | 7347 | 4 | — | 0120-giac-3.js |
| selectBox | 7353 | 17 | — | 0120-giac-3.js |
| firstPart | 7372 | 5 | — | 0120-giac-3.js |
| referenceParts | 7390 | 1 | — | 0120-giac-3.js |
| referenceText | 7391 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7392 | 1 | — | 0120-giac-3.js |
| lineRefs | 7394 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7395 | 20 | — | 0120-giac-3.js |
| expandHistRefs | 7417 | 16 | — | 0120-giac-3.js |
| rowValue | 7463 | 7 | — | 0120-giac-3.js |
| insertText | 7473 | 8 | — | 0120-giac-3.js |
| wrapValue | 7481 | 12 | — | 0120-giac-3.js |
| shownRoundNote | 7495 | 7 | — | 0120-giac-3.js |
| roundHowText | 7503 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7509 | 20 | — | 0120-giac-3.js |
| approxDecimal | 7534 | 4 | — | 0120-giac-3.js |
| wideDec | 7541 | 1 | — | 0120-giac-3.js |
| withZeros | 7543 | 5 | — | 0120-giac-3.js |
| sureZeros | 7549 | 11 | — | 0120-giac-3.js |
| halfUlp | 7561 | 6 | — | 0120-giac-3.js |
| keptValue | 7574 | 7 | — | 0120-giac-3.js |
| applyUnc | 7583 | 12 | — | 0120-giac-3.js |
| settlePM | 7599 | 1 | — | 0120-giac-3.js |
| settleUnc | 7604 | 22 | — | 0120-giac-3.js |
| pmRight | 7643 | 1 | — | 0120-giac-3.js |
| lossKind | 7644 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7659 | 1 | — | 0120-giac-3.js |
| lossFound | 7662 | 18 | — | 0120-giac-3.js |
| settleLoss | 7682 | 31 | — | 0120-giac-3.js |
| lossPreview | 7715 | 6 | — | 0120-giac-3.js |
| decParts | 7723 | 6 | — | 0120-giac-3.js |
| sigDigits | 7730 | 1 | — | 0120-giac-3.js |
| roundSig | 7732 | 12 | — | 0120-giac-3.js |
| decAgree | 7745 | 7 | — | 0120-giac-3.js |
| curPrecision | 7753 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7757 | 1 | — | 0120-giac-3.js |
| ansBack | 7773 | 10 | ansLater | 0120-giac-3.js |
| isSure | 7791 | 1 | — | 0120-giac-3.js |
| bigGet | 7797 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7800 | 1 | — | 0120-giac-3.js |
| bigTried | 7801 | 1 | — | 0120-giac-3.js |
| hpGet | 7802 | 1 | — | 0120-giac-3.js |
| selUnc | 7806 | 5 | — | 0120-giac-3.js |
| lineUsable | 7812 | 1 | — | 0120-giac-3.js |
| bigDecimal | 7814 | 3 | — | 0120-giac-3.js |
| shownDecimal | 7818 | 5 | — | 0120-giac-3.js |
| refApprox | 7824 | 12 | — | 0120-giac-3.js |
| refineRefs | 7840 | 31 | — | 0120-giac-3.js |
| askExact | 7877 | 7 | — | 0120-giac-3.js |
| sameAsShown | 7885 | 10 | — | 0120-giac-3.js |
| knowSure | 7897 | 26 | — | 0120-giac-3.js |
| sureRefs | 7924 | 1 | — | 0120-giac-3.js |
| lineAgain | 7930 | 1 | — | 0120-giac-3.js |
| ungrouped | 7931 | 1 | — | 0120-giac-3.js |
| bigExact | 7932 | 29 | — | 0120-giac-3.js |
| endsWithValue | 7974 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7986 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7992 | 4 | — | 0120-giac-3.js |
| insertResult | 7997 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 8035 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8044 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8046 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8052 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8053 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8061 | 1 | — | 0120-giac-3.js |
| renderHistory | 8069 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8108 | 4 | — | 0120-giac-3.js |
| drawOlder | 8112 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8127 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8131 | 12 | — | 0120-giac-3.js |
| historyItem | 8144 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8207 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8233 | 16 | — | 0120-giac-3.js |
| oneItems | 8255 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8256 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8257 | 11 | — | 0120-giac-3.js |
| oneLines | 8268 | 14 | — | 0120-giac-3.js |
| edgeFade | 8284 | 6 | — | 0120-giac-3.js |
| fadeSel | 8294 | 1 | — | 0120-giac-3.js |
| fadesIn | 8295 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8308 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8317 | 22 | — | 0120-giac-3.js |
| placeNumbers | 8343 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8394 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8395 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8403 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8437 | 92 | — | 0120-giac-3.js |
| functionOfX | 8532 | 8 | — | 0120-giac-3.js |
| outerParens | 8541 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8560 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8619 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8629 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8639 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8652 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8656 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 8668 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8670 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8683 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8686 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8706 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8712 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8713 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8720 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 8750 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 8751 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8755 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8773 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8891 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8938 | 186 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9124 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9186 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9218 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9239 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 10353 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10367 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10370 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 10376 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10377 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10394 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10398 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10399 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10411 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10421 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10483 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10523 | 128 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10652 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10694 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10701 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10702 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 10714 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10715 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10716 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10717 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10723 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10749 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10757 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10823 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10865 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10874 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10883 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10892 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10902 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10916 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10932 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10937 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10949 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10950 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10952 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 10955 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 10961 | 8 | — | 0150-a-line-of-the.js |
| mayHide | 10973 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 10974 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 10976 | 6 | — | 0150-a-line-of-the.js |
| refsAt | 10985 | 1 | — | 0150-a-line-of-the.js |
| ansGone | 11000 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11011 | 1 | — | 0150-a-line-of-the.js |
| withAns | 11012 | 13 | — | 0150-a-line-of-the.js |
| editRefs | 11029 | 12 | — | 0150-a-line-of-the.js |
| ownAns | 11045 | 11 | — | 0150-a-line-of-the.js |
| memValue | 11060 | 7 | — | 0150-a-line-of-the.js |
| snapEntry | 11074 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11075 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11077 | 41 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11123 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11141 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11149 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11170 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11171 | 11 | — | 0150-a-line-of-the.js |
| redrawEntries | 11182 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 11195 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11229 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11243 | 153 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11397 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11406 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11424 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11433 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11454 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11460 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11481 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11487 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11497 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11512 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11544 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11549 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11588 | 15 | undoText | 0150-a-line-of-the.js |
| layers | 11617 | 17 | — | 0150-a-line-of-the.js |
| panel | 11636 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 11681 | 66 | — | 0150-a-line-of-the.js |
| fitTitle | 11750 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11758 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11779 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11784 | 14 | — | 0160-examples.js |
| runStarter | 11798 | 6 | nextOpts | 0160-examples.js |
| inRadians | 11808 | 1 | — | 0160-examples.js |
| useExample | 11950 | 5 | — | 0160-examples.js |
| openExamples | 11955 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11989 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 12024 | 7 | — | 0170-catalogs.js |
| catName | 12068 | 1 | — | 0170-catalogs.js |
| openCatalog | 12187 | 73 | — | 0170-catalogs.js |
| catalogRow | 12260 | 32 | — | 0170-catalogs.js |
| functionTemplate | 12294 | 11 | — | 0170-catalogs.js |
| useItem | 12305 | 5 | — | 0170-catalogs.js |
| unitText | 12347 | 5 | — | 0170-catalogs.js |
| loadSugData | 12352 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12359 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12387 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12403 | 15 | — | 0170-catalogs.js |
| unitsIn | 12420 | 14 | — | 0170-catalogs.js |
| unitNote | 12434 | 1 | — | 0170-catalogs.js |
| conversionChips | 12469 | 13 | — | 0170-catalogs.js |
| nameChips | 12484 | 40 | — | 0170-catalogs.js |
| unitCategory | 12525 | 4 | — | 0170-catalogs.js |
| showSuggest | 12529 | 11 | — | 0170-catalogs.js |
| applySuggest | 12541 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12562 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12604 | 62 | — | 0170-catalogs.js |
| argContext | 12671 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12689 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12725 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12753 | 1 | — | 0180-plot.js |
| topParts | 12755 | 12 | — | 0180-plot.js |
| topEquals | 12768 | 9 | — | 0180-plot.js |
| lineItems | 12780 | 28 | — | 0180-plot.js |
| equal2dKey | 12812 | 1 | — | 0180-plot.js |
| equal2dFor | 12813 | 9 | — | 0180-plot.js |
| plotItems | 12822 | 7 | — | 0180-plot.js |
| itemDefines | 12832 | 1 | — | 0180-plot.js |
| boxKind | 12846 | 1 | — | 0180-plot.js |
| tRange | 12848 | 1 | — | 0180-plot.js |
| sampleCurve | 12850 | 27 | — | 0180-plot.js |
| marchCells | 12879 | 48 | — | 0180-plot.js |
| gridAxis | 12927 | 1 | — | 0180-plot.js |
| computeImplicit | 12929 | 50 | — | 0180-plot.js |
| implicitWindow | 12980 | 8 | — | 0180-plot.js |
| shownExpr | 12991 | 1 | — | 0180-plot.js |
| setItems | 12992 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 13032 | 1 | — | 0190-sliders.js |
| sliderLetters | 13034 | 10 | — | 0190-sliders.js |
| withSliders | 13045 | 7 | — | 0190-sliders.js |
| sliderOf | 13055 | 9 | — | 0190-sliders.js |
| sliderSet | 13064 | 5 | — | 0190-sliders.js |
| sliderValues | 13069 | 5 | — | 0190-sliders.js |
| sliderShown | 13074 | 1 | — | 0190-sliders.js |
| sliderBox | 13077 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13205 | 22 | — | 0190-sliders.js |
| sliderGif | 13229 | 39 | — | 0190-sliders.js |
| frameWithBand | 13269 | 12 | — | 0190-sliders.js |
| closedCurve | 13283 | 6 | — | 0190-sliders.js |
| selfCrossings | 13295 | 35 | — | 0190-sliders.js |
| crossesItself | 13330 | 38 | — | 0190-sliders.js |
| overlapShare | 13371 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13407 | 1 | — | 0190-sliders.js |
| curveValue | 13408 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13424 | 23 | — | 0190-sliders.js |
| computeCurves | 13447 | 12 | — | 0190-sliders.js |
| curvesBox | 13460 | 8 | — | 0190-sliders.js |
| drawCurves | 13468 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13488 | 10 | — | 0190-sliders.js |
| openPlot | 13498 | 204 | — | 0190-sliders.js |
| openPlotWith | 13710 | 30 | — | 0190-sliders.js |
| askEngine | 13745 | 4 | — | 0190-sliders.js |
| askNumber | 13754 | 4 | — | 0190-sliders.js |
| askText | 13760 | 1 | — | 0190-sliders.js |
| withoutC | 13764 | 8 | — | 0190-sliders.js |
| applyPending | 13773 | 45 | — | 0190-sliders.js |
| compute | 13818 | 98 | — | 0190-sliders.js |
| autoView | 13916 | 50 | — | 0190-sliders.js |
| ctlRoom | 13967 | 4 | — | 0190-sliders.js |
| withoutRoom | 13972 | 5 | — | 0190-sliders.js |
| gifRoom | 13978 | 5 | — | 0190-sliders.js |
| niceStep | 13983 | 6 | — | 0190-sliders.js |
| engineNum | 13990 | 3 | — | 0190-sliders.js |
| fmt | 13994 | 7 | — | 0190-sliders.js |
| gridValues | 14003 | 8 | — | 0190-sliders.js |
| viewOk | 14012 | 4 | — | 0190-sliders.js |
| draw | 14016 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14127 | 27 | — | 0190-sliders.js |
| shortValue | 14156 | 10 | — | 0190-sliders.js |
| zoom | 14166 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14197 | 134 | — | 0190-sliders.js |
| showPoint | 14331 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14357 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14405 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14406 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14411 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14427 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14431 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14432 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14447 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14476 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14486 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14507 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14559 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14563 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14564 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14566 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14570 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14581 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14592 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14602 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14628 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14644 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14665 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14672 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14679 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14698 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14716 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14718 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14731 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14758 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14760 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14765 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14778 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14786 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14788 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14808 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14831 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14837 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 14844 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14863 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 14894 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14906 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 14919 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 14921 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 14926 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 14932 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14933 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14935 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14936 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14943 | 8 | — | 0220-only-where-the-functions.js |
| curveLength | 14954 | 25 | — | 0220-only-where-the-functions.js |
| computeLength | 14982 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 15050 | 62 | — | 0230-area.js |
| syncAreaBox | 15113 | 8 | — | 0230-area.js |
| setAreaOpen | 15123 | 11 | — | 0230-area.js |
| revToggled | 15136 | 11 | — | 0230-area.js |
| revFailed | 15155 | 6 | — | 0230-area.js |
| revLit | 15161 | 1 | — | 0230-area.js |
| revTo3d | 15162 | 25 | — | 0230-area.js |
| revHint | 15189 | 13 | — | 0230-area.js |
| revReady | 15204 | 7 | — | 0230-area.js |
| buildShapes | 15215 | 27 | — | 0230-area.js |
| buildShapes2d | 15242 | 1 | — | 0230-area.js |
| drawShape2d | 15245 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 15257 | 23 | — | 0230-area.js |
| areaG | 15280 | 1 | — | 0230-area.js |
| areaTyped | 15284 | 1 | — | 0230-area.js |
| areaPairChanged | 15285 | 69 | — | 0230-area.js |
| areaEdgeMoved | 15357 | 16 | — | 0230-area.js |
| findCrossings | 15377 | 35 | — | 0230-area.js |
| crossingsOver | 15415 | 12 | — | 0230-area.js |
| niceNumber | 15429 | 14 | — | 0230-area.js |
| short | 15443 | 1 | — | 0230-area.js |
| numberPart | 15445 | 4 | — | 0230-area.js |
| splitRoots | 15450 | 8 | — | 0230-area.js |
| computeArea | 15461 | 11 | — | 0230-area.js |
| areaKey | 15473 | 4 | — | 0230-area.js |
| showAreaMode | 15477 | 7 | — | 0230-area.js |
| setAreaMode | 15484 | 11 | — | 0230-area.js |
| revealArea | 15496 | 9 | — | 0230-area.js |
| computeAreaOnly | 15506 | 75 | — | 0230-area.js |
| seriesY | 15583 | 11 | — | 0230-area.js |
| drawArea | 15594 | 88 | — | 0230-area.js |
| fmtK | 15683 | 5 | — | 0230-area.js |
| revState | 15689 | 4 | — | 0230-area.js |
| revUndoable | 15693 | 12 | — | 0230-area.js |
| revRestore | 15705 | 7 | — | 0230-area.js |
| revOpen | 15713 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15732 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15733 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15735 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15740 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15752 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15755 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 15770 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15804 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15811 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15819 | 20 | — | 0240-solids-of-revolution.js |
| revConst | 15840 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15850 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15854 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15909 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15911 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 16049 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 16076 | 79 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16158 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 16302 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16334 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16347 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16363 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16364 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16366 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16378 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16391 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16398 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16402 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16413 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16619 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16636 | 162 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16801 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16819 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16822 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16846 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16866 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16873 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16898 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16911 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16977 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 17090 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17125 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17138 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17168 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17190 | 1 | — | 0260-volume.js |
| shapeTo3d | 17192 | 7 | — | 0260-volume.js |
| buildVolume3d | 17199 | 143 | — | 0260-volume.js |
| volumeAuto | 17344 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17356 | 6 | — | 0260-volume.js |
| drawSphere | 17364 | 26 | — | 0260-volume.js |
| clearVolume | 17391 | 8 | — | 0260-volume.js |
| setVolumeShade | 17401 | 15 | — | 0260-volume.js |
| solidNow | 17424 | 7 | — | 0260-volume.js |
| showSolidValues | 17431 | 17 | — | 0260-volume.js |
| solidRefresh | 17449 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17454 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17461 | 30 | — | 0260-volume.js |
| volumeSetup | 17492 | 10 | — | 0260-volume.js |
| realRegion | 17512 | 10 | — | 0260-volume.js |
| findRealRegion | 17522 | 58 | — | 0260-volume.js |
| signChanges | 17581 | 9 | — | 0260-volume.js |
| polar | 17590 | 1 | — | 0260-volume.js |
| regionExpr | 17593 | 6 | — | 0260-volume.js |
| regionNumeric | 17601 | 10 | — | 0260-volume.js |
| regionDigits | 17612 | 1 | — | 0260-volume.js |
| regionExact | 17618 | 1 | — | 0260-volume.js |
| regionIntegral | 17621 | 9 | — | 0260-volume.js |
| aboutValue | 17631 | 1 | — | 0260-volume.js |
| computeVolume | 17634 | 32 | — | 0260-volume.js |
| encOffer | 17669 | 9 | — | 0260-volume.js |
| computeSurface | 17680 | 64 | — | 0260-volume.js |
| encD | 17767 | 1 | — | 0260-volume.js |
| encGrid | 17769 | 5 | — | 0260-volume.js |
| encParts | 17775 | 22 | — | 0260-volume.js |
| encEdge | 17799 | 14 | — | 0260-volume.js |
| nearSimples | 17814 | 12 | — | 0260-volume.js |
| nearSimple | 17826 | 1 | — | 0260-volume.js |
| shiftSq | 17828 | 1 | — | 0260-volume.js |
| encValues | 17830 | 1 | — | 0260-volume.js |
| encRound | 17832 | 39 | — | 0260-volume.js |
| encRect | 17873 | 33 | — | 0260-volume.js |
| encSum | 17908 | 28 | — | 0260-volume.js |
| encNumeric | 17938 | 6 | — | 0260-volume.js |
| encText | 17945 | 12 | — | 0260-volume.js |
| encExpr | 17959 | 13 | — | 0260-volume.js |
| encIntegral | 17974 | 20 | — | 0260-volume.js |
| encRegion | 17997 | 34 | — | 0260-volume.js |
| computeEnclosed | 18032 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18122 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18123 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18136 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18148 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18169 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18171 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18271 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18344 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18361 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18361 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18363 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18370 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18385 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18393 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18399 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18433 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18443 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18455 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18539 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18545 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18554 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18626 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18628 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18637 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18662 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18693 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18759 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18779 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18792 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18803 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18804 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18810 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18860 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18861 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18867 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18891 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18900 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18931 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18938 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18941 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18948 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18966 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18970 | 14 | — | 0290-3d-plot-1.js |
| keptLines | 18994 | 6 | — | 0290-3d-plot-1.js |
| viridis | 19001 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 19006 | 1 | — | 0290-3d-plot-1.js |
| build3d | 19007 | 183 | — | 0290-3d-plot-1.js |
| zRange3d | 19191 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19204 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19254 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19262 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19278 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19312 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19330 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19331 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19338 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19344 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19356 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19361 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19376 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19395 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19416 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19466 | 10 | — | 0290-3d-plot-1.js |
| labText | 19477 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19480 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19481 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19492 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19507 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19512 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19531 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19546 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19575 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19577 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19579 | 1 | — | 0290-3d-plot-1.js |
| digits | 19581 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19591 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19595 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19602 | 29 | — | 0290-3d-plot-1.js |
| digText | 19632 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19641 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19643 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19645 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19649 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19661 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19741 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19750 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19766 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19773 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 19946 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19973 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 20002 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 20023 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 20035 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 20048 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 20061 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 20119 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20122 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20151 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20229 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20260 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 20301 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20346 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20353 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20359 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20368 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20373 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20379 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20380 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20381 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20385 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20386 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20387 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20395 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20447 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20471 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20528 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20558 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20589 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20613 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20620 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20675 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20682 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20893 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20912 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20955 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20958 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20959 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20961 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20965 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20971 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 21086 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21135 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21155 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21290 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21303 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21360 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21481 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21646 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21689 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21889 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21910 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21912 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21923 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21942 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21973 | 1 | — | 0310-3d-plot-3.js |
| pp | 21975 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21978 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21985 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21995 | 5 | — | 0310-3d-plot-3.js |
| earClip | 22002 | 32 | — | 0310-3d-plot-3.js |
| revolve | 22040 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 22080 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 22088 | 5 | — | 0310-3d-plot-3.js |
| extrude | 22095 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22125 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22127 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22134 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22151 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22165 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22240 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22355 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22425 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22454 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22507 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22532 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22591 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22603 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22855 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22859 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23642 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23655 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23676 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23707 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23927 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23928 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23930 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23939 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23940 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23942 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23945 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23946 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23952 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23963 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23964 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23977 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 24010 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 24024 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 24044 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 24067 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 24091 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 24112 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24127 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24147 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24173 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24183 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24207 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24220 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24246 | 527 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24783 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24789 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24791 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24810 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24868 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24872 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24878 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24886 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24898 | 197 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 25102 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 25105 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 25108 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 25109 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 25110 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25136 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25143 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25155 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25164 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25184 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25207 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25213 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25217 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25236 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25274 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25318 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25352 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25354 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25355 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25361 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25363 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25375 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25388 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25400 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25411 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25430 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25443 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25465 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25472 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25484 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25489 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25534 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25562 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25577 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25614 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25682 | 219 | — | 0370-volume-from-measured-values.js |
| showSphere | 25902 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25927 | 14 | — | 0380-user-definitions.js |
| noteNames | 25942 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25958 | 27 | — | 0380-user-definitions.js |
| renameDef | 25989 | 9 | — | 0380-user-definitions.js |
| deletedNotSaved | 25998 | 1 | — | 0380-user-definitions.js |
| openDefs | 25999 | 147 | — | 0380-user-definitions.js |
| updateVarsBtn | 26147 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26155 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26174 | 9 | — | 0390-exchange-rates.js |
| openRates | 26183 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26217 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26227 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26228 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26237 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26248 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26258 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26302 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26323 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26335 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26348 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26361 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26362 | 28 | — | 0400-history-search-selection.js |
| selKey | 26395 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26396 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26420 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26445 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26453 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 26482 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26490 | 12 | — | 0400-history-search-selection.js |
| selMore | 26502 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26575 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26580 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26592 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26593 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26609 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26618 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26643 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26668 | 12 | — | 0410-memory-keys.js |
| showMemory | 26680 | 6 | — | 0410-memory-keys.js |
| memOp | 26692 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26709 | 3 | — | 0410-memory-keys.js |
| memAdd | 26712 | 15 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26763 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26780 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26790 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26796 | 5 | — | 0420-what-is-new.js |
| closeNews | 26803 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26804 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26849 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26872 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26873 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26876 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26887 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26889 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26918 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26928 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26933 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26942 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26992 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26994 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 27010 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 27019 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 27028 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 27046 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 27068 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 27086 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 27095 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 27112 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 27115 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 27121 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 27130 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27140 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27151 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27175 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27196 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27197 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27211 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27217 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27223 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27238 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27342 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27349 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27377 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27383 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27392 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27399 | 4 | — | 0440-everyday-calculations.js |
| decOf | 27408 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27413 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27418 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27419 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27420 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27429 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27434 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27445 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27452 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27476 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27479 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27496 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27527 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27534 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27537 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27540 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27544 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27555 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27574 | 217 | — | 0440-everyday-calculations.js |
| showTable | 27793 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27811 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27813 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27821 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27824 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27833 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27840 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27847 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27875 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27876 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27880 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27892 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27906 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27968 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 28001 | 83 | — | 0440-everyday-calculations.js |
| splitExact | 28092 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 28105 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 28138 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 28201 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28203 | 30 | — | 0440-everyday-calculations.js |
| investLine | 28239 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28246 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28248 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28249 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28251 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28251 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 28252 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28254 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28256 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 28257 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28260 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28264 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28264 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28266 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28267 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28268 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28270 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28272 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 28285 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 28291 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28294 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28295 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28299 | 59 | — | 0445-everyday-calculations-2.js |
| buyLine | 28360 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28370 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28380 | 97 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28483 | 73 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28558 | 48 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28608 | 72 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28681 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 28721 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28726 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28732 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28790 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28797 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28799 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28819 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28820 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28821 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28823 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28826 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28827 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28873 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28888 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28892 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28898 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28904 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28950 | 1 | — | 0450-conversion.js |
| fuelFrom | 28951 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28954 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28973 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28975 | 5 | — | 0460-statistics-1.js |
| statNum | 28981 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28996 | 5 | — | 0460-statistics-1.js |
| statVal | 29005 | 4 | — | 0460-statistics-1.js |
| statPlain | 29017 | 3 | — | 0460-statistics-1.js |
| statTextTo | 29028 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 29040 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 29052 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 29065 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 29072 | 4 | — | 0460-statistics-1.js |
| statMedian | 29082 | 1 | — | 0460-statistics-1.js |
| statSum | 29086 | 5 | — | 0460-statistics-1.js |
| statOne | 29092 | 17 | — | 0460-statistics-1.js |
| allSame | 29112 | 1 | — | 0460-statistics-1.js |
| statLine | 29115 | 17 | — | 0460-statistics-1.js |
| statR2 | 29134 | 10 | — | 0460-statistics-1.js |
| statModels | 29145 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29264 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29274 | 14 | — | 0460-statistics-1.js |
| slipKey | 29316 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29318 | 155 | — | 0460-statistics-1.js |
| importDecode | 29488 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29505 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29526 | 7 | — | 0460-statistics-1.js |
| importParse | 29534 | 33 | — | 0460-statistics-1.js |
| importFailText | 29567 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29578 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29593 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29668 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29692 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29698 | 2 | — | 0460-statistics-1.js |
| noteWord | 29702 | 1 | — | 0460-statistics-1.js |
| noteUses | 29704 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29718 | 671 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30394 | 9 | — | 0460-statistics-1.js |
| DISTS | 30404 | 7 | — | 0460-statistics-1.js |
| distCheck | 30413 | 7 | — | 0460-statistics-1.js |
| distPdf | 30421 | 14 | — | 0460-statistics-1.js |
| distMoments | 30456 | 7 | — | 0470-statistics-2.js |
| distRange | 30463 | 8 | — | 0470-statistics-2.js |
| distExpr | 30477 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30494 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30537 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30565 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30581 | 8 | — | 0470-statistics-2.js |
| tickNum | 30589 | 1 | — | 0470-statistics-2.js |
| binStep | 30593 | 10 | — | 0470-statistics-2.js |
| statPoly | 30604 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30625 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30627 | 1 | — | 0470-statistics-2.js |
| statsNow | 30633 | 1 | — | 0470-statistics-2.js |
| statsWith | 30640 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30652 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30675 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30689 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31427 | 181 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31814 | 1 | — | 0480-tools-1.js |
| toolMatches | 31815 | 6 | — | 0480-tools-1.js |
| toolTexts | 31826 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31839 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31848 | 4 | — | 0480-tools-1.js |
| toolMoment | 31857 | 1 | — | 0480-tools-1.js |
| toolCopy | 31858 | 1 | — | 0480-tools-1.js |
| toolKeep | 31859 | 1 | — | 0480-tools-1.js |
| toolMemo | 31861 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31862 | 1 | — | 0480-tools-1.js |
| itApi | 31863 | 8 | — | 0480-tools-1.js |
| loadCAD | 31872 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31878 | 4 | — | 0480-tools-1.js |
| cadApi | 31882 | 12 | — | 0480-tools-1.js |
| openCAD | 31894 | 4 | — | 0480-tools-1.js |
| pickCad | 31900 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31925 | 8 | — | 0480-tools-1.js |
| cadArrived | 31933 | 26 | — | 0480-tools-1.js |
| loadAR | 31960 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31963 | 4 | — | 0480-tools-1.js |
| arApi | 31969 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31976 | 3 | — | 0480-tools-1.js |
| loadTech | 31982 | 4 | — | 0480-tools-1.js |
| jsonOf | 31986 | 1 | — | 0480-tools-1.js |
| techApi | 31987 | 23 | — | 0480-tools-1.js |
| openTech | 32010 | 3 | — | 0480-tools-1.js |
| addToolLine | 32015 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 32029 | 1 | — | 0480-tools-1.js |
| itKindOf | 32034 | 15 | — | 0480-tools-1.js |
| itWork | 32049 | 4 | — | 0480-tools-1.js |
| itPreview | 32054 | 8 | — | 0480-tools-1.js |
| itCommit | 32063 | 8 | — | 0480-tools-1.js |
| updateItBand | 32074 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 32090 | 3 | — | 0480-tools-1.js |
| useTool | 32093 | 11 | — | 0480-tools-1.js |
| toolRow | 32104 | 5 | — | 0480-tools-1.js |
| openTools | 32109 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32175 | 2 | — | 0480-tools-1.js |
| PV | 32178 | 23 | — | 0480-tools-1.js |
| PHYS | 32203 | 144 | — | 0480-tools-1.js |
| sigDigits | 32348 | 8 | — | 0480-tools-1.js |
| sigRound | 32358 | 13 | — | 0480-tools-1.js |
| unitShow | 32372 | 1 | — | 0480-tools-1.js |
| supNum | 32373 | 1 | — | 0480-tools-1.js |
| unitDim | 32376 | 8 | — | 0480-tools-1.js |
| physValue | 32386 | 14 | — | 0480-tools-1.js |
| physParse | 32401 | 6 | — | 0480-tools-1.js |
| physSolve | 32408 | 41 | — | 0480-tools-1.js |
| openPhysicsTool | 32449 | 193 | — | 0480-tools-1.js |
| PR_UNITS | 32650 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32651 | 1 | — | 0480-tools-1.js |
| prRng | 32654 | 5 | — | 0480-tools-1.js |
| prGcd | 32659 | 1 | — | 0480-tools-1.js |
| prQ | 32660 | 1 | — | 0480-tools-1.js |
| prQtext | 32661 | 1 | — | 0480-tools-1.js |
| prPoly | 32664 | 9 | — | 0480-tools-1.js |
| prMake | 32674 | 75 | — | 0480-tools-1.js |
| prSteps | 32750 | 1 | — | 0480-tools-1.js |
| prAsk | 32751 | 6 | — | 0480-tools-1.js |
| prAnswer | 32758 | 8 | — | 0480-tools-1.js |
| prParts | 32767 | 7 | — | 0480-tools-1.js |
| prJudge | 32775 | 23 | — | 0480-tools-1.js |
| prHint | 32799 | 11 | — | 0480-tools-1.js |
| prRedo | 32810 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32811 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32812 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32816 | 2 | — | 0480-tools-1.js |
| prIsIT | 32818 | 1 | — | 0480-tools-1.js |
| prSub | 32819 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32820 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32821 | 76 | — | 0480-tools-1.js |
| prAskIT | 32897 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32923 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32935 | 18 | — | 0480-tools-1.js |
| prHintIT | 32954 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32982 | 32 | — | 0480-tools-1.js |
| itGoName | 33130 | 6 | — | 0490-tools-2.js |
| itGo | 33136 | 4 | — | 0490-tools-2.js |
| itIndexInto | 33141 | 23 | — | 0490-tools-2.js |
| openITIndex | 33164 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33178 | 13 | — | 0490-tools-2.js |
| prPrint | 33191 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33201 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33311 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33395 | 1 | — | 0490-tools-2.js |
| cardOf | 33404 | 1 | — | 0490-tools-2.js |
| levelName | 33405 | 1 | — | 0490-tools-2.js |
| openLearn | 33406 | 30 | — | 0490-tools-2.js |
| cardGraph | 33437 | 34 | — | 0490-tools-2.js |
| cardExample | 33475 | 18 | — | 0490-tools-2.js |
| cardSection | 33493 | 1 | — | 0490-tools-2.js |
| symLearned | 33510 | 1 | — | 0490-tools-2.js |
| symDictInto | 33511 | 26 | — | 0490-tools-2.js |
| symExample | 33541 | 7 | — | 0490-tools-2.js |
| symSlider | 33549 | 25 | — | 0490-tools-2.js |
| openSymCard | 33575 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33602 | 33 | — | 0490-tools-2.js |
| openCard | 33636 | 34 | — | 0490-tools-2.js |
| autoArgs | 33671 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33681 | 27 | — | 0490-tools-2.js |
| keyWhere | 33712 | 8 | — | 0490-tools-2.js |
| howShown | 33720 | 1 | — | 0490-tools-2.js |
| howGo | 33721 | 1 | — | 0490-tools-2.js |
| howRow | 33722 | 9 | — | 0490-tools-2.js |
| cardForLine | 33732 | 24 | — | 0490-tools-2.js |
| cardKeys | 33757 | 1 | — | 0490-tools-2.js |
| cardHow | 33762 | 7 | — | 0490-tools-2.js |
| lsE | 33770 | 1 | — | 0490-tools-2.js |
| lsS | 33771 | 1 | — | 0490-tools-2.js |
| ownText | 33773 | 1 | — | 0490-tools-2.js |
| lessonFill | 33784 | 10 | — | 0490-tools-2.js |
| prHow | 33796 | 1 | — | 0490-tools-2.js |
| unitSheet | 33799 | 10 | — | 0490-tools-2.js |
| newestLine | 33812 | 1 | — | 0490-tools-2.js |
| openToolId | 33813 | 1 | — | 0490-tools-2.js |
| open3dTry | 33814 | 7 | — | 0490-tools-2.js |
| needLine | 33821 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33822 | 36 | — | 0490-tools-2.js |
| openAppCard | 33858 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33877 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33882 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33890 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33902 | 8 | — | 0500-lists.js |
| openLists | 33910 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33920 | 50 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33987 | 2 | — | 0510-result-actions.js |
| copyActs | 33989 | 1 | — | 0510-result-actions.js |
| valueSheet | 33990 | 6 | — | 0510-result-actions.js |
| resultSheet | 34004 | 11 | — | 0510-result-actions.js |
| shownToEngine | 34017 | 7 | — | 0510-result-actions.js |
| keepResult | 34031 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34204 | 205 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34409 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 34446 | 11 | — | 0520-settings.js |
| fitBar | 34463 | 8 | — | 0520-settings.js |
| fitEntry | 34481 | 12 | — | 0520-settings.js |
| setPrecisionNow | 34497 | 10 | — | 0520-settings.js |
| precisionSheet | 34508 | 14 | — | 0520-settings.js |
| cycle | 34522 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 34548 | 5 | — | 0530-about.js |
| shareApp | 34554 | 6 | — | 0530-about.js |
| sendFeedback | 34562 | 9 | — | 0530-about.js |
| openAbout | 34571 | 51 | — | 0530-about.js |
| loadLicenses | 34623 | 10 | — | 0530-about.js |
| openLicenses | 34633 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34663 | 1 | — | 0540-pro.js |
| proPrompt | 34669 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34706 | 5 | — | 0540-pro.js |
| openTerms | 34714 | 1 | — | 0540-pro.js |
| cautionLine | 34720 | 4 | — | 0540-pro.js |
| joinSentences | 34725 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34730 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34742 | 1 | — | 0540-pro.js |
| PRO_LINE | 34744 | 24 | — | 0540-pro.js |
| PRO_INFO | 34769 | 32 | — | 0540-pro.js |
| proFeatures | 34805 | 7 | — | 0540-pro.js |
| proIco | 34835 | 6 | — | 0540-pro.js |
| freeFeatures | 34842 | 6 | — | 0540-pro.js |
| openPro | 34848 | 7 | — | 0540-pro.js |
| proStrip | 34859 | 18 | — | 0540-pro.js |
| fillPro | 34877 | 78 | — | 0540-pro.js |
| buyPro | 34955 | 4 | — | 0540-pro.js |
| restorePro | 34959 | 5 | — | 0540-pro.js |
| proChanged | 34965 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34981 | 30 | — | 0550-export.js |
| plainNumber | 35016 | 4 | — | 0550-export.js |
| clearHistImport | 35028 | 4 | histImport | 0550-export.js |
| importHistory | 35032 | 6 | histImport | 0550-export.js |
| csvContext | 35053 | 6 | — | 0550-export.js |
| readContext | 35059 | 13 | — | 0550-export.js |
| mapSnapshot | 35072 | 1 | — | 0550-export.js |
| fitFormOk | 35077 | 1 | — | 0550-export.js |
| histArith | 35083 | 28 | — | 0550-export.js |
| histValueOk | 35111 | 1 | — | 0550-export.js |
| histDec | 35119 | 1 | — | 0550-export.js |
| histKindCell | 35127 | 1 | — | 0550-export.js |
| histValueCell | 35134 | 1 | — | 0550-export.js |
| histSolFits | 35137 | 9 | — | 0550-export.js |
| histValueFits | 35149 | 21 | — | 0550-export.js |
| histToolFromFile | 35174 | 15 | — | 0550-export.js |
| histKeyExpr | 35190 | 1 | — | 0550-export.js |
| histFromComma | 35192 | 7 | — | 0550-export.js |
| histFromFile | 35203 | 6 | — | 0550-export.js |
| histExprFromFile | 35212 | 4 | — | 0550-export.js |
| histMinute | 35218 | 1 | — | 0550-export.js |
| histFileSame | 35231 | 23 | — | 0550-export.js |
| histAnswerKey | 35257 | 6 | — | 0550-export.js |
| histSameLine | 35266 | 2 | — | 0550-export.js |
| renumberRead | 35272 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35287 | 6 | — | 0550-export.js |
| parseHistoryFile | 35294 | 91 | — | 0550-export.js |
| histCsvKey | 35410 | 1 | — | 0550-export.js |
| readHistoryFile | 35419 | 85 | histPinned | 0550-export.js |
| historyFileText | 35508 | 1 | — | 0550-export.js |
| exportHistory | 35511 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35542 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35547 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35555 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35565 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35571 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35580 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35598 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35628 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35651 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35658 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35693 | 7 | — | 0570-back-pause.js |
| resetKeys | 35704 | 5 | — | 0570-back-pause.js |
| resetSheet | 35709 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35734 | 12 | — | 0570-back-pause.js |
| undoReady | 35748 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35752 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35754 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35757 | 7 | — | 0570-back-pause.js |
| resetAll | 35764 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35794 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35803 | 23 | — | 0570-back-pause.js |
| defsOf | 35826 | 1 | — | 0570-back-pause.js |
| namesGone | 35828 | 10 | — | 0570-back-pause.js |
| putBackLater | 35841 | 7 | — | 0570-back-pause.js |
| lostSheet | 35850 | 10 | — | 0570-back-pause.js |
| resetUndo | 35860 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35921 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35930 | 4 | — | 0570-back-pause.js |
| plainObj | 35934 | 1 | — | 0570-back-pause.js |
| keptInner | 35936 | 1 | — | 0570-back-pause.js |
| nameOk | 35938 | 1 | — | 0570-back-pause.js |
| textOk | 35939 | 1 | — | 0570-back-pause.js |
| defVarOk | 35940 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35941 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35944 | 2 | — | 0570-back-pause.js |
| backupValue | 35947 | 57 | — | 0570-back-pause.js |
| backupCheck | 36007 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 36056 | 4 | — | 0570-back-pause.js |
| utf8Size | 36081 | 10 | — | 0570-back-pause.js |
| megabytes | 36091 | 1 | — | 0570-back-pause.js |
| groupedInt | 36092 | 1 | — | 0570-back-pause.js |
| backupOver | 36094 | 35 | — | 0570-back-pause.js |
| backupData | 36130 | 24 | — | 0570-back-pause.js |
| backupExport | 36154 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36191 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36205 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36223 | 13 | — | 0570-back-pause.js |
| backupArrived | 36237 | 7 | — | 0570-back-pause.js |
| backupSheet | 36245 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36275 | 1 | — | 0570-back-pause.js |
| defineEach | 36277 | 12 | — | 0570-back-pause.js |
| backupApply | 36289 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 36340 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36341 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36374 | 3 | — | 0580-boot.js |
| activeSkin | 36377 | 1 | — | 0580-boot.js |
| skinFace | 36379 | 6 | — | 0580-boot.js |
| openSettingAt | 36386 | 8 | — | 0580-boot.js |
| openThemes | 36395 | 5 | — | 0580-boot.js |
| closeSkinTip | 36405 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36406 | 21 | skinTip | 0580-boot.js |
| tellBars | 36430 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36440 | 7 | — | 0580-boot.js |
| addKeyHint | 36448 | 4 | — | 0580-boot.js |
| syncKeyHints | 36452 | 6 | — | 0580-boot.js |
| fitKeyHints | 36460 | 13 | — | 0580-boot.js |
| applyTheme | 36474 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36505 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36529 | 20 | — | 0580-boot.js |
| chooseLanguage | 36552 | 5 | — | 0580-boot.js |
| langAutoLabel | 36558 | 5 | — | 0580-boot.js |
| langAutoNote | 36563 | 1 | — | 0580-boot.js |
| setLanguage | 36564 | 25 | — | 0580-boot.js |
| boot | 36613 | 28 | — | 0580-boot.js |
| startupMark | 36646 | 8 | — | 0580-boot.js |
| startEngine | 36654 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
